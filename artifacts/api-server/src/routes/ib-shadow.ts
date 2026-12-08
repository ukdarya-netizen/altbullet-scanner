import { Router } from "express";
import { db } from "@workspace/db";
import { sql } from "drizzle-orm";
import { logger } from "../lib/logger.js";
import { requireDashboardOwner } from "../middleware/dashboardAccess.js";
import { ensureIbShadowSchema, IB_SHADOW_LABEL, IB_SHADOW_VERSION } from "../lib/ib-shadow.js";

const router = Router();

/**
 * GET /api/ib-shadow?limit=2000 — owner only (owner 2026-12-08). IB test detection records: outcome, link to the live
 * IB of the same coin, key entry metrics. GET /api/ib-shadow/:id — the full record (all entry metrics, decision).
 */
router.get("/ib-shadow", requireDashboardOwner, async (req, res) => {
  try {
    await ensureIbShadowSchema();
    const limit = Math.min(Math.max(parseInt(String(req.query.limit ?? "2000")) || 2000, 1), 10000);
    const r = (await db.execute(sql`
      SELECT id, symbol, candle_at, detected_at, colours, bodies, entry_price, live_same_candle, status, outcome, pnl_pct, good,
        peak_pct, peak_at, min_before_peak_pct, core_at, exit_price, exit_at, last_price,
        live_signal_id, live_detected_at, live_entry_price, live_source,
        entry_metrics->'whaleIndex' AS wi, entry_metrics->'snf1hPct' AS snf1h, entry_metrics->'oiChange1hPct' AS oi1h,
        entry_metrics->'fundingRateBingx' AS funding,
        entry_metrics->'entryCandleTakers30m'->'futures'->'pct' AS fut_taker, entry_metrics->'entryCandleTakers30m'->'spot'->'pct' AS spot_taker
      FROM ib_shadow_signals
      ORDER BY candle_at DESC, symbol
      LIMIT ${limit}
    `)) as unknown as { rows: Record<string, unknown>[] };
    res.json({ label: IB_SHADOW_LABEL, version: IB_SHADOW_VERSION, rows: r.rows });
  } catch (err) {
    logger.error({ err }, "GET /ib-shadow failed");
    res.status(500).json({ error: "ib_shadow_failed" });
  }
});

router.get("/ib-shadow/:id", requireDashboardOwner, async (req, res) => {
  try {
    await ensureIbShadowSchema();
    const id = parseInt(String(req.params.id));
    if (!Number.isFinite(id)) {
      res.status(400).json({ error: "bad_id" });
      return;
    }
    const r = (await db.execute(sql`SELECT * FROM ib_shadow_signals WHERE id = ${id}`)) as unknown as { rows: Record<string, unknown>[] };
    if (!r.rows[0]) {
      res.status(404).json({ error: "not_found" });
      return;
    }
    res.json(r.rows[0]);
  } catch (err) {
    logger.error({ err }, "GET /ib-shadow/:id failed");
    res.status(500).json({ error: "ib_shadow_failed" });
  }
});

export default router;
