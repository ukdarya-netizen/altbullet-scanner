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
  abneon_money_below_6_of_7_observed:
    "Деньги не заходят (меньше 6 из 7) — только запись, не блокирует",
  abneon_white4h_not_white:
    "Зелёная 4ч у минимума за 20 дней, но объём Lucy's VSA не белый",
  abneon_white4h_volume_unavailable:
    "Нет агрегированного объёма 4ч для Lucy's VSA",
  abneon_reclaim_not_white:
    "Возврат в зону после ложного пробоя, но 4ч-свеча не белая",
  abneon_reclaim_not_first_bright:
    "Возврат в зону: раньше уже была яркая зелёная 4ч над низом зоны",
  abneon_reclaim_oi24_below_20pct:
    "Возврат в зону: OI за сутки вырос меньше чем на 20% — новых денег нет",
  abneon_reclaim_oi_up_price_flat:
    "Возврат в зону: OI за сутки +30% и больше, а цена за сутки в пределах ±10% — позиции набраны, цена стоит",
  abneon_reclaim_oi_unavailable:
    "Возврат в зону: нет данных OI CoinGlass за сутки — без входа",
  abneon_reclaim_breakout_through_resistance:
    "Возврат в зону: свеча закрылась выше зоны сопротивления — это пробой, а не отскок",
  abneon_reclaim_close_above_zone:
    "Возврат в зону: свеча закрылась выше своей зоны — это пробой, а не возврат",
  abneon_reclaim_volume_unavailable:
    "Возврат в зону: нет агрегированного объёма 4ч для Lucy's VSA",
  abneon_money_below_6_of_7:
    "Деньги не заходят: в плюсе меньше 6 из 7 (OI 4ч, OI 24ч, SNF 4ч, SNF 24ч, тейкеры спота, тейкеры фьючерсов, биды > аски)",
  rule_waiting_waiting_for_buyer: "Ждёт покупателя по Lucy VSA на 4H",
  rule_waiting_awaiting_buyer_data:
    "Ждёт агрегированные данные 4H для проверки покупателя",
  rule_waiting_no_reaction_yet: "Покупатель подтверждён; ждёт зелёную 1H-свечу",
  rule_waiting_awaiting_touch_4h_close: "Ждёт закрытия 4H-свечи касания",
  rule_waiting_entry_not_fresh: "Подходящая 1H-свеча устарела; ждёт следующую",
  abneon_touch_from_below: "Касание зоны пришло снизу — это пробой, не отскок",
  stealth_neon_level_zone_was_support:
    "Зона была поддержкой (дневная свеча закрылась выше) — это возврат, не пробой",
  stealth_neon_level_weak_move_24h:
    "Слабый пробой: закрытие меньше чем на 12% выше минимума за 24 ч",
  ib_crowd_long_ge_70pct: "Толпа уже в лонге: ≥70% счетов Binance в лонгах",
  stealth_neon_level_atr_contracting:
    "Пробой на затухающей волатильности: ATR14 на 4H ниже ATR50",
  stealth_neon_level_oi1h_below_4pct:
    "Пробой без новых денег: OI за 1 час вырос меньше чем на 4%",
  stealth_neon_level_oi1h_unavailable:
    "Нет данных OI за 1 час — пробой ждёт в очереди",
  stealth_neon_level_upper_wick_50pct:
    "Свеча пробоя с верхней тенью ≥55% размаха (до 09.12 — ≥50%) — пробой выкупили и продали",
  stealth_neon_level_volume_not_bright_after_3_rereads:
    "Внутри свечи пробоя нет двух часовых зелёных свечей на ярком объёме Lucy's VSA со второй фиолетовой или белой",
  rule_arm_window_over: "48 часов от арма истекли без входа",
  rule_no_buyer_on_touch:
    "Покупателя на касании не было (свеча касания и две следующие 4H)",
  ib_pump_volume_unavailable:
    "Импульс в пампе: нет объёма CoinGlass для Lucy's VSA 1ч",
  ib_pump_not_bright: "Импульс в пампе: часовая свеча не яркая по Lucy's VSA",
  ib_pump_oi_unavailable: "Импульс в пампе: нет OI CoinGlass по часам",
  ib_pump_oi_4h_low: "Импульс в пампе: OI за 4ч вырос меньше чем на 20%",
  ib_pump_waiting_confirmation:
    "Импульс в пампе: ждём подтверждения +2% (до 24 ч)",
  ib_pump_fell_10pct_before_confirmation:
    "Импульс в пампе: цена упала на 10% раньше подтверждения — отмена",
  ib_pump_no_confirmation_24h:
    "Импульс в пампе: за 24 ч цена не дала +2% — отмена",
  ib_seq_not_all_bright:
    "IB: не у всех трёх 30м свечей яркий объём (оранжевый, фиолетовый или белый)",
  ib_seq_takers_unavailable:
    "IB: нет тейкеров фьючерсов CoinGlass по сигнальной 30м свече",
  ib_seq_futures_takers_not_positive:
    "IB: тейкеры фьючерсов на сигнальной 30м свече не в плюсе",
  ib_seq_spot_takers_not_positive:
    "IB: тейкеры спота на сигнальной 30м свече не в плюсе",
  ib_seq_cvd_unavailable: "IB: нет дельты (CVD) 15м/30м",
  ib_seq_cvd_not_positive: "IB: дельта (CVD) 15м или 30м не положительная",
  ib_seq_last_not_white:
    "IB (старая 1ч детекция): объём последней свечи не белый",
  ib_seq_volume_unavailable:
    "IB: нет агрегированного объёма CoinGlass (30м; нужна история для Lucy's VSA)",
  ib_seq_last_body_gt_5pct: "IB 30м: тело последней 30м свечи больше 5%",
  ib_seq_cooldown_72h: "IB: по монете уже был сигнал за последние 72 часа",
  liq_not_decayed:
    "Ликвидации не стихли: на свече отскока больше 25% пиковой свечи каскада или за час больше 50% часа всплеска",
  liq_decay_unavailable:
    "Нет данных ликвидаций CoinGlass для проверки затухания",
  white_hour_pending: "Ждём закрытия часовой свечи детекции каскада",
  detection_hour_not_white:
    "Нет белой или фиолетовой красной часовой свечи по Lucy's VSA в часе детекции и 2 часах до него",
  detection_hour_white_green:
    "Белая или фиолетовая часовая свеча есть, но закрылась зелёной",
  white_hour_volume_unavailable:
    "Нет агрегированного объёма CoinGlass 1h для свечи детекции",
  white_hour_candle_unavailable: "Нет часовой свечи детекции на BingX",
  rule_waiting_reaction_window_over:
    "Прошло 8 часов после минимума теста; ждёт нового теста",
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
  oi15m_no_new_money_observed:
    "ABNeon: OI 15m не вырос больше +0,18% (только запись)",
  oi15m_unknown_observed: "ABNeon: нет данных OI 15m (только запись)",
  support_not_reached: "Цена не дошла до поддержки",
  no_retested_support: "Нет поддержки с ретестами",
  srv2_touch_without_reaction: "Касание поддержки без реакции",
  srv2_unavailable: "Данные поддержки недоступны",
  missing_frozen_order_block_evidence: "Нет зафиксированных данных блока (OB)",
  order_block_invalidated_below_zone: "OB пробит ниже зоны",
  insufficient_closed_candles: "Мало закрытых свечей",
  signal_persistence_claimed: "Сигнал захвачен для записи",
  // Owner 2026-12-06: PDB — every reason the bot writes now has a Russian label.
  // Общие
  no_live_pattern_matched:
    "Сетапа нет: паттерн на этой монете в этом цикле не сложился",
  pattern_evaluation_not_scheduled_in_supplemental_scan:
    "Монета в дополнительном скане: паттерн в этом проходе не проверялся",
  pattern_decision_not_recorded: "Решение по паттерну не записано в этом цикле",
  pattern_decommissioned: "Паттерн отключён",
  confirmed_fire_duplicate_or_post_pump:
    "Повтор сигнала или вход уже после пампа",
  ticker_unavailable: "Нет тикера BingX",
  // Общие фильтры (до паттернов)
  spot_vol_unavailable: "Нет спотового объёма CoinGlass",
  mcap_unavailable: "Нет капитализации",
  oi_not_growing_two_cycles: "OI 30м не растёт два цикла подряд",
  oi_history_unavailable: "Нет истории OI CoinGlass",
  contra_oi24h: "OI за 24ч против движения",
  oi24h_below_minus10_daily_dump:
    "OI за 24ч упал больше чем на 10% — дневной слив",
  oi4h_below_minus5: "OI за 4ч упал больше чем на 5% — последние 4ч продажи",
  exhaustedPump: "Памп уже выдохся",
  volume_below_1x_and_price_below_2_5pct:
    "Мало объёма (меньше 1x) или движения цены (меньше 2,5%)",
  spot_fail_low_spot_volume_share: "Мала доля спота в объёме",
  volume_baseline_missing: "Нет базы объёма для сравнения",
  // Impulse Buy
  price24h_below_15: "IB: рост за 24ч меньше 15%",
  long_liq24h_below_47k: "IB: ликвидации лонгов за 24ч меньше $47k",
  volume_lt_1_5x: "IB: объём свечи меньше 1,5x",
  funding_below_minus_0_1pct: "IB: фандинг ниже −0,1%",
  price3h_ge_20pct: "IB: за 3ч уже +20% и больше — поздний вход",
  oi1h_above_20pct: "IB: OI за 1ч вырос больше чем на 20%",
  wyckoff_breakout_without_base: "IB: фаза Вайкоффа — пробой без базы",
  ib_vsa30m_low_volume: "IB: объём 30м-свечи ниже 0,95 среднего за 120 баров",
  ib_vsa30m_climax: "IB: климакс на 30м-свече (белый объём на вершине)",
  impulse_spot_mcap_6_to_15pct: "IB: спотовый объём 6–15% капитализации",
  impulse_spot_taker_netbuy_le_10pct: "IB: чистые покупки тейкеров спота ≤10%",
  spot_taker_sell_dominance: "Спотовые тейкеры продают",
  // Liquidation Cascade
  long_liq_1h_below_min:
    "LC: ликвидации лонгов за 1ч меньше 0,01% капитализации",
  liq_data_unavailable: "LC: нет данных ликвидаций",
  long_liq_24h_missing_or_zero: "LC: нет ликвидаций лонгов за 24ч",
  liq_spike: "LC: всплеск ликвидаций — монета в наблюдении",
  liq_order_stream: "LC: поток ликвидаций — монета в наблюдении",
  detection_candle_too_small: "LC: 15м свеча каскада меньше 4%",
  detection_candle_no_rebound: "LC: на свече детекции нет отскока",
  detection_candle_unavailable: "LC: нет свечи детекции",
  detection_candle_entry_window_passed:
    "LC: 30 минут на вход после свечи каскада прошли",
  price_not_dumping: "LC: цена не падает",
  price24h_crash: "LC: обвал за 24ч глубже −50%",
  lc_no_active_watch_no_cascade_detected: "LC: каскада ликвидаций нет",
  lc_watch_active_no_fire_decision_yet:
    "LC: каскад в наблюдении, решения ещё нет",
  lc_watcher_not_initialized: "LC: наблюдатель каскадов ещё не запущен",
  // ABNeon
  neon_evaluation_not_recorded: "ABNeon: монета в этом цикле не проверялась",
  support_touch_not_reclaimed:
    "ABNeon (старое правило R8, не решает): касание зоны без возврата",
  price_above_support_touch_range:
    "ABNeon (старое правило R8, не решает): цена выше зоны касания",
  r8_entry_replaced_by_white_4h:
    "ABNeon: старый вход R8 отключён, решает белая 4ч-свеча",
  rule_entry_r8: "ABNeon: сработал старый вход R8 (не используется)",
  abneon_zone_was_resistance:
    "ABNeon: зона была сопротивлением, а не поддержкой",
  abneon_v4_wait_4h_close:
    "ABNeon: ждёт закрытия следующей 4ч-свечи (проверка раз в 4 часа)",
  abneon_v4_red_4h: "ABNeon: последняя 4ч-свеча красная",
  abneon_v4_body_le_3pct: "ABNeon: тело 4ч-свечи 3% или меньше (до 17.12)",
  abneon_v4_futures_takers_buying:
    "ABNeon: тейкеры фьючерсов на свече покупают (нужны продажи или ноль)",
  abneon_v4_futures_takers_unavailable:
    "ABNeon: нет данных тейкеров фьючерсов по свече",
  abneon_v4_body_gt_10pct: "ABNeon: тело 4ч-свечи больше 10% (до 17.12)",
  abneon_v4_no_bounce:
    "ABNeon: нет отскока — минимум 4ч-свечи не в дневной зоне или закрытие не над зоной (до 17.12)",
  abneon_v4_body_gt_5pct: "ABNeon: тело 4ч-свечи больше 5% (до 09.12)",
  abneon_v4_body_gt_3pct: "ABNeon: тело 4ч-свечи больше 3% (до 07.12)",
  abneon_v4_not_at_zone:
    "ABNeon: 4ч-свеча не у дневной зоны поддержки (до 09.12)",
  abneon_v4_no_zones: "ABNeon: нет дневных зон (до 17.12)",
  abneon_v4_no_history:
    "ABNeon: меньше 121 закрытой 4ч-свечи — минимум за 20 дней не посчитать",
  abneon_v4_not_at_20d_low:
    "ABNeon: минимум 4ч-свечи выше минимума за 20 дней больше чем на 3%",
  abneon_v4_volume_too_big:
    "ABNeon: объём белой свечи больше ×7 к среднему за 120 свечей — это капитуляция, а не закупка",
  abneon_v4_spot_takers_selling: "ABNeon: тейкеры спота на свече продают",
  flow_observed_taker_net_sell:
    "ABNeon: тейкеры фьючерсов продают (только запись)",
  flow_observed_spot_cvd_negative:
    "ABNeon: CVD спота отрицательный (только запись)",
  flow_observed_spot_cvd_unknown: "ABNeon: нет CVD спота (только запись)",
  neon_claim_lost_or_stealth_precedence:
    "ABNeon: по монете уже сработал Stealth",
  // Stealth R (owner 2026-12-22)
  stealth_r_not_real_resistance:
    "Stealth: закрытие 4ч выше зоны на 2%, но зона не настоящее сопротивление (меньше 2 отбоев за 240 дней или цена уже закрывалась выше)",
  stealth_r_no_real_resistance_broken:
    "Stealth: пробита зона, но не настоящее сопротивление на +2%",
  stealth_r_waiting_cmf:
    "Stealth: пробой есть, ждём устоявшийся объём свечи для CMF (несколько минут)",
  stealth_r_cmf_below_0_15: "Stealth: CMF 4ч не выше 0,15 — нет притока денег",
  stealth_book_quiet_eaten_below_0_05:
    "Stealth ТЕСТ, тихая монета: старт +3%, но за 30 мин на споте съедено крупных продаж меньше 0,05% капы",
  stealth_book_quiet_no_mcap:
    "Stealth ТЕСТ, тихая монета: нет капитализации — съеденные продажи не в чем мерить",
  stealth_book_spot_few_exchanges:
    "Stealth ТЕСТ, активная монета: старт +4%, но стакан спота меньше чем с 3 бирж",
  stealth_book_spot_below_1_5:
    "Stealth ТЕСТ, активная монета: старт +4%, но в стакане спота ±2% покупок меньше чем в 1,5 раза больше продаж",
  stealth_book_fut_few_exchanges:
    "Stealth ТЕСТ, активная монета: стакан фьючерсов меньше чем с 2 бирж",
  stealth_book_fut_bids_ge_asks:
    "Stealth ТЕСТ, активная монета: в стакане фьючерсов ±2% покупок не меньше продаж (толпа в лонгах)",
  stealth_book_stealth_already_open:
    "Stealth ТЕСТ: по монете уже открыт Stealth",
  stealth_book_repeat_within_60s:
    "Stealth ТЕСТ: повтор того же старта меньше чем через 60 с",
  stealth_book_fire_failed:
    "Stealth ТЕСТ: сигнал не открылся (нет цены BingX или ошибка записи) — смотреть логи",
  stealth_r_cmf_volume_unavailable:
    "Stealth: нет агрегированного объёма 4ч для CMF — ждём данных",
  stealth_r_cmf_volume_unavailable_60m:
    "Stealth: объёма для CMF нет час после закрытия — сигнала нет",
  stealth_r_found_too_late:
    "Stealth: пробой найден позже часа после закрытия 4ч (перезапуск) — сигнала нет",
  stealth_r_replaces_v3: "Stealth: событие v3 снято (с 22.12 — Stealth R)",
  stealth_r_signal_already_inserted:
    "Stealth: сигнал по этому пробою уже выдан",
  // Stealth (v3, owner 2026-12-12)
  stealth_v3_rise7d_below_60:
    "Stealth: монета выросла за 7 дней меньше чем на 60%",
  stealth_v3_history_unavailable: "Stealth: нет истории 4ч свечей за 7 дней",
  stealth_v3_waiting_retest:
    "Stealth: пробой есть, ждём возврата цены к уровню (до 48 ч)",
  stealth_v3_closed_under_zone:
    "Stealth: до ретеста 1ч свеча закрылась под зоной — ложный пробой",
  stealth_v3_no_retest_48h: "Stealth: цена не вернулась к уровню за 48 ч",
  stealth_v3_cmf_below_0_15:
    "Stealth: на ретесте CMF 4ч не выше 0,15 — нет притока денег",
  stealth_v3_cmf_volume_unavailable:
    "Stealth: нет агрегированного объёма 4ч для CMF — ждём данных",
  stealth_v3_take_not_above_entry: "Stealth: цена тейка не выше цены входа",
  stealth_v3_old_detection_retired:
    "Stealth: пробой старой детекции снят (с 12.12 — v3)",
  // Stealth (v2)
  stealth_v2_no_4h_close_above_zone:
    "Stealth: 4ч-свеча не закрылась над дневной зоной",
  stealth_v2_zone_single_pivot:
    "Stealth: пробита зона с одним пивотом (нужно ≥2)",
  stealth_v2_waiting_hour_pair:
    "Stealth: пробой есть, ждёт проверки пары часовых свечей",
  stealth_v2_passed_waiting_fire:
    "Stealth: все условия выполнены, сигнал в очереди на выдачу",
  stealth_v2_not_scanned:
    "Stealth: монета ещё не проверялась на закрытии 4ч-свечи",
  stealth_neon_level_event_expired_before_fire:
    "Stealth: пробой устарел до выдачи сигнала",
  stealth_neon_level_active_stealth_duplicate:
    "Stealth: по монете уже открыт Stealth",
  stealth_neon_level_initial_volume_read_error:
    "Stealth: не удалось прочитать объём часовых свечей",
  stealth_neon_level_symbol_scan_error: "Stealth: ошибка проверки свечи",
  stealth_neon_level_scan_retry_expired_after_24h:
    "Stealth: свечу не удалось проверить за 24 часа",
  ib_seq_price_not_qualified:
    "IB: нет трёх зелёных свечей подряд (1ч или 30м) с телом последней ≥2%",
  same_symbol_position_open:
    "По монете уже открыта позиция другого сигнала CAB",
  tracker_failed: "Сигнал не удалось записать (техническая ошибка)",
  confirmed_fire_spot_data_unavailable:
    "Перед выдачей: нет 24ч спотового объёма CoinGlass",
  confirmed_fire_mcap_unavailable: "Перед выдачей: нет капитализации",
  qualified_event_not_live_eligible: "Сетап найден, но не допущен к выдаче",
  neon_evaluation_error: "ABNeon: ошибка проверки монеты",
  confirmed_fire_signal_persist_failed:
    "Сигнал не удалось сохранить (техническая ошибка)",
  confirmed_fire_retryable_error: "Ошибка при выдаче сигнала, будет повтор",
  confirmed_fire_unhandled_error: "Необработанная ошибка при выдаче сигнала",
  stealth_v2_hour_pair_not_bright:
    "Stealth: нет пары ярких 1ч свечей внутри пробоя и последний час не белый зелёный (ждёт перечтения объёма)",
  stealth_v2_last_hour_not_bright:
    "Stealth: яркая пара 1ч свечей была, но последний час перед сигналом не яркий",
  stealth_neon_level_volume_not_bright_after_:
    "Stealth: после всех перечтений пара 1ч свечей так и не яркая",
  stealth_neon_level_event_expired_before_volume:
    "Stealth: пробой устарел, пока ждали объём",
  stealth_neon_level_volume_read_error:
    "Stealth: ошибка чтения объёма 1ч свечей",
  stealth_neon_level_queue_payload_invalid:
    "Stealth: повреждённая запись в очереди",
  stealth_neon_level_duplicate_check_error: "Stealth: ошибка проверки дубля",
  stealth_neon_level_fire_exception: "Stealth: ошибка при выдаче сигнала",
  stealth_neon_level_telegram_enqueue_failed:
    "Stealth: не удалось поставить сообщение в Telegram",
  stealth_neon_level_fire_state_transition_failed:
    "Stealth: не удалось сменить статус кандидата",
  confirmed_fire_stealth_final_transition_failed:
    "Stealth: не удалось завершить выдачу",
  quote_volume_below_min:
    "LC: агрегированный оборот 24ч меньше 0,06% капитализации",
  no_signal_72h: "LC: 72 часа наблюдения прошли без входа",
  no_liquidations_at_detect:
    "LC: в момент обнаружения ликвидаций лонгов не было",
  no_price: "LC: нет текущей цены BingX",
  liquidation_cascade_liq1h_unavailable:
    "LC: нет ликвидаций CoinGlass за 1ч на момент обнаружения",
  lc_cap_mcap_unavailable: "Капитуляция: нет капитализации монеты",
  lc_cap_liq_unavailable: "Капитуляция: нет ликвидаций CoinGlass за час",
  lc_cap_long_liq_below_min:
    "Капитуляция: ликвидации лонгов за час меньше 0,1% капы",
  lc_cap_market_not_capitulating:
    "Капитуляция: рынок не выносит — меньше 10 монет с ликвидациями лонгов за час",
  lc_cap_takers_unavailable:
    "Капитуляция: нет тейкеров фьючерсов CoinGlass за час",
  lc_cap_spot_share_high: "Капитуляция: доля спота в объёме часа больше 3%",
  lc_cap_candle_not_bright:
    "Капитуляция: свеча детекции не яркая по Lucy's VSA 1ч (нужна белая, фиолетовая или оранжевая)",
  lc_cap_lucy_colour_unavailable:
    "Капитуляция: нет цвета Lucy's VSA 1ч для свечи детекции (нет данных — нет сигнала)",
  lc_cap_waiting_confirmation: "Капитуляция: ждём подтверждения +2% (до 24 ч)",
  lc_cap_fell_10pct_before_confirmation:
    "Капитуляция: цена упала на 10% раньше подтверждения — отмена",
  lc_cap_no_confirmation_24h: "Капитуляция: за 24 ч цена не дала +2% — отмена",
  lc_crash_mcap_unavailable: "Каскад на обвале: нет капитализации монеты",
  lc_crash_liq_unavailable:
    "Каскад на обвале: нет ликвидаций CoinGlass по часам",
  lc_crash_volume_unavailable:
    "Каскад на обвале: нет объёма CoinGlass для Lucy's VSA",
  lc_crash_liq_not_faded:
    "Каскад на обвале: ликвидации не стихли (час больше 50% пикового часа каскада)",
  lc_crash_hour_not_bright:
    "Каскад на обвале: ликвидации стихли, но свеча часа не белая и не фиолетовая по Lucy's VSA",
  lc_crash_takers_unavailable:
    "Каскад на обвале: нет тейкеров фьючерсов CoinGlass за час",
  lc_crash_futures_takers_not_buying:
    "Каскад на обвале: тейкеры фьючерсов за час не покупают",
  lc_ps_mcap_unavailable: "Встряска в пампе: нет капитализации монеты",
  lc_ps_liq_unavailable:
    "Встряска в пампе: нет ликвидаций CoinGlass за последние сутки",
  lc_ps_long_liq_below_min:
    "Встряска в пампе: ликвидаций лонгов за час меньше 0,03% капитализации",
  lc_ps_few_flushes_24h:
    "Встряска в пампе: за прошлые сутки выносов лонгов (≥0,03% капы за час) меньше 12 часов",
  lc_ps_takers_unavailable: "Встряска в пампе: нет тейкеров CoinGlass за сутки",
  lc_ps_thin_pump:
    "Встряска в пампе: «тонкий» памп — покупки тейкеров за сутки меньше 2,68 капитализации",
  lc_ps_structure_4h_unavailable:
    "Встряска в пампе: нет 4ч структуры (свинг-максимума)",
  lc_ps_above_4h_swing_high:
    "Встряска в пампе: цена выше последнего 4ч свинг-максимума больше чем на 0,3 ATR (вынос на свежем пробое)",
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
const COLOUR_RU: Record<string, string> = {
  W: "белая",
  M: "фиолетовая",
  O: "оранжевая",
  A: "тусклая",
  Y: "тусклая",
  N: "серая",
  G: "серая",
};
function coloursRu(code: string): string {
  return code
    .split("")
    .map((c) => COLOUR_RU[c] ?? c)
    .join(", ");
}

