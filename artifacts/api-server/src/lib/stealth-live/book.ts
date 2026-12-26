/**
 * Stealth live: minute order book record of the candidates (owner 2026-12-20, «пишем стаканы сами»).
 *
 *  Reachable exchanges (own REST clients, book/lite-books.ts; earlier CCXT live WebSocket books) — every update is compared with the previous
 *    one, so large orders placed / filled / cancelled inside the minute are counted, and «flash» = a large order placed
 *    and cancelled within a minute. If a live book is not there, a REST snapshot is taken and compared with the
 *    previous minute's snapshot instead (marked split = between-snapshots).
 *  Binance (CoinGlass heatmap, full book per level) and Bybit (CoinGlass ±1/2/5 % bands): every 5 minutes the last 5
 *    one-minute snapshots, and 24 h back when a coin becomes a candidate (cgBookRows). For Binance, large orders gone
 *    between two minutes are «removed» (filled and cancelled cannot be told apart: no Binance trades here).
 * Large order = larger of 0.01% of market cap and 5% of the coin's normal hourly turnover (book/metrics.ts).
 */
import {
  fetchBooks,
  memStage,
  syncLiveBooks,
  takeLive,
} from "../book/lite-books.js";
import {
  binanceHeatmap,
  binanceHeatmapRange,
  bybitBands,
} from "../book/coinglass-books.js";
import { sourceMetrics, type SourceBook } from "../book/metrics.js";
import { takeRange } from "./feeds.js";
import type { BookRow } from "./store.js";

export {
  BIG_LEVEL_PCT_MCAP,
  BIG_LEVEL_PCT_HOURLY_TURNOVER,
} from "../book/metrics.js";
const LIVE_FRESH_MS = 90_000;

export interface BookStats {
  requests: number;
  ok: number;
  live: number;
  rest: number;
  failed: Record<string, number>;
}

type Ev = [string, number, number, number];
/** Previous snapshot's large levels per source (REST fallback and Binance heatmap diffs). */
const prev = new Map<string, Map<string, number>>();

function bigLevels(
  b: SourceBook,
  bigUsd: number,
): { big: Map<string, number>; mid: number | null } {
  const bids = b.bids ?? [];
  const asks = b.asks ?? [];
  const bb = bids.reduce((m, l) => Math.max(m, l[0]), 0);
  const ba = asks.reduce((m, l) => (m === 0 ? l[0] : Math.min(m, l[0])), 0);
  const big = new Map<string, number>();
  if (!(bb > 0) || !(ba > bb)) return { big, mid: null };
  const mid = (bb + ba) / 2;
  for (const [side, ls] of [
    ["bid", bids],
    ["ask", asks],
  ] as const) {
    for (const [p, q] of ls) {
      const u = p * q;
      if (u >= bigUsd && Math.abs(p - mid) / mid <= 0.05)
        big.set(`${side}|${p}`, u);
    }
  }
  return { big, mid };
}

/** Diff of large levels against the previous snapshot of the same source. splitFilled = false → «removed» only. */
function diffPrev(
  key: string,
  b: SourceBook,
  bigUsd: number,
  traded: { h: number; l: number } | null,
  splitFilled: boolean,
) {
  const { big, mid } = bigLevels(b, bigUsd);
  const old = prev.get(key);
  prev.set(key, big);
  const placed: Ev[] = [];
  const filled: Ev[] = [];
  const cancelled: Ev[] = [];
  const removed: Ev[] = [];
  if (!old || mid == null)
    return { placed, filled, cancelled, removed, firstSnapshot: !old };
  const dist = (p: number) =>
    Math.round((Math.abs(p - mid) / mid) * 10000) / 100;
  for (const [k, u] of big) {
    if (old.has(k)) continue;
    const [side, ps] = k.split("|") as [string, string];
    placed.push([side, Number(ps), Math.round(u), dist(Number(ps))]);
  }
  for (const [k, u] of old) {
    const now = big.get(k);
    if (now != null && now >= u * 0.5) continue;
    const [side, ps] = k.split("|") as [string, string];
    const p = Number(ps);
    const ev: Ev = [side, p, Math.round(u - (now ?? 0)), dist(p)];
    if (!splitFilled) removed.push(ev);
    else if (traded != null && (side === "bid" ? traded.l <= p : traded.h >= p))
      filled.push(ev);
    else cancelled.push(ev);
  }
  return { placed, filled, cancelled, removed, firstSnapshot: false };
}

function row(
  coin: string,
  b: SourceBook,
  bigUsd: number,
  events: Record<string, unknown>,
): BookRow {
  const m = sourceMetrics(b, bigUsd);
  return {
    coin,
    market: b.market,
    ex: b.ex,
    mid: m.mid,
    spreadBps: m.spreadBps,
    bands: {
      bids: m.bids,
      asks: m.asks,
      reach: [m.reachBidPct, m.reachAskPct],
      lv: m.levels,
      kind: m.kind,
    },
    orders: {
      bigUsd: Math.round(bigUsd),
      bigBid: m.bigBid,
      bigAsk: m.bigAsk,
      ladder: [m.ladderBid, m.ladderAsk],
      wallAsk: m.wallAsk,
      wallBid: m.wallBid,
      ...events,
    },
    extra: { at: b.at, via: b.via },
  };
}

/** Minute record of the reachable exchanges for the candidates (live books, REST fallback). */
/** At most this many coins are fetched over REST at the same time (the first minute after a start used to fetch every
 * coin on every exchange at once — thousands of parallel requests, the recorder's memory spike, owner 2026-12-21). */
