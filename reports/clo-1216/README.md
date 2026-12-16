# CLO production and market-data export

- **Branch:** `clo-1216`, based on `cab-sync-fixes` at `4ea326467327023ac2d76055e4affe0f8fcb9f1c`
- **Production DB window:** 2026-12-08 00:00:00 UTC inclusive to 2026-12-16 16:11:51.434 UTC exclusive
- **Market API window:** 2026-11-01 00:00:00 UTC through the same cutoff
- **Data commit:** [032435cfce4387a0110df83a8b5f012101d4ccda](https://github.com/ukdarya-netizen/altbullet-scanner/commit/032435cfce4387a0110df83a8b5f012101d4ccda)

All four database exports use `row_to_json(t)::text`, so each JSONL row contains every column returned by its table. Production queries were read-only. Exported row counts match the `count(*)` queries below.

## Ticker match found in production

| Requested base | BingX ticker |
|---|---|
| CLO | `CLO-USDT` |

The production-window lookup returned one match; no additional CLO-prefixed ticker was found in that window.

## Production DB row counts

| BingX ticker | `signals` | `tracked_signals` | `pattern_decision_snapshots` | `scan_reject_log` |
|---|---:|---:|---:|---:|
| CLO-USDT | 0 | 0 | 117 | 128 |
| **Total rows** | **0** | **0** | **117** | **128** |

### SQL used

Parameters:

- `$1`: `ARRAY['CLO-USDT']`
- `$2`: `2026-12-08 00:00:00` UTC
- `$3`: `2026-12-16 16:11:51.434` UTC, exclusive
- `$4`: last exported row ID, starting at `0`; rows fetched in ID-ordered batches of 10

`signals.detected_at` and `tracked_signals.detected_at` are `timestamp without time zone`; their UTC bounds were bound as `timestamp`. The other two event-time columns are `timestamptz`.

Ticker lookup used `$1` = `2026-12-08 00:00:00` UTC, `$2` = cutoff above, `$3` = `CLO%-USDT`:

```sql
SELECT DISTINCT symbol FROM (
  SELECT symbol FROM public.signals WHERE detected_at >= $1::timestamp AND detected_at < $2::timestamp AND symbol LIKE $3
  UNION ALL SELECT symbol FROM public.tracked_signals WHERE detected_at >= $1::timestamp AND detected_at < $2::timestamp AND symbol LIKE $3
  UNION ALL SELECT symbol FROM public.pattern_decision_snapshots WHERE decision_at >= $1::timestamptz AND decision_at < $2::timestamptz AND symbol LIKE $3
  UNION ALL SELECT symbol FROM public.scan_reject_log WHERE cycle_at >= $1::timestamptz AND cycle_at < $2::timestamptz AND symbol LIKE $3
) s ORDER BY symbol;
```

#### `signals`

```sql
SELECT COALESCE(json_agg(row_to_json(t))::text, '[]') AS payload
FROM (
  SELECT * FROM public.signals
  WHERE symbol = ANY($1::text[]) AND detected_at >= $2::timestamp AND detected_at < $3::timestamp AND id > $4
  ORDER BY id LIMIT 10
) t;

SELECT count(*) AS row_count FROM public.signals
WHERE symbol = ANY($1::text[]) AND detected_at >= $2::timestamp AND detected_at < $3::timestamp;
```

#### `tracked_signals`

```sql
SELECT COALESCE(json_agg(row_to_json(t))::text, '[]') AS payload
FROM (
  SELECT * FROM public.tracked_signals
  WHERE symbol = ANY($1::text[]) AND detected_at >= $2::timestamp AND detected_at < $3::timestamp AND id > $4
  ORDER BY id LIMIT 10
) t;

SELECT count(*) AS row_count FROM public.tracked_signals
WHERE symbol = ANY($1::text[]) AND detected_at >= $2::timestamp AND detected_at < $3::timestamp;
```

#### `pattern_decision_snapshots`

```sql
SELECT COALESCE(json_agg(row_to_json(t))::text, '[]') AS payload
FROM (
  SELECT * FROM public.pattern_decision_snapshots
  WHERE symbol = ANY($1::text[]) AND decision_at >= $2::timestamptz AND decision_at < $3::timestamptz AND id > $4
  ORDER BY id LIMIT 10
) t;

SELECT count(*) AS row_count FROM public.pattern_decision_snapshots
WHERE symbol = ANY($1::text[]) AND decision_at >= $2::timestamptz AND decision_at < $3::timestamptz;
```

#### `scan_reject_log`

```sql
SELECT COALESCE(json_agg(row_to_json(t))::text, '[]') AS payload
FROM (
  SELECT * FROM public.scan_reject_log
  WHERE symbol = ANY($1::text[]) AND cycle_at >= $2::timestamptz AND cycle_at < $3::timestamptz AND id > $4
  ORDER BY id LIMIT 10
) t;

SELECT count(*) AS row_count FROM public.scan_reject_log
WHERE symbol = ANY($1::text[]) AND cycle_at >= $2::timestamptz AND cycle_at < $3::timestamptz;
```

## Market API collection

Each market JSONL record keeps request parameters, HTTP status, and the complete parsed response body (`raw_response` for BingX, `response` for CoinGlass). CoinGlass data requests used base ticker `CLO`, UTC millisecond `start_time`/`end_time`, and the current supported exchange lists (28 futures exchanges and 11 spot exchanges). CoinGlass requests were paced sequentially. BingX klines used `limit=1000` and pagination where needed.

Payload counts below count returned data points, not API request records. All market requests returned HTTP 200. Empty arrays are retained as returned; no values were filled or substituted. The only empty data series were CoinGlass spot takers at 1h and 4h.

| Series | Requests / raw records | Payload rows / points |
|---|---:|---:|
| BingX klines 1h | 2 | 1,097 candles |
| BingX klines 4h | 1 | 275 candles |
| CoinGlass supported exchange lists | 2 | 28 futures + 11 spot exchange entries |
| CoinGlass aggregated OI 1h | 1 | 1,097 points |
| CoinGlass futures takers 1h / 4h | 2 | 1,097 / 275 points |
| CoinGlass spot takers 1h / 4h | 2 | 0 / 0 points |
| CoinGlass liquidations 1h | 1 | 1,097 points |
| CoinGlass funding 1h | 1 | 1,097 points |

## Files, response counts, payload counts, and SHA-256

Hashes are the first 12 hex characters of SHA-256 over each compressed `.jsonl.gz` file.

| File | JSONL records / requests | Payload rows / points | SHA-256 (12) |
|---|---:|---:|---|
| `db/signals.jsonl.gz` | 0 | 0 rows | `59869db34853` |
| `db/tracked_signals.jsonl.gz` | 0 | 0 rows | `59869db34853` |
| `db/pattern_decision_snapshots.jsonl.gz` | 117 | 117 rows | `2a78bf7bad1d` |
| `db/scan_reject_log.jsonl.gz` | 128 | 128 rows | `49a2821e1b61` |
| `market/bingx_1h_raw.jsonl.gz` | 2 | 1,097 candles | `72cd6f47aa09` |
| `market/bingx_4h_raw.jsonl.gz` | 1 | 275 candles | `c311f04eeb3e` |
| `market/coinglass_exchange_lists_raw.jsonl.gz` | 2 | 28 futures + 11 spot exchange entries | `63ffd9917480` |
| `market/coinglass_open_interest_raw.jsonl.gz` | 1 | 1,097 points | `420536a0258d` |
| `market/coinglass_volume_takers_raw.jsonl.gz` | 4 | 1,372 points | `892eb29cfc55` |
| `market/coinglass_liquidations_raw.jsonl.gz` | 1 | 1,097 points | `ebdd4152eca4` |
| `market/coinglass_funding_raw.jsonl.gz` | 1 | 1,097 points | `687df29539b6` |

No application code, DB schema, production DB data, secrets, or `main` branch was changed. Production access was SELECT-only. Tests were not run and the app was not published.
