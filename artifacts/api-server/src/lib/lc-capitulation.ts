import { db, patternDecisionSnapshotsTable } from "@workspace/db";
import { and, eq, gte, inArray } from "drizzle-orm";
import { LUCY_LONG_BARS, lucyColour } from "./abneon-volume-gate.js";
import { getAggLiqHistory } from "./coinglass_liquidation.js";
import { getAggSpotTakerHistory } from "./coinglass_spot_taker.js";
import { getAggFuturesTakerHistory } from "./coinglass_taker.js";
import type { IbSeqCandle } from "./ib-vsa-seq.js";

/**
 * Liquidation Cascade — «капитуляция» with confirmation (owner 2026-12-11): the ONLY LC detection. Replaces the old
 * 15m detection, «каскад на обвале» and «встряска в пампе».
 *
 * Event on the close of 1H candle X (BingX futures, checked from +6 min after the close) when ALL hold:
 *   1) CoinGlass aggregated LONG liquidations of X ≥ 0.1% of the market cap (CoinGecko cap scaled to X:
 *      cap × close X / current price);
 *   2) cascade candle: the range (high − low) / open of X or of X−1 ≥ 8%;
 *   3) the coin is down ≥ 20%: close of X vs the highest high of X−23 … X;
 *   4) the market capitulates with it: in hour X at least 10 coins (BingX USDT futures, without BTC and blocked coins,
 *      this coin included) had long liquidations ≥ 0.01% of their cap and a range of X or X−1 ≥ 3%;
 *   5) spot is a small part of the hour: spot taker volume of X ≤ 3% of futures + spot taker volume (CoinGlass
 *      aggregated; futures required, a coin without spot data counts as 0 spot);
 *   6) owner 2026-12-14 (POWER #4177 stop vs TRUTH #4178 +24.7%): candle X is BRIGHT on Lucy's VSA 1H — white, purple
 *      or orange (aggregated futures + spot, as her indicator); no colour = no signal. History 01.01–30.11.2026, LC exit
 *      on the close of X: bright 155 trades +4.88% per trade (Jan–Jun +5.81, Jul–Nov +4.25), not bright 380 trades
 *      +2.35% (+1.88 / +2.62), stops 41% in both.
 * Then the signal waits up to 24 h for confirmation: entry (market) once the price reaches +2% from the close of X;
 * the event is dropped if the price first falls to −10% from the close of X, or after 24 h.
 * Exit = the LC exit from the entry (stop −15% since 2026-12-16 — PATTERN_MAX_STOP in watcher-config.ts; was −10%;
 * B.U. from +8%, trailing from +15% at 10 p.p., 4 days). The −10% pending cancel before the +2% confirmation is unchanged.
 * One position per coin (trackSignal same-symbol guard); one waiting event per coin.
 *
 * Study (owner 2026-12-11; 15.12.2025–09.12.2026, 1H BingX + CoinGlass liquidations / takers, non-overlapping per coin,
 * LC exit): rules 1–5 entering on the close of X — 535 trades, +3.09% per trade, stops 41%, 11 of 13 months positive.
 * With the +2% / 24 h confirmation (stop −10% from the new entry) — 400 trades, +5.03% per trade (Jan–Jun +5.27,
 * Jul–Dec +4.89), stops 38%, all 13 months positive (worst month +10% summed), max 4 positions open at once.
 * Of the 135 events that never confirmed, 134 would have been stops. Exit grid (2304 variants) — wider exits raise the
 * average but bring negative months; the LC exit kept. Not used: partial take (every variant lowers the result).
 */

