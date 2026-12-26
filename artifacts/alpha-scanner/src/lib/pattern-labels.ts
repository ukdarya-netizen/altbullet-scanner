// ── Canonical pattern label map ───────────────────────────────────────────────
// Single source of truth for all pattern display names (frontend mirror).
// Backend source: artifacts/api-server/src/lib/pattern-labels.ts
// Format (owner 2026-12-24, the same everywhere in the interface): {emoji} {English name} — {Русское название} #{sentimentKey}
// The backend file feeds Telegram only and keeps its own format.

// ── Active patterns — currently firing in the scanner ─────────────────────────
export const ACTIVE_PATTERN_KEYS: string[] = [
  "liquidation_cascade",
  "stealth_breakout",
  "neon_support_bounce",
  "impulse_buy",
];

// Retired patterns remain visible only where historical monthly records exist.
// Includes preserved decommissioned keys, which must never be cleaned up.
export const RETIRED_PATTERN_KEYS: string[] = [
  "bullish_accumulation",
  "balanced_grind",
  "price_led_momentum",
  "unknown",
  "anomaly",
  "mexc_pump",
  "aggressive_breakout",
  "bear_trap",
  "distribution",
  "short_squeeze",
  "silent_whale",
  "whale_position",
  "whale_onchain",
  "dip_accumulation",
  "spot_trend_accumulation",
  "spot_divergence",
  "quiet_oi_accumulation",
  "volume_taker",
  "spot_absorption",
  "accumulation_breakout",
  "early_vol_oi",
  "spot_oi4h_build",
  "spot_taker_lead",
  "spot_vol_breakout",
  "spot_momentum_reversal",
  "spot_vol_surge",
  "ob_stack_accumulation",
  "ob_smart_accumulation",
  "trend_accumulation",
  "impulse_breakout",
  "flush_reversal",
  "bid_wall_absorption",
  "liq_magnet_squeeze",
  "exchange_outflow_accum",
  "oversold_reversal",
  "smart_money_divergence",
  "4h_momentum",
  "oi1h_breakout",
  "oi4h_silent_accum",
  "quiet_trend_rider",
  "bearish_pressure",
  "volume_breakout",
  "volume_breakout_spot",
  "volume_breakout_futures",
  "volume_breakout_quiet",
  "volume_breakout_mover",
  "oi24h_accumulation",
  "daily_oi_accum_experiment",
  "bingx_exclusive",
  "whale_watch",
  "whale_futures",
  "whale_futures_early",
  "whale_watch_spot",
  "hidden_accumulation",
  "whale_alert",
  "4h_pullback_continuation",
  "spot_vol_accumulation",
  "demark",
];

export const PATTERN_LABELS: Record<string, string> = {
  // ── Active and legacy-compatible labels ───────────────────────────────────
  bullish_accumulation:
    "📊 Bullish Accumulation — Бычье накопление #bullish_accumulation",
  balanced_grind: "🟡 Balanced Grind — Умеренный широкий рост #balanced_grind",
  stealth_breakout:
    "🔵 Stealth Breakout — Пробой узкого ренджа #stealth_breakout",
  neon_support_bounce:
    "🩷 Neon Support — Отскок от поддержки #neon_support_bounce",
  price_led_momentum:
    "💫 Price Led Momentum — Цена лидирует без OI #price_led_momentum",
  impulse_buy: "⚡ Impulse Buy — Импульсная покупка #impulse_buy",
  liquidation_cascade:
    "💥🔄 Liquidation Cascade — Каскад ликвидаций #liquidation_cascade",
  whale_watch: "🐋 Whale Futures — Киты на фьючерсах #whale_watch",
  liquidation_cascade_bg:
    "💥🔄 Liq Cascade Job — Каскад ликвидаций [L10·фон] #liquidation_cascade_bg",
};

export const STEALTH_PATTERN_TG_LABEL =
  "🔵 Stealth Breakout — Пробой узкого ренджа";

export function getPatternLabel(key: string | null | undefined): string {
  if (!key) return "—";
  return PATTERN_LABELS[key] ?? key;
}

/** Owner 2026-12-26: a TEST signal (order-book Stealth) carries «ТЕСТ» in the pattern name itself, everywhere. */
export const STEALTH_BOOK_TEST_LABEL =
  "🔵 Stealth Breakout — 🧪 ТЕСТ · старт импульса по стаканам";

/** Short label for Telegram — strips " #hashtag" suffix. `entrySource` (a tracked row's) marks TEST signals. */
export function getPatternTgLabel(
  key: string | null | undefined,
  entrySource?: string | null,
): string {
  if (!key) return "—";
  if (
    key === "stealth_breakout" &&
    (entrySource ?? "").includes("stealth_book_test")
  ) {
    if ((entrySource ?? "").endsWith(":quiet"))
      return "🔵 Stealth Breakout — 🧪 ТЕСТ · тихая монета (стаканы)";
    if (
      (entrySource ?? "").endsWith(":active") ||
      (entrySource ?? "").endsWith(":unknown")
    )
      return "🔵 Stealth Breakout — 🧪 ТЕСТ · активная монета (стаканы)";
    return STEALTH_BOOK_TEST_LABEL;
  }
  if (key === "stealth_breakout") return STEALTH_PATTERN_TG_LABEL;
  const full = PATTERN_LABELS[key] ?? key;
  return full.split(" #")[0];
}

/** Badge label for UI — the same «English — Русское» name as everywhere else (owner 2026-12-24), no hashtag. */
export function getPatternBadgeLabel(key: string | null | undefined): string {
  if (!key) return "—";
  return getPatternTgLabel(key);
}
