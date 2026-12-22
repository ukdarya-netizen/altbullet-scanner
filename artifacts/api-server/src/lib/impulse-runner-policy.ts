export const IMPULSE_RUNNER_POLICY_VERSION = "impulse_runner_v1" as const;
/**
 * Owner 2026-12-12 (Stealth v3, history 01.01–30.11.2026, 210 trades): Stealth uses the core / runner machinery —
 * 50% of the position is taken at a per-signal price (½ of the 7-day impulse above the broken level, stored in
 * decision_metrics.stealthV3.takePrice), the other 50% (runner) moves to B.U. at that take and trails from +50% at
 * 30 p.p. under the peak; the whole position lives at most 7 days. Before the take: stop −15%, no B.U.
 * Owner 2026-12-22 (Stealth R, stealth-resistance.ts): same machinery, the take is entry +10% (stealthR.takePrice) and
 * the whole position moves to B.U. at +5% before the take (getBuStopMilestone("stealth_breakout") = 5).
 * Canonical P&L of a Stealth runner row is the weighted position: 50% core + 50% runner (unlike the legacy IB runner,
 * whose canonical P&L is the runner alone).
 */
export const STEALTH_RUNNER_POLICY_VERSION = "stealth_runner_v1" as const;
export type RunnerPolicyVersion = typeof IMPULSE_RUNNER_POLICY_VERSION | typeof STEALTH_RUNNER_POLICY_VERSION;
export const STEALTH_RUNNER_CORE_WEIGHT = 0.5;
export const STEALTH_RUNNER_TRAILING_ACTIVATION_PCT = 50;
export const STEALTH_RUNNER_TRAILING_GAP_PCT = 30;
export const STEALTH_RUNNER_MAX_AGE_MS = 7 * 24 * 60 * 60_000;
export const IMPULSE_RUNNER_NEW_ENTRY_POLICY_VERSION =
  "single_entry_v1" as const;
// Owner 2026-11-29 (own exit study on 54 November IB, 15m BingX candles): the core is 50% (was 80%) — +252% vs
// +209% with the same 24 trades ≥ +5%, both halves better (1–14.11 +138 vs +109, 15.11+ +114 vs +100).
export const IMPULSE_RUNNER_CORE_WEIGHT = 0.5;
// Owner 2026-11-26 (final IB review, 45 live IB 09–26.11): the core (80%) is
// taken at +10% instead of the trailing from +15% / 10 p.p. Of 20 trades that
// reached +10% only 7 had a core close; 6 of those 7 trailing cores closed
// below +10% (ARIA +6.8, SOPH +9.4, NES +8.7, ICNT +5.8, ZIL +9.6, NES +5.3;
// only ELSA +18.4), the rest ended at B.U. The runner (20%) keeps its rules.
export const IMPULSE_RUNNER_CORE_TAKE_PCT = 10;
export const IMPULSE_RUNNER_RUNNER_WEIGHT = 0.5;
export const IMPULSE_RUNNER_EMERGENCY_STOP_PCT = 0;
export const IMPULSE_RUNNER_NEW_EMERGENCY_STOP_PCT = 0;
// Owner 2026-12-05 (exit study, 182 replayed IB 15.07–04.12, reports/abneon-vsa-1205/ib.py): B.U. only at +10% (was +5%)
// and the runner trailing from +20% at 20 p.p. (was +30% / 30) — Jul–Sep −73% vs −139%, Oct–Dec +87% vs +24%.
export const IMPULSE_RUNNER_TRAILING_ACTIVATION_PCT = 20;
export const IMPULSE_RUNNER_TRAILING_GAP_PCT = 20;
export type RunnerPolicyParams = {
  coreWeight: number;
  trailingActivationPct: number;
  trailingGapPct: number;
  maxAgeMs: number;
  /** true: canonical P&L = coreWeight × core + (1 − coreWeight) × runner (Stealth); false: runner alone (legacy IB). */
  weightedCanonical: boolean;
};
export function runnerPolicyParams(policyVersion: string | null | undefined): RunnerPolicyParams {
  if (policyVersion === STEALTH_RUNNER_POLICY_VERSION) {
    return {
      coreWeight: STEALTH_RUNNER_CORE_WEIGHT,
      trailingActivationPct: STEALTH_RUNNER_TRAILING_ACTIVATION_PCT,
      trailingGapPct: STEALTH_RUNNER_TRAILING_GAP_PCT,
      maxAgeMs: STEALTH_RUNNER_MAX_AGE_MS,
      weightedCanonical: true,
    };
  }
  return {
    coreWeight: IMPULSE_RUNNER_CORE_WEIGHT,
    trailingActivationPct: IMPULSE_RUNNER_TRAILING_ACTIVATION_PCT,
    trailingGapPct: IMPULSE_RUNNER_TRAILING_GAP_PCT,
    maxAgeMs: 5 * 24 * 60 * 60_000,
    weightedCanonical: false,
  };
}

