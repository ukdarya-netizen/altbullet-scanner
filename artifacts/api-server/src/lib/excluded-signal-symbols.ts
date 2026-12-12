import { sql, type SQLWrapper } from "drizzle-orm";

/**
 * Symbols that remain available as market context and historical data but may
 * not create new trading signals or open positions.
 */
export const STATISTICS_EXCLUDED_SYMBOLS = [
  "MARSCOIN-USDT",
  "APE-USDT",
] as const;

export const EXCLUDED_SIGNAL_SYMBOLS = [
  // Owner 2026-11-13: Bitcoin has its own bot (Bitcoin Margin Master) — no BTC signals in CAB.
  "BTC-USDT",
  "ETH-USDT",
  "BNB-USDT",
  "SOL-USDT",
  "DOGE-USDT",
  "ETC-USDT",
  "BCH-USDT",
  "NCSKECHO2USD-USDT",
  ...STATISTICS_EXCLUDED_SYMBOLS,
] as const;

/** Symbols the scanner must not analyse at all (owner blacklist). */
export const ANALYSIS_BLOCKED_SYMBOLS = [
  // Owner 2026-11-13: BTC is not scanned for signals (its own bot); BTC market context is read directly.
  "BTC-USDT",
  "NCSKECHO2USD-USDT",
  "ETH-USDT",
  "SOL-USDT",
  "DOGE-USDT",
  ...STATISTICS_EXCLUDED_SYMBOLS,
] as const;

const ANALYSIS_BLOCKED_SET = new Set<string>(ANALYSIS_BLOCKED_SYMBOLS);

/**
 * Non-crypto BingX contract families, blocked by prefix: NCSK (stocks/ETF),
 * NCCO (commodities), NCSI (indices), NCFX (currency pairs).
 */
export const ANALYSIS_BLOCKED_PREFIXES = [
  "NCSK",
  "NCCO",
  "NCSI",
  "NCFX",
] as const;

export function isAnalysisBlockedSymbol(symbol: string): boolean {
  const normalized = symbol.trim().toUpperCase();
  const base = normalized.split("-")[0] ?? normalized;
  return (
    ANALYSIS_BLOCKED_SET.has(normalized) ||
    isStatisticsExcludedSymbol(normalized) ||
    // Owner rule: no USD/USDC-denominated tickers or USDC-quoted contracts.
    normalized.endsWith("-USDC") ||
    base.includes("USD") ||
    ANALYSIS_BLOCKED_PREFIXES.some((prefix) => normalized.startsWith(prefix))
  );
}

export const EXCLUDED_SIGNAL_REASON = "symbol_excluded_by_policy";

const EXCLUDED_SIGNAL_SYMBOL_SET = new Set<string>(EXCLUDED_SIGNAL_SYMBOLS);

export function normalizeSignalSymbol(symbol: string): string {
  const normalized = symbol.trim().toUpperCase();
  if (normalized.endsWith("-USDT")) return normalized;
  if (normalized.endsWith("USDT")) {
    return `${normalized.slice(0, -4)}-USDT`;
  }
  return normalized;
}

export function isSignalSymbolExcluded(symbol: string): boolean {
  return (
    EXCLUDED_SIGNAL_SYMBOL_SET.has(normalizeSignalSymbol(symbol)) ||
    isAnalysisBlockedSymbol(symbol)
  );
}

const STATISTICS_EXCLUDED_NORMALIZED_SYMBOLS = new Set(
  STATISTICS_EXCLUDED_SYMBOLS.flatMap((symbol) => {
    const normalized = symbol.replaceAll("-", "");
    return [normalized, normalized.replace(/USDT$/, "")];
  }),
);

export function isStatisticsExcludedSymbol(symbol: string): boolean {
  const normalized = symbol.trim().toUpperCase().replaceAll("-", "");
  return STATISTICS_EXCLUDED_NORMALIZED_SYMBOLS.has(normalized);
}

/** SQL predicate for removing owner-excluded symbols from statistics queries. */
export function statisticsSymbolIncludedSql(column: SQLWrapper) {
  const excluded = [...STATISTICS_EXCLUDED_NORMALIZED_SYMBOLS].map(
    (symbol) => sql`${symbol}`,
  );
  return sql`UPPER(REPLACE(BTRIM(${column}), '-', '')) NOT IN (${sql.join(excluded, sql`, `)})`;
}
