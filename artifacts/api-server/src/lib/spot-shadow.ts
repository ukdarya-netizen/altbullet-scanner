/**
 * Spot shadow (owner 2026-12-06): record-only spot signals on 4H Lucy's VSA candle sequences.
 *
 * No Telegram, no trading bot, no tracked_signals. Every 4H close (UTC grid) all BingX USDT contracts are checked
 * for the 7 sequences of the "Lucy's VSA, 4h — примеры 2 и 3 свечей" document; a match is written with every
 * metric the bot can read at that moment (entry_metrics) and the market context (context). Each open record is
 * followed for 90 days: peak / low and when, the first time each threshold was reached, and the result of several
 * exit rules (exits), recomputed from 4H candles every 4 hours. Every 4 hours a metric snapshot is written per symbol
 * with an open record (spot_shadow_snapshots). Own tables, created here; existing tables are not touched.
 *
 * Fix 2026-12-08: the cycle no longer waits for an idle market cycle (it ran once after the start, then was deferred
 * every time, so records were not followed and no new ones were written); missed 4H closes since SPOT_SHADOW_START
 * are detected afterwards (entry_metrics.backfilled = true, no live metrics: those cannot be read for the past);
 * done closes are marked in neon_recalc_markers (`spot_shadow:<candle ISO>`). Takers at the entry = the entry 4H
 * candle itself, from the closed 15m bars of CoinGlass (entry_metrics.entryCandleTakers, spot and futures); the old
 * spotTakerNetBuyPct / futuresTakerNetBuyPct15m were the first minutes of the next, still forming 15m bar (AVAAI −100%).
 * Records without entryCandleTakers get them on the next tracking.
 *
 * Owner 2026-12-13: the VSA-sequence detection is stopped (its records stay and are still followed to the end); new
 * records come only from the «пробой у максимума» pattern (SPOT_ATH_VERSION): a closed 4H candle breaks a daily zone that
 * was resistance (bottom above the last closed UTC day's close, the Stealth rule, neonLevelCrossing4h), its body
 * (close / open − 1) is ≥ 15%, and the close is no more than 20% under the all-time high of the BingX daily candles
 * (closed days before the previous UTC day, > 30 of them). Entry = the 4H close. One record per symbol per 14 days.
 * Outcomes add stop −30% with take +100% / +150% within 14 days (tp100_sl30_14d, tp150_sl30_14d). History
 * 01.01–30.11.2026: 54 trades, +20.4% / +25.9% per trade, both halves positive, 9 of 11 months.
 * Owner 2026-12-14: second detection «недельный уровень» (SPOT_WEEKLY_VERSION, detectWeeklyFor) — a green 4H candle
 * at a weekly support zone after price came from above; same markers, same outcomes. Not checked on history (the
 * owner wants it recorded); an earlier weekly-level study showed no edge. seq_low = the weekly zone bottom.
 */
import { db } from "@workspace/db";
import { sql } from "drizzle-orm";
import { logger } from "./logger.js";
import {
  getFutureTickers,
  getKlines,
  getFundingRate,
  type BingXKline,
} from "./bingx.js";
import { getBookSnapshot } from "./book/snapshot.js";
import {
  getAggFuturesVolumeByInterval,
  getAggFuturesTakerHistory,
  getAggregatedFuturesTakerNetBuyPct15m,
} from "./coinglass_taker.js";
import {
  getAggSpotVolumeByInterval,
  getSpotTakerFlow,
  getAggSpotTakerHistory,
} from "./coinglass_spot_taker.js";
import { white4hColour } from "./abneon-white-4h.js";
import { LUCY_LONG_BARS } from "./abneon-volume-gate.js";
import { computeSupportZones } from "./stealth-abneon-detectors.js";
import { neonLevelCrossing4h } from "./stealth-neon-level-breakout.js";
import { isAnalysisBlockedSymbol } from "./excluded-signal-symbols.js";
import {
  loadAbneonMoneyReadings,
  loadAbneonVsaAllTimeframes,
} from "./abneon-money-gate.js";
import { getCoinglassOI } from "./coinglass_oi.js";
import { getSpotCvdMtf } from "./coinglass_spot_cvd.js";
import { getSpotVolume } from "./coinglass_spot_volume.js";
import { getTokenWhaleIndex } from "./whale_index.js";
import { getGlobalAccountRatio } from "./coinglass_global_ratio.js";
import { getCoinglassCurrentFunding } from "./coinglass_funding.js";
import { getCachedLiqDataEx } from "./coinglass_liquidation.js";
import { getSpotNetflowEntry } from "./spot-netflow-cache.js";
import { lastSettledCandleFlow } from "./candle-flow-metrics.js";

