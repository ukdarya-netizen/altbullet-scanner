/**
 * Order books of every exchange reachable from the server through CCXT (owner 2026-12-20: «пишем стаканы сами»).
 * Binance and Bybit refuse US servers — they come through CoinGlass (coinglass-books.ts).
 *
 *  fetchBooks(coin)     REST snapshot of the coin's book on every exchange / market (signals of all patterns).
 *  live books           WebSocket books (snapshot + every update, CCXT checks the sequence) for the Stealth live
 *                       candidates: the minute record reads the live book, and every update is compared with the
 *                       previous one, so large orders placed and removed inside a minute are seen (placed / filled /
 *                       cancelled; filled = the exchange traded through the price since the previous update).
 * Amounts of contract markets are converted to coins (contractSize); KRW prices to USD.
 * CCXT is loaded lazily (it is large) and kept out of the bundle (build.mjs external).
 */
import { logger } from "../logger.js";
import { getKrwPerUsd, refreshKrwRate } from "../stealth-live/exchanges.js";
import { takeLiveRange } from "../stealth-live/feeds.js";
import type { Lv, SourceBook } from "./metrics.js";

type Market = "spot" | "fut";
/** CCXT id → our exchange name (same names as the trade feeds). */
const EXCHANGES: { id: string; ex: string; markets: Market[] }[] = [
  { id: "bingx", ex: "bingx", markets: ["spot", "fut"] },
  { id: "okx", ex: "okx", markets: ["spot", "fut"] },
  { id: "bitget", ex: "bitget", markets: ["spot", "fut"] },
  { id: "gate", ex: "gate", markets: ["spot", "fut"] },
  { id: "mexc", ex: "mexc", markets: ["spot", "fut"] },
  { id: "kucoin", ex: "kucoin", markets: ["spot"] },
  { id: "kucoinfutures", ex: "kucoin", markets: ["fut"] },
  { id: "kraken", ex: "kraken", markets: ["spot"] },
  { id: "krakenfutures", ex: "kraken", markets: ["fut"] },
  { id: "coinbaseexchange", ex: "coinbase", markets: ["spot"] },
  { id: "binanceus", ex: "binanceus", markets: ["spot"] },
  { id: "cryptocom", ex: "cryptocom", markets: ["spot"] },
  { id: "upbit", ex: "upbit", markets: ["spot"] },
];
/** Deepest REST depth each exchange accepts (undefined = the exchange default, already full for these). */
const REST_LIMIT: Record<string, number | undefined> = {
  bingx: 1000,
  okx: 400,
  bitget: 150,
  gate: 1000,
  mexc: 1000,
  kucoin: 100,
  kucoinfutures: 100,
  kraken: 500,
  krakenfutures: undefined,
  coinbaseexchange: undefined,
  binanceus: 1000,
  cryptocom: 50,
  upbit: undefined,
};

// Minimal structural types for the parts of CCXT used here.
interface CcxtMarket {
  id: string;
  symbol: string;
  base: string;
  quote: string;
  settle?: string;
  spot?: boolean;
  swap?: boolean;
  linear?: boolean;
  active?: boolean;
  contractSize?: number;
}
interface CcxtBook {
  bids: [number, number][];
  asks: [number, number][];
  timestamp?: number;
}
interface CcxtExchange {
  id: string;
  markets: Record<string, CcxtMarket>;
  loadMarkets(reload?: boolean): Promise<Record<string, CcxtMarket>>;
  fetchOrderBook(symbol: string, limit?: number): Promise<CcxtBook>;
  watchOrderBook?(symbol: string, limit?: number): Promise<CcxtBook>;
  unWatchOrderBook?(symbol: string): Promise<unknown>;
  has: Record<string, unknown>;
}

export interface BookMarket {
  id: string; // ccxt id
  ex: string;
  market: Market;
  symbol: string;
  quote: string;
  contractSize: number;
}

let ccxtLib: Record<string, unknown> | null = null;
const instances = new Map<string, CcxtExchange>();
const byCoin = new Map<string, BookMarket[]>();
let marketsAt = 0;
let loading: Promise<void> | null = null;
export const marketStatus: Record<string, { markets: number; error: string | null; at: number }> = {};

async function lib(): Promise<Record<string, unknown>> {
  if (!ccxtLib) {
    const m = (await import("ccxt")) as unknown as { default?: Record<string, unknown> } & Record<string, unknown>;
    ccxtLib = (m.default ?? m) as Record<string, unknown>;
  }
  return ccxtLib;
}

