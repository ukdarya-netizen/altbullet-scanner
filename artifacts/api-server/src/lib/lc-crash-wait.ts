import { getAggFuturesTakerHistory } from "./coinglass_taker.js";
import type { IbSeqCandle } from "./ib-vsa-seq.js";
import { lcPsLucyColour } from "./lc-pump-shakeout.js";

/**
 * Liquidation Cascade — «каскад на обвале» with waiting (owner 2026-12-11). Replaces the old 15m-candle LC detection.
 *
 * Detection hour X (closed 1H candle, BingX futures + CoinGlass aggregated):
 *   1) long liquidations of X ≥ 0.01% of the market cap (the cap at X = the current cap × close of X / close now);
 *   2) price change over 24 h at X (close X vs close X−24) ≤ +5%;
 *   3) cascade candle: the range (high − low) / open of X or of X−1 ≥ 5%;
 *   4) climax: X is red with a white or purple Lucy's VSA colour, or X−1 / X−2 is red and white.
 * Then wait up to 6 closed hours: the signal fires on the close of the first hour K (X+1 … X+6) where
 *   5) liquidations have faded: long liquidations of K ≤ 50% of the largest hour from X to K−1;
 *   6) K has a white or purple Lucy's VSA colour (any direction);
 *   7) CoinGlass aggregated futures takers of K are net buying ((buy − sell) / (buy + sell) > 0).
 * Entry on the close of K. Exit = the LC exit (stop −10%, B.U. from +8%, trailing from +15% at 10 p.p., 4 days).
 * Missing data = no signal. One position per coin (trackSignal guard).
 *
 * Study (owner 2026-12-11; 15.12.2025–09.12.2026, 1H BingX + CoinGlass liquidations / takers / volume, non-overlapping
 * per coin): 150 trades (12.5 a month), win 41%, stops 29%, +4.50% per trade (Jan–Jun +4.78, Jul–Dec +4.27), 11 of
 * 13 months positive, max drawdown −13% at 1% per trade ×10; max 28 positions open at once (one crash day, 04.12).
 * Rule 7 beats a month-matched random pick (+4.50 vs +2.41, 95% +3.66). Entry right after the cascade: +0.18; waiting
 * without the takers: +2.73. A full-table scan (240+ features: takers / SNF / CVD / OI / funding / RSI and the other
 * indicators / Lucy's VSA 15m–1d / Wyckoff / levels) found nothing beyond what shuffled outcomes produce.
 */
export const LC_CRASH_VERSION = "lc_crash_wait_1h:v1";
export const LC_CRASH_MIN_LONG_LIQ_PCT_MCAP = 0.01;
export const LC_CRASH_MAX_RISE_24H_PCT = 5;
export const LC_CRASH_MIN_CANDLE_RANGE_PCT = 5;
export const LC_CRASH_WAIT_HOURS = 6;
export const LC_CRASH_MAX_DECAY_RATIO = 0.5;
/** 1H candles needed: K, the 6 detection hours, X−2 and the close 24 h before the earliest X. */
export const LC_CRASH_CANDLES_1H = 1 + LC_CRASH_WAIT_HOURS + 2 + 24;
const H1 = 60 * 60_000;
const BRIGHT = new Set(["W", "M"]);

const r2 = (v: number) => Math.round(v * 100) / 100;
const r4 = (v: number) => Math.round(v * 10_000) / 10_000;
const ms = (t: number) => (t < 1e12 ? t * 1000 : t);
const range = (x: IbSeqCandle) => (x.open > 0 ? ((x.high - x.low) / x.open) * 100 : 0);
const red = (x: IbSeqCandle) => x.close < x.open;

/** Pure, price-only pre-check (no CoinGlass): some hour X in K−6 … K−1 has rules 2–3 and a red candle in X−2 … X. */
export function lcCrashPriceCandidate(candles: readonly IbSeqCandle[]): boolean {
  if (candles.length < LC_CRASH_CANDLES_1H) return false;
  const c = candles.slice(-LC_CRASH_CANDLES_1H);
  for (let i = 1; i < c.length; i++) if (c[i]!.time - c[i - 1]!.time !== H1) return false;
  const k = c.length - 1;
  for (let j = 1; j <= LC_CRASH_WAIT_HOURS; j++) {
    const x = k - j;
    if (!(c[x - 24]!.close > 0)) continue;
    const rise = (c[x]!.close / c[x - 24]!.close - 1) * 100;
    if (rise > LC_CRASH_MAX_RISE_24H_PCT) continue;
    if (Math.max(range(c[x]!), range(c[x - 1]!)) < LC_CRASH_MIN_CANDLE_RANGE_PCT) continue;
    if (red(c[x]!) || red(c[x - 1]!) || red(c[x - 2]!)) return true;
  }
  return false;
}

export type LcCrashDecision = {
  pass: boolean;
  reason:
    | "ok"
    | "mcap_unavailable"
    | "liq_unavailable"
    | "volume_unavailable"
    | "no_cascade_6h"
    | "liq_not_faded"
    | "hour_not_bright"
    | "takers_unavailable"
    | "futures_takers_not_buying";
  detectionHour: string | null;
  waitHours: number | null;
  longLiqPctMcap: number | null;
  rise24Pct: number | null;
  cascadeCandlePct: number | null;
  climaxColour: string | null;
  decayRatio: number | null;
  entryColour: string | null;
  futTakerNetPct: number | null;
};

