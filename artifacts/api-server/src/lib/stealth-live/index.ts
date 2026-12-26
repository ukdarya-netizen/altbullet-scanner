/**
 * Stealth live runner (owner 2026-12-20): record-only, dashboard only — no Telegram, no trading bot, no
 * tracked_signals. The old Stealth v3 is not changed.
 *
 *  every 5 s     «confirm» on the still-open minute (signal within seconds of the burst; detect.ts)
 *  minute close  close the minute of all feeds → candidate order books start at once, all exchanges in parallel →
 *                CoinGlass OI / market cap (waits at most 25 s; the minute is written without it otherwise) →
 *                stealth_live_minutes → «pre» and fallback «confirm» → outcomes (BingX price, stop −15%,
 *                +10/15/20/30/50%, 72 h) → ±24 h windows
 *  first start   norms seeded from the exchanges' own 1-minute candles (same exchanges as the live feed), so there is
 *                no multi-hour wait; later restarts warm the ring from the table.
 * Minute processing is queued: a slow minute never loses the next one. Not started in development.
 */
import { createHash } from "node:crypto";
import { db, pool } from "@workspace/db";
import { sql } from "drizzle-orm";
import { logger } from "../logger.js";
import { getFutureTickers } from "../bingx.js";
import { KLINES, type Inst } from "./exchanges.js";
import {
  startFeeds,
  flushMinute,
  peekMinute,
  unhealthyAdapters,
  setFallbackBig,
  getInstruments,
  getAdapterStatus,
  getLateTrades,
  recomputeBigThresholds,
  exportHist,
  importHist,
  type CoinMin,
} from "./feeds.js";
import { oiSnapshot, candidateMinute, dailyTurnover } from "./cg-minute.js";
import { bookMinute, cgBookRows, forgetBooks, type BookStats } from "./book.js";
import { bigLevelUsd as bigLevelFor } from "../book/metrics.js";
import { setBookNormProvider } from "../book/snapshot-local.js";
import { liveStatus, marketStatus, memStage } from "../book/lite-books.js";
import { cgBookStats } from "../book/coinglass-books.js";
import { runBybitArchiveNight, archiveStatus } from "./archive-bybit.js";
import { ADAPTERS } from "./exchanges.js";
import { lloStep, lloStatus } from "./llo.js";
import { impulseStep, impulseStatus, impulseWarm } from "./impulse.js";
import {
  startHotBooks,
  hotCoins,
  hotStatus,
  bookTestStatus,
  noteBookFills,
} from "./hot.js";
import {
  pushMinute,
  setOi,
  seedMinute,
  finishSeed,
  ringMinutes,
  toLive,
  detectIntra,
  detectClose,
  getCandidates,
  ringNorms,
  dayNorms,
  loadBucket,
  RING,
  minuteHLC,
  markSignalSeen,
  knownCoins,
  TH,
  type Norms,
  type QuietInfo,
  type SignalDraft,
} from "./detect.js";
import {
  ensureStealthLiveSchema,
  writeMinute,
  writeBookRows,
  pruneOld,
  upsertDaily,
  loadDaily,
  loadRecentMinutes,
  loadHourBuckets,
  insertSignal,
  openSignals,
  updateSignal,
  saveWindow,
  refreshWindowBook,
  type BookRow,
  type OiMcap,
} from "./store.js";

const MIN = 60_000;
const DAY = 86_400_000;
const BOOK_COINS = 20;
const CG_COINS = 8;
const TRACK_MS = 72 * 3_600_000;
const STOP_PCT = 15;
const UPS = [10, 15, 20, 30, 50];
const INTRA_MS = 5_000;
/** The minute is closed this long after its end, so trades still in flight from the exchanges are counted. */
const CLOSE_DELAY_MS = 2_000;
/** Fallback large market order while a coin's own trade history on an exchange is short. */
const FALLBACK_BIG_PCT_MCAP = 0.001;
const FALLBACK_BIG_X_MINUTE = 0.5;

let coinSet = new Set<string>();
const norms = new Map<string, Norms>();
const quiet = new Map<string, QuietInfo>();
const dailyMeans = new Map<string, number[]>();
const lastOi = new Map<string, OiMcap>();
const mcaps = new Map<string, number | null>();
let instsByCoin = new Map<string, Inst[]>();
let running = false;
let bookBusy = false;
let tickBusy = false;
let cgDailyBusy = false;
const cgQueue: string[] = [];
let cgQueueDay = "";

export interface LiveStatus {
  startedAt: number | null;
  lastMinute: number | null;
  lastRows: number;
  lastSignals: number;
  coins: number;
  coinsWithTrades: number;
  coinsWithNorm: number;
  lateTrades: number;
  gapAdapters: string[];
  seed: {
    state: "idle" | "running" | "done" | "skipped";
    coins: number;
    sources: number;
    failed: Record<string, number>;
    at: number | null;
  };
  intra: { lastAt: number | null; ms: number };
  book: BookStats & {
    coins: number;
    rows: number;
    at: number | null;
    ms: number;
  };
  /** Binance heatmap / Bybit bands through CoinGlass for the candidates (every 5 min; 24 h back for new ones). */
  cgBook: {
    coins: number;
    rows: number;
    backfilled: number;
    at: number | null;
  };
  normSince?: number | null;
  cg: { coins: number; ok: number; at: number | null };
  /** Coins whose book is recorded every minute and why (owner 2026-12-21: every candidate of every pattern and every open trade). */
  watch: {
    positions: number;
    stealth: number;
    candidates: number;
    total: number;
    candidatesAt: number | null;
    live?: number;
    restPerMinute?: number;
    rssMb?: number;
  };
  /** Minutes of the last hour: written, dropped because processing fell behind (should be 60 / 0). */
  health: {
    written60: number;
    dropped60: number;
    bookSkipped60: number;
    rssMb: number;
    heapMb: number;
  };
  dailyQueue: number;
  errors: string[];
}
const st: LiveStatus = {
  startedAt: null,
  lastMinute: null,
  lastRows: 0,
  lastSignals: 0,
  coins: 0,
  coinsWithTrades: 0,
  coinsWithNorm: 0,
  lateTrades: 0,
  gapAdapters: [],
  seed: { state: "idle", coins: 0, sources: 0, failed: {}, at: null },
  intra: { lastAt: null, ms: 0 },
  book: {
    requests: 0,
    ok: 0,
    live: 0,
    rest: 0,
    failed: {},
    coins: 0,
    rows: 0,
    at: null,
    ms: 0,
  },
  cgBook: { coins: 0, rows: 0, backfilled: 0, at: null },
  cg: { coins: 0, ok: 0, at: null },
  watch: {
    positions: 0,
    stealth: 0,
    candidates: 0,
    total: 0,
    candidatesAt: null,
  },
  health: { written60: 0, dropped60: 0, bookSkipped60: 0, rssMb: 0, heapMb: 0 },
  dailyQueue: 0,
  errors: [],
};
function err(where: string, e: unknown): void {
  const msg =
    `${new Date().toISOString().slice(11, 19)} ${where}: ${e instanceof Error ? e.message : String(e)}`.slice(
      0,
      300,
    );
  st.errors = [msg, ...st.errors].slice(0, 20);
  logger.warn({ err: e }, `stealth-live ${where} failed`);
}