async function instance(id: string): Promise<CcxtExchange | null> {
  const have = instances.get(id);
  if (have) return have;
  const c = await lib();
  const pro = c.pro as Record<string, new (o: Record<string, unknown>) => CcxtExchange> | undefined;
  const Cls = pro?.[id] ?? (c[id] as (new (o: Record<string, unknown>) => CcxtExchange) | undefined);
  if (!Cls) return null;
  const e = new Cls({ enableRateLimit: true, timeout: 10_000, options: { defaultType: "spot" } });
  // Owner 2026-12-21: no currency lists (networks, fees of every coin — the largest responses of loadMarkets on
  // KuCoin / Gate / MEXC / Bitget); order books need markets only.
  const has = (e as unknown as { has?: Record<string, unknown> }).has;
  if (has) has.fetchCurrencies = false;
  instances.set(id, e);
  return e;
}

const QUOTE_RANK: Record<string, number> = { USDT: 4, USD: 3, USDC: 2, KRW: 1 };

/** Loads the markets of every exchange and indexes them by base coin (one market per exchange and spot/futures). */
export async function loadBookMarkets(force = false): Promise<void> {
  if (!force && Date.now() - marketsAt < 6 * 3_600_000 && byCoin.size) return;
  if (loading) return loading;
  loading = (async () => {
    await refreshKrwRate();
    const next = new Map<string, BookMarket[]>();
    // Owner 2026-12-21: one exchange at a time, and each exchange keeps only the markets we use (one USDT/USD/USDC/KRW
    // spot and linear swap per coin) — loading all 13 exchanges' full market lists at once pushed the recorder past
    // its memory limit within 15 s of every start.
    for (const cfg of EXCHANGES) {
        try {
          const e = await instance(cfg.id);
          if (!e) throw new Error("not in this CCXT version");
          const markets = await e.loadMarkets(true);
          const best = new Map<string, BookMarket>();
          for (const m of Object.values(markets)) {
            if (m.active === false) continue;
            let market: Market | null = null;
            if (m.spot && cfg.markets.includes("spot")) market = "spot";
            else if (m.swap && cfg.markets.includes("fut") && (m.linear || cfg.id === "krakenfutures")) market = "fut";
            if (!market) continue;
            const quote = market === "fut" ? (m.settle ?? m.quote) : m.quote;
            if (!QUOTE_RANK[quote]) continue;
            if (cfg.id === "upbit" && quote !== "KRW") continue;
            const key = `${m.base}|${market}`;
            const cur = best.get(key);
            if (cur && QUOTE_RANK[cur.quote]! >= QUOTE_RANK[quote]!) continue;
            best.set(key, { id: cfg.id, ex: cfg.ex, market, symbol: m.symbol, quote, contractSize: m.contractSize && m.contractSize > 0 ? m.contractSize : 1 });
          }
          for (const [key, bm] of best) {
            const coin = key.split("|")[0]!;
            next.set(coin, [...(next.get(coin) ?? []), bm]);
          }
          const keep = new Set([...best.values()].map((bm) => bm.symbol));
          const setMarkets = (e as unknown as { setMarkets?: (m: unknown[]) => unknown }).setMarkets;
          if (typeof setMarkets === "function") setMarkets.call(e, Object.values(markets).filter((m) => keep.has(m.symbol)));
          marketStatus[cfg.id] = { markets: best.size, error: null, at: Date.now() };
          memStage(`markets ${cfg.id}`);
        } catch (err) {
          marketStatus[cfg.id] = { markets: 0, error: err instanceof Error ? err.message.slice(0, 200) : String(err), at: Date.now() };
        }
    }
    if (next.size) {
      byCoin.clear();
      for (const [k, v] of next) byCoin.set(k, v);
      marketsAt = Date.now();
    }
  })().finally(() => {
    loading = null;
  });
  return loading;
}

export function bookMarketsFor(coin: string): BookMarket[] {
  return byCoin.get(coin) ?? [];
}

function toLevels(rows: [number, number][], bm: BookMarket): Lv[] {
  const krw = bm.quote === "KRW" ? getKrwPerUsd() : 1;
  if (!(krw > 0)) return [];
  const out: Lv[] = [];
  for (const [p, q] of rows) {
    const price = Number(p) / krw;
    const qty = Number(q) * bm.contractSize;
    if (price > 0 && qty > 0) out.push([price, qty]);
  }
  return out;
}

