/**
 * Owner 2026-12-22 (INIT cab-signal-25591: BingX INIT-USDT traded ~0.20 while the coin was ~0.23 everywhere else):
 * the same coin cannot differ between exchanges by percents. Before a signal is tracked, BingX's price is checked
 * against CoinGlass's aggregated price of the coin the bot analysed; a gap over the limit means the BingX contract is
 * not that coin (or its price is broken) — no signal.
 *
 * Limits of the check (by design): no CoinGlass price, or one older than 5 minutes = no check (the data rules decide
 * elsewhere). The limit is 6 %, not 3 %: CoinGlass's snapshot is refreshed by the scan cycle, and in a capitulation a
 * coin can move a few percent between the snapshot and the fire; the mismatches seen were 10–15 %.
 * BingX multiplier contracts (1000PEPE, 1000000MOG, …) are compared per one coin; a ratio that is a power of ten is a
 * contract scale CoinGlass names differently, not a different coin.
 */
import { getCoinsMarketsOiRow } from "./coinglass_vol24h.js";

export const BINGX_PRICE_MISMATCH = 0.06;

export function bingxPriceMismatch(
  bingxSymbol: string,
  bingxPrice: number,
): { cgPrice: number; pct: number } | null {
  const cg = getCoinsMarketsOiRow(bingxSymbol, 5 * 60_000)?.price ?? null;
  return cg ? priceGap(bingxSymbol, bingxPrice, cg) : null;
}

/** The gap between BingX's price and CoinGlass's, null when within the limit (or a contract scale). */
export function priceGap(
  bingxSymbol: string,
  bingxPrice: number,
  cg: number,
): { cgPrice: number; pct: number } | null {
  if (!(bingxPrice > 0) || !(cg > 0)) return null;
  const base = bingxSymbol.replace(/-?USDT$/i, "").toUpperCase();
  const prefix = base.match(/^(10{2,})(?=[A-Z])/);
  const perCoin = prefix ? bingxPrice / Number(prefix[1]) : bingxPrice;
  const ratio = perCoin / cg;
  // A contract scale CoinGlass names without its multiplier: 10^k within the limit.
  const k = Math.round(Math.log10(ratio));
  if (k !== 0 && Math.abs(ratio / 10 ** k - 1) <= BINGX_PRICE_MISMATCH)
    return null;
  const pct = (ratio - 1) * 100;
  return Math.abs(pct) > BINGX_PRICE_MISMATCH * 100
    ? { cgPrice: cg, pct }
    : null;
}