export const SPOT_SHADOW_VERSION = "spot-shadow-v1";
/** Owner 2026-12-13: «пробой у максимума» (the only detection that writes new records). */
export const SPOT_ATH_VERSION = "spot-ath-breakout-v1";
export const SPOT_ATH_KEY = "ath_breakout";
export const SPOT_ATH_LABEL = "Пробой у максимума";
const SPOT_ATH_MIN_BODY_PCT = 15;
const SPOT_ATH_MAX_UNDER_ATH_PCT = 20;
const SPOT_ATH_MIN_ATH_DAYS = 30;
const SPOT_ATH_DEDUPE_DAYS = 14;
const SPOT_ATH_EXIT_DAYS = 14;
/** BingX daily candles for the all-time high (BingX limit) and the zones (as the bot: last 700 closed days). */
const SPOT_ATH_DAILY_BARS = 1440;
const SPOT_ATH_ZONE_DAYS = 700;
/** Owner 2026-12-14: second spot detection «недельный уровень» — a buy at a weekly support zone (record only). */
export const SPOT_WEEKLY_VERSION = "spot-weekly-level-v1";
/** Owner 2026-12-25: spot filter (shadow) — no entry after a run-up of 10 % or more over the 3 days before it. */
export const SPOT_FILTER_3D_MAX_PCT = 10;
export const SPOT_WEEKLY_KEY = "weekly_level";
export const SPOT_WEEKLY_LABEL = "Недельный уровень";
const SPOT_WEEKLY_MIN_WEEKS = 20;
/** The entry close may be at most this far above the zone top (an entry at the level, not mid-move). */
const SPOT_WEEKLY_MAX_ABOVE_TOP_PCT = 5;
/** «Came from above»: one of the previous 6 closed 4H candles (24 h) closed above the zone top. */
const SPOT_WEEKLY_FROM_ABOVE_BARS = 6;
/** First 4H candle (open time) of the «пробой у максимума» record: missed closes are caught up from here, never earlier. */
export const SPOT_ATH_START = Date.UTC(2026, 11, 13, 0);
const H = 3_600_000;
const H4 = 4 * H;
const D1 = 24 * H;
export const SPOT_SHADOW_TRACK_DAYS = 90;
/** Detection waits this long after the 4H close so CoinGlass has the closed bar. */
const DETECT_DELAY_MS = 8 * 60_000;
const BRIGHT = new Set(["W", "M", "O"]);
const CONCURRENCY = 3;
const TIMEOUT_MS = 12_000;
const M15 = 15 * 60_000;
/** Missed closes are caught up at most this far back. */
const CATCHUP_MAX_CANDLES = 42;
/** A cycle that has not finished in this time is treated as hung and a new one may start. */
const CYCLE_STALE_MS = 45 * 60_000;

type C = {
  time: number;
  open: number;
  high: number;
  low: number;
  close: number;
  volume: number;
};
const toC = (k: BingXKline): C => ({
  time: Number(k.time),
  open: Number(k.open),
  high: Number(k.high),
  low: Number(k.low),
  close: Number(k.close),
  volume: Number(k.volume),
});

/** Labels of the 7 VSA sequences of the stopped detection (owner 2026-12-13) — for the old records only. */
export const SPOT_SHADOW_VARIANTS: { key: string; label: string }[] = [
  { key: "g3_last_w", label: "3 ярких зелёных, последняя белая" },
  { key: "g3", label: "3 ярких зелёных" },
  { key: "g2_second_w", label: "2 ярких зелёных, вторая белая" },
  { key: "g2", label: "2 ярких зелёных" },
  { key: "rw_g", label: "белая красная → зелёная" },
  { key: "rb_gb", label: "яркая красная → яркая зелёная" },
  { key: "rb2_g", label: "2 ярких красных → зелёная" },
];

let schemaReady = false;
export async function ensureSpotShadowSchema(): Promise<void> {
  if (schemaReady) return;
  await db.execute(sql`
    CREATE TABLE IF NOT EXISTS spot_shadow_signals (
      id               serial PRIMARY KEY,
      version          text NOT NULL,
      symbol           text NOT NULL,
      candle_at        timestamptz NOT NULL,
      detected_at      timestamptz NOT NULL DEFAULT now(),
      variants         text[] NOT NULL,
      colours          text,
      entry_price      double precision NOT NULL,
      seq_low          double precision,
      entry_metrics    jsonb,
      context          jsonb,
      status           text NOT NULL DEFAULT 'open',
      done_at          timestamptz,
      last_price       double precision,
      last_at          timestamptz,
      peak_price       double precision,
      peak_at          timestamptz,
      min_price        double precision,
      min_at           timestamptz,
      min_before_peak  double precision,
      firsts           jsonb,
      exits            jsonb,
      updated_at       timestamptz,
      UNIQUE (symbol, candle_at)
    )
  `);
  await db.execute(
    sql`CREATE INDEX IF NOT EXISTS spot_shadow_signals_status_idx ON spot_shadow_signals (status, candle_at DESC)`,
  );
  await db.execute(sql`
    CREATE TABLE IF NOT EXISTS spot_shadow_snapshots (
      id          serial PRIMARY KEY,
      symbol      text NOT NULL,
      slot_at     timestamptz NOT NULL,
      price       double precision,
      metrics     jsonb,
      created_at  timestamptz NOT NULL DEFAULT now(),
      UNIQUE (symbol, slot_at)
    )
  `);
  schemaReady = true;
}

function withTimeout<T>(p: Promise<T>, ms = TIMEOUT_MS): Promise<T | null> {
  return Promise.race([
    p.catch(() => null),
    new Promise<null>((resolve) =>
      setTimeout(() => resolve(null), ms).unref?.(),
    ),
  ]);
}

async function pool<T>(
  items: readonly T[],
  n: number,
  fn: (x: T) => Promise<void>,
): Promise<void> {
  let i = 0;
  await Promise.all(
    Array.from({ length: Math.min(n, items.length) }, async () => {
      while (i < items.length) {
        const x = items[i++]!;
        await fn(x).catch((err) =>
          logger.warn({ err }, "spot shadow item failed (non-critical)"),
        );
      }
    }),
  );
}

const num = (v: unknown): number | null =>
  typeof v === "number" && Number.isFinite(v) ? v : null;

