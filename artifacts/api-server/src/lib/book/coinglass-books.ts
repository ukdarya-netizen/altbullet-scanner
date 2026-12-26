/**
 * Binance and Bybit order books through CoinGlass (the key the bot already pays for). Both exchanges refuse the US
 * server directly.
 *
 *  Binance futures / spot — «Order Book History (Heatmap)»: the full book per price level, one snapshot per minute,
 *    history up to 3 days at 1m, up to 100 snapshots per request (Standard plan and higher).
 *  Bybit futures / spot   — «Pair Order Book Depth History (±Range)»: only the bid / ask USD within ±range % per
 *    minute (no levels). Ranges 1 / 2 / 5 are asked; a range CoinGlass does not return stays empty (marked).
 * All requests are low priority in the shared CoinGlass queue; nothing here blocks a signal.
 */
import { cgTimedFetch } from "../cg_latency.js";
import { getNextCgKey } from "../coinglass_keys.js";
import type { Lv, SourceBook } from "./metrics.js";

const CG = "https://open-api-v4.coinglass.com";
type Row = Record<string, unknown>;
export const cgBookStats = {
  requests: 0,
  ok: 0,
  empty: 0,
  failed: 0,
  bytes: 0,
  lastError: null as string | null,
};

async function cgGet(
  path: string,
  params: Record<string, string>,
  endpoint: string,
  timeoutMs: number,
): Promise<unknown[] | Record<string, unknown> | null> {
  const key = getNextCgKey();
  if (!key) return null;
  const url = new URL(CG + path);
  for (const [k, v] of Object.entries(params)) url.searchParams.set(k, v);
  cgBookStats.requests++;
  try {
    const res = await cgTimedFetch(
      url.toString(),
      {
        headers: { "CG-API-KEY": key, Accept: "application/json" },
        signal: AbortSignal.timeout(timeoutMs),
      },
      { priority: "low", endpoint },
    );
    const text = await res.text();
    cgBookStats.bytes += text.length;
    if (!res.ok) {
      cgBookStats.failed++;
      cgBookStats.lastError = `${endpoint}: HTTP ${res.status}`;
      return null;
    }
    const j = JSON.parse(text) as {
      code?: string;
      msg?: string;
      data?: unknown;
    };
    if (j.code !== "0") {
      cgBookStats.failed++;
      cgBookStats.lastError = `${endpoint}: ${j.code} ${j.msg ?? ""}`.slice(
        0,
        160,
      );
      return null;
    }
    if (j.data == null || (Array.isArray(j.data) && j.data.length === 0))
      cgBookStats.empty++;
    else cgBookStats.ok++;
    return (j.data as unknown[] | Record<string, unknown>) ?? null;
  } catch (err) {
    cgBookStats.failed++;
    cgBookStats.lastError =
      `${endpoint}: ${err instanceof Error ? err.message : String(err)}`.slice(
        0,
        160,
      );
    return null;
  }
}

// ───────────────────────────────────────────────────────────────── pair names (Binance / Bybit)
const pairs: Record<string, Map<string, string>> = {}; // `${market}|${exchange}` → coin → instrument
let pairsAt = 0;
async function loadPairs(): Promise<void> {
  if (Date.now() - pairsAt < 12 * 3_600_000 && Object.keys(pairs).length)
    return;
  for (const market of ["fut", "spot"] as const) {
    const data = await cgGet(
      market === "fut"
        ? "/api/futures/supported-exchange-pairs"
        : "/api/spot/supported-exchange-pairs",
      {},
      "book/pairs",
      20_000,
    );
    if (!data || Array.isArray(data)) continue;
    for (const exchange of ["Binance", "Bybit"]) {
      const list = (data[exchange] as Row[] | undefined) ?? [];
      const m = new Map<string, string>();
      for (const r of list) {
        const id = String(r.instrument_id ?? "");
        const base = String(r.base_asset ?? "");
        const quote = String(r.quote_asset ?? "");
        if (quote !== "USDT" || !id) continue;
        // Plain USDT pairs only (no dated futures); the instrument name wins over the base name.
        if (!/^[A-Z0-9]+USDT$/.test(id)) continue;
        if (!m.has(base)) m.set(base, id);
        m.set(id.slice(0, -4), id);
      }
      if (m.size) pairs[`${market}|${exchange}`] = m;
    }
  }
  pairsAt = Date.now();
}
export async function cgPair(
  coin: string,
  market: "fut" | "spot",
  exchange: "Binance" | "Bybit",
): Promise<string | null> {
  await loadPairs().catch(() => undefined);
  return pairs[`${market}|${exchange}`]?.get(coin) ?? null;
}

