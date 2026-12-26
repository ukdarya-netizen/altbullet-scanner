/**
 * Hot order book mode (owner 2026-12-26, «на стаканах всё должно строиться»).
 *
 * The minute round snapshots each exchange of most coins only every 5 minutes (rotation), and an impulse moves +5–10 %
 * inside 5 minutes. Here the recorder polls BingX futures tickers every 15 s itself; a coin whose price is ≥ +2 % above
 * its lowest price of the last 60 min becomes «hot» for 120 min after its last such reading. Hot coins get:
 *   • a REST snapshot of every reachable exchange, spot and futures, every 15 s (rows at the exact second, extra.hot);
 *   • the minute round of every exchange (they join the watch list as «hot»);
 *   • Binance heatmap + Bybit bands through CoinGlass every 2 min (stealth-live/index.ts cgBooks).
 * At most HOT_MAX coins at once (the recorder's memory and the exchanges' per-IP limits; measured OOM at 891 MB on
 * 25.12) — when more qualify, the ones furthest above their low win. This limits load, not signals.
 */
import { logger } from "../logger.js";
import { getFutureTickers } from "../bingx.js";
import { isSignalSymbolExcluded } from "../excluded-signal-symbols.js";
import { hotBookRound } from "./book.js";
import { writeBookRows } from "./store.js";

const POLL_MS = 15_000;
const WINDOW_MS = 60 * 60_000;
const START_PCT = 2;
const HOLD_MS = 120 * 60_000;
export const HOT_MAX = 15;

const ring = new Map<string, number[]>(); // coin → [t0, p0, t1, p1, …] of the last 60 min
const hotUntil = new Map<string, { until: number; since: number; pct: number }>();
/** Latest start reading per coin: price, the 60-min low and when it was. */
const startOf = new Map<string, { price: number; low: number; lowAt: number; pct: number; at: number }>();
let busy = false;
let started = false;

export const hotStatus = {
  polls: 0,
  rounds: 0,
  skippedBusy: 0,
  lastRoundMs: 0,
  lastRows: 0,
  lastAt: null as number | null,
  hot: [] as { coin: string; pct: number; since: string }[],
  qualifiedOverCap: 0,
  errors: 0,
  lastError: null as string | null,
};

let openStealth: () => Set<string> = () => new Set();
/** Hot coins now, furthest above their low first (≤ HOT_MAX). Owner 2026-12-26: a coin with an open Stealth gives its
 * place to the next one (no new Stealth while one is open; its book stays in the minute record as an open trade). */
export function hotCoins(): string[] {
  const now = Date.now();
  for (const [c, h] of hotUntil) if (h.until < now) hotUntil.delete(c);
  const skip = openStealth();
  return [...hotUntil.entries()].filter(([c]) => !skip.has(c)).sort((a, b) => b[1].pct - a[1].pct).slice(0, HOT_MAX).map(([c]) => c);
}