/** Every metric the bot reads for a symbol now (record only). Never throws. */
export async function collectSpotMetrics(
  symbol: string,
  price: number | null,
  /** Lucy's VSA on 15m/1h/4h/1d (two heavy CoinGlass reads): at the entry only; snapshots carry 15m/1h from the candle flows. */
  withAllTfVsa = true,
): Promise<Record<string, unknown>> {
  const [
    oi,
    taker15m,
    cvd,
    spotVol,
    takerHist,
    wi,
    ob,
    crowd,
    fundingBingx,
    fundingCg,
    spotFlow,
    money,
    vsaAll,
    flow15m,
    flow1h,
  ] = await Promise.all([
    withTimeout(
      getCoinglassOI(symbol, price ?? undefined, undefined, {
        bypassCache: true,
        priority: "low",
      }),
    ),
    withTimeout(getAggregatedFuturesTakerNetBuyPct15m(symbol, 7000)),
    withTimeout(getSpotCvdMtf(symbol, { priority: "low" })),
    withTimeout(getSpotVolume(symbol, { priority: "low" })),
    withTimeout(getAggFuturesTakerHistory(symbol, 24)),
    withTimeout(getTokenWhaleIndex(symbol, { priority: "low" })),
    // Owner 2026-12-20: order book of every reachable exchange (book/metrics.ts) instead of the BingX 20-level OB.
    withTimeout(getBookSnapshot(symbol, 3_000, { coinglass: false }).quick),
    withTimeout(getGlobalAccountRatio(symbol)),
    withTimeout(getFundingRate(symbol)),
    withTimeout(getCoinglassCurrentFunding(symbol)),
    withTimeout(getSpotTakerFlow(symbol, 96)),
    withTimeout(loadAbneonMoneyReadings({ symbol, price })),
    withAllTfVsa
      ? withTimeout(loadAbneonVsaAllTimeframes(symbol), 30_000)
      : Promise.resolve(null),
    withTimeout(lastSettledCandleFlow(symbol, "15m")),
    withTimeout(lastSettledCandleFlow(symbol, "1h")),
  ]);
  const liq = getCachedLiqDataEx(symbol);
  const snf = getSpotNetflowEntry(symbol);
  const oiOk = oi?.available === true;
  const flowOk = spotFlow?.available === true;
  const fundingBingxRate = (() => {
    const raw = (fundingBingx as { lastFundingRate?: string | number } | null)
      ?.lastFundingRate;
    const v = raw == null ? NaN : Number(raw);
    return Number.isFinite(v) ? v : null;
  })();
  return {
    at: new Date().toISOString(),
    price,
    oiUsd: oiOk ? (oi.oiUsd ?? null) : null,
    oiChange30mPct: oiOk ? (oi.oiChange30m ?? null) : null,
    oiChange1hPct: oiOk ? (oi.oiChange1h ?? null) : null,
    oiChange4hPct: oiOk ? (oi.oiChange4h ?? null) : null,
    oiChange24hPct: oiOk ? (oi.oiChange24h ?? null) : null,
    futuresTakerNetBuyPct15m: taker15m?.available ? taker15m.netBuyPct : null,
    futuresTakerHistory15m: takerHist
      ? takerHist.map((r) => ({ time: r.time, buy: r.buy, sell: r.sell }))
      : null,
    spotCvd: cvd ?? null,
    spotVolume: spotVol ?? null,
    spotTakerNetBuyPct: flowOk ? num(spotFlow.netBuyPct) : null,
    snf1hPct: flowOk ? num(spotFlow.takerNetBuy1h) : num(snf?.netPct1h),
    snf4hPct: flowOk ? num(spotFlow.takerNetBuy4h) : num(snf?.netPct4h),
    snf24hPct: flowOk ? num(spotFlow.takerNetBuy24h) : num(snf?.netPct24h),
    whaleIndex: num(wi),
    orderBook: ob ?? null,
    crowd: crowd ?? null,
    fundingRateBingx: fundingBingxRate,
    fundingRateCoinglass: num(fundingCg),
    liquidations: liq ?? null,
    money: money ?? null,
    lucyVsa: vsaAll ?? null,
    lastCandleFlow15m: flow15m ?? null,
    lastCandleFlow1h: flow1h ?? null,
  };
}

type TakerNet = {
  pct: number | null;
  bars: number;
  buyUsd: number;
  sellUsd: number;
};
const msTime = (t: number) => (t < 1e12 ? t * 1000 : t);
function netOver(
  rows: { time: number; buy: number; sell: number }[] | null,
  from: number,
  to: number,
  now: number,
): TakerNet {
  let buyUsd = 0;
  let sellUsd = 0;
  let bars = 0;
  for (const r of rows ?? []) {
    const t = msTime(Number(r.time));
    if (t < from || t >= to || t + M15 > now) continue;
    buyUsd += Number(r.buy) || 0;
    sellUsd += Number(r.sell) || 0;
    bars++;
  }
  const total = buyUsd + sellUsd;
  return {
    pct:
      bars && total > 0
        ? Math.round(((buyUsd - sellUsd) / total) * 10000) / 100
        : null,
    bars,
    buyUsd,
    sellUsd,
  };
}

/** Taker net buy % of the entry 4H candle itself (its closed 15m bars, CoinGlass aggregate), spot and futures. */
export async function entryCandleTakers(
  symbol: string,
  candleAt: number,
  now: number,
): Promise<Record<string, unknown>> {
  const limit = Math.min(4500, Math.ceil((now - candleAt) / M15) + 4);
  const [spot, fut] = await Promise.all([
    withTimeout(getAggSpotTakerHistory(symbol, limit, "15m"), 20_000),
    withTimeout(
      getAggFuturesTakerHistory(symbol, limit, {
        priority: "low",
        interval: "15m",
      }),
      20_000,
    ),
  ]);
  return {
    candleAt: new Date(candleAt).toISOString(),
    spot: netOver(spot, candleAt, candleAt + H4, now),
    futures: netOver(fut, candleAt, candleAt + H4, now),
  };
}

async function closed4h(
  symbol: string,
  limit: number,
  now: number,
): Promise<C[]> {
  const rows =
    (await withTimeout(getKlines(symbol, "4h", limit), 20_000)) ?? [];
  return rows
    .map(toC)
    .filter((c) => c.time + H4 <= now)
    .sort((a, b) => a.time - b.time);
}

async function colourSeries(
  symbol: string,
  bars: number,
  now: number,
): Promise<(t: number) => string | null> {
  const [fut, spot] = await Promise.all([
    getAggFuturesVolumeByInterval(
      symbol,
      "4h",
      Math.min(4500, LUCY_LONG_BARS + bars),
      now,
      "low",
      20_000,
    ).catch(() => null),
    getAggSpotVolumeByInterval(
      symbol,
      "4h",
      Math.min(4500, LUCY_LONG_BARS + bars),
    ).catch(() => null),
  ]);
  return (t: number) => white4hColour(t, fut, spot);
}

