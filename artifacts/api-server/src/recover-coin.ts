/**
 * One-off recovery of a coin's minute data for a window the recorder missed (owner 2026-12-23: TOWNS impulse
 * 01:03–01:47 Dubai fell into the hours when the recorder stalled). Run by hand in Replit, never by the bot:
 *   ../../node_modules/.pnpm/node_modules/.bin/tsx src/recover-coin.ts TOWNS 2026-12-23T00:00 2026-12-23T04:00
 * Times are Dubai (UTC+4). No database reads or writes. Output: /tmp/recover-<COIN>-<from>/ (JSON lines):
 *   cg_fut_taker_1m, cg_spot_taker_1m, cg_liq_1m, cg_oi_1m   CoinGlass aggregated, every exchange it covers, 1 min
 *   binance_book_fut / _spot                                 Binance full book each minute (CoinGlass heatmap), ±10%
 *   bybit_bands_fut                                          Bybit bid / ask USD within ±1/2/5 % each minute
 *   bybit_book_fut / _spot                                   Bybit full book replayed from Bybit's own archive
 *   bybit_trades_fut / _spot                                 every Bybit trade (time, side, price, qty, usd)
 *   klines_<ex>_<market>                                     1-minute turnover (USD) and close of every other exchange
 *   llo                                                      large orders (Bybit, Binance; fut, spot) that ended in the
 *                                                            window, and those open now
 *   summary.json                                             rows per file, what failed
 * Bybit's archive of a UTC day appears ~06:20 UTC of the next day.
 */
import { promises as fs, createReadStream } from "node:fs";
import { createGunzip } from "node:zlib";
import readline from "node:readline";
import os from "node:os";
import path from "node:path";
import { cgTimedFetch } from "./lib/cg_latency.js";
import { getNextCgKey } from "./lib/coinglass_keys.js";
import { applyCgAlias } from "./lib/cg-symbol-alias.js";
import { getAggFuturesTakerExchanges } from "./lib/coinglass_taker.js";
import { getAllFuturesExchanges, getAllSpotExchanges } from "./lib/coinglass-exchanges.js";
import { binanceHeatmapRange, bybitBands } from "./lib/book/coinglass-books.js";
import { lloEnded, lloOpen } from "./lib/book/coinglass-llo.js";
import { ADAPTERS, KLINES } from "./lib/stealth-live/exchanges.js";
import { download, replayBybitDay, tradeRanges } from "./lib/stealth-live/archive-bybit.js";
import { bigLevelUsd } from "./lib/book/metrics.js";

const [coinArg, fromArg, toArg] = process.argv.slice(2);
if (!coinArg || !fromArg || !toArg) {
  console.error("usage: recover-coin.ts COIN FROM TO (Dubai, e.g. 2026-12-23T00:00)");
  process.exit(1);
}
const COIN = coinArg.toUpperCase();
const FROM = Date.parse(`${fromArg}:00+04:00`);
const TO = Date.parse(`${toArg}:00+04:00`);
const MIN = 60_000;
const DAY = 86_400_000;
const dir = path.join(os.tmpdir(), `recover-${COIN}-${fromArg.replace(/[:]/g, "")}`);
await fs.mkdir(dir, { recursive: true });
const summary: Record<string, unknown> = { coin: COIN, fromUtc: new Date(FROM).toISOString(), toUtc: new Date(TO).toISOString(), files: {}, failed: [] as string[] };
const files = summary.files as Record<string, number>;
const failed = summary.failed as string[];
const inWin = (t: number) => t >= FROM && t < TO;
async function save(name: string, rows: unknown[]): Promise<void> {
  await fs.writeFile(path.join(dir, `${name}.jsonl`), rows.map((r) => JSON.stringify(r)).join("\n") + (rows.length ? "\n" : ""));
  files[name] = rows.length;
  console.log(name, rows.length);
}
const tms = (v: unknown) => {
  const x = Number(v);
  return x < 1e12 ? x * 1000 : x;
};

