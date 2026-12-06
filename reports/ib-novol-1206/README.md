# IB CoinGlass volume-unavailable export

DB environment: production (SELECT only).
DB cutoff: 2026-12-06 09:48:02.876522+00 UTC. Window: [2026-11-29T09:48:02.876Z, 2026-12-06T09:48:02.876Z].

## CSV files

- unavailable_by_symbol.csv — 16 data rows; symbol, count, first/last decision time.
- other_seq_by_symbol.csv — 16 data rows; other `ib_seq_*` counts and reason counts for each symbol with unavailable decisions.
- unavailable_events.csv — 29 data rows; all production snapshot columns plus signal candle and 72h-forward price fields.
- other_seq_events.csv — 3 data rows; all columns for other `ib_seq_*` decisions on affected symbols.
- bingx_1h.csv — 358 closed 1h candles across 16 symbols. Latest closed candle start: 2026-12-06T08:00:00.000Z.
- bingx_requests.csv — 16 request rows.
- bingx_errors.csv — 0 error rows.
- sql_queries.csv — 8 executed SELECT statements with bound parameters.

Forward-window definition: `signal_candle_close` is the last object's close from `entry_metrics->'candles'`. `window_start` is one hour after that object's time, i.e. after the signal candle closes. The requested horizon ends 72 hours later. Maximum price is the maximum high among closed BingX 1h candles whose start is in [window_start, window_end_requested). `window_complete` is false where the full 72 hours were not yet observable at the DB cutoff; the max and growth there cover only the available closed candles through `window_end_observed`. Growth percent is `(max_high_next_72h / signal_candle_close - 1) * 100`.

## BingX source

Public endpoint: `GET https://open-api.bingx.com/openApi/swap/v3/quote/klines` with interval=1h, limit=1000, symbol/startTime/endTime recorded in bingx_requests.csv. Calls were sequential with a one-second pause. NIULAI-USDT succeeded on retry after the first response asked to retry later.

## SQL executed

All database queries used production read-only SELECT. `as_of` is the value from query 1; `$1`=`impulse_buy`, `$2`=`ib_seq_volume_unavailable`, `$3`=`2026-12-06 09:48:02.876522+00`. Exact SQL and bindings:

### 1 as_of

Parameters: []

```sql
SELECT now() AS as_of
```

### 2 reason_counts

Parameters: ["impulse_buy","2026-12-06 09:48:02.876522+00"]

```sql
SELECT decision_reason, count(*) AS n, count(DISTINCT symbol) AS symbols, min(decision_at) AS first_at, max(decision_at) AS last_at FROM pattern_decision_snapshots WHERE pattern_key = $1 AND decision_at >= $2::timestamptz - interval '7 days' AND decision_at <= $2::timestamptz AND left(decision_reason, 7) = 'ib_seq_' GROUP BY decision_reason ORDER BY decision_reason
```

### 3 unavailable_count

Parameters: ["impulse_buy","ib_seq_volume_unavailable","2026-12-06 09:48:02.876522+00"]

```sql
SELECT count(*) AS n, count(DISTINCT symbol) AS symbols FROM pattern_decision_snapshots WHERE pattern_key = $1 AND decision_reason = $2 AND decision_at >= $3::timestamptz - interval '7 days' AND decision_at <= $3::timestamptz
```

### 4 sample

Parameters: ["impulse_buy"]

```sql
SELECT id, symbol, decision_at, decision_reason, entry_price, entry_metrics->'candles' AS candles, entry_metrics FROM pattern_decision_snapshots WHERE pattern_key = $1 AND decision_at >= now() - interval '7 days' AND left(decision_reason, 7) = 'ib_seq_' ORDER BY decision_at DESC LIMIT 5
```

### 5 unavailable_by_symbol

Parameters: ["impulse_buy","ib_seq_volume_unavailable","2026-12-06 09:48:02.876522+00"]

```sql
SELECT symbol, count(*) AS unavailable_count, min(decision_at) AS first_at, max(decision_at) AS last_at FROM pattern_decision_snapshots WHERE pattern_key = $1 AND decision_reason = $2 AND decision_at >= $3::timestamptz - interval '7 days' AND decision_at <= $3::timestamptz GROUP BY symbol ORDER BY symbol
```

### 6 other_seq_counts_by_symbol

Parameters: ["impulse_buy","ib_seq_volume_unavailable","2026-12-06 09:48:02.876522+00"]

```sql
WITH unavailable_symbols AS (SELECT DISTINCT symbol FROM pattern_decision_snapshots WHERE pattern_key = $1 AND decision_reason = $2 AND decision_at >= $3::timestamptz - interval '7 days' AND decision_at <= $3::timestamptz), other_counts AS (SELECT d.symbol, d.decision_reason, count(*) AS n, min(d.decision_at) AS first_at, max(d.decision_at) AS last_at FROM pattern_decision_snapshots d JOIN unavailable_symbols u ON u.symbol = d.symbol WHERE d.pattern_key = $1 AND d.decision_at >= $3::timestamptz - interval '7 days' AND d.decision_at <= $3::timestamptz AND left(d.decision_reason, 7) = 'ib_seq_' AND d.decision_reason <> $2 GROUP BY d.symbol, d.decision_reason) SELECT u.symbol, coalesce(sum(o.n), 0) AS other_seq_count, coalesce(jsonb_object_agg(o.decision_reason, o.n) FILTER (WHERE o.decision_reason IS NOT NULL), '{}'::jsonb) AS reason_counts, min(o.first_at) AS first_other_at, max(o.last_at) AS last_other_at FROM unavailable_symbols u LEFT JOIN other_counts o ON o.symbol = u.symbol GROUP BY u.symbol ORDER BY u.symbol
```

### 7 unavailable_event_rows

Parameters: ["impulse_buy","ib_seq_volume_unavailable","2026-12-06 09:48:02.876522+00"]

```sql
SELECT to_jsonb(d)::text AS row_json, d.entry_metrics->'candles'->-1 AS last_candle FROM pattern_decision_snapshots d WHERE d.pattern_key = $1 AND d.decision_reason = $2 AND d.decision_at >= $3::timestamptz - interval '7 days' AND d.decision_at <= $3::timestamptz ORDER BY d.decision_at, d.id
```

### 8 other_seq_event_rows

Parameters: ["impulse_buy","ib_seq_volume_unavailable","2026-12-06 09:48:02.876522+00"]

```sql
WITH unavailable_symbols AS (SELECT DISTINCT symbol FROM pattern_decision_snapshots WHERE pattern_key = $1 AND decision_reason = $2 AND decision_at >= $3::timestamptz - interval '7 days' AND decision_at <= $3::timestamptz) SELECT to_jsonb(d)::text AS row_json FROM pattern_decision_snapshots d JOIN unavailable_symbols u ON u.symbol = d.symbol WHERE d.pattern_key = $1 AND d.decision_at >= $3::timestamptz - interval '7 days' AND d.decision_at <= $3::timestamptz AND left(d.decision_reason, 7) = 'ib_seq_' AND d.decision_reason <> $2 ORDER BY d.symbol, d.decision_at, d.id
```
