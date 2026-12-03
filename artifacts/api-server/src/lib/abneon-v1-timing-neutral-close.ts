import { pool } from "@workspace/db";
import { ABNEON_BUYER_4H_CANDLES, ABNEON_REACTION_WINDOW_H } from "./abneon-rule-entry.js";

/**
 * Owner 2026-12-03: ABNeon goes back to the v1 timing (abneon-rule-entry.ts: buyer = the touch 4H candle or one of the
 * next two; entry no later than 8 h after the test low). The November signals of the v2 rule that the v1 timing would
 * not have given leave the statistics. Taken from the readings the bot recorded at the entry
 * (decision_metrics.neonLevel.ruleEntry): hoursFromTestLow > 8, or the buyer 4H candle later than the touch 4H candle
 * + 2. Only CLOSED rows → reclassified (outcome kept in decision_metrics.beforeNeutralClose); open positions are not
 * touched (no cancel goes to the trading bot). Rows without the readings are not touched. Runs once (marker).
 * Production only.
 */
export const ABNEON_V1_TIMING_REASON = "abneon_v1_timing_owner_20261203";
const H1 = 3_600_000;
const H4 = 4 * H1;

export async function neutralizeAbneonV1TimingRejects(): Promise<{
  skipped?: string; reclassified: number; noMetric: number; ids: number[];
}> {
  const empty = { reclassified: 0, noMetric: 0, ids: [] as number[] };
  if (process.env.NODE_ENV !== "production") return { skipped: "not_production", ...empty };
  const client = await pool.connect();
  try {
    await client.query("BEGIN");
    await client.query("SET LOCAL lock_timeout = '5s'");
    await client.query("SELECT pg_advisory_xact_lock(hashtext('abneon_v1_timing_neutral_close'))");
    const done = await client.query("SELECT 1 FROM neon_recalc_markers WHERE name = $1", [ABNEON_V1_TIMING_REASON]);
    if (done.rows.length) { await client.query("COMMIT"); return { skipped: "already_applied", ...empty }; }
    const rows = (
      await client.query(
        `SELECT id,
                (decision_metrics->'neonLevel'->'ruleEntry'->>'hoursFromTestLow')::double precision AS hours,
                (decision_metrics->'neonLevel'->'ruleEntry'->>'testTime')::double precision AS test_time,
                (decision_metrics->'neonLevel'->'ruleEntry'->>'buyerCandleTime')::double precision AS buyer_time
           FROM tracked_signals
          WHERE sentiment_key = 'neon_support_bounce'
            AND detected_at >= '2026-11-01 00:00:00'::timestamp
            AND status::text IN ('stop_loss', 'bu_stop', 'profit', 'expired', 'cancelled', 'breakeven')
            AND decision_metrics->'neonLevel'->'ruleEntry'->>'version' = 'abneon-r8-v2'
          ORDER BY id
          FOR UPDATE`,
      )
    ).rows as { id: number; hours: number | null; test_time: number | null; buyer_time: number | null }[];
    const noMetric = rows.filter((r) => r.hours === null || r.test_time === null || r.buyer_time === null).length;
    const cut = rows.filter((r) => {
      if (r.hours === null || r.test_time === null || r.buyer_time === null) return false;
      const touch4h = Math.floor(r.test_time / H4) * H4;
      return r.hours > ABNEON_REACTION_WINDOW_H || r.buyer_time > touch4h + (ABNEON_BUYER_4H_CANDLES - 1) * H4;
    });
    let reclassified = 0;
    if (cut.length) {
      const u = await client.query(
        `UPDATE tracked_signals
            SET decision_metrics = COALESCE(decision_metrics, '{}'::jsonb) || CASE
                  WHEN COALESCE(decision_metrics, '{}'::jsonb) ? 'beforeNeutralClose' THEN '{}'::jsonb
                  ELSE jsonb_build_object('beforeNeutralClose', jsonb_build_object(
                    'status', status::text, 'pnlPercent', pnl_percent, 'exitPrice', exit_price,
                    'closedAt', closed_at, 'peakPrice', peak_price, 'reason', $2::text, 'at', NOW()))
                END,
                status = 'reclassified', cancel_reason = $2,
                exit_price = NULL, pnl_percent = NULL, closed_at = NULL,
                trailing_stop_level = NULL, trailing_stop_armed_at = NULL,
                pending_milestone = NULL, pending_milestone_kind = NULL, pending_milestone_price = NULL,
                pending_milestone_trailing_stop = NULL, pending_milestone_status = NULL,
                pending_milestone_lease_until = NULL, updated_at = NOW()
          WHERE id = ANY($1::integer[]) AND sentiment_key = 'neon_support_bounce'
            AND status::text IN ('stop_loss', 'bu_stop', 'profit', 'expired', 'cancelled', 'breakeven')
          RETURNING id`,
        [cut.map((r) => r.id), ABNEON_V1_TIMING_REASON],
      );
      reclassified = u.rows.length;
    }
    await client.query("INSERT INTO neon_recalc_markers (name) VALUES ($1) ON CONFLICT DO NOTHING", [ABNEON_V1_TIMING_REASON]);
    await client.query("COMMIT");
    return { reclassified, noMetric, ids: cut.map((r) => r.id) };
  } catch (error) {
    await client.query("ROLLBACK");
    throw error;
  } finally {
    client.release();
  }
}
