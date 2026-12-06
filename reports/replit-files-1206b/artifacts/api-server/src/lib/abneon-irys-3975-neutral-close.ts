import { pool } from "@workspace/db";

/**
 * Owner-confirmed one-time exclusion of closed ABNeon signal #3975.
 * The original stop-loss outcome remains in decision_metrics.beforeNeutralClose.
 * This closed row does not enqueue a trading command.
 */
export const ABNEON_IRYS_3975_NEUTRAL_REASON =
  "abneon_irys_3975_owner_neutral_exclusion";

const TARGET = {
  id: 3975,
  signalId: 23847,
  symbol: "IRYS-USDT",
  sentimentKey: "neon_support_bounce",
} as const;

type TargetRow = {
  id: number;
  signal_id: number;
  symbol: string;
  sentiment_key: string;
  status: string;
  pnl_percent: number | null;
  cancel_reason: string | null;
};

export async function neutralizeAbneonIrys3975(): Promise<{
  result: "reclassified" | "already_excluded" | "skipped";
  id: number;
  statusBefore?: string;
  pnlBefore?: number | null;
  reason?: string;
}> {
  if (process.env.NODE_ENV !== "production") {
    return { result: "skipped", id: TARGET.id, reason: "not_production" };
  }

  const client = await pool.connect();
  try {
    await client.query("BEGIN");
    await client.query("SET LOCAL lock_timeout = '5s'");
    await client.query(
      "SELECT pg_advisory_xact_lock(hashtext('abneon_irys_3975_neutral_exclusion'))",
    );

    const selected = await client.query<TargetRow>(
      `SELECT id, signal_id, symbol, sentiment_key, status::text AS status,
              pnl_percent, cancel_reason
         FROM tracked_signals
        WHERE id = $1
        FOR UPDATE`,
      [TARGET.id],
    );
    const row = selected.rows[0];
    if (!row) {
      await client.query("COMMIT");
      return { result: "skipped", id: TARGET.id, reason: "not_found" };
    }
    if (
      row.signal_id !== TARGET.signalId ||
      row.symbol !== TARGET.symbol ||
      row.sentiment_key !== TARGET.sentimentKey
    ) {
      throw new Error(`ABNeon IRYS #${TARGET.id}: tracker identity mismatch`);
    }
    if (
      row.status === "reclassified" &&
      row.cancel_reason === ABNEON_IRYS_3975_NEUTRAL_REASON
    ) {
      await client.query("COMMIT");
      return { result: "already_excluded", id: TARGET.id };
    }
    if (row.status !== "stop_loss") {
      await client.query("COMMIT");
      return {
        result: "skipped",
        id: TARGET.id,
        statusBefore: row.status,
        reason: "status_changed",
      };
    }

    const updated = await client.query(
      `UPDATE tracked_signals
          SET decision_metrics = CASE
                WHEN COALESCE(decision_metrics, '{}'::jsonb) ? 'beforeNeutralClose'
                  THEN decision_metrics
                ELSE COALESCE(decision_metrics, '{}'::jsonb) || jsonb_build_object(
                  'beforeNeutralClose', jsonb_build_object(
                    'status', status::text,
                    'pnlPercent', pnl_percent,
                    'exitPrice', exit_price,
                    'closedAt', closed_at,
                    'peakPrice', peak_price,
                    'cancelReason', cancel_reason,
                    'reason', $2::text,
                    'at', NOW()
                  )
                )
              END,
              status = 'reclassified',
              cancel_reason = $2,
              exit_price = NULL,
              pnl_percent = NULL,
              closed_at = NULL,
              updated_at = NOW()
        WHERE id = $1
          AND signal_id = $3
          AND symbol = $4
          AND sentiment_key = $5
          AND status::text = 'stop_loss'
        RETURNING id`,
      [
        TARGET.id,
        ABNEON_IRYS_3975_NEUTRAL_REASON,
        TARGET.signalId,
        TARGET.symbol,
        TARGET.sentimentKey,
      ],
    );
    if (updated.rows.length !== 1) {
      throw new Error(
        `ABNeon IRYS #${TARGET.id}: status changed during update`,
      );
    }

    await client.query("COMMIT");
    return {
      result: "reclassified",
      id: TARGET.id,
      statusBefore: row.status,
      pnlBefore: row.pnl_percent,
    };
  } catch (error) {
    await client.query("ROLLBACK");
    throw error;
  } finally {
    client.release();
  }
}
