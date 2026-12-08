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
/**
 * Owner 2026-12-07: a second IB detection on 30m candles — the same rule (3 green, all bright, last white, last body
 * ≥2%) plus the last 30m body ≤5%. Both run; whichever fires first takes the coin (one IB per coin per 72 h).
 * Study 23.10–26.11 (565 coins, 15m BingX + CoinGlass summed to 30m): 1H alone 17 trades +7.94% (+135%); 1H + 30m
 * 45 trades +4.96% (+223%); 1H + 30m with the 30m last body ≤5% — 32 trades +7.35% (+235%). 30m bodies 2–5% +4.97%,
 * 5–10% +0.67%, >10% −2.94% (CLAUDIA, EVAA, BLUAI, WAVES). Volume = CoinGlass 15m bars summed into 30m.
 */
/**
 * Owner 2026-12-08 — the ONLY IB detection now (the 1H detection and the 30m test shadow are removed): 3 green 30m
 * candles in a row, Lucy's VSA of all three bright (O / M / W, the last one may be any of them — no white needed),
 * body of the last 2–5%; plus the flow of the signal 30m candle: futures takers net buy > 0, spot takers net buy > 0
 * (spot missing at CoinGlass → not checked), spot CVD 15m and 30m positive (evaluateIbFlow). Run 08.11–08.12 (30m,
 * 3 bright, last any): 100 trades +1.93%; with futures and spot takers > 0 on the candle — 56 trades, 38% good,
 * 39% stops, +4.31%; the 44 cut −1.11%. The 15m CVD condition was not in that run (live only).
 */
export const IB_SEQ30_VERSION = "ib_vsa_seq_30m:v2";
export const IB_SEQ30_MAX_LAST_BODY_PCT = 5;
export type IbSeqTf = "1h" | "30m";
const M30 = 30 * 60_000;
export const IB_SEQ_TF_MS: Record<IbSeqTf, number> = { "1h": 60 * 60_000, "30m": M30 };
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
  | { pass: false; reason: "price_not_qualified" | "volume_unavailable"; colours: null }
  | {
      pass: false;
      reason: "last_body_gt_5pct";
      colours: string[];
      bodiesPct: number[];
      seriesRisePct: number;
      candleTimes: number[];
      volumesUsd: number[];
    };

/**
 * Pure: `candles` ascending closed 1H candles ending with the signal candle; `volByTime` total USD by candle open.
 */
