/**
 * Hourly archive of the Stealth live minute tables to GitHub (owner 2026-12-22: «фоновая выгрузка в GitHub, чтобы не
 * ждать часами»). The daily archive (data-archive.ts) brings everything else a day later; these two tables are the
 * big ones (minute trades of every coin on every exchange, minute order books) and go out every hour instead:
 *
 *   branch data-live (orphan: data only, no code), repo = the daily archive's repo
 *   cab-live/<YYYY-MM-DD>/<HH>/stealth_live_minutes.jsonl.gz       — Dubai day and hour (UTC+4)
 *   cab-live/<YYYY-MM-DD>/<HH>/stealth_live_book_minutes.jsonl.gz
 *   cab-live/<YYYY-MM-DD>/<HH>/manifest.json                        — rows per table, UTC window, SQL
 *   cab-live/bybit-archive/<YYYY-MM-DD UTC>.jsonl.gz               — Bybit book minutes rebuilt next day from Bybit's
 *                                                                    own archive (extra.via = bybit-archive)
 *   cab-live/large-orders/<YYYY-MM-DD UTC>.jsonl.gz                — large orders (Bybit, Binance) that ended that day
 *                                                                    (stealth-live/llo.ts, extra.via = coinglass-llo-ended)
 *
 * Hour H goes out once H + 1 h + 5 min has passed (books of a minute are written ~40 s after it, CoinGlass rows with
 * the last ready minute a few minutes late). Missing hours are caught up oldest first, back to the DB retention
 * (minutes are kept 50 h), up to CATCHUP_HOURS a run. Each hour is read minute by minute (`minute_at = $1`, index),
 * so every row is read exactly once; gzip is streamed, so this process holds one minute of raw rows at a time.
 * Read-only for the data; the only writes are the marker rows `live_archive:*` in neon_recalc_markers.
 * Production only; no GitHub access → nothing.
 */
import { createGzip } from "node:zlib";
import { pool } from "@workspace/db";
import { logger } from "./logger.js";
import { archiveRepo, archiveToken, gh } from "./data-archive.js";

const BRANCH = () => process.env.DATA_LIVE_BRANCH || "data-live";
const PREFIX = "cab-live";
const MIN = 60_000;
const HOUR = 3_600_000;
const DAY = 86_400_000;
const TZ = 4 * HOUR; // Dubai
const READY_AFTER_MS = HOUR + 5 * MIN;
const BACK_HOURS = 49; // stealth_live_minutes is kept 50 h
const CATCHUP_HOURS = 4;
const TABLES = ["stealth_live_minutes", "stealth_live_book_minutes"] as const;

const dubaiLabel = (utcMs: number) => {
  const d = new Date(utcMs + TZ).toISOString();
  return { day: d.slice(0, 10), hour: d.slice(11, 13) };
};

/** Streamed gzip of JSON lines; returns the compressed bytes. */
export function gzipCollector() {
  const gz = createGzip({ level: 6 });
  const out: Buffer[] = [];
  gz.on("data", (c: Buffer) => out.push(c));
  const done = new Promise<Buffer>((res, rej) => {
    gz.on("end", () => res(Buffer.concat(out)));
    gz.on("error", rej);
  });
  return {
    write: (text: string) =>
      new Promise<void>((res) => {
        if (gz.write(text)) res();
        else gz.once("drain", () => res());
      }),
    end: () => {
      gz.end();
      return done;
    },
  };
}

export const line = (r: Record<string, unknown>) =>
  JSON.stringify(r, (_k, v) => (typeof v === "bigint" ? v.toString() : v)) +
  "\n";

