/**
 * Stealth live: nightly free Bybit archive (owner 2026-12-20). Bybit refuses the US server live, but its public
 * archives download fine (Replit already fetched them on 19.12): the full order book (200 levels, snapshot + every
 * 100 ms delta) and every trade, per coin and UTC day, available the next day.
 *
 * Every night (06:20 UTC) the previous UTC day is processed for each coin that had a Stealth live signal (any layer,
 * failed ones too) whose ±24 h window touches that day: the book is replayed delta by delta and, per minute, the same
 * book metrics are written as for the live exchanges (ex = 'bybit', via = 'bybit-archive') — with large orders
 * placed / filled / cancelled seen at every delta, «filled» = a Bybit trade at or through the price in that minute.
 * Futures: orderbook/linear + trading/; spot: orderbook/spot (+ spot trades when the file exists). A missing file is
 * recorded as missing, never guessed. Files are streamed from disk and deleted after use; at most 4 GB a night.
 * The work yields to the event loop every few thousand lines, so signals are never held up.
 */
import { createReadStream, createWriteStream, promises as fs } from "node:fs";
import { createGunzip, createInflateRaw } from "node:zlib";
import { Readable } from "node:stream";
import { pipeline } from "node:stream/promises";
import os from "node:os";
import path from "node:path";
import { db } from "@workspace/db";
import { sql } from "drizzle-orm";
import { logger } from "../logger.js";
import {
  sourceMetrics,
  bigLevelUsd,
  type SourceBook,
} from "../book/metrics.js";
import { writeBookRows, type BookRow } from "./store.js";

const MIN = 60_000;
const DAY = 86_400_000;
const NIGHT_BYTES_MAX = 4 * 1024 ** 3;
type Rows = { rows: Record<string, unknown>[] };

export const archiveStatus = {
  lastRun: null as number | null,
  day: null as string | null,
  coins: 0,
  files: 0,
  missing: [] as string[],
  bytes: 0,
  rows: 0,
  stoppedByCap: false,
  lastWriteMs: null as number | null,
  error: null as string | null,
};

export async function download(
  url: string,
  to: string,
): Promise<number | null> {
  const res = await fetch(url, { signal: AbortSignal.timeout(10 * 60_000) });
  if (res.status === 404 || res.status === 403) return null;
  if (!res.ok || !res.body) throw new Error(`HTTP ${res.status} ${url}`);
  await pipeline(
    Readable.fromWeb(
      res.body as unknown as import("node:stream/web").ReadableStream,
    ),
    createWriteStream(to),
  );
  return (await fs.stat(to)).size;
}

/** Stream of the single entry of a zip file (local header + raw deflate; Bybit writes one file per zip). */
async function zipEntryStream(file: string): Promise<NodeJS.ReadableStream> {
  const fh = await fs.open(file, "r");
  const head = Buffer.alloc(30);
  await fh.read(head, 0, 30, 0);
  await fh.close();
  if (head.readUInt32LE(0) !== 0x04034b50) throw new Error("not a zip file");
  const method = head.readUInt16LE(8);
  const start = 30 + head.readUInt16LE(26) + head.readUInt16LE(28);
  const raw = createReadStream(file, { start });
  if (method === 0) return raw;
  if (method !== 8) throw new Error(`zip method ${method} not supported`);
  return raw.pipe(createInflateRaw());
}

async function* lines(stream: NodeJS.ReadableStream): AsyncGenerator<string> {
  let rest = "";
  for await (const chunk of stream as AsyncIterable<Buffer>) {
    const parts = (rest + chunk.toString("utf8")).split("\n");
    rest = parts.pop() ?? "";
    for (const p of parts) yield p;
    await new Promise((r) => setImmediate(r));
  }
  if (rest) yield rest;
}

/** Per-minute high / low of Bybit trades (prices) from a trades csv(.gz); columns found from the header. */
export async function tradeRanges(
  file: string | null,
): Promise<Map<number, { h: number; l: number }>> {
  const out = new Map<number, { h: number; l: number }>();
  if (!file) return out;
  let ti = -1;
  let pi = -1;
  let tsMs = false;
  for await (const line of lines(createReadStream(file).pipe(createGunzip()))) {
    const c = line.trim().split(",");
    if (ti < 0) {
      ti = c.indexOf("timestamp");
      pi = c.indexOf("price");
      if (ti < 0 || pi < 0)
        throw new Error(`trades header not recognised: ${line.slice(0, 80)}`);
      continue;
    }
    let t = Number(c[ti]);
    const p = Number(c[pi]);
    if (!(t > 0) || !(p > 0)) continue;
    if (!tsMs) tsMs = t > 1e12;
    if (!tsMs) t *= 1000;
    const m = Math.floor(t / MIN);
    const r = out.get(m);
    if (r) {
      if (p > r.h) r.h = p;
      if (p < r.l) r.l = p;
    } else out.set(m, { h: p, l: p });
  }
  return out;
}

