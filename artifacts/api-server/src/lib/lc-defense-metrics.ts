import { sql } from "drizzle-orm";
import { db } from "@workspace/db";
import { getKlinesRange } from "./bingx.js";
import { getBookSnapshot } from "./book/snapshot.js";
import type { BookSnapshot } from "./book/metrics.js";
import { getAggFuturesTakerHistory } from "./coinglass_taker.js";
import { getAggSpotTakerHistory } from "./coinglass_spot_taker.js";
import { getAggLiqHistory } from "./coinglass_liquidation.js";
import { lucyColour, LUCY_LONG_BARS } from "./abneon-volume-gate.js";
import { lucyVsa30m } from "./ib-signal-candle-vsa.js";
import { logger } from "./logger.js";

/**
 * Owner 2026-11-30: Liquidation Cascade «level defence» metrics — observation only, never a filter.
 * Her thesis: a good LC bounce comes when the level is bought back during the liquidations — volume, buyers,
 * a lower wick, a close off the low. Recorded for EVERY watch that reaches a final candle verdict (rejected by
 * the candle gate or passed it), so in a month good and bad bounces can be compared on the same numbers.
 *
 * Candles: −2, −1, cascade (largest-range candle of the gate window, else the detection candle) and the
 * rebound candle, 15m; plus the 30m candles containing the cascade and the rebound. Volume = Lucy's VSA total
 * (aggregated futures + aggregated spot USD, CoinGlass). Read ≥ 6 min after the rebound candle closed
 * (CoinGlass settles a bar for a few minutes). Order book is taken at the decision moment.
 * v2 (owner 2026-12-03): + Lucy's VSA on the last closed 1h / 4h bar at the decision and the Bitcoin Margin Master
 * LC readings (btcRule: liquidation decay vs the cascade peak, rebound wick and close location).
 * Stored without a schema change: merged into liq_cascade_candidate_observations.metrics.defense of the watch
 * and, for a fired signal, into tracked_signals.decision_metrics.lcDefense.
 */

const M15 = 15 * 60_000;
const M30 = 30 * 60_000;
const SETTLE_MS = 6 * 60_000;
const done = new Set<number>();
const signalByWatch = new Map<number, number>();

/** The watch fired a signal: its defense metrics also go into that signal's decision metrics. */
export function attachLcDefenseSignal(watchId: number, signalId: number): void {
  signalByWatch.set(watchId, signalId);
}

type Ohlc = {
  time: number;
  open: number;
  high: number;
  low: number;
  close: number;
};

function r2(v: number | null | undefined): number | null {
  return v == null || !Number.isFinite(v) ? null : Math.round(v * 100) / 100;
}

function candleShape(c: Ohlc | undefined) {
  if (!c || !(c.open > 0) || !(c.high >= c.low)) return null;
  const range = c.high - c.low;
  return {
    rangePct: r2((range / c.open) * 100),
    bodyPct: r2(((c.close - c.open) / c.open) * 100),
    lowerWickOfRangePct:
      range > 0
        ? r2(((Math.min(c.open, c.close) - c.low) / range) * 100)
        : null,
    upperWickOfRangePct:
      range > 0
        ? r2(((c.high - Math.max(c.open, c.close)) / range) * 100)
        : null,
    closeLocationPct: range > 0 ? r2(((c.close - c.low) / range) * 100) : null,
  };
}

