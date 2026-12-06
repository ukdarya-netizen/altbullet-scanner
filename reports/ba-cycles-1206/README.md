# Bullish Accumulation decommissioned decisions

Production read-only export. No database or application changes were made.

## Export

- File: `pattern_decommissioned.csv.gz`
- Data rows: **72,671** (plus one CSV header row)
- Columns: `id, symbol, decision_at, entry_price, oi30m, price24h, vol_mult, prescan_cycles, oi1h, oi4h, oi24h, cvd15m, cvd30m, cvd1h, cvd4h, funding_rate, fut_vol_mult, spot_taker_net_buy, fut_net_buy_pct, whale_index, ob_ratio`
- `decision_at` range: **2026-09-10 09:58:18.966 UTC** — **2026-12-06 10:30:44.586 UTC**
- UTC month counts: 2026-09 **8,407**; 2026-10 **31,237**; 2026-11 **27,775**; 2026-12 **5,252**
- Database cutoff sampled at **2026-12-06T12:57:50.512Z**; maximum matching `id` at cutoff: **59,859,181**.

The export was paged by UTC month, 1,000 rows per page. The `id` cutoff keeps later inserts from shifting the page offsets. The final combined CSV is sorted by `symbol, decision_at, id`.

## SQL executed

Cutoff, count, and date range:

```sql
SELECT now() AS db_cutoff, max(id) AS max_id, count(*) AS rows,
       min(decision_at) AS min_decision_at, max(decision_at) AS max_decision_at
FROM pattern_decision_snapshots
WHERE pattern_key = $1 AND decision_reason = $2;
```

Parameters: `$1 = 'bullish_accumulation'`, `$2 = 'pattern_decommissioned'`.

UTC-month counts at the captured `id` cutoff:

```sql
SELECT to_char(date_trunc('month', decision_at AT TIME ZONE 'UTC'), 'YYYY-MM') AS month_utc,
       count(*) AS rows
FROM pattern_decision_snapshots
WHERE pattern_key = $1 AND decision_reason = $2 AND id <= $3
GROUP BY 1
ORDER BY 1;
```

Parameters: `$1 = 'bullish_accumulation'`, `$2 = 'pattern_decommissioned'`, `$3 = 59859181`.

Paged export query (same projection and predicates for every page):

```sql
SELECT id, symbol, decision_at, entry_price,
  entry_metrics->>'oi30m' AS oi30m,
  entry_metrics->>'price24h' AS price24h,
  entry_metrics->>'volMult' AS vol_mult,
  entry_metrics->>'prescanCycles' AS prescan_cycles,
  entry_metrics->'flowSnapshot'->>'oi1h' AS oi1h,
  entry_metrics->'flowSnapshot'->>'oi4h' AS oi4h,
  entry_metrics->'flowSnapshot'->>'oi24h' AS oi24h,
  entry_metrics->'flowSnapshot'->>'cvd15m' AS cvd15m,
  entry_metrics->'flowSnapshot'->>'cvd30m' AS cvd30m,
  entry_metrics->'flowSnapshot'->>'cvd1h' AS cvd1h,
  entry_metrics->'flowSnapshot'->>'cvd4h' AS cvd4h,
  entry_metrics->'flowSnapshot'->>'fundingRate' AS funding_rate,
  entry_metrics->'flowSnapshot'->>'futVolMult' AS fut_vol_mult,
  entry_metrics->'flowSnapshot'->>'spotTakerNetBuy' AS spot_taker_net_buy,
  entry_metrics->'flowSnapshot'->>'netBuyPct' AS fut_net_buy_pct,
  entry_metrics->'flowSnapshot'->>'whaleIndex' AS whale_index,
  entry_metrics->'flowSnapshot'->>'obRatio' AS ob_ratio
FROM pattern_decision_snapshots
WHERE pattern_key = $1 AND decision_reason = $2
  AND id <= $3 AND decision_at >= $4::timestamptz AND decision_at < $5::timestamptz
ORDER BY symbol, decision_at, id
LIMIT $6 OFFSET $7;
```

Parameters: `$1 = 'bullish_accumulation'`, `$2 = 'pattern_decommissioned'`, `$3 = 59859181`, `$4/$5` are each UTC month start/end, `$6 = 1000`; `$7` was `0, 1000, 2000, ...` for each month until all rows in that month were fetched.
