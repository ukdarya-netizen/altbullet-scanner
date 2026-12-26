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

/** Hot coins now, furthest above their low first (≤ HOT_MAX). */
export function hotCoins(): string[] {
  const now = Date.now();
  for (const [c, h] of hotUntil) if (h.until < now) hotUntil.delete(c);
  return [...hotUntil.entries()].sort((a, b) => b[1].pct - a[1].pct).slice(0, HOT_MAX).map(([c]) => c);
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
      for (let i = 1; i < r.length; i += 2) if (r[i]! < lo) lo = r[i]!;
      const pct = (p / lo - 1) * 100;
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
  hotStatus.qualifiedOverCap = Math.max(0, hotUntil.size - list.length);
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
    hotStatus.rounds++;
    hotStatus.lastRows = rows.length;
    hotStatus.lastAt = Date.now();
    hotStatus.lastRoundMs = Date.now() - t0;
    if (hotStatus.rounds % 40 === 1) logger.info({ coins: list.length, rows: rows.length, ms: hotStatus.lastRoundMs, hot: hotStatus.hot }, "recorder: hot books");
  } catch (e) {
    hotStatus.errors++;
    hotStatus.lastError = `round: ${e instanceof Error ? e.message : String(e)}`.slice(0, 200);
    logger.warn({ err: e }, "recorder: hot books round failed");
  } finally {
    busy = false;
  }
}

export function startHotBooks(known: () => Set<string>, bigUsd: (coin: string) => number): void {
  if (started) return;
  started = true;
  setInterval(() => void poll(known, bigUsd), POLL_MS);
}
