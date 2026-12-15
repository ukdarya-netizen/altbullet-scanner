# champions-1215 production export

**Cutoff:** `2026-12-15T06:47:41.972Z` (UTC). **Database/log window:** `[2026-12-08 06:00:00 UTC, 2026-12-15T06:47:41.972Z)`. **BingX candles:** `[2026-12-01 00:00:00 UTC, 2026-12-15T06:47:41.972Z)`. **CoinGlass:** `[2026-11-01 00:00:00 UTC, 2026-12-15T06:47:41.972Z)`.

All DB reads were production `SELECT`s. No code, schema, or database data was changed. The CoinGlass credential was used only as an HTTP request header and is not stored here. No publishing was performed.

**Data commit:** [`cb5b85fb443429cad85cf93db53e2a2afed380aa`](https://github.com/ukdarya-netizen/altbullet-scanner/commit/cb5b85fb443429cad85cf93db53e2a2afed380aa) (this README is added in the next commit).

## Production database

Each `db/*.jsonl.gz` contains one compact `row_to_json(t)::text` object per row, with every column. No symbol or pattern allowlist was used. Event time determines inclusion; ranges are half-open `[start, cutoff)`.

| Table | Rows | Event-time column(s) |
| --- | ---: | --- |
| `missed_mover_prescan_snapshots` | 0 | cycle_at |
| `missed_movers` | 0 | exited_at |
| `missed_movers_prices` | 0 | sampled_at |
| `missed_signals_log` | 1,073 | logged_at |
| `pattern_decision_snapshots` | 52,868 | decision_at |
| `scan_reject_log` | 108,199 | cycle_at |
| `signal_trajectory_log` | 106 | snapshot_at |
| `stealth_abneon_shadow_candidates` | 1,956 | created_at, updated_at, armed_at, trigger_candle_at |
| `stealth_breakout_decision_metrics` | 0 | observed_at, trigger_candle_at |
| `tracked_signals` | 22 | detected_at |

`db/counts.jsonl.gz` contains table totals plus symbol/category counts. Category breakdowns for populated tables:

### scan_reject_log

| Label | Rows |
| --- | ---: |
| `liquidation_cascade` | 41,379 |
| `neon_support_bounce` | 38,462 |
| `gate` | 24,670 |
| `stealth_breakout` | 3,688 |

### pattern_decision_snapshots

| Label | Rows |
| --- | ---: |
| `stealth_breakout` | 25,490 |
| `neon_support_bounce` | 11,588 |
| `gate` | 9,816 |
| `liquidation_cascade` | 5,270 |
| `impulse_buy` | 703 |
| `oi_watch` | 1 |

### stealth_abneon_shadow_candidates

| Label | Rows |
| --- | ---: |
| `abneon_support_bounce` | 1,646 |
| `order_block_support_bounce` | 253 |
| `neon_level_4h_breakout` | 57 |

### missed_signals_log

| Label | Rows |
| --- | ---: |
| `impulse_buy` | 893 |
| `liquidation_cascade` | 180 |

### SQL used

The following read-only row-selection queries were paged by increasing `id` and serialized with `row_to_json(t)::text`; the page transport used a high-water ID, `id` cursor, `LIMIT`, and three `mod(id,3)` lanes. `scan_reject_log` also used an initial unpartitioned page. A catch-up query for `stealth_abneon_shadow_candidates` included rows not in the first high-water read, adding 7 late-observed rows whose event timestamps fall in the window.

```sql

-- tracked_signals: 22 exported rows; event time: detected_at
SELECT row_to_json(t)::text
FROM tracked_signals AS t
WHERE t.detected_at >= TIMESTAMP '2026-12-08 06:00:00' AND t.detected_at < TIMESTAMP '2026-12-15 06:47:41.972'
ORDER BY t.id;
-- scan_reject_log: 108,199 exported rows; event time: cycle_at
SELECT row_to_json(t)::text
FROM scan_reject_log AS t
WHERE t.cycle_at >= TIMESTAMPTZ '2026-12-08 06:00:00+00' AND t.cycle_at < TIMESTAMPTZ '2026-12-15 06:47:41.972+00'
ORDER BY t.id;
-- pattern_decision_snapshots: 52,868 exported rows; event time: decision_at
SELECT row_to_json(t)::text
FROM pattern_decision_snapshots AS t
WHERE t.decision_at >= TIMESTAMPTZ '2026-12-08 06:00:00+00' AND t.decision_at < TIMESTAMPTZ '2026-12-15 06:47:41.972+00'
ORDER BY t.id;
-- stealth_abneon_shadow_candidates: 1,956 exported rows; event time: created_at, updated_at, armed_at, trigger_candle_at
SELECT row_to_json(t)::text
FROM stealth_abneon_shadow_candidates AS t
WHERE ((t.created_at >= TIMESTAMPTZ '2026-12-08 06:00:00+00' AND t.created_at < TIMESTAMPTZ '2026-12-15 06:47:41.972+00') OR
  (t.updated_at >= TIMESTAMPTZ '2026-12-08 06:00:00+00' AND t.updated_at < TIMESTAMPTZ '2026-12-15 06:47:41.972+00') OR
  (t.armed_at >= TIMESTAMPTZ '2026-12-08 06:00:00+00' AND t.armed_at < TIMESTAMPTZ '2026-12-15 06:47:41.972+00') OR
  (t.trigger_candle_at >= TIMESTAMPTZ '2026-12-08 06:00:00+00' AND t.trigger_candle_at < TIMESTAMPTZ '2026-12-15 06:47:41.972+00'))
ORDER BY t.id;
-- stealth_breakout_decision_metrics: 0 exported rows; event time: observed_at, trigger_candle_at
SELECT row_to_json(t)::text
FROM stealth_breakout_decision_metrics AS t
WHERE ((t.observed_at >= TIMESTAMPTZ '2026-12-08 06:00:00+00' AND t.observed_at < TIMESTAMPTZ '2026-12-15 06:47:41.972+00') OR
  (t.trigger_candle_at >= TIMESTAMPTZ '2026-12-08 06:00:00+00' AND t.trigger_candle_at < TIMESTAMPTZ '2026-12-15 06:47:41.972+00'))
ORDER BY t.id;
-- missed_signals_log: 1,073 exported rows; event time: logged_at
SELECT row_to_json(t)::text
FROM missed_signals_log AS t
WHERE t.logged_at >= TIMESTAMP '2026-12-08 06:00:00' AND t.logged_at < TIMESTAMP '2026-12-15 06:47:41.972'
ORDER BY t.id;
-- missed_movers: 0 exported rows; event time: exited_at
SELECT row_to_json(t)::text
FROM missed_movers AS t
WHERE t.exited_at >= TIMESTAMP '2026-12-08 06:00:00' AND t.exited_at < TIMESTAMP '2026-12-15 06:47:41.972'
ORDER BY t.id;
-- missed_movers_prices: 0 exported rows; event time: sampled_at
SELECT row_to_json(t)::text
FROM missed_movers_prices AS t
WHERE t.sampled_at >= TIMESTAMP '2026-12-08 06:00:00' AND t.sampled_at < TIMESTAMP '2026-12-15 06:47:41.972'
ORDER BY t.id;
-- missed_mover_prescan_snapshots: 0 exported rows; event time: cycle_at
SELECT row_to_json(t)::text
FROM missed_mover_prescan_snapshots AS t
WHERE t.cycle_at >= TIMESTAMP '2026-12-08 06:00:00' AND t.cycle_at < TIMESTAMP '2026-12-15 06:47:41.972'
ORDER BY t.id;
-- signal_trajectory_log: 106 exported rows; event time: snapshot_at
SELECT row_to_json(t)::text
FROM signal_trajectory_log AS t
WHERE t.snapshot_at >= TIMESTAMP '2026-12-08 06:00:00' AND t.snapshot_at < TIMESTAMP '2026-12-15 06:47:41.972'
ORDER BY t.id;
```

The export is not a single repeatable-read database snapshot. The extracted file has 108,199 `scan_reject_log` rows; a later same-window `count(*)` query returned 106,805. The 1,394-row difference's cause was not established, so the captured rows were retained and the discrepancy is disclosed rather than silently reconciled.

## BingX futures market data

- Full response: `market/contracts_response.jsonl.gz` (one JSONL row containing the complete response from `/openApi/swap/v2/quote/contracts`). It contained 1,368 contract records and 1,319 unique `-USDT` symbols; raw status counts: `1` = 983, `25` = 385. No status filter was applied.
- Candles: public `/openApi/swap/v3/quote/klines`, parameters `symbol`, `interval=1h|4h`, `startTime=2026-12-01T00:00:00.000Z`, `endTime=2026-12-15T06:47:41.972Z`, `limit=1000`; client-side half-open cutoff filter. Columns: `symbol,interval,time_ms,open,high,low,close,volume`.
- Unique symbol/interval requests: 2,638; retries: 221/235 BingX retries recovered; 14 retry requests remained errors. See `market/requests.jsonl.gz` for final per-request status and `market/attempts.jsonl.gz` for request attempts. Failed/empty requests are retained in `market/errors.csv.gz` and the combined root `errors.csv.gz`.
- Exported candle rows: 1h **306,855**, 4h **77,266**.

### Movers

`market/movers.csv.gz` contains 351 symbols. Movers were computed from 1h candles to preserve low-before-high ordering: for each symbol, take the maximum high in the window and the minimum low from earlier candles, then `rise_pct = 100 × (high / low − 1)`. Keep symbols with `rise_pct >= 30`. The file columns are `symbol,low,low_time,high,high_time,rise_pct`; `market/counts.jsonl.gz` contains per-symbol candle row counts and contract status. BingX retries recovered 221 requests and added 32 movers to the original candidate list; the final mover set is used for CoinGlass and production-log coverage.

## CoinGlass aggregated data

Authenticated v4 requests use `symbol` (base ticker or mapped alias), `interval`, `limit=4500`, and `exchange_list` where supported. The response rows were filtered locally to `[2026-11-01T00:00:00Z, 2026-12-15T06:47:41.972Z)`; each exported row preserves response fields and adds `_bingx_symbol`, `_coinglass_symbol`, `_endpoint`, `_interval`, and `_time_ms`. Volume rows also add `derived_aggregated_volume_usd = aggregated_buy_volume_usd + aggregated_sell_volume_usd`; raw buy/sell values remain unchanged.

| File | Endpoint | Interval | Rows |
| --- | --- | --- | ---: |
| `coinglass/futures_volume_1h.jsonl.gz` | `/api/futures/aggregated-taker-buy-sell-volume/history` | 1h | 370,987 |
| `coinglass/spot_volume_1h.jsonl.gz` | `/api/spot/aggregated-taker-buy-sell-volume/history` | 1h | 285,947 |
| `coinglass/futures_volume_4h.jsonl.gz` | `/api/futures/aggregated-taker-buy-sell-volume/history` | 4h | 92,834 |
| `coinglass/spot_volume_4h.jsonl.gz` | `/api/spot/aggregated-taker-buy-sell-volume/history` | 4h | 71,554 |
| `coinglass/open_interest_1h.jsonl.gz` | `/api/futures/open-interest/aggregated-history` | 1h | 351,942 |
| `coinglass/liquidations_1h.jsonl.gz` | `/api/futures/liquidation/aggregated-history` | 1h | 301,892 |

The six requests were issued for each of 351 final movers (2,106 unique symbol/endpoint/interval tasks). `coinglass/exchanges.jsonl.gz` has the exact supported exchange lists used: 28 futures and 10 spot exchanges. Exchange lists are used for volume/taker and liquidation endpoints; OI uses its aggregated endpoint without an exchange list. Ticker mappings: `MIRANETWORK → MIRA`, `OPENEDEN → EDEN`, `USELES → USELESS`, `SPACECOIN → SPACE`, `GENSYN → AIGENSYN`, `FIGHTID → FIGHT`. Full per-symbol/per-metric row counts are in `coinglass/counts.jsonl.gz`; request stats are in `coinglass/requests.jsonl.gz` and `coinglass/attempts.jsonl.gz`.

## Production logs

`logs/production_symbol_mentions.jsonl.gz` stores each exact raw log line with its `messageQuery` symbol. `logs/production_symbol_pages.jsonl.gz` preserves the raw paginated responses/cursors. Queries used `getDeploymentLogs` with literal `messageQuery=<full symbol>`, `startTime=2026-12-08T06:00:00.000Z`, `endTime=2026-12-15T06:47:41.972Z`. Coverage: 351 symbols, 3,124 pages, 143,759 raw lines; truncated pages: 0. There are 33 symbol queries with no matching lines. Query-level counts are in `logs/queries.jsonl.gz`.

## Errors and missing data

`errors.csv.gz` contains every observed failed/empty/no-in-window API result, with required columns `source,symbol,code,message`. It also retains failed attempts later recovered by retry. Source-specific copies are `market/errors.csv.gz` and `coinglass/errors.csv.gz`.

| Source | Code | Rows |
| --- | --- | ---: |
| `bingx_kline_1h` | `100410` | 40 |
| `bingx_kline_1h` | `109415` | 310 |
| `bingx_kline_1h` | `109429` | 157 |
| `bingx_kline_1h` | `EMPTY_DATA` | 1 |
| `bingx_kline_4h` | `100410` | 29 |
| `bingx_kline_4h` | `109415` | 326 |
| `bingx_kline_4h` | `109429` | 157 |
| `bingx_kline_4h` | `EMPTY_DATA` | 1 |
| `coinglass` | `NO_ROWS_IN_WINDOW` | 2 |
| `coinglass_futures_volume_1h` | `429` | 15 |
| `coinglass_futures_volume_1h` | `EMPTY_DATA` | 2 |
| `coinglass_futures_volume_4h` | `429` | 14 |
| `coinglass_futures_volume_4h` | `EMPTY_DATA` | 2 |
| `coinglass_liquidations_1h` | `429` | 14 |
| `coinglass_liquidations_1h` | `EMPTY_DATA` | 67 |
| `coinglass_open_interest_1h` | `429` | 14 |
| `coinglass_open_interest_1h` | `EMPTY_DATA` | 6 |
| `coinglass_spot_volume_1h` | `429` | 14 |
| `coinglass_spot_volume_1h` | `EMPTY_DATA` | 82 |
| `coinglass_spot_volume_4h` | `429` | 15 |
| `coinglass_spot_volume_4h` | `EMPTY_DATA` | 82 |

## Files, row counts and SHA-256 prefixes

CSV counts exclude the header; JSONL counts are non-empty records. SHA values are the first 12 characters of SHA-256 over each compressed file. `README.md` is omitted from its own checksum table; its SHA-256 prefix is included in the delivery message.

| File | Rows | SHA-256 (12) |
| --- | ---: | --- |
| `coinglass/attempts.jsonl.gz` | 2,192 | `959842ae038f` |
| `coinglass/counts.jsonl.gz` | 2,106 | `150839e97d28` |
| `coinglass/errors.csv.gz` | 329 | `2d8c844f204a` |
| `coinglass/exchanges.jsonl.gz` | 1 | `69fea030a58d` |
| `coinglass/futures_volume_1h.jsonl.gz` | 370,987 | `c5102d67bb44` |
| `coinglass/futures_volume_4h.jsonl.gz` | 92,834 | `650ce03b6fb4` |
| `coinglass/liquidations_1h.jsonl.gz` | 301,892 | `9a587ca51dfd` |
| `coinglass/open_interest_1h.jsonl.gz` | 351,942 | `a70666e8cbd3` |
| `coinglass/requests.jsonl.gz` | 2,106 | `04f3dc35c03f` |
| `coinglass/spot_volume_1h.jsonl.gz` | 285,947 | `b660a5b27aa8` |
| `coinglass/spot_volume_4h.jsonl.gz` | 71,554 | `082c0e51bc32` |
| `db/counts.jsonl.gz` | 1,767 | `4c22da987225` |
| `db/missed_mover_prescan_snapshots.jsonl.gz` | 0 | `acfa09db17fc` |
| `db/missed_movers.jsonl.gz` | 0 | `e86f6fafa29e` |
| `db/missed_movers_prices.jsonl.gz` | 0 | `308c055ecafa` |
| `db/missed_signals_log.jsonl.gz` | 1,073 | `f5ad87236702` |
| `db/pattern_decision_snapshots.jsonl.gz` | 52,868 | `1a437aa94547` |
| `db/scan_reject_log.jsonl.gz` | 108,199 | `0f1ada9fd0b1` |
| `db/signal_trajectory_log.jsonl.gz` | 106 | `5ad9199a68e8` |
| `db/stealth_abneon_shadow_candidates.jsonl.gz` | 1,956 | `3b5234b7e246` |
| `db/stealth_breakout_decision_metrics.jsonl.gz` | 0 | `a10c61fe6f0f` |
| `db/tracked_signals.jsonl.gz` | 22 | `2a2bb5f852c6` |
| `errors.csv.gz` | 1,350 | `bf6d64cdcfd4` |
| `logs/production_symbol_mentions.jsonl.gz` | 143,759 | `c692dab7a225` |
| `logs/production_symbol_pages.jsonl.gz` | 3,124 | `92f2128328a7` |
| `logs/queries.jsonl.gz` | 351 | `415e25e92886` |
| `manifest.jsonl.gz` | 1 | `a7c66b1c3a58` |
| `market/attempts.jsonl.gz` | 2,873 | `d7f230b0fcf9` |
| `market/bingx_1h.csv.gz` | 306,855 | `d9ae706a954d` |
| `market/bingx_4h.csv.gz` | 77,266 | `9c65fbc70bac` |
| `market/contracts_response.jsonl.gz` | 1 | `fb80a7768335` |
| `market/counts.jsonl.gz` | 2,638 | `e7a70c0abdef` |
| `market/errors.csv.gz` | 1,021 | `f20f17b01425` |
| `market/movers.csv.gz` | 351 | `910f5a651b08` |
| `market/requests.jsonl.gz` | 2,638 | `33e7d0f5c05e` |
