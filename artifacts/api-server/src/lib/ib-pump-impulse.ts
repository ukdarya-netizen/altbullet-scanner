import { db, patternDecisionSnapshotsTable } from "@workspace/db";
import { and, eq, gte, inArray } from "drizzle-orm";
import { cgTimedFetch } from "./cg_latency.js";
import { CG_SYMBOL_ALIAS } from "./cg-symbol-alias.js";
import { getNextCgKey } from "./coinglass_keys.js";
import type { IbSeqCandle } from "./ib-vsa-seq.js";

/**
 * Impulse Buy — «импульс в пампе» (owner 2026-12-11): the ONLY IB detection. Replaces the 30m VSA-sequence IB.
 *
 * Event on the close of 1H candle X (BingX futures, checked in the hourly LC/IB cycle from +6 min) when ALL hold:
 *   1) X is green with a body ≥ 2% (close / open − 1);
 *   2) Lucy's VSA colour of X is bright — orange, purple or white (O / M / W); volume = CoinGlass aggregated futures +
 *      spot 1H, Lucy's rule (Welkin over 20 candles, grey under the 120-candle average);
 *   3) the coin is pumping: close of X ≥ +50% over the close of X−24;
 *   4) open interest grows with it: CoinGlass aggregated OI (1H close) of X ≥ +20% over X−4.
 * Then the signal waits up to 24 h for confirmation: entry (market) once the price reaches +2% from the close of X;
 * dropped if the price first falls to −10% from the close of X, or after 24 h.
 * Exit = the LC exit from the entry (stop −10%, B.U. from +8%, trailing from +15% at 10 p.p., 4 days) — no core take.
 * One position per coin (trackSignal same-symbol guard); one waiting event per coin.
 *
 * Study (owner 2026-12-11; 15.12.2025–09.12.2026, 1H BingX + CoinGlass volume / OI, non-overlapping per coin):
 * rules 1–3 with the +2% confirmation — 347 trades, +4.99% a trade, 12 of 13 months positive; with rule 4 — 294 trades,
 * +6.10% (Jan–Jun +6.99, Jul–Dec +5.30), stops 36%, all 13 months positive (worst month +6.3% summed), max 3 open at
 * once; month-matched random pick of bright green ≥2% candles +0.5%. The same entries with the IB runner exit (50% at
 * +10%, runner trailing +20 / 20, 72 h) — +3.62%, 10 of 13 months. Not better: liquidation filters (higher average,
 * negative months), 4H series of bright candles (red candles in the series lower the result; no variant had all months
 * positive), entry right away (+2.05%), pullback entries.
 */

export const IB_PUMP_VERSION = "ib_pump_impulse_1h:v1";
export const IB_PUMP_MIN_BODY_PCT = 2;
export const IB_PUMP_MIN_RISE_24H_PCT = 50;
export const IB_PUMP_MIN_OI_4H_PCT = 20;
export const IB_PUMP_BRIGHT = new Set(["O", "M", "W"]);
export const IB_PUMP_CONFIRM_RISE_PCT = 2;
export const IB_PUMP_CANCEL_DROP_PCT = 10;
export const IB_PUMP_CONFIRM_HOURS = 24;
/** 1H candles the price check needs: X−24 … X. */
export const IB_PUMP_CANDLES_1H = 25;
export const IB_PUMP_SOURCE = "ib_pump_impulse";

const H1 = 3_600_000;
const ms = (t: number) => (t < 1e12 ? t * 1000 : t);

export type IbPumpPrice = { bodyPct: number; rise24Pct: number };

/** Price rules 1 and 3 on X = the last closed candle (needs IB_PUMP_CANDLES_1H candles ending at X). */
export function ibPumpPriceCheck(candles: readonly IbSeqCandle[]): {
  pass: boolean;
  price: IbPumpPrice | null;
} {
  if (candles.length < IB_PUMP_CANDLES_1H) return { pass: false, price: null };
  const x = candles[candles.length - 1]!;
  const x24 = candles[candles.length - 1 - 24]!;
  if (!(x.open > 0 && x24.close > 0)) return { pass: false, price: null };
  const price = {
    bodyPct: (x.close / x.open - 1) * 100,
    rise24Pct: (x.close / x24.close - 1) * 100,
  };
  return {
    pass:
      price.bodyPct >= IB_PUMP_MIN_BODY_PCT &&
      price.rise24Pct >= IB_PUMP_MIN_RISE_24H_PCT,
    price,
  };
}

