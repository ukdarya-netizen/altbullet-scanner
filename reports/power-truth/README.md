# TRUTH production export

Read-only export for `TRUTH-USDT`, from **2026-12-01 00:00 UTC** through the API collection cutoff in `api_manifest.json`. The production DB was queried with `SELECT` only. No code or database changes were made.

Ticker mapping: BingX contract is `TRUTH-USDT`; CoinGlass uses base symbol `TRUTH`. No alias was required. The BingX contract endpoint listed `TRUTH-USDT` as active.

## Production DB rows

JSONL files contain one complete `row_to_json(t)::text` row per line, including every column. Signal id `4178` was detected at `2026-12-14T05:08:59.129Z` and had status `profit` at read time. Position snapshots are included by signal id even though the position is now closed.

| File | Rows |
|---|---:|
| `db/tracked_signals.jsonl` | 1 |
| `db/stealth_hourly_snapshots.jsonl` | 7 |
| `db/neon_snapshots.jsonl` | 0 |
| `db/bu_stop_followup_snapshots.jsonl` | 7 |
| `db/altbullet_indicator_snapshots.jsonl` | 1 |
| `db/pattern_decision_snapshots.jsonl` | 1 |
| `db/vsa_entry_metrics.jsonl` | 1 |
| `db/wyckoff_entry_metrics.jsonl` | 1 |
| `db/liq_cascade_watch.jsonl` | 2 |
| `db/liq_cascade_candidate_observations.jsonl` | 618 |

The key SQL filters were:

```sql
SELECT * FROM tracked_signals
WHERE symbol = 'TRUTH-USDT'
  AND detected_at >= TIMESTAMP '2026-12-01 00:00:00'
ORDER BY id;

-- Position and indicator snapshots linked to the signal.
SELECT * FROM stealth_hourly_snapshots WHERE tracked_signal_id = 4178 ORDER BY id;
SELECT * FROM neon_snapshots WHERE tracked_signal_id = 4178 ORDER BY id;
SELECT * FROM bu_stop_followup_snapshots WHERE tracked_signal_id = 4178 ORDER BY id;
SELECT * FROM altbullet_indicator_snapshots WHERE signal_id = 4178 ORDER BY id;
SELECT * FROM pattern_decision_snapshots
WHERE tracked_signal_id = 4178 OR signal_id = 4178 ORDER BY id;
SELECT * FROM vsa_entry_metrics WHERE tracked_signal_id = 4178 ORDER BY id;
SELECT * FROM wyckoff_entry_metrics WHERE tracked_signal_id = 4178 ORDER BY id;

SELECT * FROM liq_cascade_watch
WHERE symbol = 'TRUTH-USDT' AND detected_at >= TIMESTAMP '2026-12-01 00:00:00'
ORDER BY id;
SELECT * FROM liq_cascade_candidate_observations
WHERE symbol = 'TRUTH-USDT'
  AND (observed_at >= TIMESTAMPTZ '2026-12-01 00:00:00+00'
    OR detected_at >= TIMESTAMPTZ '2026-12-01 00:00:00+00'
    OR created_at >= TIMESTAMPTZ '2026-12-01 00:00:00+00')
ORDER BY id;
```

`api_manifest.json` records the production read timestamp and row counts for each table.

## BingX futures candles

Source: public swap klines endpoint `/openApi/swap/v3/quote/klines`, paged backwards by `endTime`. The 1h and 4h files start three days before the requested window (`2026-11-28 00:00 UTC`). The daily file requests up to 1,440 bars and includes the full returned history.

| File | Rows | First → last candle open (UTC) |
|---|---:|---|
| `market/bingx_1h.csv` | 398 | 2026-11-28 00:00 → 2026-12-14 13:00 |
| `market/bingx_4h.csv` | 100 | 2026-11-28 00:00 → 2026-12-14 12:00 |
| `market/bingx_1d_max1440.csv` | 440 | 2025-10-01 00:00 → 2026-12-14 00:00 |

The daily API returned 440 bars, below the requested 1,440-bar cap; no missing history was fabricated.

## CoinGlass aggregates and Lucy's VSA

Raw responses are in JSONL with the original response fields under `payload`, plus endpoint, interval, time and symbol. All supported exchange lists captured in the prior `missed-1214` export were used (28 futures and 10 spot exchanges); the exact lists and per-request statuses/counts are in `api_manifest.json`.

- `coinglass/market_1h.jsonl`: 1,304 rows: OI, futures takers, liquidations, and funding, 326 rows each from Dec 1 through the latest returned 1h timestamp.
- `coinglass/vsa_aggregate_volumes.jsonl`: 2,202 raw futures/spot volume rows at 15m, 1h, 4h and 1d, including warm-up bars before Dec 1.
- `coinglass/aggregate_volume_1h.csv`: 326 hourly slots with futures and spot USD volume legs. The total is blank unless both legs are available.
- `analysis/lucy_vsa_colors.csv`: 1,722 closed-bar colors across 15m, 1h, 4h and 1d. Uses production `lucyColour` with the 120-bar USD-volume history. Missing spot counts as 0 for the color calculation, matching bot behavior; raw rows and the spot-data gap remain explicit.

CoinGlass returned code 0 with an empty data array for TRUTH spot volume/taker history at 15m, 1h, 4h and 1d. Therefore the 1h spot-taker rows and spot volume are absent; `errors.csv` records all four empty responses. No spot values were substituted. Futures volume is the sum of the aggregated buy and sell USD fields.

## Existing POWER data

No duplicate POWER files were added. The requested interval **2026-12-12 00:00 UTC to 2026-12-14 00:00 UTC** is already present in the parent `reports/missed-1214` export: 48 rows each for OI, futures takers, spot takers, liquidations and funding in `coinglass/market_1h.jsonl`, plus 48 rows each for futures and spot volume in `coinglass/vsa_aggregate_volumes.jsonl`. The exact counts and source paths are also recorded in `api_manifest.json`.

## Files

- `db/` — complete production rows and linked snapshots.
- `market/` — BingX 1h, 4h and daily OHLCV.
- `coinglass/` — raw 1h aggregates, warm-up volume rows and explicit 1h volume legs.
- `analysis/lucy_vsa_colors.csv` — Lucy's VSA colors.
- `errors.csv` — CoinGlass empty responses.
- `api_manifest.json` — aliases, exchanges, request metadata, row counts and cutoffs.
