/**
 * IB test detection (owner 2026-12-08) — shadow only: never Telegram, never the trading bot, never tracked_signals.
 *
 * Rule: three green 30m candles in a row, Lucy's VSA colour of all three bright (O / M / W, the last one may be any of
 * them), body of the last ≥2% and ≤5%. Same volume and colours as the live IB (loadIbSeqVolumes, 30m = paired 15m).
 * Own cooldown: one record per coin per 72 h (in this table). The live IB (1h and 30m with a white last candle) is not
 * touched: it fires as usual; a live IB of the same coin within 12 h after the test entry is linked to the record.
 *
 * Backtest 08.11–08.12 (analysis/ib-variants-2026-12-08): 118 signals, 100 closed, 32% good, 43% stops, mean +1.93%
 * per trade, enters on average 44 min before the live 1h IB; max drawdown 56% at $100 per trade (live 1h: 28%).
 *
 * Every record keeps the full entry metrics (collectSpotMetrics: OI, takers, CVD, SNF, WI, order book, crowd, FR,
 * liquidations, money, Lucy's VSA on all TFs) plus the takers of the 30m entry candle itself, and is followed on 30m
 * BingX candles with the IB exits (impulse_runner_v1): stop −10%; at +10% 50% fixed and the runner's stop to B/E;
 * trailing from +20% at 20 pp below the peak; 5 days at most. Raised stops act from the next candle; inside one
 * candle the stop is checked before the target.
 */
import { db } from "@workspace/db";
import { sql } from "drizzle-orm";
import { logger } from "./logger.js";
import { getKlinesRange } from "./bingx.js";
import { getAggFuturesTakerHistory } from "./coinglass_taker.js";
import { getAggSpotTakerHistory } from "./coinglass_spot_taker.js";
import { lucyColour, LUCY_LONG_BARS } from "./abneon-volume-gate.js";
import { collectSpotMetrics } from "./spot-shadow.js";
import { IB_SEQ_BRIGHT, IB_SEQ30_MAX_LAST_BODY_PCT, IB_SEQ_MIN_LAST_BODY_PCT, loadIbSeqVolumes, type IbSeqCandle } from "./ib-vsa-seq.js";

export const IB_SHADOW_VERSION = "ib_seq30_any_last:test_v1";
export const IB_SHADOW_LABEL = "Тестовая детекция · 30м · 3 яркие, последняя любая";
const M30 = 30 * 60_000;
const M15 = 15 * 60_000;
const COOLDOWN_MS = 72 * 3_600_000;
const TRACK_MS = 5 * 24 * 3_600_000;
const LIVE_LINK_MS = 12 * 3_600_000;

let schemaReady = false;
export async function ensureIbShadowSchema(): Promise<void> {
  if (schemaReady) return;
  await db.execute(sql`
    CREATE TABLE IF NOT EXISTS ib_shadow_signals (
      id                 serial PRIMARY KEY,
      version            text NOT NULL,
      symbol             text NOT NULL,
      candle_at          timestamptz NOT NULL,
      detected_at        timestamptz NOT NULL DEFAULT now(),
      colours            text,
      bodies             jsonb,
      entry_price        double precision NOT NULL,
      live_same_candle   boolean NOT NULL DEFAULT false,
      entry_metrics      jsonb,
      decision           jsonb,
      status             text NOT NULL DEFAULT 'open',
      outcome            text,
      pnl_pct            double precision,
      good               boolean,
      peak_pct           double precision,
      peak_at            timestamptz,
      min_before_peak_pct double precision,
      core_at            timestamptz,
      exit_price         double precision,
      exit_at            timestamptz,
      last_price         double precision,
      live_signal_id     integer,
      live_detected_at   timestamptz,
      live_entry_price   double precision,
      live_source        text,
      updated_at         timestamptz,
      UNIQUE (symbol, candle_at)
    )
  `);
  await db.execute(sql`CREATE INDEX IF NOT EXISTS ib_shadow_signals_status_idx ON ib_shadow_signals (status, candle_at DESC)`);
  schemaReady = true;
}