/** Minute stamps of the last hour, for the health line. */
const writtenAt: number[] = [];
const droppedAt: number[] = [];
const bookSkippedAt: number[] = [];
function lastHour(a: number[]): number {
  const from = Date.now() - 3_600_000;
  while (a.length && a[0]! < from) a.shift();
  return a.length;
}

// ───────────────────────────────────────────── watch list (owner 2026-12-21)
/** Scanner candidates of every pattern, pushed by the bot process every minute (BingX symbols → coins). */
let externalWatch: string[] = [];
/** How many watched coins get live WebSocket books (adapted to the recorder's memory every minute). */
let liveLimit = 30;
let firstRoundLogged = false;
export function setExternalWatch(symbols: string[]): void {
  externalWatch = [
    ...new Set(
      symbols
        .map((s) => s.replace(/-?USDT$/i, "").toUpperCase())
        .filter(Boolean),
    ),
  ];
  st.watch.candidatesAt = Date.now();
}
/** Open trades of every pattern (tracked_signals active / in_run), read every minute. */
let positionCoins: string[] = [];
/** Coins with an open Stealth (owner 2026-12-26: they leave the hot mode — no new Stealth while one is open; their book is still recorded every minute as an open trade). */
let stealthOpenCoins = new Set<string>();
async function refreshPositions(): Promise<void> {
  try {
    const r = (await db.execute(
      sql`SELECT DISTINCT symbol, sentiment_key FROM tracked_signals WHERE status IN ('active', 'in_run')`,
    )) as unknown as {
      rows: { symbol: string; sentiment_key: string | null }[];
    };
    const coinOf = (x: { symbol: string }) =>
      String(x.symbol)
        .replace(/-?USDT$/i, "")
        .toUpperCase();
    positionCoins = [...new Set(r.rows.map(coinOf))];
    stealthOpenCoins = new Set(
      r.rows.filter((x) => x.sentiment_key === "stealth_breakout").map(coinOf),
    );
  } catch (e) {
    err("positions", e);
  }
}
type WatchWhy = "position" | "stealth" | "hot" | "candidate";
/** Every coin to record, open trades first, then Stealth live candidates, then the scanner candidates. */
function watchList(): { coin: string; why: WatchWhy[] }[] {
  const out = new Map<string, WatchWhy[]>();
  const add = (coin: string, why: WatchWhy) => {
    if (!coinSet.has(coin)) return;
    const w = out.get(coin);
    if (w) {
      if (!w.includes(why)) w.push(why);
    } else out.set(coin, [why]);
  };
  for (const c of positionCoins) add(c, "position");
  for (const c of getCandidates().slice(0, BOOK_COINS)) add(c.coin, "stealth");
  // Owner 2026-12-26: coins ≥ +2 % above their 60-min low (hot.ts) — every exchange every minute and every 15 s.
  for (const c of hotCoins()) add(c, "hot");
  for (const c of externalWatch) add(c, "candidate");
  const list = [...out.entries()].map(([coin, why]) => ({ coin, why }));
  st.watch = {
    ...st.watch,
    positions: list.filter((x) => x.why.includes("position")).length,
    stealth: list.filter((x) => x.why.includes("stealth")).length,
    candidates: list.filter((x) => x.why.includes("candidate")).length,
    total: list.length,
  };
  return list;
}

export function getLiveStatus() {
  const mu = process.memoryUsage();
  st.health = {
    written60: lastHour(writtenAt),
    dropped60: lastHour(droppedAt),
    bookSkipped60: lastHour(bookSkippedAt),
    rssMb: Math.round(mu.rss / 2 ** 20),
    heapMb: Math.round(mu.heapUsed / 2 ** 20),
  };
  return {
    ...st,
    adapters: getAdapterStatus(),
    candidates: getCandidates().slice(0, 50),
    knownCoins: knownCoins(),
    liveBooks: liveStatus(),
    bookMarkets: marketStatus,
    coinglassBooks: cgBookStats,
    largeOrders: lloStatus,
    impulses: impulseStatus,
    bybitArchive: archiveStatus,
    hotBooks: {
      ...hotStatus,
      coinglassAgeSec: Object.fromEntries(cgHotAge),
      bookTest: bookTestStatus,
    },
  };
}

/**
 * Binance heatmap + Bybit bands (CoinGlass) for every watched coin (one request returns up to 100 one-minute snapshots):
 * open trades and Stealth live candidates every 5 min (last 5 minutes; 24 h back once when the coin is new), scanner
 * candidates every 60 min (last 65 minutes). Rows of the same minute are written once (primary key).
 */
