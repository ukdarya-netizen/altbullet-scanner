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
 *
 * Owner 2026-12-17 (v3, replaces the zone bounce): no support zones. The entry is a white green 4H candle at the 20-day
 * LOW: the candle's low is within 3% of the lowest low of the previous 120 closed 4H candles (low ≤ low20 × 1.03),
 * the candle is green (close > open, any body), Lucy's VSA white, aggregated futures takers of the candle net ≤ 0
 * (absorption), the candle's aggregated volume (futures + spot) at most ×7 of the mean of the previous 120 candles
 * (a giant white at the low is capitulation, not a purchase) and aggregated SPOT takers of the candle not net sellers
 * (buy − sell ≥ 0; no spot data → passes). Entry at the close, ABNeon management unchanged.
 * History 20.01–04.12.2026 (4H, ~850 coins, bot colours, stop −15%, B.U. +10%, trailing 20/10, 4 days, fee 0.2%): 78 trades,
 * WR 91%, +7.35% a trade, Jan–Jun +8.41%, Jul–Dec +6.64%, 10/12 months, worst month −14%; random entry −0.51%.
 * The same white with futures takers buying −1.86%; purple/orange instead of white ≈ 0 or worse; a 14-day low adds only
 * losers (−2.51%); daily zones / new daily-weekly levels as the reference ≈ random lines. Second entry (reclaim into the
 * zone) is off from 2026-12-17 (ABNEON_RECLAIM_LIVE = false, abneon-reclaim-4h.ts).
 */
import { LUCY_LONG_BARS, lucyColour } from "./abneon-volume-gate.js";

export const ABNEON_WHITE4H_VERSION = "abneon-white-4h-v3-low20";
/** Owner 2026-12-17: the reference is the lowest low of the previous 120 closed 4H candles (20 days). */
export const ABNEON_LOW_BARS = 120;
/** The candle's low must be within this of the 20-day low (low ≤ low20 × 1.03). */
export const ABNEON_LOW_TOUCH = 1.03;
/** Owner 2026-12-09: futures taker net buy of the candle, % of its taker volume, must be at most this. */
export const ABNEON_WHITE4H_MAX_FUT_TAKER_NET_PCT = 0;
/** Owner 2026-12-17: candle volume (futures + spot) / mean of the previous 120 candles must be at most this. */
export const ABNEON_WHITE4H_MAX_VOL_RATIO = 7;
/** Owner 2026-12-17: spot taker net buy of the candle, %, must be at least this (no spot data → passes). */
export const ABNEON_WHITE4H_MIN_SPOT_TAKER_NET_PCT = 0;
/** A qualified candle is offered only within this time after its close (one scan after the 4H close). */
export const ABNEON_WHITE4H_FRESH_MS = 60 * 60_000;
const H4 = 4 * 60 * 60_000;

type Candle = {
  time: number;
  open: number;
  high: number;
  low: number;
  close: number;
};

export type White4hPrice = {
  candle: Candle;
  closeAt: number;
  bodyPct: number;
  lowerWickPct: number;
  low20: number;
  lowAboveLow20Pct: number;
  /** Kept for the callers (frozen level, level-broken check): bottom = top = the 20-day low. */
  zone: { bottom: number; top: number; count: number };
};

function low20Of(candles4h: readonly Candle[]): number | null {
  const n = candles4h.length;
  if (n < ABNEON_LOW_BARS + 1) return null;
  let m = Infinity;
  for (let k = n - 1 - ABNEON_LOW_BARS; k < n - 1; k++)
    m = Math.min(m, candles4h[k]!.low);
  return Number.isFinite(m) && m > 0 ? m : null;
}