export async function computeLcDefenseMetrics(input: {
  symbol: string;
  detectedAt: number;
  cascadeCandleTime: number | null;
  orderBook: BookSnapshot | null;
  priceAtDecision: number | null;
}): Promise<Record<string, unknown>> {
  const detStart = Math.floor(input.detectedAt / M15) * M15;
  const cascadeT = input.cascadeCandleTime ?? detStart;
  const reboundT = cascadeT + M15;
  const bars = 120 + 2 * LUCY_LONG_BARS + 16; // 15m bars for the 120-bar 15m and 30m baselines
  const htfBars = LUCY_LONG_BARS + 8;
  const [fut, spot, liq, kl, fut1h, spot1h, fut4h, spot4h] = await Promise.all([
    getAggFuturesTakerHistory(input.symbol, bars, {
      priority: "low",
      timeoutMs: 20_000,
    }).catch(() => null),
    getAggSpotTakerHistory(input.symbol, bars).catch(() => null),
    getAggLiqHistory(input.symbol, "15m", 24).catch(() => null),
    getKlinesRange(
      input.symbol,
      "15m",
      cascadeT - LUCY_LONG_BARS * M15,
      reboundT + M15,
    ).catch(() => null),
    getAggFuturesTakerHistory(input.symbol, htfBars, {
      priority: "low",
      timeoutMs: 20_000,
      interval: "1h",
    }).catch(() => null),
    getAggSpotTakerHistory(input.symbol, htfBars, "1h").catch(() => null),
    getAggFuturesTakerHistory(input.symbol, htfBars, {
      priority: "low",
      timeoutMs: 20_000,
      interval: "4h",
    }).catch(() => null),
    getAggSpotTakerHistory(input.symbol, htfBars, "4h").catch(() => null),
  ]);
  const ms = (t: number) => (t < 1e12 ? t * 1000 : t);
  const futMap = new Map((fut ?? []).map((r) => [ms(r.time), r]));
  const spotMap = new Map((spot ?? []).map((r) => [ms(r.time), r]));
  const liqMap = new Map((liq ?? []).map((r) => [r.time, r]));
  const kMap = new Map<number, Ohlc>(
    (kl ?? []).map((k) => [
      Number(k.time),
      {
        time: Number(k.time),
        open: Number(k.open),
        high: Number(k.high),
        low: Number(k.low),
        close: Number(k.close),
      },
    ]),
  );
  const total15 = (t: number): number | null => {
    const f = futMap.get(t);
    if (!f) return null;
    const s = spotMap.get(t);
    return f.buy + f.sell + (s ? s.buy + s.sell : 0);
  };

  const perCandle = (label: string, t: number) => {
    const f = futMap.get(t);
    const s = spotMap.get(t);
    const tot = total15(t);
    const shape = candleShape(kMap.get(t));
    // 120-bar baseline ending at this candle (Lucy's VSA window); colour on the same series.
    const series: number[] = [];
    for (let k = LUCY_LONG_BARS - 1; k >= 0; k--) {
      const v = total15(t - k * M15);
      if (v == null) {
        series.length = 0;
        break;
      }
      series.push(v);
    }
    const mean = series.length
      ? series.reduce((a, b) => a + b, 0) / series.length
      : null;
    // Volume per 1% of range vs its own 120-bar mean (absorption: big volume, small range).
    let absorption: number | null = null;
    if (series.length && shape?.rangePct && shape.rangePct > 0) {
      const per: number[] = [];
      for (let k = LUCY_LONG_BARS - 1; k >= 0; k--) {
        const c = kMap.get(t - k * M15);
        const v = total15(t - k * M15);
        if (c && v != null && c.open > 0 && c.high > c.low)
          per.push(v / (((c.high - c.low) / c.open) * 100));
      }
      const pm =
        per.length >= 3 ? per.reduce((a, b) => a + b, 0) / per.length : null;
      if (pm && tot != null) absorption = tot / shape.rangePct / pm;
    }
    const buy = (f?.buy ?? 0) + (s?.buy ?? 0);
    const sell = (f?.sell ?? 0) + (s?.sell ?? 0);
    const l = liqMap.get(t);
    return {
      candle: label,
      time: new Date(t).toISOString(),
      ...(shape ?? {}),
      volumeUsd: tot != null ? Math.round(tot) : null,
      lucyColour15m:
        series.length === LUCY_LONG_BARS
          ? lucyColour(series, series.length - 1)
          : null,
      volVsAvg120: mean && tot != null ? r2(tot / mean) : null,
      absorptionVsAvg120: r2(absorption),
      takerBuySharePct: buy + sell > 0 ? r2((buy / (buy + sell)) * 100) : null,
      futTakerBuySharePct:
        f && f.buy + f.sell > 0 ? r2((f.buy / (f.buy + f.sell)) * 100) : null,
      spotTakerBuySharePct:
        s && s.buy + s.sell > 0 ? r2((s.buy / (s.buy + s.sell)) * 100) : null,
      spotSharePct: tot
        ? r2((((s?.buy ?? 0) + (s?.sell ?? 0)) / tot) * 100)
        : null,
      liqLongUsd: l ? Math.round(l.longUsd) : null,
      liqShortUsd: l ? Math.round(l.shortUsd) : null,
      liqLongToVolumePct: l && tot ? r2((l.longUsd / tot) * 100) : null,
    };
  };

  const fut15Total = new Map<number, number>();
  const spot15Total = new Map<number, number>();
  for (const [t, f] of futMap) fut15Total.set(t, f.buy + f.sell);
  for (const [t, s] of spotMap) spot15Total.set(t, s.buy + s.sell);
  const vsa30 = (t: number) => {
    const start = Math.floor(t / M30) * M30;
    const v = fut15Total.size
      ? lucyVsa30m(fut15Total, spot15Total.size ? spot15Total : null, start)
      : null;
    return {
      time: new Date(start).toISOString(),
      lucyColour30m: v?.colour ?? null,
      volVsAvg120: r2(v?.volAvg120 ?? null),
    };
  };

  // Owner 2026-12-03: Lucy's VSA on 1h and 4h — the last bar of each that closed by the rebound candle close
  // (the decision moment), same rule as the 15m / 30m colours (aggregated futures + spot USD, 120-bar grey floor).
  const decisionAt = reboundT + M15;
  const lucyHtf = (
    tf: "1h" | "4h",
    f: { time: number; buy: number; sell: number }[] | null,
    s: { time: number; buy: number; sell: number }[] | null,
  ) => {
    const size = tf === "1h" ? 60 * 60_000 : 4 * 60 * 60_000;
    const barOpen = Math.floor(decisionAt / size) * size - size;
    const fMap = new Map((f ?? []).map((r) => [ms(r.time), r.buy + r.sell]));
    const sMap = new Map((s ?? []).map((r) => [ms(r.time), r.buy + r.sell]));
    const series: number[] = [];
    for (let k = LUCY_LONG_BARS - 1; k >= 0; k--) {
      const fv = fMap.get(barOpen - k * size);
      if (!(fv != null && fv > 0))
        return {
          time: new Date(barOpen).toISOString(),
          lucyColour: null,
          volVsAvg120: null,
        };
      series.push(fv + (sMap.get(barOpen - k * size) ?? 0));
    }
    const mean = series.reduce((a, b) => a + b, 0) / series.length;
    return {
      time: new Date(barOpen).toISOString(),
      lucyColour: lucyColour(series, series.length - 1),
      volVsAvg120: mean > 0 ? r2(series[series.length - 1]! / mean) : null,
    };
  };

  // Owner 2026-12-03: the Bitcoin Margin Master LC entry readings, recorded on the rebound candle (observation only,
  // never a filter): long liquidations of the rebound candle vs the largest 15m bar of the cascade (cascade candle and
  // the 3 before it), the last hour (rebound + 3 before) vs the largest 4-bar hour of the cascade, the rebound lower
  // wick as % of price, candles since the peak liquidation bar.
  const liqLong = (t: number): number | null => liqMap.get(t)?.longUsd ?? null;
  const hourSum = (end: number): number | null => {
    let sum = 0;
    for (let k = 0; k < 4; k++) {
      const v = liqLong(end - k * M15);
      if (v == null) return null;
      sum += v;
    }
    return sum;
  };
  let peakBarUsd: number | null = null;
  let peakBarTime: number | null = null;
  for (let k = 3; k >= 0; k--) {
    const t = cascadeT - k * M15;
    const v = liqLong(t);
    if (v != null && (peakBarUsd == null || v >= peakBarUsd)) {
      peakBarUsd = v;
      peakBarTime = t;
    }
  }
  let spikeHourUsd: number | null = null;
  for (let k = 3; k >= 0; k--) {
    const h = hourSum(cascadeT - k * M15);
    if (h != null && (spikeHourUsd == null || h > spikeHourUsd))
      spikeHourUsd = h;
  }
  const reboundLiq = liqLong(reboundT);
  const lastHour = hourSum(reboundT);
  const rb = kMap.get(reboundT);
  const btcRule = {
    peakBarLongLiqUsd: peakBarUsd != null ? Math.round(peakBarUsd) : null,
    peakBarTime:
      peakBarTime != null ? new Date(peakBarTime).toISOString() : null,
    spikeHourLongLiqUsd: spikeHourUsd != null ? Math.round(spikeHourUsd) : null,
    reboundLongLiqToPeakBarPct:
      reboundLiq != null && peakBarUsd
        ? r2((reboundLiq / peakBarUsd) * 100)
        : null,
    lastHourLongLiqToSpikeHourPct:
      lastHour != null && spikeHourUsd
        ? r2((lastHour / spikeHourUsd) * 100)
        : null,
    barsSincePeakBar:
      peakBarTime != null ? Math.round((reboundT - peakBarTime) / M15) : null,
    reboundLowerWickOfPricePct:
      rb && rb.close > 0
        ? r2(((Math.min(rb.open, rb.close) - rb.low) / rb.close) * 100)
        : null,
    reboundCloseLocationPct:
      rb && rb.high > rb.low
        ? r2(((rb.close - rb.low) / (rb.high - rb.low)) * 100)
        : null,
  };

  const ob = input.orderBook;
  return {
    v: 2,
    computedAt: new Date().toISOString(),
    dataMissing: [
      !fut && "futures_taker",
      !spot && "spot_taker",
      !liq && "liquidations",
      !kl && "candles",
      !ob && "order_book",
      !fut1h && "futures_taker_1h",
      !fut4h && "futures_taker_4h",
    ].filter(Boolean),
    candles15m: [
      perCandle("minus2", cascadeT - 2 * M15),
      perCandle("minus1", cascadeT - M15),
      perCandle("cascade", cascadeT),
      perCandle("rebound", reboundT),
    ],
    candles30m: { cascade: vsa30(cascadeT), rebound: vsa30(reboundT) },
    lucyAtDecision: {
      "1h": lucyHtf("1h", fut1h, spot1h),
      "4h": lucyHtf("4h", fut4h, spot4h),
    },
    btcRule,
    // Owner 2026-12-20: order book of every reachable exchange (book/metrics.ts) instead of the BingX 100-level OB.
    orderBookAtDecision: ob ?? null,
  };
}

