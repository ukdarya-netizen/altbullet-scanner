import { sql as drizzleSql } from "drizzle-orm";
import { db } from "@workspace/db";
import { logger } from "./logger.js";

const TRACKER_ID = 4194;
const SIGNAL_ID = 25545;
const SIGNAL_SYMBOL = "USELESS-USDT";
const DETECTED_AT = "2026-12-21 08:56:15.019";
const ENTRY_PRICE = 0.12133;
const ENTRY_SOURCE = "scan:stealth_v3_retest";
const DETECTION_METHOD = "neon_level_4h_breakout";

type ReferenceKind = "tracker" | "signal" | "relay";
type ReferenceSpec = readonly [
  table: string,
  column: string,
  kind: ReferenceKind,
];

const REFERENCES: readonly ReferenceSpec[] = [
  ["signal_trajectory_log", "signal_id", "tracker"],
  ["signal_drawdown_extrema", "signal_id", "tracker"],
  ["signal_trailing_events", "signal_id", "tracker"],
  ["signal_trailing_shadow_events", "signal_id", "tracker"],
  ["signal_profit_lock_shadow_events", "signal_id", "tracker"],
  ["signal_health_events", "signal_id", "tracker"],
  ["signal_cancel_outcomes", "signal_id", "tracker"],
  ["milestone_notification_deliveries", "tracked_signal_id", "tracker"],
  ["bu_stop_followup_snapshots", "tracked_signal_id", "tracker"],
  ["altbullet_take_profit_shadow", "tracked_signal_id", "tracker"],
  ["altbullet_take_profit_shadow", "signal_id", "signal"],
  ["pattern_decision_snapshots", "tracked_signal_id", "tracker"],
  ["pattern_decision_snapshots", "signal_id", "signal"],
  ["altbullet_indicator_snapshots", "signal_id", "signal"],
  ["liq_cascade_candidate_observations", "signal_id", "signal"],
  ["stealth_breakout_observations", "confirmation_signal_id", "signal"],
  ["signal_whale_seeds", "tracked_signal_id", "tracker"],
  ["signal_whale_seeds", "signal_id", "signal"],
  ["neon_snapshots", "tracked_signal_id", "tracker"],
  ["stealth_hourly_snapshots", "tracked_signal_id", "tracker"],
  ["indicator_target_observations", "tracked_signal_id", "tracker"],
  ["indicator_target_observations", "signal_id", "signal"],
  ["reentry_shadow_events", "tracked_signal_id", "tracker"],
  ["signal_entry_extras", "tracked_signal_id", "tracker"],
  ["signal_volume_colors", "tracked_signal_id", "tracker"],
  ["vsa_entry_metrics", "tracked_signal_id", "tracker"],
  ["wyckoff_entry_metrics", "tracked_signal_id", "tracker"],
  ["lc_stop_bid_observations", "tracked_signal_id", "tracker"],
  ["lc_waiting_shadow_observations", "tracked_signal_id", "tracker"],
  ["lc_waiting_shadow_observations", "signal_id", "signal"],
  ["impulse_runner_accounting_ambiguity_audit", "tracked_signal_id", "tracker"],
  ["impulse_runner_accounting_repair_audit", "tracked_signal_id", "tracker"],
  [
    "impulse_runner_original_entry_backfill_audit",
    "tracked_signal_id",
    "tracker",
  ],
  [
    "impulse_runner_trailing_floor_repair_audit",
    "tracked_signal_id",
    "tracker",
  ],
  ["legacy_whale_reclassify_backup", "tracked_signal_id", "tracker"],
  ["tracked_signals_backup_neon_no_wait_20261025", "signal_id", "signal"],
  ["liq_cascade_watch", "signal_id", "signal"],
  ["stealth_live_windows", "signal_id", "signal"],
  ["stealth_breakout_armed_setups", "fired_signal_id", "signal"],
  ["trading_signal_deliveries", "source_signal_id", "signal"],
  ["trading_command_outbox", "tracked_signal_id", "tracker"],
  ["trading_command_outbox", "source_signal_id", "relay"],
];

