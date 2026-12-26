/**
 * Large limit orders of Bybit and Binance through CoinGlass into stealth_live_book_minutes (owner 2026-12-22).
 * No schema change: own `ex` values in the book table.
 *
 *  open   ex «bybit-llo-open», hourly, for open trades and Stealth live candidates (the coins where it matters now):
 *         the large orders tracked at that moment (Bybit futures and spot). orders = { open: [...] }.
 *  ended  ex «bybit-llo» / «binance-llo», once a day for the previous UTC day: every large order that finished or was
 *         canceled that day — for every coin that was watched that day (open trades, candidates of every pattern,
 *         Stealth live) plus the day's 50 biggest movers by BingX futures range (growth leaders are known only after the
 *         fact; CoinGlass keeps the ended orders, so they are fetched afterwards — 8 requests a coin instead of
 *         polling hundreds of coins every few minutes; the day's list is built without scanning the big tables).
 *         One row per coin × market × exchange at the day start,
 *         orders = { ended: [...] } (empty when CoinGlass had none: the coin was checked). extra.via = coinglass-llo-ended.
 *         Starts at 01:00 UTC, one coin a minute (the CoinGlass key is shared with the bot), marker
 *         `llo_day:<day>:done` when the day is complete (the GitHub archive waits for it).
 * Order arrays: see book/coinglass-llo.ts.
 */
import { db } from "@workspace/db";
import { sql } from "drizzle-orm";
import {
  lloEnded,
  lloOpen,
  lloStats,
  type LloExchange,
} from "../book/coinglass-llo.js";
import { writeBookRows, type BookRow } from "./store.js";

const MIN = 60_000;
const HOUR = 3_600_000;
const DAY = 86_400_000;
const OPEN_EVERY_MS = HOUR;
const TOP_MOVERS = 50;
type Rows = { rows: Record<string, unknown>[] };

export const lloStatus = {
  openCoins: 0,
  openAt: null as number | null,
  day: null as string | null,
  dayCoins: 0,
  dayLeft: 0,
  dayDone: false,
  stats: lloStats,
};

const openLast = new Map<string, number>();
let busy = false;
let dayQueue: { day: number; coins: string[] } | null = null;
const retries = new Map<string, number>();

async function openStep(
  watch: { coin: string; why: string[] }[],
  mcap: (coin: string) => number | null,
  m: number,
): Promise<void> {
  const prio = watch.filter(
    (w) => w.why.includes("position") || w.why.includes("stealth"),
  );
  for (const w of prio) {
    if (Date.now() - (openLast.get(w.coin) ?? 0) < OPEN_EVERY_MS - 30_000)
      continue;
    openLast.set(w.coin, Date.now());
    const rows: BookRow[] = [];
    for (const market of ["fut", "spot"] as const) {
      const open = await lloOpen(w.coin, market, "Bybit");
      if (!open) continue;
      rows.push({
        coin: w.coin,
        market,
        ex: "bybit-llo-open",
        mid: null,
        spreadBps: null,
        bands: null,
        orders: { open },
        extra: {
          via: "coinglass-llo-open",
          at: Date.now(),
          watch: w.why,
          mcap: mcap(w.coin),
        },
      });
    }
    await writeBookRows(m * MIN, rows);
    lloStatus.openCoins++;
    return; // one coin a minute
  }
  for (const k of [...openLast.keys()])
    if (!prio.some((w) => w.coin === k)) openLast.delete(k);
  lloStatus.openAt = Date.now();
}

/** Coins watched (open trades, candidates of every pattern, Stealth live) per UTC day — filled every minute. */
const watchedByDay = new Map<number, Set<string>>();
function noteWatched(watch: { coin: string }[]): void {
  const d = Math.floor(Date.now() / DAY) * DAY;
  let set = watchedByDay.get(d);
  if (!set) {
    set = new Set();
    watchedByDay.set(d, set);
    for (const k of [...watchedByDay.keys()])
      if (k < d - 2 * DAY) watchedByDay.delete(k);
  }
  for (const w of watch) set.add(w.coin);
}

/**
 * Owner 2026-12-23: the DB is slow (read timeouts every minute) — no scans of the big tables here. The day's coins:
 * watched coins kept in memory, CAB signals of that day (small table), and the 50 biggest movers by BingX futures
 * 24 h high / low at 01:00 UTC (≈ the day before).
 */