async function exportRange(
  table: string,
  from: number,
  to: number,
  extraWhere: string,
): Promise<{ content: Buffer | null; rows: number; sql: string }> {
  // Owner 2026-12-26: hot book rows (stealth-live/hot.ts) are stamped at the second — the whole minute is taken.
  const sqlText = `SELECT * FROM "${table}" WHERE minute_at >= $1 AND minute_at < $1::timestamptz + interval '1 minute'${extraWhere}`;
  const gz = gzipCollector();
  let rows = 0;
  for (let m = from; m < to; m += MIN) {
    const res = await pool.query(sqlText, [new Date(m)]);
    if (res.rows.length === 0) continue;
    let chunk = "";
    for (const r of res.rows as Record<string, unknown>[]) chunk += line(r);
    rows += res.rows.length;
    await gz.write(chunk);
  }
  const content = await gz.end();
  return {
    content: rows > 0 ? content : null,
    rows,
    sql: `${sqlText} — every minute of the window`,
  };
}

/** One commit on the data branch; the branch is created orphan (data only) the first time. Retries a moved ref. */
export async function pushFiles(
  files: { path: string; content: Buffer }[],
  message: string,
): Promise<string> {
  const repo = archiveRepo();
  const branch = BRANCH();
  const blobs: { path: string; mode: string; type: string; sha: string }[] = [];
  for (const f of files) {
    const blob = await gh(`/repos/${repo}/git/blobs`, {
      method: "POST",
      body: JSON.stringify({
        content: f.content.toString("base64"),
        encoding: "base64",
      }),
    });
    blobs.push({ path: f.path, mode: "100644", type: "blob", sha: blob.sha });
  }
  for (let attempt = 0; ; attempt++) {
    let parent: string | null = null;
    try {
      parent = (await gh(`/repos/${repo}/git/ref/heads/${branch}`)).object
        .sha as string;
    } catch (err) {
      if (!String((err as Error)?.message ?? err).includes(": 404 ")) throw err;
    }
    const baseTree = parent
      ? ((await gh(`/repos/${repo}/git/commits/${parent}`)).tree.sha as string)
      : undefined;
    const tree = await gh(`/repos/${repo}/git/trees`, {
      method: "POST",
      body: JSON.stringify(
        baseTree ? { base_tree: baseTree, tree: blobs } : { tree: blobs },
      ),
    });
    const commit = await gh(`/repos/${repo}/git/commits`, {
      method: "POST",
      body: JSON.stringify({
        message,
        tree: tree.sha,
        parents: parent ? [parent] : [],
      }),
    });
    try {
      if (parent) {
        await gh(`/repos/${repo}/git/refs/heads/${branch}`, {
          method: "PATCH",
          body: JSON.stringify({ sha: commit.sha, force: false }),
        });
      } else {
        await gh(`/repos/${repo}/git/refs`, {
          method: "POST",
          body: JSON.stringify({
            ref: `refs/heads/${branch}`,
            sha: commit.sha,
          }),
        });
      }
      return commit.sha as string;
    } catch (err) {
      // Another process moved the branch between our read and write: rebuild on the new head.
      if (attempt >= 2) throw err;
    }
  }
}

/**
 * `<marker>:done` = pushed. `<marker>` = claimed by a run; a claim older than 30 min without «done» (the process
 * died mid-export) is taken over, so a crash never loses an hour.
 */
export async function claim(marker: string): Promise<boolean> {
  const done = await pool.query(
    `SELECT 1 FROM neon_recalc_markers WHERE name = $1`,
    [`${marker}:done`],
  );
  if ((done.rowCount ?? 0) > 0) return false;
  await pool.query(
    `DELETE FROM neon_recalc_markers WHERE name = $1 AND applied_at < now() - interval '30 minutes'`,
    [marker],
  );
  const r = await pool.query(
    `INSERT INTO neon_recalc_markers (name) VALUES ($1) ON CONFLICT (name) DO NOTHING`,
    [marker],
  );
  return (r.rowCount ?? 0) > 0;
}
export const finish = (marker: string) =>
  pool.query(
    `INSERT INTO neon_recalc_markers (name) VALUES ($1) ON CONFLICT (name) DO NOTHING`,
    [`${marker}:done`],
  );
export const release = (marker: string) =>
  pool
    .query(`DELETE FROM neon_recalc_markers WHERE name = $1`, [marker])
    .catch(() => null);

