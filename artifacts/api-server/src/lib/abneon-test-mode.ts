/**
 * ABNeon test mode (owner 2026-12-05): «в тестовом режиме. Он не работает сейчас».
 * Study reports/abneon-vsa-1205: 4 637 replayed trades 15.07–04.12 — +1.59% a trade in July–September, −2.39% from
 * October on; no Lucy's VSA (15m / 1h / 4h / 1d) × price-action combination is profitable in October–December.
 *
 * From the moment this code first runs in production (marker row in neon_recalc_markers), ABNeon keeps detecting and
 * tracking signals (dashboard, stats, snapshots, outcomes), but:
 *   - no Telegram message of a signal detected since then is enqueued (primary, milestones, cancels, closes);
 *   - no new ABNeon signal is captured for the trading bot (trading-signal-relay.ts).
 * Signals detected before the marker keep all their messages until they close.
 */
import { pool } from "@workspace/db";
import { logger } from "./logger.js";

export const ABNEON_TEST_MODE_MARKER = "abneon_test_mode_owner_20261205";
export const ABNEON_TEST_MODE_SENTIMENT = "neon_support_bounce";

let since: Promise<number | null> | null = null;

/** The test-mode start (ms), created on the first production call; null outside production or on a DB error. */
export function abneonTestModeSince(): Promise<number | null> {
  if (process.env.NODE_ENV !== "production") return Promise.resolve(null);
  since ??= (async () => {
    try {
      await pool.query(
        `CREATE TABLE IF NOT EXISTS neon_recalc_markers (name text PRIMARY KEY, applied_at timestamptz NOT NULL DEFAULT now())`,
      );
      await pool.query(`INSERT INTO neon_recalc_markers (name) VALUES ($1) ON CONFLICT DO NOTHING`, [ABNEON_TEST_MODE_MARKER]);
      const r = await pool.query<{ applied_at: Date }>(`SELECT applied_at FROM neon_recalc_markers WHERE name = $1`, [
        ABNEON_TEST_MODE_MARKER,
      ]);
      const t = r.rows[0]?.applied_at ? new Date(r.rows[0].applied_at).getTime() : null;
      logger.info({ since: t ? new Date(t).toISOString() : null }, "ABNeon test mode active");
      return t;
    } catch (err) {
      since = null; // retry on the next call
      logger.error({ err }, "ABNeon test mode marker failed");
      return null;
    }
  })();
  return since;
}

const TRACKED_KEY = /^(?:position|cancel|watcher:v1|track_signal:v1|milestone:v3):(\d+)/;
const SIGNAL_KEY = /^signal(?:-resend)?:(\d+)/;
const verdict = new Map<string, boolean>();

/** True when the Telegram event belongs to an ABNeon signal detected in test mode — it must not be sent. */
export async function isAbneonTestModeTelegramEvent(eventKey: string | undefined): Promise<boolean> {
  if (!eventKey) return false;
  const tracked = TRACKED_KEY.exec(eventKey);
  const signal = tracked ? null : SIGNAL_KEY.exec(eventKey);
  const match = tracked ?? signal;
  if (!match) return false;
  const cacheKey = `${tracked ? "t" : "s"}:${match[1]}`;
  const cached = verdict.get(cacheKey);
  if (cached !== undefined) return cached;
  const start = await abneonTestModeSince();
  if (start == null) return false;
  const r = await pool.query<{ id: number }>(
    `SELECT id FROM tracked_signals
      WHERE ${tracked ? "id" : "signal_id"} = $1 AND sentiment_key = $2 AND detected_at >= $3
      LIMIT 1`,
    [Number(match[1]), ABNEON_TEST_MODE_SENTIMENT, new Date(start)],
  );
  const hit = r.rows.length > 0;
  // Only hits are cached: a miss may be a row not inserted yet.
  if (hit) {
    if (verdict.size > 20_000) verdict.clear();
    verdict.set(cacheKey, true);
  }
  return hit;
}

/** Subscriber reports (daily / weekly / monthly / positions status) leave out ABNeon signals detected in test mode. */
export async function withoutAbneonTestMode<T extends { sentimentKey: string | null; detectedAt: Date }>(rows: T[]): Promise<T[]> {
  const start = await abneonTestModeSince();
  if (start == null) return rows;
  return rows.filter((r) => !(r.sentimentKey === ABNEON_TEST_MODE_SENTIMENT && new Date(r.detectedAt).getTime() >= start));
}