/**
 * Stealth 50% take price persisted at the fire: Stealth R (since 2026-12-22) — decision_metrics.stealthR.takePrice
 * (entry +10%); Stealth v3 positions — decision_metrics.stealthV3.takePrice (½ impulse). null if absent.
 */
export function stealthRunnerTakePrice(decisionMetrics: unknown): number | null {
  if (!decisionMetrics || typeof decisionMetrics !== "object") return null;
  for (const key of ["stealthR", "stealthV3"]) {
    const block = (decisionMetrics as Record<string, unknown>)[key];
    if (!block || typeof block !== "object") continue;
    const take = Number((block as Record<string, unknown>).takePrice);
    if (Number.isFinite(take) && take > 0) return take;
  }
  return null;
}

export const IMPULSE_RUNNER_ACCOUNTING_CORRECTION_VERSION =
  "canonical_accounting_v1" as const;
export const BR_RUNNER_CORRECTION_KEY = "br-1688-runner-close-v2";

export function impulseRunnerAccountingCorrectionEventKey(
  trackedSignalId: number,
  policyVersion: string | null | undefined = IMPULSE_RUNNER_POLICY_VERSION,
): string {
  return `position:${trackedSignalId}:${policyVersion ?? IMPULSE_RUNNER_POLICY_VERSION}:runner_close_correction:${IMPULSE_RUNNER_ACCOUNTING_CORRECTION_VERSION}`;
}

// One-time production recovery for the BR runner whose durable peak reached
// +174.10% while an older worker advanced only to the +10% milestone. These
// are immutable notification intents only; they never affect trading state.
export const BR_MISSED_MILESTONES = [
  15, 20, 25, 30, 35, 40, 45, 50, 55, 60, 65, 70, 75, 80, 85, 90, 95, 100, 105,
  110, 115, 120, 125, 130, 135, 140, 145, 150, 155, 160, 165,
] as const;

export function brMilestoneEventKey(milestone: number): string {
  return `milestone:v3:1688:milestone:${milestone}`;
}

export function brMilestoneReconstructedPrice(milestone: number): number {
  return 0.2532 * (1 + milestone / 100);
}
const BR_MILESTONE_RECOVERY_IDENTITY = {
  trackedSignalId: 1688,
  signalId: 6012,
  symbol: "BR-USDT",
  detectedAtMs: Date.parse("2026-09-16T09:35:49.907Z"),
} as const;

export type ImpulseRunnerState = "open" | "closed";

export function isBrMilestoneRecoveryIdentity(input: {
  id: number;
  signalId: number | null;
  symbol: string;
  detectedAt: Date;
  status: string;
  policyVersion: string | null;
  coreClosedAt: Date | null;
  runnerState: string | null;
}): boolean {
  return (
    input.id === BR_MILESTONE_RECOVERY_IDENTITY.trackedSignalId &&
    input.signalId === BR_MILESTONE_RECOVERY_IDENTITY.signalId &&
    input.symbol === BR_MILESTONE_RECOVERY_IDENTITY.symbol &&
    input.detectedAt.getTime() ===
      BR_MILESTONE_RECOVERY_IDENTITY.detectedAtMs &&
    input.status === "in_run" &&
    input.policyVersion === IMPULSE_RUNNER_POLICY_VERSION &&
    input.coreClosedAt !== null &&
    input.runnerState === "open"
  );
}

export function isBrMilestoneRecoveryTarget(input: {
  id: number;
  signalId: number | null;
  symbol: string;
  detectedAt: Date;
  policyVersion: string | null;
}): boolean {
  return (
    input.id === BR_MILESTONE_RECOVERY_IDENTITY.trackedSignalId &&
    input.signalId === BR_MILESTONE_RECOVERY_IDENTITY.signalId &&
    input.symbol === BR_MILESTONE_RECOVERY_IDENTITY.symbol &&
    input.detectedAt.getTime() ===
      BR_MILESTONE_RECOVERY_IDENTITY.detectedAtMs &&
    input.policyVersion === IMPULSE_RUNNER_POLICY_VERSION
  );
}

export type HistoricalRunnerCandle = {
  time: number;
  low: number;
};

/**
 * Returns the first closed candle which crossed an already armed stop.
 * The current candle is deliberately excluded: it is not a durable observation
 * until the exchange has closed it.
 */
