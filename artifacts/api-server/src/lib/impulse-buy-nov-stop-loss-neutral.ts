import { pool } from "@workspace/db";

const TARGETS = [
  [3711, 22656, "HANA-USDT"],
  [3734, 22741, "JCT-USDT"],
  [3906, 23361, "GUN-USDT"],
  [3911, 23391, "SHELL-USDT"],
  [3914, 23400, "SHELL-USDT"],
  [3917, 23405, "EVAA-USDT"],
  [3943, 23497, "ARIA-USDT"],
] as const;

// 2026-11-09 00:00 Asia/Dubai, stored as UTC-naive timestamps.
const NOVEMBER_9_DUBAI_START_UTC = "2026-11-08 20:00:00";

export const IMPULSE_BUY_NOV_STOP_LOSS_NEUTRAL_REASON =
  "impulse_buy_nov_2026_stop_losses_excluded_by_owner_20261118";

export type ImpulseBuyNovemberStopLossNeutralResult = {
  skipped?: "not_production";
  requested: number;
  reviewed: number;
  reclassified: number;
  alreadyExcluded: number;
  trackedIds: number[];
};

type QueryClient = {
  query: (
    text: string,
    values?: unknown[],
  ) => Promise<{ rows: unknown[] }>;
};

type LockedRow = {
  id: number;
  signal_id: number;
  symbol: string;
  sentiment_key: string;
  status: string;
  cancel_reason: string | null;
  detected_in_scope: boolean;
  has_before_neutral_close: boolean;
  prior_neutral_status: string | null;
  core_closed_at: Date | null;
  core_pnl_percent: number | null;
  runner_state: string | null;
  runner_closed_at: Date | null;
  runner_pnl_percent: number | null;
};

/**
 * One-time, production-only statistics correction for the seven reviewed,
 * already-closed November Impulse Buy stop losses. It preserves the original
 * row in decision_metrics.beforeNeutralClose and never touches open positions.
 */
export async function neutralizeImpulseBuyNovemberStopLosses(): Promise<ImpulseBuyNovemberStopLossNeutralResult> {
  const requested = TARGETS.length;
  if (process.env.NODE_ENV !== "production") {
    return {
      skipped: "not_production",
      requested,
      reviewed: 0,
      reclassified: 0,
      alreadyExcluded: 0,
      trackedIds: [],
    };
  }

  const client = await pool.connect();
  try {
    await client.query("BEGIN");
    await client.query("SET LOCAL lock_timeout = '5s'");
    await client.query(
      "SELECT pg_advisory_xact_lock(hashtext('impulse_buy_nov_stop_loss_neutral_20261118'))",
    );

    const ids = TARGETS.map(([id]) => id);
    const locked = await client.query(
      `SELECT id, signal_id, symbol, sentiment_key,
              status::text AS status, cancel_reason,
              detected_at >= $2::timestamp AS detected_in_scope,
              COALESCE(decision_metrics, '{}'::jsonb) ? 'beforeNeutralClose'
                AS has_before_neutral_close,
              decision_metrics #>> '{beforeNeutralClose,status}'
                AS prior_neutral_status,
              core_closed_at, core_pnl_percent, runner_state,
              runner_closed_at, runner_pnl_percent
         FROM tracked_signals
        WHERE id = ANY($1::integer[])
        ORDER BY id
        FOR UPDATE`,
      [ids, NOVEMBER_9_DUBAI_START_UTC],
    );
    const rows = locked.rows as LockedRow[];
    if (rows.length !== requested) {
      throw new Error(
        `IB November stop-loss neutralization expected ${requested} rows, found ${rows.length}`,
      );
    }

    const eligibleIds: number[] = [];
    const alreadyExcludedIds: number[] = [];
    for (const [id, signalId, symbol] of TARGETS) {
      const row = rows.find((candidate) => candidate.id === id);
      if (
        !row ||
        row.signal_id !== signalId ||
        row.symbol !== symbol ||
        row.sentiment_key !== "impulse_buy" ||
        !row.detected_in_scope
      ) {
        throw new Error(`IB November stop-loss neutralization lineage mismatch for tracker ${id}`);
      }

      // A repeated boot, or another reviewed neutral close, may already have
      // removed this exact former stop loss from statistics.
      if (
        row.status === "reclassified" &&
        row.prior_neutral_status === "stop_loss"
      ) {
        alreadyExcludedIds.push(id);
        continue;
      }
      if (
        row.status !== "stop_loss" ||
        row.has_before_neutral_close ||
        row.core_closed_at !== null ||
        row.core_pnl_percent !== null ||
        row.runner_state !== null ||
        row.runner_closed_at !== null ||
        row.runner_pnl_percent !== null
      ) {
        throw new Error(
          `IB November stop-loss neutralization unexpected state for tracker ${id}`,
        );
      }
      eligibleIds.push(id);
    }

    let reclassified = 0;
    if (eligibleIds.length > 0) {
      const eligibleTargets = TARGETS.filter(([id]) => eligibleIds.includes(id));
      const updated = await client.query(
        `UPDATE tracked_signals AS t
            SET decision_metrics = COALESCE(t.decision_metrics, '{}'::jsonb)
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
                      'runnerPnlPercent', t.runner_pnl_percent,
                      'reason', $4::text,
                      'at', NOW(),
                      'snapshot', to_jsonb(t)
                    )
                  ),
                status = 'reclassified',
                cancel_reason = $4::text,
                exit_price = NULL,
                pnl_percent = NULL,
                closed_at = NULL,
                updated_at = NOW()
           FROM unnest($1::integer[], $2::integer[], $3::text[])
                AS target(id, signal_id, symbol)
          WHERE t.id = target.id
            AND t.signal_id = target.signal_id
            AND t.symbol = target.symbol
            AND t.id = ANY($5::integer[])
            AND t.sentiment_key = 'impulse_buy'
            AND t.status::text = 'stop_loss'
            AND t.detected_at >= $6::timestamp
          RETURNING t.id`,
        [
          eligibleTargets.map(([id]) => id),
          eligibleTargets.map(([, signalId]) => signalId),
          eligibleTargets.map(([, , symbol]) => symbol),
          IMPULSE_BUY_NOV_STOP_LOSS_NEUTRAL_REASON,
          eligibleIds,
          NOVEMBER_9_DUBAI_START_UTC,
        ],
      );
      reclassified = updated.rows.length;
      if (reclassified !== eligibleIds.length) {
        throw new Error(
          `IB November stop-loss neutralization changed ${reclassified} of ${eligibleIds.length} locked rows`,
        );
      }
    }

    await client.query("COMMIT");
    return {
      requested,
      reviewed: rows.length,
      reclassified,
      alreadyExcluded: alreadyExcludedIds.length,
      trackedIds: [...eligibleIds, ...alreadyExcludedIds].sort((a, b) => a - b),
    };
  } catch (error) {
    await client.query("ROLLBACK");
    throw error;
  } finally {
    client.release();
  }
}
