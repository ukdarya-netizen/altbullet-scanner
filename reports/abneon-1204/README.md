# ABNeon — raw export

- Срез production сигналов: **2026-12-04T16:27:44.631Z UTC**.
- Срез рыночных данных: **2026-12-04T16:29:33.809Z UTC**.
- Сигналов: **38**, символов: **35**.
- Статусы (строк): `active` 5, `in_run` 1, `cancelled` 4, `stop_loss` 6, `bu_stop` 0, `profit` 0, `expired` 0, `reclassified` 22.
- Production SQL (только SELECT): `SELECT to_jsonb(s) AS row FROM tracked_signals s WHERE sentiment_key = $1 AND detected_at >= $2 ORDER BY detected_at ASC`; параметры: `$1=neon_support_bounce`, `$2=2026-11-29 00:00:00+00`. `to_jsonb(s)` включает все колонки строки, включая `decision_metrics`.
- BingX: публичный `GET https://open-api.bingx.com/openApi/swap/v3/quote/klines`, interval `1h` и `4h`, startTime `2026-11-15T00:00:00Z`, limit 1000; локальный экспорт использован как кэш, запрошены отсутствующие хвостовые свечи; незакрытые свечи исключены. HTTP/API запросов: 91; после повторов ошибок нет.
- CoinGlass: production `GET https://crypto-alt-bullet.replit.app/api/admin/cg-volume-history?symbol=SYMBOL&interval=4h&limit=300`; по одному запросу на символ, последовательно с паузой не менее 1 секунды; незакрытые свечи исключены.

## Файлы

| Файл | Строк данных | Символы | Диапазон UTC |
|---|---:|---:|---|
| `signals.csv.gz` | 38 | 35 | 2026-11-29T04:05:02.104 UTC — 2026-12-04T01:06:44.014 UTC |
| `signals.jsonl.gz` | 38 | 35 | 2026-11-29T04:05:02.104 UTC — 2026-12-04T01:06:44.014 UTC |
| `coinglass_4h.csv.gz` | 20930 | 35 | 2026-10-15 20:00:00 UTC — 2026-12-04 12:00:00 UTC |
| `bingx.csv.gz` | 20650 | 35 | 2026-11-15 00:00:00 UTC — 2026-12-04 15:00:00 UTC |

- `signals.csv.gz`: все 189 колонок tracked_signals; JSON/JSONB колонки сериализованы JSON-текстом. `signals.jsonl.gz`: исходная полная JSON-строка на сигнал.
- `bingx.csv.gz`: `symbol,interval,time_ms,open,high,low,close,volume`; строк по интервалам: `1h` 16520, `4h` 4130.
- `coinglass_4h.csv.gz`: `symbol,market,time_ms,buy,sell`; строк по рынкам: `futures` 10465, `spot` 10465.

## Символы без CoinGlass-данных

- futures: нет
- spot: нет
- Запросы CoinGlass: 35; ошибки запросов: нет.
- Ошибки BingX: нет.
