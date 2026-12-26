/**
 * ABNeon money gate (owner 2026-12-05, variant 2 of the study reports/abneon-vsa-1205 + abneon-all-1205):
 * an ABNeon signal fires only when at least 6 of these 7 readings at the fire show money coming in:
 *   OI 4h > 0, OI 24h > 0 (CoinGlass aggregated), SNF 4h > 0, SNF 24h > 0 (spot taker net buy), spot takers > 0,
 *   futures takers > 0, order book bids > asks — since 2026-12-20 (owner: the old OB is replaced everywhere) bids within
 *   −2% > asks within +2% summed over every reachable exchange (book/snapshot.ts, quick part ≤ 3 s; was BingX 20 levels).
 * A reading that is not available counts as not positive (no data = no pass). Same sources and priority as the
 * entry_* metrics written for every signal (watcher.ts trackSignal), so the recorded metrics reproduce the decision.
 * 469 ABNeon 12.09–05.12 (one exit rule for all): 6 of 7 — Sep–Oct 23 trades −0.72% a trade, Nov–Dec 26 trades
 * +1.12% (with volume before the entry 20 / 21 trades, −0.02% / +2.40%; the owner keeps Lucy's VSA record-only).
 * Lucy's VSA on 15m / 1h / 4h / 1d is recorded at every fire (record only, abneonVsaAllTimeframes).
 */
import { getCoinglassOI } from "./coinglass_oi.js";
import { getCoinglassTakerFlow } from "./coinglass_taker.js";
import { getAggFuturesVolumeByInterval } from "./coinglass_taker.js";
import {
  getAggSpotVolumeByInterval,
  getSpotTakerFlow,
} from "./coinglass_spot_taker.js";
import { getSpotNetflowEntry } from "./spot-netflow-cache.js";
import { getBookSnapshot } from "./book/snapshot.js";
import { lucyColour, LUCY_LONG_BARS } from "./abneon-volume-gate.js";

export const ABNEON_MONEY_GATE_VERSION = "abneon-money-6of7-v2";
export const ABNEON_MONEY_MIN_POSITIVE = 6;

export type AbneonMoneyReadings = {
  oi4h: number | null;
  oi24h: number | null;
  snf4h: number | null;
  snf24h: number | null;
  spotTakers: number | null;
  futTakers: number | null;
  /** Bids within −2% / asks within +2%, all reachable exchanges (named obRatio for the stored records' continuity). */
  obRatio: number | null;
};

export type AbneonMoneyGate = {
  version: string;
  pass: boolean;
  positive: number;
  readings: AbneonMoneyReadings;
  positiveKeys: string[];
};

export function evaluateAbneonMoneyGate(
  r: AbneonMoneyReadings,
): AbneonMoneyGate {
  const checks: [string, boolean][] = [
    ["oi4h", r.oi4h != null && r.oi4h > 0],
    ["oi24h", r.oi24h != null && r.oi24h > 0],
    ["snf4h", r.snf4h != null && r.snf4h > 0],
    ["snf24h", r.snf24h != null && r.snf24h > 0],
    ["spotTakers", r.spotTakers != null && r.spotTakers > 0],
    ["futTakers", r.futTakers != null && r.futTakers > 0],
    ["obRatio", r.obRatio != null && r.obRatio > 1],
  ];
  const positiveKeys = checks.filter(([, ok]) => ok).map(([k]) => k);
  return {
    version: ABNEON_MONEY_GATE_VERSION,
    pass: positiveKeys.length >= ABNEON_MONEY_MIN_POSITIVE,
    positive: positiveKeys.length,
    readings: r,
    positiveKeys,
  };
}

const num = (v: unknown): number | null =>
  typeof v === "number" && Number.isFinite(v) ? v : null;

