/**
 * Stealth R — breakout of a REAL resistance (owner 2026-12-22; replaces Stealth v3).
 *
 * v3 took any daily zone above yesterday's close, with any number of touches (INIT 20.12: the «resistance» had been
 * traded through the day before). History 01.01–22.12.2026, all 910 BingX coins, 1h candles, CoinGlass aggregated
 * volume, costs 0.2 % a trade (reports in chat 22.12):
 *   v3 as it was (weak zones, rise ≥60 %, retest, CMF) ...... 191 trades, win rate 39 %, −0.82 % a trade
 *   this rule ................................................ 64 trades (1.3 a week), win rate 76 % / 75 % (halves),
 *                                                              +4.21 % a trade (+4.87 / +3.89), 9 of 12 months positive
 *   random entries, all coins, same exit ..................... −1.1 % a trade, win rate 39 %
 * Walk-forward: the rule was in the top of the 1st half and held on the 2nd (and the reverse).
 *
 * Level (daily candles, as they stood when the 4H candle opened; p = the last UTC day that closed by then):
 *   - pivot highs (a daily high above the 3 days before it and not below the 3 after it) of the last 240 days,
 *     clustered within 3 % → a zone [bottom, top];
 *   - the zone was resistance: bottom above the close of day p;
 *   - not one daily close and not one 4H close above the zone top in those 240 days;
 *   - ≥ 2 rejections: separate episodes (≥ 3 days apart) of a daily high reaching the zone (≥ bottom −1 %, ≤ top +3 %)
 *     with the close below the bottom.
 * Breakout: the 4H candle closes > top +2 % (the previous 4H close ≤ top +2 %); the highest such zone is the level.
 * Money: Chaikin Money Flow of the 20 4H candles ending with the breakout candle (CoinGlass futures + spot USD) > 0.15.
 * Entry: at once after the 4H close (no retest — waiting for a retest lost the best moves on history).
 * Management (STEALTH_RUNNER_POLICY_VERSION machinery): stop −15 %; B.U. at +5 %; 50 % taken at +10 %; the other 50 %
 * at B.U., trailing from +50 % at 30 p.p. under the peak; the whole position lives 7 days.
 */
export const STEALTH_R_VERSION = "stealth_r1:res240_rej2_break2_cmf015" as const;
export const STEALTH_R_LOOKBACK_DAYS = 240;
export const STEALTH_R_MIN_REJECTIONS = 2;
export const STEALTH_R_BREAK_PCT = 2;
export const STEALTH_R_CLUSTER_PCT = 3;
export const STEALTH_R_PIVOT_K = 3;
export const STEALTH_R_MIN_CMF = 0.15;
export const STEALTH_R_STOP_PCT = 15;
export const STEALTH_R_BE_PCT = 5;
export const STEALTH_R_TAKE_PCT = 10;
export const STEALTH_R_TAKE_SHARE = 0.5;
/** A breakout found later than this after its 4H close (e.g. after a restart) is not entered — history entered at once. */
export const STEALTH_R_MAX_FIRE_DELAY_MS = 60 * 60_000;

const D = 24 * 60 * 60_000;
const H4 = 4 * 60 * 60_000;

export type RCandle = { time: number; open: number; high: number; low: number; close: number };
export type RZone = { bottom: number; top: number; pivots: number; rejections: number };

function pivotIdx(h: readonly number[], k: number): number[] {
  const out: number[] = [];
  for (let i = k; i < h.length - k; i++) {
    let ok = true;
    for (let q = i - k; q <= i + k && ok; q++) if (h[q]! > h[i]!) ok = false;
    for (let q = i - k; q < i && ok; q++) if (!(h[i]! > h[q]!)) ok = false;
    if (ok) out.push(i);
  }
  return out;
}

