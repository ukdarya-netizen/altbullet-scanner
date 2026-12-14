# missed-1214 production export

Data window: **2026-12-01 00:00:00 UTC through the recorded source cutoff**. Symbols: `POWER-USDT`, `FLOAT-USDT`, `TAIKO-USDT`, `EDEN-USDT`. All timestamps are UTC. Database access used read-only `SELECT` queries; this export did not change code or the database.

- Production DB count snapshot: `2026-12-14 13:06:12.079862+00`.
- Public market/API cutoff recorded in `api_manifest.json`: `2026-12-14T13:10:47.301Z`.
- BingX maps requested `EDEN-USDT` to the listed contract `OPENEDEN-USDT`; CoinGlass uses `EDEN`. `api_manifest.json` preserves request parameters, responses, supported exchange lists, and per-request counts.
- `tracked_signals` has no `entry_metrics` column in the production schema. Every `tracked_signals` column was exported, and linked entry readings were exported separately from `vsa_entry_metrics` and `wyckoff_entry_metrics`.

## Production DB files

Each non-empty `.jsonl` file contains one raw `row_to_json(t)::text` database row per line, including all columns of that table. Rows were paged in ascending `id` order. The shared filters were the four symbols and the UTC start time; table-specific event-time filters are below.

| File | Rows |
|---|---:|
| `db/tracked_signals.jsonl` | 2 |
| `db/stealth_hourly_snapshots.jsonl` | 36 |
| `db/neon_snapshots.jsonl` | 0 |
| `db/vsa_entry_metrics.jsonl` | 2 |
| `db/wyckoff_entry_metrics.jsonl` | 2 |
| `db/scan_reject_log.jsonl` | 639 |
| `db/pattern_decision_snapshots.jsonl` | 1,201 |
| `db/missed_signals_log.jsonl` | 102 |
| `db/stealth_abneon_shadow_candidates.jsonl` | 36 |
| `db/stealth_abneon_shadow_evaluations.jsonl` | 357 |
| `db/spot_shadow_signals.jsonl` | 5 |
| `db/spot_shadow_snapshots.jsonl` | 15 |
| `db/liq_cascade_candidate_observations.jsonl` | 1,280 |
| `db/liq_cascade_watch.jsonl` | 4 |

Filter conditions used:

```sql
-- Signals; SELECT * (every production column), paged by id.
SELECT * FROM tracked_signals
WHERE symbol = ANY(ARRAY['POWER-USDT','FLOAT-USDT','TAIKO-USDT','EDEN-USDT'])
  AND detected_at >= TIMESTAMP '2026-12-01 00:00:00'
ORDER BY id;

-- Open-position snapshots for matching signal IDs.
SELECT s.* FROM stealth_hourly_snapshots s
JOIN tracked_signals t ON t.id = s.tracked_signal_id
WHERE t.symbol = ANY(ARRAY['POWER-USDT','FLOAT-USDT','TAIKO-USDT','EDEN-USDT'])
  AND t.detected_at >= TIMESTAMP '2026-12-01 00:00:00'
ORDER BY s.id;

-- Reject/PDB history, all patterns; no pattern allowlist.
SELECT * FROM scan_reject_log
WHERE symbol = ANY(ARRAY['POWER-USDT','FLOAT-USDT','TAIKO-USDT','EDEN-USDT'])
  AND cycle_at >= TIMESTAMPTZ '2026-12-01 00:00:00+00'
ORDER BY id;
SELECT * FROM pattern_decision_snapshots
WHERE symbol = ANY(ARRAY['POWER-USDT','FLOAT-USDT','TAIKO-USDT','EDEN-USDT'])
  AND decision_at >= TIMESTAMPTZ '2026-12-01 00:00:00+00'
ORDER BY id;

-- ABNeon/Stealth candidate lifecycle and evaluations.
SELECT * FROM stealth_abneon_shadow_candidates
WHERE symbol = ANY(ARRAY['POWER-USDT','FLOAT-USDT','TAIKO-USDT','EDEN-USDT'])
  AND (created_at >= TIMESTAMPTZ '2026-12-01 00:00:00+00'
    OR updated_at >= TIMESTAMPTZ '2026-12-01 00:00:00+00'
    OR armed_at >= TIMESTAMPTZ '2026-12-01 00:00:00+00'
    OR trigger_candle_at >= TIMESTAMPTZ '2026-12-01 00:00:00+00')
ORDER BY id;
SELECT * FROM stealth_abneon_shadow_evaluations
WHERE symbol = ANY(ARRAY['POWER-USDT','FLOAT-USDT','TAIKO-USDT','EDEN-USDT'])
  AND observed_at >= TIMESTAMPTZ '2026-12-01 00:00:00+00'
ORDER BY id;
```

Additional filters: `missed_signals_log.logged_at >= 2026-12-01 00:00 UTC`; `spot_shadow_signals` where `detected_at` or `candle_at` is in the window; `spot_shadow_snapshots.slot_at` in the window; LC observations where `observed_at`, `detected_at`, or `created_at` is in the window; `liq_cascade_watch.detected_at` in the window; entry readings by symbol and `recorded_at`. No matching `neon_snapshots` rows were returned. Checked additional legacy Stealth and ABNeon review tables had no matching rows; the checks are summarized in `api_manifest.json`.

