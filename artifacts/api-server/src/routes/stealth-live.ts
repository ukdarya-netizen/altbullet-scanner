import { Router } from "express";
import { gunzipSync } from "node:zlib";
import { db } from "@workspace/db";
import { sql } from "drizzle-orm";
import { logger } from "../lib/logger.js";
import { requireDashboardOwner } from "../middleware/dashboardAccess.js";
import {
  ensureStealthLiveSchema,
  BY_EX_FIELDS,
} from "../lib/stealth-live/store.js";
import { recorderStatus } from "../lib/recorder/parent.js";
import { TH } from "../lib/stealth-live/detect.js";

const router = Router();
type Rows = { rows: Record<string, unknown>[] };

/**
 * GET /api/stealth-live — owner only (owner 2026-12-20). Feed status per exchange and market, candidates, and the
 * signals of both detections (quiet / active) and both layers (pre / confirm) with outcomes.
 */
router.get("/stealth-live", requireDashboardOwner, async (req, res) => {
  try {
    await ensureStealthLiveSchema();
    const limit = Math.min(
      Math.max(parseInt(String(req.query.limit ?? "2000")) || 2000, 1),
      10000,
    );
    const r = (await db.execute(sql`
      SELECT id, coin, layer, branch, minute_at, detected_at, entry_price, status, last_price, last_at, peak_price, peak_at,
        min_price, min_at, firsts, done_at, window_saved,
        metrics->'mcapUsd' AS mcap, metrics->'oi1Pct' AS oi1, metrics->'oi15Pct' AS oi15,
        metrics->'window15' AS w15, metrics->'minute' AS m1, metrics->'quiet' AS quiet, metrics->'norms' AS norms,
        metrics->'byEx' AS by_ex,
        metrics->'secondsIntoMinute' AS sec, metrics->>'direction' AS direction, metrics->'checks' AS checks
      FROM stealth_live_signals ORDER BY minute_at DESC LIMIT ${limit}`)) as unknown as Rows;
    const rec = await recorderStatus();
    res.json({
      status: rec.status ?? { recorderDown: true },
      recorder: rec.process,
      thresholds: TH,
      rows: r.rows,
    });
  } catch (err) {
    logger.error({ err }, "GET /stealth-live failed");
    res.status(500).json({ error: "stealth_live_failed" });
  }
});

/** GET /api/stealth-live/:id — the signal, its minutes and order book from −60 to +60 minutes. */
router.get("/stealth-live/:id", requireDashboardOwner, async (req, res) => {
  try {
    await ensureStealthLiveSchema();
    const id = parseInt(String(req.params.id));
    if (!Number.isFinite(id)) {
      res.status(400).json({ error: "bad_id" });
      return;
    }
    const s = (await db.execute(
      sql`SELECT * FROM stealth_live_signals WHERE id = ${id}`,
    )) as unknown as Rows;
    const row = s.rows[0];
    if (!row) {
      res.status(404).json({ error: "not_found" });
      return;
    }
    const t = new Date(row.minute_at as string).getTime();
    const from = new Date(t - 60 * 60_000).toISOString();
    const to = new Date(t + 60 * 60_000).toISOString();
    let minutes = (
      (await db.execute(sql`
      SELECT * FROM stealth_live_minutes WHERE coin = ${row.coin as string} AND minute_at BETWEEN ${from}::timestamptz AND ${to}::timestamptz
      ORDER BY minute_at, market`)) as unknown as Rows
    ).rows;
    let book = (
      (await db.execute(sql`
      SELECT * FROM stealth_live_book_minutes WHERE coin = ${row.coin as string} AND minute_at BETWEEN ${from}::timestamptz AND ${to}::timestamptz
      ORDER BY minute_at, market, ex`)) as unknown as Rows
    ).rows;
    if (minutes.length === 0) {
      const w = (await db.execute(
        sql`SELECT data FROM stealth_live_windows WHERE signal_id = ${id}`,
      )) as unknown as Rows;
      const data = w.rows[0]?.data;
      if (data) {
        const j = JSON.parse(
          gunzipSync(Buffer.from(data as Buffer)).toString("utf8"),
        ) as {
          minutes: Record<string, unknown>[];
          book: Record<string, unknown>[];
        };
        const inRange = (x: Record<string, unknown>) => {
          const ms = new Date(x.minute_at as string).getTime();
          return ms >= t - 3_600_000 && ms <= t + 3_600_000;
        };
        minutes = j.minutes.filter(inRange);
        book = j.book.filter(inRange);
      }
    }
    res.json({ row, minutes, book, byExFields: BY_EX_FIELDS });
  } catch (err) {
    logger.error({ err }, "GET /stealth-live/:id failed");
    res.status(500).json({ error: "stealth_live_failed" });
  }
});

export default router;