/** Memory after a step of the recorder, in the logs (owner 2026-12-21: find which step pushes it past its limit). */
export function memStage(stage: string): void {
  (globalThis as unknown as { gc?: () => void }).gc?.();
  const mu = process.memoryUsage();
  logger.info({ stage, rssMb: Math.round(mu.rss / 2 ** 20), heapMb: Math.round(mu.heapUsed / 2 ** 20) }, "recorder: stage");
}

/** Live books are compared at most this often (placed-and-removed within a second is not seen as such). */
const LIVE_PROCESS_MS = 1_000;
const NEAR_PCT = 10;
/** Levels within ±10% of the best price only (CCXT books are sorted best first). */
function toLevelsNear(rows: [number, number][], bm: BookMarket, side: "bid" | "ask"): Lv[] {
  const best = rows[0]?.[0];
  if (!(best && best > 0)) return [];
  const lim = side === "bid" ? best * (1 - NEAR_PCT / 100) : best * (1 + NEAR_PCT / 100);
  let n = 0;
  while (n < rows.length && (side === "bid" ? rows[n]![0] >= lim : rows[n]![0] <= lim)) n++;
  return toLevels(rows.slice(0, n), bm);
}

function withTimeout<T>(p: Promise<T>, ms: number): Promise<T> {
  return Promise.race([p, new Promise<T>((_, rej) => setTimeout(() => rej(new Error(`timeout ${ms} ms`)), ms))]);
}

/** REST snapshots of the coin on every exchange and market; failures are reported per source, never thrown. */
export async function fetchBooks(coin: string, timeoutMs: number): Promise<{ books: SourceBook[]; failed: Record<string, string>; asked: number }> {
  await loadBookMarkets().catch(() => undefined);
  const list = bookMarketsFor(coin);
  const failed: Record<string, string> = {};
  const books: SourceBook[] = [];
  await Promise.all(
    list.map(async (bm) => {
      const k = `${bm.ex}/${bm.market}`;
      try {
        const e = await instance(bm.id);
        if (!e) throw new Error("no exchange");
        const ob = await withTimeout(e.fetchOrderBook(bm.symbol, REST_LIMIT[bm.id]), timeoutMs);
        books.push({ ex: bm.ex, market: bm.market, kind: "levels", via: "ccxt", at: Date.now(), bids: toLevels(ob.bids, bm), asks: toLevels(ob.asks, bm) });
      } catch (err) {
        failed[k] = err instanceof Error ? err.message.slice(0, 120) : String(err);
      }
    }),
  );
  return { books, failed, asked: list.length };
}

// ───────────────────────────────────────────────────────────────── live books (Stealth live candidates)
export type LiveEvent = [side: "bid" | "ask", price: number, usd: number, distPct: number];
interface LiveState {
  bm: BookMarket;
  coin: string;
  book: SourceBook | null;
  big: Map<string, number>;
  /** When each large level was first seen (for «placed and removed inside the minute»). */
  bornAt: Map<string, number>;
  events: { placed: LiveEvent[]; filled: LiveEvent[]; cancelled: LiveEvent[]; flash: number; updates: number };
  stop: boolean;
  error: string | null;
  bigUsd: number;
}
const live = new Map<string, LiveState>(); // `${coin}|${ex}|${market}`

function diffLive(st: LiveState, book: SourceBook): void {
  const bids = book.bids ?? [];
  const asks = book.asks ?? [];
  const bb = bids.reduce((m, l) => Math.max(m, l[0]), 0);
  const ba = asks.reduce((m, l) => (m === 0 ? l[0] : Math.min(m, l[0])), 0);
  if (!(bb > 0) || !(ba > bb)) return;
  const mid = (bb + ba) / 2;
  const now = Date.now();
  const big = new Map<string, number>();
  for (const [side, ls] of [["bid", bids], ["ask", asks]] as const) {
    for (const [p, q] of ls) {
      const u = p * q;
      if (u >= st.bigUsd && Math.abs(p - mid) / mid <= 0.05) big.set(`${side}|${p}`, u);
    }
  }
  const rg = takeLiveRange(st.bm.ex, st.bm.market, st.coin);
  const dist = (p: number) => Math.round((Math.abs(p - mid) / mid) * 10000) / 100;
  for (const [k, u] of big) {
    if (!st.big.has(k)) {
      const [side, ps] = k.split("|") as ["bid" | "ask", string];
      st.events.placed.push([side, Number(ps), Math.round(u), dist(Number(ps))]);
      st.bornAt.set(k, now);
    }
  }
  for (const [k, u] of st.big) {
    const nowU = big.get(k);
    if (nowU != null && nowU >= u * 0.5) continue;
    const [side, ps] = k.split("|") as ["bid" | "ask", string];
    const p = Number(ps);
    const hit = rg != null && (side === "bid" ? rg.l <= p : rg.h >= p);
    const ev: LiveEvent = [side, p, Math.round(u - (nowU ?? 0)), dist(p)];
    (hit ? st.events.filled : st.events.cancelled).push(ev);
    const born = st.bornAt.get(k);
    if (!hit && born != null && now - born < 60_000) st.events.flash++;
    if (nowU == null) st.bornAt.delete(k);
  }
  st.big = big;
  for (const arr of [st.events.placed, st.events.filled, st.events.cancelled]) if (arr.length > 200) arr.splice(0, arr.length - 200);
}

