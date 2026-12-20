/**
 * Stealth live runner (owner 2026-12-20): record-only, dashboard only — no Telegram, no trading bot, no
 * tracked_signals. The old Stealth v3 is not changed.
 *
 * Every minute (6 s after the close): close the minute of all trade feeds → CoinGlass OI / market cap of all coins →
 * stealth_live_minutes → both detections → candidate books (all their exchanges) and CoinGlass aggregates →
 * stealth_live_book_minutes → outcomes of open signals (stop −15%, +10/15/20/30/50%, 72 h) → ±24 h windows.
 * Not started in development (dev is not a real environment).
 */
import { logger } from "../logger.js";
import { getFutureTickers } from "../bingx.js";
import type { Inst } from "./exchanges.js";
import { startFeeds, flushMinute, getInstruments, getAdapterStatus, getLateTrades, recomputeBigThresholds, exportHist, importHist, getBigThreshold } from "./feeds.js";
import { oiSnapshot, candidateMinute, dailyTurnover } from "./cg-minute.js";
import { bookMinute, forgetBooks, BIG_LEVEL_PCT_MCAP, type BookStats } from "./book.js";
import { ingestMinute, pushMinute, detect, getCandidates, ringNorms, minuteHLC, markSignalSeen, knownCoins, type Norms, type QuietInfo } from "./detect.js";
import {
  ensureStealthLiveSchema,
  writeMinute,
  writeBookRows,
  pruneOld,
  upsertDaily,
  loadDaily,
  loadRecentMinutes,
  insertSignal,
  openSignals,
  updateSignal,
  saveWindow,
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

let coinSet = new Set<string>();
const norms = new Map<string, Norms>();
const quiet = new Map<string, QuietInfo>();
const dailyMedians = new Map<string, number[]>(); // coin → direct median minutes of stored days
const lastOi = new Map<string, OiMcap>();
let instsByCoin = new Map<string, Inst[]>();
let running = false;
let bookBusy = false;
let tickBusy = false;
const cgQueue: string[] = [];
let cgQueueDay = "";

export interface LiveStatus {
  startedAt: number | null;
  lastMinute: number | null;
  lastRows: number;
  lastSignals: number;
  coins: number;
  coinsWithTrades: number;
  lateTrades: number;
  book: BookStats & { coins: number; rows: number; at: number | null };
  cg: { coins: number; ok: number; at: number | null };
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
  lateTrades: 0,
  book: { requests: 0, ok: 0, failed: {}, coins: 0, rows: 0, at: null },
  cg: { coins: 0, ok: 0, at: null },
  dailyQueue: 0,
  errors: [],
};
function err(where: string, e: unknown): void {
  const msg = `${new Date().toISOString().slice(11, 19)} ${where}: ${e instanceof Error ? e.message : String(e)}`.slice(0, 300);
  st.errors = [msg, ...st.errors].slice(0, 20);
  logger.warn({ err: e }, `stealth-live ${where} failed`);
}

export function getLiveStatus() {
  return { ...st, adapters: getAdapterStatus(), candidates: getCandidates().slice(0, 50), knownCoins: knownCoins() };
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
  return new Set(t.map((x) => String(x.symbol)).filter((s) => s.endsWith("-USDT")).map((s) => s.slice(0, -5)));
}

async function warmFromDb(): Promise<void> {
  const since = dayStr(Date.now() - 25 * DAY);
  const rows = await loadDaily(since);
  const today = Math.floor(Date.now() / DAY);
  const cg = new Map<string, { day: string; v: number }[]>();
  for (const r of rows) {
    const coin = String(r.coin);
    const day = typeof r.day === "string" ? r.day.slice(0, 10) : dayStr(new Date(r.day as Date).getTime());
    const dIdx = Math.floor(Date.parse(day) / DAY);
    const med = Number(r.direct_minute_median);
    if (Number.isFinite(med) && med > 0) dailyMedians.set(coin, [...(dailyMedians.get(coin) ?? []), med].slice(-20));
    const v = (Number(r.cg_spot_usd) || 0) + (Number(r.cg_fut_usd) || 0);
    if (r.cg_spot_usd != null || r.cg_fut_usd != null) cg.set(coin, [...(cg.get(coin) ?? []), { day, v }]);
    if (r.hist && today - dIdx <= 3) importHist(dIdx, r.hist as Record<string, number[]>);
  }
  for (const [coin, l] of cg) setQuiet(coin, l);
  recomputeBigThresholds();
  // Last 24 h of minutes into the ring (norms and the 30-minute look-back survive a restart).
  const mins = await loadRecentMinutes(24);
  const byKey = new Map<string, { spot: Record<string, unknown> | null; fut: Record<string, unknown> | null }>();
  for (const r of mins) {
    const k = `${r.coin}|${Math.round(Number(r.t) / MIN)}`;
    const e = byKey.get(k) ?? { spot: null, fut: null };
    e[r.market === "spot" ? "spot" : "fut"] = r;
    byKey.set(k, e);
  }
  for (const [k, e] of byKey) {
    const [coin, ms] = k.split("|") as [string, string];
    const m = Number(ms);
    const sp = e.spot;
    const fu = e.fut;
    const num = (v: unknown) => (Number.isFinite(Number(v)) ? Number(v) : 0);
    const px = fu && num(fu.c) > 0 ? fu : sp;
    pushMinute(coin, m, {
      spot: sp ? num(sp.buy_usd) + num(sp.sell_usd) : 0,
      fut: fu ? num(fu.buy_usd) + num(fu.sell_usd) : 0,
      buy: num(sp?.buy_usd) + num(fu?.buy_usd),
      sell: num(sp?.sell_usd) + num(fu?.sell_usd),
      n: num(sp?.n) + num(fu?.n),
      bbN: num(sp?.big_buy_n) + num(fu?.big_buy_n),
      bbU: num(sp?.big_buy_usd) + num(fu?.big_buy_usd),
      c: num(px?.c),
      h: num(px?.h),
      l: num(px?.l),
      oi: fu?.oi_usd != null ? num(fu.oi_usd) : null,
      spotBuy: num(sp?.buy_usd),
      futBuy: num(fu?.buy_usd),
      bingxClose: null,
    });
  }
  const open = await openSignals();
  for (const s of open) markSignalSeen(String(s.coin), String(s.layer), Number(s.t));
}

function setQuiet(coin: string, list: { day: string; v: number }[]): void {
  const sorted = list.filter((x) => x.v > 0).sort((a, b) => a.day.localeCompare(b.day));
  if (sorted.length < 6) {
    quiet.set(coin, { quiet: null, yesterdayUsd: sorted.at(-1)?.v ?? null, median20Usd: null, days: sorted.length });
    return;
  }
  const y = sorted.at(-1)!;
  const prev = sorted.slice(-21, -1).map((x) => x.v);
  const med = medianOf(prev);
  quiet.set(coin, { quiet: med != null ? y.v < med : null, yesterdayUsd: Math.round(y.v), median20Usd: med != null ? Math.round(med) : null, days: prev.length });
}

function refreshNorms(m: number): void {
  for (const coin of coinSet) {
    const meds = dailyMedians.get(coin) ?? [];
    const rn = ringNorms(coin, m);
    if (meds.length >= 1) {
      const mu = medianOf(meds)!;
      norms.set(coin, { minuteUsd: mu, trades: rn?.trades ?? 0, source: "daily", days: meds.length });
    } else if (rn) {
      norms.set(coin, { minuteUsd: rn.minuteUsd, trades: rn.trades, source: "ring", days: 0 });
    }
  }
}

/** UTC day change: store yesterday's direct-exchange stats and trade-size histograms; queue CoinGlass daily turnover. */
async function dayRoll(m: number): Promise<void> {
  const yesterday = Math.floor((m * MIN) / DAY) - 1;
  const day = dayStr(yesterday * DAY);
  const hists = exportHist(yesterday);
  for (const coin of coinSet) {
    const rn = ringNorms(coin, m);
    await upsertDaily(coin, day, {
      directSpot: rn?.spotSum ?? null,
      directFut: rn?.futSum ?? null,
      minuteMedian: rn?.minuteUsd ?? null,
      trades: rn ? Math.round(rn.tradesSum) : null,
      hist: hists.get(coin) ? Object.fromEntries(hists.get(coin)!) : null,
    }).catch((e) => err("daily", e));
    if (rn && rn.minuteUsd > 0) dailyMedians.set(coin, [...(dailyMedians.get(coin) ?? []), rn.minuteUsd].slice(-20));
  }
}

async function saveTodayHist(m: number): Promise<void> {
  const today = Math.floor((m * MIN) / DAY);
  const day = dayStr(today * DAY);
  for (const [coin, keys] of exportHist(today)) await upsertDaily(coin, day, { hist: Object.fromEntries(keys) }).catch((e) => err("hist", e));
}

async function cgDailyStep(): Promise<void> {
  const today = dayStr(Date.now());
  if (cgQueueDay !== today) {
    cgQueueDay = today;
    cgQueue.length = 0;
    cgQueue.push(...coinSet);
  }
  st.dailyQueue = cgQueue.length;
  for (let i = 0; i < 3 && cgQueue.length; i++) {
    const coin = cgQueue.shift()!;
    const rows = await dailyTurnover(coin).catch(() => null);
    if (!rows) continue;
    for (const r of rows) await upsertDaily(coin, r.day, { cgFut: r.fut, cgSpot: r.spot }).catch((e) => err("cg daily", e));
    setQuiet(coin, rows.map((r) => ({ day: r.day, v: (r.fut ?? 0) + (r.spot ?? 0) })));
  }
}

function bigLevelUsd(coin: string): number {
  const mcap = lastOi.get(coin)?.mcapUsd;
  if (mcap && mcap > 0) return (mcap * BIG_LEVEL_PCT_MCAP) / 100;
  const nm = norms.get(coin);
  return nm ? nm.minuteUsd * 60 * 0.02 : 5_000;
}

async function bookAndCg(m: number, traded: Map<string, import("./feeds.js").CoinMin>): Promise<void> {
  if (bookBusy) return;
  bookBusy = true;
  try {
    const cands = getCandidates();
    const bookCoins = cands.slice(0, BOOK_COINS).map((c) => ({ coin: c.coin, bigUsd: bigLevelUsd(c.coin) }));
    forgetBooks(new Set(bookCoins.map((c) => c.coin)));
    const stats: BookStats = { requests: 0, ok: 0, failed: {} };
    const rows: BookRow[] = bookCoins.length ? await bookMinute(bookCoins, instsByCoin, traded, stats) : [];
    let cgOk = 0;
    const cgCoins = cands.slice(0, CG_COINS);
    for (const c of cgCoins) {
      const r = await candidateMinute(c.coin, m * MIN).catch(() => null);
      if (r) cgOk++;
      rows.push({ coin: c.coin, market: "agg", ex: "cg", mid: null, spreadBps: null, bands: null, orders: null, extra: r ?? { unavailable: true } });
    }
    await writeBookRows(m * MIN, rows);
    st.book = { ...stats, coins: bookCoins.length, rows: rows.length, at: Date.now() };
    st.cg = { coins: cgCoins.length, ok: cgOk, at: Date.now() };
  } catch (e) {
    err("book", e);
  } finally {
    bookBusy = false;
  }
}

async function trackOutcomes(m: number): Promise<void> {
  const open = await openSignals();
  for (const s of open) {
    const id = Number(s.id);
    const t = Number(s.t);
    const coin = String(s.coin);
    if (s.status === "open") {
      const entry = Number(s.entry_price);
      const p = minuteHLC(coin, m);
      if (p && entry > 0) {
        let peak = Number(s.peak_price) || entry;
        let min = Number(s.min_price) || entry;
        let peakAt: number | null = null;
        let minAt: number | null = null;
        if (p.h > peak) {
          peak = p.h;
          peakAt = m * MIN;
        }
        if (p.l < min) {
          min = p.l;
          minAt = m * MIN;
        }
        const firsts = { ...((s.firsts as Record<string, number>) ?? {}) };
        for (const u of UPS) if (firsts[`up${u}`] == null && p.h >= entry * (1 + u / 100)) firsts[`up${u}`] = m * MIN;
        if (firsts[`stop${STOP_PCT}`] == null && p.l <= entry * (1 - STOP_PCT / 100)) firsts[`stop${STOP_PCT}`] = m * MIN;
        const done = m * MIN - t >= TRACK_MS;
        await updateSignal(id, { last: p.c, lastAt: m * MIN, peak, peakAt, min, minAt, firsts, done }).catch((e) => err("outcome", e));
      } else if (m * MIN - t >= TRACK_MS) {
        await updateSignal(id, { last: Number(s.entry_price), lastAt: m * MIN, peak: Number(s.peak_price), peakAt: null, min: Number(s.min_price), minAt: null, firsts: (s.firsts as Record<string, number>) ?? {}, done: true }).catch((e) => err("outcome", e));
      }
    }
    if (s.window_saved === false && m * MIN - t >= 24 * 3_600_000) await saveWindow(id, coin, t).catch((e) => err("window", e));
  }
}

const pending: { m: number; data: Map<string, import("./feeds.js").CoinMin> }[] = [];
let cgDailyBusy = false;

function tick(): void {
  const m = Math.floor(Date.now() / MIN) - 1;
  // The minute close happens every minute; processing is queued so a slow minute never loses the next one.
  pending.push({ m, data: flushMinute(m) });
  if (pending.length > 10) {
    const dropped = pending.splice(0, pending.length - 10);
    err("tick", new Error(`${dropped.length} minute(s) dropped: processing fell behind`));
  }
  if (!tickBusy) void drain();
}

async function drain(): Promise<void> {
  tickBusy = true;
  try {
    while (pending.length) {
      const { m, data } = pending.shift()!;
      await processMinute(m, data);
    }
  } finally {
    tickBusy = false;
  }
}

async function processMinute(m: number, data: Map<string, import("./feeds.js").CoinMin>): Promise<void> {
  try {
    const oi = await Promise.race([
      oiSnapshot(coinSet),
      new Promise<Map<string, OiMcap>>((res) => setTimeout(() => res(new Map()), 25_000)),
    ]);
    if (oi.size === 0) err("oi", new Error("CoinGlass OI snapshot unavailable for this minute"));
    for (const [c, v] of oi) lastOi.set(c, v);
    ingestMinute(m, data, oi, coinSet);
    st.lastRows = await writeMinute(m * MIN, data, oi);
    st.lastMinute = m * MIN;
    st.coinsWithTrades = data.size;
    st.lateTrades = getLateTrades();
    if (m % 10 === 0) refreshNorms(m);
    const sigs = detect(m, data, lastOi, norms, quiet);
    st.lastSignals = sigs.length;
    for (const s of sigs) {
      const id = await insertSignal(s).catch((e) => {
        err("signal", e);
        return null;
      });
      if (id) logger.info({ id, coin: s.coin, layer: s.layer, branch: s.branch }, "stealth-live signal");
    }
    void bookAndCg(m, data);
    await trackOutcomes(m);
    if (!cgDailyBusy) {
      cgDailyBusy = true;
      void cgDailyStep()
        .catch((e) => err("cg daily", e))
        .finally(() => {
          cgDailyBusy = false;
        });
    }
    if (m % 10 === 0) {
      recomputeBigThresholds();
      await pruneOld().catch((e) => err("prune", e));
    }
    if (m % 30 === 0) await saveTodayHist(m);
    if ((m * MIN) % DAY === 0) await dayRoll(m);
  } catch (e) {
    err("tick", e);
  }
}

async function rediscover(): Promise<void> {
  try {
    const coins = await loadCoins();
    if (coins.size === 0) return;
    coinSet = coins;
    st.coins = coins.size;
    await startFeeds(coins);
    const by = new Map<string, Inst[]>();
    for (const i of getInstruments()) by.set(i.coin, [...(by.get(i.coin) ?? []), i]);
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
  try {
    await ensureStealthLiveSchema();
    await rediscover();
    await warmFromDb();
    refreshNorms(Math.floor(Date.now() / MIN) - 1);
  } catch (e) {
    err("start", e);
  }
  const delay = MIN - (Date.now() % MIN) + 6_000;
  setTimeout(() => {
    tick();
    setInterval(tick, MIN);
  }, delay);
  setInterval(() => void rediscover(), 6 * 3_600_000);
  logger.info({ coins: coinSet.size }, "stealth-live started");
}

export { getBigThreshold };
