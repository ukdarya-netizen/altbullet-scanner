# ark-1215 production export

Read-only production export for `ARK-USDT`.

- **Request cutoff (UTC):** `2026-12-15T18:09:32.836Z`
- **Data commit:** [`8bdd4ab8bf675be35660773502729d9d02bd6f86`](https://github.com/ukdarya-netizen/altbullet-scanner/commit/8bdd4ab8bf675be35660773502729d9d02bd6f86) (this README is added in the next commit)

## Files, row counts and SHA-256 prefixes

JSONL row counts are non-empty records. SHA-256 values are the first 12 characters of SHA-256 over each compressed file.

| File | Rows | SHA-256 (12) |
| --- | ---: | --- |
| `bingx_1h_raw.jsonl.gz` | 1 | `8f73cf480782` |
| `bingx_4h_raw.jsonl.gz` | 1 | `94c0baa43ce0` |
| `pattern_decision_snapshots.jsonl.gz` | 6 | `41ad22380a94` |
| `production_logs_ark.jsonl.gz` | 253 | `8a9cd615acb0` |
| `production_logs_ark_pages.jsonl.gz` | 9 | `97d0a232ea76` |
| `scan_reject_log.jsonl.gz` | 23 | `83b69b56ca13` |
| `tracked_signals.jsonl.gz` | 1 | `257b2fb7d101` |

## Production DB SQL (read-only)

All DB files contain one compact `row_to_json(t)::text` object per line with all columns.

```sql
-- 1. tracked_signals (ARK-USDT, entire 2026-12-15 UTC)
SELECT row_to_json(t)::text AS row_json
FROM tracked_signals AS t
WHERE t.symbol = 'ARK-USDT'
  AND t.detected_at >= TIMESTAMP '2026-12-15 00:00:00'
  AND t.detected_at < TIMESTAMP '2026-12-16 00:00:00'
ORDER BY t.id;

-- 2a. pattern_decision_snapshots (ARK-USDT, 2026-12-15 08:00 UTC to cutoff)
SELECT row_to_json(t)::text AS row_json
FROM pattern_decision_snapshots AS t
WHERE t.symbol = 'ARK-USDT'
  AND t.decision_at >= TIMESTAMPTZ '2026-12-15 08:00:00+00'
  AND t.decision_at <= TIMESTAMPTZ '2026-12-15T18:09:32.836Z'
ORDER BY t.id;

-- 2b. scan_reject_log (ARK-USDT, 2026-12-15 08:00 UTC to cutoff)
SELECT row_to_json(t)::text AS row_json
FROM scan_reject_log AS t
WHERE t.symbol = 'ARK-USDT'
  AND t.cycle_at >= TIMESTAMPTZ '2026-12-15 08:00:00+00'
  AND t.cycle_at <= TIMESTAMPTZ '2026-12-15T18:09:32.836Z'
ORDER BY t.id;
```

## BingX API candles (raw responses)

- Endpoint: `GET https://open-api.bingx.com/openApi/swap/v3/quote/klines`
- Parameters: `symbol=ARK-USDT`, `interval=4h|1h`, `startTime=1765324800000` (`2026-12-10T00:00:00.000Z`), `endTime=1765822172836` (`2026-12-15T18:09:32.836Z`), `limit=1000`.
- `bingx_4h_raw.jsonl.gz`: 1 raw API JSON object (`code: 0`, 35 candles in `data`).
- `bingx_1h_raw.jsonl.gz`: 1 raw API JSON object (`code: 0`, 139 candles in `data`).

## Production logs

- Source: `getDeploymentLogs` with `messageQuery="ARK"`, `startTime="2026-12-15T15:30:00.000Z"`, `endTime="2026-12-15T17:30:00.000Z"`, `pageSize=30`.
- `production_logs_ark.jsonl.gz`: 253 raw log lines across 9 pages (`entryCount` sum = 253; 1 page reported `truncated: true` on a long line, pagination completed via `nextCursor`).
- `production_logs_ark_pages.jsonl.gz`: 9 raw paginated responses from `getDeploymentLogs`.
