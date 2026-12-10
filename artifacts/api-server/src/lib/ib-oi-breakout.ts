import { LUCY_LONG_BARS, lucyColour } from "./abneon-volume-gate.js";
import { getCoinglassOiHistory1h } from "./coinglass_oi.js";
import { getAggFuturesTakerHistory } from "./coinglass_taker.js";
import type { IbSeqCandle } from "./ib-vsa-seq.js";

/**
 * Impulse Buy v3 (owner 2026-12-10) — the ONLY IB detection: open interest is built up for a day while the price stands
 * still, and the futures takers are not the ones buying (the new positions are shorts); then a 1H candle closes above
 * the high of that day — entry on its close. Replaces the 30m bright-volume detection (ib-vsa-seq.ts, v2).
 *
 * Signal on the close of 1H candle S (BingX futures) when:
 *   1) S is green, body ≥1% (close / open − 1);
 *   2) S closes above the highest high of the 24 candles before it;
 *   3) the 24 h before S: CoinGlass aggregated OI up ≥15% (OI at the close of S−1 vs the close of S−25)
 *      and the price within ±3% (close of S−1 vs close of S−25);
 *   4) CoinGlass aggregated futures takers of the 24 candles S−23 … S: net buy ≤ +0.7% ((buy − sell) / (buy + sell));
 *   5) RSI(14) of S > 65 (simple: sums of the 14 close-to-close rises and falls up to S) — a strong breakout;
 *   6) squeeze: the Bollinger width (20 closes, 2σ, population σ, / mean) of S−1 is at or below the middle of the 120
 *      widths S−120 … S−1 (narrower than at least half of them) — a tight base before the breakout.
 * Missing OI or takers → no signal. One IB per coin per 72 h.
 *
 * Study 2026 (01.01–04.12, 486 coins, 1H BingX + CoinGlass OI / takers, one entry per coin per 72 h, exit: stop −10%,
 * 50% at +10% with the rest at B.U., trailing from +20% at 10 p.p., 48 h): rules 1–4 — 470 trades, +1.07% per trade
 * (Jan–Jun +0.73, Jul–Dec +1.75); with 5–6 — 219 trades, +2.35% (Jan–Jun +1.84, Jul–Dec +3.64), every quarter positive,
 * 12% stops, at most 3 in a row, without the 10 best +0.94; random entries with the same exit −0.04. Both ways:
 * takers buying over the day −0.62; RSI ≤65 −0.02; a wide base −0.05. All 9 neighbours (RSI 60/65/70 × squeeze
 * 40/50/60%) positive in both halves. Wyckoff phase, MFI, Williams %R, A/D, OI hours up — no stable effect.
 * Weak points: many features were tried; 20.10–03.12 only 8 trades, positive only through JCT.
 */
export const IB_OI_VERSION = "ib_oi_breakout_1h:v1";
export const IB_OI_MIN_BODY_PCT = 1;
export const IB_OI_LOOKBACK_BARS = 24;
export const IB_OI_MIN_OI_RISE_PCT = 15;
export const IB_OI_MAX_PRICE_DRIFT_PCT = 3;
export const IB_OI_MAX_FUT_TAKER_NET_PCT = 0.7;
export const IB_OI_MIN_RSI = 65;
export const IB_OI_RSI_BARS = 14;
export const IB_OI_BB_BARS = 20;
export const IB_OI_SQUEEZE_WINDOW = 120;
/** Max share (%) of the 120 earlier widths that are narrower than the width of S−1. */
export const IB_OI_MAX_SQUEEZE_PCT = 50;
/** Candles needed: S and the 140 before it (widths S−120 … S−1 need 20 closes each). */
export const IB_OI_CANDLES = IB_OI_SQUEEZE_WINDOW + IB_OI_BB_BARS + 1;
const H1 = 60 * 60_000;

const r2 = (v: number) => Math.round(v * 100) / 100;

export type IbOiPrice = {
  bodyPct: number;
  prevHigh24: number;
  priceDrift24Pct: number;
  rsi14: number | null;
  squeezePct: number | null;
};

/** Bollinger width (2σ each side, population σ) of the 20 closes ending at index j, in % of their mean. */
function bbWidthPct(closes: readonly number[], j: number): number {
  const w = closes.slice(j - IB_OI_BB_BARS + 1, j + 1);
  const mean = w.reduce((a, v) => a + v, 0) / w.length;
  const sd = Math.sqrt(w.reduce((a, v) => a + (v - mean) ** 2, 0) / w.length);
  return mean > 0 ? ((4 * sd) / mean) * 100 : 0;
}