const CG_PRIO_EVERY_MS = 5 * MIN;
const CG_REST_EVERY_MS = 60 * MIN;
/** Hot coins (hot.ts): Binance heatmap + Bybit bands every 2 min — 5 CoinGlass requests a coin (recorder share 75/min). */
const CG_HOT_EVERY_MS = 2 * MIN;
const cgBackfilled = new Map<string, number>();
const cgLastAt = new Map<string, number>();
let cgBookBusy = false;
/** Seconds between now and the newest CoinGlass snapshot of each hot coin (Binance heatmap / Bybit bands delay). */
const cgHotAge = new Map<string, Record<string, number | null>>();
async function cgBooks(m: number): Promise<void> {
  if (cgBookBusy) return;
  cgBookBusy = true;
  try {
    let rows = 0;
    let coins = 0;
    for (const w of watchList()) {
      const hot = w.why.includes("hot");
      const prio =
        hot || w.why.includes("position") || w.why.includes("stealth");
      const last = cgLastAt.get(w.coin) ?? 0;
      if (
        Date.now() - last <
        (hot ? CG_HOT_EVERY_MS : prio ? CG_PRIO_EVERY_MS : CG_REST_EVERY_MS) -
          30_000
      )
        continue;
      const big = bigLevelUsd(w.coin);
      // No 24 h backfill for now: 1440 full-book heatmap snapshots per market in memory at once is a spike the recorder
      // cannot afford next to the bot (owner 2026-12-21); new coins start with the last 100 minutes.
      const fresh = false;
      const minutes = fresh
        ? 1440
        : prio
          ? Math.min(100, Math.max(5, Math.ceil((Date.now() - last) / MIN) + 1))
          : 65;
      const part = await cgBookRows(w.coin, big, minutes).catch((e) => {
        err("cg book", e);
        return [];
      });
      cgLastAt.set(w.coin, Date.now());
      if (hot) {
        const newest: Record<string, number> = {};
        for (const r of part) {
          const k = `${r.ex}/${r.market}`;
          newest[k] = Math.max(newest[k] ?? 0, r.minuteMs ?? 0);
        }
        const ageSec = Object.fromEntries(
          Object.entries(newest).map(([k, t]) => [
            k,
            t ? Math.round((Date.now() - t) / 1000) : null,
          ]),
        );
        cgHotAge.set(w.coin, ageSec);
        logger.info(
          { coin: w.coin, ageSec, rows: part.length },
          "recorder: hot coinglass books",
        );
      }
      if (fresh && part.length) {
        cgBackfilled.set(w.coin, Date.now());
        st.cgBook.backfilled++;
      }
      for (const r of part)
        r.extra = {
          ...((r.extra as Record<string, unknown>) ?? {}),
          watch: w.why,
        };
      await writeBookRows(m * MIN, part);
      rows += part.length;
      coins++;
    }
    for (const k of [...cgLastAt.keys()])
      if (!coinSet.has(k)) cgLastAt.delete(k);
    st.cgBook = { ...st.cgBook, coins, rows, at: Date.now() };
  } finally {
    cgBookBusy = false;
  }
}

const dayStr = (ms: number) => new Date(ms).toISOString().slice(0, 10);
function medianOf(a: number[]): number | null {
  if (!a.length) return null;
  const s = [...a].sort((x, y) => x - y);
  const k = Math.floor(s.length / 2);
  return s.length % 2 ? s[k]! : (s[k - 1]! + s[k]!) / 2;
}

async function loadCoins(): Promise<Set<string>> {
  const t = await getFutureTickers();
  return new Set(
    t
      .map((x) => String(x.symbol))
      .filter((s) => s.endsWith("-USDT"))
      .map((s) => s.slice(0, -5)),
  );
}

function setQuiet(coin: string, list: { day: string; v: number }[]): void {
  const sorted = list
    .filter((x) => x.v > 0)
    .sort((a, b) => a.day.localeCompare(b.day));
  if (sorted.length < 6) {
    quiet.set(coin, {
      quiet: null,
      yesterdayUsd: sorted.at(-1)?.v ?? null,
      median20Usd: null,
      days: sorted.length,
    });
    return;
  }
  const y = sorted.at(-1)!;
  const med = medianOf(sorted.slice(-21, -1).map((x) => x.v));
  quiet.set(coin, {
    quiet: med != null ? y.v < med : null,
    yesterdayUsd: Math.round(y.v),
    median20Usd: med != null ? Math.round(med) : null,
    days: Math.min(20, sorted.length - 1),
  });
}

/**
 * Owner 2026-12-22: the norms are comparable with the live turnover only over the same set of exchanges. When the
 * set changes (new adapters), the time of the change is kept (marker `stealth_live_exchanges:<set hash>`): daily
 * norms of days before it and minutes before it are not used — the norm is rebuilt from candles of every exchange and
 * the live minutes (no false «×N turnover» from exchanges the old norm did not have).
 */
let normSince = 0;
async function loadNormSince(): Promise<void> {
  const set = ADAPTERS.map((a) => `${a.ex}/${a.market}`)
    .sort()
    .join(",");
  const name = `stealth_live_exchanges:${createHash("sha1").update(set).digest("hex").slice(0, 12)}`;
  await db.execute(
    sql`CREATE TABLE IF NOT EXISTS neon_recalc_markers (name text PRIMARY KEY, applied_at timestamptz NOT NULL DEFAULT now())`,
  );
  await db.execute(
    sql`INSERT INTO neon_recalc_markers (name) VALUES (${name}) ON CONFLICT (name) DO NOTHING`,
  );
  const r = (await db.execute(
    sql`SELECT applied_at FROM neon_recalc_markers WHERE name = ${name}`,
  )) as unknown as { rows: { applied_at: Date | string }[] };
  normSince = r.rows[0] ? new Date(r.rows[0].applied_at).getTime() : 0;
  st.normSince = normSince || null;
}
/** First UTC day fully on the current exchange set. */
const firstFullDay = () => Math.ceil(normSince / DAY) * DAY;