/** Price part only (no volume request): the last closed 4H candle green at the 20-day low, or null. */
export function white4hPriceCandidate(
  candles4h: readonly Candle[],
  nowMs: number,
): White4hPrice | null {
  const c = candles4h.at(-1);
  if (!c) return null;
  const closeAt = c.time + H4;
  if (closeAt > nowMs || nowMs - closeAt > ABNEON_WHITE4H_FRESH_MS) return null;
  if (!(c.close > c.open)) return null;
  const low20 = low20Of(candles4h);
  if (low20 == null || !(c.low <= low20 * ABNEON_LOW_TOUCH)) return null;
  const range = c.high - c.low;
  return {
    candle: c,
    closeAt,
    bodyPct: (c.close / c.open - 1) * 100,
    lowerWickPct:
      range > 0 ? ((Math.min(c.open, c.close) - c.low) / range) * 100 : 0,
    low20,
    lowAboveLow20Pct: Math.round((c.low / low20 - 1) * 10000) / 100,
    zone: { bottom: low20, top: low20, count: 0 },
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

/** Owner 2026-12-17: candle volume (futures + spot) / mean of the previous 120 candles; null without full data. */
export function white4hVolRatio(
  time: number,
  fut: ReadonlyMap<number, number> | null,
  spot: ReadonlyMap<number, number> | null,
): number | null {
  if (!fut) return null;
  const v = (t: number) => {
    const f = fut.get(t);
    return f != null && f > 0 ? f + Math.max(0, spot?.get(t) ?? 0) : null;
  };
  const cur = v(time);
  if (cur == null) return null;
  let sum = 0;
  let n = 0;
  for (let k = 1; k <= ABNEON_LOW_BARS; k++) {
    const x = v(time - k * H4);
    if (x != null) {
      sum += x;
      n++;
    }
  }
  if (n < 100 || !(sum > 0)) return null;
  return Math.round((cur / (sum / n)) * 100) / 100;
}

/** Why the last closed 4H candle is not an ABNeon v3 entry by price (volume is checked after this); null = qualifies. */
export function white4hPriceVerdict(
  candles4h: readonly Candle[],
  nowMs: number,
): {
  reason: string;
  kind: "rejected" | "deferred";
  evidence: Record<string, unknown>;
} | null {
  const c = candles4h.at(-1);
  if (!c)
    return {
      reason: "abneon_v4_wait_4h_close",
      kind: "deferred",
      evidence: { candles: 0 },
    };
  const closeAt = c.time + H4;
  const next = Math.floor(nowMs / H4) * H4 + H4;
  if (closeAt > nowMs || nowMs - closeAt > ABNEON_WHITE4H_FRESH_MS) {
    return {
      reason: "abneon_v4_wait_4h_close",
      kind: "deferred",
      evidence: {
        lastClosed4hAt: new Date(c.time).toISOString(),
        nextCloseAt: new Date(next).toISOString(),
      },
    };
  }
  const bodyPct = Math.round((c.close / c.open - 1) * 10000) / 100;
  const base = {
    candle4hAt: new Date(c.time).toISOString(),
    open: c.open,
    high: c.high,
    low: c.low,
    close: c.close,
    bodyPct,
  };
  if (!(c.close > c.open))
    return { reason: "abneon_v4_red_4h", kind: "rejected", evidence: base };
  const low20 = low20Of(candles4h);
  if (low20 == null)
    return {
      reason: "abneon_v4_no_history",
      kind: "rejected",
      evidence: { ...base, candles: candles4h.length },
    };
  if (!(c.low <= low20 * ABNEON_LOW_TOUCH)) {
    return {
      reason: "abneon_v4_not_at_20d_low",
      kind: "rejected",
      evidence: {
        ...base,
        low20,
        lowAboveLow20Pct: Math.round((c.low / low20 - 1) * 10000) / 100,
      },
    };
  }
  return null;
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
  if (
    now == null ||
    then == null ||
    then <= 0 ||
    oi30m[0].time > closeAt - 14 * 24 * 3_600_000
  )
    return { oi14dPct: null, oi14dPass: null };
  const pct = Math.round((now / then - 1) * 10000) / 100;
  return { oi14dPct: pct, oi14dPass: pct > 0 };
}