export type IbShadowDecision = {
  pass: boolean;
  reason: "ok" | "volume_unavailable" | "not_all_bright" | "last_body_gt_5pct" | "price_not_qualified";
  colours: string[] | null;
  bodiesPct: number[];
};

/** Pure: last three closed 30m candles (ascending) + total USD volume by candle open. */
export function evaluateIbShadow(candles: readonly IbSeqCandle[], volByTime: ReadonlyMap<number, number> | null): IbShadowDecision {
  const last3 = candles.slice(-3);
  const bodiesPct = last3.map((c) => Math.round((c.close / c.open - 1) * 10_000) / 100);
  if (last3.length < 3 || !last3.every((c) => c.open > 0 && c.close > c.open) || bodiesPct[2]! < IB_SEQ_MIN_LAST_BODY_PCT) {
    return { pass: false, reason: "price_not_qualified", colours: null, bodiesPct };
  }
  if (!volByTime) return { pass: false, reason: "volume_unavailable", colours: null, bodiesPct };
  const lastTime = last3[2]!.time;
  const series: number[] = [];
  for (let k = LUCY_LONG_BARS + 1; k >= 0; k--) {
    const v = volByTime.get(lastTime - k * M30);
    if (!(v != null && v > 0)) return { pass: false, reason: "volume_unavailable", colours: null, bodiesPct };
    series.push(v);
  }
  const n = series.length;
  const colours = [n - 3, n - 2, n - 1].map((j) => lucyColour(series, j));
  if (!colours.every((c) => IB_SEQ_BRIGHT.has(c))) return { pass: false, reason: "not_all_bright", colours, bodiesPct };
  if (bodiesPct[2]! > IB_SEQ30_MAX_LAST_BODY_PCT) return { pass: false, reason: "last_body_gt_5pct", colours, bodiesPct };
  return { pass: true, reason: "ok", colours, bodiesPct };
}

function withTimeout<T>(p: Promise<T>, ms = 20_000): Promise<T | null> {
  return Promise.race([p.catch(() => null), new Promise<null>((r) => setTimeout(() => r(null), ms))]);
}

/** Taker net buy % of the 30m entry candle itself (its two closed 15m bars), futures and spot. */
async function entryCandleTakers30m(symbol: string, candleAt: number, now: number): Promise<Record<string, unknown>> {
  const ms = (t: number) => (t < 1e12 ? t * 1000 : t);
  const net = (rows: { time: number; buy: number; sell: number }[] | null) => {
    let buy = 0;
    let sell = 0;
    let bars = 0;
    for (const r of rows ?? []) {
      const t = ms(Number(r.time));
      if (t < candleAt || t >= candleAt + M30 || t + M15 > now) continue;
      buy += Number(r.buy) || 0;
      sell += Number(r.sell) || 0;
      bars++;
    }
    const tot = buy + sell;
    return { pct: bars && tot > 0 ? Math.round(((buy - sell) / tot) * 10_000) / 100 : null, bars, buyUsd: buy, sellUsd: sell };
  };
  const [fut, spot] = await Promise.all([
    withTimeout(getAggFuturesTakerHistory(symbol, 8, { priority: "low", interval: "15m" })),
    withTimeout(getAggSpotTakerHistory(symbol, 8, "15m")),
  ]);
  return { candleAt: new Date(candleAt).toISOString(), futures: net(fut), spot: net(spot) };
}

/**
 * Called by the live 30m IB cycle for every coin whose last three 30m candles passed the price pre-check.
 * `vol` = the volumes the live path already loaded (null → loaded here). Never throws.
 */
