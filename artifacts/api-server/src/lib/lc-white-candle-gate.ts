/**
 * Liquidation Cascade — white red 1H candle (owner 2026-12-05, reports/lc-vsa-1204).
 *
 * One of the 1H candles from the detection hour (liq_cascade_watch.detected_at) back to 2 hours before it must be
 * WHITE by Lucy's VSA (aggregated CoinGlass futures + spot USD, Welkin > avg + 4σ over 20 bars, not under the 120-bar
 * average) and close RED (close < open) — the selling climax of the cascade. The bot often detects the cascade an hour
 * late (BB #1248: white red 22:00, detection 23:07, +46%), hence the 2 hours before.
 * Study, real LC signals 21.07–03.12 with an outcome: white red in the detection hour or 2 hours before — 98 signals
 * +5.39% a trade, 35% profit, 11% stops; no white 1H/4H at all — 304 signals +1.57%, 24% stops. 4H white was weaker
 * (−2.7% in November), 15m white gave no edge.
 * Waits for the detection hour to close (the LC entry window starts after it). Missing volume = no signal.
 * Owner 2026-12-08: a PURPLE (M) red 1H candle counts too ("попробуем, убрать всегда можем"). Same study: purple red
 * (no white red) 107 signals +3.14%, 25% profit, 21% stops (without 23–24.09: 83, +1.97%, 24% stops); white or purple
 * red 205 signals +4.21%, sum +864% vs +528% white only. To undo: LC_CLIMAX_COLOURS = {"W"}.
 * Owner 2026-12-08 (H #4162: purple red 13:00 = the reversal at the top of a pump, detection 14:46): PURPLE counts only
 * in the detection hour; WHITE keeps the 2 hours before. Same study: 179 signals +4.85%, 32% profit, sum +868%; the 26
 * cut (purple only in the hours before) −0.18%, 12% profit, sum −5%.
 */
import { LUCY_LONG_BARS, lucyColour } from "./abneon-volume-gate.js";
import {
  loadClosed1h,
  loadIbSeqVolumes,
  type IbSeqCandle,
} from "./ib-vsa-seq.js";

export const LC_WHITE_GATE_VERSION = "lc_white_detection_hour:v3";
/** Lucy's VSA colours that count as the selling climax (red 1H candle). */
export const LC_CLIMAX_COLOURS: ReadonlySet<string> = new Set(["W", "M"]);
/** Colours that count in the hours before the detection hour (owner 2026-12-08: white only). */
export const LC_CLIMAX_COLOURS_BEFORE: ReadonlySet<string> = new Set(["W"]);
const H1 = 60 * 60_000;

export const lcDetectionHourOpen = (detectedAt: number): number =>
  Math.floor(detectedAt / H1) * H1;
export const lcDetectionHourCloseAt = (detectedAt: number): number =>
  lcDetectionHourOpen(detectedAt) + H1;

export type LcWhiteDecision =
  | {
      pass: true;
      reason: "ok";
      colour: "W" | "M";
      candleOpen: number;
      bodyPct: number;
      volumeUsd: number;
      avg120Usd: number;
    }
  | {
      pass: false;
      reason:
        | "white_hour_pending"
        | "white_hour_volume_unavailable"
        | "white_hour_candle_unavailable"
        | "detection_hour_not_white"
        | "detection_hour_white_green";
      colour: string | null;
      candleOpen: number;
      bodyPct: number | null;
      volumeUsd: number | null;
      avg120Usd: number | null;
    };

export const LC_WHITE_HOURS_BACK = 2;

export function evaluateLcWhiteHour(
  candles: readonly IbSeqCandle[] | null,
  volByTime: ReadonlyMap<number, number> | null,
  detectedAt: number,
  now: number,
): LcWhiteDecision {
  const candleOpen = lcDetectionHourOpen(detectedAt);
  const none = {
    colour: null,
    candleOpen,
    bodyPct: null,
    volumeUsd: null,
    avg120Usd: null,
  };
  if (candleOpen + H1 > now)
    return { pass: false, reason: "white_hour_pending", ...none };
  const byTime = new Map((candles ?? []).map((c) => [c.time, c]));
  if (!byTime.has(candleOpen))
    return { pass: false, reason: "white_hour_candle_unavailable", ...none };
  let firstNotWhite: LcWhiteDecision | null = null;
  // Detection hour first, then the hours before it.
  for (let back = 0; back <= LC_WHITE_HOURS_BACK; back++) {
    const open = candleOpen - back * H1;
    const candle = byTime.get(open);
    const series: number[] = [];
    for (let k = LUCY_LONG_BARS - 1; k >= 0; k--) {
      const v = volByTime?.get(open - k * H1);
      if (!(v != null && v > 0)) break;
      series.push(v);
    }
    if (
      !candle ||
      !(candle.open > 0) ||
      !(candle.close > 0) ||
      series.length < LUCY_LONG_BARS
    ) {
      if (back === 0)
        return {
          pass: false,
          reason: "white_hour_volume_unavailable",
          ...none,
        };
      continue;
    }
    const colour = lucyColour(series, series.length - 1);
    const bodyPct = Math.round((candle.close / candle.open - 1) * 10_000) / 100;
    const volumeUsd = Math.round(series[series.length - 1]!);
    const avg120Usd = Math.round(
      series.reduce((a, b) => a + b, 0) / series.length,
    );
    const base = { colour, candleOpen: open, bodyPct, volumeUsd, avg120Usd };
    const allowed = back === 0 ? LC_CLIMAX_COLOURS : LC_CLIMAX_COLOURS_BEFORE;
    if (allowed.has(colour) && candle.close < candle.open)
      return { pass: true, reason: "ok", ...base, colour: colour as "W" | "M" };
    if (!firstNotWhite) {
      firstNotWhite = LC_CLIMAX_COLOURS.has(colour)
        ? { pass: false, reason: "detection_hour_white_green", ...base }
        : { pass: false, reason: "detection_hour_not_white", ...base };
    }
  }
  return (
    firstNotWhite ?? {
      pass: false,
      reason: "white_hour_volume_unavailable",
      ...none,
    }
  );
}

/** Loads the detection 1H BingX candle and the CoinGlass 1H aggregate volumes, then evaluates the gate. */
export async function loadAndEvaluateLcWhiteHour(
  symbol: string,
  detectedAt: number,
  now = Date.now(),
): Promise<LcWhiteDecision> {
  const closeAt = lcDetectionHourCloseAt(detectedAt);
  if (closeAt > now) return evaluateLcWhiteHour(null, null, detectedAt, now);
  const [candles, vol] = await Promise.all([
    loadClosed1h(symbol, closeAt, LC_WHITE_HOURS_BACK + 1).catch(
      () => [] as IbSeqCandle[],
    ),
    loadIbSeqVolumes(symbol).catch(() => null),
  ]);
  return evaluateLcWhiteHour(candles, vol, detectedAt, now);
}
