import { LUCY_LONG_BARS } from "./abneon-volume-gate.js";
import { getKlinesRange } from "./bingx.js";
import { getAggSpotTakerHistory } from "./coinglass_spot_taker.js";
import { getAggFuturesTakerHistory } from "./coinglass_taker.js";
export const IB_SEQ30_MAX_LAST_BODY_PCT = 5;
export type IbSeqTf = "1h" | "30m";
const M30 = 30 * 60_000;
export const IB_SEQ_TF_MS: Record<IbSeqTf, number> = {
  "1h": 60 * 60_000,
  "30m": M30,
};
export const IB_SEQ_BARS = 3;
export const IB_SEQ_MIN_LAST_BODY_PCT = 2;
export const IB_SEQ_BRIGHT = new Set(["O", "M", "W"]);

export const LUCY_COLOUR_RU: Record<string, string> = {
  W: "белая",
  M: "фиолетовая",
  O: "оранжевая",
  A: "синяя",
  Y: "жёлтая",
  N: "серая",
};

export type IbSeqCandle = {
  time: number;
  open: number;
  high: number;
  low: number;
  close: number;
};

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
  | {
      pass: false;
      reason: "price_not_qualified" | "volume_unavailable";
      colours: null;
    }
  | {
      pass: false;
      reason: "last_body_gt_5pct";
      colours: string[];
      bodiesPct: number[];
      seriesRisePct: number;
      candleTimes: number[];
      volumesUsd: number[];
    };

/** Closed 1H BingX candles: the last `count` that closed by `hourEnd` (exclusive end = the signal candle's close). */
export async function loadClosed1h(
  symbol: string,
  hourEnd: number,
  count = IB_SEQ_BARS,
  tf: IbSeqTf = "1h",
): Promise<IbSeqCandle[]> {
  const step = IB_SEQ_TF_MS[tf];
  const raw = await getKlinesRange(
    symbol,
    tf,
    hourEnd - (count + 1) * step,
    hourEnd,
  ).catch(() => []);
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
export async function loadIbSeqVolumes(
  symbol: string,
  tf: IbSeqTf = "1h",
): Promise<Map<number, number> | null> {
  // 30m: CoinGlass 15m bars summed in pairs (a 30m total needs both of its 15m bars).
  const bars = (LUCY_LONG_BARS + IB_SEQ_BARS + 8) * (tf === "30m" ? 2 : 1);
  const interval = tf === "30m" ? "15m" : "1h";
  const [fut, spot] = await Promise.all([
    getAggFuturesTakerHistory(symbol, bars, {
      priority: "high",
      timeoutMs: 20_000,
      interval,
      volumeOnly: true,
    }).catch(() => null),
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
export type IbSeqCycleStat = {
  hourEnd: number;
  tf?: IbSeqTf;
  checked: number;
  priceQualified: number;
  fired: number;
};
export const ibSeqCycleStats: IbSeqCycleStat[] = [];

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
  reason:
    | "ok"
    | "takers_unavailable"
    | "futures_takers_not_positive"
    | "spot_takers_not_positive"
    | "cvd_unavailable"
    | "cvd_not_positive";
};