export const LC_CAP_VERSION = "lc_capitulation_1h:v1";
export const LC_CAP_MIN_LONG_LIQ_PCT_MCAP = 0.1;
export const LC_CAP_MIN_RANGE_PCT = 8;
export const LC_CAP_MAX_DROP_24H_PCT = -20;
export const LC_CAP_MKT_MIN_COINS = 10;
export const LC_CAP_MKT_COIN_MIN_LIQ_PCT_MCAP = 0.01;
export const LC_CAP_MKT_COIN_MIN_RANGE_PCT = 3;
export const LC_CAP_MAX_SPOT_SHARE = 0.03;
export const LC_CAP_CONFIRM_RISE_PCT = 2;
export const LC_CAP_CANCEL_DROP_PCT = 10;
export const LC_CAP_CONFIRM_HOURS = 24;
/** 1H candles the check needs: X−23 … X (24-hour high) — X−1 is inside. */
export const LC_CAP_CANDLES_1H = 24;
export const LC_CAP_SOURCE = "lc_capitulation";
/** Owner 2026-12-14: Lucy's VSA 1H colours of candle X that pass (white, purple, orange). */
export const LC_CAP_BRIGHT_COLOURS: ReadonlySet<string> = new Set([
  "W",
  "M",
  "O",
]);

const H1 = 3_600_000;
const ms = (t: number) => (t < 1e12 ? t * 1000 : t);

export type LcCapPrice = { rangePct: number; drop24Pct: number };

/** Range (%) of the candle at index i: (high − low) / open. */
function rangePct(c: IbSeqCandle): number {
  return c.open > 0 ? ((c.high - c.low) / c.open) * 100 : 0;
}

/** max(range X, range X−1) — used for the coin and for the market count. */
export function lcCapCascRange(candles: readonly IbSeqCandle[]): number | null {
  if (candles.length < 2) return null;
  return Math.max(
    rangePct(candles[candles.length - 1]!),
    rangePct(candles[candles.length - 2]!),
  );
}

/** Price rules 2–3 on X = the last closed candle (needs LC_CAP_CANDLES_1H candles ending at X). */
export function lcCapPriceCheck(candles: readonly IbSeqCandle[]): {
  pass: boolean;
  price: LcCapPrice | null;
} {
  if (candles.length < LC_CAP_CANDLES_1H) return { pass: false, price: null };
  const last = candles[candles.length - 1]!;
  const win = candles.slice(-LC_CAP_CANDLES_1H);
  const hi = Math.max(...win.map((c) => c.high));
  const casc = lcCapCascRange(candles)!;
  const drop24Pct = hi > 0 ? (last.close / hi - 1) * 100 : 0;
  const price = { rangePct: casc, drop24Pct };
  return {
    pass: casc >= LC_CAP_MIN_RANGE_PCT && drop24Pct <= LC_CAP_MAX_DROP_24H_PCT,
    price,
  };
}

/** CoinGlass aggregated long liquidations (USD) of the 1H candle that opened at `candleOpen`; null when unavailable. */
export async function loadLcCapLongLiq(
  symbol: string,
  candleOpen: number,
): Promise<number | null> {
  const rows = await getAggLiqHistory(symbol, "1h", 4).catch(() => null);
  if (!rows) return null;
  const r = rows.find((x) => ms(x.time) === candleOpen);
  return r ? r.longUsd : null;
}

/** Spot share of the taker volume of the 1H candle `candleOpen`: spot / (futures + spot). null without futures data. */
export async function loadLcCapSpotShare(
  symbol: string,
  candleOpen: number,
): Promise<{
  spotShare: number | null;
  futVolUsd: number | null;
  spotVolUsd: number;
  spotMissing: boolean;
}> {
  const [fut, spot] = await Promise.all([
    getAggFuturesTakerHistory(symbol, 4, {
      priority: "high",
      timeoutMs: 20_000,
      interval: "1h",
    }).catch(() => null),
    getAggSpotTakerHistory(symbol, 4, "1h").catch(() => null),
  ]);
  const f = fut?.find((r) => ms(Number(r.time)) === candleOpen);
  const futVolUsd = f ? (Number(f.buy) || 0) + (Number(f.sell) || 0) : null;
  const s = spot?.find((r) => ms(Number(r.time)) === candleOpen);
  const spotVolUsd = s ? (Number(s.buy) || 0) + (Number(s.sell) || 0) : 0;
  if (futVolUsd == null || futVolUsd + spotVolUsd <= 0)
    return { spotShare: null, futVolUsd, spotVolUsd, spotMissing: !s };
  return {
    spotShare: spotVolUsd / (futVolUsd + spotVolUsd),
    futVolUsd,
    spotVolUsd,
    spotMissing: !s,
  };
}