async function warmFromDb(): Promise<void> {
  await loadNormSince().catch((e) => err("norm since", e));
  const rows = await loadDaily(dayStr(Date.now() - 25 * DAY));
  const today = Math.floor(Date.now() / DAY);
  const cg = new Map<string, { day: string; v: number }[]>();
  for (const r of rows) {
    const coin = String(r.coin);
    const day =
      typeof r.day === "string"
        ? r.day.slice(0, 10)
        : dayStr(new Date(r.day as Date).getTime());
    const dIdx = Math.floor(Date.parse(day) / DAY);
    // direct_minute_median holds the trimmed mean minute (see detect.ts) — the column name is historical.
    const mean = Number(r.direct_minute_median);
    if (Number.isFinite(mean) && mean > 0 && dIdx * DAY >= firstFullDay())
      dailyMeans.set(coin, [...(dailyMeans.get(coin) ?? []), mean].slice(-20));
    if (r.cg_spot_usd != null || r.cg_fut_usd != null)
      cg.set(coin, [
        ...(cg.get(coin) ?? []),
        { day, v: (Number(r.cg_spot_usd) || 0) + (Number(r.cg_fut_usd) || 0) },
      ]);
    if (r.hist && today - dIdx <= 3)
      importHist(dIdx, r.hist as Record<string, number[]>);
  }
  for (const [coin, l] of cg) setQuiet(coin, l);
  recomputeBigThresholds();
  // Norms: hour buckets computed in the DB; the detection ring: only its last RING minutes (owner 2026-12-22, memory).
  // The DB can be slow (23.12: «Query read timeout» every minute): without the buckets the norms come from the daily
  // values and the live minutes; the ring below is loaded either way.
  try {
    for (const b of await loadHourBuckets(25, normSince)) {
      const top = Array.isArray(b.top)
        ? (b.top as unknown[]).map(Number).filter(Number.isFinite)
        : [];
      loadBucket(String(b.coin), Number(b.h), {
        cnt: Number(b.cnt) || 0,
        sum: Number(b.sum) || 0,
        spot: Number(b.spot) || 0,
        fut: Number(b.fut) || 0,
        trades: Number(b.n) || 0,
        top,
      });
    }
  } catch (e) {
    err("warm buckets", e);
  }
  // Owner 2026-12-25: the impulse window (240 min of BingX closes) is filled from the DB, so a restart misses no impulse.
  await impulseWarm(Math.floor(Date.now() / 60_000)).catch((e) =>
    err("impulse warm", e),
  );
  memStage("warm: hour buckets");
  const mins = await loadRecentMinutes(RING);
  const byKey = new Map<
    string,
    {
      spot: Record<string, unknown> | null;
      fut: Record<string, unknown> | null;
    }
  >();
  for (const r of mins) {
    const k = `${r.coin}|${Math.round(Number(r.t) / MIN)}`;
    const e = byKey.get(k) ?? { spot: null, fut: null };
    e[r.market === "spot" ? "spot" : "fut"] = r;
    byKey.set(k, e);
  }
  const num = (v: unknown) => (Number.isFinite(Number(v)) ? Number(v) : 0);
  for (const [k, e] of byKey) {
    const [coin, ms] = k.split("|") as [string, string];
    const sp = e.spot;
    const fu = e.fut;
    const bingx =
      fu && fu.price_ex === "bingx" && num(fu.c) > 0
        ? { c: num(fu.c), h: num(fu.h), l: num(fu.l) }
        : null;
    const gap = Boolean(fu?.gap || sp?.gap);
    pushMinute(
      coin,
      Number(ms),
      {
        spot: sp ? num(sp.buy_usd) + num(sp.sell_usd) : 0,
        fut: fu ? num(fu.buy_usd) + num(fu.sell_usd) : 0,
        buy: num(sp?.buy_usd) + num(fu?.buy_usd),
        sell: num(sp?.sell_usd) + num(fu?.sell_usd),
        n: num(sp?.n) + num(fu?.n),
        bbN: num(sp?.big_buy_n) + num(fu?.big_buy_n),
        bbU: num(sp?.big_buy_usd) + num(fu?.big_buy_usd),
        spotBuy: num(sp?.buy_usd),
        futBuy: num(fu?.buy_usd),
        oi: fu?.oi_usd != null ? num(fu.oi_usd) : null,
        bingx,
        anyClose: num(fu?.c) || num(sp?.c) || null,
        gap,
      },
      false,
    );
  }
  for (const s of await openSignals())
    markSignalSeen(String(s.coin), String(s.layer), Number(s.t));
}

/**
 * First start (or coins without 6 h of minutes): last ~24 h of 1-minute candles from every exchange and market of the
 * coin, the same sources as the live feed (Kraken futures has no candle loader: a few coins miss that share).
 */
async function seedNorms(): Promise<void> {
  const nowM = Math.floor(Date.now() / MIN) - 1;
  const need = [...coinSet].filter(
    (c) =>
      !dailyMeans.get(c)?.length && ringMinutes(c, nowM) < TH.normMinMinutes,
  );
  if (need.length === 0) {
    st.seed = { ...st.seed, state: "skipped", at: Date.now() };
    return;
  }
  st.seed = {
    state: "running",
    coins: need.length,
    sources: 0,
    failed: {},
    at: Date.now(),
  };
  const byEx = new Map<string, Inst[]>();
  for (const coin of need)
    for (const i of instsByCoin.get(coin) ?? [])
      byEx.set(`${i.ex}|${i.market}`, [
        ...(byEx.get(`${i.ex}|${i.market}`) ?? []),
        i,
      ]);
  // BingX futures first per coin so the other sources find its closes (price for the seeded minutes).
  const bingxClose = new Map<string, Map<number, number>>();
  const run = async (key: string, list: Inst[]) => {
    const loader = KLINES[key];
    if (!loader) return;
    for (const i of list) {
      try {
        const ks = await loader(i);
        const bx = key === "bingx|fut" ? new Map<number, number>() : null;
        for (const [t, usd, close] of ks) {
          const m = Math.floor(t / MIN);
          if (bx) bx.set(m, close);
          seedMinute(i.coin, m, i.market, usd, bx ? close : null);
        }
        if (bx) bingxClose.set(i.coin, bx);
        st.seed.sources++;
      } catch {
        st.seed.failed[key] = (st.seed.failed[key] ?? 0) + 1;
      }
      await new Promise((r) => setTimeout(r, 250));
    }
  };
  await run("bingx|fut", byEx.get("bingx|fut") ?? []);
  memStage("seed: bingx done");
  // One exchange at a time (owner 2026-12-22: no start-up spike next to the bot).
  for (const [k, l] of [...byEx.entries()].filter(([k]) => k !== "bingx|fut")) {
    await run(k, l);
    memStage(`seed: ${k} done`);
  }
  for (const coin of need) finishSeed(coin, nowM);
  refreshNorms(nowM);
  st.seed.state = "done";
  st.seed.at = Date.now();
}

