/**
 * Owner 2026-12-24: every impulse must keep its data, so a pattern can be fitted on impulses that already happened
 * without «we lack data, wait another month». The recorder watches BingX futures closes of every coin (the bot trades
 * there; one exchange's price so a bad print elsewhere cannot fake a move) and marks an impulse when the close is
 * ≥ +20 % above the lowest close of the last 240 minutes. One mark per coin per 24 h, at most MAX_PER_DAY a day.
 * The mark is a row of neon_recalc_markers (no new table):
 *   impulse:<COIN>:<detected minute ISO>:<low minute ISO>:<pct>
 * The main bot (lib/impulse-capture.ts) then pulls what our own recording cannot have for every coin — CoinGlass
 * 1-minute aggregates (Binance / Bybit included), the Binance book, large orders — and pushes it to GitHub; the
 * nightly Bybit archive (archive-bybit.ts) adds these coins too.
 */
import { pool } from "@workspace/db";
import type { CoinMin } from "./feeds.js";

const WINDOW = 240;
const RISE = 0.2;
const MAX_PER_DAY = 40;
const SKIP = /^NC(SK|CO|SI)/; // BingX stock / commodity tokens

const rings = new Map<string, Float32Array>();
let lastMinute = -1;
const lastMark = new Map<string, number>(); // coin → minute index of its last mark
let dayIdx = -1;
let dayCount = 0;
export const impulseStatus = {
  coins: 0,
  marked: 0,
  lastMark: null as string | null,
  error: null as string | null,
};

/**
 * Owner 2026-12-25: a restart emptied the 240-minute window, so impulses whose low came before the restart were missed
 * (ZIL, ARPA, «4» on 24.12). At start the window is filled from the recorded minutes (BingX futures close = by_ex.bingx[8]),
 * one hour per query.
 */
export async function impulseWarm(nowMinute: number): Promise<number> {
  let n = 0;
  for (let h = nowMinute - WINDOW; h < nowMinute; h += 60) {
    try {
      const r = await pool.query(
        `SELECT coin, (extract(epoch from minute_at) / 60)::int AS m, (by_ex->'bingx'->>8)::float8 AS c
           FROM stealth_live_minutes
          WHERE market = 'fut' AND minute_at >= $1 AND minute_at < $2 AND by_ex ? 'bingx'`,
        [new Date(h * 60_000), new Date(Math.min(nowMinute, h + 60) * 60_000)],
      );
      for (const row of r.rows as {
        coin: string;
        m: number;
        c: number | null;
      }[]) {
        if (SKIP.test(row.coin) || !(row.c && row.c > 0)) continue;
        let ring = rings.get(row.coin);
        if (!ring) {
          ring = new Float32Array(WINDOW).fill(NaN);
          rings.set(row.coin, ring);
        }
        ring[row.m % WINDOW] = row.c;
        n++;
      }
    } catch {
      // that hour stays empty
    }
  }
  return n;
}

export async function impulseStep(
  m: number,
  data: Map<string, CoinMin>,
): Promise<void> {
  if (m <= lastMinute) return;
  // A skipped minute leaves its slot NaN (ignored), so a restart or a gap never yields a stale low.
  if (lastMinute >= 0 && m - lastMinute > 1)
    for (const r of rings.values())
      for (let k = lastMinute + 1; k < m && k - lastMinute <= WINDOW; k++)
        r[k % WINDOW] = NaN;
  lastMinute = m;
  const today = Math.floor(m / 1440);
  if (today !== dayIdx) {
    dayIdx = today;
    dayCount = 0;
  }
  const hits: { coin: string; low: number; lowAt: number; pct: number }[] = [];
  for (const [coin, cm] of data) {
    if (SKIP.test(coin)) continue;
    const c = cm.fut?.byEx?.bingx?.c;
    if (!(c && c > 0)) continue;
    let r = rings.get(coin);
    if (!r) {
      r = new Float32Array(WINDOW).fill(NaN);
      rings.set(coin, r);
    }
    let low = Infinity;
    let lowAt = -1;
    for (let k = 1; k < WINDOW; k++) {
      const v = r[(m - k + WINDOW * 4) % WINDOW]!;
      if (v > 0 && v < low) {
        low = v;
        lowAt = m - k;
      }
    }
    r[m % WINDOW] = c;
    if (lowAt < 0 || c / low - 1 < RISE) continue;
    const prev = lastMark.get(coin);
    if (prev != null && m - prev < 1440) continue;
    hits.push({ coin, low, lowAt, pct: Math.round((c / low - 1) * 1000) / 10 });
  }
  impulseStatus.coins = rings.size;
  for (const h of hits) {
    if (dayCount >= MAX_PER_DAY) break;
    lastMark.set(h.coin, m);
    // Across restarts: no second mark for the coin within 24 h.
    const dup = await pool.query(
      `SELECT 1 FROM neon_recalc_markers WHERE name LIKE $1 AND applied_at > now() - interval '24 hours' LIMIT 1`,
      [`impulse:${h.coin}:%`],
    );
    if ((dup.rowCount ?? 0) > 0) continue;
    const name = `impulse:${h.coin}:${new Date(m * 60_000).toISOString()}:${new Date(h.lowAt * 60_000).toISOString()}:${h.pct}`;
    await pool.query(
      `INSERT INTO neon_recalc_markers (name) VALUES ($1) ON CONFLICT (name) DO NOTHING`,
      [name],
    );
    dayCount++;
    impulseStatus.marked++;
    impulseStatus.lastMark = name;
  }
}
