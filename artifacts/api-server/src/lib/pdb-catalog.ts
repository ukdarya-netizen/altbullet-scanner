/**
 * Owner 2026-12-06 (PDB): the ONLY rejection reasons the live rules can produce today, per live pattern and stage.
 * The PDB shows these (with zero counts too) and nothing else: reasons of retired rules (old 30m Impulse Buy, range
 * Stealth, R8 ABNeon, removed LC filters) are not shown. Keep this list in step with the code when a rule changes.
 * A reason the live code writes but that is missing here is still shown (as «нет в справочнике») once it appears
 * after the server start, so a gap in this list cannot hide a real rejection.
 */
export type PdbReasonDef = { code: string; prefix?: true; kind?: "deferred" | "watching" | "info" };
export type PdbStageDef = { title: string; reasons: PdbReasonDef[] };
export type PdbPatternDef = { key: string; rule: string; stages: PdbStageDef[] };

const r = (code: string, kind?: PdbReasonDef["kind"]): PdbReasonDef => (kind ? { code, kind } : { code });
const p = (code: string, kind?: PdbReasonDef["kind"]): PdbReasonDef => (kind ? { code, prefix: true, kind } : { code, prefix: true });

/** Synthetic: counted in memory by the IB cycle (coins with no 1H breakout of the 24 h high, body ≥1%), not stored per coin. */
export const IB_PRICE_NOT_QUALIFIED = "ib_seq_price_not_qualified";

