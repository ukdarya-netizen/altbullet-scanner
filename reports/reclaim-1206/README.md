# Выгрузка для исследования «ложный пробой поддержки → возврат»

Время начала: 2026-12-06T04:49:32.793Z UTC.
Время окончания: 2026-12-06T06:04:32.023Z UTC.
Запрошено символов: 548. Фильтр: публичный BingX contracts, status=1, формат ABC-USDT, без BTC-USDT и NC*.
Market-data HTTP-попыток: 2841 (плюс один запрос списка контрактов); повторов после пустых ответов/ошибок: 101.

## Данные CoinGlass (через production)

| Интервал | Рынок | Символов с закрытыми свечами | Строк | Диапазон времени | Символы без данных |
|---|---|---:|---:|---|---|
| 1h | futures | 544 | 38624 | 2026-12-03T05:00:00.000Z — 2026-12-06T05:00:00.000Z | `LUNA-USDT`, `PI-USDT`, `HAEDAL-USDT`, `NIULAI-USDT` |
| 1h | spot | 487 | 34577 | 2026-12-03T05:00:00.000Z — 2026-12-06T05:00:00.000Z | `HOT-USDT`, `TRUMPSOL-USDT`, `PI-USDT`, `REDSTONE-USDT`, `BROCCOLIF3B-USDT`, `HYPERLANE-USDT`, `ZORA-USDT`, `AGT-USDT`, `BULLA-USDT`, `PLAYSOUT-USDT`, `OPENLEDGER-USDT`, `MIRANETWORK-USDT`, `BITLIGHT-USDT`, `OPENEDEN-USDT`, `NOMINA-USDT`, `TRUTH-USDT`, `4-USDT`, `LYN-USDT`, `MONAD-USDT`, `METEORA-USDT`, `HAJIMI-USDT`, `CLO-USDT`, `BNLIFE-USDT`, `WOTAMALAILE-USDT`, `SPORTFUN-USDT`, `FIGHTID-USDT`, `SPACECOIN-USDT`, `LONGXIA-USDT`, `EDGEX-USDT`, `PHAROS-USDT`, `GENSYN-USDT`, `STAR-USDT`, `CITREA-USDT`, `ANSEM-USDT`, `GRAMTON-USDT`, `DATANETWORK-USDT`, `10000NEX-USDT`, `AEONBSC-USDT`, `NIULAI-USDT`, `CYBERLEEK-USDT`, `NULLMASK-USDT`, `VEIL-USDT`, `VRAX-USDT`, `DACITY-USDT`, `PREDICT-USDT`, `PRIORS-USDT`, `GTA6-USDT`, `FLOAT-USDT`, `GATO-USDT`, `GMBSC-USDT`, `CHOO-USDT`, `NIUBI-USDT`, `PUSSY-USDT`, `MIHAO-USDT`, `DACITYCOIN-USDT`, `DCTY-USDT`, `JACKET-USDT`, `FIONA-USDT`, `MONTRA-USDT`, `ICEBERG-USDT`, `NAIWA-USDT` |
| 4h | futures | 543 | 10317 | 2026-12-03T00:00:00.000Z — 2026-12-06T00:00:00.000Z | `ANKR-USDT`, `OGN-USDT`, `PI-USDT`, `WCT-USDT`, `NIULAI-USDT` |
| 4h | spot | 488 | 9272 | 2026-12-03T00:00:00.000Z — 2026-12-06T00:00:00.000Z | `LUNA-USDT`, `TRUMPSOL-USDT`, `PI-USDT`, `REDSTONE-USDT`, `BROCCOLIF3B-USDT`, `HYPERLANE-USDT`, `AGT-USDT`, `BULLA-USDT`, `PLAYSOUT-USDT`, `OPENLEDGER-USDT`, `MIRANETWORK-USDT`, `BITLIGHT-USDT`, `OPENEDEN-USDT`, `NOMINA-USDT`, `TRUTH-USDT`, `4-USDT`, `LYN-USDT`, `MONAD-USDT`, `METEORA-USDT`, `HAJIMI-USDT`, `CLO-USDT`, `BNLIFE-USDT`, `WOTAMALAILE-USDT`, `SPORTFUN-USDT`, `FIGHTID-USDT`, `SPACECOIN-USDT`, `LONGXIA-USDT`, `EDGEX-USDT`, `PHAROS-USDT`, `GENSYN-USDT`, `STAR-USDT`, `CITREA-USDT`, `ANSEM-USDT`, `GRAMTON-USDT`, `DATANETWORK-USDT`, `10000NEX-USDT`, `AEONBSC-USDT`, `NIULAI-USDT`, `CYBERLEEK-USDT`, `NULLMASK-USDT`, `VEIL-USDT`, `VRAX-USDT`, `DACITY-USDT`, `PREDICT-USDT`, `PRIORS-USDT`, `GTA6-USDT`, `FLOAT-USDT`, `GATO-USDT`, `GMBSC-USDT`, `CHOO-USDT`, `NIUBI-USDT`, `PUSSY-USDT`, `MIHAO-USDT`, `DACITYCOIN-USDT`, `DCTY-USDT`, `JACKET-USDT`, `FIONA-USDT`, `MONTRA-USDT`, `ICEBERG-USDT`, `NAIWA-USDT` |