/** Reads the 7 values like trackSignal does: prescan first, then live CoinGlass / BingX. */
export async function loadAbneonMoneyReadings(input: {
  symbol: string;
  price: number | null;
  prescan?: {
    lastOi4h?: number | null;
    lastOi24h?: number | null;
    lastSpotTakerNetBuy?: number | null;
  } | null;
}): Promise<AbneonMoneyReadings> {
  const t = <T>(p: Promise<T>, ms = 8000): Promise<T | null> =>
    Promise.race([
      p.catch(() => null),
      new Promise<null>((res) => setTimeout(() => res(null), ms)),
    ]);
  let oi4h = num(input.prescan?.lastOi4h);
  let oi24h = num(input.prescan?.lastOi24h);
  let spotTakers = num(input.prescan?.lastSpotTakerNetBuy);
  const [oi, spot, fut, ob] = await Promise.all([
    oi4h === null || oi24h === null
      ? t(getCoinglassOI(input.symbol, input.price))
      : Promise.resolve(null),
    t(getSpotTakerFlow(input.symbol, 96)),
    t(getCoinglassTakerFlow(input.symbol)),
    t(getBookSnapshot(input.symbol, 3_000, { coinglass: false }).quick),
  ]);
  if (oi) {
    if (oi4h === null) oi4h = num(oi.oiChange4h);
    if (oi24h === null) oi24h = num(oi.oiChange24h);
  }
  let snf4h: number | null = null,
    snf24h: number | null = null;
  if (spot?.available) {
    if (spotTakers === null) spotTakers = num(spot.netBuyPct);
    snf4h = num(spot.takerNetBuy4h);
    snf24h = num(spot.takerNetBuy24h);
  }
  if (snf4h === null || snf24h === null) {
    const e = getSpotNetflowEntry(input.symbol);
    if (e) {
      if (snf4h === null) snf4h = num(e.netPct4h);
      if (snf24h === null) snf24h = num(e.netPct24h);
    }
  }
  const futTakers = fut?.available ? num(fut.netBuyPct) : null;
  const b2 = ob?.total.bids["2"] ?? null;
  const a2 = ob?.total.asks["2"] ?? null;
  const obRatio =
    ob && ob.answered > 0 && b2 != null && a2 != null && a2 > 0
      ? Math.round((b2 / a2) * 1000) / 1000
      : null;
  return { oi4h, oi24h, snf4h, snf24h, spotTakers, futTakers, obRatio };
}

const H1 = 3_600_000;
const D1 = 24 * H1;
export type VsaBar = { time: number; colour: string | null };

/** Lucy's colours of the last two closed bars of a series of USD volume by bar open time (step ms). */
function lastColours(
  vol: Map<number, number>,
  step: number,
  nowMs: number,
): VsaBar[] {
  const lastClosed = Math.floor(nowMs / step) * step - step;
  const out: VsaBar[] = [];
  for (const end of [lastClosed - step, lastClosed]) {
    const arr: number[] = [];
    let ok = true;
    for (let q = end - (LUCY_LONG_BARS - 1) * step; q <= end; q += step) {
      const v = vol.get(q);
      if (!(v != null && v > 0)) {
        ok = false;
        break;
      }
      arr.push(v);
    }
    out.push({
      time: end,
      colour: ok ? lucyColour(arr, arr.length - 1) : null,
    });
  }
  return out;
}

function sumInto(src: Map<number, number>, step: number): Map<number, number> {
  const m = new Map<number, number>();
  const counts = new Map<number, number>();
  for (const [t, v] of src) {
    const k = Math.floor(t / step) * step;
    m.set(k, (m.get(k) ?? 0) + v);
    counts.set(k, (counts.get(k) ?? 0) + 1);
  }
  const need = step / H1;
  for (const [k, c] of counts) if (c !== need) m.delete(k);
  return m;
}

/**
 * Record only: Lucy's VSA (futures + spot aggregated, USD) of the last two closed bars on 15m, 1h, 4h and 1d at the
 * fire. 4h and 1d are summed from the 1h CoinGlass bars (UTC alignment). Missing futures data → colour null.
 */
export async function loadAbneonVsaAllTimeframes(
  symbol: string,
  nowMs = Date.now(),
): Promise<Record<string, VsaBar[] | null>> {
  const [f1, s1, f15, s15] = await Promise.all([
    getAggFuturesVolumeByInterval(
      symbol,
      "1h",
      (LUCY_LONG_BARS + 2) * 24 + 24,
      nowMs,
      "low",
      20_000,
    ).catch(() => null),
    getAggSpotVolumeByInterval(
      symbol,
      "1h",
      (LUCY_LONG_BARS + 2) * 24 + 24,
    ).catch(() => null),
    getAggFuturesVolumeByInterval(
      symbol,
      "15m",
      LUCY_LONG_BARS + 8,
      nowMs,
      "low",
      20_000,
    ).catch(() => null),
    getAggSpotVolumeByInterval(symbol, "15m", LUCY_LONG_BARS + 8).catch(
      () => null,
    ),
  ]);
  const total = (
    f: Map<number, number> | null,
    s: Map<number, number> | null,
  ) => {
    if (!f) return null;
    const m = new Map<number, number>();
    for (const [t, v] of f)
      if (v > 0) m.set(t, v + Math.max(0, s?.get(t) ?? 0));
    return m;
  };
  const t1 = total(f1, s1),
    t15 = total(f15, s15);
  return {
    "15m": t15 ? lastColours(t15, 15 * 60_000, nowMs) : null,
    "1h": t1 ? lastColours(t1, H1, nowMs) : null,
    "4h": t1 ? lastColours(sumInto(t1, 4 * H1), 4 * H1, nowMs) : null,
    "1d": t1 ? lastColours(sumInto(t1, D1), D1, nowMs) : null,
  };
}
