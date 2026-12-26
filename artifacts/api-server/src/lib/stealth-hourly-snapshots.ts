import { lastSettledCandleFlow } from "./candle-flow-metrics.js";
import {
  db,
  neonSnapshotsTable,
  stealthHourlySnapshotsTable,
} from "@workspace/db";
import type { trackedSignalsTable } from "@workspace/db";
import { logger } from "./logger.js";
import { getCoinglassOI } from "./coinglass_oi.js";
import {
  getAggFuturesTakerHistory,
  getAggFuturesVolumeByInterval,
  getAggregatedFuturesTakerNetBuyPct15m,
} from "./coinglass_taker.js";
import { getSpotCvdMtf } from "./coinglass_spot_cvd.js";
import { getSpotVolume } from "./coinglass_spot_volume.js";
import { getFundingRate } from "./bingx.js";
import { getBookSnapshot } from "./book/snapshot.js";
import { getTokenWhaleIndex } from "./whale_index.js";
import { getGlobalAccountRatio } from "./coinglass_global_ratio.js";
import { getCoinglassCurrentFunding } from "./coinglass_funding.js";
import { getCachedLiqDataEx } from "./coinglass_liquidation.js";
import { getSpotTakerFlow } from "./coinglass_spot_taker.js";
import { getSpotNetflowEntry } from "./spot-netflow-cache.js";
import { computeVsa, loadVsaInputs } from "./vsa-metrics.js";
import { recordEntryReadings } from "./entry-readings.js";

const HOUR_MS = 3_600_000;
// Owner 2026-11-02: Neon snapshots every 10 minutes (own table neon_snapshots, slot_index is the
// 10-minute slot number, stored in its own neon_snapshots table).
// Owner 2026-11-30: every 10 minutes for all 4 patterns (IB, ABNeon, and now LC and Stealth too).
// Signals detected before the cutover keep their hourly slots, so one signal never mixes hourly and
// 10-minute hour_index values (unique per signal); metrics.slotMinutes records the slot length.
const TEN_MIN_MS = 600_000;
const TEN_MIN_CUTOVER_MS = Date.parse("2026-11-30T04:30:00Z");
const TEN_MIN_FROM_CUTOVER = new Set([
  "stealth_breakout",
  "liquidation_cascade",
]);
const SLOT_MS_BY_KEY: Record<string, number> = {
  neon_support_bounce: TEN_MIN_MS,
  // Owner 2026-11-26: IB trades are short (1.5–8.5 h). Rows go to stealth_hourly_snapshots
  // (no schema change); the pattern comes from tracked_signal_id, the slot length from metrics.slotMinutes.
  impulse_buy: TEN_MIN_MS,
};
function slotMsFor(tracked: typeof trackedSignalsTable.$inferSelect): number {
  const key = tracked.sentimentKey ?? "";
  if (TEN_MIN_FROM_CUTOVER.has(key)) {
    return tracked.detectedAt.getTime() >= TEN_MIN_CUTOVER_MS
      ? TEN_MIN_MS
      : HOUR_MS;
  }
  return SLOT_MS_BY_KEY[key] ?? DEFAULT_SLOT_MS;
}
const DEFAULT_SLOT_MS = HOUR_MS;
// Stealth/ABNeon keep their 72 h; the rest cover the whole position life (IB runner up to 5 days).
const MAX_HOURS_BY_KEY: Record<string, number> = {
  stealth_breakout: 72,
  neon_support_bounce: 72,
};
const DEFAULT_MAX_HOURS = 120;
const METRIC_TIMEOUT_MS = 8_000;

const done = new Set<string>();
const entryReadingsDone = new Set<number>();

/**
 * VSA and Wyckoff at the entry (owner 2026-11-04: moved to entry-readings.ts — each reading on its
 * own, history restored by a background pass). Here: once per process for every open position.
 */
async function recordVsaEntry(
  tracked: typeof trackedSignalsTable.$inferSelect,
): Promise<void> {
  if (entryReadingsDone.has(tracked.id)) return;
  const r = await recordEntryReadings(tracked, { priority: "low" });
  if (r.vsa !== "failed" && r.wyckoff !== "failed")
    entryReadingsDone.add(tracked.id);
}
const inflight = new Set<string>();

function withTimeout<T>(p: Promise<T>): Promise<T | null> {
  return Promise.race([
    p.catch(() => null),
    new Promise<null>((resolve) =>
      setTimeout(() => resolve(null), METRIC_TIMEOUT_MS).unref?.(),
    ),
  ]);
}

/**
 * Metric snapshot of an open position of any pattern (observation only):
 * IB, ABNeon, LC and Stealth every 10 minutes (LC/Stealth from 2026-11-30), the rest hourly. Called from FastCycle; never throws, never blocks trading paths.
 */
