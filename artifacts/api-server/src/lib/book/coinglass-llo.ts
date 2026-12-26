/**
 * Large limit orders through CoinGlass (owner 2026-12-22: «крупные заявки Bybit через CoinGlass»), Bybit and Binance,
 * futures and spot. Neither exchange answers the US server directly; the Bybit book is only bands (±1/2/5 %) live.
 *
 *  open   — orders being tracked now: price, side, start / remaining USD, filled USD and trades so far, start time.
 *           /api/futures/orderbook/large-limit-order, /api/spot/orderbook/large-limit-order
 *  ended  — orders whose tracking ended, finished (state 2) or canceled (state 3), filtered by their end time, ≤ 7 days
 *           a request, ≤ 1000 rows (newest first).
 *           /api/futures/orderbook/v2/large-limit-order-history, /api/spot/orderbook/large-limit-order-history
 * CoinGlass thresholds (not ours): futures history — other coins ≥ $50k; spot — other coins ≥ $10k. Every size is
 * kept in USD; % of market cap and of turnover are computed in the analysis.
 * Compact order: [side 1=ask 2=bid, price, startUsd, currentUsd, filledUsd, trades, startMs, lastChangeMs, state, endMs].
 */
import { cgPair } from "./coinglass-books.js";
import { cgTimedFetch } from "../cg_latency.js";
import { getNextCgKey } from "../coinglass_keys.js";

const CG = "https://open-api-v4.coinglass.com";
type Row = Record<string, unknown>;
export type LloOrder = [
  number,
  number,
  number,
  number,
  number,
  number,
  number,
  number,
  number,
  number | null,
];
export const lloStats = {
  requests: 0,
  ok: 0,
  empty: 0,
  failed: 0,
  lastError: null as string | null,
};

async function get(
  path: string,
  params: Record<string, string>,
  endpoint: string,
): Promise<Row[] | null> {
  const key = getNextCgKey();
  if (!key) return null;
  const url = new URL(CG + path);
  for (const [k, v] of Object.entries(params)) url.searchParams.set(k, v);
  lloStats.requests++;
  try {
    const res = await cgTimedFetch(
      url.toString(),
      {
        headers: { "CG-API-KEY": key, Accept: "application/json" },
        signal: AbortSignal.timeout(20_000),
      },
      { priority: "low", endpoint },
    );
    const text = await res.text();
    if (!res.ok) {
      lloStats.failed++;
      lloStats.lastError = `${endpoint}: HTTP ${res.status}`;
      return null;
    }
    const j = JSON.parse(text) as {
      code?: string;
      msg?: string;
      data?: unknown;
    };
    if (j.code !== "0") {
      lloStats.failed++;
      lloStats.lastError = `${endpoint}: ${j.code} ${j.msg ?? ""}`.slice(
        0,
        160,
      );
      return null;
    }
    const data = Array.isArray(j.data) ? (j.data as Row[]) : [];
    if (data.length) lloStats.ok++;
    else lloStats.empty++;
    return data;
  } catch (err) {
    lloStats.failed++;
    lloStats.lastError =
      `${endpoint}: ${err instanceof Error ? err.message : String(err)}`.slice(
        0,
        160,
      );
    return null;
  }
}

const n = (v: unknown) => (Number.isFinite(Number(v)) ? Number(v) : 0);
function compact(r: Row): LloOrder {
  const end = Number(r.order_end_time);
  return [
    n(r.order_side),
    n(r.limit_price),
    Math.round(n(r.start_usd_value)),
    Math.round(n(r.current_usd_value)),
    Math.round(n(r.executed_usd_value)),
    n(r.trade_count),
    n(r.start_time),
    n(r.current_time),
    n(r.order_state),
    Number.isFinite(end) && end > 0 ? end : null,
  ];
}

export type LloExchange = "Bybit" | "Binance";

/** Orders tracked now. null = no pair or the request failed. */
export async function lloOpen(
  coin: string,
  market: "fut" | "spot",
  exchange: LloExchange,
): Promise<LloOrder[] | null> {
  const symbol = await cgPair(coin, market, exchange);
  if (!symbol) return null;
  const path =
    market === "fut"
      ? "/api/futures/orderbook/large-limit-order"
      : "/api/spot/orderbook/large-limit-order";
  const data = await get(
    path,
    { exchange, symbol },
    `llo/open-${exchange}-${market}`,
  );
  return data ? data.map(compact) : null;
}

/**
 * Orders that ended in [from, to): finished and canceled. Pages back by end time while a page is full (1000).
 * null = no pair or every request failed.
 */
export async function lloEnded(
  coin: string,
  market: "fut" | "spot",
  exchange: LloExchange,
  from: number,
  to: number,
): Promise<{ orders: LloOrder[]; failed: number } | null> {
  const symbol = await cgPair(coin, market, exchange);
  if (!symbol) return null;
  const path =
    market === "fut"
      ? "/api/futures/orderbook/v2/large-limit-order-history"
      : "/api/spot/orderbook/large-limit-order-history";
  const out: LloOrder[] = [];
  let failed = 0;
  let ok = 0;
  for (const state of ["2", "3"]) {
    let end = to - 1;
    for (let page = 0; page < 10 && end >= from; page++) {
      const data = await get(
        path,
        {
          exchange,
          symbol,
          state,
          start_time: String(from),
          end_time: String(end),
          limit: "1000",
        },
        `llo/ended-${exchange}-${market}`,
      );
      if (!data) {
        failed++;
        break;
      }
      ok++;
      const orders = data
        .map(compact)
        .filter((o) => o[9] == null || (o[9] >= from && o[9] < to));
      out.push(...orders);
      if (data.length < 1000) break;
      const oldest = Math.min(...orders.map((o) => o[9] ?? Infinity));
      if (!Number.isFinite(oldest)) break;
      end = oldest - 1;
    }
  }
  if (ok === 0) return null;
  const seen = new Set<string>();
  return {
    orders: out.filter((o) => {
      const k = `${o[0]}|${o[1]}|${o[6]}|${o[9]}`;
      return seen.has(k) ? false : (seen.add(k), true);
    }),
    failed,
  };
}