export async function recordIbShadow(input: {
  symbol: string;
  candles: readonly IbSeqCandle[];
  vol: Map<number, number> | null;
  liveFired: boolean;
  price: number;
  liveDecision: Record<string, unknown> | null;
}): Promise<void> {
  try {
    await ensureIbShadowSchema();
    const last = input.candles[input.candles.length - 1];
    if (!last) return;
    const recent = (await db.execute(sql`
      SELECT 1 FROM ib_shadow_signals WHERE symbol = ${input.symbol} AND candle_at > ${new Date(last.time - COOLDOWN_MS)} LIMIT 1
    `)) as unknown as { rows: unknown[] };
    if (recent.rows.length) return;
    const vol = input.vol ?? (await loadIbSeqVolumes(input.symbol, "30m").catch(() => null));
    const d = evaluateIbShadow(input.candles, vol);
    if (!d.pass) return;
    const now = Date.now();
    const [metrics, takers] = await Promise.all([
      withTimeout(collectSpotMetrics(input.symbol, input.price), 60_000),
      entryCandleTakers30m(input.symbol, last.time, now),
    ]);
    const entryMetrics = { ...(metrics ?? { at: new Date(now).toISOString(), metricsUnavailable: true }), entryCandleTakers30m: takers };
    const decision = {
      version: IB_SHADOW_VERSION,
      candles: input.candles.slice(-3).map((c) => ({ ...c, time: new Date(c.time).toISOString() })),
      colours: d.colours,
      bodiesPct: d.bodiesPct,
      liveDecision: input.liveDecision,
    };
    await db.execute(sql`
      INSERT INTO ib_shadow_signals (version, symbol, candle_at, colours, bodies, entry_price, live_same_candle, entry_metrics, decision,
        peak_pct, last_price, updated_at)
      VALUES (${IB_SHADOW_VERSION}, ${input.symbol}, ${new Date(last.time)}, ${(d.colours ?? []).join("/")}, ${JSON.stringify(d.bodiesPct)}::jsonb,
        ${input.price}, ${input.liveFired}, ${JSON.stringify(entryMetrics)}::jsonb, ${JSON.stringify(decision)}::jsonb,
        0, ${input.price}, now())
      ON CONFLICT (symbol, candle_at) DO NOTHING
    `);
    logger.info({ symbol: input.symbol, candleAt: new Date(last.time).toISOString(), colours: d.colours }, "ib shadow: test detection recorded");
  } catch (err) {
    logger.warn({ err, symbol: input.symbol }, "ib shadow: record failed (non-critical)");
  }
}

export type IbShadowBar = { time: number; high: number; low: number; close: number };
export type IbShadowResult = {
  status: "open" | "done";
  outcome: string | null;
  pnlPct: number | null;
  good: boolean | null;
  peakPct: number;
  peakAt: number | null;
  minBeforePeakPct: number;
  coreAt: number | null;
  exitPrice: number | null;
  exitAt: number | null;
  lastPrice: number | null;
};

/**
 * Pure: IB exits (impulse_runner_v1) on closed 30m bars after the entry candle. `entryAt` = entry candle close.
 * Stop −10%; +10% → 50% fixed (+5 pp of the position) and the runner's stop to B/E from the next bar; the runner
 * trails from a +20% peak at 20 pp below it (from the next bar); 5 days → closes at the last bar's close.
 */
export function simulateIbRunner(entry: number, entryAt: number, bars: readonly IbShadowBar[], now = Date.now()): IbShadowResult {
  const pct = (p: number) => (p / entry - 1) * 100;
  const r2 = (v: number) => Math.round(v * 100) / 100;
  let core = false;
  let coreAt: number | null = null;
  let runnerStop: number | null = null;
  let peakPct = 0;
  let peakAt: number | null = null;
  let minPct = 0;
  let minBeforePeak = 0;
  let lastPrice: number | null = null;
  const done = (outcome: string, exitPrice: number, exitAt: number, pnl: number, good: boolean): IbShadowResult => ({
    status: "done",
    outcome,
    pnlPct: r2(pnl),
    good,
    peakPct: r2(peakPct),
    peakAt,
    minBeforePeakPct: r2(minBeforePeak),
    coreAt,
    exitPrice,
    exitAt,
    lastPrice: exitPrice,
  });
  for (const b of bars) {
    if (b.time < entryAt) continue;
    const close = b.time + M30;
    if (close > now) break;
    lastPrice = b.close;
    if (!core) {
      if (b.low <= entry * 0.9) return done("стоп −10%", entry * 0.9, close, -10, false);
    } else if (runnerStop != null && b.low <= runnerStop) {
      const runner = pct(runnerStop);
      return done(runner > 0.0001 ? "core + трейлинг" : "core + Б/У", runnerStop, close, 5 + runner / 2, runner > 0.0001);
    }
    const hi = pct(b.high);
    if (hi > peakPct) {
      peakPct = hi;
      peakAt = close;
      minBeforePeak = minPct;
    }
    minPct = Math.min(minPct, pct(b.low));
    if (!core && hi >= 10) {
      core = true;
      coreAt = close;
      runnerStop = entry;
    }
    if (core && peakPct >= 20) runnerStop = Math.max(runnerStop ?? entry, entry * (1 + (peakPct - 20) / 100));
    if (close >= entryAt + TRACK_MS) {
      const ret = pct(b.close);
      const pnl = core ? 5 + ret / 2 : ret;
      return done("таймаут 5д", b.close, close, pnl, core && ret > 0);
    }
  }
  return {
    status: "open",
    outcome: null,
    pnlPct: null,
    good: null,
    peakPct: r2(peakPct),
    peakAt,
    minBeforePeakPct: r2(minBeforePeak),
    coreAt,
    exitPrice: null,
    exitAt: null,
    lastPrice,
  };
}