function refreshNorms(m: number): void {
  let n = 0;
  for (const coin of coinSet) {
    const means = dailyMeans.get(coin) ?? [];
    const rn = ringNorms(coin, m);
    if (means.length >= 3)
      norms.set(coin, {
        minuteUsd: medianOf(means)!,
        trades: rn?.trades ?? null,
        source: "daily",
        days: means.length,
      });
    else if (rn)
      norms.set(coin, {
        minuteUsd: rn.minuteUsd,
        trades: rn.trades,
        source: "ring",
        days: means.length,
      });
    if (norms.get(coin)?.minuteUsd) n++;
    // Fallback large market order (until the coin's own 99.5th percentile exists on an exchange).
    const nm = norms.get(coin);
    const mcap = mcaps.get(coin) ?? null;
    const byCap = mcap && mcap > 0 ? (mcap * FALLBACK_BIG_PCT_MCAP) / 100 : 0;
    const byTurnover = nm ? nm.minuteUsd * FALLBACK_BIG_X_MINUTE : 0;
    setFallbackBig(coin, Math.max(byCap, byTurnover) || null);
  }
  st.coinsWithNorm = n;
}

let dayRollBusy = false;

async function dayRoll(m: number): Promise<void> {
  const yesterday = Math.floor((m * MIN) / DAY) - 1;
  const day = dayStr(yesterday * DAY);
  const hists = exportHist(yesterday);
  for (const coin of coinSet) {
    const rn = dayNorms(coin, yesterday);
    await upsertDaily(coin, day, {
      directSpot: rn?.spotSum ?? null,
      directFut: rn?.futSum ?? null,
      minuteMedian: rn?.minuteUsd ?? null,
      trades: rn ? Math.round(rn.tradesSum) : null,
      hist: hists.get(coin) ? Object.fromEntries(hists.get(coin)!) : null,
    }).catch((e) => err("daily", e));
    if (rn && rn.minuteUsd > 0 && yesterday * DAY >= firstFullDay())
      dailyMeans.set(
        coin,
        [...(dailyMeans.get(coin) ?? []), rn.minuteUsd].slice(-20),
      );
  }
}

let histBusy = false;

async function saveTodayHist(m: number): Promise<void> {
  const today = Math.floor((m * MIN) / DAY);
  for (const [coin, keys] of exportHist(today))
    await upsertDaily(coin, dayStr(today * DAY), {
      hist: Object.fromEntries(keys),
    }).catch((e) => err("hist", e));
}

async function cgDailyStep(): Promise<void> {
  const today = dayStr(Date.now());
  if (cgQueueDay !== today) {
    cgQueueDay = today;
    cgQueue.length = 0;
    // Coins without a quiet / active answer first.
    cgQueue.push(
      ...[...coinSet].sort(
        (a, b) =>
          Number(quiet.get(a)?.quiet != null) -
          Number(quiet.get(b)?.quiet != null),
      ),
    );
  }
  st.dailyQueue = cgQueue.length;
  for (let i = 0; i < 3 && cgQueue.length; i++) {
    const coin = cgQueue.shift()!;
    const rows = await dailyTurnover(coin).catch(() => null);
    if (!rows) continue;
    for (const r of rows)
      await upsertDaily(coin, r.day, { cgFut: r.fut, cgSpot: r.spot }).catch(
        (e) => err("cg daily", e),
      );
    setQuiet(
      coin,
      rows.map((r) => ({ day: r.day, v: (r.fut ?? 0) + (r.spot ?? 0) })),
    );
  }
}

function bigLevelUsd(coin: string): number {
  return bigLevelFor(
    mcaps.get(coin) ?? null,
    norms.get(coin)?.minuteUsd ?? null,
  );
}

