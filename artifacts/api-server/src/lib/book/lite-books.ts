/**
 * Order books of every exchange reachable from the server — own light REST clients (owner 2026-12-22).
 *
 * Replaces CCXT: in production the recorder measured 99 MB before CCXT and 422 MB after loading the markets of the
 * 13 exchanges, before a single book (a limit of 520 MB) — it was killed on the first minute of books every time.
 * Here every exchange costs two plain HTTP requests already written and used for the trade feeds
 * (stealth-live/exchanges.ts): the instrument list (once per 6 h, only the coins we trade) and the book.
 * Binance and Bybit refuse US servers — they come through CoinGlass (coinglass-books.ts).
 *
 *  fetchBooks(coin)   REST snapshot of the coin's book on every exchange / market (signals of all patterns and the
 *                     minute record). Levels within ±10% of the best price; contracts converted to coins; KRW to USD.
 * Kraken (≈1 REST request a second) keeps live WebSocket books of the watched coins (kraken-ws-books.ts). Elsewhere
 * changes inside a minute are seen only as the difference between two snapshots.
 */
import { logger } from "../logger.js";
import {
  ADAPTERS,
  getJson,
  refreshKrwRate,
  toUsd,
  type Adapter,
  type Inst,
  type Level,
} from "../stealth-live/exchanges.js";
import type { Lv, SourceBook } from "./metrics.js";
import { krakenLiveBook, krakenWsStatus } from "./kraken-ws-books.js";
import { cpu } from "../stealth-live/cpu.js";

type Market = "spot" | "fut";
interface Src {
  a: Adapter;
  inst: Inst;
}

const byCoin = new Map<string, Src[]>();
let marketsAt = 0;
let loading: Promise<void> | null = null;
export const marketStatus: Record<
  string,
  { markets: number; error: string | null; at: number }
> = {};

/** Requests at the same time per exchange and the minimum gap between their starts (Kraken allows ~1 a second). */
const PER_EX_PARALLEL = 3;
const GAP_MS: Record<string, number> = {
  kraken: 1_100,
  coinbase: 120,
  upbit: 120,
  bithumb: 120,
  bitfinex: 700,
  bitmart: 200,
  bitstamp: 100,
  hyperliquid: 100,
  htx: 60,
};
const DEFAULT_GAP_MS = 40;
const gates = new Map<string, { busy: number; last: number }>();
/** A slot of the exchange before `deadline`, or null (the request is skipped this time — it never holds a slot). */
async function acquire(
  ex: string,
  deadline: number,
): Promise<(() => void) | null> {
  const g = gates.get(ex) ?? { busy: 0, last: 0 };
  gates.set(ex, g);
  const gap = GAP_MS[ex] ?? DEFAULT_GAP_MS;
  for (;;) {
    const now = Date.now();
    if (g.busy < PER_EX_PARALLEL && now >= g.last + gap) {
      g.busy++;
      g.last = now;
      return () => {
        g.busy--;
      };
    }
    if (now > deadline) return null;
    await new Promise((r) =>
      setTimeout(r, Math.min(50, Math.max(5, g.last + gap - now))),
    );
  }
}

/** Coins of the bot (BingX USDT perpetuals). */
async function botCoins(): Promise<Set<string>> {
  const j = (await getJson(
    "https://open-api.bingx.com/openApi/swap/v2/quote/contracts",
  )) as { data?: { symbol?: string }[] };
  return new Set(
    (j.data ?? [])
      .map((x) => String(x.symbol ?? ""))
      .filter((s) => s.endsWith("-USDT"))
      .map((s) => s.slice(0, -5)),
  );
}

/** Instrument lists of every exchange (one adapter at a time), indexed by coin. `coins` — the coins to keep. */
export async function loadBookMarkets(
  force = false,
  coins?: Set<string>,
): Promise<void> {
  if (!force && Date.now() - marketsAt < 6 * 3_600_000 && byCoin.size) return;
  if (loading) return loading;
  loading = (async () => {
    await refreshKrwRate().catch(() => undefined);
    const want = coins ?? (await botCoins());
    const next = new Map<string, Src[]>();
    for (const a of ADAPTERS) {
      const k = `${a.ex}/${a.market}`;
      try {
        const insts = await a.discover(want);
        for (const inst of insts)
          next.set(inst.coin, [...(next.get(inst.coin) ?? []), { a, inst }]);
        marketStatus[k] = {
          markets: insts.length,
          error: null,
          at: Date.now(),
        };
      } catch (err) {
        marketStatus[k] = {
          markets: 0,
          error: err instanceof Error ? err.message.slice(0, 200) : String(err),
          at: Date.now(),
        };
      }
    }
    if (next.size) {
      byCoin.clear();
      for (const [c, v] of next) byCoin.set(c, v);
      marketsAt = Date.now();
    }
    memStage(`markets loaded: ${next.size} coins`);
  })().finally(() => {
    loading = null;
  });
  return loading;
}

const NEAR_PCT = 10;
/** Levels within ±10% of the best price, in USD and coins. */
function near(
  bids: Level[],
  asks: Level[],
  inst: Inst,
): { bids: Lv[]; asks: Lv[] } {
  const conv = (l: Level): Lv | null => {
    const p = toUsd(l[0], inst.quote);
    return p > 0 && l[1] > 0 ? [p, l[1]] : null;
  };
  const b = bids.map(conv).filter((x): x is Lv => x != null);
  const a = asks.map(conv).filter((x): x is Lv => x != null);
  const bb = b.reduce((m, l) => Math.max(m, l[0]), 0);
  const ba = a.reduce((m, l) => (m === 0 ? l[0] : Math.min(m, l[0])), 0);
  return {
    bids:
      bb > 0
        ? b
            .filter((l) => l[0] >= bb * (1 - NEAR_PCT / 100))
            .sort((x, y) => y[0] - x[0])
        : [],
    asks:
      ba > 0
        ? a
            .filter((l) => l[0] <= ba * (1 + NEAR_PCT / 100))
            .sort((x, y) => x[0] - y[0])
        : [],
  };
}

