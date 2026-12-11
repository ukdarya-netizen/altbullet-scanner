import { LUCY_LONG_BARS, lucyColour } from "./abneon-volume-gate.js";
import { getKlinesRange } from "./bingx.js";
import { getAggLiqHistory } from "./coinglass_liquidation.js";
import { getAggSpotTakerHistory } from "./coinglass_spot_taker.js";
import { getAggFuturesTakerHistory } from "./coinglass_taker.js";
import type { IbSeqCandle } from "./ib-vsa-seq.js";

/**
 * Liquidation Cascade — «встряска в пампе» (owner 2026-12-11): a second LC detection next to the crash one.
 * Longs are flushed on a coin that is already pumping hard and stays near its high, while the pump has real buying
 * behind it and the market has been flushing longs all day — entry right on the close of the 1H candle.
 *
 * Signal on the close of 1H candle S (BingX futures, ~4 min after the close) when ALL hold:
 *   1) price rise over 24 h ≥ +50% (close of S vs close of S−24);
 *   2) close of S at most 10% below the highest high of S−23 … S;
 *   3) cascade candle: the range (high − low) / open of S or of S−1 ≥ 8%;
 *   4) CoinGlass aggregated LONG liquidations of S ≥ 0.03% of the market cap (CoinGecko);
 *   5) a series of flushes: in at least 12 of the 24 hours before S (S−24 … S−1) long liquidations were ≥0.03% of the
 *      market cap (the cap of each hour = the current cap scaled by that hour's close / the close of S);
 *   6) the pump is not thin: taker BUY volume of S−23 … S (CoinGlass aggregated futures + spot) ≥ 2.68 × market cap;
 *   7) not a flush on a fresh breakout: the close of the last closed 4H candle is at most 0.3 ATR(14, 4H) above the
 *      last confirmed 4H swing high (zigzag: a 3 × ATR reversal confirms a pivot).
 * Missing CoinGlass / market cap / 4H data → no signal (no fallbacks). Exit = the LC exit (stop −10%, B.U. from +8%,
 * trailing from +15% at 10 p.p., 4 days). One position per coin (trackSignal same-symbol guard).
 *
 * Study (owner 2026-12-11; 15.12.2025–09.12.2026, 1H BingX + CoinGlass liquidations / takers, non-overlapping per coin,
 * LC exit): rules 1–4 — 592 trades (1.65/day), win 30%, stops 46%, +1.92% per trade (Jan–Jun +1.77, Jul–Dec +2.02).
 * With 5–7 — 128 trades (0.36/day), win 40%, stops 38%, +8.54% (Jan–Jun +13.02, Jul–Dec +7.05), deposit +109% at 1%
 * per trade ×10, max drawdown −11%, 10 of 12 months positive; month-matched random pick +4.4 (95%: +6.6). Neighbours of
 * rule 5 (8 / 10 / 15 hours) all better than random. Not helpful: waiting for decay / a bright candle / a taker flip
 * (entry right away is best), Lucy's VSA colours 15m–1d, pump age, 7d / 30d rise, distance to the all-time high, coin
 * age, other exits (the LC exit is best).
 */
export const LC_PS_VERSION = "lc_pump_shakeout_1h:v1";
export const LC_PS_MIN_RISE_24H_PCT = 50;
export const LC_PS_MAX_BELOW_HIGH_PCT = 10;
export const LC_PS_MIN_CANDLE_RANGE_PCT = 8;
export const LC_PS_MIN_LONG_LIQ_PCT_MCAP = 0.03;
export const LC_PS_MIN_FLUSH_HOURS_24H = 12;
export const LC_PS_MIN_BUY24_X_MCAP = 2.68;
export const LC_PS_MAX_ABOVE_4H_SWING_HIGH_ATR = 0.3;
/** 1H candles needed: S and the 24 before it. */
export const LC_PS_CANDLES_1H = 25;
/** Closed 4H candles loaded for the swing structure (~83 days). */
export const LC_PS_CANDLES_4H = 500;
const H1 = 60 * 60_000;
const H4 = 4 * H1;

