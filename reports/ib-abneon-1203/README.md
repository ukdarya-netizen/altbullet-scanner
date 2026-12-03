# Raw ABNeon / Impulse Buy export

Production data was read with `SELECT` only. The database and application code were not changed. Local candle caches were read first; supplemental candles came only from BingX's public swap-kline endpoint. No CoinGlass requests were made.

**Fixed data cutoffs**
- ABNeon / AT: `2026-12-03 08:00:00 UTC` (requested window starts `2026-11-24 00:00:00 UTC`).
- IB rows and candle event set: production `now()` captured as `2026-12-03 08:32:50.751887 UTC`.

## Files and row counts

All CSVs and JSONL files are gzip-compressed. JSON columns are serialized as JSON text in CSV; JSONL files preserve each complete row as JSON.

| File | Data rows |
|---|---:|
| `data/at_abneon_candidates.csv.gz` | 1 |
| `data/at_abneon_evaluations.csv.gz` | 16 |
| `data/at_scan_reject_log.csv.gz` | 1,076 |
| `data/at_neon_decision_snapshots.csv.gz` | 60 |
| `data/at_bingx_1d.csv.gz` | 406 |
| `data/at_bingx_4h.csv.gz` | 80 |
| `data/at_bingx_1h.csv.gz` | 319 |
| `data/ib_tracked_signals.csv.gz` | 295 |
| `data/ib_tracked_signals.jsonl.gz` | 295 |
| `data/ib_position_snapshots.csv.gz` | 1,465 |
| `data/ib_position_snapshots.jsonl.gz` | 1,465 |
| `data/ib_flow_evaluations.csv.gz` | 4,620 |
| `data/ib_flow_evaluations.jsonl.gz` | 4,620 |
| `data/ib_rejected_pattern_decision_snapshots.csv.gz` | 2,107 |
| `data/ib_rejected_pattern_decision_snapshots.jsonl.gz` | 2,107 |
| `data/ib_rejected_scan_log.csv.gz` | 562 |
| `data/ib_rejected_scan_log.jsonl.gz` | 562 |
| `data/ib_bingx_1h_candles.csv.gz` | 100,709 |
| `data/ib_bingx_1h_event_windows.csv.gz` | 2,964 |
| `data/ib_bingx_1h_missing.csv.gz` | 613 missing symbol-hours |
| `data/ib_bingx_1h_errors.json.gz` | 7 API error records |
| `data/ib_bingx_1h_manifest.json.gz` | 1 manifest |
| `data/row_counts.json` | 1 manifest |

No requested table or column was absent in the schema inspection.

## BingX candle coverage

The 1h candle file uses local `reports/.cache`, `reports/.cache-lc`, and `reports/.cache-ib` first; complete groups of four cached BingX 15m bars were aggregated to 1h. Only uncovered hours were requested from BingX, at up to four concurrent requests. The grouped plan made 122 per-symbol interval requests; 115 returned successfully and 7 symbols returned the offline-symbol error. The 613 missing hours are listed with symbol, time, event references, and reason in `data/ib_bingx_1h_missing.csv.gz`.

API error symbols (`109418`, symbol offline): `AMEMECOIN-USDT`, `BEN-USDT`, `BUN-USDT`, `CLAUDIA-USDT`, `DOPE-USDT`, `FTR-USDT`, `KNOTS-USDT`.

Additional symbol-hours not present in cache or returned candles: `DACITYCOIN-USDT`, `FIONA-USDT`, `ICEBERG-USDT`, `MIHAO-USDT`, `MONTRA-USDT`. Their exact missing hours are in the missing-hours CSV. Future hours after the fixed cutoff are not downloaded; each event's full requested window and available-through time are in the event-windows CSV.

## Production SQL executed

All database statements below were executed against the production read replica. Pagination calls repeated the shown statement with the listed bounds and offsets. Values were passed as parameters.

### Schema discovery

```sql
SELECT table_name
FROM information_schema.tables
WHERE table_schema='public'
  AND (table_name ILIKE '%abneon%'
       OR table_name IN ('scan_reject_log','tracked_signals','signals')
       OR table_name ILIKE '%candle%')
ORDER BY table_name;
```

