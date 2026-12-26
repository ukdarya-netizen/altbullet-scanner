import { Router } from "express";
import { db } from "@workspace/db";
import { sql } from "drizzle-orm";
import { logger } from "../lib/logger.js";
import { requireDashboardOwner } from "../middleware/dashboardAccess.js";
import {
  ensureSpotShadowSchema,
  SPOT_SHADOW_VARIANTS,
  SPOT_SHADOW_TRACK_DAYS,
  SPOT_ATH_KEY,
  SPOT_ATH_LABEL,
  SPOT_WEEKLY_KEY,
  SPOT_WEEKLY_LABEL,
} from "../lib/spot-shadow.js";

const router = Router();

/**
 * GET /api/spot-shadow?status=open|done|all&limit=2000 — owner only (owner 2026-12-06).
 * Records of the spot shadow with outcomes and the key entry metrics; the full entry metrics and the context are in
 * GET /api/spot-shadow/:id together with the 4H snapshots of the symbol.
 */
router.get("/spot-shadow", requireDashboardOwner, async (req, res) => {
  try {
    await ensureSpotShadowSchema();
    const status = String(req.query.status ?? "all");
    const limit = Math.min(
      Math.max(parseInt(String(req.query.limit ?? "2000")) || 2000, 1),
      10000,
    );
    const where =
      status === "open"
        ? sql`WHERE status = 'open'`
        : status === "done"
          ? sql`WHERE status = 'done'`
          : sql``;
    const r = (await db.execute(sql`
      SELECT id, symbol, candle_at, detected_at, variants, colours, entry_price, seq_low, status, done_at,
        last_price, last_at, peak_price, peak_at, min_price, min_at, min_before_peak, firsts, exits,
        entry_metrics->'money' AS money,
        entry_metrics->'snf1hPct' AS snf1h, entry_metrics->'snf4hPct' AS snf4h, entry_metrics->'snf24hPct' AS snf24h,
        entry_metrics->'oiChange1hPct' AS oi1h, entry_metrics->'oiChange4hPct' AS oi4h, entry_metrics->'oiChange24hPct' AS oi24h,
        entry_metrics->'entryCandleTakers'->'futures'->'pct' AS fut_taker15m, entry_metrics->'entryCandleTakers'->'spot'->'pct' AS spot_taker,
        COALESCE((entry_metrics->>'backfilled')::boolean, false) AS backfilled,
        entry_metrics->'fundingRateBingx' AS funding, entry_metrics->'whaleIndex' AS wi,
        context->'change7dPct' AS change7d, context->'change30dPct' AS change30d, context->'btc24hChangePct' AS btc24h,
        context->'distToZoneBelowTopPct' AS dist_zone_below, context->'distToZoneAboveBottomPct' AS dist_zone_above,
        context->'underAthPct' AS under_ath, context->'bodyPct' AS body_pct, context->'ret3dPct' AS ret3d, context->'filter3dPass' AS filter3d
      FROM spot_shadow_signals ${where}
      ORDER BY candle_at DESC, symbol
      LIMIT ${limit}
    `)) as unknown as { rows: Record<string, unknown>[] };
    // Owner 2026-12-13/14: the live detections first («пробой у максимума», «недельный уровень»); the VSA sequences are history.
    res.json({
      trackDays: SPOT_SHADOW_TRACK_DAYS,
      variants: [
        { key: SPOT_ATH_KEY, label: SPOT_ATH_LABEL },
        { key: SPOT_WEEKLY_KEY, label: SPOT_WEEKLY_LABEL },
        ...SPOT_SHADOW_VARIANTS.map((v) => ({
          key: v.key,
          label: `${v.label} (история)`,
        })),
      ],
      rows: r.rows,
    });
  } catch (err) {
    logger.error({ err }, "GET /spot-shadow failed");
    res.status(500).json({ error: "spot_shadow_failed" });
  }
});

router.get("/spot-shadow/:id", requireDashboardOwner, async (req, res) => {
  try {
    await ensureSpotShadowSchema();
    const id = parseInt(String(req.params.id));
    if (!Number.isFinite(id)) {
      res.status(400).json({ error: "bad_id" });
      return;
    }
    const r = (await db.execute(
      sql`SELECT * FROM spot_shadow_signals WHERE id = ${id}`,
    )) as unknown as { rows: Record<string, unknown>[] };
    const row = r.rows[0];
    if (!row) {
      res.status(404).json({ error: "not_found" });
      return;
    }
    const snaps = (await db.execute(sql`
      SELECT slot_at, price, metrics FROM spot_shadow_snapshots
      WHERE symbol = ${row.symbol as string} AND slot_at >= ${row.candle_at as string}
      ORDER BY slot_at
    `)) as unknown as { rows: Record<string, unknown>[] };
    res.json({ row, snapshots: snaps.rows });
  } catch (err) {
    logger.error({ err }, "GET /spot-shadow/:id failed");
    res.status(500).json({ error: "spot_shadow_failed" });
  }
});

export default router;
