# Profitable tracked signals (final PnL >= +15%)

Read-only export from the production database. Includes closed realized trade outcomes with recorded pnl_percent >= 15.0. Administrative reclassifications and the statistics-excluded symbols MARSCOIN-USDT and APE-USDT are omitted. The source uses the raw recorded strategy PnL, not the personal deposit calculator.

Rows: 159. Entry-time range UTC: 2026-04-20T05:11:58Z to 2026-12-09T16:34:39Z. Rows with non-empty entry metrics: 159. Outcomes: expired=16, profit=134, cancelled=9.

Entry time uses split_filled_at when present (legacy split fills), otherwise detected_at. The CSV includes both UTC and Asia/Dubai time. Empty entry_metrics_json means no saved entry metrics; otherwise it contains all non-null entry_* columns plus decision_metrics and impulse_decision_metrics when present.

CSV is gzip-compressed as profitable_signals_15pct.csv.gz. It contains a header row and one row per tracked signal.

## Production SQL

```sql
SELECT COALESCE(jsonb_agg(to_jsonb(q)), '[]'::jsonb)::text AS payload
FROM (
  SELECT t.id AS tracked_signal_id, t.signal_id, t.symbol, t.sentiment_key, t.sentiment, t.signal_type,
         t.status::text AS status, t.pnl_percent AS final_pnl_percent, t.entry_price, t.exit_price,
         to_char(t.detected_at, 'YYYY-MM-DD"T"HH24:MI:SS') || 'Z' AS detected_at_utc,
         to_char(COALESCE(t.split_filled_at, t.detected_at), 'YYYY-MM-DD"T"HH24:MI:SS') || 'Z' AS entry_time_utc,
         to_char((COALESCE(t.split_filled_at, t.detected_at) AT TIME ZONE 'UTC') AT TIME ZONE 'Asia/Dubai', 'YYYY-MM-DD HH24:MI:SS') AS entry_time_dubai,
         CASE WHEN t.split_filled_at IS NOT NULL THEN 'split_filled_at' ELSE 'detected_at' END AS entry_time_basis,
         to_char(t.closed_at, 'YYYY-MM-DD"T"HH24:MI:SS') || 'Z' AS closed_at_utc,
         t.last_milestone,
         jsonb_strip_nulls(
           COALESCE((SELECT jsonb_object_agg(e.key, e.value) FROM jsonb_each(to_jsonb(t)) e WHERE e.key LIKE 'entry_%' AND e.value <> 'null'::jsonb), '{}'::jsonb)
           || jsonb_build_object('decision_metrics', t.decision_metrics, 'impulse_decision_metrics', t.impulse_decision_metrics)
         ) AS entry_metrics
  FROM tracked_signals t
  WHERE t.id > $1
    AND t.closed_at IS NOT NULL
    AND t.status::text IN ('profit','stop_loss','expired','cancelled')
    AND t.pnl_percent >= $2
    AND (t.status::text <> 'cancelled' OR t.exit_price IS NOT NULL)
    AND t.symbol <> ALL($3::text[])
  ORDER BY t.id
  LIMIT 5
) q
```

The SELECT was paged by tracked_signals.id (5 rows per query). No database writes or schema changes were made.
