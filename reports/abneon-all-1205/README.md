# ABNeon — all-time production export

- Production DB snapshot: **2026-12-05 07:11:53.671057+00 UTC**, from `SELECT now()`.
- Signals exported: **469**; symbols: **262**; columns per signal: **189**.
- `detected_at` range: **2026-09-12T10:35:50.941 — 2026-12-05T05:37:55.368** (database values; UTC).
- Closed BingX 1h candles: **102263** rows; range **2026-09-10T10:00:00.000Z — 2026-12-05T06:00:00.000Z** by candle open time.
- The initial snapshot bounded the export at `id <= 4149`; paging used keyset `id > last_id` and `ORDER BY id`, page size 10. No status filter was applied.

## Signal counts by status

| status | rows |
|---|---:|
| `active` | 6 |
| `bu_stop` | 41 |
| `cancelled` | 22 |
| `expired` | 13 |
| `in_run` | 1 |
| `profit` | 29 |
| `reclassified` | 323 |
| `stop_loss` | 34 |

## Signal counts by `detected_at` month

| month (UTC) | rows |
|---|---:|
| 2026-09 | 10 |
| 2026-10 | 117 |
| 2026-11 | 313 |
| 2026-12 | 29 |

## Production SQL (SELECT only)

Snapshot and page ceiling:

```sql
SELECT now() AS snapshot_at, count(*) AS signal_count, min(id) AS min_id, max(id) AS max_id,
       min(detected_at) AS min_detected_at, max(detected_at) AS max_detected_at
FROM tracked_signals
WHERE sentiment_key = 'neon_support_bounce';
```

Paged full-row export. The encoded outer query transports `to_jsonb(t)::text` without numeric re-parsing; each page is ordered by `id` and uses the last returned id as the next cursor:

```sql
SELECT encode(convert_to(coalesce(string_agg(to_jsonb(t)::text, E'\n' ORDER BY t.id), ''), 'UTF8'), 'base64') AS payload
FROM (
  SELECT * FROM tracked_signals
  WHERE sentiment_key = $1 AND id > $2 AND id <= $3
  ORDER BY id
  LIMIT $4
) t;
```

Parameters: `$1 = 'neon_support_bounce'`; `$2 = 0` for page one and then the last `id` returned by the previous page; `$3 = 4149` (snapshot maximum id); `$4 = 10`. This is equivalent to paging `SELECT to_jsonb(t) AS row FROM tracked_signals t WHERE t.sentiment_key = 'neon_support_bounce' ORDER BY t.id`, with all columns and all statuses retained.

Status and month summaries:

```sql
SELECT status, count(*) AS rows
FROM tracked_signals
WHERE sentiment_key = 'neon_support_bounce'
GROUP BY status ORDER BY status;

SELECT to_char(date_trunc('month', detected_at), 'YYYY-MM') AS month, count(*) AS rows
FROM tracked_signals
WHERE sentiment_key = 'neon_support_bounce'
GROUP BY 1 ORDER BY 1;

SELECT count(DISTINCT symbol) AS symbols
FROM tracked_signals
WHERE sentiment_key = 'neon_support_bounce';
```

## BingX data

- Public swap endpoint: `GET https://open-api.bingx.com/openApi/swap/v3/quote/klines` (no credentials), `interval=1h`, `startTime`/`endTime` in milliseconds, `limit=1000`.
- For each symbol, the range is from the earliest signal's `detected_at - 48h` through the latest signal's `detected_at + 120h`, capped at the DB snapshot time. The beginning is aligned down to an hourly candle open. Only candles with close time at or before the DB snapshot were kept.
- The local `reports/.cache/<symbol>_1h.json` supplied cached rows. Public API was queried once per symbol for missing ranges, with at least 1 second between symbols: **75 symbols queried**, **11,547** missing candles added.
- **CATE-USDT** was offline on BingX (API code `109418`); 93 requested candles are absent and recorded in `errors.json`. No other API errors or empty responses.
- CSV columns: `symbol,time_ms,open,high,low,close,volume`.

## Files

| file | data rows / entries | compressed bytes |
|---|---:|---:|
| `signals.jsonl.gz` | 469 | 542,602 |
| `signals.csv.gz` | 469 | 476,352 |
| `bingx_1h.csv.gz` | 102263 | 1,843,459 |
| `errors.json` | 1 error entries | 556 |

`signals.jsonl.gz` retains the complete database rows, including the full `decision_metrics` object and `beforeNeutralClose` without truncation. `signals.csv.gz` has all 189 columns; object/array values are compact JSON text.
