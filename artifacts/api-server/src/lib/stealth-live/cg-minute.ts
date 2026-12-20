/**
 * Stealth live: CoinGlass (the key the bot already uses). Binance and Bybit refuse the Replit server, so their share
 * comes only through these all-exchange aggregates:
 *  - every minute, all coins: aggregated OI and market cap (coins-markets, ~7 requests — shared with the scanner);
 *  - every minute, the top candidates: futures and spot aggregated taker buy / sell (1m), aggregated liquidations
 *    (1m), aggregated order book bid / ask USD within ±1% and ±5% (futures) and ±1% (spot);
 *  - once a day per coin: aggregated daily turnover, spot and futures, for the «quiet coin» norm (20 days).
 * Every request is low priority in the shared CoinGlass queue; when the queue is backlogged the minute is skipped
 * and the gap is visible in the data (extra.cg = null).
 */
import { logger } from "../logger.js";
import { cgTimedFetch } from "../cg_latency.js";
import { getNextCgKey } from "../coinglass_keys.js";
import { applyCgAlias } from "../cg-symbol-alias.js";
import { coinglassBacklogged } from "../coinglass_governor.js";
import { getAggFuturesTakerExchanges } from "../coinglass_taker.js";
import { getAllSpotExchanges, getAllFuturesExchanges } from "../coinglass-exchanges.js";
import { refreshCoinsMarketsOi, getCoinsMarketsOiRow } from "../coinglass_vol24h.js";
import type { OiMcap } from "./store.js";

const CG = "https://open-api-v4.coinglass.com";
type Row = Record<string, unknown>;

async function cgGet(path: string, params: Record<string, string>, endpoint: string): Promise<Row[] | null> {
  const key = getNextCgKey();
  if (!key) return null;
  const url = new URL(CG + path);
  for (const [k, v] of Object.entries(params)) url.searchParams.set(k, v);
  try {
    const res = await cgTimedFetch(
      url.toString(),
      { headers: { "CG-API-KEY": key, Accept: "application/json" }, signal: AbortSignal.timeout(15_000) },
      { priority: "low", endpoint },
    );
    if (!res.ok) return null;
    const j = (await res.json()) as { code?: string; data?: unknown };
    if (j.code !== "0" || !Array.isArray(j.data)) return null;
    return j.data as Row[];
  } catch {
    return null;
  }
}

const n = (v: unknown): number | null => {
  const x = Number(v);
  return Number.isFinite(x) ? x : null;
};
const tms = (v: unknown): number => {
  const x = Number(v);
  return x < 1e12 ? x * 1000 : x;
};

/** Aggregated OI and market cap for every coin (one coins-markets load per minute, shared with the scanner). */
export async function oiSnapshot(coins: Iterable<string>): Promise<Map<string, OiMcap>> {
  await refreshCoinsMarketsOi(50_000).catch(() => undefined);
  const out = new Map<string, OiMcap>();
  for (const c of coins) {
    const r = getCoinsMarketsOiRow(c, 3 * 60_000);
    if (r) out.set(c, { oiUsd: r.oiUsd ?? null, mcapUsd: r.mcapUsd ?? null });
  }
  return out;
}

export interface CgCandidateMinute {
  futBuy: number | null;
  futSell: number | null;
  spotBuy: number | null;
  spotSell: number | null;
  liqLong: number | null;
  liqShort: number | null;
  /** Minute of the bars used (null = none); behind the requested minute when CoinGlass lagged. */
  futAt: number | null;
  spotAt: number | null;
  futBook1: { bids: number | null; asks: number | null; at: number } | null;
  futBook5: { bids: number | null; asks: number | null; at: number } | null;
  spotBook1: { bids: number | null; asks: number | null; at: number } | null;
}

/**
 * The bar of minute `minuteMs`, or — when CoinGlass has not finished it yet — the newest earlier bar (its time is
 * recorded, so a lagging value is visible as such).
 */
function pick(rows: Row[] | null, minuteMs: number): Row | null {
  if (!rows || rows.length === 0) return null;
  let best: Row | null = null;
  for (const r of rows) {
    const t = tms(r.time);
    if (t <= minuteMs && (!best || t > tms(best.time))) best = r;
  }
  return best;
}