const r2 = (v: number) => Math.round(v * 100) / 100;
const r4 = (v: number) => Math.round(v * 10_000) / 10_000;
const ms = (t: number) => (t < 1e12 ? t * 1000 : t);

export type LcPsPrice = { rise24Pct: number; belowHigh24Pct: number; candleRangePct: number };
export type LcPsPriceReason = "candles_missing" | "rise_lt_50pct" | "far_below_high" | "candle_lt_8pct";

/** Pure: price part on BingX 1H candles (ascending, closed, ending with S; needs LC_PS_CANDLES_1H in a row). */
export function lcPsPriceCheck(candles: readonly IbSeqCandle[]): { pass: boolean; reason: LcPsPriceReason | "ok"; price: LcPsPrice | null } {
  if (candles.length < LC_PS_CANDLES_1H) return { pass: false, reason: "candles_missing", price: null };
  const c = candles.slice(-LC_PS_CANDLES_1H);
  for (let k = 1; k < c.length; k++) if (c[k]!.time - c[k - 1]!.time !== H1) return { pass: false, reason: "candles_missing", price: null };
  const s = c[c.length - 1]!;
  const p = c[c.length - 2]!;
  const base = c[0]!;
  const high24 = Math.max(...c.slice(1).map((x) => x.high));
  const range = (x: IbSeqCandle) => (x.open > 0 ? ((x.high - x.low) / x.open) * 100 : 0);
  const price: LcPsPrice = {
    rise24Pct: r2((s.close / base.close - 1) * 100),
    belowHigh24Pct: r2((s.close / high24 - 1) * 100),
    candleRangePct: r2(Math.max(range(s), range(p))),
  };
  if (!(base.close > 0 && (s.close / base.close - 1) * 100 >= LC_PS_MIN_RISE_24H_PCT)) return { pass: false, reason: "rise_lt_50pct", price };
  if (!((s.close / high24 - 1) * 100 >= -LC_PS_MAX_BELOW_HIGH_PCT)) return { pass: false, reason: "far_below_high", price };
  if (!(Math.max(range(s), range(p)) >= LC_PS_MIN_CANDLE_RANGE_PCT)) return { pass: false, reason: "candle_lt_8pct", price };
  return { pass: true, reason: "ok", price };
}

/**
 * Pure: distance of the last close from the last confirmed swing high, in ATR(14) — 4H candles ascending, closed.
 * ATR = Wilder (RMA) of the true range. Zigzag: a running extreme becomes a pivot once price reverses by 3 × ATR.
 * Same rule as the study (allind zigzag, k = 3). null when there is no confirmed swing high yet.
 */
