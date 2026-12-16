# FRAX / POWER / ARK production data export

- **Symbols:** FRAX-USDT, POWER-USDT, ARK-USDT
- **Market-data start:** 2026-08-01 00:00:00 UTC
- **Single request cutoff:** 2026-12-16 06:25:55.353 UTC
- **Production DB window:** 2026-12-08 00:00:00 UTC (inclusive) to cutoff (exclusive)
- **Branch:** `frax-power-ark-1216`, based on `github/cab-sync-fixes`
- **Data commit:** [7c824924df2ea8078a6f8776be86e3abd15476e5](https://github.com/ukdarya-netizen/altbullet-scanner/commit/7c824924df2ea8078a6f8776be86e3abd15476e5)

## Files

Each gzip file contains newline-delimited JSON. DB records are one JSON object per line. Market files contain one JSONL record per raw API response; the API response body is retained under `raw_response` (BingX) or `response` (CoinGlass). The hash column is the first 12 hex characters of SHA-256 over the compressed file bytes.

| File | JSONL records | Data points in payload | SHA-256 (12) |
|---|---:|---:|---|
| `db/tracked_signals.jsonl.gz` | 3 | 3 | `ab7a1510b791` |
| `db/pattern_decision_snapshots.jsonl.gz` | 397 | 397 | `c2c4b37e8fe8` |
| `db/scan_reject_log.jsonl.gz` | 593 | 593 | `ed23f1389a9b` |
| `market/bingx_1h_raw.jsonl.gz` | 14 | 9885 | `3067b6b86973` |
| `market/bingx_4h_raw.jsonl.gz` | 3 | 2472 | `ecc5ea3dfbec` |
| `market/coinglass_volume_takers_raw.jsonl.gz` | 12 | 24714 | `0a4da900ec11` |
| `market/coinglass_open_interest_raw.jsonl.gz` | 3 | 9883 | `9cfb7c673acf` |
| `market/coinglass_liquidations_raw.jsonl.gz` | 3 | 9885 | `42d7e472c5a4` |
| `market/coinglass_funding_raw.jsonl.gz` | 3 | 9885 | `80e8910c7e97` |
| `market/coinglass_exchange_lists_raw.jsonl.gz` | 2 | 2 lists (28 futures, 11 spot) | `88c0b1f3f544` |

DB row counts were checked against production `count(*)`: 3 tracked signals, 397 pattern decision snapshots, and 593 scan rejects.

## Market collection

- BingX endpoint: `/openApi/swap/v3/quote/klines`; intervals 1h and 4h; `limit=1000`; requests are paginated by candle timestamp. The raw response object is preserved without transforming its fields. Successful candles cover 2026-08-01 00:00 UTC through the last candle at or before cutoff: 9,885 1h candles and 2,472 4h candles across the three symbols.
- The first full-span BingX ARK-USDT 1h request returned API `code=100410`; that raw error response remains in the 1h file. Five month-bounded follow-up requests returned 3,295 ARK 1h candles over the full requested window, so the candle coverage is complete.
- CoinGlass current supported-exchange lists were fetched with the export: 28 futures exchanges and 11 spot exchanges. They are included as raw responses. The complete current lists were supplied to endpoints that accept `exchange_list`.
- CoinGlass futures and spot volume/taker series use `aggregated-taker-buy-sell-volume/history` for 1h and 4h. The response contains aggregated buy/sell volume fields; this same response supplies the volume and taker observations rather than a separate volume endpoint. The raw responses contain 24,714 data points total.
- Additional CoinGlass endpoints: futures OI `open-interest/aggregated-history` (1h), liquidations `liquidation/aggregated-history` (1h), and OI-weighted funding `funding-rate/oi-weight-history` (1h). All returned data timestamps fall within 2026-08-01 00:00 UTC and the request cutoff. OI has 3,294 observations for FRAX and POWER and 3,295 for ARK; FRAX and POWER lack the 2026-09-07 01:00 UTC observation. Targeted reads for that interval also did not return it, so the gap is left unfilled.
- CoinGlass data requests used UTC millisecond `start_time` and `end_time`, an interval-specific limit sized to the requested window (capped at 4,500), and the base ticker without `-USDT`. No API credentials are included in the export.

## Production SQL

All queries were read-only against the production replica. `row_to_json(t)::text` exports every column present on each matching row. Queries were fetched in ID-ordered batches of 100 using `$4` as the last exported ID (initially 0).

Parameters: 

- `$1`: `ARRAY['FRAX-USDT','POWER-USDT','ARK-USDT']`
- `$2`: `2026-12-08 00:00:00` (UTC)
- `$3`: `2026-12-16 06:25:55.353` (UTC; exclusive)
- `$4`: last exported integer ID, starting at 0

The `tracked_signals.detected_at` column is stored as `timestamp without time zone`; the two other time columns are `timestamptz`.

### tracked_signals

`$2` and `$3` are bound as `timestamp`.

```sql
SELECT row_to_json(t)::text AS row_json
FROM public.tracked_signals t
WHERE t.symbol = ANY($1::text[])
  AND t.detected_at >= $2::timestamp
  AND t.detected_at < $3::timestamp
  AND t.id > $4
ORDER BY t.id
LIMIT 100;

SELECT count(*) AS row_count
FROM public.tracked_signals t
WHERE t.symbol = ANY($1::text[])
  AND t.detected_at >= $2::timestamp
  AND t.detected_at < $3::timestamp;
```

### pattern_decision_snapshots

`$2` and `$3` are bound as `timestamptz`.

```sql
SELECT row_to_json(t)::text AS row_json
FROM public.pattern_decision_snapshots t
WHERE t.symbol = ANY($1::text[])
  AND t.decision_at >= $2::timestamptz
  AND t.decision_at < $3::timestamptz
  AND t.id > $4
ORDER BY t.id
LIMIT 100;

SELECT count(*) AS row_count
FROM public.pattern_decision_snapshots t
WHERE t.symbol = ANY($1::text[])
  AND t.decision_at >= $2::timestamptz
  AND t.decision_at < $3::timestamptz;
```

### scan_reject_log

`$2` and `$3` are bound as `timestamptz`.

```sql
SELECT row_to_json(t)::text AS row_json
FROM public.scan_reject_log t
WHERE t.symbol = ANY($1::text[])
  AND t.cycle_at >= $2::timestamptz
  AND t.cycle_at < $3::timestamptz
  AND t.id > $4
ORDER BY t.id
LIMIT 100;

SELECT count(*) AS row_count
FROM public.scan_reject_log t
WHERE t.symbol = ANY($1::text[])
  AND t.cycle_at >= $2::timestamptz
  AND t.cycle_at < $3::timestamptz;
```

---

Export files contain only the requested production rows and public market-data API responses. No application code, DB schema, DB data, secrets, or `main` branch were changed.
