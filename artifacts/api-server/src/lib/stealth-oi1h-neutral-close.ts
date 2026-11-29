import { pool } from "@workspace/db";
import { closeGroup } from "./impulse-buy-filter-neutral-close.js";
import { NEON_LEVEL_MIN_OI1H_PCT } from "./stealth-neon-level-breakout.js";

/**
 * Owner 2026-11-29: the new Stealth rule «CoinGlass OI Δ1h ≥ 4% at the entry» is applied to November
 * retroactively. Every November ABNeon-level Stealth whose recorded entry OI 1h (tracked_signals.entry_oi_1h)
 * is below 4% leaves the statistics (all outcomes). Closed rows → reclassified; open rows close neutrally
 * (closeGroup, as every earlier neutralization). Nothing is deleted: the original outcome stays in
 * decision_metrics.beforeNeutralClose. Rows without the reading are not touched. Runs once (marker).
 * Production only.
 */
export const STEALTH_OI1H_REASON = "stealth_neon_level_oi1h_below_4pct_owner_20261129";

const KEEP_ORIGINAL = `decision_metrics = COALESCE(decision_metrics, '{}'::jsonb) || CASE
    WHEN COALESCE(decision_metrics, '{}'::jsonb) ? 'beforeNeutralClose' THEN '{}'::jsonb
    ELSE jsonb_build_object('beforeNeutralClose', jsonb_build_object(
      'status', status::text, 'pnlPercent', pnl_percent, 'exitPrice', exit_price,
      'closedAt', closed_at, 'peakPrice', peak_price, 'reason', $2::text,
      'entryOi1h', entry_oi_1h, 'at', NOW()))
  END`;

export async function neutralizeStealthOi1hRejects(): Promise<{
  skipped?: string; reclassified: number; openClosed: number; noMetric: number; ids: number[];
}> {
  const empty = { reclassified: 0, openClosed: 0, noMetric: 0, ids: [] as number[] };
  if (process.env.NODE_ENV !== "production") return { skipped: "not_production", ...empty };
  const client = await pool.connect();
  try {
    await client.query("BEGIN");
    await client.query("SET LOCAL lock_timeout = '5s'");
    await client.query("SELECT pg_advisory_xact_lock(hashtext('stealth_oi1h_neutral_close'))");
    const done = await client.query("SELECT 1 FROM neon_recalc_markers WHERE name = $1", [STEALTH_OI1H_REASON]);
    if (done.rows.length) { await client.query("COMMIT"); return { skipped: "already_applied", ...empty }; }
    const rows = (
      await client.query(
        `SELECT id, signal_id, symbol, status::text AS status, entry_oi_1h::double precision AS oi1h
           FROM tracked_signals
          WHERE sentiment_key = 'stealth_breakout'
            AND detected_at >= '2026-11-01 00:00:00'::timestamp
            AND status::text <> 'reclassified'
            AND decision_metrics ? 'stealthNeonLevel'
          ORDER BY id
          FOR UPDATE`,
      )
    ).rows as { id: number; signal_id: number; symbol: string; status: string; oi1h: number | null }[];
    const noMetric = rows.filter((r) => r.oi1h === null).length;
    const cur = rows.filter((r) => r.oi1h !== null && r.oi1h < NEON_LEVEL_MIN_OI1H_PCT);
    const isOpen = (s: string) => s === "active" || s === "in_run";
    const closedRows = cur.filter((r) => !isOpen(r.status));
    const openRows = cur.filter((r) => isOpen(r.status));
    let reclassified = 0;
    if (closedRows.length) {
      const u = await client.query(
        `UPDATE tracked_signals
            SET ${KEEP_ORIGINAL},
                status = 'reclassified', cancel_reason = $2,
                exit_price = NULL, pnl_percent = NULL, closed_at = NULL,
                trailing_stop_level = NULL, trailing_stop_armed_at = NULL,
                pending_milestone = NULL, pending_milestone_kind = NULL, pending_milestone_price = NULL,
                pending_milestone_trailing_stop = NULL, pending_milestone_status = NULL,
                pending_milestone_lease_until = NULL, updated_at = NOW()
          WHERE id = ANY($1::integer[]) AND sentiment_key = 'stealth_breakout'
            AND status::text IN ('stop_loss', 'bu_stop', 'profit', 'expired', 'cancelled', 'breakeven')
          RETURNING id`,
        [closedRows.map((r) => r.id), STEALTH_OI1H_REASON],
      );
      reclassified = u.rows.length;
    }
    let openClosed = 0;
    if (openRows.length) {
      await client.query(`UPDATE tracked_signals SET ${KEEP_ORIGINAL} WHERE id = ANY($1::integer[])`,
        [openRows.map((r) => r.id), STEALTH_OI1H_REASON]);
      openClosed = await closeGroup(
        client as never,
        openRows.map((r) => [r.id, r.signal_id, r.symbol, "stealth_breakout"]) as never,
        "stealth_breakout",
        STEALTH_OI1H_REASON,
      );
    }
    if (cur.length) {
      await client.query(
        `UPDATE stealth_breakout_armed_setups
            SET status = 'reclassified', terminal_reason = $2::text, updated_at = NOW()
          WHERE fired_signal_id = ANY($1::integer[]) AND status = 'fired'`,
        [cur.map((r) => r.signal_id), STEALTH_OI1H_REASON],
      );
    }
    await client.query("INSERT INTO neon_recalc_markers (name) VALUES ($1) ON CONFLICT DO NOTHING", [STEALTH_OI1H_REASON]);
    await client.query("COMMIT");
    return { reclassified, openClosed, noMetric, ids: cur.map((r) => r.id) };
  } catch (error) {
    await client.query("ROLLBACK");
    throw error;
  } finally {
    client.release();
  }
}
