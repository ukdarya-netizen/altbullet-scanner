/** Единый русский словарь причин отказа. Код остаётся только в title. */
export const REJECT_LABELS: Record<string, string> = {
  // Range / Stealth Breakout
  armed_waiting_later_1h_cross: "Ждёт пробоя 1H-свечой",
  armed_fire_in_flight: "Сигнал выдаётся сейчас",
  armed_claim_lost_or_expired: "Захват сигнала потерян или истёк",
  armed_expired: "Взвод истёк",
  armed_structure_consumed: "Структура уже отработана",
  breakout_candle_not_impulse: "Свеча пробоя слабая (тело/бычья)",
  breakout_entry_window_elapsed: "Окно входа после пробоя истекло",
  breakout_rejected_below_level: "Пробой отвергнут: цена ниже уровня",
  breakout_active_waiting_retest: "Пробой идёт, ждёт ретеста",
  breakout_active_waiting_1h_data: "Ждёт данных 1H",
  breakout_active_waiting_30m_data: "Ждёт данных 30m",
  inside_wider_active_range: "Цена всё ещё внутри более широкого диапазона",
  qualified_fire_gate_closed: "Пробой подтверждён, но выдача сигнала закрыта",
  qualified_live_fire_paused: "Пробой подтверждён, но живая выдача остановлена",
  qualified_broadcast_window_conflict:
    "Пробой подтверждён, но окно рассылки занято",
  qualified_duplicate_active_position:
    "Пробой подтверждён, но позиция по токену уже открыта",
  qualified_event_missing: "Пробой подтверждён, но событие не найдено",
  qualified_signal_insert_failed: "Не удалось записать сигнал",
  qualified_signal_insert_nonretryable_error:
    "Не удалось записать сигнал (без повтора)",
  qualified_signal_insert_retryable_error:
    "Не удалось записать сигнал (будет повтор)",
  qualified_tracker_persist_failed: "Не удалось сохранить позицию в трекере",
  qualified_tracker_persist_retryable_error:
    "Не удалось сохранить позицию (будет повтор)",
  armed_qualified_paused:
    "Пробой подтверждён, но вход остановлен (причина не записана)",
  qualified_unfired_retry_window_elapsed:
    "Пробой подтверждён, но вход не состоялся за окно ожидания",
  range_4h_insufficient_history_not_requested: "Мало истории для 4H диапазона",
  range_1h_candles_not_fresh: "1H-свечи устарели",
  range_1h_no_confirmed_range: "Нет подтверждённого 1H-диапазона",
  range_1h_replay_unknown: "Повторный расчёт 1H-диапазона не дал результата",
  range_already_broken_deviation: "Диапазон уже пробит (выход за границу)",
  range_not_confirmed_by_recheck: "Диапазон не подтверждён повторным расчётом",
  range_recheck_unavailable: "Повторный расчёт диапазона недоступен",
  range_too_tall: "Диапазон слишком высокий",
  range_width_below_threshold: "Диапазон слишком узкий",
  breakout_4h_base_volume_over_prior_mean:
    "Базовый объём 4H выше среднего предыдущих",
  insufficient_30m_context_for_fire: "Мало 30m-контекста для выдачи",
  insufficient_30m_klines: "Мало 30m-свечей",
  aggregated_data_unavailable: "Нет агрегированных данных",
  aggregated_volume_unavailable: "Нет агрегированного объёма",
  // ABNeon (Neon Support) / Order Block
  rule_waiting_no_test_yet: "Ждёт касания зоны",
  abneon_money_below_6_of_7_observed: "Деньги не заходят (меньше 6 из 7) — только запись, не блокирует",
  abneon_white4h_not_white: "Маленькая зелёная 4ч у поддержки, но объём Lucy's VSA не белый",
  abneon_white4h_volume_unavailable: "Нет агрегированного объёма 4ч для Lucy's VSA",
  abneon_reclaim_not_white: "Возврат в зону после ложного пробоя, но 4ч-свеча не белая",
  abneon_reclaim_not_first_bright: "Возврат в зону: раньше уже была яркая зелёная 4ч над низом зоны",
  abneon_reclaim_volume_unavailable: "Возврат в зону: нет агрегированного объёма 4ч для Lucy's VSA",
  abneon_money_below_6_of_7: "Деньги не заходят: в плюсе меньше 6 из 7 (OI 4ч, OI 24ч, SNF 4ч, SNF 24ч, тейкеры спота, тейкеры фьючерсов, биды > аски)",
  rule_waiting_waiting_for_buyer: "Ждёт покупателя по Lucy VSA на 4H",
  rule_waiting_awaiting_buyer_data: "Ждёт агрегированные данные 4H для проверки покупателя",
  rule_waiting_no_reaction_yet: "Покупатель подтверждён; ждёт зелёную 1H-свечу",
  rule_waiting_awaiting_touch_4h_close: "Ждёт закрытия 4H-свечи касания",
  rule_waiting_entry_not_fresh: "Подходящая 1H-свеча устарела; ждёт следующую",
  abneon_touch_from_below: "Касание зоны пришло снизу — это пробой, не отскок",
  stealth_neon_level_zone_was_support: "Зона была поддержкой (дневная свеча закрылась выше) — это возврат, не пробой",
  stealth_neon_level_weak_move_24h: "Слабый пробой: закрытие меньше чем на 12% выше минимума за 24 ч",
  ib_crowd_long_ge_70pct: "Толпа уже в лонге: ≥70% счетов Binance в лонгах",
  stealth_neon_level_atr_contracting: "Пробой на затухающей волатильности: ATR14 на 4H ниже ATR50",
  stealth_neon_level_oi1h_below_4pct: "Пробой без новых денег: OI за 1 час вырос меньше чем на 4%",
  stealth_neon_level_oi1h_unavailable: "Нет данных OI за 1 час — пробой ждёт в очереди",
  stealth_neon_level_upper_wick_50pct: "Свеча пробоя с верхней тенью больше половины размаха — пробой выкупили и продали",
  stealth_neon_level_volume_not_bright_after_3_rereads: "Внутри свечи пробоя нет двух часовых зелёных свечей на ярком объёме Lucy's VSA со второй фиолетовой или белой",
  rule_arm_window_over: "48 часов от арма истекли без входа",
  rule_no_buyer_on_touch: "Покупателя на касании не было (свеча касания и две следующие 4H)",
  ib_seq_not_all_bright: "IB: не у всех трёх часовых свечей яркий объём (оранжевый, фиолетовый или белый)",
  ib_seq_last_not_white: "IB: объём последней часовой свечи не белый",
  ib_seq_volume_unavailable: "IB: нет объёма CoinGlass за 123 часа",
  ib_seq_cooldown_72h: "IB: по монете уже был сигнал за последние 72 часа",
  liq_not_decayed: "Ликвидации не стихли: на свече отскока больше 25% пиковой свечи каскада или за час больше 50% часа всплеска",
  liq_decay_unavailable: "Нет данных ликвидаций CoinGlass для проверки затухания",
  white_hour_pending: "Ждём закрытия часовой свечи детекции каскада",
  detection_hour_not_white: "Нет белой красной часовой свечи по Lucy's VSA в часе детекции и 2 часах до него",
  detection_hour_white_green: "Белая часовая свеча есть, но закрылась зелёной",
  white_hour_volume_unavailable: "Нет агрегированного объёма CoinGlass 1h для свечи детекции",
  white_hour_candle_unavailable: "Нет часовой свечи детекции на BingX",
  rule_waiting_reaction_window_over: "Прошло 8 часов после минимума теста; ждёт нового теста",
  rule_closed_4h_under_zone: "4H-свеча закрылась под зоной",
  awaiting_later_1h_reaction: "Ждёт 1H-реакции у поддержки",
  awaiting_later_1h_order_block_reaction: "Ждёт 1H-реакции у OB",
  later_closed_1h_bullish_reaction: "1H-реакция подтверждена",
  later_closed_1h_order_block_reaction: "1H-реакция у OB подтверждена",
  reaction_window_expired: "Окно 1H-реакции истекло",
  support_invalidated_before_reaction: "Поддержка пробита до реакции",
  support_broken_before_entry: "Поддержка пробита до входа",
  oi15m_no_new_money: "OI 15m не вырос больше +0,18% — нет новых денег",
  oi15m_unknown: "Нет данных OI 15m",
  oi15m_no_new_money_observed: "ABNeon: OI 15m не вырос больше +0,18% (только запись)",
  oi15m_unknown_observed: "ABNeon: нет данных OI 15m (только запись)",
  support_not_reached: "Цена не дошла до поддержки",
  no_retested_support: "Нет поддержки с ретестами",
  srv2_touch_without_reaction: "Касание поддержки без реакции",
  srv2_unavailable: "Данные поддержки недоступны",
  missing_frozen_order_block_evidence: "Нет зафиксированных данных блока (OB)",
  order_block_invalidated_below_zone: "OB пробит ниже зоны",
  insufficient_closed_candles: "Мало закрытых свечей",
  signal_persistence_claimed: "Сигнал захвачен для записи",
  // Общие гейты других паттернов
  oi1h_low: "OI 1ч слишком мал",
  oi30m_low: "OI 30м слишком мал",
  prev_oi30m_low: "Предыдущий OI 30м слишком мал",
  oi_low: "OI слишком мал",
  oi_high: "OI слишком высок",
  oi30m_not_recovered: "OI 30м не восстановился",
  oi1h_falling: "OI 1ч падает",
  prev_oi_not_flush: "Прошлый OI не был сбросом",
  rsi1h_high: "RSI 1ч слишком высок",
  price3h_low: "Рост за 3ч слишком мал",
  price3h_high: "Рост за 3ч слишком велик",
  price4h_low: "Рост за 4ч слишком мал",
  price24h_range: "Изменение за 24ч вне диапазона",
  price24h_high: "Рост за 24ч слишком велик",
  vol4h_low: "Объём 4ч слишком мал",
  spot_vol_low: "Спот-объём слишком мал",
  cg_no_data_low: "Нет данных CoinGlass",
  no_pool_row: "Нет строки в пуле",
  not_in_pool: "Токена нет в пуле",
  not_exhausted: "Ликвидации не исчерпаны",
  taker_bearish: "Тейкеры медвежьи",
  cvd_bearish: "CVD медвежий",
  crowd_long: "Толпа в лонгах",
  deepNeg: "Слишком глубокое падение",
  stalePump: "Устаревший памп",
};