export function evaluateIbVsaSeq(
  candles: readonly IbSeqCandle[],
  volByTime: ReadonlyMap<number, number>,
  tf: IbSeqTf = "1h",
): IbSeqDecision {
  if (!ibSeqPriceQualifies(candles)) return { pass: false, reason: "price_not_qualified", colours: null };
  const step = IB_SEQ_TF_MS[tf];
  const lastTime = candles[candles.length - 1]!.time;
  const series: number[] = [];
  for (let k = LUCY_LONG_BARS + IB_SEQ_BARS - 2; k >= 0; k--) {
    const v = volByTime.get(lastTime - k * step);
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
  // 30m (owner 2026-12-08): the last one may be any bright colour; the white-last rule stays for the retired 1H path.
  if (tf === "1h" && colours[2] !== "W") return { pass: false, reason: "last_not_white", ...base };
  if (tf === "30m" && base.bodiesPct[2]! > IB_SEQ30_MAX_LAST_BODY_PCT) return { pass: false, reason: "last_body_gt_5pct", ...base };
  return { pass: true, reason: "ok", ...base };
}

/** Closed 1H BingX candles: the last `count` that closed by `hourEnd` (exclusive end = the signal candle's close). */
export async function loadClosed1h(symbol: string, hourEnd: number, count = IB_SEQ_BARS, tf: IbSeqTf = "1h"): Promise<IbSeqCandle[]> {
  const step = IB_SEQ_TF_MS[tf];
  const raw = await getKlinesRange(symbol, tf, hourEnd - (count + 1) * step, hourEnd).catch(() => []);
  return raw
    .map((k) => ({
      time: Number(k.time),
      open: Number(k.open),
      high: Number(k.high),
      low: Number(k.low),
      close: Number(k.close),
    }))
    .filter((k) => k.time + step <= hourEnd && Number.isFinite(k.close))
    .slice(-count);
}

/** CoinGlass aggregated futures (required) + spot 1H USD by candle open (ms); null when futures are missing. */
export async function loadIbSeqVolumes(symbol: string, tf: IbSeqTf = "1h"): Promise<Map<number, number> | null> {
  // 30m: CoinGlass 15m bars summed in pairs (a 30m total needs both of its 15m bars).
  const bars = (LUCY_LONG_BARS + IB_SEQ_BARS + 8) * (tf === "30m" ? 2 : 1);
  const interval = tf === "30m" ? "15m" : "1h";
  const [fut, spot] = await Promise.all([
    getAggFuturesTakerHistory(symbol, bars, { priority: "high", timeoutMs: 20_000, interval, volumeOnly: true }).catch(() => null),
    getAggSpotTakerHistory(symbol, bars, interval).catch(() => null),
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
  if (tf !== "30m") return out;
  const out30 = new Map<number, number>();
  for (const [t, v] of out) {
    if (t % M30 !== 0) continue;
    const second = out.get(t + M30 / 2);
    if (second != null) out30.set(t, v + second);
  }
  return out30;
}

/**
 * Owner 2026-12-06 (PDB): per-hour totals of the IB cycle — coins checked, coins whose 1H candles passed the price part
 * (3 green, last body ≥2%), signals fired. The price part is checked for every coin each hour and is not stored per
 * coin; these totals (last 4 days, in memory, reset on restart) are what the PDB shows for it.
 */
export type IbSeqCycleStat = { hourEnd: number; tf?: IbSeqTf; checked: number; priceQualified: number; fired: number };
export const ibSeqCycleStats: IbSeqCycleStat[] = [];
export function recordIbSeqCycleStat(stat: IbSeqCycleStat): void {
  const i = ibSeqCycleStats.findIndex((s) => s.hourEnd === stat.hourEnd && (s.tf ?? "1h") === (stat.tf ?? "1h"));
  if (i >= 0) ibSeqCycleStats[i] = stat;
  else ibSeqCycleStats.push(stat);
  ibSeqCycleStats.sort((a, b) => a.hourEnd - b.hourEnd);
  while (ibSeqCycleStats.length > 288) ibSeqCycleStats.shift();
}

export type IbFlow = {
  candleOpen: string;
  futNetPct: number | null;
  spotNetPct: number | null;
  futBars: number;
  spotBars: number;
  cvd15m: boolean | null;
  cvd30m: boolean | null;
  cvdSource: string | null;
};
export type IbFlowDecision = {
  pass: boolean;
  reason: "ok" | "takers_unavailable" | "futures_takers_not_positive" | "spot_takers_not_positive" | "cvd_unavailable" | "cvd_not_positive";
};

/** Pure (owner 2026-12-08): takers of the signal candle > 0 (futures required, spot when it exists), CVD 15m and 30m positive. */
export function evaluateIbFlow(f: IbFlow): IbFlowDecision {
  if (f.futNetPct == null) return { pass: false, reason: "takers_unavailable" };
  if (!(f.futNetPct > 0)) return { pass: false, reason: "futures_takers_not_positive" };
  if (f.spotNetPct != null && !(f.spotNetPct > 0)) return { pass: false, reason: "spot_takers_not_positive" };
  if (f.cvd15m == null || f.cvd30m == null) return { pass: false, reason: "cvd_unavailable" };
  if (!(f.cvd15m && f.cvd30m)) return { pass: false, reason: "cvd_not_positive" };
  return { pass: true, reason: "ok" };
}

/** Taker net buy % of the signal candle (its closed 15m bars, CoinGlass aggregate), futures and spot. */
export async function loadIbCandleTakers(
  symbol: string,
  candleOpen: number,
  step: number,
  now: number,
): Promise<Pick<IbFlow, "candleOpen" | "futNetPct" | "spotNetPct" | "futBars" | "spotBars">> {
  const M15 = 15 * 60_000;
  const ms = (t: number) => (t < 1e12 ? t * 1000 : t);
  const net = (rows: { time: number; buy: number; sell: number }[] | null) => {
    let buy = 0;
    let sell = 0;
    let bars = 0;
    for (const r of rows ?? []) {
      const t = ms(Number(r.time));
      if (t < candleOpen || t >= candleOpen + step || t + M15 > now) continue;
      buy += Number(r.buy) || 0;
      sell += Number(r.sell) || 0;
      bars++;
    }
    const tot = buy + sell;
    return { pct: bars && tot > 0 ? Math.round(((buy - sell) / tot) * 10_000) / 100 : null, bars };
  };
  const [fut, spot] = await Promise.all([
    getAggFuturesTakerHistory(symbol, 8, { priority: "high", timeoutMs: 20_000, interval: "15m" }).catch(() => null),
    getAggSpotTakerHistory(symbol, 8, "15m").catch(() => null),
  ]);
  const f = net(fut);
  const s = net(spot);
  return { candleOpen: new Date(candleOpen).toISOString(), futNetPct: f.pct, spotNetPct: s.pct, futBars: f.bars, spotBars: s.bars };
}
