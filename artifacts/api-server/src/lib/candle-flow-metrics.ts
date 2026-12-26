import { sql } from "drizzle-orm";
import { db } from "@workspace/db";
import { getKlinesRange } from "./bingx.js";
import { getAggFuturesTakerHistory } from "./coinglass_taker.js";
import { getAggSpotTakerHistory } from "./coinglass_spot_taker.js";
import { getAggLiqHistory } from "./coinglass_liquidation.js";
import { lucyColour, LUCY_LONG_BARS } from "./abneon-volume-gate.js";
import { logger } from "./logger.js";

/**
 * Owner 2026-11-30: «who was buying in that candle» — observation only, never a filter. Shared by Stealth (who
 * broke the level, did the seller stay, was there accumulation before) and Impulse Buy (signals on red candles:
 * how much buying was there). Per candle: shape (body, wicks, close location), Lucy's VSA total volume
 * (aggregated futures + spot USD, CoinGlass), its colour and ratio to the 120-bar mean, absorption (volume per
 * 1% of range vs its 120-bar mean), taker buy share (all / futures / spot), spot share of volume, long / short
 * liquidations and their share of the volume. Stored in stealth_abneon_shadow_evaluations (write-only log
 * table, no schema change) under detection_method `<pattern>_flow`.
 */

export type FlowInterval = "15m" | "1h" | "4h";
const BAR_MS: Record<FlowInterval, number> = {
  "15m": 15 * 60_000,
  "1h": 60 * 60_000,
  "4h": 4 * 60 * 60_000,
};

function r2(v: number | null | undefined): number | null {
  return v == null || !Number.isFinite(v) ? null : Math.round(v * 100) / 100;
}

export async function computeCandleFlow(input: {
  symbol: string;
  interval: FlowInterval;
  candles: { label: string; time: number }[];
  /** Only the last N candles are kept in the output (the summary still covers all). */
  keepLast?: number;
}): Promise<Record<string, unknown>> {
  const bar = BAR_MS[input.interval];
  const times = input.candles.map((c) => c.time);
  const first = Math.min(...times);
  const last = Math.max(...times);
  const limit = Math.round((Date.now() - first) / bar) + LUCY_LONG_BARS + 4;
  const [fut, spot, liq, kl] = await Promise.all([
    getAggFuturesTakerHistory(input.symbol, limit, {
      priority: "low",
      timeoutMs: 20_000,
      interval: input.interval,
    }).catch(() => null),
    getAggSpotTakerHistory(input.symbol, limit, input.interval).catch(
      () => null,
    ),
    getAggLiqHistory(
      input.symbol,
      input.interval,
      Math.min(500, Math.round((Date.now() - first) / bar) + 4),
    ).catch(() => null),
    getKlinesRange(
      input.symbol,
      input.interval,
      first - LUCY_LONG_BARS * bar,
      last + bar,
    ).catch(() => null),
  ]);
  const ms = (t: number) => (t < 1e12 ? t * 1000 : t);
  const futMap = new Map((fut ?? []).map((r) => [ms(r.time), r]));
  const spotMap = new Map((spot ?? []).map((r) => [ms(r.time), r]));
  const liqMap = new Map((liq ?? []).map((r) => [r.time, r]));
  const kMap = new Map(
    (kl ?? []).map((k) => [
      Number(k.time),
      {
        open: Number(k.open),
        high: Number(k.high),
        low: Number(k.low),
        close: Number(k.close),
      },
    ]),
  );
  const total = (t: number): number | null => {
    const f = futMap.get(t);
    if (!f) return null;
    const s = spotMap.get(t);
    return f.buy + f.sell + (s ? s.buy + s.sell : 0);
  };
  const out = input.candles.map(({ label, time: t }) => {
    const c = kMap.get(t);
    const range = c ? c.high - c.low : 0;
    const shape =
      c && c.open > 0 && range >= 0
        ? {
            open: c.open,
            high: c.high,
            low: c.low,
            close: c.close,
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
            closeLocationPct:
              range > 0 ? r2(((c.close - c.low) / range) * 100) : null,
          }
        : null;
    const series: number[] = [];
    for (let k = LUCY_LONG_BARS - 1; k >= 0; k--) {
      const v = total(t - k * bar);
      if (v == null) {
        series.length = 0;
        break;
      }
      series.push(v);
    }
    const tot = total(t);
    const mean = series.length
      ? series.reduce((a, b) => a + b, 0) / series.length
      : null;
    let absorption: number | null = null;
    if (tot != null && shape?.rangePct && shape.rangePct > 0) {
      const per: number[] = [];
      for (let k = LUCY_LONG_BARS - 1; k >= 0; k--) {
        const cc = kMap.get(t - k * bar);
        const v = total(t - k * bar);
        if (cc && v != null && cc.open > 0 && cc.high > cc.low)
          per.push(v / (((cc.high - cc.low) / cc.open) * 100));
      }
      const pm =
        per.length >= 3 ? per.reduce((a, b) => a + b, 0) / per.length : null;
      if (pm) absorption = tot / shape.rangePct / pm;
    }
    const f = futMap.get(t);
    const s = spotMap.get(t);
    const buy = (f?.buy ?? 0) + (s?.buy ?? 0);
    const sell = (f?.sell ?? 0) + (s?.sell ?? 0);
    const l = liqMap.get(t);
    return {
      candle: label,
      time: new Date(t).toISOString(),
      ...(shape ?? {}),
      volumeUsd: tot != null ? Math.round(tot) : null,
      lucyColour:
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
      liqShortToVolumePct: l && tot ? r2((l.shortUsd / tot) * 100) : null,
    };
  });
  // Summary over all requested candles (e.g. 72 hours before a breakout): non-grey Lucy bars, colour counts,
  // overall taker buy share and spot share.
  const colours: Record<string, number> = {};
  let nonGrey = 0;
  let buyAll = 0;
  let sellAll = 0;
  let spotAll = 0;
  let volAll = 0;
  for (const c of out) {
    if (c.lucyColour) {
      colours[c.lucyColour] = (colours[c.lucyColour] ?? 0) + 1;
      if (c.lucyColour !== "N") nonGrey++;
    }
  }
  for (const { time: t } of input.candles) {
    const f = futMap.get(t);
    const sp = spotMap.get(t);
    buyAll += (f?.buy ?? 0) + (sp?.buy ?? 0);
    sellAll += (f?.sell ?? 0) + (sp?.sell ?? 0);
    spotAll += (sp?.buy ?? 0) + (sp?.sell ?? 0);
    volAll += total(t) ?? 0;
  }
  return {
    interval: input.interval,
    // A failed / rate-limited request can come back as an empty list, not null: a requested candle that is absent
    // from a source counts as missing too.
    dataMissing: [
      (!fut || input.candles.some((c) => !futMap.has(c.time))) &&
        "futures_taker",
      !spot && "spot_taker",
      !liq && "liquidations",
      (!kl || input.candles.some((c) => !kMap.has(c.time))) && "candles",
    ].filter(Boolean),
    summary: {
      bars: out.length,
      nonGreyBars: nonGrey,
      colourCounts: colours,
      takerBuySharePct:
        buyAll + sellAll > 0 ? r2((buyAll / (buyAll + sellAll)) * 100) : null,
      spotSharePct: volAll > 0 ? r2((spotAll / volAll) * 100) : null,
    },
    candles: input.keepLast != null ? out.slice(-input.keepLast) : out,
  };
}