let lastDetectedCandle = 0;
let lastTrackedSlot = 0;
let running = false;
let runningSince = 0;

/**
 * Owner 2026-12-13 «пробой у максимума»: checks the given closed 4H candles (open times, ascending) for every symbol.
 * Only `liveCandleAt` gets the live metrics; the others are a catch-up (entry_metrics.backfilled = true). Returns the
 * number of new records.
 */
const W1 = 7 * D1;
/** BingX daily candles (up to 1440), refreshed once per closed UTC day per symbol (spot detections share it). */
const dailyCache = new Map<string, { lastClosedDay: number; rows: C[] }>();
async function dailyCached(symbol: string, now: number): Promise<C[]> {
  const lastClosedDay = Math.floor(now / D1) * D1 - D1;
  const hit = dailyCache.get(symbol);
  if (hit && hit.lastClosedDay >= lastClosedDay) return hit.rows;
  const rows = (
    (await withTimeout(getKlines(symbol, "1d", SPOT_ATH_DAILY_BARS), 20_000)) ??
    []
  )
    .map(toC)
    .sort((a, b) => a.time - b.time);
  if (rows.length) dailyCache.set(symbol, { lastClosedDay, rows });
  return rows.length ? rows : (hit?.rows ?? []);
}

/** Weekly candles (Monday 00:00 UTC, as BingX / TradingView) built from daily candles; only weeks closed by `upTo`. */
function weeklyFromDaily(daily: readonly C[], upTo: number): C[] {
  const out: C[] = [];
  for (const d of daily) {
    const dow = (new Date(d.time).getUTCDay() + 6) % 7; // Monday = 0
    const ws = d.time - dow * D1;
    if (ws + W1 > upTo) break;
    const w = out.at(-1);
    if (w && w.time === ws) {
      w.high = Math.max(w.high, d.high);
      w.low = Math.min(w.low, d.low);
      w.close = d.close;
      w.volume += d.volume;
    } else
      out.push({
        time: ws,
        open: d.open,
        high: d.high,
        low: d.low,
        close: d.close,
        volume: d.volume,
      });
  }
  return out;
}

/**
 * Owner 2026-12-14 «недельный уровень»: closed 4H candle `idx` is green, touched a weekly support zone (low ≤ top) and
 * closed in it or just above it (bottom ≤ close ≤ top + 5%), and price came from above (one of the previous 6 4H
 * closes was above the zone top). Zones: computeSupportZones on the weekly candles closed before the 4H candle
 * (≥ 20 weeks), as the daily ABNeon zones. One record per symbol per 14 days. Returns the number of new records.
 */
async function detectWeeklyFor(
  symbol: string,
  cs: readonly C[],
  candleAts: number[],
  liveCandleAt: number | null,
  now: number,
  ticker: { priceChangePercent?: string; quoteVolume?: string } | undefined,
  btc: { price: number | null; change24h: number | null },
  bars: number,
): Promise<number> {
  const idxs = candleAts
    .map((at) => cs.findIndex((c) => c.time === at))
    .filter(
      (i) => i >= SPOT_WEEKLY_FROM_ABOVE_BARS && cs[i]!.close > cs[i]!.open,
    );
  if (!idxs.length) return 0;
  const dailyRows = await dailyCached(symbol, now);
  let inserted = 0;
  let colourAt: ((t: number) => string | null) | null = null;
  for (const idx of idxs) {
    const last = cs[idx]!;
    const candleAt = last.time;
    const closeAt = candleAt + H4;
    const weeks = weeklyFromDaily(dailyRows, candleAt);
    if (weeks.length < SPOT_WEEKLY_MIN_WEEKS) continue;
    const zones = computeSupportZones(weeks);
    const prevMaxClose = Math.max(
      ...cs.slice(idx - SPOT_WEEKLY_FROM_ABOVE_BARS, idx).map((c) => c.close),
    );
    const zone =
      zones
        .filter(
          (z) =>
            last.low <= z.top &&
            last.close >= z.bottom &&
            last.close <= z.top * (1 + SPOT_WEEKLY_MAX_ABOVE_TOP_PCT / 100) &&
            prevMaxClose > z.top,
        )
        .sort((a, b) => b.top - a.top)[0] ?? null;
    if (!zone) continue;
    const dup = (await db.execute(sql`
      SELECT 1 FROM spot_shadow_signals
      WHERE version = ${SPOT_WEEKLY_VERSION} AND symbol = ${symbol}
        AND candle_at > ${new Date(candleAt - SPOT_ATH_DEDUPE_DAYS * D1)} AND candle_at <> ${new Date(candleAt)}
      LIMIT 1
    `)) as unknown as { rows: unknown[] };
    if (dup.rows.length) continue;
    const live = candleAt === liveCandleAt;
    const entry = last.close;
    colourAt ??= await colourSeries(symbol, bars, now);
    const colour = colourAt(candleAt);
    const [liveMetrics, takers] = await Promise.all([
      live
        ? collectSpotMetrics(symbol, entry)
        : Promise.resolve({
            at: new Date().toISOString(),
            price: entry,
            backfilled: true,
          }),
      entryCandleTakers(symbol, candleAt, now),
    ]);
    const daily = dailyRows.filter((d) => d.time + D1 <= closeAt);
    const chg = (nDays: number) => {
      const ref =
        daily.length > nDays ? daily[daily.length - 1 - nDays]!.close : null;
      return ref ? Math.round((entry / ref - 1) * 10000) / 100 : null;
    };
    const above =
      zones
        .filter((z) => z.bottom > zone.top)
        .sort((a, b) => a.bottom - b.bottom)[0] ?? null;
    const context = {
      pattern: SPOT_WEEKLY_KEY,
      weeklyZone: zone,
      weeklyZones: zones,
      weeksOfHistory: weeks.length,
      nextWeeklyResistance: above,
      distToNextWeeklyResistancePct: above
        ? Math.round((above.bottom / entry - 1) * 10000) / 100
        : null,
      entryAboveZoneTopPct: Math.round((entry / zone.top - 1) * 10000) / 100,
      touchLowVsZoneTopPct: Math.round((last.low / zone.top - 1) * 10000) / 100,
      prev24hMaxClose: prevMaxClose,
      lucy4hColour: colour,
      candles4h: cs
        .slice(Math.max(0, idx - 29), idx + 1)
        .map((c) => ({ ...c, colour: colourAt!(c.time) })),
      change1dPct: chg(1),
      change7dPct: chg(7),
      change30dPct: chg(30),
      dailyHistoryDays: daily.length,
      ticker24hChangePct:
        live && ticker ? Number(ticker.priceChangePercent) : null,
      ticker24hQuoteVolume: live && ticker ? Number(ticker.quoteVolume) : null,
      btcPrice: live ? btc.price : null,
      btc24hChangePct: live ? btc.change24h : null,
      backfilled: !live,
    };
    const r = await db.execute(sql`
      INSERT INTO spot_shadow_signals (version, symbol, candle_at, variants, colours, entry_price, seq_low, entry_metrics, context,
        last_price, last_at, peak_price, peak_at, min_price, min_at, updated_at)
      VALUES (${SPOT_WEEKLY_VERSION}, ${symbol}, ${new Date(candleAt)}, ${sql.raw(`ARRAY['${SPOT_WEEKLY_KEY}']::text[]`)},
        ${`${colour || "?"}+`}, ${entry}, ${zone.bottom},
        ${JSON.stringify({ ...liveMetrics, entryCandleTakers: takers })}::jsonb, ${JSON.stringify(context)}::jsonb,
        ${entry}, ${new Date(closeAt)}, ${entry}, ${new Date(closeAt)}, ${entry}, ${new Date(closeAt)}, now())
      ON CONFLICT (symbol, candle_at) DO NOTHING
      RETURNING id
    `);
    if ((r as unknown as { rows?: unknown[] }).rows?.length) inserted++;
  }
  return inserted;
}

