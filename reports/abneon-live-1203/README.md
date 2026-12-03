# ABNeon production export (read-only)

Production database access used `SELECT` statements only. No production data or schema was changed. Candle data came only from BingX public swap klines. Time cut-off for the database cohort: `2026-12-03 11:04:33.407346 UTC`.

## Export contents

- `data/tracked_signals.csv.gz` and `.jsonl.gz`: 196 `neon_support_bounce` rows, every column, including full `decision_metrics`.
- `data/neon_position_snapshots.csv.gz` and `.jsonl.gz`: 11,847 rows belonging to signals detected from Nov 20 through the cutoff. Fields are snapshot time, tracked signal id, symbol, price, PnL/peak, status, and stop/trailing values joined from the parent signal.
- `data/neon_shadow_candidates.csv.gz` and `.jsonl.gz`: 3,431 rows for the signal symbols, all row columns including complete JSON evidence.
- `data/neon_shadow_evaluations.csv.gz` and `.jsonl.gz`: 12,317 rows for the signal symbols falling within at least one matching signal's `detected_at − 3 days` to `detected_at + 1 day` window, complete `metrics`.
- Three BingX swap candle exports: 1d (up to 700 candles per symbol), 4h and 1h covering each signal's −7d/+3d window. For repeated signals on one symbol, one request per symbol/timeframe covers the union from the earliest start through the latest end.
- `data/bingx_event_windows.csv.gz` maps each signal to its requested time windows. API errors/empty results are recorded separately.

CSV values preserve JSON fields as compact JSON text; JSONL files preserve complete source rows. `time` in candle CSVs is the raw BingX epoch-millisecond candle time. Compressed line counts below refer to decompressed CSV/JSONL data rows (CSV header excluded).

`neon_snapshots` has no historical stop/trailing columns, and its `metrics` JSON has no stop/trailing keys. The snapshot CSV therefore labels the joined `tracked_signals` stop/trailing fields `current_*`; these are current signal-row values at extraction, not historical values at each snapshot. Full `tracked_signals` rows are separately included.

## Row counts

See `data/row_counts.json` for exact counts, including candle rows and BingX errors. The database counts are: signals 196; recent snapshots 11,847; candidates 3,431; windowed evaluations 12,317.

| File | Data rows |
| --- | ---: |
| `data/tracked_signals.csv.gz` | 196 |
| `data/tracked_signals.jsonl.gz` | 196 |
| `data/neon_position_snapshots.csv.gz` | 11,847 |
| `data/neon_position_snapshots.jsonl.gz` | 11,847 |
| `data/neon_shadow_candidates.csv.gz` | 3,431 |
| `data/neon_shadow_candidates.jsonl.gz` | 3,431 |
| `data/neon_shadow_evaluations.csv.gz` | 12,317 |
| `data/neon_shadow_evaluations.jsonl.gz` | 12,317 |
| `data/bingx_swap_1d.csv.gz` | 81,339 |
| `data/bingx_swap_4h.csv.gz` | 10,600 |
| `data/bingx_swap_1h.csv.gz` | 41,970 |
| `data/bingx_event_windows.csv.gz` | 196 |
| `data/bingx_errors.csv.gz` | 0 |
| `data/bingx_request_manifest.json` | 1 |
| `data/row_counts.json` | 1 |

The candle export used 462 planned calls (154 symbols × 3 timeframes), 487 total attempts including retries, 462 successful results, no empty results, and no remaining errors. The daily endpoint returns up to 700 candles per symbol; newer listings have fewer available bars.

## Production SQL executed

All SQL below ran against production using the read-only SQL interface. `$1`/`$2` were bound parameters; the paginated export queries repeat with the documented offsets.

### Cutoffs and schema inspection

```sql
SELECT now() AS export_cutoff_utc;
```

Executed twice; returned `2026-12-03 10:57:41.943405+00` and `2026-12-03 11:04:33.407346+00`.

```sql
SELECT table_name
FROM information_schema.tables
WHERE table_schema='public'
  AND table_name = ANY($1::text[])
ORDER BY table_name;
```

`$1`: `['tracked_signals','neon_snapshots','stealth_hourly_snapshots','stealth_abneon_shadow_candidates','stealth_abneon_shadow_evaluations']`.