/**
 * Pure: the full rule for the hour K = the last candle. `liq` long liquidations by hour open, `vol` Lucy's VSA volume
 * (futures + spot USD) by hour open, `futTaker` buy / sell of K. Detection hours are checked earliest first (as the study:
 * the earliest cascade whose wait rules hold at K decides); a reject reports the last qualifying detection hour checked.
 */
export function evaluateLcCrash(
  candles: readonly IbSeqCandle[],
  marketCapUsd: number | null,
  liq: ReadonlyMap<number, number> | null,
  vol: ReadonlyMap<number, number> | null,
  futTaker: { buy: number; sell: number } | null,
): LcCrashDecision {
  const out: LcCrashDecision = {
    pass: false,
    reason: "no_cascade_6h",
    detectionHour: null,
    waitHours: null,
    longLiqPctMcap: null,
    rise24Pct: null,
    cascadeCandlePct: null,
    climaxColour: null,
    decayRatio: null,
    entryColour: null,
    futTakerNetPct: null,
  };
  if (!(marketCapUsd != null && marketCapUsd > 0)) return { ...out, reason: "mcap_unavailable" };
  if (!liq) return { ...out, reason: "liq_unavailable" };
  if (!vol) return { ...out, reason: "volume_unavailable" };
  const c = candles.slice(-LC_CRASH_CANDLES_1H);
  const k = c.length - 1;
  const K = c[k]!;
  const colour = (i: number) => lcPsLucyColour(vol, c[i]!.time);
  let found: LcCrashDecision | null = null;
  for (let j = LC_CRASH_WAIT_HOURS; j >= 1; j--) {
    const x = k - j;
    const X = c[x]!;
    const capAtX = (marketCapUsd * X.close) / K.close;
    const llX = liq.get(X.time);
    if (llX == null || !(capAtX > 0) || (llX / capAtX) * 100 < LC_CRASH_MIN_LONG_LIQ_PCT_MCAP) continue;
    const rise = (X.close / c[x - 24]!.close - 1) * 100;
    if (!(rise <= LC_CRASH_MAX_RISE_24H_PCT)) continue;
    const casc = Math.max(range(X), range(c[x - 1]!));
    if (casc < LC_CRASH_MIN_CANDLE_RANGE_PCT) continue;
    const cx = colour(x);
    const c1 = colour(x - 1);
    const c2 = colour(x - 2);
    let climax: string | null = null;
    if (cx && BRIGHT.has(cx) && red(X)) climax = cx;
    else if (c1 === "W" && red(c[x - 1]!)) climax = "W-1";
    else if (c2 === "W" && red(c[x - 2]!)) climax = "W-2";
    if (!climax) continue;
    // A qualifying detection hour — now the wait rules at K.
    let peak = 0;
    for (let i = x; i < k; i++) peak = Math.max(peak, liq.get(c[i]!.time) ?? 0);
    const llK = liq.get(K.time);
    const base: LcCrashDecision = {
      ...out,
      detectionHour: new Date(X.time).toISOString(),
      waitHours: j,
      longLiqPctMcap: r4((llX / capAtX) * 100),
      rise24Pct: r2(rise),
      cascadeCandlePct: r2(casc),
      climaxColour: climax,
      decayRatio: llK != null && peak > 0 ? r2(llK / peak) : null,
      entryColour: colour(k),
    };
    if (llK == null || !(peak > 0) || llK > LC_CRASH_MAX_DECAY_RATIO * peak) {
      found = { ...base, reason: "liq_not_faded" };
      continue;
    }
    if (!(base.entryColour && BRIGHT.has(base.entryColour))) {
      found = { ...base, reason: "hour_not_bright" };
      continue;
    }
    if (!futTaker) return { ...base, reason: "takers_unavailable" };
    const tot = futTaker.buy + futTaker.sell;
    const net = tot > 0 ? r2(((futTaker.buy - futTaker.sell) / tot) * 100) : null;
    if (net == null) return { ...base, reason: "takers_unavailable" };
    if (!(net > 0)) return { ...base, reason: "futures_takers_not_buying", futTakerNetPct: net };
    return { ...base, pass: true, reason: "ok", futTakerNetPct: net };
  }
  return found ?? out;
}

/** Futures taker buy / sell of the closed 1H candle opened at `hourOpen` (CoinGlass aggregated); null when missing. */
export async function loadLcCrashTaker(symbol: string, hourOpen: number): Promise<{ buy: number; sell: number } | null> {
  const rows = await getAggFuturesTakerHistory(symbol, 6, { priority: "high", timeoutMs: 20_000, interval: "1h" }).catch(() => null);
  for (const r of rows ?? []) if (ms(Number(r.time)) === hourOpen) return { buy: Number(r.buy) || 0, sell: Number(r.sell) || 0 };
  return null;
}