## Свечи BingX (публичный swap API)

| Интервал | Символов с закрытыми свечами | Строк | Диапазон времени | Символы без данных |
|---|---:|---:|---|---|
| 1h | 548 | 38908 | 2026-12-03T05:00:00.000Z — 2026-12-06T05:00:00.000Z | — |
| 4h | 548 | 10411 | 2026-12-03T00:00:00.000Z — 2026-12-06T00:00:00.000Z | — |
| 1d | 548 | 2191 | 2026-12-02T00:00:00.000Z — 2026-12-05T00:00:00.000Z | — |

Закрытая свеча: `time_ms + длина интервала <= время получения ответа`. Строки отсортированы по `symbol, interval, time_ms` (CoinGlass также по `market` внутри одинакового ключа).

## Файлы

| Файл | Строк данных | Диапазон времени |
|---|---:|---|
| coinglass_tail.csv.gz | 92790 | 2026-12-03T00:00:00.000Z — 2026-12-06T05:00:00.000Z |
| bingx_tail.csv.gz | 51510 | 2026-12-02T00:00:00.000Z — 2026-12-06T05:00:00.000Z |
| bot_rows.jsonl.gz | 4031 | SQL-период в фильтрах |

Записи БД по источнику: tracked_signals: 3; scan_reject_log: 3846; stealth_abneon_shadow_candidates: 182.

## SQL из задания (дословно) и число строк

### SQL 1 — 3 строк
```sql
SELECT * FROM tracked_signals WHERE symbol IN ('POWER-USDT','AVAAI-USDT','STRK-USDT','FHE-USDT') AND detected_at > '2026-12-03' ORDER BY id;
```

### SQL 2 — 3846 строк
```sql
SELECT * FROM scan_reject_log WHERE symbol IN ('POWER-USDT','AVAAI-USDT','STRK-USDT','FHE-USDT') AND cycle_at > '2026-12-03' ORDER BY symbol, cycle_at;
```

### SQL 3 — 182 строк
```sql
SELECT * FROM stealth_abneon_shadow_candidates WHERE symbol IN ('POWER-USDT','AVAAI-USDT','STRK-USDT','FHE-USDT') ORDER BY 1 DESC LIMIT 200;
```

## SQL, использованный для сериализации JSONL

### Выборка 1
```sql
SELECT jsonb_build_object('source','tracked_signals','row',to_jsonb(t)) AS record FROM tracked_signals t WHERE symbol IN ('POWER-USDT','AVAAI-USDT','STRK-USDT','FHE-USDT') AND detected_at > '2026-12-03' ORDER BY id
```

### Выборка 2 — объединённая попытка (результат не вернулся)
```sql
SELECT jsonb_build_object('source','scan_reject_log','row',to_jsonb(t)) AS record FROM scan_reject_log t WHERE symbol IN ('POWER-USDT','AVAAI-USDT','STRK-USDT','FHE-USDT') AND cycle_at > '2026-12-03' ORDER BY symbol, cycle_at
```

Ошибка выполнения: `exitReason=signal`, пустой stderr. Полный результат затем получен четырьмя SELECT с параметром `$1`:
```sql
SELECT jsonb_build_object('source','scan_reject_log','row',to_jsonb(t)) AS record FROM scan_reject_log t WHERE symbol=$1 AND cycle_at > '2026-12-03' ORDER BY symbol, cycle_at
```
Параметр и число строк: `POWER-USDT` — 962; `AVAAI-USDT` — 1000; `STRK-USDT` — 880; `FHE-USDT` — 1004. Итого: 3846.

### Выборка 3
```sql
SELECT jsonb_build_object('source','stealth_abneon_shadow_candidates','row',to_jsonb(t)) AS record FROM stealth_abneon_shadow_candidates t WHERE symbol IN ('POWER-USDT','AVAAI-USDT','STRK-USDT','FHE-USDT') ORDER BY t.id DESC LIMIT 200
```

Для `scan_reject_log` комбинированный сериализующий запрос завершился без вывода (`exitReason=signal`, пустой stderr); полный результат получен четырьмя SELECT по одному символу с параметром `$1`, без изменения условий даты и сортировки. Все три таблицы прочитаны только SELECT.

## Ошибки после повтора

- coinglass PI-USDT 1h: HTTP 200, empty response
- coinglass PI-USDT 4h: HTTP 200, empty response
- coinglass NIULAI-USDT 1h: HTTP 200, empty response
- coinglass NIULAI-USDT 4h: HTTP 200, empty response

## Запросы market data

- CoinGlass: `GET https://crypto-alt-bullet.replit.app/api/admin/cg-volume-history?symbol=SYMBOL&interval=1h|4h&limit=72|20` с `X-Admin-Token` из `ADMIN_TOKEN` (значение не сохранялось).
- BingX futures: `GET https://open-api.bingx.com/openApi/swap/v3/quote/klines?symbol=SYMBOL&interval=1h|4h|1d&limit=72|20|5`.
- Символы обрабатывались последовательно; между началами запросов выдерживалась пауза не менее 1,1 с; ошибочные/пустые ответы повторялись один раз после 5 с.
