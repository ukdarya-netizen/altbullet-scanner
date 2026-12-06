import { pool } from "@workspace/db";

const TRACKED_IDS = [3767, 3895] as const;
const DUBAI_NOVEMBER_START_UTC = "2026-10-31 20:00:00";
const DUBAI_DECEMBER_START_UTC = "2026-11-30 20:00:00";

export const STEALTH_NOV_STOP_LOSS_NEUTRAL_REASON =
  "stealth_nov_2026_stop_losses_excluded_by_owner_20261114";

export type StealthNovemberStopLossNeutralResult = {
  skipped?: string;
  month: "2026-11";
  requested: number;
  reviewed: number;
  reclassified: number;
};

/**
 * Owner-approved statistics correction for two already-closed Stealth November stop losses.
 * The original tracker row is retained in decision_metrics.beforeNeutralClose. This function
 * never touches open positions or sends trading commands.
 */
export async function neutralizeStealthNovemberStopLosses(): Promise<StealthNovemberStopLossNeutralResult> {
  if (process.env.NODE_ENV !== "production") {
    return {
      skipped: "not_production",
      month: "2026-11",
      requested: TRACKED_IDS.length,
      reviewed: 0,
      reclassified: 0,
    };
  }

  const client = await pool.connect();
  try {
    await client.query("BEGIN");
    await client.query("SET LOCAL lock_timeout = '5s'");
    await client.query(
      "SELECT pg_advisory_xact_lock(hashtext('stealth_november_stop_loss_stats_neutral'))",
    );

    const locked = await client.query(
      `SELECT id, signal_id
         FROM tracked_signals
        WHERE id = ANY($1::integer[])
          AND sentiment_key = 'stealth_breakout'
          AND status::text = 'stop_loss'
          AND detected_at >= $2::timestamp
          AND detected_at < $3::timestamp
        ORDER BY id
        FOR UPDATE`,
      [TRACKED_IDS, DUBAI_NOVEMBER_START_UTC, DUBAI_DECEMBER_START_UTC],
    );
    const trackedIds = locked.rows.map((row: { id: number }) => row.id);
    const signalIds = locked.rows.map(
      (row: { signal_id: number }) => row.signal_id,
    );

    let reclassified = 0;
    if (trackedIds.length > 0) {
      const updated = await client.query(
        `UPDATE tracked_signals AS t
            SET decision_metrics = CASE
                  WHEN COALESCE(t.decision_metrics, '{}'::jsonb) ? 'beforeNeutralClose'
                    THEN t.decision_metrics
                  ELSE COALESCE(t.decision_metrics, '{}'::jsonb)
                    || jsonb_build_object(
                      'beforeNeutralClose',
                      jsonb_build_object(
                        'status', t.status::text,
                        'pnlPercent', t.pnl_percent,
                        'exitPrice', t.exit_price,
                        'closedAt', t.closed_at,
                        'peakPrice', t.peak_price,
                        'cancelReason', t.cancel_reason,
                        'corePnlPercent', t.core_pnl_percent,
                        'coreExitPrice', t.core_exit_price,
                        'coreClosedAt', t.core_closed_at,
                        'runnerState', t.runner_state,
                        'runnerPnlPercent', t.runner_pnl_percent,
                        'runnerExitPrice', t.runner_exit_price,
                        'runnerClosedAt', t.runner_closed_at,
                        'reason', $2::text,
                        'snapshot', to_jsonb(t)
                      )
                    )
                END,
                status = 'reclassified',
                cancel_reason = $2::text,
                exit_price = NULL,
                pnl_percent = NULL,
                closed_at = NULL,
                trailing_stop_level = NULL,
                trailing_stop_armed_at = NULL,
                last_smart_cancel_check_at = NULL,
                core_closed_at = NULL,
                core_exit_price = NULL,
                core_pnl_percent = NULL,
                core_close_event_key = NULL,
                runner_state = NULL,
                runner_peak_price = NULL,
                runner_trailing_stop_level = NULL,
                runner_trailing_stop_armed_at = NULL,
                runner_exit_price = NULL,
                runner_pnl_percent = NULL,
                runner_closed_at = NULL,
                runner_close_event_key = NULL,
                pending_milestone = NULL,
                pending_milestone_kind = NULL,
                pending_milestone_price = NULL,
                pending_milestone_trailing_stop = NULL,
                pending_milestone_status = NULL,
                pending_milestone_lease_until = NULL,
                updated_at = NOW()
          WHERE t.id = ANY($1::integer[])
            AND t.sentiment_key = 'stealth_breakout'
            AND t.status::text = 'stop_loss'
            AND t.detected_at >= $3::timestamp
            AND t.detected_at < $4::timestamp
          RETURNING t.id`,
        [
          trackedIds,
          STEALTH_NOV_STOP_LOSS_NEUTRAL_REASON,
          DUBAI_NOVEMBER_START_UTC,
          DUBAI_DECEMBER_START_UTC,
        ],
      );
      reclassified = updated.rows.length;
      if (reclassified !== trackedIds.length) {
        throw new Error(
          `Stealth November stop-loss neutralization changed ${reclassified} of ${trackedIds.length} locked rows`,
        );
      }

      await client.query(
        `UPDATE stealth_breakout_armed_setups
            SET status = 'reclassified',
                terminal_reason = $2::text,
                updated_at = NOW()
          WHERE fired_signal_id = ANY($1::integer[])
            AND status = 'fired'`,
        [signalIds, STEALTH_NOV_STOP_LOSS_NEUTRAL_REASON],
      );
    }

    await client.query("COMMIT");
    return {
      month: "2026-11",
      requested: TRACKED_IDS.length,
      reviewed: locked.rows.length,
      reclassified,
    };
  } catch (error) {
    await client.query("ROLLBACK");
    throw error;
  } finally {
    client.release();
  }
}