async function bookAndCg(m: number, atClose: boolean): Promise<void> {
  if (bookBusy) {
    if (atClose) {
      bookSkippedAt.push(Date.now());
      err(
        "book",
        new Error(
          "previous snapshot round still running — this minute's snapshot skipped",
        ),
      );
    }
    return;
  }
  bookBusy = true;
  const t0 = Date.now();
  try {
    const cands = getCandidates();
    const list = watchList();
    const why = new Map(list.map((w) => [w.coin, w.why]));
    // Live books cost memory: open trades and Stealth candidates first, then scanner candidates while the recorder's
    // memory allows (grows by 10 coins a minute under 300 MB RSS, shrinks by 20 above 420 MB). The rest of the scanner
    // candidates get one REST snapshot of every exchange every 5 minutes, in rotation (owner 2026-12-21).
    const rssMb = process.memoryUsage().rss / 2 ** 20;
    const must = list.filter(
      (w) =>
        w.why.includes("position") ||
        w.why.includes("stealth") ||
        w.why.includes("hot"),
    ).length;
    // Also by time (owner 2026-12-22): a minute of books must end inside the minute — shrink when the last round took
    // more than 45 s, grow only when it took less than 35 s.
    const lastMs = st.book.ms || 0;
    if (rssMb > 420 || lastMs > 45_000)
      liveLimit = Math.max(must, liveLimit - (rssMb > 420 ? 20 : 10));
    else if (rssMb < 300 && lastMs < 35_000)
      liveLimit = Math.min(list.length, liveLimit + 10);
    liveLimit = Math.max(liveLimit, must);
    const ranked = list.map((w) => ({
      coin: w.coin,
      bigUsd: bigLevelUsd(w.coin),
    }));
    const bookCoins = ranked.slice(0, liveLimit);
    const restCoins = ranked.slice(liveLimit).filter((_, i) => i % 5 === m % 5);
    st.watch = {
      ...st.watch,
      live: bookCoins.length,
      restPerMinute: restCoins.length,
      rssMb: Math.round(rssMb),
    } as typeof st.watch;
    forgetBooks(new Set(ranked.map((c) => c.coin)));
    const stats: BookStats = {
      requests: 0,
      ok: 0,
      live: 0,
      rest: 0,
      failed: {},
    };
    const cgCoins = cands.slice(0, CG_COINS);
    if (!firstRoundLogged)
      memStage(
        `book round start: live ${bookCoins.length}, rest ${restCoins.length}`,
      );
    const [rows, cgRows] = await Promise.all([
      bookMinute(bookCoins, stats, restCoins),
      Promise.all(
        cgCoins.map(async (c) => {
          const r = await candidateMinute(c.coin, m * MIN).catch(() => null);
          return {
            coin: c.coin,
            market: "agg",
            ex: "cg",
            mid: null,
            spreadBps: null,
            bands: null,
            orders: null,
            extra: r ?? { unavailable: true },
          } as BookRow;
        }),
      ),
    ]);
    const all = [...rows, ...cgRows];
    for (const r of all)
      r.extra = {
        ...((r.extra as Record<string, unknown>) ?? {}),
        watch: why.get(r.coin) ?? ["stealth"],
      };
    if (!firstRoundLogged) {
      firstRoundLogged = true;
      memStage(`book round done: ${all.length} rows`);
    }
    await writeBookRows(m * MIN, all);
    noteBookFills(all);
    st.book = {
      ...stats,
      coins: bookCoins.length,
      rows: rows.length,
      at: Date.now(),
      ms: Date.now() - t0,
    };
    st.cg = {
      coins: cgCoins.length,
      ok: cgRows.filter(
        (r) => !(r.extra as { unavailable?: boolean }).unavailable,
      ).length,
      at: Date.now(),
    };
  } catch (e) {
    err("book", e);
  } finally {
    bookBusy = false;
  }
}

async function saveSignals(sigs: SignalDraft[]): Promise<void> {
  for (const s of sigs) {
    const id = await insertSignal(s).catch((e) => {
      err("signal", e);
      return null;
    });
    if (id)
      logger.info(
        { id, coin: s.coin, layer: s.layer, branch: s.branch },
        "stealth-live signal",
      );
  }
  if (sigs.length) void bookAndCgSoon();
}
/** A new signal makes its coin a candidate: snapshot its book right away instead of waiting for the minute close. */
let soonTimer: ReturnType<typeof setTimeout> | null = null;
function bookAndCgSoon(): void {
  if (soonTimer) return;
  soonTimer = setTimeout(() => {
    soonTimer = null;
    void bookAndCg(Math.floor(Date.now() / MIN) - 1, false);
  }, 500);
}

/**
 * Owner 2026-12-23 (measured, «recorder: minute»): outcomes took 80–130 s of every minute (one DB update per open
 * signal, plus the ±24 h windows read from the DB) and the minute writes waited behind them — 40 of 60 minutes were
 * dropped. Now they run beside the minute pipeline (never in it): each run covers every minute since the previous
 * run from the ring (no minute's high / low is lost when a run takes long), one run at a time.
 */
let outcomesBusy = false;
let outcomesThrough = 0;
function startOutcomes(m: number): void {
  if (outcomesBusy) return;
  outcomesBusy = true;
  const from = Math.max(outcomesThrough + 1, m - (RING - 4));
  void trackOutcomes(from, m)
    .then(() => {
      outcomesThrough = m;
    })
    .catch((e) => err("outcomes", e))
    .finally(() => {
      outcomesBusy = false;
    });
}

async function trackOutcomes(from: number, m: number): Promise<void> {
  for (const s of await openSignals()) {
    const id = Number(s.id);
    const t = Number(s.t);
    const coin = String(s.coin);
    if (s.status === "open" && m * MIN >= t) {
      const entry = Number(s.entry_price);
      const done = m * MIN - t >= TRACK_MS;
      let peak = Number(s.peak_price) || entry;
      let min = Number(s.min_price) || entry;
      let peakAt: number | null = null;
      let minAt: number | null = null;
      let last: number | null = null;
      let lastAt = 0;
      const firsts = { ...((s.firsts as Record<string, number>) ?? {}) };
      for (let k = Math.max(from, Math.floor(t / MIN)); k <= m; k++) {
        const p = minuteHLC(coin, k);
        if (!p || !(entry > 0)) continue;
        if (p.h > peak) {
          peak = p.h;
          peakAt = k * MIN;
        }
        if (p.l < min) {
          min = p.l;
          minAt = k * MIN;
        }
        for (const u of UPS)
          if (firsts[`up${u}`] == null && p.h >= entry * (1 + u / 100))
            firsts[`up${u}`] = k * MIN;
        if (
          firsts[`stop${STOP_PCT}`] == null &&
          p.l <= entry * (1 - STOP_PCT / 100)
        )
          firsts[`stop${STOP_PCT}`] = k * MIN;
        last = p.c;
        lastAt = k * MIN;
      }
      if (last != null) {
        await updateSignal(id, {
          last,
          lastAt,
          peak,
          peakAt,
          min,
          minAt,
          firsts,
          done,
        }).catch((e) => err("outcome", e));
      } else if (done) {
        await updateSignal(id, {
          last: Number(s.entry_price),
          lastAt: m * MIN,
          peak: Number(s.peak_price),
          peakAt: null,
          min: Number(s.min_price),
          minAt: null,
          firsts: (s.firsts as Record<string, number>) ?? {},
          done: true,
        }).catch((e) => err("outcome", e));
      }
    }
    if (s.window_saved === false && m * MIN - t >= 24 * 3_600_000)
      await saveWindow(id, coin, t).catch((e) => err("window", e));
    else if (
      s.window_saved === true &&
      m * MIN - t >= 56 * 3_600_000 &&
      !bookRefreshed.has(id)
    ) {
      bookRefreshed.add(id);
      await refreshWindowBook(id, coin, t).catch((e) => err("window book", e));
    }
  }
}

