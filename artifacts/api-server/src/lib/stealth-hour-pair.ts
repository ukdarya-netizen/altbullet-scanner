/**
 * Stealth Breakout — volume confirmation by a pair of 1H candles (owner 2026-12-05, reports/stealth-vsa-1205).
 *
 * Inside the 4H breakout candle (its 4 hours) there must be two consecutive 1H candles that are both GREEN with
 * bright Lucy's VSA volume (orange / purple / white: aggregated CoinGlass futures + spot USD, 20-bar rule,
 * grey under the 120-bar average), the SECOND one purple or white (owner 2026-12-05 after UAI: purple allowed —
 * breakouts 07–11: second white 128, +2.33% a trade, +298% in sum; second purple or white 312, +0.94%, +295%,
 * positive in July–September and October–November; any bright second −0.36% in October–November). The 4H breakout candle's upper wick must be under 55% of
 * its range (owner 2026-12-09, was 50%: with the current colour rules the limit hardly matters — 45% +1.61%, 50% +1.58%,
 * 55% +1.61%, none +1.60% a trade on 15.07–01.12; STAR 08.12 had 52%). Zones with a single pivot do not count.
 * Study (replay of the bot's daily ABNeon zones, 4H breakouts 15.07–30.11, Stealth management): with the zone
 * ≥2 pivots and «zone was resistance» — 128 breakouts, +2.33% a trade, positive August–November; the old rules
 * (purple/white 4H, rise ≥12% from the 24 h low, ATR ≥100%) — 456 breakouts, +0.03%. White first, then bright —
 * −1.20%; a 4H pair of bright green candles — −0.34%.
 * Owner 2026-12-07 (XAN #4155): the LAST hour of the breakout candle (the hour right before the signal) must be bright
 * too (orange / purple / white) — a pair hours before the signal with dull volume at the signal is not a breakout
 * (XAN: purple 20:00 and 21:00, then 22:00 / 23:00 not bright, signal at 00:05). The pair may close inside the zone.
 * Replay 15.07–06.12: 361 → 263 breakouts, +1.42% → +2.44% a trade, +514% → +642%, Jul–Sep +1.50% → +2.33%,
 * Oct–Dec +1.24% → +2.73%.
 * Owner 2026-12-09 (IOTX 09.12: hours grey, grey, grey, white, +118% in the breakout candle, no signal): second
 * detection — no bright pair, but the LAST hour is a GREEN WHITE candle → pass (mode «last_white»). History 15.07–01.12
 * (zone ≥2 pivots, zone was resistance, upper wick <55%): 69 breakouts, +4.11% a trade, Jul–Sep +2.53%, Oct–Dec +6.89%;
 * the pair rule on the same base: 231, +1.93%; both together: 301, +2.40%. One period only — recheck on CoinGlass 1h
 * Dec 2025 – Jun 2026.
 */
import { LUCY_LONG_BARS, lucyColour } from "./abneon-volume-gate.js";
import { loadClosed1h, loadIbSeqVolumes, type IbSeqCandle } from "./ib-vsa-seq.js";

export const STEALTH_PAIR_VERSION = "stealth_hour_pair:v3";
const SECOND = new Set(["M", "W"]);
export const STEALTH_MAX_UPPER_WICK_PCT = 55;
export const STEALTH_MIN_ZONE_PIVOTS = 2;
const H1 = 60 * 60_000;
const BRIGHT = new Set(["O", "M", "W"]);

export type StealthHourPair = {
  pass: boolean;
  /** Lucy colour of each of the 4 hours of the breakout candle (null = no data). */
  colours: (string | null)[];
  green: (boolean | null)[];
  /** Index (1..3) of the purple / white hour that completed the pair. */
  pairEnd: number | null;
  /** «pair» = bright green pair + bright last hour; «last_white» = no pair, the last hour is green white (owner 2026-12-09). */
  mode: "pair" | "last_white" | null;
  reason:
    | "ok"
    | "ok_last_white"
    | "hour_pair_volume_unavailable"
    | "hour_pair_candles_unavailable"
    | "no_bright_green_pair_white_last"
    | "last_hour_not_bright";
};

export function evaluateStealthHourPair(
  candles: readonly IbSeqCandle[],
  volByTime: ReadonlyMap<number, number> | null,
  breakoutOpen: number,
): StealthHourPair {
  const byTime = new Map(candles.map((c) => [c.time, c]));
  const colours: (string | null)[] = [];
  const green: (boolean | null)[] = [];
  let volumeMissing = false;
  let candleMissing = false;
  for (let h = 0; h < 4; h++) {
    const open = breakoutOpen + h * H1;
    const c = byTime.get(open);
    green.push(c ? c.close > c.open : null);
    if (!c) candleMissing = true;
    const series: number[] = [];
    for (let k = LUCY_LONG_BARS - 1; k >= 0; k--) {
      const v = volByTime?.get(open - k * H1);
      if (!(v != null && v > 0)) break;
      series.push(v);
    }
    if (series.length < LUCY_LONG_BARS) {
      colours.push(null);
      volumeMissing = true;
    } else colours.push(lucyColour(series, series.length - 1));
  }
  let pairEnd: number | null = null;
  for (let h = 1; h < 4; h++) {
    if (
      green[h - 1] === true && green[h] === true &&
      colours[h - 1] != null && BRIGHT.has(colours[h - 1]!) && colours[h] != null && SECOND.has(colours[h]!)
    ) {
      pairEnd = h;
      break;
    }
  }
  if (pairEnd != null) {
    // Owner 2026-12-07: the last hour before the signal must be bright as well.
    if (colours[3] != null && BRIGHT.has(colours[3]!)) return { pass: true, colours, green, pairEnd, mode: "pair", reason: "ok" };
    return { pass: false, colours, green, pairEnd, mode: null, reason: "last_hour_not_bright" };
  }
  // Owner 2026-12-09: second detection — the last hour (right before the signal) is a green white candle.
  if (colours[3] === "W" && green[3] === true) {
    return { pass: true, colours, green, pairEnd: null, mode: "last_white", reason: "ok_last_white" };
  }
  const reason = volumeMissing
    ? "hour_pair_volume_unavailable"
    : candleMissing
      ? "hour_pair_candles_unavailable"
      : "no_bright_green_pair_white_last";
  return { pass: false, colours, green, pairEnd: null, mode: null, reason };
}

export async function loadStealthHourPair(symbol: string, breakoutOpen: number): Promise<StealthHourPair> {
  const [candles, vol] = await Promise.all([
    loadClosed1h(symbol, breakoutOpen + 4 * H1, 4).catch(() => [] as IbSeqCandle[]),
    loadIbSeqVolumes(symbol).catch(() => null),
  ]);
  return evaluateStealthHourPair(candles, vol, breakoutOpen);
}

/** Upper wick of a candle as a share of its range, %. */
export function upperWickPct(c: { open: number; high: number; low: number; close: number }): number | null {
  const range = c.high - c.low;
  if (!(range > 0)) return null;
  return ((c.high - Math.max(c.open, c.close)) / range) * 100;
}