// ───────────────────────────── CoinGlass aggregated 1m
async function cg(p: string, params: Record<string, string>): Promise<Record<string, unknown>[] | null> {
  const key = getNextCgKey();
  if (!key) return null;
  const url = new URL("https://open-api-v4.coinglass.com" + p);
  for (const [k, v] of Object.entries(params)) url.searchParams.set(k, v);
  const res = await cgTimedFetch(url.toString(), { headers: { "CG-API-KEY": key, Accept: "application/json" }, signal: AbortSignal.timeout(30_000) }, { priority: "low", endpoint: `recover${p}` });
  const j = (await res.json()) as { code?: string; msg?: string; data?: unknown };
  if (j.code !== "0" || !Array.isArray(j.data)) {
    failed.push(`${p}: ${j.code} ${j.msg ?? ""}`);
    return null;
  }
  return j.data as Record<string, unknown>[];
}
const sym = applyCgAlias(COIN).toUpperCase();
const win = { symbol: sym, interval: "1m", start_time: String(FROM), end_time: String(TO), limit: "1000" };
for (const [name, p, extra] of [
  ["cg_fut_taker_1m", "/api/futures/aggregated-taker-buy-sell-volume/history", { exchange_list: getAggFuturesTakerExchanges() }],
  ["cg_spot_taker_1m", "/api/spot/aggregated-taker-buy-sell-volume/history", { exchange_list: getAllSpotExchanges() }],
  ["cg_liq_1m", "/api/futures/liquidation/aggregated-history", { exchange_list: getAllFuturesExchanges() }],
  ["cg_oi_1m", "/api/futures/open-interest/aggregated-history", {}],
] as const) {
  try {
    const rows = await cg(p, { ...win, ...extra });
    await save(name, (rows ?? []).filter((r) => inWin(tms(r.time))));
  } catch (e) {
    failed.push(`${name}: ${e instanceof Error ? e.message : String(e)}`);
  }
}

// ───────────────────────────── Binance full book (CoinGlass heatmap) and Bybit bands
const minutesBack = Math.ceil((Date.now() - FROM) / MIN) + 5;
for (const market of ["fut", "spot"] as const) {
  try {
    const books = (await binanceHeatmapRange(COIN, market, minutesBack)).filter((b) => inWin(b.at));
    await save(
      `binance_book_${market}`,
      books.map((b) => {
        // Heatmap levels are not sorted best-first: the best bid is the highest, the best ask the lowest.
        const bb = Math.max(0, ...(b.bids ?? []).map((l) => l[0]));
        const ba = Math.min(Infinity, ...(b.asks ?? []).map((l) => l[0]));
        const mid = bb > 0 && ba < Infinity ? (bb + ba) / 2 : bb || (ba < Infinity ? ba : 0);
        const near = (l: [number, number][] | undefined) => (l ?? []).filter(([p]) => mid > 0 && Math.abs(p / mid - 1) <= 0.1);
        return { t: b.at, mid, bids: near(b.bids as [number, number][]), asks: near(b.asks as [number, number][]) };
      }),
    );
  } catch (e) {
    failed.push(`binance_book_${market}: ${e instanceof Error ? e.message : String(e)}`);
  }
}
try {
  const bands = (await bybitBands(COIN, "fut", Math.min(1000, minutesBack))) ?? [];
  await save("bybit_bands_fut", bands.filter((b) => inWin(b.at)).map((b) => ({ t: b.at, bids: b.bandBids, asks: b.bandAsks })));
} catch (e) {
  failed.push(`bybit_bands_fut: ${e instanceof Error ? e.message : String(e)}`);
}

// ───────────────────────────── large orders (ended in the window, open now)
const llo: unknown[] = [];
for (const exchange of ["Bybit", "Binance"] as const) {
  for (const market of ["fut", "spot"] as const) {
    const ended = await lloEnded(COIN, market, exchange, FROM, TO).catch(() => null);
    const open = await lloOpen(COIN, market, exchange).catch(() => null);
    llo.push({ exchange, market, ended: ended?.orders ?? null, endedFailedPages: ended?.failed ?? null, openNow: open });
  }
}
await save("llo", llo);