async function poll(known: () => Set<string>, bigUsd: (coin: string) => number): Promise<void> {
  const now = Date.now();
  try {
    const t = await getFutureTickers();
    hotStatus.polls++;
    const coins = known();
    for (const x of t) {
      const sym = String(x.symbol ?? "");
      if (!sym.endsWith("-USDT") || isSignalSymbolExcluded(sym)) continue;
      const coin = sym.slice(0, -5);
      if (!coins.has(coin)) continue;
      const p = Number(x.lastPrice);
      if (!(p > 0)) continue;
      const r = ring.get(coin) ?? [];
      r.push(now, p);
      let cut = 0;
      while (cut < r.length && r[cut]! < now - WINDOW_MS) cut += 2;
      if (cut) r.splice(0, cut);
      ring.set(coin, r);
      let lo = Infinity;
      let loAt = now;
      for (let i = 1; i < r.length; i += 2) if (r[i]! <= lo) {
        lo = r[i]!;
        loAt = r[i - 1]!;
      }
      const pct = (p / lo - 1) * 100;
      startOf.set(coin, { price: p, low: lo, lowAt: loAt, pct, at: now });
      if (pct >= START_PCT) {
        const h = hotUntil.get(coin);
        hotUntil.set(coin, { until: now + HOLD_MS, since: h?.since ?? now, pct });
      } else {
        const h = hotUntil.get(coin);
        if (h) h.pct = pct;
      }
    }
    for (const c of [...ring.keys()]) if (!coins.has(c)) ring.delete(c);
  } catch (e) {
    hotStatus.errors++;
    hotStatus.lastError = `tickers: ${e instanceof Error ? e.message : String(e)}`.slice(0, 200);
  }
  const list = hotCoins();
  const skipped = openStealth();
  hotStatus.qualifiedOverCap = Math.max(0, [...hotUntil.keys()].filter((c) => !skipped.has(c)).length - list.length);
  hotStatus.hot = list.map((c) => ({ coin: c, pct: Math.round((hotUntil.get(c)?.pct ?? 0) * 10) / 10, since: new Date(hotUntil.get(c)?.since ?? now).toISOString() }));
  // The minute round (second 0 of the minute + close delay) already snapshots hot coins; skip the poll next to it.
  if (!list.length || now % 60_000 < 7_000) return;
  if (busy) {
    hotStatus.skippedBusy++;
    return;
  }
  busy = true;
  const t0 = Date.now();
  try {
    const rows = await hotBookRound(list.map((coin) => ({ coin, bigUsd: bigUsd(coin) })));
    for (const r of rows) r.extra = { ...((r.extra as Record<string, unknown>) ?? {}), hot: true, watch: ["hot"] };
    await writeBookRows(t0, rows);
    detectBookStarts(rows);
    hotStatus.rounds++;
    hotStatus.lastRows = rows.length;
    hotStatus.lastAt = Date.now();
    hotStatus.lastRoundMs = Date.now() - t0;
    if (hotStatus.rounds % 40 === 1) logger.info({ coins: list.length, rows: rows.length, ms: hotStatus.lastRoundMs, overCap: hotStatus.qualifiedOverCap, hot: hotStatus.hot }, "recorder: hot books");
  } catch (e) {
    hotStatus.errors++;
    hotStatus.lastError = `round: ${e instanceof Error ? e.message : String(e)}`.slice(0, 200);
    logger.warn({ err: e }, "recorder: hot books round failed");
  } finally {
    busy = false;
  }
}

export function startHotBooks(known: () => Set<string>, bigUsd: (coin: string) => number, openStealthCoins?: () => Set<string>): void {
  if (started) return;
  started = true;
  if (openStealthCoins) openStealth = openStealthCoins;
  setInterval(() => void poll(known, bigUsd), POLL_MS);
}

// ───────────────────────────────────────── Stealth book TEST detection (owner 2026-12-26)
/**
 * Owner 2026-12-26 (test2, after the spot × futures check of 23–25.12 — entry +4 %, take +10 % before stop −15 %:
 * no condition 68 %, spot ≥ 1.5 82 %, futures ≥ 1.2 48 %, spot ≥ 1.5 AND futures < 1.0 88 % (15 / 2, halves 8/10 and
 * 7/7)): start ≥ +4 %, spot ±2 % bids/asks ≥ 1.5 (≥ 3 spot exchanges) AND futures ±2 % bids/asks < 1.0 (≥ 2 futures
 * exchanges) — the rise is led by spot buying, not by the crowd on futures.
 * Owner 2026-12-26: «тестовый паттерн на стаканах — посмотреть, что ловится». Start = BingX price ≥ +5 % above its
 * 60-min low (the ticker ring above, every 15 s). Book = this hot round's REST snapshots of every reachable exchange.
 * Fire when the SPOT books (≥ 3 spot exchanges) hold ≥ 1.5× more bids within −2 % than asks within +2 %.
 * Found on the 5-minute book record of 23–25.12 (45 starts with books, 16 became +20 %): spot ±2 % bids/asks ≥ 1.5 →
 * 10 of 18 became +20 % (5/7 and 5/11 by halves) vs 16 of 45 for all starts; adding a futures-book condition made it
 * worse. In-sample, 5-minute snapshots — a test to see what it catches, not a proven rule.
 * One send per coin and low; the bot (scanner.ts) adds the 4 h refire and the open-Stealth checks.
 */