```sql
SELECT table_name,column_name,data_type
FROM information_schema.columns
WHERE table_schema='public'
  AND table_name = ANY($1::text[])
ORDER BY table_name,ordinal_position;
```

Same `$1` table list. All five tables were present; `tracked_signals.decision_metrics` and all requested JSONB columns were present.

### Cohort counts and identifier discovery

```sql
SELECT count(*) AS signals,
       count(DISTINCT symbol) AS symbols,
       array_agg(DISTINCT symbol ORDER BY symbol) AS symbol_list
FROM tracked_signals
WHERE sentiment_key='neon_support_bounce'
  AND detected_at >= $1::timestamp
  AND detected_at <= $2::timestamp;
```

`$1='2026-11-12 00:00:00'`; `$2='2026-12-03 11:04:33.407346'`.

```sql
SELECT count(*) AS snapshots
FROM neon_snapshots ns
JOIN tracked_signals ts ON ts.id=ns.tracked_signal_id
WHERE ts.sentiment_key='neon_support_bounce'
  AND ts.detected_at >= $1::timestamp
  AND ts.detected_at <= $2::timestamp;
```

The wider initial cohort count returned 12,854 snapshots.

```sql
WITH signals AS (
  SELECT id,symbol,detected_at FROM tracked_signals
  WHERE sentiment_key='neon_support_bounce'
    AND detected_at >= $1::timestamp AND detected_at <= $2::timestamp
), syms AS (SELECT DISTINCT symbol FROM signals)
SELECT
 (SELECT count(*) FROM signals) AS signals,
 (SELECT count(DISTINCT symbol) FROM signals) AS symbols,
 (SELECT count(*) FROM stealth_abneon_shadow_candidates c JOIN syms USING(symbol)
   WHERE (c.created_at >= $1::timestamptz OR c.updated_at >= $1::timestamptz)
     AND c.created_at <= $2::timestamptz) AS candidates,
 (SELECT count(*) FROM stealth_abneon_shadow_evaluations e JOIN syms USING(symbol)
   WHERE e.observed_at <= $2::timestamptz AND EXISTS (
     SELECT 1 FROM signals s WHERE s.symbol=e.symbol
       AND e.observed_at >= (s.detected_at AT TIME ZONE 'UTC')-interval '3 days'
       AND e.observed_at <= (s.detected_at AT TIME ZONE 'UTC')+interval '1 day'
   )) AS evaluations_windowed,
 (SELECT count(*) FROM neon_snapshots ns JOIN signals s ON s.id=ns.tracked_signal_id
   WHERE s.detected_at >= $3::timestamp) AS snapshots_recent;
```

`$1='2026-11-12 00:00:00'`; `$2='2026-12-03 11:04:33.407346+00'`; `$3='2026-11-20 00:00:00'`. Results: 196, 154, 3,431, 12,317, 11,847.

Candidate rows are mutable. A bounded `created_at/updated_at <= cutoff` count was also checked and changed from 3,431 to 3,406 while rows were being updated. The export follows the stable 3,431-row predicate above: `created_at <= cutoff` and either `created_at` or `updated_at` is on/after Nov 12; `updated_at` is not upper-bounded.

### Snapshot metric-key check

```sql
SELECT DISTINCT k.key
FROM neon_snapshots ns
JOIN tracked_signals ts ON ts.id=ns.tracked_signal_id
CROSS JOIN LATERAL jsonb_object_keys(ns.metrics) AS k(key)
WHERE ts.sentiment_key='neon_support_bounce'
  AND ts.detected_at >= $1::timestamp AND ts.detected_at <= $2::timestamp
ORDER BY k.key;
```

`$1='2026-11-20 00:00:00'`; `$2='2026-12-03 11:04:33.407346'`. No stop/trailing metric keys were returned.

Diagnostic capability checks, also SELECT-only:

```sql
SELECT extname FROM pg_extension WHERE extname='pgcrypto';
```

```sql
SELECT n.nspname,p.proname,
       pg_get_function_identity_arguments(p.oid) AS args,
       pg_get_function_result(p.oid) AS result
FROM pg_proc p
JOIN pg_namespace n ON n.oid=p.pronamespace
WHERE p.proname ILIKE '%compress%' OR p.proname ILIKE '%lz%'
ORDER BY n.nspname,p.proname;
```