/** CoinGlass aggregated OI change (%) of the 1H candle `candleOpen` vs 4 candles earlier (1H closes); null when missing. */
export async function loadIbPumpOi4h(
  symbol: string,
  candleOpen: number,
): Promise<{
  oi4hPct: number | null;
  oiX: number | null;
  oiX4: number | null;
}> {
  const key = getNextCgKey();
  if (!key) return { oi4hPct: null, oiX: null, oiX4: null };
  const base = symbol.replace("-USDT", "");
  const cg = CG_SYMBOL_ALIAS[base] ?? base;
  try {
    const res = await cgTimedFetch(
      `https://open-api-v4.coinglass.com/api/futures/open-interest/aggregated-history?symbol=${encodeURIComponent(cg)}&interval=1h&limit=8`,
      {
        headers: { "CG-API-KEY": key, Accept: "application/json" },
        signal: AbortSignal.timeout(10_000),
      },
      {
        priority: "high",
        endpoint: "futures/open-interest/aggregated-history",
      },
    );
    if (!res.ok) return { oi4hPct: null, oiX: null, oiX4: null };
    const json = (await res.json()) as {
      code?: string;
      data?: { time: number; close: string | number }[];
    };
    if (json.code !== "0" || !Array.isArray(json.data))
      return { oi4hPct: null, oiX: null, oiX4: null };
    const byTime = new Map(
      json.data.map((r) => [ms(Number(r.time)), Number(r.close)]),
    );
    const oiX = byTime.get(candleOpen) ?? null;
    const oiX4 = byTime.get(candleOpen - 4 * H1) ?? null;
    return {
      oi4hPct: oiX && oiX4 && oiX4 > 0 ? (oiX / oiX4 - 1) * 100 : null,
      oiX,
      oiX4,
    };
  } catch {
    return { oi4hPct: null, oiX: null, oiX4: null };
  }
}

/** One event waiting for the +2% confirmation. */
export type IbPumpPending = {
  symbol: string;
  signalCandle: number;
  signalPrice: number;
  triggerPrice: number;
  cancelPrice: number;
  expiresAt: number;
  metrics: Record<string, unknown>;
};

export const ibPumpWatchKey = (symbol: string, signalCandle: number) =>
  `ib_pump:watch:${symbol}:${signalCandle}`;
export const ibPumpFinalKey = (symbol: string, signalCandle: number) =>
  `ib_pump:${symbol}:${signalCandle}`;

export function ibPumpPendingFrom(
  symbol: string,
  signalCandle: number,
  signalPrice: number,
  metrics: Record<string, unknown>,
): IbPumpPending {
  return {
    symbol,
    signalCandle,
    signalPrice,
    triggerPrice: signalPrice * (1 + IB_PUMP_CONFIRM_RISE_PCT / 100),
    cancelPrice: signalPrice * (1 - IB_PUMP_CANCEL_DROP_PCT / 100),
    expiresAt: signalCandle + H1 + IB_PUMP_CONFIRM_HOURS * H1,
    metrics,
  };
}

/** Waiting events after a restart: «watching» rows of the last 24 h without a final row. */
export async function restoreIbPumpPending(
  now: number,
): Promise<IbPumpPending[]> {
  const rows = await db
    .select({
      eventKey: patternDecisionSnapshotsTable.eventKey,
      entryPrice: patternDecisionSnapshotsTable.entryPrice,
      metrics: patternDecisionSnapshotsTable.entryMetrics,
    })
    .from(patternDecisionSnapshotsTable)
    .where(
      and(
        eq(patternDecisionSnapshotsTable.source, IB_PUMP_SOURCE),
        eq(patternDecisionSnapshotsTable.decisionKind, "watching"),
        gte(
          patternDecisionSnapshotsTable.decisionAt,
          new Date(now - (IB_PUMP_CONFIRM_HOURS + 2) * H1),
        ),
      ),
    );
  const parsed = rows
    .map((r) => {
      const m = r.eventKey.match(/^ib_pump:watch:(.+):(\d+)$/);
      return m && r.entryPrice
        ? {
            symbol: m[1]!,
            signalCandle: Number(m[2]),
            price: Number(r.entryPrice),
            metrics: (r.metrics ?? {}) as Record<string, unknown>,
          }
        : null;
    })
    .filter((x): x is NonNullable<typeof x> => x != null);
  if (parsed.length === 0) return [];
  const finals = await db
    .select({ eventKey: patternDecisionSnapshotsTable.eventKey })
    .from(patternDecisionSnapshotsTable)
    .where(
      inArray(
        patternDecisionSnapshotsTable.eventKey,
        parsed.map((p) => ibPumpFinalKey(p.symbol, p.signalCandle)),
      ),
    );
  const done = new Set(finals.map((f) => f.eventKey));
  return parsed
    .filter((p) => !done.has(ibPumpFinalKey(p.symbol, p.signalCandle)))
    .map((p) => ibPumpPendingFrom(p.symbol, p.signalCandle, p.price, p.metrics))
    .filter((p) => p.expiresAt > now);
}
