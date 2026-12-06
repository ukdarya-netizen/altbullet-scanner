# CAB bullish_accumulation / whale_watch_spot export

Production read-only extraction. No database changes were made.

Database clock samples from `SELECT now()`: **2026-12-06T11:22:10.511Z** and **2026-12-06 12:20:43.296664+00**. Queries were separate production SELECT calls, not a shared transaction.

## Files and data ranges

| File | Data rows | Notes |
|---|---:|---|
| `tracked_signals.csv` | 210 | All columns; 101 `bullish_accumulation`, 109 `whale_watch_spot`; 189 columns |
| `signals.csv` | 101 | All columns for the 101 distinct non-null linked `signal_id` values; 45 columns |
| `whale_futures_watchlist_spot.csv` | 66 | All columns where `type='spot'`; 25 columns |
| `ba_first_daily_snapshots.csv` | 41,558 | First decision per `(symbol, UTC day)`; seven requested fields |
| `ba_snapshot_reason_counts.csv` | 16 | Counts for each reason, including the NULL reason group |
| `symbols_dates.csv` | 1,053 | Distinct symbols across the exported result sets; first/last UTC date and sources |

Overall date span represented: **2026-04-29 through 2026-12-06 UTC**. The snapshot table had 77,049 total matching rows and 1,052 symbols; the first-per-day export has 41,558 rows. Watchlist status counts were `expired=20`, `watching=46`.

`entry_metrics` and other JSON/JSONB values are compact JSON text in CSV. `flowSnapshot` was removed from snapshot `entry_metrics` as requested.

## Production SQL

All statements below were run against production. `$1`, `$2`, etc. were bound parameters.

### Tracked signals — full rows, paged by id

```sql
SELECT to_jsonb(t)::text AS row_json
FROM tracked_signals t
WHERE t.sentiment_key = ANY($1::text[]) AND t.id > $2
ORDER BY t.id
LIMIT $3
```

`$1=['bullish_accumulation','whale_watch_spot']`, `$3=100`; cursors were `0`, `481`, `1485`.

### Referenced signals — full rows, paged by id

```sql
SELECT to_jsonb(s)::text AS row_json
FROM signals s
WHERE EXISTS (
  SELECT 1 FROM tracked_signals t
  WHERE t.signal_id = s.id AND t.sentiment_key = ANY($1::text[])
)
AND s.id > $2
ORDER BY s.id
LIMIT $3
```

`$1=['bullish_accumulation','whale_watch_spot']`, `$3=100`; cursors were `0`, `5434`. 101 distinct signal ids were linked; none were missing.

### Spot whale watchlist — full rows, paged by id

```sql
SELECT to_jsonb(w)::text AS row_json
FROM whale_futures_watchlist w
WHERE w.type = $1 AND w.id > $2
ORDER BY w.id
LIMIT $3
```

`$1='spot'`, `$2=0`, `$3=100`.

### Bullish Accumulation — first decision per symbol and UTC day

Symbol discovery:

```sql
SELECT DISTINCT symbol
FROM pattern_decision_snapshots
WHERE pattern_key = $1
ORDER BY symbol
```

`$1='bullish_accumulation'`; returned 1,052 symbols.

For the first ten symbols, the paged export used this statement in two calls with `$2` set to the first five symbols and then the next five, in discovery order:

```sql
SELECT to_jsonb(d)::text AS row_json
FROM (
  SELECT DISTINCT ON (symbol, (decision_at AT TIME ZONE 'UTC')::date)
    id, symbol, decision_at, decision_kind, decision_reason, entry_price,
    entry_metrics - 'flowSnapshot' AS entry_metrics
  FROM pattern_decision_snapshots
  WHERE pattern_key = $1 AND symbol = ANY($2::text[])
  ORDER BY symbol, (decision_at AT TIME ZONE 'UTC')::date, decision_at, id
) d
ORDER BY d.symbol, d.decision_at, d.id
```

First `$2`: `['0G-USDT','1000000BABYDOGE-USDT','1000000BOB-USDT','1000000MOG-USDT','10000NEX-USDT']`.
Second `$2`: `['10000SATS-USDT','1000BONK-USDC','1000BONK-USDT','1000CAT-USDT','1000CHEEMS-USDT']`.

For each remaining symbol from the discovery query, the export used:

```sql
SELECT to_jsonb(d)::text AS row_json
FROM (
  SELECT DISTINCT ON ((decision_at AT TIME ZONE 'UTC')::date)
    id, symbol, decision_at, decision_kind, decision_reason, entry_price,
    entry_metrics - 'flowSnapshot' AS entry_metrics
  FROM pattern_decision_snapshots
  WHERE pattern_key = $1 AND symbol = $2
  ORDER BY (decision_at AT TIME ZONE 'UTC')::date, decision_at, id
) d
ORDER BY d.decision_at, d.id
```