export function lcPsDistFromSwingHighAtr(candles: readonly IbSeqCandle[], k = 3): number | null {
  const n = candles.length;
  if (n < 30) return null;
  const h = candles.map((x) => x.high);
  const l = candles.map((x) => x.low);
  const c = candles.map((x) => x.close);
  const atr: number[] = new Array(n);
  for (let i = 0; i < n; i++) {
    const tr = i === 0 ? h[0]! - l[0]! : Math.max(h[i]! - l[i]!, Math.abs(h[i]! - c[i - 1]!), Math.abs(l[i]! - c[i - 1]!));
    atr[i] = i === 0 ? tr : atr[i - 1]! + (tr - atr[i - 1]!) / 14;
  }
  let trend = 0;
  let extI = 0;
  let extP = c[0]!;
  let lastHigh: number | null = null;
  for (let i = 1; i < n; i++) {
    const th = Number.isFinite(atr[i]!) ? k * atr[i]! : Infinity;
    if (trend >= 0) {
      if (h[i]! > extP) {
        extP = h[i]!;
        extI = i;
      }
      if (trend === 0 && extP - l[i]! > th) {
        trend = -1;
        lastHigh = extP;
        extP = l[i]!;
        extI = i;
        continue;
      }
      if (trend === 1 && extP - l[i]! > th) {
        lastHigh = extP;
        trend = -1;
        extP = l[i]!;
        extI = i;
        continue;
      }
      if (trend === 0 && l[i]! < c[0]! - th) trend = 1;
    }
    if (trend === -1) {
      if (l[i]! < extP) {
        extP = l[i]!;
        extI = i;
      }
      if (h[i]! - extP > th) {
        trend = 1;
        extP = h[i]!;
        extI = i;
      }
    } else if (trend === 1) {
      if (h[i]! > extP) {
        extP = h[i]!;
        extI = i;
      }
      if (extP - l[i]! > th) {
        lastHigh = extP;
        trend = -1;
        extP = l[i]!;
        extI = i;
      }
    }
  }
  void extI;
  const a = atr[n - 1]!;
  if (lastHigh == null || !(a > 0)) return null;
  return r2((c[n - 1]! - lastHigh) / a);
}

export type LcPsFlow = {
  marketCapUsd: number | null;
  longLiqUsd: number | null;
  longLiqPctMcap: number | null;
  flushHours24h: number | null;
  buy24Usd: number | null;
  buy24XMcap: number | null;
  futTakerBars: number;
  distFromSwingHighAtr: number | null;
};
export type LcPsFlowReason =
  | "ok"
  | "mcap_unavailable"
  | "liq_unavailable"
  | "long_liq_below_min"
  | "few_flushes_24h"
  | "takers_unavailable"
  | "thin_pump"
  | "structure_4h_unavailable"
  | "above_4h_swing_high";

/** Pure: rules 4–7. */
export function evaluateLcPsFlow(f: LcPsFlow): { pass: boolean; reason: LcPsFlowReason } {
  if (!(f.marketCapUsd != null && f.marketCapUsd > 0)) return { pass: false, reason: "mcap_unavailable" };
  if (f.longLiqPctMcap == null || f.flushHours24h == null) return { pass: false, reason: "liq_unavailable" };
  if (!(f.longLiqPctMcap >= LC_PS_MIN_LONG_LIQ_PCT_MCAP)) return { pass: false, reason: "long_liq_below_min" };
  if (!(f.flushHours24h >= LC_PS_MIN_FLUSH_HOURS_24H)) return { pass: false, reason: "few_flushes_24h" };
  if (f.buy24XMcap == null) return { pass: false, reason: "takers_unavailable" };
  if (!(f.buy24XMcap >= LC_PS_MIN_BUY24_X_MCAP)) return { pass: false, reason: "thin_pump" };
  if (f.distFromSwingHighAtr == null) return { pass: false, reason: "structure_4h_unavailable" };
  if (!(f.distFromSwingHighAtr <= LC_PS_MAX_ABOVE_4H_SWING_HIGH_ATR)) return { pass: false, reason: "above_4h_swing_high" };
  return { pass: true, reason: "ok" };
}

/** CoinGlass aggregated long liquidations (USD) of S−24 … S by 1H candle open; null unless S and ≥22 of the 24 hours before it are there. */
export async function loadLcPsLiq(symbol: string, signalCandle: number): Promise<Map<number, number> | null> {
  const rows = await getAggLiqHistory(symbol, "1h", 40).catch(() => null);
  if (!rows) return null;
  const out = new Map<number, number>();
  for (const r of rows) {
    const t = ms(r.time);
    if (t >= signalCandle - 24 * H1 && t <= signalCandle) out.set(t, r.longUsd);
  }
  let before = 0;
  for (let k = 1; k <= 24; k++) if (out.has(signalCandle - k * H1)) before++;
  return out.has(signalCandle) && before >= 22 ? out : null;
}