type Ev = [string, number, number, number];

/**
 * Replays one Bybit order book day file into minute rows (book metrics at each minute's end plus the large-order
 * events seen during the minute).
 */
export async function replayBybitDay(
  coin: string,
  market: "fut" | "spot",
  bookZip: string,
  trades: Map<number, { h: number; l: number }>,
  bigUsdFor: (mid: number) => number,
): Promise<BookRow[]> {
  const bids = new Map<number, number>();
  const asks = new Map<number, number>();
  const rows: BookRow[] = [];
  let curMin = -1;
  let mid = 0;
  let bigUsd = Infinity;
  let ev = {
    placed: [] as Ev[],
    filled: [] as Ev[],
    cancelled: [] as Ev[],
    flash: 0,
    updates: 0,
  };
  const born = new Map<string, number>();
  let lastTs = 0;
  const closeMinute = (m: number) => {
    const book: SourceBook = {
      ex: "bybit",
      market,
      kind: "levels",
      via: "live",
      at: m * MIN + MIN - 1,
      bids: [...bids],
      asks: [...asks],
    };
    // Mid and large-order size for the next minute come from this minute's end.
    const bb = Math.max(0, ...bids.keys());
    let ba = Infinity;
    for (const p of asks.keys()) if (p < ba) ba = p;
    if (bb > 0 && ba < Infinity && ba > bb) mid = (bb + ba) / 2;
    const big = mid > 0 ? bigUsdFor(mid) : Infinity;
    const sm = sourceMetrics(book, big === Infinity ? 5_000 : big);
    rows.push({
      coin,
      market,
      ex: "bybit",
      mid: sm.mid,
      spreadBps: sm.spreadBps,
      bands: {
        bids: sm.bids,
        asks: sm.asks,
        reach: [sm.reachBidPct, sm.reachAskPct],
        lv: sm.levels,
        kind: sm.kind,
      },
      orders: {
        bigUsd: Math.round(big === Infinity ? 0 : big),
        bigBid: sm.bigBid,
        bigAsk: sm.bigAsk,
        ladder: [sm.ladderBid, sm.ladderAsk],
        wallAsk: sm.wallAsk,
        wallBid: sm.wallBid,
        placed: ev.placed.slice(0, 50),
        filled: ev.filled.slice(0, 50),
        cancelled: ev.cancelled.slice(0, 50),
        flash: ev.flash,
        updates: ev.updates,
        split: "every delta (archive)",
      },
      extra: { at: book.at, via: "bybit-archive" },
      minuteMs: m * MIN,
    });
    bigUsd = big;
    ev = { placed: [], filled: [], cancelled: [], flash: 0, updates: 0 };
  };
  const apply = (
    side: "bid" | "ask",
    map: Map<number, number>,
    levels: unknown,
    ts: number,
    isSnapshot: boolean,
  ) => {
    if (!Array.isArray(levels)) return;
    const m = Math.floor(ts / MIN);
    const rg = trades.get(m) ?? null;
    for (const l of levels as [string, string][]) {
      const p = Number(l[0]);
      const q = Number(l[1]);
      if (!(p > 0)) continue;
      const oldU = (map.get(p) ?? 0) * p;
      if (q > 0) map.set(p, q);
      else map.delete(p);
      if (isSnapshot || !(mid > 0) || Math.abs(p - mid) / mid > 0.05) continue;
      const newU = q * p;
      const k = `${side}|${p}`;
      const dist = Math.round((Math.abs(p - mid) / mid) * 10000) / 100;
      if (newU >= bigUsd && oldU < bigUsd) {
        ev.placed.push([side, p, Math.round(newU), dist]);
        born.set(k, ts);
      } else if (oldU >= bigUsd && newU < oldU * 0.5) {
        const hit = rg != null && (side === "bid" ? rg.l <= p : rg.h >= p);
        const e: Ev = [side, p, Math.round(oldU - newU), dist];
        (hit ? ev.filled : ev.cancelled).push(e);
        const b = born.get(k);
        if (!hit && b != null && ts - b < MIN) ev.flash++;
        born.delete(k);
      }
    }
  };
  let n = 0;
  for await (const line of lines(await zipEntryStream(bookZip))) {
    if (!line || line[0] !== "{") continue;
    let j: { type?: string; ts?: number; data?: { b?: unknown; a?: unknown } };
    try {
      j = JSON.parse(line) as typeof j;
    } catch {
      continue;
    }
    const ts = Number(j.ts);
    if (!(ts > 0) || !j.data) continue;
    const m = Math.floor(ts / MIN);
    if (curMin < 0) curMin = m;
    while (m > curMin) {
      closeMinute(curMin);
      curMin++;
    }
    const snap = j.type === "snapshot";
    if (snap) {
      bids.clear();
      asks.clear();
    }
    apply("bid", bids, j.data.b, ts, snap);
    apply("ask", asks, j.data.a, ts, snap);
    ev.updates++;
    lastTs = ts;
    if (++n % 5000 === 0) await new Promise((r) => setImmediate(r));
  }
  if (curMin >= 0 && lastTs > 0) closeMinute(curMin);
  return rows;
}

