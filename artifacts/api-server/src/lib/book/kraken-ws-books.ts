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
const books = new Map<string, Book>();
export const krakenWsStatus = { spotConn: "idle", futConn: "idle", books: 0, synced: 0, resyncs: 0, checksumChecked: 0, checksumBad: 0, errors: 0, lastError: null as string | null };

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

function sortedLevels(side: Side, desc: boolean): [string, number][] {
  return [...side.entries()].sort((a, b) => (desc ? Number(b[0]) - Number(a[0]) : Number(a[0]) - Number(b[0])));
}

// ───────────────────────────────────────────────────────── connections
type Conn = { ws: WebSocket | null; openedAt: number; subscribed: Set<string>; market: "spot" | "fut"; timer: NodeJS.Timeout | null };
const conns: Record<"spot" | "fut", Conn> = {
  spot: { ws: null, openedAt: 0, subscribed: new Set(), market: "spot", timer: null },
  fut: { ws: null, openedAt: 0, subscribed: new Set(), market: "fut", timer: null },
};
const strs = new Map<string, Map<string, string>>();
let checksumOn = true;

/**
 * Owner 2026-12-23: OFF. Measured in production (recorder: cpu, 23.12 00:37–00:39 Dubai): 256 Kraken books = 160–350
 * thousand messages a minute, 15–36 s of every minute on the recorder's loop — the minute and book writes timed out
 * (2 minutes written in an hour). Kraken goes back to REST until a light variant (few coins, small depth) is measured.
 */
export const KRAKEN_WS_BOOKS = false;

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
