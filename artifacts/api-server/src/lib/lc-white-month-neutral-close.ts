import { pool } from "@workspace/db";
import { LUCY_LONG_BARS } from "./abneon-volume-gate.js";
import { getAggFuturesTakerHistory } from "./coinglass_taker.js";
import { getAggSpotTakerHistory } from "./coinglass_spot_taker.js";
import { loadClosed1h } from "./ib-vsa-seq.js";
import { LC_WHITE_GATE_VERSION, LC_WHITE_HOURS_BACK, evaluateLcWhiteHour, lcDetectionHourCloseAt, lcDetectionHourOpen } from "./lc-white-candle-gate.js";
import { logger } from "./logger.js";

/**
 * Owner 2026-12-05 (one-time, with the LC white detection hour filter, lc-white-candle-gate.ts): every Liquidation
 * Cascade signal (except BTC) detected since Dubai 1 December, and every still open LC signal, whose detection hour
 * and the 2 hours before it had no white red 1H candle by Lucy's VSA leaves the statistics (status 'reclassified', outcome kept in
 * decision_metrics.beforeNeutralClose); open ones are closed neutrally the same way (the tracker trigger sends
 * cancel_entry to the trading bot, pending deliveries are quarantined).
 * The detection time is the watch the signal fired from (liq_cascade_watch.signal_id, else the latest watch of the
 * symbol up to 24 h before the signal). A signal without a watch or without candle/volume data is NOT touched.
 * Never repeats: marker lc_white_hour_owner_20261205, and only rows detected before the run started. Production only.
 */
export const LC_WHITE_CLOSE_REASON = "lc_white_hour_owner_20261205";
const MARKER = LC_WHITE_CLOSE_REASON;
const DUBAI_DECEMBER_START_UTC = "2026-11-30 20:00:00+00";
const H1 = 60 * 60_000;

async function historicVolumes(symbol: string, hourOpen: number): Promise<Map<number, number> | null> {
  const bars = Math.min(4500, Math.ceil((Date.now() - hourOpen) / H1) + LUCY_LONG_BARS + LC_WHITE_HOURS_BACK + 8);
  const [fut, spot] = await Promise.all([
    getAggFuturesTakerHistory(symbol, bars, { priority: "low", timeoutMs: 30_000, interval: "1h" }).catch(() => null),
    getAggSpotTakerHistory(symbol, bars, "1h").catch(() => null),
  ]);
  if (!fut || fut.length === 0) return null;
  const ms = (t: number) => (t < 1e12 ? t * 1000 : t);
  const spotBy = new Map((spot ?? []).map((r) => [ms(r.time), r.buy + r.sell]));
  const out = new Map<number, number>();
  for (const r of fut) {
    const f = r.buy + r.sell;
    if (!(f > 0)) continue;
    const s = spotBy.get(ms(r.time));
    out.set(ms(r.time), f + (s != null && s > 0 ? s : 0));
  }
  return out;
}

export async function runLcWhiteHourNeutralClose(): Promise<{
  skipped?: string;
  reviewed: number;
  failed: number[];
  passed: number;
  noWatch: number;
  noData: number;
  reclassified: number;
  openClosed: number;
}> {
  const empty = { reviewed: 0, failed: [] as number[], passed: 0, noWatch: 0, noData: 0, reclassified: 0, openClosed: 0 };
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
              COALESCE(
                (SELECT EXTRACT(EPOCH FROM w.detected_at) * 1000
                   FROM liq_cascade_watch w WHERE w.signal_id = t.id ORDER BY w.id DESC LIMIT 1),
                (SELECT EXTRACT(EPOCH FROM w.detected_at) * 1000
                   FROM liq_cascade_watch w
                  WHERE w.symbol = t.symbol AND w.detected_at <= t.detected_at
                    AND w.detected_at > t.detected_at - interval '24 hours'
                  ORDER BY w.detected_at DESC LIMIT 1)) AS watch_at
         FROM tracked_signals t
        WHERE t.sentiment_key = 'liquidation_cascade'
          AND t.symbol NOT IN ('BTC-USDT', 'BTCUSDT')
          AND t.status::text <> 'reclassified'
          AND t.detected_at < $2::timestamptz
          AND (t.detected_at >= $1::timestamptz OR t.status::text IN ('active', 'in_run'))
        ORDER BY t.id`,
      [DUBAI_DECEMBER_START_UTC, startedAt],
    )
  ).rows as { id: number; symbol: string; status: string; watch_at: string | null }[];

  const failed: { id: number; metrics: Record<string, unknown> }[] = [];
  let passed = 0, noWatch = 0, noData = 0;
  for (const r of rows) {
    if (r.watch_at == null) { noWatch++; continue; }
    const watchAt = Number(r.watch_at);
    const [candles, vol] = await Promise.all([
      loadClosed1h(r.symbol, lcDetectionHourCloseAt(watchAt), LC_WHITE_HOURS_BACK + 1).catch(() => []),
      historicVolumes(r.symbol, lcDetectionHourOpen(watchAt)),
    ]);
    const d = evaluateLcWhiteHour(candles, vol, watchAt, Date.now());
    if (d.reason === "white_hour_candle_unavailable" || d.reason === "white_hour_volume_unavailable" || d.reason === "white_hour_pending") {
      noData++;
      continue;
    }
    if (d.pass) { passed++; continue; }
    failed.push({ id: r.id, metrics: { version: LC_WHITE_GATE_VERSION, detectedAt: watchAt, ...d } });
  }

  const client = await pool.connect();
  try {
    await client.query("BEGIN");
    await client.query("SET LOCAL lock_timeout = '5s'");
    await client.query("SELECT pg_advisory_xact_lock(hashtext('lc_white_hour_neutral_close'))");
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
                  || jsonb_build_object('lcWhiteHourRecheck', $3::jsonb)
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
        [f.id, LC_WHITE_CLOSE_REASON, JSON.stringify(f.metrics)],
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
        [ids, LC_WHITE_CLOSE_REASON],
      );
      const relay = await client.query("SELECT to_regclass('public.trading_signal_deliveries') AS relation");
      if ((relay.rows[0] as { relation: string | null }).relation !== null) {
        await client.query(
          `UPDATE trading_signal_deliveries
              SET status = 'quarantined', claim_token = NULL, claim_until = NULL, last_error = $2::text
            WHERE source_signal_id IN (SELECT signal_id FROM tracked_signals WHERE id = ANY($1::integer[]))
              AND status = 'pending'`,
          [ids, LC_WHITE_CLOSE_REASON],
        );
      }
    }
    await client.query("INSERT INTO neon_recalc_markers (name) VALUES ($1) ON CONFLICT DO NOTHING", [MARKER]);
    await client.query("COMMIT");
    const result = { reviewed: rows.length, failed: ids, passed, noWatch, noData, reclassified, openClosed };
    logger.info(result, "LC white detection hour neutral close applied");
    return result;
  } catch (error) {
    await client.query("ROLLBACK");
    throw error;
  } finally {
    client.release();
  }
}
