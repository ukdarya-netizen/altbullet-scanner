import { LUCY_LONG_BARS, lucyColour } from "./abneon-volume-gate.js";
import { getKlinesRange } from "./bingx.js";
import { getAggSpotTakerHistory } from "./coinglass_spot_taker.js";
import { getAggFuturesTakerHistory } from "./coinglass_taker.js";

/**
 * Impulse Buy detection v2 (owner 2026-12-04): a run of bright Lucy's VSA volume on the 1H chart.
 * Replaces the old 30m impulse path (growth ≥2%, volume ×1.5 and ten filters).
 *
 * Signal on the close of a 1H candle when:
 *   1) the last three closed 1H candles are all green (close > open, BingX futures);
 *   2) Lucy's VSA colour of all three is bright — orange, purple or white (O / M / W);
 *   3) the third (last) is white (W);
 *   4) the body of the last candle is at least 2% (close / open − 1).
 * Volume = CoinGlass aggregated futures (required) + spot (0 when missing), USD, 1H; Lucy's rule: Welkin over
 * 20 candles, grey under the 120-candle average. Missing volume for any of the 123 candles → no signal.
 * Study 24.10–04.12 (1293 coins, one entry per coin per 72 h): 37 trades with a full 72 h window, 21 reached
 * +10% before −10%, 9 the other way, 7 neither; positive in all three parts of the period.
 */
export const IB_SEQ_VERSION = "ib_vsa_seq_1h:v1";
export const IB_SEQ_BARS = 3;
export const IB_SEQ_MIN_LAST_BODY_PCT = 2;
export const IB_SEQ_BRIGHT = new Set(["O", "M", "W"]);
export const IB_SEQ_COOLDOWN_MS = 72 * 60 * 60_000;
const H1 = 60 * 60_000;

export const LUCY_COLOUR_RU: Record<string, string> = {
  W: "белая",
  M: "фиолетовая",
  O: "оранжевая",
  A: "синяя",
  Y: "жёлтая",
  N: "серая",
};

export type IbSeqCandle = { time: number; open: number; high: number; low: number; close: number };

/** Cheap price-only pre-check on the last three closed 1H candles (no CoinGlass request). */
export function ibSeqPriceQualifies(candles: readonly IbSeqCandle[]): boolean {
  if (candles.length < IB_SEQ_BARS) return false;
  const last3 = candles.slice(-IB_SEQ_BARS);
  if (!last3.every((c) => c.open > 0 && c.close > c.open)) return false;
  const last = last3[IB_SEQ_BARS - 1]!;
  return (last.close / last.open - 1) * 100 >= IB_SEQ_MIN_LAST_BODY_PCT;
}

export type IbSeqDecision =
  | {
      pass: boolean;
      reason: "ok" | "not_all_bright" | "last_not_white";
      colours: string[];
      bodiesPct: number[];
      seriesRisePct: number;
      candleTimes: number[];
      volumesUsd: number[];
    }
  | { pass: false; reason: "price_not_qualified" | "volume_unavailable"; colours: null };

/**
 * Pure: `candles` ascending closed 1H candles ending with the signal candle; `volByTime` total USD by candle open.
 */
export function evaluateIbVsaSeq(candles: readonly IbSeqCandle[], volByTime: ReadonlyMap<number, number>): IbSeqDecision {
  if (!ibSeqPriceQualifies(candles)) return { pass: false, reason: "price_not_qualified", colours: null };
  const lastTime = candles[candles.length - 1]!.time;
  const series: number[] = [];
  for (let k = LUCY_LONG_BARS + IB_SEQ_BARS - 2; k >= 0; k--) {
    const v = volByTime.get(lastTime - k * H1);
    if (!(v != null && v > 0)) return { pass: false, reason: "volume_unavailable", colours: null };
    series.push(v);
  }
  const n = series.length;
  const colours = [n - 3, n - 2, n - 1].map((j) => lucyColour(series, j));
  const last3 = candles.slice(-IB_SEQ_BARS);
  const base = {
    colours,
    bodiesPct: last3.map((c) => Math.round((c.close / c.open - 1) * 10_000) / 100),
    seriesRisePct: Math.round((last3[2]!.close / last3[0]!.open - 1) * 10_000) / 100,
    candleTimes: last3.map((c) => c.time),
    volumesUsd: series.slice(-IB_SEQ_BARS).map((v) => Math.round(v)),
  };
  if (!colours.every((c) => IB_SEQ_BRIGHT.has(c))) return { pass: false, reason: "not_all_bright", ...base };
  if (colours[2] !== "W") return { pass: false, reason: "last_not_white", ...base };
  return { pass: true, reason: "ok", ...base };
}

/** Closed 1H BingX candles: the last `count` that closed by `hourEnd` (exclusive end = the signal candle's close). */
export async function loadClosed1h(symbol: string, hourEnd: number, count = IB_SEQ_BARS): Promise<IbSeqCandle[]> {
  const raw = await getKlinesRange(symbol, "1h", hourEnd - (count + 1) * H1, hourEnd).catch(() => []);
  return raw
    .map((k) => ({
      time: Number(k.time),
      open: Number(k.open),
      high: Number(k.high),
      low: Number(k.low),
      close: Number(k.close),
    }))
    .filter((k) => k.time + H1 <= hourEnd && Number.isFinite(k.close))
    .slice(-count);
}

/** CoinGlass aggregated futures (required) + spot 1H USD by candle open (ms); null when futures are missing. */
export async function loadIbSeqVolumes(symbol: string): Promise<Map<number, number> | null> {
  const bars = LUCY_LONG_BARS + IB_SEQ_BARS + 8;
  const [fut, spot] = await Promise.all([
    getAggFuturesTakerHistory(symbol, bars, { priority: "high", timeoutMs: 20_000, interval: "1h" }).catch(() => null),
    getAggSpotTakerHistory(symbol, bars, "1h").catch(() => null),
  ]);
  if (!fut || fut.length === 0) return null;
  const ms = (t: number) => (t < 1e12 ? t * 1000 : t);
  const spotBy = new Map((spot ?? []).map((r) => [ms(r.time), r.buy + r.sell]));
  const out = new Map<number, number>();
  for (const r of fut) {
    const t = ms(r.time);
    const f = r.buy + r.sell;
    if (!(f > 0)) continue;
    const s = spotBy.get(t);
    out.set(t, f + (s != null && s > 0 ? s : 0));
  }
  return out;
}

/**
 * Owner 2026-12-06 (PDB): per-hour totals of the IB cycle — coins checked, coins whose 1H candles passed the price part
 * (3 green, last body ≥2%), signals fired. The price part is checked for every coin each hour and is not stored per
 * coin; these totals (last 4 days, in memory, reset on restart) are what the PDB shows for it.
 */
export type IbSeqCycleStat = { hourEnd: number; checked: number; priceQualified: number; fired: number };
export const ibSeqCycleStats: IbSeqCycleStat[] = [];
export function recordIbSeqCycleStat(stat: IbSeqCycleStat): void {
  const i = ibSeqCycleStats.findIndex((s) => s.hourEnd === stat.hourEnd);
  if (i >= 0) ibSeqCycleStats[i] = stat;
  else ibSeqCycleStats.push(stat);
  ibSeqCycleStats.sort((a, b) => a.hourEnd - b.hourEnd);
  while (ibSeqCycleStats.length > 96) ibSeqCycleStats.shift();
}
