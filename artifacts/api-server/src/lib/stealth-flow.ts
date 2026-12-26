/**
 * Owner 2026-12-25: Stealth detection by all-exchange flow — TEST mode, live (Telegram channel with a «ТЕСТ» mark,
 * dashboard badge, Lucy's Trading Bot gets the signal like any Stealth). Replaces Stealth R signals (its code stays).
 *
 * Found on the recorded impulses of 23–25.12 (CoinGlass 1m of every exchange, incl. Binance / Bybit; 119 starts of
 * +5 % from the 60-min low on 25 coins, 41 of them reached +20 %): a start whose futures takers since the low are
 * ≥ +14 % net buying AND whose aggregated OI grew ≥ +5 % since the low became +20 % in 9 of 10 cases. In-sample, small
 * — a test, not a proven rule.
 *
 * Owner 2026-12-26: the flow is spot + futures takers of every exchange together (test2; on the recorded impulses
 * the same 7 of 8 as futures alone, and CORE 25.12 bought on spot).
 *
 * Every 30 s: BingX futures tickers → a 60-minute ring of closes per coin. Start = price ≥ 1.05 × the lowest close of
 * the last 60 min (checked against BingX 1m candles). For a start: CoinGlass 1m futures takers (all exchanges) and
 * aggregated OI from the low's minute to the last closed minute → fire when net ≥ FLOW_MIN_NET and OI ≥ FLOW_MIN_OI.
 * No second check of a coin for 60 min after a check, no signal while a Stealth of the coin is open, none within 4 h
 * of the last one; at most MAX_CHECKS_PER_RUN CoinGlass checks a run.
 */
import { getFutureTickers, getKlinesRange } from "./bingx.js";
import { cgTimedFetch } from "./cg_latency.js";
import { getNextCgKey } from "./coinglass_keys.js";
import { applyCgAlias } from "./cg-symbol-alias.js";
import { getAggFuturesTakerExchanges } from "./coinglass_taker.js";
import { getAllSpotExchanges } from "./coinglass-exchanges.js";
import { logger } from "./logger.js";

export const STEALTH_FLOW_VERSION =
  "stealth_flow_test2:start5_60m_spotfut_net14_oi5" as const;
export const FLOW_START_PCT = 5;
export const FLOW_MIN_NET = 0.14;
export const FLOW_MIN_OI = 0.05;
const RECHECK_MS = 60 * 60_000;
const REFIRE_MS = 4 * 3_600_000;
const MAX_CHECKS_PER_RUN = 8;
const MIN = 60_000;
const SKIP = /^NC(SK|CO|SI)/;

export interface StealthFlowEvent {
  symbol: string;
  coin: string;
  lowAt: number;
  low: number;
  price: number;
  startPct: number;
  minutesFromLow: number;
  net: number;
  buyUsd: number;
  sellUsd: number;
  futNet: number;
  spotNet: number;
  spotBuyUsd: number;
  spotSellUsd: number;
  oiSince: number;
  oiAtLow: number;
  oiNow: number;
  quoteVolume24h: number;
}

const rings = new Map<string, { m: number[]; c: number[] }>();
const lastCheck = new Map<string, number>();
const lastFire = new Map<string, number>();
export const stealthFlowStatus = {
  runs: 0,
  starts: 0,
  checks: 0,
  fired: 0,
  lastError: null as string | null,
  lastCheck: null as unknown,
};

async function cg(
  path: string,
  params: Record<string, string>,
): Promise<Record<string, unknown>[] | null> {
  const key = getNextCgKey();
  if (!key) return null;
  const url = new URL("https://open-api-v4.coinglass.com" + path);
  for (const [k, v] of Object.entries(params)) url.searchParams.set(k, v);
  const res = await cgTimedFetch(
    url.toString(),
    {
      headers: { "CG-API-KEY": key, Accept: "application/json" },
      signal: AbortSignal.timeout(15_000),
    },
    { priority: "high", endpoint: `stealth-flow${path}` },
  );
  const j = (await res.json().catch(() => ({}))) as {
    code?: string;
    data?: unknown;
  };
  return j.code === "0" && Array.isArray(j.data)
    ? (j.data as Record<string, unknown>[])
    : null;
}
const tms = (v: unknown) => {
  const x = Number(v);
  return x < 1e12 ? x * 1000 : x;
};

