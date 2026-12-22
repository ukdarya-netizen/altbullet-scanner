/**
 * Kraken order books over WebSocket (owner 2026-12-22). Kraken REST allows ~1 request a second, so with ~70 coins a
 * minute 13–23 Kraken books were skipped every minute. Here every watched coin listed on Kraken keeps a live book:
 *
 *  spot     wss://ws.kraken.com/v2, channel book, depth 100 (snapshot + updates; qty 0 = level gone; the book is cut
 *           to the depth after every update, as Kraken requires). The CRC32 checksum of the top 10 levels is
 *           checked when Kraken sends price / qty as strings; a mismatch → that symbol is subscribed again.
 *  futures  wss://futures.kraken.com/ws/v1, feed book (book_snapshot + book deltas with seq; a gap in seq → the
 *           product is subscribed again). Quantities are contracts × contract size (coins).
 * Every connection is re-opened every 20 min (fresh snapshots: no drift without a checksum). Levels farther than 20%
 * from the mid are dropped (memory). fetchBooks (lite-books.ts) takes these books instead of REST when fresh.
 */
import { logger } from "../logger.js";
import { cpu } from "../stealth-live/cpu.js";
import type { Inst } from "../stealth-live/exchanges.js";

type Side = Map<string, number>; // price string → qty (coins)
interface Book {
  inst: Inst;
  bids: Side;
  asks: Side;
  synced: boolean;
  at: number; // last snapshot / update
  seq: number | null;
}
const books = new Map<string, Book>(); // `${market}|${sym}`
const want = new Map<string, Inst>(); // `${market}|${sym}` → instrument (watched coins)
const lastWanted = new Map<string, number>();
export const krakenWsStatus = { spotConn: "idle", futConn: "idle", books: 0, synced: 0, resyncs: 0, checksumChecked: 0, checksumBad: 0, errors: 0, lastError: null as string | null };

const DEPTH = 100;
const REOPEN_MS = 20 * 60_000;
const KEEP_UNWATCHED_MS = 30 * 60_000;
const FAR_PCT = 20;

// ───────────────────────────────────────────────────────── CRC32 (Kraken checksum)
const CRC_TABLE = (() => {
  const t = new Uint32Array(256);
  for (let n = 0; n < 256; n++) {
    let c = n;
    for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
    t[n] = c >>> 0;
  }
  return t;
})();
function crc32(s: string): number {
  let c = 0xffffffff;
  for (let i = 0; i < s.length; i++) c = CRC_TABLE[(c ^ s.charCodeAt(i)) & 0xff]! ^ (c >>> 8);
  return (c ^ 0xffffffff) >>> 0;
}
const digits = (s: string) => s.replace(".", "").replace(/^0+/, "");

function sortedLevels(side: Side, desc: boolean): [string, number][] {
  return [...side.entries()].sort((a, b) => (desc ? Number(b[0]) - Number(a[0]) : Number(a[0]) - Number(b[0])));
}
function truncate(b: Book): void {
  for (const [side, desc] of [[b.bids, true], [b.asks, false]] as const) {
    if (side.size <= DEPTH) continue;
    for (const [p] of sortedLevels(side, desc).slice(DEPTH)) side.delete(p);
  }
}
function dropFar(b: Book): void {
  const bb = Math.max(0, ...[...b.bids.keys()].map(Number));
  const ba = Math.min(Infinity, ...[...b.asks.keys()].map(Number));
  if (!(bb > 0) || !(ba < Infinity)) return;
  const mid = (bb + ba) / 2;
  for (const side of [b.bids, b.asks]) for (const p of [...side.keys()]) if (Math.abs(Number(p) / mid - 1) * 100 > FAR_PCT) side.delete(p);
}

// ───────────────────────────────────────────────────────── connections
type Conn = { ws: WebSocket | null; openedAt: number; subscribed: Set<string>; market: "spot" | "fut"; timer: NodeJS.Timeout | null };
const conns: Record<"spot" | "fut", Conn> = {
  spot: { ws: null, openedAt: 0, subscribed: new Set(), market: "spot", timer: null },
  fut: { ws: null, openedAt: 0, subscribed: new Set(), market: "fut", timer: null },
};

function fail(c: Conn, e: unknown): void {
  krakenWsStatus.errors++;
  krakenWsStatus.lastError = `${c.market}: ${e instanceof Error ? e.message : String(e)}`.slice(0, 200);
}

function send(c: Conn, msg: unknown): void {
  if (c.ws && c.ws.readyState === WebSocket.OPEN) c.ws.send(JSON.stringify(msg));
}
function subscribe(c: Conn, syms: string[]): void {
  for (let i = 0; i < syms.length; i += 50) {
    const part = syms.slice(i, i + 50);
    if (c.market === "spot") send(c, { method: "subscribe", params: { channel: "book", symbol: part, depth: DEPTH } });
    else send(c, { event: "subscribe", feed: "book", product_ids: part });
    for (const s of part) c.subscribed.add(s);
  }
}
function unsubscribe(c: Conn, syms: string[]): void {
  for (let i = 0; i < syms.length; i += 50) {
    const part = syms.slice(i, i + 50);
    if (c.market === "spot") send(c, { method: "unsubscribe", params: { channel: "book", symbol: part, depth: DEPTH } });
    else send(c, { event: "unsubscribe", feed: "book", product_ids: part });
    for (const s of part) {
      c.subscribed.delete(s);
      books.delete(`${c.market}|${s}`);
    }
  }
}
function resync(c: Conn, sym: string): void {
  krakenWsStatus.resyncs++;
  const b = books.get(`${c.market}|${sym}`);
  if (b) b.synced = false;
  unsubscribe(c, [sym]);
  setTimeout(() => subscribe(c, [sym]), 1_000);
}

