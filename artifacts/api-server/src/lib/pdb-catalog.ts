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

/** Synthetic: counted in memory by the IB cycle (coins whose 1H candles failed the price part), not stored per coin. */
export const IB_PRICE_NOT_QUALIFIED = "ib_seq_price_not_qualified";

export const PDB_CATALOG: PdbPatternDef[] = [
  {
    key: "impulse_buy",
    rule: "Одна детекция на 1ч (с 11.12) — импульс в пампе с подтверждением. Свеча X: зелёная, тело ≥2%; Lucy's VSA X яркая (оранжевая, фиолетовая или белая); закрытие X ≥ +50% к закрытию X−24; OI CoinGlass (1ч) X ≥ +20% к X−4. Затем до 24 ч ждём +2% от закрытия X — вход по рынку; −10% раньше или 24 ч — отмена. Выход как у LC: стоп −10%, Б/У +8%, трейлинг с +15% на 10 п.п., 4 дня. Детекция 30м (серия ярких свечей) выключена.",
    stages: [
      { title: "Объём Lucy's VSA (1ч)", reasons: [r("ib_pump_volume_unavailable"), r("ib_pump_not_bright")] },
      { title: "OI за 4ч", reasons: [r("ib_pump_oi_unavailable"), r("ib_pump_oi_4h_low")] },
      {
        title: "Подтверждение +2% (до 24 ч)",
        reasons: [r("ib_pump_waiting_confirmation"), r("ib_pump_fell_10pct_before_confirmation"), r("ib_pump_no_confirmation_24h")],
      },
      { title: "Перед входом", reasons: [r("same_symbol_position_open"), r("tracker_failed")] },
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
    rule: "Одна детекция на 1ч (с 11.12) — капитуляция с подтверждением. Час X: ликвидации лонгов ≥0,1% капы; свеча X или X−1 ≥8%; цена закрытия X ниже максимума за 24 ч на 20% и больше; в этот же час ≥10 монет с ликвидациями лонгов ≥0,01% капы и свечой ≥3%; доля спота в объёме тейкеров часа ≤3%. Затем до 24 ч ждём +2% от закрытия X — вход по рынку; если цена раньше упала на −10% или прошло 24 ч — отмена. Вторая детекция — встряска в пампе: рост за 24ч ≥ +50%, цена не дальше 10% от суточного максимума, свеча X или X−1 ≥8%, ликвидации лонгов за час ≥0,03% капы, за прошлые сутки ≥12 часов с такими выносами, покупки тейкеров за сутки ≥2,68 капы, цена не выше 4ч свинг-максимума больше чем на 0,3 ATR; вход сразу на закрытии часа. Старые детекции (15м, обвал с ожиданием) выключены.",
    stages: [
      {
        title: "Капитуляция (1ч): данные",
        reasons: [r("lc_cap_mcap_unavailable"), r("lc_cap_liq_unavailable"), r("lc_cap_takers_unavailable")],
      },
      {
        title: "Капитуляция (1ч): ликвидации, рынок, спот",
        reasons: [r("lc_cap_long_liq_below_min"), r("lc_cap_market_not_capitulating"), r("lc_cap_spot_share_high")],
      },
      {
        title: "Подтверждение +2% (до 24 ч)",
        reasons: [r("lc_cap_waiting_confirmation"), r("lc_cap_fell_10pct_before_confirmation"), r("lc_cap_no_confirmation_24h")],
      },
      {
        title: "Встряска в пампе (1ч): ликвидации, покупки, 4ч структура",
        reasons: [
          r("lc_ps_mcap_unavailable"),
          r("lc_ps_liq_unavailable"),
          r("lc_ps_long_liq_below_min"),
          r("lc_ps_few_flushes_24h"),
          r("lc_ps_takers_unavailable"),
          r("lc_ps_thin_pump"),
          r("lc_ps_structure_4h_unavailable"),
          r("lc_ps_above_4h_swing_high"),
        ],
      },
      { title: "Перед входом", reasons: [r("same_symbol_position_open"), r("tracker_failed")] },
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