async function detectAth(
  now: number,
  candleAts: number[],
  liveCandleAt: number | null,
  btc: { price: number | null; change24h: number | null },
): Promise<number> {
  const tickers = await getFutureTickers();
  const symbols = tickers
    .map((t) => t.symbol)
    .filter((s) => s.endsWith("-USDT") && !isAnalysisBlockedSymbol(s));
  const tickerBy = new Map(tickers.map((t) => [t.symbol, t]));
  const earliest = Math.min(...candleAts);
  // neonLevelCrossing4h needs ≥ 60 4H candles up to the breakout candle.
  const bars = Math.min(1000, Math.ceil((now - earliest) / H4) + 80);
  let inserted = 0;
  await pool(symbols, CONCURRENCY, async (symbol) => {
    const cs = await closed4h(symbol, bars, now);
    // Owner 2026-12-14: the second spot detection «недельный уровень» runs on the same 4H candles.
    inserted += await detectWeeklyFor(
      symbol,
      cs,
      candleAts,
      liveCandleAt,
      now,
      tickerBy.get(symbol),
      btc,
      bars,
    ).catch((err) => {
      logger.warn(
        { err, symbol },
        "spot shadow: weekly level check failed (non-critical)",
      );
      return 0;
    });
    // Cheap first filter on the 4H candle itself: green, body ≥ 15%.
    const candidates = candleAts
      .map((at) => cs.findIndex((c) => c.time === at))
      .filter(
        (i) =>
          i >= 60 &&
          (cs[i]!.close / cs[i]!.open - 1) * 100 >= SPOT_ATH_MIN_BODY_PCT,
      );
    if (!candidates.length) return;
    const dailyRows: C[] = await dailyCached(symbol, now);
    let colourAt: ((t: number) => string | null) | null = null;
    for (const idx of candidates) {
      const last = cs[idx]!;
      const candleAt = last.time;
      const closeAt = candleAt + H4;
      const live = candleAt === liveCandleAt;
      const entry = last.close;
      const bodyPct = (last.close / last.open - 1) * 100;
      // All-time high: BingX daily candles that opened before the previous UTC day (history check identical).
      const athDays = dailyRows.filter((d) => d.time < candleAt - D1);
      if (athDays.length <= SPOT_ATH_MIN_ATH_DAYS) continue;
      let ath = athDays[0]!;
      for (const d of athDays) if (d.high > ath.high) ath = d;
      const underAthPct = (entry / ath.high - 1) * 100;
      if (underAthPct < -SPOT_ATH_MAX_UNDER_ATH_PCT) continue;
      // Daily zones as the bot sees them when this 4H candle closed; the zone must have been resistance.
      const daily = dailyRows
        .filter((d) => d.time + D1 <= closeAt)
        .slice(-SPOT_ATH_ZONE_DAYS);
      const zones = daily.length >= 30 ? computeSupportZones(daily) : [];
      const prevDay =
        [...daily].reverse().find((d) => d.time + D1 <= candleAt) ?? null;
      const prevDayClose = prevDay ? prevDay.close : null;
      const upto = cs.slice(0, idx + 1);
      const cross = neonLevelCrossing4h(upto, candleAt, zones, prevDayClose);
      if (!cross) continue;
      // One record per symbol per 14 days.
      const dup = (await db.execute(sql`
        SELECT 1 FROM spot_shadow_signals
        WHERE version = ${SPOT_ATH_VERSION} AND symbol = ${symbol}
          AND candle_at > ${new Date(candleAt - SPOT_ATH_DEDUPE_DAYS * D1)} AND candle_at <> ${new Date(candleAt)}
        LIMIT 1
      `)) as unknown as { rows: unknown[] };
      if (dup.rows.length) continue;
      colourAt ??= await colourSeries(symbol, bars, now);
      const colour = colourAt(candleAt);
      const [liveMetrics, takers] = await Promise.all([
        live
          ? collectSpotMetrics(symbol, entry)
          : Promise.resolve({
              at: new Date().toISOString(),
              price: entry,
              backfilled: true,
            }),
        entryCandleTakers(symbol, candleAt, now),
      ]);
      const metrics = { ...liveMetrics, entryCandleTakers: takers };
      const chg = (nDays: number) => {
        const ref =
          daily.length > nDays ? daily[daily.length - 1 - nDays]!.close : null;
        return ref ? Math.round((entry / ref - 1) * 10000) / 100 : null;
      };
      const t = live ? tickerBy.get(symbol) : undefined;
      const context = {
        pattern: SPOT_ATH_KEY,
        bodyPct: Math.round(bodyPct * 100) / 100,
        allTimeHigh: ath.high,
        allTimeHighDay: new Date(ath.time).toISOString(),
        underAthPct: Math.round(underAthPct * 100) / 100,
        athHistoryDays: athDays.length,
        level: cross.level,
        crossed: cross.crossed,
        nextResistance: cross.nextResistance,
        prevDayClose,
        prev4hClose: cross.prevClose,
        lucy4hColour: colour,
        stopPrice: entry * 0.7,
        take100Price: entry * 2,
        take150Price: entry * 2.5,
        candles4h: upto
          .slice(-30)
          .map((c) => ({ ...c, colour: colourAt!(c.time) })),
        zones,
        change1dPct: chg(1),
        change7dPct: chg(7),
        change30dPct: chg(30),
        dailyHistoryDays: daily.length,
        ticker24hChangePct: t ? Number(t.priceChangePercent) : null,
        ticker24hQuoteVolume: t ? Number(t.quoteVolume) : null,
        btcPrice: live ? btc.price : null,
        btc24hChangePct: live ? btc.change24h : null,
        backfilled: !live,
      };
      const r = await db.execute(sql`
        INSERT INTO spot_shadow_signals (version, symbol, candle_at, variants, colours, entry_price, seq_low, entry_metrics, context,
          last_price, last_at, peak_price, peak_at, min_price, min_at, updated_at)
        VALUES (${SPOT_ATH_VERSION}, ${symbol}, ${new Date(candleAt)}, ${sql.raw(`ARRAY['${SPOT_ATH_KEY}']::text[]`)},
          ${`${colour || "?"}+`}, ${entry}, ${null},
          ${JSON.stringify(metrics)}::jsonb, ${JSON.stringify(context)}::jsonb,
          ${entry}, ${new Date(closeAt)}, ${entry}, ${new Date(closeAt)}, ${entry}, ${new Date(closeAt)}, now())
        ON CONFLICT (symbol, candle_at) DO NOTHING
        RETURNING id
      `);
      if ((r as unknown as { rows?: unknown[] }).rows?.length) inserted++;
    }
  });
  return inserted;
}