export function findHistoricalRunnerTrailingStopHit(
  candles: readonly HistoricalRunnerCandle[],
  armedAt: Date | null | undefined,
  nowMs: number,
  stopPrice: number | null | undefined,
): HistoricalRunnerCandle | null {
  if (
    !armedAt ||
    !Number.isFinite(nowMs) ||
    stopPrice == null ||
    !Number.isFinite(stopPrice)
  ) {
    return null;
  }
  const currentCandleStart = nowMs - (nowMs % 60_000);
  return (
    [...candles]
      .sort((left, right) => left.time - right.time)
      .find(
        (candle) =>
          Number.isFinite(candle.time) &&
          candle.time >= armedAt.getTime() &&
          candle.time < currentCandleStart &&
          Number.isFinite(candle.low) &&
          candle.low <= stopPrice,
      ) ?? null
  );
}

export function nextSequentialMilestone(
  milestones: readonly number[],
  lastMilestone: number | null,
  currentPnl: number,
  ceiling: number,
): number | null {
  const last = lastMilestone ?? 0;
  return (
    milestones.find(
      (milestone) =>
        milestone > last && milestone <= currentPnl && milestone <= ceiling,
    ) ?? null
  );
}

export function selectImpulseRunnerPolicy(input: {
  sentimentKey: string | null | undefined;
  isShort?: boolean | null;
}): RunnerPolicyVersion | null {
  // Owner 2026-12-11: new IB («импульс в пампе») uses the LC exit — no core take / runner. Open runner rows keep their
  // persisted policy_version and their own management.
  // Owner 2026-12-12: new Stealth (v3) opens on the Stealth runner policy (50% take at ½ impulse + runner).
  if (input.sentimentKey === "stealth_breakout" && input.isShort !== true) return STEALTH_RUNNER_POLICY_VERSION;
  return null;
}

/** Any core / runner policy (legacy IB runner or Stealth v3 runner). */
export function isImpulseRunnerPolicy(
  policyVersion: string | null | undefined,
): policyVersion is RunnerPolicyVersion {
  return policyVersion === IMPULSE_RUNNER_POLICY_VERSION || policyVersion === STEALTH_RUNNER_POLICY_VERSION;
}

export function isStealthRunnerPolicy(policyVersion: string | null | undefined): boolean {
  return policyVersion === STEALTH_RUNNER_POLICY_VERSION;
}

export const IMPULSE_RUNNER_MAX_AGE_MS = 5 * 24 * 60 * 60_000;

/** The position reached its lifetime (IB runner 5 days; Stealth runner 7 days since the fire). */
export function isImpulseRunnerFiveDaysOld(
  originalOpenedAt: Date,
  observedAt: Date,
  policyVersion?: string | null,
): boolean {
  return (
    observedAt.getTime() - originalOpenedAt.getTime() >=
    runnerPolicyParams(policyVersion).maxAgeMs
  );
}

export function resolveImpulseRunnerEmergencyStopPct(
  persistedStopLossPct: number | null | undefined,
  entryPolicyVersion?: string | null,
): number {
  const emergencyStop =
    entryPolicyVersion === IMPULSE_RUNNER_NEW_ENTRY_POLICY_VERSION
      ? IMPULSE_RUNNER_NEW_EMERGENCY_STOP_PCT
      : IMPULSE_RUNNER_EMERGENCY_STOP_PCT;
  return persistedStopLossPct != null &&
    Number.isFinite(persistedStopLossPct) &&
    persistedStopLossPct > 0
    ? Math.min(emergencyStop, persistedStopLossPct)
    : emergencyStop;
}

export function resolveImpulseRunnerEmergencyStopPrice(
  entryPrice: number,
  persistedStopLossPct: number | null | undefined,
  entryPolicyVersion?: string | null,
): number {
  return (
    entryPrice *
    (1 -
      resolveImpulseRunnerEmergencyStopPct(
        persistedStopLossPct,
        entryPolicyVersion,
      ) /
        100)
  );
}

export function resolveImpulseRunnerTrailingStopPrice(input: {
  entryPrice: number;
  peakPrice: number;
  persistedTrailingStopLevel?: number | null;
  policyVersion?: string | null;
}): number | null {
  const params = runnerPolicyParams(input.policyVersion);
  if (
    !Number.isFinite(input.entryPrice) ||
    input.entryPrice <= 0 ||
    !Number.isFinite(input.peakPrice) ||
    input.peakPrice <= 0
  ) {
    return null;
  }
  const peakPnl =
    ((input.peakPrice - input.entryPrice) / input.entryPrice) * 100;
  if (peakPnl < params.trailingActivationPct) return null;
  const calculated =
    input.entryPrice * (1 + (peakPnl - params.trailingGapPct) / 100);
  return Math.max(calculated, input.persistedTrailingStopLevel ?? 0);
}

