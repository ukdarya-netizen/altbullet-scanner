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