const UP = [10, 20, 30, 50, 100, 200, 500, 1000];
const DOWN = [10, 15, 20, 25, 30, 50];

type Exit = { pct: number; at: number | null; how: string; open?: boolean };

/** Outcome of one record from the 4H candles after its entry candle (deterministic, recomputed each time). */
export function spotShadowOutcome(
  entry: number,
  seqLow: number | null,
  after: readonly C[],
  colourAt: (t: number) => string | null,
  /** Open time of the entry 4H candle — needed for the 14-day exits of «пробой у максимума». */
  candleAt?: number,
): {
  last: C | null;
  peak: { price: number; at: number };
  min: { price: number; at: number };
  minBeforePeak: number;
  firsts: Record<string, number | null>;
  exits: Record<string, Exit>;
} {
  const last = after.at(-1) ?? null;
  let peak = { price: entry, at: after[0]?.time ?? 0 };
  let min = { price: entry, at: after[0]?.time ?? 0 };
  let minBeforePeak = entry;
  let runMin = entry;
  const firsts: Record<string, number | null> = {};
  for (const u of UP) firsts[`up${u}`] = null;
  for (const d of DOWN) firsts[`down${d}`] = null;
  for (const c of after) {
    runMin = Math.min(runMin, c.low);
    if (c.high > peak.price) {
      peak = { price: c.high, at: c.time };
      minBeforePeak = runMin;
    }
    if (c.low < min.price) min = { price: c.low, at: c.time };
    for (const u of UP)
      if (firsts[`up${u}`] == null && c.high >= entry * (1 + u / 100))
        firsts[`up${u}`] = c.time;
    for (const d of DOWN)
      if (firsts[`down${d}`] == null && c.low <= entry * (1 - d / 100))
        firsts[`down${d}`] = c.time;
  }
  const pct = (p: number) => Math.round((p / entry - 1) * 10000) / 100;
  const openExit = (): Exit => ({
    pct: last ? pct(last.close) : 0,
    at: null,
    how: "open",
    open: true,
  });
  const redExit = (
    want: (c: string | null) => boolean,
    minPct: number,
    stop: number | null,
  ): Exit => {
    let sl = stop;
    for (const c of after) {
      if (sl != null && c.low <= sl)
        return {
          pct: pct(Math.min(sl, c.open)),
          at: c.time,
          how: sl >= entry ? "be" : "stop",
        };
      if (sl != null && c.high >= entry * 1.1) sl = Math.max(sl, entry);
      if (
        c.close < c.open &&
        want(colourAt(c.time)) &&
        c.close >= entry * (1 + minPct / 100)
      )
        return { pct: pct(c.close), at: c.time, how: "candle" };
    }
    return openExit();
  };
  const tpsl = (tp: number, sl: number): Exit => {
    for (const c of after) {
      if (c.low <= entry * (1 - sl / 100))
        return { pct: -sl, at: c.time, how: "stop" };
      if (c.high >= entry * (1 + tp / 100))
        return { pct: tp, at: c.time, how: "take" };
    }
    return openExit();
  };
  const trail = (act: number, gap: number, sl: number): Exit => {
    let stop = entry * (1 - sl / 100);
    let pk = 0;
    for (const c of after) {
      if (c.low <= stop)
        return {
          pct: pct(Math.min(stop, c.open)),
          at: c.time,
          how: pk >= act ? "trail" : stop >= entry ? "be" : "stop",
        };
      const hp = (c.high / entry - 1) * 100;
      pk = Math.max(pk, hp);
      if (hp >= 10) stop = Math.max(stop, entry);
      if (pk >= act) stop = Math.max(stop, entry * (1 + (pk - gap) / 100));
    }
    return openExit();
  };
  // Owner 2026-12-13 («пробой у максимума»): stop −sl% / take +tp% within `days` after the entry, else the close of
  // the last 4H candle of the window. Stop first when both are inside one candle (as in the history run).
  const tpslWindow = (tp: number, sl: number, days: number): Exit => {
    if (candleAt == null) return openExit();
    const endAt = candleAt + H4 + days * D1;
    let lastIn: C | null = null;
    for (const c of after) {
      if (c.time >= endAt) break;
      lastIn = c;
      if (c.low <= entry * (1 - sl / 100))
        return { pct: -sl, at: c.time, how: "stop" };
      if (c.high >= entry * (1 + tp / 100))
        return { pct: tp, at: c.time, how: "take" };
    }
    if (lastIn && lastIn.time + H4 >= endAt)
      return { pct: pct(lastIn.close), at: lastIn.time, how: "time" };
    return openExit();
  };
  // Owner 2026-12-25 (spot review, records 06–25.12): stop −sl%, trailing from +act% at gap p.p. below the peak, no
  // early B.U., within `days`, else the close of the last 4H candle of the window. Best of the exits checked
  // (+3.25 % per record; with the 3-day filter +5.63 % vs random entries +1.06 %).
  const trailWindow = (
    sl: number,
    act: number,
    gap: number,
    days: number,
  ): Exit => {
    if (candleAt == null) return openExit();
    const endAt = candleAt + H4 + days * D1;
    let stop = entry * (1 - sl / 100);
    let pk = 0;
    let lastIn: C | null = null;
    for (const c of after) {
      if (c.time >= endAt) break;
      lastIn = c;
      if (c.low <= stop)
        return {
          pct: pct(Math.min(stop, c.open)),
          at: c.time,
          how: pk >= act ? "trail" : "stop",
        };
      pk = Math.max(pk, (c.high / entry - 1) * 100);
      if (pk >= act) stop = Math.max(stop, entry * (1 + (pk - gap) / 100));
    }
    if (lastIn && lastIn.time + H4 >= endAt)
      return { pct: pct(lastIn.close), at: lastIn.time, how: "time" };
    return openExit();
  };
  const isBright = (c: string | null) => c != null && BRIGHT.has(c);
  const exits: Record<string, Exit> = {
    hold: openExit(),
    redBright10_noStop: redExit(isBright, 10, null),
    redWhite20_noStop: redExit((c) => c === "W", 20, null),
    redBright10_seqLowStop: redExit(
      isBright,
      10,
      seqLow != null && seqLow < entry ? seqLow * 0.99 : null,
    ),
    redBright10_stop15: redExit(isBright, 10, entry * 0.85),
    tp15_sl10: tpsl(15, 10),
    tp20_sl10: tpsl(20, 10),
    trail50_30_sl15: trail(50, 30, 15),
    tp100_sl30_14d: tpslWindow(100, 30, SPOT_ATH_EXIT_DAYS),
    tp150_sl30_14d: tpslWindow(150, 30, SPOT_ATH_EXIT_DAYS),
    trail20_10_sl30_14d: trailWindow(30, 20, 10, SPOT_ATH_EXIT_DAYS),
  };
  return { last, peak, min, minBeforePeak, firsts, exits };
}