function bookFor(market: "spot" | "fut", sym: string): Book | null {
  const k = `${market}|${sym}`;
  let b = books.get(k);
  if (!b) {
    const inst = want.get(k);
    if (!inst) return null;
    b = { inst, bids: new Map(), asks: new Map(), synced: false, at: 0, seq: null };
    books.set(k, b);
  }
  return b;
}

function onSpot(c: Conn, raw: string): void {
  let j: Record<string, unknown>;
  try {
    j = JSON.parse(raw) as Record<string, unknown>;
  } catch {
    return;
  }
  if (j.channel !== "book" || (j.type !== "snapshot" && j.type !== "update")) return;
  for (const d of (Array.isArray(j.data) ? j.data : []) as Record<string, unknown>[]) {
    const sym = String(d.symbol ?? "");
    const b = bookFor("spot", sym);
    if (!b) continue;
    if (j.type === "snapshot") {
      b.bids.clear();
      b.asks.clear();
      b.synced = true;
    } else if (!b.synced) continue;
    let strings = true;
    for (const [list, side] of [[d.bids, b.bids], [d.asks, b.asks]] as const) {
      for (const l of (Array.isArray(list) ? list : []) as Record<string, unknown>[]) {
        if (typeof l.price !== "string" || typeof l.qty !== "string") strings = false;
        const p = String(l.price);
        const q = Number(l.qty);
        if (!(Number(p) > 0)) continue;
        if (q > 0) side.set(p, q);
        else side.delete(p);
      }
    }
    truncate(b);
    b.at = Date.now();
    // Checksum only when the strings are Kraken's own (a number re-printed by JSON can differ in trailing zeros).
    if (strings && typeof d.checksum === "number" && checksumOn) {
      const qtyStr = new Map<string, string>();
      for (const list of [d.bids, d.asks]) for (const l of (Array.isArray(list) ? list : []) as Record<string, string>[]) qtyStr.set(String(l.price), String(l.qty));
      // Stored qty strings are needed for every top-10 level; keep them on the side maps' companion.
      const lv = strs.get(`spot|${sym}`) ?? new Map<string, string>();
      if (j.type === "snapshot") lv.clear();
      for (const [p, q] of qtyStr) {
        if (Number(q) > 0) lv.set(p, q);
        else lv.delete(p);
      }
      for (const p of [...lv.keys()]) if (!b.bids.has(p) && !b.asks.has(p)) lv.delete(p);
      strs.set(`spot|${sym}`, lv);
      const top = (side: Side, desc: boolean) =>
        sortedLevels(side, desc)
          .slice(0, 10)
          .map(([p]) => digits(p) + digits(lv.get(p) ?? ""))
          .join("");
      krakenWsStatus.checksumChecked++;
      if (crc32(top(b.asks, false) + top(b.bids, true)) !== d.checksum) {
        krakenWsStatus.checksumBad++;
        // Self-guard: if most checks fail, our formatting differs from Kraken's — stop checking instead of a
        // resubscribe storm (the 20-min reopen still refreshes every book).
        if (krakenWsStatus.checksumChecked >= 50 && krakenWsStatus.checksumBad / krakenWsStatus.checksumChecked > 0.5) {
          checksumOn = false;
          logger.warn({ ...krakenWsStatus }, "kraken ws: checksum mismatches on most updates — checksum check off");
        } else resync(c, sym);
      }
    }
  }
}
const strs = new Map<string, Map<string, string>>();
let checksumOn = true;

function onFut(c: Conn, raw: string): void {
  let j: Record<string, unknown>;
  try {
    j = JSON.parse(raw) as Record<string, unknown>;
  } catch {
    return;
  }
  const sym = String(j.product_id ?? "");
  if (j.feed === "book_snapshot") {
    const b = bookFor("fut", sym);
    if (!b) return;
    b.bids.clear();
    b.asks.clear();
    const mult = b.inst.mult || 1;
    for (const [list, side] of [[j.bids, b.bids], [j.asks, b.asks]] as const) {
      for (const l of (Array.isArray(list) ? list : []) as Record<string, unknown>[]) {
        const p = String(l.price);
        const q = Number(l.qty) * mult;
        if (Number(p) > 0 && q > 0) side.set(p, q);
      }
    }
    b.seq = Number(j.seq);
    b.synced = true;
    b.at = Date.now();
    dropFar(b);
  } else if (j.feed === "book") {
    const b = books.get(`fut|${sym}`);
    if (!b || !b.synced) return;
    const seq = Number(j.seq);
    if (b.seq != null && Number.isFinite(seq) && seq !== b.seq + 1) {
      resync(c, sym);
      return;
    }
    b.seq = seq;
    const side = j.side === "buy" ? b.bids : b.asks;
    const p = String(j.price);
    const q = Number(j.qty) * (b.inst.mult || 1);
    if (q > 0) side.set(p, q);
    else side.delete(p);
    b.at = Date.now();
    if (side.size > 2000) dropFar(b);
  }
}

