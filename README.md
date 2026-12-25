# Production spot shadow export

Production data was read without database changes. Each JSONL line is one complete row serialized with `to_jsonb(t)::text`; nested JSONB columns remain in the row object.

## Files

| File | Rows | Compressed bytes | SHA-256 |
| --- | ---: | ---: | --- |
| `spot/spot_shadow_signals.jsonl.gz` | 200 | 271487 | `eefbfc3513436005b450e449a64644c26b8d2cdd3232450878f7c25f6f5b340f` |
| `spot/spot_shadow_snapshots.jsonl.gz` | 2145 | 2200592 | `b6a5fda7ee57ff2a70b56af415441ce919c25d6004512ebffc4c793bb7f0a886` |

All rows from `spot_shadow_snapshots` are included; the compressed file is below 200 MB, so no symbol filter was applied.

## Export SQL

The export queries were paginated by increasing `id` (starting cursor `$1 = 0`, page size `$2 = 20`). `row_b64` was decoded to UTF-8 JSON and written one row per line.

```sql
SELECT id,
       replace(encode(convert_to(to_jsonb(t)::text, 'UTF8'), 'base64'), chr(10), '') AS row_b64
FROM spot_shadow_signals AS t
WHERE id > $1
ORDER BY id
LIMIT $2;
```

```sql
SELECT id,
       replace(encode(convert_to(to_jsonb(t)::text, 'UTF8'), 'base64'), chr(10), '') AS row_b64
FROM spot_shadow_snapshots AS t
WHERE id > $1
ORDER BY id
LIMIT $2;
```

## Requested summary query

```sql
SELECT version, status, count(*), min(candle_at), max(candle_at)
FROM spot_shadow_signals
GROUP BY 1,2;
```

Result from production:

```text
version,status,count,min,max
spot-shadow-v1,open,123,2026-12-06 04:00:00+00,2026-12-12 12:00:00+00
spot-weekly-level-v1,open,77,2026-12-13 00:00:00+00,2026-12-25 04:00:00+00
```

## Follow-up: 4h candles and spot-ATH logs

BingX USDT perpetual 4h candles use `getKlinesRange` from `2026-11-01T00:00:00Z` through `2026-12-25T14:26:20.066Z` (UTC), for all distinct symbols in `spot_shadow_signals` (156 symbols). Each JSONL row contains `symbol`, `time`, `open`, `high`, `low`, `close`, and `volume`.

| File | Rows | Compressed bytes | SHA-256 |
| --- | ---: | ---: | --- |
| `spot/klines_4h.jsonl.gz` | 50,512 | 1,145,719 | `5f7e1ce8560a2d096eaa9c912da98a298fd830e12d313eb33b725cb9593e71ef` |
| `spot/ath_logs.txt` | 14 | 5,442 | `0480960368efc34cc399692745bedeaeb13520b68ddced1432bb0f8f3f60a852` |

Symbols with no returned 4h candles after retry: `FLOAT-USDT`, `HEI-USDT`.

The log window is `2026-12-13T00:00:00Z` through `2026-12-26T00:00:00Z` (exclusive). `spot/ath_logs.txt` contains the matching raw production log lines for spot-ATH detection completion and any spot-shadow detection errors.

Marker counts for that window:

```sql
SELECT count(*)
FROM neon_recalc_markers
WHERE name LIKE 'spot_shadow:%'
  AND applied_at >= '2026-12-13 00:00:00Z'
  AND applied_at < '2026-12-26 00:00:00Z';
-- 0

SELECT count(*)
FROM neon_recalc_markers
WHERE name LIKE 'spot_ath:%'
  AND applied_at >= '2026-12-13 00:00:00Z'
  AND applied_at < '2026-12-26 00:00:00Z';
-- 74
```
