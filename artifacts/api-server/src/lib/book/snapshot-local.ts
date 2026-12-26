/**
 * Runs in the recorder child process (owner 2026-12-21: CCXT and the exchange books never load in the bot process;
 * the bot asks through snapshot.ts). One call for every pattern (owner 2026-12-20): the coin's order book on every exchange we can reach, as the new
 * book metrics (metrics.ts) — replaces the old OB everywhere.
 *
 *   quick   resolves within `budgetMs` (default 3 s) with the sources that answered by then — used for the
 *           Telegram line and stored with the signal; a signal never waits longer for the book.
 *   full    all sources (CCXT exchanges, Binance heatmap and Bybit bands through CoinGlass), at most 25 s, plus the
 *           last 15 minutes of the minute book record when the coin is being recorded — written into the signal
 *           afterwards (attachBookToTrackedSignal).
 */
import { db } from "@workspace/db";
import { sql } from "drizzle-orm";
import {
  getCoinsMarketsOiRow,
  aggregatedVolume24hUsd,
} from "../coinglass_vol24h.js";
import { fetchBooks } from "./lite-books.js";
import { binanceHeatmap, bybitBands } from "./coinglass-books.js";
import {
  buildSnapshot,
  type BookSnapshot,
  type SourceBook,
} from "./metrics.js";

const FULL_MAX_MS = 25_000;
type Rows = { rows: Record<string, unknown>[] };

/** Normal minute turnover from Stealth live when it has one (set by stealth-live/index.ts). */
let normProvider: ((coin: string) => number | null) | null = null;
export function setBookNormProvider(f: (coin: string) => number | null): void {
  normProvider = f;
}

async function mcapOf(symbol: string, coin: string): Promise<number | null> {
  const row = getCoinsMarketsOiRow(coin, 30 * 60_000);
  if (row?.mcapUsd && row.mcapUsd > 0) return row.mcapUsd;
  try {
    const { fetchMarketCap } = await import("../whale_watch_v2.js");
    const r = await Promise.race([
      fetchMarketCap(symbol),
      new Promise<null>((res) => setTimeout(() => res(null), 1500)),
    ]);
    return r?.mcap && r.mcap > 0 ? r.mcap : null;
  } catch {
    return null;
  }
}

function minuteOf(
  symbol: string,
  coin: string,
): { usd: number | null; source: string | null } {
  const n = normProvider?.(coin) ?? null;
  if (n && n > 0)
    return { usd: n, source: "норма минуты Stealth live (прямые биржи)" };
  const v = aggregatedVolume24hUsd(
    symbol.includes("-") ? symbol : `${coin}-USDT`,
  );
  return v > 0
    ? { usd: v / 1440, source: "оборот фьючерсов 24ч CoinGlass / 1440" }
    : { usd: null, source: null };
}

async function dyn15(coin: string): Promise<BookSnapshot["dyn15"]> {
  try {
    const r = (await db.execute(sql`
      SELECT extract(epoch from minute_at) * 1000 AS t, ex, market, bands, orders
      FROM stealth_live_book_minutes
      WHERE coin = ${coin} AND ex <> 'cg' AND minute_at >= now() - interval '16 minutes'
      ORDER BY minute_at`)) as unknown as Rows;
    if (r.rows.length === 0) return null;
    const placed: [number, number] = [0, 0];
    const filled: [number, number] = [0, 0];
    const cancelled: [number, number] = [0, 0];
    const minutes = new Set<number>();
    const firstA = new Map<string, number>();
    const lastA = new Map<string, number>();
    const firstB = new Map<string, number>();
    const lastB = new Map<string, number>();
    for (const row of r.rows) {
      minutes.add(Math.floor(Number(row.t) / 60_000)); // hot rows (several a minute) count as one minute
      const o = (row.orders ?? {}) as {
        placed?: unknown[][];
        filled?: unknown[][];
        cancelled?: unknown[][];
      };
      for (const [arr, acc] of [
        [o.placed, placed],
        [o.filled, filled],
        [o.cancelled, cancelled],
      ] as const) {
        for (const e of arr ?? []) {
          acc[0]++;
          acc[1] += Number(e[2]) || 0;
        }
      }
      const b = (row.bands ?? {}) as {
        b?: number[];
        a?: number[];
        bids?: Record<string, number>;
        asks?: Record<string, number>;
      };
      const k = `${row.ex}/${row.market}`;
      const a2 = b.asks?.["2"] ?? b.a?.[3];
      const b2 = b.bids?.["2"] ?? b.b?.[3];
      if (a2 != null) {
        if (!firstA.has(k)) firstA.set(k, a2);
        lastA.set(k, a2);
      }
      if (b2 != null) {
        if (!firstB.has(k)) firstB.set(k, b2);
        lastB.set(k, b2);
      }
    }
    const change = (f: Map<string, number>, l: Map<string, number>) => {
      let a = 0;
      let z = 0;
      for (const [k, v] of f) {
        a += v;
        z += l.get(k) ?? v;
      }
      return a > 0 ? Math.round((z / a - 1) * 10000) / 100 : null;
    };
    return {
      minutes: minutes.size,
      placed,
      filled,
      cancelled,
      asks2ChangePct: change(firstA, lastA),
      bids2ChangePct: change(firstB, lastB),
    };
  } catch {
    return null;
  }
}