const done = new Set<string>();

/**
 * Once per key, in the background (never delays a decision): waits until `readAt` (the last candle settled on
 * CoinGlass), computes the windows and writes one log row.
 */
export function scheduleCandleFlowLog(input: {
  pattern: "stealth_breakout" | "impulse_buy" | "neon_support_bounce";
  key: string;
  symbol: string;
  verdict: string;
  readAt: number;
  windows: {
    name: string;
    interval: FlowInterval;
    candles: { label: string; time: number }[];
    keepLast?: number;
  }[];
  context?: Record<string, unknown>;
}): void {
  const dedup = `${input.pattern}:${input.key}`;
  if (done.has(dedup)) return;
  done.add(dedup);
  if (done.size > 20_000) done.clear();
  void (async () => {
    const wait = Math.max(0, input.readAt - Date.now());
    if (wait > 0) await new Promise((r) => setTimeout(r, wait));
    const windows: Record<string, unknown> = {};
    for (const w of input.windows) {
      windows[w.name] = await computeCandleFlow({
        symbol: input.symbol,
        interval: w.interval,
        candles: w.candles,
        keepLast: w.keepLast,
      });
    }
    const metrics = {
      v: 1,
      computedAt: new Date().toISOString(),
      verdict: input.verdict,
      ...(input.context ?? {}),
      windows,
    };
    await db.execute(sql`
      INSERT INTO stealth_abneon_shadow_evaluations
        (symbol, detection_method, candidate_key, observed_at, status, reason, metrics)
      VALUES (${input.symbol}, ${`${input.pattern}_flow`}, ${input.key}, now(), 'observed', ${input.verdict.slice(0, 500)},
        ${JSON.stringify(metrics)}::jsonb)`);
  })().catch((err) =>
    logger.warn(
      { err, pattern: input.pattern, symbol: input.symbol },
      "Candle flow log failed",
    ),
  );
}

const lastCandleCache = new Map<string, Record<string, unknown>>();

/**
 * Owner 2026-11-30: snapshots carry «who traded» in the last settled candle of each interval (closed ≥ 6 min
 * ago, CoinGlass settles a bar for a few minutes). Cached per symbol / interval / candle: computed once.
 */
export async function lastSettledCandleFlow(
  symbol: string,
  interval: "15m" | "1h",
  nowMs = Date.now(),
): Promise<Record<string, unknown> | null> {
  const bar = BAR_MS[interval];
  const t = Math.floor((nowMs - 6 * 60_000) / bar) * bar - bar;
  const key = `${symbol}|${interval}|${t}`;
  const hit = lastCandleCache.get(key);
  if (hit) return hit;
  const flow = await computeCandleFlow({
    symbol,
    interval,
    candles: [{ label: "last_settled", time: t }],
  }).catch(() => null);
  if (!flow) return null;
  const candle = (flow.candles as Record<string, unknown>[])[0] ?? null;
  const value = { ...(candle ?? {}), dataMissing: flow.dataMissing };
  // Incomplete results are not cached: the next snapshot (10 min later) computes the same candle again.
  if ((flow.dataMissing as unknown[]).length === 0) {
    if (lastCandleCache.size > 5_000) lastCandleCache.clear();
    lastCandleCache.set(key, value);
  }
  return value;
}