/** One pass. `fire` sends the signal (scanner.ts); `hasActive` tells whether the coin has an open Stealth. */
export async function runStealthFlowStep(
  fire: (ev: StealthFlowEvent) => Promise<boolean>,
  hasActive: (symbol: string) => Promise<boolean>,
  now = Date.now(),
): Promise<void> {
  stealthFlowStatus.runs++;
  const minute = Math.floor(now / MIN);
  const tickers = await getFutureTickers();
  const starts: { symbol: string; price: number; qv: number; ratio: number }[] =
    [];
  for (const t of tickers) {
    const sym = t.symbol;
    if (!sym.endsWith("-USDT") || SKIP.test(sym)) continue;
    const price = Number(t.lastPrice);
    if (!(price > 0)) continue;
    let r = rings.get(sym);
    if (!r) {
      r = { m: [], c: [] };
      rings.set(sym, r);
    }
    if (r.m[r.m.length - 1] === minute) r.c[r.c.length - 1] = price;
    else {
      r.m.push(minute);
      r.c.push(price);
    }
    while (r.m.length && r.m[0]! < minute - 60) {
      r.m.shift();
      r.c.shift();
    }
    if (r.m.length < 10) continue;
    let low = Infinity;
    for (let i = 0; i < r.c.length - 1; i++) if (r.c[i]! < low) low = r.c[i]!;
    if (!(low > 0) || price < low * (1 + FLOW_START_PCT / 100)) continue;
    if (
      now - (lastCheck.get(sym) ?? 0) < RECHECK_MS ||
      now - (lastFire.get(sym) ?? 0) < REFIRE_MS
    )
      continue;
    starts.push({
      symbol: sym,
      price,
      qv: Number(t.quoteVolume) || 0,
      ratio: price / low,
    });
  }
  stealthFlowStatus.starts += starts.length;
  // Strongest starts first.
  starts.sort((a, b) => b.ratio - a.ratio);
  for (const s of starts.slice(0, MAX_CHECKS_PER_RUN)) {
    lastCheck.set(s.symbol, now);
    try {
      if (await hasActive(s.symbol)) continue;
      // The low from BingX 1m candles (closes, as the research used).
      const k = await getKlinesRange(s.symbol, "1m", now - 61 * MIN, now);
      const closed = k.filter((x) => x.time + MIN <= now);
      if (closed.length < 30) continue;
      let low = Infinity;
      let lowAt = 0;
      for (const x of closed) {
        const c = Number(x.close);
        if (c > 0 && c < low) {
          low = c;
          lowAt = x.time;
        }
      }
      const startPct = (s.price / low - 1) * 100;
      if (!(low > 0) || startPct < FLOW_START_PCT) continue;
      const coin = applyCgAlias(s.symbol.replace(/-USDT$/, "")).toUpperCase();
      const lastClosed = Math.floor(now / MIN) * MIN;
      // Owner 2026-12-26: the flow is spot AND futures of every exchange together (CORE 25.12: buying was on spot).
      const [tk, oi, sp] = await Promise.all([
        cg("/api/futures/aggregated-taker-buy-sell-volume/history", {
          symbol: coin,
          interval: "1m",
          start_time: String(lowAt),
          end_time: String(lastClosed),
          limit: "100",
          exchange_list: getAggFuturesTakerExchanges(),
        }),
        cg("/api/futures/open-interest/aggregated-history", {
          symbol: coin,
          interval: "1m",
          start_time: String(lowAt - MIN),
          end_time: String(lastClosed),
          limit: "100",
        }),
        cg("/api/spot/aggregated-taker-buy-sell-volume/history", {
          symbol: coin,
          interval: "1m",
          start_time: String(lowAt),
          end_time: String(lastClosed),
          limit: "100",
          exchange_list: getAllSpotExchanges(),
        }),
      ]);
      stealthFlowStatus.checks++;
      if (!tk || !oi || tk.length === 0 || oi.length < 2) {
        stealthFlowStatus.lastCheck = {
          symbol: s.symbol,
          at: new Date(now).toISOString(),
          result: "coinglass_unavailable",
        };
        continue;
      }
      let buy = 0;
      let sell = 0;
      for (const r of tk) {
        const t = tms(r.time);
        if (t < lowAt || t >= lastClosed) continue;
        buy += Number(r.aggregated_buy_volume_usd) || 0;
        sell += Number(r.aggregated_sell_volume_usd) || 0;
      }
      let spotBuy = 0;
      let spotSell = 0;
      for (const r of sp ?? []) {
        const t = tms(r.time);
        if (t < lowAt || t >= lastClosed) continue;
        spotBuy += Number(r.aggregated_buy_volume_usd) || 0;
        spotSell += Number(r.aggregated_sell_volume_usd) || 0;
      }
      const oiSorted = oi
        .map((r) => ({ t: tms(r.time), c: Number(r.close) }))
        .filter((r) => r.c > 0)
        .sort((a, b) => a.t - b.t);
      const oiAtLow =
        oiSorted.find((r) => r.t >= lowAt)?.c ?? oiSorted[0]?.c ?? 0;
      const oiNow = oiSorted[oiSorted.length - 1]?.c ?? 0;
      const futNet = buy + sell > 0 ? (buy - sell) / (buy + sell) : 0;
      const spotNet =
        spotBuy + spotSell > 0
          ? (spotBuy - spotSell) / (spotBuy + spotSell)
          : 0;
      const allTurn = buy + sell + spotBuy + spotSell;
      const net = allTurn > 0 ? (buy + spotBuy - sell - spotSell) / allTurn : 0;
      const oiSince = oiAtLow > 0 ? oiNow / oiAtLow - 1 : 0;
      const ev: StealthFlowEvent = {
        symbol: s.symbol,
        coin,
        lowAt,
        low,
        price: s.price,
        startPct,
        minutesFromLow: Math.round((now - lowAt) / MIN),
        net,
        buyUsd: buy + spotBuy,
        sellUsd: sell + spotSell,
        futNet,
        spotNet,
        spotBuyUsd: spotBuy,
        spotSellUsd: spotSell,
        oiSince,
        oiAtLow,
        oiNow,
        quoteVolume24h: s.qv,
      };
      const pass = net >= FLOW_MIN_NET && oiSince >= FLOW_MIN_OI;
      stealthFlowStatus.lastCheck = {
        symbol: s.symbol,
        at: new Date(now).toISOString(),
        net: Math.round(net * 1000) / 1000,
        futNet: Math.round(futNet * 1000) / 1000,
        spotNet: Math.round(spotNet * 1000) / 1000,
        spotOk: sp != null,
        oiSince: Math.round(oiSince * 1000) / 1000,
        startPct: Math.round(startPct * 10) / 10,
        pass,
      };
      logger.info(
        stealthFlowStatus.lastCheck as Record<string, unknown>,
        "Stealth flow (test): start checked",
      );
      if (!pass) continue;
      if (await fire(ev)) {
        lastFire.set(s.symbol, now);
        stealthFlowStatus.fired++;
      }
    } catch (err) {
      stealthFlowStatus.lastError =
        err instanceof Error ? err.message : String(err);
      logger.warn(
        { err, symbol: s.symbol },
        "Stealth flow (test): check failed",
      );
    }
  }
}