async function liveLoop(key: string): Promise<void> {
  const st = live.get(key);
  if (!st) return;
  const e = await instance(st.bm.id).catch(() => null);
  if (!e || typeof e.watchOrderBook !== "function") {
    st.error = "no websocket book in CCXT for this exchange";
    return;
  }
  let backoff = 2_000;
  let lastProcessed = 0;
  while (!st.stop) {
    try {
      const ob = await e.watchOrderBook(st.bm.symbol);
      st.events.updates++;
      // Owner 2026-12-21 (HOME: the bot choked during the impulse): CCXT keeps the book current on every update, but
      // our comparison runs at most once a second and only on levels within ±10% of the price — converting the whole
      // book on every update of hundreds of books was the CPU and memory load.
      const now = Date.now();
      if (now - lastProcessed < LIVE_PROCESS_MS) {
        if (st.book) st.book.at = now;
        continue;
      }
      lastProcessed = now;
      const book: SourceBook = { ex: st.bm.ex, market: st.bm.market, kind: "levels", via: "live", at: now, bids: toLevelsNear(ob.bids, st.bm, "bid"), asks: toLevelsNear(ob.asks, st.bm, "ask") };
      diffLive(st, book);
      st.book = book;
      st.error = null;
      backoff = 2_000;
    } catch (err) {
      st.error = err instanceof Error ? err.message.slice(0, 160) : String(err);
      await new Promise((r) => setTimeout(r, backoff));
      backoff = Math.min(backoff * 2, 60_000);
    }
  }
  try {
    await e.unWatchOrderBook?.(st.bm.symbol);
  } catch {
    /* not supported by every exchange */
  }
}

/** Keeps live books exactly for `coins` (bigUsd per coin); starts new ones, stops the rest. */
export async function syncLiveBooks(coins: { coin: string; bigUsd: number }[]): Promise<void> {
  await loadBookMarkets().catch(() => undefined);
  const want = new Set<string>();
  for (const c of coins) {
    for (const bm of bookMarketsFor(c.coin)) {
      const key = `${c.coin}|${bm.ex}|${bm.market}`;
      want.add(key);
      const st = live.get(key);
      if (st) {
        st.bigUsd = c.bigUsd;
        continue;
      }
      live.set(key, { bm, coin: c.coin, book: null, big: new Map(), bornAt: new Map(), events: { placed: [], filled: [], cancelled: [], flash: 0, updates: 0 }, stop: false, error: null, bigUsd: c.bigUsd });
      void liveLoop(key).catch((err) => logger.warn({ err, key }, "live book loop failed"));
    }
  }
  for (const [key, st] of live) {
    if (!want.has(key)) {
      st.stop = true;
      live.delete(key);
    }
  }
}

/** Live book of a coin per exchange / market plus the events since the last take (then cleared). */
export function takeLive(coin: string): { book: SourceBook | null; ex: string; market: Market; events: LiveState["events"]; error: string | null; ageMs: number | null }[] {
  const out: ReturnType<typeof takeLive> = [];
  for (const [key, st] of live) {
    if (!key.startsWith(`${coin}|`)) continue;
    out.push({ book: st.book, ex: st.bm.ex, market: st.bm.market, events: st.events, error: st.error, ageMs: st.book ? Date.now() - st.book.at : null });
    st.events = { placed: [], filled: [], cancelled: [], flash: 0, updates: 0 };
  }
  return out;
}

export function liveStatus(): { books: number; withData: number; errors: Record<string, number> } {
  let withData = 0;
  const errors: Record<string, number> = {};
  for (const st of live.values()) {
    if (st.book && Date.now() - st.book.at < 120_000) withData++;
    if (st.error) errors[`${st.bm.ex}/${st.bm.market}`] = (errors[`${st.bm.ex}/${st.bm.market}`] ?? 0) + 1;
  }
  return { books: live.size, withData, errors };
}