export function resolveImpulseRunnerExitDecision(input: {
  entryPrice: number;
  currentPrice: number;
  peakPrice: number;
  persistedStopLossPct?: number | null;
  persistedTrailingStopLevel?: number | null;
  entryPolicyVersion?: string | null;
  policyVersion?: string | null;
}): {
  hit: boolean;
  exitPrice: number | null;
  reason: "emergency_stop" | "trailing_stop" | null;
} {
  const emergencyStop = resolveImpulseRunnerEmergencyStopPrice(
    input.entryPrice,
    input.persistedStopLossPct,
    input.entryPolicyVersion,
  );
  const trailingStop = resolveImpulseRunnerTrailingStopPrice({
    entryPrice: input.entryPrice,
    peakPrice: input.peakPrice,
    persistedTrailingStopLevel: input.persistedTrailingStopLevel,
    policyVersion: input.policyVersion,
  });
  if (trailingStop != null && input.currentPrice <= trailingStop) {
    return {
      hit: true,
      exitPrice: trailingStop,
      reason: "trailing_stop",
    };
  }
  if (input.currentPrice <= emergencyStop) {
    return {
      hit: true,
      exitPrice: emergencyStop,
      reason: "emergency_stop",
    };
  }
  return { hit: false, exitPrice: null, reason: null };
}

export function impulseRunnerFinalStatus(
  _corePnlPercent: number,
  runnerPnlPercent: number,
): "profit" | "stop_loss" {
  return runnerPnlPercent >= 0 ? "profit" : "stop_loss";
}

export function impulseRunnerPnlPercent(
  originalEntryPrice: number,
  exitPrice: number,
): number {
  return originalEntryPrice > 0
    ? ((exitPrice - originalEntryPrice) / originalEntryPrice) * 100
    : 0;
}

export function resolveImpulseRunnerCanonicalAccounting(input: {
  originalEntryPrice: number | null | undefined;
  runnerExitPrice: number | null | undefined;
  peakPrice: number | null | undefined;
  runnerPeakPrice: number | null | undefined;
  persistedTrailingStopLevel?: number | null | undefined;
  policyVersion?: string | null;
  corePnlPercent?: number | null;
}): {
  runnerExitPrice: number;
  trailingStopLevel: number | null;
  pnlPercent: number;
  status: "profit" | "stop_loss";
  peakPrice: number;
} | null {
  const entry = Number(input.originalEntryPrice);
  const exit = Number(input.runnerExitPrice);
  if (
    !Number.isFinite(entry) ||
    entry <= 0 ||
    !Number.isFinite(exit) ||
    exit <= 0
  ) {
    return null;
  }
  const peak = Math.max(
    Number(input.peakPrice) > 0 ? Number(input.peakPrice) : 0,
    Number(input.runnerPeakPrice) > 0 ? Number(input.runnerPeakPrice) : 0,
    exit,
  );
  const persistedStop = Number(input.persistedTrailingStopLevel);
  if (
    Number.isFinite(persistedStop) &&
    persistedStop > 0 &&
    persistedStop > peak
  ) {
    return null;
  }
  const trailingStopLevel = resolveImpulseRunnerTrailingStopPrice({
    entryPrice: entry,
    peakPrice: peak,
    persistedTrailingStopLevel:
      Number.isFinite(persistedStop) && persistedStop > 0
        ? persistedStop
        : null,
    policyVersion: input.policyVersion,
  });
  const correctedExit = Math.max(exit, trailingStopLevel ?? exit);
  const runnerPnl = impulseRunnerPnlPercent(entry, correctedExit);
  const params = runnerPolicyParams(input.policyVersion);
  const core = Number(input.corePnlPercent);
  const pnlPercent =
    params.weightedCanonical && Number.isFinite(core)
      ? params.coreWeight * core + (1 - params.coreWeight) * runnerPnl
      : runnerPnl;
  return {
    runnerExitPrice: correctedExit,
    trailingStopLevel,
    pnlPercent,
    status: pnlPercent >= 0 ? "profit" : "stop_loss",
    peakPrice: peak,
  };
}

export function isImpulseRunnerCoreClosed(input: {
  policyVersion: string | null | undefined;
  coreClosedAt: Date | null | undefined;
  runnerState: string | null | undefined;
}): boolean {
  return (
    isImpulseRunnerPolicy(input.policyVersion) &&
    input.coreClosedAt != null &&
    input.runnerState === "open"
  );
}