const tms = (v: unknown) => {
  const x = Number(v);
  return x < 1e12 ? x * 1000 : x;
};
function parseLevels(v: unknown): Lv[] {
  const out: Lv[] = [];
  if (!Array.isArray(v)) return out;
  for (const l of v) {
    const p = Number(Array.isArray(l) ? l[0] : (l as Row)?.price);
    const q = Number(
      Array.isArray(l) ? l[1] : ((l as Row)?.quantity ?? (l as Row)?.qty),
    );
    if (p > 0 && q > 0) out.push([p, q]);
  }
  return out;
}

/** Binance book per price level, one snapshot per minute (oldest first). `limit` ≤ 100 snapshots per request. */
export async function binanceHeatmap(
  coin: string,
  market: "fut" | "spot",
  opts: { limit?: number; endTime?: number; timeoutMs?: number } = {},
): Promise<SourceBook[] | null> {
  const symbol = await cgPair(coin, market, "Binance");
  if (!symbol) return null;
  const params: Record<string, string> = {
    exchange: "Binance",
    symbol,
    interval: "1m",
    limit: String(Math.min(100, opts.limit ?? 1)),
  };
  if (opts.endTime) params.end_time = String(opts.endTime);
  const data = await cgGet(
    market === "fut"
      ? "/api/futures/orderbook/history"
      : "/api/spot/orderbook/history",
    params,
    `book/binance-heatmap-${market}`,
    opts.timeoutMs ?? 20_000,
  );
  if (!Array.isArray(data)) return null;
  const out: SourceBook[] = [];
  for (const s of data) {
    if (!Array.isArray(s) || s.length < 3) continue;
    out.push({
      ex: "binance",
      market,
      kind: "levels",
      via: "coinglass-heatmap",
      at: tms(s[0]),
      bids: parseLevels(s[1]),
      asks: parseLevels(s[2]),
    });
  }
  return out.sort((a, b) => a.at - b.at);
}

/** Binance heatmap for the last `minutes` (up to 3 days at 1m): several requests of 100 snapshots. */
export async function binanceHeatmapRange(
  coin: string,
  market: "fut" | "spot",
  minutes: number,
): Promise<SourceBook[]> {
  const out: SourceBook[] = [];
  let end = Date.now();
  for (let left = Math.min(minutes, 3 * 1440); left > 0; left -= 100) {
    const part = await binanceHeatmap(coin, market, {
      limit: Math.min(100, left),
      endTime: end,
      timeoutMs: 30_000,
    });
    if (!part || part.length === 0) break;
    out.push(...part);
    end = part[0]!.at - 1;
  }
  const seen = new Set<number>();
  return out
    .filter((b) => (seen.has(b.at) ? false : (seen.add(b.at), true)))
    .sort((a, b) => a.at - b.at);
}

/** Bybit bid / ask USD within ±1 / ±2 / ±5 % per minute (oldest first), one row per minute. */
export async function bybitBands(
  coin: string,
  market: "fut" | "spot",
  limit: number,
): Promise<SourceBook[] | null> {
  const symbol = await cgPair(coin, market, "Bybit");
  if (!symbol) return null;
  const path =
    market === "fut"
      ? "/api/futures/orderbook/ask-bids-history"
      : "/api/spot/orderbook/ask-bids-history";
  const byMinute = new Map<number, SourceBook>();
  for (const range of ["1", "2", "5"]) {
    const data = await cgGet(
      path,
      {
        exchange: "Bybit",
        symbol,
        interval: "1m",
        limit: String(Math.min(1000, limit)),
        range,
      },
      `book/bybit-bands-${market}`,
      20_000,
    );
    if (!Array.isArray(data)) continue;
    for (const r of data as Row[]) {
      const at = tms(r.time);
      // ex «bybit-bands»: CoinGlass bands only; the full Bybit book comes from the nightly archive as «bybit».
      const b = byMinute.get(at) ?? {
        ex: "bybit-bands",
        market,
        kind: "bands",
        via: "coinglass-bands",
        at,
        bandBids: {},
        bandAsks: {},
      };
      b.bandBids![range] = Number.isFinite(Number(r.bids_usd))
        ? Number(r.bids_usd)
        : null;
      b.bandAsks![range] = Number.isFinite(Number(r.asks_usd))
        ? Number(r.asks_usd)
        : null;
      byMinute.set(at, b);
    }
  }
  return [...byMinute.values()].sort((a, b) => a.at - b.at);
}