/** Taker BUY volume (USD) of S−23 … S: CoinGlass aggregated futures (required, ≥20 of 24 bars) + spot (0 when there is none). */
export async function loadLcPsBuys24(symbol: string, signalCandle: number): Promise<{ buy24Usd: number | null; futTakerBars: number }> {
  const [fut, spot] = await Promise.all([
    getAggFuturesTakerHistory(symbol, 36, { priority: "high", timeoutMs: 20_000, interval: "1h" }).catch(() => null),
    getAggSpotTakerHistory(symbol, 36, "1h").catch(() => null),
  ]);
  const from = signalCandle - 23 * H1;
  let buy = 0;
  let bars = 0;
  for (const r of fut ?? []) {
    const t = ms(Number(r.time));
    if (t < from || t > signalCandle) continue;
    buy += Number(r.buy) || 0;
    bars++;
  }
  for (const r of spot ?? []) {
    const t = ms(Number(r.time));
    if (t < from || t > signalCandle) continue;
    buy += Number(r.buy) || 0;
  }
  return { buy24Usd: bars >= 20 ? buy : null, futTakerBars: bars };
}

/** Closed BingX 4H candles up to `hourEnd` (the 4H candle still forming is dropped). */
export async function loadLcPs4h(symbol: string, hourEnd: number): Promise<IbSeqCandle[]> {
  const raw = await getKlinesRange(symbol, "4h", hourEnd - (LC_PS_CANDLES_4H + 2) * H4, hourEnd).catch(() => []);
  return raw
    .map((x) => ({ time: Number(x.time), open: Number(x.open), high: Number(x.high), low: Number(x.low), close: Number(x.close) }))
    .filter((x) => x.time + H4 <= hourEnd && Number.isFinite(x.close))
    .slice(-LC_PS_CANDLES_4H);
}

/** Builds the flow record from the loaded parts (pure). `candles1h` = the 25 closed 1H candles S−24 … S. */
export function lcPsFlowFrom(
  marketCapUsd: number | null,
  liq: ReadonlyMap<number, number> | null,
  candles1h: readonly IbSeqCandle[],
  buys: { buy24Usd: number | null; futTakerBars: number },
  distFromSwingHighAtr: number | null,
): LcPsFlow {
  const mc = marketCapUsd != null && marketCapUsd > 0 ? marketCapUsd : null;
  const s = candles1h[candles1h.length - 1];
  const hour = s && liq ? (liq.get(s.time) ?? null) : null;
  let flushHours: number | null = null;
  if (mc && liq && s && s.close > 0) {
    flushHours = 0;
    for (const c of candles1h.slice(0, -1)) {
      const v = liq.get(c.time);
      const capAtHour = (mc * c.close) / s.close;
      if (v != null && capAtHour > 0 && (v / capAtHour) * 100 >= LC_PS_MIN_LONG_LIQ_PCT_MCAP) flushHours++;
    }
  }
  return {
    marketCapUsd: mc,
    longLiqUsd: hour,
    longLiqPctMcap: hour != null && mc ? r4((hour / mc) * 100) : null,
    flushHours24h: flushHours,
    buy24Usd: buys.buy24Usd,
    buy24XMcap: buys.buy24Usd != null && mc ? r2(buys.buy24Usd / mc) : null,
    futTakerBars: buys.futTakerBars,
    distFromSwingHighAtr,
  };
}
/** Lucy's VSA colour (W/M/O/A/Y/N) of the 1H candle opened at `candleOpen` — for the message only; null when volume is missing. */
export function lcPsLucyColour(volByTime: ReadonlyMap<number, number>, candleOpen: number): string | null {
  const series: number[] = [];
  for (let k = LUCY_LONG_BARS; k >= 0; k--) {
    const v = volByTime.get(candleOpen - k * H1);
    if (!(v != null && v > 0)) return null;
    series.push(v);
  }
  return lucyColour(series, series.length - 1);
}
