/**
 * Stealth live: own tables (created here, existing tables are not touched — owner 2026-12-20).
 *
 *  stealth_live_minutes       per coin and market per minute, all direct exchanges (per-exchange JSON), CoinGlass OI
 *                             and market cap on the futures row. Kept 50 h.
 *  stealth_live_book_minutes  order book per candidate, exchange and market per minute (bands, spread, large orders),
 *                             plus CoinGlass aggregates (ex = 'cg'). Kept 50 h.
 *  stealth_live_daily         per coin per UTC day: CoinGlass all-exchange turnover (spot / futures), direct-exchange
 *                             turnover, median minute, trade-size histograms.
 *  stealth_live_signals       signals of both detections (quiet / active) and both layers (pre / confirm) with outcomes.
 *  stealth_live_windows       per signal (failed ones too): gzip JSON of minutes and book ±24 h.
 */
import { gzipSync, gunzipSync } from "node:zlib";
import { db } from "@workspace/db";
import { sql, type SQL } from "drizzle-orm";
import type { CoinMin, ExMin } from "./feeds.js";

export const KEEP_HOURS = 50;
/** The book record is kept longer: the nightly Bybit archive arrives up to ~54 h after a signal (window refresh at 56 h). */
export const KEEP_BOOK_HOURS = 80;
/** Books recorded while the coin was an open trade of any pattern (owner 2026-12-21). */
export const KEEP_POSITION_BOOK_HOURS = 8 * 24;

let ready = false;
export async function ensureStealthLiveSchema(): Promise<void> {
  if (ready) return;
  await db.execute(sql`
    CREATE TABLE IF NOT EXISTS stealth_live_minutes (
      minute_at     timestamptz NOT NULL,
      coin          text NOT NULL,
      market        text NOT NULL,
      n             integer NOT NULL DEFAULT 0,
      buy_usd       double precision NOT NULL DEFAULT 0,
      sell_usd      double precision NOT NULL DEFAULT 0,
      max_trade_usd double precision,
      big_buy_n     integer NOT NULL DEFAULT 0,
      big_buy_usd   double precision NOT NULL DEFAULT 0,
      big_sell_n    integer NOT NULL DEFAULT 0,
      big_sell_usd  double precision NOT NULL DEFAULT 0,
      o double precision, h double precision, l double precision, c double precision,
      price_ex      text,
      oi_usd        double precision,
      mcap_usd      double precision,
      by_ex         jsonb,
      PRIMARY KEY (coin, market, minute_at)
    )`);
  await db.execute(
    sql`CREATE INDEX IF NOT EXISTS stealth_live_minutes_at ON stealth_live_minutes (minute_at)`,
  );
  await db.execute(sql`
    CREATE TABLE IF NOT EXISTS stealth_live_book_minutes (
      minute_at   timestamptz NOT NULL,
      coin        text NOT NULL,
      market      text NOT NULL,
      ex          text NOT NULL,
      mid         double precision,
      spread_bps  double precision,
      bands       jsonb,
      orders      jsonb,
      extra       jsonb,
      PRIMARY KEY (coin, market, ex, minute_at)
    )`);
  await db.execute(
    sql`CREATE INDEX IF NOT EXISTS stealth_live_book_minutes_at ON stealth_live_book_minutes (minute_at)`,
  );
  await db.execute(sql`
    CREATE TABLE IF NOT EXISTS stealth_live_daily (
      coin                 text NOT NULL,
      day                  date NOT NULL,
      cg_spot_usd          double precision,
      cg_fut_usd           double precision,
      direct_spot_usd      double precision,
      direct_fut_usd       double precision,
      direct_minute_median double precision,
      direct_trades        integer,
      hist                 jsonb,
      updated_at           timestamptz NOT NULL DEFAULT now(),
      PRIMARY KEY (coin, day)
    )`);
  await db.execute(sql`
    CREATE TABLE IF NOT EXISTS stealth_live_signals (
      id           serial PRIMARY KEY,
      coin         text NOT NULL,
      layer        text NOT NULL,
      branch       text NOT NULL,
      minute_at    timestamptz NOT NULL,
      detected_at  timestamptz NOT NULL DEFAULT now(),
      entry_price  double precision NOT NULL,
      metrics      jsonb NOT NULL,
      status       text NOT NULL DEFAULT 'open',
      last_price   double precision,
      last_at      timestamptz,
      peak_price   double precision,
      peak_at      timestamptz,
      min_price    double precision,
      min_at       timestamptz,
      firsts       jsonb NOT NULL DEFAULT '{}'::jsonb,
      done_at      timestamptz,
      window_saved boolean NOT NULL DEFAULT false,
      UNIQUE (coin, layer, minute_at)
    )`);
  await db.execute(sql`
    CREATE TABLE IF NOT EXISTS stealth_live_windows (
      signal_id    integer PRIMARY KEY,
      created_at   timestamptz NOT NULL DEFAULT now(),
      rows_minutes integer NOT NULL,
      rows_book    integer NOT NULL,
      data         bytea NOT NULL
    )`);
  ready = true;
}

