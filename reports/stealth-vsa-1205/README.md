# Stealth VSA raw export

Все количества ниже — строки данных без заголовка CSV.

## Срез и источники

- Production DB: выгрузка страницами завершилась около `2026-12-05 04:11 UTC`. Контрольный `SELECT now()` после выгрузки вернул `2026-12-05 04:15:38.004536+00`; чтения выполнялись отдельными SELECT, не в одной транзакции.
- Контракты BingX получены публичным запросом `2026-12-05T04:12:02.471205Z`: 548 активных USDT-фьючерсов (`status=1`), без `BTC-USDT` и символов с префиксом `NC`.
- BingX-свечи получены публичным API; срез `2026-12-05T04:14:45.618Z`. Включены только закрытые свечи. В ежедневной выборке не вернулось 140 ожидаемых временных точек; все 548 символов имеют данные.
- CoinGlass: 39 символов без 1h-истории в исходном `reports/lc-vsa-1204/coinglass_1h.csv.gz` запрошены с `interval=1h&limit=4500`; все 548 символов — с `interval=4h&limit=20`. Только закрытые свечи; 4h-данные возобновлены с `ICP-USDT` в `2026-12-05T04:49:54.016Z` после прерывания среды. Повторные строки удалены по ключу `symbol, market, interval, time_ms`.
- В запросах CoinGlass ошибок не было. Один символ не имеет ни futures, ни spot данных за 4h: `GENSYN-USDT`; два не имеют данных за 1h и 4h: `NIULAI-USDT`, `PI-USDT`.
- В таблице `pattern_decision_events` production DB нет: запрос завершился ошибкой `relation "pattern_decision_events" does not exist`. В `public` среди таблиц с именем, содержащим `decision` и `event`, найдена только `short_scalp_decision_events`.

## Файлы и строки

| Файл | Строки | Дополнительно |
|---|---:|---|
| `stealth_signals.csv.gz` | 1 102 | 189 колонок |
| `stealth_signals.jsonl.gz` | 1 102 | Полные строки JSON |
| `four_coins.csv.gz` | 1 | 190 колонок, включая `source`; одна строка из `tracked_signals`, таблица событий отсутствует |
| `bingx.csv.gz` | 339 100 | 1d: 319 920; 4h: 3 836; 1h: 15 344 |
| `coinglass_extra.csv.gz` | 193 078 | 1h: 188 958 (futures 166 463, spot 22 495); 4h: 4 120 (futures 2 176, spot 1 944) |

### Диапазоны свечей

- BingX 1d: `2024-03-11 00:00` — `2026-12-04 00:00 UTC`.
- BingX 4h: `2026-12-04 00:00` — `2026-12-05 00:00 UTC`.
- BingX 1h: `2026-12-04 00:00` — `2026-12-05 03:00 UTC`.
- CoinGlass 1h: `2026-05-31 17:00` — `2026-12-05 03:00 UTC`.
- CoinGlass 4h: `2026-12-04 12:00` — `2026-12-05 00:00 UTC`.

Символы без строк CoinGlass по любому из рынков: 1h — `NIULAI-USDT`, `PI-USDT`; 4h — `GENSYN-USDT`, `NIULAI-USDT`, `PI-USDT`. В CSV поле `market` позволяет отличить отсутствие отдельных spot/futures рядов.

## SQL, выполненный в production

Все запросы ниже — только чтение. Значения в квадратных скобках — параметры запроса.

### Все Stealth Breakout

```sql
SELECT count(*) AS row_count
FROM tracked_signals
WHERE sentiment_key = $1;
```

Параметр: `$1 = 'stealth_breakout'`. Результат: `1 102`.

Полные строки выгружены 74 страницами; каждый результат содержит все колонки через `to_jsonb`:

```sql
SELECT json_agg(to_jsonb(t))::text AS rows
FROM (
  SELECT *
  FROM tracked_signals
  WHERE sentiment_key = $1
  ORDER BY id
  LIMIT $2 OFFSET $3
) AS t;
```

Параметры: `$1 = 'stealth_breakout'`, `$2 = 15`, `$3 = 0, 15, 30, ... 1095`. Проверка формы полной строки:

```sql
SELECT to_jsonb(t)::text AS row_json
FROM (
  SELECT *
  FROM tracked_signals
  WHERE sentiment_key = $1
  ORDER BY detected_at, id
  LIMIT 1
) AS t;
```

Параметр: `$1 = 'stealth_breakout'`.

Статусы в выгрузке: `stop_loss` — 26, `cancelled` — 175, `bu_stop` — 90, `expired` — 13, `profit` — 51, `reclassified` — 747.

### Четыре символа

```sql
SELECT count(*) AS row_count
FROM tracked_signals
WHERE symbol = ANY($1::text[])
  AND detected_at >= $2::timestamptz;
```

Параметры: `$1 = ['BTW-USDT', 'ACT-USDT', 'O-USDT', 'UAI-USDT']`, `$2 = '2026-12-01T00:00:00Z'`. Результат: 1 строка.

Полная выгрузка строк:

```sql
SELECT json_agg(to_jsonb(t))::text AS rows
FROM (
  SELECT *
  FROM tracked_signals
  WHERE symbol = ANY($1::text[])
    AND detected_at >= $2::timestamptz
  ORDER BY symbol, detected_at
) AS t;
```

Параметры: те же, что в запросе подсчёта.

Запрос событий выполнен, но таблица отсутствует:

```sql
SELECT json_agg(to_jsonb(t))::text AS rows
FROM (
  SELECT *
  FROM pattern_decision_events
  WHERE symbol = ANY($1::text[])
    AND created_at >= $2::timestamptz
    AND pattern_key = ANY($3::text[])
  ORDER BY symbol, created_at
) AS t;
```

Параметры: `$1 = ['BTW-USDT', 'ACT-USDT', 'O-USDT', 'UAI-USDT']`, `$2 = '2026-12-04T00:00:00Z'`, `$3 = ['stealth_breakout', 'neon_support_bounce']`. Результат: ошибка отсутствующей таблицы.

Проверка наличия таблицы:

```sql
SELECT table_name
FROM information_schema.tables
WHERE table_schema = 'public'
  AND table_name ILIKE '%decision%event%'
ORDER BY table_name;
```

Результат: `short_scalp_decision_events`.

### Временные отметки чтения

```sql
SELECT now() AS snapshot_at;
```

Результаты: `2026-12-05 04:15:38.004536+00` и `2026-12-05 04:58:38.589199+00` (второй контрольный запрос выполнен при финализации файлов).
