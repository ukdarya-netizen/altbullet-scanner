import { pool } from "@workspace/db";
import { logger } from "./logger.js";

/**
 * Owner 2026-12-05 (one-time, with the ABNeon money gate, abneon-money-gate.ts): ABNeon signals of this month (detected
 * since Dubai 1 December) and open ABNeon of any date that the gate would not pass — fewer than 6 of 7 recorded entry
 * readings positive (entry_oi_4h, entry_oi_24h, entry_spot_net_buy_4h, entry_spot_net_buy_24h, entry_spot_taker_net_buy,
 * entry_fut_taker_net_buy > 0, entry_ob_ratio > 1; a missing reading is not positive) — leave the statistics; open ones
 * are closed neutrally: status 'reclassified', outcome kept in decision_metrics.beforeNeutralClose; the tracker trigger
 * sends cancel_entry to the trading bot, pending deliveries are quarantined. Only neon_support_bounce is touched.
 * Never repeats: marker abneon_money_month_owner_20261205, only rows detected before the run. Production only.
 */
export const ABNEON_MONEY_MONTH_CLOSE_REASON = "abneon_money_month_owner_20261205";
const MARKER = ABNEON_MONEY_MONTH_CLOSE_REASON;
const DUBAI_DECEMBER_START_UTC = "2026-11-30 20:00:00+00";

export async function runAbneonMoneyMonthNeutralClose(): Promise<{ skipped?: string; ids: number[]; openClosed: number }> {
  if (process.env.NODE_ENV !== "production") return { skipped: "not_production", ids: [], openClosed: 0 };
  await pool.query(
    `CREATE TABLE IF NOT EXISTS neon_recalc_markers (name text PRIMARY KEY, applied_at timestamptz NOT NULL DEFAULT now())`,
  );
  const client = await pool.connect();
  try {
    await client.query("BEGIN");
    await client.query("SET LOCAL lock_timeout = '5s'");
    await client.query("SELECT pg_advisory_xact_lock(hashtext('abneon_money_month_neutral_close'))");
    const done = await client.query("SELECT 1 FROM neon_recalc_markers WHERE name = $1", [MARKER]);
    if (done.rows.length) { await client.query("COMMIT"); return { skipped: "already_applied", ids: [], openClosed: 0 }; }
    const rows = (
      await client.query(
        `SELECT id, status::text AS status FROM tracked_signals
          WHERE sentiment_key = 'neon_support_bounce' AND status::text <> 'reclassified'
            AND detected_at < now()
            AND (detected_at >= $1::timestamptz OR status::text IN ('active', 'in_run'))
            AND ((COALESCE(entry_oi_4h, 0) > 0)::int + (COALESCE(entry_oi_24h, 0) > 0)::int
                 + (COALESCE(entry_spot_net_buy_4h, 0) > 0)::int + (COALESCE(entry_spot_net_buy_24h, 0) > 0)::int
                 + (COALESCE(entry_spot_taker_net_buy, 0) > 0)::int + (COALESCE(entry_fut_taker_net_buy, 0) > 0)::int
                 + (COALESCE(entry_ob_ratio, 0) > 1)::int) < 6
          ORDER BY id FOR UPDATE`,
        [DUBAI_DECEMBER_START_UTC],
      )
    ).rows as { id: number; status: string }[];
    let openClosed = 0;
    for (const f of rows) {
      const u = await client.query(
        `UPDATE tracked_signals AS t
            SET decision_metrics = COALESCE(t.decision_metrics, '{}'::jsonb)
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
          WHERE t.id = $1 AND t.sentiment_key = 'neon_support_bounce' AND t.status::text <> 'reclassified'
        RETURNING t.id`,
        [f.id, ABNEON_MONEY_MONTH_CLOSE_REASON],
      );
      if (u.rows.length && (f.status === "active" || f.status === "in_run")) openClosed++;
    }
    const ids = rows.map((r) => r.id);
    if (ids.length) {
      await client.query(
        `UPDATE milestone_notification_deliveries
            SET status = 'abandoned', lease_until = NULL, claim_token = NULL, last_error = $2::text
          WHERE tracked_signal_id = ANY($1::integer[]) AND status IN ('ready', 'retry', 'failed')`,
        [ids, ABNEON_MONEY_MONTH_CLOSE_REASON],
      );
      const relay = await client.query("SELECT to_regclass('public.trading_signal_deliveries') AS relation");
      if ((relay.rows[0] as { relation: string | null }).relation !== null) {
        await client.query(
          `UPDATE trading_signal_deliveries
              SET status = 'quarantined', claim_token = NULL, claim_until = NULL, last_error = $2::text
            WHERE source_signal_id IN (SELECT signal_id FROM tracked_signals WHERE id = ANY($1::integer[]))
              AND status = 'pending'`,
          [ids, ABNEON_MONEY_MONTH_CLOSE_REASON],
        );
      }
    }
    await client.query("INSERT INTO neon_recalc_markers (name) VALUES ($1) ON CONFLICT DO NOTHING", [MARKER]);
    await client.query("COMMIT");
    logger.info({ ids, openClosed }, "ABNeon money gate: this month's and open ABNeon that fail it removed from statistics / closed neutrally");
    return { ids, openClosed };
  } catch (error) {
    await client.query("ROLLBACK");
    throw error;
  } finally {
    client.release();
  }
}