/**
 * Once per watch, in the background (never delays a fire): takes the order book now, waits until the rebound
 * candle has settled on CoinGlass, computes the metrics and merges them into the watch's observations (and the
 * fired signal's decision metrics).
 */
export function scheduleLcDefenseMetrics(input: {
  watchId: number;
  symbol: string;
  detectedAt: number;
  cascadeCandleTime: number | null;
  priceAtDecision: number | null;
}): void {
  if (done.has(input.watchId)) return;
  done.add(input.watchId);
  if (done.size > 20_000) done.clear();
  void (async () => {
    const orderBook = await getBookSnapshot(input.symbol, 3_000).full.catch(
      () => null,
    );
    const detStart = Math.floor(input.detectedAt / M15) * M15;
    const reboundClose = (input.cascadeCandleTime ?? detStart) + 2 * M15;
    const wait = Math.max(0, reboundClose + SETTLE_MS - Date.now());
    if (wait > 0) await new Promise((r) => setTimeout(r, wait));
    const defense = await computeLcDefenseMetrics({ ...input, orderBook });
    const json = JSON.stringify(defense);
    await db.execute(sql`
      UPDATE liq_cascade_candidate_observations
         SET metrics = COALESCE(metrics, '{}'::jsonb) || jsonb_build_object('defense', ${json}::jsonb)
       WHERE watch_id = ${input.watchId} AND NOT (COALESCE(metrics, '{}'::jsonb) ? 'defense')`);
    const signalId = signalByWatch.get(input.watchId);
    signalByWatch.delete(input.watchId);
    if (signalId != null) {
      await db.execute(sql`
        UPDATE tracked_signals
           SET decision_metrics = COALESCE(decision_metrics, '{}'::jsonb) || jsonb_build_object('lcDefense', ${json}::jsonb)
         WHERE signal_id = ${signalId} AND sentiment_key = 'liquidation_cascade'`);
    }
  })().catch((err) =>
    logger.warn(
      { err, watchId: input.watchId, symbol: input.symbol },
      "LC defense metrics failed",
    ),
  );
}