const pending: { m: number; data: Map<string, CoinMin>; gaps: Set<string> }[] =
  [];
const bookRefreshed = new Set<number>();

/**
 * Owner 2026-12-26: the night archive used to start only when minute 06:20 UTC itself was processed — a dropped minute,
 * an error earlier in that minute or a restart around 06:20 lost the whole day (26.12: no run at all, lastRun null).
 * Now every minute (from tick, outside the minute pipeline): after 06:20 UTC, every day from 23.12 up to yesterday
 * without its done marker is built, oldest first, one run at a time; a failed run waits 60 min before the next try.
 * A restart in the middle of a run starts that day again (rows of the same minute are written once).
 */
let archiveBusy = false;
let archiveRetryAt = 0;
async function maybeBybitArchive(): Promise<void> {
  const now = Date.now();
  if (archiveBusy || now < archiveRetryAt) return;
  const todayStart = Math.floor(now / DAY) * DAY;
  if (now < todayStart + 380 * MIN) return;
  // Not in the first 10 min after a start (norms, books and the first minutes load then — memory peak).
  if (!st.startedAt || now - st.startedAt < 10 * MIN) return;
  archiveBusy = true;
  try {
    for (
      let d = Math.max(Date.UTC(2026, 11, 23), todayStart - 5 * DAY);
      d < todayStart;
      d += DAY
    ) {
      await runBybitArchiveNight(Date.now(), d);
    }
  } catch (e) {
    archiveRetryAt = Date.now() + 60 * MIN;
    err("bybit archive", e);
  } finally {
    archiveBusy = false;
  }
}

function tick(): void {
  const m = Math.floor(Date.now() / MIN) - 1;
  void refreshPositions();
  void maybeBybitArchive();
  if (!RECORD_TRADES) {
    void bookAndCg(m, true);
    void cgBooks(m).catch((e) => err("cg book", e)); // every minute: each coin keeps its own interval (hot 2 / prio 5 / rest 60 min)
    if (m % 60 === 7) void pruneOld().catch((e) => err("prune", e));
    return;
  }
  const gaps = unhealthyAdapters(m);
  pending.push({ m, data: flushMinute(m), gaps });
  // Order books start right at the minute close, in parallel with everything else.
  void bookAndCg(m, true);
  if (pending.length > 10) {
    const lost = pending.splice(0, pending.length - 10);
    for (const _ of lost) droppedAt.push(Date.now());
    err(
      "tick",
      new Error(`${lost.length} minute(s) dropped: processing fell behind`),
    );
  }
  if (!tickBusy) void drain();
}

async function drain(): Promise<void> {
  tickBusy = true;
  try {
    while (pending.length) {
      const p = pending.shift()!;
      await processMinute(p.m, p.data, p.gaps);
    }
  } finally {
    tickBusy = false;
  }
}

/**
 * Owner 2026-12-23: minutes are dropped («processing fell behind», 40 of 60) with memory fine and the DB not busy —
 * each step of the minute is timed (ms) and logged once a minute as «recorder: minute», to fix the slow step by
 * measurement.
 */