export const BOOK_START_PCT = 4;
export const BOOK_MIN_SPOT_RATIO = 1.5;
const BOOK_MIN_SPOT_EX = 3;
/** Owner 2026-12-26 (test2): the futures books (≥ 2 exchanges) must NOT hold more bids than asks within ±2 %. */
export const BOOK_MAX_FUT_RATIO = 1.0;
const BOOK_MIN_FUT_EX = 2;
const sentFor = new Map<string, number>(); // coin → lowAt already sent
export const bookTestStatus = { checked: 0, sent: 0, last: null as unknown };

function detectBookStarts(rows: import("./store.js").BookRow[]): void {
  const byCoin = new Map<string, typeof rows>();
  for (const r of rows) byCoin.set(r.coin, [...(byCoin.get(r.coin) ?? []), r]);
  for (const [coin, list] of byCoin) {
    const st = startOf.get(coin);
    if (!st || st.pct < BOOK_START_PCT || Date.now() - st.at > 30_000) continue;
    if (sentFor.get(coin) === st.lowAt) continue;
    const sum = (market: "spot" | "fut") => {
      let b = 0;
      let a = 0;
      const ex: Record<string, number> = {};
      for (const r of list) {
        if (r.market !== market) continue;
        const bands = r.bands as { bids?: Record<string, number | null>; asks?: Record<string, number | null> } | null;
        const bb = Number(bands?.bids?.["2"]);
        const aa = Number(bands?.asks?.["2"]);
        if (!(bb > 0) || !(aa > 0)) continue;
        b += bb;
        a += aa;
        ex[r.ex] = Math.round((bb / aa) * 100) / 100;
      }
      return { b, a, ratio: a > 0 ? b / a : null, n: Object.keys(ex).length, ex };
    };
    const spot = sum("spot");
    const fut = sum("fut");
    bookTestStatus.checked++;
    const pass =
      spot.n >= BOOK_MIN_SPOT_EX && spot.ratio != null && spot.ratio >= BOOK_MIN_SPOT_RATIO &&
      fut.n >= BOOK_MIN_FUT_EX && fut.ratio != null && fut.ratio < BOOK_MAX_FUT_RATIO;
    const ev = {
      coin,
      symbol: `${coin}-USDT`,
      price: st.price,
      low: st.low,
      lowAt: st.lowAt,
      startPct: st.pct,
      minutesFromLow: Math.round((Date.now() - st.lowAt) / 60_000),
      spotRatio2: spot.ratio,
      spotBidsUsd: spot.b,
      spotAsksUsd: spot.a,
      spotExchanges: spot.n,
      spotByEx: spot.ex,
      futRatio2: fut.ratio,
      futBidsUsd: fut.b,
      futAsksUsd: fut.a,
      futExchanges: fut.n,
      futByEx: fut.ex,
      at: Date.now(),
    };
    bookTestStatus.last = { ...ev, pass };
    logger.info({ ...ev, pass }, "Stealth book (test): start checked");
    if (!pass) continue;
    sentFor.set(coin, st.lowAt);
    bookTestStatus.sent++;
    try {
      if (process.connected) process.send?.({ t: "bookSignal", ev });
    } catch (e) {
      logger.warn({ err: e, coin }, "Stealth book (test): send to the bot failed");
    }
  }
  if (sentFor.size > 2000) sentFor.clear();
}