`$1='bullish_accumulation'`; `$2` was each remaining discovered symbol, one symbol per SELECT. The exported rows were checked for unique `(symbol, UTC day)` keys.

Reason counts:

```sql
SELECT decision_reason, count(*) AS rows
FROM pattern_decision_snapshots
WHERE pattern_key = $1
GROUP BY decision_reason
ORDER BY rows DESC, decision_reason
```

`$1='bullish_accumulation'`.

### Summary and schema SELECTs

Parameter values for these summary statements were `$1=['bullish_accumulation','whale_watch_spot']`, `$1='spot'`, or `$1='bullish_accumulation'` as indicated by each query's WHERE clause.

```sql
SELECT count(*) AS rows
FROM tracked_signals
WHERE sentiment_key = ANY($1::text[])
```

```sql
SELECT sentiment_key, count(*) AS rows, count(DISTINCT symbol) AS symbols,
       min(detected_at) AS min_detected_at, max(detected_at) AS max_detected_at
FROM tracked_signals
WHERE sentiment_key = ANY($1::text[])
GROUP BY sentiment_key
ORDER BY sentiment_key
```

```sql
SELECT count(*) AS tracked_rows, count(signal_id) AS nonnull_signal_ids,
       count(DISTINCT signal_id) AS distinct_signal_ids,
       count(*) FILTER (WHERE signal_id IS NOT NULL AND NOT EXISTS
         (SELECT 1 FROM signals s WHERE s.id = tracked_signals.signal_id)) AS missing_signal_rows
FROM tracked_signals
WHERE sentiment_key = ANY($1::text[])
```

```sql
SELECT count(*) AS rows, count(DISTINCT symbol) AS symbols,
       min(detected_at) AS min_detected_at, max(detected_at) AS max_detected_at
FROM whale_futures_watchlist
WHERE type = $1
```

```sql
SELECT status, count(*) AS rows
FROM whale_futures_watchlist
WHERE type = $1
GROUP BY status
ORDER BY status
```

```sql
SELECT count(*) AS rows, count(DISTINCT symbol) AS symbols,
       min(decision_at) AS min_decision_at, max(decision_at) AS max_decision_at
FROM pattern_decision_snapshots
WHERE pattern_key = $1
```

```sql
SELECT count(*) AS rows, count(DISTINCT symbol) AS symbols,
       min(decision_at) AS min_decision_at, max(decision_at) AS max_decision_at
FROM (
  SELECT DISTINCT ON (symbol, (decision_at AT TIME ZONE 'UTC')::date)
    id, symbol, decision_at
  FROM pattern_decision_snapshots
  WHERE pattern_key = $1
  ORDER BY symbol, (decision_at AT TIME ZONE 'UTC')::date, decision_at, id
) first_daily
```

```sql
SELECT table_name, column_name, data_type, ordinal_position
FROM information_schema.columns
WHERE table_schema = 'public'
  AND table_name = ANY($1::text[])
ORDER BY table_name, ordinal_position
```

`$1=['tracked_signals','signals','whale_futures_watchlist','pattern_decision_snapshots']`.

```sql
SELECT now() AS database_snapshot_at
```

## Missing-column check

This exploratory query was executed and failed because `created_at` is not a column of `whale_futures_watchlist`:

```sql
SELECT count(*) AS rows, count(DISTINCT symbol) AS symbols,
       min(created_at) AS min_created_at, max(created_at) AS max_created_at
FROM whale_futures_watchlist
WHERE type = $1
```

The query returned `column "created_at" does not exist`. The export and date range use the existing `detected_at` column instead. All requested tables and export columns were present.

A preliminary id-paginated snapshot query was also executed, then cancelled by production replica recovery; its partial local chunks were discarded:

```sql
SELECT to_jsonb(d)::text AS row_json
FROM (
  SELECT DISTINCT ON (symbol, (decision_at AT TIME ZONE 'UTC')::date)
    id, symbol, decision_at, decision_kind, decision_reason, entry_price,
    entry_metrics - 'flowSnapshot' AS entry_metrics
  FROM pattern_decision_snapshots
  WHERE pattern_key = $1
  ORDER BY symbol, (decision_at AT TIME ZONE 'UTC')::date, decision_at, id
) d
WHERE d.id > $2
ORDER BY d.id
LIMIT $3
```

The final snapshot CSV was rebuilt with the per-symbol SELECTs above and validated at 41,558 rows.
