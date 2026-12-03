# Impulse Buy raw export — after 2026-11-28

## Срез и файлы

- Production DB: только `SELECT`. Финальный high-water срез решений: `2026-12-03T16:23:41.338154Z`, `max(id)=58147373`, `row_count=10126`. В момент предыдущего high-water (`2026-12-03T16:00:45.064049Z`) было 10,125 строк; одна новая строка добавлена по `id` после него.
- BingX candle cutoff: `2026-12-03T16:24:47.573Z`; последняя выгруженная свеча начинается в `2026-12-03T16:15:00Z` (текущая 15m-свеча на момент среза).
- Период таблиц: от `2026-11-25 00:00:00+00` включительно. Период свечей: от `2026-11-24T00:00:00Z` до cutoff.
- Объединение символов: 38 tracked signals / 31 символ; 10,126 decision snapshots / 554 символа; итоговое объединение — 554 символа.

| Файл | Записей данных | Символов | Формат |
|---|---:|---:|---|
| `tracked_signals.jsonl.gz` | 38 | 31 | JSONL, все 189 колонок |
| `pattern_decision_snapshots.jsonl.gz` | 10,126 | 554 | JSONL, все 27 колонок |
| `bingx_15m.csv.gz` | 506,406 | 554 | CSV, `symbol,time,open,high,low,close,volume` (в файле также заголовок) |

## BingX cache/API покрытие

- Локальный кэш `reports/.cache/{symbol}_15m.json`: 550 символов, 185,469 уникальных свечей в окне.
- Публичный endpoint: `GET https://open-api.bingx.com/openApi/swap/v3/quote/klines`, без ключа; `interval=15m`, `limit=1000`.
- Запрошено 556 непрерывных кэш-пропусков, максимальная длина — 929 баров (разбивки по лимиту не потребовалось). 9 ответов `100410` повторены; 11 повторных HTTP-попыток принесли 5,223 свечи. Ещё 9 ответов — `109418` (контракт offline), не повторялись. Для текущего хвоста выполнено 545 запросов по активным контрактам, 545 свечей добавлено; 9 offline-символов пропущены. Всего — 1,101 диапазонный запрос и 1,112 HTTP-попыток с учётом повторов.
- Всего добавлено из публичного API 320,937 свечей; кэшированные свечи имеют приоритет при совпадении `symbol + time`.
- Символов без единой свечи: **нет**.
- После объединения остались отсутствующие интервалы (обычно offline-контракт или свечи до появления доступного инструмента):
  - `AGRIPPA-USDT`: 708 баров, `2026-11-26 07:30Z` — `2026-12-03 16:15Z`.
  - `AMEMECOIN-USDT`: 596, `2026-11-27 11:30Z` — `2026-12-03 16:15Z`.
  - `BEN-USDT`: 708, `2026-11-26 07:30Z` — `2026-12-03 16:15Z`.
  - `BIKETYSON-USDT`: 708, `2026-11-26 07:30Z` — `2026-12-03 16:15Z`.
  - `BUN-USDT`: 708, `2026-11-26 07:30Z` — `2026-12-03 16:15Z`.
  - `FIONA-USDT`: 18, `2026-11-24 00:00Z` — `2026-11-24 04:15Z`.
  - `FTR-USDT`: 708, `2026-11-26 07:30Z` — `2026-12-03 16:15Z`.
  - `ICEBERG-USDT`: 704, `2026-11-24 00:00Z` — `2026-12-01 07:45Z`.
  - `JACKET-USDT`: 18, `2026-11-24 00:00Z` — `2026-11-24 04:15Z`.
  - `JAGENT-USDT`: 708, `2026-11-26 07:30Z` — `2026-12-03 16:15Z`.
  - `KNOTS-USDT`: 708, `2026-11-26 07:30Z` — `2026-12-03 16:15Z`.
  - `MONTRA-USDT`: 338, `2026-11-24 00:00Z` — `2026-11-27 12:15Z`.
  - `NAIWA-USDT`: 880, `2026-11-24 00:00Z` — `2026-12-03 03:45Z`.
  - `NEARKAT-USDT`: 708, `2026-11-26 07:30Z` — `2026-12-03 16:15Z`.
  - `PEARL-USDT`: 596, `2026-11-24 00:00Z` — `2026-11-30 04:45Z`.
- Общее число отсутствующих 15m-слотов: 8,814. Кэш-файла не было для `ICEBERG-USDT`, `MONTRA-USDT`, `NAIWA-USDT`, `PEARL-USDT`.
- CoinGlass-запросов: 0.

## Production SQL (все запросы read-only)

### 1. `tracked_signals` export
Выполнен дважды; в файл записан результат финального выполнения. Внутренний `SELECT *` сохраняет все колонки, внешний JSONB сериализует каждую строку в JSONL.

```sql
SELECT COALESCE(jsonb_agg(to_jsonb(t) ORDER BY t.detected_at), '[]'::jsonb)::text AS data
FROM (
  SELECT *
  FROM tracked_signals
  WHERE sentiment_key = 'impulse_buy'
    AND detected_at >= '2026-11-25 00:00:00+00'
) AS t;
```

