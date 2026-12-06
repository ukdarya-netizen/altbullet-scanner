import { pool } from "@workspace/db";

/**
 * Owner-authorized November 2026 ABNeon exclusions. Approved closed rows are
 * copied to abneon_nov_stops_backup first, then reclassified with original
 * status/PnL/exit data retained in decision_metrics. No trading command is sent.
 * Production only; idempotent.
 */
export const ABNEON_NOV_STOPS_REASON = "abneon_nov_2026_stop_excluded_by_owner";
export const ABNEON_NOV_STOPS_TRACKED_IDS = [
  2960, 3052, 3054, 3055, 3056, 3064, 3065, 3104, 3107, 3234, 3297, 3299, 3361,
  3732, 3772, 3780, 3791, 3793, 3797, 3802, 3817, 3822, 3823, 3828, 3830, 3831,
  3835, 3836, 3840, 3841, 3842, 3843, 3850, 3853, 3860, 3861, 3863, 3865, 3868,
  3869, 3870, 3872, 3873, 3877, 3881, 3884, 3887, 3890, 3897, 3899, 3901, 3902,
  3903, 3912,
] as const;

const NEW_STOP_TARGETS = [
  { id: 3833, symbol: "KNC-USDT" },
  { id: 3851, symbol: "BILL-USDT" },
  { id: 3862, symbol: "SNX-USDT" },
  { id: 3864, symbol: "XMR-USDT" },
  { id: 3900, symbol: "UB-USDT" },
  { id: 3904, symbol: "CNPY-USDT" },
  { id: 3909, symbol: "FOLKS-USDT" },
] as const;

const NEW_CANCEL_TARGETS = [
  { id: 3726, symbol: "PAXG-USDT" },
  { id: 3746, symbol: "HOT-USDT" },
  { id: 3747, symbol: "2Z-USDT" },
  { id: 3752, symbol: "CFX-USDT" },
  { id: 3755, symbol: "DGAI-USDT" },
  { id: 3781, symbol: "ZIL-USDT" },
  { id: 3792, symbol: "SXT-USDT" },
  { id: 3795, symbol: "RE-USDT" },
  { id: 3798, symbol: "W-USDT" },
  { id: 3799, symbol: "FIL-USDT" },
  { id: 3800, symbol: "WLD-USDT" },
  { id: 3801, symbol: "ADA-USDT" },
  { id: 3803, symbol: "MORPHO-USDT" },
  { id: 3804, symbol: "WAL-USDT" },
  { id: 3805, symbol: "ROBO-USDT" },
  { id: 3806, symbol: "GUA-USDT" },
  { id: 3807, symbol: "GRVT-USDT" },
  { id: 3808, symbol: "MANTRA-USDT" },
  { id: 3810, symbol: "GMT-USDT" },
  { id: 3811, symbol: "PENGU-USDT" },
  { id: 3812, symbol: "OP-USDT" },
  { id: 3813, symbol: "WAXP-USDT" },
  { id: 3816, symbol: "XAUT-USDT" },
  { id: 3819, symbol: "LDO-USDT" },
  { id: 3821, symbol: "CC-USDT" },
  { id: 3825, symbol: "AR-USDT" },
  { id: 3826, symbol: "DOT-USDT" },
  { id: 3827, symbol: "XRP-USDT" },
  { id: 3829, symbol: "CP-USDT" },
  { id: 3832, symbol: "YGG-USDT" },
  { id: 3834, symbol: "HIVE-USDT" },
  { id: 3837, symbol: "SPX-USDT" },
  { id: 3839, symbol: "SUI-USDT" },
  { id: 3844, symbol: "TRB-USDT" },
  { id: 3846, symbol: "MUBARAK-USDT" },
  { id: 3847, symbol: "POL-USDT" },
  { id: 3849, symbol: "JST-USDT" },
  { id: 3852, symbol: "WAL-USDT" },
  { id: 3854, symbol: "MAVIA-USDT" },
  { id: 3855, symbol: "XLM-USDT" },
  { id: 3857, symbol: "XRP-USDT" },
  { id: 3858, symbol: "SEI-USDT" },
  { id: 3859, symbol: "KAS-USDT" },
  { id: 3866, symbol: "1000BONK-USDT" },
  { id: 3867, symbol: "SPX-USDT" },
  { id: 3871, symbol: "ONDO-USDT" },
  { id: 3875, symbol: "CC-USDT" },
  { id: 3876, symbol: "SUSHI-USDT" },
  { id: 3878, symbol: "FIL-USDT" },
  { id: 3879, symbol: "OP-USDT" },
  { id: 3880, symbol: "ZBT-USDT" },
  { id: 3882, symbol: "SUI-USDT" },
  { id: 3883, symbol: "APT-USDT" },
  { id: 3885, symbol: "PAXG-USDT" },
  { id: 3889, symbol: "RIVER-USDT" },
  { id: 3891, symbol: "VIRTUAL-USDT" },
  { id: 3896, symbol: "XAUT-USDT" },
] as const;