```sql
SELECT table_name, column_name, data_type
FROM information_schema.columns
WHERE table_schema='public'
  AND table_name = ANY($1::text[])
ORDER BY table_name, ordinal_position;
```

Parameter `$1`: `['stealth_abneon_shadow_candidates','stealth_abneon_shadow_evaluations','scan_reject_log','pattern_decision_snapshots','tracked_signals','stealth_hourly_snapshots','neon_snapshots']`.

### Cutoff / counts

```sql
SELECT now() AS export_cutoff_utc;
```

The following count query was run with `$1='2026-11-01 00:00:00+00'`, `$2='2026-12-03 08:32:50.751887+00'`, `$3='2026-11-24 00:00:00+00'`:

```sql
SELECT
 (SELECT count(*) FROM tracked_signals
  WHERE sentiment_key='impulse_buy' AND detected_at >= $1::timestamptz AND detected_at <= $2::timestamptz) AS ib_signals,
 (SELECT count(*) FROM pattern_decision_snapshots
  WHERE pattern_key='impulse_buy' AND decision_kind='rejected'
    AND decision_at >= $1::timestamptz AND decision_at <= $2::timestamptz
    AND (left(decision_reason,8)='wyckoff_' OR left(decision_reason,10)='ib_vsa30m_'
      OR decision_reason='ib_crowd_long_ge_70pct'
      OR (decision_reason='price24h_below_15' AND COALESCE((entry_metrics->>'price24h')::numeric,0)>=15))) AS ib_rejected_snapshots,
 (SELECT count(*) FROM stealth_abneon_shadow_evaluations
  WHERE detection_method='impulse_buy_flow' AND observed_at <= $2::timestamptz) AS ib_flow_all,
 (SELECT count(*) FROM scan_reject_log
  WHERE pattern='impulse_buy' AND cycle_at >= $1::timestamptz AND cycle_at <= $2::timestamptz
    AND (left(reason,8)='wyckoff_' OR left(reason,10)='ib_vsa30m_'
      OR reason='ib_crowd_long_ge_70pct'
      OR (reason='price24h_below_15' AND COALESCE(price24h,0)>=15))) AS ib_scan_rejects,
 (SELECT count(*) FROM stealth_abneon_shadow_candidates
  WHERE symbol='AT-USDT' AND updated_at >= $3::timestamptz AND updated_at <= $2::timestamptz) AS at_candidates,
 (SELECT count(*) FROM stealth_abneon_shadow_evaluations
  WHERE symbol='AT-USDT' AND observed_at >= $3::timestamptz AND observed_at <= $2::timestamptz) AS at_evaluations,
 (SELECT count(*) FROM scan_reject_log
  WHERE symbol='AT-USDT' AND cycle_at >= $3::timestamptz AND cycle_at <= $2::timestamptz) AS at_rejects,
 (SELECT count(*) FROM pattern_decision_snapshots
  WHERE symbol='AT-USDT' AND pattern_key='neon_support_bounce'
    AND decision_at >= $3::timestamptz AND decision_at <= $2::timestamptz) AS at_neon_decisions;
```

The snapshot count query used `$1='2026-11-01 00:00:00+00'`, `$2='2026-12-03 08:32:50.751887+00'`:

```sql
SELECT count(*)
FROM stealth_hourly_snapshots ss
JOIN tracked_signals ts ON ts.id=ss.tracked_signal_id
WHERE ts.sentiment_key='impulse_buy'
  AND ts.detected_at >= $1::timestamptz
  AND ts.detected_at <= $2::timestamptz;
```

### Raw-row export queries

**AT candidates** (first bounded export, `$1='AT-USDT'`, `$2='2026-11-24 00:00:00+00'`, `$3='2026-12-03 08:00:00+00'`, paged as captured):

