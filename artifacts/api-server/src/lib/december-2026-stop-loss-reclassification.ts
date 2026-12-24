import { pool } from "@workspace/db";
import { logger } from "./logger.js";

const REASON = "owner_december_2026_stop_losses_removed_from_statistics";
const AUDIT_KEY = "december2026StopLossExclusion";

type Target = {
  id: number;
  signalId: number;
  symbol: string;
  pattern: string;
  closedAtUtc: string;
};

// Exact production rows observed before this correction was prepared. The
// fixed identity list means later December stop losses are not included.
const TARGETS: readonly Target[] = [
  {
    id: 4156,
    signalId: 25011,
    symbol: "PIEVERSE-USDT",
    pattern: "stealth_breakout",
    closedAtUtc: "2026-12-07 14:44:07.094",
  },
  {
    id: 4173,
    signalId: 25335,
    symbol: "PHAROS-USDT",
    pattern: "stealth_breakout",
    closedAtUtc: "2026-12-11 13:19:05.940",
  },
  {
    id: 4174,
    signalId: 25343,
    symbol: "RIVER-USDT",
    pattern: "liquidation_cascade",
    closedAtUtc: "2026-12-11 16:35:40.881",
  },
  {
    id: 4172,
    signalId: 25333,
    symbol: "BSB-USDT",
    pattern: "stealth_breakout",
    closedAtUtc: "2026-12-12 05:39:28.484",
  },
  {
    id: 4177,
    signalId: 25484,
    symbol: "POWER-USDT",
    pattern: "liquidation_cascade",
    closedAtUtc: "2026-12-13 14:08:32.378",
  },
  {
    id: 4179,
    signalId: 25497,
    symbol: "MIRANETWORK-USDT",
    pattern: "neon_support_bounce",
    closedAtUtc: "2026-12-14 16:02:43.456",
  },
  {
    id: 4180,
    signalId: 25501,
    symbol: "TAIKO-USDT",
    pattern: "stealth_breakout",
    closedAtUtc: "2026-12-15 04:12:47.204",
  },
  {
    id: 4181,
    signalId: 25505,
    symbol: "ARK-USDT",
    pattern: "neon_support_bounce",
    closedAtUtc: "2026-12-16 01:02:53.133",
  },
  {
    id: 4188,
    signalId: 25530,
    symbol: "NOT-USDT",
    pattern: "stealth_breakout",
    closedAtUtc: "2026-12-17 06:34:21.394",
  },
  {
    id: 4183,
    signalId: 25512,
    symbol: "PROM-USDT",
    pattern: "neon_support_bounce",
    closedAtUtc: "2026-12-17 19:29:21.066",
  },
  {
    id: 4184,
    signalId: 25514,
    symbol: "BANANAS31-USDT",
    pattern: "neon_support_bounce",
    closedAtUtc: "2026-12-20 08:01:40.520",
  },
];

type ProductionRow = {
  id: number;
  signal_id: number | null;
  symbol: string;
  sentiment_key: string | null;
  status: string;
  cancel_reason: string | null;
  closed_at_utc: string | null;
  has_audit: boolean;
  audited_closed_at_utc: string | null;
  core_closed_at: Date | null;
  core_pnl_percent: number | null;
};

/**
 * Remove the reviewed, already-closed December stop losses from both strategy
 * statistics and the personal calculator. Source signal rows remain untouched;
 * the original tracker outcome is retained in decision_metrics for audit.
 */
