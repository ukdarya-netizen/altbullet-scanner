/**
 * Owner 2026-12-08: coins with no CoinGlass volume take the volume of the BingX futures candles instead
 * (USD = candle volume × close; spot = 0, so Lucy's VSA colours are BingX futures only for them).
 *
 * Used only where a VOLUME is read (Lucy's VSA colours, IB / Stealth hour pair / LC gate, 30m volume multiple,
 * ABNeon volume) — never for taker buy / sell, which BingX candles do not have: taker metrics stay unavailable.
 *
 * A coin uses BingX when it is listed below (checked 2026-12-08: not on CoinGlass, or on CoinGlass without data;
 * AEONBSC: AEON exists but its price could not be matched) or when CoinGlass answered "ok, no data" for it in the
 * last 24 hours (new coins). A rate limit or a timeout never switches a coin to BingX.
 */
import { getKlines } from "./bingx.js";

export const BINGX_VOLUME_BASES = new Set([
  "NIULAI",
  "GATO",
  "JACKET",
  "CITREA",
  "NIUBI",
  "DACITYCOIN",
  "AEONBSC",
]);
const NO_DATA_MS = 24 * 3_600_000;
const BINGX_MAX_LIMIT = 1440;
const noDataUntil = new Map<string, number>();

const baseOf = (symbol: string) => symbol.replace(/-?USDT$/i, "").toUpperCase();
const pairOf = (symbol: string) => `${baseOf(symbol)}-USDT`;

export function usesBingxVolume(symbol: string, nowMs = Date.now()): boolean {
  const b = baseOf(symbol);
  if (BINGX_VOLUME_BASES.has(b)) return true;
  const until = noDataUntil.get(b);
  return until != null && until > nowMs;
}

/** CoinGlass answered code 0 with no rows for this coin. */
export function markCoinglassNoData(symbol: string, nowMs = Date.now()): void {
  if (noDataUntil.size > 5000) noDataUntil.clear();
  noDataUntil.set(baseOf(symbol), nowMs + NO_DATA_MS);
}

/** BingX futures candle volume in USD by candle open time (ms), oldest → newest; null when BingX gives nothing. */
export async function bingxVolumeCandles(
  symbol: string,
  interval: "15m" | "30m" | "1h" | "4h" | "1d",
  limit: number,
): Promise<{ time: number; volumeUsd: number }[] | null> {
  const rows = await getKlines(
    pairOf(symbol),
    interval,
    Math.min(BINGX_MAX_LIMIT, Math.max(1, Math.round(limit))),
  ).catch(() => null);
  if (!rows?.length) return null;
  const out = rows
    .map((k) => ({
      time: Number(k.time),
      volumeUsd: Number(k.volume) * Number(k.close),
    }))
    .filter(
      (r) =>
        Number.isFinite(r.time) &&
        Number.isFinite(r.volumeUsd) &&
        r.volumeUsd >= 0,
    );
  return out.length ? out : null;
}
