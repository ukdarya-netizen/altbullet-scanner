/**
 * ABNeon second entry (owner 2026-12-06): a return into a daily support zone after a false breakdown,
 * confirmed by a white green 4H candle.
 *
 * Sweep: a 4H candle closed under the zone bottom while the candle before it closed at or above the bottom,
 * or a 4H candle that opened at or above the bottom, dipped more than 3% under it and closed back at or above it.
 * Entry: within 12 4H candles from the sweep (the sweep candle itself included), the first green 4H candle with a
 * bright Lucy's VSA colour (white, purple or orange) that closes at or above the bottom — and that candle is white.
 * Entry at its close. Stop under the sweep low −1%, at most −15% from the entry. Of several zones the highest one counts.
 * Study (reports/reclaim-1206/study, 548 coins, 4H Jul–06.12, deduplicated, stop under the sweep low, ABNeon exit):
 * white — Jul–Sep 174 trades +0.86% a trade, Oct–Dec 93 trades +1.52%; purple −1.60%, orange −2.15% in Oct–Dec.
 */
import type { SupportZone } from "./stealth-abneon-detectors.js";

export const ABNEON_RECLAIM4H_VERSION = "abneon-reclaim-4h-v1";
export const ABNEON_RECLAIM_WICK_UNDER = 0.97;
export const ABNEON_RECLAIM_WINDOW_BARS = 12;
export const ABNEON_RECLAIM_MAX_STOP_PCT = 15;
const H4 = 4 * 60 * 60_000;
const FRESH_MS = 60 * 60_000;
const BRIGHT = new Set(["W", "M", "O"]);

type Candle = { time: number; open: number; high: number; low: number; close: number };

export type ReclaimPrice = {
  candle: Candle;
  closeAt: number;
  zone: { bottom: number; top: number; count: number };
  sweepTime: number;
  sweepType: "close_under" | "wick_under";
  sweepLow: number;
  /** 4H candles between the sweep and the entry candle (sweep included, entry excluded): their open times. */
  between: number[];
};

/**
 * Price part: the last closed 4H candle is green, fresh, closes at or above a zone bottom, after a sweep of that zone
 * within the window. Zones are those of the sweep day (`zonesAt(sweepCandleTime)`, built from the days before it),
 * as in the study. Every (sweep, zone) pair is returned, highest zone first.
 */
export function reclaimPriceCandidates(
  candles4h: readonly Candle[],
  zonesAt: (sweepCandleTime: number) => readonly SupportZone[],
  nowMs: number,
): ReclaimPrice[] {
  const n = candles4h.length;
  const c = candles4h[n - 1];
  if (!c || n < 3) return [];
  const closeAt = c.time + H4;
  if (closeAt > nowMs || nowMs - closeAt > FRESH_MS) return [];
  if (!(c.close > c.open)) return [];
  const out: ReclaimPrice[] = [];
  for (let k = n - 1; k >= Math.max(1, n - 1 - ABNEON_RECLAIM_WINDOW_BARS); k--) {
    const s = candles4h[k]!;
    const prev = candles4h[k - 1]!;
    for (const z of zonesAt(s.time)) {
      if (!(c.close >= z.bottom)) continue;
      let type: ReclaimPrice["sweepType"] | null = null;
      if (s.close < z.bottom && prev.close >= z.bottom) type = "close_under";
      else if (s.low < z.bottom * ABNEON_RECLAIM_WICK_UNDER && s.close >= z.bottom && s.open >= z.bottom) type = "wick_under";
      if (!type) continue;
      let sweepLow = Infinity;
      for (let q = k; q < n; q++) sweepLow = Math.min(sweepLow, candles4h[q]!.low);
      out.push({
        candle: c,
        closeAt,
        zone: { bottom: z.bottom, top: z.top, count: z.count },
        sweepTime: s.time,
        sweepType: type,
        sweepLow,
        between: candles4h.slice(k, n - 1).map((x) => x.time),
      });
    }
  }
  return out.sort((x, y) => y.zone.top - x.zone.top);
}

/**
 * Volume part: the entry candle is white and no candle between the sweep and it was already a bright green close at
 * or above the zone bottom (that one would have been the first). `colourAt` gives Lucy's colour by 4H open time.
 */
export function reclaimIsFirstWhite(
  r: ReclaimPrice,
  candles4h: readonly Candle[],
  colourAt: (time: number) => string | null,
): { pass: boolean; colour: string | null; earlierBright: number | null } {
  const colour = colourAt(r.candle.time);
  const byTime = new Map(candles4h.map((x) => [x.time, x]));
  for (const t of r.between) {
    const x = byTime.get(t);
    if (!x) continue;
    const cl = colourAt(t);
    if (cl && BRIGHT.has(cl) && x.close > x.open && x.close >= r.zone.bottom) return { pass: false, colour, earlierBright: t };
  }
  return { pass: colour === "W", colour, earlierBright: null };
}

/** Stop under the sweep low −1%, at most 15% under the entry; null when it would not sit below the entry. */
export function reclaimStop(entryPrice: number, sweepLow: number): number | null {
  if (!(entryPrice > 0) || !(sweepLow > 0)) return null;
  const stop = Math.max(sweepLow * 0.99, entryPrice * (1 - ABNEON_RECLAIM_MAX_STOP_PCT / 100));
  return stop < entryPrice * 0.997 ? stop : null;
}