const r2 = (v: number) => Math.round(v * 100) / 100;
const exJson = (b: ExMin) => [
  b.n,
  r2(b.buy),
  r2(b.sell),
  r2(b.max),
  b.bbN,
  r2(b.bbU),
  b.bsN,
  r2(b.bsU),
  b.c,
];
/** Order of the per-exchange arrays in by_ex (documented for the dashboard and later analysis). */
export const BY_EX_FIELDS = [
  "n",
  "buy_usd",
  "sell_usd",
  "max_trade_usd",
  "big_buy_n",
  "big_buy_usd",
  "big_sell_n",
  "big_sell_usd",
  "close",
];

export interface OiMcap {
  oiUsd: number | null;
  mcapUsd: number | null;
}

/** Writes one minute for all coins (futures row always when OI is known, so OI is per minute for every coin). */
export async function writeMinute(
  minuteMs: number,
  data: Map<string, CoinMin>,
  oi: Map<string, OiMcap>,
  /** Exchange feeds of the coin that were down during the minute (kept in by_ex._gap; such minutes stay out of norms). */
  gaps: Map<string, string[]> = new Map(),
): Promise<number> {
  const at = new Date(minuteMs).toISOString();
  const rows: SQL[] = [];
  const coins = new Set<string>([...data.keys(), ...oi.keys()]);
  for (const coin of coins) {
    const c = data.get(coin);
    const om = oi.get(coin);
    for (const market of ["spot", "fut"] as const) {
      const m = c?.[market] ?? null;
      if (!m && !(market === "fut" && om?.oiUsd != null)) continue;
      const byEx: Record<string, unknown> = {};
      if (m) for (const [ex, b] of Object.entries(m.byEx)) byEx[ex] = exJson(b);
      const g = gaps.get(coin);
      if (g?.length) byEx._gap = g;
      rows.push(sql`(${at}::timestamptz, ${coin}, ${market}, ${m?.n ?? 0}, ${m ? r2(m.buy) : 0}, ${m ? r2(m.sell) : 0},
        ${m ? r2(m.max) : null}, ${m?.bbN ?? 0}, ${m ? r2(m.bbU) : 0}, ${m?.bsN ?? 0}, ${m ? r2(m.bsU) : 0},
        ${m?.o || null}, ${m?.h || null}, ${m?.l || null}, ${m?.c || null}, ${m?.priceEx ?? null},
        ${market === "fut" ? (om?.oiUsd ?? null) : null}, ${om?.mcapUsd ?? null}, ${JSON.stringify(byEx)}::jsonb)`);
    }
  }
  for (let i = 0; i < rows.length; i += 500) {
    await db.execute(sql`
      INSERT INTO stealth_live_minutes (minute_at, coin, market, n, buy_usd, sell_usd, max_trade_usd, big_buy_n, big_buy_usd,
        big_sell_n, big_sell_usd, o, h, l, c, price_ex, oi_usd, mcap_usd, by_ex)
      VALUES ${sql.join(rows.slice(i, i + 500), sql`, `)}
      ON CONFLICT (coin, market, minute_at) DO NOTHING`);
  }
  return rows.length;
}