export async function reclassifyDecember2026ClosedStopLosses(): Promise<number> {
  if (process.env.NODE_ENV !== "production") return 0;

  const client = await pool.connect();
  try {
    await client.query("BEGIN");
    await client.query("SET LOCAL lock_timeout = '5s'");
    await client.query(
      "SELECT pg_advisory_xact_lock(hashtext('december_2026_closed_stop_loss_statistics_exclusion'))",
    );

    const rows = (
      await client.query<ProductionRow>(
        `SELECT id, signal_id, symbol, sentiment_key, status::text AS status,
                cancel_reason,
                to_char(closed_at, 'YYYY-MM-DD HH24:MI:SS.MS') AS closed_at_utc,
                COALESCE(decision_metrics, '{}'::jsonb) ? $2 AS has_audit,
                decision_metrics->'${AUDIT_KEY}'->>'closedAtUtc'
                  AS audited_closed_at_utc,
                core_closed_at, core_pnl_percent
           FROM tracked_signals
          WHERE id = ANY($1::int[])
          ORDER BY id
          FOR UPDATE`,
        [TARGETS.map((target) => target.id), AUDIT_KEY],
      )
    ).rows;

    if (rows.length !== TARGETS.length) {
      throw new Error(
        `Expected ${TARGETS.length} reviewed rows, found ${rows.length}`,
      );
    }

    const byId = new Map(rows.map((row) => [row.id, row]));
    const matchesIdentity = (target: Target, row: ProductionRow) =>
      row.signal_id === target.signalId &&
      row.symbol === target.symbol &&
      row.sentiment_key === target.pattern;

    for (const target of TARGETS) {
      const row = byId.get(target.id);
      if (!row || !matchesIdentity(target, row)) {
        throw new Error(`Reviewed tracker identity mismatch for ${target.id}`);
      }
    }

    const alreadyApplied = TARGETS.every((target) => {
      const row = byId.get(target.id)!;
      return (
        row.status === "reclassified" &&
        row.cancel_reason === REASON &&
        row.closed_at_utc === null &&
        row.audited_closed_at_utc === `${target.closedAtUtc}Z`
      );
    });
    if (alreadyApplied) {
      await client.query("COMMIT");
      logger.info(
        { count: TARGETS.length },
        "December 2026 closed stop-loss statistics exclusion already applied",
      );
      return 0;
    }

    for (const target of TARGETS) {
      const row = byId.get(target.id)!;
      if (
        row.status !== "stop_loss" ||
        row.closed_at_utc !== target.closedAtUtc ||
        row.has_audit ||
        row.core_closed_at !== null ||
        row.core_pnl_percent !== null
      ) {
        throw new Error(
          `Reviewed December stop-loss state mismatch for ${target.id}`,
        );
      }
    }

    const updated = await client.query<{ id: number }>(
      `UPDATE tracked_signals AS t
          SET decision_metrics = COALESCE(t.decision_metrics, '{}'::jsonb) ||
                jsonb_build_object(
                  '${AUDIT_KEY}',
                  jsonb_build_object(
                    'status', t.status::text,
                    'pnlPercent', t.pnl_percent,
                    'exitPrice', t.exit_price,
                    'closedAtUtc',
                      to_char(t.closed_at, 'YYYY-MM-DD HH24:MI:SS.MS') || 'Z',
                    'peakPrice', t.peak_price,
                    'reason', $2::text,
                    'recordedAtUtc',
                      to_char(
                        NOW() AT TIME ZONE 'UTC',
                        'YYYY-MM-DD HH24:MI:SS.MS'
                      ) || 'Z'
                  )
                ),
              status = 'reclassified',
              cancel_reason = $2::text,
              exit_price = NULL,
              pnl_percent = NULL,
              closed_at = NULL,
              updated_at = NOW()
        WHERE t.id = ANY($1::int[])
          AND t.status::text = 'stop_loss'
        RETURNING t.id`,
      [TARGETS.map((target) => target.id), REASON],
    );

    if (updated.rows.length !== TARGETS.length) {
      throw new Error(
        `Expected to reclassify ${TARGETS.length} rows, updated ${updated.rows.length}`,
      );
    }

    await client.query("COMMIT");
    logger.info(
      { count: updated.rows.length, ids: updated.rows.map((row) => row.id) },
      "December 2026 closed stop losses removed from statistics",
    );
    return updated.rows.length;
  } catch (error) {
    await client.query("ROLLBACK");
    throw error;
  } finally {
    client.release();
  }
}
