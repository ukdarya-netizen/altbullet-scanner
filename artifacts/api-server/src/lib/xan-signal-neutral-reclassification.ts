import { pool } from "@workspace/db";
import { logger } from "./logger.js";

const TARGET = {
  trackedId: 4155,
  signalId: 25003,
  symbol: "XAN-USDT",
  sentimentKey: "stealth_breakout",
} as const;

export const XAN_SIGNAL_NEUTRAL_RECLASSIFICATION_REASON =
  "stealth_owner_xan_4155_neutral_reclassification";

type QueryClient = {
  query: (
    text: string,
    values?: unknown[],
  ) => Promise<{ rows: Record<string, unknown>[] }>;
};

/**
 * One-time owner request: exclude only XAN tracked signal 4155 from outcomes.
 * Keep its source row, but do not manufacture an exit, PnL, or close time.
 */
export async function reclassifyOwnerRequestedXanSignal(): Promise<number> {
  if (process.env.NODE_ENV !== "production") return 0;

  const client = await pool.connect();
  try {
    await client.query("BEGIN");
    const moved = await reclassifyXanSignalInTransaction(client);
    await client.query("COMMIT");
    return moved;
  } catch (error) {
    await client.query("ROLLBACK");
    throw error;
  } finally {
    client.release();
  }
}

async function reclassifyXanSignalInTransaction(
  client: QueryClient,
): Promise<number> {
  const reason = XAN_SIGNAL_NEUTRAL_RECLASSIFICATION_REASON;
  await client.query(
    "SELECT pg_advisory_xact_lock(hashtext('stealth_xan_4155_neutral_reclassification'))",
  );

  const locked = await client.query(
    `SELECT status::text AS status, runner_state, core_closed_at, cancel_reason
       FROM tracked_signals
      WHERE id = $1 AND signal_id = $2 AND symbol = $3 AND sentiment_key = $4
      FOR UPDATE`,
    [
      TARGET.trackedId,
      TARGET.signalId,
      TARGET.symbol,
      TARGET.sentimentKey,
    ],
  );
  const row = locked.rows[0] as
    | {
        status: string;
        runner_state: string | null;
        core_closed_at: Date | null;
        cancel_reason: string | null;
      }
    | undefined;

  if (
    !row ||
    !["active", "in_run"].includes(row.status) ||
    row.runner_state !== null ||
    row.core_closed_at !== null
  ) {
    logger.info(
      {
        trackedId: TARGET.trackedId,
        found: Boolean(row),
        status: row?.status ?? null,
        cancelReason: row?.cancel_reason ?? null,
      },
      "Owner-requested XAN signal reclassification skipped",
    );
    return 0;
  }

  const updated = await client.query(
    `UPDATE tracked_signals
        SET status = 'reclassified',
            cancel_reason = $5,
            exit_price = NULL,
            pnl_percent = NULL,
            closed_at = NULL,
            trailing_stop_level = NULL,
            trailing_stop_armed_at = NULL,
            last_smart_cancel_check_at = NULL,
            pending_milestone = NULL,
            pending_milestone_kind = NULL,
            pending_milestone_price = NULL,
            pending_milestone_trailing_stop = NULL,
            pending_milestone_status = NULL,
            pending_milestone_lease_until = NULL,
            updated_at = NOW()
      WHERE id = $1 AND signal_id = $2 AND symbol = $3
        AND sentiment_key = $4 AND status IN ('active', 'in_run')
      RETURNING id`,
    [
      TARGET.trackedId,
      TARGET.signalId,
      TARGET.symbol,
      TARGET.sentimentKey,
      reason,
    ],
  );
  if (updated.rows.length !== 1) {
    throw new Error("XAN neutral reclassification update did not match one row");
  }

  await client.query(
    `UPDATE stealth_breakout_armed_setups
        SET status = 'reclassified', terminal_reason = $2, updated_at = NOW()
      WHERE fired_signal_id = $1 AND symbol = $3 AND status = 'fired'`,
    [TARGET.signalId, reason, TARGET.symbol],
  );
  await client.query(
    `UPDATE milestone_notification_deliveries
        SET status = 'abandoned', lease_until = NULL, claim_token = NULL,
            last_error = $2
      WHERE tracked_signal_id = $1 AND status IN ('ready', 'retry', 'failed')`,
    [TARGET.trackedId, reason],
  );
  await client.query(
    `WITH abandoned AS (
       UPDATE telegram_photo_deliveries p
          SET status = 'abandoned', lease_until = NULL, claim_token = NULL,
              last_error = $2, updated_at = NOW()
        WHERE (p.status IN ('ready', 'retry', 'failed')
               OR (p.status = 'processing' AND p.send_attempted_at IS NULL))
          AND (p.dedup_key = 'signal:' || $1::text
               OR p.dedup_key LIKE 'position:' || $3::text || ':%'
               OR p.dedup_key LIKE 'milestone:v3:' || $3::text || ':%')
        RETURNING p.dedup_key
     )
     UPDATE telegram_delivery_events e
        SET status = 'attention',
            attention_at = COALESCE(e.attention_at, NOW()),
            last_error = $2,
            updated_at = NOW()
      WHERE e.event_key IN (SELECT dedup_key FROM abandoned)
        AND e.status <> 'delivered'`,
    [TARGET.signalId, reason, TARGET.trackedId],
  );

  const relayTable = await client.query(
    "SELECT to_regclass('trading_signal_deliveries') AS relation",
  );
  if (relayTable.rows[0]?.relation != null) {
    await client.query(
      `UPDATE trading_signal_deliveries
          SET status = 'quarantined', claim_token = NULL, claim_until = NULL,
              last_error = $2
        WHERE source_signal_id = $1 AND status = 'pending'`,
      [TARGET.signalId, reason],
    );
  }

  logger.info(
    { trackedId: TARGET.trackedId, signalId: TARGET.signalId, symbol: TARGET.symbol },
    "Owner-requested XAN signal reclassified neutrally",
  );
  return 1;
}