export interface BookRow {
  coin: string;
  market: string;
  ex: string;
  mid: number | null;
  spreadBps: number | null;
  bands: unknown;
  orders: unknown;
  extra: unknown;
  /** Minute of this row when it is not the current one (Binance / Bybit history from CoinGlass). */
  minuteMs?: number;
}
export async function writeBookRows(
  minuteMs: number,
  rows: BookRow[],
): Promise<void> {
  if (rows.length === 0) return;
  const vals = rows.map(
    (
      r,
    ) => sql`(${new Date(r.minuteMs ?? minuteMs).toISOString()}::timestamptz, ${r.coin}, ${r.market}, ${r.ex}, ${r.mid}, ${r.spreadBps},
      ${JSON.stringify(r.bands ?? null)}::jsonb, ${JSON.stringify(r.orders ?? null)}::jsonb, ${JSON.stringify(r.extra ?? null)}::jsonb)`,
  );
  for (let i = 0; i < vals.length; i += 300) {
    await db.execute(sql`
      INSERT INTO stealth_live_book_minutes (minute_at, coin, market, ex, mid, spread_bps, bands, orders, extra)
      VALUES ${sql.join(vals.slice(i, i + 300), sql`, `)}
      ON CONFLICT (coin, market, ex, minute_at) DO NOTHING`);
  }
}

export async function pruneOld(): Promise<void> {
  await db.execute(
    sql`DELETE FROM stealth_live_minutes WHERE minute_at < now() - make_interval(hours => ${KEEP_HOURS})`,
  );
  // Owner 2026-12-21: books of open trades (extra.watch has "position") are kept for the life of a trade (≤ 7 days).
  await db.execute(sql`DELETE FROM stealth_live_book_minutes
    WHERE minute_at < now() - make_interval(hours => ${KEEP_BOOK_HOURS})
      AND (minute_at < now() - make_interval(hours => ${KEEP_POSITION_BOOK_HOURS}) OR NOT COALESCE(extra->'watch' @> '["position"]'::jsonb, false))
      -- Owner 2026-12-25: rows of the Bybit night archive stay 7 days, so a late or rebuilt day is still exported.
      AND (minute_at < now() - interval '7 days' OR COALESCE(extra->>'via', '') <> 'bybit-archive')`);
}

type Rows = { rows: Record<string, unknown>[] };

export async function upsertDaily(
  coin: string,
  day: string,
  patch: {
    cgSpot?: number | null;
    cgFut?: number | null;
    directSpot?: number | null;
    directFut?: number | null;
    minuteMedian?: number | null;
    trades?: number | null;
    hist?: Record<string, number[]> | null;
  },
): Promise<void> {
  await db.execute(sql`
    INSERT INTO stealth_live_daily (coin, day, cg_spot_usd, cg_fut_usd, direct_spot_usd, direct_fut_usd, direct_minute_median, direct_trades, hist)
    VALUES (${coin}, ${day}::date, ${patch.cgSpot ?? null}, ${patch.cgFut ?? null}, ${patch.directSpot ?? null}, ${patch.directFut ?? null},
      ${patch.minuteMedian ?? null}, ${patch.trades ?? null}, ${patch.hist ? JSON.stringify(patch.hist) : null}::jsonb)
    ON CONFLICT (coin, day) DO UPDATE SET
      cg_spot_usd = COALESCE(EXCLUDED.cg_spot_usd, stealth_live_daily.cg_spot_usd),
      cg_fut_usd = COALESCE(EXCLUDED.cg_fut_usd, stealth_live_daily.cg_fut_usd),
      direct_spot_usd = COALESCE(EXCLUDED.direct_spot_usd, stealth_live_daily.direct_spot_usd),
      direct_fut_usd = COALESCE(EXCLUDED.direct_fut_usd, stealth_live_daily.direct_fut_usd),
      direct_minute_median = COALESCE(EXCLUDED.direct_minute_median, stealth_live_daily.direct_minute_median),
      direct_trades = COALESCE(EXCLUDED.direct_trades, stealth_live_daily.direct_trades),
      hist = COALESCE(EXCLUDED.hist, stealth_live_daily.hist),
      updated_at = now()`);
}

export async function loadDaily(
  sinceDay: string,
): Promise<Record<string, unknown>[]> {
  const r = (await db.execute(
    sql`SELECT * FROM stealth_live_daily WHERE day >= ${sinceDay}::date ORDER BY coin, day`,
  )) as unknown as Rows;
  return r.rows;
}