function open(c: Conn): void {
  if (c.ws) return;
  const url = c.market === "spot" ? "wss://ws.kraken.com/v2" : "wss://futures.kraken.com/ws/v1";
  krakenWsStatus[c.market === "spot" ? "spotConn" : "futConn"] = "connecting";
  let ws: WebSocket;
  try {
    ws = new WebSocket(url);
  } catch (e) {
    fail(c, e);
    return;
  }
  c.ws = ws;
  c.openedAt = Date.now();
  c.subscribed.clear();
  ws.onopen = () => {
    krakenWsStatus[c.market === "spot" ? "spotConn" : "futConn"] = "open";
    const syms = [...want.entries()].filter(([k]) => k.startsWith(`${c.market}|`)).map(([, i]) => i.sym);
    subscribe(c, syms);
    if (c.timer) clearInterval(c.timer);
    // Keep-alive: spot ping every 30 s; futures — the heartbeat feed (a message from Kraken every minute).
    if (c.market === "fut") send(c, { event: "subscribe", feed: "heartbeat" });
    else c.timer = setInterval(() => send(c, { method: "ping" }), 30_000);
  };
  ws.onmessage = (ev: MessageEvent) => {
    const raw = typeof ev.data === "string" ? ev.data : String(ev.data);
    if (c.market === "spot") cpu("kraken-book:spot", () => onSpot(c, raw));
    else cpu("kraken-book:fut", () => onFut(c, raw));
  };
  ws.onerror = (ev: Event) => fail(c, (ev as unknown as { message?: string }).message ?? "socket error");
  ws.onclose = () => {
    krakenWsStatus[c.market === "spot" ? "spotConn" : "futConn"] = "closed";
    if (c.timer) clearInterval(c.timer);
    c.timer = null;
    c.ws = null;
    for (const [k, b] of books) if (k.startsWith(`${c.market}|`)) b.synced = false;
    setTimeout(() => open(c), 5_000);
  };
}

/**
 * Owner 2026-12-23: OFF. Measured in production (recorder: cpu, 23.12 00:37–00:39 Dubai): 256 Kraken books = 160–350
 * thousand messages a minute, 15–36 s of every minute on the recorder's loop — the minute and book writes timed out
 * (2 minutes written in an hour). Kraken goes back to REST until a light variant (few coins, small depth) is measured.
 */
export const KRAKEN_WS_BOOKS = false;
/** The instruments to keep live (watched coins on Kraken). Called every minute; adds at once, drops after 30 min. */
export function setKrakenWatch(insts: Inst[]): void {
  if (!KRAKEN_WS_BOOKS) return;
  const now = Date.now();
  for (const i of insts) {
    const k = `${i.market}|${i.sym}`;
    lastWanted.set(k, now);
    if (!want.has(k)) {
      want.set(k, i);
      const c = conns[i.market];
      if (c.ws && c.ws.readyState === WebSocket.OPEN) subscribe(c, [i.sym]);
    }
  }
  for (const [k, t] of [...lastWanted]) {
    if (now - t < KEEP_UNWATCHED_MS) continue;
    lastWanted.delete(k);
    want.delete(k);
    const [market, sym] = k.split("|") as ["spot" | "fut", string];
    unsubscribe(conns[market], [sym]);
    strs.delete(k);
  }
  for (const c of Object.values(conns)) {
    const has = [...want.keys()].some((k) => k.startsWith(`${c.market}|`));
    if (has && !c.ws) open(c);
    // Fresh snapshots every 20 min (no checksum on futures; spot may come as numbers).
    if (c.ws && now - c.openedAt > REOPEN_MS) {
      try {
        c.ws.close();
      } catch (e) {
        logger.warn({ err: e }, "kraken ws close failed");
      }
    }
  }
  krakenWsStatus.books = books.size;
  krakenWsStatus.synced = [...books.values()].filter((b) => b.synced).length;
}

/**
 * The live book when it is synced and its socket is open (a quiet alt book gets no updates for minutes and is still
 * current); levels as [price, qty] sorted from the best price.
 */
export function krakenLiveBook(market: "spot" | "fut", sym: string): { bids: [number, number][]; asks: [number, number][] } | null {
  const b = books.get(`${market}|${sym}`);
  const c = conns[market];
  if (!b || !b.synced || !c.ws || c.ws.readyState !== WebSocket.OPEN) return null;
  const lv = (side: Side, desc: boolean) => sortedLevels(side, desc).map(([p, q]) => [Number(p), q] as [number, number]);
  return { bids: lv(b.bids, true), asks: lv(b.asks, false) };
}
