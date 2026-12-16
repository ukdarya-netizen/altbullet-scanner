/**
 * ABNeon entry v4 (owner 2026-12-05): a white green 4H candle with a small body at a daily support zone.
 *
 * The last closed 4H candle is green, its body (close / open − 1) is at most 5% (3% until 2026-12-07), its Lucy's VSA colour is white
 * (aggregated CoinGlass futures + spot USD, 20-bar rule, grey under the 120-bar average), its low reaches a daily
 * ABNeon zone (low ≤ top × 1.02) and it closes in the zone or just above it (bottom ≤ close ≤ top × 1.05).
 * Entry at that close. Of several zones the highest one counts.
 * Study (reports/vsa4h-1205/w4.py, 546 coins, 4H 15.07–04.12, ABNeon management): body ≤3% — Jul–Sep 173 trades
 * +1.51% a trade, Oct–Dec 75 trades +0.74%; body >6% — −0.15% / −2.35%; the old ABNeon replay −2.39% in Oct–Dec.
 * Owner 2026-12-07: body ≤5% (was 3%) together with the Stealth exit (B.U. +10%, trailing from +20% at 10 p.p., no +8%
 * take). Replay 15.07–06.12 (daily zones as live, one trade per coin per 72 h, stop −8%, 4 days): body ≤3% + old exit
 * 260 trades +1.05% (+272%), Oct–Dec +0.24%; body ≤5% + new exit 423 trades +1.40% (+594%), Jul–Sep +1.68%,
 * Oct–Dec +0.85%. Wider zone tolerance and closes under the zone were checked and are worse.
 * Owner 2026-12-09 (bounce, reports: new 4H data Jan–Dec 2026): the entry is a real bounce — the 4H candle's LOW is inside
 * the zone (bottom ≤ low ≤ top × 1.02), it CLOSES ABOVE the zone top, body over 3% and at most 10%, white. The old v4
 * (close in the zone up to top +5%, body ≤5%) was −0.43% a trade on Jan–Jun 2026 (264 trades), +1.09% Jul–Dec. The bounce:
 * 364 trades, +1.43%, Jan–Jun +1.56%, Jul–Dec +1.32% (stop −8%, ABNeon exit). Body ≤3% −0.60%; close inside the zone
 * −0.39% on Jan–Jun; a low under the zone −0.41%; purple / orange instead of white ≈0%; a long lower wick adds nothing.
 * Owner 2026-12-09: the aggregated FUTURES takers of the bounce candle must be net sellers or flat (buy − sell ≤ 0):
 * sellers hit the bid and the candle still closes green above the zone — absorption at support. Bounce with futures
 * takers ≤ 0: 156 trades, +3.33% a trade, Jan–Jun +3.00%, Jul–Dec +3.56%; takers > 0: 208 trades, 0.00%. No taker data →
 * no entry.
 */
import type { SupportZone } from "./stealth-abneon-detectors.js";
import { LUCY_LONG_BARS, lucyColour } from "./abneon-volume-gate.js";

export const ABNEON_WHITE4H_VERSION = "abneon-white-4h-v2";
/** Body must be over this (owner 2026-12-09). */
export const ABNEON_WHITE4H_MIN_BODY_PCT = 3;
export const ABNEON_WHITE4H_MAX_BODY_PCT = 10;
export const ABNEON_WHITE4H_TOUCH_ABOVE_TOP = 1.02;
/** Owner 2026-12-09: futures taker net buy of the bounce candle, % of its taker volume, must be at most this. */
export const ABNEON_WHITE4H_MAX_FUT_TAKER_NET_PCT = 0;
/** A qualified candle is offered only within this time after its close (one scan after the 4H close). */
export const ABNEON_WHITE4H_FRESH_MS = 60 * 60_000;
const H4 = 4 * 60 * 60_000;

type Candle = { time: number; open: number; high: number; low: number; close: number };

export type White4hPrice = {
  candle: Candle;
  closeAt: number;
  bodyPct: number;
  lowerWickPct: number;
  zone: { bottom: number; top: number; count: number };
};

/** Owner 2026-12-09: the low inside the zone (bottom ≤ low ≤ top × 1.02) and the close above the zone top. */
const isBounce =
  (c: Candle) =>
  (z: { bottom: number; top: number }): boolean =>
    c.low >= z.bottom && c.low <= z.top * ABNEON_WHITE4H_TOUCH_ABOVE_TOP && c.close > z.top;

/** Price part only (no volume request): the last closed 4H candle and its zone, or null. */
export function white4hPriceCandidate(
  candles4h: readonly Candle[],
  zones: readonly SupportZone[],
  nowMs: number,
): White4hPrice | null {
  const c = candles4h.at(-1);
  if (!c) return null;
  const closeAt = c.time + H4;
  if (closeAt > nowMs || nowMs - closeAt > ABNEON_WHITE4H_FRESH_MS) return null;
  if (!(c.close > c.open)) return null;
  const bodyPct = (c.close / c.open - 1) * 100;
  if (!(bodyPct > ABNEON_WHITE4H_MIN_BODY_PCT) || bodyPct > ABNEON_WHITE4H_MAX_BODY_PCT) return null;
  const hits = zones.filter(isBounce(c));
  if (!hits.length) return null;
  const zone = hits.sort((a, b) => b.top - a.top)[0]!;
  const range = c.high - c.low;
  return {
    candle: c,
    closeAt,
    bodyPct,
    lowerWickPct: range > 0 ? ((c.open - c.low) / range) * 100 : 0,
    zone: { bottom: zone.bottom, top: zone.top, count: zone.count },
  };
}

