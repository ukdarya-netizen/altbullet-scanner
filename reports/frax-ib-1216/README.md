# FRAX Impulse Buy production export

All times are UTC. The export contains only read-only production data for the
requested windows.

## Files

| File | JSONL records | SHA-256 (first 12) |
|---|---:|---|
| `production-logs.jsonl.gz` | 64 unique log entries | `c28718ee491b` |
| `pattern-decision-snapshots.jsonl.gz` | 4 rows, all 27 columns | `e625f4c5fcc9` |

The log records are ordered by timestamp and deduplicated across overlapping
queries. Each record contains `timestamp`, `severity`, the original `message`,
and `matchedQueries`.

## Production log query

Source: Replit production runtime logs via `getDeploymentLogs`.
`startTime` is inclusive and `endTime` is exclusive:

- `startTime`: `2026-12-16T00:00:00Z`
- `endTime`: `2026-12-16T03:30:00Z`
- One case-insensitive substring `messageQuery` per call:
  `FRAX`, `IB pump`, `ib_pump`, `restoreIbPumpPending`, `runLcCapMonitor`,
  `fire failed`, `start`, `restart`, `deploy`, `starting`, `boot`, `SIGTERM`,
  `shutdown`, `listening`

Checked the 100 most recent deployment builds for `timeCreated` or `timeUpdated`
inside the same window; none matched.

## Production database query

Filtered on `decision_at`; parameters were
`impulse_buy`, `FRAX-USDT`, `2026-12-15T20:00:00Z`,
`2026-12-16T06:00:00Z`.

```sql
SELECT row_to_json(t)::text AS record
FROM (
  SELECT *
  FROM public.pattern_decision_snapshots
  WHERE pattern_key = $1
    AND symbol = $2
    AND decision_at >= $3::timestamptz
    AND decision_at < $4::timestamptz
  ORDER BY decision_at, id
) AS t
```

## Data commit

[79ce159d80211dd45ed1057493eacacd427b73a1](https://github.com/ukdarya-netizen/altbullet-scanner/commit/79ce159d80211dd45ed1057493eacacd427b73a1)