export async function maybeRecordStealthHourlySnapshot(
  tracked: typeof trackedSignalsTable.$inferSelect,
  currentPrice: number,
  pnlPct: number,
  peakPct: number,
): Promise<void> {
  void recordVsaEntry(tracked).catch(() => null);
  const slotMs = slotMsFor(tracked);
  const maxHours =
    MAX_HOURS_BY_KEY[tracked.sentimentKey ?? ""] ?? DEFAULT_MAX_HOURS;
  const elapsedMs = Date.now() - tracked.detectedAt.getTime();
  const hourIndex = Math.floor(elapsedMs / slotMs);
  // Slot 0 = first snapshot right after the signal; then every full slot.
  if (hourIndex < 0 || hourIndex > (maxHours * HOUR_MS) / slotMs) return;
  const key = `${tracked.id}:${hourIndex}`;
  if (done.has(key) || inflight.has(key)) return;
  inflight.add(key);
  try {
    const [oi, taker, cvd, spot, vol15m, vol1h, vol4h, takerHist] =
      await Promise.all([
        withTimeout(
          getCoinglassOI(tracked.symbol, currentPrice, undefined, {
            bypassCache: true,
            priority: "low",
          }),
        ),
        withTimeout(
          getAggregatedFuturesTakerNetBuyPct15m(tracked.symbol, 7000),
        ),
        withTimeout(
          getSpotCvdMtf(tracked.symbol, {
            priority: "low",
          }),
        ),
        withTimeout(getSpotVolume(tracked.symbol, { priority: "low" })),
        withTimeout(getAggFuturesVolumeByInterval(tracked.symbol, "15m", 8)),
        withTimeout(getAggFuturesVolumeByInterval(tracked.symbol, "1h", 4)),
        withTimeout(getAggFuturesVolumeByInterval(tracked.symbol, "4h", 4)),
        withTimeout(getAggFuturesTakerHistory(tracked.symbol, 8)),
      ]);
    // Owner 2026-11-29: snapshots carry every metric the signal shows at entry (WI, OB, crowd, funding,
    // liquidations, SNF 1h/4h/24h) so in-trade changes can be compared with the entry readings.
    const [wi, ob, crowd, fundingBingx, fundingCg, spotFlow] =
      await Promise.all([
        withTimeout(getTokenWhaleIndex(tracked.symbol, { priority: "low" })),
        // Owner 2026-12-20: order book of every reachable exchange instead of the BingX 20-level OB.
        withTimeout(
          getBookSnapshot(tracked.symbol, 3_000, { coinglass: false }).quick,
        ),
        withTimeout(getGlobalAccountRatio(tracked.symbol)),
        withTimeout(getFundingRate(tracked.symbol)),
        withTimeout(getCoinglassCurrentFunding(tracked.symbol)),
        withTimeout(getSpotTakerFlow(tracked.symbol, 96)),
      ]);
    const liq = getCachedLiqDataEx(tracked.symbol);
    const snfCache = getSpotNetflowEntry(tracked.symbol);
    const num = (v: unknown): number | null =>
      typeof v === "number" && Number.isFinite(v) ? v : null;
    const fundingBingxRate = (() => {
      const raw = (fundingBingx as { lastFundingRate?: string | number } | null)
        ?.lastFundingRate;
      const v = raw == null ? NaN : Number(raw);
      return Number.isFinite(v) ? v : null;
    })();
    const spotFlowOk = spotFlow?.available === true;
    // Owner 2026-11-30: Stealth retest — where the price is relative to the broken zone top.
    const _lvlTop = (() => {
      const dm = tracked.decisionMetrics as Record<string, unknown> | null;
      const lvl = dm?.stealthNeonLevel as Record<string, unknown> | undefined;
      return typeof lvl?.levelTop === "number" && lvl.levelTop > 0
        ? lvl.levelTop
        : null;
    })();
    // Owner 2026-11-30: who traded in the last settled 15m and 1h candle (Lucy's VSA volume and colour, taker
    // buy share fut/spot, spot share, absorption, liquidations) — cached per candle.
    const [flow15m, flow1h] = await Promise.all([
      withTimeout(lastSettledCandleFlow(tracked.symbol, "15m")),
      withTimeout(lastSettledCandleFlow(tracked.symbol, "1h")),
    ]);
    const signalMetrics = {
      lastCandleFlow15m: flow15m ?? null,
      lastCandleFlow1h: flow1h ?? null,
      distanceToBrokenZoneTopPct:
        _lvlTop != null && currentPrice > 0
          ? Math.round(((currentPrice - _lvlTop) / _lvlTop) * 10000) / 100
          : null,
      whaleIndex: num(wi),
      orderBook: ob ?? null,
      crowdLongPct: num(crowd?.longPct),
      crowdSource: crowd ? "Binance" : null,
      fundingRateBingx: fundingBingxRate,
      fundingRateCoinglass: num(fundingCg),
      liqLong1hUsd: liq ? num(liq.longLiq1h) : null,
      liqLong24hUsd: liq ? num(liq.longLiq24h) : null,
      liqShort1hUsd: liq ? num(liq.shortLiq1h) : null,
      liqShort24hUsd: liq ? num(liq.shortLiq24h) : null,
      spotTakerNetBuyPct: spotFlowOk ? num(spotFlow.netBuyPct) : null,
      snf1hPct: spotFlowOk
        ? num(spotFlow.takerNetBuy1h)
        : num(snfCache?.netPct1h),
      snf4hPct: spotFlowOk
        ? num(spotFlow.takerNetBuy4h)
        : num(snfCache?.netPct4h),
      snf24hPct: spotFlowOk
        ? num(spotFlow.takerNetBuy24h)
        : num(snfCache?.netPct24h),
      snfSource: spotFlowOk
        ? "spot_taker_96x15m"
        : snfCache
          ? "spot_netflow_cache"
          : null,
    };
    const nowCandle = Math.floor(Date.now() / HOUR_MS) * HOUR_MS;
    const vsaInputs = await loadVsaInputs(tracked.symbol, nowCandle).catch(
      () => null,
    );
    const vsa = vsaInputs
      ? computeVsa(vsaInputs.candles, vsaInputs.volumes, [
          nowCandle - 3 * HOUR_MS,
          nowCandle - 2 * HOUR_MS,
          nowCandle - HOUR_MS,
        ])
      : null;
    const volObj = (m: Map<number, number> | null) =>
      m
        ? Object.fromEntries(
            [...m.entries()]
              .sort((a, b) => a[0] - b[0])
              .map(([t, v]) => [new Date(t).toISOString(), v]),
          )
        : null;
    const oiOk = oi?.available === true;
    const metrics = {
      oiUsd: oiOk ? (oi.oiUsd ?? null) : null,
      oiChange30mPct: oiOk ? (oi.oiChange30m ?? null) : null,
      oiChange1hPct: oiOk ? (oi.oiChange1h ?? null) : null,
      oiChange4hPct: oiOk ? (oi.oiChange4h ?? null) : null,
      oiChange24hPct: oiOk ? (oi.oiChange24h ?? null) : null,
      futuresTakerNetBuyPct15m: taker?.available ? taker.netBuyPct : null,
      spotCvdAvailable: cvd?.available === true,
      spotCvd15m: cvd?.available ? cvd.cvd15m : null,
      spotCvd1h: cvd?.available ? cvd.cvd1h : null,
      spotCvd4h: cvd?.available ? cvd.cvd4h : null,
      spotCvdStrength1h: cvd?.available ? cvd.cvdStrength1h : null,
      spotVolumeUsd1h: spot?.available ? spot.volumeUsd1h : null,
      spotNetBuyPct1h: spot?.available ? spot.netBuyPct1h : null,
      ...signalMetrics,
      // Aggregated (CoinGlass, all exchanges) candle volumes in USD, keyed by
      // candle start; the newest key may be the still-open candle.
      futuresVolumeUsd15m: volObj(vol15m),
      futuresVolumeUsd1h: volObj(vol1h),
      futuresVolumeUsd4h: volObj(vol4h),
      futuresTakerHistory15m: takerHist
        ? takerHist.map((r) => ({
            time: new Date(r.time).toISOString(),
            buyUsd: r.buy,
            sellUsd: r.sell,
          }))
        : null,
      // Raw provider objects, stored whole so no field is lost.
      raw: { oi: oi ?? null, spotCvd: cvd ?? null, spotVolume: spot ?? null },
      // VSA of the last 3 closed 1H candles (spread/close from price OHLC,
      // volume aggregated).
      vsa,
      source: "coinglass_aggregated",
      slotMinutes: slotMs / 60_000,
      sentimentKey: tracked.sentimentKey ?? null,
    };
    const row = {
      trackedSignalId: tracked.id,
      symbol: tracked.symbol,
      elapsedMs,
      priceAt: currentPrice,
      pctFromEntry: pnlPct,
      peakPct,
      status: tracked.status,
      metrics,
    };
    if (tracked.sentimentKey === "neon_support_bounce") {
      await db
        .insert(neonSnapshotsTable)
        .values({ ...row, slotIndex: hourIndex })
        .onConflictDoNothing();
    } else {
      await db
        .insert(stealthHourlySnapshotsTable)
        .values({ ...row, hourIndex })
        .onConflictDoNothing();
    }
    done.add(key);
  } catch (err) {
    logger.warn(
      { err, symbol: tracked.symbol },
      "stealth hourly snapshot failed (non-critical)",
    );
  } finally {
    inflight.delete(key);
  }
}
