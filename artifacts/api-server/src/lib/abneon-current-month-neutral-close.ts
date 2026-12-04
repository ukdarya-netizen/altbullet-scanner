import { pool } from "@workspace/db";

/**
 * Owner request 2026-12-03: remove the existing December Dubai-month ABNeon
 * cohort from statistics and neutralize every currently open ABNeon position
 * in the tracker. Open positions trigger the existing cancel_entry and
 * position_review outbox events; position_review explicitly does not close an
 * exchange position. The original tracked row is retained in decision_metrics.
 *
 * This is production-only and one-time. The hard detected_at cutoff prevents
 * it from affecting signals created after this request.
 */
export const ABNEON_CURRENT_MONTH_NEUTRAL_REASON =
  "abneon_owner_december_2026_neutral_close";

const MARKER = "abneon_owner_december_2026_neutral_close_20261203";
const DUBAI_DECEMBER_START_UTC = "2026-11-30 20:00:00+00";
const DUBAI_JANUARY_START_UTC = "2026-12-31 20:00:00+00";
const REQUEST_CUTOFF_UTC = "2026-12-03 11:59:39.291+00";

type TargetRow = {
  id: number;
  signal_id: number;
  symbol: string;
  status: string;
};

type Result = {
  skipped?: string;
  reviewed: number;
  openAtReview: number;
  reclassified: number;
  ids: number[];
};

export async function neutralizeCurrentMonthAbneonStatistics(): Promise<Result> {
  const empty = { reviewed: 0, openAtReview: 0, reclassified: 0, ids: [] };
  if (process.env.NODE_ENV !== "production") {
    return { skipped: "not_production", ...empty };
  }

  const client = await pool.connect();
  try {
    await client.query("BEGIN");
    await client.query("SET LOCAL lock_timeout = '5s'");
    await client.query(
      "SELECT pg_advisory_xact_lock(hashtext('abneon_current_month_neutral_close'))",
    );

    const markerTable = await client.query(
      "SELECT to_regclass('public.neon_recalc_markers') AS relation",
    );
    if (!(markerTable.rows[0] as { relation: string | null }).relation) {
      await client.query("ROLLBACK");
      return { skipped: "marker_table_missing", ...empty };
    }

    const done = await client.query(
      "SELECT 1 FROM neon_recalc_markers WHERE name = $1",
      [MARKER],
    );
    if (done.rows.length > 0) {
      await client.query("COMMIT");
      return { skipped: "already_applied", ...empty };
    }

    const locked = await client.query<TargetRow>(
      `SELECT id, signal_id, symbol, status::text AS status
         FROM tracked_signals
        WHERE sentiment_key = 'neon_support_bounce'
          AND status::text <> 'reclassified'
          AND detected_at < $3::timestamptz
          AND (
            detected_at >= $1::timestamptz
            OR (
              closed_at >= $1::timestamptz
              AND closed_at < $2::timestamptz
            )
            OR status::text IN ('active', 'in_run')
          )
        ORDER BY id
        FOR UPDATE`,
      [DUBAI_DECEMBER_START_UTC, DUBAI_JANUARY_START_UTC, REQUEST_CUTOFF_UTC],
    );
    const rows = locked.rows;
    const ids = rows.map((row) => row.id);
    const signalIds = rows.map((row) => row.signal_id);
    const openAtReview = rows.filter((row) =>
      ["active", "in_run"].includes(row.status),
    ).length;
    let reclassified = 0;

    if (ids.length > 0) {
      const updated = await client.query<{ id: number }>(
        `UPDATE tracked_signals AS t
            SET decision_metrics = COALESCE(t.decision_metrics, '{}'::jsonb) || CASE
                  WHEN COALESCE(t.decision_metrics, '{}'::jsonb) ? 'beforeNeutralClose'
                    THEN '{}'::jsonb
                  ELSE jsonb_build_object(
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
            AND t.sentiment_key = 'neon_support_bounce'
            AND t.status::text <> 'reclassified'
          RETURNING t.id`,
        [ids, ABNEON_CURRENT_MONTH_NEUTRAL_REASON],
      );
      reclassified = updated.rows.length;
      if (reclassified !== ids.length) {
        throw new Error(
          `ABNeon December neutral close: expected ${ids.length} updates, got ${reclassified}`,
        );
      }

      await client.query(
        `UPDATE milestone_notification_deliveries
            SET status = 'abandoned', lease_until = NULL, claim_token = NULL,
                last_error = $2
          WHERE tracked_signal_id = ANY($1::integer[])
            AND status IN ('ready', 'retry', 'failed')`,
        [ids, ABNEON_CURRENT_MONTH_NEUTRAL_REASON],
      );

      const relay = await client.query(
        "SELECT to_regclass('public.trading_signal_deliveries') AS relation",
      );
      if ((relay.rows[0] as { relation: string | null }).relation) {
        await client.query(
          `UPDATE trading_signal_deliveries
              SET status = 'quarantined', claim_token = NULL, claim_until = NULL,
                  last_error = $2
            WHERE source_signal_id = ANY($1::integer[])
              AND status = 'pending'`,
          [signalIds, ABNEON_CURRENT_MONTH_NEUTRAL_REASON],
        );
      }
    }

    await client.query(
      "INSERT INTO neon_recalc_markers (name) VALUES ($1) ON CONFLICT DO NOTHING",
      [MARKER],
    );
    await client.query("COMMIT");
    return { reviewed: rows.length, openAtReview, reclassified, ids };
  } catch (error) {
    await client.query("ROLLBACK");
    throw error;
  } finally {
    client.release();
  }
}
