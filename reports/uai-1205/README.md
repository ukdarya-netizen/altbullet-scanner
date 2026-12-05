# UAI-USDT export (partial)

Snapshot time: `2026-12-05T08:21:30.949Z`.

## Files

| File | Data rows (header excluded) | UTC range |
|---|---:|---|
| `bingx_1h.csv.gz` | 368 | 2026-11-20 00:00 — 2026-12-05 07:00 |
| `bingx_4h.csv.gz` | 92 | 2026-11-20 00:00 — 2026-12-05 04:00 |
| `bingx_1d.csv.gz` | 394 | 2025-11-06 00:00 — 2026-12-04 00:00 |
| `coinglass_futures_1h.csv.gz` | 399 | 2026-11-18 17:00 — 2026-12-05 07:00 |
| `coinglass_spot_1h.csv.gz` | 399 | 2026-11-18 17:00 — 2026-12-05 07:00 |

All market candles are closed at the snapshot time. BingX daily history begins
at the first candle returned for this contract, within the requested 700-day
window. CoinGlass rows came from the production read-only history endpoint.

## Production decision/rejection tables

These tables are written by the Stealth scanner paths inspected for this
export:

- `scan_reject_log`
- `pattern_decision_snapshots`
- `stealth_abneon_shadow_candidates`
- `stealth_abneon_shadow_evaluations`
- `stealth_breakout_armed_setups`
- `stealth_breakout_decision_metrics`
- `stealth_breakout_candle_snapshots`
- `stealth_continuation_shelf_events`
- `stealth_arm_verdict_log`
- `stealth_cutoff_shadow`

No production table rows were exported. No SQL reached the database: the
production query callback returned
`Production database access requires an authenticated user` before execution.
The `reports/uai-1205` export is therefore partial.

SQL attempts made through the production read-only callback:

```sql
SELECT now() AS snapshot_at;
```

```sql
SELECT table_name
FROM information_schema.tables
WHERE table_schema = current_schema()
  AND table_type = 'BASE TABLE'
  AND (table_name LIKE 'stealth_%'
       OR table_name IN ('scan_reject_log', 'pattern_decision_snapshots'))
ORDER BY table_name;
```

Both attempts were rejected before execution; no successful production SQL
queries were run.