export async function candidateMinute(coin: string, minuteMs: number): Promise<CgCandidateMinute | null> {
  if (coinglassBacklogged()) return null;
  const symbol = applyCgAlias(coin).toUpperCase();
  const base = { symbol, interval: "1m", limit: "3" };
  const [fut, spot, liq, fb1, fb5, sb1] = await Promise.all([
    cgGet("/api/futures/aggregated-taker-buy-sell-volume/history", { ...base, exchange_list: getAggFuturesTakerExchanges() }, "stealth-live/fut-taker-1m"),
    cgGet("/api/spot/aggregated-taker-buy-sell-volume/history", { ...base, exchange_list: getAllSpotExchanges() }, "stealth-live/spot-taker-1m"),
    cgGet("/api/futures/liquidation/aggregated-history", { ...base, exchange_list: getAllFuturesExchanges() }, "stealth-live/liq-1m"),
    cgGet("/api/futures/orderbook/aggregated-ask-bids-history", { ...base, exchange_list: getAggFuturesTakerExchanges(), range: "1" }, "stealth-live/fut-book-1"),
    cgGet("/api/futures/orderbook/aggregated-ask-bids-history", { ...base, exchange_list: getAggFuturesTakerExchanges(), range: "5" }, "stealth-live/fut-book-5"),
    cgGet("/api/spot/orderbook/aggregated-ask-bids-history", { ...base, exchange_list: getAllSpotExchanges(), range: "1" }, "stealth-live/spot-book-1"),
  ]);
  const f = pick(fut, minuteMs);
  const s = pick(spot, minuteMs);
  const l = pick(liq, minuteMs);
  const book = (rows: Row[] | null) => {
    const r = pick(rows, minuteMs);
    return r ? { bids: n(r.aggregated_bids_usd), asks: n(r.aggregated_asks_usd), at: tms(r.time) } : null;
  };
  return {
    futBuy: f ? n(f.aggregated_buy_volume_usd ?? f.taker_buy_volume_usd) : null,
    futSell: f ? n(f.aggregated_sell_volume_usd ?? f.taker_sell_volume_usd) : null,
    spotBuy: s ? n(s.aggregated_buy_volume_usd ?? s.taker_buy_volume_usd) : null,
    spotSell: s ? n(s.aggregated_sell_volume_usd ?? s.taker_sell_volume_usd) : null,
    liqLong: l ? n(l.aggregated_long_liquidation_usd) : null,
    liqShort: l ? n(l.aggregated_short_liquidation_usd) : null,
    futAt: f ? tms(f.time) : null,
    spotAt: s ? tms(s.time) : null,
    futBook1: book(fb1),
    futBook5: book(fb5),
    spotBook1: book(sb1),
  };
}

/** Aggregated daily turnover (buy + sell USD) per UTC day for the last `days` closed days: futures and spot. */
export async function dailyTurnover(coin: string, days = 21): Promise<{ day: string; fut: number | null; spot: number | null }[] | null> {
  const symbol = applyCgAlias(coin).toUpperCase();
  const base = { symbol, interval: "1d", limit: String(days + 1) };
  const [fut, spot] = await Promise.all([
    cgGet("/api/futures/aggregated-taker-buy-sell-volume/history", { ...base, exchange_list: getAggFuturesTakerExchanges() }, "stealth-live/fut-taker-1d"),
    cgGet("/api/spot/aggregated-taker-buy-sell-volume/history", { ...base, exchange_list: getAllSpotExchanges() }, "stealth-live/spot-taker-1d"),
  ]);
  if (!fut && !spot) return null;
  const byDay = new Map<string, { fut: number | null; spot: number | null }>();
  const today = new Date().toISOString().slice(0, 10);
  const add = (rows: Row[] | null, k: "fut" | "spot") => {
    for (const r of rows ?? []) {
      const day = new Date(tms(r.time)).toISOString().slice(0, 10);
      if (day >= today) continue;
      const v = (n(r.aggregated_buy_volume_usd ?? r.taker_buy_volume_usd) ?? 0) + (n(r.aggregated_sell_volume_usd ?? r.taker_sell_volume_usd) ?? 0);
      const e = byDay.get(day) ?? { fut: null, spot: null };
      e[k] = v;
      byDay.set(day, e);
    }
  };
  add(fut, "fut");
  add(spot, "spot");
  return [...byDay.entries()].map(([day, v]) => ({ day, ...v }));
}

export function logCgGap(what: string, coin: string): void {
  logger.debug({ coin }, `stealth-live: CoinGlass ${what} unavailable`);
}