// ───────────────────────────── 1-minute candles of every other exchange
const coins = new Set([COIN]);
for (const a of ADAPTERS) {
  const loader = KLINES[`${a.ex}|${a.market}`];
  if (!loader) continue;
  try {
    const insts = await a.discover(coins);
    for (const inst of insts) {
      const k = (await loader(inst)).filter((x) => inWin(x[0]));
      await save(`klines_${a.ex}_${a.market}`, k.map(([t, usd, c]) => ({ t, usd, c })));
    }
  } catch (e) {
    failed.push(`klines ${a.ex}/${a.market}: ${e instanceof Error ? e.message : String(e)}`);
  }
}

// ───────────────────────────── Bybit's own archive: every trade and the full book
const days = new Set<number>();
for (let t = Math.floor(FROM / DAY) * DAY; t < TO; t += DAY) days.add(t);
const tmp = await fs.mkdtemp(path.join(os.tmpdir(), "recover-bybit-"));
for (const dayStart of days) {
  const day = new Date(dayStart).toISOString().slice(0, 10);
  const s = `${COIN}USDT`;
  for (const market of ["fut", "spot"] as const) {
    const tradeUrl = market === "fut" ? `https://public.bybit.com/trading/${s}/${s}${day}.csv.gz` : `https://public.bybit.com/spot/${s}/${s}_${day}.csv.gz`;
    const bookUrls =
      market === "fut"
        ? [`https://quote-saver.bycsi.com/orderbook/linear/${s}/${day}_${s}_ob200.data.zip`, `https://quote-saver.bycsi.com/orderbook/linear/${s}/${day}_${s}_ob500.data.zip`]
        : [`https://quote-saver.bycsi.com/orderbook/spot/${s}/${day}_${s}_ob200.data.zip`];
    const tf = path.join(tmp, `${market}-trades.csv.gz`);
    const bf = path.join(tmp, `${market}-book.zip`);
    try {
      const tSize = await download(tradeUrl, tf);
      const trades: unknown[] = [];
      if (tSize == null) failed.push(`bybit trades ${market} ${day}: not published`);
      else {
        const rl = readline.createInterface({ input: createReadStream(tf).pipe(createGunzip()) });
        let head: string[] | null = null;
        for await (const lineText of rl) {
          const c = lineText.split(",");
          if (!head) {
            head = c.map((x) => x.trim().toLowerCase());
            continue;
          }
          const get = (k: string) => c[head!.indexOf(k)];
          const t = tms(Math.round(Number(get("timestamp")) * (Number(get("timestamp")) < 1e11 ? 1000 : 1)));
          if (!inWin(t)) continue;
          const price = Number(get("price"));
          const qty = Number(get("size") ?? get("volume"));
          const side = String(get("side") ?? "").toLowerCase();
          trades.push({ t, buy: side === "buy", price, qty, usd: Math.round(price * qty * 100) / 100 });
        }
      }
      await save(`bybit_trades_${market}_${day}`, trades);
      let bSize: number | null = null;
      for (const u of bookUrls) {
        bSize = await download(u, bf);
        if (bSize != null) break;
      }
      if (bSize == null) {
        failed.push(`bybit book ${market} ${day}: not published`);
        continue;
      }
      const ranges = await tradeRanges(tSize == null ? null : tf);
      const rows = await replayBybitDay(COIN, market, bf, ranges, () => bigLevelUsd(null, null));
      await save(
        `bybit_book_${market}_${day}`,
        rows.filter((r) => inWin(r.minuteMs ?? 0)).map((r) => ({ t: r.minuteMs, mid: r.mid, bands: r.bands, orders: r.orders })),
      );
    } catch (e) {
      failed.push(`bybit ${market} ${day}: ${e instanceof Error ? e.message : String(e)}`);
    } finally {
      await fs.rm(tf, { force: true });
      await fs.rm(bf, { force: true });
    }
  }
}
await fs.rm(tmp, { recursive: true, force: true });
await fs.writeFile(path.join(dir, "summary.json"), JSON.stringify(summary, null, 2));
console.log("done", dir, JSON.stringify(summary));
process.exit(0);