function countRows(result: {
  rows: unknown[];
  rowCount?: number | null;
}): number {
  return Number(result.rowCount ?? result.rows.length);
}

/**
 * Delete only the exact owner-approved USELESS-USDT tracker and its source
 * signal. This production-only correction is safe to rerun and fails closed
 * if either row has changed or the tracker/source relationship is ambiguous.
 */
export async function deleteUselessTrackedSignal(): Promise<void> {
  if (process.env.NODE_ENV !== "production") return;

  await db.transaction(async (tx) => {
    await tx.execute(
      drizzleSql`SELECT pg_advisory_xact_lock(hashtext('useless_signal_delete_4194_25545'))`,
    );

    const trackerResult = await tx.execute(drizzleSql`
      SELECT id, signal_id, symbol, sentiment_key, stealth_detection_method,
             status, entry_price, entry_source,
             detected_at = ${DETECTED_AT}::timestamp AS detected_at_matches
        FROM tracked_signals
       WHERE id = ${TRACKER_ID}
       FOR UPDATE
    `);
    const signalResult = await tx.execute(drizzleSql`
      SELECT id, symbol, sentiment_key, stealth_detection_method
        FROM signals
       WHERE id = ${SIGNAL_ID}
       FOR UPDATE
    `);
    const tracker = trackerResult.rows[0] as
      | Record<string, unknown>
      | undefined;
    const signal = signalResult.rows[0] as Record<string, unknown> | undefined;

    if (!tracker && !signal) {
      logger.info(
        { trackerId: TRACKER_ID, signalId: SIGNAL_ID, deleted: 0 },
        "USELESS tracked-signal deletion already complete",
      );
      return;
    }
    if (
      !tracker ||
      !signal ||
      trackerResult.rows.length !== 1 ||
      signalResult.rows.length !== 1
    ) {
      throw new Error(
        "USELESS deletion correction found a partial target state",
      );
    }

    const exactTracker =
      Number(tracker.id) === TRACKER_ID &&
      Number(tracker.signal_id) === SIGNAL_ID &&
      String(tracker.symbol) === SIGNAL_SYMBOL &&
      String(tracker.sentiment_key) === "stealth_breakout" &&
      String(tracker.stealth_detection_method) === DETECTION_METHOD &&
      ["active", "in_run"].includes(String(tracker.status)) &&
      Math.abs(Number(tracker.entry_price) - ENTRY_PRICE) < 1e-8 &&
      String(tracker.entry_source) === ENTRY_SOURCE &&
      tracker.detected_at_matches === true;
    const exactSignal =
      Number(signal.id) === SIGNAL_ID &&
      String(signal.symbol) === SIGNAL_SYMBOL &&
      String(signal.sentiment_key) === "stealth_breakout" &&
      String(signal.stealth_detection_method) === DETECTION_METHOD;
    if (!exactTracker || !exactSignal) {
      throw new Error("USELESS deletion correction identity check failed");
    }

    const sourceReferences = await tx.execute(drizzleSql`
      SELECT COUNT(*)::integer AS count,
             MIN(id)::integer AS only_tracker_id,
             MAX(id)::integer AS last_tracker_id
        FROM tracked_signals
       WHERE signal_id = ${SIGNAL_ID}
    `);
    const sourceRef = sourceReferences.rows[0] as
      | { count?: number; only_tracker_id?: number; last_tracker_id?: number }
      | undefined;
    if (
      Number(sourceRef?.count) !== 1 ||
      Number(sourceRef?.only_tracker_id) !== TRACKER_ID ||
      Number(sourceRef?.last_tracker_id) !== TRACKER_ID
    ) {
      throw new Error(
        "USELESS deletion correction source-reference check failed",
      );
    }

    const columnsResult = await tx.execute(drizzleSql`
      SELECT table_name, column_name
        FROM information_schema.columns
       WHERE table_schema = 'public'
         AND table_name IN (
           'signal_trajectory_log', 'signal_drawdown_extrema',
           'signal_trailing_events', 'signal_trailing_shadow_events',
           'signal_profit_lock_shadow_events', 'signal_health_events',
           'signal_cancel_outcomes', 'milestone_notification_deliveries',
           'bu_stop_followup_snapshots', 'altbullet_take_profit_shadow',
           'pattern_decision_snapshots', 'pattern_backfill_candles',
           'altbullet_indicator_snapshots', 'liq_cascade_candidate_observations',
           'stealth_breakout_observations', 'signal_whale_seeds',
           'neon_snapshots', 'stealth_hourly_snapshots',
           'indicator_target_observations', 'reentry_shadow_events',
           'signal_entry_extras', 'signal_volume_colors', 'vsa_entry_metrics',
           'wyckoff_entry_metrics', 'lc_stop_bid_observations',
           'lc_waiting_shadow_observations',
           'impulse_runner_accounting_ambiguity_audit',
           'impulse_runner_accounting_repair_audit',
           'impulse_runner_original_entry_backfill_audit',
           'impulse_runner_trailing_floor_repair_audit',
           'legacy_whale_reclassify_backup',
           'tracked_signals_backup_neon_no_wait_20261025',
           'liq_cascade_watch', 'stealth_live_windows',
           'stealth_breakout_armed_setups', 'trading_signal_deliveries',
           'trading_command_outbox', 'prescan_telemetry_outbox',
           'telegram_photo_deliveries', 'telegram_delivery_attempt_audit',
           'telegram_delivery_events'
         )
    `);
    const availableColumns = new Set(
      (
        columnsResult.rows as Array<{ table_name: string; column_name: string }>
      ).map((row) => `${row.table_name}.${row.column_name}`),
    );
    const counts: Record<string, number> = {};

    const deleteByReference = async (
      table: string,
      column: string,
      kind: ReferenceKind,
    ): Promise<void> => {
      if (!availableColumns.has(`${table}.${column}`)) {
        counts[`${table}.${column}`] = 0;
        return;
      }
      const value =
        kind === "tracker"
          ? TRACKER_ID
          : kind === "signal"
            ? SIGNAL_ID
            : `cab-signal-${SIGNAL_ID}`;
      const result = await tx.execute(drizzleSql`
        DELETE FROM ${drizzleSql.raw(`"${table}"`)}
         WHERE ${drizzleSql.raw(`"${column}"`)} = ${value}
         RETURNING 1
      `);
      counts[`${table}.${column}`] = countRows(result);
    };

    if (
      availableColumns.has("pattern_backfill_candles.decision_snapshot_id") &&
      availableColumns.has("pattern_decision_snapshots.id") &&
      availableColumns.has("pattern_decision_snapshots.tracked_signal_id") &&
      availableColumns.has("pattern_decision_snapshots.signal_id")
    ) {
      const result = await tx.execute(drizzleSql`
        DELETE FROM pattern_backfill_candles c
         USING pattern_decision_snapshots d
         WHERE c.decision_snapshot_id = d.id
           AND (d.tracked_signal_id = ${TRACKER_ID}
             OR d.signal_id = ${SIGNAL_ID})
         RETURNING c.id
      `);
      counts.pattern_backfill_candles = countRows(result);
    }

    for (const [table, column, kind] of REFERENCES) {
      await deleteByReference(table, column, kind);
    }

    if (availableColumns.has("prescan_telemetry_outbox.payload")) {
      const result = await tx.execute(drizzleSql`
        DELETE FROM prescan_telemetry_outbox d
         WHERE (d.payload->>'signalId' ~ '^[0-9]+$'
                AND (d.payload->>'signalId')::bigint = ${SIGNAL_ID})
            OR (d.payload->>'signal_id' ~ '^[0-9]+$'
                AND (d.payload->>'signal_id')::bigint = ${SIGNAL_ID})
            OR (d.payload->>'trackedSignalId' ~ '^[0-9]+$'
                AND (d.payload->>'trackedSignalId')::bigint = ${TRACKER_ID})
            OR (d.payload->>'tracked_signal_id' ~ '^[0-9]+$'
                AND (d.payload->>'tracked_signal_id')::bigint = ${TRACKER_ID})
         RETURNING d.id
      `);
      counts.prescan_telemetry_outbox = countRows(result);
    }

    const hasPhotoKeys =
      availableColumns.has("telegram_photo_deliveries.id") &&
      availableColumns.has("telegram_photo_deliveries.dedup_key");
    if (hasPhotoKeys) {
      await tx.execute(drizzleSql`
        CREATE TEMP TABLE startup_useless_photo_ids (
          id integer PRIMARY KEY
        ) ON COMMIT DROP
      `);
      await tx.execute(drizzleSql`
        INSERT INTO startup_useless_photo_ids (id)
        SELECT d.id
          FROM telegram_photo_deliveries d
         WHERE d.dedup_key = ('signal:' || ${SIGNAL_ID}::text)
            OR d.dedup_key ~ ('(^|:)position:' || ${TRACKER_ID}::text || '(:|$)')
            OR d.dedup_key ~ ('(^|:)milestone:(v3:)?' || ${TRACKER_ID}::text || '(:|$)')
        ON CONFLICT DO NOTHING
      `);
      if (availableColumns.has("telegram_delivery_attempt_audit.delivery_id")) {
        const result = await tx.execute(drizzleSql`
          DELETE FROM telegram_delivery_attempt_audit a
           WHERE a.delivery_id IN (SELECT id FROM startup_useless_photo_ids)
           RETURNING a.id
        `);
        counts.telegram_delivery_attempt_audit_by_delivery = countRows(result);
      }
      if (availableColumns.has("telegram_delivery_attempt_audit.dedup_key")) {
        const result = await tx.execute(drizzleSql`
          DELETE FROM telegram_delivery_attempt_audit a
           WHERE a.dedup_key = ('signal:' || ${SIGNAL_ID}::text)
              OR a.dedup_key ~ ('(^|:)position:' || ${TRACKER_ID}::text || '(:|$)')
              OR a.dedup_key ~ ('(^|:)milestone:(v3:)?' || ${TRACKER_ID}::text || '(:|$)')
           RETURNING a.id
        `);
        counts.telegram_delivery_attempt_audit_by_key = countRows(result);
      }
      const photoResult = await tx.execute(drizzleSql`
        DELETE FROM telegram_photo_deliveries d
         USING startup_useless_photo_ids p
         WHERE d.id = p.id
         RETURNING d.id
      `);
      counts.telegram_photo_deliveries = countRows(photoResult);
    }

    if (availableColumns.has("telegram_delivery_events.event_key")) {
      const result = await tx.execute(drizzleSql`
        DELETE FROM telegram_delivery_events d
         WHERE d.event_key = ('signal:' || ${SIGNAL_ID}::text)
            OR d.event_key ~ ('(^|:)position:' || ${TRACKER_ID}::text || '(:|$)')
            OR d.event_key ~ ('(^|:)milestone:(v3:)?' || ${TRACKER_ID}::text || '(:|$)')
         RETURNING d.id
      `);
      counts.telegram_delivery_events = countRows(result);
    }

    const trackerDelete = await tx.execute(drizzleSql`
      DELETE FROM tracked_signals
       WHERE id = ${TRACKER_ID}
         AND signal_id = ${SIGNAL_ID}
         AND symbol = ${SIGNAL_SYMBOL}
         AND sentiment_key = 'stealth_breakout'
         AND stealth_detection_method = ${DETECTION_METHOD}
         AND status IN ('active', 'in_run')
       RETURNING id
    `);
    if (countRows(trackerDelete) !== 1) {
      throw new Error("USELESS deletion correction tracker delete mismatch");
    }

    const signalDelete = await tx.execute(drizzleSql`
      DELETE FROM signals
       WHERE id = ${SIGNAL_ID}
         AND symbol = ${SIGNAL_SYMBOL}
         AND sentiment_key = 'stealth_breakout'
         AND stealth_detection_method = ${DETECTION_METHOD}
       RETURNING id
    `);
    if (countRows(signalDelete) !== 1) {
      throw new Error("USELESS deletion correction source delete mismatch");
    }

    logger.info(
      { trackerId: TRACKER_ID, signalId: SIGNAL_ID, ...counts },
      "USELESS tracked signal and linked records deleted",
    );
  });
}
