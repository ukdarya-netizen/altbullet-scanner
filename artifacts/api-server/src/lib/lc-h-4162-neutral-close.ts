import { pool } from "@workspace/db";
import { closeGroup } from "./impulse-buy-filter-neutral-close.js";

/**
 * Owner 2026-12-08: LC #4162 H-USDT (entry 08.12 15:16 Dubai) leaves the statistics as if it never was. It passed on
 * a purple red 1H candle an hour before the detection (the reversal at the top of a +38% pump) and $9.4k of long
 * liquidations; both holes are closed by the new rules (purple only in the detection hour, LC p24h ≤ +5%).
 * Open → neutral close (no fill, no PnL; the tracker trigger sends cancel_entry to the trading bot). Closed → status
 * reclassified, PnL cleared. The original outcome stays in decision_metrics.beforeNeutralClose; nothing is deleted.
 * Runs once (marker in neon_recalc_markers). Production only.
 */
export const LC_H_4162_CLOSE_REASON = "lc_h_4162_owner_20261208";
const SIGNAL_ID = 4162;

const KEEP_ORIGINAL = `decision_metrics = COALESCE(decision_metrics, '{}'::jsonb) || CASE
    WHEN COALESCE(decision_metrics, '{}'::jsonb) ? 'beforeNeutralClose' THEN '{}'::jsonb
    ELSE jsonb_build_object('beforeNeutralClose', jsonb_build_object(
      'status', status::text, 'pnlPercent', pnl_percent, 'exitPrice', exit_price,
      'closedAt', closed_at, 'peakPrice', peak_price, 'reason', $2::text, 'at', NOW()))
  END`;

export async function neutralizeLcH4162(): Promise<{ skipped?: string; result?: string }> {
  if (process.env.NODE_ENV !== "production") return { skipped: "not_production" };
  const client = await pool.connect();
  try {
    await client.query("BEGIN");
    await client.query("SET LOCAL lock_timeout = '5s'");
    await client.query("SELECT pg_advisory_xact_lock(hashtext('lc_h_4162_neutral_close'))");
    await client.query(
      "CREATE TABLE IF NOT EXISTS neon_recalc_markers (name text PRIMARY KEY, applied_at timestamptz NOT NULL DEFAULT now())",
    );
    const done = await client.query("SELECT 1 FROM neon_recalc_markers WHERE name = $1", [LC_H_4162_CLOSE_REASON]);
    if (done.rows.length) {
      await client.query("COMMIT");
      return { skipped: "already_applied" };
    }
    const row = (
      await client.query(
        `SELECT id, signal_id, symbol, status::text AS status FROM tracked_signals
          WHERE id = $1 AND symbol = 'H-USDT' AND sentiment_key = 'liquidation_cascade'
          FOR UPDATE`,
        [SIGNAL_ID],
      )
    ).rows[0] as { id: number; signal_id: number; symbol: string; status: string } | undefined;
    let result = "not_found";
    if (row && row.status === "reclassified") result = "already_reclassified";
    else if (row && (row.status === "active" || row.status === "in_run")) {
      await client.query(`UPDATE tracked_signals SET ${KEEP_ORIGINAL} WHERE id = $1`, [row.id, LC_H_4162_CLOSE_REASON]);
      await closeGroup(client as never, [[row.id, row.signal_id, row.symbol, "liquidation_cascade"]] as never, "liquidation_cascade", LC_H_4162_CLOSE_REASON);
      result = "open_closed_neutrally";
    } else if (row) {
      await client.query(
        `UPDATE tracked_signals
            SET ${KEEP_ORIGINAL},
                status = 'reclassified', cancel_reason = $2,
                exit_price = NULL, pnl_percent = NULL, closed_at = NULL, updated_at = NOW()
          WHERE id = $1`,
        [row.id, LC_H_4162_CLOSE_REASON],
      );
      result = `closed_${row.status}_reclassified`;
    }
    await client.query("INSERT INTO neon_recalc_markers (name) VALUES ($1) ON CONFLICT DO NOTHING", [LC_H_4162_CLOSE_REASON]);
    await client.query("COMMIT");
    return { result };
  } catch (error) {
    await client.query("ROLLBACK");
    throw error;
  } finally {
    client.release();
  }
}