async function buildDay(day: number): Promise<string[]> {
  const from = new Date(day).toISOString();
  const to = new Date(day + DAY).toISOString();
  const coins = new Set<string>(watchedByDay.get(day) ?? []);
  try {
    const sig = (await db.execute(sql`
      SELECT DISTINCT replace(symbol, '-USDT', '') AS coin FROM tracked_signals
      WHERE detected_at >= ${from}::timestamptz AND detected_at < ${to}::timestamptz`)) as unknown as Rows;
    for (const r of sig.rows) coins.add(String(r.coin));
  } catch {
    /* the watched set is enough */
  }
  try {
    const res = await fetch(
      "https://open-api.bingx.com/openApi/swap/v2/quote/ticker",
      { signal: AbortSignal.timeout(15_000) },
    );
    const j = (await res.json()) as {
      data?: { symbol?: string; highPrice?: string; lowPrice?: string }[];
    };
    const movers = (j.data ?? [])
      .filter(
        (x) =>
          String(x.symbol ?? "").endsWith("-USDT") && Number(x.lowPrice) > 0,
      )
      .map((x) => ({
        coin: String(x.symbol).replace("-USDT", ""),
        r: Number(x.highPrice) / Number(x.lowPrice),
      }))
      .sort((x, y) => y.r - x.r)
      .slice(0, TOP_MOVERS);
    for (const m of movers) coins.add(m.coin);
  } catch {
    /* movers are an addition */
  }
  const done = (await db.execute(sql`
    SELECT DISTINCT coin FROM stealth_live_book_minutes
    WHERE minute_at = ${from}::timestamptz AND ex IN ('bybit-llo', 'binance-llo')`)) as unknown as Rows;
  const skip = new Set(done.rows.map((r) => String(r.coin)));
  return [...coins].filter((c) => !skip.has(c));
}

async function endedStep(mcap: (coin: string) => number | null): Promise<void> {
  const now = Date.now();
  const day = Math.floor(now / DAY) * DAY - DAY;
  if (now < day + DAY + HOUR) return; // from 01:00 UTC
  const label = new Date(day).toISOString().slice(0, 10);
  const marker = `llo_day:${label}:done`;
  if (!dayQueue || dayQueue.day !== day) {
    const doneRow = (await db.execute(
      sql`SELECT 1 FROM neon_recalc_markers WHERE name = ${marker}`,
    )) as unknown as Rows;
    if (doneRow.rows.length) {
      dayQueue = { day, coins: [] };
      lloStatus.day = label;
      lloStatus.dayDone = true;
      return;
    }
    const coins = await buildDay(day);
    dayQueue = { day, coins };
    lloStatus.day = label;
    lloStatus.dayCoins = coins.length;
    lloStatus.dayDone = false;
  }
  const coin = dayQueue.coins.shift();
  lloStatus.dayLeft = dayQueue.coins.length;
  if (!coin) {
    if (!lloStatus.dayDone) {
      await db.execute(
        sql`CREATE TABLE IF NOT EXISTS neon_recalc_markers (name text PRIMARY KEY, applied_at timestamptz NOT NULL DEFAULT now())`,
      );
      await db.execute(
        sql`INSERT INTO neon_recalc_markers (name) VALUES (${marker}) ON CONFLICT (name) DO NOTHING`,
      );
      lloStatus.dayDone = true;
    }
    return;
  }
  const rows: BookRow[] = [];
  let failed = 0;
  for (const exchange of ["Bybit", "Binance"] as LloExchange[]) {
    for (const market of ["fut", "spot"] as const) {
      const r = await lloEnded(coin, market, exchange, day, day + DAY);
      if (!r) continue; // no such pair (or CoinGlass refused every page): nothing written for it
      failed += r.failed;
      rows.push({
        coin,
        market,
        ex: `${exchange.toLowerCase()}-llo`,
        mid: null,
        spreadBps: null,
        bands: null,
        orders: { ended: r.orders },
        extra: {
          via: "coinglass-llo-ended",
          day: label,
          failedPages: r.failed,
          mcap: mcap(coin),
        },
        minuteMs: day,
      });
    }
  }
  // A coin with failed pages goes to the back of the queue (up to 2 more tries); then what came is written, with
  // extra.failedPages > 0 marking the gap.
  const tries = (retries.get(coin) ?? 0) + 1;
  if (failed > 0 && tries <= 2) {
    retries.set(coin, tries);
    dayQueue.coins.push(coin);
    return;
  }
  retries.delete(coin);
  await writeBookRows(day, rows);
}

/** Called every minute by the recorder; one CoinGlass coin step at a time. */
export async function lloStep(
  m: number,
  watch: { coin: string; why: string[] }[],
  mcap: (coin: string) => number | null,
): Promise<void> {
  noteWatched(watch);
  if (busy) return;
  busy = true;
  try {
    await openStep(watch, mcap, m);
    await endedStep(mcap);
  } finally {
    busy = false;
  }
}