/** Lucy's VSA colour (W/M/O/A/Y/N code) of the 1H candle `candleOpen` from a futures + spot 1H volume map. */
export function lcCapLucyColour(
  volByTime: ReadonlyMap<number, number>,
  candleOpen: number,
): string | null {
  const series: number[] = [];
  for (let k = LUCY_LONG_BARS; k >= 0; k--) {
    const v = volByTime.get(candleOpen - k * H1);
    if (!(v != null && v > 0)) return null;
    series.push(v);
  }
  return lucyColour(series, series.length - 1);
}

/** One event waiting for the +2% confirmation. */
export type LcCapPending = {
  symbol: string;
  /** open time (ms) of candle X */
  signalCandle: number;
  signalPrice: number;
  triggerPrice: number;
  cancelPrice: number;
  expiresAt: number;
  metrics: Record<string, unknown>;
};

export const lcCapWatchKey = (symbol: string, signalCandle: number) =>
  `lc_cap:watch:${symbol}:${signalCandle}`;
export const lcCapFinalKey = (symbol: string, signalCandle: number) =>
  `lc_cap:${symbol}:${signalCandle}`;

export function lcCapPendingFrom(
  symbol: string,
  signalCandle: number,
  signalPrice: number,
  metrics: Record<string, unknown>,
): LcCapPending {
  return {
    symbol,
    signalCandle,
    signalPrice,
    triggerPrice: signalPrice * (1 + LC_CAP_CONFIRM_RISE_PCT / 100),
    cancelPrice: signalPrice * (1 - LC_CAP_CANCEL_DROP_PCT / 100),
    expiresAt: signalCandle + H1 + LC_CAP_CONFIRM_HOURS * H1,
    metrics,
  };
}

/**
 * Waiting events after a restart: «watching» rows of the last 24 h whose final row (fired / expired / rejected)
 * is not written yet. Production DB only (the app's own connection).
 */
export async function restoreLcCapPending(
  now: number,
): Promise<LcCapPending[]> {
  const rows = await db
    .select({
      eventKey: patternDecisionSnapshotsTable.eventKey,
      symbol: patternDecisionSnapshotsTable.symbol,
      entryPrice: patternDecisionSnapshotsTable.entryPrice,
      metrics: patternDecisionSnapshotsTable.entryMetrics,
    })
    .from(patternDecisionSnapshotsTable)
    .where(
      and(
        eq(patternDecisionSnapshotsTable.source, LC_CAP_SOURCE),
        eq(patternDecisionSnapshotsTable.decisionKind, "watching"),
        gte(
          patternDecisionSnapshotsTable.decisionAt,
          new Date(now - (LC_CAP_CONFIRM_HOURS + 2) * H1),
        ),
      ),
    );
  const out: LcCapPending[] = [];
  const parsed = rows
    .map((r) => {
      const m = r.eventKey.match(/^lc_cap:watch:(.+):(\d+)$/);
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
  if (parsed.length === 0) return out;
  const finals = await db
    .select({ eventKey: patternDecisionSnapshotsTable.eventKey })
    .from(patternDecisionSnapshotsTable)
    .where(
      inArray(
        patternDecisionSnapshotsTable.eventKey,
        parsed.map((p) => lcCapFinalKey(p.symbol, p.signalCandle)),
      ),
    );
  const done = new Set(finals.map((f) => f.eventKey));
  for (const p of parsed) {
    if (done.has(lcCapFinalKey(p.symbol, p.signalCandle))) continue;
    const pend = lcCapPendingFrom(p.symbol, p.signalCandle, p.price, p.metrics);
    if (pend.expiresAt > now) out.push(pend);
  }
  return out;
}