```sql
SELECT row_to_json(q)::text AS row_json
FROM (SELECT * FROM stealth_abneon_shadow_candidates
      WHERE symbol=$1 AND updated_at >= $2::timestamptz AND updated_at <= $3::timestamptz
      ORDER BY updated_at,id LIMIT $4 OFFSET $5) q;
```

A later unbounded symbol read to confirm candidate rows was also executed:

```sql
SELECT row_to_json(q)::text AS row_json
FROM (SELECT * FROM stealth_abneon_shadow_candidates WHERE symbol=$1 ORDER BY updated_at DESC) q;
```

Parameter `$1`: `AT-USDT`. The delivered candidate CSV contains the captured row within the requested window.

**AT evaluations**:

```sql
SELECT row_to_json(q)::text AS row_json
FROM (SELECT * FROM stealth_abneon_shadow_evaluations
      WHERE symbol=$1 AND observed_at >= $2::timestamptz AND observed_at <= $3::timestamptz
      ORDER BY observed_at,id LIMIT $4 OFFSET $5) q;
```

Parameters: `AT-USDT`, `2026-11-24 00:00:00+00`, `2026-12-03 08:00:00+00`; page size 50.

**AT scan rejects**:

```sql
SELECT row_to_json(q)::text AS row_json
FROM (SELECT * FROM scan_reject_log
      WHERE symbol=$1 AND cycle_at >= $2::timestamptz AND cycle_at <= $3::timestamptz
      ORDER BY cycle_at,id LIMIT $4 OFFSET $5) q;
```

Parameters: `AT-USDT`, same window; page size 100, offsets `0,100,...,1000` (last page returned 76 before the 08:00 cutoff filter).

**AT Neon decision snapshots**:

```sql
SELECT row_to_json(q)::text AS row_json
FROM (SELECT * FROM pattern_decision_snapshots
      WHERE symbol=$1 AND pattern_key='neon_support_bounce'
        AND decision_at >= $2::timestamptz AND decision_at <= $3::timestamptz
      ORDER BY decision_at,id LIMIT $4 OFFSET $5) q;
```

Parameters: `AT-USDT`, same window; page size 20, offsets `0,20,40`.

**IB tracked signals**:

```sql
SELECT row_to_json(q)::text AS row_json
FROM (SELECT * FROM tracked_signals
      WHERE sentiment_key='impulse_buy' AND detected_at >= $1::timestamptz AND detected_at <= $2::timestamptz
      ORDER BY detected_at,id LIMIT $3 OFFSET $4) q;
```

Parameters: Nov 1 start and fixed IB cutoff; page size 20, offsets `0,20,...,280`.

**IB position snapshots**:

```sql
SELECT row_to_json(q)::text AS row_json
FROM (SELECT ss.*, ts.signal_id
      FROM stealth_hourly_snapshots ss
      JOIN tracked_signals ts ON ts.id=ss.tracked_signal_id
      WHERE ts.sentiment_key=$1 AND ts.detected_at >= $2::timestamptz AND ts.detected_at <= $3::timestamptz
      ORDER BY ss.snapshot_at,ss.id LIMIT $4 OFFSET $5) q;
```

Parameters: `impulse_buy`, Nov 1 start, fixed IB cutoff; page size 10 for offsets `0..140` and `170..1460`, plus a 20-row page at offset 150. An additional 10-row request at offset 160 overlapped the offset-150 page and was excluded; the final snapshot export contains 1,465 unique rows.

**IB flow evaluations**:

```sql
SELECT row_to_json(q)::text AS row_json
FROM (SELECT * FROM stealth_abneon_shadow_evaluations
      WHERE detection_method='impulse_buy_flow' AND observed_at <= $1::timestamptz
      ORDER BY observed_at,id LIMIT $2 OFFSET $3) q;
```

Fixed IB cutoff; initial pages of 50 at offsets `0,50,...,4600`, then the two remaining rows at offset 4618.

**IB rejected decision snapshots** (all three reason families, including p24h-qualified `price24h_below_15`):

