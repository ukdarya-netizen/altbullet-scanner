import { pool } from "@workspace/db";

/**
 * Owner 2026-12-09 (CAP #4166): an Impulse Buy runner closed at its entry after the core take (+10%) is a break-even
 * stop, but it was stored as stop_loss with −0.00% (the exit a tick under the entry) and counted as a loss. Already
 * closed runners of the frozen runner policy with status stop_loss and runner PnL ≥ −0.5% are re-labelled bu_stop,
 * the runner exit set to the original entry and its PnL to 0. The original values stay in
 * decision_metrics.beforeRunnerBeFix; nothing is deleted. Runs once (marker in neon_recalc_markers). Production only.
 */
export const IB_RUNNER_BE_STATUS_MARKER = "ib_runner_be_status_owner_20261209";

export async function fixIbRunnerBeAsStop(): Promise<{ skipped?: string; fixed?: number; ids?: number[] }> {
  if (process.env.NODE_ENV !== "production") return { skipped: "not_production" };
  const client = await pool.connect();
  try {
    await client.query("BEGIN");
    await client.query("SET LOCAL lock_timeout = '5s'");
    await client.query("SELECT pg_advisory_xact_lock(hashtext('ib_runner_be_status_fix'))");
    await client.query(
      "CREATE TABLE IF NOT EXISTS neon_recalc_markers (name text PRIMARY KEY, applied_at timestamptz NOT NULL DEFAULT now())",
    );
    const done = await client.query("SELECT 1 FROM neon_recalc_markers WHERE name = $1", [IB_RUNNER_BE_STATUS_MARKER]);
    if (done.rows.length) {
      await client.query("COMMIT");
      return { skipped: "already_applied" };
    }
    const res = await client.query(
      `UPDATE tracked_signals
          SET decision_metrics = COALESCE(decision_metrics, '{}'::jsonb) || jsonb_build_object('beforeRunnerBeFix',
                jsonb_build_object('status', status::text, 'pnlPercent', pnl_percent, 'exitPrice', exit_price,
                  'runnerExitPrice', runner_exit_price, 'runnerPnlPercent', runner_pnl_percent, 'reason', $1::text, 'at', NOW())),
              status = 'bu_stop',
              runner_exit_price = original_entry_price,
              exit_price = original_entry_price,
              runner_pnl_percent = 0,
              pnl_percent = 0,
              updated_at = NOW()
        WHERE sentiment_key = 'impulse_buy'
          AND runner_state = 'closed'
          AND core_exit_price IS NOT NULL
          AND original_entry_price > 0
          AND status = 'stop_loss'
          AND runner_pnl_percent >= -0.5
        RETURNING id`,
      [IB_RUNNER_BE_STATUS_MARKER],
    );
    await client.query("INSERT INTO neon_recalc_markers (name) VALUES ($1) ON CONFLICT DO NOTHING", [IB_RUNNER_BE_STATUS_MARKER]);
    await client.query("COMMIT");
    return { fixed: res.rowCount ?? 0, ids: res.rows.map((r: { id: number }) => r.id) };
  } catch (error) {
    await client.query("ROLLBACK");
    throw error;
  } finally {
    client.release();
  }
}
