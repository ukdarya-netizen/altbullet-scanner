import { pool } from "@workspace/db";
import { closeGroup } from "./impulse-buy-filter-neutral-close.js";

const REASON = "impulse_buy_owner_requested_neutral_close_20261211";

type Target = readonly [number, number, string, string];

const TARGETS: Target[] = [
  [4165, 25031, "PHAROS-USDT", "impulse_buy"],
  [4171, 25331, "TRUST-USDT", "impulse_buy"],
];

const DECEMBER_STOP_LOSS_TARGETS = [
  [4159, 25019, "APE-USDT"],
  [4161, 25023, "MARSCOIN-USDT"],
  [4164, 25030, "MUBARAK-USDT"],
  [4168, 25221, "LA-USDT"],
] as const;
const DECEMBER_START_UTC = "2026-11-30 20:00:00";
const JANUARY_START_UTC = "2026-12-31 20:00:00";
const DECEMBER_STOP_LOSS_REASON =
  "impulse_buy_dec_2026_stop_losses_owner_neutral_reclassification";

type QueryClient = {
  query: (
    text: string,
    values?: unknown[],
  ) => Promise<{ rows: Record<string, unknown>[] }>;
};

type LockedRow = {
  id: number;
  symbol: string;
  signal_id: number | null;
  pattern: string | null;
  status: string;
  runner_state: string | null;
  core_closed_at: Date | null;
};

/**
 * One-time owner request: remove the currently open IB rows from tracking and
 * outcome statistics without creating an exit price, close time, or PnL.
 */
export async function neutralizeOwnerRequestedOpenImpulseBuys(): Promise<{
  closedIds: number[];
  skippedIds: number[];
}> {
  if (process.env.NODE_ENV !== "production") {
    return { closedIds: [], skippedIds: TARGETS.map(([id]) => id) };
  }

  const client = await pool.connect();
  try {
    await client.query("BEGIN");
    await client.query("SET LOCAL lock_timeout = '5s'");
    await client.query(
      "SELECT pg_advisory_xact_lock(hashtext('owner_requested_open_ib_neutral_close_20261211'))",
    );

    const rows = (await client.query(
      `SELECT id, symbol, signal_id, sentiment_key AS pattern,
              status::text AS status, runner_state, core_closed_at
         FROM tracked_signals
        WHERE id = ANY($1::integer[])
        ORDER BY id
        FOR UPDATE`,
      [TARGETS.map(([id]) => id)],
    )).rows as unknown as LockedRow[];

    const eligible: Target[] = [];
    const skippedIds: number[] = [];
    for (const target of TARGETS) {
      const [id, signalId, symbol, pattern] = target;
      const row = rows.find((candidate) => candidate.id === id);
      if (!row) {
        skippedIds.push(id);
        continue;
      }
      if (
        row.symbol !== symbol ||
        row.signal_id !== signalId ||
        row.pattern !== pattern
      ) {
        throw new Error(`Owner-requested IB neutral close: lineage mismatch for ${id}`);
      }
      if (
        (row.status !== "active" && row.status !== "in_run") ||
        row.runner_state !== null ||
        row.core_closed_at !== null
      ) {
        skippedIds.push(id);
        continue;
      }
      eligible.push(target);
    }

    const count =
      eligible.length > 0
        ? await closeGroup(client, eligible, "impulse_buy", REASON)
        : 0;
    if (count !== eligible.length) {
      throw new Error("Owner-requested IB neutral close: concurrent change prevented update");
    }

    await client.query("COMMIT");
    return {
      closedIds: eligible.map(([id]) => id),
      skippedIds,
    };
  } catch (error) {
    await client.query("ROLLBACK");
    throw error;
  } finally {
    client.release();
  }
}

type StopLossRow = {
  id: number;
  signal_id: number;
  symbol: string;
  sentiment_key: string;
  status: string;
  cancel_reason: string | null;
  closed_in_month: boolean;
  has_before_neutral_close: boolean;
  prior_neutral_status: string | null;
  core_closed_at: Date | null;
  core_pnl_percent: number | null;
  runner_state: string | null;
  runner_closed_at: Date | null;
  runner_pnl_percent: number | null;
};

export type DecemberIbStopLossNeutralResult = {
  skipped?: "not_production";
  requested: number;
  reviewed: number;
  reclassified: number;
  alreadyExcluded: number;
  trackedIds: number[];
};

/**
 * One-time production statistics correction for the reviewed December 2026
 * IB stop-losses. The original outcome is preserved for audit.
 */
export async function neutralizeOwnerRequestedDecemberIbStopLosses(): Promise<DecemberIbStopLossNeutralResult> {
  const requested = DECEMBER_STOP_LOSS_TARGETS.length;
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
      "SELECT pg_advisory_xact_lock(hashtext('impulse_buy_dec_stop_loss_neutral_20261211'))",
    );

    const ids = DECEMBER_STOP_LOSS_TARGETS.map(([id]) => id);
    const locked = await client.query(
      `SELECT id, signal_id, symbol, sentiment_key,
              status::text AS status, cancel_reason,
              COALESCE(
                closed_at,
                (decision_metrics #>> '{beforeNeutralClose,closedAt}')::timestamp
              ) >= $2::timestamp
                AND COALESCE(
                  closed_at,
                  (decision_metrics #>> '{beforeNeutralClose,closedAt}')::timestamp
                ) < $3::timestamp
                AS closed_in_month,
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
      [ids, DECEMBER_START_UTC, JANUARY_START_UTC],
    );
    const rows = locked.rows as unknown as StopLossRow[];
    if (rows.length !== requested) {
      throw new Error(
        `December IB stop-loss neutralization expected ${requested} rows, found ${rows.length}`,
      );
    }

    const eligibleIds: number[] = [];
    const alreadyExcludedIds: number[] = [];
    for (const [id, signalId, symbol] of DECEMBER_STOP_LOSS_TARGETS) {
      const row = rows.find((candidate) => candidate.id === id);
      if (
        !row ||
        row.signal_id !== signalId ||
        row.symbol !== symbol ||
        row.sentiment_key !== "impulse_buy" ||
        !row.closed_in_month
      ) {
        throw new Error(
          `December IB stop-loss neutralization lineage mismatch for tracker ${id}`,
        );
      }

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
          `December IB stop-loss neutralization unexpected state for tracker ${id}`,
        );
      }
      eligibleIds.push(id);
    }

    let reclassified = 0;
    if (eligibleIds.length > 0) {
      const eligibleTargets = DECEMBER_STOP_LOSS_TARGETS.filter(([id]) =>
        eligibleIds.includes(id),
      );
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
            AND t.closed_at >= $6::timestamp
            AND t.closed_at < $7::timestamp
          RETURNING t.id`,
        [
          eligibleTargets.map(([id]) => id),
          eligibleTargets.map(([, signalId]) => signalId),
          eligibleTargets.map(([, , symbol]) => symbol),
          DECEMBER_STOP_LOSS_REASON,
          eligibleIds,
          DECEMBER_START_UTC,
          JANUARY_START_UTC,
        ],
      );
      reclassified = updated.rows.length;
      if (reclassified !== eligibleIds.length) {
        throw new Error(
          `December IB stop-loss neutralization changed ${reclassified} of ${eligibleIds.length} locked rows`,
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