### Tracked signals export

```sql
SELECT json_agg(q)::text AS page_json
FROM (SELECT * FROM tracked_signals
      WHERE sentiment_key='neon_support_bounce'
        AND detected_at >= $1::timestamp AND detected_at <= $2::timestamp
      ORDER BY detected_at,id LIMIT $3 OFFSET $4) q;
```

`$1`/`$2` are the cohort boundaries above; page size 20; offsets `0,20,...,180`.

### Position snapshots export

```sql
SELECT json_agg(q)::text AS page_json
FROM (SELECT ns.snapshot_at,ns.tracked_signal_id,ns.symbol,ns.price_at,ns.pct_from_entry,
             ns.peak_pct,ns.status,
             ts.stop_loss_price AS current_stop_loss_price,
             ts.stop_loss_pct AS current_stop_loss_pct,
             ts.trailing_stop_level AS current_trailing_stop_level,
             ts.trailing_stop_armed_at AS current_trailing_stop_armed_at,
             ts.runner_trailing_stop_level AS current_runner_trailing_stop_level,
             ts.runner_trailing_stop_armed_at AS current_runner_trailing_stop_armed_at
      FROM neon_snapshots ns
      JOIN tracked_signals ts ON ts.id=ns.tracked_signal_id
      WHERE ts.sentiment_key='neon_support_bounce'
        AND ts.detected_at >= $1::timestamp AND ts.detected_at <= $2::timestamp
        AND ns.snapshot_at <= $2::timestamp
      ORDER BY ns.snapshot_at,ns.id LIMIT $3 OFFSET $4) q;
```

`$1='2026-11-20 00:00:00'`; `$2='2026-12-03 11:04:33.407346'`; page size 1,000; offsets `0,1000,...,11000`.

### Candidate export

```sql
WITH target_symbols AS (
  SELECT DISTINCT symbol FROM tracked_signals
  WHERE sentiment_key='neon_support_bounce'
    AND detected_at >= $1::timestamp AND detected_at <= $2::timestamp
)
SELECT json_agg(q)::text AS page_json
FROM (SELECT c.* FROM stealth_abneon_shadow_candidates c
      JOIN target_symbols ts USING(symbol)
      WHERE (c.created_at >= $1::timestamptz OR c.updated_at >= $1::timestamptz)
        AND c.created_at <= $2::timestamptz
      ORDER BY c.updated_at,c.id LIMIT $3 OFFSET $4) q;
```

`$1='2026-11-12 00:00:00'`; `$2='2026-12-03 11:04:33.407346+00'`; page size 500; offsets `0,500,...,3000`.

A sample query and the bounded candidate-count variant were also run:

```sql
WITH ts AS (SELECT DISTINCT symbol FROM tracked_signals
            WHERE sentiment_key='neon_support_bounce'
              AND detected_at >= $1::timestamp AND detected_at <= $2::timestamp)
SELECT row_to_json(q)::text AS row_json
FROM (SELECT c.* FROM stealth_abneon_shadow_candidates c JOIN ts USING(symbol)
      WHERE (c.created_at >= $1::timestamptz OR c.updated_at >= $1::timestamptz)
        AND c.created_at <= $2::timestamptz
      ORDER BY c.updated_at,c.id LIMIT 5) q;
```

```sql
WITH target_symbols AS (SELECT DISTINCT symbol FROM tracked_signals
                        WHERE sentiment_key='neon_support_bounce'
                          AND detected_at >= $1::timestamp AND detected_at <= $2::timestamp)
SELECT count(*)
FROM stealth_abneon_shadow_candidates c JOIN target_symbols ts USING(symbol)
WHERE ((c.created_at >= $1::timestamptz AND c.created_at <= $2::timestamptz)
    OR (c.updated_at >= $1::timestamptz AND c.updated_at <= $2::timestamptz));
```

### Windowed evaluations export