/** Index of the last UTC day that closed by `h4Start` (day start ≤ h4Start − 1 day). */
export function lastClosedDayIndex(days: readonly RCandle[], h4Start: number): number {
  let p = -1;
  for (let i = 0; i < days.length; i++) if (days[i]!.time <= h4Start - D) p = i;
  return p;
}

/** Daily part of the rule: zones that qualify at day p (before the 4H check). */
export function stealthRDailyZones(days: readonly RCandle[], p: number): { zones: RZone[]; lookbackStart: number } {
  const L = STEALTH_R_LOOKBACK_DAYS;
  const k = STEALTH_R_PIVOT_K;
  if (p < Math.floor(L / 4) || p < 5) return { zones: [], lookbackStart: 0 };
  const lo = Math.max(0, p - L + 1);
  const h = days.map((d) => d.high);
  const c = days.map((d) => d.close);
  const pv = pivotIdx(h, k).filter((i) => i >= lo && i <= p - k);
  const hs = pv.map((i) => h[i]!).sort((a, b) => a - b);
  const zones: RZone[] = [];
  let i = 0;
  while (i < hs.length) {
    let j = i;
    while (j + 1 < hs.length && hs[j + 1]! <= hs[i]! * (1 + STEALTH_R_CLUSTER_PCT / 100)) j++;
    const top = hs[j]!;
    const bottom = Math.min(hs[i]!, top * 0.995);
    const pivots = j - i + 1;
    i = j + 1;
    if (!(bottom > c[p]!)) continue;
    let closedAbove = false;
    for (let q = lo; q <= p; q++) if (c[q]! > top) closedAbove = true;
    if (closedAbove) continue;
    const touches: number[] = [];
    for (let q = lo; q <= p; q++) if (h[q]! >= bottom * 0.99 && h[q]! <= top * 1.03 && c[q]! < bottom) touches.push(q - lo);
    if (touches.length === 0) continue;
    let rejections = 1;
    for (let q = 1; q < touches.length; q++) if (touches[q]! - touches[q - 1]! >= 3) rejections++;
    if (rejections < STEALTH_R_MIN_REJECTIONS) continue;
    zones.push({ bottom, top, pivots, rejections });
  }
  return { zones, lookbackStart: days[lo]!.time };
}

/**
 * The full rule for the 4H candle opened at h4Start. `candles4h` must cover the lookback from `lookbackStart`
 * (the caller loads more when it does not) up to and including the candle. Null = no breakout.
 */
export function stealthRBreakout(
  days: readonly RCandle[],
  candles4h: readonly RCandle[],
  h4Start: number,
): { zone: RZone; close: number; prevClose: number; lookbackStart: number } | null {
  const j = candles4h.findIndex((x) => x.time === h4Start);
  if (j < 1 || candles4h[j - 1]!.time !== h4Start - H4) return null;
  const p = lastClosedDayIndex(days, h4Start);
  if (p < 0) return null;
  const { zones, lookbackStart } = stealthRDailyZones(days, p);
  if (zones.length === 0) return null;
  const close = candles4h[j]!.close;
  const prevClose = candles4h[j - 1]!.close;
  let best: RZone | null = null;
  for (const z of zones) {
    const lim = z.top * (1 + STEALTH_R_BREAK_PCT / 100);
    if (!(close > lim && prevClose <= lim)) continue;
    // Not one 4H close above the zone top in the lookback (before the candle preceding the breakout).
    let above = false;
    for (let q = 0; q < j - 1; q++) if (candles4h[q]!.time >= lookbackStart && candles4h[q]!.close > z.top) above = true;
    if (above) continue;
    if (!best || z.top > best.top) best = z;
  }
  return best ? { zone: best, close, prevClose, lookbackStart } : null;
}

/** Does `candles4h` reach back to the lookback start (so the 4H check is complete)? */
export function stealthRCovers(candles4h: readonly RCandle[], lookbackStart: number): boolean {
  return candles4h.length > 0 && candles4h[0]!.time <= lookbackStart;
}