function withTimeout<T>(p: Promise<T>, ms: number): Promise<T> {
  let t: NodeJS.Timeout | undefined;
  return Promise.race([
    p,
    new Promise<T>(
      (_, rej) =>
        (t = setTimeout(() => rej(new Error(`timeout ${ms} ms`)), ms)),
    ),
  ]).finally(() => clearTimeout(t));
}

/** REST snapshots of the coin on every exchange and market; failures are reported per source, never thrown. */
export async function fetchBooks(
  coin: string,
  timeoutMs: number,
): Promise<{
  books: SourceBook[];
  failed: Record<string, string>;
  asked: number;
}> {
  await loadBookMarkets().catch(() => undefined);
  const list = byCoin.get(coin) ?? [];
  const failed: Record<string, string> = {};
  const books: SourceBook[] = [];
  await Promise.all(
    list.map(async ({ a, inst }) => {
      const k = `${a.ex}/${a.market}`;
      let release: (() => void) | null = null;
      try {
        // Owner 2026-12-22: Kraken from its live WebSocket book (kraken-ws-books.ts) — REST only without one.
        if (a.ex === "kraken") {
          const live = cpu("kraken-book:take", () =>
            krakenLiveBook(a.market, inst.sym),
          );
          if (live) {
            const n = near(live.bids, live.asks, inst);
            if (n.bids.length || n.asks.length) {
              books.push({
                ex: a.ex,
                market: a.market,
                kind: "levels",
                via: "live",
                at: Date.now(),
                bids: n.bids,
                asks: n.asks,
              });
              return;
            }
          }
        }
        const deadline = Date.now() + timeoutMs;
        release = await acquire(a.ex, deadline);
        if (!release) throw new Error("exchange busy — skipped this time");
        const d = await withTimeout(
          a.depth(inst),
          Math.max(1_000, deadline - Date.now()),
        );
        if (!d) throw new Error("empty book");
        const n = cpu(`rest-near:${a.ex}`, () => near(d.bids, d.asks, inst));
        if (!n.bids.length && !n.asks.length) throw new Error("no levels");
        books.push({
          ex: a.ex,
          market: a.market,
          kind: "levels",
          via: "rest",
          at: Date.now(),
          bids: n.bids,
          asks: n.asks,
        });
      } catch (err) {
        failed[k] =
          err instanceof Error ? err.message.slice(0, 120) : String(err);
      } finally {
        release?.();
      }
    }),
  );
  // Same ticker, different token or a dead book (INIT, 22.12: ~0.116 on most exchanges, 0.230 MEXC spot, 0.209
  // Crypto.com, 0.147 Kraken): a source whose mid is more than 5% from the median of the sources is dropped.
  const mids = books
    .map((b) => ({ b, mid: midOf(b) }))
    .filter((x) => x.mid > 0);
  if (mids.length >= 3) {
    const sorted = mids.map((x) => x.mid).sort((x, y) => x - y);
    const med =
      sorted.length % 2
        ? sorted[(sorted.length - 1) / 2]!
        : (sorted[sorted.length / 2 - 1]! + sorted[sorted.length / 2]!) / 2;
    for (const { b, mid } of mids) {
      if (Math.abs(mid / med - 1) > MAX_MID_OFF) {
        failed[`${b.ex}/${b.market}`] =
          `price ${mid.toPrecision(5)} is ${((mid / med - 1) * 100).toFixed(1)}% from the median ${med.toPrecision(5)} — other token or dead book`;
        books.splice(books.indexOf(b), 1);
      }
    }
  }
  return { books, failed, asked: list.length };
}

const MAX_MID_OFF = 0.05;
function midOf(b: SourceBook): number {
  const bid = b.bids?.[0]?.[0] ?? 0;
  const ask = b.asks?.[0]?.[0] ?? 0;
  return bid > 0 && ask > 0 ? (bid + ask) / 2 : bid || ask;
}

// No live books in this version: kept so callers need no change (bookMinute falls back to REST for every coin).
export async function syncLiveBooks(
  _coins: { coin: string; bigUsd: number }[],
): Promise<void> {}
export function takeLive(_coin: string): {
  book: SourceBook | null;
  ex: string;
  market: Market;
  events: {
    placed: unknown[];
    filled: unknown[];
    cancelled: unknown[];
    flash: number;
    updates: number;
  };
  error: string | null;
  ageMs: number | null;
}[] {
  return [];
}
export function liveStatus(): {
  books: number;
  withData: number;
  errors: Record<string, number>;
  kraken: typeof krakenWsStatus;
} {
  return {
    books: krakenWsStatus.books,
    withData: krakenWsStatus.synced,
    errors: {},
    kraken: krakenWsStatus,
  };
}

/** Memory after a step of the recorder, in the logs. */
export function memStage(stage: string): void {
  (globalThis as unknown as { gc?: () => void }).gc?.();
  const mu = process.memoryUsage();
  logger.info(
    {
      stage,
      rssMb: Math.round(mu.rss / 2 ** 20),
      heapMb: Math.round(mu.heapUsed / 2 ** 20),
    },
    "recorder: stage",
  );
}
