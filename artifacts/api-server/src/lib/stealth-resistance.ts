export const STEALTH_R_LOOKBACK_DAYS = 240;
export const STEALTH_R_MIN_REJECTIONS = 2;
export const STEALTH_R_BREAK_PCT = 2;
export const STEALTH_R_CLUSTER_PCT = 3;
export const STEALTH_R_PIVOT_K = 3;
export const STEALTH_R_STOP_PCT = 15;
export const STEALTH_R_BE_PCT = 5;
export const STEALTH_R_TAKE_PCT = 10;
export const STEALTH_R_TAKE_SHARE = 0.5;

const D = 24 * 60 * 60_000;

export type RCandle = {
  time: number;
  open: number;
  high: number;
  low: number;
  close: number;
};
export type RZone = {
  bottom: number;
  top: number;
  pivots: number;
  rejections: number;
};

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
export function lastClosedDayIndex(
  days: readonly RCandle[],
  h4Start: number,
): number {
  let p = -1;
  for (let i = 0; i < days.length; i++) if (days[i]!.time <= h4Start - D) p = i;
  return p;
}

/** Daily part of the rule: zones that qualify at day p (before the 4H check). */
export function stealthRDailyZones(
  days: readonly RCandle[],
  p: number,
): { zones: RZone[]; lookbackStart: number } {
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
    while (
      j + 1 < hs.length &&
      hs[j + 1]! <= hs[i]! * (1 + STEALTH_R_CLUSTER_PCT / 100)
    )
      j++;
    const top = hs[j]!;
    const bottom = Math.min(hs[i]!, top * 0.995);
    const pivots = j - i + 1;
    i = j + 1;
    if (!(bottom > c[p]!)) continue;
    let closedAbove = false;
    for (let q = lo; q <= p; q++) if (c[q]! > top) closedAbove = true;
    if (closedAbove) continue;
    const touches: number[] = [];
    for (let q = lo; q <= p; q++)
      if (h[q]! >= bottom * 0.99 && h[q]! <= top * 1.03 && c[q]! < bottom)
        touches.push(q - lo);
    if (touches.length === 0) continue;
    let rejections = 1;
    for (let q = 1; q < touches.length; q++)
      if (touches[q]! - touches[q - 1]! >= 3) rejections++;
    if (rejections < STEALTH_R_MIN_REJECTIONS) continue;
    zones.push({ bottom, top, pivots, rejections });
  }
  return { zones, lookbackStart: days[lo]!.time };
}
