/**
 * ABNeon second entry (owner 2026-12-06): a return into a daily support zone after a false breakdown,
 * confirmed by a white green 4H candle.
 *
 * Sweep: a 4H candle closed under the zone bottom while the candle before it closed at or above the bottom.
 * Owner 2026-12-09: the wick sweep (opened at or above the bottom, dipped >3% under it, closed back) is removed — Jan–Jun 2026
 * −3.75%, Jul–Dec −4.00% a trade (37 trades); the close-under sweep: 393 trades, +0.67% / +1.47%.
 * Entry: within 12 4H candles from the sweep (the sweep candle itself included), the first green 4H candle with a
 * bright Lucy's VSA colour (white, purple or orange) that closes at or above the bottom — and that candle is white.
 * Entry at its close. Stop under the sweep low −1%, at most −15% from the entry. Of several zones the highest one counts.
 * Study (reports/reclaim-1206/study, 548 coins, 4H Jul–06.12, deduplicated, stop under the sweep low, ABNeon exit):
 * white — Jul–Sep 174 trades +0.86% a trade, Oct–Dec 93 trades +1.52%; purple −1.60%, orange −2.15% in Oct–Dec.
 */
import type { SupportZone } from "./stealth-abneon-detectors.js";

export const ABNEON_RECLAIM4H_VERSION = "abneon-reclaim-4h-v4";
/** Owner 2026-12-17: ABNeon v3 trades only the white candle at the 20-day low — the zone reclaim entry is off (scan and fast lane). */
export const ABNEON_RECLAIM_LIVE = false;
export const ABNEON_RECLAIM_WINDOW_BARS = 12;
export const ABNEON_RECLAIM_MAX_STOP_PCT = 15;
const H4 = 4 * 60 * 60_000;

/**
 * Owner 2026-12-12 (DOOD #4175): new money must have come in — aggregated OI (CoinGlass) at the entry candle close
 * ≥ +20% vs 24 h earlier, except OI ≥ +30% with the price within ±10% over the same 24 h (positions piled in, the
 * price did not move — the late longs get flushed). History 01.01–08.12.2026, close-under reclaims (393): all
 * +1.12% a trade; OI ≥ 20% 194 trades +2.69%; both rules 167 trades +3.65% (Jan–Jun +1.65 / Jul–Dec +5.33),
 * 9/12 months; the excluded «OI up, price flat» 27 trades −3.27%. No OI data = no entry.
 */
export const ABNEON_RECLAIM_MIN_OI24_PCT = 20;
export const ABNEON_RECLAIM_FLAT_OI24_PCT = 30;
export const ABNEON_RECLAIM_FLAT_PRICE24_PCT = 10;
export function reclaimOiVerdict(input: {
  oi30m: readonly { time: number; close: number }[] | null;
  candles4h: readonly Candle[];
  closeAt: number;
}): {
  pass: boolean;
  reason: string | null;
  oi24Pct: number | null;
  price24Pct: number | null;
} {
  const n = input.candles4h.length;
  const last = input.candles4h[n - 1];
  const prev = input.candles4h[n - 7];
  const price24Pct =
    last && prev && prev.time + 24 * 3_600_000 === last.time && prev.close > 0
      ? (last.close / prev.close - 1) * 100
      : null;
  const at = (t: number) => {
    let v: { time: number; close: number } | null = null;
    for (const r of input.oi30m ?? []) if (r.time <= t) v = r;
    return v;
  };
  const nowBar = at(input.closeAt - 30 * 60_000);
  const dayBar = at(input.closeAt - 30 * 60_000 - 24 * 3_600_000);
  const oi24Pct =
    nowBar &&
    dayBar &&
    nowBar.time >= input.closeAt - 90 * 60_000 &&
    dayBar.time >= input.closeAt - 25 * 3_600_000 &&
    dayBar.close > 0
      ? (nowBar.close / dayBar.close - 1) * 100
      : null;
  const r = (v: number | null) =>
    v == null ? null : Math.round(v * 100) / 100;
  if (oi24Pct == null || price24Pct == null)
    return {
      pass: false,
      reason: "abneon_reclaim_oi_unavailable",
      oi24Pct: r(oi24Pct),
      price24Pct: r(price24Pct),
    };
  if (oi24Pct < ABNEON_RECLAIM_MIN_OI24_PCT)
    return {
      pass: false,
      reason: "abneon_reclaim_oi24_below_20pct",
      oi24Pct: r(oi24Pct),
      price24Pct: r(price24Pct),
    };
  if (
    oi24Pct >= ABNEON_RECLAIM_FLAT_OI24_PCT &&
    Math.abs(price24Pct) < ABNEON_RECLAIM_FLAT_PRICE24_PCT
  )
    return {
      pass: false,
      reason: "abneon_reclaim_oi_up_price_flat",
      oi24Pct: r(oi24Pct),
      price24Pct: r(price24Pct),
    };
  return {
    pass: true,
    reason: null,
    oi24Pct: r(oi24Pct),
    price24Pct: r(price24Pct),
  };
}
const FRESH_MS = 60 * 60_000;
const BRIGHT = new Set(["W", "M", "O"]);