async function exportHour(
  hourStart: number,
): Promise<{ commit: string; rows: Record<string, number> }> {
  const { day, hour } = dubaiLabel(hourStart);
  const dir = `${PREFIX}/${day}/${hour}`;
  const files: { path: string; content: Buffer }[] = [];
  const tables: Record<string, unknown> = {};
  const rows: Record<string, number> = {};
  for (const table of TABLES) {
    // Bybit minutes rebuilt next day from Bybit's archive go to cab-live/bybit-archive (they are not there yet).
    // Large orders that ended (written next day for the day before) go to cab-live/large-orders.
    const extra =
      table === "stealth_live_book_minutes"
        ? ` AND COALESCE(extra->>'via', '') NOT IN ('bybit-archive', 'coinglass-llo-ended')`
        : "";
    const r = await exportRange(table, hourStart, hourStart + HOUR, extra);
    rows[table] = r.rows;
    tables[table] = {
      rows: r.rows,
      sql: r.sql,
      file: r.content ? `${table}.jsonl.gz` : null,
    };
    if (r.content)
      files.push({ path: `${dir}/${table}.jsonl.gz`, content: r.content });
  }
  const manifest = {
    bot: "cab",
    dubaiDay: day,
    dubaiHour: hour,
    windowUtc: [
      new Date(hourStart).toISOString(),
      new Date(hourStart + HOUR).toISOString(),
    ],
    exportedAt: new Date().toISOString(),
    note: "by_ex field order: n, buy_usd, sell_usd, max_trade_usd, big_buy_n, big_buy_usd, big_sell_n, big_sell_usd, close",
    tables,
  };
  files.push({
    path: `${dir}/manifest.json`,
    content: Buffer.from(JSON.stringify(manifest, null, 2)),
  });
  const commit = await pushFiles(
    files,
    `cab-live ${day} ${hour}:00 Dubai: ${Object.values(rows).reduce((a, b) => a + b, 0)} rows`,
  );
  return { commit, rows };
}

/**
 * Rows of one UTC day written the next day: Bybit book minutes from Bybit's own archive (archive-bybit.ts, after
 * 06:20 UTC) → cab-live/bybit-archive/<day>.jsonl.gz; large orders that ended (stealth-live/llo.ts, after its
 * `llo_day:<day>:done` marker) → cab-live/large-orders/<day>.jsonl.gz.
 */
async function exportNextDay(
  dayStartUtc: number,
  via: "bybit-archive" | "coinglass-llo-ended",
  folder: string,
): Promise<{ commit: string | null; rows: number }> {
  const label = new Date(dayStartUtc).toISOString().slice(0, 10);
  const gz = gzipCollector();
  let rows = 0;
  // Owner 2026-12-24: one hour of the book table per query (~75k rows, every jsonb read for the «via» filter) can pass
  // the 20 s DB timeout; 10-minute windows keep each query small.
  const STEP = 10 * 60_000;
  for (let h = dayStartUtc; h < dayStartUtc + DAY; h += STEP) {
    const res = await pool.query(
      `SELECT * FROM stealth_live_book_minutes
        WHERE minute_at >= $1 AND minute_at < $2 AND extra->>'via' = $3
        ORDER BY minute_at, coin, market, ex`,
      [new Date(h), new Date(h + STEP), via],
    );
    if (res.rows.length === 0) continue;
    let chunk = "";
    for (const r of res.rows as Record<string, unknown>[]) chunk += line(r);
    rows += res.rows.length;
    await gz.write(chunk);
  }
  const content = await gz.end();
  if (rows === 0) return { commit: null, rows };
  const commit = await pushFiles(
    [{ path: `${PREFIX}/${folder}/${label}.jsonl.gz`, content }],
    `cab-live ${folder} ${label} UTC: ${rows} rows`,
  );
  return { commit, rows };
}

let running = false;

