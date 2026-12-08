# IB 1h history export

- Start UTC: 2026-12-08T13:11:57.009Z
- Finish UTC: 2026-12-08T15:16:37.448Z
- Closed-candle cutoff (exclusive): 2026-12-08T13:00:00.000Z
- Requested symbols: 929 (unique USDT perpetual tickers from `getFutureTickers` plus `BTC-USDT`)
- Symbols completed: 929
- Requests issued: 5575; 429 retries: 0
- Rate policy: one request start per second maximum across BingX and the production CoinGlass-history endpoint; after HTTP/API 429, wait 90 seconds and retry.
- Production database was not queried. Bot code and schema were not changed. No secret values are included.

## Requests

- Tickers (same public endpoint used by `getFutureTickers`): `GET https://open-api.bingx.com/openApi/swap/v2/quote/ticker`; retain symbols matching `[A-Z0-9]+-USDT`, then include `BTC-USDT`.
- Block-list flag: called the current `isAnalysisBlockedSymbol(symbol)` implementation from `artifacts/api-server/src/lib/excluded-signal-symbols.ts`.
- BingX candles: `GET https://open-api.bingx.com/openApi/swap/v3/quote/klines?symbol=SYMBOL&interval=1h&limit=1440&startTime=PAGE_START_MS&endTime=PAGE_END_MS`; time windows are at most 1000 hours because live responses returned 1000 rows per request, preventing gaps; pages cover `2026-06-01T00:00:00.000Z` through cutoff, with duplicate `time_ms` removed.
- CoinGlass: production `GET https://crypto-alt-bullet.replit.app/api/admin/cg-volume-history?symbol=SYMBOL&interval=1h&limit=4500`; header `X-Admin-Token` used from environment and never saved or printed.
- Timestamps are milliseconds. Candle rows with `time_ms >= cutoff` were excluded. Empty/missing source data is recorded in `errors.csv`, not replaced with zeroes.

## Files

| File | Data rows | First UTC | Last UTC | Size |
|---|---:|---|---|---:|
| `bingx_1h_part1.csv.gz` | 636405 | 2026-06-01T00:00:00.000Z | 2026-12-08T12:00:00.000Z | 11234846 bytes |
| `bingx_1h_part2.csv.gz` | 642077 | 2026-06-01T00:00:00.000Z | 2026-12-08T12:00:00.000Z | 11391198 bytes |
| `bingx_1h_part3.csv.gz` | 603144 | 2026-06-01T00:00:00.000Z | 2026-12-08T12:00:00.000Z | 10940080 bytes |
| `bingx_1h_part4.csv.gz` | 623427 | 2026-06-01T00:00:00.000Z | 2026-12-08T12:00:00.000Z | 10876004 bytes |
| `bingx_1h_part5.csv.gz` | 634450 | 2026-06-01T00:00:00.000Z | 2026-12-08T12:00:00.000Z | 11342656 bytes |
| `bingx_1h_part6.csv.gz` | 158243 | 2026-06-01T00:00:00.000Z | 2026-12-08T12:00:00.000Z | 2855422 bytes |
| `coinglass_1h_part1.csv.gz` | 793700 | 2026-06-04T02:00:00.000Z | 2026-12-08T12:00:00.000Z | 12418028 bytes |
| `coinglass_1h_part2.csv.gz` | 808766 | 2026-06-04T02:00:00.000Z | 2026-12-08T12:00:00.000Z | 12193070 bytes |
| `coinglass_1h_part3.csv.gz` | 810088 | 2026-06-04T02:00:00.000Z | 2026-12-08T12:00:00.000Z | 12291291 bytes |
| `coinglass_1h_part4.csv.gz` | 866218 | 2026-06-04T02:00:00.000Z | 2026-12-08T12:00:00.000Z | 7727623 bytes |
| `coinglass_1h_part5.csv.gz` | 955755 | 2026-06-04T03:00:00.000Z | 2026-12-08T12:00:00.000Z | 3165957 bytes |
| `coinglass_1h_part6.csv.gz` | 847177 | 2026-06-04T03:00:00.000Z | 2026-12-08T12:00:00.000Z | 9730441 bytes |
| `coinglass_1h_part7.csv.gz` | 795729 | 2026-06-04T03:00:00.000Z | 2026-12-08T12:00:00.000Z | 12534750 bytes |
| `coinglass_1h_part8.csv.gz` | 429259 | 2026-06-04T04:00:00.000Z | 2026-12-08T12:00:00.000Z | 6751359 bytes |
| `symbols.csv` | 929 | — | — | 17643 bytes |
| `errors.csv` | 1135 | — | — | 95519 bytes |

## Row definitions

- `symbols.csv`: `symbol,is_analysis_blocked`.
- `bingx_1h_partN.csv.gz`: `symbol,time_ms,open,high,low,close,volume`.
- `coinglass_1h_partN.csv.gz`: `symbol,market,time_ms,buy,sell`; `market` is `futures` or `spot`.
- `errors.csv`: `symbol,source,reason`.