```sql
SELECT row_to_json(q)::text AS row_json
FROM (SELECT * FROM pattern_decision_snapshots
      WHERE pattern_key='impulse_buy' AND decision_kind='rejected'
        AND decision_at >= $1::timestamptz AND decision_at < $2::timestamptz
        AND (left(decision_reason,8)='wyckoff_' OR left(decision_reason,10)='ib_vsa30m_'
          OR decision_reason='ib_crowd_long_ge_70pct'
          OR (decision_reason='price24h_below_15'
              AND COALESCE((entry_metrics->>'price24h')::numeric,0)>=15))
      ORDER BY id LIMIT $3 OFFSET $4) q;
```

The count version used the same predicates with `SELECT count(*)`. Data was fetched in UTC day windows `2026-11-01` through `2026-12-03`, page size 50, offsets per day advanced by 50 until a short/empty page. A wide-range pagination attempt used `ORDER BY decision_at,id LIMIT 50 OFFSET n` for offsets `0..450`; offset 500 and a keyset query were canceled by replica recovery, so daily slices were used. Final rows deduplicated by primary `id`.

**IB scan_reject_log**:

```sql
SELECT row_to_json(q)::text AS row_json
FROM (SELECT * FROM scan_reject_log
      WHERE pattern='impulse_buy' AND cycle_at >= $1::timestamptz AND cycle_at <= $2::timestamptz
        AND (left(reason,8)='wyckoff_' OR left(reason,10)='ib_vsa30m_'
          OR reason='ib_crowd_long_ge_70pct'
          OR (reason='price24h_below_15' AND COALESCE(price24h,0)>=15))
      ORDER BY id LIMIT $3 OFFSET $4) q;
```

The count version used the same predicates with `SELECT count(*)`. Parameters: Nov 1 start and fixed IB cutoff; page size 50, offsets `0,50,...,550`.

### Failed read attempts

These were read-only SELECT attempts and returned no data:
- Wide date-range rejected-snapshot query:

```sql
SELECT row_to_json(q)::text AS row_json
FROM (SELECT * FROM pattern_decision_snapshots
      WHERE pattern_key='impulse_buy' AND decision_kind='rejected'
        AND decision_at >= $1::timestamptz AND decision_at <= $2::timestamptz
        AND (left(decision_reason,8)='wyckoff_' OR left(decision_reason,10)='ib_vsa30m_'
          OR decision_reason='ib_crowd_long_ge_70pct'
          OR (decision_reason='price24h_below_15'
              AND COALESCE((entry_metrics->>'price24h')::numeric,0)>=15))
      ORDER BY decision_at,id LIMIT 50 OFFSET $3) q;
```

  The wide-range `LIMIT 50 OFFSET n` reads at offsets `0,50,...,450` yielded 500 saved rows; offset 500 was canceled with PostgreSQL `canceling statement due to conflict with recovery`.
- Grouping attempts over the same reason families:

```sql
SELECT decision_reason, count(*)
FROM pattern_decision_snapshots
WHERE pattern_key='impulse_buy' AND decision_kind='rejected'
  AND decision_at >= $1::timestamptz AND decision_at <= $2::timestamptz
GROUP BY decision_reason ORDER BY count(*) DESC;
```

```sql
SELECT reason, count(*), count(DISTINCT symbol)
FROM scan_reject_log
WHERE pattern='impulse_buy'
  AND cycle_at >= $1::timestamptz AND cycle_at <= $2::timestamptz
GROUP BY reason ORDER BY count(*) DESC;
```

  These grouping reads were canceled with recovery conflict.
- Keyset retry:

```sql
SELECT row_to_json(q)::text AS row_json
FROM (SELECT * FROM pattern_decision_snapshots
      WHERE pattern_key='impulse_buy' AND decision_kind='rejected' AND id > 0
      ORDER BY id LIMIT 50) q;
```

  This was also canceled with recovery conflict; daily slices replaced the wide scans.

## Public BingX requests

Endpoint: `https://open-api.bingx.com/openApi/swap/v3/quote/klines`; parameters used `symbol`, `interval=1h`, `startTime`, `endTime`, `limit=1000`. Local cache rows were kept on timestamp collisions. No credentials were sent.