export interface BookRequest {
  quick: Promise<BookSnapshot>;
  full: Promise<BookSnapshot>;
}

/** Order book snapshot of a BingX symbol ("SOL-USDT") or a coin ("SOL"). Never throws. */
export function getBookSnapshotLocal(
  symbol: string,
  budgetMs = 3_000,
  opts: { coinglass?: boolean } = {},
): BookRequest {
  const useCg = opts.coinglass !== false;
  const coin = symbol.replace(/-?USDT$/i, "").toUpperCase();
  const books: SourceBook[] = [];
  const failed: Record<string, string> = {};
  let asked = 0;
  const mcapP = mcapOf(symbol, coin);
  const minute = minuteOf(symbol, coin);
  const tasks: Promise<void>[] = [];
  tasks.push(
    fetchBooks(coin, Math.max(1_000, budgetMs - 300))
      .then((r) => {
        books.push(...r.books);
        Object.assign(failed, r.failed);
        asked += r.asked;
      })
      .catch((err) => {
        failed.ccxt = err instanceof Error ? err.message : String(err);
      }),
  );
  for (const market of useCg ? (["fut", "spot"] as const) : ([] as const)) {
    asked++;
    tasks.push(
      binanceHeatmap(coin, market, { limit: 1, timeoutMs: FULL_MAX_MS })
        .then((r) => {
          if (r && r.length) books.push(r[r.length - 1]!);
          else
            failed[`binance/${market}`] = r
              ? "no data"
              : "not on Binance / CoinGlass";
        })
        .catch(() => {
          failed[`binance/${market}`] = "error";
        }),
    );
  }
  if (useCg) asked++;
  if (useCg)
    tasks.push(
      bybitBands(coin, "fut", 1)
        .then((r) => {
          if (r && r.length) books.push(r[r.length - 1]!);
          else
            failed["bybit-bands/fut"] = r
              ? "no data"
              : "not on Bybit / CoinGlass";
        })
        .catch(() => {
          failed["bybit-bands/fut"] = "error";
        }),
    );
  const all = Promise.allSettled(tasks);
  const make = async (complete: boolean, extra?: Partial<BookSnapshot>) => {
    const mcapUsd = await Promise.race([
      mcapP,
      new Promise<null>((res) => setTimeout(() => res(null), 500)),
    ]);
    const done = new Set(books.map((b) => `${b.ex}/${b.market}`));
    const f = { ...failed };
    if (!complete && useCg)
      for (const k of ["binance/fut", "binance/spot", "bybit-bands/fut"])
        if (!done.has(k) && !f[k]) f[k] = "не успел за бюджет — допишется";
    return {
      ...buildSnapshot(coin, [...books], {
        mcapUsd,
        minuteUsd: minute.usd,
        minuteSource: minute.source,
        asked,
        failed: f,
        complete,
      }),
      ...extra,
    };
  };
  const quick = Promise.race([
    all,
    new Promise((res) => setTimeout(res, budgetMs)),
  ]).then(() => make(false));
  const full = Promise.race([
    all,
    new Promise((res) => setTimeout(res, FULL_MAX_MS)),
  ]).then(async () => make(true, { dyn15: await dyn15(coin) }));
  return { quick, full };
}