/** Last 24 h of minute turnover per coin from the table (spot + futures), to warm the in-memory norms after a restart. */
/** Rows of the last `minutes` minutes (warm start of the detection ring). price_ex and the feed-gap mark included. */
export async function loadRecentMinutes(
  minutes: number,
): Promise<Record<string, unknown>[]> {
  const r = (await db.execute(sql`
    SELECT coin, market, extract(epoch from minute_at) * 1000 AS t, n, buy_usd, sell_usd, big_buy_n, big_buy_usd, o, h, l, c, oi_usd, mcap_usd,
      price_ex, (by_ex ? '_gap') AS gap
    FROM stealth_live_minutes WHERE minute_at >= now() - make_interval(mins => ${minutes})
    ORDER BY minute_at`)) as unknown as Rows;
  return r.rows;
}

/**
 * Owner 2026-12-22: the 24 h norms at a warm start, computed in the DB per coin and UTC hour (minutes with a feed gap
 * out): minutes, turnover sums, trades and the 15 largest minute totals — not 1.7 M rows into the recorder's memory.
 */
export async function loadHourBuckets(
  hours: number,
  sinceMs = 0,
): Promise<Record<string, unknown>[]> {
  // Owner 2026-12-24: one query over 25 h of minutes (~2 M rows) hit the 20 s DB timeout at the warm start (08:47 UTC),
  // and the 24 h norms then started empty. Now one hour per query; a failed hour is skipped, the others still load.
  const HOUR = 3_600_000;
  const top = Math.floor(Date.now() / HOUR) * HOUR;
  const out: Record<string, unknown>[] = [];
  for (let h = top - hours * HOUR; h <= top; h += HOUR) {
    const from = Math.max(h, sinceMs);
    if (from >= h + HOUR) continue;
    try {
      const r = (await db.execute(sql`
        WITH m AS (
          SELECT coin, minute_at,
            sum(buy_usd + sell_usd) AS tot,
            sum(CASE WHEN market = 'spot' THEN buy_usd + sell_usd ELSE 0 END) AS spot,
            sum(CASE WHEN market = 'spot' THEN 0 ELSE buy_usd + sell_usd END) AS fut,
            sum(n) AS n,
            bool_or(COALESCE(by_ex ? '_gap', false)) AS gap
          FROM stealth_live_minutes
          WHERE minute_at >= ${new Date(from).toISOString()}::timestamptz
            AND minute_at < ${new Date(h + HOUR).toISOString()}::timestamptz
          GROUP BY coin, minute_at
        ), r AS (
          SELECT coin, tot, spot, fut, n,
            row_number() OVER (PARTITION BY coin ORDER BY tot DESC) AS rn
          FROM m WHERE NOT gap
        )
        SELECT coin, ${h}::float8 AS h, count(*)::int AS cnt, sum(tot) AS sum, sum(spot) AS spot, sum(fut) AS fut,
          sum(n) AS n, array_agg(tot) FILTER (WHERE rn <= 15) AS top
        FROM r GROUP BY coin`)) as unknown as Rows;
      out.push(...r.rows);
    } catch {
      // this hour stays out of the warm start; it is rebuilt from live minutes only if still inside the 24 h window
    }
  }
  return out;
}

export async function insertSignal(s: {
  coin: string;
  layer: string;
  branch: string;
  minuteMs: number;
  entryPrice: number;
  metrics: unknown;
}): Promise<number | null> {
  const r = (await db.execute(sql`
    INSERT INTO stealth_live_signals (coin, layer, branch, minute_at, entry_price, metrics, last_price, last_at, peak_price, peak_at, min_price, min_at)
    VALUES (${s.coin}, ${s.layer}, ${s.branch}, ${new Date(s.minuteMs).toISOString()}::timestamptz, ${s.entryPrice},
      ${JSON.stringify(s.metrics)}::jsonb, ${s.entryPrice}, now(), ${s.entryPrice}, now(), ${s.entryPrice}, now())
    ON CONFLICT (coin, layer, minute_at) DO NOTHING
    RETURNING id`)) as unknown as Rows;
  const id = r.rows[0]?.id;
  return id == null ? null : Number(id);
}