const dayStr = (ms: number) => new Date(ms).toISOString().slice(0, 10);

/** Previous UTC day for coins with a signal window touching it. */
export async function runBybitArchiveNight(
  now = Date.now(),
  dayOverride?: number,
): Promise<void> {
  const dayStart = dayOverride ?? Math.floor(now / DAY) * DAY - DAY;
  const day = dayStr(dayStart);
  if (dayOverride != null) {
    const done = (await db.execute(
      sql`SELECT 1 FROM neon_recalc_markers WHERE name = ${`bybit_archive_night:${day}:done`}`,
    )) as unknown as Rows;
    if (done.rows.length) return;
  }
  Object.assign(archiveStatus, {
    lastRun: now,
    day,
    coins: 0,
    files: 0,
    missing: [],
    bytes: 0,
    rows: 0,
    stoppedByCap: false,
    error: null,
  });
  // Owner 2026-12-25: the one query with per-coin subqueries over the minutes table timed out (24.12 06:22 UTC, the
  // 23.12 archive was lost). Coins, caps and minute turnover now come from three small queries; impulse coins first,
  // so the size cap never drops them.
  const from = new Date(dayStart - DAY).toISOString();
  const to = new Date(dayStart + 2 * DAY).toISOString();
  const imp = (await db.execute(sql`
    SELECT DISTINCT split_part(name, ':', 2) AS coin FROM neon_recalc_markers
     WHERE name LIKE 'impulse:%'
       AND split_part(name, ':', 3) >= ${new Date(dayStart).toISOString().slice(0, 10)}
       AND split_part(name, ':', 3) <  ${new Date(dayStart + 2 * DAY).toISOString().slice(0, 10)}`)) as unknown as Rows;
  const sigCoins = (await db.execute(sql`
    SELECT DISTINCT coin FROM stealth_live_signals
     WHERE minute_at >= ${from}::timestamptz AND minute_at < ${to}::timestamptz`)) as unknown as Rows;
  const caps = (await db.execute(sql`
    SELECT DISTINCT ON (coin) coin, mcap_usd FROM stealth_live_minutes
     WHERE minute_at >= now() - interval '15 minutes' AND mcap_usd IS NOT NULL
     ORDER BY coin, minute_at DESC`)) as unknown as Rows;
  const med = (await db.execute(sql`
    SELECT DISTINCT ON (coin) coin, direct_minute_median FROM stealth_live_daily
     WHERE direct_minute_median IS NOT NULL AND day >= ${new Date(dayStart - 7 * DAY).toISOString().slice(0, 10)}
     ORDER BY coin, day DESC`)) as unknown as Rows;
  const capOf = new Map(
    caps.rows.map((r) => [String(r.coin), Number(r.mcap_usd)]),
  );
  const medOf = new Map(
    med.rows.map((r) => [String(r.coin), Number(r.direct_minute_median)]),
  );
  const order = [
    ...new Set([
      ...imp.rows.map((r) => String(r.coin)),
      ...sigCoins.rows.map((r) => String(r.coin)),
    ]),
  ].filter(Boolean);
  const sig = {
    rows: order.map((coin) => ({
      coin,
      mcap: capOf.get(coin) ?? null,
      minute_usd: medOf.get(coin) ?? null,
    })),
  };
  logger.info(
    { day, coins: order.length, impulseCoins: imp.rows.length },
    "bybit archive: night run started",
  );
  const tmp = await fs.mkdtemp(path.join(os.tmpdir(), "bybit-archive-"));
  try {
    for (const r of sig.rows) {
      const coin = String(r.coin);
      const sym = `${coin}USDT`;
      const mcap = Number(r.mcap) > 0 ? Number(r.mcap) : null;
      const minuteUsd = Number(r.minute_usd) > 0 ? Number(r.minute_usd) : null;
      archiveStatus.coins++;
      for (const market of ["fut", "spot"] as const) {
        if (archiveStatus.bytes > NIGHT_BYTES_MAX) {
          archiveStatus.stoppedByCap = true;
          await db.execute(
            sql`INSERT INTO neon_recalc_markers (name) VALUES (${`bybit_archive_night:${day}:done`}) ON CONFLICT (name) DO NOTHING`,
          );
          return;
        }
        const bookUrls =
          market === "fut"
            ? [
                `https://quote-saver.bycsi.com/orderbook/linear/${sym}/${day}_${sym}_ob200.data.zip`,
                `https://quote-saver.bycsi.com/orderbook/linear/${sym}/${day}_${sym}_ob500.data.zip`,
              ]
            : [
                `https://quote-saver.bycsi.com/orderbook/spot/${sym}/${day}_${sym}_ob200.data.zip`,
              ];
        const tradeUrl =
          market === "fut"
            ? `https://public.bybit.com/trading/${sym}/${sym}${day}.csv.gz`
            : `https://public.bybit.com/spot/${sym}/${sym}_${day}.csv.gz`;
        const bookFile = path.join(tmp, `${sym}-${market}-book.zip`);
        const tradeFile = path.join(tmp, `${sym}-${market}-trades.csv.gz`);
        try {
          let size: number | null = null;
          for (const u of bookUrls) {
            size = await download(u, bookFile);
            if (size != null) break;
          }
          if (size == null) {
            archiveStatus.missing.push(`${coin} ${market} book`);
            continue;
          }
          archiveStatus.bytes += size;
          archiveStatus.files++;
          const tSize = await download(tradeUrl, tradeFile).catch(() => null);
          if (tSize == null)
            archiveStatus.missing.push(`${coin} ${market} trades`);
          else {
            archiveStatus.bytes += tSize;
            archiveStatus.files++;
          }
          const ranges = await tradeRanges(tSize == null ? null : tradeFile);
          const rows = await replayBybitDay(
            coin,
            market,
            bookFile,
            ranges,
            () => bigLevelUsd(mcap, minuteUsd),
          );
          // Owner 2026-12-26: 26.12 the archive wrote ~1 100 rows/min next to the live books (~1 600/min) and the shared
          // database fell into read timeouts (pattern_decision_snapshots, scheduler lease) — the bot grew to 877 MB and the
          // machine restarted it. The archive is a backfill with no hurry: after each 300-row batch it waits 45 s (≈ 400 rows/min,
          // a day in ~6–8 h) or 3× the write time if longer, and 60 s after a write ≥ 5 s — slower still when the database is slow.
          for (let i = 0; i < rows.length; i += 300) {
            const part = rows.slice(i, i + 300);
            const t0 = Date.now();
            await writeBookRows(part[0]!.minuteMs ?? dayStart, part);
            const ms = Date.now() - t0;
            archiveStatus.lastWriteMs = ms;
            await new Promise((r) =>
              setTimeout(
                r,
                ms >= 5_000
                  ? Math.max(60_000, ms * 3)
                  : Math.max(45_000, ms * 3),
              ),
            );
          }
          archiveStatus.rows += rows.length;
        } catch (err) {
          archiveStatus.error =
            `${coin} ${market}: ${err instanceof Error ? err.message : String(err)}`.slice(
              0,
              300,
            );
          logger.warn({ err, coin, market, day }, "bybit archive failed");
        } finally {
          await fs.rm(bookFile, { force: true });
          await fs.rm(tradeFile, { force: true });
        }
      }
    }
    logger.info(
      {
        day,
        coins: archiveStatus.coins,
        files: archiveStatus.files,
        rows: archiveStatus.rows,
        bytes: archiveStatus.bytes,
        missing: archiveStatus.missing.length,
      },
      "bybit archive: night run done",
    );
    // Owner 2026-12-25: the day is exported to GitHub only after this marker (no half-built day).
    await db.execute(
      sql`INSERT INTO neon_recalc_markers (name) VALUES (${`bybit_archive_night:${day}:done`}) ON CONFLICT (name) DO NOTHING`,
    );
  } finally {
    await fs.rm(tmp, { recursive: true, force: true });
  }
}
