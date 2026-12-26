import { db, trackedSignalsTable } from "@workspace/db";
import { sql } from "drizzle-orm";
import {
  runnerPolicyParams,
  STEALTH_RUNNER_POLICY_VERSION,
} from "./impulse-runner-policy.js";

export type ImpulseRunnerCloseTransaction = Parameters<
  Parameters<typeof db.transaction>[0]
>[0];

export type ClaimedImpulseRunnerClose = {
  id: number;
  exitPrice: number | null;
  coreExitPrice: number | null;
  corePnlPercent: number | null;
  runnerExitPrice: number | null;
  runnerPnlPercent: number | null;
  pnlPercent: number | null;
  status: string;
  peakPrice: number | null;
  entryPrice: number;
  originalEntryPrice: number | null;
};

export type ClaimedImpulseRunnerCoreClose = {
  id: number;
  coreExitPrice: number | null;
  corePnlPercent: number | null;
  peakPrice: number | null;
  entryPrice: number;
};

export async function claimImpulseRunnerCoreClose(
  tx: ImpulseRunnerCloseTransaction,
  input: {
    trackedSignalId: number;
    policyVersion: string;
    eventKey: string;
    trailingStop: number;
    peakPrice: number;
    runnerPeakPrice: number;
    runnerTrailingStop: number | null;
    observedAt: Date;
    closedAt: Date;
  },
): Promise<ClaimedImpulseRunnerCoreClose | null> {
  const effectiveCoreExit = sql<number>`GREATEST(
    COALESCE(${trackedSignalsTable.trailingStopLevel}, 0),
    ${input.trailingStop}
  )`;
  const effectiveCorePnl = sql<number>`(
    ${effectiveCoreExit} - ${trackedSignalsTable.entryPrice}
  ) / NULLIF(${trackedSignalsTable.entryPrice}, 0) * 100`;

  // Owner 2026-12-12: a Stealth runner row takes its core straight from «active» (no B.U. / first target before the
  // take); the core close moves it to «in_run». The legacy IB runner is already «in_run» at its +10% core take.
  const statusGuard =
    input.policyVersion === STEALTH_RUNNER_POLICY_VERSION
      ? sql`${trackedSignalsTable.status} IN ('active', 'in_run')`
      : sql`${trackedSignalsTable.status} = 'in_run'`;
  const claimed = await tx
    .update(trackedSignalsTable)
    .set({
      status: "in_run",
      runnerState: "open",
      coreClosedAt: input.closedAt,
      coreExitPrice: effectiveCoreExit,
      corePnlPercent: effectiveCorePnl,
      coreCloseEventKey: input.eventKey,
      runnerPeakPrice: sql<number>`GREATEST(
        COALESCE(${trackedSignalsTable.runnerPeakPrice}, 0),
        ${input.runnerPeakPrice}
      )`,
      runnerTrailingStopLevel:
        input.runnerTrailingStop == null
          ? trackedSignalsTable.runnerTrailingStopLevel
          : sql<number>`GREATEST(
              COALESCE(${trackedSignalsTable.runnerTrailingStopLevel}, 0),
              ${input.runnerTrailingStop}
            )`,
      runnerTrailingStopArmedAt:
        input.runnerTrailingStop == null
          ? trackedSignalsTable.runnerTrailingStopArmedAt
          : sql<Date>`COALESCE(
              ${trackedSignalsTable.runnerTrailingStopArmedAt},
              ${input.observedAt}
            )`,
      pnlPercent: effectiveCorePnl,
      peakPrice: sql<number>`GREATEST(
        COALESCE(${trackedSignalsTable.peakPrice}, 0),
        ${input.peakPrice}
      )`,
      trailingStopLevel: sql<number>`GREATEST(
        COALESCE(${trackedSignalsTable.trailingStopLevel}, 0),
        ${input.trailingStop}
      )`,
      trailingStopArmedAt: sql<Date>`COALESCE(
        ${trackedSignalsTable.trailingStopArmedAt},
        ${input.observedAt}
      )`,
      updatedAt: input.closedAt,
    })
    .where(
      sql`${trackedSignalsTable.id} = ${input.trackedSignalId}
        AND ${statusGuard}
        AND ${trackedSignalsTable.policyVersion} = ${input.policyVersion}
        AND ${trackedSignalsTable.coreClosedAt} IS NULL
        AND ${trackedSignalsTable.pendingMilestone} IS NULL`,
    )
    .returning({
      id: trackedSignalsTable.id,
      coreExitPrice: trackedSignalsTable.coreExitPrice,
      corePnlPercent: trackedSignalsTable.corePnlPercent,
      peakPrice: trackedSignalsTable.peakPrice,
      entryPrice: trackedSignalsTable.entryPrice,
    });

  return claimed[0] ?? null;
}