export async function openSignals(): Promise<Record<string, unknown>[]> {
  const r = (await db.execute(sql`
    SELECT id, coin, layer, branch, extract(epoch from minute_at) * 1000 AS t, entry_price, peak_price, min_price, firsts, window_saved, status
    FROM stealth_live_signals WHERE status = 'open' OR window_saved = false`)) as unknown as Rows;
  return r.rows;
}

export async function updateSignal(
  id: number,
  p: {
    last: number;
    lastAt: number;
    peak: number;
    peakAt: number | null;
    min: number;
    minAt: number | null;
    firsts: Record<string, number>;
    done: boolean;
  },
): Promise<void> {
  await db.execute(sql`
    UPDATE stealth_live_signals SET
      last_price = ${p.last}, last_at = ${new Date(p.lastAt).toISOString()}::timestamptz,
      peak_price = ${p.peak}, peak_at = COALESCE(${p.peakAt == null ? null : new Date(p.peakAt).toISOString()}::timestamptz, peak_at),
      min_price = ${p.min}, min_at = COALESCE(${p.minAt == null ? null : new Date(p.minAt).toISOString()}::timestamptz, min_at),
      firsts = ${JSON.stringify(p.firsts)}::jsonb,
      status = ${p.done ? "done" : "open"},
      done_at = ${p.done ? new Date(p.lastAt).toISOString() : null}::timestamptz
    WHERE id = ${id}`);
}

/** Saves the ±24 h window of a signal (minutes + book) as gzip JSON; marks the signal. */
export async function saveWindow(
  id: number,
  coin: string,
  minuteMs: number,
): Promise<void> {
  const from = new Date(minuteMs - 24 * 3_600_000).toISOString();
  const to = new Date(minuteMs + 24 * 3_600_000).toISOString();
  const m = (await db.execute(sql`
    SELECT * FROM stealth_live_minutes WHERE coin = ${coin} AND minute_at BETWEEN ${from}::timestamptz AND ${to}::timestamptz ORDER BY minute_at, market`)) as unknown as Rows;
  const b = (await db.execute(sql`
    SELECT * FROM stealth_live_book_minutes WHERE coin = ${coin} AND minute_at BETWEEN ${from}::timestamptz AND ${to}::timestamptz ORDER BY minute_at, market, ex`)) as unknown as Rows;
  const data = gzipSync(
    Buffer.from(
      JSON.stringify({
        byExFields: BY_EX_FIELDS,
        minutes: m.rows,
        book: b.rows,
      }),
    ),
  );
  await db.execute(sql`
    INSERT INTO stealth_live_windows (signal_id, rows_minutes, rows_book, data)
    VALUES (${id}, ${m.rows.length}, ${b.rows.length}, ${data})
    ON CONFLICT (signal_id) DO NOTHING`);
  await db.execute(
    sql`UPDATE stealth_live_signals SET window_saved = true WHERE id = ${id}`,
  );
}

/**
 * Replaces the book part of a saved window with the book record now in the table (±24 h) — run 56 h after the
 * signal, once the nightly Bybit archive of its last day is in.
 */
export async function refreshWindowBook(
  id: number,
  coin: string,
  minuteMs: number,
): Promise<void> {
  const w = (await db.execute(
    sql`SELECT data FROM stealth_live_windows WHERE signal_id = ${id}`,
  )) as unknown as Rows;
  const data = w.rows[0]?.data;
  if (!data) return;
  const j = JSON.parse(
    gunzipSync(Buffer.from(data as Buffer)).toString("utf8"),
  ) as Record<string, unknown>;
  if (j.bookRefreshedAt) return;
  const from = new Date(minuteMs - 24 * 3_600_000).toISOString();
  const to = new Date(minuteMs + 24 * 3_600_000).toISOString();
  const b = (await db.execute(sql`
    SELECT * FROM stealth_live_book_minutes WHERE coin = ${coin} AND minute_at BETWEEN ${from}::timestamptz AND ${to}::timestamptz ORDER BY minute_at, market, ex`)) as unknown as Rows;
  j.book = b.rows;
  j.bookRefreshedAt = new Date().toISOString();
  await db.execute(sql`
    UPDATE stealth_live_windows SET data = ${gzipSync(Buffer.from(JSON.stringify(j)))}, rows_book = ${b.rows.length} WHERE signal_id = ${id}`);
}