## BingX futures candles

Source: public BingX swap klines endpoint `/openApi/swap/v3/quote/klines`, `limit=1000`, paged backwards by `endTime`. Candle times are open times. The requested window begins 60 days before Dec 1, 2026 (`2026-10-02 00:00 UTC`). `bingx_1d_max1440.csv` requests up to 1,440 daily bars per symbol and contains all history returned by the API up to that limit.

| File | Rows | Per-symbol rows |
|---|---:|---|
| `market/bingx_1h.csv` | 6,288 | POWER 1,766; FLOAT 990; TAIKO 1,766; EDEN 1,766 |
| `market/bingx_4h.csv` | 1,574 | POWER 442; FLOAT 248; TAIKO 442; EDEN 442 |
| `market/bingx_1d_max1440.csv` | 1,410 | POWER 375; FLOAT 42; TAIKO 552; EDEN 441 |

FLOAT's available BingX history starts on 2026-11-03. The other contracts begin earlier than the requested 2026-10-02 candle window. Daily rows returned: POWER from 2025-12-05, FLOAT from 2026-11-03, TAIKO from 2025-06-11, and OPENEDEN from 2025-09-30; each has 1,440 or fewer rows available.

## CoinGlass aggregates

Public API responses are retained in JSONL with the untouched response fields under `payload`, plus canonical symbol, CoinGlass symbol, endpoint, interval, and `time_ms`. Parameters and each request's status/row count are in `api_manifest.json`. Aggregated futures/spot endpoints use the complete supported exchange lists returned by CoinGlass at collection time (28 futures exchanges and 10 spot exchanges). Requested endpoints:

- OI: `/api/futures/open-interest/aggregated-history`, `interval=1h`.
- Futures and spot takers: `/api/futures/aggregated-taker-buy-sell-volume/history` and `/api/spot/aggregated-taker-buy-sell-volume/history`, `interval=1h` for market aggregates; Lucy volume history also uses `15m`, `4h`, and `1d`.
- Liquidations: `/api/futures/liquidation/aggregated-history`, `interval=1h`.
- Funding: `/api/futures/funding-rate/oi-weight-history`, `interval=1h`.

| File | Rows | Coverage |
|---|---:|---|
| `coinglass/market_1h.jsonl` | 5,868 | OI, takers, liquidations, funding; raw rows from Dec 1 through latest returned 1h timestamp |
| `coinglass/vsa_aggregate_volumes.jsonl` | 15,155 | Futures/spot volume at 15m, 1h, 4h, 1d, including warm-up rows before Dec 1 |

CoinGlass returned code 0 and no data for FLOAT spot volume at 15m/1h/4h/1d, FLOAT spot takers at 1h, and FLOAT liquidations at 1h. These six empty responses are recorded in `errors.csv`; missing source data was not fabricated. Lucy's VSA follows production behavior: CoinGlass USD volume is futures plus spot; missing spot counts as 0 for this calculation, while `spot_data_present` and the errors file make the missing feed explicit.

Fourteen initial CoinGlass requests returned API-level 429; they were retried after a 90-second cooldown and the retry responses succeeded. No unresolved rate-limit errors remain.

## Derived analysis

- `analysis/lucy_vsa_colors.csv` — 6,876 rows covering all symbols and 15m/1h/4h/1d slots in the window. Uses production `lucyColour` and `LUCY_LONG_BARS=120` over 120 consecutive aggregated USD-volume bars. Missing futures history produces a blank color and a reason; it is not backfilled.
- `analysis/abneon_daily_zones.csv` — 312 zone rows across 56 symbol/day sets. For each UTC date, feeds `computeSupportZones` the last up to 700 BingX daily candles closed by that date's 00:00 UTC boundary, matching the bot's `abneonZoneDays` cutoff. Dates with no zones have one row with `zone_index` blank and `count=0`. `analysis/abneon_daily_zone_sets.jsonl` preserves the full zone array for each of the 56 sets.
- `analysis/stealth_v3_4h_metrics.csv` — 243 closed 4h candles for FLOAT, TAIKO, and EDEN. `rise7d_pct` and `cmf20` are calculated with the production `stealthV3Rise7dPct` and `stealthV3Cmf` functions. CMF uses the last 20 closed 4h candles and CoinGlass futures + spot USD volume. The daily high uses the maximum BingX 1d high among daily candles closed by the 4h close; `distance_vs_ath_pct = (4h close / daily high - 1) * 100`; body is `(close / open - 1) * 100`.

## Files

- `db/` — raw production rows.
- `market/` — BingX OHLCV CSVs.
- `coinglass/` — raw CoinGlass aggregate JSONL.
- `analysis/` — VSA colors, ABNeon zones, and Stealth-v3 metrics.
- `errors.csv` — API endpoints that returned no data or failed.
- `api_manifest.json` — requests, aliases, exchange lists, row counts, and cutoffs.
