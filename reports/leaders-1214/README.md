# leaders-1214 production export

Symbols: `TWO-USDT, FLOAT-USDT, ETCHY-USDT, O-USDT, MIRANETWORK-USDT, AIA-USDT, OPENEDEN-USDT, TAIKO-USDT, NESA-USDT, ICNT-USDT, BR-USDT, AGT-USDT`. Database/log window starts **2026-12-13 12:00 UTC**; market-candle and CoinGlass history starts **2026-11-01 00:00 UTC**. Source cutoffs are recorded per provider in `manifest.json.gz`. Production DB was queried with read-only `SELECT`; no code or database schema/data was modified.

## Source symbol status

BingX `/openApi/swap/v2/quote/contracts` returned 11 of 12 requested contracts. `NESA-USDT` was absent and its klines requests returned code `109425` (`not exist`). `O-USDT` was listed with `status=1` but `apiStateOpen=false` and `apiStateClose=false`. `MIRANETWORK-USDT` maps to CoinGlass `MIRA`; `OPENEDEN-USDT` maps to CoinGlass `EDEN`. Other CoinGlass base tickers are identical to the bot symbol without `-USDT`. Full contract response excerpt and mappings: `market/bingx_contracts.json.gz`, `manifest.json.gz`.

## Production database rows

Each `.jsonl.gz` file contains one compact raw `row_to_json(t)::text` object per row, with all columns of that table.

| File | Rows |
| --- | --- |
| db/tracked_signals.jsonl.gz | 1 |
| db/scan_reject_log.jsonl.gz | 1,090 |
| db/pattern_decision_snapshots.jsonl.gz | 305 |
| db/stealth_abneon_shadow_candidates.jsonl.gz | 27 |

`db/counts.json.gz` has per-symbol and per-pattern counts. `scan_reject_log` and `pattern_decision_snapshots` include all patterns, with no pattern allowlist. `stealth_abneon_shadow_candidates` includes every matching candidate whose created/updated/armed/trigger time intersects the export window.

### Pattern counts

Raw pattern labels returned by the production rows:

| Table | Pattern key | Rows |
|---|---|---:|
| `scan_reject_log` | `gate` | 357 |
| `scan_reject_log` | `liquidation_cascade` | 449 |
| `scan_reject_log` | `neon_support_bounce` | 246 |
| `scan_reject_log` | `stealth_breakout` | 38 |
| `pattern_decision_snapshots` | `gate` | 84 |
| `pattern_decision_snapshots` | `impulse_buy` | 32 |
| `pattern_decision_snapshots` | `liquidation_cascade` | 33 |
| `pattern_decision_snapshots` | `neon_support_bounce` | 62 |
| `pattern_decision_snapshots` | `stealth_breakout` | 94 |
| `stealth_abneon_shadow_candidates` | `abneon_support_bounce` | 13 |
| `stealth_abneon_shadow_candidates` | `neon_level_4h_breakout` | 3 |
| `stealth_abneon_shadow_candidates` | `order_block_support_bounce` | 11 |


SQL used (parameterized production `executeSql`, `symbols` bound as text array):

```sql
-- tracked_signals (timestamp without time zone is UTC as stored by the app)
SELECT * FROM tracked_signals
WHERE symbol = ANY($1::text[])
  AND detected_at >= TIMESTAMP '2026-12-13 12:00:00'
  AND detected_at < TIMESTAMP '2026-12-14 18:36:28.738'
ORDER BY id;

SELECT * FROM scan_reject_log
WHERE symbol = ANY($1::text[])
  AND cycle_at >= TIMESTAMPTZ '2026-12-13 12:00:00+00'
  AND cycle_at < TIMESTAMPTZ '2026-12-14 18:36:28.738+00'
ORDER BY id;

SELECT * FROM pattern_decision_snapshots
WHERE symbol = ANY($1::text[])
  AND decision_at >= TIMESTAMPTZ '2026-12-13 12:00:00+00'
  AND decision_at < TIMESTAMPTZ '2026-12-14 18:36:28.738+00'
ORDER BY id;

SELECT * FROM stealth_abneon_shadow_candidates
WHERE symbol = ANY($1::text[])
  AND ((created_at >= TIMESTAMPTZ '2026-12-13 12:00:00+00' AND created_at < TIMESTAMPTZ '2026-12-14 18:36:28.738+00')
    OR (updated_at >= TIMESTAMPTZ '2026-12-13 12:00:00+00' AND updated_at < TIMESTAMPTZ '2026-12-14 18:36:28.738+00')
    OR (armed_at >= TIMESTAMPTZ '2026-12-13 12:00:00+00' AND armed_at < TIMESTAMPTZ '2026-12-14 18:36:28.738+00')
    OR (trigger_candle_at >= TIMESTAMPTZ '2026-12-13 12:00:00+00' AND trigger_candle_at < TIMESTAMPTZ '2026-12-14 18:36:28.738+00'))
ORDER BY id;
```