```sql
SELECT json_agg(q)::text AS page_json
FROM (SELECT e.* FROM stealth_abneon_shadow_evaluations e
      WHERE e.observed_at <= $2::timestamptz
        AND EXISTS (
          SELECT 1 FROM tracked_signals s
          WHERE s.sentiment_key='neon_support_bounce'
            AND s.detected_at >= $1::timestamp AND s.detected_at <= $2::timestamp
            AND s.symbol=e.symbol
            AND e.observed_at >= (s.detected_at AT TIME ZONE 'UTC')-interval '3 days'
            AND e.observed_at <= (s.detected_at AT TIME ZONE 'UTC')+interval '1 day'
        )
      ORDER BY e.observed_at,e.id LIMIT $3 OFFSET $4) q;
```

`$1='2026-11-12 00:00:00'`; `$2='2026-12-03 11:04:33.407346+00'`; pages of 500 through offset 11,000, then pages of 100 at offsets `11,500,11,600,...,12,300` (last page 17 rows).

### Small row samples used to verify shapes

```sql
SELECT row_to_json(q)::text AS row_json
FROM (SELECT * FROM tracked_signals
      WHERE sentiment_key='neon_support_bounce'
        AND detected_at >= $1::timestamp AND detected_at <= $2::timestamp
      ORDER BY detected_at,id LIMIT 5 OFFSET 0) q;
```

```sql
SELECT row_to_json(q)::text AS row_json
FROM (SELECT ns.*,ts.signal_id,ts.detected_at AS signal_detected_at
      FROM neon_snapshots ns
      JOIN tracked_signals ts ON ts.id=ns.tracked_signal_id
      WHERE ts.sentiment_key='neon_support_bounce'
        AND ts.detected_at >= $1::timestamp AND ts.detected_at <= $2::timestamp
      ORDER BY ns.snapshot_at,ns.id LIMIT 5 OFFSET 0) q;
```

```sql
WITH ts AS (SELECT DISTINCT symbol FROM tracked_signals
            WHERE sentiment_key='neon_support_bounce'
              AND detected_at >= $1::timestamp AND detected_at <= $2::timestamp)
SELECT row_to_json(q)::text AS row_json
FROM (SELECT c.* FROM stealth_abneon_shadow_candidates c JOIN ts USING(symbol)
      WHERE c.created_at >= $1::timestamptz AND c.created_at <= $2::timestamptz
      ORDER BY c.updated_at,c.id LIMIT 5) q;
```

```sql
WITH ts AS (SELECT DISTINCT symbol FROM tracked_signals
            WHERE sentiment_key='neon_support_bounce'
              AND detected_at >= $1::timestamp AND detected_at <= $2::timestamp)
SELECT row_to_json(q)::text AS row_json
FROM (SELECT e.* FROM stealth_abneon_shadow_evaluations e JOIN ts USING(symbol)
      WHERE e.observed_at >= $1::timestamptz AND e.observed_at <= $2::timestamptz
      ORDER BY e.observed_at,e.id LIMIT 5) q;
```

One 50-row JSON aggregate sample for snapshot transfer sizing was also run at offset 0; it was temporary and not included in the delivered snapshot file.

The snapshot transfer-size query used:

```sql
SELECT json_agg(q)::text AS page_json
FROM (SELECT ns.snapshot_at,ns.tracked_signal_id,ns.symbol,ns.price_at,
             ns.pct_from_entry,ns.peak_pct,ns.status,ns.metrics
      FROM neon_snapshots ns
      JOIN tracked_signals ts ON ts.id=ns.tracked_signal_id
      WHERE ts.sentiment_key='neon_support_bounce'
        AND ts.detected_at >= $1::timestamp AND ts.detected_at <= $2::timestamp
        AND ts.detected_at >= $3::timestamp
      ORDER BY ns.snapshot_at,ns.id LIMIT 50 OFFSET 0) q;
```

## BingX public candle requests

No CoinGlass or database calls were used for candles. BingX swap endpoint:
`https://open-api.bingx.com/openApi/swap/v3/quote/klines`.
Daily requests used `interval=1d&limit=700`. For 1h and 4h, each symbol used one request spanning from its earliest signal minus 7 days through its latest signal plus 3 days; start/end timestamps were aligned to candle boundaries. `data/bingx_request_manifest.json` records planned calls, retries, results, and row counts.
