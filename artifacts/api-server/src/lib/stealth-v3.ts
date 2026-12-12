/**
 * Stealth Breakout v3 (owner 2026-12-12) — breakout of a daily ABNeon resistance zone by a coin that is already in a
 * strong move, entered on the RETEST of the broken level, with money flowing in.
 *
 * Detection (4H close, daily zones as they stood at the close; the zone must have been resistance — above the last
 * daily close before the 4H candle opened; any number of pivots):
 *   1. the 4H candle closes above the zone top (the highest crossed zone is the level);
 *   2. the coin rose ≥ STEALTH_V3_MIN_RISE7D_PCT over 7 days (close of the breakout candle vs the close 42 4H candles
 *      earlier);
 *   3. Chaikin Money Flow over the last 20 4H candles (ending with the breakout candle), aggregated CoinGlass futures +
 *      spot USD volume, > STEALTH_V3_MIN_CMF.
 * Entry: not on the breakout — within STEALTH_V3_RETEST_WINDOW_MS after the 4H close the price must come back to the
 * level (≤ zone top + STEALTH_V3_RETEST_PCT %); the signal fires at that moment at the live price. A 1H close under the
 * zone bottom before the retest cancels the event (false breakout); no retest in 48 h — no signal.
 * Management: stop −STEALTH_V3_STOP_PCT % from the entry, no B.U.; 50% taken at the take price = level top + ½ of the
 * 7-day impulse (level top − lowest low of the breakout candle and the 42 4H candles before it); after the take the
 * remaining 50% is at B.U. and trails from +50% at 30 p.p. under the peak; the whole position lives 7 days
 * (impulse-runner-policy.ts STEALTH_RUNNER_POLICY_VERSION).
 *
 * History 01.01–30.11.2026 (BingX 4H/1H, the bot's daily zones, gap-aware fills, one position per coin), 210 trades:
 * +10.3% a trade, 1st half +4.3 / 2nd half +15.3, 10 of 11 months positive (February −83% in sum), 92 full stops;
 * without TUT and LSK (+100…+700% runners in August–September) +4.2% a trade. The live detection it replaces:
 * 306 trades, +1.43%, 7/12 months. Rise ≥ 60% alone with the retest: 341 trades +3.37%; with CMF > 0.15: +5.25%
 * (CMF 0.10–0.30 all +4.9…+5.3, both halves). Without the retest (entry on the breakout close) the same coins lose.
 */
import { getAggFuturesVolumeByInterval } from "./coinglass_taker.js";
import { getAggSpotVolumeByInterval } from "./coinglass_spot_taker.js";

export const STEALTH_V3_VERSION = "stealth_v3:retest_rise60_cmf015" as const;
export const STEALTH_V3_MIN_RISE7D_PCT = 60;
export const STEALTH_V3_RISE_BARS = 42;
export const STEALTH_V3_MIN_CMF = 0.15;
export const STEALTH_V3_CMF_BARS = 20;
export const STEALTH_V3_RETEST_PCT = 1;
export const STEALTH_V3_RETEST_WINDOW_MS = 48 * 60 * 60_000;
export const STEALTH_V3_STOP_PCT = 15;
export const STEALTH_V3_TAKE_SHARE = 0.5;
/** Owner 2026-12-12: the take is never closer than +10% from the entry (none was on history: closest +12.5%). */
export const STEALTH_V3_MIN_TAKE_PCT = 10;

const H4 = 4 * 60 * 60_000;

export type V3Candle = { time: number; open: number; high: number; low: number; close: number };

/** The breakout candle must be the bar opened at h4Start; null when the history is incomplete. */
function indexOf(candles: readonly V3Candle[], h4Start: number): number | null {
  const i = candles.findIndex((c) => c.time === h4Start);
  return i >= 0 ? i : null;
}

/** % rise of the breakout close vs the close 42 4H candles earlier (exact 7 days; gaps → null). */
export function stealthV3Rise7dPct(candles: readonly V3Candle[], h4Start: number): number | null {
  const i = indexOf(candles, h4Start);
  if (i == null || i < STEALTH_V3_RISE_BARS) return null;
  const base = candles[i - STEALTH_V3_RISE_BARS]!;
  if (base.time !== h4Start - STEALTH_V3_RISE_BARS * H4 || !(base.close > 0)) return null;
  return (candles[i]!.close / base.close - 1) * 100;
}

/** Take price = level top + ½ × (level top − lowest low of the breakout candle and the 42 candles before it). */
export function stealthV3TakePrice(
  candles: readonly V3Candle[],
  h4Start: number,
  levelTop: number,
): { takePrice: number; impulseLow: number } | null {
  const i = indexOf(candles, h4Start);
  if (i == null || i < STEALTH_V3_RISE_BARS || !(levelTop > 0)) return null;
  let low = Infinity;
  for (let q = i - STEALTH_V3_RISE_BARS; q <= i; q++) low = Math.min(low, candles[q]!.low);
  if (!Number.isFinite(low) || !(low > 0) || low >= levelTop) return null;
  return { takePrice: levelTop + 0.5 * (levelTop - low), impulseLow: low };
}

/**
 * Chaikin Money Flow over the 20 4H candles ending with the breakout candle. Volume = aggregated CoinGlass futures
 * USD (required) + spot USD (missing spot = 0, as Lucy's VSA). null when a candle or its futures volume is missing.
 */
export function stealthV3Cmf(
  candles: readonly V3Candle[],
  h4Start: number,
  fut: ReadonlyMap<number, number> | null,
  spot: ReadonlyMap<number, number> | null,
): number | null {
  const i = indexOf(candles, h4Start);
  if (i == null || i < STEALTH_V3_CMF_BARS - 1 || !fut) return null;
  let mfv = 0;
  let vol = 0;
  for (let q = i - STEALTH_V3_CMF_BARS + 1; q <= i; q++) {
    const c = candles[q]!;
    if (c.time !== h4Start - (i - q) * H4) return null;
    const f = fut.get(c.time);
    if (f == null || !Number.isFinite(f) || f < 0) return null;
    const s = spot?.get(c.time);
    const v = f + (s != null && Number.isFinite(s) && s > 0 ? s : 0);
    const range = c.high - c.low;
    const mfm = range > 0 ? (c.close - c.low - (c.high - c.close)) / range : 0;
    mfv += mfm * v;
    vol += v;
  }
  return vol > 0 ? mfv / vol : null;
}

/** Aggregated 4H volumes for the CMF (re-read fresh: the breakout bar may still be settling at CoinGlass). */
export async function loadStealthV3Volumes(
  symbol: string,
): Promise<{ fut: Map<number, number> | null; spot: Map<number, number> | null }> {
  const [fut, spot] = await Promise.all([
    getAggFuturesVolumeByInterval(symbol, "4h", 170, Date.now(), "high", 15_000, true).catch(() => null),
    getAggSpotVolumeByInterval(symbol, "4h", 170).catch(() => null),
  ]);
  return { fut, spot };
}
