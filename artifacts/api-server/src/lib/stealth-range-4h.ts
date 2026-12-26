/**
 * Stealth Breakout — detection "4H Range breakout with volume" (owner
 * 2026-10-29, live, no shadow; replaces the fresh 24H-high detection).
 *
 * Backtest reports/full/stealth_detect_4h_r (100 days, all BingX USDT perps,
 * old Auto Range detection on 4H, variant P_vol2x, live R exit):
 * 139 trades, +1.29% per trade, both halves positive (+1.19% / +1.40%);
 * by month Jul −5.92% (8) · Aug +1.75% (55) · Sep +4.79% (36) · Oct −1.12% (39).
 * Weak spots: ~1.4 signals/day, October negative, small monthly samples;
 * the study used BingX volume, live uses aggregated (all-exchange) volume.
 *
 * Rules:
 *  - the closed 4H candle is a confirmed upside break of the Auto Range
 *    (Pine replay on closed 4H candles, same detector as the study);
 *  - aggregated futures volume of that 4H candle >= 2× the average of the
 *    previous 20 closed 4H candles;
 *  - stop = range top − 1%, at least 0.3% below the entry;
 *  - owner 2026-10-29, the breakout must not be empty (logic, not backtested):
 *    futures takers net buying over the breakout 4H candle (aggregated) and
 *    spot CVD 4h > 0 (aggregated). Unknown data = no signal.
 * Exit (tracker, same as before): at +1R the stop moves to entry, then trails
 * 1R below the peak; 72h.
 */
import {
  
  detectAutoRangePine1h,
  type AutoRangeCandle,
} from "./auto-range-pine.js";

export const STEALTH_RANGE_4H_METHOD = "range_4h_breakout" as const;
export const STEALTH_R4H_MIN_VOL_RATIO = 2;
export const STEALTH_R4H_VOL_LOOKBACK = 20;
export const STEALTH_R4H_STOP_BELOW_LEVEL = 0.99;
export const STEALTH_R4H_MIN_RISK_PCT = 0.3;
export const STEALTH_R4H_MIN_CANDLES = 200;
export const H4_MS = 4 * 60 * 60 * 1000;

export type Range4hDecision = {
  pass: boolean;
  reason: string;
  candleTime: number;
  close: number;
  rangeTop: number | null;
  rangeBottom: number | null;
  rangeHours: number | null;
  stopPrice: number | null;
  riskPct: number | null;
  volRatio: number | null;
};

// ── 1H variant (owner 2026-10-29, chosen over 4H) ──────────────────────────
/**
 * Stealth — closed 1H Auto Range breakout from a NARROW range with a DECISIVE
 * close (reports/full/stealth_detect_1h_crypto, crypto only, 100 days, R exit,
 * reports/full/analysis/stealth_range_fit.py):
 *  - (original study: range height < 5.5% and) the 1H close >= 2% above the top;
 *    owner 2026-10-29 removed the range-height limit and set the stop to 8%:
 *    508 trades (~5/day), +0.85% per trade, every month (Jul +2.32, Aug +0.61,
 *    Sep +0.98, Oct +0.62) and every third positive, peak >= +10% in 36%;
 *    all 1H breakouts: −0.01% per trade. The 4H variant was not robust (a
 *    negative month in every cell of the same grid).
 *  Weak spots: thresholds chosen on the same 100 days (neighbouring cells of
 *  the grid are also positive); no aggregated volume/flow in the history.
 * Plus the owner's "not empty" rule (logic, not backtested): futures takers
 * net buying over the breakout 1H candle and spot CVD 1h > 0 (aggregated).
 */
export const STEALTH_RANGE_1H_METHOD = "range_1h_breakout" as const;
/** Owner 2026-10-29: no range-height limit; stop is 8% below the breakout close. */
export const STEALTH_R1H_STOP_PCT = 8;
export const H1_MS = 60 * 60 * 1000;

export function evaluateRange1hBreakout(
  candles: readonly AutoRangeCandle[],
): Range4hDecision {
  const last = candles.at(-1);
  const base: Range4hDecision = {
    pass: false,
    reason: "",
    candleTime: last?.time ?? 0,
    close: last?.close ?? 0,
    rangeTop: null,
    rangeBottom: null,
    rangeHours: null,
    stopPrice: null,
    riskPct: null,
    volRatio: null,
  };
  if (!last || candles.length < STEALTH_R4H_MIN_CANDLES)
    return { ...base, reason: "stealth_r1h_short_history" };
  const res = detectAutoRangePine1h(
    candles.map((c) => ({ ...c, closed: true })),
    { mergeDeviations: false },
  );
  const brk = (res.upsideBreakouts ?? []).find(
    (b) => b.breakoutCloseTime === last.time + H1_MS,
  );
  if (!brk) return { ...base, reason: "stealth_r1h_no_breakout" };
  const stopPrice = last.close * (1 - STEALTH_R1H_STOP_PCT / 100);
  const d: Range4hDecision = {
    ...base,
    rangeTop: brk.upper,
    rangeBottom: brk.lower,
    rangeHours: (last.time - brk.anchorAt) / H1_MS,
    stopPrice,
    riskPct: ((last.close - stopPrice) / last.close) * 100,
  };
  // Owner 2026-11-01: shadow mode, no filters. Every closed 1H candle that
  // breaks the Pine range top is a signal (the former >=2% close-above-top
  // and risk checks were removed; the fixed stop keeps risk positive).
  return { ...d, pass: true, reason: "stealth_r1h_pass" };
}
