import { pool } from "@workspace/db";
import { closeGroup } from "./impulse-buy-filter-neutral-close.js";
import { IMPULSE_BUY_MAX_CROWD_LONG_PCT } from "./scanner-patterns.js";

/**
 * Owner 2026-11-29: the new IB rule «no signal when ≥ 70% of Binance accounts are long» is applied to November
 * retroactively. Every November IB whose crowd reading at the entry (tracked_signals.entry_global_long_pct) was
 * ≥ 70% leaves the statistics and the page PnL — all outcomes. Open positions close neutrally (no fill, no PnL;
 * the tracker trigger sends cancel_entry to the trading bot). The original outcome stays in
 * decision_metrics.beforeNeutralClose; nothing is deleted. Rows without the reading are not touched. Runs once
 * (marker in neon_recalc_markers) — later IB are filtered live at the decision. Production only.
 */
export const IB_CROWD_CLOSE_REASON = "impulse_buy_crowd_long_ge_70_neutral_close";
const MONTH_START = "2026-11-01T00:00:00Z";

const KEEP_ORIGINAL = `decision_metrics = COALESCE(decision_metrics, '{}'::jsonb) || CASE
    WHEN COALESCE(decision_metrics, '{}'::jsonb) ? 'beforeNeutralClose' THEN '{}'::jsonb
    ELSE jsonb_build_object('beforeNeutralClose', jsonb_build_object(
      'status', status::text, 'pnlPercent', pnl_percent, 'exitPrice', exit_price,
      'closedAt', closed_at, 'peakPrice', peak_price, 'reason', $2::text, 'at', NOW()))
  END`;

export async function neutralizeIbCrowdRejects(): Promise<{ skipped?: string; closed: number; open: number; noMetric: number; ids: number[] }> {
  if (process.env.NODE_ENV !== "production") return { skipped: "not_production", closed: 0, open: 0, noMetric: 0, ids: [] };
  const client = await pool.connect();
  try {
    await client.query("BEGIN");
    await client.query("SET LOCAL lock_timeout = '5s'");
    await client.query("SELECT pg_advisory_xact_lock(hashtext('ib_crowd_neutral_close'))");
    const done = await client.query("SELECT 1 FROM neon_recalc_markers WHERE name = $1", [IB_CROWD_CLOSE_REASON]);
    if (done.rows.length) {
      await client.query("COMMIT");
      return { skipped: "already_applied", closed: 0, open: 0, noMetric: 0, ids: [] };
    }
    const rows = (
      await client.query(
        `SELECT t.id, t.signal_id, t.symbol, t.status::text AS status,
                t.entry_global_long_pct::double precision AS p24
           FROM tracked_signals t
          WHERE t.sentiment_key = 'impulse_buy'
            AND t.detected_at >= $1::timestamptz
            AND t.status::text <> 'reclassified'
          ORDER BY t.id
          FOR UPDATE OF t`,
        [MONTH_START],
      )
    ).rows as { id: number; signal_id: number; symbol: string; status: string; p24: number | null }[];
    const noMetric = rows.filter((r) => r.p24 === null).length;
    const reject = rows.filter((r) => r.p24 !== null && r.p24 >= IMPULSE_BUY_MAX_CROWD_LONG_PCT);
    const open = reject.filter((r) => r.status === "active" || r.status === "in_run");
    const closedRows = reject.filter((r) => r.status !== "active" && r.status !== "in_run");
    let closed = 0;
    if (closedRows.length) {
      const r = await client.query(
        `UPDATE tracked_signals
            SET ${KEEP_ORIGINAL},
                status = 'reclassified', cancel_reason = $2,
                exit_price = NULL, pnl_percent = NULL, closed_at = NULL, updated_at = NOW()
          WHERE id = ANY($1::integer[]) AND sentiment_key = 'impulse_buy'
            AND status::text IN ('stop_loss', 'bu_stop', 'profit', 'expired', 'cancelled', 'breakeven')
          RETURNING id`,
        [closedRows.map((x) => x.id), IB_CROWD_CLOSE_REASON],
      );
      closed = r.rows.length;
    }
    let openClosed = 0;
    if (open.length) {
      await client.query(`UPDATE tracked_signals SET ${KEEP_ORIGINAL} WHERE id = ANY($1::integer[])`, [open.map((x) => x.id), IB_CROWD_CLOSE_REASON]);
      openClosed = await closeGroup(
        client as never,
        open.map((x) => [x.id, x.signal_id, x.symbol, "impulse_buy"]) as never,
        "impulse_buy",
        IB_CROWD_CLOSE_REASON,
      );
    }
    await client.query("INSERT INTO neon_recalc_markers (name) VALUES ($1) ON CONFLICT DO NOTHING", [IB_CROWD_CLOSE_REASON]);
    await client.query("COMMIT");
    return { closed, open: openClosed, noMetric, ids: reject.map((x) => x.id) };
  } catch (error) {
    await client.query("ROLLBACK");
    throw error;
  } finally {
    client.release();
  }
}
