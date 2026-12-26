/**
 * Owner 2026-12-06 (PDB): the ONLY rejection reasons the live rules can produce today, per live pattern and stage.
 * The PDB shows these (with zero counts too) and nothing else: reasons of retired rules (old 30m Impulse Buy, range
 * Stealth, R8 ABNeon, removed LC filters) are not shown. Keep this list in step with the code when a rule changes.
 * A reason the live code writes but that is missing here is still shown (as «нет в справочнике») once it appears
 * after the server start, so a gap in this list cannot hide a real rejection.
 */
export type PdbReasonDef = {
  code: string;
  prefix?: true;
  kind?: "deferred" | "watching" | "info";
};
export type PdbStageDef = { title: string; reasons: PdbReasonDef[] };
export type PdbPatternDef = {
  key: string;
  rule: string;
  stages: PdbStageDef[];
};

const r = (code: string, kind?: PdbReasonDef["kind"]): PdbReasonDef =>
  kind ? { code, kind } : { code };

/** Synthetic: counted in memory by the IB cycle (coins whose 1H candles failed the price part), not stored per coin. */
export const IB_PRICE_NOT_QUALIFIED = "ib_seq_price_not_qualified";

export const PDB_CATALOG: PdbPatternDef[] = [
  {
    key: "impulse_buy",
    rule: "Одна детекция на 1ч (с 11.12) — импульс в пампе с подтверждением. Свеча X: зелёная, тело ≥2%; Lucy's VSA X яркая (оранжевая, фиолетовая или белая); закрытие X ≥ +50% к закрытию X−24; OI CoinGlass (1ч) X ≥ +20% к X−4. Затем до 24 ч ждём +2% от закрытия X — вход по рынку; −10% раньше или 24 ч — отмена. Выход (с 12.12): стоп −10%, Б/У +5%, трейлинг с +10% на 5 п.п., 4 дня (до 12.12 — как у LC: Б/У +8%, трейлинг +15/10). Детекция 30м (серия ярких свечей) выключена.",
    stages: [
      {
        title: "Объём Lucy's VSA (1ч)",
        reasons: [r("ib_pump_volume_unavailable"), r("ib_pump_not_bright")],
      },
      {
        title: "OI за 4ч",
        reasons: [r("ib_pump_oi_unavailable"), r("ib_pump_oi_4h_low")],
      },
      {
        title: "Подтверждение +2% (до 24 ч)",
        reasons: [
          r("ib_pump_waiting_confirmation"),
          r("ib_pump_fell_10pct_before_confirmation"),
          r("ib_pump_no_confirmation_24h"),
        ],
      },
      {
        title: "Перед входом",
        reasons: [r("same_symbol_position_open"), r("tracker_failed")],
      },
    ],
  },
  {
    key: "neon_support_bounce",
    rule: "Вход (с 17.12): белая (Lucy's VSA) зелёная 4ч свеча у минимума за 20 дней (минимум свечи не выше минимума предыдущих 120 свечей 4ч +3%), тейкеры фьючерсов на свече продают или в нуле, объём свечи (фьючерсы + спот) не больше ×7 к среднему за 120 свечей, тейкеры спота на свече не продают (нет спота — пропускаем). Вход на закрытии. Дневные зоны и вход «возврат в зону» отключены. Выдача — быстрый цикл через ~40 с после закрытия 4ч, скан — запасной.",
    stages: [
      {
        title: "4ч свеча у минимума за 20 дней",
        reasons: [
          r("abneon_v4_red_4h"),
          r("abneon_v4_no_history"),
          r("abneon_v4_not_at_20d_low"),
        ],
      },
      {
        title: "Объём Lucy's VSA 4ч и тейкеры",
        reasons: [
          r("abneon_white4h_volume_unavailable"),
          r("abneon_white4h_not_white"),
          r("abneon_v4_volume_too_big"),
          r("abneon_v4_futures_takers_unavailable"),
          r("abneon_v4_futures_takers_buying"),
          r("abneon_v4_spot_takers_selling"),
        ],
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
    rule: "ТЕСТ с 26.12 — демо двух детекций по стаканам (сигналы в канал с пометкой ТЕСТ и в торговый бот). Горячий режим: монета на +2% от минимума за 60 мин (цена BingX каждые 15 с) — стаканы всех доступных бирж, спот и фьючерсы, каждые 15 с (не больше 15 монет; монеты с открытым Stealth выходят). Тихая монета (вчерашний оборот CoinGlass ниже медианы 20 дней): старт +3% и за 30 мин на споте съедено крупных продаж ≥ 0,05% капы. Активная монета и монета без суточных данных: старт +4%, стакан спота ±2% (≥ 3 бирж) покупки/продажи ≥ 1,5 и стакан фьючерсов ±2% (≥ 2 бирж) < 1,0. Повтор по монете — на новом старте, не при открытом Stealth. Выход: стоп −15%, Б/У с +5%, 50% на +10%, остаток трейлингом с +50% на 30 п.п., 7 дней.",
    stages: [
      {
        title: "Тихая монета: съеденные крупные продажи на споте",
        reasons: [
          r("stealth_book_quiet_eaten_below_0_05"),
          r("stealth_book_quiet_no_mcap"),
        ],
      },
      {
        title: "Активная монета: стаканы спота и фьючерсов",
        reasons: [
          r("stealth_book_spot_few_exchanges"),
          r("stealth_book_spot_below_1_5"),
          r("stealth_book_fut_few_exchanges"),
          r("stealth_book_fut_bids_ge_asks"),
        ],
      },
      {
        title: "Перед входом",
        reasons: [
          r("stealth_book_stealth_already_open"),
          r("stealth_book_repeat_within_60s"),
          r("stealth_book_fire_failed"),
        ],
      },
    ],
  },
  {
    key: "liquidation_cascade",
    rule: "Одна детекция на 1ч (с 11.12) — капитуляция с подтверждением. Час X: ликвидации лонгов ≥0,1% капы; свеча X или X−1 ≥8%; цена закрытия X ниже максимума за 24 ч на 20% и больше; в этот же час ≥10 монет с ликвидациями лонгов ≥0,01% капы и свечой ≥3%; доля спота в объёме тейкеров часа ≤3%; свеча X яркая по Lucy's VSA 1ч — белая, фиолетовая или оранжевая (с 14.12; нет цвета — нет сигнала). Затем до 24 ч ждём +2% от закрытия X — вход по рынку; если цена раньше упала на −10% или прошло 24 ч — отмена. Старые детекции (15м, обвал с ожиданием, встряска в пампе) выключены.",
    stages: [
      {
        title: "Капитуляция (1ч): данные",
        reasons: [
          r("lc_cap_mcap_unavailable"),
          r("lc_cap_liq_unavailable"),
          r("lc_cap_takers_unavailable"),
        ],
      },
      {
        title: "Капитуляция (1ч): ликвидации, рынок, спот",
        reasons: [
          r("lc_cap_long_liq_below_min"),
          r("lc_cap_market_not_capitulating"),
          r("lc_cap_spot_share_high"),
        ],
      },
      {
        title: "Капитуляция (1ч): яркая свеча Lucy's VSA",
        reasons: [
          r("lc_cap_candle_not_bright"),
          r("lc_cap_lucy_colour_unavailable"),
        ],
      },
      {
        title: "Подтверждение +2% (до 24 ч)",
        reasons: [
          r("lc_cap_waiting_confirmation"),
          r("lc_cap_fell_10pct_before_confirmation"),
          r("lc_cap_no_confirmation_24h"),
        ],
      },
      {
        title: "Перед входом",
        reasons: [r("same_symbol_position_open"), r("tracker_failed")],
      },
    ],
  },
];

export const PDB_LIVE_PATTERN_KEYS = PDB_CATALOG.map((d) => d.key);

/** The catalog code a recorded reason belongs to (exact first, then prefix), or null when it is not a live reason. */
export function pdbCatalogCode(pattern: string, reason: string): string | null {
  const def = PDB_CATALOG.find((d) => d.key === pattern);
  if (!def) return null;
  for (const s of def.stages)
    for (const x of s.reasons)
      if (!x.prefix && x.code === reason) return x.code;
  for (const s of def.stages)
    for (const x of s.reasons)
      if (x.prefix && reason.startsWith(x.code)) return x.code;
  return null;
}

/** Exact codes and prefixes of a pattern, for SQL filters. */
export function pdbCatalogCodes(pattern: string): {
  exact: string[];
  prefixes: string[];
} {
  const def = PDB_CATALOG.find((d) => d.key === pattern);
  const exact: string[] = [];
  const prefixes: string[] = [];
  for (const s of def?.stages ?? [])
    for (const x of s.reasons) (x.prefix ? prefixes : exact).push(x.code);
  return { exact, prefixes };
}

export const PDB_SERVER_STARTED_AT = Date.now();
