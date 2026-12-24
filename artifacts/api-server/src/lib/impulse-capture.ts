/**
 * Owner 2026-12-24: data of every impulse that our own minute recording cannot hold for all coins, pulled while
 * CoinGlass still serves it, and pushed to GitHub (branch data-live):
 *   cab-live/impulses/<COIN>_<detected UTC>/<file>.jsonl.gz + summary.json
 * Impulses are marked by the recorder (stealth-live/impulse.ts). A mark is captured 2 h after detection (the move and
 * its first pullback are inside), at the latest 36 h after. Window: 48 h before the low of the move → 2 h after
 * detection. Files (same shapes as src/recover-coin.ts):
 *   cg_fut_taker_1m, cg_spot_taker_1m, cg_liq_1m, cg_oi_1m — CoinGlass aggregated, every exchange it covers, 1 min
 *   binance_book_fut / _spot — Binance book each minute (CoinGlass heatmap), ±10 % of the mid (CoinGlass keeps ≤ 3 days)
 *   bybit_bands_fut — Bybit bid / ask USD within ±1/2/5 % (CoinGlass gives the last 1000 minutes only)
 *   llo — large orders of Bybit and Binance (fut, spot) that ended in the window
 * Our own minute trades (all our exchanges) and order books are already in the hourly export; the full Bybit book and
 * trades come from Bybit's archive the next day (archive-bybit.ts takes these coins too).
 * One impulse per run (every 5 min, beside the live archive); a failed capture is retried on the next run.
 */
import { pool } from "@workspace/db";
import { logger } from "./logger.js";
import { cgTimedFetch } from "./cg_latency.js";
import { getNextCgKey } from "./coinglass_keys.js";
import { applyCgAlias } from "./cg-symbol-alias.js";
import { getAggFuturesTakerExchanges } from "./coinglass_taker.js";
import { getAllFuturesExchanges, getAllSpotExchanges } from "./coinglass-exchanges.js";
import { binanceHeatmapRange, bybitBands } from "./book/coinglass-books.js";
import { lloEnded } from "./book/coinglass-llo.js";
import { archiveToken } from "./data-archive.js";
import { claim, finish, gzipCollector, line, pushFiles, release } from "./live-archive.js";

const MIN = 60_000;
const HOUR = 3_600_000;
const BEFORE = 48 * HOUR;
const AFTER = 2 * HOUR;
const MAX_AGE = 36 * HOUR;

export const impulseCaptureStatus = { lastRun: 0, last: null as string | null, captured: 0, failed: 0, lastError: null as string | null };

type Row = Record<string, unknown>;
const tms = (v: unknown) => {
  const x = Number(v);
  return x < 1e12 ? x * 1000 : x;
};

async function cg(p: string, params: Record<string, string>, failed: string[]): Promise<Row[] | null> {
  const key = getNextCgKey();
  if (!key) return null;
  const url = new URL("https://open-api-v4.coinglass.com" + p);
  for (const [k, v] of Object.entries(params)) url.searchParams.set(k, v);
  const res = await cgTimedFetch(url.toString(), { headers: { "CG-API-KEY": key, Accept: "application/json" }, signal: AbortSignal.timeout(30_000) }, { priority: "low", endpoint: `impulse${p}` });
  const j = (await res.json().catch(() => ({}))) as { code?: string; msg?: string; data?: unknown };
  if (j.code !== "0" || !Array.isArray(j.data)) {
    failed.push(`${p}: ${res.status} ${j.code ?? ""} ${j.msg ?? ""}`.trim());
    return null;
  }
  return j.data as Row[];
}

async function gzRows(rows: unknown[]): Promise<Buffer> {
  const gz = gzipCollector();
  for (let i = 0; i < rows.length; i += 500) await gz.write(rows.slice(i, i + 500).map((r) => line(r as Row)).join(""));
  return gz.end();
}

