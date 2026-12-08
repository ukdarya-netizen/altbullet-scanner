/** BingX base ticker → CoinGlass base ticker (same asset, different ticker). */
export const CG_SYMBOL_ALIAS: Record<string, string> = {
  USELES: "USELESS",
  // Same asset as MIRA on Binance/Bybit/Gate (verified by matching price).
  MIRANETWORK: "MIRA",
  // OpenEden: BingX OPENEDEN-USDT, Binance / CoinGlass EDEN (2026-12-08: without it every volume read was empty).
  OPENEDEN: "EDEN",
  // 2026-12-08, verified in the CoinGlass supported lists + price against BingX (Δ 0.17% / 0.18% / 1.76%).
  SPACECOIN: "SPACE",
  GENSYN: "AIGENSYN",
  FIGHTID: "FIGHT",
};

export function applyCgAlias(base: string): string {
  return CG_SYMBOL_ALIAS[base] ?? base;
}
