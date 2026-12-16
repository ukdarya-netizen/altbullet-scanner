# FRAX IB key production query export

Read-only export from the production database. Both statements were executed exactly as shown; no schema or data was changed.

## Results

- `signals`: 2 rows
- `tracked_signals`: 0 rows
- Total: 2 rows
- `result.json` SHA-256 (first 12): `b3db24366d7a`

## SQL 1 — signals

```sql
SELECT id, symbol, sentiment_key, broadcast_window_key, price, detected_at FROM signals WHERE broadcast_window_key LIKE 'ibpump1h:FRAX-USDT:%' OR (symbol='FRAX-USDT' AND detected_at >= '2026-12-15 20:00+00' AND detected_at < '2026-12-16 06:00+00') ORDER BY detected_at;
```

## SQL 2 — tracked_signals

```sql
SELECT id, symbol, signal_id, sentiment_key, entry_source, entry_price, status, created_at FROM tracked_signals WHERE symbol='FRAX-USDT' AND created_at >= '2026-12-15 20:00+00' ORDER BY created_at;
```
