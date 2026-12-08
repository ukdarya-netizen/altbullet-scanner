/**
 * Offline IB variant study. This script is intentionally not imported by the bot.
 *
 * Collection uses public BingX candles and CoinGlass aggregated history. CoinGlass
 * calls are globally serialized at >= 2 seconds, and a 429 waits 90 seconds.
 * Production tracked_signals are supplied separately from the production SELECT
 * saved at .local/analysis/ib_live_signals.json.
 *
 * Run:
 *   node_modules/.pnpm/node_modules/.bin/tsx scripts/analysis/ib_variants_2026_12_08.ts collect
 *   node_modules/.pnpm/node_modules/.bin/tsx scripts/analysis/ib_variants_2026_12_08.ts analyze
 */
import { mkdir, readFile, writeFile } from "node:fs/promises";
import { join } from "node:path";
import { gzipSync, gunzipSync } from "node:zlib";

// Frozen helper logic from CAB source commit 141c331257c0311129c854139fda508011c52086.
const ANALYSIS_BLOCKED_SYMBOLS = [
  "BTC-USDT",
  "NCSKECHO2USD-USDT",
  "ETH-USDT",
  "SOL-USDT",
  "DOGE-USDT",
] as const;
const ANALYSIS_BLOCKED_PREFIXES = ["NCSK", "NCCO", "NCSI", "NCFX"] as const;
const ANALYSIS_BLOCKED_SET = new Set<string>(ANALYSIS_BLOCKED_SYMBOLS);
function isAnalysisBlockedSymbol(symbol: string): boolean {
  const normalized = symbol.trim().toUpperCase();
  const base = normalized.split("-")[0] ?? normalized;
  return (
    ANALYSIS_BLOCKED_SET.has(normalized) ||
    normalized.endsWith("-USDC") ||
    base.includes("USD") ||
    ANALYSIS_BLOCKED_PREFIXES.some((prefix) => normalized.startsWith(prefix))
  );
}
const BINGX_VOLUME_BASES = new Set([
  "NIULAI",
  "GATO",
  "JACKET",
  "CITREA",
  "NIUBI",
  "DACITYCOIN",
  "AEONBSC",
]);
const CG_SYMBOL_ALIAS: Record<string, string> = {
  USELES: "USELESS",
  MIRANETWORK: "MIRA",
  OPENEDEN: "EDEN",
  SPACECOIN: "SPACE",
  GENSYN: "AIGENSYN",
  FIGHTID: "FIGHT",
};
function applyCgAlias(base: string): string {
  return CG_SYMBOL_ALIAS[base] ?? base;
}
const LUCY_LONG_BARS = 120;
const WELKIN_AVG_BARS = 20;
function welkinColour(vol: readonly number[], j: number): string {
  let sum = 0;
  for (let q = j - WELKIN_AVG_BARS + 1; q <= j; q += 1) sum += vol[q]!;
  const avg = sum / WELKIN_AVG_BARS;
  let variance = 0;
  for (let q = j - WELKIN_AVG_BARS + 1; q <= j; q += 1)
    variance += (vol[q]! - avg) ** 2;
  const sd = Math.sqrt(variance / WELKIN_AVG_BARS);
  const current = vol[j]!;
  if (current > avg + 4 * sd) return "W";
  if (current > avg + 3 * sd) return "M";
  if (current > avg + 2 * sd) return "O";
  if (current > avg) return "A";
  const previous = j > 0 ? vol[j - 1]! : 0;
  if (previous > 0 && current / previous >= 1.25) return "Y";
  return "N";
}
function lucyColour(vol: readonly number[], j: number): string {
  if (j - (LUCY_LONG_BARS - 1) >= 0) {
    let sum = 0;
    for (let q = j - (LUCY_LONG_BARS - 1); q <= j; q += 1) sum += vol[q]!;
    if (vol[j]! < sum / LUCY_LONG_BARS) return "N";
  }
  return welkinColour(vol, j);
}

type Candle = {
  time: number;
  open: number;
  high: number;
  low: number;
  close: number;
  volume: number;
};
type FlowBar = { time: number; buy: number; sell: number };
type Contract = { symbol: string; status: number | string };
type MarketData = {
  symbol: string;
  base: string;
  prices1h: Candle[];
  prices30m: Candle[];
  fut1h: FlowBar[] | null;
  spot1h: FlowBar[] | null;
  fut15m: FlowBar[] | null;
  spot15m: FlowBar[] | null;
  fallback1h: boolean;
  fallback30m: boolean;
  errors: string[];
  collectedComplete?: boolean;
  priceStart1h?: number;
  priceStart30m?: number;
  priceRangeVersion?: number;
  volumeStart1h?: number;
  volumeStart15m?: number;
  volumeRangeVersion?: number;
};
type HistoricalMetrics = {
  oi: Array<{ time: number; close: number }>;
  liquidations: Array<{ time: number; long: number; short: number }>;
  funding: Array<{ time: number; close: number }>;
  errors: string[];
};
type LiveSignal = Record<string, unknown> & {
  id: number;
  symbol: string;
  detected_at: string;
  entry_price: number;
  status: string;
};
type Candidate = {
  id: string;
  variant: string;
  timeframe: "1h" | "30m";
  symbol: string;
  base: string;
  entryAt: number;
  entryPrice: number;
  colors: string[];
  bodiesPct: number[];
  lastBodyPct: number;
  precedingMeanBodyPct: number | null;
  sequenceMeanBodyPct: number;
  volumesUsd: number[];
  volumeSource: string;
  price24hPct: number | null;
  price7dPct: number | null;
  btc24hPct: number | null;
  futTakerLastNetBuyPct: number | null;
  futTaker4hNetBuyPct: number | null;
  futBuyLastUsd: number | null;
  futSellLastUsd: number | null;
  futBuy4hUsd: number | null;
  futSell4hUsd: number | null;
  futVolumeLastUsd: number | null;
  futVolume4hUsd: number | null;
  spotTakerLastNetBuyPct: number | null;
  spotTaker4hNetBuyPct: number | null;
  spotBuyLastUsd: number | null;
  spotSellLastUsd: number | null;
  spotBuy4hUsd: number | null;
  spotSell4hUsd: number | null;
  spotVolumeLastUsd: number | null;
  spotVolume4hUsd: number | null;
  outcome: string;
  totalPnlPct: number;
  peakPct: number;
  timeToPeakHours: number | null;
  minimumBeforePeakPct: number | null;
  good: boolean;
  mature: boolean;
  exitAt: number | null;
  exitPrice: number | null;
  matchedLiveId: number | null;
  leadMinutes: number | null;
  oiChange1hPct?: number | null;
  oiChange4hPct?: number | null;
  fundingRate?: number | null;
  longLiquidations1hUsd?: number | null;
  shortLiquidations1hUsd?: number | null;
  longLiquidations4hUsd?: number | null;
  shortLiquidations4hUsd?: number | null;
};

const H1 = 60 * 60_000;
const M30 = 30 * 60_000;
const M15 = 15 * 60_000;
const HISTORY_PADDING = 72 * H1;
const DAY = 24 * H1;
const COINGLASS_BASE = "https://open-api-v4.coinglass.com/api";
const BINGX_BASE = "https://open-api.bingx.com";
const COINGLASS_DELAY_MS = 2_000;
const CACHE_DIR = "/tmp/ib-variants-2026-12-08/cache";
const REPORT_DIR = "analysis/ib-variants-2026-12-08";
const ERROR_FILE = "/tmp/ib-variants-2026-12-08/errors.json";
const FIXED_BINGX_VOLUME_BASES = new Set(BINGX_VOLUME_BASES);
const FUTURES_EXCHANGES_FALLBACK =
  "ApeX Omni,Aster,Binance,BingX,Bitfinex,Bitget,Bitunix,Bybit,CME,Coinbase,Crypto.com,Deribit,Drift,EdgeX,Extended,Gate,HTX,Hyperliquid,Kraken,KuCoin,LBank,Lighter,MEXC,OKX,Paradex,WhiteBIT,dYdX,tradeXYZ";
const SPOT_EXCHANGES_FALLBACK =
  "Binance,Bitfinex,Bitget,Bybit,Coinbase,Crypto.com,Gate,Kraken,OKX,Upbit";
const VARIANTS = [
  { timeframe: "30m", count: 3, last: "W", current: true },
  { timeframe: "30m", count: 3, last: "bright", current: false },
  { timeframe: "30m", count: 4, last: "W", current: false },
  { timeframe: "30m", count: 4, last: "bright", current: false },
  { timeframe: "1h", count: 3, last: "W", current: true },
  { timeframe: "1h", count: 3, last: "bright", current: false },
  { timeframe: "1h", count: 4, last: "W", current: false },
  { timeframe: "1h", count: 4, last: "bright", current: false },
] as const;
const BRIGHT = new Set(["O", "M", "W"]);

let cgLastRequestAt = 0;
let cgCooldownUntil = 0;
let cgFuturesExchanges = FUTURES_EXCHANGES_FALLBACK;
let cgSpotExchanges = SPOT_EXCHANGES_FALLBACK;
const errors: Array<Record<string, unknown>> = [];