async function track(
  now: number,
  slotAt: number,
): Promise<{ updated: number; snapshots: number }> {
  const open = (await db.execute(sql`
    SELECT id, symbol, candle_at, entry_price, seq_low, (entry_metrics ? 'entryCandleTakers') AS has_takers,
      (context ? 'ret3dPct') AS has_ret3d
    FROM spot_shadow_signals WHERE status = 'open'
      -- Owner 2026-12-25: the 4H VSA-sequence records (stopped 13.12, all past 14 days, worse than random entries) are
      -- no longer followed; their rows stay as history.
      AND version <> ${SPOT_SHADOW_VERSION}
  `)) as unknown as {
    rows: {
      id: number;
      symbol: string;
      candle_at: string | Date;
      entry_price: number;
      seq_low: number | null;
      has_takers: boolean | null;
      has_ret3d: boolean | null;
    }[];
  };
  const bySymbol = new Map<string, typeof open.rows>();
  for (const r of open.rows) {
    const list = bySymbol.get(r.symbol) ?? [];
    list.push(r);
    bySymbol.set(r.symbol, list);
  }
  const snapDone = (await db.execute(
    sql`SELECT symbol FROM spot_shadow_snapshots WHERE slot_at = ${new Date(slotAt)}`,
  )) as unknown as {
    rows: { symbol: string }[];
  };
  const haveSnap = new Set(snapDone.rows.map((r) => r.symbol));
  let updated = 0;
  let snapshots = 0;
  await pool([...bySymbol.entries()], CONCURRENCY, async ([symbol, rows]) => {
    const earliest = Math.min(
      ...rows.map((r) => new Date(r.candle_at).getTime()),
    );
    const bars = Math.min(1000, Math.ceil((now - earliest) / H4) + 24); // + 3 days before the entry for ret3d
    const cs = await closed4h(symbol, bars, now);
    if (!cs.length) return;
    const colourAt = await colourSeries(symbol, bars, now);
    for (const r of rows) {
      const candleAt = new Date(r.candle_at).getTime();
      const end = candleAt + SPOT_SHADOW_TRACK_DAYS * D1;
      const after = cs.filter((c) => c.time > candleAt && c.time < end);
      const o = spotShadowOutcome(
        Number(r.entry_price),
        r.seq_low == null ? null : Number(r.seq_low),
        after,
        colourAt,
        candleAt,
      );
      const done = now >= end;
      await db.execute(sql`
        UPDATE spot_shadow_signals SET
          last_price = COALESCE(${o.last?.close ?? null}, last_price), last_at = COALESCE(${o.last ? new Date(o.last.time + H4) : null}, last_at),
          peak_price = ${o.peak.price}, peak_at = COALESCE(${o.peak.at ? new Date(o.peak.at) : null}, peak_at),
          min_price = ${o.min.price}, min_at = COALESCE(${o.min.at ? new Date(o.min.at) : null}, min_at),
          min_before_peak = ${o.minBeforePeak},
          firsts = ${JSON.stringify(o.firsts)}::jsonb, exits = ${JSON.stringify(o.exits)}::jsonb,
          status = ${done ? "done" : "open"}, done_at = ${done ? new Date() : null}, updated_at = now()
        WHERE id = ${r.id}
      `);
      updated++;
      if (!r.has_ret3d) {
        // Owner 2026-12-25: «don't buy after the run-up» — growth over the 3 days (18 4H candles) before the entry close.
        const i = cs.findIndex((c) => c.time === candleAt);
        if (i >= 18) {
          const ret3dPct =
            Math.round((cs[i]!.close / cs[i - 18]!.close - 1) * 10000) / 100;
          await db.execute(sql`
            UPDATE spot_shadow_signals
            SET context = COALESCE(context, '{}'::jsonb) || jsonb_build_object('ret3dPct', ${ret3dPct}::float8, 'filter3dPass', ${ret3dPct < SPOT_FILTER_3D_MAX_PCT}::boolean)
            WHERE id = ${r.id}
          `);
        }
      }
      if (!r.has_takers) {
        const takers = await entryCandleTakers(symbol, candleAt, now);
        await db.execute(sql`
          UPDATE spot_shadow_signals
          SET entry_metrics = COALESCE(entry_metrics, '{}'::jsonb) || jsonb_build_object('entryCandleTakers', ${JSON.stringify(takers)}::jsonb)
          WHERE id = ${r.id}
        `);
      }
    }
    if (!haveSnap.has(symbol)) {
      const price = cs.at(-1)!.close;
      const metrics = {
        ...(await collectSpotMetrics(symbol, price, false)),
        lucy4hLastCandles: cs.slice(-3).map((c) => ({
          time: c.time,
          open: c.open,
          high: c.high,
          low: c.low,
          close: c.close,
          colour: colourAt(c.time),
        })),
      };
      await db.execute(sql`
        INSERT INTO spot_shadow_snapshots (symbol, slot_at, price, metrics)
        VALUES (${symbol}, ${new Date(slotAt)}, ${price}, ${JSON.stringify(metrics)}::jsonb)
        ON CONFLICT (symbol, slot_at) DO NOTHING
      `);
      snapshots++;
    }
  });
  return { updated, snapshots };
}