const REST_PARALLEL = 10;
let syncLogged = false;
async function inPool<T>(
  items: T[],
  n: number,
  fn: (x: T) => Promise<void>,
): Promise<void> {
  let i = 0;
  await Promise.all(
    Array.from({ length: Math.min(n, items.length) }, async () => {
      while (i < items.length) await fn(items[i++]!);
    }),
  );
}

/**
 * One minute of order books: `live` coins from the live WebSocket books (REST for sources without a fresh live book),
 * `rest` coins from one REST snapshot of every exchange (the scanner candidates beyond the live budget, in rotation).
 */
export async function bookMinute(
  coins: { coin: string; bigUsd: number }[],
  stats: BookStats,
  rest: { coin: string; bigUsd: number }[] = [],
): Promise<BookRow[]> {
  await syncLiveBooks(coins);
  if (!syncLogged) {
    syncLogged = true;
    memStage(`live books subscribed: ${coins.length} coins`);
  }
  const rows: BookRow[] = [];
  const restOnly = new Set(rest.map((c) => c.coin));
  await inPool([...coins, ...rest], REST_PARALLEL, async ({ coin, bigUsd }) => {
    const lives = restOnly.has(coin) ? [] : takeLive(coin);
    const missing = new Set<string>();
    for (const l of lives) {
      const k = `${l.ex}/${l.market}`;
      if (l.book && l.ageMs != null && l.ageMs < LIVE_FRESH_MS) {
        stats.live++;
        stats.ok++;
        rows.push(
          row(coin, l.book, bigUsd, {
            placed: l.events.placed.slice(-50),
            filled: l.events.filled.slice(-50),
            cancelled: l.events.cancelled.slice(-50),
            flash: l.events.flash,
            updates: l.events.updates,
            split: "live",
          }),
        );
      } else {
        missing.add(k);
        if (l.error) stats.failed[k] = (stats.failed[k] ?? 0) + 1;
      }
    }
    // REST fallback for sources without a fresh live book (and while live books are still starting).
    if (lives.length === 0 || missing.size) {
      stats.requests++;
      const r = await fetchBooks(coin, 9_000);
      for (const k of Object.keys(r.failed))
        stats.failed[k] = (stats.failed[k] ?? 0) + 1;
      for (const b of r.books) {
        const k = `${b.ex}/${b.market}`;
        if (lives.length && !missing.has(k)) continue;
        stats.rest++;
        stats.ok++;
        const d = diffPrev(
          `${coin}|${k}`,
          b,
          bigUsd,
          takeRange(b.ex, b.market, coin),
          true,
        );
        rows.push(
          row(coin, b, bigUsd, {
            placed: d.placed.slice(0, 50),
            filled: d.filled.slice(0, 50),
            cancelled: d.cancelled.slice(0, 50),
            firstSnapshot: d.firstSnapshot,
            split: "between-snapshots",
          }),
        );
      }
    }
  });
  return rows;
}

/** Binance heatmap and Bybit bands for one coin: the last `minutes` one-minute snapshots as book rows (per minute). */
export async function cgBookRows(
  coin: string,
  bigUsd: number,
  minutes: number,
): Promise<BookRow[]> {
  const rows: BookRow[] = [];
  for (const market of ["fut", "spot"] as const) {
    const snaps =
      minutes > 100
        ? await binanceHeatmapRange(coin, market, minutes)
        : ((await binanceHeatmap(coin, market, { limit: minutes })) ?? []);
    for (const b of snaps) {
      const d = diffPrev(`${coin}|binance/${market}`, b, bigUsd, null, false);
      rows.push({
        ...row(coin, b, bigUsd, {
          placed: d.placed.slice(0, 50),
          removed: d.removed.slice(0, 50),
          firstSnapshot: d.firstSnapshot,
          split: "removed-only (no Binance trades)",
        }),
        minuteMs: Math.floor(b.at / 60_000) * 60_000,
      });
    }
  }
  const bands = (await bybitBands(coin, "fut", Math.min(1000, minutes))) ?? [];
  for (const b of bands)
    rows.push({
      ...row(coin, b, bigUsd, {}),
      minuteMs: Math.floor(b.at / 60_000) * 60_000,
    });
  return rows;
}

/** Forgets previous snapshots of coins that left the candidate list. */
export function forgetBooks(keep: Set<string>): void {
  for (const k of [...prev.keys()])
    if (!keep.has(k.split("|")[0]!)) prev.delete(k);
}

/**
 * Hot mode (stealth-live/hot.ts, owner 2026-12-26): one REST snapshot of every reachable exchange, spot and futures,
 * for each hot coin; rows stamped at the snapshot's second (several rows per minute), diffs against the previous
 * snapshot of the same source (minute round or hot round alike).
 */
export async function hotBookRound(
  coins: { coin: string; bigUsd: number }[],
): Promise<BookRow[]> {
  const rows: BookRow[] = [];
  await inPool(coins, REST_PARALLEL, async ({ coin, bigUsd }) => {
    const r = await fetchBooks(coin, 8_000);
    for (const b of r.books) {
      const k = `${b.ex}/${b.market}`;
      const d = diffPrev(
        `${coin}|${k}`,
        b,
        bigUsd,
        takeRange(b.ex, b.market, coin),
        true,
      );
      rows.push({
        ...row(coin, b, bigUsd, {
          placed: d.placed.slice(0, 50),
          filled: d.filled.slice(0, 50),
          cancelled: d.cancelled.slice(0, 50),
          firstSnapshot: d.firstSnapshot,
          split: "between-snapshots",
        }),
        minuteMs: Math.floor(b.at / 1000) * 1000,
      });
    }
  });
  return rows;
}
