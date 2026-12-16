# Leader-coin production and market-data export

- **Branch:** `leaders-1216`, based on `cab-sync-fixes` at `4ea326467327023ac2d76055e4affe0f8fcb9f1c`
- **Production DB window:** 2026-12-08 00:00:00 UTC inclusive to 2026-12-16 12:07:56.447 UTC exclusive
- **Market API window:** 2026-11-01 00:00:00 UTC through the same cutoff
- **Data commit:** [08d4944f6e1d483410ed86ead03cfa591c6e3847](https://github.com/ukdarya-netizen/altbullet-scanner/commit/08d4944f6e1d483410ed86ead03cfa591c6e3847)

All four database exports use `row_to_json(t)::text`, so each JSONL row contains every column returned by its table. Production queries were read-only. Exported row counts match the per-symbol `count(*)` queries below.

## Ticker matches found in production

| Requested base | BingX ticker |
|---|---|
| BROK | `BROK-USDT` |
| FRAX | `FRAX-USDT` |
| POWER | `POWER-USDT` |
| AGENC | `AGENC-USDT` |
| GATO | `GATO-USDT` |
| FLOAT | `FLOAT-USDT` |
| MONTRA | `MONTRA-USDT` |
| ICE | `ICEBERG-USDT` |

These are the matches present in the production DB window used for this export. No requested base had multiple ticker matches in that window.

## Production DB row counts

| Requested base | `signals` | `tracked_signals` | `pattern_decision_snapshots` | `scan_reject_log` |
|---|---:|---:|---:|---:|
| BROK | 0 | 0 | 54 | 384 |
| FRAX | 2 | 1 | 111 | 205 |
| POWER | 10 | 2 | 191 | 165 |
| AGENC | 0 | 0 | 32 | 365 |
| GATO | 0 | 0 | 258 | 294 |
| FLOAT | 0 | 0 | 326 | 232 |
| MONTRA | 0 | 0 | 229 | 255 |
| ICE → ICEBERG | 0 | 0 | 381 | 241 |
| **Total rows** | **12** | **3** | **1,582** | **2,141** |

### SQL used

Parameters:

- `$1`: `ARRAY['BROK-USDT','FRAX-USDT','POWER-USDT','AGENC-USDT','GATO-USDT','FLOAT-USDT','MONTRA-USDT','ICEBERG-USDT']`
- `$2`: `2026-12-08 00:00:00` UTC
- `$3`: `2026-12-16 12:07:56.447` UTC, exclusive
- `$4`: last exported row ID, starting at `0`; rows fetched in ID-ordered batches of 100

`signals.detected_at` and `tracked_signals.detected_at` are `timestamp without time zone`; their UTC bounds were bound as `timestamp`. The other two event-time columns are `timestamptz`.

#### `signals`

```sql
SELECT row_to_json(t)::text AS row_json
FROM public.signals t
WHERE t.symbol = ANY($1::text[])
  AND t.detected_at >= $2::timestamp
  AND t.detected_at < $3::timestamp
  AND t.id > $4
ORDER BY t.id
LIMIT 100;

SELECT t.symbol, count(*) AS row_count
FROM public.signals t
WHERE t.symbol = ANY($1::text[])
  AND t.detected_at >= $2::timestamp
  AND t.detected_at < $3::timestamp
GROUP BY t.symbol
ORDER BY t.symbol;
```

#### `tracked_signals`

```sql
SELECT row_to_json(t)::text AS row_json
FROM public.tracked_signals t
WHERE t.symbol = ANY($1::text[])
  AND t.detected_at >= $2::timestamp
  AND t.detected_at < $3::timestamp
  AND t.id > $4
ORDER BY t.id
LIMIT 100;

SELECT t.symbol, count(*) AS row_count
FROM public.tracked_signals t
WHERE t.symbol = ANY($1::text[])
  AND t.detected_at >= $2::timestamp
  AND t.detected_at < $3::timestamp
GROUP BY t.symbol
ORDER BY t.symbol;
```

#### `pattern_decision_snapshots`

```sql
SELECT row_to_json(t)::text AS row_json
FROM public.pattern_decision_snapshots t
WHERE t.symbol = ANY($1::text[])
  AND t.decision_at >= $2::timestamptz
  AND t.decision_at < $3::timestamptz
  AND t.id > $4
ORDER BY t.id
LIMIT 100;

SELECT t.symbol, count(*) AS row_count
FROM public.pattern_decision_snapshots t
WHERE t.symbol = ANY($1::text[])
  AND t.decision_at >= $2::timestamptz
  AND t.decision_at < $3::timestamptz
GROUP BY t.symbol
ORDER BY t.symbol;
```

#### `scan_reject_log`

```sql
SELECT row_to_json(t)::text AS row_json
FROM public.scan_reject_log t
WHERE t.symbol = ANY($1::text[])
  AND t.cycle_at >= $2::timestamptz
  AND t.cycle_at < $3::timestamptz
  AND t.id > $4
ORDER BY t.id
LIMIT 100;

SELECT t.symbol, count(*) AS row_count
FROM public.scan_reject_log t
WHERE t.symbol = ANY($1::text[])
  AND t.cycle_at >= $2::timestamptz
  AND t.cycle_at < $3::timestamptz
GROUP BY t.symbol
ORDER BY t.symbol;
```

## Market API collection

Each market JSONL record keeps the request parameters, HTTP status, and complete parsed response body (`raw_response` for BingX, `response` for CoinGlass). CoinGlass data calls used the base ticker without `-USDT`, UTC millisecond `start_time`/`end_time`, and the current supported exchange lists (28 futures exchanges and 11 spot exchanges). CoinGlass requests were paced sequentially. BingX klines were paginated with `limit=1000`.

Payload counts below count returned data points, not API request records. Empty arrays are retained as returned; no values were filled or substituted.

| Requested base | BingX 1h | BingX 4h | CG OI 1h | CG futures takers 1h | CG spot takers 1h | CG futures takers 4h | CG spot takers 4h | CG liquidations 1h | CG funding 1h |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| BROK | 0 | 14 | 52 | 1,093 | 0 | 274 | 0 | 0 | 52 |
| FRAX | 1,093 | 274 | 1,093 | 1,093 | 1,093 | 274 | 274 | 1,093 | 1,093 |
| POWER | 1,093 | 274 | 1,093 | 1,093 | 1,093 | 274 | 274 | 1,093 | 1,093 |
| AGENC | 0 | 13 | 48 | 1,093 | 0 | 274 | 0 | 0 | 48 |
| GATO | 994 | 250 | 994 | 1,093 | 0 | 274 | 0 | 0 | 994 |
| FLOAT | 1,037 | 260 | 1,037 | 1,093 | 0 | 274 | 0 | 0 | 1,037 |
| MONTRA | 457 | 115 | 465 | 1,093 | 0 | 274 | 0 | 0 | 465 |
| ICE → ICEBERG | 365 | 92 | 0 | 1,093 | 0 | 274 | 0 | 0 | 0 |

The BingX 1h API returned empty arrays for BROK and AGENC. CoinGlass returned `code=0` with empty arrays for the zero-count series above, including all spot-taker series except FRAX and POWER, all liquidations except FRAX and POWER, and ICEBERG OI/funding. The raw responses are included.

## Files, response counts, payload counts, and SHA-256

Hashes are the first 12 hex characters of SHA-256 over each compressed file.

| File | JSONL records / requests | Payload rows / points | SHA-256 (12) |
|---|---:|---:|---|
| `db/signals.jsonl.gz` | 12 | 12 rows | `e76e67287c9d` |
| `db/tracked_signals.jsonl.gz` | 3 | 3 rows | `1f47365235ab` |
| `db/pattern_decision_snapshots.jsonl.gz` | 1,582 | 1,582 rows | `e9a19fe1a9cf` |
| `db/scan_reject_log.jsonl.gz` | 2,141 | 2,141 rows | `16914d4b6fca` |
| `market/bingx_1h_raw.jsonl.gz` | 14 | 5,039 candles | `eefc1f948903` |
| `market/bingx_4h_raw.jsonl.gz` | 8 | 1,292 candles | `8993bb9f5ccc` |
| `market/coinglass_exchange_lists_raw.jsonl.gz` | 2 | 28 futures + 11 spot exchange entries | `4a46682a8b97` |
| `market/coinglass_open_interest_raw.jsonl.gz` | 8 | 4,782 points | `86bf37bf6300` |
| `market/coinglass_volume_takers_raw.jsonl.gz` | 32 | 13,670 points | `31eef2392c5f` |
| `market/coinglass_liquidations_raw.jsonl.gz` | 8 | 2,186 points | `9fc7b63eb3d5` |
| `market/coinglass_funding_raw.jsonl.gz` | 8 | 4,782 points | `7c63e5df025e` |

No application code, DB schema, DB data, secrets, or `main` branch was changed. Tests and publishing were not run.