async function capture(coin: string, detectedAt: number, lowAt: number, pct: number): Promise<{ commit: string; files: Record<string, number>; failed: string[] }> {
  const from = lowAt - BEFORE;
  const to = detectedAt + AFTER;
  const inWin = (t: number) => t >= from && t < to;
  const failed: string[] = [];
  const files: Record<string, number> = {};
  const out: { path: string; content: Buffer }[] = [];
  const folder = `cab-live/impulses/${coin}_${new Date(detectedAt).toISOString().slice(0, 16).replace(":", "")}`;
  const add = async (name: string, rows: unknown[]) => {
    files[name] = rows.length;
    if (rows.length) out.push({ path: `${folder}/${name}.jsonl.gz`, content: await gzRows(rows) });
  };

  const sym = applyCgAlias(coin).toUpperCase();
  for (const [name, p, extra] of [
    ["cg_fut_taker_1m", "/api/futures/aggregated-taker-buy-sell-volume/history", { exchange_list: getAggFuturesTakerExchanges() }],
    ["cg_spot_taker_1m", "/api/spot/aggregated-taker-buy-sell-volume/history", { exchange_list: getAllSpotExchanges() }],
    ["cg_liq_1m", "/api/futures/liquidation/aggregated-history", { exchange_list: getAllFuturesExchanges() }],
    ["cg_oi_1m", "/api/futures/open-interest/aggregated-history", {}],
  ] as const) {
    const seen = new Map<number, Row>();
    for (let s = from; s < to; s += 1000 * MIN) {
      const e = Math.min(to, s + 1000 * MIN);
      const rows = await cg(p, { symbol: sym, interval: "1m", start_time: String(s), end_time: String(e), limit: "1000", ...extra }, failed).catch((err) => {
        failed.push(`${name}: ${err instanceof Error ? err.message : String(err)}`);
        return null;
      });
      for (const r of rows ?? []) if (inWin(tms(r.time))) seen.set(tms(r.time), r);
    }
    await add(name, [...seen.values()].sort((a, b) => tms(a.time) - tms(b.time)));
  }

  const minutesBack = Math.ceil((Date.now() - from) / MIN) + 5;
  for (const market of ["fut", "spot"] as const) {
    try {
      const books = (await binanceHeatmapRange(coin, market, minutesBack)).filter((b) => inWin(b.at));
      await add(
        `binance_book_${market}`,
        books.map((b) => {
          // Heatmap levels are not sorted best-first: the best bid is the highest, the best ask the lowest.
          const bb = Math.max(0, ...(b.bids ?? []).map((l) => l[0]));
          const ba = Math.min(Infinity, ...(b.asks ?? []).map((l) => l[0]));
          const mid = bb > 0 && ba < Infinity ? (bb + ba) / 2 : bb || (ba < Infinity ? ba : 0);
          const near = (l: [number, number][] | undefined) => (l ?? []).filter(([px]) => mid > 0 && Math.abs(px / mid - 1) <= 0.1);
          return { t: b.at, mid, bids: near(b.bids as [number, number][]), asks: near(b.asks as [number, number][]) };
        }),
      );
      if (minutesBack > 3 * 1440) failed.push(`binance_book_${market}: CoinGlass keeps ≤ 3 days — window start not covered`);
    } catch (e) {
      failed.push(`binance_book_${market}: ${e instanceof Error ? e.message : String(e)}`);
    }
  }
  try {
    const bands = (await bybitBands(coin, "fut", Math.min(1000, minutesBack))) ?? [];
    await add("bybit_bands_fut", bands.filter((b) => inWin(b.at)).map((b) => ({ t: b.at, bids: b.bandBids, asks: b.bandAsks })));
    if (minutesBack > 1000) failed.push("bybit_bands_fut: CoinGlass gives the last 1000 minutes only — earlier part of the window not covered");
  } catch (e) {
    failed.push(`bybit_bands_fut: ${e instanceof Error ? e.message : String(e)}`);
  }

  const llo: unknown[] = [];
  for (const exchange of ["Bybit", "Binance"] as const) {
    for (const market of ["fut", "spot"] as const) {
      const ended = await lloEnded(coin, market, exchange, from, to).catch(() => null);
      llo.push({ exchange, market, ended: ended?.orders ?? null, failedPages: ended?.failed ?? null });
    }
  }
  await add("llo", llo);

  const summary = {
    coin,
    pct,
    detectedUtc: new Date(detectedAt).toISOString(),
    lowUtc: new Date(lowAt).toISOString(),
    windowUtc: [new Date(from).toISOString(), new Date(to).toISOString()],
    capturedUtc: new Date().toISOString(),
    files,
    failed,
    note: "Our own minute trades / books of this window: cab-live/<Dubai day>/<hour>/; full Bybit book and trades: cab-live/bybit-archive/<UTC day>.",
  };
  out.push({ path: `${folder}/summary.json`, content: Buffer.from(JSON.stringify(summary, null, 2)) });
  const commit = await pushFiles(out, `cab-live impulse ${coin} +${pct}% ${summary.detectedUtc}`);
  return { commit, files, failed };
}

let running = false;

export async function runImpulseCapture(now = Date.now()): Promise<void> {
  if (running) return;
  if (process.env.REPLIT_DEPLOYMENT !== "1" && process.env.NODE_ENV !== "production") return;
  if (!(await archiveToken())) return;
  running = true;
  impulseCaptureStatus.lastRun = now;
  try {
    const marks = await pool.query(
      `SELECT name FROM neon_recalc_markers
        WHERE name LIKE 'impulse:%' AND applied_at > now() - interval '40 hours'
        ORDER BY applied_at ASC LIMIT 200`,
    );
    for (const { name } of marks.rows as { name: string }[]) {
      // name = impulse:COIN:<iso>:<iso>:<pct>; ISO strings hold «:» too, so it is parsed by pattern.
      const m = /^impulse:([^:]+):(\d{4}-\d\d-\d\dT\d\d:\d\d:\d\d\.\d{3}Z):(\d{4}-\d\d-\d\dT\d\d:\d\d:\d\d\.\d{3}Z):([\d.]+)$/.exec(name);
      if (!m) continue;
      const detectedAt = Date.parse(m[2]!);
      if (now < detectedAt + AFTER || now > detectedAt + MAX_AGE) continue;
      const marker = `capture:${name}`;
      if (!(await claim(marker))) continue;
      try {
        const r = await capture(m[1]!, detectedAt, Date.parse(m[3]!), Number(m[4]));
        await finish(marker);
        impulseCaptureStatus.captured++;
        impulseCaptureStatus.last = name;
        logger.info({ impulse: name, commit: r.commit, files: r.files, failed: r.failed }, "Impulse capture: pushed to GitHub");
      } catch (err) {
        await release(marker);
        impulseCaptureStatus.failed++;
        impulseCaptureStatus.lastError = err instanceof Error ? err.message : String(err);
        logger.error({ err, impulse: name }, "Impulse capture failed (will retry)");
      }
      return; // one impulse per run
    }
  } finally {
    running = false;
  }
}