### 2. Полный aggregate `pattern_decision_snapshots` — первая попытка
Запрос вернул ошибку исполнения `signal`; данные выгружены последующими страницами.

```sql
SELECT COALESCE(jsonb_agg(to_jsonb(t) ORDER BY t.decision_at), '[]'::jsonb)::text AS data
FROM (
  SELECT *
  FROM pattern_decision_snapshots
  WHERE pattern_key = 'impulse_buy'
    AND decision_at >= '2026-11-25 00:00:00+00'
    AND (
      decision_kind = 'fired'
      OR decision_reason LIKE 'ib_vsa30m%'
      OR decision_reason = 'price24h_below_15'
      OR decision_reason LIKE 'wyckoff%'
      OR decision_reason = 'ib_crowd_long_ge_70pct'
    )
) AS t;
```

### 3. Количество совпадений

```sql
SELECT count(*)::bigint AS row_count
FROM pattern_decision_snapshots
WHERE pattern_key = 'impulse_buy'
  AND decision_at >= '2026-11-25 00:00:00+00'
  AND (
    decision_kind = 'fired'
    OR decision_reason LIKE 'ib_vsa30m%'
    OR decision_reason = 'price24h_below_15'
    OR decision_reason LIKE 'wyckoff%'
    OR decision_reason = 'ib_crowd_long_ge_70pct'
  );
```

### 4. High-water metadata
Выполнен дважды: сначала `max_id=58142983`, `row_count=10125`; финально `max_id=58147373`, `row_count=10126`.

```sql
SELECT jsonb_build_object(
  'snapshot_at_utc', to_char(now() AT TIME ZONE 'UTC', 'YYYY-MM-DD"T"HH24:MI:SS.US"Z"'),
  'max_id', max(id)::text,
  'row_count', count(*)
)::text AS data
FROM pattern_decision_snapshots
WHERE pattern_key = 'impulse_buy'
  AND decision_at >= '2026-11-25 00:00:00+00'
  AND (
    decision_kind = 'fired'
    OR decision_reason LIKE 'ib_vsa30m%'
    OR decision_reason = 'price24h_below_15'
    OR decision_reason LIKE 'wyckoff%'
    OR decision_reason = 'ib_crowd_long_ge_70pct'
  );
```

### 5. Первая страница decision rows
`LIMIT 50 OFFSET 0`; вернулось 50 строк.

```sql
SELECT COALESCE(jsonb_agg(to_jsonb(t) ORDER BY t.decision_at, t.id), '[]'::jsonb)::text AS data
FROM (
  SELECT *
  FROM pattern_decision_snapshots
  WHERE pattern_key = 'impulse_buy'
    AND decision_at >= '2026-11-25 00:00:00+00'
    AND (
      decision_kind = 'fired'
      OR decision_reason LIKE 'ib_vsa30m%'
      OR decision_reason = 'price24h_below_15'
      OR decision_reason LIKE 'wyckoff%'
      OR decision_reason = 'ib_crowd_long_ge_70pct'
    )
  ORDER BY decision_at, id
  LIMIT 50 OFFSET 0
) AS t;
```

### 6. Paginated decision rows
Один запрос с параметрами `$1=58142983`, `$2=300`, `$3=50` превысил лимит вывода 1 MiB и был повторён меньшими страницами. Успешный statement ниже выполнялся с `max_id=58142983`, `LIMIT 100`, `OFFSET 50`, затем `OFFSET 150, 250, ... 10050`; последняя страница вернула 75 строк. Параметры `$1`, `$2`, `$3` передавались отдельно.

```sql
SELECT COALESCE(jsonb_agg(to_jsonb(t) ORDER BY t.decision_at, t.id), '[]'::jsonb)::text AS data
FROM (
  SELECT *
  FROM pattern_decision_snapshots
  WHERE pattern_key = 'impulse_buy'
    AND decision_at >= '2026-11-25 00:00:00+00'
    AND (
      decision_kind = 'fired'
      OR decision_reason LIKE 'ib_vsa30m%'
      OR decision_reason = 'price24h_below_15'
      OR decision_reason LIKE 'wyckoff%'
      OR decision_reason = 'ib_crowd_long_ge_70pct'
    )
    AND id <= $1::bigint
  ORDER BY decision_at, id
  LIMIT $2 OFFSET $3
) AS t;
```

### 7. Новые строки после первого high-water
Параметры: `$1=58142983`, `$2=58147373`. Вернулась одна строка; она добавлена к export.

```sql
SELECT COALESCE(jsonb_agg(to_jsonb(t) ORDER BY t.decision_at, t.id), '[]'::jsonb)::text AS data
FROM (
  SELECT *
  FROM pattern_decision_snapshots
  WHERE pattern_key = 'impulse_buy'
    AND decision_at >= '2026-11-25 00:00:00+00'
    AND (
      decision_kind = 'fired'
      OR decision_reason LIKE 'ib_vsa30m%'
      OR decision_reason = 'price24h_below_15'
      OR decision_reason LIKE 'wyckoff%'
      OR decision_reason = 'ib_crowd_long_ge_70pct'
    )
    AND id > $1::bigint
    AND id <= $2::bigint
  ORDER BY decision_at, id
) AS t;
```