export async function runLiveArchive(now = Date.now()): Promise<void> {
  if (running) return;
  if (
    process.env.REPLIT_DEPLOYMENT !== "1" &&
    process.env.NODE_ENV !== "production"
  )
    return;
  if (!(await archiveToken())) {
    logger.warn(
      "Live archive: no GitHub access (Replit GitHub connection / token) — skipped",
    );
    return;
  }
  running = true;
  try {
    await pool.query(
      `CREATE TABLE IF NOT EXISTS neon_recalc_markers (name text PRIMARY KEY, applied_at timestamptz NOT NULL DEFAULT now())`,
    );
    const lastReady = Math.floor((now - READY_AFTER_MS) / HOUR) * HOUR;
    let done = 0;
    for (
      let h = lastReady - (BACK_HOURS - 1) * HOUR;
      h <= lastReady && done < CATCHUP_HOURS;
      h += HOUR
    ) {
      const marker = `live_archive:hour:${new Date(h).toISOString()}`;
      if (!(await claim(marker))) continue;
      done++;
      const t0 = Date.now();
      try {
        const r = await exportHour(h);
        await finish(marker);
        logger.info(
          { hourUtc: new Date(h).toISOString(), ...r, ms: Date.now() - t0 },
          "Live archive: hour pushed to GitHub",
        );
      } catch (err) {
        await release(marker);
        logger.error(
          { err, hourUtc: new Date(h).toISOString() },
          "Live archive: hour failed (will retry)",
        );
        return;
      }
    }
    // Bybit's archive of UTC day D is written after 06:20 UTC of D+1; export D from 12:00 UTC of D+1 (last 2 days).
    // Large orders of D: once llo.ts marked the day done (from 01:00 UTC of D+1, one coin a minute).
    const todayUtc = Math.floor(now / DAY) * DAY;
    // Owner 2026-12-25: up to 5 days back, so a Bybit day rebuilt late (its rows are kept 7 days) is still exported.
    for (const d of [
      todayUtc - 5 * DAY,
      todayUtc - 4 * DAY,
      todayUtc - 3 * DAY,
      todayUtc - 2 * DAY,
      todayUtc - DAY,
    ]) {
      const label = new Date(d).toISOString().slice(0, 10);
      const jobs: {
        via: "bybit-archive" | "coinglass-llo-ended";
        folder: string;
        ready: boolean;
      }[] = [
        {
          via: "bybit-archive",
          folder: "bybit-archive",
          ready:
            ((
              await pool.query(
                `SELECT 1 FROM neon_recalc_markers WHERE name = $1`,
                [`bybit_archive_night:${label}:done`],
              )
            ).rowCount ?? 0) > 0,
        },
        {
          via: "coinglass-llo-ended",
          folder: "large-orders",
          ready:
            ((
              await pool.query(
                `SELECT 1 FROM neon_recalc_markers WHERE name = $1`,
                [`llo_day:${label}:done`],
              )
            ).rowCount ?? 0) > 0,
        },
      ];
      for (const job of jobs) {
        if (!job.ready) continue;
        // Owner 2026-12-25: «v2» — the 23.12 Bybit file was marked done with 0 rows (the night archive had failed);
        // an empty Bybit day is now retried on the next run instead of being closed.
        const marker =
          job.folder === "bybit-archive"
            ? `live_archive:bybit-archive-v2:${label}`
            : `live_archive:${job.folder}:${label}`;
        if (!(await claim(marker))) continue;
        try {
          const r = await exportNextDay(d, job.via, job.folder);
          if (job.via === "bybit-archive" && r.rows === 0) {
            await release(marker);
            continue;
          }
          await finish(marker);
          logger.info(
            { dayUtc: label, folder: job.folder, ...r },
            "Live archive: next-day rows pushed",
          );
        } catch (err) {
          await release(marker);
          logger.error(
            { err, folder: job.folder },
            "Live archive: next-day rows failed (will retry)",
          );
        }
      }
    }
  } finally {
    running = false;
  }
}