/** Lucy's colour of the 4H candle that opened at `time`; null without 120 bars of aggregated futures volume. */
export function white4hColour(
  time: number,
  fut: ReadonlyMap<number, number> | null,
  spot: ReadonlyMap<number, number> | null,
): string | null {
  if (!fut) return null;
  const series: number[] = [];
  for (let k = LUCY_LONG_BARS - 1; k >= 0; k--) {
    const t = time - k * H4;
    const f = fut.get(t);
    if (!(f != null && f > 0)) return null;
    series.push(f + Math.max(0, spot?.get(t) ?? 0));
  }
  return lucyColour(series, series.length - 1);
}

/**
 * Owner 2026-12-06 (PDB): why the last closed 4H candle is not an ABNeon v4 entry by price (the volume colour is
 * checked after this). null when the price part qualifies.
 */
export function white4hPriceVerdict(
  candles4h: readonly Candle[],
  zones: readonly SupportZone[],
  nowMs: number,
): { reason: string; kind: "rejected" | "deferred"; evidence: Record<string, unknown> } | null {
  const c = candles4h.at(-1);
  if (!c) return { reason: "abneon_v4_wait_4h_close", kind: "deferred", evidence: { candles: 0 } };
  const closeAt = c.time + H4;
  const next = Math.floor(nowMs / H4) * H4 + H4;
  if (closeAt > nowMs || nowMs - closeAt > ABNEON_WHITE4H_FRESH_MS) {
    return {
      reason: "abneon_v4_wait_4h_close",
      kind: "deferred",
      evidence: { lastClosed4hAt: new Date(c.time).toISOString(), nextCloseAt: new Date(next).toISOString() },
    };
  }
  const bodyPct = Math.round((c.close / c.open - 1) * 10000) / 100;
  const base = { candle4hAt: new Date(c.time).toISOString(), open: c.open, high: c.high, low: c.low, close: c.close, bodyPct };
  if (!(c.close > c.open)) return { reason: "abneon_v4_red_4h", kind: "rejected", evidence: base };
  if (!(bodyPct > ABNEON_WHITE4H_MIN_BODY_PCT)) return { reason: "abneon_v4_body_le_3pct", kind: "rejected", evidence: base };
  if (bodyPct > ABNEON_WHITE4H_MAX_BODY_PCT) return { reason: "abneon_v4_body_gt_10pct", kind: "rejected", evidence: base };
  if (!zones.length) return { reason: "abneon_v4_no_zones", kind: "rejected", evidence: base };
  const hits = zones.filter(isBounce(c));
  if (hits.length) return null;
  const below = [...zones].filter((z) => z.bottom <= c.close).sort((a, b) => b.top - a.top)[0] ?? null;
  const above = [...zones].filter((z) => z.bottom > c.close).sort((a, b) => a.bottom - b.bottom)[0] ?? null;
  return {
    reason: "abneon_v4_no_bounce",
    kind: "rejected",
    evidence: {
      ...base,
      zoneBelow: below
        ? { bottom: below.bottom, top: below.top, pivots: below.count, lowAboveTopPct: Math.round((c.low / below.top - 1) * 10000) / 100 }
        : null,
      zoneAbove: above ? { bottom: above.bottom, top: above.top, pivots: above.count, distancePct: Math.round((above.bottom / c.close - 1) * 10000) / 100 } : null,
    },
  };
}

/**
 * SHADOW, record only (owner 2026-12-16): open interest over the 14 days before the white bounce. Trading is unchanged.
 * History 2026 (white 4H bounces with body 3–10% at a support level — bot zones, old daily lows, weekly lows, VAL 180d —
 * 297 trades, ABNeon exit, random control = every green 4H candle of the same day): OI over 14 days up — 141 trades,
 * WR 54%, +5.04% a trade vs control +0.70 (diff +4.34 [+1.28; +7.59]), 7/7 months, without the 10 best +1.76%;
 * OI flat or down with spot takers selling — 103 trades, WR 32%, +0.33%. The colour data is mostly Jul–Dec.
 * oi14dPct = OI (CoinGlass aggregated, 30m) at the bounce close vs 14 days earlier, %; null when unavailable.
 */
export const ABNEON_OI14D_SHADOW_BARS = 700;
export function oi14dShadow(
  oi30m: { time: number; close: number }[] | null,
  closeAt: number,
): { oi14dPct: number | null; oi14dPass: boolean | null } {
  if (!oi30m || oi30m.length < 2) return { oi14dPct: null, oi14dPass: null };
  const at = (t: number) => {
    let v: number | null = null;
    for (const r of oi30m) {
      if (r.time + 30 * 60_000 <= t) v = r.close;
      else break;
    }
    return v;
  };
  const now = at(closeAt);
  const then = at(closeAt - 14 * 24 * 3_600_000);
  if (now == null || then == null || then <= 0 || oi30m[0].time > closeAt - 14 * 24 * 3_600_000) return { oi14dPct: null, oi14dPass: null };
  const pct = Math.round((now / then - 1) * 10000) / 100;
  return { oi14dPct: pct, oi14dPass: pct > 0 };
}
