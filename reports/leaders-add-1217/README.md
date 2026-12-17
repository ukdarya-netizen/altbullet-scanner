# Leader-add production and market-data export — 2026-12-17

- **Branch:** `leaders-add-1217`, based on `cab-sync-fixes` at `4ea326467327023ac2d76055e4affe0f8fcb9f1c`
- **Production DB window:** 2026-12-16 12:00:00 UTC inclusive to 2026-12-17T03:58:22.777Z exclusive
- **Market API cutoff:** 2026-12-17T03:58:22.777Z
- **Data commit:** [`747aac2b8314fa22f5d36b0c912cab995f38583f`](https://github.com/ukdarya-netizen/altbullet-scanner/commit/747aac2b8314fa22f5d36b0c912cab995f38583f)

Production queries were read-only. Each DB JSONL row contains every table column (`t.*`); per-symbol exported row counts match the grouped `count(*)` results. No schema or production data was changed.

## BingX symbols and listing times

| BingX symbol | Current BingX display name | `launchTime` UTC |
|---|---|---|
| `BROK-USDT` | `BROK-USDT` | 2026-12-14T09:30:00Z |
| `FRAX-USDT` | `FRAX-USDT` | 2026-01-15T09:15:00Z |
| `POWER-USDT` | `POWER-USDT` | 2025-12-05T10:15:00Z |
| `GATO-USDT` | `GATO-USDT` | 2026-11-05T03:00:00Z |
| `FLOAT-USDT` | `FLOAT-USDT` | 2026-11-03T08:30:00Z |
| `ICEBERG-USDT` | `ICE-USDT` | 2026-12-01T08:00:00Z |
| `ARK-USDT` | `ARK-USDT` | 2023-09-18T16:00:00Z |

The BingX contracts endpoint response is included in `market/bingx_contracts_raw.jsonl.gz`. `ICEBERG-USDT` has the BingX display name `ICE-USDT`; CoinGlass supported-pair metadata retains its own `instrument_id` for funding requests.

## Production DB row counts

| BingX symbol | `signals` | `tracked_signals` | `pattern_decision_snapshots` | `scan_reject_log` |
|---|---:|---:|---:|---:|
| `BROK-USDT` | 0 | 0 | 23 | 35 |
| `FRAX-USDT` | 0 | 0 | 21 | 34 |
| `POWER-USDT` | 1 | 0 | 20 | 36 |
| `GATO-USDT` | 0 | 0 | 8 | 53 |
| `FLOAT-USDT` | 0 | 0 | 9 | 33 |
| `ICEBERG-USDT` | 0 | 0 | 17 | 32 |
| `ARK-USDT` | 0 | 0 | 16 | 29 |
| **Total** | **1** | **0** | **114** | **252** |

### SQL used

`$1` is `ARRAY['BROK-USDT', 'FRAX-USDT', 'POWER-USDT', 'GATO-USDT', 'FLOAT-USDT', 'ICEBERG-USDT', 'ARK-USDT']`; `$2` is `2026-12-16 12:00:00 UTC`; `$3` is the exclusive cutoff above. `signals.detected_at` and `tracked_signals.detected_at` are `timestamp without time zone` interpreted as UTC; `pattern_decision_snapshots.decision_at` and `scan_reject_log.cycle_at` are `timestamptz`.

**Count query run once per table:**

```sql
SELECT symbol, count(*) AS row_count
FROM public.signals
WHERE symbol = ANY($1::text[])
  AND detected_at >= $2::timestamp
  AND detected_at < $3::timestamp
GROUP BY symbol
ORDER BY symbol;
```

```sql
SELECT symbol, count(*) AS row_count
FROM public.tracked_signals
WHERE symbol = ANY($1::text[])
  AND detected_at >= $2::timestamp
  AND detected_at < $3::timestamp
GROUP BY symbol
ORDER BY symbol;
```

```sql
SELECT symbol, count(*) AS row_count
FROM public.pattern_decision_snapshots
WHERE symbol = ANY($1::text[])
  AND decision_at >= $2::timestamptz
  AND decision_at < $3::timestamptz
GROUP BY symbol
ORDER BY symbol;
```

```sql
SELECT symbol, count(*) AS row_count
FROM public.scan_reject_log
WHERE symbol = ANY($1::text[])
  AND cycle_at >= $2::timestamptz
  AND cycle_at < $3::timestamptz
GROUP BY symbol
ORDER BY symbol;
```

**All-column export queries:** the first three tables were fetched in `id`-ordered pages of 50. `scan_reject_log` was fetched by ticker. `json_agg(t)` includes all columns; base64 is only a transport encoding.

```sql
SELECT encode(convert_to(coalesce(json_agg(t)::text, '[]'), 'UTF8'), 'base64') AS b64
FROM (
  SELECT t.* FROM public.signals t
  WHERE t.symbol = ANY($1::text[])
    AND t.detected_at >= $2::timestamp AND t.detected_at < $3::timestamp
    AND t.id > $4
  ORDER BY t.id LIMIT 50
) t;
```

```sql
SELECT encode(convert_to(coalesce(json_agg(t)::text, '[]'), 'UTF8'), 'base64') AS b64
FROM (
  SELECT t.* FROM public.tracked_signals t
  WHERE t.symbol = ANY($1::text[])
    AND t.detected_at >= $2::timestamp AND t.detected_at < $3::timestamp
    AND t.id > $4
  ORDER BY t.id LIMIT 50
) t;
```

```sql
SELECT encode(convert_to(coalesce(json_agg(t)::text, '[]'), 'UTF8'), 'base64') AS b64
FROM (
  SELECT t.* FROM public.pattern_decision_snapshots t
  WHERE t.symbol = ANY($1::text[])
    AND t.decision_at >= $2::timestamptz AND t.decision_at < $3::timestamptz
    AND t.id > $4
  ORDER BY t.id LIMIT 50
) t;
```

```sql
SELECT encode(convert_to(coalesce(json_agg(t)::text, '[]'), 'UTF8'), 'base64') AS b64
FROM (
  SELECT t.* FROM public.scan_reject_log t
  WHERE t.symbol = $1
    AND t.cycle_at >= $2::timestamptz AND t.cycle_at < $3::timestamptz
  ORDER BY t.id
) t;
```

## Market collection

Coverage includes 151 ticker/series combinations. BingX klines and CoinGlass history requests use `limit=1000` and fixed windows. Pagination advances through each time window even if a response is empty; it does not stop on an empty first page. Effective starts use the later of the requested date and listing time, except BROK 1h/4h, which start from its BingX listing time (2026-12-14T09:30:00Z). For CoinGlass funding, the exchange-specific `onboard_date` is also applied. Point totals deduplicate timestamps across pages and retries.

- BingX klines: 15m/30m from 2026-12-01; 1h/4h from 2026-12-16 00:00 UTC, except BROK 1h/4h from listing.
- CoinGlass futures and spot taker buy/sell: the same interval start rules; all supported exchange lists were used (28 futures and 11 spot exchanges).
- CoinGlass aggregated OI: 15m/30m from 2026-12-01; 1h from 2026-12-16 00:00 UTC, except BROK 1h from listing.
- CoinGlass aggregated liquidations: 1h from 2026-12-16 00:00 UTC, except BROK from listing.
- CoinGlass funding: hourly history for every supported USDT-settled futures pair per exchange, using the instrument IDs in the supported-pair response.

Initial BingX `100410` and CoinGlass `429` rate-limit responses were retained, then only those pages were retried. Successful retry responses are also included in the raw files. Request-attempt counts below include retries; response codes retain their observed order.

### Market series: first/last point and count

| BingX symbol | Provider / metric | Interval | Exchange | First UTC | Last UTC | Points | Request attempts | Empty responses | API codes |
|---|---|---|---|---|---|---:|---:|---:|---|
| `ARK-USDT` | BingX klines | 15m | — | 2026-12-01T00:00:00Z | 2026-12-17T03:45:00Z | 1551 | 3 | 1 | 100410→0→0 |
| `ARK-USDT` | BingX klines | 1h | — | 2026-12-16T00:00:00Z | 2026-12-17T03:00:00Z | 28 | 1 | 0 | 0 |
| `ARK-USDT` | BingX klines | 30m | — | 2026-12-01T00:00:00Z | 2026-12-17T03:30:00Z | 776 | 1 | 0 | 0 |
| `ARK-USDT` | BingX klines | 4h | — | 2026-12-16T00:00:00Z | 2026-12-17T00:00:00Z | 7 | 2 | 1 | 100410→0 |
| `ARK-USDT` | CG funding | 1h | Aster | 2026-12-16T13:00:00Z | 2026-12-17T03:00:00Z | 15 | 2 | 1 | 429→0 |
| `ARK-USDT` | CG funding | 1h | Binance | 2026-12-16T00:00:00Z | 2026-12-17T03:00:00Z | 28 | 2 | 1 | 429→0 |
| `ARK-USDT` | CG funding | 1h | BingX | 2026-12-16T00:00:00Z | 2026-12-17T03:00:00Z | 28 | 2 | 1 | 429→0 |
| `ARK-USDT` | CG funding | 1h | Bitget | 2026-12-16T00:00:00Z | 2026-12-17T03:00:00Z | 28 | 2 | 1 | 429→0 |
| `ARK-USDT` | CG funding | 1h | Bitunix | 2026-12-16T00:00:00Z | 2026-12-17T03:00:00Z | 28 | 2 | 1 | 429→0 |
| `ARK-USDT` | CG funding | 1h | Bybit | 2026-12-16T00:00:00Z | 2026-12-17T03:00:00Z | 28 | 2 | 1 | 429→0 |
| `ARK-USDT` | CG funding | 1h | Gate | 2026-12-16T00:00:00Z | 2026-12-17T03:00:00Z | 28 | 2 | 1 | 429→0 |
| `ARK-USDT` | CG funding | 1h | Hotcoin | 2026-12-16T00:00:00Z | 2026-12-17T03:00:00Z | 28 | 2 | 1 | 429→0 |
| `ARK-USDT` | CG funding | 1h | KuCoin | 2026-12-16T00:00:00Z | 2026-12-17T03:00:00Z | 28 | 2 | 1 | 429→0 |
| `ARK-USDT` | CG funding | 1h | LBank | 2026-12-16T00:00:00Z | 2026-12-17T03:00:00Z | 28 | 2 | 1 | 429→0 |
| `ARK-USDT` | CG funding | 1h | MEXC | 2026-12-16T00:00:00Z | 2026-12-17T03:00:00Z | 28 | 2 | 1 | 429→0 |
| `ARK-USDT` | CG funding | 1h | WhiteBIT | 2026-12-16T00:00:00Z | 2026-12-17T03:00:00Z | 28 | 2 | 1 | 429→0 |
| `ARK-USDT` | CG futures taker | 15m | — | 2026-12-01T00:00:00Z | 2026-12-17T03:45:00Z | 1551 | 2 | 0 | 0→0 |
| `ARK-USDT` | CG futures taker | 1h | — | 2026-12-16T00:00:00Z | 2026-12-17T03:00:00Z | 28 | 1 | 0 | 0 |
| `ARK-USDT` | CG futures taker | 30m | — | 2026-12-01T00:00:00Z | 2026-12-17T03:30:00Z | 776 | 1 | 0 | 0 |
| `ARK-USDT` | CG futures taker | 4h | — | 2026-12-16T00:00:00Z | 2026-12-17T00:00:00Z | 7 | 1 | 0 | 0 |
| `ARK-USDT` | CG aggregated liquidations | 1h | — | 2026-12-16T00:00:00Z | 2026-12-17T03:00:00Z | 28 | 1 | 0 | 0 |
| `ARK-USDT` | CG aggregated OI | 15m | — | 2026-12-01T00:00:00Z | 2026-12-17T03:45:00Z | 1547 | 2 | 0 | 0→0 |
| `ARK-USDT` | CG aggregated OI | 1h | — | 2026-12-16T00:00:00Z | 2026-12-17T03:00:00Z | 28 | 1 | 0 | 0 |
| `ARK-USDT` | CG aggregated OI | 30m | — | 2026-12-01T00:00:00Z | 2026-12-17T03:30:00Z | 776 | 1 | 0 | 0 |
| `ARK-USDT` | CG spot taker | 15m | — | 2026-12-01T00:00:00Z | 2026-12-17T03:45:00Z | 1551 | 2 | 0 | 0→0 |
| `ARK-USDT` | CG spot taker | 1h | — | 2026-12-16T00:00:00Z | 2026-12-17T03:00:00Z | 28 | 1 | 0 | 0 |
| `ARK-USDT` | CG spot taker | 30m | — | 2026-12-01T00:00:00Z | 2026-12-17T03:30:00Z | 776 | 1 | 0 | 0 |
| `ARK-USDT` | CG spot taker | 4h | — | 2026-12-16T00:00:00Z | 2026-12-17T00:00:00Z | 7 | 1 | 0 | 0 |
| `BROK-USDT` | BingX klines | 15m | — | 2026-12-14T09:30:00Z | 2026-12-17T03:45:00Z | 266 | 1 | 0 | 0 |
| `BROK-USDT` | BingX klines | 1h | — | 2026-12-14T09:00:00Z | 2026-12-17T03:00:00Z | 67 | 1 | 0 | 0 |
| `BROK-USDT` | BingX klines | 30m | — | 2026-12-14T09:30:00Z | 2026-12-17T03:30:00Z | 133 | 1 | 0 | 0 |
| `BROK-USDT` | BingX klines | 4h | — | 2026-12-14T08:00:00Z | 2026-12-17T00:00:00Z | 17 | 1 | 0 | 0 |
| `BROK-USDT` | CG funding | 1h | BingX | 2026-12-14T09:00:00Z | 2026-12-17T03:00:00Z | 67 | 1 | 0 | 0 |
| `BROK-USDT` | CG funding | 1h | MEXC | 2026-12-16T03:00:00Z | 2026-12-17T03:00:00Z | 25 | 1 | 0 | 0 |
| `BROK-USDT` | CG futures taker | 15m | — | 2026-12-14T09:30:00Z | 2026-12-17T03:45:00Z | 266 | 1 | 0 | 0 |
| `BROK-USDT` | CG futures taker | 1h | — | 2026-12-14T09:00:00Z | 2026-12-17T03:00:00Z | 67 | 1 | 0 | 0 |
| `BROK-USDT` | CG futures taker | 30m | — | 2026-12-14T09:30:00Z | 2026-12-17T03:30:00Z | 133 | 1 | 0 | 0 |
| `BROK-USDT` | CG futures taker | 4h | — | 2026-12-14T08:00:00Z | 2026-12-17T00:00:00Z | 17 | 1 | 0 | 0 |
| `BROK-USDT` | CG aggregated liquidations | 1h | — | — | — | 0 | 1 | 1 | 0 |
| `BROK-USDT` | CG aggregated OI | 15m | — | 2026-12-14T09:30:00Z | 2026-12-17T03:45:00Z | 266 | 1 | 0 | 0 |
| `BROK-USDT` | CG aggregated OI | 1h | — | 2026-12-14T09:00:00Z | 2026-12-17T03:00:00Z | 67 | 1 | 0 | 0 |
| `BROK-USDT` | CG aggregated OI | 30m | — | 2026-12-14T09:30:00Z | 2026-12-17T03:30:00Z | 133 | 1 | 0 | 0 |
| `BROK-USDT` | CG spot taker | 15m | — | — | — | 0 | 1 | 1 | 0 |
| `BROK-USDT` | CG spot taker | 1h | — | — | — | 0 | 1 | 1 | 0 |
| `BROK-USDT` | CG spot taker | 30m | — | — | — | 0 | 1 | 1 | 0 |
| `BROK-USDT` | CG spot taker | 4h | — | — | — | 0 | 1 | 1 | 0 |
| `FLOAT-USDT` | BingX klines | 15m | — | 2026-12-01T00:00:00Z | 2026-12-17T03:45:00Z | 1551 | 2 | 0 | 0→0 |
| `FLOAT-USDT` | BingX klines | 1h | — | 2026-12-16T00:00:00Z | 2026-12-17T03:00:00Z | 28 | 1 | 0 | 0 |
| `FLOAT-USDT` | BingX klines | 30m | — | 2026-12-01T00:00:00Z | 2026-12-17T03:30:00Z | 776 | 1 | 0 | 0 |
| `FLOAT-USDT` | BingX klines | 4h | — | 2026-12-16T00:00:00Z | 2026-12-17T00:00:00Z | 7 | 1 | 0 | 0 |
| `FLOAT-USDT` | CG funding | 1h | BingX | 2026-12-16T00:00:00Z | 2026-12-17T03:00:00Z | 28 | 2 | 1 | 429→0 |
| `FLOAT-USDT` | CG funding | 1h | MEXC | 2026-12-16T00:00:00Z | 2026-12-17T03:00:00Z | 28 | 2 | 1 | 429→0 |
| `FLOAT-USDT` | CG futures taker | 15m | — | 2026-12-01T00:00:00Z | 2026-12-17T03:45:00Z | 1551 | 2 | 0 | 0→0 |
| `FLOAT-USDT` | CG futures taker | 1h | — | 2026-12-16T00:00:00Z | 2026-12-17T03:00:00Z | 28 | 4 | 3 | 429→429→429→0 |
| `FLOAT-USDT` | CG futures taker | 30m | — | 2026-12-01T00:00:00Z | 2026-12-17T03:30:00Z | 776 | 1 | 0 | 0 |
| `FLOAT-USDT` | CG futures taker | 4h | — | 2026-12-16T00:00:00Z | 2026-12-17T00:00:00Z | 7 | 2 | 1 | 429→0 |
| `FLOAT-USDT` | CG aggregated liquidations | 1h | — | — | — | 0 | 1 | 1 | 0 |
| `FLOAT-USDT` | CG aggregated OI | 15m | — | 2026-12-01T00:00:00Z | 2026-12-17T03:45:00Z | 1551 | 4 | 2 | 429→429→0→0 |
| `FLOAT-USDT` | CG aggregated OI | 1h | — | 2026-12-16T00:00:00Z | 2026-12-17T03:00:00Z | 28 | 2 | 1 | 429→0 |
| `FLOAT-USDT` | CG aggregated OI | 30m | — | 2026-12-01T00:00:00Z | 2026-12-17T03:30:00Z | 776 | 2 | 1 | 429→0 |
| `FLOAT-USDT` | CG spot taker | 15m | — | — | — | 0 | 2 | 2 | 0→0 |
| `FLOAT-USDT` | CG spot taker | 1h | — | — | — | 0 | 2 | 2 | 429→0 |
| `FLOAT-USDT` | CG spot taker | 30m | — | — | — | 0 | 2 | 2 | 429→0 |
| `FLOAT-USDT` | CG spot taker | 4h | — | — | — | 0 | 2 | 2 | 429→0 |
| `FRAX-USDT` | BingX klines | 15m | — | 2026-12-01T00:00:00Z | 2026-12-17T03:45:00Z | 1551 | 2 | 0 | 0→0 |
| `FRAX-USDT` | BingX klines | 1h | — | 2026-12-16T00:00:00Z | 2026-12-17T03:00:00Z | 28 | 1 | 0 | 0 |
| `FRAX-USDT` | BingX klines | 30m | — | 2026-12-01T00:00:00Z | 2026-12-17T03:30:00Z | 776 | 1 | 0 | 0 |
| `FRAX-USDT` | BingX klines | 4h | — | 2026-12-16T00:00:00Z | 2026-12-17T00:00:00Z | 7 | 1 | 0 | 0 |
| `FRAX-USDT` | CG funding | 1h | Aster | 2026-12-16T00:00:00Z | 2026-12-17T03:00:00Z | 28 | 1 | 0 | 0 |
| `FRAX-USDT` | CG funding | 1h | Binance | 2026-12-16T00:00:00Z | 2026-12-17T03:00:00Z | 28 | 1 | 0 | 0 |
| `FRAX-USDT` | CG funding | 1h | BingX | 2026-12-16T00:00:00Z | 2026-12-17T03:00:00Z | 28 | 1 | 0 | 0 |
| `FRAX-USDT` | CG funding | 1h | Bitget | 2026-12-16T00:00:00Z | 2026-12-17T03:00:00Z | 28 | 1 | 0 | 0 |
| `FRAX-USDT` | CG funding | 1h | Bitunix | 2026-12-16T00:00:00Z | 2026-12-17T03:00:00Z | 28 | 1 | 0 | 0 |
| `FRAX-USDT` | CG funding | 1h | Gate | 2026-12-16T00:00:00Z | 2026-12-17T03:00:00Z | 28 | 1 | 0 | 0 |
| `FRAX-USDT` | CG funding | 1h | Hotcoin | 2026-12-16T12:00:00Z | 2026-12-17T03:00:00Z | 16 | 1 | 0 | 0 |
| `FRAX-USDT` | CG funding | 1h | KuCoin | 2026-12-16T00:00:00Z | 2026-12-17T03:00:00Z | 28 | 1 | 0 | 0 |
| `FRAX-USDT` | CG funding | 1h | LBank | — | — | 0 | 1 | 1 | 0 |
| `FRAX-USDT` | CG funding | 1h | MEXC | 2026-12-16T00:00:00Z | 2026-12-17T03:00:00Z | 28 | 1 | 0 | 0 |
| `FRAX-USDT` | CG futures taker | 15m | — | 2026-12-01T00:00:00Z | 2026-12-17T03:45:00Z | 1551 | 2 | 0 | 0→0 |
| `FRAX-USDT` | CG futures taker | 1h | — | 2026-12-16T00:00:00Z | 2026-12-17T03:00:00Z | 28 | 1 | 0 | 0 |
| `FRAX-USDT` | CG futures taker | 30m | — | 2026-12-01T00:00:00Z | 2026-12-17T03:30:00Z | 776 | 1 | 0 | 0 |
| `FRAX-USDT` | CG futures taker | 4h | — | 2026-12-16T00:00:00Z | 2026-12-17T00:00:00Z | 7 | 1 | 0 | 0 |
| `FRAX-USDT` | CG aggregated liquidations | 1h | — | 2026-12-16T00:00:00Z | 2026-12-17T03:00:00Z | 28 | 1 | 0 | 0 |
| `FRAX-USDT` | CG aggregated OI | 15m | — | 2026-12-01T00:00:00Z | 2026-12-17T03:45:00Z | 1551 | 2 | 0 | 0→0 |
| `FRAX-USDT` | CG aggregated OI | 1h | — | 2026-12-16T00:00:00Z | 2026-12-17T03:00:00Z | 28 | 1 | 0 | 0 |
| `FRAX-USDT` | CG aggregated OI | 30m | — | 2026-12-01T00:00:00Z | 2026-12-17T03:30:00Z | 776 | 1 | 0 | 0 |
| `FRAX-USDT` | CG spot taker | 15m | — | 2026-12-01T00:00:00Z | 2026-12-17T03:45:00Z | 1551 | 2 | 0 | 0→0 |
| `FRAX-USDT` | CG spot taker | 1h | — | 2026-12-16T00:00:00Z | 2026-12-17T03:00:00Z | 28 | 1 | 0 | 0 |
| `FRAX-USDT` | CG spot taker | 30m | — | 2026-12-01T00:00:00Z | 2026-12-17T03:30:00Z | 776 | 1 | 0 | 0 |
| `FRAX-USDT` | CG spot taker | 4h | — | 2026-12-16T00:00:00Z | 2026-12-17T00:00:00Z | 7 | 1 | 0 | 0 |
| `GATO-USDT` | BingX klines | 15m | — | 2026-12-01T00:00:00Z | 2026-12-17T03:45:00Z | 1551 | 3 | 1 | 0→100410→0 |
| `GATO-USDT` | BingX klines | 1h | — | 2026-12-16T00:00:00Z | 2026-12-17T03:00:00Z | 28 | 1 | 0 | 0 |
| `GATO-USDT` | BingX klines | 30m | — | 2026-12-01T00:00:00Z | 2026-12-17T03:30:00Z | 776 | 1 | 0 | 0 |
| `GATO-USDT` | BingX klines | 4h | — | 2026-12-16T00:00:00Z | 2026-12-17T00:00:00Z | 7 | 1 | 0 | 0 |
| `GATO-USDT` | CG funding | 1h | BingX | 2026-12-16T00:00:00Z | 2026-12-17T03:00:00Z | 28 | 2 | 1 | 429→0 |
| `GATO-USDT` | CG futures taker | 15m | — | 2026-12-01T00:00:00Z | 2026-12-17T03:45:00Z | 1551 | 2 | 0 | 0→0 |
| `GATO-USDT` | CG futures taker | 1h | — | 2026-12-16T00:00:00Z | 2026-12-17T03:00:00Z | 28 | 1 | 0 | 0 |
| `GATO-USDT` | CG futures taker | 30m | — | 2026-12-01T00:00:00Z | 2026-12-17T03:30:00Z | 776 | 1 | 0 | 0 |
| `GATO-USDT` | CG futures taker | 4h | — | 2026-12-16T00:00:00Z | 2026-12-17T00:00:00Z | 7 | 1 | 0 | 0 |
| `GATO-USDT` | CG aggregated liquidations | 1h | — | — | — | 0 | 1 | 1 | 0 |
| `GATO-USDT` | CG aggregated OI | 15m | — | 2026-12-01T00:00:00Z | 2026-12-17T03:45:00Z | 1551 | 2 | 0 | 0→0 |
| `GATO-USDT` | CG aggregated OI | 1h | — | 2026-12-16T00:00:00Z | 2026-12-17T03:00:00Z | 28 | 1 | 0 | 0 |
| `GATO-USDT` | CG aggregated OI | 30m | — | 2026-12-01T00:00:00Z | 2026-12-17T03:30:00Z | 776 | 1 | 0 | 0 |
| `GATO-USDT` | CG spot taker | 15m | — | — | — | 0 | 2 | 2 | 0→0 |
| `GATO-USDT` | CG spot taker | 1h | — | — | — | 0 | 1 | 1 | 0 |
| `GATO-USDT` | CG spot taker | 30m | — | — | — | 0 | 1 | 1 | 0 |
| `GATO-USDT` | CG spot taker | 4h | — | — | — | 0 | 1 | 1 | 0 |
| `ICEBERG-USDT` | BingX klines | 15m | — | 2026-12-01T08:00:00Z | 2026-12-17T03:45:00Z | 1519 | 2 | 0 | 0→0 |
| `ICEBERG-USDT` | BingX klines | 1h | — | 2026-12-16T00:00:00Z | 2026-12-17T03:00:00Z | 28 | 2 | 1 | 100410→0 |
| `ICEBERG-USDT` | BingX klines | 30m | — | 2026-12-01T08:00:00Z | 2026-12-17T03:30:00Z | 760 | 1 | 0 | 0 |
| `ICEBERG-USDT` | BingX klines | 4h | — | 2026-12-16T00:00:00Z | 2026-12-17T00:00:00Z | 7 | 1 | 0 | 0 |
| `ICEBERG-USDT` | CG funding | 1h | BingX | — | — | 0 | 2 | 2 | 429→0 |
| `ICEBERG-USDT` | CG futures taker | 15m | — | 2026-12-01T08:00:00Z | 2026-12-17T03:45:00Z | 1519 | 2 | 0 | 0→0 |
| `ICEBERG-USDT` | CG futures taker | 1h | — | 2026-12-16T00:00:00Z | 2026-12-17T03:00:00Z | 28 | 1 | 0 | 0 |
| `ICEBERG-USDT` | CG futures taker | 30m | — | 2026-12-01T08:00:00Z | 2026-12-17T03:30:00Z | 760 | 1 | 0 | 0 |
| `ICEBERG-USDT` | CG futures taker | 4h | — | 2026-12-16T00:00:00Z | 2026-12-17T00:00:00Z | 7 | 1 | 0 | 0 |
| `ICEBERG-USDT` | CG aggregated liquidations | 1h | — | — | — | 0 | 1 | 1 | 0 |
| `ICEBERG-USDT` | CG aggregated OI | 15m | — | — | — | 0 | 2 | 2 | 0→0 |
| `ICEBERG-USDT` | CG aggregated OI | 1h | — | — | — | 0 | 1 | 1 | 0 |
| `ICEBERG-USDT` | CG aggregated OI | 30m | — | — | — | 0 | 1 | 1 | 0 |
| `ICEBERG-USDT` | CG spot taker | 15m | — | — | — | 0 | 2 | 2 | 0→0 |
| `ICEBERG-USDT` | CG spot taker | 1h | — | — | — | 0 | 1 | 1 | 0 |
| `ICEBERG-USDT` | CG spot taker | 30m | — | — | — | 0 | 1 | 1 | 0 |
| `ICEBERG-USDT` | CG spot taker | 4h | — | — | — | 0 | 1 | 1 | 0 |
| `POWER-USDT` | BingX klines | 15m | — | 2026-12-01T00:00:00Z | 2026-12-17T03:45:00Z | 1551 | 2 | 0 | 0→0 |
| `POWER-USDT` | BingX klines | 1h | — | 2026-12-16T00:00:00Z | 2026-12-17T03:00:00Z | 28 | 1 | 0 | 0 |
| `POWER-USDT` | BingX klines | 30m | — | 2026-12-01T00:00:00Z | 2026-12-17T03:30:00Z | 776 | 1 | 0 | 0 |
| `POWER-USDT` | BingX klines | 4h | — | 2026-12-16T00:00:00Z | 2026-12-17T00:00:00Z | 7 | 1 | 0 | 0 |
| `POWER-USDT` | CG funding | 1h | Aster | 2026-12-16T00:00:00Z | 2026-12-17T03:00:00Z | 28 | 1 | 0 | 0 |
| `POWER-USDT` | CG funding | 1h | Binance | 2026-12-16T00:00:00Z | 2026-12-17T03:00:00Z | 28 | 1 | 0 | 0 |
| `POWER-USDT` | CG funding | 1h | BingX | 2026-12-16T00:00:00Z | 2026-12-17T03:00:00Z | 28 | 1 | 0 | 0 |
| `POWER-USDT` | CG funding | 1h | Bitget | 2026-12-16T00:00:00Z | 2026-12-17T03:00:00Z | 28 | 1 | 0 | 0 |
| `POWER-USDT` | CG funding | 1h | Bitunix | 2026-12-16T00:00:00Z | 2026-12-17T03:00:00Z | 28 | 1 | 0 | 0 |
| `POWER-USDT` | CG funding | 1h | Bybit | 2026-12-16T00:00:00Z | 2026-12-17T03:00:00Z | 28 | 1 | 0 | 0 |
| `POWER-USDT` | CG funding | 1h | Gate | 2026-12-16T00:00:00Z | 2026-12-17T03:00:00Z | 28 | 1 | 0 | 0 |
| `POWER-USDT` | CG funding | 1h | Hotcoin | 2026-12-16T00:00:00Z | 2026-12-17T03:00:00Z | 28 | 1 | 0 | 0 |
| `POWER-USDT` | CG funding | 1h | KuCoin | 2026-12-16T00:00:00Z | 2026-12-17T03:00:00Z | 28 | 2 | 1 | 429→0 |
| `POWER-USDT` | CG funding | 1h | LBank | 2026-12-16T00:00:00Z | 2026-12-17T03:00:00Z | 28 | 2 | 1 | 429→0 |
| `POWER-USDT` | CG funding | 1h | MEXC | 2026-12-16T00:00:00Z | 2026-12-17T03:00:00Z | 28 | 2 | 1 | 429→0 |
| `POWER-USDT` | CG futures taker | 15m | — | 2026-12-01T00:00:00Z | 2026-12-17T03:45:00Z | 1551 | 2 | 0 | 0→0 |
| `POWER-USDT` | CG futures taker | 1h | — | 2026-12-16T00:00:00Z | 2026-12-17T03:00:00Z | 28 | 1 | 0 | 0 |
| `POWER-USDT` | CG futures taker | 30m | — | 2026-12-01T00:00:00Z | 2026-12-17T03:30:00Z | 776 | 1 | 0 | 0 |
| `POWER-USDT` | CG futures taker | 4h | — | 2026-12-16T00:00:00Z | 2026-12-17T00:00:00Z | 7 | 1 | 0 | 0 |
| `POWER-USDT` | CG aggregated liquidations | 1h | — | 2026-12-16T00:00:00Z | 2026-12-17T03:00:00Z | 28 | 1 | 0 | 0 |
| `POWER-USDT` | CG aggregated OI | 15m | — | 2026-12-01T00:00:00Z | 2026-12-17T03:45:00Z | 1551 | 2 | 0 | 0→0 |
| `POWER-USDT` | CG aggregated OI | 1h | — | 2026-12-16T00:00:00Z | 2026-12-17T03:00:00Z | 28 | 1 | 0 | 0 |
| `POWER-USDT` | CG aggregated OI | 30m | — | 2026-12-01T00:00:00Z | 2026-12-17T03:30:00Z | 776 | 1 | 0 | 0 |
| `POWER-USDT` | CG spot taker | 15m | — | 2026-12-01T00:00:00Z | 2026-12-17T03:45:00Z | 1551 | 2 | 0 | 0→0 |
| `POWER-USDT` | CG spot taker | 1h | — | 2026-12-16T00:00:00Z | 2026-12-17T03:00:00Z | 28 | 1 | 0 | 0 |
| `POWER-USDT` | CG spot taker | 30m | — | 2026-12-01T00:00:00Z | 2026-12-17T03:30:00Z | 776 | 1 | 0 | 0 |
| `POWER-USDT` | CG spot taker | 4h | — | 2026-12-16T00:00:00Z | 2026-12-17T00:00:00Z | 7 | 1 | 0 | 0 |

### Empty series (25 ticker/series combinations)

These combinations returned no data points after pagination and retry. The raw responses are retained. `0` codes are successful empty responses; `429→0` means a rate-limited call was retried, with no points returned by either attempt.

| BingX symbol | Provider / metric | Interval | Exchange | Empty responses / API codes |
|---|---|---|---|---|
| `BROK-USDT` | CG aggregated liquidations | 1h | — | 1 / 0 |
| `BROK-USDT` | CG spot taker | 15m | — | 1 / 0 |
| `BROK-USDT` | CG spot taker | 1h | — | 1 / 0 |
| `BROK-USDT` | CG spot taker | 30m | — | 1 / 0 |
| `BROK-USDT` | CG spot taker | 4h | — | 1 / 0 |
| `FLOAT-USDT` | CG aggregated liquidations | 1h | — | 1 / 0 |
| `FLOAT-USDT` | CG spot taker | 15m | — | 2 / 0→0 |
| `FLOAT-USDT` | CG spot taker | 1h | — | 2 / 429→0 |
| `FLOAT-USDT` | CG spot taker | 30m | — | 2 / 429→0 |
| `FLOAT-USDT` | CG spot taker | 4h | — | 2 / 429→0 |
| `FRAX-USDT` | CG funding | 1h | LBank | 1 / 0 |
| `GATO-USDT` | CG aggregated liquidations | 1h | — | 1 / 0 |
| `GATO-USDT` | CG spot taker | 15m | — | 2 / 0→0 |
| `GATO-USDT` | CG spot taker | 1h | — | 1 / 0 |
| `GATO-USDT` | CG spot taker | 30m | — | 1 / 0 |
| `GATO-USDT` | CG spot taker | 4h | — | 1 / 0 |
| `ICEBERG-USDT` | CG funding | 1h | BingX | 2 / 429→0 |
| `ICEBERG-USDT` | CG aggregated liquidations | 1h | — | 1 / 0 |
| `ICEBERG-USDT` | CG aggregated OI | 15m | — | 2 / 0→0 |
| `ICEBERG-USDT` | CG aggregated OI | 1h | — | 1 / 0 |
| `ICEBERG-USDT` | CG aggregated OI | 30m | — | 1 / 0 |
| `ICEBERG-USDT` | CG spot taker | 15m | — | 2 / 0→0 |
| `ICEBERG-USDT` | CG spot taker | 1h | — | 1 / 0 |
| `ICEBERG-USDT` | CG spot taker | 30m | — | 1 / 0 |
| `ICEBERG-USDT` | CG spot taker | 4h | — | 1 / 0 |

## Files and SHA-256

Hashes are the first 12 hexadecimal characters of SHA-256 over each `.jsonl.gz` file. DB row counts are JSONL rows; market row counts are API request records (including retries).

| File | JSONL rows / requests | SHA-256 (12) |
|---|---:|---|
| `db/pattern_decision_snapshots.jsonl.gz` | 114 | `d53572dd107b` |
| `db/scan_reject_log.jsonl.gz` | 252 | `277d1e60855b` |
| `db/signals.jsonl.gz` | 1 | `65716dafab17` |
| `db/tracked_signals.jsonl.gz` | 0 | `f61f27bd17de` |
| `market/bingx_15m_raw.jsonl.gz` | 15 | `04b89016dfe4` |
| `market/bingx_1h_raw.jsonl.gz` | 8 | `c3c633c58e85` |
| `market/bingx_30m_raw.jsonl.gz` | 7 | `23e15b485b37` |
| `market/bingx_4h_raw.jsonl.gz` | 8 | `1deb3ab907d0` |
| `market/bingx_contracts_raw.jsonl.gz` | 1 | `25c568f56304` |
| `market/coinglass_exchange_lists_raw.jsonl.gz` | 2 | `e6945c9fa903` |
| `market/coinglass_funding_raw.jsonl.gz` | 58 | `74b43ecaeffd` |
| `market/coinglass_liquidations_raw.jsonl.gz` | 7 | `5d998f96ff6f` |
| `market/coinglass_open_interest_raw.jsonl.gz` | 31 | `c79f7dc29817` |
| `market/coinglass_volume_takers_raw.jsonl.gz` | 75 | `b07e3e0f8987` |

**Totals:** 367 production DB rows; 151 market series; 49,668 unique points summed across series; 209 market-history request attempts plus three discovery requests (contract list and two exchange lists).

The raw API JSONL records preserve request parameters, HTTP status, parsed response, and response body. API credentials are not stored.
