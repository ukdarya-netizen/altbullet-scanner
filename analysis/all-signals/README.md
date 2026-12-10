# All tracked signals export

Read-only export from the production database. Includes the requested statuses: profit, stop_loss, bu_stop, expired, cancelled, reclassified, and active. No PnL threshold is applied. MARSCOIN-USDT and APE-USDT are excluded, matching the prior export policy.

Rows: 3817. Entry time range UTC: 2026-04-19T04:13:29Z to 2026-12-10T04:10:12Z. Entry time uses `split_filled_at` when present, otherwise `detected_at`; both UTC and Asia/Dubai times are included. Entry metrics contain all non-null `entry_*` columns plus `decision_metrics` and `impulse_decision_metrics` when present. For reclassified rows, `before_status` and `before_pnl_percent` are extracted from recorded decision-metric before-state fields when present; the complete decision metrics remain in `entry_metrics_json`. `reclassification_reason` uses the recorded cancel/terminal reason or the reason saved in decision metrics. Missing source values remain blank.

## Rows by status

| status | rows |
|---|---:|
| profit | 378 |
| stop_loss | 359 |
| bu_stop | 579 |
| expired | 131 |
| cancelled | 646 |
| reclassified | 1723 |
| active | 1 |
| **total** | **3817** |

## Rows by pattern

| pattern_key | rows |
|---|---:|
| (null) | 42 |
| aggressive_breakout | 4 |
| anomaly | 49 |
| balanced_grind | 124 |
| bear_trap | 3 |
| bullish_accumulation | 101 |
| daily_oi_accum_experiment | 16 |
| demark | 10 |
| distribution | 1 |
| hidden_accumulation | 117 |
| impulse_buy | 541 |
| liquidation_cascade | 672 |
| mexc_pump | 25 |
| neon_support_bounce | 450 |
| ob_smart_accumulation | 4 |
| oi24h_accumulation | 15 |
| price_led_momentum | 219 |
| quiet_trend_rider | 1 |
| short_squeeze | 1 |
| silent_whale | 4 |
| spot_vol_accumulation | 13 |
| stealth_breakout | 1053 |
| trend_accumulation | 48 |
| volume_breakout | 42 |
| volume_breakout_futures | 9 |
| volume_breakout_mover | 4 |
| volume_breakout_quiet | 7 |
| volume_breakout_spot | 22 |
| whale_alert | 9 |
| whale_futures | 72 |
| whale_futures_early | 18 |
| whale_position | 4 |
| whale_watch | 47 |
| whale_watch_spot | 70 |

## Production SQL

The query was paged by `tracked_signals.id` in ascending order. `$1` is the requested status list, `$2` is `['MARSCOIN-USDT','APE-USDT']`, `$3` is the last id from the prior page (initially `0`), and `$4` is page size (`20`). No `pnl_percent` threshold is used. The closed-row predicate is relaxed only for the specifically requested `active` and `reclassified` statuses. Cancelled rows without an exit price remain excluded, as in the prior export SQL.

```sql
SELECT COALESCE(jsonb_agg(to_jsonb(q)), '[]'::jsonb)::text AS payload
FROM (
  SELECT t.id AS tracked_signal_id, t.signal_id, t.symbol, t.sentiment_key AS pattern_key,
         t.sentiment, t.signal_type, t.status::text AS status,
         to_char(t.detected_at, 'YYYY-MM-DD"T"HH24:MI:SS') || 'Z' AS detected_at_utc,
         to_char(COALESCE(t.split_filled_at, t.detected_at), 'YYYY-MM-DD"T"HH24:MI:SS') || 'Z' AS entry_time_utc,
         to_char((COALESCE(t.split_filled_at, t.detected_at) AT TIME ZONE 'UTC') AT TIME ZONE 'Asia/Dubai', 'YYYY-MM-DD HH24:MI:SS') AS entry_time_dubai,
         CASE WHEN t.split_filled_at IS NOT NULL THEN 'split_filled_at' ELSE 'detected_at' END AS entry_time_basis,
         to_char(t.closed_at, 'YYYY-MM-DD"T"HH24:MI:SS') || 'Z' AS closed_at_utc,
         t.entry_price, t.exit_price, t.pnl_percent AS final_pnl_percent,
         to_jsonb(t)->>'peak_price' AS peak_price,
         to_jsonb(t)->>'core_pnl_percent' AS core_pnl_percent,
         to_jsonb(t)->>'runner_pnl_percent' AS runner_pnl_percent,
         COALESCE(to_jsonb(t)->>'cancel_reason', to_jsonb(t)->>'terminal_reason') AS cancel_reason,
         COALESCE(t.decision_metrics #>> '{beforeNeutralClose,status}',
                  t.decision_metrics #>> '{beforeReclassification,status}',
                  t.decision_metrics->>'before_status', t.decision_metrics->>'beforeStatus') AS before_status,
         COALESCE(t.decision_metrics #>> '{beforeNeutralClose,pnlPercent}',
                  t.decision_metrics #>> '{beforeNeutralClose,pnl_percent}',
                  t.decision_metrics #>> '{beforeReclassification,pnlPercent}',
                  t.decision_metrics->>'before_pnl_percent', t.decision_metrics->>'beforePnlPercent') AS before_pnl_percent,
         COALESCE(to_jsonb(t)->>'cancel_reason', to_jsonb(t)->>'terminal_reason',
                  t.decision_metrics #>> '{beforeNeutralClose,reason}',
                  t.decision_metrics #>> '{beforeReclassification,reason}',
                  t.decision_metrics->>'reclassificationReason',
                  t.decision_metrics->>'reclassification_reason', t.decision_metrics->>'reason') AS reclassification_reason,
         t.last_milestone,
         jsonb_strip_nulls(
           COALESCE((SELECT jsonb_object_agg(e.key, e.value)
                     FROM jsonb_each(to_jsonb(t)) e
                     WHERE e.key LIKE 'entry_%' AND e.value <> 'null'::jsonb), '{}'::jsonb)
           || jsonb_build_object('decision_metrics', t.decision_metrics,
                                 'impulse_decision_metrics', t.impulse_decision_metrics)
         ) AS entry_metrics
  FROM tracked_signals t
  WHERE t.id > $3
    AND t.status::text = ANY($1::text[])
    AND t.symbol <> ALL($2::text[])
    AND (t.status::text IN ('active', 'reclassified') OR t.closed_at IS NOT NULL)
    AND (t.status::text <> 'cancelled' OR t.exit_price IS NOT NULL)
  ORDER BY t.id
  LIMIT $4
) q;
```

Output: `all_signals.csv.gz` (UTF-8 CSV, header plus one row per selected tracked signal). No production data or schema was modified.
