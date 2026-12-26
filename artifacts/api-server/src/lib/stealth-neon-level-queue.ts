import { db } from "@workspace/db";
import { sql } from "drizzle-orm";
import type { NeonLevelBreakout } from "./stealth-neon-level-breakout.js";

export type StealthNeonLevelQueueEvent = NeonLevelBreakout & {
  symbol: string;
  detectedAt: number;
  quoteVolume24h: number | null;
  volumeColour: string | null;
  /** Owner 2026-12-05: Lucy colours of the two 1H candles that confirmed the breakout, e.g. "OM" (Telegram line). */
  hourPair?: string | null;
  /**
   * Owner 2026-12-12 (stealth-v3.ts): v3 breakout waiting for the retest of the level. Such events never become
   * «readyToFire» through the volume path; the Stealth cycle fires them itself when the price returns to the level.
   */
  v3?: {
    version: string;
    rise7dPct: number;
    takePrice: number;
    impulseLow: number;
    /** Set when the retest happened (the cycle then fires right away). */
    retestAt?: number | null;
    retestPrice?: number | null;
    cmf?: number | null;
  } | null;
  /**
   * Owner 2026-12-22 (stealth-resistance.ts): Stealth R — breakout of a real resistance. The event waits only for the
   * settled CoinGlass volume of the breakout candle (CMF), then the Stealth cycle fires at once.
   */
  r?: {
    version: string;
    rejections: number;
    pivots: number;
    lookbackDays: number;
    breakPct: number;
  } | null;
};

export type PersistedStealthNeonLevelEvent = {
  id: number;
  symbol: string;
  candidateKey: string;
  detectionMethod: NeonLevelBreakout["method"];
  status: string;
  terminalReason: string | null;
  frozenLevel: number;
  event: StealthNeonLevelQueueEvent | null;
  readyToFire: boolean;
  volumeReadCount: number;
  nextVolumeCheckAtMs: number | null;
  lastVolumeColour: string | null;
};

const RETURNING_QUEUE_COLUMNS = sql`
  id, symbol, candidate_key, detection_method, status, terminal_reason,
  frozen_level, volume_evidence
`;

export async function finishStealthNeonLevelCandidate(input: {
  id: number;
  status: "fired" | "blocked";
  reason: string;
}): Promise<boolean> {
  const result = await db.execute(sql`
    UPDATE stealth_abneon_shadow_candidates
    SET status = ${input.status},
        terminal_reason = ${input.reason.slice(0, 500)},
        live_eligible = false,
        fire_claim_owner = NULL,
        fire_claim_token = NULL,
        fire_claim_expires_at = NULL,
        updated_at = now()
    WHERE id = ${input.id}
      AND detection_method IN ('neon_level_4h_breakout', 'neon_level_1d_breakout')
      AND status = 'queued'
    RETURNING id
  `);
  return result.rows.length > 0;
}