async function markerDone(name: string): Promise<boolean> {
  const r = (await db.execute(
    sql`SELECT 1 FROM neon_recalc_markers WHERE name = ${name}`,
  )) as unknown as { rows: unknown[] };
  return r.rows.length > 0;
}

/** Called every few minutes; does work once per 4H close. Never throws. */
export async function runSpotShadowCycle(): Promise<void> {
  if (running && Date.now() - runningSince < CYCLE_STALE_MS) return;
  running = true;
  runningSince = Date.now();
  try {
    await ensureSpotShadowSchema();
    await db.execute(
      sql`CREATE TABLE IF NOT EXISTS neon_recalc_markers (name text PRIMARY KEY, applied_at timestamptz NOT NULL DEFAULT now())`,
    );
    const now = Date.now();
    const candleAt = Math.floor(now / H4) * H4 - H4; // last closed 4H candle (open time)
    if (now - (candleAt + H4) < DETECT_DELAY_MS) return;
    if (lastDetectedCandle !== candleAt) {
      const pending: number[] = [];
      // Owner 2026-12-13: only «пробой у максимума» writes new records (own markers `spot_ath:<candle ISO>`).
      for (
        let at = Math.max(
          SPOT_ATH_START,
          candleAt - (CATCHUP_MAX_CANDLES - 1) * H4,
        );
        at <= candleAt;
        at += H4
      ) {
        if (!(await markerDone(`spot_ath:${new Date(at).toISOString()}`)))
          pending.push(at);
      }
      if (pending.length) {
        const tickers: Awaited<ReturnType<typeof getFutureTickers>> =
          await getFutureTickers().catch(() => []);
        const b = tickers.find((t) => t.symbol === "BTC-USDT");
        // Live metrics only while the close is fresh (within the first 4 hours).
        const liveAt =
          pending.includes(candleAt) && now - (candleAt + H4) < H4
            ? candleAt
            : null;
        const n = await detectAth(now, pending, liveAt, {
          price: b ? Number(b.lastPrice) : null,
          change24h: b ? Number(b.priceChangePercent) : null,
        });
        for (const at of pending) {
          await db.execute(
            sql`INSERT INTO neon_recalc_markers (name) VALUES (${`spot_ath:${new Date(at).toISOString()}`}) ON CONFLICT (name) DO NOTHING`,
          );
        }
        logger.info(
          {
            candles: pending.map((at) => new Date(at).toISOString()),
            live: liveAt != null,
            inserted: n,
          },
          "spot shadow: «пробой у максимума» + «недельный уровень» detection done",
        );
      }
      lastDetectedCandle = candleAt;
    }
    const slotAt = candleAt + H4;
    if (lastTrackedSlot !== slotAt) {
      const r = await track(Date.now(), slotAt);
      lastTrackedSlot = slotAt;
      logger.info(
        { slotAt: new Date(slotAt).toISOString(), ...r },
        "spot shadow: tracking done",
      );
    }
  } catch (err) {
    logger.warn({ err }, "spot shadow cycle failed (non-critical)");
  } finally {
    running = false;
  }
}