export const PDB_CATALOG: PdbPatternDef[] = [
  {
    key: "impulse_buy",
    rule: "С 10.12 одна детекция на 1ч: часовая свеча зелёная, тело ≥1%, закрылась выше максимума 24 предыдущих часов; за сутки до неё OI (агрегированный CoinGlass) вырос на ≥15%, а цена стояла (±3%); тейкеры фьючерсов за эти 24 часа (включая свечу пробоя) не покупали — чистая покупка ≤ +0,7%; RSI(14) свечи пробоя > 65; сжатие: ширина Боллинджера (20 свечей) часа до пробоя не шире, чем в половине из 120 предыдущих часов. Выход: стоп −10%, 50% на +10% и остаток в Б/У, трейлинг с +20% на 10 п.п., максимум 48 часов, без отмен. Детекция на 30м (3 яркие свечи) убрана.",
    stages: [
      { title: "Цена: пробой максимума 24ч, тело ≥1%, RSI, сжатие", reasons: [r(IB_PRICE_NOT_QUALIFIED, "info"), r("ib_oi_price_drift_gt_3pct"), r("ib_oi_rsi_le_65"), r("ib_oi_not_squeezed")] },
      {
        title: "Набор OI и тейкеры за сутки",
        reasons: [r("ib_oi_oi_unavailable"), r("ib_oi_oi_rise_lt_15pct"), r("ib_oi_takers_unavailable"), r("ib_oi_futures_takers_buying")],
      },
      {
        title: "Перед входом",
        reasons: [r("ib_oi_cooldown_72h"), r("same_symbol_position_open"), r("tracker_failed")],
      },
    ],
  },
  {
    key: "neon_support_bounce",
    rule: "Вход 1: отскок — белая (Lucy's VSA) зелёная 4ч свеча, минимум в дневной зоне поддержки, закрытие над зоной, тело больше 3% и не больше 10%, тейкеры фьючерсов на этой свече продают или в нуле. Вход 2: возврат в зону после закрытия 4ч свечи под зоной — первая яркая зелёная 4ч свеча обратно в зоне, и она белая.",
    stages: [
      {
        title: "Вход 1 — 4ч свеча отскока от дневной зоны",
        reasons: [r("abneon_v4_no_zones"), r("abneon_v4_red_4h"), r("abneon_v4_body_le_3pct"), r("abneon_v4_body_gt_10pct"), r("abneon_v4_no_bounce")],
      },
      {
        title: "Вход 1 — объём Lucy's VSA 4ч",
        reasons: [r("abneon_white4h_volume_unavailable"), r("abneon_white4h_not_white"), r("abneon_v4_futures_takers_unavailable"), r("abneon_v4_futures_takers_buying")],
      },
      {
        title: "Вход 2 — возврат в зону, объём Lucy's VSA 4ч",
        reasons: [r("abneon_reclaim_volume_unavailable"), r("abneon_reclaim_not_first_bright"), r("abneon_reclaim_not_white")],
      },
      {
        title: "Перед входом",
        reasons: [
          r("support_broken_before_entry"),
          r("confirmed_fire_spot_data_unavailable"),
          r("confirmed_fire_mcap_unavailable"),
          r("confirmed_fire_duplicate_or_post_pump"),
          r("qualified_event_not_live_eligible"),
        ],
      },
      {
        title: "Технические",
        reasons: [
          r("neon_evaluation_not_recorded", "deferred"),
          r("neon_evaluation_error", "deferred"),
          r("confirmed_fire_signal_persist_failed"),
          r("confirmed_fire_retryable_error"),
          r("confirmed_fire_unhandled_error"),
        ],
      },
    ],
  },
  {
    key: "stealth_breakout",
    rule: "4ч свеча закрылась над верхом дневной зоны (зона ≥2 пивотов, была сопротивлением), верхняя тень <55% (с 09.12, было <50%); внутри неё две зелёные 1ч свечи подряд с ярким объёмом Lucy's VSA, вторая белая или фиолетовая, и последний час свечи тоже яркий.",
    stages: [
      {
        title: "Пробой дневной зоны на закрытии 4ч",
        reasons: [
          r("stealth_v2_no_4h_close_above_zone"),
          r("stealth_v2_zone_single_pivot"),
          r("stealth_neon_level_zone_was_support"),
          r("stealth_neon_level_upper_wick_50pct"),
        ],
      },
      {
        title: "Объём Lucy's VSA — пара 1ч внутри свечи пробоя",
        reasons: [
          p("stealth_v2_hour_pair_not_bright", "deferred"),
          p("stealth_v2_last_hour_not_bright", "deferred"),
          p("stealth_neon_level_volume_not_bright_after_"),
          r("stealth_neon_level_event_expired_before_volume"),
          r("stealth_v2_passed_waiting_fire", "deferred"),
        ],
      },
      {
        title: "Перед входом",
        reasons: [
          r("stealth_neon_level_event_expired_before_fire"),
          r("stealth_neon_level_active_stealth_duplicate"),
          r("confirmed_fire_duplicate_or_post_pump"),
        ],
      },
      {
        title: "Технические",
        reasons: [
          p("stealth_neon_level_symbol_scan_error", "deferred"),
          p("stealth_neon_level_initial_volume_read_error", "deferred"),
          p("stealth_neon_level_volume_read_error", "deferred"),
          p("stealth_neon_level_scan_retry_expired_after_24h"),
          r("stealth_neon_level_queue_payload_invalid"),
          p("stealth_neon_level_duplicate_check_error"),
          p("stealth_neon_level_fire_exception"),
          r("stealth_neon_level_telegram_enqueue_failed"),
          r("stealth_neon_level_fire_state_transition_failed"),
          r("confirmed_fire_stealth_final_transition_failed"),
          r("confirmed_fire_signal_persist_failed"),
          r("confirmed_fire_retryable_error"),
          r("confirmed_fire_unhandled_error"),
        ],
      },
    ],
  },
  {
    key: "liquidation_cascade",
    rule: "Каскад лонг-ликвидаций; 15м свеча каскада ≥4%; белая (Lucy's VSA) красная 1ч свеча в час детекции или 2 часа до; ликвидации затухли; вход сразу.",
    stages: [
      {
        title: "Поиск каскада",
        reasons: [
          r("aggregated_volume_unavailable"),
          r("quote_volume_below_min"),
          r("ticker_unavailable"),
          r("price_not_dumping"),
          r("liq_data_unavailable"),
          r("long_liq_1h_below_min"),
          r("long_liq_24h_missing_or_zero"),
        ],
      },
      {
        title: "Каскад найден — наблюдение",
        reasons: [r("liq_spike", "watching"), r("liq_order_stream", "watching"), r("no_signal_72h", "info")],
      },
      {
        title: "Проверки каскада",
        reasons: [r("no_liquidations_at_detect"), r("no_price"), r("price24h_crash")],
      },
      {
        title: "Свеча каскада 15м",
        reasons: [r("detection_candle_unavailable"), r("detection_candle_too_small"), r("detection_candle_entry_window_passed")],
      },
      {
        title: "Объём Lucy's VSA — белая или фиолетовая красная 1ч",
        reasons: [
          r("white_hour_candle_unavailable"),
          r("white_hour_volume_unavailable"),
          r("detection_hour_white_green"),
          r("detection_hour_not_white"),
        ],
      },
      { title: "Затухание ликвидаций", reasons: [r("liq_not_decayed")] },
      {
        title: "Перед входом",
        reasons: [r("liquidation_cascade_liq1h_unavailable"), r("same_symbol_position_open")],
      },
    ],
  },
];

export const PDB_LIVE_PATTERN_KEYS = PDB_CATALOG.map((d) => d.key);

/** The catalog code a recorded reason belongs to (exact first, then prefix), or null when it is not a live reason. */
export function pdbCatalogCode(pattern: string, reason: string): string | null {
  const def = PDB_CATALOG.find((d) => d.key === pattern);
  if (!def) return null;
  for (const s of def.stages) for (const x of s.reasons) if (!x.prefix && x.code === reason) return x.code;
  for (const s of def.stages) for (const x of s.reasons) if (x.prefix && reason.startsWith(x.code)) return x.code;
  return null;
}

/** Exact codes and prefixes of a pattern, for SQL filters. */
export function pdbCatalogCodes(pattern: string): { exact: string[]; prefixes: string[] } {
  const def = PDB_CATALOG.find((d) => d.key === pattern);
  const exact: string[] = [];
  const prefixes: string[] = [];
  for (const s of def?.stages ?? []) for (const x of s.reasons) (x.prefix ? prefixes : exact).push(x.code);
  return { exact, prefixes };
}

export const PDB_SERVER_STARTED_AT = Date.now();