## Production scan-list log evidence

`logs/production_symbol_mentions.jsonl.gz` stores the raw deployment-log pages returned by literal `messageQuery=<symbol>` searches, newest first. Window: `2026-12-13T12:00:00Z ≤ time < 2026-12-14T18:35:31.516Z`. `logs/scan_list_log_evidence.jsonl.gz` indexes direct evidence for normal symbol-loop timing (`slowest` only), pre-screen `top5`, watchlist, supplemental, analysis-blocked, and excluded messages. Counts:

| Symbol | Matching log entries | Normal loop slowest evidence | Pre-screen top5 evidence | Watchlist evidence | Supplemental evidence | Analysis-blocked evidence | Excluded-policy evidence |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| TWO-USDT | 4 | 0 | 0 | 0 | 0 | 0 | 0 |
| FLOAT-USDT | 5 | 0 | 0 | 0 | 0 | 0 | 0 |
| ETCHY-USDT | 7 | 1 | 0 | 0 | 0 | 0 | 0 |
| O-USDT | 819 | 0 | 16 | 0 | 0 | 0 | 0 |
| MIRANETWORK-USDT | 98 | 1 | 7 | 0 | 0 | 0 | 0 |
| AIA-USDT | 296 | 3 | 9 | 0 | 0 | 0 | 0 |
| OPENEDEN-USDT | 227 | 1 | 48 | 0 | 0 | 0 | 0 |
| TAIKO-USDT | 173 | 7 | 37 | 62 | 0 | 0 | 0 |
| NESA-USDT | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| ICNT-USDT | 217 | 8 | 27 | 0 | 0 | 0 | 0 |
| BR-USDT | 27 | 1 | 0 | 0 | 0 | 0 | 0 |
| AGT-USDT | 112 | 0 | 0 | 0 | 0 | 0 | 0 |

The production log's `Pre-screened tokens for deep scan` message does not include the complete normal scan list; `Symbol loop timing` only lists the slowest symbols. A missing direct symbol mention therefore remains `no matching log evidence`, not proof of exclusion. No matching symbol-specific `analysis_blocked_symbol` or excluded-policy log message was recorded in the returned pages. Raw pages are retained so every membership claim can be checked against the source lines.

## BingX futures candles

Endpoint: public `/openApi/swap/v3/quote/klines`, `symbol`, `interval=1h|4h`, `startTime=2026-11-01T00:00:00Z`, `endTime=2026-12-14T18:37:30.681Z`, `limit=1000`; pages moved backward by the oldest returned candle time. Files have columns `symbol,interval,time_ms,open,high,low,close,volume`.

| Interval | Symbol | Rows |
| --- | --- | --- |
| market/bingx_1h.csv.gz | TWO-USDT | 87 |
| market/bingx_1h.csv.gz | FLOAT-USDT | 995 |
| market/bingx_1h.csv.gz | ETCHY-USDT | 87 |
| market/bingx_1h.csv.gz | O-USDT | 1,051 |
| market/bingx_1h.csv.gz | MIRANETWORK-USDT | 1,051 |
| market/bingx_1h.csv.gz | AIA-USDT | 1,051 |
| market/bingx_1h.csv.gz | OPENEDEN-USDT | 1,051 |
| market/bingx_1h.csv.gz | TAIKO-USDT | 1,051 |
| market/bingx_1h.csv.gz | NESA-USDT | 0 |
| market/bingx_1h.csv.gz | ICNT-USDT | 1,051 |
| market/bingx_1h.csv.gz | BR-USDT | 1,051 |
| market/bingx_1h.csv.gz | AGT-USDT | 1,051 |
| market/bingx_4h.csv.gz | TWO-USDT | 22 |
| market/bingx_4h.csv.gz | FLOAT-USDT | 249 |
| market/bingx_4h.csv.gz | ETCHY-USDT | 22 |
| market/bingx_4h.csv.gz | O-USDT | 263 |
| market/bingx_4h.csv.gz | MIRANETWORK-USDT | 263 |
| market/bingx_4h.csv.gz | AIA-USDT | 263 |
| market/bingx_4h.csv.gz | OPENEDEN-USDT | 263 |
| market/bingx_4h.csv.gz | TAIKO-USDT | 263 |
| market/bingx_4h.csv.gz | NESA-USDT | 0 |
| market/bingx_4h.csv.gz | ICNT-USDT | 263 |
| market/bingx_4h.csv.gz | BR-USDT | 263 |
| market/bingx_4h.csv.gz | AGT-USDT | 263 |