let tracking = false;
/** Follows open records and links the live IB of the same coin. Called every few minutes. Never throws. */
export async function runIbShadowTrackCycle(): Promise<void> {
  if (tracking) return;
  tracking = true;
  try {
    await ensureIbShadowSchema();
    const open = (await db.execute(sql`
      SELECT id, symbol, candle_at, detected_at, entry_price, live_signal_id FROM ib_shadow_signals
      WHERE status = 'open' OR (live_signal_id IS NULL AND detected_at > now() - interval '13 hours')
      ORDER BY candle_at LIMIT 500
    `)) as unknown as {
      rows: { id: number; symbol: string; candle_at: string | Date; detected_at: string | Date; entry_price: number; live_signal_id: number | null }[];
    };
    const now = Date.now();
    for (const r of open.rows) {
      const candleAt = new Date(r.candle_at).getTime();
      const entryAt = candleAt + M30;
      if (r.live_signal_id == null) {
        const live = (await db.execute(sql`
          SELECT id, detected_at, entry_price, entry_source FROM tracked_signals
          WHERE symbol = ${r.symbol} AND sentiment_key = 'impulse_buy' AND status::text <> 'reclassified'
            AND detected_at >= ${new Date(candleAt)} AND detected_at <= ${new Date(new Date(r.detected_at).getTime() + LIVE_LINK_MS)}
          ORDER BY detected_at LIMIT 1
        `)) as unknown as { rows: { id: number; detected_at: string | Date; entry_price: number; entry_source: string | null }[] };
        const l = live.rows[0];
        if (l) {
          await db.execute(sql`
            UPDATE ib_shadow_signals SET live_signal_id = ${l.id}, live_detected_at = ${new Date(l.detected_at)},
              live_entry_price = ${l.entry_price}, live_source = ${l.entry_source}
            WHERE id = ${r.id}
          `);
        }
      }
      const raw = await getKlinesRange(r.symbol, "30m", entryAt, Math.min(now, entryAt + TRACK_MS + M30)).catch(() => []);
      const bars = raw
        .map((k) => ({ time: Number(k.time), high: Number(k.high), low: Number(k.low), close: Number(k.close) }))
        .filter((b) => Number.isFinite(b.close))
        .sort((a, b) => a.time - b.time);
      if (!bars.length) continue;
      const s = simulateIbRunner(Number(r.entry_price), entryAt, bars, now);
      const ts = (v: number | null) => (v != null ? new Date(v) : null);
      await db.execute(sql`
        UPDATE ib_shadow_signals SET status = ${s.status}, outcome = ${s.outcome}, pnl_pct = ${s.pnlPct}, good = ${s.good},
          peak_pct = ${s.peakPct}, peak_at = ${ts(s.peakAt)}, min_before_peak_pct = ${s.minBeforePeakPct}, core_at = ${ts(s.coreAt)},
          exit_price = ${s.exitPrice}, exit_at = ${ts(s.exitAt)}, last_price = COALESCE(${s.lastPrice}, last_price), updated_at = now()
        WHERE id = ${r.id}
      `);
    }
  } catch (err) {
    logger.warn({ err }, "ib shadow: tracking failed (non-critical)");
  } finally {
    tracking = false;
  }
}