function sleep(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

function safeNumber(value: unknown): number | null {
  if (value === null || value === undefined || value === "") return null;
  const n = Number(value);
  return Number.isFinite(n) ? n : null;
}

function asMs(value: unknown): number {
  const n = Number(value);
  return n < 1e12 ? n * 1000 : n;
}

function dubaiTimestamp(
  value: string | number | Date | null | undefined,
): string | null {
  if (value == null) return null;
  const time =
    value instanceof Date
      ? value.getTime()
      : typeof value === "number"
        ? value
        : Date.parse(value);
  if (!Number.isFinite(time)) return null;
  const parts = Object.fromEntries(
    new Intl.DateTimeFormat("en-GB", {
      timeZone: "Asia/Dubai",
      year: "numeric",
      month: "2-digit",
      day: "2-digit",
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
      hourCycle: "h23",
    })
      .formatToParts(new Date(time))
      .map((part) => [part.type, part.value]),
  );
  const milliseconds = String(new Date(time).getUTCMilliseconds()).padStart(
    3,
    "0",
  );
  return `${parts.year}-${parts.month}-${parts.day} ${parts.hour}:${parts.minute}:${parts.second}.${milliseconds}+04:00`;
}

function safeFileKey(symbol: string): string {
  return symbol.replace(/[^A-Z0-9_-]/gi, "_");
}

function variantName(v: (typeof VARIANTS)[number]): string {
  return `${v.timeframe}·${v.count}·${v.last === "W" ? "W" : "O/M/W"}${v.current ? " (текущий)" : ""}`;
}

function csvCell(value: unknown): string {
  if (value === null || value === undefined) return "";
  const raw = typeof value === "object" ? JSON.stringify(value) : String(value);
  return /[",\r\n]/.test(raw) ? `"${raw.replaceAll('"', '""')}"` : raw;
}

function toCsv(headers: string[], rows: Record<string, unknown>[]): string {
  return (
    [
      headers.map(csvCell).join(","),
      ...rows.map((r) => headers.map((h) => csvCell(r[h])).join(",")),
    ].join("\n") + "\n"
  );
}

async function fetchJson(
  url: string,
  init: RequestInit = {},
  attempts = 3,
): Promise<unknown> {
  let lastStatus = "network_error";
  for (let i = 0; i < attempts; i += 1) {
    try {
      const response = await fetch(url, {
        ...init,
        signal: AbortSignal.timeout(30_000),
      });
      if (!response.ok) {
        lastStatus = `http_${response.status}`;
        if (response.status === 429 || response.status >= 500) {
          if (i + 1 < attempts)
            await sleep(response.status === 429 ? 5_000 : 2_000);
          continue;
        }
        throw new Error(lastStatus);
      }
      return await response.json();
    } catch (error) {
      lastStatus = error instanceof Error ? error.message : String(error);
      if (i + 1 < attempts) await sleep(2_000);
    }
  }
  throw new Error(lastStatus);
}

async function callCoinGlass(
  path: string,
  params: Record<string, string>,
): Promise<{
  ok: boolean;
  noData: boolean;
  rows: Record<string, unknown>[];
  rawData?: unknown;
  error?: string;
}> {
  const key = process.env.CoinGlassAPI?.trim();
  if (!key)
    return {
      ok: false,
      noData: false,
      rows: [],
      error: "CoinGlassAPI unavailable in environment",
    };
  const url = new URL(`${COINGLASS_BASE}/${path}`);
  for (const [name, value] of Object.entries(params))
    url.searchParams.set(name, value);
  for (let attempt = 1; attempt <= 6; attempt += 1) {
    const wait =
      Math.max(cgLastRequestAt + COINGLASS_DELAY_MS, cgCooldownUntil) -
      Date.now();
    if (wait > 0) await sleep(wait);
    cgLastRequestAt = Date.now();
    let response: Response;
    try {
      response = await fetch(url, {
        headers: { "CG-API-KEY": key, Accept: "application/json" },
        signal: AbortSignal.timeout(30_000),
      });
    } catch (error) {
      return {
        ok: false,
        noData: false,
        rows: [],
        error: error instanceof Error ? error.message : String(error),
      };
    }
    if (response.status === 429) {
      cgCooldownUntil = Date.now() + 90_000;
      if (attempt < 6) await sleep(90_000);
      continue;
    }
    if (!response.ok)
      return {
        ok: false,
        noData: false,
        rows: [],
        error: `HTTP ${response.status}`,
      };
    let body: { code?: string | number; data?: unknown; msg?: string };
    try {
      body = (await response.json()) as typeof body;
    } catch {
      return { ok: false, noData: false, rows: [], error: "invalid_json" };
    }
    if (
      String(body.code) === "429" ||
      /too many requests/i.test(String(body.msg ?? ""))
    ) {
      cgCooldownUntil = Date.now() + 90_000;
      if (attempt < 6) await sleep(90_000);
      continue;
    }
    if (String(body.code) !== "0")
      return {
        ok: false,
        noData: false,
        rows: [],
        error: `code_${String(body.code)}:${String(body.msg ?? "").slice(0, 80)}`,
      };
    if (Array.isArray(body.data)) {
      if (body.data.length === 0)
        return { ok: true, noData: true, rows: [], rawData: body.data };
      return {
        ok: true,
        noData: false,
        rows: body.data as Record<string, unknown>[],
        rawData: body.data,
      };
    }
    if (body.data && typeof body.data === "object") {
      const entries = Object.keys(body.data as Record<string, unknown>);
      return {
        ok: entries.length > 0,
        noData: entries.length === 0,
        rows: [],
        rawData: body.data,
        error: entries.length ? undefined : "empty_object",
      };
    }
    return { ok: true, noData: true, rows: [], rawData: body.data };
  }
  return {
    ok: false,
    noData: false,
    rows: [],
    error: "429 after six attempts",
  };
}

async function loadExchangeLists(): Promise<void> {
  try {
    const cached = JSON.parse(
      await readFile(join(CACHE_DIR, "collection.json"), "utf8"),
    ) as { futuresExchanges?: string; spotExchanges?: string };
    if (cached.futuresExchanges && cached.spotExchanges) {
      cgFuturesExchanges = cached.futuresExchanges;
      cgSpotExchanges = cached.spotExchanges;
      console.log("CoinGlass supported exchange lists: reused local snapshot.");
      return;
    }
  } catch {
    // On the first collection there may not be a cached exchange-list snapshot.
  }
  for (const kind of ["futures", "spot"] as const) {
    const result = await callCoinGlass(`${kind}/supported-exchange-pairs`, {});
    if (!result.ok || result.noData) {
      errors.push({
        stage: "supported-exchange-pairs",
        kind,
        error: result.error ?? "empty",
      });
      continue;
    }
    const names = Object.keys(
      (result.rawData ?? {}) as Record<string, unknown>,
    ).sort((a, b) => a.localeCompare(b));
    if (names.length > 0) {
      if (kind === "futures") cgFuturesExchanges = names.join(",");
      else cgSpotExchanges = names.join(",");
    }
  }
}

function normalizeContractRows(payload: unknown): Contract[] {
  const body = payload as { code?: number; data?: unknown };
  if (body.code !== 0 || !Array.isArray(body.data))
    throw new Error(`BingX contracts code=${String(body.code)}`);
  return body.data as Contract[];
}

async function fetchContracts(): Promise<string[]> {
  const payload = await fetchJson(
    `${BINGX_BASE}/openApi/swap/v2/quote/contracts`,
  );
  const symbols = normalizeContractRows(payload)
    .filter((c) => c.status === 1 || c.status === "1")
    .map((c) => c.symbol?.toUpperCase())
    .filter((s): s is string =>
      Boolean(s && s.endsWith("-USDT") && !isAnalysisBlockedSymbol(s)),
    )
    .sort();
  return [...new Set(symbols)];
}

function parseKlines(payload: unknown): Candle[] {
  const body = payload as { code?: number; data?: unknown };
  if (body.code !== 0 || !Array.isArray(body.data)) {
    const msg = (payload as { msg?: unknown } | null)?.msg;
    throw new Error(
      `BingX klines code=${String(body.code)}${msg ? ` msg=${String(msg).slice(0, 100)}` : ""}`,
    );
  }
  return body.data
    .map((value) => {
      if (Array.isArray(value)) {
        return {
          time: Number(value[0]),
          open: Number(value[1]),
          high: Number(value[2]),
          low: Number(value[3]),
          close: Number(value[4]),
          volume: Number(value[5]),
        };
      }
      const row = value as Record<string, unknown>;
      return {
        time: Number(row.time),
        open: Number(row.open),
        high: Number(row.high),
        low: Number(row.low),
        close: Number(row.close),
        volume: Number(row.volume),
      };
    })
    .filter(
      (c) =>
        Number.isFinite(c.time) &&
        c.open > 0 &&
        c.close > 0 &&
        Number.isFinite(c.high) &&
        Number.isFinite(c.low),
    )
    .sort((a, b) => a.time - b.time);
}

async function fetchKlineRange(
  symbol: string,
  interval: "1h" | "30m",
  start: number,
  end: number,
): Promise<Candle[]> {
  const step = interval === "1h" ? H1 : M30;
  const byTime = new Map<number, Candle>();
  let cursor = Math.floor(start / step) * step;
  const alignedEnd = Math.floor(end / step) * step;
  while (cursor <= alignedEnd) {
    const pageEnd = Math.min(alignedEnd, cursor + 699 * step);
    const url = new URL(`${BINGX_BASE}/openApi/swap/v3/quote/klines`);
    url.searchParams.set("symbol", symbol);
    url.searchParams.set("interval", interval);
    url.searchParams.set("limit", "700");
    url.searchParams.set("startTime", String(cursor));
    url.searchParams.set("endTime", String(pageEnd));
    let rows: Candle[] | null = null;
    for (let attempt = 1; attempt <= 6; attempt += 1) {
      try {
        rows = parseKlines(await fetchJson(url.toString()));
        break;
      } catch (error) {
        const message = error instanceof Error ? error.message : String(error);
        if (
          attempt === 6 ||
          !/100410|too many requests|code=429/i.test(message)
        )
          throw error;
        await sleep(5_000);
      }
    }
    if (!rows) throw new Error("BingX klines returned no rows after retry");
    for (const row of rows)
      if (row.time >= start && row.time <= end) byTime.set(row.time, row);
    const previousCursor = cursor;
    cursor = pageEnd + step;
    if (cursor <= previousCursor) break;
    if (pageEnd >= alignedEnd) break;
    await sleep(100);
  }
  return [...byTime.values()].sort((a, b) => a.time - b.time);
}

function flowRows(rows: Record<string, unknown>[]): FlowBar[] {
  return rows
    .map((row) => ({
      time: asMs(row.time),
      buy:
        Number(
          row.aggregated_buy_volume_usd ?? row.taker_buy_volume_usd ?? 0,
        ) || 0,
      sell:
        Number(
          row.aggregated_sell_volume_usd ?? row.taker_sell_volume_usd ?? 0,
        ) || 0,
    }))
    .sort((a, b) => a.time - b.time);
}

async function fetchCgVolume(
  symbol: string,
  interval: "15m" | "1h",
  limit: number,
  kind: "futures" | "spot",
) {
  const path = `${kind}/aggregated-taker-buy-sell-volume/history`;
  const exchanges = kind === "futures" ? cgFuturesExchanges : cgSpotExchanges;
  return callCoinGlass(path, {
    symbol: applyCgAlias(symbol.replace(/-?USDT$/i, "").toUpperCase()),
    exchange_list: exchanges,
    interval,
    limit: String(limit),
  });
}

async function readCache(path: string): Promise<MarketData | null> {
  try {
    return JSON.parse(
      gunzipSync(await readFile(path)).toString("utf8"),
    ) as MarketData;
  } catch {
    return null;
  }
}

async function saveCache(data: MarketData): Promise<void> {
  await mkdir(CACHE_DIR, { recursive: true });
  const path = join(CACHE_DIR, `${safeFileKey(data.symbol)}.json.gz`);
  await writeFile(path, gzipSync(JSON.stringify(data)));
}

async function collect(snapshotAt: number, windowStart: number): Promise<void> {
  await mkdir(CACHE_DIR, { recursive: true });
  await loadExchangeLists();
  const symbols = await fetchContracts();
  if (
    !(await readCache(join(CACHE_DIR, "BTC-USDT.json.gz")))?.prices1h?.length
  ) {
    try {
      const btc: MarketData = {
        symbol: "BTC-USDT",
        base: "BTC",
        prices1h: await fetchKlineRange(
          "BTC-USDT",
          "1h",
          windowStart - 168 * H1,
          snapshotAt,
        ),
        prices30m: [],
        fut1h: null,
        spot1h: null,
        fut15m: null,
        spot15m: null,
        fallback1h: false,
        fallback30m: false,
        errors: [],
      };
      btc.prices1h = btc.prices1h.filter((c) => c.time + H1 <= snapshotAt);
      await saveCache(btc);
    } catch (error) {
      errors.push({
        symbol: "BTC-USDT",
        stage: "btc_price_context",
        error: error instanceof Error ? error.message : String(error),
      });
    }
  }
  await writeFile(
    join(CACHE_DIR, "collection.json"),
    JSON.stringify(
      {
        snapshotAt: new Date(snapshotAt).toISOString(),
        windowStart: new Date(windowStart).toISOString(),
        symbols,
        excluded: ANALYSIS_BLOCKED_SYMBOLS,
        excludedPrefixes: ANALYSIS_BLOCKED_PREFIXES,
        futuresExchanges: cgFuturesExchanges,
        spotExchanges: cgSpotExchanges,
      },
      null,
      2,
    ),
  );
  const configuredLimit = Number(process.env.IB_ANALYSIS_MAX_SYMBOLS ?? 0);
  const collectSymbols =
    configuredLimit > 0 ? symbols.slice(0, configuredLimit) : symbols;
  console.log(
    `Universe: ${symbols.length} active BingX USDT contracts after analysis blocklist; collecting ${collectSymbols.length}.`,
  );
  for (let index = 0; index < collectSymbols.length; index += 1) {
    const symbol = collectSymbols[index]!;
    const path = join(CACHE_DIR, `${safeFileKey(symbol)}.json.gz`);
    const existing = await readCache(path);
    const flowStart1h = windowStart - (72 + 123) * H1;
    const flowStart15m = windowStart - 72 * H1 - 123 * M30;
    const priceStart1h = windowStart - (168 + 123) * H1;
    const priceStart30m = windowStart - 168 * H1 - 123 * M30;
    const fixedFallback = FIXED_BINGX_VOLUME_BASES.has(
      symbol.replace(/-USDT$/, ""),
    );
    const existingFlowComplete = Boolean(
      existing &&
      ((existing.volumeRangeVersion === 2 &&
        existing.volumeStart1h === flowStart1h &&
        existing.volumeStart15m === flowStart15m) ||
        (existing.fallback1h && existing.fallback30m) ||
        (existing.fut1h?.[0] &&
          existing.fut1h[0].time <= flowStart1h &&
          (existing.fallback30m ||
            (existing.fut15m?.[0] &&
              existing.fut15m[0].time <= flowStart15m)))),
    );
    if (
      existing?.prices1h?.length &&
      existing?.prices30m?.length &&
      existing.collectedComplete === true &&
      existingFlowComplete &&
      existing.priceRangeVersion === 2 &&
      (existing.priceStart1h ?? Infinity) <= priceStart1h &&
      (existing.priceStart30m ?? Infinity) <= priceStart30m
    ) {
      console.log(
        `resume ${index + 1}/${collectSymbols.length} ${symbol}: cache present`,
      );
      continue;
    }
    const onlyPriceErrors = Boolean(
      existing?.errors.length &&
      existing.errors.every(
        (message) =>
          message.startsWith("price") ||
          message.startsWith("extended_price_history"),
      ),
    );
    if (existing && existingFlowComplete && onlyPriceErrors) {
      try {
        existing.prices1h = (
          await fetchKlineRange(symbol, "1h", priceStart1h, snapshotAt)
        ).filter((c) => c.time + H1 <= snapshotAt);
        existing.prices30m = (
          await fetchKlineRange(symbol, "30m", priceStart30m, snapshotAt)
        ).filter((c) => c.time + M30 <= snapshotAt);
        existing.priceStart1h = priceStart1h;
        existing.priceStart30m = priceStart30m;
        existing.priceRangeVersion = 2;
        existing.volumeStart1h = flowStart1h;
        existing.volumeStart15m = flowStart15m;
        existing.volumeRangeVersion = 2;
        existing.errors =
          existing.prices1h.length > 0 && existing.prices30m.length > 0
            ? []
            : ["price_retry:empty_history"];
        existing.collectedComplete = existing.errors.length === 0;
        await saveCache(existing);
        console.log(
          `resume ${index + 1}/${collectSymbols.length} ${symbol}: retried price history only`,
        );
        if (existing.errors.length)
          errors.push({ symbol, errors: existing.errors });
        continue;
      } catch (error) {
        existing.errors = [
          `price_retry:${error instanceof Error ? error.message : String(error)}`,
        ];
        existing.collectedComplete = false;
        await saveCache(existing);
        errors.push({ symbol, errors: existing.errors });
        continue;
      }
    }
    if (
      existing?.collectedComplete === true &&
      existing.prices1h.length > 0 &&
      existing.prices30m.length > 0 &&
      existingFlowComplete
    ) {
      try {
        existing.prices1h = (
          await fetchKlineRange(symbol, "1h", priceStart1h, snapshotAt)
        ).filter((c) => c.time + H1 <= snapshotAt);
        existing.prices30m = (
          await fetchKlineRange(symbol, "30m", priceStart30m, snapshotAt)
        ).filter((c) => c.time + M30 <= snapshotAt);
        existing.priceStart1h = priceStart1h;
        existing.priceStart30m = priceStart30m;
        existing.priceRangeVersion = 2;
        existing.volumeStart1h = flowStart1h;
        existing.volumeStart15m = flowStart15m;
        existing.volumeRangeVersion = 2;
        existing.errors =
          existing.prices1h.length > 0 && existing.prices30m.length > 0
            ? []
            : ["extended_price_history:empty_history"];
        existing.collectedComplete = existing.errors.length === 0;
        await saveCache(existing);
        console.log(
          `resume ${index + 1}/${collectSymbols.length} ${symbol}: extended 7-day price lookback`,
        );
        continue;
      } catch (error) {
        existing.errors.push(
          `extended_price_history:${error instanceof Error ? error.message : String(error)}`,
        );
        existing.collectedComplete = false;
        await saveCache(existing);
      }
    }
    const data: MarketData = {
      symbol,
      base: symbol.replace(/-USDT$/, ""),
      prices1h: [],
      prices30m: [],
      fut1h: null,
      spot1h: null,
      fut15m: null,
      spot15m: null,
      fallback1h: false,
      fallback30m: false,
      errors: [],
    };
    try {
      data.prices1h = (
        await fetchKlineRange(symbol, "1h", priceStart1h, snapshotAt)
      ).filter((c) => c.time + H1 <= snapshotAt);
    } catch (error) {
      data.errors.push(
        `price1h:${error instanceof Error ? error.message : String(error)}`,
      );
    }
    try {
      data.prices30m = (
        await fetchKlineRange(symbol, "30m", priceStart30m, snapshotAt)
      ).filter((c) => c.time + M30 <= snapshotAt);
    } catch (error) {
      data.errors.push(
        `price30m:${error instanceof Error ? error.message : String(error)}`,
      );
    }
    if (
      !data.prices1h.length &&
      !data.errors.some((e) => e.startsWith("price1h:"))
    )
      data.errors.push("price1h:empty_history");
    if (
      !data.prices30m.length &&
      !data.errors.some((e) => e.startsWith("price30m:"))
    )
      data.errors.push("price30m:empty_history");
    data.priceStart1h = priceStart1h;
    data.priceStart30m = priceStart30m;
    data.priceRangeVersion = 2;
    data.volumeStart1h = flowStart1h;
    data.volumeStart15m = flowStart15m;
    data.volumeRangeVersion = 2;
    const oneHourBars = Math.ceil(
      (snapshotAt + HISTORY_PADDING - flowStart1h) / H1,
    );
    const fifteenMinuteBars = Math.ceil(
      (snapshotAt + HISTORY_PADDING - flowStart15m) / M15,
    );
    if (fixedFallback) {
      data.fallback1h = true;
      data.fallback30m = true;
      // The live fallback is BingX futures USD volume; no spot component.
    } else {
      const fut1h = await fetchCgVolume(symbol, "1h", oneHourBars, "futures");
      if (fut1h.ok && fut1h.noData) {
        data.fallback1h = true;
        data.fallback30m = true;
      } else if (fut1h.ok) data.fut1h = flowRows(fut1h.rows);
      else data.errors.push(`fut1h:${fut1h.error ?? "unknown"}`);
      if (!data.fallback1h && data.fut1h) {
        const spot1h = await fetchCgVolume(symbol, "1h", oneHourBars, "spot");
        if (spot1h.ok && !spot1h.noData) data.spot1h = flowRows(spot1h.rows);
        else if (!spot1h.ok)
          data.errors.push(`spot1h:${spot1h.error ?? "unknown"}`);
        const fut15m = await fetchCgVolume(
          symbol,
          "15m",
          fifteenMinuteBars,
          "futures",
        );
        if (fut15m.ok && fut15m.noData) data.fallback30m = true;
        else if (fut15m.ok) data.fut15m = flowRows(fut15m.rows);
        else data.errors.push(`fut15m:${fut15m.error ?? "unknown"}`);
        if (!data.fallback30m && data.fut15m) {
          const spot15m = await fetchCgVolume(
            symbol,
            "15m",
            fifteenMinuteBars,
            "spot",
          );
          if (spot15m.ok && !spot15m.noData)
            data.spot15m = flowRows(spot15m.rows);
          else if (!spot15m.ok)
            data.errors.push(`spot15m:${spot15m.error ?? "unknown"}`);
        }
      } else if (!data.fallback1h && !data.fut1h) {
        // A transport/API error is not proof the asset lacks CoinGlass data; do not silently fallback.
        data.errors.push("volume_unavailable_no_fallback");
        const fut15m = await fetchCgVolume(
          symbol,
          "15m",
          fifteenMinuteBars,
          "futures",
        );
        if (fut15m.ok && fut15m.noData) data.fallback30m = true;
        else if (fut15m.ok) data.fut15m = flowRows(fut15m.rows);
        else data.errors.push(`fut15m:${fut15m.error ?? "unknown"}`);
        if (!data.fallback30m && data.fut15m) {
          const spot15m = await fetchCgVolume(
            symbol,
            "15m",
            fifteenMinuteBars,
            "spot",
          );
          if (spot15m.ok && !spot15m.noData)
            data.spot15m = flowRows(spot15m.rows);
          else if (!spot15m.ok)
            data.errors.push(`spot15m:${spot15m.error ?? "unknown"}`);
        }
      }
    }
    data.collectedComplete =
      data.errors.length === 0 &&
      data.prices1h.length > 0 &&
      data.prices30m.length > 0;
    if (data.errors.length) {
      errors.push({ symbol, errors: data.errors });
    }
    await saveCache(data);
    if ((index + 1) % 25 === 0 || index + 1 === collectSymbols.length) {
      await writeFile(ERROR_FILE, JSON.stringify(errors, null, 2));
      console.log(
        `collected ${index + 1}/${collectSymbols.length}; CoinGlass requests remain paced at >=2s`,
      );
    }
  }
  await writeFile(ERROR_FILE, JSON.stringify(errors, null, 2));
  console.log("Collection finished.");
}

function combine1h(data: MarketData, snapshotAt: number): Map<number, number> {
  if (data.fallback1h)
    return new Map(data.prices1h.map((c) => [c.time, c.volume * c.close]));
  const spot = new Map(
    (data.spot1h ?? []).map((c) => [c.time, c.buy + c.sell]),
  );
  const out = new Map<number, number>();
  for (const bar of data.fut1h ?? []) {
    if (!(bar.buy + bar.sell > 0) || bar.time + H1 > snapshotAt) continue;
    out.set(bar.time, bar.buy + bar.sell + (spot.get(bar.time) ?? 0));
  }
  return out;
}

function combine30m(data: MarketData, snapshotAt: number): Map<number, number> {
  if (data.fallback30m)
    return new Map(data.prices30m.map((c) => [c.time, c.volume * c.close]));
  const futures = new Map(
    (data.fut15m ?? []).map((c) => [c.time, c.buy + c.sell]),
  );
  const spot = new Map(
    (data.spot15m ?? []).map((c) => [c.time, c.buy + c.sell]),
  );
  const out = new Map<number, number>();
  for (const [time, fut] of futures) {
    if (time % M30 !== 0 || !(fut > 0)) continue;
    const secondFut = futures.get(time + M15);
    if (!(secondFut != null && secondFut > 0)) continue;
    const total =
      fut + secondFut + (spot.get(time) ?? 0) + (spot.get(time + M15) ?? 0);
    if (time + M30 <= snapshotAt) out.set(time, total);
  }
  return out;
}

function candleAt(candles: Candle[], time: number): Candle | null {
  return candles.find((c) => c.time === time) ?? null;
}

function pctChange(current: number, past: number | null): number | null {
  return past != null && past > 0 ? (current / past - 1) * 100 : null;
}

function netBuy(
  rows: FlowBar[] | null,
  start: number,
  duration: number,
  step: number,
): {
  pct: number | null;
  total: number | null;
  buy: number | null;
  sell: number | null;
} {
  if (!rows) return { pct: null, total: null, buy: null, sell: null };
  const times = new Map(rows.map((r) => [r.time, r]));
  let buy = 0;
  let sell = 0;
  let count = 0;
  for (let t = start; t < start + duration; t += step) {
    const row = times.get(t);
    if (!row) continue;
    buy += row.buy;
    sell += row.sell;
    count += 1;
  }
  const total = buy + sell;
  return {
    pct: total > 0 ? ((buy - sell) / total) * 100 : null,
    total: count ? total : null,
    buy: count ? buy : null,
    sell: count ? sell : null,
  };
}

function volumeAt(
  volume: Map<number, number>,
  lastTime: number,
  count: number,
  step: number,
): number[] | null {
  const rows: number[] = [];
  for (let i = count - 1; i >= 0; i -= 1) {
    const value = volume.get(lastTime - i * step);
    if (!(value != null && value > 0)) return null;
    rows.push(value);
  }
  return rows;
}

function computeEntryMetrics(
  data: MarketData,
  timeframe: "1h" | "30m",
  entryAt: number,
  snapshotAt: number,
  btcCandles: Candle[],
) {
  const candles = timeframe === "1h" ? data.prices1h : data.prices30m;
  const step = timeframe === "1h" ? H1 : M30;
  const currentCandleTime = entryAt - step;
  const current = candleAt(candles, currentCandleTime);
  const pricePast = (hours: number) => {
    const exact = candleAt(candles, currentCandleTime - hours * H1);
    return exact?.close ?? null;
  };
  const price24 = pctChange(current?.close ?? 0, pricePast(24));
  const price7d = pctChange(current?.close ?? 0, pricePast(168));
  const btcTime = Math.floor(entryAt / H1) * H1 - H1;
  const btcCurrent = candleAt(btcCandles, btcTime);
  const btcPast = candleAt(btcCandles, btcTime - DAY);
  const btc24 =
    btcCurrent && btcPast ? pctChange(btcCurrent.close, btcPast.close) : null;
  const futures = timeframe === "1h" ? data.fut1h : data.fut15m;
  const spot = timeframe === "1h" ? data.spot1h : data.spot15m;
  const sourceFallback =
    timeframe === "1h" ? data.fallback1h : data.fallback30m;
  const emptyFlow = { pct: null, total: null, buy: null, sell: null };
  const volumeRowsF = futures
    ? netBuy(futures, currentCandleTime, step, timeframe === "1h" ? H1 : M15)
    : emptyFlow;
  const volumeRowsS = spot
    ? netBuy(spot, currentCandleTime, step, timeframe === "1h" ? H1 : M15)
    : emptyFlow;
  const fourHourF = futures
    ? netBuy(futures, entryAt - 4 * H1, 4 * H1, timeframe === "1h" ? H1 : M15)
    : emptyFlow;
  const fourHourS = spot
    ? netBuy(spot, entryAt - 4 * H1, 4 * H1, timeframe === "1h" ? H1 : M15)
    : emptyFlow;
  const combinedVolume =
    timeframe === "1h"
      ? combine1h(data, snapshotAt)
      : combine30m(data, snapshotAt);
  const sumCombined = (from: number, duration: number): number | null => {
    let sum = 0;
    let seen = 0;
    for (let time = from; time < from + duration; time += step) {
      const volume = combinedVolume.get(time);
      if (volume != null) {
        sum += volume;
        seen += 1;
      }
    }
    return seen ? sum : null;
  };
  void snapshotAt;
  return {
    price24hPct: price24,
    price7dPct: price7d,
    btc24hPct: btc24,
    futTakerLastNetBuyPct: sourceFallback ? null : volumeRowsF.pct,
    futTaker4hNetBuyPct: sourceFallback ? null : fourHourF.pct,
    futBuyLastUsd: sourceFallback ? null : volumeRowsF.buy,
    futSellLastUsd: sourceFallback ? null : volumeRowsF.sell,
    futBuy4hUsd: sourceFallback ? null : fourHourF.buy,
    futSell4hUsd: sourceFallback ? null : fourHourF.sell,
    futVolumeLastUsd: sourceFallback
      ? sumCombined(currentCandleTime, step)
      : volumeRowsF.total,
    futVolume4hUsd: sourceFallback
      ? sumCombined(entryAt - 4 * H1, 4 * H1)
      : fourHourF.total,
    spotTakerLastNetBuyPct: sourceFallback ? null : volumeRowsS.pct,
    spotTaker4hNetBuyPct: sourceFallback ? null : fourHourS.pct,
    spotBuyLastUsd: sourceFallback ? null : volumeRowsS.buy,
    spotSellLastUsd: sourceFallback ? null : volumeRowsS.sell,
    spotBuy4hUsd: sourceFallback ? null : fourHourS.buy,
    spotSell4hUsd: sourceFallback ? null : fourHourS.sell,
    spotVolumeLastUsd: sourceFallback || !spot ? 0 : volumeRowsS.total,
    spotVolume4hUsd: sourceFallback || !spot ? 0 : fourHourS.total,
    volumeSource: sourceFallback
      ? "BingX futures USD; spot=0; taker split unavailable"
      : "CoinGlass aggregated futures+spot",
  };
}

function makeCandidates(
  data: MarketData,
  windowStart: number,
  snapshotAt: number,
  btcCandles: Candle[],
): Candidate[] {
  const candidates: Candidate[] = [];
  for (const variant of VARIANTS) {
    const tf = variant.timeframe;
    const step = tf === "1h" ? H1 : M30;
    const candles = (tf === "1h" ? data.prices1h : data.prices30m).filter(
      (c) => c.time + step <= snapshotAt,
    );
    const volumes =
      tf === "1h" ? combine1h(data, snapshotAt) : combine30m(data, snapshotAt);
    const cooldown = new Map<string, number>();
    for (let i = variant.count - 1; i < candles.length; i += 1) {
      const sequence = candles.slice(i - variant.count + 1, i + 1);
      if (
        sequence.length !== variant.count ||
        sequence.some(
          (c, n) => n > 0 && c.time - sequence[n - 1]!.time !== step,
        )
      )
        continue;
      const last = sequence[sequence.length - 1]!;
      if (sequence.some((c) => c.close <= c.open)) continue;
      const body = (last.close / last.open - 1) * 100;
      if (body < 2 || (tf === "30m" && body > 5)) continue;
      const values = volumeAt(
        volumes,
        last.time,
        120 + variant.count - 1,
        step,
      );
      if (!values) continue;
      const colors: string[] = [];
      const rollingSeries: number[] = [];
      for (let j = 0; j < values.length; j += 1) {
        rollingSeries.push(values[j]!);
        if (j >= 119) colors.push(lucyColour(rollingSeries, j));
      }
      const lastColors = colors.slice(-variant.count);
      if (
        lastColors.length !== variant.count ||
        !lastColors.every((color) => BRIGHT.has(color))
      )
        continue;
      if (variant.last === "W" && lastColors.at(-1) !== "W") continue;
      const previous = cooldown.get(data.symbol);
      const entryAt = last.time + step;
      if (previous != null && entryAt - previous < 72 * H1) continue;
      cooldown.set(data.symbol, entryAt);
      if (entryAt < windowStart) continue;
      const sourceFallback = tf === "1h" ? data.fallback1h : data.fallback30m;
      const tradeId = `${variantName(variant)}:${data.symbol}:${last.time}`;
      const metrics = computeEntryMetrics(
        data,
        tf,
        entryAt,
        snapshotAt,
        btcCandles,
      );
      const bodiesPct = sequence.map((c) => (c.close / c.open - 1) * 100);
      candidates.push({
        id: tradeId,
        variant: variantName(variant),
        timeframe: tf,
        symbol: data.symbol,
        base: data.base,
        entryAt,
        entryPrice: last.close,
        colors: lastColors,
        bodiesPct,
        lastBodyPct: bodiesPct.at(-1)!,
        precedingMeanBodyPct:
          bodiesPct.length > 1
            ? bodiesPct.slice(0, -1).reduce((sum, value) => sum + value, 0) /
              (bodiesPct.length - 1)
            : null,
        sequenceMeanBodyPct:
          bodiesPct.reduce((sum, value) => sum + value, 0) / bodiesPct.length,
        volumesUsd: values.slice(-variant.count),
        ...metrics,
        outcome: "",
        totalPnlPct: 0,
        peakPct: 0,
        timeToPeakHours: null,
        minimumBeforePeakPct: null,
        good: false,
        mature: snapshotAt >= last.time + step + 5 * DAY,
        exitAt: null,
        exitPrice: null,
        matchedLiveId: null,
        leadMinutes: null,
      });
    }
  }
  return candidates;
}

function historicalSeries(
  rows: Record<string, unknown>[],
  valueKey: string,
): Array<{ time: number; close: number }> {
  return rows
    .map((row) => ({ time: asMs(row.time), close: Number(row[valueKey]) || 0 }))
    .filter((row) => Number.isFinite(row.time) && row.close > 0)
    .sort((a, b) => a.time - b.time);
}

async function fetchHistoricalMetrics(
  symbol: string,
): Promise<HistoricalMetrics> {
  const base = applyCgAlias(symbol.replace(/-?USDT$/i, "").toUpperCase());
  const historyLimit = 840;
  const oi = await callCoinGlass("futures/open-interest/aggregated-history", {
    symbol: base,
    interval: "1h",
    limit: String(historyLimit),
  });
  const liquidation = await callCoinGlass(
    "futures/liquidation/aggregated-history",
    {
      symbol: base,
      exchange_list: cgFuturesExchanges,
      interval: "1h",
      limit: String(historyLimit),
    },
  );
  const funding = await callCoinGlass("futures/funding-rate/history", {
    symbol: `${symbol.replace(/-?USDT$/i, "").toUpperCase()}-USDT`,
    exchange: "BingX",
    interval: "8h",
    limit: "100",
  });
  const result: HistoricalMetrics = {
    oi: oi.ok && !oi.noData ? historicalSeries(oi.rows, "close") : [],
    liquidations:
      liquidation.ok && !liquidation.noData
        ? liquidation.rows
            .map((r) => ({
              time: asMs(r.time),
              long: Number(r.aggregated_long_liquidation_usd) || 0,
              short: Number(r.aggregated_short_liquidation_usd) || 0,
            }))
            .sort((a, b) => a.time - b.time)
        : [],
    funding:
      funding.ok && !funding.noData
        ? historicalSeries(funding.rows, "close")
        : [],
    errors: [
      ...(!oi.ok
        ? [`oi:${oi.error ?? "unknown"}`]
        : oi.noData
          ? ["oi:no_data"]
          : []),
      ...(!liquidation.ok
        ? [`liquidation:${liquidation.error ?? "unknown"}`]
        : liquidation.noData
          ? ["liquidation:no_data"]
          : []),
      ...(!funding.ok
        ? [`funding:${funding.error ?? "unknown"}`]
        : funding.noData
          ? ["funding:no_data"]
          : []),
    ],
  };
  return result;
}

async function getHistoricalMetrics(
  symbol: string,
): Promise<HistoricalMetrics> {
  const dir = join(CACHE_DIR, "entry-metrics");
  const path = join(dir, `${safeFileKey(symbol)}.json.gz`);
  try {
    return JSON.parse(
      gunzipSync(await readFile(path)).toString("utf8"),
    ) as HistoricalMetrics;
  } catch {
    const metrics = await fetchHistoricalMetrics(symbol);
    await mkdir(dir, { recursive: true });
    await writeFile(path, gzipSync(JSON.stringify(metrics)));
    return metrics;
  }
}

function oiChangeAt(
  rows: HistoricalMetrics["oi"],
  at: number,
  hours: number,
): number | null {
  const currentTime = Math.floor(at / H1) * H1 - H1;
  const current = rows.find((r) => r.time === currentTime);
  const prior = rows.find((r) => r.time === currentTime - hours * H1);
  return current && prior && prior.close > 0
    ? (current.close / prior.close - 1) * 100
    : null;
}

function liquidationAt(
  rows: HistoricalMetrics["liquidations"],
  at: number,
  hours: number,
  side: "long" | "short",
): number | null {
  const lastClosedStart = Math.floor(at / H1) * H1 - H1;
  const from = lastClosedStart - (hours - 1) * H1;
  const selected = rows.filter(
    (r) => r.time >= from && r.time <= lastClosedStart,
  );
  return selected.length
    ? selected.reduce((sum, row) => sum + row[side], 0)
    : null;
}

function fundingAt(
  rows: HistoricalMetrics["funding"],
  at: number,
): number | null {
  return [...rows].filter((r) => r.time + 8 * H1 <= at).at(-1)?.close ?? null;
}

function simulate(
  candidate: Candidate,
  candles: Candle[],
  snapshotAt: number,
): void {
  const entry = candidate.entryPrice;
  const entryAt = candidate.entryAt;
  const step = candidate.timeframe === "1h" ? H1 : M30;
  let coreClosed = false;
  let coreRealizedPct = 0;
  let runnerStop = entry * 0.9;
  let peak = entry;
  let minBeforePeak = 0;
  let minimumSinceEntry = 0;
  let peakAt = entryAt;
  let exitAt: number | null = null;
  let exitPrice: number | null = null;
  let outcome = "";
  let expectedTime = entryAt;
  let lastClosedBar: Candle | null = null;
  let dataGap = false;
  for (const bar of candles) {
    if (bar.time + step > snapshotAt) break;
    if (bar.time < entryAt) continue;
    if (bar.time > expectedTime) {
      dataGap = true;
      break;
    }
    if (bar.time < expectedTime) continue;
    const age = bar.time + step - entryAt;
    const activeStop = coreClosed ? Math.max(entry, runnerStop) : entry * 0.9;
    if (bar.low <= activeStop) {
      exitAt = bar.time + step;
      exitPrice = activeStop;
      if (!coreClosed) {
        outcome = "stop −10%";
        candidate.totalPnlPct = -10;
      } else {
        const runnerPct = (activeStop / entry - 1) * 100;
        candidate.totalPnlPct = coreRealizedPct + 0.5 * runnerPct;
        outcome = runnerPct <= 0.000001 ? "core + B/E" : "core + trailing";
      }
      break;
    }
    const minimumBeforeThisCandle = minimumSinceEntry;
    if (!coreClosed && bar.high >= entry * 1.1) {
      coreClosed = true;
      coreRealizedPct = 5;
      runnerStop = entry;
    }
    if (bar.high > peak) {
      peak = bar.high;
      peakAt = bar.time + step;
      if (peak / entry - 1 > candidate.peakPct / 100) {
        candidate.peakPct = (peak / entry - 1) * 100;
        minBeforePeak = minimumBeforeThisCandle;
      }
    }
    minimumSinceEntry = Math.min(
      minimumSinceEntry,
      (bar.low / entry - 1) * 100,
    );
    if (coreClosed && peak >= entry * 1.2) {
      runnerStop = Math.max(entry, entry * (peak / entry - 0.2));
    }
    // Stops raised by a high in this candle become active next candle. OHLC
    // cannot prove the high happened before the low; this avoids lookahead.
    if (age >= 5 * DAY) {
      exitAt = bar.time + step;
      exitPrice = bar.close;
      const exitPct = (bar.close / entry - 1) * 100;
      candidate.totalPnlPct = coreClosed
        ? coreRealizedPct + 0.5 * Math.max(0, exitPct)
        : exitPct;
      outcome = "timeout 5d";
      break;
    }
    lastClosedBar = bar;
    expectedTime = bar.time + step;
  }
  if (!outcome && !dataGap && snapshotAt >= expectedTime + step) {
    dataGap = true;
  }
  if (!outcome && dataGap) {
    exitAt = null;
    exitPrice = lastClosedBar?.close ?? null;
    const markPct = lastClosedBar ? (lastClosedBar.close / entry - 1) * 100 : 0;
    candidate.totalPnlPct = coreClosed
      ? coreRealizedPct + 0.5 * Math.max(0, markPct)
      : markPct;
    outcome = "open / data gap";
  }
  if (!outcome) {
    const last = candles.filter((c) => c.time + step <= snapshotAt).at(-1);
    if (last) {
      exitAt = null;
      exitPrice = last.close;
      const openPnl = (last.close / entry - 1) * 100;
      candidate.totalPnlPct = coreClosed
        ? coreRealizedPct + 0.5 * Math.max(0, openPnl)
        : openPnl;
      outcome = "open / censored";
    } else {
      outcome = "no forward candle";
      candidate.totalPnlPct = 0;
    }
  }
  candidate.outcome = outcome;
  candidate.exitAt = exitAt;
  candidate.exitPrice = exitPrice;
  candidate.peakPct = Math.max(candidate.peakPct, (peak / entry - 1) * 100);
  candidate.timeToPeakHours = peakAt > entryAt ? (peakAt - entryAt) / H1 : 0;
  candidate.minimumBeforePeakPct = minBeforePeak;
  candidate.good =
    coreClosed &&
    candidate.totalPnlPct > 5.000001 &&
    (outcome === "core + trailing" || outcome === "timeout 5d");
  candidate.mature =
    outcome !== "open / censored" &&
    outcome !== "open / data gap" &&
    outcome !== "no forward candle";
}

function parseLiveSignals(): {
  snapshotAt: number;
  windowStart: number;
  signals: LiveSignal[];
  entryMetricKeys: string[];
} {
  const raw = JSON.parse(
    requireText(readFileSyncText(".local/analysis/ib_live_signals.json")),
  ) as {
    snapshotAt: string;
    windowStart: string;
    signals: LiveSignal[];
    entryMetricKeys: string[];
  };
  return {
    snapshotAt: Date.parse(raw.snapshotAt),
    windowStart: Date.parse(raw.windowStart),
    signals: raw.signals,
    entryMetricKeys: raw.entryMetricKeys,
  };
}

// These synchronous helpers keep the analysis command independent from database credentials.
import { readFileSync } from "node:fs";
function readFileSyncText(path: string): string {
  return readFileSync(path, "utf8");
}
function requireText(value: string): string {
  return value;
}

function recordedExitReturn(row: LiveSignal): number | null {
  const entry =
    safeNumber(row.original_entry_price) ?? safeNumber(row.entry_price);
  const exit = safeNumber(row.exit_price);
  return entry != null && entry > 0 && exit != null
    ? (exit / entry - 1) * 100
    : null;
}

function matchWithin12h(
  candidates: Candidate[],
  liveSignals: LiveSignal[],
): void {
  for (const candidate of candidates) {
    const options = liveSignals
      .filter((live) => live.symbol === candidate.symbol)
      .map((live) => ({
        live,
        delta: Date.parse(live.detected_at) - candidate.entryAt,
      }))
      .filter((x) => Math.abs(x.delta) <= 12 * H1)
      .sort((a, b) => Math.abs(a.delta) - Math.abs(b.delta));
    const match = options[0];
    if (!match) continue;
    candidate.matchedLiveId = match.live.id;
    candidate.leadMinutes = match.delta / 60_000;
  }
}

function quantile(values: number[], q: number): number | null {
  if (!values.length) return null;
  const sorted = [...values].sort((a, b) => a - b);
  const position = (sorted.length - 1) * q;
  const lo = Math.floor(position);
  const hi = Math.ceil(position);
  return sorted[lo]! + (sorted[hi]! - sorted[lo]!) * (position - lo);
}

function round(value: number | null, digits = 2): number | null {
  if (value == null || !Number.isFinite(value)) return null;
  const f = 10 ** digits;
  return Math.round(value * f) / f;
}

function uniqueMovements(rows: Candidate[]): number {
  const sorted = [...rows].sort(
    (a, b) => a.symbol.localeCompare(b.symbol) || a.entryAt - b.entryAt,
  );
  let count = 0;
  let symbol = "";
  let movementStart = -Infinity;
  for (const row of sorted) {
    if (row.symbol !== symbol || row.entryAt - movementStart > 12 * H1) {
      count += 1;
      movementStart = row.entryAt;
    }
    symbol = row.symbol;
  }
  return count;
}

function comparePairs(
  left: Candidate[],
  right: Candidate[],
): {
  added: Candidate[];
  removed: Candidate[];
  matched: Array<[Candidate, Candidate]>;
} {
  const used = new Set<number>();
  const matched: Array<[Candidate, Candidate]> = [];
  for (const a of left) {
    const best = right
      .map((b, i) => ({ b, i, d: Math.abs(a.entryAt - b.entryAt) }))
      .filter(
        (x) => x.b.symbol === a.symbol && !used.has(x.i) && x.d <= 12 * H1,
      )
      .sort((x, y) => x.d - y.d)[0];
    if (best) {
      used.add(best.i);
      matched.push([a, best.b]);
    }
  }
  return {
    matched,
    added: right.filter((_, i) => !used.has(i)),
    removed: left.filter((a) => !matched.some(([x]) => x.id === a.id)),
  };
}

function escapeMd(value: unknown): string {
  return String(value ?? "—")
    .replaceAll("|", "\\|")
    .replaceAll("\n", " ");
}

async function analyze(): Promise<void> {
  await mkdir(REPORT_DIR, { recursive: true });
  const live = parseLiveSignals();
  try {
    const collectedErrors = JSON.parse(
      await readFile(ERROR_FILE, "utf8"),
    ) as Array<Record<string, unknown>>;
    errors.push(...collectedErrors);
  } catch {
    // Report missing collection log explicitly in the generated errors file below.
    errors.push({ stage: "collection_log", error: "not_available" });
  }
  const meta = JSON.parse(
    await readFile(join(CACHE_DIR, "collection.json"), "utf8"),
  ) as {
    symbols: string[];
    snapshotAt: string;
    windowStart: string;
    futuresExchanges: string;
    spotExchanges: string;
  };
  const snapshotAt = Date.parse(meta.snapshotAt);
  const windowStart = Date.parse(meta.windowStart);
  const allCandidates: Candidate[] = [];
  const coverageRows: Record<string, unknown>[] = [];
  const btcData = await readCache(join(CACHE_DIR, "BTC-USDT.json.gz"));
  const btcCandles = btcData?.prices1h ?? [];
  for (const symbol of meta.symbols) {
    const data = await readCache(
      join(CACHE_DIR, `${safeFileKey(symbol)}.json.gz`),
    );
    if (!data) {
      errors.push({ symbol, stage: "analysis", error: "cache_missing" });
      coverageRows.push({ symbol, cache_available: false });
      continue;
    }
    coverageRows.push({
      symbol,
      cache_available: true,
      bingx_1h_closed_candles: data.prices1h.length,
      bingx_30m_closed_candles: data.prices30m.length,
      coinglass_futures_1h_bars: data.fut1h?.length ?? null,
      coinglass_spot_1h_bars: data.spot1h?.length ?? null,
      coinglass_futures_15m_bars: data.fut15m?.length ?? null,
      coinglass_spot_15m_bars: data.spot15m?.length ?? null,
      bingx_fallback_1h: data.fallback1h,
      bingx_fallback_30m: data.fallback30m,
      errors: data.errors.join("; "),
    });
    const candidates = makeCandidates(
      data,
      windowStart,
      snapshotAt,
      btcCandles,
    );
    for (const candidate of candidates) {
      simulate(
        candidate,
        candidate.timeframe === "1h" ? data.prices1h : data.prices30m,
        snapshotAt,
      );
      allCandidates.push(candidate);
    }
  }
  await writeFile(
    join(REPORT_DIR, "data_coverage.csv"),
    toCsv(
      [
        "symbol",
        "cache_available",
        "bingx_1h_closed_candles",
        "bingx_30m_closed_candles",
        "coinglass_futures_1h_bars",
        "coinglass_spot_1h_bars",
        "coinglass_futures_15m_bars",
        "coinglass_spot_15m_bars",
        "bingx_fallback_1h",
        "bingx_fallback_30m",
        "errors",
      ],
      coverageRows,
    ),
  );
  const candidateSymbols = [
    ...new Set(allCandidates.map((r) => r.symbol)),
  ].sort();
  const historicalBySymbol = new Map<string, HistoricalMetrics>();
  for (let i = 0; i < candidateSymbols.length; i += 1) {
    const symbol = candidateSymbols[i]!;
    const historical = await getHistoricalMetrics(symbol);
    historicalBySymbol.set(symbol, historical);
    if (historical.errors.length)
      errors.push({
        symbol,
        stage: "entry_metrics",
        errors: historical.errors,
      });
    if ((i + 1) % 25 === 0 || i + 1 === candidateSymbols.length) {
      await writeFile(ERROR_FILE, JSON.stringify(errors, null, 2));
      console.log(
        `entry metrics ${i + 1}/${candidateSymbols.length}; CoinGlass requests remain paced at >=2s`,
      );
    }
  }
  for (const candidate of allCandidates) {
    const historical = historicalBySymbol.get(candidate.symbol);
    if (!historical) continue;
    candidate.oiChange1hPct = oiChangeAt(historical.oi, candidate.entryAt, 1);
    candidate.oiChange4hPct = oiChangeAt(historical.oi, candidate.entryAt, 4);
    candidate.fundingRate = fundingAt(historical.funding, candidate.entryAt);
    candidate.longLiquidations1hUsd = liquidationAt(
      historical.liquidations,
      candidate.entryAt,
      1,
      "long",
    );
    candidate.shortLiquidations1hUsd = liquidationAt(
      historical.liquidations,
      candidate.entryAt,
      1,
      "short",
    );
    candidate.longLiquidations4hUsd = liquidationAt(
      historical.liquidations,
      candidate.entryAt,
      4,
      "long",
    );
    candidate.shortLiquidations4hUsd = liquidationAt(
      historical.liquidations,
      candidate.entryAt,
      4,
      "short",
    );
  }
  matchWithin12h(allCandidates, live.signals);
  await mkdir(REPORT_DIR, { recursive: true });
  const variantNames = VARIANTS.map(variantName);
  const trades = allCandidates.map((r) => ({
    variant: r.variant,
    current_rule: r.variant.includes("(текущий)"),
    symbol: r.symbol,
    entry_time_dubai: dubaiTimestamp(r.entryAt),
    timeframe: r.timeframe,
    entry_price: r.entryPrice,
    colors: r.colors.join("/"),
    bodies_pct: r.bodiesPct,
    volumes_usd: r.volumesUsd,
    volume_source: r.volumeSource,
    price24h_pct: round(r.price24hPct),
    price7d_pct: round(r.price7dPct),
    btc24h_pct: round(r.btc24hPct),
    futures_taker_last_net_buy_pct: round(r.futTakerLastNetBuyPct),
    futures_taker_4h_net_buy_pct: round(r.futTaker4hNetBuyPct),
    futures_buy_last_usd: round(r.futBuyLastUsd, 0),
    futures_sell_last_usd: round(r.futSellLastUsd, 0),
    futures_buy_4h_usd: round(r.futBuy4hUsd, 0),
    futures_sell_4h_usd: round(r.futSell4hUsd, 0),
    futures_volume_last_usd: round(r.futVolumeLastUsd, 0),
    futures_volume_4h_usd: round(r.futVolume4hUsd, 0),
    spot_taker_last_net_buy_pct: round(r.spotTakerLastNetBuyPct),
    spot_taker_4h_net_buy_pct: round(r.spotTaker4hNetBuyPct),
    spot_buy_last_usd: round(r.spotBuyLastUsd, 0),
    spot_sell_last_usd: round(r.spotSellLastUsd, 0),
    spot_buy_4h_usd: round(r.spotBuy4hUsd, 0),
    spot_sell_4h_usd: round(r.spotSell4hUsd, 0),
    spot_volume_last_usd: round(r.spotVolumeLastUsd, 0),
    spot_volume_4h_usd: round(r.spotVolume4hUsd, 0),
    outcome: r.outcome,
    total_pnl_pct: round(r.totalPnlPct),
    peak_pct: round(r.peakPct),
    hours_to_peak: round(r.timeToPeakHours),
    min_before_peak_pct: round(r.minimumBeforePeakPct),
    good: r.good,
    mature: r.mature,
    exit_time_dubai: dubaiTimestamp(r.exitAt),
    exit_price: r.exitPrice,
    matched_live_signal_id: r.matchedLiveId,
    lead_minutes_vs_live: round(r.leadMinutes),
    oi_change_1h_pct: r.oiChange1hPct,
    oi_change_4h_pct: r.oiChange4hPct,
    funding_rate_coinglass_bingx: r.fundingRate,
    long_liquidations_1h_usd: r.longLiquidations1hUsd,
    short_liquidations_1h_usd: r.shortLiquidations1hUsd,
    long_liquidations_4h_usd: r.longLiquidations4hUsd,
    short_liquidations_4h_usd: r.shortLiquidations4hUsd,
  }));
  const tradeHeaders = Object.keys(trades[0] ?? { variant: "" });
  await writeFile(
    join(REPORT_DIR, "trades_all_variants.csv"),
    toCsv(tradeHeaders, trades),
  );

  const liveRows = live.signals.map((r) => ({
    tracked_signal_id: r.id,
    symbol: r.symbol,
    detected_at_dubai: dubaiTimestamp(r.detected_at),
    timeframe:
      r.timeframe ??
      r.entry_timeframe ??
      (r.entry_metrics && typeof r.entry_metrics === "object"
        ? (r.entry_metrics as Record<string, unknown>).timeframe
        : null) ??
      (r.decision_metrics && typeof r.decision_metrics === "object"
        ? (r.decision_metrics as Record<string, unknown>).timeframe
        : null) ??
      null,
    trigger_value: r.value,
    entry_price: r.original_entry_price ?? r.entry_price,
    status: r.status,
    pnl_percent_db: r.pnl_percent,
    exit_price_return_pct: round(recordedExitReturn(r)),
    exit_price: r.exit_price,
    stop_loss_price: r.stop_loss_price,
    cancel_reason: r.cancel_reason,
    signal_id: r.signal_id,
    sentiment_key: r.sentiment_key,
    peak_price: r.peak_price,
    core_exit_price: r.core_exit_price,
    core_pnl_percent: r.core_pnl_percent,
    runner_exit_price: r.runner_exit_price,
    runner_pnl_percent: r.runner_pnl_percent,
    runner_peak_price: r.runner_peak_price,
    runner_state: r.runner_state,
    entry_policy_version: r.entry_policy_version,
    policy_version: r.policy_version,
    closed_at_dubai: dubaiTimestamp(
      typeof r.closed_at === "string" ||
        typeof r.closed_at === "number" ||
        r.closed_at instanceof Date
        ? r.closed_at
        : null,
    ),
    entry_metrics_json: r.entry_metrics,
    decision_metrics_json: r.decision_metrics,
    ib_decision_json: r.ib_decision,
    ...Object.fromEntries(
      live.entryMetricKeys.map((key) => {
        const entryMetrics =
          r.entry_metrics && typeof r.entry_metrics === "object"
            ? (r.entry_metrics as Record<string, unknown>)
            : {};
        return [
          key,
          Object.prototype.hasOwnProperty.call(r, key)
            ? r[key]
            : (entryMetrics[key] ?? null),
        ];
      }),
    ),
  }));
  const liveHeaders = [
    ...new Set([
      "tracked_signal_id",
      "signal_id",
      "symbol",
      "timeframe",
      "trigger_value",
      "entry_price",
      "sentiment_key",
      "detected_at_dubai",
      "status",
      "pnl_percent_db",
      "exit_price_return_pct",
      "exit_price",
      "stop_loss_price",
      "cancel_reason",
      "peak_price",
      "core_exit_price",
      "core_pnl_percent",
      "runner_exit_price",
      "runner_pnl_percent",
      "runner_peak_price",
      "runner_state",
      "entry_policy_version",
      "policy_version",
      "closed_at_dubai",
      "entry_metrics_json",
      "decision_metrics_json",
      "ib_decision_json",
      ...live.entryMetricKeys,
    ]),
  ];
  await writeFile(
    join(REPORT_DIR, "live_ib_signals.csv"),
    toCsv(liveHeaders, liveRows),
  );

  const liveMatchRows: Record<string, unknown>[] = [];
  const missedByLive: Record<string, unknown>[] = [];
  for (const liveSignal of live.signals) {
    for (const variant of variantNames) {
      const matches = allCandidates
        .filter(
          (candidate) =>
            candidate.variant === variant &&
            candidate.symbol === liveSignal.symbol,
        )
        .map((candidate) => ({
          candidate,
          delta: Date.parse(liveSignal.detected_at) - candidate.entryAt,
        }))
        .filter((entry) => Math.abs(entry.delta) <= 12 * H1)
        .sort((a, b) => Math.abs(a.delta) - Math.abs(b.delta));
      const match = matches[0];
      if (!match) {
        liveMatchRows.push({
          live_signal_id: liveSignal.id,
          symbol: liveSignal.symbol,
          live_detected_at_dubai: dubaiTimestamp(liveSignal.detected_at),
          variant,
          matched: false,
        });
        continue;
      }
      const liveEntry =
        safeNumber(liveSignal.original_entry_price) ??
        safeNumber(liveSignal.entry_price);
      liveMatchRows.push({
        live_signal_id: liveSignal.id,
        symbol: liveSignal.symbol,
        live_detected_at_dubai: dubaiTimestamp(liveSignal.detected_at),
        variant,
        matched: true,
        variant_entry_at_dubai: dubaiTimestamp(match.candidate.entryAt),
        minutes_earlier_than_live: round(match.delta),
        variant_entry_price: match.candidate.entryPrice,
        live_entry_price: liveEntry,
        entry_price_difference_pct:
          liveEntry && liveEntry > 0
            ? round((match.candidate.entryPrice / liveEntry - 1) * 100)
            : null,
        colors: match.candidate.colors.join("/"),
        outcome: match.candidate.outcome,
        variant_pnl_pct: round(match.candidate.totalPnlPct),
        peak_pct: round(match.candidate.peakPct),
      });
    }
  }
  for (const candidate of allCandidates) {
    const liveMovement = live.signals.some(
      (signal) =>
        signal.symbol === candidate.symbol &&
        Math.abs(Date.parse(signal.detected_at) - candidate.entryAt) <= 12 * H1,
    );
    if (!liveMovement)
      missedByLive.push({
        variant: candidate.variant,
        symbol: candidate.symbol,
        entry_time_dubai: dubaiTimestamp(candidate.entryAt),
        entry_price: candidate.entryPrice,
        colors: candidate.colors.join("/"),
        outcome: candidate.outcome,
        pnl_pct: round(candidate.totalPnlPct),
        peak_pct: round(candidate.peakPct),
        mature: candidate.mature,
      });
  }
  await writeFile(
    join(REPORT_DIR, "live_signal_matches.csv"),
    toCsv(
      [
        "live_signal_id",
        "symbol",
        "live_detected_at_dubai",
        "variant",
        "matched",
        "variant_entry_at_dubai",
        "minutes_earlier_than_live",
        "variant_entry_price",
        "live_entry_price",
        "entry_price_difference_pct",
        "colors",
        "outcome",
        "variant_pnl_pct",
        "peak_pct",
      ],
      liveMatchRows,
    ),
  );
  await writeFile(
    join(REPORT_DIR, "missed_by_live.csv"),
    toCsv(
      [
        "variant",
        "symbol",
        "entry_time_dubai",
        "entry_price",
        "colors",
        "outcome",
        "pnl_pct",
        "peak_pct",
        "mature",
      ],
      missedByLive,
    ),
  );

  const pairRows: Record<string, unknown>[] = [];
  for (const baseline of ["1h·3·W (текущий)", "30m·3·W (текущий)"]) {
    const baseRows = allCandidates.filter((r) => r.variant === baseline);
    for (const variant of variantNames.filter((n) => n !== baseline)) {
      const otherRows = allCandidates.filter((r) => r.variant === variant);
      const diff = comparePairs(baseRows, otherRows);
      for (const row of diff.added)
        pairRows.push({
          baseline,
          variant,
          change: "added",
          symbol: row.symbol,
          entry_time_dubai: dubaiTimestamp(row.entryAt),
          entry_price: row.entryPrice,
          outcome: row.outcome,
          pnl_pct: round(row.totalPnlPct),
          peak_pct: round(row.peakPct),
        });
      for (const row of diff.removed)
        pairRows.push({
          baseline,
          variant,
          change: "removed_from_variant",
          symbol: row.symbol,
          entry_time_dubai: dubaiTimestamp(row.entryAt),
          entry_price: row.entryPrice,
          outcome: row.outcome,
          pnl_pct: round(row.totalPnlPct),
          peak_pct: round(row.peakPct),
        });
      for (const [a, b] of diff.matched)
        pairRows.push({
          baseline,
          variant,
          change: "same_movement",
          symbol: a.symbol,
          baseline_time_dubai: dubaiTimestamp(a.entryAt),
          variant_time_dubai: dubaiTimestamp(b.entryAt),
          lead_minutes: round((a.entryAt - b.entryAt) / 60_000),
          baseline_pnl_pct: round(a.totalPnlPct),
          variant_pnl_pct: round(b.totalPnlPct),
        });
    }
  }
  await writeFile(
    join(REPORT_DIR, "pairwise_vs_current.csv"),
    toCsv(
      [
        "baseline",
        "variant",
        "change",
        "symbol",
        "entry_time_dubai",
        "baseline_time_dubai",
        "variant_time_dubai",
        "lead_minutes",
        "entry_price",
        "outcome",
        "pnl_pct",
        "peak_pct",
        "baseline_pnl_pct",
        "variant_pnl_pct",
      ],
      pairRows,
    ),
  );

  const metricFields: Array<[string, keyof Candidate]> = [
    ["price24hPct", "price24hPct"],
    ["price7dPct", "price7dPct"],
    ["btc24hPct", "btc24hPct"],
    ["futTakerLastNetBuyPct", "futTakerLastNetBuyPct"],
    ["futTaker4hNetBuyPct", "futTaker4hNetBuyPct"],
    ["spotTakerLastNetBuyPct", "spotTakerLastNetBuyPct"],
    ["spotTaker4hNetBuyPct", "spotTaker4hNetBuyPct"],
    ["futVolumeLastUsd", "futVolumeLastUsd"],
    ["futVolume4hUsd", "futVolume4hUsd"],
    ["spotVolumeLastUsd", "spotVolumeLastUsd"],
    ["spotVolume4hUsd", "spotVolume4hUsd"],
    ["futBuyLastUsd", "futBuyLastUsd"],
    ["futSellLastUsd", "futSellLastUsd"],
    ["futBuy4hUsd", "futBuy4hUsd"],
    ["futSell4hUsd", "futSell4hUsd"],
    ["spotBuyLastUsd", "spotBuyLastUsd"],
    ["spotSellLastUsd", "spotSellLastUsd"],
    ["spotBuy4hUsd", "spotBuy4hUsd"],
    ["spotSell4hUsd", "spotSell4hUsd"],
    ["lastBodyPct", "lastBodyPct"],
    ["precedingMeanBodyPct", "precedingMeanBodyPct"],
    ["sequenceMeanBodyPct", "sequenceMeanBodyPct"],
    ["oiChange1hPct", "oiChange1hPct"],
    ["oiChange4hPct", "oiChange4hPct"],
    ["fundingRate", "fundingRate"],
    ["longLiquidations1hUsd", "longLiquidations1hUsd"],
    ["shortLiquidations1hUsd", "shortLiquidations1hUsd"],
    ["longLiquidations4hUsd", "longLiquidations4hUsd"],
    ["shortLiquidations4hUsd", "shortLiquidations4hUsd"],
  ];
  const metricRows: Record<string, unknown>[] = [];
  const filterCutRows: Record<string, unknown>[] = [];
  const bestFilterByVariant: Array<{
    variant: string;
    metric: string;
    direction: "at_or_above" | "at_or_below";
    threshold: number;
    goodN: number;
    stopN: number;
    goodKept: number;
    stopsRejected: number;
    balancedAccuracy: number;
    goodRetentionPct: number;
    stopRecallPct: number;
    retainedGoodRatePct: number;
  }> = [];
  for (const variant of variantNames) {
    const rows = allCandidates.filter(
      (r) =>
        r.variant === variant &&
        r.mature &&
        (r.good || r.outcome === "stop −10%"),
    );
    for (const [name, field] of metricFields) {
      const good = rows
        .filter((r) => r.good)
        .map((r) => safeNumber(r[field]))
        .filter((x): x is number => x != null);
      const stops = rows
        .filter((r) => r.outcome === "stop −10%")
        .map((r) => safeNumber(r[field]))
        .filter((x): x is number => x != null);
      metricRows.push({
        variant,
        metric: name,
        good_n: good.length,
        good_mean: round(
          good.length ? good.reduce((a, b) => a + b, 0) / good.length : null,
        ),
        good_median: round(quantile(good, 0.5)),
        stops_n: stops.length,
        stops_mean: round(
          stops.length ? stops.reduce((a, b) => a + b, 0) / stops.length : null,
        ),
        stops_median: round(quantile(stops, 0.5)),
      });
    }
    const labeledRows = rows
      .map((row) => ({
        row,
        good: row.good,
        value: null as number | null,
      }))
      .filter((item) => item.good || item.row.outcome === "stop −10%");
    let best: (typeof bestFilterByVariant)[number] | null = null;
    for (const [metric, field] of metricFields) {
      const observed = labeledRows
        .map((item) => ({
          row: item.row,
          good: item.good,
          value: safeNumber(item.row[field]),
        }))
        .filter(
          (item): item is { row: Candidate; good: boolean; value: number } =>
            item.value != null,
        );
      const values = [...new Set(observed.map((item) => item.value))].sort(
        (a, b) => a - b,
      );
      for (let i = 0; i < values.length - 1; i += 1) {
        const threshold = (values[i]! + values[i + 1]!) / 2;
        for (const direction of ["at_or_above", "at_or_below"] as const) {
          const retained = observed.filter((item) =>
            direction === "at_or_above"
              ? item.value >= threshold
              : item.value <= threshold,
          );
          const goodN = observed.filter((item) => item.good).length;
          const stopN = observed.length - goodN;
          const goodKept = retained.filter((item) => item.good).length;
          const stopsKept = retained.length - goodKept;
          const stopsRejected = stopN - stopsKept;
          const goodRetentionPct = goodN ? (goodKept / goodN) * 100 : 0;
          const stopRecallPct = stopN ? (stopsRejected / stopN) * 100 : 0;
          const balancedAccuracy = (goodRetentionPct + stopRecallPct) / 200;
          const retainedGoodRatePct = retained.length
            ? (goodKept / retained.length) * 100
            : 0;
          const cut = {
            variant,
            metric,
            direction,
            threshold,
            goodN,
            stopN,
            goodKept,
            stopsRejected,
            balancedAccuracy,
            goodRetentionPct,
            stopRecallPct,
            retainedGoodRatePct,
          };
          if (
            best == null ||
            cut.balancedAccuracy > best.balancedAccuracy ||
            (cut.balancedAccuracy === best.balancedAccuracy &&
              (cut.goodRetentionPct > best.goodRetentionPct ||
                (cut.goodRetentionPct === best.goodRetentionPct &&
                  cut.stopRecallPct > best.stopRecallPct)))
          ) {
            best = cut;
          }
        }
      }
    }
    if (best) {
      bestFilterByVariant.push(best);
      filterCutRows.push({
        variant,
        metric: best.metric,
        direction: best.direction,
        threshold: round(best.threshold, 6),
        good_n: best.goodN,
        stop_n: best.stopN,
        retained_good_n: best.goodKept,
        rejected_stop_n: best.stopsRejected,
        retained_n: best.goodKept + best.stopN - best.stopsRejected,
        balanced_accuracy_pct: round(best.balancedAccuracy * 100),
        good_retention_pct: round(best.goodRetentionPct),
        stop_recall_pct: round(best.stopRecallPct),
        retained_good_rate_pct: round(best.retainedGoodRatePct),
      });
    }
  }
  await writeFile(
    join(REPORT_DIR, "entry_metrics_good_vs_stops.csv"),
    toCsv(
      [
        "variant",
        "metric",
        "good_n",
        "good_mean",
        "good_median",
        "stops_n",
        "stops_mean",
        "stops_median",
      ],
      metricRows,
    ),
  );
  await writeFile(
    join(REPORT_DIR, "data_derived_filter_cuts.csv"),
    toCsv(
      [
        "variant",
        "metric",
        "direction",
        "threshold",
        "good_n",
        "stop_n",
        "retained_good_n",
        "rejected_stop_n",
        "retained_n",
        "balanced_accuracy_pct",
        "good_retention_pct",
        "stop_recall_pct",
        "retained_good_rate_pct",
      ],
      filterCutRows,
    ),
  );

  const fallback1hCount = coverageRows.filter(
    (r) => r.bingx_fallback_1h === true,
  ).length;
  const fallback30mCount = coverageRows.filter(
    (r) => r.bingx_fallback_30m === true,
  ).length;
  const missingPriceCount = coverageRows.filter(
    (r) =>
      r.cache_available !== true ||
      Number(r.bingx_1h_closed_candles) === 0 ||
      Number(r.bingx_30m_closed_candles) === 0,
  ).length;
  const baselineNames = ["1h·3·W (текущий)", "30m·3·W (текущий)"];
  const performanceByVariant = variantNames.map((variant) => {
    const matured = allCandidates.filter(
      (row) => row.variant === variant && row.mature,
    );
    const returns = matured.map((row) => row.totalPnlPct);
    const good = matured.filter((row) => row.good).length;
    const meanPnl = returns.length
      ? returns.reduce((sum, value) => sum + value, 0) / returns.length
      : null;
    const goodRate = returns.length ? (good / returns.length) * 100 : null;
    const meanLead = (baseline: string) => {
      if (variant === baseline) return 0;
      const leads = pairRows
        .filter(
          (row) =>
            row.baseline === baseline &&
            row.variant === variant &&
            row.change === "same_movement",
        )
        .map((row) => Number(row.lead_minutes))
        .filter(Number.isFinite);
      return leads.length
        ? leads.reduce((sum, value) => sum + value, 0) / leads.length
        : null;
    };
    return {
      variant,
      maturedN: matured.length,
      goodN: good,
      meanPnl,
      goodRate,
      lead1h: meanLead(baselineNames[0]!),
      lead30m: meanLead(baselineNames[1]!),
    };
  });
  const baselineStats = baselineNames.map(
    (name) => performanceByVariant.find((row) => row.variant === name)!,
  );
  const bothBaselinesMatured = baselineStats.every(
    (row) => row.meanPnl != null && row.goodRate != null,
  );
  const bestMeanBaseline = Math.max(
    ...baselineStats.map((row) => row.meanPnl ?? -Infinity),
  );
  const bestGoodRateBaseline = Math.max(
    ...baselineStats.map((row) => row.goodRate ?? -Infinity),
  );
  const qualifyingAlternatives = bothBaselinesMatured
    ? performanceByVariant
        .filter(
          (row) =>
            !baselineNames.includes(row.variant) &&
            row.maturedN > 0 &&
            row.meanPnl != null &&
            row.goodRate != null &&
            row.meanPnl >= bestMeanBaseline &&
            row.goodRate >= bestGoodRateBaseline &&
            (row.lead1h ?? -Infinity) > 0 &&
            (row.lead30m ?? -Infinity) > 0,
        )
        .sort(
          (a, b) =>
            (b.meanPnl ?? -Infinity) - (a.meanPnl ?? -Infinity) ||
            (b.goodRate ?? -Infinity) - (a.goodRate ?? -Infinity),
        )
    : [];
  const bestObservedVariant = performanceByVariant
    .filter((row) => row.maturedN > 0 && row.meanPnl != null)
    .sort(
      (a, b) =>
        (b.meanPnl ?? -Infinity) - (a.meanPnl ?? -Infinity) ||
        (b.goodRate ?? -Infinity) - (a.goodRate ?? -Infinity),
    )[0];
  const supportedFilterCuts = bestFilterByVariant
    .filter((row) => row.goodN >= 5 && row.stopN >= 5)
    .sort(
      (a, b) =>
        b.balancedAccuracy - a.balancedAccuracy ||
        b.goodRetentionPct - a.goodRetentionPct ||
        b.stopRecallPct - a.stopRecallPct,
    );
  const liveDetectedTimes = live.signals
    .map((r) => Date.parse(r.detected_at))
    .filter(Number.isFinite)
    .sort((a, b) => a - b);
  const summary: string[] = [
    "# IB: 8 вариантов детекции — production-anchored backtest",
    "",
    `- Production DB snapshot: ${dubaiTimestamp(snapshotAt)}.`,
    `- Analysis window: ${dubaiTimestamp(windowStart)} — ${dubaiTimestamp(snapshotAt)}.`,
    "- All report timestamps are displayed in Asia/Dubai (UTC+04:00).",
    `- Current BingX universe after code blocklist: ${meta.symbols.length} active USDT contracts.`,
    `- Market history coverage: ${coverageRows.filter((r) => r.cache_available === true).length}/${meta.symbols.length} cached; BingX volume fallback used for ${fallback1hCount} symbols on 1H and ${fallback30mCount} on 30m; ${missingPriceCount} symbols have missing/empty price history in at least one timeframe (details in \`data_coverage.csv\`).`,
    `- Production live IB signals in window: ${live.signals.length}; detected_at range ${liveDetectedTimes.length ? dubaiTimestamp(liveDetectedTimes[0]!) : "—"} — ${liveDetectedTimes.length ? dubaiTimestamp(liveDetectedTimes.at(-1)!) : "—"}.`,
    `- BingX analysis blocklist: \`isAnalysisBlockedSymbol\` from \`artifacts/api-server/src/lib/excluded-signal-symbols.ts\`; exact blocked symbols: ${ANALYSIS_BLOCKED_SYMBOLS.join(", ")}; prefixes: ${ANALYSIS_BLOCKED_PREFIXES.join(", ")}; USD/USDC quote restrictions are applied.`,
    "- Price source: public BingX swap klines, closed 1h and 30m candles; fetched from 7 days before the 30-day window for p7d context. Volume history (CoinGlass, or BingX futures fallback where applicable) includes the 120-bar VSA warm-up and 72-hour cooldown pre-window. BTC candles were collected separately for BTC 24h context and BTC was excluded from candidate signals.",
    "- Volume source: CoinGlass aggregated futures + spot USD; 30m bars are paired 15m bars. Lucy colours are computed with the production `lucyColour` function; a missing CoinGlass futures history is not inferred as zero, and fallback is BingX futures `volume × close` for the fixed no-data bases and confirmed no-data responses.",
    "- CoinGlass throttle: one request at most every 2 seconds, globally; HTTP 429 waits 90 seconds before retry. No API keys are included in output.",
    "",
    "## Important data boundary",
    "",
    "Historical OI and liquidation histories use the CoinGlass aggregate endpoints; historical funding uses CoinGlass `futures/funding-rate/history` for exchange BingX. Fields stay blank when CoinGlass returned no history. The 5-day paths that have not matured by the production snapshot are marked `open / censored` and are excluded from completed-trade outcome summaries.",
    "",
    "Peak time and exit time are recorded at the close boundary of the candle containing the high/exit. Minimum-before-peak uses only candles strictly before the peak candle; its low is excluded because intrabar high/low order is unknown.",
    "",
    "The user-specified outcome model is allocation-weighted: stop before +10% = −10%; at +10%, 50% core realizes +5 percentage points on total position; the runner has a break-even stop, arms trailing at +20% peak with a 20-point gap; 5-day timeout closes at the last closed bar. OHLC cannot reveal intrabar order, so an already-active stop takes priority over a target; any break-even/trailing stop raised by a candle becomes active on the next candle. Good = core +10% was reached and runner closed above break-even, by trailing or positive timeout.",
    "",
    "## Variant summary",
    "",
    "All variants require every candle in the selected 3- or 4-candle sequence to be green and bright (Lucy O/M/W), with the last candle body ≥2%; 30m variants also cap the last body at 5%. The W variants require the last color to be white; the other variants allow O/M/W. Cooldown is 72 hours per symbol and variant. Current baselines are 1h·3·W and 30m·3·W.",
    "Trades with a missing closed price candle before the 5-day horizon are marked `open / data gap` and excluded from mature outcome statistics; their last-close PnL is only a mark, not a realized result.",
    "",
    "| Variant | Signals | Unique movements | Mature | Data-gap censored | Good | Good % of mature | Stop −10 | Core + B/E | Core + trailing | Timeout 5d | Total PnL % | Mean PnL % | Min | Q1 | Median | Q3 | Max | Mean lead vs 1h current (min) | Mean lead vs 30m current (min) |",
    "|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|",
  ];
  for (const name of variantNames) {
    const rows = allCandidates.filter((r) => r.variant === name);
    const mature = rows.filter((r) => r.mature);
    const completedReturns = mature.map((r) => r.totalPnlPct);
    const sum = completedReturns.reduce((a, b) => a + b, 0);
    const mean = completedReturns.length ? sum / completedReturns.length : null;
    const counts = (outcome: string) =>
      mature.filter((r) => r.outcome === outcome).length;
    const good = mature.filter((r) => r.good).length;
    const ret = [
      quantile(completedReturns, 0),
      quantile(completedReturns, 0.25),
      quantile(completedReturns, 0.5),
      quantile(completedReturns, 0.75),
      quantile(completedReturns, 1),
    ];
    const meanLead = (baseline: string) => {
      if (name === baseline) return 0;
      const values = pairRows
        .filter(
          (row) =>
            row.baseline === baseline &&
            row.variant === name &&
            row.change === "same_movement",
        )
        .map((row) => Number(row.lead_minutes))
        .filter(Number.isFinite);
      return round(
        values.length
          ? values.reduce((a, b) => a + b, 0) / values.length
          : null,
      );
    };
    summary.push(
      `| ${escapeMd(name)} | ${rows.length} | ${uniqueMovements(rows)} | ${mature.length} | ${rows.filter((r) => r.outcome === "open / data gap").length} | ${good} | ${mature.length ? round((good / mature.length) * 100) : "—"} | ${counts("stop −10%")} | ${counts("core + B/E")} | ${counts("core + trailing")} | ${counts("timeout 5d")} | ${round(sum)} | ${round(mean)} | ${round(ret[0])} | ${round(ret[1])} | ${round(ret[2])} | ${round(ret[3])} | ${round(ret[4])} | ${meanLead("1h·3·W (текущий)")} | ${meanLead("30m·3·W (текущий)")} |`,
    );
  }
  summary.push(
    "",
    "## Data-derived recommendation",
    "",
    "The selection rule is fixed before reading outcomes: an alternative qualifies only if it enters earlier than both current baselines on matched movements, has mean matured PnL at least as high as both baselines, and has a good-trade rate at least as high as both. This is an in-sample 30-day comparison, not a forward validation.",
  );
  if (qualifyingAlternatives.length) {
    const chosen = qualifyingAlternatives[0]!;
    summary.push(
      `Recommended variant to evaluate next: **${escapeMd(chosen.variant)}** — ${chosen.maturedN} mature trades, ${chosen.goodN} good (${round(chosen.goodRate)}%), mean ${round(chosen.meanPnl)}%/trade; mean lead ${round(chosen.lead1h)} min vs 1h current and ${round(chosen.lead30m)} min vs 30m current.`,
    );
  } else if (!bothBaselinesMatured) {
    summary.push(
      "At least one current baseline has no mature trade by the production snapshot, so a quality-preserving recommendation cannot be computed.",
    );
  } else if (bestObservedVariant) {
    summary.push(
      `No alternative passed all three criteria above. Keep the current baselines for now; the highest observed mean-PnL variant was **${escapeMd(bestObservedVariant.variant)}** (${bestObservedVariant.maturedN} mature trades, ${bestObservedVariant.goodN} good / ${round(bestObservedVariant.goodRate)}%, mean ${round(bestObservedVariant.meanPnl)}%/trade; lead ${round(bestObservedVariant.lead1h)} min vs 1h current and ${round(bestObservedVariant.lead30m)} min vs 30m current).`,
    );
  } else {
    summary.push(
      "No variant had a mature trade by the production snapshot, so the data cannot rank variants yet.",
    );
  }
  if (supportedFilterCuts.length) {
    const cut = supportedFilterCuts[0]!;
    const operator = cut.direction === "at_or_above" ? "≥" : "≤";
    summary.push(
      `Best one-metric good-vs-stop separation with at least 5 observations in each class: **${escapeMd(cut.variant)}**, \`${cut.metric} ${operator} ${round(cut.threshold, 6)}\`; retained ${cut.goodKept}/${cut.goodN} good (${round(cut.goodRetentionPct)}%), rejected ${cut.stopsRejected}/${cut.stopN} stops (${round(cut.stopRecallPct)}%), retained-sample good rate ${round(cut.retainedGoodRatePct)}%, balanced accuracy ${round(cut.balancedAccuracy * 100)}%. Best observed cut per variant and counts are in \`data_derived_filter_cuts.csv\`; this cut is selected in-sample and needs forward validation.`,
    );
  } else {
    summary.push(
      "No one-metric cut had at least 5 mature good trades and 5 mature −10% stops; the observed sample is too small to recommend a separating filter. See `entry_metrics_good_vs_stops.csv` and `data_derived_filter_cuts.csv`.",
    );
  }
  summary.push(
    "",
    "## Live signal matches",
    "",
    "`live_signal_matches.csv` lists every production signal against each variant, with the same-symbol/within-12-hours match, entry price, time lead, and replay outcome. Variant movements with no live signal within 12 hours are in `missed_by_live.csv`.",
    "",
    "## Pairwise comparisons",
    "",
    "Full movement matching and added/removed entries are in `pairwise_vs_current.csv`; candidates are paired with same-symbol signals within 12 hours. `lead_minutes` is positive when the tested variant enters earlier than its baseline.",
    "",
    "## Entry metrics: good vs stop",
    "",
    "`entry_metrics_good_vs_stops.csv` gives the number, mean, and median for each available metric, separately for good completed trades and −10% stops. Missing CoinGlass history remains blank, not zero.",
    "",
    "## $100 per trade equity and maximum drawdown",
    "",
    "Each closed trade allocates a fixed $100; dollar returns are added to the $100 starting balance with no compounding. `equity_100_per_trade.csv` contains the per-trade curve; `equity_summary_100_per_trade.csv` reports ending balance and maximum drawdown by variant.",
    "",
    "| Variant | Closed trades | Ending balance ($) | Max drawdown ($) | Max drawdown (%) |",
    "|---|---:|---:|---:|---:|",
  );
  const equityRows: Record<string, unknown>[] = [];
  const equityCurveRows: Record<string, unknown>[] = [];
  for (const name of variantNames) {
    const rows = allCandidates
      .filter((r) => r.variant === name && r.mature)
      .sort((a, b) => a.entryAt - b.entryAt);
    let equity = 100;
    let highWater = 100;
    let maxDd = 0;
    let maxDdPct = 0;
    let tradeNumber = 0;
    for (const row of rows) {
      const balanceBefore = equity;
      equity += row.totalPnlPct;
      highWater = Math.max(highWater, equity);
      const dd = highWater - equity;
      maxDd = Math.max(maxDd, dd);
      if (highWater > 0) maxDdPct = Math.max(maxDdPct, (dd / highWater) * 100);
      tradeNumber += 1;
      equityCurveRows.push({
        variant: name,
        trade_number: tradeNumber,
        symbol: row.symbol,
        entry_time_dubai: dubaiTimestamp(row.entryAt),
        outcome: row.outcome,
        trade_pnl_pct: round(row.totalPnlPct),
        trade_pnl_usd: round(row.totalPnlPct),
        balance_before_usd: round(balanceBefore),
        balance_after_usd: round(equity),
        high_water_usd: round(highWater),
        drawdown_usd: round(dd),
        drawdown_pct: round(highWater > 0 ? (dd / highWater) * 100 : 0),
      });
    }
    equityRows.push({
      variant: name,
      closed_trades: rows.length,
      ending_balance_usd: round(equity),
      max_drawdown_usd: round(maxDd),
      max_drawdown_pct: round(maxDdPct),
    });
    summary.push(
      `| ${escapeMd(name)} | ${rows.length} | ${round(equity)} | ${round(maxDd)} | ${round(maxDdPct)} |`,
    );
  }
  await writeFile(
    join(REPORT_DIR, "equity_100_per_trade.csv"),
    toCsv(
      [
        "variant",
        "trade_number",
        "symbol",
        "entry_time_dubai",
        "outcome",
        "trade_pnl_pct",
        "trade_pnl_usd",
        "balance_before_usd",
        "balance_after_usd",
        "high_water_usd",
        "drawdown_usd",
        "drawdown_pct",
      ],
      equityCurveRows,
    ),
  );
  await writeFile(
    join(REPORT_DIR, "equity_summary_100_per_trade.csv"),
    toCsv(
      [
        "variant",
        "closed_trades",
        "ending_balance_usd",
        "max_drawdown_usd",
        "max_drawdown_pct",
      ],
      equityRows,
    ),
  );

  summary.push("", "## Evidence: first three raw rows per variant", "");
  for (const name of variantNames) {
    summary.push(`### ${name}`, "");
    const rows = trades
      .filter((r) => r.variant === name)
      .sort((a, b) =>
        String(a.entry_time_dubai).localeCompare(String(b.entry_time_dubai)),
      )
      .slice(0, 3);
    if (!rows.length) {
      summary.push(
        "No qualifying closed-candle sequence in the collected dataset.",
        "",
      );
      continue;
    }
    summary.push(
      "```csv",
      ...toCsv(tradeHeaders, rows).trimEnd().split("\n"),
      "```",
      "",
    );
  }
  summary.push(
    "## Reproduction and source code",
    "",
    "- Analysis script: `scripts/analysis/ib_variants_2026_12_08.ts`.",
    "- Production detector source snapshot: commit `141c331257c0311129c854139fda508011c52086`.",
    "- Frozen helper source SHA-256: `abneon-volume-gate.ts` `2b2cf52e6c1818a17020294edebb29a6e0b80f0076348e86388b170333a15913`; `cg-symbol-alias.ts` `5d0038cbc8f88edcc173f2e051fc0fd7434c4caf621786008a5488ec5c626e69`; `excluded-signal-symbols.ts` `04fd1c9cf5d88050c6e9e6cd93aa635ab22bb8484ae51104137571f64edf7d3d`; `bingx-volume-fallback.ts` `4da103a6f1f986e6996bcb381e8f47c7c7982215623f45ccd6d5840bdf172e01`; `ib-vsa-seq.ts` `edcc30b3a7b00cced6c6b69e27f8f9328ef5268d268d9838ab852233158a3e98`; `coinglass_taker.ts` `749353f919a125f46c313727f615215dab1d2ca9f8849e5ac9f0b4ad97d23205`; `coinglass_spot_taker.ts` `fb1d12d4d8f841090666e19864869d2b2c1da31c8b82ad7e39bd5332300be458`.",
  );
  summary.push(
    "",
    "### Production SQL",
    "",
    "The production snapshot is shown as `2026-12-08 11:22:59.129352+04:00`; the tracked-signal payload was fetched in `id` pages of 20 for this fixed 30-day cohort. `live_ib_signals.csv` retains the 78 schema `entry_*` columns, including blanks, plus the nested entry and IB decision JSON.",
    "",
    "```sql",
    "SELECT now();",
    "SELECT count(*) AS ib_rows, min(detected_at) AS min_detected_at, max(detected_at) AS max_detected_at, max(id) AS max_id",
    "FROM tracked_signals",
    "WHERE sentiment_key='impulse_buy'",
    "  AND detected_at >= TIMESTAMPTZ '2026-11-08 11:22:59.129352+04:00'",
    "  AND detected_at <= TIMESTAMPTZ '2026-12-08 11:22:59.129352+04:00';",
    "SELECT column_name FROM information_schema.columns",
    "WHERE table_schema='public' AND table_name='tracked_signals'",
    "  AND column_name LIKE 'entry\\_%' ESCAPE '\\'",
    "ORDER BY ordinal_position;",
    "```",
    "",
    "- CoinGlass volume calls mirror the bot endpoints `futures/aggregated-taker-buy-sell-volume/history` and `spot/aggregated-taker-buy-sell-volume/history`, `exchange_list` from supported-exchange lists, aliased base symbol, `interval=1h` or `15m`, and limits sized to include 72 hours before the analysis window plus the 120-bar VSA warm-up. Entry metrics use `futures/open-interest/aggregated-history?interval=1h&limit=840`, `futures/liquidation/aggregated-history?interval=1h&limit=840`, and `futures/funding-rate/history&exchange=BingX&interval=8h&limit=100`.",
    "- Bot code paths/functions: `loadIbSeqVolumes` in `artifacts/api-server/src/lib/ib-vsa-seq.ts`; `lucyColour` in `artifacts/api-server/src/lib/abneon-volume-gate.ts`; `getAggFuturesTakerHistory` / `getAggSpotTakerHistory` in `coinglass_taker.ts` / `coinglass_spot_taker.ts`; `isAnalysisBlockedSymbol` in `excluded-signal-symbols.ts`; fallback list in `bingx-volume-fallback.ts`.",
    "- Detector logic and helper functions are copied into the script from the pinned source commit. Volume aggregation mirrors `loadIbSeqVolumes`: CoinGlass futures are required, missing spot contributes zero, and a 30m bar requires both paired 15m futures bars. Request parameters and fallback policy were checked against the pinned files.",
    "- Output files: `trades_all_variants.csv`, `live_ib_signals.csv`, `live_signal_matches.csv`, `missed_by_live.csv`, `data_coverage.csv`, `pairwise_vs_current.csv`, `entry_metrics_good_vs_stops.csv`, `data_derived_filter_cuts.csv`, `equity_100_per_trade.csv`, `equity_summary_100_per_trade.csv`, `collection_errors.json`.",
  );
  await writeFile(join(REPORT_DIR, "summary.md"), summary.join("\n") + "\n");
  await writeFile(
    join(REPORT_DIR, "collection_errors.json"),
    JSON.stringify(errors, null, 2),
  );
  console.log(
    `Analysis finished: ${allCandidates.length} variant trades across ${variantNames.length} variants.`,
  );
}

async function main(): Promise<void> {
  const mode = process.argv[2] ?? "analyze";
  if (mode === "collect") {
    const live = parseLiveSignals();
    await collect(live.snapshotAt, live.windowStart);
  } else if (mode === "analyze") {
    await analyze();
  } else {
    throw new Error("Expected mode: collect or analyze");
  }
}

main().catch((error) => {
  console.error(error instanceof Error ? error.message : String(error));
  process.exitCode = 1;
});