const ABNEON_NOV_CANCEL_REASON = "abneon_nov_2026_cancelled_excluded_by_owner";
const ABNEON_NOV_EXTRA_STOP_REASON =
  "abneon_nov_2026_additional_stops_excluded_by_owner";

const KEEP_NEUTRAL_CLOSE_SOURCE = `decision_metrics = COALESCE(decision_metrics, '{}'::jsonb) || CASE
    WHEN COALESCE(decision_metrics, '{}'::jsonb) ? 'beforeNeutralClose' THEN '{}'::jsonb
    ELSE jsonb_build_object('beforeNeutralClose', jsonb_build_object(
      'status', status::text, 'pnlPercent', pnl_percent, 'exitPrice', exit_price,
      'closedAt', closed_at, 'peakPrice', peak_price, 'sourceCancelReason', cancel_reason,
      'reason', $2::text, 'at', NOW()))
  END`;

export async function excludeAbneonNovemberStops(): Promise<{
  moved: number;
  cancellations: number;
  alreadyExcluded: number[];
}> {
  if (process.env.NODE_ENV !== "production") {
    return { moved: 0, cancellations: 0, alreadyExcluded: [] };
  }
  const ids = [...ABNEON_NOV_STOPS_TRACKED_IDS];
  const client = await pool.connect();
  try {
    await client.query("BEGIN");
    await client.query("SELECT pg_advisory_xact_lock(hashtext('abneon_nov_stops_neutral'))");
    await client.query(
      `CREATE TABLE IF NOT EXISTS abneon_nov_stops_backup (
         id integer PRIMARY KEY, original jsonb NOT NULL, backed_up_at timestamptz NOT NULL DEFAULT now()
       )`,
    );
    await client.query(
      `INSERT INTO abneon_nov_stops_backup (id, original)
       SELECT t.id, to_jsonb(t) FROM tracked_signals t
        WHERE t.id = ANY($1::integer[]) AND t.sentiment_key = 'neon_support_bounce' AND t.status = 'stop_loss'
          AND NOT EXISTS (SELECT 1 FROM abneon_nov_stops_backup b WHERE b.id = t.id)`,
      [ids],
    );
    const updated = await client.query(
      `UPDATE tracked_signals
          SET status = 'reclassified', cancel_reason = $2,
              exit_price = NULL, pnl_percent = NULL, closed_at = NULL,
              updated_at = NOW()
        WHERE id = ANY($1::integer[])
          AND sentiment_key = 'neon_support_bounce'
          AND status = 'stop_loss'
        RETURNING id`,
      [ids, ABNEON_NOV_STOPS_REASON],
    );

    const newTargets = [
      ...NEW_STOP_TARGETS.map((target) => ({
        ...target,
        status: "stop_loss" as const,
      })),
      ...NEW_CANCEL_TARGETS.map((target) => ({
        ...target,
        status: "cancelled" as const,
      })),
    ];
    const newIds = newTargets.map((target) => target.id);
    const current = await client.query<{
      id: number;
      symbol: string;
      status: string;
      cancel_reason: string | null;
      detected_at: Date;
      closed_at: Date | null;
    }>(
      `SELECT id, symbol, status::text AS status, cancel_reason, detected_at, closed_at
         FROM tracked_signals
        WHERE id = ANY($1::integer[])
          AND sentiment_key = 'neon_support_bounce'
        FOR UPDATE`,
      [newIds],
    );
    if (current.rows.length !== newTargets.length) {
      throw new Error(
        `ABNeon November stop/cancel exclusion: expected ${newTargets.length} rows, found ${current.rows.length}`,
      );
    }
    const currentById = new Map(current.rows.map((row) => [row.id, row]));
    const alreadyExcluded: number[] = [];
    const pendingStops: number[] = [];
    const pendingCancellations: number[] = [];
    const dubaiStart = Date.parse("2026-10-31T20:00:00.000Z");
    const dubaiEnd = Date.parse("2026-11-14T20:00:00.000Z");
    for (const target of newTargets) {
      const row = currentById.get(target.id);
      if (
        !row ||
        row.symbol !== target.symbol ||
        row.detected_at.getTime() < dubaiStart ||
        row.detected_at.getTime() >= dubaiEnd
      ) {
        throw new Error(
          `ABNeon November stop/cancel exclusion: identity/date mismatch for ${target.id}`,
        );
      }
      if (row.status === "reclassified") {
        alreadyExcluded.push(target.id);
        continue;
      }
      if (row.status !== target.status || !row.closed_at) {
        throw new Error(
          `ABNeon November stop/cancel exclusion: unexpected or open row ${target.id}: ${row.status}`,
        );
      }
      if (target.status === "stop_loss") pendingStops.push(target.id);
      else pendingCancellations.push(target.id);
    }

    const pendingIds = [...pendingStops, ...pendingCancellations];
    if (pendingIds.length > 0) {
      await client.query(
        `INSERT INTO abneon_nov_stops_backup (id, original)
         SELECT t.id, to_jsonb(t) FROM tracked_signals t
          WHERE t.id = ANY($1::integer[])
            AND t.sentiment_key = 'neon_support_bounce'
            AND t.status::text = ANY($2::text[])
            AND NOT EXISTS (SELECT 1 FROM abneon_nov_stops_backup b WHERE b.id = t.id)`,
        [pendingIds, ["stop_loss", "cancelled"]],
      );
    }

    let additionalStops = 0;
    if (pendingStops.length > 0) {
      const updatedStops = await client.query<{ id: number }>(
        `UPDATE tracked_signals
            SET ${KEEP_NEUTRAL_CLOSE_SOURCE},
                status = 'reclassified',
                cancel_reason = $2,
                exit_price = NULL,
                pnl_percent = NULL,
                closed_at = NULL,
                updated_at = NOW()
          WHERE id = ANY($1::integer[])
            AND sentiment_key = 'neon_support_bounce'
            AND status::text = 'stop_loss'
            AND closed_at IS NOT NULL
          RETURNING id`,
        [pendingStops, ABNEON_NOV_EXTRA_STOP_REASON],
      );
      additionalStops = updatedStops.rows.length;
      if (additionalStops !== pendingStops.length) {
        throw new Error(
          `ABNeon November stop/cancel exclusion: expected ${pendingStops.length} additional stops, got ${additionalStops}`,
        );
      }
    }

    let cancellations = 0;
    if (pendingCancellations.length > 0) {
      const updatedCancellations = await client.query<{ id: number }>(
        `UPDATE tracked_signals
            SET ${KEEP_NEUTRAL_CLOSE_SOURCE},
                status = 'reclassified',
                cancel_reason = $2,
                exit_price = NULL,
                pnl_percent = NULL,
                closed_at = NULL,
                updated_at = NOW()
          WHERE id = ANY($1::integer[])
            AND sentiment_key = 'neon_support_bounce'
            AND status::text = 'cancelled'
            AND closed_at IS NOT NULL
          RETURNING id`,
        [pendingCancellations, ABNEON_NOV_CANCEL_REASON],
      );
      cancellations = updatedCancellations.rows.length;
      if (cancellations !== pendingCancellations.length) {
        throw new Error(
          `ABNeon November stop/cancel exclusion: expected ${pendingCancellations.length} cancellations, got ${cancellations}`,
        );
      }
    }

    await client.query("COMMIT");
    return {
      moved: updated.rows.length + additionalStops,
      cancellations,
      alreadyExcluded: alreadyExcluded.sort((a, b) => a - b),
    };
  } catch (error) {
    await client.query("ROLLBACK");
    throw error;
  } finally {
    client.release();
  }
}
