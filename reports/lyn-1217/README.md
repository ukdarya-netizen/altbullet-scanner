# LYN-USDT production and market export

- Window: **2026-11-28 00:00:00 UTC (inclusive) – 2026-12-10 00:00:00 UTC (exclusive)**.
- Branch: `lyn-1217`, based on `cab-sync-fixes` at [`c09c0a67e2e52db5ad224374a25103fea46b58b8`](https://github.com/ukdarya-netizen/altbullet-scanner/commit/c09c0a67e2e52db5ad224374a25103fea46b58b8).
- Export data commit: [`f7e8ad13b1739a33aee0c91dbdd30d9286775ac2`](https://github.com/ukdarya-netizen/altbullet-scanner/commit/f7e8ad13b1739a33aee0c91dbdd30d9286775ac2). It contains the 18 compressed data files listed below.
- Data are JSON Lines compressed with gzip. CoinGlass request bodies are retained verbatim; the `CG-API-KEY` request-header value is redacted in the request metadata.
- No application code or schema was changed. Production database access was read-only. Tests were not run.

## Production database

Read using the production read-only SQL reader. `pattern_decision_snapshots.source` and `pattern_key` were not filtered, so the export includes all patterns and sources in the window. There were **0** rows whose `pattern_key` or `source` equals `lc_capitulation`; all 260 snapshot rows remain included. Snapshot counts by pattern: `bullish_accumulation` 12, `gate` 20, `impulse_buy` 51, `liquidation_cascade` 52, `neon_support_bounce` 68, `stealth_breakout` 57. Source counts: `ib_vsa_seq` 8, `liq_cascade_candidate_capture` 3, `liq_cascade_detector` 27, `liq_cascade_fire_reject` 3, `scanner_sym_reject` 195, `stealth_v2` 24.

The following `COUNT(*)` query was run after exporting and matched the exported JSONL row count for each table:

```sql
SELECT 'pattern_decision_snapshots' AS table_name, COUNT(*)::text AS row_count
FROM pattern_decision_snapshots
WHERE symbol='LYN-USDT'
  AND decision_at >= TIMESTAMPTZ '2026-11-28 00:00:00+00'
  AND decision_at <  TIMESTAMPTZ '2026-12-10 00:00:00+00'
UNION ALL
SELECT 'scan_reject_log', COUNT(*)::text FROM scan_reject_log
WHERE symbol='LYN-USDT'
  AND cycle_at >= TIMESTAMPTZ '2026-11-28 00:00:00+00'
  AND cycle_at <  TIMESTAMPTZ '2026-12-10 00:00:00+00'
UNION ALL
SELECT 'signals', COUNT(*)::text FROM signals
WHERE symbol='LYN-USDT'
  AND detected_at >= TIMESTAMP '2026-11-28 00:00:00'
  AND detected_at <  TIMESTAMP '2026-12-10 00:00:00'
UNION ALL
SELECT 'tracked_signals', COUNT(*)::text FROM tracked_signals
WHERE symbol='LYN-USDT'
  AND detected_at >= TIMESTAMP '2026-11-28 00:00:00'
  AND detected_at <  TIMESTAMP '2026-12-10 00:00:00'
UNION ALL
SELECT 'stealth_abneon_shadow_candidates', COUNT(*)::text
FROM stealth_abneon_shadow_candidates
WHERE symbol='LYN-USDT'
  AND ((created_at >= TIMESTAMPTZ '2026-11-28 00:00:00+00' AND created_at < TIMESTAMPTZ '2026-12-10 00:00:00+00')
    OR (armed_at >= TIMESTAMPTZ '2026-11-28 00:00:00+00' AND armed_at < TIMESTAMPTZ '2026-12-10 00:00:00+00')
    OR (trigger_candle_at >= TIMESTAMPTZ '2026-11-28 00:00:00+00' AND trigger_candle_at < TIMESTAMPTZ '2026-12-10 00:00:00+00')
    OR (updated_at >= TIMESTAMPTZ '2026-11-28 00:00:00+00' AND updated_at < TIMESTAMPTZ '2026-12-10 00:00:00+00'))
UNION ALL
SELECT 'stealth_abneon_shadow_evaluations', COUNT(*)::text
FROM stealth_abneon_shadow_evaluations
WHERE symbol='LYN-USDT'
  AND observed_at >= TIMESTAMPTZ '2026-11-28 00:00:00+00'
  AND observed_at <  TIMESTAMPTZ '2026-12-10 00:00:00+00'
ORDER BY table_name;
```

The ID-selection SQL used the same `WHERE` clauses above and `ORDER BY id`; for example:

```sql
SELECT id FROM pattern_decision_snapshots
WHERE symbol='LYN-USDT'
  AND decision_at >= TIMESTAMPTZ '2026-11-28 00:00:00+00'
  AND decision_at <  TIMESTAMPTZ '2026-12-10 00:00:00+00'
ORDER BY id;
```

For each table, all columns were fetched in bounded primary-key batches using:

```sql
SELECT row_to_json(t)::text AS payload
FROM <table_name> AS t
WHERE t.id IN (<IDs selected by that table's filter>)
ORDER BY t.id;
```

`signals.detected_at` and `tracked_signals.detected_at` are `timestamp without time zone`; their bounds above are UTC-naive timestamps. Candidate rows were included when any of `created_at`, `armed_at`, `trigger_candle_at`, or `updated_at` fell in the window.

| Table | `COUNT(*)` | Export rows | First point (UTC) | Last point (UTC) |
|---|---:|---:|---|---|
| `pattern_decision_snapshots` | 260 | 260 | 2026-11-28 00:00:38.519 | 2026-12-09 20:02:04.477 |
| `scan_reject_log` | 0 | 0 | — | — |
| `signals` | 0 | 0 | — | — |
| `tracked_signals` | 0 | 0 | — | — |
| `stealth_abneon_shadow_candidates` | 11 | 11 | 2026-11-30 04:00:00 | 2026-12-08 00:18:42.515557 |
| `stealth_abneon_shadow_evaluations` | 229 | 229 | 2026-11-30 04:03:14.526 | 2026-12-08 18:19:23.000325 |

## Production logs

Deployment state was a live public VM deployment with a successful build. Queried using `getDeploymentLogs` for `[2026-11-28T00:00:00Z, 2026-12-10T00:00:00Z)`; each term was a separate **case-insensitive substring** query, not a regular expression:

| `messageQuery` | Returned entries |
|---|---:|
| `LYN` | 1,256 |
| `LC capitulation` | 0 |
| `lc_cap` | 0 |
| `IB pump` | 0 |

The `LYN` query used `pageSize=10` over 126 pages. Its returned timestamps span **2026-11-28 03:42:02.196 UTC – 2026-12-09 23:37:11.371 UTC**. The provider marked 36 page responses as truncated; those ranges were re-read as 360 single-entry pages with cursor boundaries matching the original ranges. **55 of those single-entry responses were still marked truncated by the provider**, so those log messages may be incomplete in the available deployment-log response. This limitation is preserved in the raw files, not silently presented as complete.

- `production_logs_raw.jsonl.gz`: raw query pages and responses, including empty-term responses and provider truncation flags.
- `production_logs_truncated_rechecks_raw.jsonl.gz`: single-entry re-reads for the 36 flagged page ranges.

## Market data

Window-filtered point counts below are deduplicated by candle timestamp. Each `.jsonl.gz` retains the raw API request metadata and complete response body returned by the provider.

| Series | Endpoint / interval | Points | First point (UTC) | Last point (UTC) | Result |
|---|---|---:|---|---|---|
| BingX klines | `/openApi/swap/v3/quote/klines`, 15m | 0 | — | — | Both requests returned code `109418`: `LYN-USDT is currently offline`. |
| BingX klines | `/openApi/swap/v3/quote/klines`, 1h | 0 | — | — | Initial response code `100410` (rate limit); after a 60-second wait, retry returned code `109418` (symbol offline). |
| BingX klines | `/openApi/swap/v3/quote/klines`, 4h | 0 | — | — | Code `109418`: symbol offline. |
| CoinGlass aggregated OI | `/api/futures/open-interest/aggregated-history`, 1h | 288 | 2026-11-28 00:00 | 2026-12-09 23:00 | HTTP 200, code `0`. |
| CoinGlass liquidations | `/api/futures/liquidation/aggregated-history`, 1h | 288 | 2026-11-28 00:00 | 2026-12-09 23:00 | HTTP 200, code `0`. |
| CoinGlass futures taker buy/sell | `/api/futures/aggregated-taker-buy-sell-volume/history`, 1h | 288 | 2026-11-28 00:00 | 2026-12-09 23:00 | HTTP 200, code `0`. |
| CoinGlass futures taker buy/sell | `/api/futures/aggregated-taker-buy-sell-volume/history`, 4h | 72 | 2026-11-28 00:00 | 2026-12-09 20:00 | HTTP 200, code `0`. |
| CoinGlass spot taker buy/sell | `/api/spot/aggregated-taker-buy-sell-volume/history`, 1h | 0 | — | — | HTTP 200, code `0`, empty `data`. |
| CoinGlass spot taker buy/sell | `/api/spot/aggregated-taker-buy-sell-volume/history`, 4h | 0 | — | — | HTTP 200, code `0`, empty `data`. |

BingX was also queried at `/openApi/swap/v2/quote/contracts?symbol=LYN-USDT`; it returned code `109418` (offline). The BingX 15m period was split into two six-day requests. CoinGlass used `symbol=LYN`, `start_time=1795824000000`, `end_time=1796860800000` (exclusive), `limit=500` for 1h and `limit=150` for 4h. Liquidation and futures taker queries used the project's configured full futures exchange list; spot taker used its configured full spot list. OI had no exchange filter. The lists were:

- Futures: `ApeX Omni,Aster,Binance,BingX,Bitfinex,Bitget,Bitunix,Bybit,CME,Coinbase,Crypto.com,Deribit,Drift,EdgeX,Extended,Gate,HTX,Hyperliquid,Kraken,KuCoin,LBank,Lighter,MEXC,OKX,Paradex,WhiteBIT,dYdX,tradeXYZ`
- Spot: `Binance,Bitfinex,Bitget,Bybit,Coinbase,Crypto.com,Gate,Kraken,OKX,Upbit`

## SHA-256 (first 12 hex characters)

| File | SHA-256 (12) |
|---|---|
| `db_pattern_decision_snapshots_raw.jsonl.gz` | `a3c2920aed32` |
| `db_scan_reject_log_raw.jsonl.gz` | `313eae45d8eb` |
| `db_signals_raw.jsonl.gz` | `40c47b279da8` |
| `db_tracked_signals_raw.jsonl.gz` | `f450395374fb` |
| `db_stealth_abneon_shadow_candidates_raw.jsonl.gz` | `18438f92ec7d` |
| `db_stealth_abneon_shadow_evaluations_raw.jsonl.gz` | `ceec2e74337c` |
| `production_logs_raw.jsonl.gz` | `a76cb3f34cdc` |
| `production_logs_truncated_rechecks_raw.jsonl.gz` | `2429be3df957` |
| `market/bingx_contract_info_raw.jsonl.gz` | `5e5818c083f2` |
| `market/bingx_klines_15m_raw.jsonl.gz` | `96221c0e68fe` |
| `market/bingx_klines_1h_raw.jsonl.gz` | `5ee29467ad2b` |
| `market/bingx_klines_4h_raw.jsonl.gz` | `1c4bf0d3cfd9` |
| `market/coinglass_futures_taker_1h_raw.jsonl.gz` | `9fe8a09b78a9` |
| `market/coinglass_futures_taker_4h_raw.jsonl.gz` | `8efd97d60057` |
| `market/coinglass_liquidations_1h_raw.jsonl.gz` | `a06ea24056f2` |
| `market/coinglass_oi_1h_raw.jsonl.gz` | `d15407c1a9a7` |
| `market/coinglass_spot_taker_1h_raw.jsonl.gz` | `53a1c89acfdd` |
| `market/coinglass_spot_taker_4h_raw.jsonl.gz` | `ef28898d3755` |