const PREFIXES: Array<[string, string]> = [
  [
    "qualified_range_recheck_blocked",
    "Пробой подтверждён, но диапазон не совпал с повторным расчётом Pine",
  ],
  ["armed_awaiting_later_1h_auto_range_breakout", "Ждёт пробоя 1H-диапазона"],
  ["armed_awaiting_later_4h_cross", "Ждёт закрытия 4H-свечи выше уровня"],
  [
    "armed_awaiting_later_1h_cross_with_volume",
    "Ждёт закрытия 1H-свечи выше уровня с объёмом",
  ],
];

/** Возвращает русский текст и исходный код (для title). */
export function rejectReason(code: string | null | undefined): {
  text: string;
  title: string;
  known: boolean;
} {
  const raw = (code ?? "").trim();
  if (!raw) return { text: "—", title: "", known: true };
  const base = raw.split(":")[0]!;
  const suffix = raw.includes(":") ? raw.slice(raw.indexOf(":") + 1) : "";
  const hit =
    REJECT_LABELS[raw] ??
    REJECT_LABELS[base] ??
    PREFIXES.find(([p]) => base.startsWith(p))?.[1];
  if (hit) {
    return {
      text:
        suffix && !PREFIXES.some(([p]) => base.startsWith(p))
          ? `${hit}: ${suffix}`
          : hit,
      title: raw,
      known: true,
    };
  }
  // Уже читаемый текст (кириллица или пробелы) показываем как есть.
  if (/[А-Яа-яЁё]/.test(raw) || /\s/.test(raw)) {
    return { text: raw, title: raw, known: true };
  }
  return {
    text: "Причина отказа (без описания)",
    title: `Неизвестный код: ${raw}`,
    known: false,
  };
}

export function rejectReasonText(code: string | null | undefined): string {
  return rejectReason(code).text;
}