const stepMs: Record<string, number> = {};
let stepAt = 0;
const step = (name: string) => {
  const now = Date.now();
  stepMs[name] = (stepMs[name] ?? 0) + (now - stepAt);
  stepAt = now;
};
async function processMinute(
  m: number,
  data: Map<string, CoinMin>,
  gaps: Set<string>,
): Promise<void> {
  const t0 = Date.now();
  stepAt = t0;
  for (const k of Object.keys(stepMs)) delete stepMs[k];
  try {
    // A coin's minute is incomplete when any exchange feed of the coin was down during it: kept out of the norms.
    const gapCoins = new Map<string, string[]>();
    if (gaps.size) {
      for (const [coin, insts] of instsByCoin) {
        const g = [
          ...new Set(
            insts
              .filter((i) => gaps.has(`${i.ex}|${i.market}`))
              .map((i) => `${i.ex}/${i.market}`),
          ),
        ];
        if (g.length) gapCoins.set(coin, g);
      }
    }
    st.gapAdapters = [...gaps];
    // Into the ring first (the intra-minute check of the next minute needs it); OI is added when CoinGlass answers.
    for (const coin of coinSet)
      pushMinute(coin, m, toLive(data.get(coin), null, gapCoins.has(coin)));
    ringThrough = m;
    step("ring");
    const oi = await Promise.race([
      oiSnapshot(coinSet),
      new Promise<Map<string, OiMcap>>((res) =>
        setTimeout(() => res(new Map()), 25_000),
      ),
    ]);
    if (oi.size === 0)
      err("oi", new Error("CoinGlass OI snapshot unavailable for this minute"));
    for (const [c, v] of oi) {
      lastOi.set(c, v);
      if (v.mcapUsd && v.mcapUsd > 0) mcaps.set(c, v.mcapUsd);
      setOi(c, m, v.oiUsd);
    }
    step("oi");
    st.lastRows = await writeMinute(m * MIN, data, oi, gapCoins);
    step("write");
    st.lastMinute = m * MIN;
    writtenAt.push(Date.now());
    st.coinsWithTrades = data.size;
    st.lateTrades = getLateTrades();
    if (m % 10 === 0) refreshNorms(m);
    const sigs = detectClose(m, data, norms, quiet, mcaps);
    st.lastSignals = sigs.length;
    step("detect");
    await saveSignals(sigs);
    step("saveSignals");
    startOutcomes(m);
    step("outcomes");
    if (!cgDailyBusy) {
      cgDailyBusy = true;
      void cgDailyStep()
        .catch((e) => err("cg daily", e))
        .finally(() => {
          cgDailyBusy = false;
        });
    }
    if (m % 10 === 0) recomputeBigThresholds();
    // Hourly: the book table is large now (every candidate of every pattern) and the delete scans it.
    if (m % 60 === 7) void pruneOld().catch((e) => err("prune", e));
    // Owner 2026-12-23: the half-hour save of today's histograms (one upsert per coin, ~530) took 270–280 s and held the
    // minute pipeline at :00 and :30 (queue up to 5 minutes). It now runs beside the pipeline; one save at a time.
    if (m % 30 === 0 && !histBusy) {
      histBusy = true;
      void saveTodayHist(m)
        .catch((e) => err("hist", e))
        .finally(() => {
          histBusy = false;
        });
    }
    step("hist");
    void cgBooks(m).catch((e) => err("cg book", e)); // every minute: each coin keeps its own interval (hot 2 / prio 5 / rest 60 min)
    // Owner 2026-12-22: large orders of Bybit / Binance through CoinGlass (llo.ts) — one coin a minute, beside the minute.
    void lloStep(m, watchList(), (c) => mcaps.get(c) ?? null).catch((e) =>
      err("llo", e),
    );
    // Owner 2026-12-24: impulses of every coin are marked for lib/impulse-capture.ts (impulse.ts).
    void impulseStep(m, data).catch((e) => err("impulse", e));
    // Owner 2026-12-24: the day roll (one upsert per coin) held the minute pipeline 389 s at 00:00 UTC; now beside it.
    if ((m * MIN) % DAY === 0 && !dayRollBusy) {
      dayRollBusy = true;
      void dayRoll(m)
        .catch((e) => err("daily", e))
        .finally(() => {
          dayRollBusy = false;
        });
    }
    step("dayRoll");
  } catch (e) {
    step("failed");
    err("tick", e);
  }
  logger.info(
    {
      minute: new Date(m * MIN).toISOString(),
      totalMs: Date.now() - t0,
      lagMs: Date.now() - (m + 1) * MIN,
      pending: pending.length,
      rows: st.lastRows,
      steps: { ...stepMs },
      // DB pool of this process: connections in use / waiting for one (contention with the book writes).
      pool: {
        total: pool.totalCount,
        idle: pool.idleCount,
        waiting: pool.waitingCount,
      },
      bookBusy,
    },
    "recorder: minute",
  );
}

/** Every 5 s: «confirm» on the still-open minute. Skipped in the first 3 s (the previous minute must be in the ring). */
function intra(): void {
  const now = Date.now();
  const m = Math.floor(now / MIN);
  const sec = Math.floor((now % MIN) / 1000);
  if (sec < 3 || ringThrough !== m - 1) return;
  const t0 = Date.now();
  try {
    const sigs = detectIntra(m, peekMinute(m), norms, quiet, mcaps, sec);
    if (sigs.length) void saveSignals(sigs);
  } catch (e) {
    err("intra", e);
  }
  st.intra = { lastAt: Date.now(), ms: Date.now() - t0 };
}
/** Last minute pushed into the ring (the intra-minute check needs the previous minute there). */
let ringThrough = 0;

/**
 * Owner 2026-12-21 (night): the trade feeds of every coin on every exchange do not fit next to the bot in the Replit
 * machine's memory (the recorder passed 520 MB RSS ~2 min after each start, exactly when the feeds and the norm seed
 * start). Order books come first: with this off the recorder runs only the order books of every open trade and every
 * candidate (plus Binance/Bybit via CoinGlass). Owner 2026-12-22: back on — the spike was CCXT (loaded in the same
 * minute), now replaced by light clients; the norm seed runs one exchange at a time.
 */
const RECORD_TRADES = true;

async function rediscover(): Promise<void> {
  try {
    const coins = await loadCoins();
    if (coins.size === 0) return;
    coinSet = coins;
    st.coins = coins.size;
    if (!RECORD_TRADES) return;
    await startFeeds(coins);
    memStage("trade feeds started");
    const by = new Map<string, Inst[]>();
    for (const i of getInstruments())
      by.set(i.coin, [...(by.get(i.coin) ?? []), i]);
    instsByCoin = by;
  } catch (e) {
    err("discover", e);
  }
}

export async function startStealthLive(): Promise<void> {
  if (running) return;
  if (process.env.NODE_ENV === "development") {
    logger.info("stealth-live: not started in development");
    return;
  }
  running = true;
  st.startedAt = Date.now();
  setBookNormProvider((coin) => norms.get(coin)?.minuteUsd ?? null);
  memStage("start");
  try {
    await ensureStealthLiveSchema();
    await refreshPositions();
    await rediscover();
    memStage("coins loaded");
    if (RECORD_TRADES) {
      await warmFromDb();
      refreshNorms(Math.floor(Date.now() / MIN) - 1);
    }
  } catch (e) {
    err("start", e);
  }
  if (RECORD_TRADES) void seedNorms().catch((e) => err("seed", e));
  setTimeout(
    () => {
      tick();
      setInterval(tick, MIN);
    },
    MIN - (Date.now() % MIN) + CLOSE_DELAY_MS,
  );
  if (RECORD_TRADES) setInterval(intra, INTRA_MS);
  setInterval(() => void rediscover(), 6 * 3_600_000);
  startHotBooks(
    () => coinSet,
    bigLevelUsd,
    () => stealthOpenCoins,
    (c) => quiet.get(c)?.quiet ?? null,
    (c) => mcaps.get(c) ?? null,
  );
  logger.info({ coins: coinSet.size }, "stealth-live started");
}