type Candle = {
  time: number;
  open: number;
  high: number;
  low: number;
  close: number;
};

export type ReclaimPrice = {
  candle: Candle;
  closeAt: number;
  zone: { bottom: number; top: number; count: number };
  sweepTime: number;
  sweepType: "close_under";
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
  for (
    let k = n - 1;
    k >= Math.max(1, n - 1 - ABNEON_RECLAIM_WINDOW_BARS);
    k--
  ) {
    const s = candles4h[k]!;
    const prev = candles4h[k - 1]!;
    for (const z of zonesAt(s.time)) {
      if (!(c.close >= z.bottom)) continue;
      let type: ReclaimPrice["sweepType"] | null = null;
      if (s.close < z.bottom && prev.close >= z.bottom) type = "close_under";
      if (!type) continue;
      let sweepLow = Infinity;
      for (let q = k; q < n; q++)
        sweepLow = Math.min(sweepLow, candles4h[q]!.low);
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
    if (cl && BRIGHT.has(cl) && x.close > x.open && x.close >= r.zone.bottom)
      return { pass: false, colour, earlierBright: t };
  }
  return { pass: colour === "W", colour, earlierBright: null };
}

/**
 * Owner 2026-12-14 (MIRANETWORK #4179): the pattern is a bounce, not a breakout. The entry candle must not close above
 * any daily ABNeon zone that sits above the support zone (a resistance); such a candle broke out (MIRA crossed two
 * resistances and closed inside a third, +57% over the support). `zones` are the daily zones of the entry candle's day.
 * History 01.01–09.12.2026 (live reclaim rule with the OI filter, stop under the sweep low, ABNeon exit): all 170 trades
 * +3.50% a trade vs +2.23% for a random entry (same coin ±15 days, same stop/exit); without closes above a resistance
 * 144 trades +4.12% (Jan–Jun +2.30 / Jul–Dec +5.61) vs random +0.97%; the 26 breakouts +0.08%, half of them stops.
 */
export function reclaimResistanceVerdict(
  r: Pick<ReclaimPrice, "candle" | "zone">,
  zones: readonly { bottom: number; top: number }[],
): { pass: boolean; crossed: { bottom: number; top: number }[] } {
  const crossed = zones
    .filter((z) => z.bottom > r.zone.top && r.candle.close > z.top)
    .map((z) => ({ bottom: z.bottom, top: z.top }));
  return { pass: crossed.length === 0, crossed };
}

/**
 * Owner 2026-12-15 (ARK #4181): a return INTO the zone — the entry candle closes at or under the top of its own support
 * zone. ARK closed at 0.1458 over the zone 0.1085–0.1194 (+22%): the price broke out of the zone, it did not return into
 * it. History 01.01–09.12.2026 (live reclaim rule with the OI filter and without closes above a resistance, 144 trades,
 * stop under the sweep low, ABNeon exit, random control = every green 4H candle of the same day with the same exit):
 * close inside the zone 24 trades, WR 62%, +8.48% a trade vs random +0.22% (diff +8.26 [+0.36; +15.87]),
 * Jan–Jun +14.61 (7) / Jul–Dec +5.95 (17); close above the zone 120 trades, WR 49%, +3.01% vs +0.56 (diff +3.13
 * [−0.34; +6.80]). Checked before the OI read.
 */
export function reclaimInsideZoneVerdict(
  r: Pick<ReclaimPrice, "candle" | "zone">,
): { pass: boolean; abovePct: number } {
  const abovePct = Math.round((r.candle.close / r.zone.top - 1) * 10000) / 100;
  return { pass: r.candle.close <= r.zone.top, abovePct };
}

/** Stop under the sweep low −1%, at most 15% under the entry; null when it would not sit below the entry. */
export function reclaimStop(
  entryPrice: number,
  sweepLow: number,
): number | null {
  if (!(entryPrice > 0) || !(sweepLow > 0)) return null;
  const stop = Math.max(
    sweepLow * 0.99,
    entryPrice * (1 - ABNEON_RECLAIM_MAX_STOP_PCT / 100),
  );
  return stop < entryPrice * 0.997 ? stop : null;
}