/** Codes with numbers or a sub-reason inside (owner 2026-12-06: PDB shows the exact reason). */
function dynamicReason(raw: string): string | null {
  let m: RegExpMatchArray | null;
  if (raw.includes("+") && !raw.includes(":")) {
    return raw
      .split("+")
      .map((p) => rejectReason(p).text)
      .join(" + ");
  }
  if ((m = raw.match(/^spread_(-?[\d.]+)pct_ge_([\d.]+)$/)))
    return `Спред ${m[1]}% ≥ ${m[2]}% — неликвидный стакан`;
  if ((m = raw.match(/^price_growth_(-?[\d.]+)pct_lt_0_5_after_3_cycles$/)))
    return `Цена за 3 цикла изменилась на ${m[1]}% (нужно ≥ +0,5%)`;
  if ((m = raw.match(/^volume_below_pattern_threshold_([\d.]+)x$/)))
    return `Объём ниже порога паттерна ${m[1]}x`;
  if ((m = raw.match(/^low_turnover_to_oi_([\d.]+)_lt_0\.15$/)))
    return `Оборот к OI ${m[1]} (нужно ≥ 0,15)`;
  if ((m = raw.match(/^stale_price_move_([\d.]+)pct_ge_([\d.]+)pct$/)))
    return `Движение цены устарело: ${m[1]}% ≥ ${m[2]}%`;
  if ((m = raw.match(/^blocked_by_global_gate:(.+)$/)))
    return `Общий фильтр: ${rejectReason(m[1]).text}`;
  if ((m = raw.match(/^baseline_pass_no_fire:(.+)$/)))
    return `Прошёл паттерн, но остановлен: ${rejectReason(m[1]).text}`;
  if ((m = raw.match(/^lc_last_rejection:(.+)$/)))
    return rejectReason(m[1]).text;
  if ((m = raw.match(/^(.+)_observed$/)) && REJECT_LABELS[m[1]])
    return `${REJECT_LABELS[m[1]]} (только запись, не блокирует)`;
  if ((m = raw.match(/^wyckoff_phase_unknown_(.+)$/)))
    return `IB: фаза Вайкоффа не определена (${m[1]})`;
  if ((m = raw.match(/^ib_vsa30m_unknown_(.+)$/)))
    return `IB: объём 30м-свечи не определён (${m[1]})`;
  if (
    (m = raw.match(
      /^stealth_neon_level_volume_not_bright_after_\d+_rereads:colour=pair:([A-Z]+)$/,
    ))
  )
    return `Stealth: нет пары ярких зелёных часовых свечей (вторая фиолетовая или белая) и последний час не белый зелёный; часы: ${coloursRu(m[1])}`;
  if (
    (m = raw.match(
      /^stealth_neon_level_volume_not_bright_after_\d+_rereads:colour=lasthour:([A-Z-]+)$/,
    ))
  )
    return `Stealth: яркая пара часовых свечей была, но последний час перед сигналом не яркий; часы: ${coloursRu(m[1])}`;
  if ((m = raw.match(/^stealth_v2_last_hour_not_bright:([A-Z-]*)$/)))
    return `Stealth: яркая пара часовых свечей была, но последний час перед сигналом не яркий${m[1] ? `; часы: ${coloursRu(m[1])}` : ""}`;
  if ((m = raw.match(/^stealth_v2_hour_pair_not_bright:([A-Z]*)$/)))
    return `Stealth: нет пары ярких зелёных часовых свечей (вторая фиолетовая или белая) и последний час не белый зелёный${m[1] ? `; часы: ${coloursRu(m[1])}` : ""}`;
  if (
    (m = raw.match(/^(stealth_neon_level_[a-z_]+?)(?:_error)?:(.+)$/)) &&
    REJECT_LABELS[m[1]]
  )
    return `${REJECT_LABELS[m[1]]}: ${m[2]}`;
  return null;
}

export function rejectReason(code: string | null | undefined): {
  text: string;
  title: string;
  known: boolean;
} {
  const raw = (code ?? "").trim();
  if (!raw) return { text: "—", title: "", known: true };
  if (!REJECT_LABELS[raw]) {
    const dyn = dynamicReason(raw);
    if (dyn) return { text: dyn, title: raw, known: true };
  }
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
