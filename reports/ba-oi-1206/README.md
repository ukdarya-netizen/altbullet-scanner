# Production prescan snapshots and CoinGlass OI

## Files

| File | Data rows | Time range |
|---|---:|---|
| `prescan_snapshots.csv.gz` | 79,752 | `cycle_at`: 2026-11-21 18:09:58.771 UTC — 2026-12-06 13:15:44.799 UTC |
| `coinglass_oi_30m.csv.gz` | 3,802,787 | `time_ms`: 2026-09-01 00:00 UTC — 2026-12-06 13:30 UTC |
| `oi_requests.csv` | 873 symbols | one row per BingX symbol; per-symbol first/last candle times and empty/error details |

CoinGlass returned OI rows for **860** symbols; **13** symbols had no data in either range. Two symbols had one empty range and data in the other. There were **0** non-empty API errors. The collection made 1,758 requests including 12 retries after HTTP/API 429 responses. The 2.05-second minimum gap and 429 backoff were applied.

## Production SQL

Snapshot cutoff and row range:

```sql
SELECT now() AS db_cutoff, max(id) AS max_id, count(*) AS rows,
       min(cycle_at) AS first_cycle_at, max(cycle_at) AS last_cycle_at
FROM prescan_snapshots;
```

Result: cutoff `2026-12-06 13:45:44.573554+00`, max `id` `1175695`, 79,752 rows.

All-column export, paged in batches of 5,000 with offsets `0, 5000, 10000, ...`:

```sql
SELECT *
FROM prescan_snapshots
WHERE id <= $1
ORDER BY symbol, cycle_at, id
LIMIT $2 OFFSET $3;
```

Parameters: `$1 = 1175695`, `$2 = 5000`, `$3 = 0, 5000, 10000, ...`. The `id` ceiling fixes the export boundary; `id` is an additional tie-breaker for rows sharing `symbol, cycle_at`.

Column discovery:

```sql
SELECT column_name, data_type, ordinal_position
FROM information_schema.columns
WHERE table_schema = 'public' AND table_name = 'prescan_snapshots'
ORDER BY ordinal_position;
```

## BingX contracts and CoinGlass request

BingX public contract list: `GET https://open-api.bingx.com/openApi/swap/v2/quote/contracts`. From its response, selected unique symbols ending in `-USDT` with `status = 1`: **873** symbols, sorted alphabetically. BingX returned 1,345 total contracts (922 with status `1`); the filtered set was captured at **2026-12-06T13:44:53.631Z**.

CoinGlass endpoint:

```text
GET https://open-api-v4.coinglass.com/api/futures/open-interest/aggregated-history
Header: CG-API-KEY: production CoinGlassAPI secret (value omitted)
Query: symbol=<BingX symbol without -USDT>&interval=30m&start_time=<Unix ms>&end_time=<Unix ms>&limit=4500
```

The collection began at **2026-12-06T13:48:05.777Z**. The captured cutoff is `1796564885777` ms; request `end_time` is exclusive and set to the next 30-minute boundary, `1796565600000` (`2026-12-06T14:00:00Z`). Output rows later than the captured cutoff are excluded.

Each BingX symbol was converted to its base CoinGlass symbol by removing `-USDT`. The exact half-open request windows, each with `interval=30m` and `limit=4500`, were:

| Part | `start_time` ms | `end_time` ms | UTC range |
|---|---:|---:|---|
| 1 | `1788220800000` | `1796320800000` | `[2026-09-01 00:00, 2026-12-03 18:00)` |
| 2 | `1796320800000` | `1796565600000` | `[2026-12-03 18:00, 2026-12-06 14:00)` |

Requests were sequential, with a **2.05-second minimum gap**. HTTP/API 429 responses waited and retried with exponential backoff. Empty ranges and errors are recorded in `oi_requests.csv`; no CoinGlass API key value is included in this report.
