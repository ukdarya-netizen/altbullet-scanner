import { db } from "@workspace/db";
import { sql } from "drizzle-orm";

export const LIQ_CASCADE_OPEN_RECLASSIFICATION_REASON =
  "liq_cascade_observation_reclassified";

// These are the reviewed production lineages. Keep this list exact: matching
// by symbol alone could touch a later, valid cascade.
export const LIQ_CASCADE_OPEN_RECLASSIFICATION_TARGETS = [
  [1805, 8782, "XMR-USDT"],
  [1825, 8868, "ENA-USDT"],
  [1826, 8870, "BSV-USDT"],
  [1827, 8888, "VET-USDT"],
  [1828, 8894, "1000BONK-USDT"],
  // Owner-reviewed 2026-10-05: fired ~10h after detection on a stale reaction.
  [2147, 17331, "MAGMA-USDT"],
  // Owner rule 2026-10-06: LC needs aggregated futures volume >= 5x on the
  // closed 15m detection candle. These open positions had 1.25-4.96x.
  [2138, 17307, "RESOLV-USDT"],
  [2148, 17334, "SKYAI-USDT"],
  [2149, 17335, "MAGMA-USDT"],
  [2156, 17391, "STRK-USDT"],
] as const;

// Only the original five were reviewed against the spike/recovery gates below.
const SPIKE_GATE_REVIEWED_TRACKED_IDS: ReadonlySet<number> = new Set([
  1805, 1825, 1826, 1827, 1828,
]);