export async function claimImpulseRunnerFinalClose(
  tx: ImpulseRunnerCloseTransaction,
  input: {
    trackedSignalId: number;
    policyVersion: string;
    exitPrice: number;
    runnerPeakPrice: number;
    eventKey: string;
    closedAt: Date;
    lifetimeClose?: boolean;
    /** Owner 2026-12-09 (CAP #4166): the runner's emergency stop after the core take is its break-even. */
    emergencyStop?: boolean;
  },
): Promise<ClaimedImpulseRunnerClose | null> {
  // A stale worker may provide both a low exit and a stale stored stop. Rebuild
  // the stop from the highest durable peak in the same UPDATE. The gap is
  // percentage points, not % of peak. Legacy IB runner: from +30% at 30 p.p.
  // (as persisted since its introduction); Stealth runner: from +50% at 30 p.p.
  const isStealth = input.policyVersion === STEALTH_RUNNER_POLICY_VERSION;
  const params = runnerPolicyParams(input.policyVersion);
  const actMult = isStealth ? 1 + params.trailingActivationPct / 100 : 1.3;
  const gapPp = isStealth ? params.trailingGapPct : 30;
  const durablePeak = sql<number>`GREATEST(
    COALESCE(${trackedSignalsTable.runnerPeakPrice}, 0),
    COALESCE(${trackedSignalsTable.peakPrice}, 0),
    ${input.runnerPeakPrice}
  )`;
  const durableTrailingStop = sql<number>`(
    ${trackedSignalsTable.originalEntryPrice}
    * (1 + (
      (( ${durablePeak} - ${trackedSignalsTable.originalEntryPrice})
        / NULLIF(${trackedSignalsTable.originalEntryPrice}, 0) * 100
      ) - ${gapPp}
    ) / 100)
  )`;
  const effectiveTrailingStop = sql<number>`GREATEST(
    CASE
      WHEN ${durablePeak} >= ${trackedSignalsTable.originalEntryPrice} * ${actMult}
        THEN ${durableTrailingStop}
      ELSE ${trackedSignalsTable.runnerTrailingStopLevel}
    END,
    ${trackedSignalsTable.runnerTrailingStopLevel}
  )`;
  const lifetimeTrailingActive = sql<boolean>`(
    ${durablePeak} >= ${trackedSignalsTable.originalEntryPrice} * ${actMult}
    AND ${effectiveTrailingStop} >= ${trackedSignalsTable.originalEntryPrice}
  )`;
  // A core-closed runner has an entry-anchored BE emergency stop. At lifetime
  // close, trailing takes priority; otherwise settle the runner at its BE.
  const effectiveRunnerExit =
    input.lifetimeClose && isStealth
      ? // Owner 2026-12-12: the Stealth runner at its 7-day lifetime closes at the market (never under its B.U. stop
        // or an armed trailing stop).
        sql<number>`GREATEST(
        ${input.exitPrice},
        ${trackedSignalsTable.originalEntryPrice},
        CASE WHEN ${lifetimeTrailingActive} THEN ${effectiveTrailingStop} ELSE 0 END
      )`
      : input.lifetimeClose
        ? sql<number>`CASE
        WHEN ${lifetimeTrailingActive} THEN GREATEST(${input.exitPrice}, ${effectiveTrailingStop})
        ELSE ${trackedSignalsTable.originalEntryPrice}
      END`
        : input.emergencyStop === true
          ? // Owner 2026-12-09: a stop fills exactly at its level — the B.E. runner closes at the entry, not a tick below.
            sql<number>`GREATEST(
          COALESCE(${effectiveTrailingStop}, ${trackedSignalsTable.originalEntryPrice}),
          ${trackedSignalsTable.originalEntryPrice}
        )`
          : sql<number>`GREATEST(
          ${input.exitPrice},
          COALESCE(${effectiveTrailingStop}, ${input.exitPrice})
        )`;
  const effectiveRunnerPnl = sql<number>`(
    ${effectiveRunnerExit} -
    ${trackedSignalsTable.originalEntryPrice}
  ) / NULLIF(
    ${trackedSignalsTable.originalEntryPrice}, 0
  ) * 100`;
  // Owner 2026-12-12: a Stealth row's canonical P&L is the weighted position (core weight × core + rest × runner).
  const canonicalPnl = isStealth
    ? sql<number>`(${params.coreWeight} * COALESCE(${trackedSignalsTable.corePnlPercent}, 0) + ${1 - params.coreWeight} * ${effectiveRunnerPnl})`
    : effectiveRunnerPnl;
  const effectiveStatus = sql<
    "profit" | "stop_loss" | "expired" | "bu_stop"
  >`(CASE
    WHEN ${isStealth} THEN CASE
      WHEN ${canonicalPnl} > 0.05 THEN 'profit'
      WHEN ${canonicalPnl} >= -0.05 THEN 'bu_stop'
      ELSE 'stop_loss'
    END
    WHEN ${input.lifetimeClose === true} THEN CASE
      WHEN ${lifetimeTrailingActive} THEN 'profit'
      ELSE 'bu_stop'
    END
    WHEN ${effectiveRunnerPnl} > 0.05 THEN 'profit'
    -- Owner 2026-12-09 (CAP #4166): a runner closed at its entry after the core take is a B.E. stop, not a stop loss.
    WHEN ${input.emergencyStop === true} OR ${effectiveRunnerPnl} >= -0.05 THEN 'bu_stop'
    ELSE 'stop_loss'
  END)::tracked_status`;

  const claimed = await tx
    .update(trackedSignalsTable)
    .set({
      status: effectiveStatus,
      runnerState: "closed",
      runnerPeakPrice: durablePeak,
      runnerTrailingStopLevel: effectiveTrailingStop,
      runnerExitPrice: effectiveRunnerExit,
      runnerPnlPercent: effectiveRunnerPnl,
      runnerClosedAt: input.closedAt,
      runnerCloseEventKey: input.eventKey,
      exitPrice: effectiveRunnerExit,
      // Keep general tracker/statistics peak aligned with the durable runner
      // peak from the immutable original entry.
      peakPrice: durablePeak,
      // Canonical accounting is the runner's pure return from the immutable
      // original entry. Core/runner fields remain component telemetry only.
      pnlPercent: canonicalPnl,
      closedAt: input.closedAt,
      updatedAt: input.closedAt,
    })
    .where(
      sql`${trackedSignalsTable.id} = ${input.trackedSignalId}
        AND ${trackedSignalsTable.status} = 'in_run'
        AND ${trackedSignalsTable.policyVersion} = ${input.policyVersion}
        AND ${trackedSignalsTable.coreClosedAt} IS NOT NULL
        AND ${trackedSignalsTable.corePnlPercent} IS NOT NULL
        AND ${trackedSignalsTable.originalEntryPrice} IS NOT NULL
        AND ${trackedSignalsTable.originalEntryPrice} > 0
        AND ${trackedSignalsTable.runnerState} = 'open'`,
    )
    .returning({
      id: trackedSignalsTable.id,
      exitPrice: trackedSignalsTable.exitPrice,
      coreExitPrice: trackedSignalsTable.coreExitPrice,
      corePnlPercent: trackedSignalsTable.corePnlPercent,
      runnerExitPrice: trackedSignalsTable.runnerExitPrice,
      runnerPnlPercent: trackedSignalsTable.runnerPnlPercent,
      pnlPercent: trackedSignalsTable.pnlPercent,
      status: trackedSignalsTable.status,
      peakPrice: trackedSignalsTable.peakPrice,
      entryPrice: trackedSignalsTable.entryPrice,
      originalEntryPrice: trackedSignalsTable.originalEntryPrice,
    });

  return claimed[0] ?? null;
}
