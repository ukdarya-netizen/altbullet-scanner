import { pool } from "@workspace/db";
import { evaluateLcDetectionCandleGate, loadLcDetectionCandle } from "./lc-detection-candle-gate.js";
import { evaluateLcLiqDecay, loadLcLongLiq15m } from "./lc-liq-decay-gate.js";
import { logger } from "./logger.js";

/**
 * Owner 2026-12-03 (one-time, with the LC liquidation decay filter, lc-liq-decay-gate.ts): every Liquidation Cascade
 * signal (except BTC) detected since Dubai 1 November that the decay filter would have stopped leaves the statistics
 * (status 'reclassified', outcome kept in decision_metrics.beforeNeutralClose); open ones are closed neutrally the same
 * way (the tracker trigger sends cancel_entry to the trading bot, pending deliveries are quarantined).
 * The cascade candle is found by the current candle gate on the watch the signal fired from; the decay is checked on
 * the CoinGlass aggregated 15m long liquidations. A signal without a linked watch, without a cascade candle or without
 * liquidation data is NOT touched (counted in the result).
 * Never repeats: marker lc_liq_decay_owner_20261203, and only rows detected before the run started.
 * Production only.
 */
export const LC_LIQ_DECAY_CLOSE_REASON = "lc_liq_decay_owner_20261203";
const MARKER = LC_LIQ_DECAY_CLOSE_REASON;
const DUBAI_NOVEMBER_START_UTC = "2026-10-31 20:00:00+00";

