/**
 * Liquidation Cascade — white detection hour (owner 2026-12-05, reports/lc-vsa-1204).
 *
 * The 1H candle that contains the cascade detection (liq_cascade_watch.detected_at) must be WHITE by Lucy's VSA
 * (aggregated CoinGlass futures + spot USD, Welkin > avg + 4σ over 20 bars, not under the 120-bar average) and
 * close RED (close < open) — the selling climax of the cascade itself.
 * Study (real LC signals 21.07–03.12, outcome known): white red detection hour 89 signals +5.29% a trade,
 * 36% profit, 11% stops; the rest 380 signals +1.66%, 16% profit, 25% stops. White on 4H / 15m gave no edge,
 * a white green hour was worse than average.
 * The candle closes up to an hour after the detection, so the LC entry waits for its close (the candle gate's
 * entry window starts no earlier than this close). Missing volume = no signal.
 */
import { LUCY_LONG_BARS, lucyColour } from "./abneon-volume-gate.js";
import { loadClosed1h, loadIbSeqVolumes, type IbSeqCandle } from "./ib-vsa-seq.js";

export const LC_WHITE_GATE_VERSION = "lc_white_detection_hour:v1";
const H1 = 60 * 60_000;

export const lcDetectionHourOpen = (detectedAt: number): number => Math.floor(detectedAt / H1) * H1;
export const lcDetectionHourCloseAt = (detectedAt: number): number => lcDetectionHourOpen(detectedAt) + H1;

export type LcWhiteDecision =
  | { pass: true; reason: "ok"; colour: "W"; candleOpen: number; bodyPct: number; volumeUsd: number; avg120Usd: number }
  | {
      pass: false;
      reason: "white_hour_pending" | "white_hour_volume_unavailable" | "white_hour_candle_unavailable" | "detection_hour_not_white" | "detection_hour_white_green";
      colour: string | null;
      candleOpen: number;
      bodyPct: number | null;
      volumeUsd: number | null;
      avg120Usd: number | null;
    };

export function evaluateLcWhiteHour(
  candle: IbSeqCandle | null,
  volByTime: ReadonlyMap<number, number> | null,
  detectedAt: number,
  now: number,
): LcWhiteDecision {
  const candleOpen = lcDetectionHourOpen(detectedAt);
  const none = { colour: null, candleOpen, bodyPct: null, volumeUsd: null, avg120Usd: null };
  if (candleOpen + H1 > now) return { pass: false, reason: "white_hour_pending", ...none };
  if (!candle || candle.time !== candleOpen || !(candle.open > 0) || !(candle.close > 0)) {
    return { pass: false, reason: "white_hour_candle_unavailable", ...none };
  }
  const bodyPct = Math.round((candle.close / candle.open - 1) * 10_000) / 100;
  const series: number[] = [];
  for (let k = LUCY_LONG_BARS - 1; k >= 0; k--) {
    const v = volByTime?.get(candleOpen - k * H1);
    if (!(v != null && v > 0)) return { pass: false, reason: "white_hour_volume_unavailable", ...none, bodyPct };
    series.push(v);
  }
  const colour = lucyColour(series, series.length - 1);
  const volumeUsd = Math.round(series[series.length - 1]!);
  const avg120Usd = Math.round(series.reduce((a, b) => a + b, 0) / series.length);
  const base = { colour, candleOpen, bodyPct, volumeUsd, avg120Usd };
  if (colour !== "W") return { pass: false, reason: "detection_hour_not_white", ...base };
  if (!(candle.close < candle.open)) return { pass: false, reason: "detection_hour_white_green", ...base };
  return { pass: true, reason: "ok", ...base, colour: "W" };
}

/** Loads the detection 1H BingX candle and the CoinGlass 1H aggregate volumes, then evaluates the gate. */
export async function loadAndEvaluateLcWhiteHour(symbol: string, detectedAt: number, now = Date.now()): Promise<LcWhiteDecision> {
  const closeAt = lcDetectionHourCloseAt(detectedAt);
  if (closeAt > now) return evaluateLcWhiteHour(null, null, detectedAt, now);
  const [candles, vol] = await Promise.all([
    loadClosed1h(symbol, closeAt, 1).catch(() => [] as IbSeqCandle[]),
    loadIbSeqVolumes(symbol).catch(() => null),
  ]);
  return evaluateLcWhiteHour(candles[candles.length - 1] ?? null, vol, detectedAt, now);
}
