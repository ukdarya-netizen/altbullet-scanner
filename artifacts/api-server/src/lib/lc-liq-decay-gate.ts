import { getAggLiqHistory } from "./coinglass_liquidation.js";

/**
 * Liquidation Cascade decay filter (owner 2026-12-03, taken from the Bitcoin Margin Master LC rule): the entry after
 * the rebound candle is allowed only when the long liquidations have died down on that rebound candle:
 *   1) rebound 15m long liquidations ≤ 25% of the largest 15m bar of the cascade (cascade candle and the 3 before);
 *   2) the last hour (rebound candle + the 3 before it) ≤ 50% of the largest 4-bar hour of the cascade
 *      (4-bar hours ending on the cascade candle or one of the 3 before it).
 * Aggregated CoinGlass long liquidations, all futures exchanges. No data → no signal (the watch waits for the next
 * cycle while the entry window is open). Not applied to BTC (as the candle gate).
 */
export const LC_DECAY_MAX_REBOUND_TO_PEAK_BAR = 0.25;
export const LC_DECAY_MAX_LAST_HOUR_TO_SPIKE_HOUR = 0.5;

const M15 = 15 * 60_000;

export type LcLiqDecayDecision = {
  pass: boolean;
  reason: "ok" | "liq_not_decayed" | "liq_decay_unavailable";
  peakBarLongLiqUsd: number | null;
  spikeHourLongLiqUsd: number | null;
  reboundLongLiqUsd: number | null;
  lastHourLongLiqUsd: number | null;
  reboundToPeakBarPct: number | null;
  lastHourToSpikeHourPct: number | null;
};

const r2 = (v: number) => Math.round(v * 100) / 100;

/** Pure: longs by 15m bar open time (ms). */
export function evaluateLcLiqDecay(
  longByTime: ReadonlyMap<number, number>,
  cascadeCandleTime: number,
): LcLiqDecayDecision {
  const get = (t: number) => longByTime.get(t);
  const hour = (end: number): number | null => {
    let s = 0;
    for (let k = 0; k < 4; k++) {
      const v = get(end - k * M15);
      if (v == null || !Number.isFinite(v)) return null;
      s += v;
    }
    return s;
  };
  let peak: number | null = null;
  let spike: number | null = null;
  for (let k = 3; k >= 0; k--) {
    const t = cascadeCandleTime - k * M15;
    const v = get(t);
    if (v != null && Number.isFinite(v) && (peak == null || v > peak)) peak = v;
    const h = hour(t);
    if (h != null && (spike == null || h > spike)) spike = h;
  }
  const reboundT = cascadeCandleTime + M15;
  const rebound = get(reboundT) ?? null;
  const lastHour = hour(reboundT);
  const base = {
    peakBarLongLiqUsd: peak != null ? Math.round(peak) : null,
    spikeHourLongLiqUsd: spike != null ? Math.round(spike) : null,
    reboundLongLiqUsd: rebound != null ? Math.round(rebound) : null,
    lastHourLongLiqUsd: lastHour != null ? Math.round(lastHour) : null,
    reboundToPeakBarPct:
      rebound != null && peak ? r2((rebound / peak) * 100) : null,
    lastHourToSpikeHourPct:
      lastHour != null && spike ? r2((lastHour / spike) * 100) : null,
  };
  if (
    peak == null ||
    !(peak > 0) ||
    spike == null ||
    !(spike > 0) ||
    rebound == null ||
    lastHour == null
  ) {
    return { pass: false, reason: "liq_decay_unavailable", ...base };
  }
  const pass =
    rebound <= LC_DECAY_MAX_REBOUND_TO_PEAK_BAR * peak &&
    lastHour <= LC_DECAY_MAX_LAST_HOUR_TO_SPIKE_HOUR * spike;
  return { pass, reason: pass ? "ok" : "liq_not_decayed", ...base };
}

/** Loads the aggregated 15m long liquidations back far enough to cover the cascade (cap 4500 bars). */
export async function loadLcLongLiq15m(
  symbol: string,
  cascadeCandleTime: number,
  now = Date.now(),
): Promise<Map<number, number> | null> {
  const bars = Math.min(
    4500,
    Math.ceil((now - (cascadeCandleTime - 7 * M15)) / M15) + 2,
  );
  const rows = await getAggLiqHistory(symbol, "15m", Math.max(12, bars)).catch(
    () => null,
  );
  if (!rows || rows.length === 0) return null;
  return new Map(rows.map((r) => [r.time, r.longUsd]));
}