/** Pure, price-only pre-check: `candles` ascending closed 1H candles ending with S (needs IB_OI_CANDLES). */
export function ibOiPriceCheck(
  candles: readonly IbSeqCandle[],
):
  | { pass: true; price: IbOiPrice }
  | { pass: false; reason: "candles_missing" | "not_green_body_lt_1pct" | "no_breakout_24h" | "price_drift_gt_3pct" | "rsi_le_65" | "not_squeezed"; price: IbOiPrice | null } {
  if (candles.length < IB_OI_CANDLES) return { pass: false, reason: "candles_missing", price: null };
  const all = candles.slice(-IB_OI_CANDLES);
  for (let k = 1; k < all.length; k++) if (all[k]!.time - all[k - 1]!.time !== H1) return { pass: false, reason: "candles_missing", price: null };
  const c = all.slice(-(IB_OI_LOOKBACK_BARS + 2));
  const s = c[c.length - 1]!;
  const prev = c[c.length - 2]!;
  const base = c[0]!;
  const prevHigh24 = Math.max(...c.slice(1, -1).map((x) => x.high));
  const price: IbOiPrice = {
    bodyPct: r2((s.close / s.open - 1) * 100),
    prevHigh24,
    priceDrift24Pct: r2((prev.close / base.close - 1) * 100),
    rsi14: null,
    squeezePct: null,
  };
  if (!(s.open > 0 && (s.close / s.open - 1) * 100 >= IB_OI_MIN_BODY_PCT)) return { pass: false, reason: "not_green_body_lt_1pct", price };
  if (!(s.close > prevHigh24)) return { pass: false, reason: "no_breakout_24h", price };
  const closes = all.map((x) => x.close);
  const n = closes.length - 1; // index of S
  let up = 0;
  let down = 0;
  for (let k = n - IB_OI_RSI_BARS + 1; k <= n; k++) {
    const d = closes[k]! - closes[k - 1]!;
    if (d > 0) up += d;
    else down -= d;
  }
  price.rsi14 = r2(down === 0 ? 100 : 100 - 100 / (1 + up / down));
  const wPrev = bbWidthPct(closes, n - 1);
  let narrower = 0;
  for (let k = n - IB_OI_SQUEEZE_WINDOW; k <= n - 1; k++) if (bbWidthPct(closes, k) < wPrev) narrower++;
  price.squeezePct = r2((narrower / IB_OI_SQUEEZE_WINDOW) * 100);
  if (Math.abs((prev.close / base.close - 1) * 100) > IB_OI_MAX_PRICE_DRIFT_PCT) return { pass: false, reason: "price_drift_gt_3pct", price };
  if (!(price.rsi14 > IB_OI_MIN_RSI)) return { pass: false, reason: "rsi_le_65", price };
  if (!(price.squeezePct <= IB_OI_MAX_SQUEEZE_PCT)) return { pass: false, reason: "not_squeezed", price };
  return { pass: true, price };
}

export type IbOiFlow = {
  oiRise24Pct: number | null;
  futTakerNet24Pct: number | null;
  takerBars: number;
};
export type IbOiFlowReason = "ok" | "oi_unavailable" | "oi_rise_lt_15pct" | "takers_unavailable" | "futures_takers_buying";

/** Pure: OI built up ≥15% over the day before S, futures takers over S−23 … S not net buying (≤ +0.7%). */
export function evaluateIbOiFlow(f: IbOiFlow): { pass: boolean; reason: IbOiFlowReason } {
  if (f.oiRise24Pct == null) return { pass: false, reason: "oi_unavailable" };
  if (!(f.oiRise24Pct >= IB_OI_MIN_OI_RISE_PCT)) return { pass: false, reason: "oi_rise_lt_15pct" };
  if (f.futTakerNet24Pct == null) return { pass: false, reason: "takers_unavailable" };
  if (!(f.futTakerNet24Pct <= IB_OI_MAX_FUT_TAKER_NET_PCT)) return { pass: false, reason: "futures_takers_buying" };
  return { pass: true, reason: "ok" };
}

/** OI rise over the 24 h before S: OI close of bar S−1 vs bar S−25 (CoinGlass aggregated, 1H, keyed by bar open). */
export async function loadIbOiRise(symbol: string, signalCandle: number): Promise<number | null> {
  const rows = await getCoinglassOiHistory1h(symbol, IB_OI_LOOKBACK_BARS + 8).catch(() => null);
  if (!rows) return null;
  const by = new Map(rows.map((r) => [r.time, r.close]));
  const now = by.get(signalCandle - H1);
  const then = by.get(signalCandle - (IB_OI_LOOKBACK_BARS + 1) * H1);
  if (!(now != null && then != null && then > 0)) return null;
  return r2((now / then - 1) * 100);
}

/** Futures taker net buy % over the 24 closed 1H bars ending with S (CoinGlass aggregated). Needs ≥20 of the 24 bars. */
export async function loadIbOiTakers(symbol: string, signalCandle: number): Promise<Pick<IbOiFlow, "futTakerNet24Pct" | "takerBars">> {
  const rows = await getAggFuturesTakerHistory(symbol, IB_OI_LOOKBACK_BARS + 6, { priority: "high", timeoutMs: 20_000, interval: "1h" }).catch(() => null);
  let buy = 0;
  let sell = 0;
  let bars = 0;
  const from = signalCandle - (IB_OI_LOOKBACK_BARS - 1) * H1;
  for (const r of rows ?? []) {
    const t = Number(r.time) < 1e12 ? Number(r.time) * 1000 : Number(r.time);
    if (t < from || t > signalCandle) continue;
    buy += Number(r.buy) || 0;
    sell += Number(r.sell) || 0;
    bars++;
  }
  const tot = buy + sell;
  return { futTakerNet24Pct: bars >= 20 && tot > 0 ? r2(((buy - sell) / tot) * 100) : null, takerBars: bars };
}

/** Lucy's VSA colour (W/M/O/A/Y/N) of the 1H candle opened at `candleOpen` — for the message only; null when volume is missing. */
export function ibOiLucyColour(volByTime: ReadonlyMap<number, number>, candleOpen: number): string | null {
  const series: number[] = [];
  for (let k = LUCY_LONG_BARS; k >= 0; k--) {
    const v = volByTime.get(candleOpen - k * H1);
    if (!(v != null && v > 0)) return null;
    series.push(v);
  }
  return lucyColour(series, series.length - 1);
}