## CoinGlass aggregates

Authenticated CoinGlass v4 requests used the existing configured credential only in request headers; the credential value is not stored in this export. CoinGlass symbols: `MIRANETWORK-USDT=MIRA`, `OPENEDEN-USDT=EDEN`; other symbols map to their base ticker. The exchange lists in `manifest.json.gz` are the all-supported futures and spot sets recorded by the same-day `missed-1214` export. Raw values are in `coinglass/coinglass_4h_oi30m.jsonl.gz` with `payload` unchanged. `coinglass/request_stats.json.gz` records all 36 requests, parameters, response codes and exported row counts.

- OI: `/api/futures/open-interest/aggregated-history`, `interval=30m`, `limit=2200`; output filtered to the requested time window.
- Futures 4h volume: `/api/futures/aggregated-taker-buy-sell-volume/history`, `interval=4h`, `start_time`, `end_time`, `limit=300`, full futures `exchange_list`.
- Spot 4h volume: `/api/spot/aggregated-taker-buy-sell-volume/history`, `interval=4h`, `start_time`, `end_time`, `limit=300`, full spot `exchange_list`.

| Symbol | Metric | Rows |
| --- | --- | --- |
| TWO-USDT | oi_30m | 206 |
| TWO-USDT | futures_volume_4h | 263 |
| TWO-USDT | spot_volume_4h | 0 |
| FLOAT-USDT | oi_30m | 1,981 |
| FLOAT-USDT | futures_volume_4h | 263 |
| FLOAT-USDT | spot_volume_4h | 0 |
| ETCHY-USDT | oi_30m | 174 |
| ETCHY-USDT | futures_volume_4h | 263 |
| ETCHY-USDT | spot_volume_4h | 0 |
| O-USDT | oi_30m | 2,094 |
| O-USDT | futures_volume_4h | 263 |
| O-USDT | spot_volume_4h | 263 |
| MIRANETWORK-USDT | oi_30m | 2,094 |
| MIRANETWORK-USDT | futures_volume_4h | 263 |
| MIRANETWORK-USDT | spot_volume_4h | 263 |
| AIA-USDT | oi_30m | 2,094 |
| AIA-USDT | futures_volume_4h | 263 |
| AIA-USDT | spot_volume_4h | 263 |
| OPENEDEN-USDT | oi_30m | 2,094 |
| OPENEDEN-USDT | futures_volume_4h | 263 |
| OPENEDEN-USDT | spot_volume_4h | 263 |
| TAIKO-USDT | oi_30m | 2,094 |
| TAIKO-USDT | futures_volume_4h | 263 |
| TAIKO-USDT | spot_volume_4h | 263 |
| NESA-USDT | oi_30m | 2,094 |
| NESA-USDT | futures_volume_4h | 263 |
| NESA-USDT | spot_volume_4h | 0 |
| ICNT-USDT | oi_30m | 2,094 |
| ICNT-USDT | futures_volume_4h | 263 |
| ICNT-USDT | spot_volume_4h | 263 |
| BR-USDT | oi_30m | 2,094 |
| BR-USDT | futures_volume_4h | 263 |
| BR-USDT | spot_volume_4h | 263 |
| AGT-USDT | oi_30m | 2,094 |
| AGT-USDT | futures_volume_4h | 263 |
| AGT-USDT | spot_volume_4h | 263 |

Empty API responses and BingX symbol errors are in `errors.csv.gz`; no missing values were filled from another source. `NESA-USDT` has CoinGlass data but no matching BingX contract or klines.

## Files

- `db/*.jsonl.gz` — full raw production rows.
- `logs/*.jsonl.gz` — raw production logs and scan-list evidence index.
- `market/*.csv.gz`, `market/bingx_contracts.json.gz` — candles and contract status.
- `coinglass/coinglass_4h_oi30m.jsonl.gz` — raw futures/spot volume and OI rows.
- `coinglass/request_stats.json.gz`, `coinglass/errors.csv.gz`, `errors.csv.gz` — API metadata and unresolved empty/error responses.
- `db/counts.json.gz`, `manifest.json.gz` — exact counts, cutoffs, ticker mapping and exchange lists.