export async function runLcLiqDecayNeutralClose(): Promise<{
  skipped?: string;
  reviewed: number;
  failed: number[];
  passed: number;
  noWatch: number;
  noCascade: number;
  noLiqData: number;
  reclassified: number;
  openClosed: number;
}> {
  const empty = { reviewed: 0, failed: [] as number[], passed: 0, noWatch: 0, noCascade: 0, noLiqData: 0, reclassified: 0, openClosed: 0 };
  if (process.env.NODE_ENV !== "production") return { skipped: "not_production", ...empty };
  await pool.query(
    `CREATE TABLE IF NOT EXISTS neon_recalc_markers (name text PRIMARY KEY, applied_at timestamptz NOT NULL DEFAULT now())`,
  );
  const done = await pool.query("SELECT 1 FROM neon_recalc_markers WHERE name = $1", [MARKER]);
  if (done.rows.length) return { skipped: "already_applied", ...empty };

  const startedAt = new Date();
  const rows = (
    await pool.query(
      `SELECT t.id, t.symbol, t.status::text AS status,
              EXTRACT(EPOCH FROM t.detected_at) * 1000 AS signal_at,
              (SELECT EXTRACT(EPOCH FROM w.detected_at) * 1000
                 FROM liq_cascade_watch w WHERE w.signal_id = t.id ORDER BY w.id DESC LIMIT 1) AS watch_at
         FROM tracked_signals t
        WHERE t.sentiment_key = 'liquidation_cascade'
          AND t.symbol NOT IN ('BTC-USDT', 'BTCUSDT')
          AND t.status::text <> 'reclassified'
          AND t.detected_at >= $1::timestamptz
          AND t.detected_at < $2::timestamptz
        ORDER BY t.id`,
      [DUBAI_NOVEMBER_START_UTC, startedAt],
    )
  ).rows as { id: number; symbol: string; status: string; signal_at: string; watch_at: string | null }[];

  const failed: { id: number; metrics: Record<string, unknown> }[] = [];
  let passed = 0, noWatch = 0, noCascade = 0, noLiqData = 0;
  for (const r of rows) {
    if (r.watch_at == null) { noWatch++; continue; }
    const watchAt = Number(r.watch_at);
    const signalAt = Number(r.signal_at);
    const candles = await loadLcDetectionCandle(r.symbol, watchAt);
    const gate = evaluateLcDetectionCandleGate(candles, watchAt, Math.max(signalAt, watchAt + 2 * 60 * 60_000));
    const cascadeT = "cascadeCandleTime" in gate ? gate.cascadeCandleTime ?? null : null;
    if (cascadeT == null) { noCascade++; continue; }
    const liq = await loadLcLongLiq15m(r.symbol, cascadeT);
    const decay = evaluateLcLiqDecay(liq ?? new Map(), cascadeT);
    if (decay.reason === "liq_decay_unavailable") { noLiqData++; continue; }
    if (decay.pass) { passed++; continue; }
    failed.push({ id: r.id, metrics: { version: "lc_liq_decay:v1", cascadeCandleTime: cascadeT, ...decay } });
  }

  const client = await pool.connect();
  try {
    await client.query("BEGIN");
    await client.query("SET LOCAL lock_timeout = '5s'");
    await client.query("SELECT pg_advisory_xact_lock(hashtext('lc_liq_decay_neutral_close'))");
    const again = await client.query("SELECT 1 FROM neon_recalc_markers WHERE name = $1", [MARKER]);
    if (again.rows.length) { await client.query("COMMIT"); return { skipped: "already_applied", ...empty }; }
    let reclassified = 0;
    let openClosed = 0;
    const before = new Map<number, string>(
      (
        await client.query(`SELECT id, status::text AS status FROM tracked_signals WHERE id = ANY($1::integer[]) FOR UPDATE`, [
          failed.map((f) => f.id),
        ])
      ).rows.map((x: { id: number; status: string }) => [x.id, x.status]),
    );
    for (const f of failed) {
      const u = await client.query(
        `UPDATE tracked_signals AS t
            SET decision_metrics = COALESCE(t.decision_metrics, '{}'::jsonb)
                  || jsonb_build_object('lcLiqDecayRecheck', $3::jsonb)
                  || CASE WHEN COALESCE(t.decision_metrics, '{}'::jsonb) ? 'beforeNeutralClose' THEN '{}'::jsonb
                     ELSE jsonb_build_object('beforeNeutralClose', jsonb_build_object(
                       'status', t.status::text, 'pnlPercent', t.pnl_percent, 'exitPrice', t.exit_price,
                       'closedAt', t.closed_at, 'peakPrice', t.peak_price, 'cancelReason', t.cancel_reason,
                       'corePnlPercent', t.core_pnl_percent, 'coreExitPrice', t.core_exit_price, 'coreClosedAt', t.core_closed_at,
                       'runnerState', t.runner_state, 'runnerPnlPercent', t.runner_pnl_percent,
                       'runnerExitPrice', t.runner_exit_price, 'runnerClosedAt', t.runner_closed_at,
                       'reason', $2::text, 'at', NOW())) END,
                status = 'reclassified', cancel_reason = $2::text,
                exit_price = NULL, pnl_percent = NULL, closed_at = NULL,
                trailing_stop_level = NULL, trailing_stop_armed_at = NULL, last_smart_cancel_check_at = NULL,
                core_closed_at = NULL, core_exit_price = NULL, core_pnl_percent = NULL, core_close_event_key = NULL,
                runner_state = NULL, runner_peak_price = NULL, runner_trailing_stop_level = NULL,
                runner_trailing_stop_armed_at = NULL, runner_exit_price = NULL, runner_pnl_percent = NULL,
                runner_closed_at = NULL, runner_close_event_key = NULL,
                pending_milestone = NULL, pending_milestone_kind = NULL, pending_milestone_price = NULL,
                pending_milestone_trailing_stop = NULL, pending_milestone_status = NULL,
                pending_milestone_lease_until = NULL,
                updated_at = NOW()
          WHERE t.id = $1 AND t.sentiment_key = 'liquidation_cascade' AND t.status::text <> 'reclassified'
        RETURNING t.id`,
        [f.id, LC_LIQ_DECAY_CLOSE_REASON, JSON.stringify(f.metrics)],
      );
      if (u.rows.length) {
        reclassified++;
        const was = before.get(f.id);
        if (was === "active" || was === "in_run") openClosed++;
      }
    }
    const ids = failed.map((f) => f.id);
    if (ids.length) {
      await client.query(
        `UPDATE milestone_notification_deliveries
            SET status = 'abandoned', lease_until = NULL, claim_token = NULL, last_error = $2::text
          WHERE tracked_signal_id = ANY($1::integer[]) AND status IN ('ready', 'retry', 'failed')`,
        [ids, LC_LIQ_DECAY_CLOSE_REASON],
      );
      const relay = await client.query("SELECT to_regclass('public.trading_signal_deliveries') AS relation");
      if ((relay.rows[0] as { relation: string | null }).relation !== null) {
        await client.query(
          `UPDATE trading_signal_deliveries
              SET status = 'quarantined', claim_token = NULL, claim_until = NULL, last_error = $2::text
            WHERE source_signal_id IN (SELECT signal_id FROM tracked_signals WHERE id = ANY($1::integer[]))
              AND status = 'pending'`,
          [ids, LC_LIQ_DECAY_CLOSE_REASON],
        );
      }
    }
    await client.query("INSERT INTO neon_recalc_markers (name) VALUES ($1) ON CONFLICT DO NOTHING", [MARKER]);
    await client.query("COMMIT");
    const result = { reviewed: rows.length, failed: ids, passed, noWatch, noCascade, noLiqData, reclassified, openClosed };
    logger.info(result, "LC liquidation decay neutral close applied");
    return result;
  } catch (error) {
    await client.query("ROLLBACK");
    throw error;
  } finally {
    client.release();
  }
}
