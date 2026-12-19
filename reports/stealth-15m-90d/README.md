# Stealth market history — 15m — 2026-09-18 through 2026-12-18 UTC

Generated: 2026-12-18T18:14:30.449Z

Coverage uses the half-open UTC interval `[2026-09-18T00:00:00Z, 2026-12-19T00:00:00Z)`, which includes all of 18.12 when available. The last expected candle starts at `2026-12-18T23:45:00Z`.

Collection checkpoint: the saved collection had reached `ERA-USDT`; collection resumed from `ESP-USDT` and is now complete.

## Universe

- Source: `getFutureTickers()` in `artifacts/api-server/src/lib/bingx.ts`, called by the scan cycle in `artifacts/api-server/src/lib/scanner.ts`.
- The saved BingX ticker response was filtered using `isAnalysisBlockedSymbol` from `excluded-signal-symbols.ts` and `isCryptoFuture` in `scanner.ts` (USDT quote, excluding blocked/USD/stock-index contract families).
- Scanner source revision: `cab-sync-fixes@1330f367d98d3e3d5268139b1c967eaf38526cf1`.
- Eligible symbols at snapshot time: **537** unique BingX USDT futures pairs. `universe.jsonl.gz` stores the raw ticker response, filters, and resulting symbol list.
- CoinGlass supported exchanges: futures **28** (live_supported_exchange_pairs); spot **11** (live_supported_exchange_pairs).
- CoinGecko IDs resolved for **498** symbols; **39** have no ID. Ambiguous symbols use the highest current market cap, matching the resolver in `whale_watch_v2.ts`.

## Data sources and collection rules

| Dataset | Source |
| --- | --- |
| Price OHLC | CoinGlass futures price history for BingX, interval `15m` |
| Futures takers | CoinGlass aggregated futures taker buy/sell history across the supported futures exchange list |
| Spot takers | CoinGlass aggregated spot taker buy/sell history across the supported spot exchange list |
| Open interest | CoinGlass aggregated OI history, `unit=usd` |
| Liquidations | CoinGlass aggregated history, long and short USD |
| Funding | CoinGlass OI-weighted funding-rate OHLC history |
| Circulating market cap and price | CoinGecko `market_caps` and `prices` arrays by ID; four UTC samples: 2026-09-18, 2026-10-18, 2026-11-18, 2026-12-18 |

CoinGlass `api-key-max-limit` observed: **300** credits/minute; local collector ceiling history: **150** requests/minute (each ceiling is no more than half of the observed limit). The collector is sequential and lowers its ceiling to leave capacity for live traffic. HTTP/API 429 responses are retained and retried after the provider's retry delay. Raw request/response records are compressed by symbol; API-key headers are replaced by `[REDACTED]`.

## Per-symbol files and actual coverage

`points` counts observations in successful final responses. `duplicates` counts repeated timestamps across successful response pages; 429 retries are not counted as duplicate data points.

| Symbol | Dataset | First UTC | Last UTC | Points | Empty responses | Duplicate timestamps | API errors | File |
| --- | --- | --- | --- | ---: | ---: | ---: | ---: | --- |
| 0G-USDT | price_ohlc_bingx | 2026-09-18T00:00:00.000Z | 2026-12-18T05:30:00.000Z | 8759 | 0 | 0 | 0 | `0G-USDT.jsonl.gz` |
| 0G-USDT | futures_taker_buy_sell | 2026-09-19T05:45:00.000Z | 2026-12-18T05:30:00.000Z | 8640 | 0 | 0 | 0 | `0G-USDT.jsonl.gz` |
| 0G-USDT | spot_taker_buy_sell | 2026-09-19T05:45:00.000Z | 2026-12-18T05:30:00.000Z | 8640 | 0 | 0 | 0 | `0G-USDT.jsonl.gz` |
| 0G-USDT | open_interest_usd | 2026-09-19T05:45:00.000Z | 2026-12-18T05:30:00.000Z | 8619 | 0 | 0 | 0 | `0G-USDT.jsonl.gz` |
| 0G-USDT | liquidations_long_short | 2026-09-19T05:45:00.000Z | 2026-12-18T05:30:00.000Z | 8640 | 0 | 0 | 0 | `0G-USDT.jsonl.gz` |
| 0G-USDT | funding_rate_oi_weighted | 2026-09-19T05:45:00.000Z | 2026-12-18T05:30:00.000Z | 8640 | 0 | 0 | 0 | `0G-USDT.jsonl.gz` |
| 1000000BABYDOGE-USDT | price_ohlc_bingx | 2026-09-18T00:00:00.000Z | 2026-12-18T05:30:00.000Z | 8759 | 0 | 0 | 0 | `1000000BABYDOGE-USDT.jsonl.gz` |
| 1000000BABYDOGE-USDT | futures_taker_buy_sell | 2026-09-19T05:45:00.000Z | 2026-12-18T05:30:00.000Z | 8640 | 0 | 0 | 0 | `1000000BABYDOGE-USDT.jsonl.gz` |
| 1000000BABYDOGE-USDT | spot_taker_buy_sell | 2026-09-19T05:45:00.000Z | 2026-12-18T05:30:00.000Z | 8640 | 0 | 0 | 0 | `1000000BABYDOGE-USDT.jsonl.gz` |
| 1000000BABYDOGE-USDT | open_interest_usd | 2026-09-19T05:45:00.000Z | 2026-12-18T05:30:00.000Z | 8617 | 0 | 0 | 0 | `1000000BABYDOGE-USDT.jsonl.gz` |
| 1000000BABYDOGE-USDT | liquidations_long_short | 2026-09-19T05:45:00.000Z | 2026-12-18T05:30:00.000Z | 8640 | 0 | 0 | 0 | `1000000BABYDOGE-USDT.jsonl.gz` |
| 1000000BABYDOGE-USDT | funding_rate_oi_weighted | 2026-09-19T05:45:00.000Z | 2026-12-18T05:30:00.000Z | 8640 | 0 | 0 | 0 | `1000000BABYDOGE-USDT.jsonl.gz` |
| 1000000MOG-USDT | price_ohlc_bingx | 2026-09-18T00:00:00.000Z | 2026-12-18T05:30:00.000Z | 8759 | 0 | 0 | 0 | `1000000MOG-USDT.jsonl.gz` |
| 1000000MOG-USDT | futures_taker_buy_sell | 2026-09-19T05:45:00.000Z | 2026-12-18T05:30:00.000Z | 8640 | 0 | 0 | 0 | `1000000MOG-USDT.jsonl.gz` |
| 1000000MOG-USDT | spot_taker_buy_sell | 2026-09-19T05:45:00.000Z | 2026-12-18T05:30:00.000Z | 8640 | 0 | 0 | 0 | `1000000MOG-USDT.jsonl.gz` |
| 1000000MOG-USDT | open_interest_usd | 2026-09-19T05:45:00.000Z | 2026-12-18T05:30:00.000Z | 8617 | 0 | 0 | 0 | `1000000MOG-USDT.jsonl.gz` |
| 1000000MOG-USDT | liquidations_long_short | 2026-09-19T05:45:00.000Z | 2026-12-18T05:30:00.000Z | 8640 | 0 | 0 | 0 | `1000000MOG-USDT.jsonl.gz` |
| 1000000MOG-USDT | funding_rate_oi_weighted | 2026-09-19T05:45:00.000Z | 2026-12-18T05:30:00.000Z | 8640 | 0 | 0 | 0 | `1000000MOG-USDT.jsonl.gz` |
| 10000NEX-USDT | price_ohlc_bingx | 2026-09-18T00:00:00.000Z | 2026-12-18T05:30:00.000Z | 8759 | 0 | 0 | 0 | `10000NEX-USDT.jsonl.gz` |
| 10000NEX-USDT | futures_taker_buy_sell | 2026-09-19T05:45:00.000Z | 2026-12-18T05:30:00.000Z | 8640 | 0 | 0 | 0 | `10000NEX-USDT.jsonl.gz` |
| 10000NEX-USDT | spot_taker_buy_sell | нет данных | нет данных | 0 | 9 | 0 | 0 | `10000NEX-USDT.jsonl.gz` |
| 10000NEX-USDT | open_interest_usd | 2026-09-19T05:45:00.000Z | 2026-12-18T05:30:00.000Z | 8617 | 0 | 0 | 0 | `10000NEX-USDT.jsonl.gz` |
| 10000NEX-USDT | liquidations_long_short | 2026-09-19T05:45:00.000Z | 2026-12-18T05:30:00.000Z | 8640 | 0 | 0 | 0 | `10000NEX-USDT.jsonl.gz` |
| 10000NEX-USDT | funding_rate_oi_weighted | 2026-09-19T05:45:00.000Z | 2026-12-18T05:30:00.000Z | 8640 | 0 | 0 | 0 | `10000NEX-USDT.jsonl.gz` |
| 10000SATS-USDT | price_ohlc_bingx | 2026-09-18T00:00:00.000Z | 2026-12-18T05:30:00.000Z | 8759 | 0 | 0 | 0 | `10000SATS-USDT.jsonl.gz` |
| 10000SATS-USDT | futures_taker_buy_sell | 2026-09-19T05:45:00.000Z | 2026-12-18T05:30:00.000Z | 8640 | 0 | 0 | 0 | `10000SATS-USDT.jsonl.gz` |
| 10000SATS-USDT | spot_taker_buy_sell | 2026-09-19T05:45:00.000Z | 2026-12-18T05:30:00.000Z | 8640 | 0 | 0 | 0 | `10000SATS-USDT.jsonl.gz` |
| 10000SATS-USDT | open_interest_usd | 2026-09-19T05:45:00.000Z | 2026-12-18T05:30:00.000Z | 8617 | 0 | 0 | 0 | `10000SATS-USDT.jsonl.gz` |
| 10000SATS-USDT | liquidations_long_short | 2026-09-19T05:45:00.000Z | 2026-12-18T05:30:00.000Z | 8640 | 0 | 0 | 0 | `10000SATS-USDT.jsonl.gz` |
| 10000SATS-USDT | funding_rate_oi_weighted | 2026-09-19T05:45:00.000Z | 2026-12-18T05:30:00.000Z | 8640 | 0 | 0 | 0 | `10000SATS-USDT.jsonl.gz` |
| 1000BONK-USDT | price_ohlc_bingx | 2026-09-18T00:00:00.000Z | 2026-12-18T05:30:00.000Z | 8759 | 0 | 0 | 0 | `1000BONK-USDT.jsonl.gz` |
| 1000BONK-USDT | futures_taker_buy_sell | 2026-09-19T05:45:00.000Z | 2026-12-18T05:30:00.000Z | 8640 | 0 | 0 | 0 | `1000BONK-USDT.jsonl.gz` |
| 1000BONK-USDT | spot_taker_buy_sell | 2026-09-19T05:45:00.000Z | 2026-12-18T05:30:00.000Z | 8640 | 0 | 0 | 0 | `1000BONK-USDT.jsonl.gz` |
| 1000BONK-USDT | open_interest_usd | 2026-09-19T05:45:00.000Z | 2026-12-18T05:30:00.000Z | 8619 | 0 | 0 | 0 | `1000BONK-USDT.jsonl.gz` |
| 1000BONK-USDT | liquidations_long_short | 2026-09-19T05:45:00.000Z | 2026-12-18T05:30:00.000Z | 8640 | 0 | 0 | 0 | `1000BONK-USDT.jsonl.gz` |
| 1000BONK-USDT | funding_rate_oi_weighted | 2026-09-19T05:45:00.000Z | 2026-12-18T05:30:00.000Z | 8640 | 0 | 0 | 0 | `1000BONK-USDT.jsonl.gz` |
| 1000CAT-USDT | price_ohlc_bingx | 2026-09-18T00:00:00.000Z | 2026-12-18T05:30:00.000Z | 8759 | 0 | 0 | 0 | `1000CAT-USDT.jsonl.gz` |
| 1000CAT-USDT | futures_taker_buy_sell | 2026-09-19T05:45:00.000Z | 2026-12-18T05:30:00.000Z | 8640 | 0 | 0 | 0 | `1000CAT-USDT.jsonl.gz` |
| 1000CAT-USDT | spot_taker_buy_sell | 2026-09-19T05:45:00.000Z | 2026-12-18T05:30:00.000Z | 8640 | 0 | 0 | 0 | `1000CAT-USDT.jsonl.gz` |
| 1000CAT-USDT | open_interest_usd | 2026-09-19T05:45:00.000Z | 2026-12-18T05:30:00.000Z | 8610 | 0 | 0 | 0 | `1000CAT-USDT.jsonl.gz` |
| 1000CAT-USDT | liquidations_long_short | 2026-09-19T05:45:00.000Z | 2026-12-18T05:30:00.000Z | 8640 | 0 | 0 | 0 | `1000CAT-USDT.jsonl.gz` |
| 1000CAT-USDT | funding_rate_oi_weighted | 2026-09-19T05:45:00.000Z | 2026-12-18T05:45:00.000Z | 8641 | 0 | 0 | 0 | `1000CAT-USDT.jsonl.gz` |
| 1000CHEEMS-USDT | price_ohlc_bingx | 2026-09-18T00:00:00.000Z | 2026-12-18T05:45:00.000Z | 8760 | 0 | 0 | 0 | `1000CHEEMS-USDT.jsonl.gz` |
| 1000CHEEMS-USDT | futures_taker_buy_sell | 2026-09-19T06:00:00.000Z | 2026-12-18T05:45:00.000Z | 8640 | 0 | 0 | 0 | `1000CHEEMS-USDT.jsonl.gz` |
| 1000CHEEMS-USDT | spot_taker_buy_sell | 2026-09-19T06:00:00.000Z | 2026-12-18T05:45:00.000Z | 8640 | 0 | 0 | 0 | `1000CHEEMS-USDT.jsonl.gz` |
| 1000CHEEMS-USDT | open_interest_usd | 2026-09-19T06:00:00.000Z | 2026-12-18T05:45:00.000Z | 8617 | 0 | 0 | 0 | `1000CHEEMS-USDT.jsonl.gz` |
| 1000CHEEMS-USDT | liquidations_long_short | 2026-09-19T06:00:00.000Z | 2026-12-18T05:45:00.000Z | 8640 | 0 | 0 | 0 | `1000CHEEMS-USDT.jsonl.gz` |
| 1000CHEEMS-USDT | funding_rate_oi_weighted | 2026-09-19T06:00:00.000Z | 2026-12-18T05:45:00.000Z | 8640 | 0 | 0 | 0 | `1000CHEEMS-USDT.jsonl.gz` |
| 1000PEPE-USDT | price_ohlc_bingx | 2026-09-18T00:00:00.000Z | 2026-12-18T05:45:00.000Z | 8760 | 0 | 0 | 0 | `1000PEPE-USDT.jsonl.gz` |
| 1000PEPE-USDT | futures_taker_buy_sell | 2026-09-19T06:00:00.000Z | 2026-12-18T05:45:00.000Z | 8640 | 0 | 0 | 0 | `1000PEPE-USDT.jsonl.gz` |
| 1000PEPE-USDT | spot_taker_buy_sell | 2026-09-19T06:00:00.000Z | 2026-12-18T05:45:00.000Z | 8640 | 0 | 0 | 0 | `1000PEPE-USDT.jsonl.gz` |
| 1000PEPE-USDT | open_interest_usd | 2026-09-19T06:00:00.000Z | 2026-12-18T05:45:00.000Z | 8618 | 0 | 0 | 0 | `1000PEPE-USDT.jsonl.gz` |
| 1000PEPE-USDT | liquidations_long_short | 2026-09-19T06:00:00.000Z | 2026-12-18T05:45:00.000Z | 8640 | 0 | 0 | 0 | `1000PEPE-USDT.jsonl.gz` |
| 1000PEPE-USDT | funding_rate_oi_weighted | 2026-09-19T06:00:00.000Z | 2026-12-18T05:45:00.000Z | 8640 | 0 | 0 | 0 | `1000PEPE-USDT.jsonl.gz` |
| 1000SHIB-USDT | price_ohlc_bingx | 2026-09-18T00:00:00.000Z | 2026-12-18T05:45:00.000Z | 8760 | 0 | 0 | 0 | `1000SHIB-USDT.jsonl.gz` |
| 1000SHIB-USDT | futures_taker_buy_sell | 2026-09-19T06:00:00.000Z | 2026-12-18T05:45:00.000Z | 8640 | 0 | 0 | 0 | `1000SHIB-USDT.jsonl.gz` |
| 1000SHIB-USDT | spot_taker_buy_sell | 2026-09-19T06:00:00.000Z | 2026-12-18T05:45:00.000Z | 8640 | 0 | 0 | 0 | `1000SHIB-USDT.jsonl.gz` |
| 1000SHIB-USDT | open_interest_usd | 2026-09-19T06:00:00.000Z | 2026-12-18T05:45:00.000Z | 8611 | 0 | 0 | 0 | `1000SHIB-USDT.jsonl.gz` |
| 1000SHIB-USDT | liquidations_long_short | 2026-09-19T06:00:00.000Z | 2026-12-18T05:45:00.000Z | 8640 | 0 | 0 | 0 | `1000SHIB-USDT.jsonl.gz` |
| 1000SHIB-USDT | funding_rate_oi_weighted | 2026-09-19T06:00:00.000Z | 2026-12-18T05:45:00.000Z | 8640 | 0 | 0 | 0 | `1000SHIB-USDT.jsonl.gz` |
| 1000XEC-USDT | price_ohlc_bingx | 2026-10-26T20:15:00.000Z | 2026-12-18T05:45:00.000Z | 5031 | 3 | 0 | 0 | `1000XEC-USDT.jsonl.gz` |
| 1000XEC-USDT | futures_taker_buy_sell | 2026-09-19T06:00:00.000Z | 2026-12-18T05:45:00.000Z | 8640 | 0 | 0 | 0 | `1000XEC-USDT.jsonl.gz` |
| 1000XEC-USDT | spot_taker_buy_sell | 2026-09-19T06:00:00.000Z | 2026-12-18T05:45:00.000Z | 8640 | 0 | 0 | 0 | `1000XEC-USDT.jsonl.gz` |
| 1000XEC-USDT | open_interest_usd | 2026-09-19T06:00:00.000Z | 2026-12-18T05:45:00.000Z | 8603 | 0 | 0 | 0 | `1000XEC-USDT.jsonl.gz` |
| 1000XEC-USDT | liquidations_long_short | 2026-09-19T06:00:00.000Z | 2026-12-18T05:45:00.000Z | 8640 | 0 | 0 | 0 | `1000XEC-USDT.jsonl.gz` |
| 1000XEC-USDT | funding_rate_oi_weighted | 2026-09-19T06:00:00.000Z | 2026-12-18T05:45:00.000Z | 8640 | 0 | 0 | 0 | `1000XEC-USDT.jsonl.gz` |
| 1INCH-USDT | price_ohlc_bingx | 2026-09-18T00:00:00.000Z | 2026-12-18T05:45:00.000Z | 8760 | 0 | 0 | 0 | `1INCH-USDT.jsonl.gz` |
| 1INCH-USDT | futures_taker_buy_sell | 2026-09-19T06:00:00.000Z | 2026-12-18T05:45:00.000Z | 8640 | 0 | 0 | 0 | `1INCH-USDT.jsonl.gz` |
| 1INCH-USDT | spot_taker_buy_sell | 2026-09-19T06:00:00.000Z | 2026-12-18T05:45:00.000Z | 8640 | 0 | 0 | 0 | `1INCH-USDT.jsonl.gz` |
| 1INCH-USDT | open_interest_usd | 2026-09-19T06:00:00.000Z | 2026-12-18T05:45:00.000Z | 8617 | 0 | 0 | 0 | `1INCH-USDT.jsonl.gz` |
| 1INCH-USDT | liquidations_long_short | 2026-09-19T06:00:00.000Z | 2026-12-18T05:45:00.000Z | 8640 | 0 | 0 | 0 | `1INCH-USDT.jsonl.gz` |
| 1INCH-USDT | funding_rate_oi_weighted | 2026-09-19T06:00:00.000Z | 2026-12-18T05:45:00.000Z | 8640 | 0 | 0 | 0 | `1INCH-USDT.jsonl.gz` |
| 2Z-USDT | price_ohlc_bingx | 2026-09-18T00:00:00.000Z | 2026-12-18T05:45:00.000Z | 8760 | 0 | 0 | 0 | `2Z-USDT.jsonl.gz` |
| 2Z-USDT | futures_taker_buy_sell | 2026-09-19T06:00:00.000Z | 2026-12-18T05:45:00.000Z | 8640 | 0 | 0 | 0 | `2Z-USDT.jsonl.gz` |
| 2Z-USDT | spot_taker_buy_sell | 2026-09-19T06:00:00.000Z | 2026-12-18T05:45:00.000Z | 8640 | 0 | 0 | 0 | `2Z-USDT.jsonl.gz` |
| 2Z-USDT | open_interest_usd | 2026-09-19T06:00:00.000Z | 2026-12-18T05:45:00.000Z | 8596 | 0 | 0 | 0 | `2Z-USDT.jsonl.gz` |
| 2Z-USDT | liquidations_long_short | 2026-09-19T06:00:00.000Z | 2026-12-18T05:45:00.000Z | 8640 | 0 | 0 | 0 | `2Z-USDT.jsonl.gz` |
| 2Z-USDT | funding_rate_oi_weighted | 2026-09-19T06:00:00.000Z | 2026-12-18T05:45:00.000Z | 8640 | 0 | 0 | 0 | `2Z-USDT.jsonl.gz` |
| 4-USDT | price_ohlc_bingx | 2026-09-18T00:00:00.000Z | 2026-12-18T05:45:00.000Z | 8760 | 0 | 0 | 0 | `4-USDT.jsonl.gz` |
| 4-USDT | futures_taker_buy_sell | 2026-09-19T06:00:00.000Z | 2026-12-18T05:45:00.000Z | 8640 | 0 | 0 | 0 | `4-USDT.jsonl.gz` |
| 4-USDT | spot_taker_buy_sell | нет данных | нет данных | 0 | 9 | 0 | 0 | `4-USDT.jsonl.gz` |
| 4-USDT | open_interest_usd | 2026-09-19T06:00:00.000Z | 2026-12-18T05:45:00.000Z | 8603 | 0 | 0 | 0 | `4-USDT.jsonl.gz` |
| 4-USDT | liquidations_long_short | 2026-09-19T06:00:00.000Z | 2026-12-18T05:45:00.000Z | 8640 | 0 | 0 | 0 | `4-USDT.jsonl.gz` |
| 4-USDT | funding_rate_oi_weighted | 2026-09-19T06:00:00.000Z | 2026-12-18T05:45:00.000Z | 8640 | 0 | 0 | 0 | `4-USDT.jsonl.gz` |
| A-USDT | price_ohlc_bingx | 2026-09-18T00:00:00.000Z | 2026-12-18T05:45:00.000Z | 8760 | 0 | 0 | 0 | `A-USDT.jsonl.gz` |
| A-USDT | futures_taker_buy_sell | 2026-09-19T06:00:00.000Z | 2026-12-18T05:45:00.000Z | 8640 | 0 | 0 | 0 | `A-USDT.jsonl.gz` |
| A-USDT | spot_taker_buy_sell | 2026-09-19T06:00:00.000Z | 2026-12-18T05:45:00.000Z | 8640 | 0 | 0 | 0 | `A-USDT.jsonl.gz` |
| A-USDT | open_interest_usd | 2026-09-19T06:00:00.000Z | 2026-12-18T05:45:00.000Z | 8619 | 0 | 0 | 0 | `A-USDT.jsonl.gz` |
| A-USDT | liquidations_long_short | 2026-09-19T06:00:00.000Z | 2026-12-18T05:45:00.000Z | 8640 | 0 | 0 | 0 | `A-USDT.jsonl.gz` |
| A-USDT | funding_rate_oi_weighted | 2026-09-19T06:00:00.000Z | 2026-12-18T05:45:00.000Z | 8640 | 0 | 0 | 0 | `A-USDT.jsonl.gz` |
| AAVE-USDT | price_ohlc_bingx | 2026-09-18T00:00:00.000Z | 2026-12-18T05:45:00.000Z | 8760 | 0 | 0 | 0 | `AAVE-USDT.jsonl.gz` |
| AAVE-USDT | futures_taker_buy_sell | 2026-09-19T06:00:00.000Z | 2026-12-18T05:45:00.000Z | 8640 | 0 | 0 | 0 | `AAVE-USDT.jsonl.gz` |
| AAVE-USDT | spot_taker_buy_sell | 2026-09-19T06:00:00.000Z | 2026-12-18T05:45:00.000Z | 8640 | 0 | 0 | 0 | `AAVE-USDT.jsonl.gz` |
| AAVE-USDT | open_interest_usd | 2026-09-19T06:00:00.000Z | 2026-12-18T05:45:00.000Z | 8619 | 0 | 0 | 0 | `AAVE-USDT.jsonl.gz` |
| AAVE-USDT | liquidations_long_short | 2026-09-19T06:00:00.000Z | 2026-12-18T05:45:00.000Z | 8640 | 0 | 0 | 0 | `AAVE-USDT.jsonl.gz` |
| AAVE-USDT | funding_rate_oi_weighted | 2026-09-19T06:00:00.000Z | 2026-12-18T05:45:00.000Z | 8640 | 0 | 0 | 0 | `AAVE-USDT.jsonl.gz` |
| ACE-USDT | price_ohlc_bingx | 2026-09-18T00:00:00.000Z | 2026-12-18T05:45:00.000Z | 8760 | 0 | 0 | 0 | `ACE-USDT.jsonl.gz` |
| ACE-USDT | futures_taker_buy_sell | 2026-09-19T06:00:00.000Z | 2026-12-18T05:45:00.000Z | 8640 | 0 | 0 | 0 | `ACE-USDT.jsonl.gz` |
| ACE-USDT | spot_taker_buy_sell | 2026-09-19T06:00:00.000Z | 2026-12-18T05:45:00.000Z | 8640 | 0 | 0 | 0 | `ACE-USDT.jsonl.gz` |
| ACE-USDT | open_interest_usd | 2026-09-19T06:00:00.000Z | 2026-12-18T05:45:00.000Z | 8615 | 0 | 0 | 0 | `ACE-USDT.jsonl.gz` |
| ACE-USDT | liquidations_long_short | 2026-09-19T06:00:00.000Z | 2026-12-18T05:45:00.000Z | 8640 | 0 | 0 | 0 | `ACE-USDT.jsonl.gz` |
| ACE-USDT | funding_rate_oi_weighted | 2026-09-19T06:00:00.000Z | 2026-12-18T05:45:00.000Z | 8640 | 0 | 0 | 0 | `ACE-USDT.jsonl.gz` |
| ACH-USDT | price_ohlc_bingx | 2026-09-18T00:00:00.000Z | 2026-12-18T05:45:00.000Z | 8760 | 0 | 0 | 0 | `ACH-USDT.jsonl.gz` |
| ACH-USDT | futures_taker_buy_sell | 2026-09-19T06:00:00.000Z | 2026-12-18T05:45:00.000Z | 8640 | 0 | 0 | 0 | `ACH-USDT.jsonl.gz` |
| ACH-USDT | spot_taker_buy_sell | 2026-09-19T06:00:00.000Z | 2026-12-18T05:45:00.000Z | 8640 | 0 | 0 | 0 | `ACH-USDT.jsonl.gz` |
| ACH-USDT | open_interest_usd | 2026-09-19T06:00:00.000Z | 2026-12-18T05:45:00.000Z | 8605 | 0 | 0 | 0 | `ACH-USDT.jsonl.gz` |
| ACH-USDT | liquidations_long_short | 2026-09-19T06:00:00.000Z | 2026-12-18T05:45:00.000Z | 8640 | 0 | 0 | 0 | `ACH-USDT.jsonl.gz` |
| ACH-USDT | funding_rate_oi_weighted | 2026-09-19T06:00:00.000Z | 2026-12-18T05:45:00.000Z | 8640 | 0 | 0 | 0 | `ACH-USDT.jsonl.gz` |
| ACT-USDT | price_ohlc_bingx | 2026-09-18T00:00:00.000Z | 2026-12-18T05:45:00.000Z | 8760 | 0 | 0 | 0 | `ACT-USDT.jsonl.gz` |
| ACT-USDT | futures_taker_buy_sell | 2026-09-19T06:00:00.000Z | 2026-12-18T05:45:00.000Z | 8640 | 0 | 0 | 0 | `ACT-USDT.jsonl.gz` |
| ACT-USDT | spot_taker_buy_sell | 2026-09-19T06:00:00.000Z | 2026-12-18T05:45:00.000Z | 8640 | 0 | 0 | 0 | `ACT-USDT.jsonl.gz` |
| ACT-USDT | open_interest_usd | 2026-09-19T06:00:00.000Z | 2026-12-18T05:45:00.000Z | 8614 | 0 | 0 | 0 | `ACT-USDT.jsonl.gz` |
| ACT-USDT | liquidations_long_short | 2026-09-19T06:00:00.000Z | 2026-12-18T05:45:00.000Z | 8640 | 0 | 0 | 0 | `ACT-USDT.jsonl.gz` |
| ACT-USDT | funding_rate_oi_weighted | 2026-09-19T06:00:00.000Z | 2026-12-18T05:45:00.000Z | 8640 | 0 | 0 | 0 | `ACT-USDT.jsonl.gz` |
| ACU-USDT | price_ohlc_bingx | 2026-09-18T00:00:00.000Z | 2026-12-18T05:45:00.000Z | 8760 | 0 | 0 | 0 | `ACU-USDT.jsonl.gz` |
| ACU-USDT | futures_taker_buy_sell | 2026-09-19T06:00:00.000Z | 2026-12-18T05:45:00.000Z | 8640 | 0 | 0 | 0 | `ACU-USDT.jsonl.gz` |
| ACU-USDT | spot_taker_buy_sell | 2026-09-19T06:00:00.000Z | 2026-12-18T05:45:00.000Z | 8640 | 0 | 0 | 0 | `ACU-USDT.jsonl.gz` |
| ACU-USDT | open_interest_usd | 2026-09-19T06:00:00.000Z | 2026-12-18T05:45:00.000Z | 8613 | 0 | 0 | 0 | `ACU-USDT.jsonl.gz` |
| ACU-USDT | liquidations_long_short | 2026-09-19T06:00:00.000Z | 2026-12-18T05:45:00.000Z | 8640 | 0 | 0 | 0 | `ACU-USDT.jsonl.gz` |
| ACU-USDT | funding_rate_oi_weighted | 2026-09-19T06:00:00.000Z | 2026-12-18T05:45:00.000Z | 8640 | 0 | 0 | 0 | `ACU-USDT.jsonl.gz` |
| ADA-USDT | price_ohlc_bingx | 2026-09-18T00:00:00.000Z | 2026-12-18T05:45:00.000Z | 8760 | 0 | 0 | 0 | `ADA-USDT.jsonl.gz` |
| ADA-USDT | futures_taker_buy_sell | 2026-09-19T06:00:00.000Z | 2026-12-18T05:45:00.000Z | 8640 | 0 | 0 | 0 | `ADA-USDT.jsonl.gz` |
| ADA-USDT | spot_taker_buy_sell | 2026-09-19T06:00:00.000Z | 2026-12-18T05:45:00.000Z | 8640 | 0 | 0 | 0 | `ADA-USDT.jsonl.gz` |
| ADA-USDT | open_interest_usd | 2026-09-19T06:00:00.000Z | 2026-12-18T05:45:00.000Z | 8617 | 0 | 0 | 0 | `ADA-USDT.jsonl.gz` |
| ADA-USDT | liquidations_long_short | 2026-09-19T06:00:00.000Z | 2026-12-18T05:45:00.000Z | 8640 | 0 | 0 | 0 | `ADA-USDT.jsonl.gz` |
| ADA-USDT | funding_rate_oi_weighted | 2026-09-19T06:00:00.000Z | 2026-12-18T05:45:00.000Z | 8640 | 0 | 0 | 0 | `ADA-USDT.jsonl.gz` |
| AEONBSC-USDT | price_ohlc_bingx | нет данных | нет данных | 0 | 0 | 0 | 9 | `AEONBSC-USDT.jsonl.gz` |
| AEONBSC-USDT | futures_taker_buy_sell | 2026-09-19T06:00:00.000Z | 2026-12-18T05:45:00.000Z | 8640 | 0 | 0 | 0 | `AEONBSC-USDT.jsonl.gz` |
| AEONBSC-USDT | spot_taker_buy_sell | нет данных | нет данных | 0 | 9 | 0 | 0 | `AEONBSC-USDT.jsonl.gz` |
| AEONBSC-USDT | open_interest_usd | нет данных | нет данных | 0 | 9 | 0 | 0 | `AEONBSC-USDT.jsonl.gz` |
| AEONBSC-USDT | liquidations_long_short | нет данных | нет данных | 0 | 9 | 0 | 0 | `AEONBSC-USDT.jsonl.gz` |
| AEONBSC-USDT | funding_rate_oi_weighted | нет данных | нет данных | 0 | 9 | 0 | 0 | `AEONBSC-USDT.jsonl.gz` |
| AERO-USDT | price_ohlc_bingx | 2026-09-18T00:00:00.000Z | 2026-12-18T05:45:00.000Z | 8760 | 0 | 0 | 0 | `AERO-USDT.jsonl.gz` |
| AERO-USDT | futures_taker_buy_sell | 2026-09-19T06:00:00.000Z | 2026-12-18T05:45:00.000Z | 8640 | 0 | 0 | 0 | `AERO-USDT.jsonl.gz` |
| AERO-USDT | spot_taker_buy_sell | 2026-09-19T06:00:00.000Z | 2026-12-18T05:45:00.000Z | 8640 | 0 | 0 | 0 | `AERO-USDT.jsonl.gz` |
| AERO-USDT | open_interest_usd | 2026-09-19T06:00:00.000Z | 2026-12-18T05:45:00.000Z | 8617 | 0 | 0 | 0 | `AERO-USDT.jsonl.gz` |
| AERO-USDT | liquidations_long_short | 2026-09-19T06:00:00.000Z | 2026-12-18T05:45:00.000Z | 8640 | 0 | 0 | 0 | `AERO-USDT.jsonl.gz` |
| AERO-USDT | funding_rate_oi_weighted | 2026-09-19T06:00:00.000Z | 2026-12-18T05:45:00.000Z | 8640 | 0 | 0 | 0 | `AERO-USDT.jsonl.gz` |
| AEVO-USDT | price_ohlc_bingx | 2026-09-18T00:00:00.000Z | 2026-12-18T05:45:00.000Z | 8760 | 0 | 0 | 0 | `AEVO-USDT.jsonl.gz` |
| AEVO-USDT | futures_taker_buy_sell | 2026-09-19T06:00:00.000Z | 2026-12-18T05:45:00.000Z | 8640 | 0 | 0 | 0 | `AEVO-USDT.jsonl.gz` |
| AEVO-USDT | spot_taker_buy_sell | 2026-09-19T06:00:00.000Z | 2026-12-18T05:45:00.000Z | 8640 | 0 | 0 | 0 | `AEVO-USDT.jsonl.gz` |
| AEVO-USDT | open_interest_usd | 2026-09-19T06:00:00.000Z | 2026-12-18T05:45:00.000Z | 8615 | 0 | 0 | 0 | `AEVO-USDT.jsonl.gz` |
| AEVO-USDT | liquidations_long_short | 2026-09-19T06:00:00.000Z | 2026-12-18T05:45:00.000Z | 8640 | 0 | 0 | 0 | `AEVO-USDT.jsonl.gz` |
| AEVO-USDT | funding_rate_oi_weighted | 2026-09-19T06:00:00.000Z | 2026-12-18T05:45:00.000Z | 8640 | 0 | 0 | 0 | `AEVO-USDT.jsonl.gz` |
| AGENC-USDT | price_ohlc_bingx | 2026-12-14T17:30:00.000Z | 2026-12-18T05:45:00.000Z | 338 | 8 | 0 | 0 | `AGENC-USDT.jsonl.gz` |
| AGENC-USDT | futures_taker_buy_sell | 2026-09-19T06:00:00.000Z | 2026-12-18T05:45:00.000Z | 8640 | 0 | 0 | 0 | `AGENC-USDT.jsonl.gz` |
| AGENC-USDT | spot_taker_buy_sell | нет данных | нет данных | 0 | 9 | 0 | 0 | `AGENC-USDT.jsonl.gz` |
| AGENC-USDT | open_interest_usd | 2026-12-14T13:30:00.000Z | 2026-12-18T05:45:00.000Z | 354 | 8 | 0 | 0 | `AGENC-USDT.jsonl.gz` |
| AGENC-USDT | liquidations_long_short | нет данных | нет данных | 0 | 9 | 0 | 0 | `AGENC-USDT.jsonl.gz` |
| AGENC-USDT | funding_rate_oi_weighted | 2026-12-14T13:30:00.000Z | 2026-12-18T05:45:00.000Z | 354 | 8 | 0 | 0 | `AGENC-USDT.jsonl.gz` |
| AGLD-USDT | price_ohlc_bingx | 2026-09-18T00:00:00.000Z | 2026-12-18T05:45:00.000Z | 8760 | 0 | 0 | 0 | `AGLD-USDT.jsonl.gz` |
| AGLD-USDT | futures_taker_buy_sell | 2026-09-19T06:00:00.000Z | 2026-12-18T05:45:00.000Z | 8640 | 0 | 0 | 0 | `AGLD-USDT.jsonl.gz` |
| AGLD-USDT | spot_taker_buy_sell | 2026-09-19T06:00:00.000Z | 2026-12-18T05:45:00.000Z | 8640 | 0 | 0 | 0 | `AGLD-USDT.jsonl.gz` |
| AGLD-USDT | open_interest_usd | 2026-09-19T06:00:00.000Z | 2026-12-18T05:45:00.000Z | 8321 | 0 | 0 | 0 | `AGLD-USDT.jsonl.gz` |
| AGLD-USDT | liquidations_long_short | 2026-09-19T06:00:00.000Z | 2026-12-18T05:45:00.000Z | 8640 | 0 | 0 | 0 | `AGLD-USDT.jsonl.gz` |
| AGLD-USDT | funding_rate_oi_weighted | 2026-09-19T06:00:00.000Z | 2026-12-18T05:45:00.000Z | 8640 | 0 | 0 | 0 | `AGLD-USDT.jsonl.gz` |
| AGT-USDT | price_ohlc_bingx | 2026-09-18T00:00:00.000Z | 2026-12-18T05:45:00.000Z | 8760 | 0 | 0 | 0 | `AGT-USDT.jsonl.gz` |
| AGT-USDT | futures_taker_buy_sell | 2026-09-19T06:00:00.000Z | 2026-12-18T05:45:00.000Z | 8640 | 0 | 0 | 0 | `AGT-USDT.jsonl.gz` |
| AGT-USDT | spot_taker_buy_sell | 2026-09-19T06:00:00.000Z | 2026-12-18T05:45:00.000Z | 8640 | 0 | 0 | 0 | `AGT-USDT.jsonl.gz` |
| AGT-USDT | open_interest_usd | 2026-09-19T06:00:00.000Z | 2026-12-18T05:45:00.000Z | 8617 | 0 | 0 | 0 | `AGT-USDT.jsonl.gz` |
| AGT-USDT | liquidations_long_short | 2026-09-19T06:00:00.000Z | 2026-12-18T05:45:00.000Z | 8640 | 0 | 0 | 0 | `AGT-USDT.jsonl.gz` |
| AGT-USDT | funding_rate_oi_weighted | 2026-09-19T06:00:00.000Z | 2026-12-18T05:45:00.000Z | 8640 | 0 | 0 | 0 | `AGT-USDT.jsonl.gz` |
| AIA-USDT | price_ohlc_bingx | 2026-09-18T00:00:00.000Z | 2026-12-18T05:45:00.000Z | 8760 | 0 | 0 | 0 | `AIA-USDT.jsonl.gz` |
| AIA-USDT | futures_taker_buy_sell | 2026-09-19T06:00:00.000Z | 2026-12-18T05:45:00.000Z | 8640 | 0 | 0 | 0 | `AIA-USDT.jsonl.gz` |
| AIA-USDT | spot_taker_buy_sell | 2026-09-19T06:00:00.000Z | 2026-12-18T05:45:00.000Z | 8640 | 0 | 0 | 0 | `AIA-USDT.jsonl.gz` |
| AIA-USDT | open_interest_usd | 2026-09-19T06:00:00.000Z | 2026-12-18T05:45:00.000Z | 8598 | 0 | 0 | 0 | `AIA-USDT.jsonl.gz` |
| AIA-USDT | liquidations_long_short | 2026-09-19T06:00:00.000Z | 2026-12-18T05:45:00.000Z | 8640 | 0 | 0 | 0 | `AIA-USDT.jsonl.gz` |
| AIA-USDT | funding_rate_oi_weighted | 2026-09-19T06:00:00.000Z | 2026-12-18T05:45:00.000Z | 8640 | 0 | 0 | 0 | `AIA-USDT.jsonl.gz` |
| AIN-USDT | price_ohlc_bingx | 2026-09-18T00:00:00.000Z | 2026-12-18T05:45:00.000Z | 8760 | 0 | 0 | 0 | `AIN-USDT.jsonl.gz` |
| AIN-USDT | futures_taker_buy_sell | 2026-09-19T06:00:00.000Z | 2026-12-18T05:45:00.000Z | 8640 | 0 | 0 | 0 | `AIN-USDT.jsonl.gz` |
| AIN-USDT | spot_taker_buy_sell | 2026-09-19T06:00:00.000Z | 2026-12-18T05:45:00.000Z | 8640 | 0 | 0 | 0 | `AIN-USDT.jsonl.gz` |
| AIN-USDT | open_interest_usd | 2026-09-19T06:00:00.000Z | 2026-12-18T05:45:00.000Z | 8603 | 0 | 0 | 0 | `AIN-USDT.jsonl.gz` |
| AIN-USDT | liquidations_long_short | 2026-09-19T06:00:00.000Z | 2026-12-18T05:45:00.000Z | 8640 | 0 | 0 | 0 | `AIN-USDT.jsonl.gz` |
| AIN-USDT | funding_rate_oi_weighted | 2026-09-19T06:00:00.000Z | 2026-12-18T05:45:00.000Z | 8640 | 0 | 0 | 0 | `AIN-USDT.jsonl.gz` |
| AIO-USDT | price_ohlc_bingx | 2026-09-18T00:00:00.000Z | 2026-12-18T05:45:00.000Z | 8760 | 0 | 0 | 0 | `AIO-USDT.jsonl.gz` |
| AIO-USDT | futures_taker_buy_sell | 2026-09-19T06:00:00.000Z | 2026-12-18T05:45:00.000Z | 8640 | 0 | 0 | 0 | `AIO-USDT.jsonl.gz` |
| AIO-USDT | spot_taker_buy_sell | 2026-09-19T06:00:00.000Z | 2026-12-18T05:45:00.000Z | 8640 | 0 | 0 | 0 | `AIO-USDT.jsonl.gz` |
| AIO-USDT | open_interest_usd | 2026-09-19T06:00:00.000Z | 2026-12-18T05:45:00.000Z | 8596 | 0 | 0 | 0 | `AIO-USDT.jsonl.gz` |
| AIO-USDT | liquidations_long_short | 2026-09-19T06:00:00.000Z | 2026-12-18T05:45:00.000Z | 8640 | 0 | 0 | 0 | `AIO-USDT.jsonl.gz` |
| AIO-USDT | funding_rate_oi_weighted | 2026-09-19T06:00:00.000Z | 2026-12-18T05:45:00.000Z | 8640 | 0 | 0 | 0 | `AIO-USDT.jsonl.gz` |
| AIOT-USDT | price_ohlc_bingx | 2026-09-18T00:00:00.000Z | 2026-12-18T08:15:00.000Z | 8770 | 0 | 0 | 0 | `AIOT-USDT.jsonl.gz` |
| AIOT-USDT | futures_taker_buy_sell | 2026-09-19T08:30:00.000Z | 2026-12-18T08:15:00.000Z | 8640 | 0 | 0 | 0 | `AIOT-USDT.jsonl.gz` |
| AIOT-USDT | spot_taker_buy_sell | 2026-09-19T08:30:00.000Z | 2026-12-18T08:15:00.000Z | 8640 | 0 | 0 | 0 | `AIOT-USDT.jsonl.gz` |
| AIOT-USDT | open_interest_usd | 2026-09-19T08:30:00.000Z | 2026-12-18T08:15:00.000Z | 8611 | 0 | 0 | 0 | `AIOT-USDT.jsonl.gz` |
| AIOT-USDT | liquidations_long_short | 2026-09-19T08:30:00.000Z | 2026-12-18T08:15:00.000Z | 8640 | 0 | 0 | 0 | `AIOT-USDT.jsonl.gz` |
| AIOT-USDT | funding_rate_oi_weighted | 2026-09-19T08:30:00.000Z | 2026-12-18T08:15:00.000Z | 8640 | 0 | 0 | 0 | `AIOT-USDT.jsonl.gz` |
| AIXBT-USDT | price_ohlc_bingx | 2026-09-18T00:00:00.000Z | 2026-12-18T08:15:00.000Z | 8770 | 0 | 0 | 0 | `AIXBT-USDT.jsonl.gz` |
| AIXBT-USDT | futures_taker_buy_sell | 2026-09-19T08:30:00.000Z | 2026-12-18T08:15:00.000Z | 8640 | 0 | 0 | 0 | `AIXBT-USDT.jsonl.gz` |
| AIXBT-USDT | spot_taker_buy_sell | 2026-09-19T08:30:00.000Z | 2026-12-18T08:15:00.000Z | 8640 | 0 | 0 | 0 | `AIXBT-USDT.jsonl.gz` |
| AIXBT-USDT | open_interest_usd | 2026-09-19T08:30:00.000Z | 2026-12-18T08:15:00.000Z | 8614 | 0 | 0 | 0 | `AIXBT-USDT.jsonl.gz` |
| AIXBT-USDT | liquidations_long_short | 2026-09-19T08:30:00.000Z | 2026-12-18T08:15:00.000Z | 8640 | 0 | 0 | 0 | `AIXBT-USDT.jsonl.gz` |
| AIXBT-USDT | funding_rate_oi_weighted | 2026-09-19T08:30:00.000Z | 2026-12-18T08:15:00.000Z | 8640 | 0 | 0 | 0 | `AIXBT-USDT.jsonl.gz` |
| AKE-USDT | price_ohlc_bingx | 2026-09-18T00:00:00.000Z | 2026-12-18T08:15:00.000Z | 8770 | 0 | 0 | 0 | `AKE-USDT.jsonl.gz` |
| AKE-USDT | futures_taker_buy_sell | 2026-09-19T08:30:00.000Z | 2026-12-18T08:15:00.000Z | 8640 | 0 | 0 | 0 | `AKE-USDT.jsonl.gz` |
| AKE-USDT | spot_taker_buy_sell | 2026-09-19T08:30:00.000Z | 2026-12-18T08:15:00.000Z | 8640 | 0 | 0 | 0 | `AKE-USDT.jsonl.gz` |
| AKE-USDT | open_interest_usd | 2026-09-19T08:30:00.000Z | 2026-12-18T08:15:00.000Z | 8619 | 0 | 0 | 0 | `AKE-USDT.jsonl.gz` |
| AKE-USDT | liquidations_long_short | 2026-09-19T08:30:00.000Z | 2026-12-18T08:15:00.000Z | 8640 | 0 | 0 | 0 | `AKE-USDT.jsonl.gz` |
| AKE-USDT | funding_rate_oi_weighted | 2026-09-19T08:30:00.000Z | 2026-12-18T08:15:00.000Z | 8640 | 0 | 0 | 0 | `AKE-USDT.jsonl.gz` |
| AKT-USDT | price_ohlc_bingx | 2026-09-18T00:00:00.000Z | 2026-12-18T08:15:00.000Z | 8770 | 0 | 0 | 0 | `AKT-USDT.jsonl.gz` |
| AKT-USDT | futures_taker_buy_sell | 2026-09-19T08:30:00.000Z | 2026-12-18T08:15:00.000Z | 8640 | 0 | 0 | 0 | `AKT-USDT.jsonl.gz` |
| AKT-USDT | spot_taker_buy_sell | 2026-09-19T08:30:00.000Z | 2026-12-18T08:15:00.000Z | 8640 | 0 | 0 | 0 | `AKT-USDT.jsonl.gz` |
| AKT-USDT | open_interest_usd | 2026-09-19T08:30:00.000Z | 2026-12-18T08:15:00.000Z | 8568 | 0 | 0 | 0 | `AKT-USDT.jsonl.gz` |
| AKT-USDT | liquidations_long_short | 2026-09-19T08:30:00.000Z | 2026-12-18T08:15:00.000Z | 8640 | 0 | 0 | 0 | `AKT-USDT.jsonl.gz` |
| AKT-USDT | funding_rate_oi_weighted | 2026-09-19T08:30:00.000Z | 2026-12-18T08:15:00.000Z | 8640 | 0 | 0 | 0 | `AKT-USDT.jsonl.gz` |
| ALCH-USDT | price_ohlc_bingx | 2026-09-18T00:00:00.000Z | 2026-12-18T08:15:00.000Z | 8770 | 0 | 0 | 0 | `ALCH-USDT.jsonl.gz` |
| ALCH-USDT | futures_taker_buy_sell | 2026-09-19T08:30:00.000Z | 2026-12-18T08:15:00.000Z | 8640 | 0 | 0 | 0 | `ALCH-USDT.jsonl.gz` |
| ALCH-USDT | spot_taker_buy_sell | 2026-09-19T08:30:00.000Z | 2026-12-18T08:15:00.000Z | 8640 | 0 | 0 | 0 | `ALCH-USDT.jsonl.gz` |
| ALCH-USDT | open_interest_usd | 2026-09-19T08:30:00.000Z | 2026-12-18T08:15:00.000Z | 8606 | 0 | 0 | 0 | `ALCH-USDT.jsonl.gz` |
| ALCH-USDT | liquidations_long_short | 2026-09-19T08:30:00.000Z | 2026-12-18T08:15:00.000Z | 8640 | 0 | 0 | 0 | `ALCH-USDT.jsonl.gz` |
| ALCH-USDT | funding_rate_oi_weighted | 2026-09-19T08:30:00.000Z | 2026-12-18T08:15:00.000Z | 8640 | 0 | 0 | 0 | `ALCH-USDT.jsonl.gz` |
| ALGO-USDT | price_ohlc_bingx | 2026-09-18T00:00:00.000Z | 2026-12-18T08:15:00.000Z | 8770 | 0 | 0 | 0 | `ALGO-USDT.jsonl.gz` |
| ALGO-USDT | futures_taker_buy_sell | 2026-09-19T08:30:00.000Z | 2026-12-18T08:15:00.000Z | 8640 | 0 | 0 | 0 | `ALGO-USDT.jsonl.gz` |
| ALGO-USDT | spot_taker_buy_sell | 2026-09-19T08:30:00.000Z | 2026-12-18T08:15:00.000Z | 8640 | 0 | 0 | 0 | `ALGO-USDT.jsonl.gz` |
| ALGO-USDT | open_interest_usd | 2026-09-19T08:30:00.000Z | 2026-12-18T08:15:00.000Z | 8619 | 0 | 0 | 0 | `ALGO-USDT.jsonl.gz` |
| ALGO-USDT | liquidations_long_short | 2026-09-19T08:30:00.000Z | 2026-12-18T08:15:00.000Z | 8640 | 0 | 0 | 0 | `ALGO-USDT.jsonl.gz` |
| ALGO-USDT | funding_rate_oi_weighted | 2026-09-19T08:30:00.000Z | 2026-12-18T08:15:00.000Z | 8640 | 0 | 0 | 0 | `ALGO-USDT.jsonl.gz` |
| ALICE-USDT | price_ohlc_bingx | 2026-09-18T00:00:00.000Z | 2026-12-18T08:15:00.000Z | 8770 | 0 | 0 | 0 | `ALICE-USDT.jsonl.gz` |
| ALICE-USDT | futures_taker_buy_sell | 2026-09-19T08:30:00.000Z | 2026-12-18T08:15:00.000Z | 8640 | 0 | 0 | 0 | `ALICE-USDT.jsonl.gz` |
| ALICE-USDT | spot_taker_buy_sell | 2026-09-19T08:30:00.000Z | 2026-12-18T08:15:00.000Z | 8640 | 0 | 0 | 0 | `ALICE-USDT.jsonl.gz` |
| ALICE-USDT | open_interest_usd | 2026-09-19T08:30:00.000Z | 2026-12-18T08:15:00.000Z | 8613 | 0 | 0 | 0 | `ALICE-USDT.jsonl.gz` |
| ALICE-USDT | liquidations_long_short | 2026-09-19T08:30:00.000Z | 2026-12-18T08:15:00.000Z | 8640 | 0 | 0 | 0 | `ALICE-USDT.jsonl.gz` |
| ALICE-USDT | funding_rate_oi_weighted | 2026-09-19T08:30:00.000Z | 2026-12-18T08:15:00.000Z | 8640 | 0 | 0 | 0 | `ALICE-USDT.jsonl.gz` |
| ALLO-USDT | price_ohlc_bingx | 2026-09-18T00:00:00.000Z | 2026-12-18T08:15:00.000Z | 8770 | 0 | 0 | 0 | `ALLO-USDT.jsonl.gz` |
| ALLO-USDT | futures_taker_buy_sell | 2026-09-19T08:30:00.000Z | 2026-12-18T08:15:00.000Z | 8640 | 0 | 0 | 0 | `ALLO-USDT.jsonl.gz` |
| ALLO-USDT | spot_taker_buy_sell | 2026-09-19T08:30:00.000Z | 2026-12-18T08:15:00.000Z | 8640 | 0 | 0 | 0 | `ALLO-USDT.jsonl.gz` |
| ALLO-USDT | open_interest_usd | 2026-09-19T08:30:00.000Z | 2026-12-18T08:15:00.000Z | 8617 | 0 | 0 | 0 | `ALLO-USDT.jsonl.gz` |
| ALLO-USDT | liquidations_long_short | 2026-09-19T08:30:00.000Z | 2026-12-18T08:15:00.000Z | 8640 | 0 | 0 | 0 | `ALLO-USDT.jsonl.gz` |
| ALLO-USDT | funding_rate_oi_weighted | 2026-09-19T08:30:00.000Z | 2026-12-18T08:15:00.000Z | 8640 | 0 | 0 | 0 | `ALLO-USDT.jsonl.gz` |
| ALM-USDT | price_ohlc_bingx | нет данных | нет данных | 0 | 9 | 0 | 0 | `ALM-USDT.jsonl.gz` |
| ALM-USDT | futures_taker_buy_sell | 2026-09-19T08:30:00.000Z | 2026-12-18T08:15:00.000Z | 8640 | 0 | 0 | 0 | `ALM-USDT.jsonl.gz` |
| ALM-USDT | spot_taker_buy_sell | нет данных | нет данных | 0 | 9 | 0 | 0 | `ALM-USDT.jsonl.gz` |
| ALM-USDT | open_interest_usd | 2026-12-09T05:30:00.000Z | 2026-12-18T08:15:00.000Z | 876 | 7 | 0 | 0 | `ALM-USDT.jsonl.gz` |
| ALM-USDT | liquidations_long_short | нет данных | нет данных | 0 | 9 | 0 | 0 | `ALM-USDT.jsonl.gz` |
| ALM-USDT | funding_rate_oi_weighted | 2026-12-09T05:30:00.000Z | 2026-12-18T08:15:00.000Z | 876 | 7 | 0 | 0 | `ALM-USDT.jsonl.gz` |
| ALPINE-USDT | price_ohlc_bingx | 2026-09-18T00:00:00.000Z | 2026-12-18T08:15:00.000Z | 8770 | 0 | 0 | 0 | `ALPINE-USDT.jsonl.gz` |
| ALPINE-USDT | futures_taker_buy_sell | 2026-09-19T08:30:00.000Z | 2026-12-18T08:15:00.000Z | 8640 | 0 | 0 | 0 | `ALPINE-USDT.jsonl.gz` |
| ALPINE-USDT | spot_taker_buy_sell | 2026-09-19T08:30:00.000Z | 2026-12-18T08:15:00.000Z | 8640 | 0 | 0 | 0 | `ALPINE-USDT.jsonl.gz` |
| ALPINE-USDT | open_interest_usd | 2026-09-19T08:30:00.000Z | 2026-12-18T08:15:00.000Z | 8591 | 0 | 0 | 0 | `ALPINE-USDT.jsonl.gz` |
| ALPINE-USDT | liquidations_long_short | 2026-09-19T08:30:00.000Z | 2026-12-18T08:15:00.000Z | 8640 | 0 | 0 | 0 | `ALPINE-USDT.jsonl.gz` |
| ALPINE-USDT | funding_rate_oi_weighted | 2026-09-19T08:30:00.000Z | 2026-12-18T08:15:00.000Z | 8640 | 0 | 0 | 0 | `ALPINE-USDT.jsonl.gz` |
| ALT-USDT | price_ohlc_bingx | 2026-09-18T00:00:00.000Z | 2026-12-18T08:15:00.000Z | 8770 | 0 | 0 | 0 | `ALT-USDT.jsonl.gz` |
| ALT-USDT | futures_taker_buy_sell | 2026-09-19T08:30:00.000Z | 2026-12-18T08:15:00.000Z | 8640 | 0 | 0 | 0 | `ALT-USDT.jsonl.gz` |
| ALT-USDT | spot_taker_buy_sell | 2026-09-19T08:30:00.000Z | 2026-12-18T08:15:00.000Z | 8640 | 0 | 0 | 0 | `ALT-USDT.jsonl.gz` |
| ALT-USDT | open_interest_usd | 2026-09-19T08:30:00.000Z | 2026-12-18T08:15:00.000Z | 8613 | 0 | 0 | 0 | `ALT-USDT.jsonl.gz` |
| ALT-USDT | liquidations_long_short | 2026-09-19T08:30:00.000Z | 2026-12-18T08:15:00.000Z | 8640 | 0 | 0 | 0 | `ALT-USDT.jsonl.gz` |
| ALT-USDT | funding_rate_oi_weighted | 2026-09-19T08:30:00.000Z | 2026-12-18T08:15:00.000Z | 8640 | 0 | 0 | 0 | `ALT-USDT.jsonl.gz` |
| ANIME-USDT | price_ohlc_bingx | 2026-09-18T00:00:00.000Z | 2026-12-18T08:15:00.000Z | 8770 | 0 | 0 | 0 | `ANIME-USDT.jsonl.gz` |
| ANIME-USDT | futures_taker_buy_sell | 2026-09-19T08:30:00.000Z | 2026-12-18T08:15:00.000Z | 8640 | 0 | 0 | 0 | `ANIME-USDT.jsonl.gz` |
| ANIME-USDT | spot_taker_buy_sell | 2026-09-19T08:30:00.000Z | 2026-12-18T08:15:00.000Z | 8640 | 0 | 0 | 0 | `ANIME-USDT.jsonl.gz` |
| ANIME-USDT | open_interest_usd | 2026-09-19T08:30:00.000Z | 2026-12-18T08:15:00.000Z | 8604 | 0 | 0 | 0 | `ANIME-USDT.jsonl.gz` |
| ANIME-USDT | liquidations_long_short | 2026-09-19T08:30:00.000Z | 2026-12-18T08:15:00.000Z | 8640 | 0 | 0 | 0 | `ANIME-USDT.jsonl.gz` |
| ANIME-USDT | funding_rate_oi_weighted | 2026-09-19T08:30:00.000Z | 2026-12-18T08:15:00.000Z | 8640 | 0 | 0 | 0 | `ANIME-USDT.jsonl.gz` |
| ANKR-USDT | price_ohlc_bingx | 2026-09-18T00:00:00.000Z | 2026-12-18T08:15:00.000Z | 8770 | 0 | 0 | 0 | `ANKR-USDT.jsonl.gz` |
| ANKR-USDT | futures_taker_buy_sell | 2026-09-19T08:30:00.000Z | 2026-12-18T08:15:00.000Z | 8640 | 0 | 0 | 0 | `ANKR-USDT.jsonl.gz` |
| ANKR-USDT | spot_taker_buy_sell | 2026-09-19T08:30:00.000Z | 2026-12-18T08:15:00.000Z | 8640 | 0 | 0 | 0 | `ANKR-USDT.jsonl.gz` |
| ANKR-USDT | open_interest_usd | 2026-09-19T08:30:00.000Z | 2026-12-18T08:15:00.000Z | 8611 | 0 | 0 | 0 | `ANKR-USDT.jsonl.gz` |
| ANKR-USDT | liquidations_long_short | 2026-09-19T08:30:00.000Z | 2026-12-18T08:15:00.000Z | 8640 | 0 | 0 | 0 | `ANKR-USDT.jsonl.gz` |
| ANKR-USDT | funding_rate_oi_weighted | 2026-09-19T08:30:00.000Z | 2026-12-18T08:15:00.000Z | 8640 | 0 | 0 | 0 | `ANKR-USDT.jsonl.gz` |
| APEX-USDT | price_ohlc_bingx | 2026-09-18T00:00:00.000Z | 2026-12-18T08:15:00.000Z | 8770 | 0 | 0 | 0 | `APEX-USDT.jsonl.gz` |
| APEX-USDT | futures_taker_buy_sell | 2026-09-19T08:30:00.000Z | 2026-12-18T08:15:00.000Z | 8640 | 0 | 0 | 0 | `APEX-USDT.jsonl.gz` |
| APEX-USDT | spot_taker_buy_sell | 2026-09-19T08:30:00.000Z | 2026-12-18T08:15:00.000Z | 8640 | 0 | 0 | 0 | `APEX-USDT.jsonl.gz` |
| APEX-USDT | open_interest_usd | 2026-09-19T08:30:00.000Z | 2026-12-18T08:15:00.000Z | 8617 | 0 | 0 | 0 | `APEX-USDT.jsonl.gz` |
| APEX-USDT | liquidations_long_short | 2026-09-19T08:30:00.000Z | 2026-12-18T08:15:00.000Z | 8640 | 0 | 0 | 0 | `APEX-USDT.jsonl.gz` |
| APEX-USDT | funding_rate_oi_weighted | 2026-09-19T08:30:00.000Z | 2026-12-18T08:15:00.000Z | 8640 | 0 | 0 | 0 | `APEX-USDT.jsonl.gz` |
| API3-USDT | price_ohlc_bingx | 2026-09-18T00:00:00.000Z | 2026-12-18T08:15:00.000Z | 8770 | 0 | 0 | 0 | `API3-USDT.jsonl.gz` |
| API3-USDT | futures_taker_buy_sell | 2026-09-19T08:30:00.000Z | 2026-12-18T08:15:00.000Z | 8640 | 0 | 0 | 0 | `API3-USDT.jsonl.gz` |
| API3-USDT | spot_taker_buy_sell | 2026-09-19T08:30:00.000Z | 2026-12-18T08:15:00.000Z | 8640 | 0 | 0 | 0 | `API3-USDT.jsonl.gz` |
| API3-USDT | open_interest_usd | 2026-09-19T08:30:00.000Z | 2026-12-18T08:15:00.000Z | 8608 | 0 | 0 | 0 | `API3-USDT.jsonl.gz` |
| API3-USDT | liquidations_long_short | 2026-09-19T08:30:00.000Z | 2026-12-18T08:15:00.000Z | 8640 | 0 | 0 | 0 | `API3-USDT.jsonl.gz` |
| API3-USDT | funding_rate_oi_weighted | 2026-09-19T08:30:00.000Z | 2026-12-18T08:15:00.000Z | 8640 | 0 | 0 | 0 | `API3-USDT.jsonl.gz` |
| APR-USDT | price_ohlc_bingx | 2026-09-18T00:00:00.000Z | 2026-12-18T08:15:00.000Z | 8770 | 0 | 0 | 0 | `APR-USDT.jsonl.gz` |
| APR-USDT | futures_taker_buy_sell | 2026-09-19T08:30:00.000Z | 2026-12-18T08:15:00.000Z | 8640 | 0 | 0 | 0 | `APR-USDT.jsonl.gz` |
| APR-USDT | spot_taker_buy_sell | 2026-09-19T08:30:00.000Z | 2026-12-18T08:15:00.000Z | 8640 | 0 | 0 | 0 | `APR-USDT.jsonl.gz` |
| APR-USDT | open_interest_usd | 2026-09-19T08:30:00.000Z | 2026-12-18T08:15:00.000Z | 8619 | 0 | 0 | 0 | `APR-USDT.jsonl.gz` |
| APR-USDT | liquidations_long_short | 2026-09-19T08:30:00.000Z | 2026-12-18T08:15:00.000Z | 8640 | 0 | 0 | 0 | `APR-USDT.jsonl.gz` |
| APR-USDT | funding_rate_oi_weighted | 2026-09-19T08:30:00.000Z | 2026-12-18T08:15:00.000Z | 8640 | 0 | 0 | 0 | `APR-USDT.jsonl.gz` |
| APT-USDT | price_ohlc_bingx | 2026-09-18T00:00:00.000Z | 2026-12-18T08:15:00.000Z | 8770 | 0 | 0 | 0 | `APT-USDT.jsonl.gz` |
| APT-USDT | futures_taker_buy_sell | 2026-09-19T08:45:00.000Z | 2026-12-18T08:30:00.000Z | 8640 | 0 | 0 | 0 | `APT-USDT.jsonl.gz` |
| APT-USDT | spot_taker_buy_sell | 2026-09-19T08:45:00.000Z | 2026-12-18T08:30:00.000Z | 8640 | 0 | 0 | 0 | `APT-USDT.jsonl.gz` |
| APT-USDT | open_interest_usd | 2026-09-19T08:45:00.000Z | 2026-12-18T08:30:00.000Z | 8619 | 0 | 0 | 0 | `APT-USDT.jsonl.gz` |
| APT-USDT | liquidations_long_short | 2026-09-19T08:45:00.000Z | 2026-12-18T08:30:00.000Z | 8640 | 0 | 0 | 0 | `APT-USDT.jsonl.gz` |
| APT-USDT | funding_rate_oi_weighted | 2026-09-19T08:45:00.000Z | 2026-12-18T08:30:00.000Z | 8640 | 0 | 0 | 0 | `APT-USDT.jsonl.gz` |
| AR-USDT | price_ohlc_bingx | 2026-09-18T00:00:00.000Z | 2026-12-18T08:30:00.000Z | 8771 | 0 | 0 | 0 | `AR-USDT.jsonl.gz` |
| AR-USDT | futures_taker_buy_sell | 2026-09-19T08:45:00.000Z | 2026-12-18T08:30:00.000Z | 8640 | 0 | 0 | 0 | `AR-USDT.jsonl.gz` |
| AR-USDT | spot_taker_buy_sell | 2026-09-19T08:45:00.000Z | 2026-12-18T08:30:00.000Z | 8640 | 0 | 0 | 0 | `AR-USDT.jsonl.gz` |
| AR-USDT | open_interest_usd | 2026-09-19T08:45:00.000Z | 2026-12-18T08:30:00.000Z | 8617 | 0 | 0 | 0 | `AR-USDT.jsonl.gz` |
| AR-USDT | liquidations_long_short | 2026-09-19T08:45:00.000Z | 2026-12-18T08:30:00.000Z | 8640 | 0 | 0 | 0 | `AR-USDT.jsonl.gz` |
| AR-USDT | funding_rate_oi_weighted | 2026-09-19T08:45:00.000Z | 2026-12-18T08:30:00.000Z | 8640 | 0 | 0 | 0 | `AR-USDT.jsonl.gz` |
| ARB-USDT | price_ohlc_bingx | 2026-09-18T00:00:00.000Z | 2026-12-18T08:30:00.000Z | 8771 | 0 | 0 | 1 | `ARB-USDT.jsonl.gz` |
| ARB-USDT | futures_taker_buy_sell | 2026-09-19T08:45:00.000Z | 2026-12-18T08:30:00.000Z | 8640 | 0 | 0 | 0 | `ARB-USDT.jsonl.gz` |
| ARB-USDT | spot_taker_buy_sell | 2026-09-19T08:45:00.000Z | 2026-12-18T08:30:00.000Z | 8640 | 0 | 0 | 0 | `ARB-USDT.jsonl.gz` |
| ARB-USDT | open_interest_usd | 2026-09-19T08:45:00.000Z | 2026-12-18T08:30:00.000Z | 8619 | 0 | 0 | 0 | `ARB-USDT.jsonl.gz` |
| ARB-USDT | liquidations_long_short | 2026-09-19T08:45:00.000Z | 2026-12-18T08:30:00.000Z | 8640 | 0 | 0 | 0 | `ARB-USDT.jsonl.gz` |
| ARB-USDT | funding_rate_oi_weighted | 2026-09-19T08:45:00.000Z | 2026-12-18T08:30:00.000Z | 8640 | 0 | 0 | 0 | `ARB-USDT.jsonl.gz` |
| ARC-USDT | price_ohlc_bingx | 2026-09-18T00:00:00.000Z | 2026-12-18T08:30:00.000Z | 8771 | 0 | 0 | 0 | `ARC-USDT.jsonl.gz` |
| ARC-USDT | futures_taker_buy_sell | 2026-09-19T08:45:00.000Z | 2026-12-18T08:30:00.000Z | 8640 | 0 | 0 | 0 | `ARC-USDT.jsonl.gz` |
| ARC-USDT | spot_taker_buy_sell | 2026-09-19T08:45:00.000Z | 2026-12-18T08:30:00.000Z | 8640 | 0 | 0 | 0 | `ARC-USDT.jsonl.gz` |
| ARC-USDT | open_interest_usd | 2026-09-19T08:45:00.000Z | 2026-12-18T08:30:00.000Z | 8619 | 0 | 0 | 0 | `ARC-USDT.jsonl.gz` |
| ARC-USDT | liquidations_long_short | 2026-09-19T08:45:00.000Z | 2026-12-18T08:30:00.000Z | 8640 | 0 | 0 | 0 | `ARC-USDT.jsonl.gz` |
| ARC-USDT | funding_rate_oi_weighted | 2026-09-19T08:45:00.000Z | 2026-12-18T08:30:00.000Z | 8640 | 0 | 0 | 1 | `ARC-USDT.jsonl.gz` |
| ARIA-USDT | price_ohlc_bingx | 2026-09-18T00:00:00.000Z | 2026-12-18T08:30:00.000Z | 8771 | 0 | 0 | 2 | `ARIA-USDT.jsonl.gz` |
| ARIA-USDT | futures_taker_buy_sell | 2026-09-19T08:45:00.000Z | 2026-12-18T08:30:00.000Z | 8640 | 0 | 0 | 0 | `ARIA-USDT.jsonl.gz` |
| ARIA-USDT | spot_taker_buy_sell | 2026-09-19T08:45:00.000Z | 2026-12-18T08:30:00.000Z | 8640 | 0 | 0 | 0 | `ARIA-USDT.jsonl.gz` |
| ARIA-USDT | open_interest_usd | 2026-09-19T08:45:00.000Z | 2026-12-18T08:30:00.000Z | 8621 | 0 | 0 | 1 | `ARIA-USDT.jsonl.gz` |
| ARIA-USDT | liquidations_long_short | 2026-09-19T08:45:00.000Z | 2026-12-18T08:30:00.000Z | 8640 | 0 | 0 | 0 | `ARIA-USDT.jsonl.gz` |
| ARIA-USDT | funding_rate_oi_weighted | 2026-09-19T08:45:00.000Z | 2026-12-18T08:30:00.000Z | 8640 | 0 | 0 | 0 | `ARIA-USDT.jsonl.gz` |
| ARK-USDT | price_ohlc_bingx | 2026-09-18T00:00:00.000Z | 2026-12-18T08:30:00.000Z | 8771 | 0 | 0 | 0 | `ARK-USDT.jsonl.gz` |
| ARK-USDT | futures_taker_buy_sell | 2026-09-19T08:45:00.000Z | 2026-12-18T08:30:00.000Z | 8640 | 0 | 0 | 0 | `ARK-USDT.jsonl.gz` |
| ARK-USDT | spot_taker_buy_sell | 2026-09-19T08:45:00.000Z | 2026-12-18T08:30:00.000Z | 8640 | 0 | 0 | 0 | `ARK-USDT.jsonl.gz` |
| ARK-USDT | open_interest_usd | 2026-09-19T08:45:00.000Z | 2026-12-18T08:30:00.000Z | 8619 | 0 | 0 | 0 | `ARK-USDT.jsonl.gz` |
| ARK-USDT | liquidations_long_short | 2026-09-19T08:45:00.000Z | 2026-12-18T08:30:00.000Z | 8640 | 0 | 0 | 0 | `ARK-USDT.jsonl.gz` |
| ARK-USDT | funding_rate_oi_weighted | 2026-09-19T08:45:00.000Z | 2026-12-18T08:30:00.000Z | 8640 | 0 | 0 | 0 | `ARK-USDT.jsonl.gz` |
| ARKM-USDT | price_ohlc_bingx | 2026-09-18T00:00:00.000Z | 2026-12-18T08:30:00.000Z | 8771 | 0 | 0 | 0 | `ARKM-USDT.jsonl.gz` |
| ARKM-USDT | futures_taker_buy_sell | 2026-09-19T08:45:00.000Z | 2026-12-18T08:30:00.000Z | 8640 | 0 | 0 | 0 | `ARKM-USDT.jsonl.gz` |
| ARKM-USDT | spot_taker_buy_sell | 2026-09-19T08:45:00.000Z | 2026-12-18T08:30:00.000Z | 8640 | 0 | 0 | 0 | `ARKM-USDT.jsonl.gz` |
| ARKM-USDT | open_interest_usd | 2026-09-19T08:45:00.000Z | 2026-12-18T08:30:00.000Z | 8606 | 0 | 0 | 0 | `ARKM-USDT.jsonl.gz` |
| ARKM-USDT | liquidations_long_short | 2026-09-19T08:45:00.000Z | 2026-12-18T08:30:00.000Z | 8640 | 0 | 0 | 0 | `ARKM-USDT.jsonl.gz` |
| ARKM-USDT | funding_rate_oi_weighted | 2026-09-19T08:45:00.000Z | 2026-12-18T08:30:00.000Z | 8640 | 0 | 0 | 0 | `ARKM-USDT.jsonl.gz` |
| ARPA-USDT | price_ohlc_bingx | 2026-09-18T00:00:00.000Z | 2026-12-18T08:30:00.000Z | 8771 | 0 | 0 | 0 | `ARPA-USDT.jsonl.gz` |
| ARPA-USDT | futures_taker_buy_sell | 2026-09-19T08:45:00.000Z | 2026-12-18T08:30:00.000Z | 8640 | 0 | 0 | 0 | `ARPA-USDT.jsonl.gz` |
| ARPA-USDT | spot_taker_buy_sell | 2026-09-19T08:45:00.000Z | 2026-12-18T08:30:00.000Z | 8640 | 0 | 0 | 0 | `ARPA-USDT.jsonl.gz` |
| ARPA-USDT | open_interest_usd | 2026-09-19T08:45:00.000Z | 2026-12-18T08:30:00.000Z | 8173 | 0 | 0 | 0 | `ARPA-USDT.jsonl.gz` |
| ARPA-USDT | liquidations_long_short | 2026-09-19T08:45:00.000Z | 2026-12-18T08:30:00.000Z | 8640 | 0 | 0 | 0 | `ARPA-USDT.jsonl.gz` |
| ARPA-USDT | funding_rate_oi_weighted | 2026-09-19T08:45:00.000Z | 2026-12-18T08:30:00.000Z | 8640 | 0 | 0 | 0 | `ARPA-USDT.jsonl.gz` |
| ARX-USDT | price_ohlc_bingx | 2026-09-18T00:00:00.000Z | 2026-12-18T08:30:00.000Z | 8771 | 0 | 0 | 0 | `ARX-USDT.jsonl.gz` |
| ARX-USDT | futures_taker_buy_sell | 2026-09-19T08:45:00.000Z | 2026-12-18T08:30:00.000Z | 8640 | 0 | 0 | 0 | `ARX-USDT.jsonl.gz` |
| ARX-USDT | spot_taker_buy_sell | 2026-09-19T08:45:00.000Z | 2026-12-18T08:30:00.000Z | 8640 | 0 | 0 | 0 | `ARX-USDT.jsonl.gz` |
| ARX-USDT | open_interest_usd | 2026-09-19T08:45:00.000Z | 2026-12-18T08:30:00.000Z | 8617 | 0 | 0 | 0 | `ARX-USDT.jsonl.gz` |
| ARX-USDT | liquidations_long_short | 2026-09-19T08:45:00.000Z | 2026-12-18T08:30:00.000Z | 8640 | 0 | 0 | 0 | `ARX-USDT.jsonl.gz` |
| ARX-USDT | funding_rate_oi_weighted | 2026-09-19T08:45:00.000Z | 2026-12-18T08:30:00.000Z | 8640 | 0 | 0 | 0 | `ARX-USDT.jsonl.gz` |
| ASR-USDT | price_ohlc_bingx | 2026-09-18T00:00:00.000Z | 2026-12-18T08:30:00.000Z | 8771 | 0 | 0 | 0 | `ASR-USDT.jsonl.gz` |
| ASR-USDT | futures_taker_buy_sell | 2026-09-19T08:45:00.000Z | 2026-12-18T08:30:00.000Z | 8640 | 0 | 0 | 0 | `ASR-USDT.jsonl.gz` |
| ASR-USDT | spot_taker_buy_sell | 2026-09-19T08:45:00.000Z | 2026-12-18T08:30:00.000Z | 8640 | 0 | 0 | 0 | `ASR-USDT.jsonl.gz` |
| ASR-USDT | open_interest_usd | 2026-09-19T08:45:00.000Z | 2026-12-18T08:30:00.000Z | 8605 | 0 | 0 | 0 | `ASR-USDT.jsonl.gz` |
| ASR-USDT | liquidations_long_short | 2026-09-19T08:45:00.000Z | 2026-12-18T08:30:00.000Z | 8640 | 0 | 0 | 0 | `ASR-USDT.jsonl.gz` |
| ASR-USDT | funding_rate_oi_weighted | 2026-09-19T08:45:00.000Z | 2026-12-18T08:30:00.000Z | 8640 | 0 | 0 | 0 | `ASR-USDT.jsonl.gz` |
| ASTER-USDT | price_ohlc_bingx | 2026-09-18T00:00:00.000Z | 2026-12-18T08:30:00.000Z | 8771 | 0 | 0 | 0 | `ASTER-USDT.jsonl.gz` |
| ASTER-USDT | futures_taker_buy_sell | 2026-09-19T08:45:00.000Z | 2026-12-18T08:30:00.000Z | 8640 | 0 | 0 | 0 | `ASTER-USDT.jsonl.gz` |
| ASTER-USDT | spot_taker_buy_sell | 2026-09-19T08:45:00.000Z | 2026-12-18T08:30:00.000Z | 8640 | 0 | 0 | 0 | `ASTER-USDT.jsonl.gz` |
| ASTER-USDT | open_interest_usd | 2026-09-19T08:45:00.000Z | 2026-12-18T08:30:00.000Z | 8617 | 0 | 0 | 0 | `ASTER-USDT.jsonl.gz` |
| ASTER-USDT | liquidations_long_short | 2026-09-19T08:45:00.000Z | 2026-12-18T08:30:00.000Z | 8640 | 0 | 0 | 0 | `ASTER-USDT.jsonl.gz` |
| ASTER-USDT | funding_rate_oi_weighted | 2026-09-19T08:45:00.000Z | 2026-12-18T08:30:00.000Z | 8640 | 0 | 0 | 0 | `ASTER-USDT.jsonl.gz` |
| ASTR-USDT | price_ohlc_bingx | 2026-09-18T00:00:00.000Z | 2026-12-18T08:30:00.000Z | 8771 | 0 | 0 | 0 | `ASTR-USDT.jsonl.gz` |
| ASTR-USDT | futures_taker_buy_sell | 2026-09-19T08:45:00.000Z | 2026-12-18T08:30:00.000Z | 8640 | 0 | 0 | 0 | `ASTR-USDT.jsonl.gz` |
| ASTR-USDT | spot_taker_buy_sell | 2026-09-19T08:45:00.000Z | 2026-12-18T08:30:00.000Z | 8640 | 0 | 0 | 0 | `ASTR-USDT.jsonl.gz` |
| ASTR-USDT | open_interest_usd | 2026-09-19T08:45:00.000Z | 2026-12-18T08:30:00.000Z | 8613 | 0 | 0 | 0 | `ASTR-USDT.jsonl.gz` |
| ASTR-USDT | liquidations_long_short | 2026-09-19T08:45:00.000Z | 2026-12-18T08:30:00.000Z | 8640 | 0 | 0 | 0 | `ASTR-USDT.jsonl.gz` |
| ASTR-USDT | funding_rate_oi_weighted | 2026-09-19T08:45:00.000Z | 2026-12-18T08:30:00.000Z | 8640 | 0 | 0 | 0 | `ASTR-USDT.jsonl.gz` |
| AT-USDT | price_ohlc_bingx | 2026-09-18T00:00:00.000Z | 2026-12-18T08:30:00.000Z | 8771 | 0 | 0 | 0 | `AT-USDT.jsonl.gz` |
| AT-USDT | futures_taker_buy_sell | 2026-09-19T08:45:00.000Z | 2026-12-18T08:30:00.000Z | 8640 | 0 | 0 | 0 | `AT-USDT.jsonl.gz` |
| AT-USDT | spot_taker_buy_sell | 2026-09-19T08:45:00.000Z | 2026-12-18T08:30:00.000Z | 8640 | 0 | 0 | 0 | `AT-USDT.jsonl.gz` |
| AT-USDT | open_interest_usd | 2026-09-19T08:45:00.000Z | 2026-12-18T08:30:00.000Z | 8618 | 0 | 0 | 0 | `AT-USDT.jsonl.gz` |
| AT-USDT | liquidations_long_short | 2026-09-19T08:45:00.000Z | 2026-12-18T08:30:00.000Z | 8640 | 0 | 0 | 0 | `AT-USDT.jsonl.gz` |
| AT-USDT | funding_rate_oi_weighted | 2026-09-19T08:45:00.000Z | 2026-12-18T08:30:00.000Z | 8640 | 0 | 0 | 0 | `AT-USDT.jsonl.gz` |
| ATH-USDT | price_ohlc_bingx | 2026-09-18T00:00:00.000Z | 2026-12-18T08:30:00.000Z | 8771 | 0 | 0 | 0 | `ATH-USDT.jsonl.gz` |
| ATH-USDT | futures_taker_buy_sell | 2026-09-19T08:45:00.000Z | 2026-12-18T08:30:00.000Z | 8640 | 0 | 0 | 0 | `ATH-USDT.jsonl.gz` |
| ATH-USDT | spot_taker_buy_sell | 2026-09-19T08:45:00.000Z | 2026-12-18T08:30:00.000Z | 8640 | 0 | 0 | 0 | `ATH-USDT.jsonl.gz` |
| ATH-USDT | open_interest_usd | 2026-09-19T08:45:00.000Z | 2026-12-18T08:30:00.000Z | 8617 | 0 | 0 | 0 | `ATH-USDT.jsonl.gz` |
| ATH-USDT | liquidations_long_short | 2026-09-19T08:45:00.000Z | 2026-12-18T08:30:00.000Z | 8640 | 0 | 0 | 0 | `ATH-USDT.jsonl.gz` |
| ATH-USDT | funding_rate_oi_weighted | 2026-09-19T08:45:00.000Z | 2026-12-18T08:30:00.000Z | 8640 | 0 | 0 | 0 | `ATH-USDT.jsonl.gz` |
| ATOM-USDT | price_ohlc_bingx | 2026-09-18T00:00:00.000Z | 2026-12-18T08:30:00.000Z | 8771 | 0 | 0 | 0 | `ATOM-USDT.jsonl.gz` |
| ATOM-USDT | futures_taker_buy_sell | 2026-09-19T08:45:00.000Z | 2026-12-18T08:30:00.000Z | 8640 | 0 | 0 | 0 | `ATOM-USDT.jsonl.gz` |
| ATOM-USDT | spot_taker_buy_sell | 2026-09-19T08:45:00.000Z | 2026-12-18T08:30:00.000Z | 8640 | 0 | 0 | 0 | `ATOM-USDT.jsonl.gz` |
| ATOM-USDT | open_interest_usd | 2026-09-19T08:45:00.000Z | 2026-12-18T08:30:00.000Z | 8619 | 0 | 0 | 0 | `ATOM-USDT.jsonl.gz` |
| ATOM-USDT | liquidations_long_short | 2026-09-19T08:45:00.000Z | 2026-12-18T08:30:00.000Z | 8640 | 0 | 0 | 0 | `ATOM-USDT.jsonl.gz` |
| ATOM-USDT | funding_rate_oi_weighted | 2026-09-19T08:45:00.000Z | 2026-12-18T08:30:00.000Z | 8640 | 0 | 0 | 0 | `ATOM-USDT.jsonl.gz` |
| AUCTION-USDT | price_ohlc_bingx | 2026-09-18T00:00:00.000Z | 2026-12-18T08:30:00.000Z | 8771 | 0 | 0 | 0 | `AUCTION-USDT.jsonl.gz` |
| AUCTION-USDT | futures_taker_buy_sell | 2026-09-19T08:45:00.000Z | 2026-12-18T08:30:00.000Z | 8640 | 0 | 0 | 0 | `AUCTION-USDT.jsonl.gz` |
| AUCTION-USDT | spot_taker_buy_sell | 2026-09-19T08:45:00.000Z | 2026-12-18T08:30:00.000Z | 8640 | 0 | 0 | 0 | `AUCTION-USDT.jsonl.gz` |
| AUCTION-USDT | open_interest_usd | 2026-09-19T08:45:00.000Z | 2026-12-18T08:30:00.000Z | 8619 | 0 | 0 | 0 | `AUCTION-USDT.jsonl.gz` |
| AUCTION-USDT | liquidations_long_short | 2026-09-19T08:45:00.000Z | 2026-12-18T08:30:00.000Z | 8640 | 0 | 0 | 0 | `AUCTION-USDT.jsonl.gz` |
| AUCTION-USDT | funding_rate_oi_weighted | 2026-09-19T08:45:00.000Z | 2026-12-18T08:30:00.000Z | 8640 | 0 | 0 | 0 | `AUCTION-USDT.jsonl.gz` |
| AVA-USDT | price_ohlc_bingx | 2026-09-18T00:00:00.000Z | 2026-12-18T08:30:00.000Z | 8771 | 0 | 0 | 0 | `AVA-USDT.jsonl.gz` |
| AVA-USDT | futures_taker_buy_sell | 2026-09-19T08:45:00.000Z | 2026-12-18T08:30:00.000Z | 8640 | 0 | 0 | 0 | `AVA-USDT.jsonl.gz` |
| AVA-USDT | spot_taker_buy_sell | 2026-09-19T08:45:00.000Z | 2026-12-18T08:30:00.000Z | 8640 | 0 | 0 | 0 | `AVA-USDT.jsonl.gz` |
| AVA-USDT | open_interest_usd | 2026-09-19T08:45:00.000Z | 2026-12-18T08:30:00.000Z | 8589 | 0 | 0 | 0 | `AVA-USDT.jsonl.gz` |
| AVA-USDT | liquidations_long_short | 2026-09-19T08:45:00.000Z | 2026-12-18T08:30:00.000Z | 8640 | 0 | 0 | 0 | `AVA-USDT.jsonl.gz` |
| AVA-USDT | funding_rate_oi_weighted | 2026-09-19T08:45:00.000Z | 2026-12-18T08:30:00.000Z | 8640 | 0 | 0 | 0 | `AVA-USDT.jsonl.gz` |
| AVAAI-USDT | price_ohlc_bingx | 2026-09-18T00:00:00.000Z | 2026-12-18T08:30:00.000Z | 8771 | 0 | 0 | 0 | `AVAAI-USDT.jsonl.gz` |
| AVAAI-USDT | futures_taker_buy_sell | 2026-09-19T08:45:00.000Z | 2026-12-18T08:30:00.000Z | 8640 | 0 | 0 | 0 | `AVAAI-USDT.jsonl.gz` |
| AVAAI-USDT | spot_taker_buy_sell | 2026-09-19T08:45:00.000Z | 2026-12-18T08:30:00.000Z | 8640 | 0 | 0 | 0 | `AVAAI-USDT.jsonl.gz` |
| AVAAI-USDT | open_interest_usd | 2026-09-19T08:45:00.000Z | 2026-12-18T08:30:00.000Z | 8607 | 0 | 0 | 0 | `AVAAI-USDT.jsonl.gz` |
| AVAAI-USDT | liquidations_long_short | 2026-09-19T08:45:00.000Z | 2026-12-18T08:30:00.000Z | 8640 | 0 | 0 | 0 | `AVAAI-USDT.jsonl.gz` |
| AVAAI-USDT | funding_rate_oi_weighted | 2026-09-19T08:45:00.000Z | 2026-12-18T08:30:00.000Z | 8640 | 0 | 0 | 0 | `AVAAI-USDT.jsonl.gz` |
| AVAX-USDT | price_ohlc_bingx | 2026-09-18T00:00:00.000Z | 2026-12-18T08:30:00.000Z | 8771 | 0 | 0 | 0 | `AVAX-USDT.jsonl.gz` |
| AVAX-USDT | futures_taker_buy_sell | 2026-09-19T08:45:00.000Z | 2026-12-18T08:30:00.000Z | 8640 | 0 | 0 | 0 | `AVAX-USDT.jsonl.gz` |
| AVAX-USDT | spot_taker_buy_sell | 2026-09-19T08:45:00.000Z | 2026-12-18T08:30:00.000Z | 8640 | 0 | 0 | 0 | `AVAX-USDT.jsonl.gz` |
| AVAX-USDT | open_interest_usd | 2026-09-19T08:45:00.000Z | 2026-12-18T08:30:00.000Z | 8617 | 0 | 0 | 0 | `AVAX-USDT.jsonl.gz` |
| AVAX-USDT | liquidations_long_short | 2026-09-19T08:45:00.000Z | 2026-12-18T08:30:00.000Z | 8640 | 0 | 0 | 0 | `AVAX-USDT.jsonl.gz` |
| AVAX-USDT | funding_rate_oi_weighted | 2026-09-19T08:45:00.000Z | 2026-12-18T08:30:00.000Z | 8640 | 0 | 0 | 0 | `AVAX-USDT.jsonl.gz` |
| AVNT-USDT | price_ohlc_bingx | 2026-09-18T00:00:00.000Z | 2026-12-18T08:30:00.000Z | 8771 | 0 | 0 | 0 | `AVNT-USDT.jsonl.gz` |
| AVNT-USDT | futures_taker_buy_sell | 2026-09-19T08:45:00.000Z | 2026-12-18T08:30:00.000Z | 8640 | 0 | 0 | 0 | `AVNT-USDT.jsonl.gz` |
| AVNT-USDT | spot_taker_buy_sell | 2026-09-19T08:45:00.000Z | 2026-12-18T08:30:00.000Z | 8640 | 0 | 0 | 0 | `AVNT-USDT.jsonl.gz` |
| AVNT-USDT | open_interest_usd | 2026-09-19T08:45:00.000Z | 2026-12-18T08:30:00.000Z | 8600 | 0 | 0 | 0 | `AVNT-USDT.jsonl.gz` |
| AVNT-USDT | liquidations_long_short | 2026-09-19T08:45:00.000Z | 2026-12-18T08:30:00.000Z | 8640 | 0 | 0 | 0 | `AVNT-USDT.jsonl.gz` |
| AVNT-USDT | funding_rate_oi_weighted | 2026-09-19T08:45:00.000Z | 2026-12-18T08:30:00.000Z | 8640 | 0 | 0 | 0 | `AVNT-USDT.jsonl.gz` |
| AWE-USDT | price_ohlc_bingx | 2026-09-18T00:00:00.000Z | 2026-12-18T08:30:00.000Z | 8771 | 0 | 0 | 0 | `AWE-USDT.jsonl.gz` |
| AWE-USDT | futures_taker_buy_sell | 2026-09-19T08:45:00.000Z | 2026-12-18T08:30:00.000Z | 8640 | 0 | 0 | 0 | `AWE-USDT.jsonl.gz` |
| AWE-USDT | spot_taker_buy_sell | 2026-09-19T08:45:00.000Z | 2026-12-18T08:30:00.000Z | 8640 | 0 | 0 | 0 | `AWE-USDT.jsonl.gz` |
| AWE-USDT | open_interest_usd | 2026-09-19T08:45:00.000Z | 2026-12-18T08:30:00.000Z | 8604 | 0 | 0 | 0 | `AWE-USDT.jsonl.gz` |
| AWE-USDT | liquidations_long_short | 2026-09-19T09:00:00.000Z | 2026-12-18T08:45:00.000Z | 8640 | 0 | 0 | 0 | `AWE-USDT.jsonl.gz` |
| AWE-USDT | funding_rate_oi_weighted | 2026-09-19T09:00:00.000Z | 2026-12-18T08:45:00.000Z | 8640 | 0 | 0 | 0 | `AWE-USDT.jsonl.gz` |
| AXIS-USDT | price_ohlc_bingx | 2026-11-30T07:45:00.000Z | 2026-12-18T08:45:00.000Z | 1733 | 7 | 0 | 0 | `AXIS-USDT.jsonl.gz` |
| AXIS-USDT | futures_taker_buy_sell | 2026-09-19T09:00:00.000Z | 2026-12-18T08:45:00.000Z | 8640 | 0 | 0 | 0 | `AXIS-USDT.jsonl.gz` |
| AXIS-USDT | spot_taker_buy_sell | 2026-09-19T09:00:00.000Z | 2026-12-18T08:45:00.000Z | 8640 | 0 | 0 | 0 | `AXIS-USDT.jsonl.gz` |
| AXIS-USDT | open_interest_usd | 2026-10-21T12:30:00.000Z | 2026-12-18T08:45:00.000Z | 5533 | 3 | 0 | 0 | `AXIS-USDT.jsonl.gz` |
| AXIS-USDT | liquidations_long_short | 2026-09-19T09:00:00.000Z | 2026-12-18T08:45:00.000Z | 8640 | 0 | 0 | 0 | `AXIS-USDT.jsonl.gz` |
| AXIS-USDT | funding_rate_oi_weighted | 2026-10-21T12:30:00.000Z | 2026-12-18T08:45:00.000Z | 5554 | 3 | 0 | 0 | `AXIS-USDT.jsonl.gz` |
| AXL-USDT | price_ohlc_bingx | 2026-09-18T00:00:00.000Z | 2026-12-18T08:45:00.000Z | 8772 | 0 | 0 | 0 | `AXL-USDT.jsonl.gz` |
| AXL-USDT | futures_taker_buy_sell | 2026-09-19T09:00:00.000Z | 2026-12-18T08:45:00.000Z | 8640 | 0 | 0 | 0 | `AXL-USDT.jsonl.gz` |
| AXL-USDT | spot_taker_buy_sell | 2026-09-19T09:00:00.000Z | 2026-12-18T08:45:00.000Z | 8640 | 0 | 0 | 0 | `AXL-USDT.jsonl.gz` |
| AXL-USDT | open_interest_usd | 2026-09-19T09:00:00.000Z | 2026-12-18T08:45:00.000Z | 8617 | 0 | 0 | 0 | `AXL-USDT.jsonl.gz` |
| AXL-USDT | liquidations_long_short | 2026-09-19T09:00:00.000Z | 2026-12-18T08:45:00.000Z | 8640 | 0 | 0 | 0 | `AXL-USDT.jsonl.gz` |
| AXL-USDT | funding_rate_oi_weighted | 2026-09-19T09:00:00.000Z | 2026-12-18T08:45:00.000Z | 8640 | 0 | 0 | 0 | `AXL-USDT.jsonl.gz` |
| AXS-USDT | price_ohlc_bingx | 2026-09-18T00:00:00.000Z | 2026-12-18T08:45:00.000Z | 8772 | 0 | 0 | 0 | `AXS-USDT.jsonl.gz` |
| AXS-USDT | futures_taker_buy_sell | 2026-09-19T09:00:00.000Z | 2026-12-18T08:45:00.000Z | 8640 | 0 | 0 | 0 | `AXS-USDT.jsonl.gz` |
| AXS-USDT | spot_taker_buy_sell | 2026-09-19T09:00:00.000Z | 2026-12-18T08:45:00.000Z | 8640 | 0 | 0 | 0 | `AXS-USDT.jsonl.gz` |
| AXS-USDT | open_interest_usd | 2026-09-19T09:00:00.000Z | 2026-12-18T08:45:00.000Z | 8619 | 0 | 0 | 0 | `AXS-USDT.jsonl.gz` |
| AXS-USDT | liquidations_long_short | 2026-09-19T09:00:00.000Z | 2026-12-18T08:45:00.000Z | 8640 | 0 | 0 | 0 | `AXS-USDT.jsonl.gz` |
| AXS-USDT | funding_rate_oi_weighted | 2026-09-19T09:00:00.000Z | 2026-12-18T08:45:00.000Z | 8640 | 0 | 0 | 0 | `AXS-USDT.jsonl.gz` |
| AZTEC-USDT | price_ohlc_bingx | 2026-09-18T00:00:00.000Z | 2026-12-18T08:45:00.000Z | 8772 | 0 | 0 | 0 | `AZTEC-USDT.jsonl.gz` |
| AZTEC-USDT | futures_taker_buy_sell | 2026-09-19T09:00:00.000Z | 2026-12-18T08:45:00.000Z | 8640 | 0 | 0 | 0 | `AZTEC-USDT.jsonl.gz` |
| AZTEC-USDT | spot_taker_buy_sell | 2026-09-19T09:00:00.000Z | 2026-12-18T08:45:00.000Z | 8640 | 0 | 0 | 0 | `AZTEC-USDT.jsonl.gz` |
| AZTEC-USDT | open_interest_usd | 2026-09-19T09:00:00.000Z | 2026-12-18T08:45:00.000Z | 8619 | 0 | 0 | 0 | `AZTEC-USDT.jsonl.gz` |
| AZTEC-USDT | liquidations_long_short | 2026-09-19T09:00:00.000Z | 2026-12-18T08:45:00.000Z | 8640 | 0 | 0 | 0 | `AZTEC-USDT.jsonl.gz` |
| AZTEC-USDT | funding_rate_oi_weighted | 2026-09-19T09:00:00.000Z | 2026-12-18T08:45:00.000Z | 8640 | 0 | 0 | 0 | `AZTEC-USDT.jsonl.gz` |
| B-USDT | price_ohlc_bingx | 2026-09-18T00:00:00.000Z | 2026-12-18T08:45:00.000Z | 8772 | 0 | 0 | 0 | `B-USDT.jsonl.gz` |
| B-USDT | futures_taker_buy_sell | 2026-09-19T09:00:00.000Z | 2026-12-18T08:45:00.000Z | 8640 | 0 | 0 | 0 | `B-USDT.jsonl.gz` |
| B-USDT | spot_taker_buy_sell | 2026-09-19T09:00:00.000Z | 2026-12-18T08:45:00.000Z | 8640 | 0 | 0 | 0 | `B-USDT.jsonl.gz` |
| B-USDT | open_interest_usd | 2026-09-19T09:00:00.000Z | 2026-12-18T08:45:00.000Z | 8611 | 0 | 0 | 0 | `B-USDT.jsonl.gz` |
| B-USDT | liquidations_long_short | 2026-09-19T09:00:00.000Z | 2026-12-18T08:45:00.000Z | 8640 | 0 | 0 | 0 | `B-USDT.jsonl.gz` |
| B-USDT | funding_rate_oi_weighted | 2026-09-19T09:00:00.000Z | 2026-12-18T08:45:00.000Z | 8640 | 0 | 0 | 0 | `B-USDT.jsonl.gz` |
| B2-USDT | price_ohlc_bingx | 2026-09-18T00:00:00.000Z | 2026-12-18T08:45:00.000Z | 8772 | 0 | 0 | 0 | `B2-USDT.jsonl.gz` |
| B2-USDT | futures_taker_buy_sell | 2026-09-19T09:00:00.000Z | 2026-12-18T08:45:00.000Z | 8640 | 0 | 0 | 0 | `B2-USDT.jsonl.gz` |
| B2-USDT | spot_taker_buy_sell | 2026-09-19T09:00:00.000Z | 2026-12-18T08:45:00.000Z | 8640 | 0 | 0 | 0 | `B2-USDT.jsonl.gz` |
| B2-USDT | open_interest_usd | 2026-09-19T09:00:00.000Z | 2026-12-18T08:45:00.000Z | 8619 | 0 | 0 | 0 | `B2-USDT.jsonl.gz` |
| B2-USDT | liquidations_long_short | 2026-09-19T09:00:00.000Z | 2026-12-18T08:45:00.000Z | 8640 | 0 | 0 | 0 | `B2-USDT.jsonl.gz` |
| B2-USDT | funding_rate_oi_weighted | 2026-09-19T09:00:00.000Z | 2026-12-18T08:45:00.000Z | 8640 | 0 | 0 | 0 | `B2-USDT.jsonl.gz` |
| BABY-USDT | price_ohlc_bingx | 2026-09-18T00:00:00.000Z | 2026-12-18T08:45:00.000Z | 8772 | 0 | 0 | 0 | `BABY-USDT.jsonl.gz` |
| BABY-USDT | futures_taker_buy_sell | 2026-09-19T09:00:00.000Z | 2026-12-18T08:45:00.000Z | 8640 | 0 | 0 | 0 | `BABY-USDT.jsonl.gz` |
| BABY-USDT | spot_taker_buy_sell | 2026-09-19T09:00:00.000Z | 2026-12-18T08:45:00.000Z | 8640 | 0 | 0 | 0 | `BABY-USDT.jsonl.gz` |
| BABY-USDT | open_interest_usd | 2026-09-19T09:00:00.000Z | 2026-12-18T08:45:00.000Z | 8611 | 0 | 0 | 0 | `BABY-USDT.jsonl.gz` |
| BABY-USDT | liquidations_long_short | 2026-09-19T09:00:00.000Z | 2026-12-18T08:45:00.000Z | 8640 | 0 | 0 | 0 | `BABY-USDT.jsonl.gz` |
| BABY-USDT | funding_rate_oi_weighted | 2026-09-19T09:00:00.000Z | 2026-12-18T08:45:00.000Z | 8640 | 0 | 0 | 0 | `BABY-USDT.jsonl.gz` |
| BANANA-USDT | price_ohlc_bingx | 2026-09-18T00:00:00.000Z | 2026-12-18T08:45:00.000Z | 8772 | 0 | 0 | 0 | `BANANA-USDT.jsonl.gz` |
| BANANA-USDT | futures_taker_buy_sell | 2026-09-19T09:00:00.000Z | 2026-12-18T08:45:00.000Z | 8640 | 0 | 0 | 0 | `BANANA-USDT.jsonl.gz` |
| BANANA-USDT | spot_taker_buy_sell | 2026-09-19T09:00:00.000Z | 2026-12-18T08:45:00.000Z | 8640 | 0 | 0 | 0 | `BANANA-USDT.jsonl.gz` |
| BANANA-USDT | open_interest_usd | 2026-09-19T09:00:00.000Z | 2026-12-18T08:45:00.000Z | 8618 | 0 | 0 | 0 | `BANANA-USDT.jsonl.gz` |
| BANANA-USDT | liquidations_long_short | 2026-09-19T09:00:00.000Z | 2026-12-18T08:45:00.000Z | 8640 | 0 | 0 | 0 | `BANANA-USDT.jsonl.gz` |
| BANANA-USDT | funding_rate_oi_weighted | 2026-09-19T09:00:00.000Z | 2026-12-18T08:45:00.000Z | 8640 | 0 | 0 | 0 | `BANANA-USDT.jsonl.gz` |
| BANANAS31-USDT | price_ohlc_bingx | 2026-09-18T00:00:00.000Z | 2026-12-18T08:45:00.000Z | 8772 | 0 | 0 | 0 | `BANANAS31-USDT.jsonl.gz` |
| BANANAS31-USDT | futures_taker_buy_sell | 2026-09-19T09:00:00.000Z | 2026-12-18T08:45:00.000Z | 8640 | 0 | 0 | 0 | `BANANAS31-USDT.jsonl.gz` |
| BANANAS31-USDT | spot_taker_buy_sell | 2026-09-19T09:00:00.000Z | 2026-12-18T08:45:00.000Z | 8640 | 0 | 0 | 0 | `BANANAS31-USDT.jsonl.gz` |
| BANANAS31-USDT | open_interest_usd | 2026-09-19T09:00:00.000Z | 2026-12-18T08:45:00.000Z | 8596 | 0 | 0 | 0 | `BANANAS31-USDT.jsonl.gz` |
| BANANAS31-USDT | liquidations_long_short | 2026-09-19T09:00:00.000Z | 2026-12-18T08:45:00.000Z | 8640 | 0 | 0 | 0 | `BANANAS31-USDT.jsonl.gz` |
| BANANAS31-USDT | funding_rate_oi_weighted | 2026-09-19T09:00:00.000Z | 2026-12-18T08:45:00.000Z | 8640 | 0 | 0 | 0 | `BANANAS31-USDT.jsonl.gz` |
| BANK-USDT | price_ohlc_bingx | 2026-09-18T00:00:00.000Z | 2026-12-18T08:45:00.000Z | 8772 | 0 | 0 | 0 | `BANK-USDT.jsonl.gz` |
| BANK-USDT | futures_taker_buy_sell | 2026-09-19T09:00:00.000Z | 2026-12-18T08:45:00.000Z | 8640 | 0 | 0 | 0 | `BANK-USDT.jsonl.gz` |
| BANK-USDT | spot_taker_buy_sell | 2026-09-19T09:00:00.000Z | 2026-12-18T08:45:00.000Z | 8640 | 0 | 0 | 0 | `BANK-USDT.jsonl.gz` |
| BANK-USDT | open_interest_usd | 2026-09-19T09:00:00.000Z | 2026-12-18T08:45:00.000Z | 8619 | 0 | 0 | 0 | `BANK-USDT.jsonl.gz` |
| BANK-USDT | liquidations_long_short | 2026-09-19T09:00:00.000Z | 2026-12-18T08:45:00.000Z | 8640 | 0 | 0 | 0 | `BANK-USDT.jsonl.gz` |
| BANK-USDT | funding_rate_oi_weighted | 2026-09-19T09:00:00.000Z | 2026-12-18T08:45:00.000Z | 8640 | 0 | 0 | 0 | `BANK-USDT.jsonl.gz` |
| BARD-USDT | price_ohlc_bingx | 2026-09-18T00:00:00.000Z | 2026-12-18T09:00:00.000Z | 8773 | 0 | 0 | 0 | `BARD-USDT.jsonl.gz` |
| BARD-USDT | futures_taker_buy_sell | 2026-09-19T09:15:00.000Z | 2026-12-18T09:00:00.000Z | 8640 | 0 | 0 | 0 | `BARD-USDT.jsonl.gz` |
| BARD-USDT | spot_taker_buy_sell | 2026-09-19T09:15:00.000Z | 2026-12-18T09:00:00.000Z | 8640 | 0 | 0 | 0 | `BARD-USDT.jsonl.gz` |
| BARD-USDT | open_interest_usd | 2026-09-19T09:15:00.000Z | 2026-12-18T09:00:00.000Z | 8618 | 0 | 0 | 0 | `BARD-USDT.jsonl.gz` |
| BARD-USDT | liquidations_long_short | 2026-09-19T09:15:00.000Z | 2026-12-18T09:00:00.000Z | 8640 | 0 | 0 | 0 | `BARD-USDT.jsonl.gz` |
| BARD-USDT | funding_rate_oi_weighted | 2026-09-19T09:15:00.000Z | 2026-12-18T09:00:00.000Z | 8640 | 0 | 0 | 0 | `BARD-USDT.jsonl.gz` |
| BAS-USDT | price_ohlc_bingx | 2026-09-18T00:00:00.000Z | 2026-12-18T09:00:00.000Z | 8773 | 0 | 0 | 0 | `BAS-USDT.jsonl.gz` |
| BAS-USDT | futures_taker_buy_sell | 2026-09-19T09:15:00.000Z | 2026-12-18T09:00:00.000Z | 8640 | 0 | 0 | 0 | `BAS-USDT.jsonl.gz` |
| BAS-USDT | spot_taker_buy_sell | 2026-09-19T09:15:00.000Z | 2026-12-18T09:00:00.000Z | 8640 | 0 | 0 | 0 | `BAS-USDT.jsonl.gz` |
| BAS-USDT | open_interest_usd | 2026-09-19T09:15:00.000Z | 2026-12-18T09:00:00.000Z | 8611 | 0 | 0 | 0 | `BAS-USDT.jsonl.gz` |
| BAS-USDT | liquidations_long_short | 2026-09-19T09:15:00.000Z | 2026-12-18T09:00:00.000Z | 8640 | 0 | 0 | 0 | `BAS-USDT.jsonl.gz` |
| BAS-USDT | funding_rate_oi_weighted | 2026-09-19T09:15:00.000Z | 2026-12-18T09:00:00.000Z | 8640 | 0 | 0 | 1 | `BAS-USDT.jsonl.gz` |
| BASED-USDT | price_ohlc_bingx | 2026-09-18T00:00:00.000Z | 2026-12-18T09:00:00.000Z | 8773 | 0 | 0 | 0 | `BASED-USDT.jsonl.gz` |
| BASED-USDT | futures_taker_buy_sell | 2026-09-19T09:15:00.000Z | 2026-12-18T09:00:00.000Z | 8640 | 0 | 0 | 0 | `BASED-USDT.jsonl.gz` |
| BASED-USDT | spot_taker_buy_sell | 2026-09-19T09:15:00.000Z | 2026-12-18T09:00:00.000Z | 8640 | 0 | 0 | 0 | `BASED-USDT.jsonl.gz` |
| BASED-USDT | open_interest_usd | 2026-09-19T09:15:00.000Z | 2026-12-18T09:00:00.000Z | 8619 | 0 | 0 | 1 | `BASED-USDT.jsonl.gz` |
| BASED-USDT | liquidations_long_short | 2026-09-19T09:15:00.000Z | 2026-12-18T09:00:00.000Z | 8640 | 0 | 0 | 1 | `BASED-USDT.jsonl.gz` |
| BASED-USDT | funding_rate_oi_weighted | 2026-09-19T09:15:00.000Z | 2026-12-18T09:00:00.000Z | 8640 | 0 | 0 | 0 | `BASED-USDT.jsonl.gz` |
| BAT-USDT | price_ohlc_bingx | 2026-09-18T00:00:00.000Z | 2026-12-18T09:00:00.000Z | 8773 | 0 | 0 | 0 | `BAT-USDT.jsonl.gz` |
| BAT-USDT | futures_taker_buy_sell | 2026-09-19T09:15:00.000Z | 2026-12-18T09:00:00.000Z | 8640 | 0 | 0 | 0 | `BAT-USDT.jsonl.gz` |
| BAT-USDT | spot_taker_buy_sell | 2026-09-19T09:15:00.000Z | 2026-12-18T09:00:00.000Z | 8640 | 0 | 0 | 0 | `BAT-USDT.jsonl.gz` |
| BAT-USDT | open_interest_usd | 2026-09-19T09:15:00.000Z | 2026-12-18T09:00:00.000Z | 8615 | 0 | 0 | 0 | `BAT-USDT.jsonl.gz` |
| BAT-USDT | liquidations_long_short | 2026-09-19T09:15:00.000Z | 2026-12-18T09:00:00.000Z | 8640 | 0 | 0 | 0 | `BAT-USDT.jsonl.gz` |
| BAT-USDT | funding_rate_oi_weighted | 2026-09-19T09:15:00.000Z | 2026-12-18T09:00:00.000Z | 8640 | 0 | 0 | 0 | `BAT-USDT.jsonl.gz` |
| BB-USDT | price_ohlc_bingx | 2026-09-18T00:00:00.000Z | 2026-12-18T09:00:00.000Z | 8773 | 0 | 0 | 0 | `BB-USDT.jsonl.gz` |
| BB-USDT | futures_taker_buy_sell | 2026-09-19T09:15:00.000Z | 2026-12-18T09:00:00.000Z | 8640 | 0 | 0 | 0 | `BB-USDT.jsonl.gz` |
| BB-USDT | spot_taker_buy_sell | 2026-09-19T09:15:00.000Z | 2026-12-18T09:00:00.000Z | 8640 | 0 | 0 | 0 | `BB-USDT.jsonl.gz` |
| BB-USDT | open_interest_usd | 2026-09-19T09:15:00.000Z | 2026-12-18T09:00:00.000Z | 8619 | 0 | 0 | 0 | `BB-USDT.jsonl.gz` |
| BB-USDT | liquidations_long_short | 2026-09-19T09:15:00.000Z | 2026-12-18T09:00:00.000Z | 8640 | 0 | 0 | 0 | `BB-USDT.jsonl.gz` |
| BB-USDT | funding_rate_oi_weighted | 2026-09-19T09:15:00.000Z | 2026-12-18T09:00:00.000Z | 8640 | 0 | 0 | 0 | `BB-USDT.jsonl.gz` |
| BCH-USDT | price_ohlc_bingx | 2026-09-18T00:00:00.000Z | 2026-12-18T09:00:00.000Z | 8773 | 0 | 0 | 0 | `BCH-USDT.jsonl.gz` |
| BCH-USDT | futures_taker_buy_sell | 2026-09-19T09:15:00.000Z | 2026-12-18T09:00:00.000Z | 8640 | 0 | 0 | 0 | `BCH-USDT.jsonl.gz` |
| BCH-USDT | spot_taker_buy_sell | 2026-09-19T09:15:00.000Z | 2026-12-18T09:00:00.000Z | 8640 | 0 | 0 | 0 | `BCH-USDT.jsonl.gz` |
| BCH-USDT | open_interest_usd | 2026-09-19T09:15:00.000Z | 2026-12-18T09:00:00.000Z | 8617 | 0 | 0 | 0 | `BCH-USDT.jsonl.gz` |
| BCH-USDT | liquidations_long_short | 2026-09-19T09:15:00.000Z | 2026-12-18T09:00:00.000Z | 8640 | 0 | 0 | 0 | `BCH-USDT.jsonl.gz` |
| BCH-USDT | funding_rate_oi_weighted | 2026-09-19T09:15:00.000Z | 2026-12-18T09:00:00.000Z | 8640 | 0 | 0 | 0 | `BCH-USDT.jsonl.gz` |
| BEAM-USDT | price_ohlc_bingx | 2026-09-18T00:00:00.000Z | 2026-12-18T09:00:00.000Z | 8773 | 0 | 0 | 0 | `BEAM-USDT.jsonl.gz` |
| BEAM-USDT | futures_taker_buy_sell | 2026-09-19T09:15:00.000Z | 2026-12-18T09:00:00.000Z | 8640 | 0 | 0 | 0 | `BEAM-USDT.jsonl.gz` |
| BEAM-USDT | spot_taker_buy_sell | 2026-09-19T09:15:00.000Z | 2026-12-18T09:00:00.000Z | 8640 | 0 | 0 | 0 | `BEAM-USDT.jsonl.gz` |
| BEAM-USDT | open_interest_usd | 2026-09-19T09:15:00.000Z | 2026-12-18T09:00:00.000Z | 8617 | 0 | 0 | 0 | `BEAM-USDT.jsonl.gz` |
| BEAM-USDT | liquidations_long_short | 2026-09-19T09:15:00.000Z | 2026-12-18T09:00:00.000Z | 8640 | 0 | 0 | 0 | `BEAM-USDT.jsonl.gz` |
| BEAM-USDT | funding_rate_oi_weighted | 2026-09-19T09:15:00.000Z | 2026-12-18T09:00:00.000Z | 8640 | 0 | 0 | 0 | `BEAM-USDT.jsonl.gz` |
| BEAT-USDT | price_ohlc_bingx | 2026-09-18T00:00:00.000Z | 2026-12-18T09:00:00.000Z | 8773 | 0 | 0 | 0 | `BEAT-USDT.jsonl.gz` |
| BEAT-USDT | futures_taker_buy_sell | 2026-09-19T09:15:00.000Z | 2026-12-18T09:00:00.000Z | 8640 | 0 | 0 | 0 | `BEAT-USDT.jsonl.gz` |
| BEAT-USDT | spot_taker_buy_sell | 2026-09-19T09:15:00.000Z | 2026-12-18T09:00:00.000Z | 8640 | 0 | 0 | 0 | `BEAT-USDT.jsonl.gz` |
| BEAT-USDT | open_interest_usd | 2026-09-19T09:15:00.000Z | 2026-12-18T09:00:00.000Z | 8619 | 0 | 0 | 0 | `BEAT-USDT.jsonl.gz` |
| BEAT-USDT | liquidations_long_short | 2026-09-19T09:15:00.000Z | 2026-12-18T09:00:00.000Z | 8640 | 0 | 0 | 0 | `BEAT-USDT.jsonl.gz` |
| BEAT-USDT | funding_rate_oi_weighted | 2026-09-19T09:15:00.000Z | 2026-12-18T09:00:00.000Z | 8640 | 0 | 0 | 0 | `BEAT-USDT.jsonl.gz` |
| BERA-USDT | price_ohlc_bingx | 2026-09-18T00:00:00.000Z | 2026-12-18T09:00:00.000Z | 8773 | 0 | 0 | 0 | `BERA-USDT.jsonl.gz` |
| BERA-USDT | futures_taker_buy_sell | 2026-09-19T09:15:00.000Z | 2026-12-18T09:00:00.000Z | 8640 | 0 | 0 | 0 | `BERA-USDT.jsonl.gz` |
| BERA-USDT | spot_taker_buy_sell | 2026-09-19T09:15:00.000Z | 2026-12-18T09:00:00.000Z | 8640 | 0 | 0 | 0 | `BERA-USDT.jsonl.gz` |
| BERA-USDT | open_interest_usd | 2026-09-19T09:15:00.000Z | 2026-12-18T09:00:00.000Z | 8619 | 0 | 0 | 0 | `BERA-USDT.jsonl.gz` |
| BERA-USDT | liquidations_long_short | 2026-09-19T09:15:00.000Z | 2026-12-18T09:00:00.000Z | 8640 | 0 | 0 | 0 | `BERA-USDT.jsonl.gz` |
| BERA-USDT | funding_rate_oi_weighted | 2026-09-19T09:15:00.000Z | 2026-12-18T09:00:00.000Z | 8640 | 0 | 0 | 0 | `BERA-USDT.jsonl.gz` |
| BICO-USDT | price_ohlc_bingx | 2026-09-18T00:00:00.000Z | 2026-12-18T09:00:00.000Z | 8773 | 0 | 0 | 0 | `BICO-USDT.jsonl.gz` |
| BICO-USDT | futures_taker_buy_sell | 2026-09-19T09:15:00.000Z | 2026-12-18T09:00:00.000Z | 8640 | 0 | 0 | 0 | `BICO-USDT.jsonl.gz` |
| BICO-USDT | spot_taker_buy_sell | 2026-09-19T09:15:00.000Z | 2026-12-18T09:00:00.000Z | 8640 | 0 | 0 | 0 | `BICO-USDT.jsonl.gz` |
| BICO-USDT | open_interest_usd | 2026-09-19T09:15:00.000Z | 2026-12-18T09:00:00.000Z | 8612 | 0 | 0 | 0 | `BICO-USDT.jsonl.gz` |
| BICO-USDT | liquidations_long_short | 2026-09-19T09:15:00.000Z | 2026-12-18T09:00:00.000Z | 8640 | 0 | 0 | 0 | `BICO-USDT.jsonl.gz` |
| BICO-USDT | funding_rate_oi_weighted | 2026-09-19T09:15:00.000Z | 2026-12-18T09:00:00.000Z | 8640 | 0 | 0 | 0 | `BICO-USDT.jsonl.gz` |
| BIGTIME-USDT | price_ohlc_bingx | 2026-09-18T00:00:00.000Z | 2026-12-18T09:00:00.000Z | 8773 | 0 | 0 | 0 | `BIGTIME-USDT.jsonl.gz` |
| BIGTIME-USDT | futures_taker_buy_sell | 2026-09-19T09:15:00.000Z | 2026-12-18T09:00:00.000Z | 8640 | 0 | 0 | 0 | `BIGTIME-USDT.jsonl.gz` |
| BIGTIME-USDT | spot_taker_buy_sell | 2026-09-19T09:15:00.000Z | 2026-12-18T09:00:00.000Z | 8640 | 0 | 0 | 0 | `BIGTIME-USDT.jsonl.gz` |
| BIGTIME-USDT | open_interest_usd | 2026-09-19T09:15:00.000Z | 2026-12-18T09:00:00.000Z | 8613 | 0 | 0 | 0 | `BIGTIME-USDT.jsonl.gz` |
| BIGTIME-USDT | liquidations_long_short | 2026-09-19T09:15:00.000Z | 2026-12-18T09:00:00.000Z | 8640 | 0 | 0 | 0 | `BIGTIME-USDT.jsonl.gz` |
| BIGTIME-USDT | funding_rate_oi_weighted | 2026-09-19T09:15:00.000Z | 2026-12-18T09:00:00.000Z | 8640 | 0 | 0 | 0 | `BIGTIME-USDT.jsonl.gz` |
| BILL-USDT | price_ohlc_bingx | 2026-09-18T00:00:00.000Z | 2026-12-18T09:00:00.000Z | 8773 | 0 | 0 | 0 | `BILL-USDT.jsonl.gz` |
| BILL-USDT | futures_taker_buy_sell | 2026-09-19T09:15:00.000Z | 2026-12-18T09:00:00.000Z | 8640 | 0 | 0 | 0 | `BILL-USDT.jsonl.gz` |
| BILL-USDT | spot_taker_buy_sell | 2026-09-19T09:15:00.000Z | 2026-12-18T09:00:00.000Z | 8640 | 0 | 0 | 0 | `BILL-USDT.jsonl.gz` |
| BILL-USDT | open_interest_usd | 2026-09-19T09:15:00.000Z | 2026-12-18T09:00:00.000Z | 8608 | 0 | 0 | 0 | `BILL-USDT.jsonl.gz` |
| BILL-USDT | liquidations_long_short | 2026-09-19T09:15:00.000Z | 2026-12-18T09:00:00.000Z | 8640 | 0 | 0 | 0 | `BILL-USDT.jsonl.gz` |
| BILL-USDT | funding_rate_oi_weighted | 2026-09-19T09:15:00.000Z | 2026-12-18T09:00:00.000Z | 8640 | 0 | 0 | 0 | `BILL-USDT.jsonl.gz` |
| BIO-USDT | price_ohlc_bingx | 2026-09-18T00:00:00.000Z | 2026-12-18T09:00:00.000Z | 8773 | 0 | 0 | 0 | `BIO-USDT.jsonl.gz` |
| BIO-USDT | futures_taker_buy_sell | 2026-09-19T09:15:00.000Z | 2026-12-18T09:00:00.000Z | 8640 | 0 | 0 | 0 | `BIO-USDT.jsonl.gz` |
| BIO-USDT | spot_taker_buy_sell | 2026-09-19T09:15:00.000Z | 2026-12-18T09:00:00.000Z | 8640 | 0 | 0 | 0 | `BIO-USDT.jsonl.gz` |
| BIO-USDT | open_interest_usd | 2026-09-19T09:15:00.000Z | 2026-12-18T09:00:00.000Z | 8619 | 0 | 0 | 0 | `BIO-USDT.jsonl.gz` |
| BIO-USDT | liquidations_long_short | 2026-09-19T09:15:00.000Z | 2026-12-18T09:00:00.000Z | 8640 | 0 | 0 | 0 | `BIO-USDT.jsonl.gz` |
| BIO-USDT | funding_rate_oi_weighted | 2026-09-19T09:15:00.000Z | 2026-12-18T09:00:00.000Z | 8640 | 0 | 0 | 0 | `BIO-USDT.jsonl.gz` |
| BIRB-USDT | price_ohlc_bingx | 2026-09-18T00:00:00.000Z | 2026-12-18T09:00:00.000Z | 8773 | 0 | 0 | 0 | `BIRB-USDT.jsonl.gz` |
| BIRB-USDT | futures_taker_buy_sell | 2026-09-19T09:15:00.000Z | 2026-12-18T09:00:00.000Z | 8640 | 0 | 0 | 0 | `BIRB-USDT.jsonl.gz` |
| BIRB-USDT | spot_taker_buy_sell | 2026-09-19T09:15:00.000Z | 2026-12-18T09:00:00.000Z | 8640 | 0 | 0 | 0 | `BIRB-USDT.jsonl.gz` |
| BIRB-USDT | open_interest_usd | 2026-09-19T09:15:00.000Z | 2026-12-18T09:00:00.000Z | 8619 | 0 | 0 | 0 | `BIRB-USDT.jsonl.gz` |
| BIRB-USDT | liquidations_long_short | 2026-09-19T09:15:00.000Z | 2026-12-18T09:00:00.000Z | 8640 | 0 | 0 | 0 | `BIRB-USDT.jsonl.gz` |
| BIRB-USDT | funding_rate_oi_weighted | 2026-09-19T09:15:00.000Z | 2026-12-18T09:00:00.000Z | 8640 | 0 | 0 | 0 | `BIRB-USDT.jsonl.gz` |
| BITLIGHT-USDT | price_ohlc_bingx | 2026-09-18T00:00:00.000Z | 2026-12-18T09:00:00.000Z | 8773 | 0 | 0 | 0 | `BITLIGHT-USDT.jsonl.gz` |
| BITLIGHT-USDT | futures_taker_buy_sell | 2026-09-19T09:15:00.000Z | 2026-12-18T09:00:00.000Z | 8640 | 0 | 0 | 0 | `BITLIGHT-USDT.jsonl.gz` |
| BITLIGHT-USDT | spot_taker_buy_sell | нет данных | нет данных | 0 | 9 | 0 | 0 | `BITLIGHT-USDT.jsonl.gz` |
| BITLIGHT-USDT | open_interest_usd | 2026-09-19T09:15:00.000Z | 2026-12-18T09:00:00.000Z | 8617 | 0 | 0 | 0 | `BITLIGHT-USDT.jsonl.gz` |
| BITLIGHT-USDT | liquidations_long_short | нет данных | нет данных | 0 | 9 | 0 | 0 | `BITLIGHT-USDT.jsonl.gz` |
| BITLIGHT-USDT | funding_rate_oi_weighted | 2026-09-19T09:15:00.000Z | 2026-12-18T09:00:00.000Z | 8640 | 0 | 0 | 0 | `BITLIGHT-USDT.jsonl.gz` |
| BLEND-USDT | price_ohlc_bingx | 2026-09-18T00:00:00.000Z | 2026-12-18T09:00:00.000Z | 8773 | 0 | 0 | 0 | `BLEND-USDT.jsonl.gz` |
| BLEND-USDT | futures_taker_buy_sell | 2026-09-19T09:15:00.000Z | 2026-12-18T09:00:00.000Z | 8640 | 0 | 0 | 0 | `BLEND-USDT.jsonl.gz` |
| BLEND-USDT | spot_taker_buy_sell | 2026-09-19T09:15:00.000Z | 2026-12-18T09:00:00.000Z | 8640 | 0 | 0 | 0 | `BLEND-USDT.jsonl.gz` |
| BLEND-USDT | open_interest_usd | 2026-09-19T09:15:00.000Z | 2026-12-18T09:00:00.000Z | 8617 | 0 | 0 | 0 | `BLEND-USDT.jsonl.gz` |
| BLEND-USDT | liquidations_long_short | 2026-09-19T09:15:00.000Z | 2026-12-18T09:00:00.000Z | 8640 | 0 | 0 | 0 | `BLEND-USDT.jsonl.gz` |
| BLEND-USDT | funding_rate_oi_weighted | 2026-09-19T09:15:00.000Z | 2026-12-18T09:00:00.000Z | 8640 | 0 | 0 | 0 | `BLEND-USDT.jsonl.gz` |
| BLESS-USDT | price_ohlc_bingx | 2026-09-18T00:00:00.000Z | 2026-12-18T09:00:00.000Z | 8773 | 0 | 0 | 0 | `BLESS-USDT.jsonl.gz` |
| BLESS-USDT | futures_taker_buy_sell | 2026-09-19T09:15:00.000Z | 2026-12-18T09:00:00.000Z | 8640 | 0 | 0 | 0 | `BLESS-USDT.jsonl.gz` |
| BLESS-USDT | spot_taker_buy_sell | 2026-09-19T09:15:00.000Z | 2026-12-18T09:00:00.000Z | 8640 | 0 | 0 | 0 | `BLESS-USDT.jsonl.gz` |
| BLESS-USDT | open_interest_usd | 2026-09-19T09:15:00.000Z | 2026-12-18T09:00:00.000Z | 8619 | 0 | 0 | 0 | `BLESS-USDT.jsonl.gz` |
| BLESS-USDT | liquidations_long_short | 2026-09-19T09:15:00.000Z | 2026-12-18T09:00:00.000Z | 8640 | 0 | 0 | 0 | `BLESS-USDT.jsonl.gz` |
| BLESS-USDT | funding_rate_oi_weighted | 2026-09-19T09:15:00.000Z | 2026-12-18T09:00:00.000Z | 8640 | 0 | 0 | 0 | `BLESS-USDT.jsonl.gz` |
| BLUAI-USDT | price_ohlc_bingx | 2026-09-18T00:00:00.000Z | 2026-12-18T09:00:00.000Z | 8773 | 0 | 0 | 0 | `BLUAI-USDT.jsonl.gz` |
| BLUAI-USDT | futures_taker_buy_sell | 2026-09-19T09:15:00.000Z | 2026-12-18T09:00:00.000Z | 8640 | 0 | 0 | 0 | `BLUAI-USDT.jsonl.gz` |
| BLUAI-USDT | spot_taker_buy_sell | 2026-09-19T09:15:00.000Z | 2026-12-18T09:00:00.000Z | 8640 | 0 | 0 | 0 | `BLUAI-USDT.jsonl.gz` |
| BLUAI-USDT | open_interest_usd | 2026-09-19T09:15:00.000Z | 2026-12-18T09:00:00.000Z | 8617 | 0 | 0 | 0 | `BLUAI-USDT.jsonl.gz` |
| BLUAI-USDT | liquidations_long_short | 2026-09-19T09:15:00.000Z | 2026-12-18T09:00:00.000Z | 8640 | 0 | 0 | 0 | `BLUAI-USDT.jsonl.gz` |
| BLUAI-USDT | funding_rate_oi_weighted | 2026-09-19T09:15:00.000Z | 2026-12-18T09:00:00.000Z | 8640 | 0 | 0 | 0 | `BLUAI-USDT.jsonl.gz` |
| BLUR-USDT | price_ohlc_bingx | 2026-09-18T00:00:00.000Z | 2026-12-18T09:00:00.000Z | 8773 | 0 | 0 | 0 | `BLUR-USDT.jsonl.gz` |
| BLUR-USDT | futures_taker_buy_sell | 2026-09-19T09:15:00.000Z | 2026-12-18T09:00:00.000Z | 8640 | 0 | 0 | 0 | `BLUR-USDT.jsonl.gz` |
| BLUR-USDT | spot_taker_buy_sell | 2026-09-19T09:15:00.000Z | 2026-12-18T09:15:00.000Z | 8641 | 0 | 0 | 0 | `BLUR-USDT.jsonl.gz` |
| BLUR-USDT | open_interest_usd | 2026-09-19T09:30:00.000Z | 2026-12-18T09:15:00.000Z | 8619 | 0 | 0 | 0 | `BLUR-USDT.jsonl.gz` |
| BLUR-USDT | liquidations_long_short | 2026-09-19T09:30:00.000Z | 2026-12-18T09:15:00.000Z | 8640 | 0 | 0 | 0 | `BLUR-USDT.jsonl.gz` |
| BLUR-USDT | funding_rate_oi_weighted | 2026-09-19T09:30:00.000Z | 2026-12-18T09:15:00.000Z | 8640 | 0 | 0 | 0 | `BLUR-USDT.jsonl.gz` |
| BMT-USDT | price_ohlc_bingx | 2026-09-18T00:00:00.000Z | 2026-12-18T09:15:00.000Z | 8774 | 0 | 0 | 0 | `BMT-USDT.jsonl.gz` |
| BMT-USDT | futures_taker_buy_sell | 2026-09-19T09:30:00.000Z | 2026-12-18T09:15:00.000Z | 8640 | 0 | 0 | 0 | `BMT-USDT.jsonl.gz` |
| BMT-USDT | spot_taker_buy_sell | 2026-09-19T09:30:00.000Z | 2026-12-18T09:15:00.000Z | 8640 | 0 | 0 | 0 | `BMT-USDT.jsonl.gz` |
| BMT-USDT | open_interest_usd | 2026-09-19T09:30:00.000Z | 2026-12-18T09:15:00.000Z | 8607 | 0 | 0 | 0 | `BMT-USDT.jsonl.gz` |
| BMT-USDT | liquidations_long_short | 2026-09-19T09:30:00.000Z | 2026-12-18T09:15:00.000Z | 8640 | 0 | 0 | 0 | `BMT-USDT.jsonl.gz` |
| BMT-USDT | funding_rate_oi_weighted | 2026-09-19T09:30:00.000Z | 2026-12-18T09:15:00.000Z | 8640 | 0 | 0 | 0 | `BMT-USDT.jsonl.gz` |
| BNB-USDT | price_ohlc_bingx | 2026-09-18T00:00:00.000Z | 2026-12-18T09:15:00.000Z | 8774 | 0 | 0 | 0 | `BNB-USDT.jsonl.gz` |
| BNB-USDT | futures_taker_buy_sell | 2026-09-19T09:30:00.000Z | 2026-12-18T09:15:00.000Z | 8640 | 0 | 0 | 0 | `BNB-USDT.jsonl.gz` |
| BNB-USDT | spot_taker_buy_sell | 2026-09-19T09:30:00.000Z | 2026-12-18T09:15:00.000Z | 8640 | 0 | 0 | 0 | `BNB-USDT.jsonl.gz` |
| BNB-USDT | open_interest_usd | 2026-09-19T09:30:00.000Z | 2026-12-18T09:15:00.000Z | 8617 | 0 | 0 | 0 | `BNB-USDT.jsonl.gz` |
| BNB-USDT | liquidations_long_short | 2026-09-19T09:30:00.000Z | 2026-12-18T09:15:00.000Z | 8640 | 0 | 0 | 0 | `BNB-USDT.jsonl.gz` |
| BNB-USDT | funding_rate_oi_weighted | 2026-09-19T09:30:00.000Z | 2026-12-18T09:15:00.000Z | 8640 | 0 | 0 | 0 | `BNB-USDT.jsonl.gz` |
| BNLIFE-USDT | price_ohlc_bingx | нет данных | нет данных | 0 | 0 | 0 | 9 | `BNLIFE-USDT.jsonl.gz` |
| BNLIFE-USDT | futures_taker_buy_sell | 2026-09-19T09:30:00.000Z | 2026-12-18T09:15:00.000Z | 8640 | 0 | 0 | 0 | `BNLIFE-USDT.jsonl.gz` |
| BNLIFE-USDT | spot_taker_buy_sell | нет данных | нет данных | 0 | 9 | 0 | 0 | `BNLIFE-USDT.jsonl.gz` |
| BNLIFE-USDT | open_interest_usd | 2026-09-19T09:30:00.000Z | 2026-12-18T09:15:00.000Z | 8617 | 0 | 0 | 0 | `BNLIFE-USDT.jsonl.gz` |
| BNLIFE-USDT | liquidations_long_short | нет данных | нет данных | 0 | 9 | 0 | 0 | `BNLIFE-USDT.jsonl.gz` |
| BNLIFE-USDT | funding_rate_oi_weighted | 2026-09-19T09:30:00.000Z | 2026-12-18T09:15:00.000Z | 8640 | 0 | 0 | 0 | `BNLIFE-USDT.jsonl.gz` |
| BOME-USDT | price_ohlc_bingx | 2026-09-18T00:00:00.000Z | 2026-12-18T09:15:00.000Z | 8774 | 0 | 0 | 0 | `BOME-USDT.jsonl.gz` |
| BOME-USDT | futures_taker_buy_sell | 2026-09-19T09:30:00.000Z | 2026-12-18T09:15:00.000Z | 8640 | 0 | 0 | 0 | `BOME-USDT.jsonl.gz` |
| BOME-USDT | spot_taker_buy_sell | 2026-09-19T09:30:00.000Z | 2026-12-18T09:15:00.000Z | 8640 | 0 | 0 | 0 | `BOME-USDT.jsonl.gz` |
| BOME-USDT | open_interest_usd | 2026-09-19T09:30:00.000Z | 2026-12-18T09:15:00.000Z | 8617 | 0 | 0 | 0 | `BOME-USDT.jsonl.gz` |
| BOME-USDT | liquidations_long_short | 2026-09-19T09:30:00.000Z | 2026-12-18T09:15:00.000Z | 8640 | 0 | 0 | 0 | `BOME-USDT.jsonl.gz` |
| BOME-USDT | funding_rate_oi_weighted | 2026-09-19T09:30:00.000Z | 2026-12-18T09:15:00.000Z | 8640 | 0 | 0 | 0 | `BOME-USDT.jsonl.gz` |
| BR-USDT | price_ohlc_bingx | 2026-09-18T00:00:00.000Z | 2026-12-18T09:15:00.000Z | 8774 | 0 | 0 | 0 | `BR-USDT.jsonl.gz` |
| BR-USDT | futures_taker_buy_sell | 2026-09-19T09:30:00.000Z | 2026-12-18T09:15:00.000Z | 8640 | 0 | 0 | 0 | `BR-USDT.jsonl.gz` |
| BR-USDT | spot_taker_buy_sell | 2026-09-19T09:30:00.000Z | 2026-12-18T09:15:00.000Z | 8640 | 0 | 0 | 0 | `BR-USDT.jsonl.gz` |
| BR-USDT | open_interest_usd | 2026-09-19T09:30:00.000Z | 2026-12-18T09:15:00.000Z | 8619 | 0 | 0 | 0 | `BR-USDT.jsonl.gz` |
| BR-USDT | liquidations_long_short | 2026-09-19T09:30:00.000Z | 2026-12-18T09:15:00.000Z | 8640 | 0 | 0 | 0 | `BR-USDT.jsonl.gz` |
| BR-USDT | funding_rate_oi_weighted | 2026-09-19T09:30:00.000Z | 2026-12-18T09:15:00.000Z | 8640 | 0 | 0 | 0 | `BR-USDT.jsonl.gz` |
| BRETT-USDT | price_ohlc_bingx | 2026-09-18T00:00:00.000Z | 2026-12-18T09:15:00.000Z | 8774 | 0 | 0 | 0 | `BRETT-USDT.jsonl.gz` |
| BRETT-USDT | futures_taker_buy_sell | 2026-09-19T09:30:00.000Z | 2026-12-18T09:15:00.000Z | 8640 | 0 | 0 | 0 | `BRETT-USDT.jsonl.gz` |
| BRETT-USDT | spot_taker_buy_sell | 2026-09-19T09:30:00.000Z | 2026-12-18T09:15:00.000Z | 8640 | 0 | 0 | 0 | `BRETT-USDT.jsonl.gz` |
| BRETT-USDT | open_interest_usd | 2026-09-19T09:30:00.000Z | 2026-12-18T09:15:00.000Z | 8607 | 0 | 0 | 0 | `BRETT-USDT.jsonl.gz` |
| BRETT-USDT | liquidations_long_short | 2026-09-19T09:30:00.000Z | 2026-12-18T09:15:00.000Z | 8640 | 0 | 0 | 0 | `BRETT-USDT.jsonl.gz` |
| BRETT-USDT | funding_rate_oi_weighted | 2026-09-19T09:30:00.000Z | 2026-12-18T09:15:00.000Z | 8640 | 0 | 0 | 0 | `BRETT-USDT.jsonl.gz` |
| BREV-USDT | price_ohlc_bingx | 2026-09-18T00:00:00.000Z | 2026-12-18T09:15:00.000Z | 8774 | 0 | 0 | 0 | `BREV-USDT.jsonl.gz` |
| BREV-USDT | futures_taker_buy_sell | 2026-09-19T09:30:00.000Z | 2026-12-18T09:15:00.000Z | 8640 | 0 | 0 | 0 | `BREV-USDT.jsonl.gz` |
| BREV-USDT | spot_taker_buy_sell | 2026-09-19T09:30:00.000Z | 2026-12-18T09:15:00.000Z | 8640 | 0 | 0 | 0 | `BREV-USDT.jsonl.gz` |
| BREV-USDT | open_interest_usd | 2026-09-19T09:30:00.000Z | 2026-12-18T09:15:00.000Z | 8602 | 0 | 0 | 0 | `BREV-USDT.jsonl.gz` |
| BREV-USDT | liquidations_long_short | 2026-09-19T09:30:00.000Z | 2026-12-18T09:15:00.000Z | 8640 | 0 | 0 | 0 | `BREV-USDT.jsonl.gz` |
| BREV-USDT | funding_rate_oi_weighted | 2026-09-19T09:30:00.000Z | 2026-12-18T09:15:00.000Z | 8640 | 0 | 0 | 0 | `BREV-USDT.jsonl.gz` |
| BROCCOLI-USDT | price_ohlc_bingx | 2026-09-18T00:00:00.000Z | 2026-12-18T09:15:00.000Z | 8774 | 0 | 0 | 0 | `BROCCOLI-USDT.jsonl.gz` |
| BROCCOLI-USDT | futures_taker_buy_sell | 2026-09-19T09:30:00.000Z | 2026-12-18T09:15:00.000Z | 8640 | 0 | 0 | 0 | `BROCCOLI-USDT.jsonl.gz` |
| BROCCOLI-USDT | spot_taker_buy_sell | 2026-09-19T09:30:00.000Z | 2026-12-18T09:15:00.000Z | 8640 | 0 | 0 | 0 | `BROCCOLI-USDT.jsonl.gz` |
| BROCCOLI-USDT | open_interest_usd | 2026-09-19T09:30:00.000Z | 2026-12-18T09:15:00.000Z | 8617 | 0 | 0 | 0 | `BROCCOLI-USDT.jsonl.gz` |
| BROCCOLI-USDT | liquidations_long_short | 2026-09-19T09:30:00.000Z | 2026-12-18T09:15:00.000Z | 8640 | 0 | 0 | 0 | `BROCCOLI-USDT.jsonl.gz` |
| BROCCOLI-USDT | funding_rate_oi_weighted | 2026-09-19T09:30:00.000Z | 2026-12-18T09:15:00.000Z | 8640 | 0 | 0 | 0 | `BROCCOLI-USDT.jsonl.gz` |
| BROCCOLIF3B-USDT | price_ohlc_bingx | 2026-09-18T00:00:00.000Z | 2026-12-18T09:15:00.000Z | 8774 | 0 | 0 | 0 | `BROCCOLIF3B-USDT.jsonl.gz` |
| BROCCOLIF3B-USDT | futures_taker_buy_sell | 2026-09-19T09:30:00.000Z | 2026-12-18T09:15:00.000Z | 8640 | 0 | 0 | 0 | `BROCCOLIF3B-USDT.jsonl.gz` |
| BROCCOLIF3B-USDT | spot_taker_buy_sell | нет данных | нет данных | 0 | 9 | 0 | 0 | `BROCCOLIF3B-USDT.jsonl.gz` |
| BROCCOLIF3B-USDT | open_interest_usd | 2026-09-19T09:30:00.000Z | 2026-12-18T09:15:00.000Z | 8368 | 0 | 0 | 0 | `BROCCOLIF3B-USDT.jsonl.gz` |
| BROCCOLIF3B-USDT | liquidations_long_short | 2026-09-19T09:30:00.000Z | 2026-12-18T09:15:00.000Z | 8640 | 0 | 0 | 0 | `BROCCOLIF3B-USDT.jsonl.gz` |
| BROCCOLIF3B-USDT | funding_rate_oi_weighted | 2026-09-19T09:30:00.000Z | 2026-12-18T09:15:00.000Z | 8640 | 0 | 0 | 0 | `BROCCOLIF3B-USDT.jsonl.gz` |
| BROK-USDT | price_ohlc_bingx | нет данных | нет данных | 0 | 9 | 0 | 0 | `BROK-USDT.jsonl.gz` |
| BROK-USDT | futures_taker_buy_sell | 2026-09-19T09:30:00.000Z | 2026-12-18T09:15:00.000Z | 8640 | 0 | 0 | 0 | `BROK-USDT.jsonl.gz` |
| BROK-USDT | spot_taker_buy_sell | нет данных | нет данных | 0 | 9 | 0 | 0 | `BROK-USDT.jsonl.gz` |
| BROK-USDT | open_interest_usd | 2026-12-14T09:30:00.000Z | 2026-12-18T09:15:00.000Z | 384 | 8 | 0 | 0 | `BROK-USDT.jsonl.gz` |
| BROK-USDT | liquidations_long_short | нет данных | нет данных | 0 | 9 | 0 | 0 | `BROK-USDT.jsonl.gz` |
| BROK-USDT | funding_rate_oi_weighted | 2026-12-14T09:30:00.000Z | 2026-12-18T09:15:00.000Z | 384 | 8 | 0 | 0 | `BROK-USDT.jsonl.gz` |
| BSB-USDT | price_ohlc_bingx | 2026-09-18T00:00:00.000Z | 2026-12-18T09:15:00.000Z | 8774 | 0 | 0 | 0 | `BSB-USDT.jsonl.gz` |
| BSB-USDT | futures_taker_buy_sell | 2026-09-19T09:30:00.000Z | 2026-12-18T09:15:00.000Z | 8640 | 0 | 0 | 0 | `BSB-USDT.jsonl.gz` |
| BSB-USDT | spot_taker_buy_sell | 2026-09-19T09:30:00.000Z | 2026-12-18T09:15:00.000Z | 8640 | 0 | 0 | 0 | `BSB-USDT.jsonl.gz` |
| BSB-USDT | open_interest_usd | 2026-09-19T09:30:00.000Z | 2026-12-18T09:15:00.000Z | 8619 | 0 | 0 | 0 | `BSB-USDT.jsonl.gz` |
| BSB-USDT | liquidations_long_short | 2026-09-19T09:30:00.000Z | 2026-12-18T09:15:00.000Z | 8640 | 0 | 0 | 0 | `BSB-USDT.jsonl.gz` |
| BSB-USDT | funding_rate_oi_weighted | 2026-09-19T09:30:00.000Z | 2026-12-18T09:15:00.000Z | 8640 | 0 | 0 | 0 | `BSB-USDT.jsonl.gz` |
| BSV-USDT | price_ohlc_bingx | 2026-09-18T00:00:00.000Z | 2026-12-18T09:15:00.000Z | 8774 | 0 | 0 | 0 | `BSV-USDT.jsonl.gz` |
| BSV-USDT | futures_taker_buy_sell | 2026-09-19T09:30:00.000Z | 2026-12-18T09:15:00.000Z | 8640 | 0 | 0 | 0 | `BSV-USDT.jsonl.gz` |
| BSV-USDT | spot_taker_buy_sell | 2026-09-19T09:30:00.000Z | 2026-12-18T09:15:00.000Z | 8640 | 0 | 0 | 0 | `BSV-USDT.jsonl.gz` |
| BSV-USDT | open_interest_usd | 2026-09-19T09:30:00.000Z | 2026-12-18T09:15:00.000Z | 8619 | 0 | 0 | 0 | `BSV-USDT.jsonl.gz` |
| BSV-USDT | liquidations_long_short | 2026-09-19T09:30:00.000Z | 2026-12-18T09:15:00.000Z | 8640 | 0 | 0 | 0 | `BSV-USDT.jsonl.gz` |
| BSV-USDT | funding_rate_oi_weighted | 2026-09-19T09:30:00.000Z | 2026-12-18T09:15:00.000Z | 8640 | 0 | 0 | 0 | `BSV-USDT.jsonl.gz` |
| BTR-USDT | price_ohlc_bingx | 2026-09-18T00:00:00.000Z | 2026-12-18T09:15:00.000Z | 8774 | 0 | 0 | 0 | `BTR-USDT.jsonl.gz` |
| BTR-USDT | futures_taker_buy_sell | 2026-09-19T09:30:00.000Z | 2026-12-18T09:15:00.000Z | 8640 | 0 | 0 | 0 | `BTR-USDT.jsonl.gz` |
| BTR-USDT | spot_taker_buy_sell | 2026-09-19T09:30:00.000Z | 2026-12-18T09:15:00.000Z | 8640 | 0 | 0 | 0 | `BTR-USDT.jsonl.gz` |
| BTR-USDT | open_interest_usd | 2026-09-19T09:30:00.000Z | 2026-12-18T09:15:00.000Z | 8617 | 0 | 0 | 0 | `BTR-USDT.jsonl.gz` |
| BTR-USDT | liquidations_long_short | 2026-09-19T09:30:00.000Z | 2026-12-18T09:15:00.000Z | 8640 | 0 | 0 | 0 | `BTR-USDT.jsonl.gz` |
| BTR-USDT | funding_rate_oi_weighted | 2026-09-19T09:30:00.000Z | 2026-12-18T09:15:00.000Z | 8640 | 0 | 0 | 0 | `BTR-USDT.jsonl.gz` |
| BTW-USDT | price_ohlc_bingx | 2026-09-18T00:00:00.000Z | 2026-12-18T09:15:00.000Z | 8774 | 0 | 0 | 0 | `BTW-USDT.jsonl.gz` |
| BTW-USDT | futures_taker_buy_sell | 2026-09-19T09:30:00.000Z | 2026-12-18T09:15:00.000Z | 8640 | 0 | 0 | 0 | `BTW-USDT.jsonl.gz` |
| BTW-USDT | spot_taker_buy_sell | 2026-09-19T09:30:00.000Z | 2026-12-18T09:15:00.000Z | 8640 | 0 | 0 | 0 | `BTW-USDT.jsonl.gz` |
| BTW-USDT | open_interest_usd | 2026-09-19T09:30:00.000Z | 2026-12-18T09:15:00.000Z | 8617 | 0 | 0 | 0 | `BTW-USDT.jsonl.gz` |
| BTW-USDT | liquidations_long_short | 2026-09-19T09:30:00.000Z | 2026-12-18T09:15:00.000Z | 8640 | 0 | 0 | 0 | `BTW-USDT.jsonl.gz` |
| BTW-USDT | funding_rate_oi_weighted | 2026-09-19T09:30:00.000Z | 2026-12-18T09:15:00.000Z | 8640 | 0 | 0 | 0 | `BTW-USDT.jsonl.gz` |
| BULLA-USDT | price_ohlc_bingx | 2026-09-18T00:00:00.000Z | 2026-12-18T09:15:00.000Z | 8774 | 0 | 0 | 0 | `BULLA-USDT.jsonl.gz` |
| BULLA-USDT | futures_taker_buy_sell | 2026-09-19T09:30:00.000Z | 2026-12-18T09:15:00.000Z | 8640 | 0 | 0 | 0 | `BULLA-USDT.jsonl.gz` |
| BULLA-USDT | spot_taker_buy_sell | нет данных | нет данных | 0 | 9 | 0 | 0 | `BULLA-USDT.jsonl.gz` |
| BULLA-USDT | open_interest_usd | 2026-09-19T09:30:00.000Z | 2026-12-18T09:15:00.000Z | 8617 | 0 | 0 | 0 | `BULLA-USDT.jsonl.gz` |
| BULLA-USDT | liquidations_long_short | 2026-09-19T09:30:00.000Z | 2026-12-18T09:15:00.000Z | 8640 | 0 | 0 | 0 | `BULLA-USDT.jsonl.gz` |
| BULLA-USDT | funding_rate_oi_weighted | 2026-09-19T09:30:00.000Z | 2026-12-18T09:15:00.000Z | 8640 | 0 | 0 | 0 | `BULLA-USDT.jsonl.gz` |
| C-USDT | price_ohlc_bingx | 2026-09-18T00:00:00.000Z | 2026-12-18T09:15:00.000Z | 8774 | 0 | 0 | 0 | `C-USDT.jsonl.gz` |
| C-USDT | futures_taker_buy_sell | 2026-09-19T09:30:00.000Z | 2026-12-18T09:15:00.000Z | 8640 | 0 | 0 | 0 | `C-USDT.jsonl.gz` |
| C-USDT | spot_taker_buy_sell | 2026-09-19T09:30:00.000Z | 2026-12-18T09:15:00.000Z | 8640 | 0 | 0 | 0 | `C-USDT.jsonl.gz` |
| C-USDT | open_interest_usd | 2026-09-19T09:30:00.000Z | 2026-12-18T09:15:00.000Z | 8619 | 0 | 0 | 0 | `C-USDT.jsonl.gz` |
| C-USDT | liquidations_long_short | 2026-09-19T09:30:00.000Z | 2026-12-18T09:15:00.000Z | 8640 | 0 | 0 | 0 | `C-USDT.jsonl.gz` |
| C-USDT | funding_rate_oi_weighted | 2026-09-19T09:30:00.000Z | 2026-12-18T09:15:00.000Z | 8640 | 0 | 0 | 0 | `C-USDT.jsonl.gz` |
| CAKE-USDT | price_ohlc_bingx | 2026-09-18T00:00:00.000Z | 2026-12-18T09:15:00.000Z | 8774 | 0 | 0 | 0 | `CAKE-USDT.jsonl.gz` |
| CAKE-USDT | futures_taker_buy_sell | 2026-09-19T09:30:00.000Z | 2026-12-18T09:15:00.000Z | 8640 | 0 | 0 | 0 | `CAKE-USDT.jsonl.gz` |
| CAKE-USDT | spot_taker_buy_sell | 2026-09-19T09:30:00.000Z | 2026-12-18T09:15:00.000Z | 8640 | 0 | 0 | 0 | `CAKE-USDT.jsonl.gz` |
| CAKE-USDT | open_interest_usd | 2026-09-19T09:30:00.000Z | 2026-12-18T09:15:00.000Z | 8617 | 0 | 0 | 0 | `CAKE-USDT.jsonl.gz` |
| CAKE-USDT | liquidations_long_short | 2026-09-19T09:30:00.000Z | 2026-12-18T09:15:00.000Z | 8640 | 0 | 0 | 0 | `CAKE-USDT.jsonl.gz` |
| CAKE-USDT | funding_rate_oi_weighted | 2026-09-19T09:30:00.000Z | 2026-12-18T09:15:00.000Z | 8640 | 0 | 0 | 0 | `CAKE-USDT.jsonl.gz` |
| CAP-USDT | price_ohlc_bingx | 2026-09-18T00:00:00.000Z | 2026-12-18T09:15:00.000Z | 8774 | 0 | 0 | 0 | `CAP-USDT.jsonl.gz` |
| CAP-USDT | futures_taker_buy_sell | 2026-09-19T09:30:00.000Z | 2026-12-18T09:15:00.000Z | 8640 | 0 | 0 | 0 | `CAP-USDT.jsonl.gz` |
| CAP-USDT | spot_taker_buy_sell | 2026-09-19T09:30:00.000Z | 2026-12-18T09:15:00.000Z | 8640 | 0 | 0 | 0 | `CAP-USDT.jsonl.gz` |
| CAP-USDT | open_interest_usd | 2026-09-19T09:30:00.000Z | 2026-12-18T09:15:00.000Z | 8619 | 0 | 0 | 0 | `CAP-USDT.jsonl.gz` |
| CAP-USDT | liquidations_long_short | 2026-09-19T09:30:00.000Z | 2026-12-18T09:15:00.000Z | 8640 | 0 | 0 | 0 | `CAP-USDT.jsonl.gz` |
| CAP-USDT | funding_rate_oi_weighted | 2026-09-19T09:30:00.000Z | 2026-12-18T09:15:00.000Z | 8640 | 0 | 0 | 0 | `CAP-USDT.jsonl.gz` |
| CARV-USDT | price_ohlc_bingx | 2026-09-18T00:00:00.000Z | 2026-12-18T09:15:00.000Z | 8774 | 0 | 0 | 0 | `CARV-USDT.jsonl.gz` |
| CARV-USDT | futures_taker_buy_sell | 2026-09-19T09:30:00.000Z | 2026-12-18T09:15:00.000Z | 8640 | 0 | 0 | 0 | `CARV-USDT.jsonl.gz` |
| CARV-USDT | spot_taker_buy_sell | 2026-09-19T09:30:00.000Z | 2026-12-18T09:15:00.000Z | 8640 | 0 | 0 | 0 | `CARV-USDT.jsonl.gz` |
| CARV-USDT | open_interest_usd | 2026-09-19T09:30:00.000Z | 2026-12-18T09:15:00.000Z | 8597 | 0 | 0 | 0 | `CARV-USDT.jsonl.gz` |
| CARV-USDT | liquidations_long_short | 2026-09-19T09:30:00.000Z | 2026-12-18T09:15:00.000Z | 8640 | 0 | 0 | 0 | `CARV-USDT.jsonl.gz` |
| CARV-USDT | funding_rate_oi_weighted | 2026-09-19T09:30:00.000Z | 2026-12-18T09:15:00.000Z | 8640 | 0 | 0 | 0 | `CARV-USDT.jsonl.gz` |
| CASHCAT-USDT | price_ohlc_bingx | 2026-09-18T00:00:00.000Z | 2026-12-18T09:15:00.000Z | 8774 | 0 | 0 | 0 | `CASHCAT-USDT.jsonl.gz` |
| CASHCAT-USDT | futures_taker_buy_sell | 2026-09-19T09:30:00.000Z | 2026-12-18T09:15:00.000Z | 8640 | 0 | 0 | 0 | `CASHCAT-USDT.jsonl.gz` |
| CASHCAT-USDT | spot_taker_buy_sell | 2026-09-19T09:30:00.000Z | 2026-12-18T09:15:00.000Z | 8640 | 0 | 0 | 0 | `CASHCAT-USDT.jsonl.gz` |
| CASHCAT-USDT | open_interest_usd | 2026-09-19T09:30:00.000Z | 2026-12-18T09:15:00.000Z | 8617 | 0 | 0 | 0 | `CASHCAT-USDT.jsonl.gz` |
| CASHCAT-USDT | liquidations_long_short | 2026-09-19T09:30:00.000Z | 2026-12-18T09:15:00.000Z | 8640 | 0 | 0 | 0 | `CASHCAT-USDT.jsonl.gz` |
| CASHCAT-USDT | funding_rate_oi_weighted | 2026-09-19T09:30:00.000Z | 2026-12-18T09:15:00.000Z | 8640 | 0 | 0 | 0 | `CASHCAT-USDT.jsonl.gz` |
| CATI-USDT | price_ohlc_bingx | 2026-09-18T00:00:00.000Z | 2026-12-18T09:15:00.000Z | 8774 | 0 | 0 | 0 | `CATI-USDT.jsonl.gz` |
| CATI-USDT | futures_taker_buy_sell | 2026-09-19T09:30:00.000Z | 2026-12-18T09:15:00.000Z | 8640 | 0 | 0 | 0 | `CATI-USDT.jsonl.gz` |
| CATI-USDT | spot_taker_buy_sell | 2026-09-19T09:30:00.000Z | 2026-12-18T09:15:00.000Z | 8640 | 0 | 0 | 0 | `CATI-USDT.jsonl.gz` |
| CATI-USDT | open_interest_usd | 2026-09-19T09:30:00.000Z | 2026-12-18T09:15:00.000Z | 8617 | 0 | 0 | 0 | `CATI-USDT.jsonl.gz` |
| CATI-USDT | liquidations_long_short | 2026-09-19T09:30:00.000Z | 2026-12-18T09:15:00.000Z | 8640 | 0 | 0 | 0 | `CATI-USDT.jsonl.gz` |
| CATI-USDT | funding_rate_oi_weighted | 2026-09-19T09:30:00.000Z | 2026-12-18T09:15:00.000Z | 8640 | 0 | 0 | 0 | `CATI-USDT.jsonl.gz` |
| CC-USDT | price_ohlc_bingx | 2026-09-18T00:00:00.000Z | 2026-12-18T09:15:00.000Z | 8774 | 0 | 0 | 0 | `CC-USDT.jsonl.gz` |
| CC-USDT | futures_taker_buy_sell | 2026-09-19T09:30:00.000Z | 2026-12-18T09:15:00.000Z | 8640 | 0 | 0 | 0 | `CC-USDT.jsonl.gz` |
| CC-USDT | spot_taker_buy_sell | 2026-09-19T09:30:00.000Z | 2026-12-18T09:15:00.000Z | 8640 | 0 | 0 | 0 | `CC-USDT.jsonl.gz` |
| CC-USDT | open_interest_usd | 2026-09-19T09:30:00.000Z | 2026-12-18T09:15:00.000Z | 8619 | 0 | 0 | 0 | `CC-USDT.jsonl.gz` |
| CC-USDT | liquidations_long_short | 2026-09-19T09:30:00.000Z | 2026-12-18T09:15:00.000Z | 8640 | 0 | 0 | 0 | `CC-USDT.jsonl.gz` |
| CC-USDT | funding_rate_oi_weighted | 2026-09-19T09:30:00.000Z | 2026-12-18T09:15:00.000Z | 8640 | 0 | 0 | 0 | `CC-USDT.jsonl.gz` |
| CELO-USDT | price_ohlc_bingx | 2026-09-18T00:00:00.000Z | 2026-12-18T09:15:00.000Z | 8774 | 0 | 0 | 0 | `CELO-USDT.jsonl.gz` |
| CELO-USDT | futures_taker_buy_sell | 2026-09-19T09:30:00.000Z | 2026-12-18T09:15:00.000Z | 8640 | 0 | 0 | 0 | `CELO-USDT.jsonl.gz` |
| CELO-USDT | spot_taker_buy_sell | 2026-09-19T09:30:00.000Z | 2026-12-18T09:15:00.000Z | 8640 | 0 | 0 | 0 | `CELO-USDT.jsonl.gz` |
| CELO-USDT | open_interest_usd | 2026-09-19T09:30:00.000Z | 2026-12-18T09:15:00.000Z | 8613 | 0 | 0 | 0 | `CELO-USDT.jsonl.gz` |
| CELO-USDT | liquidations_long_short | 2026-09-19T09:30:00.000Z | 2026-12-18T09:15:00.000Z | 8640 | 0 | 0 | 0 | `CELO-USDT.jsonl.gz` |
| CELO-USDT | funding_rate_oi_weighted | 2026-09-19T09:30:00.000Z | 2026-12-18T09:15:00.000Z | 8640 | 0 | 0 | 0 | `CELO-USDT.jsonl.gz` |
| CELR-USDT | price_ohlc_bingx | 2026-09-20T13:45:00.000Z | 2026-12-18T09:15:00.000Z | 8527 | 0 | 0 | 0 | `CELR-USDT.jsonl.gz` |
| CELR-USDT | futures_taker_buy_sell | 2026-09-19T09:30:00.000Z | 2026-12-18T09:15:00.000Z | 8640 | 0 | 0 | 0 | `CELR-USDT.jsonl.gz` |
| CELR-USDT | spot_taker_buy_sell | 2026-09-19T09:30:00.000Z | 2026-12-18T09:15:00.000Z | 8640 | 0 | 0 | 0 | `CELR-USDT.jsonl.gz` |
| CELR-USDT | open_interest_usd | 2026-09-19T09:30:00.000Z | 2026-12-18T09:15:00.000Z | 8617 | 0 | 0 | 0 | `CELR-USDT.jsonl.gz` |
| CELR-USDT | liquidations_long_short | 2026-09-19T09:30:00.000Z | 2026-12-18T09:15:00.000Z | 8640 | 0 | 0 | 0 | `CELR-USDT.jsonl.gz` |
| CELR-USDT | funding_rate_oi_weighted | 2026-09-19T09:30:00.000Z | 2026-12-18T09:15:00.000Z | 8640 | 0 | 0 | 0 | `CELR-USDT.jsonl.gz` |
| CETUS-USDT | price_ohlc_bingx | 2026-09-18T00:00:00.000Z | 2026-12-18T09:15:00.000Z | 8774 | 0 | 0 | 0 | `CETUS-USDT.jsonl.gz` |
| CETUS-USDT | futures_taker_buy_sell | 2026-09-19T09:30:00.000Z | 2026-12-18T09:15:00.000Z | 8640 | 0 | 0 | 0 | `CETUS-USDT.jsonl.gz` |
| CETUS-USDT | spot_taker_buy_sell | 2026-09-19T09:30:00.000Z | 2026-12-18T09:15:00.000Z | 8640 | 0 | 0 | 0 | `CETUS-USDT.jsonl.gz` |
| CETUS-USDT | open_interest_usd | 2026-09-19T09:30:00.000Z | 2026-12-18T09:15:00.000Z | 8619 | 0 | 0 | 0 | `CETUS-USDT.jsonl.gz` |
| CETUS-USDT | liquidations_long_short | 2026-09-19T09:30:00.000Z | 2026-12-18T09:15:00.000Z | 8640 | 0 | 0 | 0 | `CETUS-USDT.jsonl.gz` |
| CETUS-USDT | funding_rate_oi_weighted | 2026-09-19T09:30:00.000Z | 2026-12-18T09:15:00.000Z | 8640 | 0 | 0 | 0 | `CETUS-USDT.jsonl.gz` |
| CFG-USDT | price_ohlc_bingx | 2026-09-18T00:00:00.000Z | 2026-12-18T09:15:00.000Z | 8774 | 0 | 0 | 0 | `CFG-USDT.jsonl.gz` |
| CFG-USDT | futures_taker_buy_sell | 2026-09-19T09:30:00.000Z | 2026-12-18T09:15:00.000Z | 8640 | 0 | 0 | 0 | `CFG-USDT.jsonl.gz` |
| CFG-USDT | spot_taker_buy_sell | 2026-09-19T09:30:00.000Z | 2026-12-18T09:15:00.000Z | 8640 | 0 | 0 | 0 | `CFG-USDT.jsonl.gz` |
| CFG-USDT | open_interest_usd | 2026-09-19T09:30:00.000Z | 2026-12-18T09:15:00.000Z | 8618 | 0 | 0 | 0 | `CFG-USDT.jsonl.gz` |
| CFG-USDT | liquidations_long_short | 2026-09-19T09:30:00.000Z | 2026-12-18T09:15:00.000Z | 8640 | 0 | 0 | 0 | `CFG-USDT.jsonl.gz` |
| CFG-USDT | funding_rate_oi_weighted | 2026-09-19T09:30:00.000Z | 2026-12-18T09:15:00.000Z | 8640 | 0 | 0 | 0 | `CFG-USDT.jsonl.gz` |
| CFX-USDT | price_ohlc_bingx | 2026-09-18T00:00:00.000Z | 2026-12-18T09:15:00.000Z | 8774 | 0 | 0 | 0 | `CFX-USDT.jsonl.gz` |
| CFX-USDT | futures_taker_buy_sell | 2026-09-19T09:30:00.000Z | 2026-12-18T09:15:00.000Z | 8640 | 0 | 0 | 0 | `CFX-USDT.jsonl.gz` |
| CFX-USDT | spot_taker_buy_sell | 2026-09-19T09:30:00.000Z | 2026-12-18T09:15:00.000Z | 8640 | 0 | 0 | 0 | `CFX-USDT.jsonl.gz` |
| CFX-USDT | open_interest_usd | 2026-09-19T09:30:00.000Z | 2026-12-18T09:15:00.000Z | 8619 | 0 | 0 | 0 | `CFX-USDT.jsonl.gz` |
| CFX-USDT | liquidations_long_short | 2026-09-19T09:30:00.000Z | 2026-12-18T09:15:00.000Z | 8640 | 0 | 0 | 0 | `CFX-USDT.jsonl.gz` |
| CFX-USDT | funding_rate_oi_weighted | 2026-09-19T09:30:00.000Z | 2026-12-18T09:15:00.000Z | 8640 | 0 | 0 | 0 | `CFX-USDT.jsonl.gz` |
| CGPT-USDT | price_ohlc_bingx | 2026-09-18T00:00:00.000Z | 2026-12-18T09:15:00.000Z | 8774 | 0 | 0 | 0 | `CGPT-USDT.jsonl.gz` |
| CGPT-USDT | futures_taker_buy_sell | 2026-09-19T09:30:00.000Z | 2026-12-18T09:15:00.000Z | 8640 | 0 | 0 | 0 | `CGPT-USDT.jsonl.gz` |
| CGPT-USDT | spot_taker_buy_sell | 2026-09-19T09:30:00.000Z | 2026-12-18T09:15:00.000Z | 8640 | 0 | 0 | 0 | `CGPT-USDT.jsonl.gz` |
| CGPT-USDT | open_interest_usd | 2026-09-19T09:30:00.000Z | 2026-12-18T09:15:00.000Z | 8618 | 0 | 0 | 0 | `CGPT-USDT.jsonl.gz` |
| CGPT-USDT | liquidations_long_short | 2026-09-19T09:30:00.000Z | 2026-12-18T09:15:00.000Z | 8640 | 0 | 0 | 0 | `CGPT-USDT.jsonl.gz` |
| CGPT-USDT | funding_rate_oi_weighted | 2026-09-19T09:30:00.000Z | 2026-12-18T09:15:00.000Z | 8640 | 0 | 0 | 0 | `CGPT-USDT.jsonl.gz` |
| CHILLGUY-USDT | price_ohlc_bingx | 2026-09-18T00:00:00.000Z | 2026-12-18T09:15:00.000Z | 8774 | 0 | 0 | 0 | `CHILLGUY-USDT.jsonl.gz` |
| CHILLGUY-USDT | futures_taker_buy_sell | 2026-09-19T09:30:00.000Z | 2026-12-18T09:15:00.000Z | 8640 | 0 | 0 | 0 | `CHILLGUY-USDT.jsonl.gz` |
| CHILLGUY-USDT | spot_taker_buy_sell | 2026-09-19T09:30:00.000Z | 2026-12-18T09:15:00.000Z | 8640 | 0 | 0 | 0 | `CHILLGUY-USDT.jsonl.gz` |
| CHILLGUY-USDT | open_interest_usd | 2026-09-19T09:30:00.000Z | 2026-12-18T09:15:00.000Z | 8619 | 0 | 0 | 0 | `CHILLGUY-USDT.jsonl.gz` |
| CHILLGUY-USDT | liquidations_long_short | 2026-09-19T09:30:00.000Z | 2026-12-18T09:15:00.000Z | 8640 | 0 | 0 | 0 | `CHILLGUY-USDT.jsonl.gz` |
| CHILLGUY-USDT | funding_rate_oi_weighted | 2026-09-19T09:30:00.000Z | 2026-12-18T09:15:00.000Z | 8640 | 0 | 0 | 0 | `CHILLGUY-USDT.jsonl.gz` |
| CHIP-USDT | price_ohlc_bingx | 2026-09-18T00:00:00.000Z | 2026-12-18T09:15:00.000Z | 8774 | 0 | 0 | 0 | `CHIP-USDT.jsonl.gz` |
| CHIP-USDT | futures_taker_buy_sell | 2026-09-19T09:30:00.000Z | 2026-12-18T09:15:00.000Z | 8640 | 0 | 0 | 0 | `CHIP-USDT.jsonl.gz` |
| CHIP-USDT | spot_taker_buy_sell | 2026-09-19T09:30:00.000Z | 2026-12-18T09:15:00.000Z | 8640 | 0 | 0 | 0 | `CHIP-USDT.jsonl.gz` |
| CHIP-USDT | open_interest_usd | 2026-09-19T09:30:00.000Z | 2026-12-18T09:15:00.000Z | 8616 | 0 | 0 | 0 | `CHIP-USDT.jsonl.gz` |
| CHIP-USDT | liquidations_long_short | 2026-09-19T09:30:00.000Z | 2026-12-18T09:15:00.000Z | 8640 | 0 | 0 | 0 | `CHIP-USDT.jsonl.gz` |
| CHIP-USDT | funding_rate_oi_weighted | 2026-09-19T09:30:00.000Z | 2026-12-18T09:15:00.000Z | 8640 | 0 | 0 | 0 | `CHIP-USDT.jsonl.gz` |
| CHR-USDT | price_ohlc_bingx | 2026-09-18T00:00:00.000Z | 2026-12-18T09:15:00.000Z | 8774 | 0 | 0 | 0 | `CHR-USDT.jsonl.gz` |
| CHR-USDT | futures_taker_buy_sell | 2026-09-19T09:30:00.000Z | 2026-12-18T09:15:00.000Z | 8640 | 0 | 0 | 0 | `CHR-USDT.jsonl.gz` |
| CHR-USDT | spot_taker_buy_sell | 2026-09-19T09:30:00.000Z | 2026-12-18T09:15:00.000Z | 8640 | 0 | 0 | 0 | `CHR-USDT.jsonl.gz` |
| CHR-USDT | open_interest_usd | 2026-09-19T09:30:00.000Z | 2026-12-18T09:15:00.000Z | 8614 | 0 | 0 | 0 | `CHR-USDT.jsonl.gz` |
| CHR-USDT | liquidations_long_short | 2026-09-19T09:30:00.000Z | 2026-12-18T09:15:00.000Z | 8640 | 0 | 0 | 0 | `CHR-USDT.jsonl.gz` |
| CHR-USDT | funding_rate_oi_weighted | 2026-09-19T09:30:00.000Z | 2026-12-18T09:15:00.000Z | 8640 | 0 | 0 | 0 | `CHR-USDT.jsonl.gz` |
| CHZ-USDT | price_ohlc_bingx | 2026-09-18T00:00:00.000Z | 2026-12-18T09:15:00.000Z | 8774 | 0 | 0 | 0 | `CHZ-USDT.jsonl.gz` |
| CHZ-USDT | futures_taker_buy_sell | 2026-09-19T09:30:00.000Z | 2026-12-18T09:15:00.000Z | 8640 | 0 | 0 | 0 | `CHZ-USDT.jsonl.gz` |
| CHZ-USDT | spot_taker_buy_sell | 2026-09-19T09:30:00.000Z | 2026-12-18T09:15:00.000Z | 8640 | 0 | 0 | 0 | `CHZ-USDT.jsonl.gz` |
| CHZ-USDT | open_interest_usd | 2026-09-19T09:30:00.000Z | 2026-12-18T09:30:00.000Z | 8620 | 0 | 0 | 0 | `CHZ-USDT.jsonl.gz` |
| CHZ-USDT | liquidations_long_short | 2026-09-19T09:45:00.000Z | 2026-12-18T09:30:00.000Z | 8640 | 0 | 0 | 0 | `CHZ-USDT.jsonl.gz` |
| CHZ-USDT | funding_rate_oi_weighted | 2026-09-19T09:45:00.000Z | 2026-12-18T09:30:00.000Z | 8640 | 0 | 0 | 0 | `CHZ-USDT.jsonl.gz` |
| CITREA-USDT | price_ohlc_bingx | нет данных | нет данных | 0 | 0 | 0 | 9 | `CITREA-USDT.jsonl.gz` |
| CITREA-USDT | futures_taker_buy_sell | 2026-09-19T09:45:00.000Z | 2026-12-18T09:30:00.000Z | 8640 | 0 | 0 | 0 | `CITREA-USDT.jsonl.gz` |
| CITREA-USDT | spot_taker_buy_sell | нет данных | нет данных | 0 | 9 | 0 | 0 | `CITREA-USDT.jsonl.gz` |
| CITREA-USDT | open_interest_usd | нет данных | нет данных | 0 | 9 | 0 | 0 | `CITREA-USDT.jsonl.gz` |
| CITREA-USDT | liquidations_long_short | нет данных | нет данных | 0 | 9 | 0 | 0 | `CITREA-USDT.jsonl.gz` |
| CITREA-USDT | funding_rate_oi_weighted | нет данных | нет данных | 0 | 9 | 0 | 0 | `CITREA-USDT.jsonl.gz` |
| CKB-USDT | price_ohlc_bingx | 2026-09-18T00:00:00.000Z | 2026-12-18T09:30:00.000Z | 8775 | 0 | 0 | 0 | `CKB-USDT.jsonl.gz` |
| CKB-USDT | futures_taker_buy_sell | 2026-09-19T09:45:00.000Z | 2026-12-18T09:30:00.000Z | 8640 | 0 | 0 | 0 | `CKB-USDT.jsonl.gz` |
| CKB-USDT | spot_taker_buy_sell | 2026-09-19T09:45:00.000Z | 2026-12-18T09:30:00.000Z | 8640 | 0 | 0 | 0 | `CKB-USDT.jsonl.gz` |
| CKB-USDT | open_interest_usd | 2026-09-19T09:45:00.000Z | 2026-12-18T09:30:00.000Z | 8618 | 0 | 0 | 0 | `CKB-USDT.jsonl.gz` |
| CKB-USDT | liquidations_long_short | 2026-09-19T09:45:00.000Z | 2026-12-18T09:30:00.000Z | 8640 | 0 | 0 | 0 | `CKB-USDT.jsonl.gz` |
| CKB-USDT | funding_rate_oi_weighted | 2026-09-19T09:45:00.000Z | 2026-12-18T09:30:00.000Z | 8640 | 0 | 0 | 0 | `CKB-USDT.jsonl.gz` |
| CLANKER-USDT | price_ohlc_bingx | 2026-09-18T00:00:00.000Z | 2026-12-18T09:30:00.000Z | 8775 | 0 | 0 | 1 | `CLANKER-USDT.jsonl.gz` |
| CLANKER-USDT | futures_taker_buy_sell | 2026-09-19T09:45:00.000Z | 2026-12-18T09:30:00.000Z | 8640 | 0 | 0 | 0 | `CLANKER-USDT.jsonl.gz` |
| CLANKER-USDT | spot_taker_buy_sell | 2026-09-19T09:45:00.000Z | 2026-12-18T09:30:00.000Z | 8640 | 0 | 0 | 2 | `CLANKER-USDT.jsonl.gz` |
| CLANKER-USDT | open_interest_usd | 2026-09-19T09:45:00.000Z | 2026-12-18T09:30:00.000Z | 8604 | 0 | 0 | 0 | `CLANKER-USDT.jsonl.gz` |
| CLANKER-USDT | liquidations_long_short | 2026-09-19T09:45:00.000Z | 2026-12-18T09:30:00.000Z | 8640 | 0 | 0 | 0 | `CLANKER-USDT.jsonl.gz` |
| CLANKER-USDT | funding_rate_oi_weighted | 2026-09-19T09:45:00.000Z | 2026-12-18T09:30:00.000Z | 8640 | 0 | 0 | 0 | `CLANKER-USDT.jsonl.gz` |
| CLAWDE-USDT | price_ohlc_bingx | нет данных | нет данных | 0 | 9 | 0 | 1 | `CLAWDE-USDT.jsonl.gz` |
| CLAWDE-USDT | futures_taker_buy_sell | 2026-09-19T09:45:00.000Z | 2026-12-18T09:30:00.000Z | 8640 | 0 | 0 | 0 | `CLAWDE-USDT.jsonl.gz` |
| CLAWDE-USDT | spot_taker_buy_sell | нет данных | нет данных | 0 | 9 | 0 | 0 | `CLAWDE-USDT.jsonl.gz` |
| CLAWDE-USDT | open_interest_usd | 2026-12-09T09:00:00.000Z | 2026-12-18T09:30:00.000Z | 867 | 7 | 0 | 0 | `CLAWDE-USDT.jsonl.gz` |
| CLAWDE-USDT | liquidations_long_short | нет данных | нет данных | 0 | 9 | 0 | 0 | `CLAWDE-USDT.jsonl.gz` |
| CLAWDE-USDT | funding_rate_oi_weighted | 2026-12-09T09:00:00.000Z | 2026-12-18T09:30:00.000Z | 867 | 7 | 0 | 0 | `CLAWDE-USDT.jsonl.gz` |
| CLO-USDT | price_ohlc_bingx | 2026-09-18T00:00:00.000Z | 2026-12-18T09:30:00.000Z | 8775 | 0 | 0 | 0 | `CLO-USDT.jsonl.gz` |
| CLO-USDT | futures_taker_buy_sell | 2026-09-19T09:45:00.000Z | 2026-12-18T09:30:00.000Z | 8640 | 0 | 0 | 0 | `CLO-USDT.jsonl.gz` |
| CLO-USDT | spot_taker_buy_sell | нет данных | нет данных | 0 | 9 | 0 | 0 | `CLO-USDT.jsonl.gz` |
| CLO-USDT | open_interest_usd | 2026-09-19T09:45:00.000Z | 2026-12-18T09:30:00.000Z | 8619 | 0 | 0 | 0 | `CLO-USDT.jsonl.gz` |
| CLO-USDT | liquidations_long_short | 2026-09-19T09:45:00.000Z | 2026-12-18T09:30:00.000Z | 8640 | 0 | 0 | 0 | `CLO-USDT.jsonl.gz` |
| CLO-USDT | funding_rate_oi_weighted | 2026-09-19T09:45:00.000Z | 2026-12-18T09:30:00.000Z | 8640 | 0 | 0 | 0 | `CLO-USDT.jsonl.gz` |
| CNPY-USDT | price_ohlc_bingx | 2026-09-18T00:00:00.000Z | 2026-12-18T09:45:00.000Z | 8776 | 0 | 0 | 0 | `CNPY-USDT.jsonl.gz` |
| CNPY-USDT | futures_taker_buy_sell | 2026-09-19T10:00:00.000Z | 2026-12-18T09:45:00.000Z | 8640 | 0 | 0 | 0 | `CNPY-USDT.jsonl.gz` |
| CNPY-USDT | spot_taker_buy_sell | 2026-09-19T10:00:00.000Z | 2026-12-18T09:45:00.000Z | 8640 | 0 | 0 | 0 | `CNPY-USDT.jsonl.gz` |
| CNPY-USDT | open_interest_usd | 2026-09-19T10:00:00.000Z | 2026-12-18T09:45:00.000Z | 8617 | 0 | 0 | 0 | `CNPY-USDT.jsonl.gz` |
| CNPY-USDT | liquidations_long_short | 2026-09-19T10:00:00.000Z | 2026-12-18T09:45:00.000Z | 8640 | 0 | 0 | 0 | `CNPY-USDT.jsonl.gz` |
| CNPY-USDT | funding_rate_oi_weighted | 2026-09-19T10:00:00.000Z | 2026-12-18T09:45:00.000Z | 8640 | 0 | 0 | 0 | `CNPY-USDT.jsonl.gz` |
| COAI-USDT | price_ohlc_bingx | 2026-09-18T00:00:00.000Z | 2026-12-18T10:00:00.000Z | 8777 | 0 | 0 | 2 | `COAI-USDT.jsonl.gz` |
| COAI-USDT | futures_taker_buy_sell | 2026-09-19T10:15:00.000Z | 2026-12-18T10:00:00.000Z | 8640 | 0 | 0 | 0 | `COAI-USDT.jsonl.gz` |
| COAI-USDT | spot_taker_buy_sell | 2026-09-19T10:15:00.000Z | 2026-12-18T10:00:00.000Z | 8640 | 0 | 0 | 0 | `COAI-USDT.jsonl.gz` |
| COAI-USDT | open_interest_usd | 2026-09-19T10:15:00.000Z | 2026-12-18T10:00:00.000Z | 8617 | 0 | 0 | 0 | `COAI-USDT.jsonl.gz` |
| COAI-USDT | liquidations_long_short | 2026-09-19T10:15:00.000Z | 2026-12-18T10:00:00.000Z | 8640 | 0 | 0 | 0 | `COAI-USDT.jsonl.gz` |
| COAI-USDT | funding_rate_oi_weighted | 2026-09-19T10:15:00.000Z | 2026-12-18T10:00:00.000Z | 8640 | 0 | 0 | 0 | `COAI-USDT.jsonl.gz` |
| COLLECT-USDT | price_ohlc_bingx | 2026-09-18T00:00:00.000Z | 2026-12-18T10:00:00.000Z | 8777 | 0 | 0 | 0 | `COLLECT-USDT.jsonl.gz` |
| COLLECT-USDT | futures_taker_buy_sell | 2026-09-19T10:15:00.000Z | 2026-12-18T10:00:00.000Z | 8640 | 0 | 0 | 0 | `COLLECT-USDT.jsonl.gz` |
| COLLECT-USDT | spot_taker_buy_sell | 2026-09-19T10:15:00.000Z | 2026-12-18T10:00:00.000Z | 8640 | 0 | 0 | 0 | `COLLECT-USDT.jsonl.gz` |
| COLLECT-USDT | open_interest_usd | 2026-09-19T10:15:00.000Z | 2026-12-18T10:00:00.000Z | 8590 | 0 | 0 | 0 | `COLLECT-USDT.jsonl.gz` |
| COLLECT-USDT | liquidations_long_short | 2026-09-19T10:15:00.000Z | 2026-12-18T10:00:00.000Z | 8640 | 0 | 0 | 0 | `COLLECT-USDT.jsonl.gz` |
| COLLECT-USDT | funding_rate_oi_weighted | 2026-09-19T10:15:00.000Z | 2026-12-18T10:00:00.000Z | 8640 | 0 | 0 | 0 | `COLLECT-USDT.jsonl.gz` |
| COMP-USDT | price_ohlc_bingx | 2026-09-18T00:00:00.000Z | 2026-12-18T10:00:00.000Z | 8777 | 0 | 0 | 0 | `COMP-USDT.jsonl.gz` |
| COMP-USDT | futures_taker_buy_sell | 2026-09-19T10:15:00.000Z | 2026-12-18T10:00:00.000Z | 8640 | 0 | 0 | 0 | `COMP-USDT.jsonl.gz` |
| COMP-USDT | spot_taker_buy_sell | 2026-09-19T10:15:00.000Z | 2026-12-18T10:00:00.000Z | 8640 | 0 | 0 | 0 | `COMP-USDT.jsonl.gz` |
| COMP-USDT | open_interest_usd | 2026-09-19T10:15:00.000Z | 2026-12-18T10:00:00.000Z | 8608 | 0 | 0 | 0 | `COMP-USDT.jsonl.gz` |
| COMP-USDT | liquidations_long_short | 2026-09-19T10:15:00.000Z | 2026-12-18T10:00:00.000Z | 8640 | 0 | 0 | 0 | `COMP-USDT.jsonl.gz` |
| COMP-USDT | funding_rate_oi_weighted | 2026-09-19T10:15:00.000Z | 2026-12-18T10:00:00.000Z | 8640 | 0 | 0 | 0 | `COMP-USDT.jsonl.gz` |
| COOKIE-USDT | price_ohlc_bingx | 2026-09-18T00:00:00.000Z | 2026-12-18T10:00:00.000Z | 8777 | 0 | 0 | 0 | `COOKIE-USDT.jsonl.gz` |
| COOKIE-USDT | futures_taker_buy_sell | 2026-09-19T10:15:00.000Z | 2026-12-18T10:00:00.000Z | 8640 | 0 | 0 | 0 | `COOKIE-USDT.jsonl.gz` |
| COOKIE-USDT | spot_taker_buy_sell | 2026-09-19T10:15:00.000Z | 2026-12-18T10:00:00.000Z | 8640 | 0 | 0 | 0 | `COOKIE-USDT.jsonl.gz` |
| COOKIE-USDT | open_interest_usd | 2026-09-19T10:15:00.000Z | 2026-12-18T10:00:00.000Z | 8619 | 0 | 0 | 0 | `COOKIE-USDT.jsonl.gz` |
| COOKIE-USDT | liquidations_long_short | 2026-09-19T10:15:00.000Z | 2026-12-18T10:00:00.000Z | 8640 | 0 | 0 | 0 | `COOKIE-USDT.jsonl.gz` |
| COOKIE-USDT | funding_rate_oi_weighted | 2026-09-19T10:15:00.000Z | 2026-12-18T10:00:00.000Z | 8640 | 0 | 0 | 0 | `COOKIE-USDT.jsonl.gz` |
| CORE-USDT | price_ohlc_bingx | 2026-09-18T00:00:00.000Z | 2026-12-18T10:00:00.000Z | 8777 | 0 | 0 | 0 | `CORE-USDT.jsonl.gz` |
| CORE-USDT | futures_taker_buy_sell | 2026-09-19T10:15:00.000Z | 2026-12-18T10:00:00.000Z | 8640 | 0 | 0 | 0 | `CORE-USDT.jsonl.gz` |
| CORE-USDT | spot_taker_buy_sell | 2026-09-19T10:15:00.000Z | 2026-12-18T10:00:00.000Z | 8640 | 0 | 0 | 0 | `CORE-USDT.jsonl.gz` |
| CORE-USDT | open_interest_usd | 2026-09-19T10:15:00.000Z | 2026-12-18T10:00:00.000Z | 8617 | 0 | 0 | 0 | `CORE-USDT.jsonl.gz` |
| CORE-USDT | liquidations_long_short | 2026-09-19T10:15:00.000Z | 2026-12-18T10:00:00.000Z | 8640 | 0 | 0 | 0 | `CORE-USDT.jsonl.gz` |
| CORE-USDT | funding_rate_oi_weighted | 2026-09-19T10:15:00.000Z | 2026-12-18T10:00:00.000Z | 8640 | 0 | 0 | 0 | `CORE-USDT.jsonl.gz` |
| COTI-USDT | price_ohlc_bingx | 2026-09-18T00:00:00.000Z | 2026-12-18T10:00:00.000Z | 8777 | 0 | 0 | 0 | `COTI-USDT.jsonl.gz` |
| COTI-USDT | futures_taker_buy_sell | 2026-09-19T10:15:00.000Z | 2026-12-18T10:00:00.000Z | 8640 | 0 | 0 | 0 | `COTI-USDT.jsonl.gz` |
| COTI-USDT | spot_taker_buy_sell | 2026-09-19T10:15:00.000Z | 2026-12-18T10:00:00.000Z | 8640 | 0 | 0 | 0 | `COTI-USDT.jsonl.gz` |
| COTI-USDT | open_interest_usd | 2026-09-19T10:15:00.000Z | 2026-12-18T10:00:00.000Z | 8619 | 0 | 0 | 0 | `COTI-USDT.jsonl.gz` |
| COTI-USDT | liquidations_long_short | 2026-09-19T10:15:00.000Z | 2026-12-18T10:00:00.000Z | 8640 | 0 | 0 | 0 | `COTI-USDT.jsonl.gz` |
| COTI-USDT | funding_rate_oi_weighted | 2026-09-19T10:15:00.000Z | 2026-12-18T10:00:00.000Z | 8640 | 0 | 0 | 0 | `COTI-USDT.jsonl.gz` |
| COW-USDT | price_ohlc_bingx | 2026-09-18T00:00:00.000Z | 2026-12-18T10:00:00.000Z | 8777 | 0 | 0 | 0 | `COW-USDT.jsonl.gz` |
| COW-USDT | futures_taker_buy_sell | 2026-09-19T10:15:00.000Z | 2026-12-18T10:00:00.000Z | 8640 | 0 | 0 | 0 | `COW-USDT.jsonl.gz` |
| COW-USDT | spot_taker_buy_sell | 2026-09-19T10:15:00.000Z | 2026-12-18T10:00:00.000Z | 8640 | 0 | 0 | 0 | `COW-USDT.jsonl.gz` |
| COW-USDT | open_interest_usd | 2026-09-19T10:15:00.000Z | 2026-12-18T10:00:00.000Z | 8595 | 0 | 0 | 0 | `COW-USDT.jsonl.gz` |
| COW-USDT | liquidations_long_short | 2026-09-19T10:15:00.000Z | 2026-12-18T10:00:00.000Z | 8640 | 0 | 0 | 0 | `COW-USDT.jsonl.gz` |
| COW-USDT | funding_rate_oi_weighted | 2026-09-19T10:15:00.000Z | 2026-12-18T10:00:00.000Z | 8640 | 0 | 0 | 0 | `COW-USDT.jsonl.gz` |
| CP-USDT | price_ohlc_bingx | 2026-09-18T00:00:00.000Z | 2026-12-18T10:00:00.000Z | 8777 | 0 | 0 | 0 | `CP-USDT.jsonl.gz` |
| CP-USDT | futures_taker_buy_sell | 2026-09-19T10:15:00.000Z | 2026-12-18T10:00:00.000Z | 8640 | 0 | 0 | 0 | `CP-USDT.jsonl.gz` |
| CP-USDT | spot_taker_buy_sell | 2026-09-19T10:15:00.000Z | 2026-12-18T10:00:00.000Z | 8640 | 0 | 0 | 0 | `CP-USDT.jsonl.gz` |
| CP-USDT | open_interest_usd | 2026-09-19T10:15:00.000Z | 2026-12-18T10:00:00.000Z | 8617 | 0 | 0 | 0 | `CP-USDT.jsonl.gz` |
| CP-USDT | liquidations_long_short | 2026-09-19T10:15:00.000Z | 2026-12-18T10:00:00.000Z | 8640 | 0 | 0 | 0 | `CP-USDT.jsonl.gz` |
| CP-USDT | funding_rate_oi_weighted | 2026-09-19T10:15:00.000Z | 2026-12-18T10:00:00.000Z | 8640 | 0 | 0 | 0 | `CP-USDT.jsonl.gz` |
| CRO-USDT | price_ohlc_bingx | 2026-09-18T00:00:00.000Z | 2026-12-18T10:00:00.000Z | 8777 | 0 | 0 | 0 | `CRO-USDT.jsonl.gz` |
| CRO-USDT | futures_taker_buy_sell | 2026-09-19T10:15:00.000Z | 2026-12-18T10:00:00.000Z | 8640 | 0 | 0 | 0 | `CRO-USDT.jsonl.gz` |
| CRO-USDT | spot_taker_buy_sell | 2026-09-19T10:15:00.000Z | 2026-12-18T10:00:00.000Z | 8640 | 0 | 0 | 0 | `CRO-USDT.jsonl.gz` |
| CRO-USDT | open_interest_usd | 2026-09-19T10:15:00.000Z | 2026-12-18T10:00:00.000Z | 8617 | 0 | 0 | 0 | `CRO-USDT.jsonl.gz` |
| CRO-USDT | liquidations_long_short | 2026-09-19T10:15:00.000Z | 2026-12-18T10:00:00.000Z | 8640 | 0 | 0 | 0 | `CRO-USDT.jsonl.gz` |
| CRO-USDT | funding_rate_oi_weighted | 2026-09-19T10:15:00.000Z | 2026-12-18T10:00:00.000Z | 8640 | 0 | 0 | 0 | `CRO-USDT.jsonl.gz` |
| CROSS-USDT | price_ohlc_bingx | нет данных | нет данных | 0 | 0 | 0 | 9 | `CROSS-USDT.jsonl.gz` |
| CROSS-USDT | futures_taker_buy_sell | 2026-09-19T10:15:00.000Z | 2026-12-18T10:00:00.000Z | 8640 | 0 | 0 | 0 | `CROSS-USDT.jsonl.gz` |
| CROSS-USDT | spot_taker_buy_sell | 2026-09-19T10:15:00.000Z | 2026-12-18T10:00:00.000Z | 8640 | 0 | 0 | 0 | `CROSS-USDT.jsonl.gz` |
| CROSS-USDT | open_interest_usd | 2026-09-19T10:15:00.000Z | 2026-12-18T10:00:00.000Z | 8617 | 0 | 0 | 0 | `CROSS-USDT.jsonl.gz` |
| CROSS-USDT | liquidations_long_short | 2026-09-19T10:15:00.000Z | 2026-12-18T10:00:00.000Z | 8640 | 0 | 0 | 0 | `CROSS-USDT.jsonl.gz` |
| CROSS-USDT | funding_rate_oi_weighted | 2026-09-19T10:15:00.000Z | 2026-12-18T10:00:00.000Z | 8640 | 0 | 0 | 0 | `CROSS-USDT.jsonl.gz` |
| CRV-USDT | price_ohlc_bingx | 2026-09-18T00:00:00.000Z | 2026-12-18T10:00:00.000Z | 8777 | 0 | 0 | 0 | `CRV-USDT.jsonl.gz` |
| CRV-USDT | futures_taker_buy_sell | 2026-09-19T10:15:00.000Z | 2026-12-18T10:00:00.000Z | 8640 | 0 | 0 | 0 | `CRV-USDT.jsonl.gz` |
| CRV-USDT | spot_taker_buy_sell | 2026-09-19T10:15:00.000Z | 2026-12-18T10:00:00.000Z | 8640 | 0 | 0 | 0 | `CRV-USDT.jsonl.gz` |
| CRV-USDT | open_interest_usd | 2026-09-19T10:15:00.000Z | 2026-12-18T10:00:00.000Z | 8619 | 0 | 0 | 0 | `CRV-USDT.jsonl.gz` |
| CRV-USDT | liquidations_long_short | 2026-09-19T10:15:00.000Z | 2026-12-18T10:00:00.000Z | 8640 | 0 | 0 | 0 | `CRV-USDT.jsonl.gz` |
| CRV-USDT | funding_rate_oi_weighted | 2026-09-19T10:15:00.000Z | 2026-12-18T10:00:00.000Z | 8640 | 0 | 0 | 0 | `CRV-USDT.jsonl.gz` |
| CT-USDT | price_ohlc_bingx | 2026-10-01T16:00:00.000Z | 2026-12-18T10:00:00.000Z | 7465 | 1 | 0 | 0 | `CT-USDT.jsonl.gz` |
| CT-USDT | futures_taker_buy_sell | 2026-09-19T10:15:00.000Z | 2026-12-18T10:00:00.000Z | 8640 | 0 | 0 | 0 | `CT-USDT.jsonl.gz` |
| CT-USDT | spot_taker_buy_sell | 2026-09-19T10:15:00.000Z | 2026-12-18T10:00:00.000Z | 8640 | 0 | 0 | 0 | `CT-USDT.jsonl.gz` |
| CT-USDT | open_interest_usd | 2026-09-30T08:15:00.000Z | 2026-12-18T10:00:00.000Z | 7571 | 1 | 0 | 0 | `CT-USDT.jsonl.gz` |
| CT-USDT | liquidations_long_short | 2026-09-19T10:15:00.000Z | 2026-12-18T10:00:00.000Z | 8640 | 0 | 0 | 0 | `CT-USDT.jsonl.gz` |
| CT-USDT | funding_rate_oi_weighted | 2026-09-30T08:15:00.000Z | 2026-12-18T10:00:00.000Z | 7592 | 1 | 0 | 0 | `CT-USDT.jsonl.gz` |
| CTK-USDT | price_ohlc_bingx | 2026-09-18T00:00:00.000Z | 2026-12-18T10:00:00.000Z | 8777 | 0 | 0 | 0 | `CTK-USDT.jsonl.gz` |
| CTK-USDT | futures_taker_buy_sell | 2026-09-19T10:15:00.000Z | 2026-12-18T10:00:00.000Z | 8640 | 0 | 0 | 0 | `CTK-USDT.jsonl.gz` |
| CTK-USDT | spot_taker_buy_sell | 2026-09-19T10:15:00.000Z | 2026-12-18T10:00:00.000Z | 8640 | 0 | 0 | 0 | `CTK-USDT.jsonl.gz` |
| CTK-USDT | open_interest_usd | 2026-09-19T10:15:00.000Z | 2026-12-18T10:00:00.000Z | 8603 | 0 | 0 | 0 | `CTK-USDT.jsonl.gz` |
| CTK-USDT | liquidations_long_short | 2026-09-19T10:15:00.000Z | 2026-12-18T10:00:00.000Z | 8640 | 0 | 0 | 0 | `CTK-USDT.jsonl.gz` |
| CTK-USDT | funding_rate_oi_weighted | 2026-09-19T10:15:00.000Z | 2026-12-18T10:00:00.000Z | 8640 | 0 | 0 | 0 | `CTK-USDT.jsonl.gz` |
| CTSI-USDT | price_ohlc_bingx | 2026-09-18T00:00:00.000Z | 2026-12-18T10:00:00.000Z | 8777 | 0 | 0 | 0 | `CTSI-USDT.jsonl.gz` |
| CTSI-USDT | futures_taker_buy_sell | 2026-09-19T10:15:00.000Z | 2026-12-18T10:00:00.000Z | 8640 | 0 | 0 | 0 | `CTSI-USDT.jsonl.gz` |
| CTSI-USDT | spot_taker_buy_sell | 2026-09-19T10:15:00.000Z | 2026-12-18T10:00:00.000Z | 8640 | 0 | 0 | 0 | `CTSI-USDT.jsonl.gz` |
| CTSI-USDT | open_interest_usd | 2026-09-19T10:15:00.000Z | 2026-12-18T10:00:00.000Z | 8612 | 0 | 0 | 0 | `CTSI-USDT.jsonl.gz` |
| CTSI-USDT | liquidations_long_short | 2026-09-19T10:15:00.000Z | 2026-12-18T10:00:00.000Z | 8640 | 0 | 0 | 0 | `CTSI-USDT.jsonl.gz` |
| CTSI-USDT | funding_rate_oi_weighted | 2026-09-19T10:15:00.000Z | 2026-12-18T10:00:00.000Z | 8640 | 0 | 0 | 0 | `CTSI-USDT.jsonl.gz` |
| CVC-USDT | price_ohlc_bingx | 2026-09-18T00:00:00.000Z | 2026-12-18T10:00:00.000Z | 8777 | 0 | 0 | 0 | `CVC-USDT.jsonl.gz` |
| CVC-USDT | futures_taker_buy_sell | 2026-09-19T10:15:00.000Z | 2026-12-18T10:00:00.000Z | 8640 | 0 | 0 | 0 | `CVC-USDT.jsonl.gz` |
| CVC-USDT | spot_taker_buy_sell | 2026-09-19T10:15:00.000Z | 2026-12-18T10:00:00.000Z | 8640 | 0 | 0 | 0 | `CVC-USDT.jsonl.gz` |
| CVC-USDT | open_interest_usd | 2026-09-19T10:15:00.000Z | 2026-12-18T10:00:00.000Z | 8617 | 0 | 0 | 0 | `CVC-USDT.jsonl.gz` |
| CVC-USDT | liquidations_long_short | 2026-09-19T10:15:00.000Z | 2026-12-18T10:00:00.000Z | 8640 | 0 | 0 | 0 | `CVC-USDT.jsonl.gz` |
| CVC-USDT | funding_rate_oi_weighted | 2026-09-19T10:15:00.000Z | 2026-12-18T10:00:00.000Z | 8640 | 0 | 0 | 0 | `CVC-USDT.jsonl.gz` |
| CVX-USDT | price_ohlc_bingx | 2026-09-18T00:00:00.000Z | 2026-12-18T10:00:00.000Z | 8777 | 0 | 0 | 0 | `CVX-USDT.jsonl.gz` |
| CVX-USDT | futures_taker_buy_sell | 2026-09-19T10:15:00.000Z | 2026-12-18T10:00:00.000Z | 8640 | 0 | 0 | 0 | `CVX-USDT.jsonl.gz` |
| CVX-USDT | spot_taker_buy_sell | 2026-09-19T10:15:00.000Z | 2026-12-18T10:00:00.000Z | 8640 | 0 | 0 | 0 | `CVX-USDT.jsonl.gz` |
| CVX-USDT | open_interest_usd | 2026-09-19T10:15:00.000Z | 2026-12-18T10:15:00.000Z | 8597 | 0 | 0 | 0 | `CVX-USDT.jsonl.gz` |
| CVX-USDT | liquidations_long_short | 2026-09-19T10:30:00.000Z | 2026-12-18T10:15:00.000Z | 8640 | 0 | 0 | 0 | `CVX-USDT.jsonl.gz` |
| CVX-USDT | funding_rate_oi_weighted | 2026-09-19T10:30:00.000Z | 2026-12-18T10:15:00.000Z | 8640 | 0 | 0 | 0 | `CVX-USDT.jsonl.gz` |
| CYBER-USDT | price_ohlc_bingx | 2026-09-18T00:00:00.000Z | 2026-12-18T10:15:00.000Z | 8778 | 0 | 0 | 0 | `CYBER-USDT.jsonl.gz` |
| CYBER-USDT | futures_taker_buy_sell | 2026-09-19T10:30:00.000Z | 2026-12-18T10:15:00.000Z | 8640 | 0 | 0 | 0 | `CYBER-USDT.jsonl.gz` |
| CYBER-USDT | spot_taker_buy_sell | 2026-09-19T10:30:00.000Z | 2026-12-18T10:15:00.000Z | 8640 | 0 | 0 | 0 | `CYBER-USDT.jsonl.gz` |
| CYBER-USDT | open_interest_usd | 2026-09-19T10:30:00.000Z | 2026-12-18T10:15:00.000Z | 8603 | 0 | 0 | 0 | `CYBER-USDT.jsonl.gz` |
| CYBER-USDT | liquidations_long_short | 2026-09-19T10:30:00.000Z | 2026-12-18T10:15:00.000Z | 8640 | 0 | 0 | 0 | `CYBER-USDT.jsonl.gz` |
| CYBER-USDT | funding_rate_oi_weighted | 2026-09-19T10:30:00.000Z | 2026-12-18T10:15:00.000Z | 8640 | 0 | 0 | 0 | `CYBER-USDT.jsonl.gz` |
| CYBERLEEK-USDT | price_ohlc_bingx | 2026-09-18T00:00:00.000Z | 2026-12-18T10:15:00.000Z | 8778 | 0 | 0 | 0 | `CYBERLEEK-USDT.jsonl.gz` |
| CYBERLEEK-USDT | futures_taker_buy_sell | 2026-09-19T10:30:00.000Z | 2026-12-18T10:15:00.000Z | 8640 | 0 | 0 | 0 | `CYBERLEEK-USDT.jsonl.gz` |
| CYBERLEEK-USDT | spot_taker_buy_sell | нет данных | нет данных | 0 | 9 | 0 | 0 | `CYBERLEEK-USDT.jsonl.gz` |
| CYBERLEEK-USDT | open_interest_usd | 2026-09-19T10:30:00.000Z | 2026-12-18T10:15:00.000Z | 8617 | 0 | 0 | 0 | `CYBERLEEK-USDT.jsonl.gz` |
| CYBERLEEK-USDT | liquidations_long_short | нет данных | нет данных | 0 | 9 | 0 | 0 | `CYBERLEEK-USDT.jsonl.gz` |
| CYBERLEEK-USDT | funding_rate_oi_weighted | 2026-09-19T10:30:00.000Z | 2026-12-18T10:15:00.000Z | 8640 | 0 | 0 | 0 | `CYBERLEEK-USDT.jsonl.gz` |
| CYS-USDT | price_ohlc_bingx | 2026-09-18T00:00:00.000Z | 2026-12-18T10:15:00.000Z | 8778 | 0 | 0 | 0 | `CYS-USDT.jsonl.gz` |
| CYS-USDT | futures_taker_buy_sell | 2026-09-19T10:30:00.000Z | 2026-12-18T10:15:00.000Z | 8640 | 0 | 0 | 0 | `CYS-USDT.jsonl.gz` |
| CYS-USDT | spot_taker_buy_sell | 2026-09-19T10:30:00.000Z | 2026-12-18T10:15:00.000Z | 8640 | 0 | 0 | 0 | `CYS-USDT.jsonl.gz` |
| CYS-USDT | open_interest_usd | 2026-09-19T10:30:00.000Z | 2026-12-18T10:15:00.000Z | 8604 | 0 | 0 | 0 | `CYS-USDT.jsonl.gz` |
| CYS-USDT | liquidations_long_short | 2026-09-19T10:30:00.000Z | 2026-12-18T10:15:00.000Z | 8640 | 0 | 0 | 0 | `CYS-USDT.jsonl.gz` |
| CYS-USDT | funding_rate_oi_weighted | 2026-09-19T10:30:00.000Z | 2026-12-18T10:15:00.000Z | 8640 | 0 | 0 | 0 | `CYS-USDT.jsonl.gz` |
| DASH-USDT | price_ohlc_bingx | 2026-09-18T00:00:00.000Z | 2026-12-18T10:15:00.000Z | 8778 | 0 | 0 | 0 | `DASH-USDT.jsonl.gz` |
| DASH-USDT | futures_taker_buy_sell | 2026-09-19T10:30:00.000Z | 2026-12-18T10:15:00.000Z | 8640 | 0 | 0 | 0 | `DASH-USDT.jsonl.gz` |
| DASH-USDT | spot_taker_buy_sell | 2026-09-19T10:30:00.000Z | 2026-12-18T10:15:00.000Z | 8640 | 0 | 0 | 0 | `DASH-USDT.jsonl.gz` |
| DASH-USDT | open_interest_usd | 2026-09-19T10:30:00.000Z | 2026-12-18T10:15:00.000Z | 8619 | 0 | 0 | 0 | `DASH-USDT.jsonl.gz` |
| DASH-USDT | liquidations_long_short | 2026-09-19T10:30:00.000Z | 2026-12-18T10:15:00.000Z | 8640 | 0 | 0 | 0 | `DASH-USDT.jsonl.gz` |
| DASH-USDT | funding_rate_oi_weighted | 2026-09-19T10:30:00.000Z | 2026-12-18T10:15:00.000Z | 8640 | 0 | 0 | 0 | `DASH-USDT.jsonl.gz` |
| DATANETWORK-USDT | price_ohlc_bingx | нет данных | нет данных | 0 | 0 | 0 | 9 | `DATANETWORK-USDT.jsonl.gz` |
| DATANETWORK-USDT | futures_taker_buy_sell | 2026-09-19T10:30:00.000Z | 2026-12-18T10:15:00.000Z | 8640 | 0 | 0 | 0 | `DATANETWORK-USDT.jsonl.gz` |
| DATANETWORK-USDT | spot_taker_buy_sell | нет данных | нет данных | 0 | 9 | 0 | 0 | `DATANETWORK-USDT.jsonl.gz` |
| DATANETWORK-USDT | open_interest_usd | нет данных | нет данных | 0 | 9 | 0 | 0 | `DATANETWORK-USDT.jsonl.gz` |
| DATANETWORK-USDT | liquidations_long_short | нет данных | нет данных | 0 | 9 | 0 | 0 | `DATANETWORK-USDT.jsonl.gz` |
| DATANETWORK-USDT | funding_rate_oi_weighted | нет данных | нет данных | 0 | 9 | 0 | 0 | `DATANETWORK-USDT.jsonl.gz` |
| DCTY-USDT | price_ohlc_bingx | нет данных | нет данных | 0 | 0 | 0 | 9 | `DCTY-USDT.jsonl.gz` |
| DCTY-USDT | futures_taker_buy_sell | 2026-09-19T10:30:00.000Z | 2026-12-18T10:15:00.000Z | 8640 | 0 | 0 | 0 | `DCTY-USDT.jsonl.gz` |
| DCTY-USDT | spot_taker_buy_sell | нет данных | нет данных | 0 | 9 | 0 | 0 | `DCTY-USDT.jsonl.gz` |
| DCTY-USDT | open_interest_usd | 2026-11-19T03:30:00.000Z | 2026-12-18T10:15:00.000Z | 2812 | 5 | 0 | 0 | `DCTY-USDT.jsonl.gz` |
| DCTY-USDT | liquidations_long_short | нет данных | нет данных | 0 | 9 | 0 | 0 | `DCTY-USDT.jsonl.gz` |
| DCTY-USDT | funding_rate_oi_weighted | 2026-11-19T03:30:00.000Z | 2026-12-18T10:15:00.000Z | 2812 | 5 | 0 | 0 | `DCTY-USDT.jsonl.gz` |
| DEEP-USDT | price_ohlc_bingx | 2026-09-18T00:00:00.000Z | 2026-12-18T10:15:00.000Z | 8778 | 0 | 0 | 0 | `DEEP-USDT.jsonl.gz` |
| DEEP-USDT | futures_taker_buy_sell | 2026-09-19T10:30:00.000Z | 2026-12-18T10:15:00.000Z | 8640 | 0 | 0 | 0 | `DEEP-USDT.jsonl.gz` |
| DEEP-USDT | spot_taker_buy_sell | 2026-09-19T10:30:00.000Z | 2026-12-18T10:15:00.000Z | 8640 | 0 | 0 | 0 | `DEEP-USDT.jsonl.gz` |
| DEEP-USDT | open_interest_usd | 2026-09-19T10:30:00.000Z | 2026-12-18T10:15:00.000Z | 8604 | 0 | 0 | 0 | `DEEP-USDT.jsonl.gz` |
| DEEP-USDT | liquidations_long_short | 2026-09-19T10:30:00.000Z | 2026-12-18T10:15:00.000Z | 8640 | 0 | 0 | 0 | `DEEP-USDT.jsonl.gz` |
| DEEP-USDT | funding_rate_oi_weighted | 2026-09-19T10:30:00.000Z | 2026-12-18T10:15:00.000Z | 8640 | 0 | 0 | 0 | `DEEP-USDT.jsonl.gz` |
| DEXE-USDT | price_ohlc_bingx | 2026-09-18T00:00:00.000Z | 2026-12-18T10:15:00.000Z | 8778 | 0 | 0 | 0 | `DEXE-USDT.jsonl.gz` |
| DEXE-USDT | futures_taker_buy_sell | 2026-09-19T10:30:00.000Z | 2026-12-18T10:15:00.000Z | 8640 | 0 | 0 | 0 | `DEXE-USDT.jsonl.gz` |
| DEXE-USDT | spot_taker_buy_sell | 2026-09-19T10:30:00.000Z | 2026-12-18T10:15:00.000Z | 8640 | 0 | 0 | 0 | `DEXE-USDT.jsonl.gz` |
| DEXE-USDT | open_interest_usd | 2026-09-19T10:30:00.000Z | 2026-12-18T10:15:00.000Z | 8610 | 0 | 0 | 0 | `DEXE-USDT.jsonl.gz` |
| DEXE-USDT | liquidations_long_short | 2026-09-19T10:30:00.000Z | 2026-12-18T10:15:00.000Z | 8640 | 0 | 0 | 0 | `DEXE-USDT.jsonl.gz` |
| DEXE-USDT | funding_rate_oi_weighted | 2026-09-19T10:30:00.000Z | 2026-12-18T10:15:00.000Z | 8640 | 0 | 0 | 0 | `DEXE-USDT.jsonl.gz` |
| DGAI-USDT | price_ohlc_bingx | 2026-09-18T00:00:00.000Z | 2026-12-18T10:15:00.000Z | 8778 | 0 | 0 | 0 | `DGAI-USDT.jsonl.gz` |
| DGAI-USDT | futures_taker_buy_sell | 2026-09-19T10:30:00.000Z | 2026-12-18T10:15:00.000Z | 8640 | 0 | 0 | 0 | `DGAI-USDT.jsonl.gz` |
| DGAI-USDT | spot_taker_buy_sell | 2026-09-19T10:30:00.000Z | 2026-12-18T10:15:00.000Z | 8640 | 0 | 0 | 0 | `DGAI-USDT.jsonl.gz` |
| DGAI-USDT | open_interest_usd | 2026-09-19T10:30:00.000Z | 2026-12-18T10:15:00.000Z | 8617 | 0 | 0 | 0 | `DGAI-USDT.jsonl.gz` |
| DGAI-USDT | liquidations_long_short | 2026-09-19T10:30:00.000Z | 2026-12-18T10:15:00.000Z | 8640 | 0 | 0 | 0 | `DGAI-USDT.jsonl.gz` |
| DGAI-USDT | funding_rate_oi_weighted | 2026-09-19T10:30:00.000Z | 2026-12-18T10:15:00.000Z | 8640 | 0 | 0 | 0 | `DGAI-USDT.jsonl.gz` |
| DIA-USDT | price_ohlc_bingx | 2026-09-18T00:00:00.000Z | 2026-12-18T10:15:00.000Z | 8778 | 0 | 0 | 0 | `DIA-USDT.jsonl.gz` |
| DIA-USDT | futures_taker_buy_sell | 2026-09-19T10:30:00.000Z | 2026-12-18T10:15:00.000Z | 8640 | 0 | 0 | 0 | `DIA-USDT.jsonl.gz` |
| DIA-USDT | spot_taker_buy_sell | 2026-09-19T10:30:00.000Z | 2026-12-18T10:15:00.000Z | 8640 | 0 | 0 | 0 | `DIA-USDT.jsonl.gz` |
| DIA-USDT | open_interest_usd | 2026-09-19T10:30:00.000Z | 2026-12-18T10:15:00.000Z | 8617 | 0 | 0 | 0 | `DIA-USDT.jsonl.gz` |
| DIA-USDT | liquidations_long_short | 2026-09-19T10:30:00.000Z | 2026-12-18T10:15:00.000Z | 8640 | 0 | 0 | 0 | `DIA-USDT.jsonl.gz` |
| DIA-USDT | funding_rate_oi_weighted | 2026-09-19T10:30:00.000Z | 2026-12-18T10:15:00.000Z | 8640 | 0 | 0 | 0 | `DIA-USDT.jsonl.gz` |
| DNA-USDT | price_ohlc_bingx | 2026-11-04T20:15:00.000Z | 2026-12-18T10:15:00.000Z | 4185 | 4 | 0 | 0 | `DNA-USDT.jsonl.gz` |
| DNA-USDT | futures_taker_buy_sell | 2026-09-19T10:30:00.000Z | 2026-12-18T10:15:00.000Z | 8640 | 0 | 0 | 0 | `DNA-USDT.jsonl.gz` |
| DNA-USDT | spot_taker_buy_sell | 2026-09-19T10:30:00.000Z | 2026-12-18T10:15:00.000Z | 8640 | 0 | 0 | 0 | `DNA-USDT.jsonl.gz` |
| DNA-USDT | open_interest_usd | 2026-10-16T08:00:00.000Z | 2026-12-18T10:15:00.000Z | 6036 | 2 | 0 | 0 | `DNA-USDT.jsonl.gz` |
| DNA-USDT | liquidations_long_short | 2026-09-19T10:30:00.000Z | 2026-12-18T10:15:00.000Z | 8640 | 0 | 0 | 0 | `DNA-USDT.jsonl.gz` |
| DNA-USDT | funding_rate_oi_weighted | 2026-10-16T08:00:00.000Z | 2026-12-18T10:15:00.000Z | 6058 | 2 | 0 | 0 | `DNA-USDT.jsonl.gz` |
| DOGS-USDT | price_ohlc_bingx | 2026-09-18T00:00:00.000Z | 2026-12-18T10:15:00.000Z | 8778 | 0 | 0 | 0 | `DOGS-USDT.jsonl.gz` |
| DOGS-USDT | futures_taker_buy_sell | 2026-09-19T10:30:00.000Z | 2026-12-18T10:15:00.000Z | 8640 | 0 | 0 | 0 | `DOGS-USDT.jsonl.gz` |
| DOGS-USDT | spot_taker_buy_sell | 2026-09-19T10:30:00.000Z | 2026-12-18T10:15:00.000Z | 8640 | 0 | 0 | 0 | `DOGS-USDT.jsonl.gz` |
| DOGS-USDT | open_interest_usd | 2026-09-19T10:30:00.000Z | 2026-12-18T10:15:00.000Z | 8607 | 0 | 0 | 0 | `DOGS-USDT.jsonl.gz` |
| DOGS-USDT | liquidations_long_short | 2026-09-19T10:30:00.000Z | 2026-12-18T10:15:00.000Z | 8640 | 0 | 0 | 0 | `DOGS-USDT.jsonl.gz` |
| DOGS-USDT | funding_rate_oi_weighted | 2026-09-19T10:30:00.000Z | 2026-12-18T10:15:00.000Z | 8640 | 0 | 0 | 0 | `DOGS-USDT.jsonl.gz` |
| DOLO-USDT | price_ohlc_bingx | 2026-09-18T00:00:00.000Z | 2026-12-18T10:15:00.000Z | 8778 | 0 | 0 | 0 | `DOLO-USDT.jsonl.gz` |
| DOLO-USDT | futures_taker_buy_sell | 2026-09-19T10:30:00.000Z | 2026-12-18T10:15:00.000Z | 8640 | 0 | 0 | 0 | `DOLO-USDT.jsonl.gz` |
| DOLO-USDT | spot_taker_buy_sell | 2026-09-19T10:30:00.000Z | 2026-12-18T10:15:00.000Z | 8640 | 0 | 0 | 0 | `DOLO-USDT.jsonl.gz` |
| DOLO-USDT | open_interest_usd | 2026-09-19T10:30:00.000Z | 2026-12-18T10:15:00.000Z | 8606 | 0 | 0 | 0 | `DOLO-USDT.jsonl.gz` |
| DOLO-USDT | liquidations_long_short | 2026-09-19T10:30:00.000Z | 2026-12-18T10:15:00.000Z | 8640 | 0 | 0 | 0 | `DOLO-USDT.jsonl.gz` |
| DOLO-USDT | funding_rate_oi_weighted | 2026-09-19T10:30:00.000Z | 2026-12-18T10:15:00.000Z | 8640 | 0 | 0 | 0 | `DOLO-USDT.jsonl.gz` |
| DOOD-USDT | price_ohlc_bingx | 2026-09-18T00:00:00.000Z | 2026-12-18T10:15:00.000Z | 8778 | 0 | 0 | 0 | `DOOD-USDT.jsonl.gz` |
| DOOD-USDT | futures_taker_buy_sell | 2026-09-19T10:30:00.000Z | 2026-12-18T10:15:00.000Z | 8640 | 0 | 0 | 0 | `DOOD-USDT.jsonl.gz` |
| DOOD-USDT | spot_taker_buy_sell | 2026-09-19T10:30:00.000Z | 2026-12-18T10:15:00.000Z | 8640 | 0 | 0 | 0 | `DOOD-USDT.jsonl.gz` |
| DOOD-USDT | open_interest_usd | 2026-09-19T10:30:00.000Z | 2026-12-18T10:15:00.000Z | 8608 | 0 | 0 | 0 | `DOOD-USDT.jsonl.gz` |
| DOOD-USDT | liquidations_long_short | 2026-09-19T10:30:00.000Z | 2026-12-18T10:15:00.000Z | 8640 | 0 | 0 | 0 | `DOOD-USDT.jsonl.gz` |
| DOOD-USDT | funding_rate_oi_weighted | 2026-09-19T10:30:00.000Z | 2026-12-18T10:15:00.000Z | 8640 | 0 | 0 | 0 | `DOOD-USDT.jsonl.gz` |
| DOS-USDT | price_ohlc_bingx | 2026-09-18T00:00:00.000Z | 2026-12-18T10:15:00.000Z | 8778 | 0 | 0 | 0 | `DOS-USDT.jsonl.gz` |
| DOS-USDT | futures_taker_buy_sell | 2026-09-19T10:30:00.000Z | 2026-12-18T10:15:00.000Z | 8640 | 0 | 0 | 0 | `DOS-USDT.jsonl.gz` |
| DOS-USDT | spot_taker_buy_sell | 2026-09-19T10:30:00.000Z | 2026-12-18T10:15:00.000Z | 8640 | 0 | 0 | 0 | `DOS-USDT.jsonl.gz` |
| DOS-USDT | open_interest_usd | 2026-09-19T10:30:00.000Z | 2026-12-18T10:15:00.000Z | 8603 | 0 | 0 | 0 | `DOS-USDT.jsonl.gz` |
| DOS-USDT | liquidations_long_short | 2026-09-19T10:30:00.000Z | 2026-12-18T10:15:00.000Z | 8640 | 0 | 0 | 0 | `DOS-USDT.jsonl.gz` |
| DOS-USDT | funding_rate_oi_weighted | 2026-09-19T10:30:00.000Z | 2026-12-18T10:15:00.000Z | 8640 | 0 | 0 | 0 | `DOS-USDT.jsonl.gz` |
| DOT-USDT | price_ohlc_bingx | 2026-09-18T00:00:00.000Z | 2026-12-18T10:15:00.000Z | 8778 | 0 | 0 | 0 | `DOT-USDT.jsonl.gz` |
| DOT-USDT | futures_taker_buy_sell | 2026-09-19T10:30:00.000Z | 2026-12-18T10:15:00.000Z | 8640 | 0 | 0 | 0 | `DOT-USDT.jsonl.gz` |
| DOT-USDT | spot_taker_buy_sell | 2026-09-19T10:30:00.000Z | 2026-12-18T10:15:00.000Z | 8640 | 0 | 0 | 0 | `DOT-USDT.jsonl.gz` |
| DOT-USDT | open_interest_usd | 2026-09-19T10:30:00.000Z | 2026-12-18T10:15:00.000Z | 8617 | 0 | 0 | 0 | `DOT-USDT.jsonl.gz` |
| DOT-USDT | liquidations_long_short | 2026-09-19T10:30:00.000Z | 2026-12-18T10:15:00.000Z | 8640 | 0 | 0 | 0 | `DOT-USDT.jsonl.gz` |
| DOT-USDT | funding_rate_oi_weighted | 2026-09-19T10:30:00.000Z | 2026-12-18T10:15:00.000Z | 8640 | 0 | 0 | 0 | `DOT-USDT.jsonl.gz` |
| DRIFT-USDT | price_ohlc_bingx | 2026-09-18T00:00:00.000Z | 2026-12-18T10:15:00.000Z | 8778 | 0 | 0 | 0 | `DRIFT-USDT.jsonl.gz` |
| DRIFT-USDT | futures_taker_buy_sell | 2026-09-19T10:30:00.000Z | 2026-12-18T10:15:00.000Z | 8640 | 0 | 0 | 0 | `DRIFT-USDT.jsonl.gz` |
| DRIFT-USDT | spot_taker_buy_sell | 2026-09-19T10:30:00.000Z | 2026-12-18T10:15:00.000Z | 8640 | 0 | 0 | 0 | `DRIFT-USDT.jsonl.gz` |
| DRIFT-USDT | open_interest_usd | 2026-09-19T10:30:00.000Z | 2026-12-18T10:15:00.000Z | 8612 | 0 | 0 | 0 | `DRIFT-USDT.jsonl.gz` |
| DRIFT-USDT | liquidations_long_short | 2026-09-19T10:30:00.000Z | 2026-12-18T10:15:00.000Z | 8640 | 0 | 0 | 0 | `DRIFT-USDT.jsonl.gz` |
| DRIFT-USDT | funding_rate_oi_weighted | 2026-09-19T10:30:00.000Z | 2026-12-18T10:15:00.000Z | 8640 | 0 | 0 | 0 | `DRIFT-USDT.jsonl.gz` |
| DRV-USDT | price_ohlc_bingx | 2026-12-16T18:00:00.000Z | 2026-12-18T10:15:00.000Z | 162 | 8 | 0 | 0 | `DRV-USDT.jsonl.gz` |
| DRV-USDT | futures_taker_buy_sell | 2026-09-19T10:30:00.000Z | 2026-12-18T10:15:00.000Z | 8640 | 0 | 0 | 0 | `DRV-USDT.jsonl.gz` |
| DRV-USDT | spot_taker_buy_sell | 2026-09-19T10:30:00.000Z | 2026-12-18T10:15:00.000Z | 8640 | 0 | 0 | 0 | `DRV-USDT.jsonl.gz` |
| DRV-USDT | open_interest_usd | 2026-09-19T10:30:00.000Z | 2026-12-18T10:15:00.000Z | 8617 | 0 | 0 | 0 | `DRV-USDT.jsonl.gz` |
| DRV-USDT | liquidations_long_short | 2026-09-19T10:30:00.000Z | 2026-12-18T10:15:00.000Z | 8640 | 0 | 0 | 0 | `DRV-USDT.jsonl.gz` |
| DRV-USDT | funding_rate_oi_weighted | 2026-09-19T10:30:00.000Z | 2026-12-18T10:15:00.000Z | 8640 | 0 | 0 | 0 | `DRV-USDT.jsonl.gz` |
| DUSK-USDT | price_ohlc_bingx | 2026-09-18T00:00:00.000Z | 2026-12-18T10:15:00.000Z | 8778 | 0 | 0 | 0 | `DUSK-USDT.jsonl.gz` |
| DUSK-USDT | futures_taker_buy_sell | 2026-09-19T10:30:00.000Z | 2026-12-18T10:15:00.000Z | 8640 | 0 | 0 | 0 | `DUSK-USDT.jsonl.gz` |
| DUSK-USDT | spot_taker_buy_sell | 2026-09-19T10:30:00.000Z | 2026-12-18T10:15:00.000Z | 8640 | 0 | 0 | 0 | `DUSK-USDT.jsonl.gz` |
| DUSK-USDT | open_interest_usd | 2026-09-19T10:30:00.000Z | 2026-12-18T10:15:00.000Z | 8619 | 0 | 0 | 0 | `DUSK-USDT.jsonl.gz` |
| DUSK-USDT | liquidations_long_short | 2026-09-19T10:30:00.000Z | 2026-12-18T10:15:00.000Z | 8640 | 0 | 0 | 0 | `DUSK-USDT.jsonl.gz` |
| DUSK-USDT | funding_rate_oi_weighted | 2026-09-19T10:30:00.000Z | 2026-12-18T10:15:00.000Z | 8640 | 0 | 0 | 0 | `DUSK-USDT.jsonl.gz` |
| DYDX-USDT | price_ohlc_bingx | 2026-09-18T00:00:00.000Z | 2026-12-18T10:15:00.000Z | 8778 | 0 | 0 | 0 | `DYDX-USDT.jsonl.gz` |
| DYDX-USDT | futures_taker_buy_sell | 2026-09-19T10:30:00.000Z | 2026-12-18T10:15:00.000Z | 8640 | 0 | 0 | 0 | `DYDX-USDT.jsonl.gz` |
| DYDX-USDT | spot_taker_buy_sell | 2026-09-19T10:30:00.000Z | 2026-12-18T10:15:00.000Z | 8640 | 0 | 0 | 0 | `DYDX-USDT.jsonl.gz` |
| DYDX-USDT | open_interest_usd | 2026-09-19T10:30:00.000Z | 2026-12-18T10:15:00.000Z | 8617 | 0 | 0 | 0 | `DYDX-USDT.jsonl.gz` |
| DYDX-USDT | liquidations_long_short | 2026-09-19T10:30:00.000Z | 2026-12-18T10:15:00.000Z | 8640 | 0 | 0 | 0 | `DYDX-USDT.jsonl.gz` |
| DYDX-USDT | funding_rate_oi_weighted | 2026-09-19T10:30:00.000Z | 2026-12-18T10:15:00.000Z | 8640 | 0 | 0 | 0 | `DYDX-USDT.jsonl.gz` |
| DYM-USDT | price_ohlc_bingx | 2026-09-18T00:00:00.000Z | 2026-12-18T10:15:00.000Z | 8778 | 0 | 0 | 0 | `DYM-USDT.jsonl.gz` |
| DYM-USDT | futures_taker_buy_sell | 2026-09-19T10:30:00.000Z | 2026-12-18T10:15:00.000Z | 8640 | 0 | 0 | 0 | `DYM-USDT.jsonl.gz` |
| DYM-USDT | spot_taker_buy_sell | 2026-09-19T10:30:00.000Z | 2026-12-18T10:15:00.000Z | 8640 | 0 | 0 | 0 | `DYM-USDT.jsonl.gz` |
| DYM-USDT | open_interest_usd | 2026-09-19T10:30:00.000Z | 2026-12-18T10:15:00.000Z | 8619 | 0 | 0 | 0 | `DYM-USDT.jsonl.gz` |
| DYM-USDT | liquidations_long_short | 2026-09-19T10:30:00.000Z | 2026-12-18T10:15:00.000Z | 8640 | 0 | 0 | 0 | `DYM-USDT.jsonl.gz` |
| DYM-USDT | funding_rate_oi_weighted | 2026-09-19T10:30:00.000Z | 2026-12-18T10:15:00.000Z | 8640 | 0 | 0 | 0 | `DYM-USDT.jsonl.gz` |
| EDGEX-USDT | price_ohlc_bingx | 2026-09-18T00:00:00.000Z | 2026-12-18T10:15:00.000Z | 8778 | 0 | 0 | 0 | `EDGEX-USDT.jsonl.gz` |
| EDGEX-USDT | futures_taker_buy_sell | 2026-09-19T10:30:00.000Z | 2026-12-18T10:15:00.000Z | 8640 | 0 | 0 | 0 | `EDGEX-USDT.jsonl.gz` |
| EDGEX-USDT | spot_taker_buy_sell | нет данных | нет данных | 0 | 9 | 0 | 0 | `EDGEX-USDT.jsonl.gz` |
| EDGEX-USDT | open_interest_usd | 2026-09-19T10:30:00.000Z | 2026-12-18T10:15:00.000Z | 8617 | 0 | 0 | 0 | `EDGEX-USDT.jsonl.gz` |
| EDGEX-USDT | liquidations_long_short | нет данных | нет данных | 0 | 9 | 0 | 0 | `EDGEX-USDT.jsonl.gz` |
| EDGEX-USDT | funding_rate_oi_weighted | 2026-09-19T10:30:00.000Z | 2026-12-18T10:15:00.000Z | 8640 | 0 | 0 | 0 | `EDGEX-USDT.jsonl.gz` |
| EDU-USDT | price_ohlc_bingx | 2026-09-18T00:00:00.000Z | 2026-12-18T10:15:00.000Z | 8778 | 0 | 0 | 0 | `EDU-USDT.jsonl.gz` |
| EDU-USDT | futures_taker_buy_sell | 2026-09-19T10:30:00.000Z | 2026-12-18T10:15:00.000Z | 8640 | 0 | 0 | 0 | `EDU-USDT.jsonl.gz` |
| EDU-USDT | spot_taker_buy_sell | 2026-09-19T10:30:00.000Z | 2026-12-18T10:15:00.000Z | 8640 | 0 | 0 | 0 | `EDU-USDT.jsonl.gz` |
| EDU-USDT | open_interest_usd | 2026-09-19T10:30:00.000Z | 2026-12-18T10:15:00.000Z | 8619 | 0 | 0 | 0 | `EDU-USDT.jsonl.gz` |
| EDU-USDT | liquidations_long_short | 2026-09-19T10:30:00.000Z | 2026-12-18T10:15:00.000Z | 8640 | 0 | 0 | 0 | `EDU-USDT.jsonl.gz` |
| EDU-USDT | funding_rate_oi_weighted | 2026-09-19T10:30:00.000Z | 2026-12-18T10:15:00.000Z | 8640 | 0 | 0 | 0 | `EDU-USDT.jsonl.gz` |
| EGLD-USDT | price_ohlc_bingx | 2026-09-18T00:00:00.000Z | 2026-12-18T10:15:00.000Z | 8778 | 0 | 0 | 0 | `EGLD-USDT.jsonl.gz` |
| EGLD-USDT | futures_taker_buy_sell | 2026-09-19T10:30:00.000Z | 2026-12-18T10:15:00.000Z | 8640 | 0 | 0 | 0 | `EGLD-USDT.jsonl.gz` |
| EGLD-USDT | spot_taker_buy_sell | 2026-09-19T10:30:00.000Z | 2026-12-18T10:15:00.000Z | 8640 | 0 | 0 | 0 | `EGLD-USDT.jsonl.gz` |
| EGLD-USDT | open_interest_usd | 2026-09-19T10:30:00.000Z | 2026-12-18T10:15:00.000Z | 8619 | 0 | 0 | 0 | `EGLD-USDT.jsonl.gz` |
| EGLD-USDT | liquidations_long_short | 2026-09-19T10:30:00.000Z | 2026-12-18T10:15:00.000Z | 8640 | 0 | 0 | 0 | `EGLD-USDT.jsonl.gz` |
| EGLD-USDT | funding_rate_oi_weighted | 2026-09-19T10:30:00.000Z | 2026-12-18T10:15:00.000Z | 8640 | 0 | 0 | 0 | `EGLD-USDT.jsonl.gz` |
| EIGEN-USDT | price_ohlc_bingx | 2026-09-18T00:00:00.000Z | 2026-12-18T10:15:00.000Z | 8778 | 0 | 0 | 0 | `EIGEN-USDT.jsonl.gz` |
| EIGEN-USDT | futures_taker_buy_sell | 2026-09-19T10:30:00.000Z | 2026-12-18T10:15:00.000Z | 8640 | 0 | 0 | 0 | `EIGEN-USDT.jsonl.gz` |
| EIGEN-USDT | spot_taker_buy_sell | 2026-09-19T10:30:00.000Z | 2026-12-18T10:15:00.000Z | 8640 | 0 | 0 | 0 | `EIGEN-USDT.jsonl.gz` |
| EIGEN-USDT | open_interest_usd | 2026-09-19T10:30:00.000Z | 2026-12-18T10:15:00.000Z | 8619 | 0 | 0 | 0 | `EIGEN-USDT.jsonl.gz` |
| EIGEN-USDT | liquidations_long_short | 2026-09-19T10:30:00.000Z | 2026-12-18T10:15:00.000Z | 8640 | 0 | 0 | 0 | `EIGEN-USDT.jsonl.gz` |
| EIGEN-USDT | funding_rate_oi_weighted | 2026-09-19T10:30:00.000Z | 2026-12-18T10:15:00.000Z | 8640 | 0 | 0 | 0 | `EIGEN-USDT.jsonl.gz` |
| ELSA-USDT | price_ohlc_bingx | 2026-09-18T00:00:00.000Z | 2026-12-18T10:15:00.000Z | 8778 | 0 | 0 | 0 | `ELSA-USDT.jsonl.gz` |
| ELSA-USDT | futures_taker_buy_sell | 2026-09-19T10:30:00.000Z | 2026-12-18T10:15:00.000Z | 8640 | 0 | 0 | 0 | `ELSA-USDT.jsonl.gz` |
| ELSA-USDT | spot_taker_buy_sell | 2026-09-19T10:30:00.000Z | 2026-12-18T10:15:00.000Z | 8640 | 0 | 0 | 0 | `ELSA-USDT.jsonl.gz` |
| ELSA-USDT | open_interest_usd | 2026-09-19T10:30:00.000Z | 2026-12-18T10:15:00.000Z | 8619 | 0 | 0 | 0 | `ELSA-USDT.jsonl.gz` |
| ELSA-USDT | liquidations_long_short | 2026-09-19T10:30:00.000Z | 2026-12-18T10:15:00.000Z | 8640 | 0 | 0 | 0 | `ELSA-USDT.jsonl.gz` |
| ELSA-USDT | funding_rate_oi_weighted | 2026-09-19T10:30:00.000Z | 2026-12-18T10:15:00.000Z | 8640 | 0 | 0 | 0 | `ELSA-USDT.jsonl.gz` |
| ENA-USDT | price_ohlc_bingx | 2026-09-18T00:00:00.000Z | 2026-12-18T10:15:00.000Z | 8778 | 0 | 0 | 0 | `ENA-USDT.jsonl.gz` |
| ENA-USDT | futures_taker_buy_sell | 2026-09-19T10:30:00.000Z | 2026-12-18T10:15:00.000Z | 8640 | 0 | 0 | 0 | `ENA-USDT.jsonl.gz` |
| ENA-USDT | spot_taker_buy_sell | 2026-09-19T10:30:00.000Z | 2026-12-18T10:15:00.000Z | 8640 | 0 | 0 | 0 | `ENA-USDT.jsonl.gz` |
| ENA-USDT | open_interest_usd | 2026-09-19T10:30:00.000Z | 2026-12-18T10:15:00.000Z | 8619 | 0 | 0 | 0 | `ENA-USDT.jsonl.gz` |
| ENA-USDT | liquidations_long_short | 2026-09-19T10:30:00.000Z | 2026-12-18T10:15:00.000Z | 8640 | 0 | 0 | 0 | `ENA-USDT.jsonl.gz` |
| ENA-USDT | funding_rate_oi_weighted | 2026-09-19T10:30:00.000Z | 2026-12-18T10:15:00.000Z | 8640 | 0 | 0 | 0 | `ENA-USDT.jsonl.gz` |
| ENJ-USDT | price_ohlc_bingx | 2026-09-18T00:00:00.000Z | 2026-12-18T10:30:00.000Z | 8779 | 0 | 0 | 0 | `ENJ-USDT.jsonl.gz` |
| ENJ-USDT | futures_taker_buy_sell | 2026-09-19T10:45:00.000Z | 2026-12-18T10:30:00.000Z | 8640 | 0 | 0 | 0 | `ENJ-USDT.jsonl.gz` |
| ENJ-USDT | spot_taker_buy_sell | 2026-09-19T10:45:00.000Z | 2026-12-18T10:30:00.000Z | 8640 | 0 | 0 | 0 | `ENJ-USDT.jsonl.gz` |
| ENJ-USDT | open_interest_usd | 2026-09-19T10:45:00.000Z | 2026-12-18T10:30:00.000Z | 8609 | 0 | 0 | 0 | `ENJ-USDT.jsonl.gz` |
| ENJ-USDT | liquidations_long_short | 2026-09-19T10:45:00.000Z | 2026-12-18T10:30:00.000Z | 8640 | 0 | 0 | 0 | `ENJ-USDT.jsonl.gz` |
| ENJ-USDT | funding_rate_oi_weighted | 2026-09-19T10:45:00.000Z | 2026-12-18T10:30:00.000Z | 8640 | 0 | 0 | 0 | `ENJ-USDT.jsonl.gz` |
| ENS-USDT | price_ohlc_bingx | 2026-09-18T00:00:00.000Z | 2026-12-18T10:30:00.000Z | 8779 | 0 | 0 | 0 | `ENS-USDT.jsonl.gz` |
| ENS-USDT | futures_taker_buy_sell | 2026-09-19T10:45:00.000Z | 2026-12-18T10:30:00.000Z | 8640 | 0 | 0 | 0 | `ENS-USDT.jsonl.gz` |
| ENS-USDT | spot_taker_buy_sell | 2026-09-19T10:45:00.000Z | 2026-12-18T10:30:00.000Z | 8640 | 0 | 0 | 0 | `ENS-USDT.jsonl.gz` |
| ENS-USDT | open_interest_usd | 2026-09-19T10:45:00.000Z | 2026-12-18T10:30:00.000Z | 8612 | 0 | 0 | 0 | `ENS-USDT.jsonl.gz` |
| ENS-USDT | liquidations_long_short | 2026-09-19T10:45:00.000Z | 2026-12-18T10:30:00.000Z | 8640 | 0 | 0 | 0 | `ENS-USDT.jsonl.gz` |
| ENS-USDT | funding_rate_oi_weighted | 2026-09-19T10:45:00.000Z | 2026-12-18T10:30:00.000Z | 8640 | 0 | 0 | 1 | `ENS-USDT.jsonl.gz` |
| ENSO-USDT | price_ohlc_bingx | 2026-09-18T00:00:00.000Z | 2026-12-18T10:30:00.000Z | 8779 | 0 | 0 | 0 | `ENSO-USDT.jsonl.gz` |
| ENSO-USDT | futures_taker_buy_sell | 2026-09-19T10:45:00.000Z | 2026-12-18T10:30:00.000Z | 8640 | 0 | 0 | 0 | `ENSO-USDT.jsonl.gz` |
| ENSO-USDT | spot_taker_buy_sell | 2026-09-19T10:45:00.000Z | 2026-12-18T10:30:00.000Z | 8640 | 0 | 0 | 0 | `ENSO-USDT.jsonl.gz` |
| ENSO-USDT | open_interest_usd | 2026-09-19T10:45:00.000Z | 2026-12-18T10:30:00.000Z | 8619 | 0 | 0 | 0 | `ENSO-USDT.jsonl.gz` |
| ENSO-USDT | liquidations_long_short | 2026-09-19T10:45:00.000Z | 2026-12-18T10:30:00.000Z | 8640 | 0 | 0 | 0 | `ENSO-USDT.jsonl.gz` |
| ENSO-USDT | funding_rate_oi_weighted | 2026-09-19T10:45:00.000Z | 2026-12-18T10:30:00.000Z | 8640 | 0 | 0 | 0 | `ENSO-USDT.jsonl.gz` |
| ERA-USDT | price_ohlc_bingx | 2026-09-18T00:00:00.000Z | 2026-12-18T10:30:00.000Z | 8779 | 0 | 0 | 0 | `ERA-USDT.jsonl.gz` |
| ERA-USDT | futures_taker_buy_sell | 2026-09-19T10:45:00.000Z | 2026-12-18T10:30:00.000Z | 8640 | 0 | 0 | 0 | `ERA-USDT.jsonl.gz` |
| ERA-USDT | spot_taker_buy_sell | 2026-09-19T10:45:00.000Z | 2026-12-18T10:30:00.000Z | 8640 | 0 | 0 | 0 | `ERA-USDT.jsonl.gz` |
| ERA-USDT | open_interest_usd | 2026-09-19T10:45:00.000Z | 2026-12-18T10:30:00.000Z | 8604 | 0 | 0 | 0 | `ERA-USDT.jsonl.gz` |
| ERA-USDT | liquidations_long_short | 2026-09-19T10:45:00.000Z | 2026-12-18T10:30:00.000Z | 8640 | 0 | 0 | 0 | `ERA-USDT.jsonl.gz` |
| ERA-USDT | funding_rate_oi_weighted | 2026-09-19T10:45:00.000Z | 2026-12-18T10:30:00.000Z | 8640 | 0 | 0 | 0 | `ERA-USDT.jsonl.gz` |
| ESP-USDT | price_ohlc_bingx | 2026-09-18T00:00:00.000Z | 2026-12-18T11:15:00.000Z | 8782 | 0 | 0 | 0 | `ESP-USDT.jsonl.gz` |
| ESP-USDT | futures_taker_buy_sell | 2026-09-19T11:30:00.000Z | 2026-12-18T11:15:00.000Z | 8640 | 0 | 0 | 0 | `ESP-USDT.jsonl.gz` |
| ESP-USDT | spot_taker_buy_sell | 2026-09-19T11:30:00.000Z | 2026-12-18T11:15:00.000Z | 8640 | 0 | 0 | 0 | `ESP-USDT.jsonl.gz` |
| ESP-USDT | open_interest_usd | 2026-09-19T11:30:00.000Z | 2026-12-18T11:15:00.000Z | 8619 | 0 | 0 | 0 | `ESP-USDT.jsonl.gz` |
| ESP-USDT | liquidations_long_short | 2026-09-19T11:30:00.000Z | 2026-12-18T11:15:00.000Z | 8640 | 0 | 0 | 0 | `ESP-USDT.jsonl.gz` |
| ESP-USDT | funding_rate_oi_weighted | 2026-09-19T11:30:00.000Z | 2026-12-18T11:15:00.000Z | 8640 | 0 | 0 | 0 | `ESP-USDT.jsonl.gz` |
| ESPORTS-USDT | price_ohlc_bingx | 2026-09-18T00:00:00.000Z | 2026-12-18T11:15:00.000Z | 8782 | 0 | 0 | 0 | `ESPORTS-USDT.jsonl.gz` |
| ESPORTS-USDT | futures_taker_buy_sell | 2026-09-19T11:30:00.000Z | 2026-12-18T11:15:00.000Z | 8640 | 0 | 0 | 0 | `ESPORTS-USDT.jsonl.gz` |
| ESPORTS-USDT | spot_taker_buy_sell | 2026-09-19T11:30:00.000Z | 2026-12-18T11:15:00.000Z | 8640 | 0 | 0 | 0 | `ESPORTS-USDT.jsonl.gz` |
| ESPORTS-USDT | open_interest_usd | 2026-09-19T11:30:00.000Z | 2026-12-18T11:15:00.000Z | 8613 | 0 | 0 | 0 | `ESPORTS-USDT.jsonl.gz` |
| ESPORTS-USDT | liquidations_long_short | 2026-09-19T11:30:00.000Z | 2026-12-18T11:15:00.000Z | 8640 | 0 | 0 | 0 | `ESPORTS-USDT.jsonl.gz` |
| ESPORTS-USDT | funding_rate_oi_weighted | 2026-09-19T11:30:00.000Z | 2026-12-18T11:15:00.000Z | 8640 | 0 | 0 | 0 | `ESPORTS-USDT.jsonl.gz` |
| ETC-USDT | price_ohlc_bingx | 2026-09-18T00:00:00.000Z | 2026-12-18T11:15:00.000Z | 8782 | 0 | 0 | 0 | `ETC-USDT.jsonl.gz` |
| ETC-USDT | futures_taker_buy_sell | 2026-09-19T11:30:00.000Z | 2026-12-18T11:15:00.000Z | 8640 | 0 | 0 | 0 | `ETC-USDT.jsonl.gz` |
| ETC-USDT | spot_taker_buy_sell | 2026-09-19T11:30:00.000Z | 2026-12-18T11:15:00.000Z | 8640 | 0 | 0 | 0 | `ETC-USDT.jsonl.gz` |
| ETC-USDT | open_interest_usd | 2026-09-19T11:30:00.000Z | 2026-12-18T11:15:00.000Z | 8617 | 0 | 0 | 0 | `ETC-USDT.jsonl.gz` |
| ETC-USDT | liquidations_long_short | 2026-09-19T11:30:00.000Z | 2026-12-18T11:15:00.000Z | 8640 | 0 | 0 | 0 | `ETC-USDT.jsonl.gz` |
| ETC-USDT | funding_rate_oi_weighted | 2026-09-19T11:30:00.000Z | 2026-12-18T11:15:00.000Z | 8640 | 0 | 0 | 0 | `ETC-USDT.jsonl.gz` |
| ETCHY-USDT | price_ohlc_bingx | нет данных | нет данных | 0 | 9 | 0 | 0 | `ETCHY-USDT.jsonl.gz` |
| ETCHY-USDT | futures_taker_buy_sell | 2026-09-19T11:30:00.000Z | 2026-12-18T11:15:00.000Z | 8640 | 0 | 0 | 0 | `ETCHY-USDT.jsonl.gz` |
| ETCHY-USDT | spot_taker_buy_sell | нет данных | нет данных | 0 | 9 | 0 | 0 | `ETCHY-USDT.jsonl.gz` |
| ETCHY-USDT | open_interest_usd | 2026-12-11T04:00:00.000Z | 2026-12-18T11:15:00.000Z | 702 | 8 | 0 | 0 | `ETCHY-USDT.jsonl.gz` |
| ETCHY-USDT | liquidations_long_short | нет данных | нет данных | 0 | 9 | 0 | 0 | `ETCHY-USDT.jsonl.gz` |
| ETCHY-USDT | funding_rate_oi_weighted | 2026-12-11T04:00:00.000Z | 2026-12-18T11:15:00.000Z | 702 | 8 | 0 | 0 | `ETCHY-USDT.jsonl.gz` |
| ETHFI-USDT | price_ohlc_bingx | 2026-09-18T00:00:00.000Z | 2026-12-18T11:15:00.000Z | 8782 | 0 | 0 | 0 | `ETHFI-USDT.jsonl.gz` |
| ETHFI-USDT | futures_taker_buy_sell | 2026-09-19T11:30:00.000Z | 2026-12-18T11:15:00.000Z | 8640 | 0 | 0 | 0 | `ETHFI-USDT.jsonl.gz` |
| ETHFI-USDT | spot_taker_buy_sell | 2026-09-19T11:30:00.000Z | 2026-12-18T11:15:00.000Z | 8640 | 0 | 0 | 0 | `ETHFI-USDT.jsonl.gz` |
| ETHFI-USDT | open_interest_usd | 2026-09-19T11:30:00.000Z | 2026-12-18T11:15:00.000Z | 8619 | 0 | 0 | 0 | `ETHFI-USDT.jsonl.gz` |
| ETHFI-USDT | liquidations_long_short | 2026-09-19T11:30:00.000Z | 2026-12-18T11:15:00.000Z | 8640 | 0 | 0 | 0 | `ETHFI-USDT.jsonl.gz` |
| ETHFI-USDT | funding_rate_oi_weighted | 2026-09-19T11:30:00.000Z | 2026-12-18T11:15:00.000Z | 8640 | 0 | 0 | 0 | `ETHFI-USDT.jsonl.gz` |
| ETHW-USDT | price_ohlc_bingx | 2026-10-30T20:00:00.000Z | 2026-12-18T11:15:00.000Z | 4670 | 4 | 0 | 0 | `ETHW-USDT.jsonl.gz` |
| ETHW-USDT | futures_taker_buy_sell | 2026-09-19T11:30:00.000Z | 2026-12-18T11:15:00.000Z | 8640 | 0 | 0 | 0 | `ETHW-USDT.jsonl.gz` |
| ETHW-USDT | spot_taker_buy_sell | 2026-09-19T11:30:00.000Z | 2026-12-18T11:15:00.000Z | 8640 | 0 | 0 | 0 | `ETHW-USDT.jsonl.gz` |
| ETHW-USDT | open_interest_usd | 2026-09-19T11:30:00.000Z | 2026-12-18T11:15:00.000Z | 8604 | 0 | 0 | 0 | `ETHW-USDT.jsonl.gz` |
| ETHW-USDT | liquidations_long_short | 2026-09-19T11:30:00.000Z | 2026-12-18T11:15:00.000Z | 8640 | 0 | 0 | 0 | `ETHW-USDT.jsonl.gz` |
| ETHW-USDT | funding_rate_oi_weighted | 2026-09-19T11:30:00.000Z | 2026-12-18T11:15:00.000Z | 8640 | 0 | 0 | 0 | `ETHW-USDT.jsonl.gz` |
| EUL-USDT | price_ohlc_bingx | 2026-09-18T00:00:00.000Z | 2026-12-18T11:15:00.000Z | 8782 | 0 | 0 | 0 | `EUL-USDT.jsonl.gz` |
| EUL-USDT | futures_taker_buy_sell | 2026-09-19T11:30:00.000Z | 2026-12-18T11:15:00.000Z | 8640 | 0 | 0 | 0 | `EUL-USDT.jsonl.gz` |
| EUL-USDT | spot_taker_buy_sell | 2026-09-19T11:30:00.000Z | 2026-12-18T11:15:00.000Z | 8640 | 0 | 0 | 0 | `EUL-USDT.jsonl.gz` |
| EUL-USDT | open_interest_usd | 2026-09-19T11:30:00.000Z | 2026-12-18T11:15:00.000Z | 8609 | 0 | 0 | 0 | `EUL-USDT.jsonl.gz` |
| EUL-USDT | liquidations_long_short | 2026-09-19T11:30:00.000Z | 2026-12-18T11:15:00.000Z | 8640 | 0 | 0 | 0 | `EUL-USDT.jsonl.gz` |
| EUL-USDT | funding_rate_oi_weighted | 2026-09-19T11:30:00.000Z | 2026-12-18T11:15:00.000Z | 8640 | 0 | 0 | 0 | `EUL-USDT.jsonl.gz` |
| EVAA-USDT | price_ohlc_bingx | 2026-09-18T00:00:00.000Z | 2026-12-18T11:15:00.000Z | 8782 | 0 | 0 | 0 | `EVAA-USDT.jsonl.gz` |
| EVAA-USDT | futures_taker_buy_sell | 2026-09-19T11:30:00.000Z | 2026-12-18T11:15:00.000Z | 8640 | 0 | 0 | 0 | `EVAA-USDT.jsonl.gz` |
| EVAA-USDT | spot_taker_buy_sell | 2026-09-19T11:30:00.000Z | 2026-12-18T11:15:00.000Z | 8640 | 0 | 0 | 0 | `EVAA-USDT.jsonl.gz` |
| EVAA-USDT | open_interest_usd | 2026-09-19T11:30:00.000Z | 2026-12-18T11:15:00.000Z | 8618 | 0 | 0 | 0 | `EVAA-USDT.jsonl.gz` |
| EVAA-USDT | liquidations_long_short | 2026-09-19T11:30:00.000Z | 2026-12-18T11:15:00.000Z | 8640 | 0 | 0 | 0 | `EVAA-USDT.jsonl.gz` |
| EVAA-USDT | funding_rate_oi_weighted | 2026-09-19T11:30:00.000Z | 2026-12-18T11:15:00.000Z | 8640 | 0 | 0 | 0 | `EVAA-USDT.jsonl.gz` |
| F-USDT | price_ohlc_bingx | 2026-09-18T00:00:00.000Z | 2026-12-18T11:15:00.000Z | 8782 | 0 | 0 | 0 | `F-USDT.jsonl.gz` |
| F-USDT | futures_taker_buy_sell | 2026-09-19T11:30:00.000Z | 2026-12-18T11:15:00.000Z | 8640 | 0 | 0 | 0 | `F-USDT.jsonl.gz` |
| F-USDT | spot_taker_buy_sell | 2026-09-19T11:30:00.000Z | 2026-12-18T11:15:00.000Z | 8640 | 0 | 0 | 0 | `F-USDT.jsonl.gz` |
| F-USDT | open_interest_usd | 2026-09-19T11:30:00.000Z | 2026-12-18T11:15:00.000Z | 8617 | 0 | 0 | 0 | `F-USDT.jsonl.gz` |
| F-USDT | liquidations_long_short | 2026-09-19T11:30:00.000Z | 2026-12-18T11:15:00.000Z | 8640 | 0 | 0 | 0 | `F-USDT.jsonl.gz` |
| F-USDT | funding_rate_oi_weighted | 2026-09-19T11:30:00.000Z | 2026-12-18T11:15:00.000Z | 8640 | 0 | 0 | 0 | `F-USDT.jsonl.gz` |
| FARTCOIN-USDT | price_ohlc_bingx | 2026-09-18T00:00:00.000Z | 2026-12-18T11:15:00.000Z | 8782 | 0 | 0 | 0 | `FARTCOIN-USDT.jsonl.gz` |
| FARTCOIN-USDT | futures_taker_buy_sell | 2026-09-19T11:30:00.000Z | 2026-12-18T11:15:00.000Z | 8640 | 0 | 0 | 0 | `FARTCOIN-USDT.jsonl.gz` |
| FARTCOIN-USDT | spot_taker_buy_sell | 2026-09-19T11:30:00.000Z | 2026-12-18T11:15:00.000Z | 8640 | 0 | 0 | 0 | `FARTCOIN-USDT.jsonl.gz` |
| FARTCOIN-USDT | open_interest_usd | 2026-09-19T11:30:00.000Z | 2026-12-18T11:15:00.000Z | 8617 | 0 | 0 | 0 | `FARTCOIN-USDT.jsonl.gz` |
| FARTCOIN-USDT | liquidations_long_short | 2026-09-19T11:30:00.000Z | 2026-12-18T11:15:00.000Z | 8640 | 0 | 0 | 0 | `FARTCOIN-USDT.jsonl.gz` |
| FARTCOIN-USDT | funding_rate_oi_weighted | 2026-09-19T11:30:00.000Z | 2026-12-18T11:15:00.000Z | 8640 | 0 | 0 | 0 | `FARTCOIN-USDT.jsonl.gz` |
| FET-USDT | price_ohlc_bingx | 2026-09-18T00:00:00.000Z | 2026-12-18T11:30:00.000Z | 8783 | 0 | 0 | 0 | `FET-USDT.jsonl.gz` |
| FET-USDT | futures_taker_buy_sell | 2026-09-19T11:45:00.000Z | 2026-12-18T11:30:00.000Z | 8640 | 0 | 0 | 0 | `FET-USDT.jsonl.gz` |
| FET-USDT | spot_taker_buy_sell | 2026-09-19T11:45:00.000Z | 2026-12-18T11:30:00.000Z | 8640 | 0 | 0 | 0 | `FET-USDT.jsonl.gz` |
| FET-USDT | open_interest_usd | 2026-09-19T11:45:00.000Z | 2026-12-18T11:30:00.000Z | 8619 | 0 | 0 | 0 | `FET-USDT.jsonl.gz` |
| FET-USDT | liquidations_long_short | 2026-09-19T11:45:00.000Z | 2026-12-18T11:30:00.000Z | 8640 | 0 | 0 | 0 | `FET-USDT.jsonl.gz` |
| FET-USDT | funding_rate_oi_weighted | 2026-09-19T11:45:00.000Z | 2026-12-18T11:30:00.000Z | 8640 | 0 | 0 | 0 | `FET-USDT.jsonl.gz` |
| FF-USDT | price_ohlc_bingx | 2026-09-18T00:00:00.000Z | 2026-12-18T11:30:00.000Z | 8783 | 0 | 0 | 0 | `FF-USDT.jsonl.gz` |
| FF-USDT | futures_taker_buy_sell | 2026-09-19T11:45:00.000Z | 2026-12-18T11:30:00.000Z | 8640 | 0 | 0 | 0 | `FF-USDT.jsonl.gz` |
| FF-USDT | spot_taker_buy_sell | 2026-09-19T11:45:00.000Z | 2026-12-18T11:30:00.000Z | 8640 | 0 | 0 | 0 | `FF-USDT.jsonl.gz` |
| FF-USDT | open_interest_usd | 2026-09-19T11:45:00.000Z | 2026-12-18T11:30:00.000Z | 8619 | 0 | 0 | 0 | `FF-USDT.jsonl.gz` |
| FF-USDT | liquidations_long_short | 2026-09-19T11:45:00.000Z | 2026-12-18T11:30:00.000Z | 8640 | 0 | 0 | 0 | `FF-USDT.jsonl.gz` |
| FF-USDT | funding_rate_oi_weighted | 2026-09-19T11:45:00.000Z | 2026-12-18T11:30:00.000Z | 8640 | 0 | 0 | 1 | `FF-USDT.jsonl.gz` |
| FHE-USDT | price_ohlc_bingx | 2026-09-18T00:00:00.000Z | 2026-12-18T11:30:00.000Z | 8783 | 0 | 0 | 0 | `FHE-USDT.jsonl.gz` |
| FHE-USDT | futures_taker_buy_sell | 2026-09-19T11:45:00.000Z | 2026-12-18T11:30:00.000Z | 8640 | 0 | 0 | 0 | `FHE-USDT.jsonl.gz` |
| FHE-USDT | spot_taker_buy_sell | 2026-09-19T11:45:00.000Z | 2026-12-18T11:30:00.000Z | 8640 | 0 | 0 | 0 | `FHE-USDT.jsonl.gz` |
| FHE-USDT | open_interest_usd | 2026-09-19T11:45:00.000Z | 2026-12-18T11:30:00.000Z | 8617 | 0 | 0 | 0 | `FHE-USDT.jsonl.gz` |
| FHE-USDT | liquidations_long_short | 2026-09-19T11:45:00.000Z | 2026-12-18T11:30:00.000Z | 8640 | 0 | 0 | 0 | `FHE-USDT.jsonl.gz` |
| FHE-USDT | funding_rate_oi_weighted | 2026-09-19T11:45:00.000Z | 2026-12-18T11:30:00.000Z | 8640 | 0 | 0 | 0 | `FHE-USDT.jsonl.gz` |
| FIDA-USDT | price_ohlc_bingx | 2026-09-18T00:00:00.000Z | 2026-12-18T11:30:00.000Z | 8783 | 0 | 0 | 2 | `FIDA-USDT.jsonl.gz` |
| FIDA-USDT | futures_taker_buy_sell | 2026-09-19T11:45:00.000Z | 2026-12-18T11:30:00.000Z | 8640 | 0 | 0 | 0 | `FIDA-USDT.jsonl.gz` |
| FIDA-USDT | spot_taker_buy_sell | 2026-09-19T11:45:00.000Z | 2026-12-18T11:30:00.000Z | 8640 | 0 | 0 | 1 | `FIDA-USDT.jsonl.gz` |
| FIDA-USDT | open_interest_usd | 2026-09-19T11:45:00.000Z | 2026-12-18T11:30:00.000Z | 8611 | 0 | 0 | 1 | `FIDA-USDT.jsonl.gz` |
| FIDA-USDT | liquidations_long_short | 2026-09-19T11:45:00.000Z | 2026-12-18T11:30:00.000Z | 8640 | 0 | 0 | 0 | `FIDA-USDT.jsonl.gz` |
| FIDA-USDT | funding_rate_oi_weighted | 2026-09-19T11:45:00.000Z | 2026-12-18T11:30:00.000Z | 8640 | 0 | 0 | 0 | `FIDA-USDT.jsonl.gz` |
| FIGHTID-USDT | price_ohlc_bingx | нет данных | нет данных | 0 | 0 | 0 | 9 | `FIGHTID-USDT.jsonl.gz` |
| FIGHTID-USDT | futures_taker_buy_sell | 2026-09-19T11:45:00.000Z | 2026-12-18T11:30:00.000Z | 8640 | 0 | 0 | 0 | `FIGHTID-USDT.jsonl.gz` |
| FIGHTID-USDT | spot_taker_buy_sell | 2026-09-19T11:45:00.000Z | 2026-12-18T11:30:00.000Z | 8640 | 0 | 0 | 0 | `FIGHTID-USDT.jsonl.gz` |
| FIGHTID-USDT | open_interest_usd | 2026-09-19T11:45:00.000Z | 2026-12-18T11:30:00.000Z | 8619 | 0 | 0 | 0 | `FIGHTID-USDT.jsonl.gz` |
| FIGHTID-USDT | liquidations_long_short | 2026-09-19T11:45:00.000Z | 2026-12-18T11:30:00.000Z | 8640 | 0 | 0 | 0 | `FIGHTID-USDT.jsonl.gz` |
| FIGHTID-USDT | funding_rate_oi_weighted | 2026-09-19T11:45:00.000Z | 2026-12-18T11:30:00.000Z | 8640 | 0 | 0 | 0 | `FIGHTID-USDT.jsonl.gz` |
| FIL-USDT | price_ohlc_bingx | 2026-09-18T00:00:00.000Z | 2026-12-18T11:30:00.000Z | 8783 | 0 | 0 | 0 | `FIL-USDT.jsonl.gz` |
| FIL-USDT | futures_taker_buy_sell | 2026-09-19T11:45:00.000Z | 2026-12-18T11:30:00.000Z | 8640 | 0 | 0 | 0 | `FIL-USDT.jsonl.gz` |
| FIL-USDT | spot_taker_buy_sell | 2026-09-19T11:45:00.000Z | 2026-12-18T11:30:00.000Z | 8640 | 0 | 0 | 0 | `FIL-USDT.jsonl.gz` |
| FIL-USDT | open_interest_usd | 2026-09-19T11:45:00.000Z | 2026-12-18T11:30:00.000Z | 8619 | 0 | 0 | 0 | `FIL-USDT.jsonl.gz` |
| FIL-USDT | liquidations_long_short | 2026-09-19T11:45:00.000Z | 2026-12-18T11:30:00.000Z | 8640 | 0 | 0 | 0 | `FIL-USDT.jsonl.gz` |
| FIL-USDT | funding_rate_oi_weighted | 2026-09-19T11:45:00.000Z | 2026-12-18T11:30:00.000Z | 8640 | 0 | 0 | 0 | `FIL-USDT.jsonl.gz` |
| FIONA-USDT | price_ohlc_bingx | нет данных | нет данных | 0 | 9 | 0 | 0 | `FIONA-USDT.jsonl.gz` |
| FIONA-USDT | futures_taker_buy_sell | 2026-09-19T11:45:00.000Z | 2026-12-18T11:30:00.000Z | 8640 | 0 | 0 | 0 | `FIONA-USDT.jsonl.gz` |
| FIONA-USDT | spot_taker_buy_sell | нет данных | нет данных | 0 | 9 | 0 | 0 | `FIONA-USDT.jsonl.gz` |
| FIONA-USDT | open_interest_usd | 2026-11-24T04:30:00.000Z | 2026-12-18T11:30:00.000Z | 2333 | 6 | 0 | 0 | `FIONA-USDT.jsonl.gz` |
| FIONA-USDT | liquidations_long_short | нет данных | нет данных | 0 | 9 | 0 | 0 | `FIONA-USDT.jsonl.gz` |
| FIONA-USDT | funding_rate_oi_weighted | 2026-11-24T04:30:00.000Z | 2026-12-18T11:30:00.000Z | 2333 | 6 | 0 | 0 | `FIONA-USDT.jsonl.gz` |
| FLOAT-USDT | price_ohlc_bingx | нет данных | нет данных | 0 | 9 | 0 | 0 | `FLOAT-USDT.jsonl.gz` |
| FLOAT-USDT | futures_taker_buy_sell | 2026-09-19T11:45:00.000Z | 2026-12-18T11:30:00.000Z | 8640 | 0 | 0 | 0 | `FLOAT-USDT.jsonl.gz` |
| FLOAT-USDT | spot_taker_buy_sell | нет данных | нет данных | 0 | 9 | 0 | 0 | `FLOAT-USDT.jsonl.gz` |
| FLOAT-USDT | open_interest_usd | 2026-11-03T08:30:00.000Z | 2026-12-18T11:30:00.000Z | 4312 | 4 | 0 | 0 | `FLOAT-USDT.jsonl.gz` |
| FLOAT-USDT | liquidations_long_short | нет данных | нет данных | 0 | 9 | 0 | 0 | `FLOAT-USDT.jsonl.gz` |
| FLOAT-USDT | funding_rate_oi_weighted | 2026-11-03T08:30:00.000Z | 2026-12-18T11:30:00.000Z | 4333 | 4 | 0 | 0 | `FLOAT-USDT.jsonl.gz` |
| FLOCK-USDT | price_ohlc_bingx | 2026-09-18T00:00:00.000Z | 2026-12-18T11:30:00.000Z | 8783 | 0 | 0 | 0 | `FLOCK-USDT.jsonl.gz` |
| FLOCK-USDT | futures_taker_buy_sell | 2026-09-19T11:45:00.000Z | 2026-12-18T11:30:00.000Z | 8640 | 0 | 0 | 0 | `FLOCK-USDT.jsonl.gz` |
| FLOCK-USDT | spot_taker_buy_sell | 2026-09-19T11:45:00.000Z | 2026-12-18T11:30:00.000Z | 8640 | 0 | 0 | 0 | `FLOCK-USDT.jsonl.gz` |
| FLOCK-USDT | open_interest_usd | 2026-09-19T11:45:00.000Z | 2026-12-18T11:30:00.000Z | 8617 | 0 | 0 | 0 | `FLOCK-USDT.jsonl.gz` |
| FLOCK-USDT | liquidations_long_short | 2026-09-19T11:45:00.000Z | 2026-12-18T11:30:00.000Z | 8640 | 0 | 0 | 0 | `FLOCK-USDT.jsonl.gz` |
| FLOCK-USDT | funding_rate_oi_weighted | 2026-09-19T11:45:00.000Z | 2026-12-18T11:30:00.000Z | 8640 | 0 | 0 | 0 | `FLOCK-USDT.jsonl.gz` |
| FLOKI-USDT | price_ohlc_bingx | 2026-09-18T00:00:00.000Z | 2026-12-18T11:30:00.000Z | 8783 | 0 | 0 | 0 | `FLOKI-USDT.jsonl.gz` |
| FLOKI-USDT | futures_taker_buy_sell | 2026-09-19T11:45:00.000Z | 2026-12-18T11:30:00.000Z | 8640 | 0 | 0 | 0 | `FLOKI-USDT.jsonl.gz` |
| FLOKI-USDT | spot_taker_buy_sell | 2026-09-19T11:45:00.000Z | 2026-12-18T11:30:00.000Z | 8640 | 0 | 0 | 0 | `FLOKI-USDT.jsonl.gz` |
| FLOKI-USDT | open_interest_usd | 2026-09-19T11:45:00.000Z | 2026-12-18T11:30:00.000Z | 8617 | 0 | 0 | 0 | `FLOKI-USDT.jsonl.gz` |
| FLOKI-USDT | liquidations_long_short | 2026-09-19T11:45:00.000Z | 2026-12-18T11:30:00.000Z | 8640 | 0 | 0 | 0 | `FLOKI-USDT.jsonl.gz` |
| FLOKI-USDT | funding_rate_oi_weighted | 2026-09-19T11:45:00.000Z | 2026-12-18T11:30:00.000Z | 8640 | 0 | 0 | 0 | `FLOKI-USDT.jsonl.gz` |
| FLOW-USDT | price_ohlc_bingx | 2026-09-18T00:00:00.000Z | 2026-12-18T11:30:00.000Z | 8783 | 0 | 0 | 0 | `FLOW-USDT.jsonl.gz` |
| FLOW-USDT | futures_taker_buy_sell | 2026-09-19T11:45:00.000Z | 2026-12-18T11:30:00.000Z | 8640 | 0 | 0 | 0 | `FLOW-USDT.jsonl.gz` |
| FLOW-USDT | spot_taker_buy_sell | 2026-09-19T11:45:00.000Z | 2026-12-18T11:30:00.000Z | 8640 | 0 | 0 | 0 | `FLOW-USDT.jsonl.gz` |
| FLOW-USDT | open_interest_usd | 2026-09-19T11:45:00.000Z | 2026-12-18T11:30:00.000Z | 8613 | 0 | 0 | 0 | `FLOW-USDT.jsonl.gz` |
| FLOW-USDT | liquidations_long_short | 2026-09-19T11:45:00.000Z | 2026-12-18T11:30:00.000Z | 8640 | 0 | 0 | 0 | `FLOW-USDT.jsonl.gz` |
| FLOW-USDT | funding_rate_oi_weighted | 2026-09-19T11:45:00.000Z | 2026-12-18T11:30:00.000Z | 8640 | 0 | 0 | 0 | `FLOW-USDT.jsonl.gz` |
| FLUID-USDT | price_ohlc_bingx | 2026-09-18T00:00:00.000Z | 2026-12-18T11:30:00.000Z | 8783 | 0 | 0 | 0 | `FLUID-USDT.jsonl.gz` |
| FLUID-USDT | futures_taker_buy_sell | 2026-09-19T11:45:00.000Z | 2026-12-18T11:30:00.000Z | 8640 | 0 | 0 | 0 | `FLUID-USDT.jsonl.gz` |
| FLUID-USDT | spot_taker_buy_sell | 2026-09-19T11:45:00.000Z | 2026-12-18T11:30:00.000Z | 8640 | 0 | 0 | 0 | `FLUID-USDT.jsonl.gz` |
| FLUID-USDT | open_interest_usd | 2026-09-19T11:45:00.000Z | 2026-12-18T11:30:00.000Z | 8617 | 0 | 0 | 0 | `FLUID-USDT.jsonl.gz` |
| FLUID-USDT | liquidations_long_short | 2026-09-19T11:45:00.000Z | 2026-12-18T11:30:00.000Z | 8640 | 0 | 0 | 0 | `FLUID-USDT.jsonl.gz` |
| FLUID-USDT | funding_rate_oi_weighted | 2026-09-19T11:45:00.000Z | 2026-12-18T11:30:00.000Z | 8640 | 0 | 0 | 0 | `FLUID-USDT.jsonl.gz` |
| FLUX-USDT | price_ohlc_bingx | 2026-09-18T00:00:00.000Z | 2026-12-18T11:30:00.000Z | 8783 | 0 | 0 | 0 | `FLUX-USDT.jsonl.gz` |
| FLUX-USDT | futures_taker_buy_sell | 2026-09-19T11:45:00.000Z | 2026-12-18T11:30:00.000Z | 8640 | 0 | 0 | 0 | `FLUX-USDT.jsonl.gz` |
| FLUX-USDT | spot_taker_buy_sell | 2026-09-19T11:45:00.000Z | 2026-12-18T11:30:00.000Z | 8640 | 0 | 0 | 0 | `FLUX-USDT.jsonl.gz` |
| FLUX-USDT | open_interest_usd | 2026-09-19T11:45:00.000Z | 2026-12-18T11:30:00.000Z | 8611 | 0 | 0 | 0 | `FLUX-USDT.jsonl.gz` |
| FLUX-USDT | liquidations_long_short | 2026-09-19T11:45:00.000Z | 2026-12-18T11:30:00.000Z | 8640 | 0 | 0 | 0 | `FLUX-USDT.jsonl.gz` |
| FLUX-USDT | funding_rate_oi_weighted | 2026-09-19T11:45:00.000Z | 2026-12-18T11:30:00.000Z | 8640 | 0 | 0 | 0 | `FLUX-USDT.jsonl.gz` |
| FOGO-USDT | price_ohlc_bingx | 2026-09-18T00:00:00.000Z | 2026-12-18T11:30:00.000Z | 8783 | 0 | 0 | 0 | `FOGO-USDT.jsonl.gz` |
| FOGO-USDT | futures_taker_buy_sell | 2026-09-19T11:45:00.000Z | 2026-12-18T11:30:00.000Z | 8640 | 0 | 0 | 0 | `FOGO-USDT.jsonl.gz` |
| FOGO-USDT | spot_taker_buy_sell | 2026-09-19T11:45:00.000Z | 2026-12-18T11:30:00.000Z | 8640 | 0 | 0 | 0 | `FOGO-USDT.jsonl.gz` |
| FOGO-USDT | open_interest_usd | 2026-09-19T11:45:00.000Z | 2026-12-18T11:30:00.000Z | 8596 | 0 | 0 | 0 | `FOGO-USDT.jsonl.gz` |
| FOGO-USDT | liquidations_long_short | 2026-09-19T11:45:00.000Z | 2026-12-18T11:30:00.000Z | 8640 | 0 | 0 | 0 | `FOGO-USDT.jsonl.gz` |
| FOGO-USDT | funding_rate_oi_weighted | 2026-09-19T11:45:00.000Z | 2026-12-18T11:30:00.000Z | 8640 | 0 | 0 | 0 | `FOGO-USDT.jsonl.gz` |
| FOLKS-USDT | price_ohlc_bingx | 2026-09-18T00:00:00.000Z | 2026-12-18T11:30:00.000Z | 8783 | 0 | 0 | 0 | `FOLKS-USDT.jsonl.gz` |
| FOLKS-USDT | futures_taker_buy_sell | 2026-09-19T11:45:00.000Z | 2026-12-18T11:30:00.000Z | 8640 | 0 | 0 | 0 | `FOLKS-USDT.jsonl.gz` |
| FOLKS-USDT | spot_taker_buy_sell | 2026-09-19T11:45:00.000Z | 2026-12-18T11:30:00.000Z | 8640 | 0 | 0 | 0 | `FOLKS-USDT.jsonl.gz` |
| FOLKS-USDT | open_interest_usd | 2026-09-19T11:45:00.000Z | 2026-12-18T11:30:00.000Z | 8609 | 0 | 0 | 0 | `FOLKS-USDT.jsonl.gz` |
| FOLKS-USDT | liquidations_long_short | 2026-09-19T11:45:00.000Z | 2026-12-18T11:30:00.000Z | 8640 | 0 | 0 | 0 | `FOLKS-USDT.jsonl.gz` |
| FOLKS-USDT | funding_rate_oi_weighted | 2026-09-19T11:45:00.000Z | 2026-12-18T11:30:00.000Z | 8640 | 0 | 0 | 0 | `FOLKS-USDT.jsonl.gz` |
| FORM-USDT | price_ohlc_bingx | 2026-09-18T00:00:00.000Z | 2026-12-18T11:45:00.000Z | 8784 | 0 | 0 | 0 | `FORM-USDT.jsonl.gz` |
| FORM-USDT | futures_taker_buy_sell | 2026-09-19T12:00:00.000Z | 2026-12-18T11:45:00.000Z | 8640 | 0 | 0 | 0 | `FORM-USDT.jsonl.gz` |
| FORM-USDT | spot_taker_buy_sell | 2026-09-19T12:00:00.000Z | 2026-12-18T11:45:00.000Z | 8640 | 0 | 0 | 0 | `FORM-USDT.jsonl.gz` |
| FORM-USDT | open_interest_usd | 2026-09-19T12:00:00.000Z | 2026-12-18T11:45:00.000Z | 8591 | 0 | 0 | 0 | `FORM-USDT.jsonl.gz` |
| FORM-USDT | liquidations_long_short | 2026-09-19T12:00:00.000Z | 2026-12-18T11:45:00.000Z | 8640 | 0 | 0 | 0 | `FORM-USDT.jsonl.gz` |
| FORM-USDT | funding_rate_oi_weighted | 2026-09-19T12:00:00.000Z | 2026-12-18T11:45:00.000Z | 8640 | 0 | 0 | 0 | `FORM-USDT.jsonl.gz` |
| FRAX-USDT | price_ohlc_bingx | 2026-09-18T00:00:00.000Z | 2026-12-18T11:45:00.000Z | 8784 | 0 | 0 | 0 | `FRAX-USDT.jsonl.gz` |
| FRAX-USDT | futures_taker_buy_sell | 2026-09-19T12:00:00.000Z | 2026-12-18T11:45:00.000Z | 8640 | 0 | 0 | 0 | `FRAX-USDT.jsonl.gz` |
| FRAX-USDT | spot_taker_buy_sell | 2026-09-19T12:00:00.000Z | 2026-12-18T11:45:00.000Z | 8640 | 0 | 0 | 0 | `FRAX-USDT.jsonl.gz` |
| FRAX-USDT | open_interest_usd | 2026-09-19T12:00:00.000Z | 2026-12-18T11:45:00.000Z | 8617 | 0 | 0 | 0 | `FRAX-USDT.jsonl.gz` |
| FRAX-USDT | liquidations_long_short | 2026-09-19T12:00:00.000Z | 2026-12-18T11:45:00.000Z | 8640 | 0 | 0 | 0 | `FRAX-USDT.jsonl.gz` |
| FRAX-USDT | funding_rate_oi_weighted | 2026-09-19T12:00:00.000Z | 2026-12-18T11:45:00.000Z | 8640 | 0 | 0 | 0 | `FRAX-USDT.jsonl.gz` |
| G-USDT | price_ohlc_bingx | 2026-09-18T00:00:00.000Z | 2026-12-18T11:45:00.000Z | 8784 | 0 | 0 | 0 | `G-USDT.jsonl.gz` |
| G-USDT | futures_taker_buy_sell | 2026-09-19T12:00:00.000Z | 2026-12-18T11:45:00.000Z | 8640 | 0 | 0 | 0 | `G-USDT.jsonl.gz` |
| G-USDT | spot_taker_buy_sell | 2026-09-19T12:00:00.000Z | 2026-12-18T11:45:00.000Z | 8640 | 0 | 0 | 0 | `G-USDT.jsonl.gz` |
| G-USDT | open_interest_usd | 2026-09-19T12:00:00.000Z | 2026-12-18T11:45:00.000Z | 8537 | 0 | 0 | 0 | `G-USDT.jsonl.gz` |
| G-USDT | liquidations_long_short | 2026-09-19T12:00:00.000Z | 2026-12-18T11:45:00.000Z | 8640 | 0 | 0 | 0 | `G-USDT.jsonl.gz` |
| G-USDT | funding_rate_oi_weighted | 2026-09-19T12:00:00.000Z | 2026-12-18T11:45:00.000Z | 8640 | 0 | 0 | 0 | `G-USDT.jsonl.gz` |
| GALA-USDT | price_ohlc_bingx | 2026-09-18T00:00:00.000Z | 2026-12-18T12:00:00.000Z | 8785 | 0 | 0 | 2 | `GALA-USDT.jsonl.gz` |
| GALA-USDT | futures_taker_buy_sell | 2026-09-19T12:15:00.000Z | 2026-12-18T12:00:00.000Z | 8640 | 0 | 0 | 1 | `GALA-USDT.jsonl.gz` |
| GALA-USDT | spot_taker_buy_sell | 2026-09-19T12:15:00.000Z | 2026-12-18T12:00:00.000Z | 8640 | 0 | 0 | 1 | `GALA-USDT.jsonl.gz` |
| GALA-USDT | open_interest_usd | 2026-09-19T12:15:00.000Z | 2026-12-18T12:00:00.000Z | 8619 | 0 | 0 | 0 | `GALA-USDT.jsonl.gz` |
| GALA-USDT | liquidations_long_short | 2026-09-19T12:15:00.000Z | 2026-12-18T12:00:00.000Z | 8640 | 0 | 0 | 1 | `GALA-USDT.jsonl.gz` |
| GALA-USDT | funding_rate_oi_weighted | 2026-09-19T12:15:00.000Z | 2026-12-18T12:00:00.000Z | 8640 | 0 | 0 | 0 | `GALA-USDT.jsonl.gz` |
| GAS-USDT | price_ohlc_bingx | 2026-09-18T00:00:00.000Z | 2026-12-18T12:00:00.000Z | 8785 | 0 | 0 | 0 | `GAS-USDT.jsonl.gz` |
| GAS-USDT | futures_taker_buy_sell | 2026-09-19T12:15:00.000Z | 2026-12-18T12:00:00.000Z | 8640 | 0 | 0 | 0 | `GAS-USDT.jsonl.gz` |
| GAS-USDT | spot_taker_buy_sell | 2026-09-19T12:15:00.000Z | 2026-12-18T12:00:00.000Z | 8640 | 0 | 0 | 0 | `GAS-USDT.jsonl.gz` |
| GAS-USDT | open_interest_usd | 2026-09-19T12:15:00.000Z | 2026-12-18T12:00:00.000Z | 8605 | 0 | 0 | 0 | `GAS-USDT.jsonl.gz` |
| GAS-USDT | liquidations_long_short | 2026-09-19T12:15:00.000Z | 2026-12-18T12:00:00.000Z | 8640 | 0 | 0 | 0 | `GAS-USDT.jsonl.gz` |
| GAS-USDT | funding_rate_oi_weighted | 2026-09-19T12:15:00.000Z | 2026-12-18T12:00:00.000Z | 8640 | 0 | 0 | 0 | `GAS-USDT.jsonl.gz` |
| GENIUS-USDT | price_ohlc_bingx | 2026-09-18T00:00:00.000Z | 2026-12-18T12:00:00.000Z | 8785 | 0 | 0 | 0 | `GENIUS-USDT.jsonl.gz` |
| GENIUS-USDT | futures_taker_buy_sell | 2026-09-19T12:15:00.000Z | 2026-12-18T12:00:00.000Z | 8640 | 0 | 0 | 0 | `GENIUS-USDT.jsonl.gz` |
| GENIUS-USDT | spot_taker_buy_sell | 2026-09-19T12:15:00.000Z | 2026-12-18T12:00:00.000Z | 8640 | 0 | 0 | 0 | `GENIUS-USDT.jsonl.gz` |
| GENIUS-USDT | open_interest_usd | 2026-09-19T12:15:00.000Z | 2026-12-18T12:00:00.000Z | 8613 | 0 | 0 | 0 | `GENIUS-USDT.jsonl.gz` |
| GENIUS-USDT | liquidations_long_short | 2026-09-19T12:15:00.000Z | 2026-12-18T12:00:00.000Z | 8640 | 0 | 0 | 0 | `GENIUS-USDT.jsonl.gz` |
| GENIUS-USDT | funding_rate_oi_weighted | 2026-09-19T12:15:00.000Z | 2026-12-18T12:00:00.000Z | 8640 | 0 | 0 | 0 | `GENIUS-USDT.jsonl.gz` |
| GENSYN-USDT | price_ohlc_bingx | нет данных | нет данных | 0 | 0 | 0 | 9 | `GENSYN-USDT.jsonl.gz` |
| GENSYN-USDT | futures_taker_buy_sell | 2026-09-19T12:15:00.000Z | 2026-12-18T12:00:00.000Z | 8640 | 0 | 0 | 0 | `GENSYN-USDT.jsonl.gz` |
| GENSYN-USDT | spot_taker_buy_sell | 2026-09-19T12:15:00.000Z | 2026-12-18T12:00:00.000Z | 8640 | 0 | 0 | 0 | `GENSYN-USDT.jsonl.gz` |
| GENSYN-USDT | open_interest_usd | 2026-09-19T12:15:00.000Z | 2026-12-18T12:00:00.000Z | 8612 | 0 | 0 | 0 | `GENSYN-USDT.jsonl.gz` |
| GENSYN-USDT | liquidations_long_short | 2026-09-19T12:15:00.000Z | 2026-12-18T12:00:00.000Z | 8640 | 0 | 0 | 0 | `GENSYN-USDT.jsonl.gz` |
| GENSYN-USDT | funding_rate_oi_weighted | 2026-09-19T12:15:00.000Z | 2026-12-18T12:00:00.000Z | 8640 | 0 | 0 | 0 | `GENSYN-USDT.jsonl.gz` |
| GIGGLE-USDT | price_ohlc_bingx | 2026-09-18T00:00:00.000Z | 2026-12-18T12:00:00.000Z | 8785 | 0 | 0 | 0 | `GIGGLE-USDT.jsonl.gz` |
| GIGGLE-USDT | futures_taker_buy_sell | 2026-09-19T12:15:00.000Z | 2026-12-18T12:00:00.000Z | 8640 | 0 | 0 | 0 | `GIGGLE-USDT.jsonl.gz` |
| GIGGLE-USDT | spot_taker_buy_sell | 2026-09-19T12:15:00.000Z | 2026-12-18T12:00:00.000Z | 8640 | 0 | 0 | 0 | `GIGGLE-USDT.jsonl.gz` |
| GIGGLE-USDT | open_interest_usd | 2026-09-19T12:15:00.000Z | 2026-12-18T12:00:00.000Z | 8617 | 0 | 0 | 0 | `GIGGLE-USDT.jsonl.gz` |
| GIGGLE-USDT | liquidations_long_short | 2026-09-19T12:15:00.000Z | 2026-12-18T12:00:00.000Z | 8640 | 0 | 0 | 0 | `GIGGLE-USDT.jsonl.gz` |
| GIGGLE-USDT | funding_rate_oi_weighted | 2026-09-19T12:15:00.000Z | 2026-12-18T12:00:00.000Z | 8640 | 0 | 0 | 0 | `GIGGLE-USDT.jsonl.gz` |
| GLM-USDT | price_ohlc_bingx | 2026-09-18T00:00:00.000Z | 2026-12-18T12:00:00.000Z | 8785 | 0 | 0 | 0 | `GLM-USDT.jsonl.gz` |
| GLM-USDT | futures_taker_buy_sell | 2026-09-19T12:15:00.000Z | 2026-12-18T12:00:00.000Z | 8640 | 0 | 0 | 0 | `GLM-USDT.jsonl.gz` |
| GLM-USDT | spot_taker_buy_sell | 2026-09-19T12:15:00.000Z | 2026-12-18T12:00:00.000Z | 8640 | 0 | 0 | 0 | `GLM-USDT.jsonl.gz` |
| GLM-USDT | open_interest_usd | 2026-09-19T12:15:00.000Z | 2026-12-18T12:00:00.000Z | 8615 | 0 | 0 | 0 | `GLM-USDT.jsonl.gz` |
| GLM-USDT | liquidations_long_short | 2026-09-19T12:15:00.000Z | 2026-12-18T12:00:00.000Z | 8640 | 0 | 0 | 0 | `GLM-USDT.jsonl.gz` |
| GLM-USDT | funding_rate_oi_weighted | 2026-09-19T12:15:00.000Z | 2026-12-18T12:00:00.000Z | 8640 | 0 | 0 | 0 | `GLM-USDT.jsonl.gz` |
| GMT-USDT | price_ohlc_bingx | 2026-09-18T00:00:00.000Z | 2026-12-18T12:00:00.000Z | 8785 | 0 | 0 | 0 | `GMT-USDT.jsonl.gz` |
| GMT-USDT | futures_taker_buy_sell | 2026-09-19T12:15:00.000Z | 2026-12-18T12:00:00.000Z | 8640 | 0 | 0 | 0 | `GMT-USDT.jsonl.gz` |
| GMT-USDT | spot_taker_buy_sell | 2026-09-19T12:15:00.000Z | 2026-12-18T12:00:00.000Z | 8640 | 0 | 0 | 0 | `GMT-USDT.jsonl.gz` |
| GMT-USDT | open_interest_usd | 2026-09-19T12:15:00.000Z | 2026-12-18T12:00:00.000Z | 8619 | 0 | 0 | 0 | `GMT-USDT.jsonl.gz` |
| GMT-USDT | liquidations_long_short | 2026-09-19T12:15:00.000Z | 2026-12-18T12:00:00.000Z | 8640 | 0 | 0 | 0 | `GMT-USDT.jsonl.gz` |
| GMT-USDT | funding_rate_oi_weighted | 2026-09-19T12:15:00.000Z | 2026-12-18T12:00:00.000Z | 8640 | 0 | 0 | 0 | `GMT-USDT.jsonl.gz` |
| GMX-USDT | price_ohlc_bingx | 2026-09-18T00:00:00.000Z | 2026-12-18T12:00:00.000Z | 8785 | 0 | 0 | 0 | `GMX-USDT.jsonl.gz` |
| GMX-USDT | futures_taker_buy_sell | 2026-09-19T12:15:00.000Z | 2026-12-18T12:00:00.000Z | 8640 | 0 | 0 | 0 | `GMX-USDT.jsonl.gz` |
| GMX-USDT | spot_taker_buy_sell | 2026-09-19T12:15:00.000Z | 2026-12-18T12:00:00.000Z | 8640 | 0 | 0 | 0 | `GMX-USDT.jsonl.gz` |
| GMX-USDT | open_interest_usd | 2026-09-19T12:15:00.000Z | 2026-12-18T12:00:00.000Z | 8615 | 0 | 0 | 0 | `GMX-USDT.jsonl.gz` |
| GMX-USDT | liquidations_long_short | 2026-09-19T12:15:00.000Z | 2026-12-18T12:00:00.000Z | 8640 | 0 | 0 | 0 | `GMX-USDT.jsonl.gz` |
| GMX-USDT | funding_rate_oi_weighted | 2026-09-19T12:15:00.000Z | 2026-12-18T12:00:00.000Z | 8640 | 0 | 0 | 0 | `GMX-USDT.jsonl.gz` |
| GOAT-USDT | price_ohlc_bingx | 2026-09-18T00:00:00.000Z | 2026-12-18T12:00:00.000Z | 8785 | 0 | 0 | 0 | `GOAT-USDT.jsonl.gz` |
| GOAT-USDT | futures_taker_buy_sell | 2026-09-19T12:15:00.000Z | 2026-12-18T12:00:00.000Z | 8640 | 0 | 0 | 0 | `GOAT-USDT.jsonl.gz` |
| GOAT-USDT | spot_taker_buy_sell | 2026-09-19T12:15:00.000Z | 2026-12-18T12:00:00.000Z | 8640 | 0 | 0 | 0 | `GOAT-USDT.jsonl.gz` |
| GOAT-USDT | open_interest_usd | 2026-09-19T12:15:00.000Z | 2026-12-18T12:00:00.000Z | 8619 | 0 | 0 | 0 | `GOAT-USDT.jsonl.gz` |
| GOAT-USDT | liquidations_long_short | 2026-09-19T12:15:00.000Z | 2026-12-18T12:00:00.000Z | 8640 | 0 | 0 | 0 | `GOAT-USDT.jsonl.gz` |
| GOAT-USDT | funding_rate_oi_weighted | 2026-09-19T12:15:00.000Z | 2026-12-18T12:00:00.000Z | 8640 | 0 | 0 | 0 | `GOAT-USDT.jsonl.gz` |
| GPS-USDT | price_ohlc_bingx | 2026-09-18T00:00:00.000Z | 2026-12-18T12:00:00.000Z | 8785 | 0 | 0 | 0 | `GPS-USDT.jsonl.gz` |
| GPS-USDT | futures_taker_buy_sell | 2026-09-19T12:15:00.000Z | 2026-12-18T12:00:00.000Z | 8640 | 0 | 0 | 0 | `GPS-USDT.jsonl.gz` |
| GPS-USDT | spot_taker_buy_sell | 2026-09-19T12:15:00.000Z | 2026-12-18T12:00:00.000Z | 8640 | 0 | 0 | 0 | `GPS-USDT.jsonl.gz` |
| GPS-USDT | open_interest_usd | 2026-09-19T12:15:00.000Z | 2026-12-18T12:00:00.000Z | 8617 | 0 | 0 | 0 | `GPS-USDT.jsonl.gz` |
| GPS-USDT | liquidations_long_short | 2026-09-19T12:15:00.000Z | 2026-12-18T12:00:00.000Z | 8640 | 0 | 0 | 0 | `GPS-USDT.jsonl.gz` |
| GPS-USDT | funding_rate_oi_weighted | 2026-09-19T12:15:00.000Z | 2026-12-18T12:00:00.000Z | 8640 | 0 | 0 | 0 | `GPS-USDT.jsonl.gz` |
| GRAMTON-USDT | price_ohlc_bingx | нет данных | нет данных | 0 | 0 | 0 | 9 | `GRAMTON-USDT.jsonl.gz` |
| GRAMTON-USDT | futures_taker_buy_sell | 2026-09-19T12:15:00.000Z | 2026-12-18T12:00:00.000Z | 8640 | 0 | 0 | 0 | `GRAMTON-USDT.jsonl.gz` |
| GRAMTON-USDT | spot_taker_buy_sell | нет данных | нет данных | 0 | 9 | 0 | 0 | `GRAMTON-USDT.jsonl.gz` |
| GRAMTON-USDT | open_interest_usd | нет данных | нет данных | 0 | 9 | 0 | 0 | `GRAMTON-USDT.jsonl.gz` |
| GRAMTON-USDT | liquidations_long_short | нет данных | нет данных | 0 | 9 | 0 | 0 | `GRAMTON-USDT.jsonl.gz` |
| GRAMTON-USDT | funding_rate_oi_weighted | нет данных | нет данных | 0 | 9 | 0 | 0 | `GRAMTON-USDT.jsonl.gz` |
| GRASS-USDT | price_ohlc_bingx | 2026-09-18T00:00:00.000Z | 2026-12-18T12:00:00.000Z | 8785 | 0 | 0 | 0 | `GRASS-USDT.jsonl.gz` |
| GRASS-USDT | futures_taker_buy_sell | 2026-09-19T12:15:00.000Z | 2026-12-18T12:00:00.000Z | 8640 | 0 | 0 | 0 | `GRASS-USDT.jsonl.gz` |
| GRASS-USDT | spot_taker_buy_sell | 2026-09-19T12:15:00.000Z | 2026-12-18T12:00:00.000Z | 8640 | 0 | 0 | 0 | `GRASS-USDT.jsonl.gz` |
| GRASS-USDT | open_interest_usd | 2026-09-19T12:15:00.000Z | 2026-12-18T12:00:00.000Z | 8618 | 0 | 0 | 0 | `GRASS-USDT.jsonl.gz` |
| GRASS-USDT | liquidations_long_short | 2026-09-19T12:15:00.000Z | 2026-12-18T12:00:00.000Z | 8640 | 0 | 0 | 0 | `GRASS-USDT.jsonl.gz` |
| GRASS-USDT | funding_rate_oi_weighted | 2026-09-19T12:15:00.000Z | 2026-12-18T12:00:00.000Z | 8640 | 0 | 0 | 0 | `GRASS-USDT.jsonl.gz` |
| GRIFFAIN-USDT | price_ohlc_bingx | 2026-09-18T00:00:00.000Z | 2026-12-18T12:00:00.000Z | 8785 | 0 | 0 | 0 | `GRIFFAIN-USDT.jsonl.gz` |
| GRIFFAIN-USDT | futures_taker_buy_sell | 2026-09-19T12:15:00.000Z | 2026-12-18T12:00:00.000Z | 8640 | 0 | 0 | 0 | `GRIFFAIN-USDT.jsonl.gz` |
| GRIFFAIN-USDT | spot_taker_buy_sell | 2026-09-19T12:15:00.000Z | 2026-12-18T12:00:00.000Z | 8640 | 0 | 0 | 0 | `GRIFFAIN-USDT.jsonl.gz` |
| GRIFFAIN-USDT | open_interest_usd | 2026-09-19T12:15:00.000Z | 2026-12-18T12:00:00.000Z | 8617 | 0 | 0 | 0 | `GRIFFAIN-USDT.jsonl.gz` |
| GRIFFAIN-USDT | liquidations_long_short | 2026-09-19T12:15:00.000Z | 2026-12-18T12:00:00.000Z | 8640 | 0 | 0 | 0 | `GRIFFAIN-USDT.jsonl.gz` |
| GRIFFAIN-USDT | funding_rate_oi_weighted | 2026-09-19T12:15:00.000Z | 2026-12-18T12:00:00.000Z | 8640 | 0 | 0 | 0 | `GRIFFAIN-USDT.jsonl.gz` |
| GRT-USDT | price_ohlc_bingx | 2026-09-18T00:00:00.000Z | 2026-12-18T12:00:00.000Z | 8785 | 0 | 0 | 0 | `GRT-USDT.jsonl.gz` |
| GRT-USDT | futures_taker_buy_sell | 2026-09-19T12:15:00.000Z | 2026-12-18T12:00:00.000Z | 8640 | 0 | 0 | 0 | `GRT-USDT.jsonl.gz` |
| GRT-USDT | spot_taker_buy_sell | 2026-09-19T12:15:00.000Z | 2026-12-18T12:15:00.000Z | 8641 | 0 | 0 | 0 | `GRT-USDT.jsonl.gz` |
| GRT-USDT | open_interest_usd | 2026-09-19T12:30:00.000Z | 2026-12-18T12:15:00.000Z | 8617 | 0 | 0 | 0 | `GRT-USDT.jsonl.gz` |
| GRT-USDT | liquidations_long_short | 2026-09-19T12:30:00.000Z | 2026-12-18T12:15:00.000Z | 8640 | 0 | 0 | 0 | `GRT-USDT.jsonl.gz` |
| GRT-USDT | funding_rate_oi_weighted | 2026-09-19T12:30:00.000Z | 2026-12-18T12:15:00.000Z | 8640 | 0 | 0 | 0 | `GRT-USDT.jsonl.gz` |
| GRVT-USDT | price_ohlc_bingx | 2026-09-18T00:00:00.000Z | 2026-12-18T12:15:00.000Z | 8786 | 0 | 0 | 0 | `GRVT-USDT.jsonl.gz` |
| GRVT-USDT | futures_taker_buy_sell | 2026-09-19T12:30:00.000Z | 2026-12-18T12:15:00.000Z | 8640 | 0 | 0 | 0 | `GRVT-USDT.jsonl.gz` |
| GRVT-USDT | spot_taker_buy_sell | 2026-09-19T12:30:00.000Z | 2026-12-18T12:15:00.000Z | 8640 | 0 | 0 | 0 | `GRVT-USDT.jsonl.gz` |
| GRVT-USDT | open_interest_usd | 2026-09-19T12:30:00.000Z | 2026-12-18T12:15:00.000Z | 8617 | 0 | 0 | 0 | `GRVT-USDT.jsonl.gz` |
| GRVT-USDT | liquidations_long_short | 2026-09-19T12:30:00.000Z | 2026-12-18T12:15:00.000Z | 8640 | 0 | 0 | 0 | `GRVT-USDT.jsonl.gz` |
| GRVT-USDT | funding_rate_oi_weighted | 2026-09-19T12:30:00.000Z | 2026-12-18T12:15:00.000Z | 8640 | 0 | 0 | 0 | `GRVT-USDT.jsonl.gz` |
| GTA6-USDT | price_ohlc_bingx | 2026-12-14T23:45:00.000Z | 2026-12-18T12:15:00.000Z | 339 | 8 | 0 | 0 | `GTA6-USDT.jsonl.gz` |
| GTA6-USDT | futures_taker_buy_sell | 2026-09-19T12:30:00.000Z | 2026-12-18T12:15:00.000Z | 8640 | 0 | 0 | 0 | `GTA6-USDT.jsonl.gz` |
| GTA6-USDT | spot_taker_buy_sell | нет данных | нет данных | 0 | 9 | 0 | 0 | `GTA6-USDT.jsonl.gz` |
| GTA6-USDT | open_interest_usd | 2026-10-29T05:30:00.000Z | 2026-12-18T12:15:00.000Z | 4807 | 3 | 0 | 0 | `GTA6-USDT.jsonl.gz` |
| GTA6-USDT | liquidations_long_short | нет данных | нет данных | 0 | 9 | 0 | 0 | `GTA6-USDT.jsonl.gz` |
| GTA6-USDT | funding_rate_oi_weighted | 2026-10-29T05:30:00.000Z | 2026-12-18T12:15:00.000Z | 4828 | 3 | 0 | 0 | `GTA6-USDT.jsonl.gz` |
| GTC-USDT | price_ohlc_bingx | 2026-10-08T19:45:00.000Z | 2026-12-18T12:15:00.000Z | 6787 | 1 | 0 | 0 | `GTC-USDT.jsonl.gz` |
| GTC-USDT | futures_taker_buy_sell | 2026-09-19T12:30:00.000Z | 2026-12-18T12:15:00.000Z | 8640 | 0 | 0 | 0 | `GTC-USDT.jsonl.gz` |
| GTC-USDT | spot_taker_buy_sell | 2026-09-19T12:30:00.000Z | 2026-12-18T12:15:00.000Z | 8640 | 0 | 0 | 0 | `GTC-USDT.jsonl.gz` |
| GTC-USDT | open_interest_usd | 2026-09-19T12:30:00.000Z | 2026-12-18T12:15:00.000Z | 8586 | 0 | 0 | 0 | `GTC-USDT.jsonl.gz` |
| GTC-USDT | liquidations_long_short | 2026-09-19T12:30:00.000Z | 2026-12-18T12:15:00.000Z | 8640 | 0 | 0 | 0 | `GTC-USDT.jsonl.gz` |
| GTC-USDT | funding_rate_oi_weighted | 2026-09-19T12:30:00.000Z | 2026-12-18T12:15:00.000Z | 8640 | 0 | 0 | 0 | `GTC-USDT.jsonl.gz` |
| GUN-USDT | price_ohlc_bingx | 2026-09-18T00:00:00.000Z | 2026-12-18T12:15:00.000Z | 8786 | 0 | 0 | 0 | `GUN-USDT.jsonl.gz` |
| GUN-USDT | futures_taker_buy_sell | 2026-09-19T12:30:00.000Z | 2026-12-18T12:15:00.000Z | 8640 | 0 | 0 | 0 | `GUN-USDT.jsonl.gz` |
| GUN-USDT | spot_taker_buy_sell | 2026-09-19T12:30:00.000Z | 2026-12-18T12:15:00.000Z | 8640 | 0 | 0 | 0 | `GUN-USDT.jsonl.gz` |
| GUN-USDT | open_interest_usd | 2026-09-19T12:30:00.000Z | 2026-12-18T12:15:00.000Z | 8597 | 0 | 0 | 0 | `GUN-USDT.jsonl.gz` |
| GUN-USDT | liquidations_long_short | 2026-09-19T12:30:00.000Z | 2026-12-18T12:15:00.000Z | 8640 | 0 | 0 | 0 | `GUN-USDT.jsonl.gz` |
| GUN-USDT | funding_rate_oi_weighted | 2026-09-19T12:30:00.000Z | 2026-12-18T12:15:00.000Z | 8640 | 0 | 0 | 0 | `GUN-USDT.jsonl.gz` |
| GWEI-USDT | price_ohlc_bingx | 2026-09-18T00:00:00.000Z | 2026-12-18T12:15:00.000Z | 8786 | 0 | 0 | 0 | `GWEI-USDT.jsonl.gz` |
| GWEI-USDT | futures_taker_buy_sell | 2026-09-19T12:30:00.000Z | 2026-12-18T12:15:00.000Z | 8640 | 0 | 0 | 0 | `GWEI-USDT.jsonl.gz` |
| GWEI-USDT | spot_taker_buy_sell | 2026-09-19T12:30:00.000Z | 2026-12-18T12:15:00.000Z | 8640 | 0 | 0 | 0 | `GWEI-USDT.jsonl.gz` |
| GWEI-USDT | open_interest_usd | 2026-09-19T12:30:00.000Z | 2026-12-18T12:15:00.000Z | 8616 | 0 | 0 | 0 | `GWEI-USDT.jsonl.gz` |
| GWEI-USDT | liquidations_long_short | 2026-09-19T12:30:00.000Z | 2026-12-18T12:15:00.000Z | 8640 | 0 | 0 | 0 | `GWEI-USDT.jsonl.gz` |
| GWEI-USDT | funding_rate_oi_weighted | 2026-09-19T12:30:00.000Z | 2026-12-18T12:15:00.000Z | 8640 | 0 | 0 | 0 | `GWEI-USDT.jsonl.gz` |
| H-USDT | price_ohlc_bingx | 2026-09-18T00:00:00.000Z | 2026-12-18T12:15:00.000Z | 8786 | 0 | 0 | 0 | `H-USDT.jsonl.gz` |
| H-USDT | futures_taker_buy_sell | 2026-09-19T12:30:00.000Z | 2026-12-18T12:15:00.000Z | 8640 | 0 | 0 | 0 | `H-USDT.jsonl.gz` |
| H-USDT | spot_taker_buy_sell | 2026-09-19T12:30:00.000Z | 2026-12-18T12:15:00.000Z | 8640 | 0 | 0 | 0 | `H-USDT.jsonl.gz` |
| H-USDT | open_interest_usd | 2026-09-19T12:30:00.000Z | 2026-12-18T12:15:00.000Z | 8619 | 0 | 0 | 0 | `H-USDT.jsonl.gz` |
| H-USDT | liquidations_long_short | 2026-09-19T12:30:00.000Z | 2026-12-18T12:15:00.000Z | 8640 | 0 | 0 | 0 | `H-USDT.jsonl.gz` |
| H-USDT | funding_rate_oi_weighted | 2026-09-19T12:30:00.000Z | 2026-12-18T12:15:00.000Z | 8640 | 0 | 0 | 0 | `H-USDT.jsonl.gz` |
| HAEDAL-USDT | price_ohlc_bingx | 2026-09-18T00:00:00.000Z | 2026-12-18T12:15:00.000Z | 8786 | 0 | 0 | 0 | `HAEDAL-USDT.jsonl.gz` |
| HAEDAL-USDT | futures_taker_buy_sell | 2026-09-19T12:30:00.000Z | 2026-12-18T12:15:00.000Z | 8640 | 0 | 0 | 0 | `HAEDAL-USDT.jsonl.gz` |
| HAEDAL-USDT | spot_taker_buy_sell | 2026-09-19T12:30:00.000Z | 2026-12-18T12:15:00.000Z | 8640 | 0 | 0 | 0 | `HAEDAL-USDT.jsonl.gz` |
| HAEDAL-USDT | open_interest_usd | 2026-09-19T12:30:00.000Z | 2026-12-18T12:15:00.000Z | 8607 | 0 | 0 | 0 | `HAEDAL-USDT.jsonl.gz` |
| HAEDAL-USDT | liquidations_long_short | 2026-09-19T12:30:00.000Z | 2026-12-18T12:15:00.000Z | 8640 | 0 | 0 | 0 | `HAEDAL-USDT.jsonl.gz` |
| HAEDAL-USDT | funding_rate_oi_weighted | 2026-09-19T12:30:00.000Z | 2026-12-18T12:15:00.000Z | 8640 | 0 | 0 | 0 | `HAEDAL-USDT.jsonl.gz` |
| HAJIMI-USDT | price_ohlc_bingx | нет данных | нет данных | 0 | 0 | 0 | 9 | `HAJIMI-USDT.jsonl.gz` |
| HAJIMI-USDT | futures_taker_buy_sell | 2026-09-19T12:30:00.000Z | 2026-12-18T12:15:00.000Z | 8640 | 0 | 0 | 0 | `HAJIMI-USDT.jsonl.gz` |
| HAJIMI-USDT | spot_taker_buy_sell | нет данных | нет данных | 0 | 9 | 0 | 0 | `HAJIMI-USDT.jsonl.gz` |
| HAJIMI-USDT | open_interest_usd | 2026-09-19T12:30:00.000Z | 2026-12-18T12:15:00.000Z | 8617 | 0 | 0 | 0 | `HAJIMI-USDT.jsonl.gz` |
| HAJIMI-USDT | liquidations_long_short | 2026-09-19T12:30:00.000Z | 2026-12-18T12:15:00.000Z | 8640 | 0 | 0 | 0 | `HAJIMI-USDT.jsonl.gz` |
| HAJIMI-USDT | funding_rate_oi_weighted | 2026-09-19T12:30:00.000Z | 2026-12-18T12:15:00.000Z | 8640 | 0 | 0 | 0 | `HAJIMI-USDT.jsonl.gz` |
| HANA-USDT | price_ohlc_bingx | 2026-09-18T00:00:00.000Z | 2026-12-18T12:15:00.000Z | 8786 | 0 | 0 | 0 | `HANA-USDT.jsonl.gz` |
| HANA-USDT | futures_taker_buy_sell | 2026-09-19T12:30:00.000Z | 2026-12-18T12:15:00.000Z | 8640 | 0 | 0 | 0 | `HANA-USDT.jsonl.gz` |
| HANA-USDT | spot_taker_buy_sell | 2026-09-19T12:30:00.000Z | 2026-12-18T12:15:00.000Z | 8640 | 0 | 0 | 0 | `HANA-USDT.jsonl.gz` |
| HANA-USDT | open_interest_usd | 2026-09-19T12:30:00.000Z | 2026-12-18T12:15:00.000Z | 8618 | 0 | 0 | 0 | `HANA-USDT.jsonl.gz` |
| HANA-USDT | liquidations_long_short | 2026-09-19T12:30:00.000Z | 2026-12-18T12:15:00.000Z | 8640 | 0 | 0 | 0 | `HANA-USDT.jsonl.gz` |
| HANA-USDT | funding_rate_oi_weighted | 2026-09-19T12:30:00.000Z | 2026-12-18T12:15:00.000Z | 8640 | 0 | 0 | 0 | `HANA-USDT.jsonl.gz` |
| HBAR-USDT | price_ohlc_bingx | 2026-09-18T00:00:00.000Z | 2026-12-18T12:15:00.000Z | 8786 | 0 | 0 | 0 | `HBAR-USDT.jsonl.gz` |
| HBAR-USDT | futures_taker_buy_sell | 2026-09-19T12:30:00.000Z | 2026-12-18T12:15:00.000Z | 8640 | 0 | 0 | 0 | `HBAR-USDT.jsonl.gz` |
| HBAR-USDT | spot_taker_buy_sell | 2026-09-19T12:30:00.000Z | 2026-12-18T12:15:00.000Z | 8640 | 0 | 0 | 0 | `HBAR-USDT.jsonl.gz` |
| HBAR-USDT | open_interest_usd | 2026-09-19T12:30:00.000Z | 2026-12-18T12:15:00.000Z | 8619 | 0 | 0 | 0 | `HBAR-USDT.jsonl.gz` |
| HBAR-USDT | liquidations_long_short | 2026-09-19T12:30:00.000Z | 2026-12-18T12:15:00.000Z | 8640 | 0 | 0 | 0 | `HBAR-USDT.jsonl.gz` |
| HBAR-USDT | funding_rate_oi_weighted | 2026-09-19T12:30:00.000Z | 2026-12-18T12:15:00.000Z | 8640 | 0 | 0 | 0 | `HBAR-USDT.jsonl.gz` |
| HEMI-USDT | price_ohlc_bingx | 2026-09-18T00:00:00.000Z | 2026-12-18T12:15:00.000Z | 8786 | 0 | 0 | 0 | `HEMI-USDT.jsonl.gz` |
| HEMI-USDT | futures_taker_buy_sell | 2026-09-19T12:30:00.000Z | 2026-12-18T12:15:00.000Z | 8640 | 0 | 0 | 0 | `HEMI-USDT.jsonl.gz` |
| HEMI-USDT | spot_taker_buy_sell | 2026-09-19T12:30:00.000Z | 2026-12-18T12:15:00.000Z | 8640 | 0 | 0 | 0 | `HEMI-USDT.jsonl.gz` |
| HEMI-USDT | open_interest_usd | 2026-09-19T12:30:00.000Z | 2026-12-18T12:15:00.000Z | 8617 | 0 | 0 | 0 | `HEMI-USDT.jsonl.gz` |
| HEMI-USDT | liquidations_long_short | 2026-09-19T12:30:00.000Z | 2026-12-18T12:15:00.000Z | 8640 | 0 | 0 | 0 | `HEMI-USDT.jsonl.gz` |
| HEMI-USDT | funding_rate_oi_weighted | 2026-09-19T12:30:00.000Z | 2026-12-18T12:15:00.000Z | 8640 | 0 | 0 | 0 | `HEMI-USDT.jsonl.gz` |
| HIVE-USDT | price_ohlc_bingx | 2026-09-18T00:00:00.000Z | 2026-12-18T12:15:00.000Z | 8786 | 0 | 0 | 0 | `HIVE-USDT.jsonl.gz` |
| HIVE-USDT | futures_taker_buy_sell | 2026-09-19T12:30:00.000Z | 2026-12-18T12:15:00.000Z | 8640 | 0 | 0 | 0 | `HIVE-USDT.jsonl.gz` |
| HIVE-USDT | spot_taker_buy_sell | 2026-09-19T12:30:00.000Z | 2026-12-18T12:15:00.000Z | 8640 | 0 | 0 | 0 | `HIVE-USDT.jsonl.gz` |
| HIVE-USDT | open_interest_usd | 2026-09-19T12:30:00.000Z | 2026-12-18T12:15:00.000Z | 8610 | 0 | 0 | 0 | `HIVE-USDT.jsonl.gz` |
| HIVE-USDT | liquidations_long_short | 2026-09-19T12:30:00.000Z | 2026-12-18T12:15:00.000Z | 8640 | 0 | 0 | 0 | `HIVE-USDT.jsonl.gz` |
| HIVE-USDT | funding_rate_oi_weighted | 2026-09-19T12:30:00.000Z | 2026-12-18T12:15:00.000Z | 8640 | 0 | 0 | 0 | `HIVE-USDT.jsonl.gz` |
| HMSTR-USDT | price_ohlc_bingx | 2026-09-18T00:00:00.000Z | 2026-12-18T12:15:00.000Z | 8786 | 0 | 0 | 0 | `HMSTR-USDT.jsonl.gz` |
| HMSTR-USDT | futures_taker_buy_sell | 2026-09-19T12:30:00.000Z | 2026-12-18T12:15:00.000Z | 8640 | 0 | 0 | 0 | `HMSTR-USDT.jsonl.gz` |
| HMSTR-USDT | spot_taker_buy_sell | 2026-09-19T12:30:00.000Z | 2026-12-18T12:15:00.000Z | 8640 | 0 | 0 | 0 | `HMSTR-USDT.jsonl.gz` |
| HMSTR-USDT | open_interest_usd | 2026-09-19T12:30:00.000Z | 2026-12-18T12:15:00.000Z | 8619 | 0 | 0 | 0 | `HMSTR-USDT.jsonl.gz` |
| HMSTR-USDT | liquidations_long_short | 2026-09-19T12:30:00.000Z | 2026-12-18T12:15:00.000Z | 8640 | 0 | 0 | 0 | `HMSTR-USDT.jsonl.gz` |
| HMSTR-USDT | funding_rate_oi_weighted | 2026-09-19T12:30:00.000Z | 2026-12-18T12:15:00.000Z | 8640 | 0 | 0 | 0 | `HMSTR-USDT.jsonl.gz` |
| HOLO-USDT | price_ohlc_bingx | 2026-09-18T00:00:00.000Z | 2026-12-18T12:15:00.000Z | 8786 | 0 | 0 | 0 | `HOLO-USDT.jsonl.gz` |
| HOLO-USDT | futures_taker_buy_sell | 2026-09-19T12:30:00.000Z | 2026-12-18T12:15:00.000Z | 8640 | 0 | 0 | 0 | `HOLO-USDT.jsonl.gz` |
| HOLO-USDT | spot_taker_buy_sell | 2026-09-19T12:30:00.000Z | 2026-12-18T12:15:00.000Z | 8640 | 0 | 0 | 0 | `HOLO-USDT.jsonl.gz` |
| HOLO-USDT | open_interest_usd | 2026-09-19T12:30:00.000Z | 2026-12-18T12:15:00.000Z | 8600 | 0 | 0 | 0 | `HOLO-USDT.jsonl.gz` |
| HOLO-USDT | liquidations_long_short | 2026-09-19T12:30:00.000Z | 2026-12-18T12:15:00.000Z | 8640 | 0 | 0 | 0 | `HOLO-USDT.jsonl.gz` |
| HOLO-USDT | funding_rate_oi_weighted | 2026-09-19T12:30:00.000Z | 2026-12-18T12:15:00.000Z | 8640 | 0 | 0 | 0 | `HOLO-USDT.jsonl.gz` |
| HOME-USDT | price_ohlc_bingx | 2026-09-18T00:00:00.000Z | 2026-12-18T12:15:00.000Z | 8786 | 0 | 0 | 0 | `HOME-USDT.jsonl.gz` |
| HOME-USDT | futures_taker_buy_sell | 2026-09-19T12:30:00.000Z | 2026-12-18T12:15:00.000Z | 8640 | 0 | 0 | 0 | `HOME-USDT.jsonl.gz` |
| HOME-USDT | spot_taker_buy_sell | 2026-09-19T12:30:00.000Z | 2026-12-18T12:15:00.000Z | 8640 | 0 | 0 | 0 | `HOME-USDT.jsonl.gz` |
| HOME-USDT | open_interest_usd | 2026-09-19T12:30:00.000Z | 2026-12-18T12:15:00.000Z | 8603 | 0 | 0 | 0 | `HOME-USDT.jsonl.gz` |
| HOME-USDT | liquidations_long_short | 2026-09-19T12:30:00.000Z | 2026-12-18T12:15:00.000Z | 8640 | 0 | 0 | 0 | `HOME-USDT.jsonl.gz` |
| HOME-USDT | funding_rate_oi_weighted | 2026-09-19T12:30:00.000Z | 2026-12-18T12:15:00.000Z | 8640 | 0 | 0 | 0 | `HOME-USDT.jsonl.gz` |
| HOT-USDT | price_ohlc_bingx | 2026-11-05T20:30:00.000Z | 2026-12-18T12:15:00.000Z | 4096 | 4 | 0 | 0 | `HOT-USDT.jsonl.gz` |
| HOT-USDT | futures_taker_buy_sell | 2026-09-19T12:30:00.000Z | 2026-12-18T12:15:00.000Z | 8640 | 0 | 0 | 0 | `HOT-USDT.jsonl.gz` |
| HOT-USDT | spot_taker_buy_sell | 2026-09-19T12:30:00.000Z | 2026-12-18T12:15:00.000Z | 8640 | 0 | 0 | 0 | `HOT-USDT.jsonl.gz` |
| HOT-USDT | open_interest_usd | 2026-09-19T12:30:00.000Z | 2026-12-18T12:15:00.000Z | 8598 | 0 | 0 | 0 | `HOT-USDT.jsonl.gz` |
| HOT-USDT | liquidations_long_short | 2026-09-19T12:30:00.000Z | 2026-12-18T12:15:00.000Z | 8640 | 0 | 0 | 0 | `HOT-USDT.jsonl.gz` |
| HOT-USDT | funding_rate_oi_weighted | 2026-09-19T12:30:00.000Z | 2026-12-18T12:15:00.000Z | 8640 | 0 | 0 | 0 | `HOT-USDT.jsonl.gz` |
| HUMA-USDT | price_ohlc_bingx | 2026-09-18T00:00:00.000Z | 2026-12-18T12:15:00.000Z | 8786 | 0 | 0 | 0 | `HUMA-USDT.jsonl.gz` |
| HUMA-USDT | futures_taker_buy_sell | 2026-09-19T12:30:00.000Z | 2026-12-18T12:15:00.000Z | 8640 | 0 | 0 | 0 | `HUMA-USDT.jsonl.gz` |
| HUMA-USDT | spot_taker_buy_sell | 2026-09-19T12:30:00.000Z | 2026-12-18T12:15:00.000Z | 8640 | 0 | 0 | 0 | `HUMA-USDT.jsonl.gz` |
| HUMA-USDT | open_interest_usd | 2026-09-19T12:30:00.000Z | 2026-12-18T12:15:00.000Z | 8598 | 0 | 0 | 0 | `HUMA-USDT.jsonl.gz` |
| HUMA-USDT | liquidations_long_short | 2026-09-19T12:30:00.000Z | 2026-12-18T12:15:00.000Z | 8640 | 0 | 0 | 0 | `HUMA-USDT.jsonl.gz` |
| HUMA-USDT | funding_rate_oi_weighted | 2026-09-19T12:30:00.000Z | 2026-12-18T12:15:00.000Z | 8640 | 0 | 0 | 0 | `HUMA-USDT.jsonl.gz` |
| HYPE-USDT | price_ohlc_bingx | 2026-09-18T00:00:00.000Z | 2026-12-18T12:15:00.000Z | 8786 | 0 | 0 | 0 | `HYPE-USDT.jsonl.gz` |
| HYPE-USDT | futures_taker_buy_sell | 2026-09-19T12:30:00.000Z | 2026-12-18T12:15:00.000Z | 8640 | 0 | 0 | 0 | `HYPE-USDT.jsonl.gz` |
| HYPE-USDT | spot_taker_buy_sell | 2026-09-19T12:30:00.000Z | 2026-12-18T12:15:00.000Z | 8640 | 0 | 0 | 0 | `HYPE-USDT.jsonl.gz` |
| HYPE-USDT | open_interest_usd | 2026-09-19T12:30:00.000Z | 2026-12-18T12:15:00.000Z | 8619 | 0 | 0 | 0 | `HYPE-USDT.jsonl.gz` |
| HYPE-USDT | liquidations_long_short | 2026-09-19T12:30:00.000Z | 2026-12-18T12:15:00.000Z | 8640 | 0 | 0 | 0 | `HYPE-USDT.jsonl.gz` |
| HYPE-USDT | funding_rate_oi_weighted | 2026-09-19T12:30:00.000Z | 2026-12-18T12:15:00.000Z | 8640 | 0 | 0 | 0 | `HYPE-USDT.jsonl.gz` |
| HYPERLANE-USDT | price_ohlc_bingx | 2026-09-18T00:00:00.000Z | 2026-12-18T12:15:00.000Z | 8786 | 0 | 0 | 0 | `HYPERLANE-USDT.jsonl.gz` |
| HYPERLANE-USDT | futures_taker_buy_sell | 2026-09-19T12:30:00.000Z | 2026-12-18T12:15:00.000Z | 8640 | 0 | 0 | 0 | `HYPERLANE-USDT.jsonl.gz` |
| HYPERLANE-USDT | spot_taker_buy_sell | нет данных | нет данных | 0 | 9 | 0 | 0 | `HYPERLANE-USDT.jsonl.gz` |
| HYPERLANE-USDT | open_interest_usd | 2026-09-19T12:30:00.000Z | 2026-12-18T12:15:00.000Z | 8617 | 0 | 0 | 0 | `HYPERLANE-USDT.jsonl.gz` |
| HYPERLANE-USDT | liquidations_long_short | нет данных | нет данных | 0 | 9 | 0 | 0 | `HYPERLANE-USDT.jsonl.gz` |
| HYPERLANE-USDT | funding_rate_oi_weighted | 2026-09-19T12:30:00.000Z | 2026-12-18T12:15:00.000Z | 8640 | 0 | 0 | 0 | `HYPERLANE-USDT.jsonl.gz` |
| ICEBERG-USDT | price_ohlc_bingx | нет данных | нет данных | 0 | 0 | 0 | 9 | `ICEBERG-USDT.jsonl.gz` |
| ICEBERG-USDT | futures_taker_buy_sell | 2026-09-19T12:30:00.000Z | 2026-12-18T12:15:00.000Z | 8640 | 0 | 0 | 0 | `ICEBERG-USDT.jsonl.gz` |
| ICEBERG-USDT | spot_taker_buy_sell | нет данных | нет данных | 0 | 9 | 0 | 0 | `ICEBERG-USDT.jsonl.gz` |
| ICEBERG-USDT | open_interest_usd | нет данных | нет данных | 0 | 9 | 0 | 0 | `ICEBERG-USDT.jsonl.gz` |
| ICEBERG-USDT | liquidations_long_short | нет данных | нет данных | 0 | 9 | 0 | 0 | `ICEBERG-USDT.jsonl.gz` |
| ICEBERG-USDT | funding_rate_oi_weighted | нет данных | нет данных | 0 | 9 | 0 | 0 | `ICEBERG-USDT.jsonl.gz` |
| ICNT-USDT | price_ohlc_bingx | 2026-09-18T00:00:00.000Z | 2026-12-18T12:15:00.000Z | 8786 | 0 | 0 | 0 | `ICNT-USDT.jsonl.gz` |
| ICNT-USDT | futures_taker_buy_sell | 2026-09-19T12:30:00.000Z | 2026-12-18T12:15:00.000Z | 8640 | 0 | 0 | 0 | `ICNT-USDT.jsonl.gz` |
| ICNT-USDT | spot_taker_buy_sell | 2026-09-19T12:30:00.000Z | 2026-12-18T12:15:00.000Z | 8640 | 0 | 0 | 0 | `ICNT-USDT.jsonl.gz` |
| ICNT-USDT | open_interest_usd | 2026-09-19T12:30:00.000Z | 2026-12-18T12:15:00.000Z | 8617 | 0 | 0 | 0 | `ICNT-USDT.jsonl.gz` |
| ICNT-USDT | liquidations_long_short | 2026-09-19T12:30:00.000Z | 2026-12-18T12:15:00.000Z | 8640 | 0 | 0 | 0 | `ICNT-USDT.jsonl.gz` |
| ICNT-USDT | funding_rate_oi_weighted | 2026-09-19T12:30:00.000Z | 2026-12-18T12:15:00.000Z | 8640 | 0 | 0 | 0 | `ICNT-USDT.jsonl.gz` |
| ICP-USDT | price_ohlc_bingx | 2026-09-18T00:00:00.000Z | 2026-12-18T12:15:00.000Z | 8786 | 0 | 0 | 0 | `ICP-USDT.jsonl.gz` |
| ICP-USDT | futures_taker_buy_sell | 2026-09-19T12:30:00.000Z | 2026-12-18T12:15:00.000Z | 8640 | 0 | 0 | 0 | `ICP-USDT.jsonl.gz` |
| ICP-USDT | spot_taker_buy_sell | 2026-09-19T12:30:00.000Z | 2026-12-18T12:15:00.000Z | 8640 | 0 | 0 | 0 | `ICP-USDT.jsonl.gz` |
| ICP-USDT | open_interest_usd | 2026-09-19T12:30:00.000Z | 2026-12-18T12:15:00.000Z | 8619 | 0 | 0 | 0 | `ICP-USDT.jsonl.gz` |
| ICP-USDT | liquidations_long_short | 2026-09-19T12:30:00.000Z | 2026-12-18T12:15:00.000Z | 8640 | 0 | 0 | 0 | `ICP-USDT.jsonl.gz` |
| ICP-USDT | funding_rate_oi_weighted | 2026-09-19T12:30:00.000Z | 2026-12-18T12:15:00.000Z | 8640 | 0 | 0 | 0 | `ICP-USDT.jsonl.gz` |
| ID-USDT | price_ohlc_bingx | 2026-09-18T00:00:00.000Z | 2026-12-18T12:15:00.000Z | 8786 | 0 | 0 | 0 | `ID-USDT.jsonl.gz` |
| ID-USDT | futures_taker_buy_sell | 2026-09-19T12:30:00.000Z | 2026-12-18T12:15:00.000Z | 8640 | 0 | 0 | 0 | `ID-USDT.jsonl.gz` |
| ID-USDT | spot_taker_buy_sell | 2026-09-19T12:30:00.000Z | 2026-12-18T12:15:00.000Z | 8640 | 0 | 0 | 0 | `ID-USDT.jsonl.gz` |
| ID-USDT | open_interest_usd | 2026-09-19T12:30:00.000Z | 2026-12-18T12:15:00.000Z | 8612 | 0 | 0 | 0 | `ID-USDT.jsonl.gz` |
| ID-USDT | liquidations_long_short | 2026-09-19T12:30:00.000Z | 2026-12-18T12:15:00.000Z | 8640 | 0 | 0 | 0 | `ID-USDT.jsonl.gz` |
| ID-USDT | funding_rate_oi_weighted | 2026-09-19T12:30:00.000Z | 2026-12-18T12:15:00.000Z | 8640 | 0 | 0 | 0 | `ID-USDT.jsonl.gz` |
| IDOL-USDT | price_ohlc_bingx | 2026-09-18T00:00:00.000Z | 2026-12-18T12:15:00.000Z | 8786 | 0 | 0 | 0 | `IDOL-USDT.jsonl.gz` |
| IDOL-USDT | futures_taker_buy_sell | 2026-09-19T12:30:00.000Z | 2026-12-18T12:15:00.000Z | 8640 | 0 | 0 | 0 | `IDOL-USDT.jsonl.gz` |
| IDOL-USDT | spot_taker_buy_sell | 2026-09-19T12:30:00.000Z | 2026-12-18T12:15:00.000Z | 8640 | 0 | 0 | 0 | `IDOL-USDT.jsonl.gz` |
| IDOL-USDT | open_interest_usd | 2026-09-19T12:30:00.000Z | 2026-12-18T12:15:00.000Z | 8619 | 0 | 0 | 0 | `IDOL-USDT.jsonl.gz` |
| IDOL-USDT | liquidations_long_short | 2026-09-19T12:30:00.000Z | 2026-12-18T12:15:00.000Z | 8640 | 0 | 0 | 0 | `IDOL-USDT.jsonl.gz` |
| IDOL-USDT | funding_rate_oi_weighted | 2026-09-19T12:30:00.000Z | 2026-12-18T12:15:00.000Z | 8640 | 0 | 0 | 0 | `IDOL-USDT.jsonl.gz` |
| ILV-USDT | price_ohlc_bingx | 2026-09-18T00:00:00.000Z | 2026-12-18T12:15:00.000Z | 8786 | 0 | 0 | 0 | `ILV-USDT.jsonl.gz` |
| ILV-USDT | futures_taker_buy_sell | 2026-09-19T12:30:00.000Z | 2026-12-18T12:15:00.000Z | 8640 | 0 | 0 | 0 | `ILV-USDT.jsonl.gz` |
| ILV-USDT | spot_taker_buy_sell | 2026-09-19T12:30:00.000Z | 2026-12-18T12:15:00.000Z | 8640 | 0 | 0 | 0 | `ILV-USDT.jsonl.gz` |
| ILV-USDT | open_interest_usd | 2026-09-19T12:30:00.000Z | 2026-12-18T12:15:00.000Z | 8619 | 0 | 0 | 0 | `ILV-USDT.jsonl.gz` |
| ILV-USDT | liquidations_long_short | 2026-09-19T12:30:00.000Z | 2026-12-18T12:15:00.000Z | 8640 | 0 | 0 | 0 | `ILV-USDT.jsonl.gz` |
| ILV-USDT | funding_rate_oi_weighted | 2026-09-19T12:30:00.000Z | 2026-12-18T12:15:00.000Z | 8640 | 0 | 0 | 0 | `ILV-USDT.jsonl.gz` |
| IMX-USDT | price_ohlc_bingx | 2026-09-18T00:00:00.000Z | 2026-12-18T12:15:00.000Z | 8786 | 0 | 0 | 0 | `IMX-USDT.jsonl.gz` |
| IMX-USDT | futures_taker_buy_sell | 2026-09-19T12:30:00.000Z | 2026-12-18T12:15:00.000Z | 8640 | 0 | 0 | 0 | `IMX-USDT.jsonl.gz` |
| IMX-USDT | spot_taker_buy_sell | 2026-09-19T12:30:00.000Z | 2026-12-18T12:15:00.000Z | 8640 | 0 | 0 | 0 | `IMX-USDT.jsonl.gz` |
| IMX-USDT | open_interest_usd | 2026-09-19T12:30:00.000Z | 2026-12-18T12:15:00.000Z | 8617 | 0 | 0 | 0 | `IMX-USDT.jsonl.gz` |
| IMX-USDT | liquidations_long_short | 2026-09-19T12:30:00.000Z | 2026-12-18T12:15:00.000Z | 8640 | 0 | 0 | 0 | `IMX-USDT.jsonl.gz` |
| IMX-USDT | funding_rate_oi_weighted | 2026-09-19T12:30:00.000Z | 2026-12-18T12:15:00.000Z | 8640 | 0 | 0 | 0 | `IMX-USDT.jsonl.gz` |
| IN-USDT | price_ohlc_bingx | 2026-09-18T00:00:00.000Z | 2026-12-18T12:15:00.000Z | 8786 | 0 | 0 | 0 | `IN-USDT.jsonl.gz` |
| IN-USDT | futures_taker_buy_sell | 2026-09-19T12:30:00.000Z | 2026-12-18T12:15:00.000Z | 8640 | 0 | 0 | 0 | `IN-USDT.jsonl.gz` |
| IN-USDT | spot_taker_buy_sell | 2026-09-19T12:30:00.000Z | 2026-12-18T12:15:00.000Z | 8640 | 0 | 0 | 0 | `IN-USDT.jsonl.gz` |
| IN-USDT | open_interest_usd | 2026-09-19T12:30:00.000Z | 2026-12-18T12:15:00.000Z | 8605 | 0 | 0 | 0 | `IN-USDT.jsonl.gz` |
| IN-USDT | liquidations_long_short | 2026-09-19T12:30:00.000Z | 2026-12-18T12:15:00.000Z | 8640 | 0 | 0 | 0 | `IN-USDT.jsonl.gz` |
| IN-USDT | funding_rate_oi_weighted | 2026-09-19T12:30:00.000Z | 2026-12-18T12:15:00.000Z | 8640 | 0 | 0 | 0 | `IN-USDT.jsonl.gz` |
| INIT-USDT | price_ohlc_bingx | 2026-09-18T00:00:00.000Z | 2026-12-18T12:15:00.000Z | 8786 | 0 | 0 | 0 | `INIT-USDT.jsonl.gz` |
| INIT-USDT | futures_taker_buy_sell | 2026-09-19T12:30:00.000Z | 2026-12-18T12:15:00.000Z | 8640 | 0 | 0 | 0 | `INIT-USDT.jsonl.gz` |
| INIT-USDT | spot_taker_buy_sell | 2026-09-19T12:30:00.000Z | 2026-12-18T12:15:00.000Z | 8640 | 0 | 0 | 0 | `INIT-USDT.jsonl.gz` |
| INIT-USDT | open_interest_usd | 2026-09-19T12:30:00.000Z | 2026-12-18T12:15:00.000Z | 8619 | 0 | 0 | 0 | `INIT-USDT.jsonl.gz` |
| INIT-USDT | liquidations_long_short | 2026-09-19T12:30:00.000Z | 2026-12-18T12:15:00.000Z | 8640 | 0 | 0 | 0 | `INIT-USDT.jsonl.gz` |
| INIT-USDT | funding_rate_oi_weighted | 2026-09-19T12:30:00.000Z | 2026-12-18T12:15:00.000Z | 8640 | 0 | 0 | 0 | `INIT-USDT.jsonl.gz` |
| INJ-USDT | price_ohlc_bingx | 2026-09-18T00:00:00.000Z | 2026-12-18T12:30:00.000Z | 8787 | 0 | 0 | 0 | `INJ-USDT.jsonl.gz` |
| INJ-USDT | futures_taker_buy_sell | 2026-09-19T12:45:00.000Z | 2026-12-18T12:30:00.000Z | 8640 | 0 | 0 | 0 | `INJ-USDT.jsonl.gz` |
| INJ-USDT | spot_taker_buy_sell | 2026-09-19T12:45:00.000Z | 2026-12-18T12:30:00.000Z | 8640 | 0 | 0 | 0 | `INJ-USDT.jsonl.gz` |
| INJ-USDT | open_interest_usd | 2026-09-19T12:45:00.000Z | 2026-12-18T12:30:00.000Z | 8619 | 0 | 0 | 0 | `INJ-USDT.jsonl.gz` |
| INJ-USDT | liquidations_long_short | 2026-09-19T12:45:00.000Z | 2026-12-18T12:30:00.000Z | 8640 | 0 | 0 | 0 | `INJ-USDT.jsonl.gz` |
| INJ-USDT | funding_rate_oi_weighted | 2026-09-19T12:45:00.000Z | 2026-12-18T12:30:00.000Z | 8640 | 0 | 0 | 0 | `INJ-USDT.jsonl.gz` |
| INX-USDT | price_ohlc_bingx | 2026-09-18T00:00:00.000Z | 2026-12-18T12:30:00.000Z | 8787 | 0 | 0 | 0 | `INX-USDT.jsonl.gz` |
| INX-USDT | futures_taker_buy_sell | 2026-09-19T12:45:00.000Z | 2026-12-18T12:30:00.000Z | 8640 | 0 | 0 | 0 | `INX-USDT.jsonl.gz` |
| INX-USDT | spot_taker_buy_sell | 2026-09-19T12:45:00.000Z | 2026-12-18T12:30:00.000Z | 8640 | 0 | 0 | 0 | `INX-USDT.jsonl.gz` |
| INX-USDT | open_interest_usd | 2026-09-19T12:45:00.000Z | 2026-12-18T12:30:00.000Z | 8617 | 0 | 0 | 0 | `INX-USDT.jsonl.gz` |
| INX-USDT | liquidations_long_short | 2026-09-19T12:45:00.000Z | 2026-12-18T12:30:00.000Z | 8640 | 0 | 0 | 0 | `INX-USDT.jsonl.gz` |
| INX-USDT | funding_rate_oi_weighted | 2026-09-19T12:45:00.000Z | 2026-12-18T12:30:00.000Z | 8640 | 0 | 0 | 1 | `INX-USDT.jsonl.gz` |
| IO-USDT | price_ohlc_bingx | 2026-09-18T00:00:00.000Z | 2026-12-18T12:30:00.000Z | 8787 | 0 | 0 | 0 | `IO-USDT.jsonl.gz` |
| IO-USDT | futures_taker_buy_sell | 2026-09-19T12:45:00.000Z | 2026-12-18T12:30:00.000Z | 8640 | 0 | 0 | 0 | `IO-USDT.jsonl.gz` |
| IO-USDT | spot_taker_buy_sell | 2026-09-19T12:45:00.000Z | 2026-12-18T12:30:00.000Z | 8640 | 0 | 0 | 0 | `IO-USDT.jsonl.gz` |
| IO-USDT | open_interest_usd | 2026-09-19T12:45:00.000Z | 2026-12-18T12:30:00.000Z | 8615 | 0 | 0 | 0 | `IO-USDT.jsonl.gz` |
| IO-USDT | liquidations_long_short | 2026-09-19T12:45:00.000Z | 2026-12-18T12:30:00.000Z | 8640 | 0 | 0 | 0 | `IO-USDT.jsonl.gz` |
| IO-USDT | funding_rate_oi_weighted | 2026-09-19T12:45:00.000Z | 2026-12-18T12:30:00.000Z | 8640 | 0 | 0 | 0 | `IO-USDT.jsonl.gz` |
| IOST-USDT | price_ohlc_bingx | 2026-09-18T00:00:00.000Z | 2026-12-18T12:45:00.000Z | 8788 | 0 | 0 | 0 | `IOST-USDT.jsonl.gz` |
| IOST-USDT | futures_taker_buy_sell | 2026-09-19T13:00:00.000Z | 2026-12-18T12:45:00.000Z | 8640 | 0 | 0 | 0 | `IOST-USDT.jsonl.gz` |
| IOST-USDT | spot_taker_buy_sell | 2026-09-19T13:00:00.000Z | 2026-12-18T12:45:00.000Z | 8640 | 0 | 0 | 0 | `IOST-USDT.jsonl.gz` |
| IOST-USDT | open_interest_usd | 2026-09-19T13:00:00.000Z | 2026-12-18T12:45:00.000Z | 8614 | 0 | 0 | 0 | `IOST-USDT.jsonl.gz` |
| IOST-USDT | liquidations_long_short | 2026-09-19T13:00:00.000Z | 2026-12-18T12:45:00.000Z | 8640 | 0 | 0 | 0 | `IOST-USDT.jsonl.gz` |
| IOST-USDT | funding_rate_oi_weighted | 2026-09-19T13:00:00.000Z | 2026-12-18T12:45:00.000Z | 8640 | 0 | 0 | 0 | `IOST-USDT.jsonl.gz` |
| IOTA-USDT | price_ohlc_bingx | 2026-09-18T00:00:00.000Z | 2026-12-18T12:45:00.000Z | 8788 | 0 | 0 | 0 | `IOTA-USDT.jsonl.gz` |
| IOTA-USDT | futures_taker_buy_sell | 2026-09-19T13:00:00.000Z | 2026-12-18T12:45:00.000Z | 8640 | 0 | 0 | 0 | `IOTA-USDT.jsonl.gz` |
| IOTA-USDT | spot_taker_buy_sell | 2026-09-19T13:00:00.000Z | 2026-12-18T12:45:00.000Z | 8640 | 0 | 0 | 0 | `IOTA-USDT.jsonl.gz` |
| IOTA-USDT | open_interest_usd | 2026-09-19T13:00:00.000Z | 2026-12-18T12:45:00.000Z | 8617 | 0 | 0 | 0 | `IOTA-USDT.jsonl.gz` |
| IOTA-USDT | liquidations_long_short | 2026-09-19T13:00:00.000Z | 2026-12-18T12:45:00.000Z | 8640 | 0 | 0 | 0 | `IOTA-USDT.jsonl.gz` |
| IOTA-USDT | funding_rate_oi_weighted | 2026-09-19T13:00:00.000Z | 2026-12-18T12:45:00.000Z | 8640 | 0 | 0 | 0 | `IOTA-USDT.jsonl.gz` |
| IOTX-USDT | price_ohlc_bingx | 2026-09-18T00:00:00.000Z | 2026-12-18T13:00:00.000Z | 8789 | 0 | 0 | 0 | `IOTX-USDT.jsonl.gz` |
| IOTX-USDT | futures_taker_buy_sell | 2026-09-19T13:15:00.000Z | 2026-12-18T13:00:00.000Z | 8640 | 0 | 0 | 0 | `IOTX-USDT.jsonl.gz` |
| IOTX-USDT | spot_taker_buy_sell | 2026-09-19T13:15:00.000Z | 2026-12-18T13:00:00.000Z | 8640 | 0 | 0 | 0 | `IOTX-USDT.jsonl.gz` |
| IOTX-USDT | open_interest_usd | 2026-09-19T13:15:00.000Z | 2026-12-18T13:00:00.000Z | 8617 | 0 | 0 | 0 | `IOTX-USDT.jsonl.gz` |
| IOTX-USDT | liquidations_long_short | 2026-09-19T13:15:00.000Z | 2026-12-18T13:00:00.000Z | 8640 | 0 | 0 | 0 | `IOTX-USDT.jsonl.gz` |
| IOTX-USDT | funding_rate_oi_weighted | 2026-09-19T13:15:00.000Z | 2026-12-18T13:00:00.000Z | 8640 | 0 | 0 | 0 | `IOTX-USDT.jsonl.gz` |
| IRYS-USDT | price_ohlc_bingx | 2026-09-18T00:00:00.000Z | 2026-12-18T13:00:00.000Z | 8789 | 0 | 0 | 1 | `IRYS-USDT.jsonl.gz` |
| IRYS-USDT | futures_taker_buy_sell | 2026-09-19T13:15:00.000Z | 2026-12-18T13:00:00.000Z | 8640 | 0 | 0 | 0 | `IRYS-USDT.jsonl.gz` |
| IRYS-USDT | spot_taker_buy_sell | 2026-09-19T13:15:00.000Z | 2026-12-18T13:00:00.000Z | 8640 | 0 | 0 | 0 | `IRYS-USDT.jsonl.gz` |
| IRYS-USDT | open_interest_usd | 2026-09-19T13:15:00.000Z | 2026-12-18T13:00:00.000Z | 8587 | 0 | 0 | 0 | `IRYS-USDT.jsonl.gz` |
| IRYS-USDT | liquidations_long_short | 2026-09-19T13:15:00.000Z | 2026-12-18T13:00:00.000Z | 8640 | 0 | 0 | 0 | `IRYS-USDT.jsonl.gz` |
| IRYS-USDT | funding_rate_oi_weighted | 2026-09-19T13:15:00.000Z | 2026-12-18T13:00:00.000Z | 8640 | 0 | 0 | 0 | `IRYS-USDT.jsonl.gz` |
| JASMY-USDT | price_ohlc_bingx | 2026-09-18T00:00:00.000Z | 2026-12-18T13:00:00.000Z | 8789 | 0 | 0 | 1 | `JASMY-USDT.jsonl.gz` |
| JASMY-USDT | futures_taker_buy_sell | 2026-09-19T13:15:00.000Z | 2026-12-18T13:00:00.000Z | 8640 | 0 | 0 | 1 | `JASMY-USDT.jsonl.gz` |
| JASMY-USDT | spot_taker_buy_sell | 2026-09-19T13:15:00.000Z | 2026-12-18T13:00:00.000Z | 8640 | 0 | 0 | 1 | `JASMY-USDT.jsonl.gz` |
| JASMY-USDT | open_interest_usd | 2026-09-19T13:15:00.000Z | 2026-12-18T13:00:00.000Z | 8617 | 0 | 0 | 0 | `JASMY-USDT.jsonl.gz` |
| JASMY-USDT | liquidations_long_short | 2026-09-19T13:15:00.000Z | 2026-12-18T13:00:00.000Z | 8640 | 0 | 0 | 0 | `JASMY-USDT.jsonl.gz` |
| JASMY-USDT | funding_rate_oi_weighted | 2026-09-19T13:15:00.000Z | 2026-12-18T13:00:00.000Z | 8640 | 0 | 0 | 0 | `JASMY-USDT.jsonl.gz` |
| JCT-USDT | price_ohlc_bingx | 2026-09-18T00:00:00.000Z | 2026-12-18T13:00:00.000Z | 8789 | 0 | 0 | 0 | `JCT-USDT.jsonl.gz` |
| JCT-USDT | futures_taker_buy_sell | 2026-09-19T13:15:00.000Z | 2026-12-18T13:00:00.000Z | 8640 | 0 | 0 | 0 | `JCT-USDT.jsonl.gz` |
| JCT-USDT | spot_taker_buy_sell | 2026-09-19T13:15:00.000Z | 2026-12-18T13:00:00.000Z | 8640 | 0 | 0 | 0 | `JCT-USDT.jsonl.gz` |
| JCT-USDT | open_interest_usd | 2026-09-19T13:15:00.000Z | 2026-12-18T13:00:00.000Z | 8618 | 0 | 0 | 0 | `JCT-USDT.jsonl.gz` |
| JCT-USDT | liquidations_long_short | 2026-09-19T13:15:00.000Z | 2026-12-18T13:00:00.000Z | 8640 | 0 | 0 | 0 | `JCT-USDT.jsonl.gz` |
| JCT-USDT | funding_rate_oi_weighted | 2026-09-19T13:15:00.000Z | 2026-12-18T13:00:00.000Z | 8640 | 0 | 0 | 0 | `JCT-USDT.jsonl.gz` |
| JOE-USDT | price_ohlc_bingx | 2026-12-14T17:00:00.000Z | 2026-12-18T13:00:00.000Z | 369 | 8 | 0 | 0 | `JOE-USDT.jsonl.gz` |
| JOE-USDT | futures_taker_buy_sell | 2026-09-19T13:15:00.000Z | 2026-12-18T13:00:00.000Z | 8640 | 0 | 0 | 0 | `JOE-USDT.jsonl.gz` |
| JOE-USDT | spot_taker_buy_sell | 2026-09-19T13:15:00.000Z | 2026-12-18T13:00:00.000Z | 8640 | 0 | 0 | 0 | `JOE-USDT.jsonl.gz` |
| JOE-USDT | open_interest_usd | 2026-09-19T13:15:00.000Z | 2026-12-18T13:00:00.000Z | 8586 | 0 | 0 | 0 | `JOE-USDT.jsonl.gz` |
| JOE-USDT | liquidations_long_short | 2026-09-19T13:15:00.000Z | 2026-12-18T13:00:00.000Z | 8640 | 0 | 0 | 0 | `JOE-USDT.jsonl.gz` |
| JOE-USDT | funding_rate_oi_weighted | 2026-09-19T13:15:00.000Z | 2026-12-18T13:00:00.000Z | 8640 | 0 | 0 | 0 | `JOE-USDT.jsonl.gz` |
| JST-USDT | price_ohlc_bingx | 2026-09-18T00:00:00.000Z | 2026-12-18T13:00:00.000Z | 8789 | 0 | 0 | 0 | `JST-USDT.jsonl.gz` |
| JST-USDT | futures_taker_buy_sell | 2026-09-19T13:15:00.000Z | 2026-12-18T13:00:00.000Z | 8640 | 0 | 0 | 0 | `JST-USDT.jsonl.gz` |
| JST-USDT | spot_taker_buy_sell | 2026-09-19T13:15:00.000Z | 2026-12-18T13:00:00.000Z | 8640 | 0 | 0 | 0 | `JST-USDT.jsonl.gz` |
| JST-USDT | open_interest_usd | 2026-09-19T13:15:00.000Z | 2026-12-18T13:00:00.000Z | 8610 | 0 | 0 | 0 | `JST-USDT.jsonl.gz` |
| JST-USDT | liquidations_long_short | 2026-09-19T13:15:00.000Z | 2026-12-18T13:00:00.000Z | 8640 | 0 | 0 | 0 | `JST-USDT.jsonl.gz` |
| JST-USDT | funding_rate_oi_weighted | 2026-09-19T13:15:00.000Z | 2026-12-18T13:00:00.000Z | 8640 | 0 | 0 | 0 | `JST-USDT.jsonl.gz` |
| JTO-USDT | price_ohlc_bingx | 2026-09-18T00:00:00.000Z | 2026-12-18T13:00:00.000Z | 8789 | 0 | 0 | 0 | `JTO-USDT.jsonl.gz` |
| JTO-USDT | futures_taker_buy_sell | 2026-09-19T13:15:00.000Z | 2026-12-18T13:00:00.000Z | 8640 | 0 | 0 | 0 | `JTO-USDT.jsonl.gz` |
| JTO-USDT | spot_taker_buy_sell | 2026-09-19T13:15:00.000Z | 2026-12-18T13:00:00.000Z | 8640 | 0 | 0 | 0 | `JTO-USDT.jsonl.gz` |
| JTO-USDT | open_interest_usd | 2026-09-19T13:15:00.000Z | 2026-12-18T13:00:00.000Z | 8619 | 0 | 0 | 0 | `JTO-USDT.jsonl.gz` |
| JTO-USDT | liquidations_long_short | 2026-09-19T13:15:00.000Z | 2026-12-18T13:00:00.000Z | 8640 | 0 | 0 | 0 | `JTO-USDT.jsonl.gz` |
| JTO-USDT | funding_rate_oi_weighted | 2026-09-19T13:15:00.000Z | 2026-12-18T13:00:00.000Z | 8640 | 0 | 0 | 0 | `JTO-USDT.jsonl.gz` |
| JUP-USDT | price_ohlc_bingx | 2026-09-18T00:00:00.000Z | 2026-12-18T13:00:00.000Z | 8789 | 0 | 0 | 0 | `JUP-USDT.jsonl.gz` |
| JUP-USDT | futures_taker_buy_sell | 2026-09-19T13:15:00.000Z | 2026-12-18T13:00:00.000Z | 8640 | 0 | 0 | 0 | `JUP-USDT.jsonl.gz` |
| JUP-USDT | spot_taker_buy_sell | 2026-09-19T13:15:00.000Z | 2026-12-18T13:00:00.000Z | 8640 | 0 | 0 | 0 | `JUP-USDT.jsonl.gz` |
| JUP-USDT | open_interest_usd | 2026-09-19T13:15:00.000Z | 2026-12-18T13:00:00.000Z | 8619 | 0 | 0 | 0 | `JUP-USDT.jsonl.gz` |
| JUP-USDT | liquidations_long_short | 2026-09-19T13:15:00.000Z | 2026-12-18T13:00:00.000Z | 8640 | 0 | 0 | 0 | `JUP-USDT.jsonl.gz` |
| JUP-USDT | funding_rate_oi_weighted | 2026-09-19T13:15:00.000Z | 2026-12-18T13:00:00.000Z | 8640 | 0 | 0 | 0 | `JUP-USDT.jsonl.gz` |
| KAIA-USDT | price_ohlc_bingx | 2026-09-18T00:00:00.000Z | 2026-12-18T13:00:00.000Z | 8789 | 0 | 0 | 0 | `KAIA-USDT.jsonl.gz` |
| KAIA-USDT | futures_taker_buy_sell | 2026-09-19T13:15:00.000Z | 2026-12-18T13:00:00.000Z | 8640 | 0 | 0 | 0 | `KAIA-USDT.jsonl.gz` |
| KAIA-USDT | spot_taker_buy_sell | 2026-09-19T13:15:00.000Z | 2026-12-18T13:00:00.000Z | 8640 | 0 | 0 | 0 | `KAIA-USDT.jsonl.gz` |
| KAIA-USDT | open_interest_usd | 2026-09-19T13:15:00.000Z | 2026-12-18T13:00:00.000Z | 8607 | 0 | 0 | 0 | `KAIA-USDT.jsonl.gz` |
| KAIA-USDT | liquidations_long_short | 2026-09-19T13:15:00.000Z | 2026-12-18T13:00:00.000Z | 8640 | 0 | 0 | 0 | `KAIA-USDT.jsonl.gz` |
| KAIA-USDT | funding_rate_oi_weighted | 2026-09-19T13:15:00.000Z | 2026-12-18T13:00:00.000Z | 8640 | 0 | 0 | 0 | `KAIA-USDT.jsonl.gz` |
| KAITO-USDT | price_ohlc_bingx | 2026-09-18T00:00:00.000Z | 2026-12-18T13:00:00.000Z | 8789 | 0 | 0 | 0 | `KAITO-USDT.jsonl.gz` |
| KAITO-USDT | futures_taker_buy_sell | 2026-09-19T13:15:00.000Z | 2026-12-18T13:00:00.000Z | 8640 | 0 | 0 | 0 | `KAITO-USDT.jsonl.gz` |
| KAITO-USDT | spot_taker_buy_sell | 2026-09-19T13:15:00.000Z | 2026-12-18T13:00:00.000Z | 8640 | 0 | 0 | 0 | `KAITO-USDT.jsonl.gz` |
| KAITO-USDT | open_interest_usd | 2026-09-19T13:15:00.000Z | 2026-12-18T13:00:00.000Z | 8619 | 0 | 0 | 0 | `KAITO-USDT.jsonl.gz` |
| KAITO-USDT | liquidations_long_short | 2026-09-19T13:15:00.000Z | 2026-12-18T13:00:00.000Z | 8640 | 0 | 0 | 0 | `KAITO-USDT.jsonl.gz` |
| KAITO-USDT | funding_rate_oi_weighted | 2026-09-19T13:15:00.000Z | 2026-12-18T13:00:00.000Z | 8640 | 0 | 0 | 0 | `KAITO-USDT.jsonl.gz` |
| KAS-USDT | price_ohlc_bingx | 2026-09-18T00:00:00.000Z | 2026-12-18T13:00:00.000Z | 8789 | 0 | 0 | 0 | `KAS-USDT.jsonl.gz` |
| KAS-USDT | futures_taker_buy_sell | 2026-09-19T13:15:00.000Z | 2026-12-18T13:00:00.000Z | 8640 | 0 | 0 | 0 | `KAS-USDT.jsonl.gz` |
| KAS-USDT | spot_taker_buy_sell | 2026-09-19T13:15:00.000Z | 2026-12-18T13:00:00.000Z | 8640 | 0 | 0 | 0 | `KAS-USDT.jsonl.gz` |
| KAS-USDT | open_interest_usd | 2026-09-19T13:15:00.000Z | 2026-12-18T13:00:00.000Z | 8619 | 0 | 0 | 0 | `KAS-USDT.jsonl.gz` |
| KAS-USDT | liquidations_long_short | 2026-09-19T13:15:00.000Z | 2026-12-18T13:00:00.000Z | 8640 | 0 | 0 | 0 | `KAS-USDT.jsonl.gz` |
| KAS-USDT | funding_rate_oi_weighted | 2026-09-19T13:15:00.000Z | 2026-12-18T13:00:00.000Z | 8640 | 0 | 0 | 0 | `KAS-USDT.jsonl.gz` |
| KAT-USDT | price_ohlc_bingx | 2026-09-18T00:00:00.000Z | 2026-12-18T13:00:00.000Z | 8789 | 0 | 0 | 0 | `KAT-USDT.jsonl.gz` |
| KAT-USDT | futures_taker_buy_sell | 2026-09-19T13:15:00.000Z | 2026-12-18T13:00:00.000Z | 8640 | 0 | 0 | 0 | `KAT-USDT.jsonl.gz` |
| KAT-USDT | spot_taker_buy_sell | 2026-09-19T13:15:00.000Z | 2026-12-18T13:00:00.000Z | 8640 | 0 | 0 | 0 | `KAT-USDT.jsonl.gz` |
| KAT-USDT | open_interest_usd | 2026-09-19T13:15:00.000Z | 2026-12-18T13:00:00.000Z | 8607 | 0 | 0 | 0 | `KAT-USDT.jsonl.gz` |
| KAT-USDT | liquidations_long_short | 2026-09-19T13:15:00.000Z | 2026-12-18T13:00:00.000Z | 8640 | 0 | 0 | 0 | `KAT-USDT.jsonl.gz` |
| KAT-USDT | funding_rate_oi_weighted | 2026-09-19T13:15:00.000Z | 2026-12-18T13:00:00.000Z | 8640 | 0 | 0 | 0 | `KAT-USDT.jsonl.gz` |
| KAVA-USDT | price_ohlc_bingx | 2026-09-18T00:00:00.000Z | 2026-12-18T13:00:00.000Z | 8789 | 0 | 0 | 0 | `KAVA-USDT.jsonl.gz` |
| KAVA-USDT | futures_taker_buy_sell | 2026-09-19T13:15:00.000Z | 2026-12-18T13:00:00.000Z | 8640 | 0 | 0 | 0 | `KAVA-USDT.jsonl.gz` |
| KAVA-USDT | spot_taker_buy_sell | 2026-09-19T13:15:00.000Z | 2026-12-18T13:00:00.000Z | 8640 | 0 | 0 | 0 | `KAVA-USDT.jsonl.gz` |
| KAVA-USDT | open_interest_usd | 2026-09-19T13:15:00.000Z | 2026-12-18T13:00:00.000Z | 8617 | 0 | 0 | 0 | `KAVA-USDT.jsonl.gz` |
| KAVA-USDT | liquidations_long_short | 2026-09-19T13:15:00.000Z | 2026-12-18T13:00:00.000Z | 8640 | 0 | 0 | 0 | `KAVA-USDT.jsonl.gz` |
| KAVA-USDT | funding_rate_oi_weighted | 2026-09-19T13:15:00.000Z | 2026-12-18T13:00:00.000Z | 8640 | 0 | 0 | 0 | `KAVA-USDT.jsonl.gz` |
| KERNEL-USDT | price_ohlc_bingx | 2026-09-18T00:00:00.000Z | 2026-12-18T13:00:00.000Z | 8789 | 0 | 0 | 0 | `KERNEL-USDT.jsonl.gz` |
| KERNEL-USDT | futures_taker_buy_sell | 2026-09-19T13:15:00.000Z | 2026-12-18T13:00:00.000Z | 8640 | 0 | 0 | 0 | `KERNEL-USDT.jsonl.gz` |
| KERNEL-USDT | spot_taker_buy_sell | 2026-09-19T13:15:00.000Z | 2026-12-18T13:00:00.000Z | 8640 | 0 | 0 | 0 | `KERNEL-USDT.jsonl.gz` |
| KERNEL-USDT | open_interest_usd | 2026-09-19T13:15:00.000Z | 2026-12-18T13:00:00.000Z | 8547 | 0 | 0 | 0 | `KERNEL-USDT.jsonl.gz` |
| KERNEL-USDT | liquidations_long_short | 2026-09-19T13:15:00.000Z | 2026-12-18T13:00:00.000Z | 8640 | 0 | 0 | 0 | `KERNEL-USDT.jsonl.gz` |
| KERNEL-USDT | funding_rate_oi_weighted | 2026-09-19T13:15:00.000Z | 2026-12-18T13:00:00.000Z | 8640 | 0 | 0 | 0 | `KERNEL-USDT.jsonl.gz` |
| KGEN-USDT | price_ohlc_bingx | 2026-09-18T00:00:00.000Z | 2026-12-18T13:00:00.000Z | 8789 | 0 | 0 | 0 | `KGEN-USDT.jsonl.gz` |
| KGEN-USDT | futures_taker_buy_sell | 2026-09-19T13:15:00.000Z | 2026-12-18T13:00:00.000Z | 8640 | 0 | 0 | 0 | `KGEN-USDT.jsonl.gz` |
| KGEN-USDT | spot_taker_buy_sell | 2026-09-19T13:15:00.000Z | 2026-12-18T13:00:00.000Z | 8640 | 0 | 0 | 0 | `KGEN-USDT.jsonl.gz` |
| KGEN-USDT | open_interest_usd | 2026-09-19T13:15:00.000Z | 2026-12-18T13:00:00.000Z | 8615 | 0 | 0 | 0 | `KGEN-USDT.jsonl.gz` |
| KGEN-USDT | liquidations_long_short | 2026-09-19T13:15:00.000Z | 2026-12-18T13:00:00.000Z | 8640 | 0 | 0 | 0 | `KGEN-USDT.jsonl.gz` |
| KGEN-USDT | funding_rate_oi_weighted | 2026-09-19T13:15:00.000Z | 2026-12-18T13:00:00.000Z | 8640 | 0 | 0 | 0 | `KGEN-USDT.jsonl.gz` |
| KII-USDT | price_ohlc_bingx | 2026-09-18T00:00:00.000Z | 2026-12-18T13:00:00.000Z | 8789 | 0 | 0 | 0 | `KII-USDT.jsonl.gz` |
| KII-USDT | futures_taker_buy_sell | 2026-09-19T13:15:00.000Z | 2026-12-18T13:00:00.000Z | 8640 | 0 | 0 | 0 | `KII-USDT.jsonl.gz` |
| KII-USDT | spot_taker_buy_sell | 2026-09-19T13:15:00.000Z | 2026-12-18T13:00:00.000Z | 8640 | 0 | 0 | 0 | `KII-USDT.jsonl.gz` |
| KII-USDT | open_interest_usd | 2026-09-19T13:15:00.000Z | 2026-12-18T13:00:00.000Z | 8617 | 0 | 0 | 0 | `KII-USDT.jsonl.gz` |
| KII-USDT | liquidations_long_short | 2026-09-19T13:15:00.000Z | 2026-12-18T13:00:00.000Z | 8640 | 0 | 0 | 0 | `KII-USDT.jsonl.gz` |
| KII-USDT | funding_rate_oi_weighted | 2026-09-19T13:15:00.000Z | 2026-12-18T13:00:00.000Z | 8640 | 0 | 0 | 0 | `KII-USDT.jsonl.gz` |
| KITE-USDT | price_ohlc_bingx | 2026-09-18T00:00:00.000Z | 2026-12-18T13:00:00.000Z | 8789 | 0 | 0 | 0 | `KITE-USDT.jsonl.gz` |
| KITE-USDT | futures_taker_buy_sell | 2026-09-19T13:15:00.000Z | 2026-12-18T13:00:00.000Z | 8640 | 0 | 0 | 0 | `KITE-USDT.jsonl.gz` |
| KITE-USDT | spot_taker_buy_sell | 2026-09-19T13:15:00.000Z | 2026-12-18T13:00:00.000Z | 8640 | 0 | 0 | 0 | `KITE-USDT.jsonl.gz` |
| KITE-USDT | open_interest_usd | 2026-09-19T13:15:00.000Z | 2026-12-18T13:00:00.000Z | 8619 | 0 | 0 | 0 | `KITE-USDT.jsonl.gz` |
| KITE-USDT | liquidations_long_short | 2026-09-19T13:15:00.000Z | 2026-12-18T13:00:00.000Z | 8640 | 0 | 0 | 0 | `KITE-USDT.jsonl.gz` |
| KITE-USDT | funding_rate_oi_weighted | 2026-09-19T13:15:00.000Z | 2026-12-18T13:00:00.000Z | 8640 | 0 | 0 | 0 | `KITE-USDT.jsonl.gz` |
| KMNO-USDT | price_ohlc_bingx | 2026-09-18T00:00:00.000Z | 2026-12-18T13:00:00.000Z | 8789 | 0 | 0 | 0 | `KMNO-USDT.jsonl.gz` |
| KMNO-USDT | futures_taker_buy_sell | 2026-09-19T13:15:00.000Z | 2026-12-18T13:00:00.000Z | 8640 | 0 | 0 | 0 | `KMNO-USDT.jsonl.gz` |
| KMNO-USDT | spot_taker_buy_sell | 2026-09-19T13:15:00.000Z | 2026-12-18T13:00:00.000Z | 8640 | 0 | 0 | 0 | `KMNO-USDT.jsonl.gz` |
| KMNO-USDT | open_interest_usd | 2026-09-19T13:15:00.000Z | 2026-12-18T13:00:00.000Z | 8599 | 0 | 0 | 0 | `KMNO-USDT.jsonl.gz` |
| KMNO-USDT | liquidations_long_short | 2026-09-19T13:15:00.000Z | 2026-12-18T13:00:00.000Z | 8640 | 0 | 0 | 0 | `KMNO-USDT.jsonl.gz` |
| KMNO-USDT | funding_rate_oi_weighted | 2026-09-19T13:15:00.000Z | 2026-12-18T13:00:00.000Z | 8640 | 0 | 0 | 0 | `KMNO-USDT.jsonl.gz` |
| KNC-USDT | price_ohlc_bingx | 2026-09-18T00:00:00.000Z | 2026-12-18T13:00:00.000Z | 8789 | 0 | 0 | 0 | `KNC-USDT.jsonl.gz` |
| KNC-USDT | futures_taker_buy_sell | 2026-09-19T13:15:00.000Z | 2026-12-18T13:00:00.000Z | 8640 | 0 | 0 | 0 | `KNC-USDT.jsonl.gz` |
| KNC-USDT | spot_taker_buy_sell | 2026-09-19T13:15:00.000Z | 2026-12-18T13:00:00.000Z | 8640 | 0 | 0 | 0 | `KNC-USDT.jsonl.gz` |
| KNC-USDT | open_interest_usd | 2026-09-19T13:15:00.000Z | 2026-12-18T13:00:00.000Z | 8601 | 0 | 0 | 0 | `KNC-USDT.jsonl.gz` |
| KNC-USDT | liquidations_long_short | 2026-09-19T13:15:00.000Z | 2026-12-18T13:00:00.000Z | 8640 | 0 | 0 | 0 | `KNC-USDT.jsonl.gz` |
| KNC-USDT | funding_rate_oi_weighted | 2026-09-19T13:15:00.000Z | 2026-12-18T13:00:00.000Z | 8640 | 0 | 0 | 0 | `KNC-USDT.jsonl.gz` |
| KOMA-USDT | price_ohlc_bingx | 2026-09-18T00:00:00.000Z | 2026-12-18T13:00:00.000Z | 8789 | 0 | 0 | 0 | `KOMA-USDT.jsonl.gz` |
| KOMA-USDT | futures_taker_buy_sell | 2026-09-19T13:15:00.000Z | 2026-12-18T13:15:00.000Z | 8641 | 0 | 0 | 0 | `KOMA-USDT.jsonl.gz` |
| KOMA-USDT | spot_taker_buy_sell | 2026-09-19T13:30:00.000Z | 2026-12-18T13:15:00.000Z | 8640 | 0 | 0 | 0 | `KOMA-USDT.jsonl.gz` |
| KOMA-USDT | open_interest_usd | 2026-09-19T13:30:00.000Z | 2026-12-18T13:15:00.000Z | 8608 | 0 | 0 | 0 | `KOMA-USDT.jsonl.gz` |
| KOMA-USDT | liquidations_long_short | 2026-09-19T13:30:00.000Z | 2026-12-18T13:15:00.000Z | 8640 | 0 | 0 | 0 | `KOMA-USDT.jsonl.gz` |
| KOMA-USDT | funding_rate_oi_weighted | 2026-09-19T13:30:00.000Z | 2026-12-18T13:15:00.000Z | 8640 | 0 | 0 | 0 | `KOMA-USDT.jsonl.gz` |
| KSM-USDT | price_ohlc_bingx | 2026-09-18T00:00:00.000Z | 2026-12-18T13:15:00.000Z | 8790 | 0 | 0 | 0 | `KSM-USDT.jsonl.gz` |
| KSM-USDT | futures_taker_buy_sell | 2026-09-19T13:30:00.000Z | 2026-12-18T13:15:00.000Z | 8640 | 0 | 0 | 0 | `KSM-USDT.jsonl.gz` |
| KSM-USDT | spot_taker_buy_sell | 2026-09-19T13:30:00.000Z | 2026-12-18T13:15:00.000Z | 8640 | 0 | 0 | 0 | `KSM-USDT.jsonl.gz` |
| KSM-USDT | open_interest_usd | 2026-09-19T13:30:00.000Z | 2026-12-18T13:15:00.000Z | 8615 | 0 | 0 | 0 | `KSM-USDT.jsonl.gz` |
| KSM-USDT | liquidations_long_short | 2026-09-19T13:30:00.000Z | 2026-12-18T13:15:00.000Z | 8640 | 0 | 0 | 0 | `KSM-USDT.jsonl.gz` |
| KSM-USDT | funding_rate_oi_weighted | 2026-09-19T13:30:00.000Z | 2026-12-18T13:15:00.000Z | 8640 | 0 | 0 | 0 | `KSM-USDT.jsonl.gz` |
| LA-USDT | price_ohlc_bingx | 2026-09-18T00:00:00.000Z | 2026-12-18T13:15:00.000Z | 8790 | 0 | 0 | 0 | `LA-USDT.jsonl.gz` |
| LA-USDT | futures_taker_buy_sell | 2026-09-19T13:30:00.000Z | 2026-12-18T13:15:00.000Z | 8640 | 0 | 0 | 0 | `LA-USDT.jsonl.gz` |
| LA-USDT | spot_taker_buy_sell | 2026-09-19T13:30:00.000Z | 2026-12-18T13:15:00.000Z | 8640 | 0 | 0 | 0 | `LA-USDT.jsonl.gz` |
| LA-USDT | open_interest_usd | 2026-09-19T13:30:00.000Z | 2026-12-18T13:15:00.000Z | 8617 | 0 | 0 | 0 | `LA-USDT.jsonl.gz` |
| LA-USDT | liquidations_long_short | 2026-09-19T13:30:00.000Z | 2026-12-18T13:15:00.000Z | 8640 | 0 | 0 | 0 | `LA-USDT.jsonl.gz` |
| LA-USDT | funding_rate_oi_weighted | 2026-09-19T13:30:00.000Z | 2026-12-18T13:15:00.000Z | 8640 | 0 | 0 | 0 | `LA-USDT.jsonl.gz` |
| LAB-USDT | price_ohlc_bingx | 2026-09-18T00:00:00.000Z | 2026-12-18T13:15:00.000Z | 8790 | 0 | 0 | 0 | `LAB-USDT.jsonl.gz` |
| LAB-USDT | futures_taker_buy_sell | 2026-09-19T13:30:00.000Z | 2026-12-18T13:15:00.000Z | 8640 | 0 | 0 | 0 | `LAB-USDT.jsonl.gz` |
| LAB-USDT | spot_taker_buy_sell | 2026-09-19T13:30:00.000Z | 2026-12-18T13:15:00.000Z | 8640 | 0 | 0 | 0 | `LAB-USDT.jsonl.gz` |
| LAB-USDT | open_interest_usd | 2026-09-19T13:30:00.000Z | 2026-12-18T13:15:00.000Z | 8619 | 0 | 0 | 0 | `LAB-USDT.jsonl.gz` |
| LAB-USDT | liquidations_long_short | 2026-09-19T13:30:00.000Z | 2026-12-18T13:15:00.000Z | 8640 | 0 | 0 | 0 | `LAB-USDT.jsonl.gz` |
| LAB-USDT | funding_rate_oi_weighted | 2026-09-19T13:30:00.000Z | 2026-12-18T13:15:00.000Z | 8640 | 0 | 0 | 0 | `LAB-USDT.jsonl.gz` |
| LAYER-USDT | price_ohlc_bingx | 2026-09-18T00:00:00.000Z | 2026-12-18T13:15:00.000Z | 8790 | 0 | 0 | 0 | `LAYER-USDT.jsonl.gz` |
| LAYER-USDT | futures_taker_buy_sell | 2026-09-19T13:30:00.000Z | 2026-12-18T13:15:00.000Z | 8640 | 0 | 0 | 0 | `LAYER-USDT.jsonl.gz` |
| LAYER-USDT | spot_taker_buy_sell | 2026-09-19T13:30:00.000Z | 2026-12-18T13:15:00.000Z | 8640 | 0 | 0 | 0 | `LAYER-USDT.jsonl.gz` |
| LAYER-USDT | open_interest_usd | 2026-09-19T13:30:00.000Z | 2026-12-18T13:15:00.000Z | 8619 | 0 | 0 | 0 | `LAYER-USDT.jsonl.gz` |
| LAYER-USDT | liquidations_long_short | 2026-09-19T13:30:00.000Z | 2026-12-18T13:15:00.000Z | 8640 | 0 | 0 | 0 | `LAYER-USDT.jsonl.gz` |
| LAYER-USDT | funding_rate_oi_weighted | 2026-09-19T13:30:00.000Z | 2026-12-18T13:15:00.000Z | 8640 | 0 | 0 | 0 | `LAYER-USDT.jsonl.gz` |
| LDO-USDT | price_ohlc_bingx | 2026-09-18T00:00:00.000Z | 2026-12-18T13:15:00.000Z | 8790 | 0 | 0 | 0 | `LDO-USDT.jsonl.gz` |
| LDO-USDT | futures_taker_buy_sell | 2026-09-19T13:30:00.000Z | 2026-12-18T13:15:00.000Z | 8640 | 0 | 0 | 0 | `LDO-USDT.jsonl.gz` |
| LDO-USDT | spot_taker_buy_sell | 2026-09-19T13:30:00.000Z | 2026-12-18T13:15:00.000Z | 8640 | 0 | 0 | 0 | `LDO-USDT.jsonl.gz` |
| LDO-USDT | open_interest_usd | 2026-09-19T13:30:00.000Z | 2026-12-18T13:15:00.000Z | 8619 | 0 | 0 | 0 | `LDO-USDT.jsonl.gz` |
| LDO-USDT | liquidations_long_short | 2026-09-19T13:30:00.000Z | 2026-12-18T13:15:00.000Z | 8640 | 0 | 0 | 0 | `LDO-USDT.jsonl.gz` |
| LDO-USDT | funding_rate_oi_weighted | 2026-09-19T13:30:00.000Z | 2026-12-18T13:15:00.000Z | 8640 | 0 | 0 | 0 | `LDO-USDT.jsonl.gz` |
| LIGHTER-USDT | price_ohlc_bingx | нет данных | нет данных | 0 | 0 | 0 | 9 | `LIGHTER-USDT.jsonl.gz` |
| LIGHTER-USDT | futures_taker_buy_sell | 2026-09-19T13:30:00.000Z | 2026-12-18T13:15:00.000Z | 8640 | 0 | 0 | 0 | `LIGHTER-USDT.jsonl.gz` |
| LIGHTER-USDT | spot_taker_buy_sell | 2026-09-19T13:30:00.000Z | 2026-12-18T13:15:00.000Z | 8640 | 0 | 0 | 0 | `LIGHTER-USDT.jsonl.gz` |
| LIGHTER-USDT | open_interest_usd | 2026-09-19T13:30:00.000Z | 2026-12-18T13:15:00.000Z | 8617 | 0 | 0 | 0 | `LIGHTER-USDT.jsonl.gz` |
| LIGHTER-USDT | liquidations_long_short | нет данных | нет данных | 0 | 9 | 0 | 0 | `LIGHTER-USDT.jsonl.gz` |
| LIGHTER-USDT | funding_rate_oi_weighted | 2026-09-19T13:30:00.000Z | 2026-12-18T13:15:00.000Z | 8640 | 0 | 0 | 0 | `LIGHTER-USDT.jsonl.gz` |
| LINEA-USDT | price_ohlc_bingx | 2026-09-18T00:00:00.000Z | 2026-12-18T13:15:00.000Z | 8790 | 0 | 0 | 0 | `LINEA-USDT.jsonl.gz` |
| LINEA-USDT | futures_taker_buy_sell | 2026-09-19T13:30:00.000Z | 2026-12-18T13:15:00.000Z | 8640 | 0 | 0 | 0 | `LINEA-USDT.jsonl.gz` |
| LINEA-USDT | spot_taker_buy_sell | 2026-09-19T13:30:00.000Z | 2026-12-18T13:15:00.000Z | 8640 | 0 | 0 | 0 | `LINEA-USDT.jsonl.gz` |
| LINEA-USDT | open_interest_usd | 2026-09-19T13:30:00.000Z | 2026-12-18T13:15:00.000Z | 8609 | 0 | 0 | 0 | `LINEA-USDT.jsonl.gz` |
| LINEA-USDT | liquidations_long_short | 2026-09-19T13:30:00.000Z | 2026-12-18T13:15:00.000Z | 8640 | 0 | 0 | 0 | `LINEA-USDT.jsonl.gz` |
| LINEA-USDT | funding_rate_oi_weighted | 2026-09-19T13:30:00.000Z | 2026-12-18T13:15:00.000Z | 8640 | 0 | 0 | 0 | `LINEA-USDT.jsonl.gz` |
| LINK-USDT | price_ohlc_bingx | 2026-09-18T00:00:00.000Z | 2026-12-18T13:15:00.000Z | 8790 | 0 | 0 | 0 | `LINK-USDT.jsonl.gz` |
| LINK-USDT | futures_taker_buy_sell | 2026-09-19T13:30:00.000Z | 2026-12-18T13:15:00.000Z | 8640 | 0 | 0 | 0 | `LINK-USDT.jsonl.gz` |
| LINK-USDT | spot_taker_buy_sell | 2026-09-19T13:30:00.000Z | 2026-12-18T13:15:00.000Z | 8640 | 0 | 0 | 0 | `LINK-USDT.jsonl.gz` |
| LINK-USDT | open_interest_usd | 2026-09-19T13:30:00.000Z | 2026-12-18T13:15:00.000Z | 8617 | 0 | 0 | 0 | `LINK-USDT.jsonl.gz` |
| LINK-USDT | liquidations_long_short | 2026-09-19T13:30:00.000Z | 2026-12-18T13:15:00.000Z | 8640 | 0 | 0 | 0 | `LINK-USDT.jsonl.gz` |
| LINK-USDT | funding_rate_oi_weighted | 2026-09-19T13:30:00.000Z | 2026-12-18T13:15:00.000Z | 8640 | 0 | 0 | 0 | `LINK-USDT.jsonl.gz` |
| LISTA-USDT | price_ohlc_bingx | 2026-09-18T00:00:00.000Z | 2026-12-18T13:15:00.000Z | 8790 | 0 | 0 | 0 | `LISTA-USDT.jsonl.gz` |
| LISTA-USDT | futures_taker_buy_sell | 2026-09-19T13:30:00.000Z | 2026-12-18T13:15:00.000Z | 8640 | 0 | 0 | 0 | `LISTA-USDT.jsonl.gz` |
| LISTA-USDT | spot_taker_buy_sell | 2026-09-19T13:30:00.000Z | 2026-12-18T13:15:00.000Z | 8640 | 0 | 0 | 0 | `LISTA-USDT.jsonl.gz` |
| LISTA-USDT | open_interest_usd | 2026-09-19T13:30:00.000Z | 2026-12-18T13:15:00.000Z | 8619 | 0 | 0 | 0 | `LISTA-USDT.jsonl.gz` |
| LISTA-USDT | liquidations_long_short | 2026-09-19T13:30:00.000Z | 2026-12-18T13:15:00.000Z | 8640 | 0 | 0 | 0 | `LISTA-USDT.jsonl.gz` |
| LISTA-USDT | funding_rate_oi_weighted | 2026-09-19T13:30:00.000Z | 2026-12-18T13:15:00.000Z | 8640 | 0 | 0 | 0 | `LISTA-USDT.jsonl.gz` |
| LONGXIA-USDT | price_ohlc_bingx | нет данных | нет данных | 0 | 0 | 0 | 9 | `LONGXIA-USDT.jsonl.gz` |
| LONGXIA-USDT | futures_taker_buy_sell | 2026-09-19T13:30:00.000Z | 2026-12-18T13:15:00.000Z | 8640 | 0 | 0 | 0 | `LONGXIA-USDT.jsonl.gz` |
| LONGXIA-USDT | spot_taker_buy_sell | нет данных | нет данных | 0 | 9 | 0 | 0 | `LONGXIA-USDT.jsonl.gz` |
| LONGXIA-USDT | open_interest_usd | 2026-09-19T13:30:00.000Z | 2026-12-18T13:15:00.000Z | 8617 | 0 | 0 | 0 | `LONGXIA-USDT.jsonl.gz` |
| LONGXIA-USDT | liquidations_long_short | 2026-09-19T13:30:00.000Z | 2026-12-18T13:15:00.000Z | 8640 | 0 | 0 | 0 | `LONGXIA-USDT.jsonl.gz` |
| LONGXIA-USDT | funding_rate_oi_weighted | 2026-09-19T13:30:00.000Z | 2026-12-18T13:15:00.000Z | 8640 | 0 | 0 | 0 | `LONGXIA-USDT.jsonl.gz` |
| LPT-USDT | price_ohlc_bingx | 2026-09-18T00:00:00.000Z | 2026-12-18T13:15:00.000Z | 8790 | 0 | 0 | 0 | `LPT-USDT.jsonl.gz` |
| LPT-USDT | futures_taker_buy_sell | 2026-09-19T13:30:00.000Z | 2026-12-18T13:15:00.000Z | 8640 | 0 | 0 | 0 | `LPT-USDT.jsonl.gz` |
| LPT-USDT | spot_taker_buy_sell | 2026-09-19T13:30:00.000Z | 2026-12-18T13:15:00.000Z | 8640 | 0 | 0 | 0 | `LPT-USDT.jsonl.gz` |
| LPT-USDT | open_interest_usd | 2026-09-19T13:30:00.000Z | 2026-12-18T13:15:00.000Z | 8617 | 0 | 0 | 0 | `LPT-USDT.jsonl.gz` |
| LPT-USDT | liquidations_long_short | 2026-09-19T13:30:00.000Z | 2026-12-18T13:15:00.000Z | 8640 | 0 | 0 | 0 | `LPT-USDT.jsonl.gz` |
| LPT-USDT | funding_rate_oi_weighted | 2026-09-19T13:30:00.000Z | 2026-12-18T13:15:00.000Z | 8640 | 0 | 0 | 0 | `LPT-USDT.jsonl.gz` |
| LQTY-USDT | price_ohlc_bingx | 2026-09-18T00:00:00.000Z | 2026-12-18T13:15:00.000Z | 8790 | 0 | 0 | 0 | `LQTY-USDT.jsonl.gz` |
| LQTY-USDT | futures_taker_buy_sell | 2026-09-19T13:30:00.000Z | 2026-12-18T13:15:00.000Z | 8640 | 0 | 0 | 0 | `LQTY-USDT.jsonl.gz` |
| LQTY-USDT | spot_taker_buy_sell | 2026-09-19T13:30:00.000Z | 2026-12-18T13:15:00.000Z | 8640 | 0 | 0 | 0 | `LQTY-USDT.jsonl.gz` |
| LQTY-USDT | open_interest_usd | 2026-09-19T13:30:00.000Z | 2026-12-18T13:15:00.000Z | 8617 | 0 | 0 | 0 | `LQTY-USDT.jsonl.gz` |
| LQTY-USDT | liquidations_long_short | 2026-09-19T13:30:00.000Z | 2026-12-18T13:15:00.000Z | 8640 | 0 | 0 | 0 | `LQTY-USDT.jsonl.gz` |
| LQTY-USDT | funding_rate_oi_weighted | 2026-09-19T13:30:00.000Z | 2026-12-18T13:15:00.000Z | 8640 | 0 | 0 | 0 | `LQTY-USDT.jsonl.gz` |
| LSK-USDT | price_ohlc_bingx | 2026-09-18T00:00:00.000Z | 2026-12-18T13:15:00.000Z | 8790 | 0 | 0 | 0 | `LSK-USDT.jsonl.gz` |
| LSK-USDT | futures_taker_buy_sell | 2026-09-19T13:30:00.000Z | 2026-12-18T13:15:00.000Z | 8640 | 0 | 0 | 0 | `LSK-USDT.jsonl.gz` |
| LSK-USDT | spot_taker_buy_sell | 2026-09-19T13:30:00.000Z | 2026-12-18T13:15:00.000Z | 8640 | 0 | 0 | 0 | `LSK-USDT.jsonl.gz` |
| LSK-USDT | open_interest_usd | 2026-09-19T13:30:00.000Z | 2026-12-18T13:15:00.000Z | 8604 | 0 | 0 | 0 | `LSK-USDT.jsonl.gz` |
| LSK-USDT | liquidations_long_short | 2026-09-19T13:30:00.000Z | 2026-12-18T13:15:00.000Z | 8640 | 0 | 0 | 0 | `LSK-USDT.jsonl.gz` |
| LSK-USDT | funding_rate_oi_weighted | 2026-09-19T13:30:00.000Z | 2026-12-18T13:15:00.000Z | 8640 | 0 | 0 | 0 | `LSK-USDT.jsonl.gz` |
| LTC-USDT | price_ohlc_bingx | 2026-09-18T00:00:00.000Z | 2026-12-18T13:15:00.000Z | 8790 | 0 | 0 | 0 | `LTC-USDT.jsonl.gz` |
| LTC-USDT | futures_taker_buy_sell | 2026-09-19T13:30:00.000Z | 2026-12-18T13:15:00.000Z | 8640 | 0 | 0 | 0 | `LTC-USDT.jsonl.gz` |
| LTC-USDT | spot_taker_buy_sell | 2026-09-19T13:30:00.000Z | 2026-12-18T13:15:00.000Z | 8640 | 0 | 0 | 0 | `LTC-USDT.jsonl.gz` |
| LTC-USDT | open_interest_usd | 2026-09-19T13:30:00.000Z | 2026-12-18T13:15:00.000Z | 8617 | 0 | 0 | 0 | `LTC-USDT.jsonl.gz` |
| LTC-USDT | liquidations_long_short | 2026-09-19T13:30:00.000Z | 2026-12-18T13:15:00.000Z | 8640 | 0 | 0 | 0 | `LTC-USDT.jsonl.gz` |
| LTC-USDT | funding_rate_oi_weighted | 2026-09-19T13:30:00.000Z | 2026-12-18T13:15:00.000Z | 8640 | 0 | 0 | 0 | `LTC-USDT.jsonl.gz` |
| LUMIA-USDT | price_ohlc_bingx | 2026-09-18T00:00:00.000Z | 2026-12-18T13:15:00.000Z | 8790 | 0 | 0 | 0 | `LUMIA-USDT.jsonl.gz` |
| LUMIA-USDT | futures_taker_buy_sell | 2026-09-19T13:30:00.000Z | 2026-12-18T13:15:00.000Z | 8640 | 0 | 0 | 0 | `LUMIA-USDT.jsonl.gz` |
| LUMIA-USDT | spot_taker_buy_sell | 2026-09-19T13:30:00.000Z | 2026-12-18T13:15:00.000Z | 8640 | 0 | 0 | 0 | `LUMIA-USDT.jsonl.gz` |
| LUMIA-USDT | open_interest_usd | 2026-09-19T13:30:00.000Z | 2026-12-18T13:15:00.000Z | 8619 | 0 | 0 | 0 | `LUMIA-USDT.jsonl.gz` |
| LUMIA-USDT | liquidations_long_short | 2026-09-19T13:30:00.000Z | 2026-12-18T13:15:00.000Z | 8640 | 0 | 0 | 0 | `LUMIA-USDT.jsonl.gz` |
| LUMIA-USDT | funding_rate_oi_weighted | 2026-09-19T13:30:00.000Z | 2026-12-18T13:15:00.000Z | 8640 | 0 | 0 | 0 | `LUMIA-USDT.jsonl.gz` |
| LUNA-USDT | price_ohlc_bingx | 2026-09-18T00:00:00.000Z | 2026-12-18T13:15:00.000Z | 8790 | 0 | 0 | 0 | `LUNA-USDT.jsonl.gz` |
| LUNA-USDT | futures_taker_buy_sell | 2026-09-19T13:30:00.000Z | 2026-12-18T13:15:00.000Z | 8640 | 0 | 0 | 0 | `LUNA-USDT.jsonl.gz` |
| LUNA-USDT | spot_taker_buy_sell | 2026-09-19T13:30:00.000Z | 2026-12-18T13:15:00.000Z | 8640 | 0 | 0 | 0 | `LUNA-USDT.jsonl.gz` |
| LUNA-USDT | open_interest_usd | 2026-09-19T13:30:00.000Z | 2026-12-18T13:15:00.000Z | 8617 | 0 | 0 | 0 | `LUNA-USDT.jsonl.gz` |
| LUNA-USDT | liquidations_long_short | 2026-09-19T13:30:00.000Z | 2026-12-18T13:15:00.000Z | 8640 | 0 | 0 | 0 | `LUNA-USDT.jsonl.gz` |
| LUNA-USDT | funding_rate_oi_weighted | 2026-09-19T13:30:00.000Z | 2026-12-18T13:15:00.000Z | 8640 | 0 | 0 | 0 | `LUNA-USDT.jsonl.gz` |
| LUNC-USDT | price_ohlc_bingx | 2026-09-18T00:00:00.000Z | 2026-12-18T13:15:00.000Z | 8790 | 0 | 0 | 0 | `LUNC-USDT.jsonl.gz` |
| LUNC-USDT | futures_taker_buy_sell | 2026-09-19T13:30:00.000Z | 2026-12-18T13:15:00.000Z | 8640 | 0 | 0 | 0 | `LUNC-USDT.jsonl.gz` |
| LUNC-USDT | spot_taker_buy_sell | 2026-09-19T13:30:00.000Z | 2026-12-18T13:15:00.000Z | 8640 | 0 | 0 | 0 | `LUNC-USDT.jsonl.gz` |
| LUNC-USDT | open_interest_usd | 2026-09-19T13:30:00.000Z | 2026-12-18T13:15:00.000Z | 8617 | 0 | 0 | 0 | `LUNC-USDT.jsonl.gz` |
| LUNC-USDT | liquidations_long_short | 2026-09-19T13:30:00.000Z | 2026-12-18T13:15:00.000Z | 8640 | 0 | 0 | 0 | `LUNC-USDT.jsonl.gz` |
| LUNC-USDT | funding_rate_oi_weighted | 2026-09-19T13:30:00.000Z | 2026-12-18T13:15:00.000Z | 8640 | 0 | 0 | 0 | `LUNC-USDT.jsonl.gz` |
| M-USDT | price_ohlc_bingx | 2026-09-18T00:00:00.000Z | 2026-12-18T13:15:00.000Z | 8790 | 0 | 0 | 0 | `M-USDT.jsonl.gz` |
| M-USDT | futures_taker_buy_sell | 2026-09-19T13:30:00.000Z | 2026-12-18T13:15:00.000Z | 8640 | 0 | 0 | 0 | `M-USDT.jsonl.gz` |
| M-USDT | spot_taker_buy_sell | 2026-09-19T13:30:00.000Z | 2026-12-18T13:15:00.000Z | 8640 | 0 | 0 | 0 | `M-USDT.jsonl.gz` |
| M-USDT | open_interest_usd | 2026-09-19T13:30:00.000Z | 2026-12-18T13:15:00.000Z | 8619 | 0 | 0 | 0 | `M-USDT.jsonl.gz` |
| M-USDT | liquidations_long_short | 2026-09-19T13:30:00.000Z | 2026-12-18T13:15:00.000Z | 8640 | 0 | 0 | 0 | `M-USDT.jsonl.gz` |
| M-USDT | funding_rate_oi_weighted | 2026-09-19T13:30:00.000Z | 2026-12-18T13:15:00.000Z | 8640 | 0 | 0 | 0 | `M-USDT.jsonl.gz` |
| MAGIC-USDT | price_ohlc_bingx | 2026-09-18T00:00:00.000Z | 2026-12-18T13:15:00.000Z | 8790 | 0 | 0 | 0 | `MAGIC-USDT.jsonl.gz` |
| MAGIC-USDT | futures_taker_buy_sell | 2026-09-19T13:30:00.000Z | 2026-12-18T13:15:00.000Z | 8640 | 0 | 0 | 0 | `MAGIC-USDT.jsonl.gz` |
| MAGIC-USDT | spot_taker_buy_sell | 2026-09-19T13:30:00.000Z | 2026-12-18T13:15:00.000Z | 8640 | 0 | 0 | 0 | `MAGIC-USDT.jsonl.gz` |
| MAGIC-USDT | open_interest_usd | 2026-09-19T13:30:00.000Z | 2026-12-18T13:15:00.000Z | 8619 | 0 | 0 | 0 | `MAGIC-USDT.jsonl.gz` |
| MAGIC-USDT | liquidations_long_short | 2026-09-19T13:30:00.000Z | 2026-12-18T13:15:00.000Z | 8640 | 0 | 0 | 0 | `MAGIC-USDT.jsonl.gz` |
| MAGIC-USDT | funding_rate_oi_weighted | 2026-09-19T13:30:00.000Z | 2026-12-18T13:15:00.000Z | 8640 | 0 | 0 | 0 | `MAGIC-USDT.jsonl.gz` |
| MAGMA-USDT | price_ohlc_bingx | 2026-09-18T00:00:00.000Z | 2026-12-18T13:15:00.000Z | 8790 | 0 | 0 | 0 | `MAGMA-USDT.jsonl.gz` |
| MAGMA-USDT | futures_taker_buy_sell | 2026-09-19T13:30:00.000Z | 2026-12-18T13:15:00.000Z | 8640 | 0 | 0 | 0 | `MAGMA-USDT.jsonl.gz` |
| MAGMA-USDT | spot_taker_buy_sell | 2026-09-19T13:30:00.000Z | 2026-12-18T13:15:00.000Z | 8640 | 0 | 0 | 0 | `MAGMA-USDT.jsonl.gz` |
| MAGMA-USDT | open_interest_usd | 2026-09-19T13:30:00.000Z | 2026-12-18T13:15:00.000Z | 8619 | 0 | 0 | 0 | `MAGMA-USDT.jsonl.gz` |
| MAGMA-USDT | liquidations_long_short | 2026-09-19T13:30:00.000Z | 2026-12-18T13:15:00.000Z | 8640 | 0 | 0 | 0 | `MAGMA-USDT.jsonl.gz` |
| MAGMA-USDT | funding_rate_oi_weighted | 2026-09-19T13:30:00.000Z | 2026-12-18T13:15:00.000Z | 8640 | 0 | 0 | 0 | `MAGMA-USDT.jsonl.gz` |
| MANA-USDT | price_ohlc_bingx | 2026-09-18T00:00:00.000Z | 2026-12-18T13:15:00.000Z | 8790 | 0 | 0 | 0 | `MANA-USDT.jsonl.gz` |
| MANA-USDT | futures_taker_buy_sell | 2026-09-19T13:30:00.000Z | 2026-12-18T13:15:00.000Z | 8640 | 0 | 0 | 0 | `MANA-USDT.jsonl.gz` |
| MANA-USDT | spot_taker_buy_sell | 2026-09-19T13:30:00.000Z | 2026-12-18T13:15:00.000Z | 8640 | 0 | 0 | 0 | `MANA-USDT.jsonl.gz` |
| MANA-USDT | open_interest_usd | 2026-09-19T13:30:00.000Z | 2026-12-18T13:15:00.000Z | 8614 | 0 | 0 | 0 | `MANA-USDT.jsonl.gz` |
| MANA-USDT | liquidations_long_short | 2026-09-19T13:30:00.000Z | 2026-12-18T13:15:00.000Z | 8640 | 0 | 0 | 0 | `MANA-USDT.jsonl.gz` |
| MANA-USDT | funding_rate_oi_weighted | 2026-09-19T13:30:00.000Z | 2026-12-18T13:15:00.000Z | 8640 | 0 | 0 | 0 | `MANA-USDT.jsonl.gz` |
| MANTA-USDT | price_ohlc_bingx | 2026-09-18T00:00:00.000Z | 2026-12-18T13:15:00.000Z | 8790 | 0 | 0 | 0 | `MANTA-USDT.jsonl.gz` |
| MANTA-USDT | futures_taker_buy_sell | 2026-09-19T13:30:00.000Z | 2026-12-18T13:15:00.000Z | 8640 | 0 | 0 | 0 | `MANTA-USDT.jsonl.gz` |
| MANTA-USDT | spot_taker_buy_sell | 2026-09-19T13:30:00.000Z | 2026-12-18T13:15:00.000Z | 8640 | 0 | 0 | 0 | `MANTA-USDT.jsonl.gz` |
| MANTA-USDT | open_interest_usd | 2026-09-19T13:30:00.000Z | 2026-12-18T13:15:00.000Z | 8619 | 0 | 0 | 0 | `MANTA-USDT.jsonl.gz` |
| MANTA-USDT | liquidations_long_short | 2026-09-19T13:30:00.000Z | 2026-12-18T13:15:00.000Z | 8640 | 0 | 0 | 0 | `MANTA-USDT.jsonl.gz` |
| MANTA-USDT | funding_rate_oi_weighted | 2026-09-19T13:30:00.000Z | 2026-12-18T13:15:00.000Z | 8640 | 0 | 0 | 0 | `MANTA-USDT.jsonl.gz` |
| MANTRA-USDT | price_ohlc_bingx | 2026-09-18T00:00:00.000Z | 2026-12-18T13:15:00.000Z | 8790 | 0 | 0 | 0 | `MANTRA-USDT.jsonl.gz` |
| MANTRA-USDT | futures_taker_buy_sell | 2026-09-19T13:30:00.000Z | 2026-12-18T13:15:00.000Z | 8640 | 0 | 0 | 0 | `MANTRA-USDT.jsonl.gz` |
| MANTRA-USDT | spot_taker_buy_sell | 2026-09-19T13:30:00.000Z | 2026-12-18T13:15:00.000Z | 8640 | 0 | 0 | 0 | `MANTRA-USDT.jsonl.gz` |
| MANTRA-USDT | open_interest_usd | 2026-09-19T13:30:00.000Z | 2026-12-18T13:15:00.000Z | 8619 | 0 | 0 | 0 | `MANTRA-USDT.jsonl.gz` |
| MANTRA-USDT | liquidations_long_short | 2026-09-19T13:30:00.000Z | 2026-12-18T13:15:00.000Z | 8640 | 0 | 0 | 0 | `MANTRA-USDT.jsonl.gz` |
| MANTRA-USDT | funding_rate_oi_weighted | 2026-09-19T13:30:00.000Z | 2026-12-18T13:15:00.000Z | 8640 | 0 | 0 | 0 | `MANTRA-USDT.jsonl.gz` |
| MASK-USDT | price_ohlc_bingx | 2026-09-28T04:45:00.000Z | 2026-12-18T13:15:00.000Z | 7811 | 0 | 0 | 0 | `MASK-USDT.jsonl.gz` |
| MASK-USDT | futures_taker_buy_sell | 2026-09-19T13:30:00.000Z | 2026-12-18T13:15:00.000Z | 8640 | 0 | 0 | 0 | `MASK-USDT.jsonl.gz` |
| MASK-USDT | spot_taker_buy_sell | 2026-09-19T13:30:00.000Z | 2026-12-18T13:15:00.000Z | 8640 | 0 | 0 | 0 | `MASK-USDT.jsonl.gz` |
| MASK-USDT | open_interest_usd | 2026-09-19T13:30:00.000Z | 2026-12-18T13:15:00.000Z | 8593 | 0 | 0 | 0 | `MASK-USDT.jsonl.gz` |
| MASK-USDT | liquidations_long_short | 2026-09-19T13:30:00.000Z | 2026-12-18T13:15:00.000Z | 8640 | 0 | 0 | 0 | `MASK-USDT.jsonl.gz` |
| MASK-USDT | funding_rate_oi_weighted | 2026-09-19T13:30:00.000Z | 2026-12-18T13:15:00.000Z | 8640 | 0 | 0 | 0 | `MASK-USDT.jsonl.gz` |
| MAV-USDT | price_ohlc_bingx | 2026-09-18T00:00:00.000Z | 2026-12-18T13:15:00.000Z | 8790 | 0 | 0 | 0 | `MAV-USDT.jsonl.gz` |
| MAV-USDT | futures_taker_buy_sell | 2026-09-19T13:30:00.000Z | 2026-12-18T13:15:00.000Z | 8640 | 0 | 0 | 0 | `MAV-USDT.jsonl.gz` |
| MAV-USDT | spot_taker_buy_sell | 2026-09-19T13:30:00.000Z | 2026-12-18T13:15:00.000Z | 8640 | 0 | 0 | 0 | `MAV-USDT.jsonl.gz` |
| MAV-USDT | open_interest_usd | 2026-09-19T13:30:00.000Z | 2026-12-18T13:15:00.000Z | 8611 | 0 | 0 | 0 | `MAV-USDT.jsonl.gz` |
| MAV-USDT | liquidations_long_short | 2026-09-19T13:30:00.000Z | 2026-12-18T13:15:00.000Z | 8640 | 0 | 0 | 0 | `MAV-USDT.jsonl.gz` |
| MAV-USDT | funding_rate_oi_weighted | 2026-09-19T13:30:00.000Z | 2026-12-18T13:15:00.000Z | 8640 | 0 | 0 | 0 | `MAV-USDT.jsonl.gz` |
| MAVIA-USDT | price_ohlc_bingx | 2026-09-18T00:00:00.000Z | 2026-12-18T13:15:00.000Z | 8790 | 0 | 0 | 0 | `MAVIA-USDT.jsonl.gz` |
| MAVIA-USDT | futures_taker_buy_sell | 2026-09-19T13:30:00.000Z | 2026-12-18T13:15:00.000Z | 8640 | 0 | 0 | 0 | `MAVIA-USDT.jsonl.gz` |
| MAVIA-USDT | spot_taker_buy_sell | 2026-09-19T13:30:00.000Z | 2026-12-18T13:30:00.000Z | 8641 | 0 | 0 | 0 | `MAVIA-USDT.jsonl.gz` |
| MAVIA-USDT | open_interest_usd | 2026-09-19T13:45:00.000Z | 2026-12-18T13:30:00.000Z | 8514 | 0 | 0 | 0 | `MAVIA-USDT.jsonl.gz` |
| MAVIA-USDT | liquidations_long_short | 2026-09-19T13:45:00.000Z | 2026-12-18T13:30:00.000Z | 8640 | 0 | 0 | 0 | `MAVIA-USDT.jsonl.gz` |
| MAVIA-USDT | funding_rate_oi_weighted | 2026-09-19T13:45:00.000Z | 2026-12-18T13:30:00.000Z | 8640 | 0 | 0 | 0 | `MAVIA-USDT.jsonl.gz` |
| ME-USDT | price_ohlc_bingx | 2026-09-18T00:00:00.000Z | 2026-12-18T13:30:00.000Z | 8791 | 0 | 0 | 0 | `ME-USDT.jsonl.gz` |
| ME-USDT | futures_taker_buy_sell | 2026-09-19T13:45:00.000Z | 2026-12-18T13:30:00.000Z | 8640 | 0 | 0 | 0 | `ME-USDT.jsonl.gz` |
| ME-USDT | spot_taker_buy_sell | 2026-09-19T13:45:00.000Z | 2026-12-18T13:30:00.000Z | 8640 | 0 | 0 | 0 | `ME-USDT.jsonl.gz` |
| ME-USDT | open_interest_usd | 2026-09-19T13:45:00.000Z | 2026-12-18T13:30:00.000Z | 8612 | 0 | 0 | 0 | `ME-USDT.jsonl.gz` |
| ME-USDT | liquidations_long_short | 2026-09-19T13:45:00.000Z | 2026-12-18T13:30:00.000Z | 8640 | 0 | 0 | 3 | `ME-USDT.jsonl.gz` |
| ME-USDT | funding_rate_oi_weighted | 2026-09-19T13:45:00.000Z | 2026-12-18T13:30:00.000Z | 8640 | 0 | 0 | 0 | `ME-USDT.jsonl.gz` |
| MEGA-USDT | price_ohlc_bingx | 2026-09-18T00:00:00.000Z | 2026-12-18T13:30:00.000Z | 8791 | 0 | 0 | 0 | `MEGA-USDT.jsonl.gz` |
| MEGA-USDT | futures_taker_buy_sell | 2026-09-19T13:45:00.000Z | 2026-12-18T13:30:00.000Z | 8640 | 0 | 0 | 0 | `MEGA-USDT.jsonl.gz` |
| MEGA-USDT | spot_taker_buy_sell | 2026-09-19T13:45:00.000Z | 2026-12-18T13:30:00.000Z | 8640 | 0 | 0 | 0 | `MEGA-USDT.jsonl.gz` |
| MEGA-USDT | open_interest_usd | 2026-09-19T13:45:00.000Z | 2026-12-18T13:30:00.000Z | 8595 | 0 | 0 | 0 | `MEGA-USDT.jsonl.gz` |
| MEGA-USDT | liquidations_long_short | 2026-09-19T13:45:00.000Z | 2026-12-18T13:30:00.000Z | 8640 | 0 | 0 | 0 | `MEGA-USDT.jsonl.gz` |
| MEGA-USDT | funding_rate_oi_weighted | 2026-09-19T13:45:00.000Z | 2026-12-18T13:30:00.000Z | 8640 | 0 | 0 | 0 | `MEGA-USDT.jsonl.gz` |
| MELANIA-USDT | price_ohlc_bingx | 2026-09-18T00:00:00.000Z | 2026-12-18T13:30:00.000Z | 8791 | 0 | 0 | 0 | `MELANIA-USDT.jsonl.gz` |
| MELANIA-USDT | futures_taker_buy_sell | 2026-09-19T13:45:00.000Z | 2026-12-18T13:30:00.000Z | 8640 | 0 | 0 | 0 | `MELANIA-USDT.jsonl.gz` |
| MELANIA-USDT | spot_taker_buy_sell | 2026-09-19T13:45:00.000Z | 2026-12-18T13:30:00.000Z | 8640 | 0 | 0 | 0 | `MELANIA-USDT.jsonl.gz` |
| MELANIA-USDT | open_interest_usd | 2026-09-19T13:45:00.000Z | 2026-12-18T13:30:00.000Z | 8612 | 0 | 0 | 0 | `MELANIA-USDT.jsonl.gz` |
| MELANIA-USDT | liquidations_long_short | 2026-09-19T13:45:00.000Z | 2026-12-18T13:30:00.000Z | 8640 | 0 | 0 | 0 | `MELANIA-USDT.jsonl.gz` |
| MELANIA-USDT | funding_rate_oi_weighted | 2026-09-19T13:45:00.000Z | 2026-12-18T13:30:00.000Z | 8640 | 0 | 0 | 0 | `MELANIA-USDT.jsonl.gz` |
| MEME-USDT | price_ohlc_bingx | 2026-11-26T10:00:00.000Z | 2026-12-18T13:30:00.000Z | 1801 | 6 | 0 | 0 | `MEME-USDT.jsonl.gz` |
| MEME-USDT | futures_taker_buy_sell | 2026-09-19T13:45:00.000Z | 2026-12-18T13:30:00.000Z | 8640 | 0 | 0 | 0 | `MEME-USDT.jsonl.gz` |
| MEME-USDT | spot_taker_buy_sell | 2026-09-19T13:45:00.000Z | 2026-12-18T13:30:00.000Z | 8640 | 0 | 0 | 0 | `MEME-USDT.jsonl.gz` |
| MEME-USDT | open_interest_usd | 2026-09-19T13:45:00.000Z | 2026-12-18T13:30:00.000Z | 8599 | 0 | 0 | 0 | `MEME-USDT.jsonl.gz` |
| MEME-USDT | liquidations_long_short | 2026-09-19T13:45:00.000Z | 2026-12-18T13:30:00.000Z | 8640 | 0 | 0 | 0 | `MEME-USDT.jsonl.gz` |
| MEME-USDT | funding_rate_oi_weighted | 2026-09-19T13:45:00.000Z | 2026-12-18T13:30:00.000Z | 8640 | 0 | 0 | 0 | `MEME-USDT.jsonl.gz` |
| MERL-USDT | price_ohlc_bingx | 2026-09-18T00:00:00.000Z | 2026-12-18T13:30:00.000Z | 8791 | 0 | 0 | 0 | `MERL-USDT.jsonl.gz` |
| MERL-USDT | futures_taker_buy_sell | 2026-09-19T13:45:00.000Z | 2026-12-18T13:30:00.000Z | 8640 | 0 | 0 | 0 | `MERL-USDT.jsonl.gz` |
| MERL-USDT | spot_taker_buy_sell | 2026-09-19T13:45:00.000Z | 2026-12-18T13:30:00.000Z | 8640 | 0 | 0 | 0 | `MERL-USDT.jsonl.gz` |
| MERL-USDT | open_interest_usd | 2026-09-19T13:45:00.000Z | 2026-12-18T13:30:00.000Z | 8619 | 0 | 0 | 0 | `MERL-USDT.jsonl.gz` |
| MERL-USDT | liquidations_long_short | 2026-09-19T13:45:00.000Z | 2026-12-18T13:30:00.000Z | 8640 | 0 | 0 | 0 | `MERL-USDT.jsonl.gz` |
| MERL-USDT | funding_rate_oi_weighted | 2026-09-19T13:45:00.000Z | 2026-12-18T13:30:00.000Z | 8640 | 0 | 0 | 0 | `MERL-USDT.jsonl.gz` |
| METEORA-USDT | price_ohlc_bingx | 2026-09-18T00:00:00.000Z | 2026-12-18T13:30:00.000Z | 8791 | 0 | 0 | 0 | `METEORA-USDT.jsonl.gz` |
| METEORA-USDT | futures_taker_buy_sell | 2026-09-19T13:45:00.000Z | 2026-12-18T13:30:00.000Z | 8640 | 0 | 0 | 0 | `METEORA-USDT.jsonl.gz` |
| METEORA-USDT | spot_taker_buy_sell | нет данных | нет данных | 0 | 9 | 0 | 0 | `METEORA-USDT.jsonl.gz` |
| METEORA-USDT | open_interest_usd | 2026-09-19T13:45:00.000Z | 2026-12-18T13:30:00.000Z | 8617 | 0 | 0 | 0 | `METEORA-USDT.jsonl.gz` |
| METEORA-USDT | liquidations_long_short | нет данных | нет данных | 0 | 9 | 0 | 0 | `METEORA-USDT.jsonl.gz` |
| METEORA-USDT | funding_rate_oi_weighted | 2026-09-19T13:45:00.000Z | 2026-12-18T13:30:00.000Z | 8640 | 0 | 0 | 0 | `METEORA-USDT.jsonl.gz` |
| METIS-USDT | price_ohlc_bingx | 2026-09-18T00:00:00.000Z | 2026-12-18T13:30:00.000Z | 8791 | 0 | 0 | 0 | `METIS-USDT.jsonl.gz` |
| METIS-USDT | futures_taker_buy_sell | 2026-09-19T13:45:00.000Z | 2026-12-18T13:30:00.000Z | 8640 | 0 | 0 | 0 | `METIS-USDT.jsonl.gz` |
| METIS-USDT | spot_taker_buy_sell | 2026-09-19T13:45:00.000Z | 2026-12-18T13:30:00.000Z | 8640 | 0 | 0 | 0 | `METIS-USDT.jsonl.gz` |
| METIS-USDT | open_interest_usd | 2026-09-19T13:45:00.000Z | 2026-12-18T13:30:00.000Z | 8612 | 0 | 0 | 0 | `METIS-USDT.jsonl.gz` |
| METIS-USDT | liquidations_long_short | 2026-09-19T13:45:00.000Z | 2026-12-18T13:30:00.000Z | 8640 | 0 | 0 | 0 | `METIS-USDT.jsonl.gz` |
| METIS-USDT | funding_rate_oi_weighted | 2026-09-19T13:45:00.000Z | 2026-12-18T13:30:00.000Z | 8640 | 0 | 0 | 0 | `METIS-USDT.jsonl.gz` |
| MEW-USDT | price_ohlc_bingx | 2026-09-18T00:00:00.000Z | 2026-12-18T13:45:00.000Z | 8792 | 0 | 0 | 0 | `MEW-USDT.jsonl.gz` |
| MEW-USDT | futures_taker_buy_sell | 2026-09-19T14:00:00.000Z | 2026-12-18T13:45:00.000Z | 8640 | 0 | 0 | 0 | `MEW-USDT.jsonl.gz` |
| MEW-USDT | spot_taker_buy_sell | 2026-09-19T14:00:00.000Z | 2026-12-18T13:45:00.000Z | 8640 | 0 | 0 | 0 | `MEW-USDT.jsonl.gz` |
| MEW-USDT | open_interest_usd | 2026-09-19T14:00:00.000Z | 2026-12-18T13:45:00.000Z | 8619 | 0 | 0 | 0 | `MEW-USDT.jsonl.gz` |
| MEW-USDT | liquidations_long_short | 2026-09-19T14:00:00.000Z | 2026-12-18T13:45:00.000Z | 8640 | 0 | 0 | 0 | `MEW-USDT.jsonl.gz` |
| MEW-USDT | funding_rate_oi_weighted | 2026-09-19T14:00:00.000Z | 2026-12-18T13:45:00.000Z | 8640 | 0 | 0 | 0 | `MEW-USDT.jsonl.gz` |
| MIHAO-USDT | price_ohlc_bingx | нет данных | нет данных | 0 | 0 | 0 | 9 | `MIHAO-USDT.jsonl.gz` |
| MIHAO-USDT | futures_taker_buy_sell | 2026-09-19T14:15:00.000Z | 2026-12-18T14:00:00.000Z | 8640 | 0 | 0 | 0 | `MIHAO-USDT.jsonl.gz` |
| MIHAO-USDT | spot_taker_buy_sell | нет данных | нет данных | 0 | 9 | 0 | 0 | `MIHAO-USDT.jsonl.gz` |
| MIHAO-USDT | open_interest_usd | 2026-11-11T03:00:00.000Z | 2026-12-09T15:30:00.000Z | 2739 | 6 | 0 | 0 | `MIHAO-USDT.jsonl.gz` |
| MIHAO-USDT | liquidations_long_short | нет данных | нет данных | 0 | 9 | 0 | 0 | `MIHAO-USDT.jsonl.gz` |
| MIHAO-USDT | funding_rate_oi_weighted | 2026-11-11T03:00:00.000Z | 2026-12-10T07:45:00.000Z | 2804 | 6 | 0 | 0 | `MIHAO-USDT.jsonl.gz` |
| MINA-USDT | price_ohlc_bingx | 2026-09-18T00:00:00.000Z | 2026-12-18T14:00:00.000Z | 8793 | 0 | 0 | 0 | `MINA-USDT.jsonl.gz` |
| MINA-USDT | futures_taker_buy_sell | 2026-09-19T14:15:00.000Z | 2026-12-18T14:00:00.000Z | 8640 | 0 | 0 | 0 | `MINA-USDT.jsonl.gz` |
| MINA-USDT | spot_taker_buy_sell | 2026-09-19T14:15:00.000Z | 2026-12-18T14:00:00.000Z | 8640 | 0 | 0 | 2 | `MINA-USDT.jsonl.gz` |
| MINA-USDT | open_interest_usd | 2026-09-19T14:15:00.000Z | 2026-12-18T14:00:00.000Z | 8614 | 0 | 0 | 0 | `MINA-USDT.jsonl.gz` |
| MINA-USDT | liquidations_long_short | 2026-09-19T14:15:00.000Z | 2026-12-18T14:00:00.000Z | 8640 | 0 | 0 | 0 | `MINA-USDT.jsonl.gz` |
| MINA-USDT | funding_rate_oi_weighted | 2026-09-19T14:15:00.000Z | 2026-12-18T14:00:00.000Z | 8640 | 0 | 0 | 0 | `MINA-USDT.jsonl.gz` |
| MIRANETWORK-USDT | price_ohlc_bingx | нет данных | нет данных | 0 | 0 | 0 | 10 | `MIRANETWORK-USDT.jsonl.gz` |
| MIRANETWORK-USDT | futures_taker_buy_sell | 2026-09-19T14:15:00.000Z | 2026-12-18T14:00:00.000Z | 8640 | 0 | 0 | 0 | `MIRANETWORK-USDT.jsonl.gz` |
| MIRANETWORK-USDT | spot_taker_buy_sell | 2026-09-19T14:15:00.000Z | 2026-12-18T14:00:00.000Z | 8640 | 0 | 0 | 0 | `MIRANETWORK-USDT.jsonl.gz` |
| MIRANETWORK-USDT | open_interest_usd | 2026-09-19T14:15:00.000Z | 2026-12-18T14:00:00.000Z | 8619 | 0 | 0 | 0 | `MIRANETWORK-USDT.jsonl.gz` |
| MIRANETWORK-USDT | liquidations_long_short | 2026-09-19T14:15:00.000Z | 2026-12-18T14:00:00.000Z | 8640 | 0 | 0 | 0 | `MIRANETWORK-USDT.jsonl.gz` |
| MIRANETWORK-USDT | funding_rate_oi_weighted | 2026-09-19T14:15:00.000Z | 2026-12-18T14:00:00.000Z | 8640 | 0 | 0 | 0 | `MIRANETWORK-USDT.jsonl.gz` |
| MMT-USDT | price_ohlc_bingx | 2026-09-18T00:00:00.000Z | 2026-12-18T14:00:00.000Z | 8793 | 0 | 0 | 0 | `MMT-USDT.jsonl.gz` |
| MMT-USDT | futures_taker_buy_sell | 2026-09-19T14:15:00.000Z | 2026-12-18T14:00:00.000Z | 8640 | 0 | 0 | 0 | `MMT-USDT.jsonl.gz` |
| MMT-USDT | spot_taker_buy_sell | 2026-09-19T14:15:00.000Z | 2026-12-18T14:00:00.000Z | 8640 | 0 | 0 | 0 | `MMT-USDT.jsonl.gz` |
| MMT-USDT | open_interest_usd | 2026-09-19T14:15:00.000Z | 2026-12-18T14:00:00.000Z | 8619 | 0 | 0 | 0 | `MMT-USDT.jsonl.gz` |
| MMT-USDT | liquidations_long_short | 2026-09-19T14:15:00.000Z | 2026-12-18T14:00:00.000Z | 8640 | 0 | 0 | 0 | `MMT-USDT.jsonl.gz` |
| MMT-USDT | funding_rate_oi_weighted | 2026-09-19T14:15:00.000Z | 2026-12-18T14:00:00.000Z | 8640 | 0 | 0 | 0 | `MMT-USDT.jsonl.gz` |
| MNT-USDT | price_ohlc_bingx | 2026-09-18T00:00:00.000Z | 2026-12-18T14:00:00.000Z | 8793 | 0 | 0 | 0 | `MNT-USDT.jsonl.gz` |
| MNT-USDT | futures_taker_buy_sell | 2026-09-19T14:15:00.000Z | 2026-12-18T14:00:00.000Z | 8640 | 0 | 0 | 0 | `MNT-USDT.jsonl.gz` |
| MNT-USDT | spot_taker_buy_sell | 2026-09-19T14:15:00.000Z | 2026-12-18T14:00:00.000Z | 8640 | 0 | 0 | 0 | `MNT-USDT.jsonl.gz` |
| MNT-USDT | open_interest_usd | 2026-09-19T14:15:00.000Z | 2026-12-18T14:00:00.000Z | 8619 | 0 | 0 | 0 | `MNT-USDT.jsonl.gz` |
| MNT-USDT | liquidations_long_short | 2026-09-19T14:15:00.000Z | 2026-12-18T14:00:00.000Z | 8640 | 0 | 0 | 0 | `MNT-USDT.jsonl.gz` |
| MNT-USDT | funding_rate_oi_weighted | 2026-09-19T14:15:00.000Z | 2026-12-18T14:00:00.000Z | 8640 | 0 | 0 | 0 | `MNT-USDT.jsonl.gz` |
| MONAD-USDT | price_ohlc_bingx | нет данных | нет данных | 0 | 0 | 0 | 9 | `MONAD-USDT.jsonl.gz` |
| MONAD-USDT | futures_taker_buy_sell | 2026-09-19T14:15:00.000Z | 2026-12-18T14:00:00.000Z | 8640 | 0 | 0 | 0 | `MONAD-USDT.jsonl.gz` |
| MONAD-USDT | spot_taker_buy_sell | нет данных | нет данных | 0 | 9 | 0 | 0 | `MONAD-USDT.jsonl.gz` |
| MONAD-USDT | open_interest_usd | 2026-09-19T14:15:00.000Z | 2026-12-18T14:00:00.000Z | 8617 | 0 | 0 | 0 | `MONAD-USDT.jsonl.gz` |
| MONAD-USDT | liquidations_long_short | нет данных | нет данных | 0 | 9 | 0 | 0 | `MONAD-USDT.jsonl.gz` |
| MONAD-USDT | funding_rate_oi_weighted | 2026-09-19T14:15:00.000Z | 2026-12-18T14:00:00.000Z | 8640 | 0 | 0 | 0 | `MONAD-USDT.jsonl.gz` |
| MONTRA-USDT | price_ohlc_bingx | нет данных | нет данных | 0 | 9 | 0 | 0 | `MONTRA-USDT.jsonl.gz` |
| MONTRA-USDT | futures_taker_buy_sell | 2026-09-19T14:15:00.000Z | 2026-12-18T14:00:00.000Z | 8640 | 0 | 0 | 0 | `MONTRA-USDT.jsonl.gz` |
| MONTRA-USDT | spot_taker_buy_sell | нет данных | нет данных | 0 | 9 | 0 | 0 | `MONTRA-USDT.jsonl.gz` |
| MONTRA-USDT | open_interest_usd | 2026-11-27T04:45:00.000Z | 2026-12-18T14:00:00.000Z | 2054 | 6 | 0 | 0 | `MONTRA-USDT.jsonl.gz` |
| MONTRA-USDT | liquidations_long_short | нет данных | нет данных | 0 | 9 | 0 | 0 | `MONTRA-USDT.jsonl.gz` |
| MONTRA-USDT | funding_rate_oi_weighted | 2026-11-27T04:45:00.000Z | 2026-12-18T14:00:00.000Z | 2054 | 6 | 0 | 0 | `MONTRA-USDT.jsonl.gz` |
| MOODENG-USDT | price_ohlc_bingx | 2026-09-18T00:00:00.000Z | 2026-12-18T14:00:00.000Z | 8793 | 0 | 0 | 0 | `MOODENG-USDT.jsonl.gz` |
| MOODENG-USDT | futures_taker_buy_sell | 2026-09-19T14:15:00.000Z | 2026-12-18T14:00:00.000Z | 8640 | 0 | 0 | 0 | `MOODENG-USDT.jsonl.gz` |
| MOODENG-USDT | spot_taker_buy_sell | 2026-09-19T14:15:00.000Z | 2026-12-18T14:00:00.000Z | 8640 | 0 | 0 | 0 | `MOODENG-USDT.jsonl.gz` |
| MOODENG-USDT | open_interest_usd | 2026-09-19T14:15:00.000Z | 2026-12-18T14:00:00.000Z | 8619 | 0 | 0 | 0 | `MOODENG-USDT.jsonl.gz` |
| MOODENG-USDT | liquidations_long_short | 2026-09-19T14:15:00.000Z | 2026-12-18T14:00:00.000Z | 8640 | 0 | 0 | 0 | `MOODENG-USDT.jsonl.gz` |
| MOODENG-USDT | funding_rate_oi_weighted | 2026-09-19T14:15:00.000Z | 2026-12-18T14:00:00.000Z | 8640 | 0 | 0 | 0 | `MOODENG-USDT.jsonl.gz` |
| MORPHO-USDT | price_ohlc_bingx | 2026-09-18T00:00:00.000Z | 2026-12-18T14:00:00.000Z | 8793 | 0 | 0 | 0 | `MORPHO-USDT.jsonl.gz` |
| MORPHO-USDT | futures_taker_buy_sell | 2026-09-19T14:15:00.000Z | 2026-12-18T14:00:00.000Z | 8640 | 0 | 0 | 0 | `MORPHO-USDT.jsonl.gz` |
| MORPHO-USDT | spot_taker_buy_sell | 2026-09-19T14:15:00.000Z | 2026-12-18T14:00:00.000Z | 8640 | 0 | 0 | 0 | `MORPHO-USDT.jsonl.gz` |
| MORPHO-USDT | open_interest_usd | 2026-09-19T14:15:00.000Z | 2026-12-18T14:00:00.000Z | 8619 | 0 | 0 | 0 | `MORPHO-USDT.jsonl.gz` |
| MORPHO-USDT | liquidations_long_short | 2026-09-19T14:15:00.000Z | 2026-12-18T14:00:00.000Z | 8640 | 0 | 0 | 0 | `MORPHO-USDT.jsonl.gz` |
| MORPHO-USDT | funding_rate_oi_weighted | 2026-09-19T14:15:00.000Z | 2026-12-18T14:00:00.000Z | 8640 | 0 | 0 | 0 | `MORPHO-USDT.jsonl.gz` |
| MOVE-USDT | price_ohlc_bingx | 2026-09-18T00:00:00.000Z | 2026-12-18T14:00:00.000Z | 8793 | 0 | 0 | 0 | `MOVE-USDT.jsonl.gz` |
| MOVE-USDT | futures_taker_buy_sell | 2026-09-19T14:15:00.000Z | 2026-12-18T14:00:00.000Z | 8640 | 0 | 0 | 0 | `MOVE-USDT.jsonl.gz` |
| MOVE-USDT | spot_taker_buy_sell | 2026-09-19T14:15:00.000Z | 2026-12-18T14:00:00.000Z | 8640 | 0 | 0 | 0 | `MOVE-USDT.jsonl.gz` |
| MOVE-USDT | open_interest_usd | 2026-09-19T14:15:00.000Z | 2026-12-18T14:00:00.000Z | 8612 | 0 | 0 | 0 | `MOVE-USDT.jsonl.gz` |
| MOVE-USDT | liquidations_long_short | 2026-09-19T14:15:00.000Z | 2026-12-18T14:00:00.000Z | 8640 | 0 | 0 | 0 | `MOVE-USDT.jsonl.gz` |
| MOVE-USDT | funding_rate_oi_weighted | 2026-09-19T14:15:00.000Z | 2026-12-18T14:00:00.000Z | 8640 | 0 | 0 | 0 | `MOVE-USDT.jsonl.gz` |
| MTL-USDT | price_ohlc_bingx | 2026-09-18T00:00:00.000Z | 2026-12-18T14:00:00.000Z | 8793 | 0 | 0 | 0 | `MTL-USDT.jsonl.gz` |
| MTL-USDT | futures_taker_buy_sell | 2026-09-19T14:15:00.000Z | 2026-12-18T14:00:00.000Z | 8640 | 0 | 0 | 0 | `MTL-USDT.jsonl.gz` |
| MTL-USDT | spot_taker_buy_sell | 2026-09-19T14:15:00.000Z | 2026-12-18T14:00:00.000Z | 8640 | 0 | 0 | 0 | `MTL-USDT.jsonl.gz` |
| MTL-USDT | open_interest_usd | 2026-09-19T14:15:00.000Z | 2026-12-18T14:00:00.000Z | 8496 | 0 | 0 | 0 | `MTL-USDT.jsonl.gz` |
| MTL-USDT | liquidations_long_short | 2026-09-19T14:15:00.000Z | 2026-12-18T14:00:00.000Z | 8640 | 0 | 0 | 0 | `MTL-USDT.jsonl.gz` |
| MTL-USDT | funding_rate_oi_weighted | 2026-09-19T14:15:00.000Z | 2026-12-18T14:00:00.000Z | 8640 | 0 | 0 | 0 | `MTL-USDT.jsonl.gz` |
| MUBARAK-USDT | price_ohlc_bingx | 2026-09-18T00:00:00.000Z | 2026-12-18T14:00:00.000Z | 8793 | 0 | 0 | 0 | `MUBARAK-USDT.jsonl.gz` |
| MUBARAK-USDT | futures_taker_buy_sell | 2026-09-19T14:15:00.000Z | 2026-12-18T14:00:00.000Z | 8640 | 0 | 0 | 0 | `MUBARAK-USDT.jsonl.gz` |
| MUBARAK-USDT | spot_taker_buy_sell | 2026-09-19T14:15:00.000Z | 2026-12-18T14:00:00.000Z | 8640 | 0 | 0 | 0 | `MUBARAK-USDT.jsonl.gz` |
| MUBARAK-USDT | open_interest_usd | 2026-09-19T14:15:00.000Z | 2026-12-18T14:00:00.000Z | 8617 | 0 | 0 | 0 | `MUBARAK-USDT.jsonl.gz` |
| MUBARAK-USDT | liquidations_long_short | 2026-09-19T14:15:00.000Z | 2026-12-18T14:00:00.000Z | 8640 | 0 | 0 | 0 | `MUBARAK-USDT.jsonl.gz` |
| MUBARAK-USDT | funding_rate_oi_weighted | 2026-09-19T14:15:00.000Z | 2026-12-18T14:00:00.000Z | 8640 | 0 | 0 | 0 | `MUBARAK-USDT.jsonl.gz` |
| MYX-USDT | price_ohlc_bingx | 2026-09-18T00:00:00.000Z | 2026-12-18T14:00:00.000Z | 8793 | 0 | 0 | 0 | `MYX-USDT.jsonl.gz` |
| MYX-USDT | futures_taker_buy_sell | 2026-09-19T14:15:00.000Z | 2026-12-18T14:00:00.000Z | 8640 | 0 | 0 | 0 | `MYX-USDT.jsonl.gz` |
| MYX-USDT | spot_taker_buy_sell | 2026-09-19T14:15:00.000Z | 2026-12-18T14:00:00.000Z | 8640 | 0 | 0 | 0 | `MYX-USDT.jsonl.gz` |
| MYX-USDT | open_interest_usd | 2026-09-19T14:15:00.000Z | 2026-12-18T14:00:00.000Z | 8619 | 0 | 0 | 0 | `MYX-USDT.jsonl.gz` |
| MYX-USDT | liquidations_long_short | 2026-09-19T14:15:00.000Z | 2026-12-18T14:00:00.000Z | 8640 | 0 | 0 | 0 | `MYX-USDT.jsonl.gz` |
| MYX-USDT | funding_rate_oi_weighted | 2026-09-19T14:15:00.000Z | 2026-12-18T14:00:00.000Z | 8640 | 0 | 0 | 0 | `MYX-USDT.jsonl.gz` |
| NAIWA-USDT | price_ohlc_bingx | нет данных | нет данных | 0 | 0 | 0 | 9 | `NAIWA-USDT.jsonl.gz` |
| NAIWA-USDT | futures_taker_buy_sell | 2026-09-19T14:15:00.000Z | 2026-12-18T14:00:00.000Z | 8640 | 0 | 0 | 0 | `NAIWA-USDT.jsonl.gz` |
| NAIWA-USDT | spot_taker_buy_sell | нет данных | нет данных | 0 | 9 | 0 | 0 | `NAIWA-USDT.jsonl.gz` |
| NAIWA-USDT | open_interest_usd | 2026-12-02T12:00:00.000Z | 2026-12-18T14:00:00.000Z | 1545 | 7 | 0 | 0 | `NAIWA-USDT.jsonl.gz` |
| NAIWA-USDT | liquidations_long_short | нет данных | нет данных | 0 | 9 | 0 | 0 | `NAIWA-USDT.jsonl.gz` |
| NAIWA-USDT | funding_rate_oi_weighted | 2026-12-02T12:00:00.000Z | 2026-12-18T14:00:00.000Z | 1545 | 7 | 0 | 0 | `NAIWA-USDT.jsonl.gz` |
| NAORIS-USDT | price_ohlc_bingx | 2026-09-18T00:00:00.000Z | 2026-12-18T14:00:00.000Z | 8793 | 0 | 0 | 0 | `NAORIS-USDT.jsonl.gz` |
| NAORIS-USDT | futures_taker_buy_sell | 2026-09-19T14:15:00.000Z | 2026-12-18T14:00:00.000Z | 8640 | 0 | 0 | 0 | `NAORIS-USDT.jsonl.gz` |
| NAORIS-USDT | spot_taker_buy_sell | 2026-09-19T14:15:00.000Z | 2026-12-18T14:00:00.000Z | 8640 | 0 | 0 | 0 | `NAORIS-USDT.jsonl.gz` |
| NAORIS-USDT | open_interest_usd | 2026-09-19T14:15:00.000Z | 2026-12-18T14:00:00.000Z | 8618 | 0 | 0 | 0 | `NAORIS-USDT.jsonl.gz` |
| NAORIS-USDT | liquidations_long_short | 2026-09-19T14:15:00.000Z | 2026-12-18T14:00:00.000Z | 8640 | 0 | 0 | 0 | `NAORIS-USDT.jsonl.gz` |
| NAORIS-USDT | funding_rate_oi_weighted | 2026-09-19T14:15:00.000Z | 2026-12-18T14:00:00.000Z | 8640 | 0 | 0 | 0 | `NAORIS-USDT.jsonl.gz` |
| NEAR-USDT | price_ohlc_bingx | 2026-09-18T00:00:00.000Z | 2026-12-18T14:00:00.000Z | 8793 | 0 | 0 | 0 | `NEAR-USDT.jsonl.gz` |
| NEAR-USDT | futures_taker_buy_sell | 2026-09-19T14:15:00.000Z | 2026-12-18T14:00:00.000Z | 8640 | 0 | 0 | 0 | `NEAR-USDT.jsonl.gz` |
| NEAR-USDT | spot_taker_buy_sell | 2026-09-19T14:15:00.000Z | 2026-12-18T14:00:00.000Z | 8640 | 0 | 0 | 0 | `NEAR-USDT.jsonl.gz` |
| NEAR-USDT | open_interest_usd | 2026-09-19T14:15:00.000Z | 2026-12-18T14:00:00.000Z | 8619 | 0 | 0 | 0 | `NEAR-USDT.jsonl.gz` |
| NEAR-USDT | liquidations_long_short | 2026-09-19T14:15:00.000Z | 2026-12-18T14:00:00.000Z | 8640 | 0 | 0 | 0 | `NEAR-USDT.jsonl.gz` |
| NEAR-USDT | funding_rate_oi_weighted | 2026-09-19T14:15:00.000Z | 2026-12-18T14:00:00.000Z | 8640 | 0 | 0 | 0 | `NEAR-USDT.jsonl.gz` |
| NEIROCTO-USDT | price_ohlc_bingx | нет данных | нет данных | 0 | 0 | 0 | 9 | `NEIROCTO-USDT.jsonl.gz` |
| NEIROCTO-USDT | futures_taker_buy_sell | 2026-09-19T14:15:00.000Z | 2026-12-18T14:00:00.000Z | 8640 | 0 | 0 | 0 | `NEIROCTO-USDT.jsonl.gz` |
| NEIROCTO-USDT | spot_taker_buy_sell | 2026-09-19T14:15:00.000Z | 2026-12-18T14:00:00.000Z | 8640 | 0 | 0 | 0 | `NEIROCTO-USDT.jsonl.gz` |
| NEIROCTO-USDT | open_interest_usd | 2026-09-19T14:15:00.000Z | 2026-12-18T14:00:00.000Z | 8617 | 0 | 0 | 0 | `NEIROCTO-USDT.jsonl.gz` |
| NEIROCTO-USDT | liquidations_long_short | 2026-09-19T14:15:00.000Z | 2026-12-18T14:00:00.000Z | 8640 | 0 | 0 | 0 | `NEIROCTO-USDT.jsonl.gz` |
| NEIROCTO-USDT | funding_rate_oi_weighted | 2026-09-19T14:15:00.000Z | 2026-12-18T14:00:00.000Z | 8640 | 0 | 0 | 0 | `NEIROCTO-USDT.jsonl.gz` |
| NEO-USDT | price_ohlc_bingx | 2026-09-18T00:00:00.000Z | 2026-12-18T14:00:00.000Z | 8793 | 0 | 0 | 0 | `NEO-USDT.jsonl.gz` |
| NEO-USDT | futures_taker_buy_sell | 2026-09-19T14:15:00.000Z | 2026-12-18T14:00:00.000Z | 8640 | 0 | 0 | 0 | `NEO-USDT.jsonl.gz` |
| NEO-USDT | spot_taker_buy_sell | 2026-09-19T14:15:00.000Z | 2026-12-18T14:00:00.000Z | 8640 | 0 | 0 | 0 | `NEO-USDT.jsonl.gz` |
| NEO-USDT | open_interest_usd | 2026-09-19T14:15:00.000Z | 2026-12-18T14:00:00.000Z | 8619 | 0 | 0 | 0 | `NEO-USDT.jsonl.gz` |
| NEO-USDT | liquidations_long_short | 2026-09-19T14:15:00.000Z | 2026-12-18T14:00:00.000Z | 8640 | 0 | 0 | 0 | `NEO-USDT.jsonl.gz` |
| NEO-USDT | funding_rate_oi_weighted | 2026-09-19T14:15:00.000Z | 2026-12-18T14:00:00.000Z | 8640 | 0 | 0 | 0 | `NEO-USDT.jsonl.gz` |
| NES-USDT | price_ohlc_bingx | 2026-09-18T00:00:00.000Z | 2026-12-18T14:00:00.000Z | 8793 | 0 | 0 | 0 | `NES-USDT.jsonl.gz` |
| NES-USDT | futures_taker_buy_sell | 2026-09-19T14:15:00.000Z | 2026-12-18T14:00:00.000Z | 8640 | 0 | 0 | 0 | `NES-USDT.jsonl.gz` |
| NES-USDT | spot_taker_buy_sell | 2026-09-19T14:15:00.000Z | 2026-12-18T14:00:00.000Z | 8640 | 0 | 0 | 0 | `NES-USDT.jsonl.gz` |
| NES-USDT | open_interest_usd | 2026-09-19T14:15:00.000Z | 2026-12-18T14:00:00.000Z | 8617 | 0 | 0 | 0 | `NES-USDT.jsonl.gz` |
| NES-USDT | liquidations_long_short | 2026-09-19T14:15:00.000Z | 2026-12-18T14:00:00.000Z | 8640 | 0 | 0 | 0 | `NES-USDT.jsonl.gz` |
| NES-USDT | funding_rate_oi_weighted | 2026-09-19T14:15:00.000Z | 2026-12-18T14:00:00.000Z | 8640 | 0 | 0 | 0 | `NES-USDT.jsonl.gz` |
| NIGHT-USDT | price_ohlc_bingx | 2026-09-18T00:00:00.000Z | 2026-12-18T14:00:00.000Z | 8793 | 0 | 0 | 0 | `NIGHT-USDT.jsonl.gz` |
| NIGHT-USDT | futures_taker_buy_sell | 2026-09-19T14:15:00.000Z | 2026-12-18T14:00:00.000Z | 8640 | 0 | 0 | 0 | `NIGHT-USDT.jsonl.gz` |
| NIGHT-USDT | spot_taker_buy_sell | 2026-09-19T14:15:00.000Z | 2026-12-18T14:00:00.000Z | 8640 | 0 | 0 | 0 | `NIGHT-USDT.jsonl.gz` |
| NIGHT-USDT | open_interest_usd | 2026-09-19T14:15:00.000Z | 2026-12-18T14:00:00.000Z | 8617 | 0 | 0 | 0 | `NIGHT-USDT.jsonl.gz` |
| NIGHT-USDT | liquidations_long_short | 2026-09-19T14:15:00.000Z | 2026-12-18T14:00:00.000Z | 8640 | 0 | 0 | 0 | `NIGHT-USDT.jsonl.gz` |
| NIGHT-USDT | funding_rate_oi_weighted | 2026-09-19T14:15:00.000Z | 2026-12-18T14:00:00.000Z | 8640 | 0 | 0 | 0 | `NIGHT-USDT.jsonl.gz` |
| NIL-USDT | price_ohlc_bingx | 2026-09-18T00:00:00.000Z | 2026-12-18T14:00:00.000Z | 8793 | 0 | 0 | 0 | `NIL-USDT.jsonl.gz` |
| NIL-USDT | futures_taker_buy_sell | 2026-09-19T14:15:00.000Z | 2026-12-18T14:00:00.000Z | 8640 | 0 | 0 | 0 | `NIL-USDT.jsonl.gz` |
| NIL-USDT | spot_taker_buy_sell | 2026-09-19T14:15:00.000Z | 2026-12-18T14:00:00.000Z | 8640 | 0 | 0 | 0 | `NIL-USDT.jsonl.gz` |
| NIL-USDT | open_interest_usd | 2026-09-19T14:15:00.000Z | 2026-12-18T14:00:00.000Z | 8601 | 0 | 0 | 0 | `NIL-USDT.jsonl.gz` |
| NIL-USDT | liquidations_long_short | 2026-09-19T14:15:00.000Z | 2026-12-18T14:00:00.000Z | 8640 | 0 | 0 | 0 | `NIL-USDT.jsonl.gz` |
| NIL-USDT | funding_rate_oi_weighted | 2026-09-19T14:15:00.000Z | 2026-12-18T14:15:00.000Z | 8641 | 0 | 0 | 0 | `NIL-USDT.jsonl.gz` |
| NIULAI-USDT | price_ohlc_bingx | нет данных | нет данных | 0 | 0 | 0 | 9 | `NIULAI-USDT.jsonl.gz` |
| NIULAI-USDT | futures_taker_buy_sell | нет данных | нет данных | 0 | 9 | 0 | 0 | `NIULAI-USDT.jsonl.gz` |
| NIULAI-USDT | spot_taker_buy_sell | нет данных | нет данных | 0 | 9 | 0 | 0 | `NIULAI-USDT.jsonl.gz` |
| NIULAI-USDT | open_interest_usd | 2026-09-19T14:30:00.000Z | 2026-12-18T14:15:00.000Z | 8617 | 0 | 0 | 0 | `NIULAI-USDT.jsonl.gz` |
| NIULAI-USDT | liquidations_long_short | нет данных | нет данных | 0 | 9 | 0 | 0 | `NIULAI-USDT.jsonl.gz` |
| NIULAI-USDT | funding_rate_oi_weighted | 2026-09-19T14:30:00.000Z | 2026-12-18T14:15:00.000Z | 8640 | 0 | 0 | 0 | `NIULAI-USDT.jsonl.gz` |
| NMR-USDT | price_ohlc_bingx | 2026-09-18T00:00:00.000Z | 2026-12-18T14:15:00.000Z | 8794 | 0 | 0 | 0 | `NMR-USDT.jsonl.gz` |
| NMR-USDT | futures_taker_buy_sell | 2026-09-19T14:30:00.000Z | 2026-12-18T14:15:00.000Z | 8640 | 0 | 0 | 0 | `NMR-USDT.jsonl.gz` |
| NMR-USDT | spot_taker_buy_sell | 2026-09-19T14:30:00.000Z | 2026-12-18T14:15:00.000Z | 8640 | 0 | 0 | 0 | `NMR-USDT.jsonl.gz` |
| NMR-USDT | open_interest_usd | 2026-09-19T14:30:00.000Z | 2026-12-18T14:15:00.000Z | 8619 | 0 | 0 | 0 | `NMR-USDT.jsonl.gz` |
| NMR-USDT | liquidations_long_short | 2026-09-19T14:30:00.000Z | 2026-12-18T14:15:00.000Z | 8640 | 0 | 0 | 0 | `NMR-USDT.jsonl.gz` |
| NMR-USDT | funding_rate_oi_weighted | 2026-09-19T14:30:00.000Z | 2026-12-18T14:15:00.000Z | 8640 | 0 | 0 | 0 | `NMR-USDT.jsonl.gz` |
| NOMINA-USDT | price_ohlc_bingx | нет данных | нет данных | 0 | 0 | 0 | 9 | `NOMINA-USDT.jsonl.gz` |
| NOMINA-USDT | futures_taker_buy_sell | 2026-09-19T14:30:00.000Z | 2026-12-18T14:15:00.000Z | 8640 | 0 | 0 | 0 | `NOMINA-USDT.jsonl.gz` |
| NOMINA-USDT | spot_taker_buy_sell | нет данных | нет данных | 0 | 9 | 0 | 0 | `NOMINA-USDT.jsonl.gz` |
| NOMINA-USDT | open_interest_usd | нет данных | нет данных | 0 | 9 | 0 | 0 | `NOMINA-USDT.jsonl.gz` |
| NOMINA-USDT | liquidations_long_short | нет данных | нет данных | 0 | 9 | 0 | 0 | `NOMINA-USDT.jsonl.gz` |
| NOMINA-USDT | funding_rate_oi_weighted | нет данных | нет данных | 0 | 9 | 0 | 0 | `NOMINA-USDT.jsonl.gz` |
| NOT-USDT | price_ohlc_bingx | 2026-09-18T00:00:00.000Z | 2026-12-18T14:15:00.000Z | 8794 | 0 | 0 | 0 | `NOT-USDT.jsonl.gz` |
| NOT-USDT | futures_taker_buy_sell | 2026-09-19T14:30:00.000Z | 2026-12-18T14:15:00.000Z | 8640 | 0 | 0 | 0 | `NOT-USDT.jsonl.gz` |
| NOT-USDT | spot_taker_buy_sell | 2026-09-19T14:30:00.000Z | 2026-12-18T14:15:00.000Z | 8640 | 0 | 0 | 0 | `NOT-USDT.jsonl.gz` |
| NOT-USDT | open_interest_usd | 2026-09-19T14:30:00.000Z | 2026-12-18T14:15:00.000Z | 8619 | 0 | 0 | 0 | `NOT-USDT.jsonl.gz` |
| NOT-USDT | liquidations_long_short | 2026-09-19T14:30:00.000Z | 2026-12-18T14:15:00.000Z | 8640 | 0 | 0 | 0 | `NOT-USDT.jsonl.gz` |
| NOT-USDT | funding_rate_oi_weighted | 2026-09-19T14:30:00.000Z | 2026-12-18T14:15:00.000Z | 8640 | 0 | 0 | 0 | `NOT-USDT.jsonl.gz` |
| NULLMASK-USDT | price_ohlc_bingx | нет данных | нет данных | 0 | 0 | 0 | 9 | `NULLMASK-USDT.jsonl.gz` |
| NULLMASK-USDT | futures_taker_buy_sell | 2026-09-19T14:30:00.000Z | 2026-12-18T14:15:00.000Z | 8640 | 0 | 0 | 0 | `NULLMASK-USDT.jsonl.gz` |
| NULLMASK-USDT | spot_taker_buy_sell | нет данных | нет данных | 0 | 9 | 0 | 0 | `NULLMASK-USDT.jsonl.gz` |
| NULLMASK-USDT | open_interest_usd | 2026-09-28T04:45:00.000Z | 2026-12-18T14:15:00.000Z | 7792 | 0 | 0 | 0 | `NULLMASK-USDT.jsonl.gz` |
| NULLMASK-USDT | liquidations_long_short | 2026-10-02T22:00:00.000Z | 2026-12-18T14:15:00.000Z | 7362 | 1 | 0 | 0 | `NULLMASK-USDT.jsonl.gz` |
| NULLMASK-USDT | funding_rate_oi_weighted | 2026-09-28T04:45:00.000Z | 2026-12-18T14:15:00.000Z | 7815 | 0 | 0 | 0 | `NULLMASK-USDT.jsonl.gz` |
| NXPC-USDT | price_ohlc_bingx | 2026-09-18T00:00:00.000Z | 2026-12-18T14:15:00.000Z | 8794 | 0 | 0 | 0 | `NXPC-USDT.jsonl.gz` |
| NXPC-USDT | futures_taker_buy_sell | 2026-09-19T14:30:00.000Z | 2026-12-18T14:15:00.000Z | 8640 | 0 | 0 | 0 | `NXPC-USDT.jsonl.gz` |
| NXPC-USDT | spot_taker_buy_sell | 2026-09-19T14:30:00.000Z | 2026-12-18T14:15:00.000Z | 8640 | 0 | 0 | 0 | `NXPC-USDT.jsonl.gz` |
| NXPC-USDT | open_interest_usd | 2026-09-19T14:30:00.000Z | 2026-12-18T14:15:00.000Z | 8607 | 0 | 0 | 0 | `NXPC-USDT.jsonl.gz` |
| NXPC-USDT | liquidations_long_short | 2026-09-19T14:30:00.000Z | 2026-12-18T14:15:00.000Z | 8640 | 0 | 0 | 0 | `NXPC-USDT.jsonl.gz` |
| NXPC-USDT | funding_rate_oi_weighted | 2026-09-19T14:30:00.000Z | 2026-12-18T14:15:00.000Z | 8640 | 0 | 0 | 0 | `NXPC-USDT.jsonl.gz` |
| O-USDT | price_ohlc_bingx | 2026-09-18T00:00:00.000Z | 2026-12-18T14:15:00.000Z | 8794 | 0 | 0 | 0 | `O-USDT.jsonl.gz` |
| O-USDT | futures_taker_buy_sell | 2026-09-19T14:30:00.000Z | 2026-12-18T14:15:00.000Z | 8640 | 0 | 0 | 0 | `O-USDT.jsonl.gz` |
| O-USDT | spot_taker_buy_sell | 2026-09-19T14:30:00.000Z | 2026-12-18T14:15:00.000Z | 8640 | 0 | 0 | 0 | `O-USDT.jsonl.gz` |
| O-USDT | open_interest_usd | 2026-09-19T14:30:00.000Z | 2026-12-18T14:15:00.000Z | 8619 | 0 | 0 | 0 | `O-USDT.jsonl.gz` |
| O-USDT | liquidations_long_short | 2026-09-19T14:30:00.000Z | 2026-12-18T14:15:00.000Z | 8640 | 0 | 0 | 0 | `O-USDT.jsonl.gz` |
| O-USDT | funding_rate_oi_weighted | 2026-09-19T14:30:00.000Z | 2026-12-18T14:15:00.000Z | 8640 | 0 | 0 | 0 | `O-USDT.jsonl.gz` |
| OFC-USDT | price_ohlc_bingx | 2026-09-18T00:00:00.000Z | 2026-12-18T14:15:00.000Z | 8794 | 0 | 0 | 0 | `OFC-USDT.jsonl.gz` |
| OFC-USDT | futures_taker_buy_sell | 2026-09-19T14:30:00.000Z | 2026-12-18T14:15:00.000Z | 8640 | 0 | 0 | 0 | `OFC-USDT.jsonl.gz` |
| OFC-USDT | spot_taker_buy_sell | 2026-09-19T14:30:00.000Z | 2026-12-18T14:15:00.000Z | 8640 | 0 | 0 | 0 | `OFC-USDT.jsonl.gz` |
| OFC-USDT | open_interest_usd | 2026-09-19T14:30:00.000Z | 2026-12-18T14:15:00.000Z | 8617 | 0 | 0 | 0 | `OFC-USDT.jsonl.gz` |
| OFC-USDT | liquidations_long_short | 2026-09-19T14:30:00.000Z | 2026-12-18T14:15:00.000Z | 8640 | 0 | 0 | 0 | `OFC-USDT.jsonl.gz` |
| OFC-USDT | funding_rate_oi_weighted | 2026-09-19T14:30:00.000Z | 2026-12-18T14:15:00.000Z | 8640 | 0 | 0 | 0 | `OFC-USDT.jsonl.gz` |
| OG-USDT | price_ohlc_bingx | 2026-09-18T00:00:00.000Z | 2026-12-18T14:15:00.000Z | 8794 | 0 | 0 | 0 | `OG-USDT.jsonl.gz` |
| OG-USDT | futures_taker_buy_sell | 2026-09-19T14:30:00.000Z | 2026-12-18T14:15:00.000Z | 8640 | 0 | 0 | 0 | `OG-USDT.jsonl.gz` |
| OG-USDT | spot_taker_buy_sell | 2026-09-19T14:30:00.000Z | 2026-12-18T14:15:00.000Z | 8640 | 0 | 0 | 0 | `OG-USDT.jsonl.gz` |
| OG-USDT | open_interest_usd | 2026-09-19T14:30:00.000Z | 2026-12-18T14:15:00.000Z | 8616 | 0 | 0 | 0 | `OG-USDT.jsonl.gz` |
| OG-USDT | liquidations_long_short | 2026-09-19T14:30:00.000Z | 2026-12-18T14:15:00.000Z | 8640 | 0 | 0 | 0 | `OG-USDT.jsonl.gz` |
| OG-USDT | funding_rate_oi_weighted | 2026-09-19T14:30:00.000Z | 2026-12-18T14:15:00.000Z | 8640 | 0 | 0 | 0 | `OG-USDT.jsonl.gz` |
| OGN-USDT | price_ohlc_bingx | 2026-10-08T19:45:00.000Z | 2026-12-18T14:15:00.000Z | 6795 | 1 | 0 | 0 | `OGN-USDT.jsonl.gz` |
| OGN-USDT | futures_taker_buy_sell | 2026-09-19T14:30:00.000Z | 2026-12-18T14:15:00.000Z | 8640 | 0 | 0 | 0 | `OGN-USDT.jsonl.gz` |
| OGN-USDT | spot_taker_buy_sell | 2026-09-19T14:30:00.000Z | 2026-12-18T14:15:00.000Z | 8640 | 0 | 0 | 0 | `OGN-USDT.jsonl.gz` |
| OGN-USDT | open_interest_usd | 2026-09-19T14:30:00.000Z | 2026-12-18T14:15:00.000Z | 8585 | 0 | 0 | 0 | `OGN-USDT.jsonl.gz` |
| OGN-USDT | liquidations_long_short | 2026-09-19T14:30:00.000Z | 2026-12-18T14:15:00.000Z | 8640 | 0 | 0 | 0 | `OGN-USDT.jsonl.gz` |
| OGN-USDT | funding_rate_oi_weighted | 2026-09-19T14:30:00.000Z | 2026-12-18T14:15:00.000Z | 8640 | 0 | 0 | 0 | `OGN-USDT.jsonl.gz` |
| OKB-USDT | price_ohlc_bingx | 2026-09-18T00:00:00.000Z | 2026-12-18T14:15:00.000Z | 8794 | 0 | 0 | 0 | `OKB-USDT.jsonl.gz` |
| OKB-USDT | futures_taker_buy_sell | 2026-09-19T14:30:00.000Z | 2026-12-18T14:15:00.000Z | 8640 | 0 | 0 | 0 | `OKB-USDT.jsonl.gz` |
| OKB-USDT | spot_taker_buy_sell | 2026-09-19T14:30:00.000Z | 2026-12-18T14:15:00.000Z | 8640 | 0 | 0 | 0 | `OKB-USDT.jsonl.gz` |
| OKB-USDT | open_interest_usd | 2026-09-19T14:30:00.000Z | 2026-12-18T14:15:00.000Z | 8615 | 0 | 0 | 0 | `OKB-USDT.jsonl.gz` |
| OKB-USDT | liquidations_long_short | 2026-09-19T14:30:00.000Z | 2026-12-18T14:15:00.000Z | 8640 | 0 | 0 | 0 | `OKB-USDT.jsonl.gz` |
| OKB-USDT | funding_rate_oi_weighted | 2026-09-19T14:30:00.000Z | 2026-12-18T14:15:00.000Z | 8640 | 0 | 0 | 0 | `OKB-USDT.jsonl.gz` |
| ON-USDT | price_ohlc_bingx | 2026-09-18T00:00:00.000Z | 2026-12-18T14:15:00.000Z | 8794 | 0 | 0 | 0 | `ON-USDT.jsonl.gz` |
| ON-USDT | futures_taker_buy_sell | 2026-09-19T14:30:00.000Z | 2026-12-18T14:15:00.000Z | 8640 | 0 | 0 | 0 | `ON-USDT.jsonl.gz` |
| ON-USDT | spot_taker_buy_sell | 2026-09-19T14:30:00.000Z | 2026-12-18T14:15:00.000Z | 8640 | 0 | 0 | 0 | `ON-USDT.jsonl.gz` |
| ON-USDT | open_interest_usd | 2026-09-19T14:30:00.000Z | 2026-12-18T14:15:00.000Z | 8618 | 0 | 0 | 0 | `ON-USDT.jsonl.gz` |
| ON-USDT | liquidations_long_short | 2026-09-19T14:30:00.000Z | 2026-12-18T14:15:00.000Z | 8640 | 0 | 0 | 0 | `ON-USDT.jsonl.gz` |
| ON-USDT | funding_rate_oi_weighted | 2026-09-19T14:30:00.000Z | 2026-12-18T14:15:00.000Z | 8640 | 0 | 0 | 0 | `ON-USDT.jsonl.gz` |
| ONDO-USDT | price_ohlc_bingx | 2026-09-18T00:00:00.000Z | 2026-12-18T14:15:00.000Z | 8794 | 0 | 0 | 0 | `ONDO-USDT.jsonl.gz` |
| ONDO-USDT | futures_taker_buy_sell | 2026-09-19T14:30:00.000Z | 2026-12-18T14:15:00.000Z | 8640 | 0 | 0 | 0 | `ONDO-USDT.jsonl.gz` |
| ONDO-USDT | spot_taker_buy_sell | 2026-09-19T14:30:00.000Z | 2026-12-18T14:15:00.000Z | 8640 | 0 | 0 | 0 | `ONDO-USDT.jsonl.gz` |
| ONDO-USDT | open_interest_usd | 2026-09-19T14:30:00.000Z | 2026-12-18T14:15:00.000Z | 8618 | 0 | 0 | 0 | `ONDO-USDT.jsonl.gz` |
| ONDO-USDT | liquidations_long_short | 2026-09-19T14:30:00.000Z | 2026-12-18T14:15:00.000Z | 8640 | 0 | 0 | 0 | `ONDO-USDT.jsonl.gz` |
| ONDO-USDT | funding_rate_oi_weighted | 2026-09-19T14:30:00.000Z | 2026-12-18T14:15:00.000Z | 8640 | 0 | 0 | 0 | `ONDO-USDT.jsonl.gz` |
| ONE-USDT | price_ohlc_bingx | 2026-09-18T00:00:00.000Z | 2026-12-18T14:15:00.000Z | 8794 | 0 | 0 | 0 | `ONE-USDT.jsonl.gz` |
| ONE-USDT | futures_taker_buy_sell | 2026-09-19T14:30:00.000Z | 2026-12-18T14:15:00.000Z | 8640 | 0 | 0 | 0 | `ONE-USDT.jsonl.gz` |
| ONE-USDT | spot_taker_buy_sell | 2026-09-19T14:30:00.000Z | 2026-12-18T14:15:00.000Z | 8640 | 0 | 0 | 0 | `ONE-USDT.jsonl.gz` |
| ONE-USDT | open_interest_usd | 2026-09-19T14:30:00.000Z | 2026-12-18T14:15:00.000Z | 8610 | 0 | 0 | 0 | `ONE-USDT.jsonl.gz` |
| ONE-USDT | liquidations_long_short | 2026-09-19T14:30:00.000Z | 2026-12-18T14:15:00.000Z | 8640 | 0 | 0 | 0 | `ONE-USDT.jsonl.gz` |
| ONE-USDT | funding_rate_oi_weighted | 2026-09-19T14:30:00.000Z | 2026-12-18T14:15:00.000Z | 8640 | 0 | 0 | 0 | `ONE-USDT.jsonl.gz` |
| ONG-USDT | price_ohlc_bingx | 2026-09-18T00:00:00.000Z | 2026-12-18T14:15:00.000Z | 8794 | 0 | 0 | 0 | `ONG-USDT.jsonl.gz` |
| ONG-USDT | futures_taker_buy_sell | 2026-09-19T14:30:00.000Z | 2026-12-18T14:15:00.000Z | 8640 | 0 | 0 | 0 | `ONG-USDT.jsonl.gz` |
| ONG-USDT | spot_taker_buy_sell | 2026-09-19T14:30:00.000Z | 2026-12-18T14:15:00.000Z | 8640 | 0 | 0 | 0 | `ONG-USDT.jsonl.gz` |
| ONG-USDT | open_interest_usd | 2026-09-19T14:30:00.000Z | 2026-12-18T14:15:00.000Z | 8419 | 0 | 0 | 0 | `ONG-USDT.jsonl.gz` |
| ONG-USDT | liquidations_long_short | 2026-09-19T14:30:00.000Z | 2026-12-18T14:15:00.000Z | 8640 | 0 | 0 | 0 | `ONG-USDT.jsonl.gz` |
| ONG-USDT | funding_rate_oi_weighted | 2026-09-19T14:30:00.000Z | 2026-12-18T14:15:00.000Z | 8640 | 0 | 0 | 0 | `ONG-USDT.jsonl.gz` |
| ONT-USDT | price_ohlc_bingx | 2026-09-18T00:00:00.000Z | 2026-12-18T14:15:00.000Z | 8794 | 0 | 0 | 0 | `ONT-USDT.jsonl.gz` |
| ONT-USDT | futures_taker_buy_sell | 2026-09-19T14:30:00.000Z | 2026-12-18T14:15:00.000Z | 8640 | 0 | 0 | 0 | `ONT-USDT.jsonl.gz` |
| ONT-USDT | spot_taker_buy_sell | 2026-09-19T14:30:00.000Z | 2026-12-18T14:15:00.000Z | 8640 | 0 | 0 | 0 | `ONT-USDT.jsonl.gz` |
| ONT-USDT | open_interest_usd | 2026-09-19T14:30:00.000Z | 2026-12-18T14:15:00.000Z | 8612 | 0 | 0 | 0 | `ONT-USDT.jsonl.gz` |
| ONT-USDT | liquidations_long_short | 2026-09-19T14:30:00.000Z | 2026-12-18T14:15:00.000Z | 8640 | 0 | 0 | 0 | `ONT-USDT.jsonl.gz` |
| ONT-USDT | funding_rate_oi_weighted | 2026-09-19T14:30:00.000Z | 2026-12-18T14:15:00.000Z | 8640 | 0 | 0 | 0 | `ONT-USDT.jsonl.gz` |
| OP-USDT | price_ohlc_bingx | 2026-09-18T00:00:00.000Z | 2026-12-18T14:15:00.000Z | 8794 | 0 | 0 | 0 | `OP-USDT.jsonl.gz` |
| OP-USDT | futures_taker_buy_sell | 2026-09-19T14:30:00.000Z | 2026-12-18T14:15:00.000Z | 8640 | 0 | 0 | 0 | `OP-USDT.jsonl.gz` |
| OP-USDT | spot_taker_buy_sell | 2026-09-19T14:30:00.000Z | 2026-12-18T14:15:00.000Z | 8640 | 0 | 0 | 0 | `OP-USDT.jsonl.gz` |
| OP-USDT | open_interest_usd | 2026-09-19T14:30:00.000Z | 2026-12-18T14:15:00.000Z | 8619 | 0 | 0 | 0 | `OP-USDT.jsonl.gz` |
| OP-USDT | liquidations_long_short | 2026-09-19T14:30:00.000Z | 2026-12-18T14:15:00.000Z | 8640 | 0 | 0 | 0 | `OP-USDT.jsonl.gz` |
| OP-USDT | funding_rate_oi_weighted | 2026-09-19T14:30:00.000Z | 2026-12-18T14:15:00.000Z | 8640 | 0 | 0 | 0 | `OP-USDT.jsonl.gz` |
| OPENEDEN-USDT | price_ohlc_bingx | нет данных | нет данных | 0 | 0 | 0 | 9 | `OPENEDEN-USDT.jsonl.gz` |
| OPENEDEN-USDT | futures_taker_buy_sell | 2026-09-19T14:30:00.000Z | 2026-12-18T14:15:00.000Z | 8640 | 0 | 0 | 0 | `OPENEDEN-USDT.jsonl.gz` |
| OPENEDEN-USDT | spot_taker_buy_sell | 2026-09-19T14:30:00.000Z | 2026-12-18T14:15:00.000Z | 8640 | 0 | 0 | 0 | `OPENEDEN-USDT.jsonl.gz` |
| OPENEDEN-USDT | open_interest_usd | 2026-09-19T14:30:00.000Z | 2026-12-18T14:15:00.000Z | 8619 | 0 | 0 | 0 | `OPENEDEN-USDT.jsonl.gz` |
| OPENEDEN-USDT | liquidations_long_short | 2026-09-19T14:30:00.000Z | 2026-12-18T14:15:00.000Z | 8640 | 0 | 0 | 0 | `OPENEDEN-USDT.jsonl.gz` |
| OPENEDEN-USDT | funding_rate_oi_weighted | 2026-09-19T14:30:00.000Z | 2026-12-18T14:15:00.000Z | 8640 | 0 | 0 | 0 | `OPENEDEN-USDT.jsonl.gz` |
| OPENLEDGER-USDT | price_ohlc_bingx | нет данных | нет данных | 0 | 0 | 0 | 9 | `OPENLEDGER-USDT.jsonl.gz` |
| OPENLEDGER-USDT | futures_taker_buy_sell | 2026-09-19T14:30:00.000Z | 2026-12-18T14:15:00.000Z | 8640 | 0 | 0 | 0 | `OPENLEDGER-USDT.jsonl.gz` |
| OPENLEDGER-USDT | spot_taker_buy_sell | нет данных | нет данных | 0 | 9 | 0 | 0 | `OPENLEDGER-USDT.jsonl.gz` |
| OPENLEDGER-USDT | open_interest_usd | 2026-09-19T14:30:00.000Z | 2026-12-18T14:15:00.000Z | 8617 | 0 | 0 | 0 | `OPENLEDGER-USDT.jsonl.gz` |
| OPENLEDGER-USDT | liquidations_long_short | нет данных | нет данных | 0 | 9 | 0 | 0 | `OPENLEDGER-USDT.jsonl.gz` |
| OPENLEDGER-USDT | funding_rate_oi_weighted | 2026-09-19T14:30:00.000Z | 2026-12-18T14:15:00.000Z | 8640 | 0 | 0 | 0 | `OPENLEDGER-USDT.jsonl.gz` |
| OPG-USDT | price_ohlc_bingx | 2026-09-18T00:00:00.000Z | 2026-12-18T14:15:00.000Z | 8794 | 0 | 0 | 0 | `OPG-USDT.jsonl.gz` |
| OPG-USDT | futures_taker_buy_sell | 2026-09-19T14:30:00.000Z | 2026-12-18T14:15:00.000Z | 8640 | 0 | 0 | 0 | `OPG-USDT.jsonl.gz` |
| OPG-USDT | spot_taker_buy_sell | 2026-09-19T14:30:00.000Z | 2026-12-18T14:15:00.000Z | 8640 | 0 | 0 | 0 | `OPG-USDT.jsonl.gz` |
| OPG-USDT | open_interest_usd | 2026-09-19T14:30:00.000Z | 2026-12-18T14:15:00.000Z | 8601 | 0 | 0 | 0 | `OPG-USDT.jsonl.gz` |
| OPG-USDT | liquidations_long_short | 2026-09-19T14:30:00.000Z | 2026-12-18T14:15:00.000Z | 8640 | 0 | 0 | 0 | `OPG-USDT.jsonl.gz` |
| OPG-USDT | funding_rate_oi_weighted | 2026-09-19T14:30:00.000Z | 2026-12-18T14:15:00.000Z | 8640 | 0 | 0 | 0 | `OPG-USDT.jsonl.gz` |
| OPN-USDT | price_ohlc_bingx | 2026-09-18T00:00:00.000Z | 2026-12-18T14:15:00.000Z | 8794 | 0 | 0 | 0 | `OPN-USDT.jsonl.gz` |
| OPN-USDT | futures_taker_buy_sell | 2026-09-19T14:30:00.000Z | 2026-12-18T14:15:00.000Z | 8640 | 0 | 0 | 0 | `OPN-USDT.jsonl.gz` |
| OPN-USDT | spot_taker_buy_sell | 2026-09-19T14:30:00.000Z | 2026-12-18T14:15:00.000Z | 8640 | 0 | 0 | 0 | `OPN-USDT.jsonl.gz` |
| OPN-USDT | open_interest_usd | 2026-09-19T14:30:00.000Z | 2026-12-18T14:15:00.000Z | 8608 | 0 | 0 | 0 | `OPN-USDT.jsonl.gz` |
| OPN-USDT | liquidations_long_short | 2026-09-19T14:30:00.000Z | 2026-12-18T14:15:00.000Z | 8640 | 0 | 0 | 0 | `OPN-USDT.jsonl.gz` |
| OPN-USDT | funding_rate_oi_weighted | 2026-09-19T14:30:00.000Z | 2026-12-18T14:15:00.000Z | 8640 | 0 | 0 | 0 | `OPN-USDT.jsonl.gz` |
| ORCA-USDT | price_ohlc_bingx | 2026-09-18T00:00:00.000Z | 2026-12-18T14:15:00.000Z | 8794 | 0 | 0 | 0 | `ORCA-USDT.jsonl.gz` |
| ORCA-USDT | futures_taker_buy_sell | 2026-09-19T14:30:00.000Z | 2026-12-18T14:15:00.000Z | 8640 | 0 | 0 | 0 | `ORCA-USDT.jsonl.gz` |
| ORCA-USDT | spot_taker_buy_sell | 2026-09-19T14:30:00.000Z | 2026-12-18T14:15:00.000Z | 8640 | 0 | 0 | 0 | `ORCA-USDT.jsonl.gz` |
| ORCA-USDT | open_interest_usd | 2026-09-19T14:30:00.000Z | 2026-12-18T14:15:00.000Z | 8616 | 0 | 0 | 0 | `ORCA-USDT.jsonl.gz` |
| ORCA-USDT | liquidations_long_short | 2026-09-19T14:30:00.000Z | 2026-12-18T14:15:00.000Z | 8640 | 0 | 0 | 0 | `ORCA-USDT.jsonl.gz` |
| ORCA-USDT | funding_rate_oi_weighted | 2026-09-19T14:30:00.000Z | 2026-12-18T14:15:00.000Z | 8640 | 0 | 0 | 0 | `ORCA-USDT.jsonl.gz` |
| ORDER-USDT | price_ohlc_bingx | 2026-09-18T00:00:00.000Z | 2026-12-18T14:15:00.000Z | 8794 | 0 | 0 | 0 | `ORDER-USDT.jsonl.gz` |
| ORDER-USDT | futures_taker_buy_sell | 2026-09-19T14:30:00.000Z | 2026-12-18T14:15:00.000Z | 8640 | 0 | 0 | 0 | `ORDER-USDT.jsonl.gz` |
| ORDER-USDT | spot_taker_buy_sell | 2026-09-19T14:30:00.000Z | 2026-12-18T14:15:00.000Z | 8640 | 0 | 0 | 0 | `ORDER-USDT.jsonl.gz` |
| ORDER-USDT | open_interest_usd | 2026-09-19T14:30:00.000Z | 2026-12-18T14:15:00.000Z | 8612 | 0 | 0 | 0 | `ORDER-USDT.jsonl.gz` |
| ORDER-USDT | liquidations_long_short | 2026-09-19T14:30:00.000Z | 2026-12-18T14:15:00.000Z | 8640 | 0 | 0 | 0 | `ORDER-USDT.jsonl.gz` |
| ORDER-USDT | funding_rate_oi_weighted | 2026-09-19T14:30:00.000Z | 2026-12-18T14:15:00.000Z | 8640 | 0 | 0 | 0 | `ORDER-USDT.jsonl.gz` |
| ORDI-USDT | price_ohlc_bingx | 2026-09-18T00:00:00.000Z | 2026-12-18T14:15:00.000Z | 8794 | 0 | 0 | 0 | `ORDI-USDT.jsonl.gz` |
| ORDI-USDT | futures_taker_buy_sell | 2026-09-19T14:30:00.000Z | 2026-12-18T14:15:00.000Z | 8640 | 0 | 0 | 0 | `ORDI-USDT.jsonl.gz` |
| ORDI-USDT | spot_taker_buy_sell | 2026-09-19T14:30:00.000Z | 2026-12-18T14:15:00.000Z | 8640 | 0 | 0 | 0 | `ORDI-USDT.jsonl.gz` |
| ORDI-USDT | open_interest_usd | 2026-09-19T14:30:00.000Z | 2026-12-18T14:15:00.000Z | 8618 | 0 | 0 | 0 | `ORDI-USDT.jsonl.gz` |
| ORDI-USDT | liquidations_long_short | 2026-09-19T14:30:00.000Z | 2026-12-18T14:15:00.000Z | 8640 | 0 | 0 | 0 | `ORDI-USDT.jsonl.gz` |
| ORDI-USDT | funding_rate_oi_weighted | 2026-09-19T14:30:00.000Z | 2026-12-18T14:15:00.000Z | 8640 | 0 | 0 | 0 | `ORDI-USDT.jsonl.gz` |
| PARTI-USDT | price_ohlc_bingx | 2026-09-18T00:00:00.000Z | 2026-12-18T14:15:00.000Z | 8794 | 0 | 0 | 0 | `PARTI-USDT.jsonl.gz` |
| PARTI-USDT | futures_taker_buy_sell | 2026-09-19T14:30:00.000Z | 2026-12-18T14:15:00.000Z | 8640 | 0 | 0 | 0 | `PARTI-USDT.jsonl.gz` |
| PARTI-USDT | spot_taker_buy_sell | 2026-09-19T14:30:00.000Z | 2026-12-18T14:15:00.000Z | 8640 | 0 | 0 | 0 | `PARTI-USDT.jsonl.gz` |
| PARTI-USDT | open_interest_usd | 2026-09-19T14:30:00.000Z | 2026-12-18T14:15:00.000Z | 8619 | 0 | 0 | 0 | `PARTI-USDT.jsonl.gz` |
| PARTI-USDT | liquidations_long_short | 2026-09-19T14:30:00.000Z | 2026-12-18T14:15:00.000Z | 8640 | 0 | 0 | 0 | `PARTI-USDT.jsonl.gz` |
| PARTI-USDT | funding_rate_oi_weighted | 2026-09-19T14:30:00.000Z | 2026-12-18T14:15:00.000Z | 8640 | 0 | 0 | 0 | `PARTI-USDT.jsonl.gz` |
| PAXG-USDT | price_ohlc_bingx | нет данных | нет данных | 0 | 0 | 0 | 11 | `PAXG-USDT.jsonl.gz` |
| PAXG-USDT | futures_taker_buy_sell | 2026-09-19T14:45:00.000Z | 2026-12-18T14:30:00.000Z | 8640 | 0 | 0 | 0 | `PAXG-USDT.jsonl.gz` |
| PAXG-USDT | spot_taker_buy_sell | 2026-09-19T14:45:00.000Z | 2026-12-18T14:30:00.000Z | 8640 | 0 | 0 | 1 | `PAXG-USDT.jsonl.gz` |
| PAXG-USDT | open_interest_usd | 2026-09-19T14:45:00.000Z | 2026-12-18T14:30:00.000Z | 8619 | 0 | 0 | 0 | `PAXG-USDT.jsonl.gz` |
| PAXG-USDT | liquidations_long_short | 2026-09-19T14:45:00.000Z | 2026-12-18T14:30:00.000Z | 8640 | 0 | 0 | 0 | `PAXG-USDT.jsonl.gz` |
| PAXG-USDT | funding_rate_oi_weighted | 2026-09-19T14:45:00.000Z | 2026-12-18T14:30:00.000Z | 8640 | 0 | 0 | 0 | `PAXG-USDT.jsonl.gz` |
| PEARL-USDT | price_ohlc_bingx | нет данных | нет данных | 0 | 9 | 0 | 0 | `PEARL-USDT.jsonl.gz` |
| PEARL-USDT | futures_taker_buy_sell | 2026-09-19T14:45:00.000Z | 2026-12-18T14:30:00.000Z | 8640 | 0 | 0 | 0 | `PEARL-USDT.jsonl.gz` |
| PEARL-USDT | spot_taker_buy_sell | 2026-09-19T14:45:00.000Z | 2026-12-18T14:30:00.000Z | 8640 | 0 | 0 | 0 | `PEARL-USDT.jsonl.gz` |
| PEARL-USDT | open_interest_usd | 2026-10-09T12:00:00.000Z | 2026-12-18T14:30:00.000Z | 6709 | 2 | 0 | 1 | `PEARL-USDT.jsonl.gz` |
| PEARL-USDT | liquidations_long_short | 2026-10-08T12:00:00.000Z | 2026-12-18T14:30:00.000Z | 6827 | 1 | 0 | 0 | `PEARL-USDT.jsonl.gz` |
| PEARL-USDT | funding_rate_oi_weighted | 2026-10-09T12:00:00.000Z | 2026-12-18T14:30:00.000Z | 6731 | 2 | 0 | 0 | `PEARL-USDT.jsonl.gz` |
| PENDLE-USDT | price_ohlc_bingx | 2026-09-18T00:00:00.000Z | 2026-12-18T14:30:00.000Z | 8795 | 0 | 0 | 0 | `PENDLE-USDT.jsonl.gz` |
| PENDLE-USDT | futures_taker_buy_sell | 2026-09-19T14:45:00.000Z | 2026-12-18T14:30:00.000Z | 8640 | 0 | 0 | 0 | `PENDLE-USDT.jsonl.gz` |
| PENDLE-USDT | spot_taker_buy_sell | 2026-09-19T14:45:00.000Z | 2026-12-18T14:30:00.000Z | 8640 | 0 | 0 | 0 | `PENDLE-USDT.jsonl.gz` |
| PENDLE-USDT | open_interest_usd | 2026-09-19T14:45:00.000Z | 2026-12-18T14:30:00.000Z | 8619 | 0 | 0 | 0 | `PENDLE-USDT.jsonl.gz` |
| PENDLE-USDT | liquidations_long_short | 2026-09-19T14:45:00.000Z | 2026-12-18T14:30:00.000Z | 8640 | 0 | 0 | 0 | `PENDLE-USDT.jsonl.gz` |
| PENDLE-USDT | funding_rate_oi_weighted | 2026-09-19T14:45:00.000Z | 2026-12-18T14:30:00.000Z | 8640 | 0 | 0 | 0 | `PENDLE-USDT.jsonl.gz` |
| PENGU-USDT | price_ohlc_bingx | 2026-09-18T00:00:00.000Z | 2026-12-18T14:30:00.000Z | 8795 | 0 | 0 | 0 | `PENGU-USDT.jsonl.gz` |
| PENGU-USDT | futures_taker_buy_sell | 2026-09-19T14:45:00.000Z | 2026-12-18T14:30:00.000Z | 8640 | 0 | 0 | 0 | `PENGU-USDT.jsonl.gz` |
| PENGU-USDT | spot_taker_buy_sell | 2026-09-19T14:45:00.000Z | 2026-12-18T14:30:00.000Z | 8640 | 0 | 0 | 0 | `PENGU-USDT.jsonl.gz` |
| PENGU-USDT | open_interest_usd | 2026-09-19T14:45:00.000Z | 2026-12-18T14:30:00.000Z | 8619 | 0 | 0 | 0 | `PENGU-USDT.jsonl.gz` |
| PENGU-USDT | liquidations_long_short | 2026-09-19T14:45:00.000Z | 2026-12-18T14:30:00.000Z | 8640 | 0 | 0 | 0 | `PENGU-USDT.jsonl.gz` |
| PENGU-USDT | funding_rate_oi_weighted | 2026-09-19T14:45:00.000Z | 2026-12-18T14:30:00.000Z | 8640 | 0 | 0 | 0 | `PENGU-USDT.jsonl.gz` |
| PEOPLE-USDT | price_ohlc_bingx | 2026-09-18T00:00:00.000Z | 2026-12-18T14:30:00.000Z | 8795 | 0 | 0 | 0 | `PEOPLE-USDT.jsonl.gz` |
| PEOPLE-USDT | futures_taker_buy_sell | 2026-09-19T14:45:00.000Z | 2026-12-18T14:30:00.000Z | 8640 | 0 | 0 | 0 | `PEOPLE-USDT.jsonl.gz` |
| PEOPLE-USDT | spot_taker_buy_sell | 2026-09-19T14:45:00.000Z | 2026-12-18T14:30:00.000Z | 8640 | 0 | 0 | 0 | `PEOPLE-USDT.jsonl.gz` |
| PEOPLE-USDT | open_interest_usd | 2026-09-19T14:45:00.000Z | 2026-12-18T14:30:00.000Z | 8618 | 0 | 0 | 0 | `PEOPLE-USDT.jsonl.gz` |
| PEOPLE-USDT | liquidations_long_short | 2026-09-19T14:45:00.000Z | 2026-12-18T14:30:00.000Z | 8640 | 0 | 0 | 0 | `PEOPLE-USDT.jsonl.gz` |
| PEOPLE-USDT | funding_rate_oi_weighted | 2026-09-19T14:45:00.000Z | 2026-12-18T14:30:00.000Z | 8640 | 0 | 0 | 0 | `PEOPLE-USDT.jsonl.gz` |
| PHA-USDT | price_ohlc_bingx | 2026-09-18T00:00:00.000Z | 2026-12-18T14:30:00.000Z | 8795 | 0 | 0 | 0 | `PHA-USDT.jsonl.gz` |
| PHA-USDT | futures_taker_buy_sell | 2026-09-19T14:45:00.000Z | 2026-12-18T14:30:00.000Z | 8640 | 0 | 0 | 0 | `PHA-USDT.jsonl.gz` |
| PHA-USDT | spot_taker_buy_sell | 2026-09-19T14:45:00.000Z | 2026-12-18T14:30:00.000Z | 8640 | 0 | 0 | 0 | `PHA-USDT.jsonl.gz` |
| PHA-USDT | open_interest_usd | 2026-09-19T14:45:00.000Z | 2026-12-18T14:30:00.000Z | 8617 | 0 | 0 | 0 | `PHA-USDT.jsonl.gz` |
| PHA-USDT | liquidations_long_short | 2026-09-19T14:45:00.000Z | 2026-12-18T14:30:00.000Z | 8640 | 0 | 0 | 0 | `PHA-USDT.jsonl.gz` |
| PHA-USDT | funding_rate_oi_weighted | 2026-09-19T14:45:00.000Z | 2026-12-18T14:30:00.000Z | 8640 | 0 | 0 | 0 | `PHA-USDT.jsonl.gz` |
| PHAROS-USDT | price_ohlc_bingx | нет данных | нет данных | 0 | 0 | 0 | 9 | `PHAROS-USDT.jsonl.gz` |
| PHAROS-USDT | futures_taker_buy_sell | 2026-09-19T14:45:00.000Z | 2026-12-18T14:30:00.000Z | 8640 | 0 | 0 | 0 | `PHAROS-USDT.jsonl.gz` |
| PHAROS-USDT | spot_taker_buy_sell | нет данных | нет данных | 0 | 9 | 0 | 0 | `PHAROS-USDT.jsonl.gz` |
| PHAROS-USDT | open_interest_usd | 2026-09-19T14:45:00.000Z | 2026-12-18T14:30:00.000Z | 8615 | 0 | 0 | 0 | `PHAROS-USDT.jsonl.gz` |
| PHAROS-USDT | liquidations_long_short | 2026-09-19T14:45:00.000Z | 2026-12-18T14:30:00.000Z | 8640 | 0 | 0 | 0 | `PHAROS-USDT.jsonl.gz` |
| PHAROS-USDT | funding_rate_oi_weighted | 2026-09-19T14:45:00.000Z | 2026-12-18T14:30:00.000Z | 8640 | 0 | 0 | 0 | `PHAROS-USDT.jsonl.gz` |
| PI-USDT | price_ohlc_bingx | нет данных | нет данных | 0 | 0 | 0 | 9 | `PI-USDT.jsonl.gz` |
| PI-USDT | futures_taker_buy_sell | нет данных | нет данных | 0 | 9 | 0 | 0 | `PI-USDT.jsonl.gz` |
| PI-USDT | spot_taker_buy_sell | нет данных | нет данных | 0 | 9 | 0 | 0 | `PI-USDT.jsonl.gz` |
| PI-USDT | open_interest_usd | нет данных | нет данных | 0 | 9 | 0 | 0 | `PI-USDT.jsonl.gz` |
| PI-USDT | liquidations_long_short | нет данных | нет данных | 0 | 9 | 0 | 0 | `PI-USDT.jsonl.gz` |
| PI-USDT | funding_rate_oi_weighted | нет данных | нет данных | 0 | 9 | 0 | 0 | `PI-USDT.jsonl.gz` |
| PIEVERSE-USDT | price_ohlc_bingx | 2026-09-18T00:00:00.000Z | 2026-12-18T14:30:00.000Z | 8795 | 0 | 0 | 0 | `PIEVERSE-USDT.jsonl.gz` |
| PIEVERSE-USDT | futures_taker_buy_sell | 2026-09-19T14:45:00.000Z | 2026-12-18T14:30:00.000Z | 8640 | 0 | 0 | 0 | `PIEVERSE-USDT.jsonl.gz` |
| PIEVERSE-USDT | spot_taker_buy_sell | 2026-09-19T14:45:00.000Z | 2026-12-18T14:30:00.000Z | 8640 | 0 | 0 | 0 | `PIEVERSE-USDT.jsonl.gz` |
| PIEVERSE-USDT | open_interest_usd | 2026-09-19T14:45:00.000Z | 2026-12-18T14:30:00.000Z | 8619 | 0 | 0 | 0 | `PIEVERSE-USDT.jsonl.gz` |
| PIEVERSE-USDT | liquidations_long_short | 2026-09-19T14:45:00.000Z | 2026-12-18T14:30:00.000Z | 8640 | 0 | 0 | 0 | `PIEVERSE-USDT.jsonl.gz` |
| PIEVERSE-USDT | funding_rate_oi_weighted | 2026-09-19T14:45:00.000Z | 2026-12-18T14:30:00.000Z | 8640 | 0 | 0 | 0 | `PIEVERSE-USDT.jsonl.gz` |
| PIPPIN-USDT | price_ohlc_bingx | 2026-09-18T00:00:00.000Z | 2026-12-18T14:45:00.000Z | 8796 | 0 | 0 | 0 | `PIPPIN-USDT.jsonl.gz` |
| PIPPIN-USDT | futures_taker_buy_sell | 2026-09-19T15:00:00.000Z | 2026-12-18T14:45:00.000Z | 8640 | 0 | 0 | 0 | `PIPPIN-USDT.jsonl.gz` |
| PIPPIN-USDT | spot_taker_buy_sell | 2026-09-19T15:00:00.000Z | 2026-12-18T14:45:00.000Z | 8640 | 0 | 0 | 0 | `PIPPIN-USDT.jsonl.gz` |
| PIPPIN-USDT | open_interest_usd | 2026-09-19T15:00:00.000Z | 2026-12-18T14:45:00.000Z | 8619 | 0 | 0 | 0 | `PIPPIN-USDT.jsonl.gz` |
| PIPPIN-USDT | liquidations_long_short | 2026-09-19T15:00:00.000Z | 2026-12-18T14:45:00.000Z | 8640 | 0 | 0 | 0 | `PIPPIN-USDT.jsonl.gz` |
| PIPPIN-USDT | funding_rate_oi_weighted | 2026-09-19T15:00:00.000Z | 2026-12-18T14:45:00.000Z | 8640 | 0 | 0 | 0 | `PIPPIN-USDT.jsonl.gz` |
| PIXEL-USDT | price_ohlc_bingx | 2026-09-18T00:00:00.000Z | 2026-12-18T15:00:00.000Z | 8797 | 0 | 0 | 0 | `PIXEL-USDT.jsonl.gz` |
| PIXEL-USDT | futures_taker_buy_sell | 2026-09-19T15:15:00.000Z | 2026-12-18T15:00:00.000Z | 8640 | 0 | 0 | 0 | `PIXEL-USDT.jsonl.gz` |
| PIXEL-USDT | spot_taker_buy_sell | 2026-09-19T15:15:00.000Z | 2026-12-18T15:00:00.000Z | 8640 | 0 | 0 | 0 | `PIXEL-USDT.jsonl.gz` |
| PIXEL-USDT | open_interest_usd | 2026-09-19T15:15:00.000Z | 2026-12-18T15:00:00.000Z | 8612 | 0 | 0 | 0 | `PIXEL-USDT.jsonl.gz` |
| PIXEL-USDT | liquidations_long_short | 2026-09-19T15:15:00.000Z | 2026-12-18T15:00:00.000Z | 8640 | 0 | 0 | 0 | `PIXEL-USDT.jsonl.gz` |
| PIXEL-USDT | funding_rate_oi_weighted | 2026-09-19T15:15:00.000Z | 2026-12-18T15:00:00.000Z | 8640 | 0 | 0 | 2 | `PIXEL-USDT.jsonl.gz` |
| PLAYSOUT-USDT | price_ohlc_bingx | нет данных | нет данных | 0 | 0 | 0 | 9 | `PLAYSOUT-USDT.jsonl.gz` |
| PLAYSOUT-USDT | futures_taker_buy_sell | 2026-09-19T15:15:00.000Z | 2026-12-18T15:00:00.000Z | 8640 | 0 | 0 | 0 | `PLAYSOUT-USDT.jsonl.gz` |
| PLAYSOUT-USDT | spot_taker_buy_sell | нет данных | нет данных | 0 | 9 | 0 | 0 | `PLAYSOUT-USDT.jsonl.gz` |
| PLAYSOUT-USDT | open_interest_usd | 2026-09-19T15:15:00.000Z | 2026-12-18T15:00:00.000Z | 8617 | 0 | 0 | 1 | `PLAYSOUT-USDT.jsonl.gz` |
| PLAYSOUT-USDT | liquidations_long_short | 2026-09-19T15:15:00.000Z | 2026-12-18T15:00:00.000Z | 8640 | 0 | 0 | 1 | `PLAYSOUT-USDT.jsonl.gz` |
| PLAYSOUT-USDT | funding_rate_oi_weighted | 2026-09-19T15:15:00.000Z | 2026-12-18T15:00:00.000Z | 8640 | 0 | 0 | 0 | `PLAYSOUT-USDT.jsonl.gz` |
| PLUME-USDT | price_ohlc_bingx | 2026-09-18T00:00:00.000Z | 2026-12-18T15:00:00.000Z | 8797 | 0 | 0 | 1 | `PLUME-USDT.jsonl.gz` |
| PLUME-USDT | futures_taker_buy_sell | 2026-09-19T15:15:00.000Z | 2026-12-18T15:00:00.000Z | 8640 | 0 | 0 | 0 | `PLUME-USDT.jsonl.gz` |
| PLUME-USDT | spot_taker_buy_sell | 2026-09-19T15:15:00.000Z | 2026-12-18T15:00:00.000Z | 8640 | 0 | 0 | 0 | `PLUME-USDT.jsonl.gz` |
| PLUME-USDT | open_interest_usd | 2026-09-19T15:15:00.000Z | 2026-12-18T15:00:00.000Z | 8604 | 0 | 0 | 0 | `PLUME-USDT.jsonl.gz` |
| PLUME-USDT | liquidations_long_short | 2026-09-19T15:15:00.000Z | 2026-12-18T15:00:00.000Z | 8640 | 0 | 0 | 0 | `PLUME-USDT.jsonl.gz` |
| PLUME-USDT | funding_rate_oi_weighted | 2026-09-19T15:15:00.000Z | 2026-12-18T15:00:00.000Z | 8640 | 0 | 0 | 0 | `PLUME-USDT.jsonl.gz` |
| POL-USDT | price_ohlc_bingx | 2026-09-18T00:00:00.000Z | 2026-12-18T15:00:00.000Z | 8797 | 0 | 0 | 0 | `POL-USDT.jsonl.gz` |
| POL-USDT | futures_taker_buy_sell | 2026-09-19T15:15:00.000Z | 2026-12-18T15:00:00.000Z | 8640 | 0 | 0 | 0 | `POL-USDT.jsonl.gz` |
| POL-USDT | spot_taker_buy_sell | 2026-09-19T15:15:00.000Z | 2026-12-18T15:00:00.000Z | 8640 | 0 | 0 | 0 | `POL-USDT.jsonl.gz` |
| POL-USDT | open_interest_usd | 2026-09-19T15:15:00.000Z | 2026-12-18T15:00:00.000Z | 8619 | 0 | 0 | 0 | `POL-USDT.jsonl.gz` |
| POL-USDT | liquidations_long_short | 2026-09-19T15:15:00.000Z | 2026-12-18T15:00:00.000Z | 8640 | 0 | 0 | 0 | `POL-USDT.jsonl.gz` |
| POL-USDT | funding_rate_oi_weighted | 2026-09-19T15:15:00.000Z | 2026-12-18T15:00:00.000Z | 8640 | 0 | 0 | 0 | `POL-USDT.jsonl.gz` |
| POLYX-USDT | price_ohlc_bingx | 2026-09-18T00:00:00.000Z | 2026-12-18T15:00:00.000Z | 8797 | 0 | 0 | 0 | `POLYX-USDT.jsonl.gz` |
| POLYX-USDT | futures_taker_buy_sell | 2026-09-19T15:15:00.000Z | 2026-12-18T15:00:00.000Z | 8640 | 0 | 0 | 0 | `POLYX-USDT.jsonl.gz` |
| POLYX-USDT | spot_taker_buy_sell | 2026-09-19T15:15:00.000Z | 2026-12-18T15:00:00.000Z | 8640 | 0 | 0 | 0 | `POLYX-USDT.jsonl.gz` |
| POLYX-USDT | open_interest_usd | 2026-09-19T15:15:00.000Z | 2026-12-18T15:00:00.000Z | 8592 | 0 | 0 | 0 | `POLYX-USDT.jsonl.gz` |
| POLYX-USDT | liquidations_long_short | 2026-09-19T15:15:00.000Z | 2026-12-18T15:00:00.000Z | 8640 | 0 | 0 | 0 | `POLYX-USDT.jsonl.gz` |
| POLYX-USDT | funding_rate_oi_weighted | 2026-09-19T15:15:00.000Z | 2026-12-18T15:00:00.000Z | 8640 | 0 | 0 | 0 | `POLYX-USDT.jsonl.gz` |
| PONS-USDT | price_ohlc_bingx | 2026-09-18T00:00:00.000Z | 2026-12-18T15:00:00.000Z | 8797 | 0 | 0 | 0 | `PONS-USDT.jsonl.gz` |
| PONS-USDT | futures_taker_buy_sell | 2026-09-19T15:15:00.000Z | 2026-12-18T15:00:00.000Z | 8640 | 0 | 0 | 0 | `PONS-USDT.jsonl.gz` |
| PONS-USDT | spot_taker_buy_sell | 2026-09-19T15:15:00.000Z | 2026-12-18T15:00:00.000Z | 8640 | 0 | 0 | 0 | `PONS-USDT.jsonl.gz` |
| PONS-USDT | open_interest_usd | 2026-09-19T15:15:00.000Z | 2026-12-18T15:00:00.000Z | 8619 | 0 | 0 | 0 | `PONS-USDT.jsonl.gz` |
| PONS-USDT | liquidations_long_short | 2026-09-19T15:15:00.000Z | 2026-12-18T15:00:00.000Z | 8640 | 0 | 0 | 0 | `PONS-USDT.jsonl.gz` |
| PONS-USDT | funding_rate_oi_weighted | 2026-09-19T15:15:00.000Z | 2026-12-18T15:00:00.000Z | 8640 | 0 | 0 | 0 | `PONS-USDT.jsonl.gz` |
| POPCAT-USDT | price_ohlc_bingx | 2026-09-18T00:00:00.000Z | 2026-12-18T15:00:00.000Z | 8797 | 0 | 0 | 0 | `POPCAT-USDT.jsonl.gz` |
| POPCAT-USDT | futures_taker_buy_sell | 2026-09-19T15:15:00.000Z | 2026-12-18T15:00:00.000Z | 8640 | 0 | 0 | 0 | `POPCAT-USDT.jsonl.gz` |
| POPCAT-USDT | spot_taker_buy_sell | 2026-09-19T15:15:00.000Z | 2026-12-18T15:00:00.000Z | 8640 | 0 | 0 | 0 | `POPCAT-USDT.jsonl.gz` |
| POPCAT-USDT | open_interest_usd | 2026-09-19T15:15:00.000Z | 2026-12-18T15:00:00.000Z | 8619 | 0 | 0 | 0 | `POPCAT-USDT.jsonl.gz` |
| POPCAT-USDT | liquidations_long_short | 2026-09-19T15:15:00.000Z | 2026-12-18T15:00:00.000Z | 8640 | 0 | 0 | 0 | `POPCAT-USDT.jsonl.gz` |
| POPCAT-USDT | funding_rate_oi_weighted | 2026-09-19T15:15:00.000Z | 2026-12-18T15:00:00.000Z | 8640 | 0 | 0 | 0 | `POPCAT-USDT.jsonl.gz` |
| PORTAL-USDT | price_ohlc_bingx | 2026-09-18T00:00:00.000Z | 2026-12-18T15:00:00.000Z | 8797 | 0 | 0 | 0 | `PORTAL-USDT.jsonl.gz` |
| PORTAL-USDT | futures_taker_buy_sell | 2026-09-19T15:15:00.000Z | 2026-12-18T15:00:00.000Z | 8640 | 0 | 0 | 0 | `PORTAL-USDT.jsonl.gz` |
| PORTAL-USDT | spot_taker_buy_sell | 2026-09-19T15:15:00.000Z | 2026-12-18T15:00:00.000Z | 8640 | 0 | 0 | 0 | `PORTAL-USDT.jsonl.gz` |
| PORTAL-USDT | open_interest_usd | 2026-09-19T15:15:00.000Z | 2026-12-18T15:00:00.000Z | 8611 | 0 | 0 | 0 | `PORTAL-USDT.jsonl.gz` |
| PORTAL-USDT | liquidations_long_short | 2026-09-19T15:15:00.000Z | 2026-12-18T15:00:00.000Z | 8640 | 0 | 0 | 0 | `PORTAL-USDT.jsonl.gz` |
| PORTAL-USDT | funding_rate_oi_weighted | 2026-09-19T15:15:00.000Z | 2026-12-18T15:00:00.000Z | 8640 | 0 | 0 | 0 | `PORTAL-USDT.jsonl.gz` |
| POWER-USDT | price_ohlc_bingx | 2026-09-18T00:00:00.000Z | 2026-12-18T15:00:00.000Z | 8797 | 0 | 0 | 0 | `POWER-USDT.jsonl.gz` |
| POWER-USDT | futures_taker_buy_sell | 2026-09-19T15:15:00.000Z | 2026-12-18T15:00:00.000Z | 8640 | 0 | 0 | 0 | `POWER-USDT.jsonl.gz` |
| POWER-USDT | spot_taker_buy_sell | 2026-09-19T15:15:00.000Z | 2026-12-18T15:00:00.000Z | 8640 | 0 | 0 | 0 | `POWER-USDT.jsonl.gz` |
| POWER-USDT | open_interest_usd | 2026-09-19T15:15:00.000Z | 2026-12-18T15:00:00.000Z | 8619 | 0 | 0 | 0 | `POWER-USDT.jsonl.gz` |
| POWER-USDT | liquidations_long_short | 2026-09-19T15:15:00.000Z | 2026-12-18T15:00:00.000Z | 8640 | 0 | 0 | 0 | `POWER-USDT.jsonl.gz` |
| POWER-USDT | funding_rate_oi_weighted | 2026-09-19T15:15:00.000Z | 2026-12-18T15:00:00.000Z | 8640 | 0 | 0 | 0 | `POWER-USDT.jsonl.gz` |
| POWR-USDT | price_ohlc_bingx | 2026-09-18T00:00:00.000Z | 2026-12-18T15:00:00.000Z | 8797 | 0 | 0 | 0 | `POWR-USDT.jsonl.gz` |
| POWR-USDT | futures_taker_buy_sell | 2026-09-19T15:15:00.000Z | 2026-12-18T15:00:00.000Z | 8640 | 0 | 0 | 0 | `POWR-USDT.jsonl.gz` |
| POWR-USDT | spot_taker_buy_sell | 2026-09-19T15:15:00.000Z | 2026-12-18T15:00:00.000Z | 8640 | 0 | 0 | 0 | `POWR-USDT.jsonl.gz` |
| POWR-USDT | open_interest_usd | 2026-09-19T15:15:00.000Z | 2026-12-18T15:00:00.000Z | 8607 | 0 | 0 | 0 | `POWR-USDT.jsonl.gz` |
| POWR-USDT | liquidations_long_short | 2026-09-19T15:15:00.000Z | 2026-12-18T15:00:00.000Z | 8640 | 0 | 0 | 0 | `POWR-USDT.jsonl.gz` |
| POWR-USDT | funding_rate_oi_weighted | 2026-09-19T15:15:00.000Z | 2026-12-18T15:00:00.000Z | 8640 | 0 | 0 | 0 | `POWR-USDT.jsonl.gz` |
| PREDICT-USDT | price_ohlc_bingx | 2026-11-30T07:45:00.000Z | 2026-12-18T15:00:00.000Z | 1758 | 7 | 0 | 0 | `PREDICT-USDT.jsonl.gz` |
| PREDICT-USDT | futures_taker_buy_sell | 2026-09-19T15:15:00.000Z | 2026-12-18T15:00:00.000Z | 8640 | 0 | 0 | 0 | `PREDICT-USDT.jsonl.gz` |
| PREDICT-USDT | spot_taker_buy_sell | 2026-09-19T15:15:00.000Z | 2026-12-18T15:00:00.000Z | 8640 | 0 | 0 | 0 | `PREDICT-USDT.jsonl.gz` |
| PREDICT-USDT | open_interest_usd | 2026-10-21T11:30:00.000Z | 2026-12-18T15:00:00.000Z | 5537 | 3 | 0 | 0 | `PREDICT-USDT.jsonl.gz` |
| PREDICT-USDT | liquidations_long_short | 2026-09-19T15:15:00.000Z | 2026-12-18T15:00:00.000Z | 8640 | 0 | 0 | 0 | `PREDICT-USDT.jsonl.gz` |
| PREDICT-USDT | funding_rate_oi_weighted | 2026-10-21T11:45:00.000Z | 2026-12-18T15:00:00.000Z | 5582 | 3 | 0 | 0 | `PREDICT-USDT.jsonl.gz` |
| PRL-USDT | price_ohlc_bingx | 2026-09-18T00:00:00.000Z | 2026-12-18T15:00:00.000Z | 8797 | 0 | 0 | 0 | `PRL-USDT.jsonl.gz` |
| PRL-USDT | futures_taker_buy_sell | 2026-09-19T15:15:00.000Z | 2026-12-18T15:00:00.000Z | 8640 | 0 | 0 | 0 | `PRL-USDT.jsonl.gz` |
| PRL-USDT | spot_taker_buy_sell | 2026-09-19T15:15:00.000Z | 2026-12-18T15:00:00.000Z | 8640 | 0 | 0 | 0 | `PRL-USDT.jsonl.gz` |
| PRL-USDT | open_interest_usd | 2026-09-19T15:15:00.000Z | 2026-12-18T15:00:00.000Z | 8619 | 0 | 0 | 0 | `PRL-USDT.jsonl.gz` |
| PRL-USDT | liquidations_long_short | 2026-09-19T15:15:00.000Z | 2026-12-18T15:00:00.000Z | 8640 | 0 | 0 | 0 | `PRL-USDT.jsonl.gz` |
| PRL-USDT | funding_rate_oi_weighted | 2026-09-19T15:15:00.000Z | 2026-12-18T15:00:00.000Z | 8640 | 0 | 0 | 0 | `PRL-USDT.jsonl.gz` |
| PROM-USDT | price_ohlc_bingx | 2026-09-18T00:00:00.000Z | 2026-12-18T15:00:00.000Z | 8797 | 0 | 0 | 0 | `PROM-USDT.jsonl.gz` |
| PROM-USDT | futures_taker_buy_sell | 2026-09-19T15:15:00.000Z | 2026-12-18T15:00:00.000Z | 8640 | 0 | 0 | 0 | `PROM-USDT.jsonl.gz` |
| PROM-USDT | spot_taker_buy_sell | 2026-09-19T15:15:00.000Z | 2026-12-18T15:00:00.000Z | 8640 | 0 | 0 | 0 | `PROM-USDT.jsonl.gz` |
| PROM-USDT | open_interest_usd | 2026-09-19T15:15:00.000Z | 2026-12-18T15:00:00.000Z | 8614 | 0 | 0 | 0 | `PROM-USDT.jsonl.gz` |
| PROM-USDT | liquidations_long_short | 2026-09-19T15:15:00.000Z | 2026-12-18T15:00:00.000Z | 8640 | 0 | 0 | 0 | `PROM-USDT.jsonl.gz` |
| PROM-USDT | funding_rate_oi_weighted | 2026-09-19T15:15:00.000Z | 2026-12-18T15:00:00.000Z | 8640 | 0 | 0 | 0 | `PROM-USDT.jsonl.gz` |
| PROVE-USDT | price_ohlc_bingx | 2026-09-18T00:00:00.000Z | 2026-12-18T15:00:00.000Z | 8797 | 0 | 0 | 0 | `PROVE-USDT.jsonl.gz` |
| PROVE-USDT | futures_taker_buy_sell | 2026-09-19T15:15:00.000Z | 2026-12-18T15:00:00.000Z | 8640 | 0 | 0 | 0 | `PROVE-USDT.jsonl.gz` |
| PROVE-USDT | spot_taker_buy_sell | 2026-09-19T15:15:00.000Z | 2026-12-18T15:00:00.000Z | 8640 | 0 | 0 | 0 | `PROVE-USDT.jsonl.gz` |
| PROVE-USDT | open_interest_usd | 2026-09-19T15:15:00.000Z | 2026-12-18T15:00:00.000Z | 8618 | 0 | 0 | 0 | `PROVE-USDT.jsonl.gz` |
| PROVE-USDT | liquidations_long_short | 2026-09-19T15:15:00.000Z | 2026-12-18T15:00:00.000Z | 8640 | 0 | 0 | 0 | `PROVE-USDT.jsonl.gz` |
| PROVE-USDT | funding_rate_oi_weighted | 2026-09-19T15:15:00.000Z | 2026-12-18T15:00:00.000Z | 8640 | 0 | 0 | 0 | `PROVE-USDT.jsonl.gz` |
| PUMP-USDT | price_ohlc_bingx | 2026-09-18T00:00:00.000Z | 2026-12-18T15:00:00.000Z | 8797 | 0 | 0 | 0 | `PUMP-USDT.jsonl.gz` |
| PUMP-USDT | futures_taker_buy_sell | 2026-09-19T15:15:00.000Z | 2026-12-18T15:00:00.000Z | 8640 | 0 | 0 | 0 | `PUMP-USDT.jsonl.gz` |
| PUMP-USDT | spot_taker_buy_sell | 2026-09-19T15:15:00.000Z | 2026-12-18T15:00:00.000Z | 8640 | 0 | 0 | 0 | `PUMP-USDT.jsonl.gz` |
| PUMP-USDT | open_interest_usd | 2026-09-19T15:15:00.000Z | 2026-12-18T15:00:00.000Z | 8619 | 0 | 0 | 0 | `PUMP-USDT.jsonl.gz` |
| PUMP-USDT | liquidations_long_short | 2026-09-19T15:15:00.000Z | 2026-12-18T15:00:00.000Z | 8640 | 0 | 0 | 0 | `PUMP-USDT.jsonl.gz` |
| PUMP-USDT | funding_rate_oi_weighted | 2026-09-19T15:15:00.000Z | 2026-12-18T15:00:00.000Z | 8640 | 0 | 0 | 0 | `PUMP-USDT.jsonl.gz` |
| PUNDIX-USDT | price_ohlc_bingx | 2026-09-18T00:00:00.000Z | 2026-12-18T15:00:00.000Z | 8797 | 0 | 0 | 0 | `PUNDIX-USDT.jsonl.gz` |
| PUNDIX-USDT | futures_taker_buy_sell | 2026-09-19T15:15:00.000Z | 2026-12-18T15:00:00.000Z | 8640 | 0 | 0 | 0 | `PUNDIX-USDT.jsonl.gz` |
| PUNDIX-USDT | spot_taker_buy_sell | 2026-09-19T15:15:00.000Z | 2026-12-18T15:00:00.000Z | 8640 | 0 | 0 | 0 | `PUNDIX-USDT.jsonl.gz` |
| PUNDIX-USDT | open_interest_usd | 2026-09-19T15:15:00.000Z | 2026-12-18T15:00:00.000Z | 8608 | 0 | 0 | 0 | `PUNDIX-USDT.jsonl.gz` |
| PUNDIX-USDT | liquidations_long_short | 2026-09-19T15:15:00.000Z | 2026-12-18T15:00:00.000Z | 8640 | 0 | 0 | 0 | `PUNDIX-USDT.jsonl.gz` |
| PUNDIX-USDT | funding_rate_oi_weighted | 2026-09-19T15:15:00.000Z | 2026-12-18T15:00:00.000Z | 8640 | 0 | 0 | 0 | `PUNDIX-USDT.jsonl.gz` |
| PYTH-USDT | price_ohlc_bingx | 2026-09-18T00:00:00.000Z | 2026-12-18T15:00:00.000Z | 8797 | 0 | 0 | 0 | `PYTH-USDT.jsonl.gz` |
| PYTH-USDT | futures_taker_buy_sell | 2026-09-19T15:15:00.000Z | 2026-12-18T15:00:00.000Z | 8640 | 0 | 0 | 0 | `PYTH-USDT.jsonl.gz` |
| PYTH-USDT | spot_taker_buy_sell | 2026-09-19T15:15:00.000Z | 2026-12-18T15:00:00.000Z | 8640 | 0 | 0 | 0 | `PYTH-USDT.jsonl.gz` |
| PYTH-USDT | open_interest_usd | 2026-09-19T15:15:00.000Z | 2026-12-18T15:00:00.000Z | 8605 | 0 | 0 | 0 | `PYTH-USDT.jsonl.gz` |
| PYTH-USDT | liquidations_long_short | 2026-09-19T15:15:00.000Z | 2026-12-18T15:00:00.000Z | 8640 | 0 | 0 | 0 | `PYTH-USDT.jsonl.gz` |
| PYTH-USDT | funding_rate_oi_weighted | 2026-09-19T15:15:00.000Z | 2026-12-18T15:00:00.000Z | 8640 | 0 | 0 | 0 | `PYTH-USDT.jsonl.gz` |
| Q-USDT | price_ohlc_bingx | 2026-09-18T00:00:00.000Z | 2026-12-18T15:00:00.000Z | 8797 | 0 | 0 | 0 | `Q-USDT.jsonl.gz` |
| Q-USDT | futures_taker_buy_sell | 2026-09-19T15:15:00.000Z | 2026-12-18T15:00:00.000Z | 8640 | 0 | 0 | 0 | `Q-USDT.jsonl.gz` |
| Q-USDT | spot_taker_buy_sell | 2026-09-19T15:15:00.000Z | 2026-12-18T15:15:00.000Z | 8641 | 0 | 0 | 0 | `Q-USDT.jsonl.gz` |
| Q-USDT | open_interest_usd | 2026-09-19T15:30:00.000Z | 2026-12-18T15:15:00.000Z | 8528 | 0 | 0 | 0 | `Q-USDT.jsonl.gz` |
| Q-USDT | liquidations_long_short | 2026-09-19T15:30:00.000Z | 2026-12-18T15:15:00.000Z | 8640 | 0 | 0 | 0 | `Q-USDT.jsonl.gz` |
| Q-USDT | funding_rate_oi_weighted | 2026-09-19T15:30:00.000Z | 2026-12-18T15:15:00.000Z | 8640 | 0 | 0 | 0 | `Q-USDT.jsonl.gz` |
| QNT-USDT | price_ohlc_bingx | 2026-09-18T00:00:00.000Z | 2026-12-18T15:15:00.000Z | 8798 | 0 | 0 | 0 | `QNT-USDT.jsonl.gz` |
| QNT-USDT | futures_taker_buy_sell | 2026-09-19T15:30:00.000Z | 2026-12-18T15:15:00.000Z | 8640 | 0 | 0 | 0 | `QNT-USDT.jsonl.gz` |
| QNT-USDT | spot_taker_buy_sell | 2026-09-19T15:30:00.000Z | 2026-12-18T15:15:00.000Z | 8640 | 0 | 0 | 0 | `QNT-USDT.jsonl.gz` |
| QNT-USDT | open_interest_usd | 2026-09-19T15:30:00.000Z | 2026-12-18T15:15:00.000Z | 8619 | 0 | 0 | 0 | `QNT-USDT.jsonl.gz` |
| QNT-USDT | liquidations_long_short | 2026-09-19T15:30:00.000Z | 2026-12-18T15:15:00.000Z | 8640 | 0 | 0 | 0 | `QNT-USDT.jsonl.gz` |
| QNT-USDT | funding_rate_oi_weighted | 2026-09-19T15:30:00.000Z | 2026-12-18T15:15:00.000Z | 8640 | 0 | 0 | 0 | `QNT-USDT.jsonl.gz` |
| QTUM-USDT | price_ohlc_bingx | 2026-09-18T00:00:00.000Z | 2026-12-18T15:15:00.000Z | 8798 | 0 | 0 | 0 | `QTUM-USDT.jsonl.gz` |
| QTUM-USDT | futures_taker_buy_sell | 2026-09-19T15:30:00.000Z | 2026-12-18T15:15:00.000Z | 8640 | 0 | 0 | 0 | `QTUM-USDT.jsonl.gz` |
| QTUM-USDT | spot_taker_buy_sell | 2026-09-19T15:30:00.000Z | 2026-12-18T15:15:00.000Z | 8640 | 0 | 0 | 0 | `QTUM-USDT.jsonl.gz` |
| QTUM-USDT | open_interest_usd | 2026-09-19T15:30:00.000Z | 2026-12-18T15:15:00.000Z | 8594 | 0 | 0 | 0 | `QTUM-USDT.jsonl.gz` |
| QTUM-USDT | liquidations_long_short | 2026-09-19T15:30:00.000Z | 2026-12-18T15:15:00.000Z | 8640 | 0 | 0 | 0 | `QTUM-USDT.jsonl.gz` |
| QTUM-USDT | funding_rate_oi_weighted | 2026-09-19T15:30:00.000Z | 2026-12-18T15:15:00.000Z | 8640 | 0 | 0 | 0 | `QTUM-USDT.jsonl.gz` |
| RARE-USDT | price_ohlc_bingx | 2026-09-18T00:00:00.000Z | 2026-12-18T15:15:00.000Z | 8798 | 0 | 0 | 0 | `RARE-USDT.jsonl.gz` |
| RARE-USDT | futures_taker_buy_sell | 2026-09-19T15:30:00.000Z | 2026-12-18T15:15:00.000Z | 8640 | 0 | 0 | 0 | `RARE-USDT.jsonl.gz` |
| RARE-USDT | spot_taker_buy_sell | 2026-09-19T15:30:00.000Z | 2026-12-18T15:15:00.000Z | 8640 | 0 | 0 | 0 | `RARE-USDT.jsonl.gz` |
| RARE-USDT | open_interest_usd | 2026-09-19T15:30:00.000Z | 2026-12-18T15:15:00.000Z | 8617 | 0 | 0 | 0 | `RARE-USDT.jsonl.gz` |
| RARE-USDT | liquidations_long_short | 2026-09-19T15:30:00.000Z | 2026-12-18T15:15:00.000Z | 8640 | 0 | 0 | 0 | `RARE-USDT.jsonl.gz` |
| RARE-USDT | funding_rate_oi_weighted | 2026-09-19T15:30:00.000Z | 2026-12-18T15:15:00.000Z | 8640 | 0 | 0 | 0 | `RARE-USDT.jsonl.gz` |
| RATS-USDT | price_ohlc_bingx | 2026-09-18T00:00:00.000Z | 2026-12-18T15:15:00.000Z | 8798 | 0 | 0 | 0 | `RATS-USDT.jsonl.gz` |
| RATS-USDT | futures_taker_buy_sell | 2026-09-19T15:30:00.000Z | 2026-12-18T15:15:00.000Z | 8640 | 0 | 0 | 0 | `RATS-USDT.jsonl.gz` |
| RATS-USDT | spot_taker_buy_sell | 2026-09-19T15:30:00.000Z | 2026-12-18T15:15:00.000Z | 8640 | 0 | 0 | 0 | `RATS-USDT.jsonl.gz` |
| RATS-USDT | open_interest_usd | 2026-09-19T15:30:00.000Z | 2026-12-18T15:15:00.000Z | 8617 | 0 | 0 | 0 | `RATS-USDT.jsonl.gz` |
| RATS-USDT | liquidations_long_short | 2026-09-19T15:30:00.000Z | 2026-12-18T15:15:00.000Z | 8640 | 0 | 0 | 0 | `RATS-USDT.jsonl.gz` |
| RATS-USDT | funding_rate_oi_weighted | 2026-09-19T15:30:00.000Z | 2026-12-18T15:15:00.000Z | 8640 | 0 | 0 | 0 | `RATS-USDT.jsonl.gz` |
| RAVE-USDT | price_ohlc_bingx | 2026-09-18T00:00:00.000Z | 2026-12-18T15:15:00.000Z | 8798 | 0 | 0 | 0 | `RAVE-USDT.jsonl.gz` |
| RAVE-USDT | futures_taker_buy_sell | 2026-09-19T15:30:00.000Z | 2026-12-18T15:15:00.000Z | 8640 | 0 | 0 | 0 | `RAVE-USDT.jsonl.gz` |
| RAVE-USDT | spot_taker_buy_sell | 2026-09-19T15:30:00.000Z | 2026-12-18T15:15:00.000Z | 8640 | 0 | 0 | 0 | `RAVE-USDT.jsonl.gz` |
| RAVE-USDT | open_interest_usd | 2026-09-19T15:30:00.000Z | 2026-12-18T15:15:00.000Z | 8618 | 0 | 0 | 0 | `RAVE-USDT.jsonl.gz` |
| RAVE-USDT | liquidations_long_short | 2026-09-19T15:30:00.000Z | 2026-12-18T15:15:00.000Z | 8640 | 0 | 0 | 0 | `RAVE-USDT.jsonl.gz` |
| RAVE-USDT | funding_rate_oi_weighted | 2026-09-19T15:30:00.000Z | 2026-12-18T15:15:00.000Z | 8640 | 0 | 0 | 0 | `RAVE-USDT.jsonl.gz` |
| RAY-USDT | price_ohlc_bingx | 2026-09-18T00:00:00.000Z | 2026-12-18T15:15:00.000Z | 8798 | 0 | 0 | 0 | `RAY-USDT.jsonl.gz` |
| RAY-USDT | futures_taker_buy_sell | 2026-09-19T15:30:00.000Z | 2026-12-18T15:15:00.000Z | 8640 | 0 | 0 | 0 | `RAY-USDT.jsonl.gz` |
| RAY-USDT | spot_taker_buy_sell | 2026-09-19T15:30:00.000Z | 2026-12-18T15:15:00.000Z | 8640 | 0 | 0 | 0 | `RAY-USDT.jsonl.gz` |
| RAY-USDT | open_interest_usd | 2026-09-19T15:30:00.000Z | 2026-12-18T15:15:00.000Z | 8617 | 0 | 0 | 0 | `RAY-USDT.jsonl.gz` |
| RAY-USDT | liquidations_long_short | 2026-09-19T15:30:00.000Z | 2026-12-18T15:15:00.000Z | 8640 | 0 | 0 | 0 | `RAY-USDT.jsonl.gz` |
| RAY-USDT | funding_rate_oi_weighted | 2026-09-19T15:30:00.000Z | 2026-12-18T15:15:00.000Z | 8640 | 0 | 0 | 0 | `RAY-USDT.jsonl.gz` |
| RE-USDT | price_ohlc_bingx | 2026-09-18T00:00:00.000Z | 2026-12-18T15:15:00.000Z | 8798 | 0 | 0 | 0 | `RE-USDT.jsonl.gz` |
| RE-USDT | futures_taker_buy_sell | 2026-09-19T15:30:00.000Z | 2026-12-18T15:15:00.000Z | 8640 | 0 | 0 | 0 | `RE-USDT.jsonl.gz` |
| RE-USDT | spot_taker_buy_sell | 2026-09-19T15:30:00.000Z | 2026-12-18T15:15:00.000Z | 8640 | 0 | 0 | 0 | `RE-USDT.jsonl.gz` |
| RE-USDT | open_interest_usd | 2026-09-19T15:30:00.000Z | 2026-12-18T15:15:00.000Z | 8619 | 0 | 0 | 0 | `RE-USDT.jsonl.gz` |
| RE-USDT | liquidations_long_short | 2026-09-19T15:30:00.000Z | 2026-12-18T15:15:00.000Z | 8640 | 0 | 0 | 0 | `RE-USDT.jsonl.gz` |
| RE-USDT | funding_rate_oi_weighted | 2026-09-19T15:30:00.000Z | 2026-12-18T15:15:00.000Z | 8640 | 0 | 0 | 0 | `RE-USDT.jsonl.gz` |
| RECALL-USDT | price_ohlc_bingx | 2026-09-18T00:00:00.000Z | 2026-12-18T15:15:00.000Z | 8798 | 0 | 0 | 0 | `RECALL-USDT.jsonl.gz` |
| RECALL-USDT | futures_taker_buy_sell | 2026-09-19T15:30:00.000Z | 2026-12-18T15:15:00.000Z | 8640 | 0 | 0 | 0 | `RECALL-USDT.jsonl.gz` |
| RECALL-USDT | spot_taker_buy_sell | 2026-09-19T15:30:00.000Z | 2026-12-18T15:15:00.000Z | 8640 | 0 | 0 | 0 | `RECALL-USDT.jsonl.gz` |
| RECALL-USDT | open_interest_usd | 2026-09-19T15:30:00.000Z | 2026-12-18T15:15:00.000Z | 8608 | 0 | 0 | 0 | `RECALL-USDT.jsonl.gz` |
| RECALL-USDT | liquidations_long_short | 2026-09-19T15:30:00.000Z | 2026-12-18T15:15:00.000Z | 8640 | 0 | 0 | 0 | `RECALL-USDT.jsonl.gz` |
| RECALL-USDT | funding_rate_oi_weighted | 2026-09-19T15:30:00.000Z | 2026-12-18T15:15:00.000Z | 8640 | 0 | 0 | 0 | `RECALL-USDT.jsonl.gz` |
| REDSTONE-USDT | price_ohlc_bingx | 2026-09-18T00:00:00.000Z | 2026-12-18T15:15:00.000Z | 8798 | 0 | 0 | 0 | `REDSTONE-USDT.jsonl.gz` |
| REDSTONE-USDT | futures_taker_buy_sell | 2026-09-19T15:30:00.000Z | 2026-12-18T15:15:00.000Z | 8640 | 0 | 0 | 0 | `REDSTONE-USDT.jsonl.gz` |
| REDSTONE-USDT | spot_taker_buy_sell | нет данных | нет данных | 0 | 9 | 0 | 0 | `REDSTONE-USDT.jsonl.gz` |
| REDSTONE-USDT | open_interest_usd | 2026-09-19T15:30:00.000Z | 2026-12-18T15:15:00.000Z | 8617 | 0 | 0 | 0 | `REDSTONE-USDT.jsonl.gz` |
| REDSTONE-USDT | liquidations_long_short | нет данных | нет данных | 0 | 9 | 0 | 0 | `REDSTONE-USDT.jsonl.gz` |
| REDSTONE-USDT | funding_rate_oi_weighted | 2026-09-19T15:30:00.000Z | 2026-12-18T15:15:00.000Z | 8640 | 0 | 0 | 0 | `REDSTONE-USDT.jsonl.gz` |
| RENDER-USDT | price_ohlc_bingx | 2026-09-18T00:00:00.000Z | 2026-12-18T15:15:00.000Z | 8798 | 0 | 0 | 0 | `RENDER-USDT.jsonl.gz` |
| RENDER-USDT | futures_taker_buy_sell | 2026-09-19T15:30:00.000Z | 2026-12-18T15:15:00.000Z | 8640 | 0 | 0 | 0 | `RENDER-USDT.jsonl.gz` |
| RENDER-USDT | spot_taker_buy_sell | 2026-09-19T15:30:00.000Z | 2026-12-18T15:15:00.000Z | 8640 | 0 | 0 | 0 | `RENDER-USDT.jsonl.gz` |
| RENDER-USDT | open_interest_usd | 2026-09-19T15:30:00.000Z | 2026-12-18T15:15:00.000Z | 8619 | 0 | 0 | 0 | `RENDER-USDT.jsonl.gz` |
| RENDER-USDT | liquidations_long_short | 2026-09-19T15:30:00.000Z | 2026-12-18T15:15:00.000Z | 8640 | 0 | 0 | 0 | `RENDER-USDT.jsonl.gz` |
| RENDER-USDT | funding_rate_oi_weighted | 2026-09-19T15:30:00.000Z | 2026-12-18T15:15:00.000Z | 8640 | 0 | 0 | 0 | `RENDER-USDT.jsonl.gz` |
| RESOLV-USDT | price_ohlc_bingx | 2026-09-18T00:00:00.000Z | 2026-12-18T15:15:00.000Z | 8798 | 0 | 0 | 0 | `RESOLV-USDT.jsonl.gz` |
| RESOLV-USDT | futures_taker_buy_sell | 2026-09-19T15:30:00.000Z | 2026-12-18T15:15:00.000Z | 8640 | 0 | 0 | 0 | `RESOLV-USDT.jsonl.gz` |
| RESOLV-USDT | spot_taker_buy_sell | 2026-09-19T15:30:00.000Z | 2026-12-18T15:15:00.000Z | 8640 | 0 | 0 | 0 | `RESOLV-USDT.jsonl.gz` |
| RESOLV-USDT | open_interest_usd | 2026-09-19T15:30:00.000Z | 2026-12-18T15:15:00.000Z | 8616 | 0 | 0 | 0 | `RESOLV-USDT.jsonl.gz` |
| RESOLV-USDT | liquidations_long_short | 2026-09-19T15:30:00.000Z | 2026-12-18T15:15:00.000Z | 8640 | 0 | 0 | 0 | `RESOLV-USDT.jsonl.gz` |
| RESOLV-USDT | funding_rate_oi_weighted | 2026-09-19T15:30:00.000Z | 2026-12-18T15:15:00.000Z | 8640 | 0 | 0 | 0 | `RESOLV-USDT.jsonl.gz` |
| REZ-USDT | price_ohlc_bingx | 2026-09-18T00:00:00.000Z | 2026-12-18T15:15:00.000Z | 8798 | 0 | 0 | 0 | `REZ-USDT.jsonl.gz` |
| REZ-USDT | futures_taker_buy_sell | 2026-09-19T15:30:00.000Z | 2026-12-18T15:15:00.000Z | 8640 | 0 | 0 | 0 | `REZ-USDT.jsonl.gz` |
| REZ-USDT | spot_taker_buy_sell | 2026-09-19T15:30:00.000Z | 2026-12-18T15:15:00.000Z | 8640 | 0 | 0 | 0 | `REZ-USDT.jsonl.gz` |
| REZ-USDT | open_interest_usd | 2026-09-19T15:30:00.000Z | 2026-12-18T15:15:00.000Z | 8617 | 0 | 0 | 0 | `REZ-USDT.jsonl.gz` |
| REZ-USDT | liquidations_long_short | 2026-09-19T15:30:00.000Z | 2026-12-18T15:15:00.000Z | 8640 | 0 | 0 | 0 | `REZ-USDT.jsonl.gz` |
| REZ-USDT | funding_rate_oi_weighted | 2026-09-19T15:30:00.000Z | 2026-12-18T15:15:00.000Z | 8640 | 0 | 0 | 0 | `REZ-USDT.jsonl.gz` |
| RIF-USDT | price_ohlc_bingx | 2026-09-18T00:00:00.000Z | 2026-12-18T15:15:00.000Z | 8798 | 0 | 0 | 0 | `RIF-USDT.jsonl.gz` |
| RIF-USDT | futures_taker_buy_sell | 2026-09-19T15:30:00.000Z | 2026-12-18T15:15:00.000Z | 8640 | 0 | 0 | 0 | `RIF-USDT.jsonl.gz` |
| RIF-USDT | spot_taker_buy_sell | 2026-09-19T15:30:00.000Z | 2026-12-18T15:15:00.000Z | 8640 | 0 | 0 | 0 | `RIF-USDT.jsonl.gz` |
| RIF-USDT | open_interest_usd | 2026-09-19T15:30:00.000Z | 2026-12-18T15:15:00.000Z | 8576 | 0 | 0 | 0 | `RIF-USDT.jsonl.gz` |
| RIF-USDT | liquidations_long_short | 2026-09-19T15:30:00.000Z | 2026-12-18T15:15:00.000Z | 8640 | 0 | 0 | 0 | `RIF-USDT.jsonl.gz` |
| RIF-USDT | funding_rate_oi_weighted | 2026-09-19T15:30:00.000Z | 2026-12-18T15:15:00.000Z | 8640 | 0 | 0 | 0 | `RIF-USDT.jsonl.gz` |
| RIVER-USDT | price_ohlc_bingx | 2026-09-18T00:00:00.000Z | 2026-12-18T15:15:00.000Z | 8798 | 0 | 0 | 0 | `RIVER-USDT.jsonl.gz` |
| RIVER-USDT | futures_taker_buy_sell | 2026-09-19T15:30:00.000Z | 2026-12-18T15:15:00.000Z | 8640 | 0 | 0 | 0 | `RIVER-USDT.jsonl.gz` |
| RIVER-USDT | spot_taker_buy_sell | 2026-09-19T15:30:00.000Z | 2026-12-18T15:15:00.000Z | 8640 | 0 | 0 | 0 | `RIVER-USDT.jsonl.gz` |
| RIVER-USDT | open_interest_usd | 2026-09-19T15:30:00.000Z | 2026-12-18T15:15:00.000Z | 8619 | 0 | 0 | 0 | `RIVER-USDT.jsonl.gz` |
| RIVER-USDT | liquidations_long_short | 2026-09-19T15:30:00.000Z | 2026-12-18T15:15:00.000Z | 8640 | 0 | 0 | 0 | `RIVER-USDT.jsonl.gz` |
| RIVER-USDT | funding_rate_oi_weighted | 2026-09-19T15:30:00.000Z | 2026-12-18T15:15:00.000Z | 8640 | 0 | 0 | 0 | `RIVER-USDT.jsonl.gz` |
| RLC-USDT | price_ohlc_bingx | 2026-09-18T00:00:00.000Z | 2026-12-18T15:15:00.000Z | 8798 | 0 | 0 | 0 | `RLC-USDT.jsonl.gz` |
| RLC-USDT | futures_taker_buy_sell | 2026-09-19T15:30:00.000Z | 2026-12-18T15:15:00.000Z | 8640 | 0 | 0 | 0 | `RLC-USDT.jsonl.gz` |
| RLC-USDT | spot_taker_buy_sell | 2026-09-19T15:30:00.000Z | 2026-12-18T15:15:00.000Z | 8640 | 0 | 0 | 0 | `RLC-USDT.jsonl.gz` |
| RLC-USDT | open_interest_usd | 2026-09-19T15:30:00.000Z | 2026-12-18T15:15:00.000Z | 8589 | 0 | 0 | 0 | `RLC-USDT.jsonl.gz` |
| RLC-USDT | liquidations_long_short | 2026-09-19T15:30:00.000Z | 2026-12-18T15:15:00.000Z | 8640 | 0 | 0 | 0 | `RLC-USDT.jsonl.gz` |
| RLC-USDT | funding_rate_oi_weighted | 2026-09-19T15:30:00.000Z | 2026-12-18T15:15:00.000Z | 8640 | 0 | 0 | 0 | `RLC-USDT.jsonl.gz` |
| RLS-USDT | price_ohlc_bingx | 2026-10-27T20:15:00.000Z | 2026-12-18T15:15:00.000Z | 4973 | 3 | 0 | 0 | `RLS-USDT.jsonl.gz` |
| RLS-USDT | futures_taker_buy_sell | 2026-09-19T15:30:00.000Z | 2026-12-18T15:15:00.000Z | 8640 | 0 | 0 | 0 | `RLS-USDT.jsonl.gz` |
| RLS-USDT | spot_taker_buy_sell | 2026-09-19T15:30:00.000Z | 2026-12-18T15:15:00.000Z | 8640 | 0 | 0 | 0 | `RLS-USDT.jsonl.gz` |
| RLS-USDT | open_interest_usd | 2026-09-19T15:30:00.000Z | 2026-12-18T15:15:00.000Z | 8617 | 0 | 0 | 0 | `RLS-USDT.jsonl.gz` |
| RLS-USDT | liquidations_long_short | 2026-09-19T15:30:00.000Z | 2026-12-18T15:15:00.000Z | 8640 | 0 | 0 | 0 | `RLS-USDT.jsonl.gz` |
| RLS-USDT | funding_rate_oi_weighted | 2026-09-19T15:30:00.000Z | 2026-12-18T15:15:00.000Z | 8640 | 0 | 0 | 0 | `RLS-USDT.jsonl.gz` |
| ROBO-USDT | price_ohlc_bingx | 2026-09-18T00:00:00.000Z | 2026-12-18T15:15:00.000Z | 8798 | 0 | 0 | 0 | `ROBO-USDT.jsonl.gz` |
| ROBO-USDT | futures_taker_buy_sell | 2026-09-19T15:30:00.000Z | 2026-12-18T15:15:00.000Z | 8640 | 0 | 0 | 0 | `ROBO-USDT.jsonl.gz` |
| ROBO-USDT | spot_taker_buy_sell | 2026-09-19T15:30:00.000Z | 2026-12-18T15:15:00.000Z | 8640 | 0 | 0 | 0 | `ROBO-USDT.jsonl.gz` |
| ROBO-USDT | open_interest_usd | 2026-09-19T15:30:00.000Z | 2026-12-18T15:15:00.000Z | 8605 | 0 | 0 | 0 | `ROBO-USDT.jsonl.gz` |
| ROBO-USDT | liquidations_long_short | 2026-09-19T15:30:00.000Z | 2026-12-18T15:15:00.000Z | 8640 | 0 | 0 | 0 | `ROBO-USDT.jsonl.gz` |
| ROBO-USDT | funding_rate_oi_weighted | 2026-09-19T15:30:00.000Z | 2026-12-18T15:15:00.000Z | 8640 | 0 | 0 | 0 | `ROBO-USDT.jsonl.gz` |
| RON-USDT | price_ohlc_bingx | 2026-09-18T00:00:00.000Z | 2026-12-18T15:15:00.000Z | 8798 | 0 | 0 | 0 | `RON-USDT.jsonl.gz` |
| RON-USDT | futures_taker_buy_sell | 2026-09-19T15:30:00.000Z | 2026-12-18T15:15:00.000Z | 8640 | 0 | 0 | 0 | `RON-USDT.jsonl.gz` |
| RON-USDT | spot_taker_buy_sell | 2026-09-19T15:30:00.000Z | 2026-12-18T15:15:00.000Z | 8640 | 0 | 0 | 0 | `RON-USDT.jsonl.gz` |
| RON-USDT | open_interest_usd | 2026-09-19T15:30:00.000Z | 2026-12-18T15:15:00.000Z | 8617 | 0 | 0 | 0 | `RON-USDT.jsonl.gz` |
| RON-USDT | liquidations_long_short | 2026-09-19T15:30:00.000Z | 2026-12-18T15:15:00.000Z | 8640 | 0 | 0 | 0 | `RON-USDT.jsonl.gz` |
| RON-USDT | funding_rate_oi_weighted | 2026-09-19T15:30:00.000Z | 2026-12-18T15:15:00.000Z | 8640 | 0 | 0 | 0 | `RON-USDT.jsonl.gz` |
| ROSE-USDT | price_ohlc_bingx | 2026-09-18T00:00:00.000Z | 2026-12-18T15:15:00.000Z | 8798 | 0 | 0 | 0 | `ROSE-USDT.jsonl.gz` |
| ROSE-USDT | futures_taker_buy_sell | 2026-09-19T15:30:00.000Z | 2026-12-18T15:15:00.000Z | 8640 | 0 | 0 | 0 | `ROSE-USDT.jsonl.gz` |
| ROSE-USDT | spot_taker_buy_sell | 2026-09-19T15:30:00.000Z | 2026-12-18T15:15:00.000Z | 8640 | 0 | 0 | 0 | `ROSE-USDT.jsonl.gz` |
| ROSE-USDT | open_interest_usd | 2026-09-19T15:30:00.000Z | 2026-12-18T15:15:00.000Z | 8604 | 0 | 0 | 0 | `ROSE-USDT.jsonl.gz` |
| ROSE-USDT | liquidations_long_short | 2026-09-19T15:30:00.000Z | 2026-12-18T15:15:00.000Z | 8640 | 0 | 0 | 0 | `ROSE-USDT.jsonl.gz` |
| ROSE-USDT | funding_rate_oi_weighted | 2026-09-19T15:30:00.000Z | 2026-12-18T15:15:00.000Z | 8640 | 0 | 0 | 0 | `ROSE-USDT.jsonl.gz` |
| RPL-USDT | price_ohlc_bingx | 2026-09-18T00:00:00.000Z | 2026-12-18T15:15:00.000Z | 8798 | 0 | 0 | 0 | `RPL-USDT.jsonl.gz` |
| RPL-USDT | futures_taker_buy_sell | 2026-09-19T15:30:00.000Z | 2026-12-18T15:15:00.000Z | 8640 | 0 | 0 | 0 | `RPL-USDT.jsonl.gz` |
| RPL-USDT | spot_taker_buy_sell | 2026-09-19T15:30:00.000Z | 2026-12-18T15:15:00.000Z | 8640 | 0 | 0 | 0 | `RPL-USDT.jsonl.gz` |
| RPL-USDT | open_interest_usd | 2026-09-19T15:30:00.000Z | 2026-12-18T15:15:00.000Z | 8596 | 0 | 0 | 0 | `RPL-USDT.jsonl.gz` |
| RPL-USDT | liquidations_long_short | 2026-09-19T15:30:00.000Z | 2026-12-18T15:15:00.000Z | 8640 | 0 | 0 | 0 | `RPL-USDT.jsonl.gz` |
| RPL-USDT | funding_rate_oi_weighted | 2026-09-19T15:30:00.000Z | 2026-12-18T15:15:00.000Z | 8640 | 0 | 0 | 0 | `RPL-USDT.jsonl.gz` |
| RSR-USDT | price_ohlc_bingx | 2026-09-18T00:00:00.000Z | 2026-12-18T15:15:00.000Z | 8798 | 0 | 0 | 0 | `RSR-USDT.jsonl.gz` |
| RSR-USDT | futures_taker_buy_sell | 2026-09-19T15:30:00.000Z | 2026-12-18T15:15:00.000Z | 8640 | 0 | 0 | 0 | `RSR-USDT.jsonl.gz` |
| RSR-USDT | spot_taker_buy_sell | 2026-09-19T15:30:00.000Z | 2026-12-18T15:15:00.000Z | 8640 | 0 | 0 | 0 | `RSR-USDT.jsonl.gz` |
| RSR-USDT | open_interest_usd | 2026-09-19T15:30:00.000Z | 2026-12-18T15:15:00.000Z | 8607 | 0 | 0 | 0 | `RSR-USDT.jsonl.gz` |
| RSR-USDT | liquidations_long_short | 2026-09-19T15:30:00.000Z | 2026-12-18T15:15:00.000Z | 8640 | 0 | 0 | 0 | `RSR-USDT.jsonl.gz` |
| RSR-USDT | funding_rate_oi_weighted | 2026-09-19T15:30:00.000Z | 2026-12-18T15:15:00.000Z | 8640 | 0 | 0 | 0 | `RSR-USDT.jsonl.gz` |
| RUNE-USDT | price_ohlc_bingx | 2026-09-18T00:00:00.000Z | 2026-12-18T15:15:00.000Z | 8798 | 0 | 0 | 0 | `RUNE-USDT.jsonl.gz` |
| RUNE-USDT | futures_taker_buy_sell | 2026-09-19T15:30:00.000Z | 2026-12-18T15:15:00.000Z | 8640 | 0 | 0 | 0 | `RUNE-USDT.jsonl.gz` |
| RUNE-USDT | spot_taker_buy_sell | 2026-09-19T15:30:00.000Z | 2026-12-18T15:15:00.000Z | 8640 | 0 | 0 | 0 | `RUNE-USDT.jsonl.gz` |
| RUNE-USDT | open_interest_usd | 2026-09-19T15:30:00.000Z | 2026-12-18T15:15:00.000Z | 8616 | 0 | 0 | 0 | `RUNE-USDT.jsonl.gz` |
| RUNE-USDT | liquidations_long_short | 2026-09-19T15:30:00.000Z | 2026-12-18T15:15:00.000Z | 8640 | 0 | 0 | 0 | `RUNE-USDT.jsonl.gz` |
| RUNE-USDT | funding_rate_oi_weighted | 2026-09-19T15:30:00.000Z | 2026-12-18T15:15:00.000Z | 8640 | 0 | 0 | 0 | `RUNE-USDT.jsonl.gz` |
| RVN-USDT | price_ohlc_bingx | 2026-09-18T00:00:00.000Z | 2026-12-18T15:15:00.000Z | 8798 | 0 | 0 | 0 | `RVN-USDT.jsonl.gz` |
| RVN-USDT | futures_taker_buy_sell | 2026-09-19T15:30:00.000Z | 2026-12-18T15:15:00.000Z | 8640 | 0 | 0 | 0 | `RVN-USDT.jsonl.gz` |
| RVN-USDT | spot_taker_buy_sell | 2026-09-19T15:30:00.000Z | 2026-12-18T15:15:00.000Z | 8640 | 0 | 0 | 0 | `RVN-USDT.jsonl.gz` |
| RVN-USDT | open_interest_usd | 2026-09-19T15:30:00.000Z | 2026-12-18T15:15:00.000Z | 8613 | 0 | 0 | 0 | `RVN-USDT.jsonl.gz` |
| RVN-USDT | liquidations_long_short | 2026-09-19T15:30:00.000Z | 2026-12-18T15:15:00.000Z | 8640 | 0 | 0 | 0 | `RVN-USDT.jsonl.gz` |
| RVN-USDT | funding_rate_oi_weighted | 2026-09-19T15:30:00.000Z | 2026-12-18T15:15:00.000Z | 8640 | 0 | 0 | 0 | `RVN-USDT.jsonl.gz` |
| S-USDT | price_ohlc_bingx | 2026-09-18T00:00:00.000Z | 2026-12-18T15:15:00.000Z | 8798 | 0 | 0 | 0 | `S-USDT.jsonl.gz` |
| S-USDT | futures_taker_buy_sell | 2026-09-19T15:30:00.000Z | 2026-12-18T15:15:00.000Z | 8640 | 0 | 0 | 0 | `S-USDT.jsonl.gz` |
| S-USDT | spot_taker_buy_sell | 2026-09-19T15:30:00.000Z | 2026-12-18T15:15:00.000Z | 8640 | 0 | 0 | 0 | `S-USDT.jsonl.gz` |
| S-USDT | open_interest_usd | 2026-09-19T15:30:00.000Z | 2026-12-18T15:15:00.000Z | 8619 | 0 | 0 | 0 | `S-USDT.jsonl.gz` |
| S-USDT | liquidations_long_short | 2026-09-19T15:30:00.000Z | 2026-12-18T15:15:00.000Z | 8640 | 0 | 0 | 0 | `S-USDT.jsonl.gz` |
| S-USDT | funding_rate_oi_weighted | 2026-09-19T15:30:00.000Z | 2026-12-18T15:15:00.000Z | 8640 | 0 | 0 | 0 | `S-USDT.jsonl.gz` |
| SAFE-USDT | price_ohlc_bingx | 2026-09-18T00:00:00.000Z | 2026-12-18T15:15:00.000Z | 8798 | 0 | 0 | 0 | `SAFE-USDT.jsonl.gz` |
| SAFE-USDT | futures_taker_buy_sell | 2026-09-19T15:30:00.000Z | 2026-12-18T15:15:00.000Z | 8640 | 0 | 0 | 0 | `SAFE-USDT.jsonl.gz` |
| SAFE-USDT | spot_taker_buy_sell | 2026-09-19T15:30:00.000Z | 2026-12-18T15:15:00.000Z | 8640 | 0 | 0 | 0 | `SAFE-USDT.jsonl.gz` |
| SAFE-USDT | open_interest_usd | 2026-09-19T15:30:00.000Z | 2026-12-18T15:15:00.000Z | 8595 | 0 | 0 | 0 | `SAFE-USDT.jsonl.gz` |
| SAFE-USDT | liquidations_long_short | 2026-09-19T15:30:00.000Z | 2026-12-18T15:15:00.000Z | 8640 | 0 | 0 | 0 | `SAFE-USDT.jsonl.gz` |
| SAFE-USDT | funding_rate_oi_weighted | 2026-09-19T15:30:00.000Z | 2026-12-18T15:15:00.000Z | 8640 | 0 | 0 | 0 | `SAFE-USDT.jsonl.gz` |
| SAGA-USDT | price_ohlc_bingx | 2026-09-18T00:00:00.000Z | 2026-12-18T15:15:00.000Z | 8798 | 0 | 0 | 0 | `SAGA-USDT.jsonl.gz` |
| SAGA-USDT | futures_taker_buy_sell | 2026-09-19T15:30:00.000Z | 2026-12-18T15:15:00.000Z | 8640 | 0 | 0 | 0 | `SAGA-USDT.jsonl.gz` |
| SAGA-USDT | spot_taker_buy_sell | 2026-09-19T15:30:00.000Z | 2026-12-18T15:15:00.000Z | 8640 | 0 | 0 | 0 | `SAGA-USDT.jsonl.gz` |
| SAGA-USDT | open_interest_usd | 2026-09-19T15:30:00.000Z | 2026-12-18T15:15:00.000Z | 8619 | 0 | 0 | 0 | `SAGA-USDT.jsonl.gz` |
| SAGA-USDT | liquidations_long_short | 2026-09-19T15:30:00.000Z | 2026-12-18T15:15:00.000Z | 8640 | 0 | 0 | 0 | `SAGA-USDT.jsonl.gz` |
| SAGA-USDT | funding_rate_oi_weighted | 2026-09-19T15:30:00.000Z | 2026-12-18T15:15:00.000Z | 8640 | 0 | 0 | 0 | `SAGA-USDT.jsonl.gz` |
| SAHARA-USDT | price_ohlc_bingx | 2026-09-18T00:00:00.000Z | 2026-12-18T15:15:00.000Z | 8798 | 0 | 0 | 0 | `SAHARA-USDT.jsonl.gz` |
| SAHARA-USDT | futures_taker_buy_sell | 2026-09-19T15:30:00.000Z | 2026-12-18T15:15:00.000Z | 8640 | 0 | 0 | 0 | `SAHARA-USDT.jsonl.gz` |
| SAHARA-USDT | spot_taker_buy_sell | 2026-09-19T15:30:00.000Z | 2026-12-18T15:15:00.000Z | 8640 | 0 | 0 | 0 | `SAHARA-USDT.jsonl.gz` |
| SAHARA-USDT | open_interest_usd | 2026-09-19T15:30:00.000Z | 2026-12-18T15:15:00.000Z | 8608 | 0 | 0 | 0 | `SAHARA-USDT.jsonl.gz` |
| SAHARA-USDT | liquidations_long_short | 2026-09-19T15:30:00.000Z | 2026-12-18T15:15:00.000Z | 8640 | 0 | 0 | 0 | `SAHARA-USDT.jsonl.gz` |
| SAHARA-USDT | funding_rate_oi_weighted | 2026-09-19T15:30:00.000Z | 2026-12-18T15:15:00.000Z | 8640 | 0 | 0 | 0 | `SAHARA-USDT.jsonl.gz` |
| SAND-USDT | price_ohlc_bingx | 2026-09-18T00:00:00.000Z | 2026-12-18T15:15:00.000Z | 8798 | 0 | 0 | 0 | `SAND-USDT.jsonl.gz` |
| SAND-USDT | futures_taker_buy_sell | 2026-09-19T15:30:00.000Z | 2026-12-18T15:15:00.000Z | 8640 | 0 | 0 | 0 | `SAND-USDT.jsonl.gz` |
| SAND-USDT | spot_taker_buy_sell | 2026-09-19T15:30:00.000Z | 2026-12-18T15:15:00.000Z | 8640 | 0 | 0 | 0 | `SAND-USDT.jsonl.gz` |
| SAND-USDT | open_interest_usd | 2026-09-19T15:30:00.000Z | 2026-12-18T15:15:00.000Z | 8617 | 0 | 0 | 0 | `SAND-USDT.jsonl.gz` |
| SAND-USDT | liquidations_long_short | 2026-09-19T15:30:00.000Z | 2026-12-18T15:15:00.000Z | 8640 | 0 | 0 | 0 | `SAND-USDT.jsonl.gz` |
| SAND-USDT | funding_rate_oi_weighted | 2026-09-19T15:30:00.000Z | 2026-12-18T15:15:00.000Z | 8640 | 0 | 0 | 0 | `SAND-USDT.jsonl.gz` |
| SANTOS-USDT | price_ohlc_bingx | 2026-09-18T00:00:00.000Z | 2026-12-18T15:30:00.000Z | 8799 | 0 | 0 | 0 | `SANTOS-USDT.jsonl.gz` |
| SANTOS-USDT | futures_taker_buy_sell | 2026-09-19T15:45:00.000Z | 2026-12-18T15:30:00.000Z | 8640 | 0 | 0 | 0 | `SANTOS-USDT.jsonl.gz` |
| SANTOS-USDT | spot_taker_buy_sell | 2026-09-19T15:45:00.000Z | 2026-12-18T15:30:00.000Z | 8640 | 0 | 0 | 0 | `SANTOS-USDT.jsonl.gz` |
| SANTOS-USDT | open_interest_usd | 2026-09-19T15:45:00.000Z | 2026-12-18T15:30:00.000Z | 8613 | 0 | 0 | 0 | `SANTOS-USDT.jsonl.gz` |
| SANTOS-USDT | liquidations_long_short | 2026-09-19T15:45:00.000Z | 2026-12-18T15:30:00.000Z | 8640 | 0 | 0 | 0 | `SANTOS-USDT.jsonl.gz` |
| SANTOS-USDT | funding_rate_oi_weighted | 2026-09-19T15:45:00.000Z | 2026-12-18T15:30:00.000Z | 8640 | 0 | 0 | 0 | `SANTOS-USDT.jsonl.gz` |
| SAPIEN-USDT | price_ohlc_bingx | 2026-09-18T00:00:00.000Z | 2026-12-18T15:30:00.000Z | 8799 | 0 | 0 | 2 | `SAPIEN-USDT.jsonl.gz` |
| SAPIEN-USDT | futures_taker_buy_sell | 2026-09-19T15:45:00.000Z | 2026-12-18T15:30:00.000Z | 8640 | 0 | 0 | 1 | `SAPIEN-USDT.jsonl.gz` |
| SAPIEN-USDT | spot_taker_buy_sell | 2026-09-19T15:45:00.000Z | 2026-12-18T15:30:00.000Z | 8640 | 0 | 0 | 0 | `SAPIEN-USDT.jsonl.gz` |
| SAPIEN-USDT | open_interest_usd | 2026-09-19T15:45:00.000Z | 2026-12-18T15:30:00.000Z | 8617 | 0 | 0 | 0 | `SAPIEN-USDT.jsonl.gz` |
| SAPIEN-USDT | liquidations_long_short | 2026-09-19T15:45:00.000Z | 2026-12-18T15:30:00.000Z | 8640 | 0 | 0 | 0 | `SAPIEN-USDT.jsonl.gz` |
| SAPIEN-USDT | funding_rate_oi_weighted | 2026-09-19T15:45:00.000Z | 2026-12-18T15:30:00.000Z | 8640 | 0 | 0 | 1 | `SAPIEN-USDT.jsonl.gz` |
| SEI-USDT | price_ohlc_bingx | 2026-09-18T00:00:00.000Z | 2026-12-18T15:30:00.000Z | 8799 | 0 | 0 | 0 | `SEI-USDT.jsonl.gz` |
| SEI-USDT | futures_taker_buy_sell | 2026-09-19T15:45:00.000Z | 2026-12-18T15:30:00.000Z | 8640 | 0 | 0 | 0 | `SEI-USDT.jsonl.gz` |
| SEI-USDT | spot_taker_buy_sell | 2026-09-19T15:45:00.000Z | 2026-12-18T15:30:00.000Z | 8640 | 0 | 0 | 0 | `SEI-USDT.jsonl.gz` |
| SEI-USDT | open_interest_usd | 2026-09-19T15:45:00.000Z | 2026-12-18T15:30:00.000Z | 8619 | 0 | 0 | 0 | `SEI-USDT.jsonl.gz` |
| SEI-USDT | liquidations_long_short | 2026-09-19T15:45:00.000Z | 2026-12-18T15:30:00.000Z | 8640 | 0 | 0 | 0 | `SEI-USDT.jsonl.gz` |
| SEI-USDT | funding_rate_oi_weighted | 2026-09-19T15:45:00.000Z | 2026-12-18T15:30:00.000Z | 8640 | 0 | 0 | 0 | `SEI-USDT.jsonl.gz` |
| SENT-USDT | price_ohlc_bingx | 2026-09-18T00:00:00.000Z | 2026-12-18T15:30:00.000Z | 8799 | 0 | 0 | 0 | `SENT-USDT.jsonl.gz` |
| SENT-USDT | futures_taker_buy_sell | 2026-09-19T15:45:00.000Z | 2026-12-18T15:30:00.000Z | 8640 | 0 | 0 | 0 | `SENT-USDT.jsonl.gz` |
| SENT-USDT | spot_taker_buy_sell | 2026-09-19T15:45:00.000Z | 2026-12-18T15:30:00.000Z | 8640 | 0 | 0 | 0 | `SENT-USDT.jsonl.gz` |
| SENT-USDT | open_interest_usd | 2026-09-19T15:45:00.000Z | 2026-12-18T15:30:00.000Z | 8619 | 0 | 0 | 0 | `SENT-USDT.jsonl.gz` |
| SENT-USDT | liquidations_long_short | 2026-09-19T15:45:00.000Z | 2026-12-18T15:30:00.000Z | 8640 | 0 | 0 | 0 | `SENT-USDT.jsonl.gz` |
| SENT-USDT | funding_rate_oi_weighted | 2026-09-19T15:45:00.000Z | 2026-12-18T15:30:00.000Z | 8640 | 0 | 0 | 0 | `SENT-USDT.jsonl.gz` |
| SFP-USDT | price_ohlc_bingx | 2026-09-18T00:00:00.000Z | 2026-12-18T15:30:00.000Z | 8799 | 0 | 0 | 0 | `SFP-USDT.jsonl.gz` |
| SFP-USDT | futures_taker_buy_sell | 2026-09-19T15:45:00.000Z | 2026-12-18T15:30:00.000Z | 8640 | 0 | 0 | 0 | `SFP-USDT.jsonl.gz` |
| SFP-USDT | spot_taker_buy_sell | 2026-09-19T15:45:00.000Z | 2026-12-18T15:30:00.000Z | 8640 | 0 | 0 | 0 | `SFP-USDT.jsonl.gz` |
| SFP-USDT | open_interest_usd | 2026-09-19T15:45:00.000Z | 2026-12-18T15:30:00.000Z | 8615 | 0 | 0 | 0 | `SFP-USDT.jsonl.gz` |
| SFP-USDT | liquidations_long_short | 2026-09-19T15:45:00.000Z | 2026-12-18T15:30:00.000Z | 8640 | 0 | 0 | 0 | `SFP-USDT.jsonl.gz` |
| SFP-USDT | funding_rate_oi_weighted | 2026-09-19T15:45:00.000Z | 2026-12-18T15:30:00.000Z | 8640 | 0 | 0 | 0 | `SFP-USDT.jsonl.gz` |
| SHELL-USDT | price_ohlc_bingx | 2026-09-18T00:00:00.000Z | 2026-12-18T15:30:00.000Z | 8799 | 0 | 0 | 0 | `SHELL-USDT.jsonl.gz` |
| SHELL-USDT | futures_taker_buy_sell | 2026-09-19T15:45:00.000Z | 2026-12-18T15:30:00.000Z | 8640 | 0 | 0 | 0 | `SHELL-USDT.jsonl.gz` |
| SHELL-USDT | spot_taker_buy_sell | 2026-09-19T15:45:00.000Z | 2026-12-18T15:30:00.000Z | 8640 | 0 | 0 | 0 | `SHELL-USDT.jsonl.gz` |
| SHELL-USDT | open_interest_usd | 2026-09-19T15:45:00.000Z | 2026-12-18T15:30:00.000Z | 8619 | 0 | 0 | 0 | `SHELL-USDT.jsonl.gz` |
| SHELL-USDT | liquidations_long_short | 2026-09-19T15:45:00.000Z | 2026-12-18T15:30:00.000Z | 8640 | 0 | 0 | 0 | `SHELL-USDT.jsonl.gz` |
| SHELL-USDT | funding_rate_oi_weighted | 2026-09-19T15:45:00.000Z | 2026-12-18T15:30:00.000Z | 8640 | 0 | 0 | 0 | `SHELL-USDT.jsonl.gz` |
| SIGN-USDT | price_ohlc_bingx | 2026-09-18T00:00:00.000Z | 2026-12-18T15:45:00.000Z | 8800 | 0 | 0 | 0 | `SIGN-USDT.jsonl.gz` |
| SIGN-USDT | futures_taker_buy_sell | 2026-09-19T16:00:00.000Z | 2026-12-18T15:45:00.000Z | 8640 | 0 | 0 | 0 | `SIGN-USDT.jsonl.gz` |
| SIGN-USDT | spot_taker_buy_sell | 2026-09-19T16:00:00.000Z | 2026-12-18T15:45:00.000Z | 8640 | 0 | 0 | 0 | `SIGN-USDT.jsonl.gz` |
| SIGN-USDT | open_interest_usd | 2026-09-19T16:00:00.000Z | 2026-12-18T15:45:00.000Z | 8617 | 0 | 0 | 0 | `SIGN-USDT.jsonl.gz` |
| SIGN-USDT | liquidations_long_short | 2026-09-19T16:00:00.000Z | 2026-12-18T15:45:00.000Z | 8640 | 0 | 0 | 0 | `SIGN-USDT.jsonl.gz` |
| SIGN-USDT | funding_rate_oi_weighted | 2026-09-19T16:00:00.000Z | 2026-12-18T15:45:00.000Z | 8640 | 0 | 0 | 0 | `SIGN-USDT.jsonl.gz` |
| SIREN-USDT | price_ohlc_bingx | 2026-09-18T00:00:00.000Z | 2026-12-18T16:00:00.000Z | 8801 | 0 | 0 | 0 | `SIREN-USDT.jsonl.gz` |
| SIREN-USDT | futures_taker_buy_sell | 2026-09-19T16:15:00.000Z | 2026-12-18T16:00:00.000Z | 8640 | 0 | 0 | 2 | `SIREN-USDT.jsonl.gz` |
| SIREN-USDT | spot_taker_buy_sell | 2026-09-19T16:15:00.000Z | 2026-12-18T16:00:00.000Z | 8640 | 0 | 0 | 1 | `SIREN-USDT.jsonl.gz` |
| SIREN-USDT | open_interest_usd | 2026-09-19T16:15:00.000Z | 2026-12-18T16:00:00.000Z | 8617 | 0 | 0 | 0 | `SIREN-USDT.jsonl.gz` |
| SIREN-USDT | liquidations_long_short | 2026-09-19T16:15:00.000Z | 2026-12-18T16:00:00.000Z | 8640 | 0 | 0 | 0 | `SIREN-USDT.jsonl.gz` |
| SIREN-USDT | funding_rate_oi_weighted | 2026-09-19T16:15:00.000Z | 2026-12-18T16:00:00.000Z | 8640 | 0 | 0 | 0 | `SIREN-USDT.jsonl.gz` |
| SKL-USDT | price_ohlc_bingx | 2026-09-18T00:00:00.000Z | 2026-12-18T16:00:00.000Z | 8801 | 0 | 0 | 0 | `SKL-USDT.jsonl.gz` |
| SKL-USDT | futures_taker_buy_sell | 2026-09-19T16:15:00.000Z | 2026-12-18T16:00:00.000Z | 8640 | 0 | 0 | 0 | `SKL-USDT.jsonl.gz` |
| SKL-USDT | spot_taker_buy_sell | 2026-09-19T16:15:00.000Z | 2026-12-18T16:00:00.000Z | 8640 | 0 | 0 | 0 | `SKL-USDT.jsonl.gz` |
| SKL-USDT | open_interest_usd | 2026-09-19T16:15:00.000Z | 2026-12-18T16:00:00.000Z | 8619 | 0 | 0 | 0 | `SKL-USDT.jsonl.gz` |
| SKL-USDT | liquidations_long_short | 2026-09-19T16:15:00.000Z | 2026-12-18T16:00:00.000Z | 8640 | 0 | 0 | 0 | `SKL-USDT.jsonl.gz` |
| SKL-USDT | funding_rate_oi_weighted | 2026-09-19T16:15:00.000Z | 2026-12-18T16:00:00.000Z | 8640 | 0 | 0 | 0 | `SKL-USDT.jsonl.gz` |
| SKR-USDT | price_ohlc_bingx | 2026-09-18T00:00:00.000Z | 2026-12-18T16:00:00.000Z | 8801 | 0 | 0 | 0 | `SKR-USDT.jsonl.gz` |
| SKR-USDT | futures_taker_buy_sell | 2026-09-19T16:15:00.000Z | 2026-12-18T16:00:00.000Z | 8640 | 0 | 0 | 0 | `SKR-USDT.jsonl.gz` |
| SKR-USDT | spot_taker_buy_sell | 2026-09-19T16:15:00.000Z | 2026-12-18T16:00:00.000Z | 8640 | 0 | 0 | 0 | `SKR-USDT.jsonl.gz` |
| SKR-USDT | open_interest_usd | 2026-09-19T16:15:00.000Z | 2026-12-18T16:00:00.000Z | 8614 | 0 | 0 | 0 | `SKR-USDT.jsonl.gz` |
| SKR-USDT | liquidations_long_short | 2026-09-19T16:15:00.000Z | 2026-12-18T16:00:00.000Z | 8640 | 0 | 0 | 0 | `SKR-USDT.jsonl.gz` |
| SKR-USDT | funding_rate_oi_weighted | 2026-09-19T16:15:00.000Z | 2026-12-18T16:00:00.000Z | 8640 | 0 | 0 | 0 | `SKR-USDT.jsonl.gz` |
| SKY-USDT | price_ohlc_bingx | 2026-09-18T00:00:00.000Z | 2026-12-18T16:00:00.000Z | 8801 | 0 | 0 | 0 | `SKY-USDT.jsonl.gz` |
| SKY-USDT | futures_taker_buy_sell | 2026-09-19T16:15:00.000Z | 2026-12-18T16:00:00.000Z | 8640 | 0 | 0 | 0 | `SKY-USDT.jsonl.gz` |
| SKY-USDT | spot_taker_buy_sell | 2026-09-19T16:15:00.000Z | 2026-12-18T16:00:00.000Z | 8640 | 0 | 0 | 0 | `SKY-USDT.jsonl.gz` |
| SKY-USDT | open_interest_usd | 2026-09-19T16:15:00.000Z | 2026-12-18T16:00:00.000Z | 8617 | 0 | 0 | 0 | `SKY-USDT.jsonl.gz` |
| SKY-USDT | liquidations_long_short | 2026-09-19T16:15:00.000Z | 2026-12-18T16:00:00.000Z | 8640 | 0 | 0 | 0 | `SKY-USDT.jsonl.gz` |
| SKY-USDT | funding_rate_oi_weighted | 2026-09-19T16:15:00.000Z | 2026-12-18T16:00:00.000Z | 8640 | 0 | 0 | 0 | `SKY-USDT.jsonl.gz` |
| SKYAI-USDT | price_ohlc_bingx | 2026-09-18T00:00:00.000Z | 2026-12-18T16:00:00.000Z | 8801 | 0 | 0 | 0 | `SKYAI-USDT.jsonl.gz` |
| SKYAI-USDT | futures_taker_buy_sell | 2026-09-19T16:15:00.000Z | 2026-12-18T16:00:00.000Z | 8640 | 0 | 0 | 0 | `SKYAI-USDT.jsonl.gz` |
| SKYAI-USDT | spot_taker_buy_sell | 2026-09-19T16:15:00.000Z | 2026-12-18T16:00:00.000Z | 8640 | 0 | 0 | 0 | `SKYAI-USDT.jsonl.gz` |
| SKYAI-USDT | open_interest_usd | 2026-09-19T16:15:00.000Z | 2026-12-18T16:00:00.000Z | 8616 | 0 | 0 | 0 | `SKYAI-USDT.jsonl.gz` |
| SKYAI-USDT | liquidations_long_short | 2026-09-19T16:15:00.000Z | 2026-12-18T16:00:00.000Z | 8640 | 0 | 0 | 0 | `SKYAI-USDT.jsonl.gz` |
| SKYAI-USDT | funding_rate_oi_weighted | 2026-09-19T16:15:00.000Z | 2026-12-18T16:00:00.000Z | 8640 | 0 | 0 | 0 | `SKYAI-USDT.jsonl.gz` |
| SLP-USDT | price_ohlc_bingx | 2026-09-18T00:00:00.000Z | 2026-12-18T16:00:00.000Z | 8801 | 0 | 0 | 0 | `SLP-USDT.jsonl.gz` |
| SLP-USDT | futures_taker_buy_sell | 2026-09-19T16:15:00.000Z | 2026-12-18T16:00:00.000Z | 8640 | 0 | 0 | 0 | `SLP-USDT.jsonl.gz` |
| SLP-USDT | spot_taker_buy_sell | 2026-09-19T16:15:00.000Z | 2026-12-18T16:00:00.000Z | 8640 | 0 | 0 | 0 | `SLP-USDT.jsonl.gz` |
| SLP-USDT | open_interest_usd | 2026-09-19T16:15:00.000Z | 2026-12-18T16:00:00.000Z | 8602 | 0 | 0 | 0 | `SLP-USDT.jsonl.gz` |
| SLP-USDT | liquidations_long_short | 2026-09-19T16:15:00.000Z | 2026-12-18T16:00:00.000Z | 8640 | 0 | 0 | 0 | `SLP-USDT.jsonl.gz` |
| SLP-USDT | funding_rate_oi_weighted | 2026-09-19T16:15:00.000Z | 2026-12-18T16:00:00.000Z | 8640 | 0 | 0 | 0 | `SLP-USDT.jsonl.gz` |
| SLX-USDT | price_ohlc_bingx | 2026-09-18T00:00:00.000Z | 2026-12-18T16:00:00.000Z | 8801 | 0 | 0 | 0 | `SLX-USDT.jsonl.gz` |
| SLX-USDT | futures_taker_buy_sell | 2026-09-19T16:15:00.000Z | 2026-12-18T16:00:00.000Z | 8640 | 0 | 0 | 0 | `SLX-USDT.jsonl.gz` |
| SLX-USDT | spot_taker_buy_sell | 2026-09-19T16:15:00.000Z | 2026-12-18T16:00:00.000Z | 8640 | 0 | 0 | 0 | `SLX-USDT.jsonl.gz` |
| SLX-USDT | open_interest_usd | 2026-09-19T16:15:00.000Z | 2026-12-18T16:00:00.000Z | 8600 | 0 | 0 | 0 | `SLX-USDT.jsonl.gz` |
| SLX-USDT | liquidations_long_short | 2026-09-19T16:15:00.000Z | 2026-12-18T16:00:00.000Z | 8640 | 0 | 0 | 0 | `SLX-USDT.jsonl.gz` |
| SLX-USDT | funding_rate_oi_weighted | 2026-09-19T16:15:00.000Z | 2026-12-18T16:00:00.000Z | 8640 | 0 | 0 | 0 | `SLX-USDT.jsonl.gz` |
| SNX-USDT | price_ohlc_bingx | 2026-09-18T00:00:00.000Z | 2026-12-18T16:00:00.000Z | 8801 | 0 | 0 | 0 | `SNX-USDT.jsonl.gz` |
| SNX-USDT | futures_taker_buy_sell | 2026-09-19T16:15:00.000Z | 2026-12-18T16:00:00.000Z | 8640 | 0 | 0 | 0 | `SNX-USDT.jsonl.gz` |
| SNX-USDT | spot_taker_buy_sell | 2026-09-19T16:15:00.000Z | 2026-12-18T16:00:00.000Z | 8640 | 0 | 0 | 0 | `SNX-USDT.jsonl.gz` |
| SNX-USDT | open_interest_usd | 2026-09-19T16:15:00.000Z | 2026-12-18T16:00:00.000Z | 8619 | 0 | 0 | 0 | `SNX-USDT.jsonl.gz` |
| SNX-USDT | liquidations_long_short | 2026-09-19T16:15:00.000Z | 2026-12-18T16:00:00.000Z | 8640 | 0 | 0 | 0 | `SNX-USDT.jsonl.gz` |
| SNX-USDT | funding_rate_oi_weighted | 2026-09-19T16:15:00.000Z | 2026-12-18T16:00:00.000Z | 8640 | 0 | 0 | 0 | `SNX-USDT.jsonl.gz` |
| SOLV-USDT | price_ohlc_bingx | 2026-09-18T00:00:00.000Z | 2026-12-18T16:00:00.000Z | 8801 | 0 | 0 | 0 | `SOLV-USDT.jsonl.gz` |
| SOLV-USDT | futures_taker_buy_sell | 2026-09-19T16:15:00.000Z | 2026-12-18T16:00:00.000Z | 8640 | 0 | 0 | 0 | `SOLV-USDT.jsonl.gz` |
| SOLV-USDT | spot_taker_buy_sell | 2026-09-19T16:15:00.000Z | 2026-12-18T16:00:00.000Z | 8640 | 0 | 0 | 0 | `SOLV-USDT.jsonl.gz` |
| SOLV-USDT | open_interest_usd | 2026-09-19T16:15:00.000Z | 2026-12-18T16:00:00.000Z | 8592 | 0 | 0 | 0 | `SOLV-USDT.jsonl.gz` |
| SOLV-USDT | liquidations_long_short | 2026-09-19T16:15:00.000Z | 2026-12-18T16:00:00.000Z | 8640 | 0 | 0 | 0 | `SOLV-USDT.jsonl.gz` |
| SOLV-USDT | funding_rate_oi_weighted | 2026-09-19T16:15:00.000Z | 2026-12-18T16:00:00.000Z | 8640 | 0 | 0 | 0 | `SOLV-USDT.jsonl.gz` |
| SOMI-USDT | price_ohlc_bingx | 2026-09-18T00:00:00.000Z | 2026-12-18T16:00:00.000Z | 8801 | 0 | 0 | 0 | `SOMI-USDT.jsonl.gz` |
| SOMI-USDT | futures_taker_buy_sell | 2026-09-19T16:15:00.000Z | 2026-12-18T16:00:00.000Z | 8640 | 0 | 0 | 0 | `SOMI-USDT.jsonl.gz` |
| SOMI-USDT | spot_taker_buy_sell | 2026-09-19T16:15:00.000Z | 2026-12-18T16:00:00.000Z | 8640 | 0 | 0 | 0 | `SOMI-USDT.jsonl.gz` |
| SOMI-USDT | open_interest_usd | 2026-09-19T16:15:00.000Z | 2026-12-18T16:00:00.000Z | 8614 | 0 | 0 | 0 | `SOMI-USDT.jsonl.gz` |
| SOMI-USDT | liquidations_long_short | 2026-09-19T16:15:00.000Z | 2026-12-18T16:00:00.000Z | 8640 | 0 | 0 | 0 | `SOMI-USDT.jsonl.gz` |
| SOMI-USDT | funding_rate_oi_weighted | 2026-09-19T16:15:00.000Z | 2026-12-18T16:00:00.000Z | 8640 | 0 | 0 | 0 | `SOMI-USDT.jsonl.gz` |
| SOON-USDT | price_ohlc_bingx | 2026-09-18T00:00:00.000Z | 2026-12-18T16:00:00.000Z | 8801 | 0 | 0 | 0 | `SOON-USDT.jsonl.gz` |
| SOON-USDT | futures_taker_buy_sell | 2026-09-19T16:15:00.000Z | 2026-12-18T16:00:00.000Z | 8640 | 0 | 0 | 0 | `SOON-USDT.jsonl.gz` |
| SOON-USDT | spot_taker_buy_sell | 2026-09-19T16:15:00.000Z | 2026-12-18T16:00:00.000Z | 8640 | 0 | 0 | 0 | `SOON-USDT.jsonl.gz` |
| SOON-USDT | open_interest_usd | 2026-09-19T16:15:00.000Z | 2026-12-18T16:00:00.000Z | 8619 | 0 | 0 | 0 | `SOON-USDT.jsonl.gz` |
| SOON-USDT | liquidations_long_short | 2026-09-19T16:15:00.000Z | 2026-12-18T16:00:00.000Z | 8640 | 0 | 0 | 0 | `SOON-USDT.jsonl.gz` |
| SOON-USDT | funding_rate_oi_weighted | 2026-09-19T16:15:00.000Z | 2026-12-18T16:00:00.000Z | 8640 | 0 | 0 | 0 | `SOON-USDT.jsonl.gz` |
| SOPH-USDT | price_ohlc_bingx | 2026-09-18T00:00:00.000Z | 2026-12-18T16:00:00.000Z | 8801 | 0 | 0 | 0 | `SOPH-USDT.jsonl.gz` |
| SOPH-USDT | futures_taker_buy_sell | 2026-09-19T16:15:00.000Z | 2026-12-18T16:00:00.000Z | 8640 | 0 | 0 | 0 | `SOPH-USDT.jsonl.gz` |
| SOPH-USDT | spot_taker_buy_sell | 2026-09-19T16:15:00.000Z | 2026-12-18T16:00:00.000Z | 8640 | 0 | 0 | 0 | `SOPH-USDT.jsonl.gz` |
| SOPH-USDT | open_interest_usd | 2026-09-19T16:15:00.000Z | 2026-12-18T16:00:00.000Z | 8612 | 0 | 0 | 0 | `SOPH-USDT.jsonl.gz` |
| SOPH-USDT | liquidations_long_short | 2026-09-19T16:15:00.000Z | 2026-12-18T16:00:00.000Z | 8640 | 0 | 0 | 0 | `SOPH-USDT.jsonl.gz` |
| SOPH-USDT | funding_rate_oi_weighted | 2026-09-19T16:15:00.000Z | 2026-12-18T16:00:00.000Z | 8640 | 0 | 0 | 0 | `SOPH-USDT.jsonl.gz` |
| SPACECOIN-USDT | price_ohlc_bingx | нет данных | нет данных | 0 | 0 | 0 | 9 | `SPACECOIN-USDT.jsonl.gz` |
| SPACECOIN-USDT | futures_taker_buy_sell | 2026-09-19T16:15:00.000Z | 2026-12-18T16:00:00.000Z | 8640 | 0 | 0 | 0 | `SPACECOIN-USDT.jsonl.gz` |
| SPACECOIN-USDT | spot_taker_buy_sell | 2026-09-19T16:15:00.000Z | 2026-12-18T16:00:00.000Z | 8640 | 0 | 0 | 0 | `SPACECOIN-USDT.jsonl.gz` |
| SPACECOIN-USDT | open_interest_usd | 2026-09-19T16:15:00.000Z | 2026-12-18T16:00:00.000Z | 8619 | 0 | 0 | 0 | `SPACECOIN-USDT.jsonl.gz` |
| SPACECOIN-USDT | liquidations_long_short | 2026-09-19T16:15:00.000Z | 2026-12-18T16:00:00.000Z | 8640 | 0 | 0 | 0 | `SPACECOIN-USDT.jsonl.gz` |
| SPACECOIN-USDT | funding_rate_oi_weighted | 2026-09-19T16:15:00.000Z | 2026-12-18T16:00:00.000Z | 8640 | 0 | 0 | 0 | `SPACECOIN-USDT.jsonl.gz` |
| SPK-USDT | price_ohlc_bingx | 2026-09-18T00:00:00.000Z | 2026-12-18T16:00:00.000Z | 8801 | 0 | 0 | 0 | `SPK-USDT.jsonl.gz` |
| SPK-USDT | futures_taker_buy_sell | 2026-09-19T16:15:00.000Z | 2026-12-18T16:00:00.000Z | 8640 | 0 | 0 | 0 | `SPK-USDT.jsonl.gz` |
| SPK-USDT | spot_taker_buy_sell | 2026-09-19T16:15:00.000Z | 2026-12-18T16:00:00.000Z | 8640 | 0 | 0 | 0 | `SPK-USDT.jsonl.gz` |
| SPK-USDT | open_interest_usd | 2026-09-19T16:15:00.000Z | 2026-12-18T16:00:00.000Z | 8617 | 0 | 0 | 0 | `SPK-USDT.jsonl.gz` |
| SPK-USDT | liquidations_long_short | 2026-09-19T16:15:00.000Z | 2026-12-18T16:00:00.000Z | 8640 | 0 | 0 | 0 | `SPK-USDT.jsonl.gz` |
| SPK-USDT | funding_rate_oi_weighted | 2026-09-19T16:15:00.000Z | 2026-12-18T16:00:00.000Z | 8640 | 0 | 0 | 0 | `SPK-USDT.jsonl.gz` |
| SPORTFUN-USDT | price_ohlc_bingx | нет данных | нет данных | 0 | 0 | 0 | 9 | `SPORTFUN-USDT.jsonl.gz` |
| SPORTFUN-USDT | futures_taker_buy_sell | 2026-09-19T16:15:00.000Z | 2026-12-18T16:00:00.000Z | 8640 | 0 | 0 | 0 | `SPORTFUN-USDT.jsonl.gz` |
| SPORTFUN-USDT | spot_taker_buy_sell | нет данных | нет данных | 0 | 9 | 0 | 0 | `SPORTFUN-USDT.jsonl.gz` |
| SPORTFUN-USDT | open_interest_usd | 2026-09-19T16:15:00.000Z | 2026-12-18T16:00:00.000Z | 8586 | 0 | 0 | 0 | `SPORTFUN-USDT.jsonl.gz` |
| SPORTFUN-USDT | liquidations_long_short | 2026-09-19T16:15:00.000Z | 2026-12-18T16:00:00.000Z | 8640 | 0 | 0 | 0 | `SPORTFUN-USDT.jsonl.gz` |
| SPORTFUN-USDT | funding_rate_oi_weighted | 2026-09-19T16:15:00.000Z | 2026-12-18T16:00:00.000Z | 8640 | 0 | 0 | 0 | `SPORTFUN-USDT.jsonl.gz` |
| SPX-USDT | price_ohlc_bingx | 2026-09-18T00:00:00.000Z | 2026-12-18T16:00:00.000Z | 8801 | 0 | 0 | 0 | `SPX-USDT.jsonl.gz` |
| SPX-USDT | futures_taker_buy_sell | 2026-09-19T16:15:00.000Z | 2026-12-18T16:00:00.000Z | 8640 | 0 | 0 | 0 | `SPX-USDT.jsonl.gz` |
| SPX-USDT | spot_taker_buy_sell | 2026-09-19T16:15:00.000Z | 2026-12-18T16:00:00.000Z | 8640 | 0 | 0 | 0 | `SPX-USDT.jsonl.gz` |
| SPX-USDT | open_interest_usd | 2026-09-19T16:15:00.000Z | 2026-12-18T16:00:00.000Z | 8615 | 0 | 0 | 0 | `SPX-USDT.jsonl.gz` |
| SPX-USDT | liquidations_long_short | 2026-09-19T16:15:00.000Z | 2026-12-18T16:00:00.000Z | 8640 | 0 | 0 | 0 | `SPX-USDT.jsonl.gz` |
| SPX-USDT | funding_rate_oi_weighted | 2026-09-19T16:15:00.000Z | 2026-12-18T16:00:00.000Z | 8640 | 0 | 0 | 0 | `SPX-USDT.jsonl.gz` |
| SQD-USDT | price_ohlc_bingx | 2026-09-18T00:00:00.000Z | 2026-12-18T16:00:00.000Z | 8801 | 0 | 0 | 0 | `SQD-USDT.jsonl.gz` |
| SQD-USDT | futures_taker_buy_sell | 2026-09-19T16:15:00.000Z | 2026-12-18T16:00:00.000Z | 8640 | 0 | 0 | 0 | `SQD-USDT.jsonl.gz` |
| SQD-USDT | spot_taker_buy_sell | 2026-09-19T16:15:00.000Z | 2026-12-18T16:00:00.000Z | 8640 | 0 | 0 | 0 | `SQD-USDT.jsonl.gz` |
| SQD-USDT | open_interest_usd | 2026-09-19T16:15:00.000Z | 2026-12-18T16:00:00.000Z | 8615 | 0 | 0 | 0 | `SQD-USDT.jsonl.gz` |
| SQD-USDT | liquidations_long_short | 2026-09-19T16:15:00.000Z | 2026-12-18T16:00:00.000Z | 8640 | 0 | 0 | 0 | `SQD-USDT.jsonl.gz` |
| SQD-USDT | funding_rate_oi_weighted | 2026-09-19T16:15:00.000Z | 2026-12-18T16:00:00.000Z | 8640 | 0 | 0 | 0 | `SQD-USDT.jsonl.gz` |
| SSV-USDT | price_ohlc_bingx | 2026-09-18T00:00:00.000Z | 2026-12-18T16:00:00.000Z | 8801 | 0 | 0 | 0 | `SSV-USDT.jsonl.gz` |
| SSV-USDT | futures_taker_buy_sell | 2026-09-19T16:15:00.000Z | 2026-12-18T16:00:00.000Z | 8640 | 0 | 0 | 0 | `SSV-USDT.jsonl.gz` |
| SSV-USDT | spot_taker_buy_sell | 2026-09-19T16:15:00.000Z | 2026-12-18T16:15:00.000Z | 8641 | 0 | 0 | 0 | `SSV-USDT.jsonl.gz` |
| SSV-USDT | open_interest_usd | 2026-09-19T16:30:00.000Z | 2026-12-18T16:15:00.000Z | 8595 | 0 | 0 | 0 | `SSV-USDT.jsonl.gz` |
| SSV-USDT | liquidations_long_short | 2026-09-19T16:30:00.000Z | 2026-12-18T16:15:00.000Z | 8640 | 0 | 0 | 0 | `SSV-USDT.jsonl.gz` |
| SSV-USDT | funding_rate_oi_weighted | 2026-09-19T16:30:00.000Z | 2026-12-18T16:15:00.000Z | 8640 | 0 | 0 | 0 | `SSV-USDT.jsonl.gz` |
| STABLE-USDT | price_ohlc_bingx | 2026-09-18T00:00:00.000Z | 2026-12-18T16:15:00.000Z | 8802 | 0 | 0 | 0 | `STABLE-USDT.jsonl.gz` |
| STABLE-USDT | futures_taker_buy_sell | 2026-09-19T16:30:00.000Z | 2026-12-18T16:15:00.000Z | 8640 | 0 | 0 | 0 | `STABLE-USDT.jsonl.gz` |
| STABLE-USDT | spot_taker_buy_sell | 2026-09-19T16:30:00.000Z | 2026-12-18T16:15:00.000Z | 8640 | 0 | 0 | 0 | `STABLE-USDT.jsonl.gz` |
| STABLE-USDT | open_interest_usd | 2026-09-19T16:30:00.000Z | 2026-12-18T16:15:00.000Z | 8619 | 0 | 0 | 0 | `STABLE-USDT.jsonl.gz` |
| STABLE-USDT | liquidations_long_short | 2026-09-19T16:30:00.000Z | 2026-12-18T16:15:00.000Z | 8640 | 0 | 0 | 0 | `STABLE-USDT.jsonl.gz` |
| STABLE-USDT | funding_rate_oi_weighted | 2026-09-19T16:30:00.000Z | 2026-12-18T16:15:00.000Z | 8640 | 0 | 0 | 0 | `STABLE-USDT.jsonl.gz` |
| STAR-USDT | price_ohlc_bingx | 2026-09-18T00:00:00.000Z | 2026-12-18T16:15:00.000Z | 8802 | 0 | 0 | 0 | `STAR-USDT.jsonl.gz` |
| STAR-USDT | futures_taker_buy_sell | 2026-09-19T16:30:00.000Z | 2026-12-18T16:15:00.000Z | 8640 | 0 | 0 | 0 | `STAR-USDT.jsonl.gz` |
| STAR-USDT | spot_taker_buy_sell | нет данных | нет данных | 0 | 9 | 0 | 0 | `STAR-USDT.jsonl.gz` |
| STAR-USDT | open_interest_usd | 2026-09-19T16:30:00.000Z | 2026-12-18T16:15:00.000Z | 8617 | 0 | 0 | 0 | `STAR-USDT.jsonl.gz` |
| STAR-USDT | liquidations_long_short | 2026-09-19T16:30:00.000Z | 2026-12-18T16:15:00.000Z | 8640 | 0 | 0 | 0 | `STAR-USDT.jsonl.gz` |
| STAR-USDT | funding_rate_oi_weighted | 2026-09-19T16:30:00.000Z | 2026-12-18T16:15:00.000Z | 8640 | 0 | 0 | 0 | `STAR-USDT.jsonl.gz` |
| STBL-USDT | price_ohlc_bingx | 2026-09-18T00:00:00.000Z | 2026-12-18T16:15:00.000Z | 8802 | 0 | 0 | 0 | `STBL-USDT.jsonl.gz` |
| STBL-USDT | futures_taker_buy_sell | 2026-09-19T16:30:00.000Z | 2026-12-18T16:15:00.000Z | 8640 | 0 | 0 | 0 | `STBL-USDT.jsonl.gz` |
| STBL-USDT | spot_taker_buy_sell | 2026-09-19T16:30:00.000Z | 2026-12-18T16:15:00.000Z | 8640 | 0 | 0 | 0 | `STBL-USDT.jsonl.gz` |
| STBL-USDT | open_interest_usd | 2026-09-19T16:30:00.000Z | 2026-12-18T16:15:00.000Z | 8618 | 0 | 0 | 0 | `STBL-USDT.jsonl.gz` |
| STBL-USDT | liquidations_long_short | 2026-09-19T16:30:00.000Z | 2026-12-18T16:15:00.000Z | 8640 | 0 | 0 | 0 | `STBL-USDT.jsonl.gz` |
| STBL-USDT | funding_rate_oi_weighted | 2026-09-19T16:30:00.000Z | 2026-12-18T16:15:00.000Z | 8640 | 0 | 0 | 0 | `STBL-USDT.jsonl.gz` |
| STEEM-USDT | price_ohlc_bingx | 2026-09-18T00:00:00.000Z | 2026-12-18T16:15:00.000Z | 8802 | 0 | 0 | 0 | `STEEM-USDT.jsonl.gz` |
| STEEM-USDT | futures_taker_buy_sell | 2026-09-19T16:30:00.000Z | 2026-12-18T16:15:00.000Z | 8640 | 0 | 0 | 0 | `STEEM-USDT.jsonl.gz` |
| STEEM-USDT | spot_taker_buy_sell | 2026-09-19T16:30:00.000Z | 2026-12-18T16:15:00.000Z | 8640 | 0 | 0 | 0 | `STEEM-USDT.jsonl.gz` |
| STEEM-USDT | open_interest_usd | 2026-09-19T16:30:00.000Z | 2026-12-18T16:15:00.000Z | 8520 | 0 | 0 | 0 | `STEEM-USDT.jsonl.gz` |
| STEEM-USDT | liquidations_long_short | 2026-09-19T16:30:00.000Z | 2026-12-18T16:15:00.000Z | 8640 | 0 | 0 | 0 | `STEEM-USDT.jsonl.gz` |
| STEEM-USDT | funding_rate_oi_weighted | 2026-09-19T16:30:00.000Z | 2026-12-18T16:15:00.000Z | 8640 | 0 | 0 | 0 | `STEEM-USDT.jsonl.gz` |
| STO-USDT | price_ohlc_bingx | 2026-09-18T00:00:00.000Z | 2026-12-18T16:15:00.000Z | 8802 | 0 | 0 | 0 | `STO-USDT.jsonl.gz` |
| STO-USDT | futures_taker_buy_sell | 2026-09-19T16:30:00.000Z | 2026-12-18T16:15:00.000Z | 8640 | 0 | 0 | 0 | `STO-USDT.jsonl.gz` |
| STO-USDT | spot_taker_buy_sell | 2026-09-19T16:30:00.000Z | 2026-12-18T16:15:00.000Z | 8640 | 0 | 0 | 0 | `STO-USDT.jsonl.gz` |
| STO-USDT | open_interest_usd | 2026-09-19T16:30:00.000Z | 2026-12-18T16:15:00.000Z | 8581 | 0 | 0 | 0 | `STO-USDT.jsonl.gz` |
| STO-USDT | liquidations_long_short | 2026-09-19T16:30:00.000Z | 2026-12-18T16:15:00.000Z | 8640 | 0 | 0 | 0 | `STO-USDT.jsonl.gz` |
| STO-USDT | funding_rate_oi_weighted | 2026-09-19T16:30:00.000Z | 2026-12-18T16:15:00.000Z | 8640 | 0 | 0 | 0 | `STO-USDT.jsonl.gz` |
| STONK-USDT | price_ohlc_bingx | 2026-09-18T00:00:00.000Z | 2026-12-18T16:15:00.000Z | 8802 | 0 | 0 | 0 | `STONK-USDT.jsonl.gz` |
| STONK-USDT | futures_taker_buy_sell | 2026-09-19T16:30:00.000Z | 2026-12-18T16:15:00.000Z | 8640 | 0 | 0 | 0 | `STONK-USDT.jsonl.gz` |
| STONK-USDT | spot_taker_buy_sell | 2026-09-19T16:30:00.000Z | 2026-12-18T16:15:00.000Z | 8640 | 0 | 0 | 0 | `STONK-USDT.jsonl.gz` |
| STONK-USDT | open_interest_usd | 2026-09-19T16:30:00.000Z | 2026-12-18T16:15:00.000Z | 8617 | 0 | 0 | 0 | `STONK-USDT.jsonl.gz` |
| STONK-USDT | liquidations_long_short | 2026-09-19T16:30:00.000Z | 2026-12-18T16:15:00.000Z | 8640 | 0 | 0 | 0 | `STONK-USDT.jsonl.gz` |
| STONK-USDT | funding_rate_oi_weighted | 2026-09-19T16:30:00.000Z | 2026-12-18T16:15:00.000Z | 8640 | 0 | 0 | 0 | `STONK-USDT.jsonl.gz` |
| STRK-USDT | price_ohlc_bingx | 2026-09-18T00:00:00.000Z | 2026-12-18T16:15:00.000Z | 8802 | 0 | 0 | 0 | `STRK-USDT.jsonl.gz` |
| STRK-USDT | futures_taker_buy_sell | 2026-09-19T16:30:00.000Z | 2026-12-18T16:15:00.000Z | 8640 | 0 | 0 | 0 | `STRK-USDT.jsonl.gz` |
| STRK-USDT | spot_taker_buy_sell | 2026-09-19T16:30:00.000Z | 2026-12-18T16:15:00.000Z | 8640 | 0 | 0 | 0 | `STRK-USDT.jsonl.gz` |
| STRK-USDT | open_interest_usd | 2026-09-19T16:30:00.000Z | 2026-12-18T16:15:00.000Z | 8619 | 0 | 0 | 0 | `STRK-USDT.jsonl.gz` |
| STRK-USDT | liquidations_long_short | 2026-09-19T16:30:00.000Z | 2026-12-18T16:15:00.000Z | 8640 | 0 | 0 | 0 | `STRK-USDT.jsonl.gz` |
| STRK-USDT | funding_rate_oi_weighted | 2026-09-19T16:30:00.000Z | 2026-12-18T16:15:00.000Z | 8640 | 0 | 0 | 0 | `STRK-USDT.jsonl.gz` |
| STRN-USDT | price_ohlc_bingx | нет данных | нет данных | 0 | 9 | 0 | 0 | `STRN-USDT.jsonl.gz` |
| STRN-USDT | futures_taker_buy_sell | 2026-09-19T16:30:00.000Z | 2026-12-18T16:15:00.000Z | 8640 | 0 | 0 | 0 | `STRN-USDT.jsonl.gz` |
| STRN-USDT | spot_taker_buy_sell | 2026-09-19T16:30:00.000Z | 2026-12-18T16:15:00.000Z | 8640 | 0 | 0 | 0 | `STRN-USDT.jsonl.gz` |
| STRN-USDT | open_interest_usd | 2026-12-09T11:00:00.000Z | 2026-12-18T16:15:00.000Z | 886 | 7 | 0 | 0 | `STRN-USDT.jsonl.gz` |
| STRN-USDT | liquidations_long_short | 2026-09-19T16:30:00.000Z | 2026-12-18T16:15:00.000Z | 8640 | 0 | 0 | 0 | `STRN-USDT.jsonl.gz` |
| STRN-USDT | funding_rate_oi_weighted | 2026-12-09T11:00:00.000Z | 2026-12-18T16:15:00.000Z | 886 | 7 | 0 | 0 | `STRN-USDT.jsonl.gz` |
| STX-USDT | price_ohlc_bingx | 2026-09-18T00:00:00.000Z | 2026-12-18T16:15:00.000Z | 8802 | 0 | 0 | 0 | `STX-USDT.jsonl.gz` |
| STX-USDT | futures_taker_buy_sell | 2026-09-19T16:30:00.000Z | 2026-12-18T16:15:00.000Z | 8640 | 0 | 0 | 0 | `STX-USDT.jsonl.gz` |
| STX-USDT | spot_taker_buy_sell | 2026-09-19T16:30:00.000Z | 2026-12-18T16:15:00.000Z | 8640 | 0 | 0 | 0 | `STX-USDT.jsonl.gz` |
| STX-USDT | open_interest_usd | 2026-09-19T16:30:00.000Z | 2026-12-18T16:15:00.000Z | 8617 | 0 | 0 | 0 | `STX-USDT.jsonl.gz` |
| STX-USDT | liquidations_long_short | 2026-09-19T16:30:00.000Z | 2026-12-18T16:15:00.000Z | 8640 | 0 | 0 | 0 | `STX-USDT.jsonl.gz` |
| STX-USDT | funding_rate_oi_weighted | 2026-09-19T16:30:00.000Z | 2026-12-18T16:15:00.000Z | 8640 | 0 | 0 | 0 | `STX-USDT.jsonl.gz` |
| SUI-USDT | price_ohlc_bingx | 2026-09-18T00:00:00.000Z | 2026-12-18T16:15:00.000Z | 8802 | 0 | 0 | 0 | `SUI-USDT.jsonl.gz` |
| SUI-USDT | futures_taker_buy_sell | 2026-09-19T16:30:00.000Z | 2026-12-18T16:15:00.000Z | 8640 | 0 | 0 | 0 | `SUI-USDT.jsonl.gz` |
| SUI-USDT | spot_taker_buy_sell | 2026-09-19T16:30:00.000Z | 2026-12-18T16:15:00.000Z | 8640 | 0 | 0 | 0 | `SUI-USDT.jsonl.gz` |
| SUI-USDT | open_interest_usd | 2026-09-19T16:30:00.000Z | 2026-12-18T16:15:00.000Z | 8617 | 0 | 0 | 0 | `SUI-USDT.jsonl.gz` |
| SUI-USDT | liquidations_long_short | 2026-09-19T16:30:00.000Z | 2026-12-18T16:15:00.000Z | 8640 | 0 | 0 | 0 | `SUI-USDT.jsonl.gz` |
| SUI-USDT | funding_rate_oi_weighted | 2026-09-19T16:30:00.000Z | 2026-12-18T16:15:00.000Z | 8640 | 0 | 0 | 0 | `SUI-USDT.jsonl.gz` |
| SUN-USDT | price_ohlc_bingx | 2026-09-18T00:00:00.000Z | 2026-12-18T16:15:00.000Z | 8802 | 0 | 0 | 0 | `SUN-USDT.jsonl.gz` |
| SUN-USDT | futures_taker_buy_sell | 2026-09-19T16:30:00.000Z | 2026-12-18T16:15:00.000Z | 8640 | 0 | 0 | 0 | `SUN-USDT.jsonl.gz` |
| SUN-USDT | spot_taker_buy_sell | 2026-09-19T16:30:00.000Z | 2026-12-18T16:15:00.000Z | 8640 | 0 | 0 | 0 | `SUN-USDT.jsonl.gz` |
| SUN-USDT | open_interest_usd | 2026-09-19T16:30:00.000Z | 2026-12-18T16:15:00.000Z | 8581 | 0 | 0 | 0 | `SUN-USDT.jsonl.gz` |
| SUN-USDT | liquidations_long_short | 2026-09-19T16:30:00.000Z | 2026-12-18T16:15:00.000Z | 8640 | 0 | 0 | 0 | `SUN-USDT.jsonl.gz` |
| SUN-USDT | funding_rate_oi_weighted | 2026-09-19T16:30:00.000Z | 2026-12-18T16:15:00.000Z | 8640 | 0 | 0 | 0 | `SUN-USDT.jsonl.gz` |
| SUPER-USDT | price_ohlc_bingx | 2026-09-18T00:00:00.000Z | 2026-12-18T16:15:00.000Z | 8802 | 0 | 0 | 0 | `SUPER-USDT.jsonl.gz` |
| SUPER-USDT | futures_taker_buy_sell | 2026-09-19T16:30:00.000Z | 2026-12-18T16:15:00.000Z | 8640 | 0 | 0 | 0 | `SUPER-USDT.jsonl.gz` |
| SUPER-USDT | spot_taker_buy_sell | 2026-09-19T16:30:00.000Z | 2026-12-18T16:15:00.000Z | 8640 | 0 | 0 | 0 | `SUPER-USDT.jsonl.gz` |
| SUPER-USDT | open_interest_usd | 2026-09-19T16:30:00.000Z | 2026-12-18T16:15:00.000Z | 8617 | 0 | 0 | 0 | `SUPER-USDT.jsonl.gz` |
| SUPER-USDT | liquidations_long_short | 2026-09-19T16:30:00.000Z | 2026-12-18T16:15:00.000Z | 8640 | 0 | 0 | 0 | `SUPER-USDT.jsonl.gz` |
| SUPER-USDT | funding_rate_oi_weighted | 2026-09-19T16:30:00.000Z | 2026-12-18T16:15:00.000Z | 8640 | 0 | 0 | 0 | `SUPER-USDT.jsonl.gz` |
| SUSHI-USDT | price_ohlc_bingx | 2026-09-18T00:00:00.000Z | 2026-12-18T16:15:00.000Z | 8802 | 0 | 0 | 0 | `SUSHI-USDT.jsonl.gz` |
| SUSHI-USDT | futures_taker_buy_sell | 2026-09-19T16:30:00.000Z | 2026-12-18T16:15:00.000Z | 8640 | 0 | 0 | 0 | `SUSHI-USDT.jsonl.gz` |
| SUSHI-USDT | spot_taker_buy_sell | 2026-09-19T16:30:00.000Z | 2026-12-18T16:15:00.000Z | 8640 | 0 | 0 | 0 | `SUSHI-USDT.jsonl.gz` |
| SUSHI-USDT | open_interest_usd | 2026-09-19T16:30:00.000Z | 2026-12-18T16:15:00.000Z | 8601 | 0 | 0 | 0 | `SUSHI-USDT.jsonl.gz` |
| SUSHI-USDT | liquidations_long_short | 2026-09-19T16:30:00.000Z | 2026-12-18T16:15:00.000Z | 8640 | 0 | 0 | 0 | `SUSHI-USDT.jsonl.gz` |
| SUSHI-USDT | funding_rate_oi_weighted | 2026-09-19T16:30:00.000Z | 2026-12-18T16:15:00.000Z | 8640 | 0 | 0 | 0 | `SUSHI-USDT.jsonl.gz` |
| SWARMS-USDT | price_ohlc_bingx | 2026-09-18T00:00:00.000Z | 2026-12-18T16:15:00.000Z | 8802 | 0 | 0 | 0 | `SWARMS-USDT.jsonl.gz` |
| SWARMS-USDT | futures_taker_buy_sell | 2026-09-19T16:30:00.000Z | 2026-12-18T16:15:00.000Z | 8640 | 0 | 0 | 0 | `SWARMS-USDT.jsonl.gz` |
| SWARMS-USDT | spot_taker_buy_sell | 2026-09-19T16:30:00.000Z | 2026-12-18T16:15:00.000Z | 8640 | 0 | 0 | 0 | `SWARMS-USDT.jsonl.gz` |
| SWARMS-USDT | open_interest_usd | 2026-09-19T16:30:00.000Z | 2026-12-18T16:15:00.000Z | 8617 | 0 | 0 | 0 | `SWARMS-USDT.jsonl.gz` |
| SWARMS-USDT | liquidations_long_short | 2026-09-19T16:30:00.000Z | 2026-12-18T16:15:00.000Z | 8640 | 0 | 0 | 0 | `SWARMS-USDT.jsonl.gz` |
| SWARMS-USDT | funding_rate_oi_weighted | 2026-09-19T16:30:00.000Z | 2026-12-18T16:15:00.000Z | 8640 | 0 | 0 | 0 | `SWARMS-USDT.jsonl.gz` |
| SXT-USDT | price_ohlc_bingx | 2026-09-18T00:00:00.000Z | 2026-12-18T16:15:00.000Z | 8802 | 0 | 0 | 0 | `SXT-USDT.jsonl.gz` |
| SXT-USDT | futures_taker_buy_sell | 2026-09-19T16:30:00.000Z | 2026-12-18T16:15:00.000Z | 8640 | 0 | 0 | 0 | `SXT-USDT.jsonl.gz` |
| SXT-USDT | spot_taker_buy_sell | 2026-09-19T16:30:00.000Z | 2026-12-18T16:15:00.000Z | 8640 | 0 | 0 | 0 | `SXT-USDT.jsonl.gz` |
| SXT-USDT | open_interest_usd | 2026-09-19T16:30:00.000Z | 2026-12-18T16:15:00.000Z | 8605 | 0 | 0 | 0 | `SXT-USDT.jsonl.gz` |
| SXT-USDT | liquidations_long_short | 2026-09-19T16:30:00.000Z | 2026-12-18T16:15:00.000Z | 8640 | 0 | 0 | 0 | `SXT-USDT.jsonl.gz` |
| SXT-USDT | funding_rate_oi_weighted | 2026-09-19T16:30:00.000Z | 2026-12-18T16:15:00.000Z | 8640 | 0 | 0 | 0 | `SXT-USDT.jsonl.gz` |
| SYN-USDT | price_ohlc_bingx | 2026-09-18T00:00:00.000Z | 2026-12-18T16:15:00.000Z | 8802 | 0 | 0 | 0 | `SYN-USDT.jsonl.gz` |
| SYN-USDT | futures_taker_buy_sell | 2026-09-19T16:30:00.000Z | 2026-12-18T16:15:00.000Z | 8640 | 0 | 0 | 0 | `SYN-USDT.jsonl.gz` |
| SYN-USDT | spot_taker_buy_sell | 2026-09-19T16:30:00.000Z | 2026-12-18T16:15:00.000Z | 8640 | 0 | 0 | 0 | `SYN-USDT.jsonl.gz` |
| SYN-USDT | open_interest_usd | 2026-09-19T16:30:00.000Z | 2026-12-18T16:15:00.000Z | 8617 | 0 | 0 | 0 | `SYN-USDT.jsonl.gz` |
| SYN-USDT | liquidations_long_short | 2026-09-19T16:30:00.000Z | 2026-12-18T16:15:00.000Z | 8640 | 0 | 0 | 0 | `SYN-USDT.jsonl.gz` |
| SYN-USDT | funding_rate_oi_weighted | 2026-09-19T16:30:00.000Z | 2026-12-18T16:15:00.000Z | 8640 | 0 | 0 | 0 | `SYN-USDT.jsonl.gz` |
| SYRUP-USDT | price_ohlc_bingx | 2026-09-18T00:00:00.000Z | 2026-12-18T16:15:00.000Z | 8802 | 0 | 0 | 0 | `SYRUP-USDT.jsonl.gz` |
| SYRUP-USDT | futures_taker_buy_sell | 2026-09-19T16:30:00.000Z | 2026-12-18T16:15:00.000Z | 8640 | 0 | 0 | 0 | `SYRUP-USDT.jsonl.gz` |
| SYRUP-USDT | spot_taker_buy_sell | 2026-09-19T16:30:00.000Z | 2026-12-18T16:15:00.000Z | 8640 | 0 | 0 | 0 | `SYRUP-USDT.jsonl.gz` |
| SYRUP-USDT | open_interest_usd | 2026-09-19T16:30:00.000Z | 2026-12-18T16:15:00.000Z | 8609 | 0 | 0 | 0 | `SYRUP-USDT.jsonl.gz` |
| SYRUP-USDT | liquidations_long_short | 2026-09-19T16:30:00.000Z | 2026-12-18T16:15:00.000Z | 8640 | 0 | 0 | 0 | `SYRUP-USDT.jsonl.gz` |
| SYRUP-USDT | funding_rate_oi_weighted | 2026-09-19T16:30:00.000Z | 2026-12-18T16:15:00.000Z | 8640 | 0 | 0 | 0 | `SYRUP-USDT.jsonl.gz` |
| TA-USDT | price_ohlc_bingx | 2026-09-18T00:00:00.000Z | 2026-12-18T16:15:00.000Z | 8802 | 0 | 0 | 0 | `TA-USDT.jsonl.gz` |
| TA-USDT | futures_taker_buy_sell | 2026-09-19T16:30:00.000Z | 2026-12-18T16:15:00.000Z | 8640 | 0 | 0 | 0 | `TA-USDT.jsonl.gz` |
| TA-USDT | spot_taker_buy_sell | 2026-09-19T16:30:00.000Z | 2026-12-18T16:15:00.000Z | 8640 | 0 | 0 | 0 | `TA-USDT.jsonl.gz` |
| TA-USDT | open_interest_usd | 2026-09-19T16:30:00.000Z | 2026-12-18T16:15:00.000Z | 8617 | 0 | 0 | 0 | `TA-USDT.jsonl.gz` |
| TA-USDT | liquidations_long_short | 2026-09-19T16:30:00.000Z | 2026-12-18T16:15:00.000Z | 8640 | 0 | 0 | 0 | `TA-USDT.jsonl.gz` |
| TA-USDT | funding_rate_oi_weighted | 2026-09-19T16:30:00.000Z | 2026-12-18T16:15:00.000Z | 8640 | 0 | 0 | 0 | `TA-USDT.jsonl.gz` |
| TAC-USDT | price_ohlc_bingx | 2026-09-18T00:00:00.000Z | 2026-12-18T16:15:00.000Z | 8802 | 0 | 0 | 0 | `TAC-USDT.jsonl.gz` |
| TAC-USDT | futures_taker_buy_sell | 2026-09-19T16:30:00.000Z | 2026-12-18T16:15:00.000Z | 8640 | 0 | 0 | 0 | `TAC-USDT.jsonl.gz` |
| TAC-USDT | spot_taker_buy_sell | 2026-09-19T16:30:00.000Z | 2026-12-18T16:15:00.000Z | 8640 | 0 | 0 | 0 | `TAC-USDT.jsonl.gz` |
| TAC-USDT | open_interest_usd | 2026-09-19T16:30:00.000Z | 2026-12-18T16:15:00.000Z | 8612 | 0 | 0 | 0 | `TAC-USDT.jsonl.gz` |
| TAC-USDT | liquidations_long_short | 2026-09-19T16:30:00.000Z | 2026-12-18T16:15:00.000Z | 8640 | 0 | 0 | 0 | `TAC-USDT.jsonl.gz` |
| TAC-USDT | funding_rate_oi_weighted | 2026-09-19T16:30:00.000Z | 2026-12-18T16:15:00.000Z | 8640 | 0 | 0 | 0 | `TAC-USDT.jsonl.gz` |
| TAG-USDT | price_ohlc_bingx | 2026-09-18T00:00:00.000Z | 2026-12-18T16:15:00.000Z | 8802 | 0 | 0 | 0 | `TAG-USDT.jsonl.gz` |
| TAG-USDT | futures_taker_buy_sell | 2026-09-19T16:30:00.000Z | 2026-12-18T16:15:00.000Z | 8640 | 0 | 0 | 0 | `TAG-USDT.jsonl.gz` |
| TAG-USDT | spot_taker_buy_sell | 2026-09-19T16:30:00.000Z | 2026-12-18T16:15:00.000Z | 8640 | 0 | 0 | 0 | `TAG-USDT.jsonl.gz` |
| TAG-USDT | open_interest_usd | 2026-09-19T16:30:00.000Z | 2026-12-18T16:15:00.000Z | 8614 | 0 | 0 | 0 | `TAG-USDT.jsonl.gz` |
| TAG-USDT | liquidations_long_short | 2026-09-19T16:30:00.000Z | 2026-12-18T16:15:00.000Z | 8640 | 0 | 0 | 0 | `TAG-USDT.jsonl.gz` |
| TAG-USDT | funding_rate_oi_weighted | 2026-09-19T16:30:00.000Z | 2026-12-18T16:15:00.000Z | 8640 | 0 | 0 | 0 | `TAG-USDT.jsonl.gz` |
| TAIKO-USDT | price_ohlc_bingx | 2026-09-18T00:00:00.000Z | 2026-12-18T16:15:00.000Z | 8802 | 0 | 0 | 0 | `TAIKO-USDT.jsonl.gz` |
| TAIKO-USDT | futures_taker_buy_sell | 2026-09-19T16:30:00.000Z | 2026-12-18T16:15:00.000Z | 8640 | 0 | 0 | 0 | `TAIKO-USDT.jsonl.gz` |
| TAIKO-USDT | spot_taker_buy_sell | 2026-09-19T16:30:00.000Z | 2026-12-18T16:15:00.000Z | 8640 | 0 | 0 | 0 | `TAIKO-USDT.jsonl.gz` |
| TAIKO-USDT | open_interest_usd | 2026-09-19T16:30:00.000Z | 2026-12-18T16:15:00.000Z | 8617 | 0 | 0 | 0 | `TAIKO-USDT.jsonl.gz` |
| TAIKO-USDT | liquidations_long_short | 2026-09-19T16:30:00.000Z | 2026-12-18T16:15:00.000Z | 8640 | 0 | 0 | 0 | `TAIKO-USDT.jsonl.gz` |
| TAIKO-USDT | funding_rate_oi_weighted | 2026-09-19T16:30:00.000Z | 2026-12-18T16:15:00.000Z | 8640 | 0 | 0 | 0 | `TAIKO-USDT.jsonl.gz` |
| TAKE-USDT | price_ohlc_bingx | 2026-09-18T00:00:00.000Z | 2026-12-18T16:15:00.000Z | 8802 | 0 | 0 | 0 | `TAKE-USDT.jsonl.gz` |
| TAKE-USDT | futures_taker_buy_sell | 2026-09-19T16:30:00.000Z | 2026-12-18T16:15:00.000Z | 8640 | 0 | 0 | 0 | `TAKE-USDT.jsonl.gz` |
| TAKE-USDT | spot_taker_buy_sell | 2026-09-19T16:30:00.000Z | 2026-12-18T16:15:00.000Z | 8640 | 0 | 0 | 0 | `TAKE-USDT.jsonl.gz` |
| TAKE-USDT | open_interest_usd | 2026-09-19T16:30:00.000Z | 2026-12-18T16:15:00.000Z | 8617 | 0 | 0 | 0 | `TAKE-USDT.jsonl.gz` |
| TAKE-USDT | liquidations_long_short | 2026-09-19T16:30:00.000Z | 2026-12-18T16:15:00.000Z | 8640 | 0 | 0 | 0 | `TAKE-USDT.jsonl.gz` |
| TAKE-USDT | funding_rate_oi_weighted | 2026-09-19T16:30:00.000Z | 2026-12-18T16:15:00.000Z | 8640 | 0 | 0 | 0 | `TAKE-USDT.jsonl.gz` |
| TAO-USDT | price_ohlc_bingx | 2026-09-18T00:00:00.000Z | 2026-12-18T16:15:00.000Z | 8802 | 0 | 0 | 0 | `TAO-USDT.jsonl.gz` |
| TAO-USDT | futures_taker_buy_sell | 2026-09-19T16:30:00.000Z | 2026-12-18T16:15:00.000Z | 8640 | 0 | 0 | 0 | `TAO-USDT.jsonl.gz` |
| TAO-USDT | spot_taker_buy_sell | 2026-09-19T16:30:00.000Z | 2026-12-18T16:15:00.000Z | 8640 | 0 | 0 | 0 | `TAO-USDT.jsonl.gz` |
| TAO-USDT | open_interest_usd | 2026-09-19T16:30:00.000Z | 2026-12-18T16:15:00.000Z | 8619 | 0 | 0 | 0 | `TAO-USDT.jsonl.gz` |
| TAO-USDT | liquidations_long_short | 2026-09-19T16:30:00.000Z | 2026-12-18T16:15:00.000Z | 8640 | 0 | 0 | 0 | `TAO-USDT.jsonl.gz` |
| TAO-USDT | funding_rate_oi_weighted | 2026-09-19T16:30:00.000Z | 2026-12-18T16:15:00.000Z | 8640 | 0 | 0 | 0 | `TAO-USDT.jsonl.gz` |
| THE-USDT | price_ohlc_bingx | 2026-09-18T00:00:00.000Z | 2026-12-18T16:15:00.000Z | 8802 | 0 | 0 | 0 | `THE-USDT.jsonl.gz` |
| THE-USDT | futures_taker_buy_sell | 2026-09-19T16:30:00.000Z | 2026-12-18T16:15:00.000Z | 8640 | 0 | 0 | 0 | `THE-USDT.jsonl.gz` |
| THE-USDT | spot_taker_buy_sell | 2026-09-19T16:30:00.000Z | 2026-12-18T16:15:00.000Z | 8640 | 0 | 0 | 0 | `THE-USDT.jsonl.gz` |
| THE-USDT | open_interest_usd | 2026-09-19T16:30:00.000Z | 2026-12-18T16:15:00.000Z | 8617 | 0 | 0 | 0 | `THE-USDT.jsonl.gz` |
| THE-USDT | liquidations_long_short | 2026-09-19T16:30:00.000Z | 2026-12-18T16:15:00.000Z | 8640 | 0 | 0 | 0 | `THE-USDT.jsonl.gz` |
| THE-USDT | funding_rate_oi_weighted | 2026-09-19T16:30:00.000Z | 2026-12-18T16:15:00.000Z | 8640 | 0 | 0 | 0 | `THE-USDT.jsonl.gz` |
| THETA-USDT | price_ohlc_bingx | 2026-09-18T00:00:00.000Z | 2026-12-18T16:15:00.000Z | 8802 | 0 | 0 | 0 | `THETA-USDT.jsonl.gz` |
| THETA-USDT | futures_taker_buy_sell | 2026-09-19T16:30:00.000Z | 2026-12-18T16:15:00.000Z | 8640 | 0 | 0 | 0 | `THETA-USDT.jsonl.gz` |
| THETA-USDT | spot_taker_buy_sell | 2026-09-19T16:30:00.000Z | 2026-12-18T16:15:00.000Z | 8640 | 0 | 0 | 0 | `THETA-USDT.jsonl.gz` |
| THETA-USDT | open_interest_usd | 2026-09-19T16:30:00.000Z | 2026-12-18T16:15:00.000Z | 8598 | 0 | 0 | 0 | `THETA-USDT.jsonl.gz` |
| THETA-USDT | liquidations_long_short | 2026-09-19T16:30:00.000Z | 2026-12-18T16:15:00.000Z | 8640 | 0 | 0 | 0 | `THETA-USDT.jsonl.gz` |
| THETA-USDT | funding_rate_oi_weighted | 2026-09-19T16:30:00.000Z | 2026-12-18T16:15:00.000Z | 8640 | 0 | 0 | 0 | `THETA-USDT.jsonl.gz` |
| TIA-USDT | price_ohlc_bingx | 2026-09-18T00:00:00.000Z | 2026-12-18T16:15:00.000Z | 8802 | 0 | 0 | 0 | `TIA-USDT.jsonl.gz` |
| TIA-USDT | futures_taker_buy_sell | 2026-09-19T16:30:00.000Z | 2026-12-18T16:15:00.000Z | 8640 | 0 | 0 | 0 | `TIA-USDT.jsonl.gz` |
| TIA-USDT | spot_taker_buy_sell | 2026-09-19T16:30:00.000Z | 2026-12-18T16:15:00.000Z | 8640 | 0 | 0 | 0 | `TIA-USDT.jsonl.gz` |
| TIA-USDT | open_interest_usd | 2026-09-19T16:30:00.000Z | 2026-12-18T16:15:00.000Z | 8619 | 0 | 0 | 0 | `TIA-USDT.jsonl.gz` |
| TIA-USDT | liquidations_long_short | 2026-09-19T16:30:00.000Z | 2026-12-18T16:15:00.000Z | 8640 | 0 | 0 | 0 | `TIA-USDT.jsonl.gz` |
| TIA-USDT | funding_rate_oi_weighted | 2026-09-19T16:30:00.000Z | 2026-12-18T16:15:00.000Z | 8640 | 0 | 0 | 0 | `TIA-USDT.jsonl.gz` |
| TLM-USDT | price_ohlc_bingx | 2026-09-18T00:00:00.000Z | 2026-12-18T16:15:00.000Z | 8802 | 0 | 0 | 0 | `TLM-USDT.jsonl.gz` |
| TLM-USDT | futures_taker_buy_sell | 2026-09-19T16:30:00.000Z | 2026-12-18T16:15:00.000Z | 8640 | 0 | 0 | 0 | `TLM-USDT.jsonl.gz` |
| TLM-USDT | spot_taker_buy_sell | 2026-09-19T16:30:00.000Z | 2026-12-18T16:30:00.000Z | 8641 | 0 | 0 | 0 | `TLM-USDT.jsonl.gz` |
| TLM-USDT | open_interest_usd | 2026-09-19T16:45:00.000Z | 2026-12-18T16:30:00.000Z | 8557 | 0 | 0 | 0 | `TLM-USDT.jsonl.gz` |
| TLM-USDT | liquidations_long_short | 2026-09-19T16:45:00.000Z | 2026-12-18T16:30:00.000Z | 8640 | 0 | 0 | 0 | `TLM-USDT.jsonl.gz` |
| TLM-USDT | funding_rate_oi_weighted | 2026-09-19T16:45:00.000Z | 2026-12-18T16:30:00.000Z | 8640 | 0 | 0 | 0 | `TLM-USDT.jsonl.gz` |
| TNSR-USDT | price_ohlc_bingx | 2026-09-18T00:00:00.000Z | 2026-12-18T16:30:00.000Z | 8803 | 0 | 0 | 0 | `TNSR-USDT.jsonl.gz` |
| TNSR-USDT | futures_taker_buy_sell | 2026-09-19T16:45:00.000Z | 2026-12-18T16:30:00.000Z | 8640 | 0 | 0 | 0 | `TNSR-USDT.jsonl.gz` |
| TNSR-USDT | spot_taker_buy_sell | 2026-09-19T16:45:00.000Z | 2026-12-18T16:30:00.000Z | 8640 | 0 | 0 | 0 | `TNSR-USDT.jsonl.gz` |
| TNSR-USDT | open_interest_usd | 2026-09-19T16:45:00.000Z | 2026-12-18T16:30:00.000Z | 8618 | 0 | 0 | 0 | `TNSR-USDT.jsonl.gz` |
| TNSR-USDT | liquidations_long_short | 2026-09-19T16:45:00.000Z | 2026-12-18T16:30:00.000Z | 8640 | 0 | 0 | 0 | `TNSR-USDT.jsonl.gz` |
| TNSR-USDT | funding_rate_oi_weighted | 2026-09-19T16:45:00.000Z | 2026-12-18T16:30:00.000Z | 8640 | 0 | 0 | 0 | `TNSR-USDT.jsonl.gz` |
| TOSHI-USDT | price_ohlc_bingx | 2026-09-18T00:00:00.000Z | 2026-12-18T16:30:00.000Z | 8803 | 0 | 0 | 0 | `TOSHI-USDT.jsonl.gz` |
| TOSHI-USDT | futures_taker_buy_sell | 2026-09-19T16:45:00.000Z | 2026-12-18T16:30:00.000Z | 8640 | 0 | 0 | 0 | `TOSHI-USDT.jsonl.gz` |
| TOSHI-USDT | spot_taker_buy_sell | 2026-09-19T16:45:00.000Z | 2026-12-18T16:30:00.000Z | 8640 | 0 | 0 | 1 | `TOSHI-USDT.jsonl.gz` |
| TOSHI-USDT | open_interest_usd | 2026-09-19T16:45:00.000Z | 2026-12-18T16:30:00.000Z | 8616 | 0 | 0 | 0 | `TOSHI-USDT.jsonl.gz` |
| TOSHI-USDT | liquidations_long_short | 2026-09-19T16:45:00.000Z | 2026-12-18T16:30:00.000Z | 8640 | 0 | 0 | 0 | `TOSHI-USDT.jsonl.gz` |
| TOSHI-USDT | funding_rate_oi_weighted | 2026-09-19T16:45:00.000Z | 2026-12-18T16:30:00.000Z | 8640 | 0 | 0 | 0 | `TOSHI-USDT.jsonl.gz` |
| TOWNS-USDT | price_ohlc_bingx | 2026-09-18T00:00:00.000Z | 2026-12-18T16:30:00.000Z | 8803 | 0 | 0 | 0 | `TOWNS-USDT.jsonl.gz` |
| TOWNS-USDT | futures_taker_buy_sell | 2026-09-19T16:45:00.000Z | 2026-12-18T16:30:00.000Z | 8640 | 0 | 0 | 0 | `TOWNS-USDT.jsonl.gz` |
| TOWNS-USDT | spot_taker_buy_sell | 2026-09-19T16:45:00.000Z | 2026-12-18T16:30:00.000Z | 8640 | 0 | 0 | 0 | `TOWNS-USDT.jsonl.gz` |
| TOWNS-USDT | open_interest_usd | 2026-09-19T16:45:00.000Z | 2026-12-18T16:30:00.000Z | 8607 | 0 | 0 | 0 | `TOWNS-USDT.jsonl.gz` |
| TOWNS-USDT | liquidations_long_short | 2026-09-19T16:45:00.000Z | 2026-12-18T16:30:00.000Z | 8640 | 0 | 0 | 0 | `TOWNS-USDT.jsonl.gz` |
| TOWNS-USDT | funding_rate_oi_weighted | 2026-09-19T16:45:00.000Z | 2026-12-18T16:30:00.000Z | 8640 | 0 | 0 | 0 | `TOWNS-USDT.jsonl.gz` |
| TRADOOR-USDT | price_ohlc_bingx | 2026-09-18T00:00:00.000Z | 2026-12-18T16:30:00.000Z | 8803 | 0 | 0 | 0 | `TRADOOR-USDT.jsonl.gz` |
| TRADOOR-USDT | futures_taker_buy_sell | 2026-09-19T16:45:00.000Z | 2026-12-18T16:30:00.000Z | 8640 | 0 | 0 | 0 | `TRADOOR-USDT.jsonl.gz` |
| TRADOOR-USDT | spot_taker_buy_sell | 2026-09-19T16:45:00.000Z | 2026-12-18T16:30:00.000Z | 8640 | 0 | 0 | 0 | `TRADOOR-USDT.jsonl.gz` |
| TRADOOR-USDT | open_interest_usd | 2026-09-19T16:45:00.000Z | 2026-12-18T16:30:00.000Z | 8418 | 0 | 0 | 0 | `TRADOOR-USDT.jsonl.gz` |
| TRADOOR-USDT | liquidations_long_short | 2026-09-19T16:45:00.000Z | 2026-12-18T16:30:00.000Z | 8640 | 0 | 0 | 0 | `TRADOOR-USDT.jsonl.gz` |
| TRADOOR-USDT | funding_rate_oi_weighted | 2026-09-19T16:45:00.000Z | 2026-12-18T16:30:00.000Z | 8640 | 0 | 0 | 0 | `TRADOOR-USDT.jsonl.gz` |
| TRB-USDT | price_ohlc_bingx | 2026-09-18T00:00:00.000Z | 2026-12-18T16:30:00.000Z | 8803 | 0 | 0 | 1 | `TRB-USDT.jsonl.gz` |
| TRB-USDT | futures_taker_buy_sell | 2026-09-19T16:45:00.000Z | 2026-12-18T16:30:00.000Z | 8640 | 0 | 0 | 0 | `TRB-USDT.jsonl.gz` |
| TRB-USDT | spot_taker_buy_sell | 2026-09-19T16:45:00.000Z | 2026-12-18T16:30:00.000Z | 8640 | 0 | 0 | 0 | `TRB-USDT.jsonl.gz` |
| TRB-USDT | open_interest_usd | 2026-09-19T16:45:00.000Z | 2026-12-18T16:30:00.000Z | 8610 | 0 | 0 | 0 | `TRB-USDT.jsonl.gz` |
| TRB-USDT | liquidations_long_short | 2026-09-19T16:45:00.000Z | 2026-12-18T16:30:00.000Z | 8640 | 0 | 0 | 0 | `TRB-USDT.jsonl.gz` |
| TRB-USDT | funding_rate_oi_weighted | 2026-09-19T16:45:00.000Z | 2026-12-18T16:30:00.000Z | 8640 | 0 | 0 | 1 | `TRB-USDT.jsonl.gz` |
| TREE-USDT | price_ohlc_bingx | 2026-09-18T00:00:00.000Z | 2026-12-18T16:30:00.000Z | 8803 | 0 | 0 | 0 | `TREE-USDT.jsonl.gz` |
| TREE-USDT | futures_taker_buy_sell | 2026-09-19T16:45:00.000Z | 2026-12-18T16:30:00.000Z | 8640 | 0 | 0 | 0 | `TREE-USDT.jsonl.gz` |
| TREE-USDT | spot_taker_buy_sell | 2026-09-19T16:45:00.000Z | 2026-12-18T16:30:00.000Z | 8640 | 0 | 0 | 0 | `TREE-USDT.jsonl.gz` |
| TREE-USDT | open_interest_usd | 2026-09-19T16:45:00.000Z | 2026-12-18T16:30:00.000Z | 8593 | 0 | 0 | 0 | `TREE-USDT.jsonl.gz` |
| TREE-USDT | liquidations_long_short | 2026-09-19T16:45:00.000Z | 2026-12-18T16:30:00.000Z | 8640 | 0 | 0 | 0 | `TREE-USDT.jsonl.gz` |
| TREE-USDT | funding_rate_oi_weighted | 2026-09-19T16:45:00.000Z | 2026-12-18T16:30:00.000Z | 8640 | 0 | 0 | 0 | `TREE-USDT.jsonl.gz` |
| TRIA-USDT | price_ohlc_bingx | 2026-09-18T00:00:00.000Z | 2026-12-18T16:30:00.000Z | 8803 | 0 | 0 | 0 | `TRIA-USDT.jsonl.gz` |
| TRIA-USDT | futures_taker_buy_sell | 2026-09-19T16:45:00.000Z | 2026-12-18T16:30:00.000Z | 8640 | 0 | 0 | 0 | `TRIA-USDT.jsonl.gz` |
| TRIA-USDT | spot_taker_buy_sell | 2026-09-19T16:45:00.000Z | 2026-12-18T16:30:00.000Z | 8640 | 0 | 0 | 0 | `TRIA-USDT.jsonl.gz` |
| TRIA-USDT | open_interest_usd | 2026-09-19T16:45:00.000Z | 2026-12-18T16:30:00.000Z | 8617 | 0 | 0 | 0 | `TRIA-USDT.jsonl.gz` |
| TRIA-USDT | liquidations_long_short | 2026-09-19T16:45:00.000Z | 2026-12-18T16:30:00.000Z | 8640 | 0 | 0 | 0 | `TRIA-USDT.jsonl.gz` |
| TRIA-USDT | funding_rate_oi_weighted | 2026-09-19T16:45:00.000Z | 2026-12-18T16:30:00.000Z | 8640 | 0 | 0 | 0 | `TRIA-USDT.jsonl.gz` |
| TRUMPSOL-USDT | price_ohlc_bingx | нет данных | нет данных | 0 | 0 | 0 | 9 | `TRUMPSOL-USDT.jsonl.gz` |
| TRUMPSOL-USDT | futures_taker_buy_sell | 2026-09-19T16:45:00.000Z | 2026-12-18T16:30:00.000Z | 8640 | 0 | 0 | 1 | `TRUMPSOL-USDT.jsonl.gz` |
| TRUMPSOL-USDT | spot_taker_buy_sell | нет данных | нет данных | 0 | 9 | 0 | 0 | `TRUMPSOL-USDT.jsonl.gz` |
| TRUMPSOL-USDT | open_interest_usd | 2026-09-19T16:45:00.000Z | 2026-12-18T16:30:00.000Z | 8617 | 0 | 0 | 0 | `TRUMPSOL-USDT.jsonl.gz` |
| TRUMPSOL-USDT | liquidations_long_short | нет данных | нет данных | 0 | 9 | 0 | 0 | `TRUMPSOL-USDT.jsonl.gz` |
| TRUMPSOL-USDT | funding_rate_oi_weighted | 2026-09-19T16:45:00.000Z | 2026-12-18T16:30:00.000Z | 8640 | 0 | 0 | 1 | `TRUMPSOL-USDT.jsonl.gz` |
| TRUST-USDT | price_ohlc_bingx | 2026-09-18T00:00:00.000Z | 2026-12-18T16:30:00.000Z | 8803 | 0 | 0 | 0 | `TRUST-USDT.jsonl.gz` |
| TRUST-USDT | futures_taker_buy_sell | 2026-09-19T16:45:00.000Z | 2026-12-18T16:30:00.000Z | 8640 | 0 | 0 | 0 | `TRUST-USDT.jsonl.gz` |
| TRUST-USDT | spot_taker_buy_sell | 2026-09-19T16:45:00.000Z | 2026-12-18T16:30:00.000Z | 8640 | 0 | 0 | 0 | `TRUST-USDT.jsonl.gz` |
| TRUST-USDT | open_interest_usd | 2026-09-19T16:45:00.000Z | 2026-12-18T16:30:00.000Z | 8615 | 0 | 0 | 0 | `TRUST-USDT.jsonl.gz` |
| TRUST-USDT | liquidations_long_short | 2026-09-19T16:45:00.000Z | 2026-12-18T16:30:00.000Z | 8640 | 0 | 0 | 0 | `TRUST-USDT.jsonl.gz` |
| TRUST-USDT | funding_rate_oi_weighted | 2026-09-19T16:45:00.000Z | 2026-12-18T16:30:00.000Z | 8640 | 0 | 0 | 0 | `TRUST-USDT.jsonl.gz` |
| TRUTH-USDT | price_ohlc_bingx | 2026-09-18T00:00:00.000Z | 2026-12-18T16:45:00.000Z | 8804 | 0 | 0 | 0 | `TRUTH-USDT.jsonl.gz` |
| TRUTH-USDT | futures_taker_buy_sell | 2026-09-19T17:00:00.000Z | 2026-12-18T16:45:00.000Z | 8640 | 0 | 0 | 0 | `TRUTH-USDT.jsonl.gz` |
| TRUTH-USDT | spot_taker_buy_sell | нет данных | нет данных | 0 | 9 | 0 | 0 | `TRUTH-USDT.jsonl.gz` |
| TRUTH-USDT | open_interest_usd | 2026-09-19T17:00:00.000Z | 2026-12-18T16:45:00.000Z | 8617 | 0 | 0 | 0 | `TRUTH-USDT.jsonl.gz` |
| TRUTH-USDT | liquidations_long_short | 2026-09-19T17:00:00.000Z | 2026-12-18T16:45:00.000Z | 8640 | 0 | 0 | 0 | `TRUTH-USDT.jsonl.gz` |
| TRUTH-USDT | funding_rate_oi_weighted | 2026-09-19T17:00:00.000Z | 2026-12-18T16:45:00.000Z | 8640 | 0 | 0 | 0 | `TRUTH-USDT.jsonl.gz` |
| TRX-USDT | price_ohlc_bingx | 2026-09-18T00:00:00.000Z | 2026-12-18T17:00:00.000Z | 8805 | 0 | 0 | 0 | `TRX-USDT.jsonl.gz` |
| TRX-USDT | futures_taker_buy_sell | 2026-09-19T17:15:00.000Z | 2026-12-18T17:00:00.000Z | 8640 | 0 | 0 | 0 | `TRX-USDT.jsonl.gz` |
| TRX-USDT | spot_taker_buy_sell | 2026-09-19T17:15:00.000Z | 2026-12-18T17:00:00.000Z | 8640 | 0 | 0 | 0 | `TRX-USDT.jsonl.gz` |
| TRX-USDT | open_interest_usd | 2026-09-19T17:15:00.000Z | 2026-12-18T17:00:00.000Z | 8617 | 0 | 0 | 0 | `TRX-USDT.jsonl.gz` |
| TRX-USDT | liquidations_long_short | 2026-09-19T17:15:00.000Z | 2026-12-18T17:00:00.000Z | 8640 | 0 | 0 | 0 | `TRX-USDT.jsonl.gz` |
| TRX-USDT | funding_rate_oi_weighted | 2026-09-19T17:15:00.000Z | 2026-12-18T17:00:00.000Z | 8640 | 0 | 0 | 0 | `TRX-USDT.jsonl.gz` |
| TST-USDT | price_ohlc_bingx | 2026-09-18T00:00:00.000Z | 2026-12-18T17:00:00.000Z | 8805 | 0 | 0 | 0 | `TST-USDT.jsonl.gz` |
| TST-USDT | futures_taker_buy_sell | 2026-09-19T17:15:00.000Z | 2026-12-18T17:00:00.000Z | 8640 | 0 | 0 | 0 | `TST-USDT.jsonl.gz` |
| TST-USDT | spot_taker_buy_sell | 2026-09-19T17:15:00.000Z | 2026-12-18T17:00:00.000Z | 8640 | 0 | 0 | 0 | `TST-USDT.jsonl.gz` |
| TST-USDT | open_interest_usd | 2026-09-19T17:15:00.000Z | 2026-12-18T17:00:00.000Z | 8584 | 0 | 0 | 0 | `TST-USDT.jsonl.gz` |
| TST-USDT | liquidations_long_short | 2026-09-19T17:15:00.000Z | 2026-12-18T17:00:00.000Z | 8640 | 0 | 0 | 0 | `TST-USDT.jsonl.gz` |
| TST-USDT | funding_rate_oi_weighted | 2026-09-19T17:15:00.000Z | 2026-12-18T17:00:00.000Z | 8640 | 0 | 0 | 1 | `TST-USDT.jsonl.gz` |
| TURBO-USDT | price_ohlc_bingx | 2026-09-18T00:00:00.000Z | 2026-12-18T17:00:00.000Z | 8805 | 0 | 0 | 0 | `TURBO-USDT.jsonl.gz` |
| TURBO-USDT | futures_taker_buy_sell | 2026-09-19T17:15:00.000Z | 2026-12-18T17:00:00.000Z | 8640 | 0 | 0 | 0 | `TURBO-USDT.jsonl.gz` |
| TURBO-USDT | spot_taker_buy_sell | 2026-09-19T17:15:00.000Z | 2026-12-18T17:00:00.000Z | 8640 | 0 | 0 | 0 | `TURBO-USDT.jsonl.gz` |
| TURBO-USDT | open_interest_usd | 2026-09-19T17:15:00.000Z | 2026-12-18T17:00:00.000Z | 8617 | 0 | 0 | 1 | `TURBO-USDT.jsonl.gz` |
| TURBO-USDT | liquidations_long_short | 2026-09-19T17:15:00.000Z | 2026-12-18T17:00:00.000Z | 8640 | 0 | 0 | 2 | `TURBO-USDT.jsonl.gz` |
| TURBO-USDT | funding_rate_oi_weighted | 2026-09-19T17:15:00.000Z | 2026-12-18T17:00:00.000Z | 8640 | 0 | 0 | 0 | `TURBO-USDT.jsonl.gz` |
| TURTLE-USDT | price_ohlc_bingx | 2026-09-18T00:00:00.000Z | 2026-12-18T17:00:00.000Z | 8805 | 0 | 0 | 0 | `TURTLE-USDT.jsonl.gz` |
| TURTLE-USDT | futures_taker_buy_sell | 2026-09-19T17:15:00.000Z | 2026-12-18T17:00:00.000Z | 8640 | 0 | 0 | 0 | `TURTLE-USDT.jsonl.gz` |
| TURTLE-USDT | spot_taker_buy_sell | 2026-09-19T17:15:00.000Z | 2026-12-18T17:00:00.000Z | 8640 | 0 | 0 | 0 | `TURTLE-USDT.jsonl.gz` |
| TURTLE-USDT | open_interest_usd | 2026-09-19T17:15:00.000Z | 2026-12-18T17:00:00.000Z | 8602 | 0 | 0 | 0 | `TURTLE-USDT.jsonl.gz` |
| TURTLE-USDT | liquidations_long_short | 2026-09-19T17:15:00.000Z | 2026-12-18T17:00:00.000Z | 8640 | 0 | 0 | 0 | `TURTLE-USDT.jsonl.gz` |
| TURTLE-USDT | funding_rate_oi_weighted | 2026-09-19T17:15:00.000Z | 2026-12-18T17:00:00.000Z | 8640 | 0 | 0 | 0 | `TURTLE-USDT.jsonl.gz` |
| TUT-USDT | price_ohlc_bingx | 2026-09-18T00:00:00.000Z | 2026-12-18T17:00:00.000Z | 8805 | 0 | 0 | 0 | `TUT-USDT.jsonl.gz` |
| TUT-USDT | futures_taker_buy_sell | 2026-09-19T17:15:00.000Z | 2026-12-18T17:00:00.000Z | 8640 | 0 | 0 | 0 | `TUT-USDT.jsonl.gz` |
| TUT-USDT | spot_taker_buy_sell | 2026-09-19T17:15:00.000Z | 2026-12-18T17:00:00.000Z | 8640 | 0 | 0 | 0 | `TUT-USDT.jsonl.gz` |
| TUT-USDT | open_interest_usd | 2026-09-19T17:15:00.000Z | 2026-12-18T17:00:00.000Z | 8619 | 0 | 0 | 0 | `TUT-USDT.jsonl.gz` |
| TUT-USDT | liquidations_long_short | 2026-09-19T17:15:00.000Z | 2026-12-18T17:00:00.000Z | 8640 | 0 | 0 | 0 | `TUT-USDT.jsonl.gz` |
| TUT-USDT | funding_rate_oi_weighted | 2026-09-19T17:15:00.000Z | 2026-12-18T17:00:00.000Z | 8640 | 0 | 0 | 0 | `TUT-USDT.jsonl.gz` |
| TWO-USDT | price_ohlc_bingx | нет данных | нет данных | 0 | 9 | 0 | 0 | `TWO-USDT.jsonl.gz` |
| TWO-USDT | futures_taker_buy_sell | 2026-09-19T17:15:00.000Z | 2026-12-18T17:00:00.000Z | 8640 | 0 | 0 | 0 | `TWO-USDT.jsonl.gz` |
| TWO-USDT | spot_taker_buy_sell | нет данных | нет данных | 0 | 9 | 0 | 0 | `TWO-USDT.jsonl.gz` |
| TWO-USDT | open_interest_usd | 2026-12-10T12:00:00.000Z | 2026-12-18T17:00:00.000Z | 789 | 8 | 0 | 0 | `TWO-USDT.jsonl.gz` |
| TWO-USDT | liquidations_long_short | нет данных | нет данных | 0 | 9 | 0 | 0 | `TWO-USDT.jsonl.gz` |
| TWO-USDT | funding_rate_oi_weighted | 2026-12-10T12:00:00.000Z | 2026-12-18T17:00:00.000Z | 789 | 8 | 0 | 0 | `TWO-USDT.jsonl.gz` |
| TWT-USDT | price_ohlc_bingx | 2026-09-18T00:00:00.000Z | 2026-12-18T17:00:00.000Z | 8805 | 0 | 0 | 0 | `TWT-USDT.jsonl.gz` |
| TWT-USDT | futures_taker_buy_sell | 2026-09-19T17:15:00.000Z | 2026-12-18T17:00:00.000Z | 8640 | 0 | 0 | 0 | `TWT-USDT.jsonl.gz` |
| TWT-USDT | spot_taker_buy_sell | 2026-09-19T17:15:00.000Z | 2026-12-18T17:00:00.000Z | 8640 | 0 | 0 | 0 | `TWT-USDT.jsonl.gz` |
| TWT-USDT | open_interest_usd | 2026-09-19T17:15:00.000Z | 2026-12-18T17:00:00.000Z | 8596 | 0 | 0 | 0 | `TWT-USDT.jsonl.gz` |
| TWT-USDT | liquidations_long_short | 2026-09-19T17:15:00.000Z | 2026-12-18T17:00:00.000Z | 8640 | 0 | 0 | 0 | `TWT-USDT.jsonl.gz` |
| TWT-USDT | funding_rate_oi_weighted | 2026-09-19T17:15:00.000Z | 2026-12-18T17:00:00.000Z | 8640 | 0 | 0 | 0 | `TWT-USDT.jsonl.gz` |
| UAI-USDT | price_ohlc_bingx | 2026-09-18T00:00:00.000Z | 2026-12-18T17:00:00.000Z | 8805 | 0 | 0 | 0 | `UAI-USDT.jsonl.gz` |
| UAI-USDT | futures_taker_buy_sell | 2026-09-19T17:15:00.000Z | 2026-12-18T17:00:00.000Z | 8640 | 0 | 0 | 0 | `UAI-USDT.jsonl.gz` |
| UAI-USDT | spot_taker_buy_sell | 2026-09-19T17:15:00.000Z | 2026-12-18T17:00:00.000Z | 8640 | 0 | 0 | 0 | `UAI-USDT.jsonl.gz` |
| UAI-USDT | open_interest_usd | 2026-09-19T17:15:00.000Z | 2026-12-18T17:00:00.000Z | 8604 | 0 | 0 | 0 | `UAI-USDT.jsonl.gz` |
| UAI-USDT | liquidations_long_short | 2026-09-19T17:15:00.000Z | 2026-12-18T17:00:00.000Z | 8640 | 0 | 0 | 0 | `UAI-USDT.jsonl.gz` |
| UAI-USDT | funding_rate_oi_weighted | 2026-09-19T17:15:00.000Z | 2026-12-18T17:00:00.000Z | 8640 | 0 | 0 | 0 | `UAI-USDT.jsonl.gz` |
| UB-USDT | price_ohlc_bingx | 2026-09-18T00:00:00.000Z | 2026-12-18T17:00:00.000Z | 8805 | 0 | 0 | 0 | `UB-USDT.jsonl.gz` |
| UB-USDT | futures_taker_buy_sell | 2026-09-19T17:15:00.000Z | 2026-12-18T17:00:00.000Z | 8640 | 0 | 0 | 0 | `UB-USDT.jsonl.gz` |
| UB-USDT | spot_taker_buy_sell | 2026-09-19T17:15:00.000Z | 2026-12-18T17:00:00.000Z | 8640 | 0 | 0 | 0 | `UB-USDT.jsonl.gz` |
| UB-USDT | open_interest_usd | 2026-09-19T17:15:00.000Z | 2026-12-18T17:00:00.000Z | 8613 | 0 | 0 | 0 | `UB-USDT.jsonl.gz` |
| UB-USDT | liquidations_long_short | 2026-09-19T17:15:00.000Z | 2026-12-18T17:00:00.000Z | 8640 | 0 | 0 | 0 | `UB-USDT.jsonl.gz` |
| UB-USDT | funding_rate_oi_weighted | 2026-09-19T17:15:00.000Z | 2026-12-18T17:00:00.000Z | 8640 | 0 | 0 | 0 | `UB-USDT.jsonl.gz` |
| UMA-USDT | price_ohlc_bingx | 2026-09-18T00:00:00.000Z | 2026-12-18T17:00:00.000Z | 8805 | 0 | 0 | 0 | `UMA-USDT.jsonl.gz` |
| UMA-USDT | futures_taker_buy_sell | 2026-09-19T17:15:00.000Z | 2026-12-18T17:00:00.000Z | 8640 | 0 | 0 | 0 | `UMA-USDT.jsonl.gz` |
| UMA-USDT | spot_taker_buy_sell | 2026-09-19T17:15:00.000Z | 2026-12-18T17:00:00.000Z | 8640 | 0 | 0 | 0 | `UMA-USDT.jsonl.gz` |
| UMA-USDT | open_interest_usd | 2026-09-19T17:15:00.000Z | 2026-12-18T17:00:00.000Z | 8616 | 0 | 0 | 0 | `UMA-USDT.jsonl.gz` |
| UMA-USDT | liquidations_long_short | 2026-09-19T17:15:00.000Z | 2026-12-18T17:00:00.000Z | 8640 | 0 | 0 | 0 | `UMA-USDT.jsonl.gz` |
| UMA-USDT | funding_rate_oi_weighted | 2026-09-19T17:15:00.000Z | 2026-12-18T17:00:00.000Z | 8640 | 0 | 0 | 0 | `UMA-USDT.jsonl.gz` |
| UNI-USDT | price_ohlc_bingx | 2026-09-18T00:00:00.000Z | 2026-12-18T17:00:00.000Z | 8805 | 0 | 0 | 0 | `UNI-USDT.jsonl.gz` |
| UNI-USDT | futures_taker_buy_sell | 2026-09-19T17:15:00.000Z | 2026-12-18T17:00:00.000Z | 8640 | 0 | 0 | 0 | `UNI-USDT.jsonl.gz` |
| UNI-USDT | spot_taker_buy_sell | 2026-09-19T17:15:00.000Z | 2026-12-18T17:00:00.000Z | 8640 | 0 | 0 | 0 | `UNI-USDT.jsonl.gz` |
| UNI-USDT | open_interest_usd | 2026-09-19T17:15:00.000Z | 2026-12-18T17:00:00.000Z | 8619 | 0 | 0 | 0 | `UNI-USDT.jsonl.gz` |
| UNI-USDT | liquidations_long_short | 2026-09-19T17:15:00.000Z | 2026-12-18T17:00:00.000Z | 8640 | 0 | 0 | 0 | `UNI-USDT.jsonl.gz` |
| UNI-USDT | funding_rate_oi_weighted | 2026-09-19T17:15:00.000Z | 2026-12-18T17:00:00.000Z | 8640 | 0 | 0 | 0 | `UNI-USDT.jsonl.gz` |
| US-USDT | price_ohlc_bingx | 2026-09-18T00:00:00.000Z | 2026-12-18T17:00:00.000Z | 8805 | 0 | 0 | 0 | `US-USDT.jsonl.gz` |
| US-USDT | futures_taker_buy_sell | 2026-09-19T17:15:00.000Z | 2026-12-18T17:00:00.000Z | 8640 | 0 | 0 | 0 | `US-USDT.jsonl.gz` |
| US-USDT | spot_taker_buy_sell | 2026-09-19T17:15:00.000Z | 2026-12-18T17:00:00.000Z | 8640 | 0 | 0 | 0 | `US-USDT.jsonl.gz` |
| US-USDT | open_interest_usd | 2026-09-19T17:15:00.000Z | 2026-12-18T17:00:00.000Z | 8615 | 0 | 0 | 0 | `US-USDT.jsonl.gz` |
| US-USDT | liquidations_long_short | 2026-09-19T17:15:00.000Z | 2026-12-18T17:00:00.000Z | 8640 | 0 | 0 | 0 | `US-USDT.jsonl.gz` |
| US-USDT | funding_rate_oi_weighted | 2026-09-19T17:15:00.000Z | 2026-12-18T17:00:00.000Z | 8640 | 0 | 0 | 0 | `US-USDT.jsonl.gz` |
| USELESS-USDT | price_ohlc_bingx | 2026-09-18T00:00:00.000Z | 2026-12-18T17:00:00.000Z | 8805 | 0 | 0 | 0 | `USELESS-USDT.jsonl.gz` |
| USELESS-USDT | futures_taker_buy_sell | 2026-09-19T17:15:00.000Z | 2026-12-18T17:00:00.000Z | 8640 | 0 | 0 | 0 | `USELESS-USDT.jsonl.gz` |
| USELESS-USDT | spot_taker_buy_sell | 2026-09-19T17:15:00.000Z | 2026-12-18T17:00:00.000Z | 8640 | 0 | 0 | 0 | `USELESS-USDT.jsonl.gz` |
| USELESS-USDT | open_interest_usd | 2026-09-19T17:15:00.000Z | 2026-12-18T17:00:00.000Z | 8619 | 0 | 0 | 0 | `USELESS-USDT.jsonl.gz` |
| USELESS-USDT | liquidations_long_short | 2026-09-19T17:15:00.000Z | 2026-12-18T17:00:00.000Z | 8640 | 0 | 0 | 0 | `USELESS-USDT.jsonl.gz` |
| USELESS-USDT | funding_rate_oi_weighted | 2026-09-19T17:15:00.000Z | 2026-12-18T17:00:00.000Z | 8640 | 0 | 0 | 0 | `USELESS-USDT.jsonl.gz` |
| USUAL-USDT | price_ohlc_bingx | 2026-09-18T00:00:00.000Z | 2026-12-18T17:00:00.000Z | 8805 | 0 | 0 | 0 | `USUAL-USDT.jsonl.gz` |
| USUAL-USDT | futures_taker_buy_sell | 2026-09-19T17:15:00.000Z | 2026-12-18T17:00:00.000Z | 8640 | 0 | 0 | 0 | `USUAL-USDT.jsonl.gz` |
| USUAL-USDT | spot_taker_buy_sell | 2026-09-19T17:15:00.000Z | 2026-12-18T17:00:00.000Z | 8640 | 0 | 0 | 0 | `USUAL-USDT.jsonl.gz` |
| USUAL-USDT | open_interest_usd | 2026-09-19T17:15:00.000Z | 2026-12-18T17:00:00.000Z | 8618 | 0 | 0 | 0 | `USUAL-USDT.jsonl.gz` |
| USUAL-USDT | liquidations_long_short | 2026-09-19T17:15:00.000Z | 2026-12-18T17:00:00.000Z | 8640 | 0 | 0 | 0 | `USUAL-USDT.jsonl.gz` |
| USUAL-USDT | funding_rate_oi_weighted | 2026-09-19T17:15:00.000Z | 2026-12-18T17:00:00.000Z | 8640 | 0 | 0 | 0 | `USUAL-USDT.jsonl.gz` |
| VANA-USDT | price_ohlc_bingx | 2026-09-18T00:00:00.000Z | 2026-12-18T17:00:00.000Z | 8805 | 0 | 0 | 0 | `VANA-USDT.jsonl.gz` |
| VANA-USDT | futures_taker_buy_sell | 2026-09-19T17:15:00.000Z | 2026-12-18T17:00:00.000Z | 8640 | 0 | 0 | 0 | `VANA-USDT.jsonl.gz` |
| VANA-USDT | spot_taker_buy_sell | 2026-09-19T17:15:00.000Z | 2026-12-18T17:00:00.000Z | 8640 | 0 | 0 | 0 | `VANA-USDT.jsonl.gz` |
| VANA-USDT | open_interest_usd | 2026-09-19T17:15:00.000Z | 2026-12-18T17:00:00.000Z | 8619 | 0 | 0 | 0 | `VANA-USDT.jsonl.gz` |
| VANA-USDT | liquidations_long_short | 2026-09-19T17:15:00.000Z | 2026-12-18T17:00:00.000Z | 8640 | 0 | 0 | 0 | `VANA-USDT.jsonl.gz` |
| VANA-USDT | funding_rate_oi_weighted | 2026-09-19T17:15:00.000Z | 2026-12-18T17:00:00.000Z | 8640 | 0 | 0 | 0 | `VANA-USDT.jsonl.gz` |
| VELVET-USDT | price_ohlc_bingx | 2026-09-18T00:00:00.000Z | 2026-12-18T17:00:00.000Z | 8805 | 0 | 0 | 0 | `VELVET-USDT.jsonl.gz` |
| VELVET-USDT | futures_taker_buy_sell | 2026-09-19T17:15:00.000Z | 2026-12-18T17:00:00.000Z | 8640 | 0 | 0 | 0 | `VELVET-USDT.jsonl.gz` |
| VELVET-USDT | spot_taker_buy_sell | 2026-09-19T17:15:00.000Z | 2026-12-18T17:00:00.000Z | 8640 | 0 | 0 | 0 | `VELVET-USDT.jsonl.gz` |
| VELVET-USDT | open_interest_usd | 2026-09-19T17:15:00.000Z | 2026-12-18T17:00:00.000Z | 8605 | 0 | 0 | 0 | `VELVET-USDT.jsonl.gz` |
| VELVET-USDT | liquidations_long_short | 2026-09-19T17:15:00.000Z | 2026-12-18T17:00:00.000Z | 8640 | 0 | 0 | 0 | `VELVET-USDT.jsonl.gz` |
| VELVET-USDT | funding_rate_oi_weighted | 2026-09-19T17:15:00.000Z | 2026-12-18T17:00:00.000Z | 8640 | 0 | 0 | 0 | `VELVET-USDT.jsonl.gz` |
| VET-USDT | price_ohlc_bingx | 2026-09-18T00:00:00.000Z | 2026-12-18T17:00:00.000Z | 8805 | 0 | 0 | 0 | `VET-USDT.jsonl.gz` |
| VET-USDT | futures_taker_buy_sell | 2026-09-19T17:15:00.000Z | 2026-12-18T17:00:00.000Z | 8640 | 0 | 0 | 0 | `VET-USDT.jsonl.gz` |
| VET-USDT | spot_taker_buy_sell | 2026-09-19T17:15:00.000Z | 2026-12-18T17:15:00.000Z | 8641 | 0 | 0 | 0 | `VET-USDT.jsonl.gz` |
| VET-USDT | open_interest_usd | 2026-09-19T17:30:00.000Z | 2026-12-18T17:15:00.000Z | 8617 | 0 | 0 | 0 | `VET-USDT.jsonl.gz` |
| VET-USDT | liquidations_long_short | 2026-09-19T17:30:00.000Z | 2026-12-18T17:15:00.000Z | 8640 | 0 | 0 | 0 | `VET-USDT.jsonl.gz` |
| VET-USDT | funding_rate_oi_weighted | 2026-09-19T17:30:00.000Z | 2026-12-18T17:15:00.000Z | 8640 | 0 | 0 | 0 | `VET-USDT.jsonl.gz` |
| VIRTUAL-USDT | price_ohlc_bingx | 2026-09-18T00:00:00.000Z | 2026-12-18T17:15:00.000Z | 8806 | 0 | 0 | 0 | `VIRTUAL-USDT.jsonl.gz` |
| VIRTUAL-USDT | futures_taker_buy_sell | 2026-09-19T17:30:00.000Z | 2026-12-18T17:15:00.000Z | 8640 | 0 | 0 | 0 | `VIRTUAL-USDT.jsonl.gz` |
| VIRTUAL-USDT | spot_taker_buy_sell | 2026-09-19T17:30:00.000Z | 2026-12-18T17:15:00.000Z | 8640 | 0 | 0 | 0 | `VIRTUAL-USDT.jsonl.gz` |
| VIRTUAL-USDT | open_interest_usd | 2026-09-19T17:30:00.000Z | 2026-12-18T17:15:00.000Z | 8619 | 0 | 0 | 0 | `VIRTUAL-USDT.jsonl.gz` |
| VIRTUAL-USDT | liquidations_long_short | 2026-09-19T17:30:00.000Z | 2026-12-18T17:15:00.000Z | 8640 | 0 | 0 | 0 | `VIRTUAL-USDT.jsonl.gz` |
| VIRTUAL-USDT | funding_rate_oi_weighted | 2026-09-19T17:30:00.000Z | 2026-12-18T17:15:00.000Z | 8640 | 0 | 0 | 0 | `VIRTUAL-USDT.jsonl.gz` |
| VRAX-USDT | price_ohlc_bingx | 2026-10-24T20:00:00.000Z | 2026-12-18T17:15:00.000Z | 5270 | 3 | 0 | 0 | `VRAX-USDT.jsonl.gz` |
| VRAX-USDT | futures_taker_buy_sell | 2026-09-19T17:30:00.000Z | 2026-12-18T17:15:00.000Z | 8640 | 0 | 0 | 0 | `VRAX-USDT.jsonl.gz` |
| VRAX-USDT | spot_taker_buy_sell | нет данных | нет данных | 0 | 9 | 0 | 0 | `VRAX-USDT.jsonl.gz` |
| VRAX-USDT | open_interest_usd | 2026-10-15T04:00:00.000Z | 2026-12-18T17:15:00.000Z | 6176 | 2 | 0 | 0 | `VRAX-USDT.jsonl.gz` |
| VRAX-USDT | liquidations_long_short | нет данных | нет данных | 0 | 9 | 0 | 0 | `VRAX-USDT.jsonl.gz` |
| VRAX-USDT | funding_rate_oi_weighted | 2026-10-15T04:00:00.000Z | 2026-12-18T17:15:00.000Z | 6198 | 2 | 0 | 0 | `VRAX-USDT.jsonl.gz` |
| VTHO-USDT | price_ohlc_bingx | 2026-09-18T00:00:00.000Z | 2026-12-18T17:15:00.000Z | 8806 | 0 | 0 | 0 | `VTHO-USDT.jsonl.gz` |
| VTHO-USDT | futures_taker_buy_sell | 2026-09-19T17:30:00.000Z | 2026-12-18T17:15:00.000Z | 8640 | 0 | 0 | 0 | `VTHO-USDT.jsonl.gz` |
| VTHO-USDT | spot_taker_buy_sell | 2026-09-19T17:30:00.000Z | 2026-12-18T17:15:00.000Z | 8640 | 0 | 0 | 0 | `VTHO-USDT.jsonl.gz` |
| VTHO-USDT | open_interest_usd | 2026-09-19T17:30:00.000Z | 2026-12-18T17:15:00.000Z | 8587 | 0 | 0 | 0 | `VTHO-USDT.jsonl.gz` |
| VTHO-USDT | liquidations_long_short | 2026-09-19T17:30:00.000Z | 2026-12-18T17:15:00.000Z | 8640 | 0 | 0 | 0 | `VTHO-USDT.jsonl.gz` |
| VTHO-USDT | funding_rate_oi_weighted | 2026-09-19T17:30:00.000Z | 2026-12-18T17:15:00.000Z | 8640 | 0 | 0 | 0 | `VTHO-USDT.jsonl.gz` |
| VVV-USDT | price_ohlc_bingx | 2026-09-18T00:00:00.000Z | 2026-12-18T17:15:00.000Z | 8806 | 0 | 0 | 0 | `VVV-USDT.jsonl.gz` |
| VVV-USDT | futures_taker_buy_sell | 2026-09-19T17:30:00.000Z | 2026-12-18T17:15:00.000Z | 8640 | 0 | 0 | 0 | `VVV-USDT.jsonl.gz` |
| VVV-USDT | spot_taker_buy_sell | 2026-09-19T17:30:00.000Z | 2026-12-18T17:15:00.000Z | 8640 | 0 | 0 | 0 | `VVV-USDT.jsonl.gz` |
| VVV-USDT | open_interest_usd | 2026-09-19T17:30:00.000Z | 2026-12-18T17:15:00.000Z | 8619 | 0 | 0 | 0 | `VVV-USDT.jsonl.gz` |
| VVV-USDT | liquidations_long_short | 2026-09-19T17:30:00.000Z | 2026-12-18T17:15:00.000Z | 8640 | 0 | 0 | 0 | `VVV-USDT.jsonl.gz` |
| VVV-USDT | funding_rate_oi_weighted | 2026-09-19T17:30:00.000Z | 2026-12-18T17:15:00.000Z | 8640 | 0 | 0 | 0 | `VVV-USDT.jsonl.gz` |
| W-USDT | price_ohlc_bingx | 2026-09-18T00:00:00.000Z | 2026-12-18T17:15:00.000Z | 8806 | 0 | 0 | 0 | `W-USDT.jsonl.gz` |
| W-USDT | futures_taker_buy_sell | 2026-09-19T17:30:00.000Z | 2026-12-18T17:15:00.000Z | 8640 | 0 | 0 | 0 | `W-USDT.jsonl.gz` |
| W-USDT | spot_taker_buy_sell | 2026-09-19T17:30:00.000Z | 2026-12-18T17:15:00.000Z | 8640 | 0 | 0 | 0 | `W-USDT.jsonl.gz` |
| W-USDT | open_interest_usd | 2026-09-19T17:30:00.000Z | 2026-12-18T17:15:00.000Z | 8617 | 0 | 0 | 0 | `W-USDT.jsonl.gz` |
| W-USDT | liquidations_long_short | 2026-09-19T17:30:00.000Z | 2026-12-18T17:15:00.000Z | 8640 | 0 | 0 | 0 | `W-USDT.jsonl.gz` |
| W-USDT | funding_rate_oi_weighted | 2026-09-19T17:30:00.000Z | 2026-12-18T17:15:00.000Z | 8640 | 0 | 0 | 0 | `W-USDT.jsonl.gz` |
| WAL-USDT | price_ohlc_bingx | 2026-09-18T00:00:00.000Z | 2026-12-18T17:15:00.000Z | 8806 | 0 | 0 | 0 | `WAL-USDT.jsonl.gz` |
| WAL-USDT | futures_taker_buy_sell | 2026-09-19T17:30:00.000Z | 2026-12-18T17:15:00.000Z | 8640 | 0 | 0 | 0 | `WAL-USDT.jsonl.gz` |
| WAL-USDT | spot_taker_buy_sell | 2026-09-19T17:30:00.000Z | 2026-12-18T17:15:00.000Z | 8640 | 0 | 0 | 0 | `WAL-USDT.jsonl.gz` |
| WAL-USDT | open_interest_usd | 2026-09-19T17:30:00.000Z | 2026-12-18T17:15:00.000Z | 8603 | 0 | 0 | 0 | `WAL-USDT.jsonl.gz` |
| WAL-USDT | liquidations_long_short | 2026-09-19T17:30:00.000Z | 2026-12-18T17:15:00.000Z | 8640 | 0 | 0 | 0 | `WAL-USDT.jsonl.gz` |
| WAL-USDT | funding_rate_oi_weighted | 2026-09-19T17:30:00.000Z | 2026-12-18T17:15:00.000Z | 8640 | 0 | 0 | 0 | `WAL-USDT.jsonl.gz` |
| WAVES-USDT | price_ohlc_bingx | 2026-09-18T00:00:00.000Z | 2026-12-18T17:15:00.000Z | 8806 | 0 | 0 | 0 | `WAVES-USDT.jsonl.gz` |
| WAVES-USDT | futures_taker_buy_sell | 2026-09-19T17:30:00.000Z | 2026-12-18T17:15:00.000Z | 8640 | 0 | 0 | 0 | `WAVES-USDT.jsonl.gz` |
| WAVES-USDT | spot_taker_buy_sell | 2026-09-19T17:30:00.000Z | 2026-12-18T17:15:00.000Z | 8640 | 0 | 0 | 0 | `WAVES-USDT.jsonl.gz` |
| WAVES-USDT | open_interest_usd | 2026-09-19T17:30:00.000Z | 2026-12-18T17:15:00.000Z | 8617 | 0 | 0 | 0 | `WAVES-USDT.jsonl.gz` |
| WAVES-USDT | liquidations_long_short | 2026-09-19T17:30:00.000Z | 2026-12-18T17:15:00.000Z | 8640 | 0 | 0 | 0 | `WAVES-USDT.jsonl.gz` |
| WAVES-USDT | funding_rate_oi_weighted | 2026-09-19T17:30:00.000Z | 2026-12-18T17:15:00.000Z | 8640 | 0 | 0 | 0 | `WAVES-USDT.jsonl.gz` |
| WAXP-USDT | price_ohlc_bingx | 2026-09-18T00:00:00.000Z | 2026-12-18T17:15:00.000Z | 8806 | 0 | 0 | 0 | `WAXP-USDT.jsonl.gz` |
| WAXP-USDT | futures_taker_buy_sell | 2026-09-19T17:30:00.000Z | 2026-12-18T17:15:00.000Z | 8640 | 0 | 0 | 0 | `WAXP-USDT.jsonl.gz` |
| WAXP-USDT | spot_taker_buy_sell | 2026-09-19T17:30:00.000Z | 2026-12-18T17:15:00.000Z | 8640 | 0 | 0 | 0 | `WAXP-USDT.jsonl.gz` |
| WAXP-USDT | open_interest_usd | 2026-09-19T17:30:00.000Z | 2026-12-18T17:15:00.000Z | 8571 | 0 | 0 | 0 | `WAXP-USDT.jsonl.gz` |
| WAXP-USDT | liquidations_long_short | 2026-09-19T17:30:00.000Z | 2026-12-18T17:15:00.000Z | 8640 | 0 | 0 | 0 | `WAXP-USDT.jsonl.gz` |
| WAXP-USDT | funding_rate_oi_weighted | 2026-09-19T17:30:00.000Z | 2026-12-18T17:15:00.000Z | 8640 | 0 | 0 | 0 | `WAXP-USDT.jsonl.gz` |
| WCT-USDT | price_ohlc_bingx | 2026-09-18T00:00:00.000Z | 2026-12-18T17:15:00.000Z | 8806 | 0 | 0 | 0 | `WCT-USDT.jsonl.gz` |
| WCT-USDT | futures_taker_buy_sell | 2026-09-19T17:30:00.000Z | 2026-12-18T17:15:00.000Z | 8640 | 0 | 0 | 0 | `WCT-USDT.jsonl.gz` |
| WCT-USDT | spot_taker_buy_sell | 2026-09-19T17:30:00.000Z | 2026-12-18T17:15:00.000Z | 8640 | 0 | 0 | 0 | `WCT-USDT.jsonl.gz` |
| WCT-USDT | open_interest_usd | 2026-09-19T17:30:00.000Z | 2026-12-18T17:15:00.000Z | 8614 | 0 | 0 | 0 | `WCT-USDT.jsonl.gz` |
| WCT-USDT | liquidations_long_short | 2026-09-19T17:30:00.000Z | 2026-12-18T17:15:00.000Z | 8640 | 0 | 0 | 0 | `WCT-USDT.jsonl.gz` |
| WCT-USDT | funding_rate_oi_weighted | 2026-09-19T17:30:00.000Z | 2026-12-18T17:15:00.000Z | 8640 | 0 | 0 | 0 | `WCT-USDT.jsonl.gz` |
| WET-USDT | price_ohlc_bingx | 2026-09-18T00:00:00.000Z | 2026-12-18T17:15:00.000Z | 8806 | 0 | 0 | 0 | `WET-USDT.jsonl.gz` |
| WET-USDT | futures_taker_buy_sell | 2026-09-19T17:30:00.000Z | 2026-12-18T17:15:00.000Z | 8640 | 0 | 0 | 0 | `WET-USDT.jsonl.gz` |
| WET-USDT | spot_taker_buy_sell | 2026-09-19T17:30:00.000Z | 2026-12-18T17:15:00.000Z | 8640 | 0 | 0 | 0 | `WET-USDT.jsonl.gz` |
| WET-USDT | open_interest_usd | 2026-09-19T17:30:00.000Z | 2026-12-18T17:15:00.000Z | 8608 | 0 | 0 | 0 | `WET-USDT.jsonl.gz` |
| WET-USDT | liquidations_long_short | 2026-09-19T17:30:00.000Z | 2026-12-18T17:15:00.000Z | 8640 | 0 | 0 | 0 | `WET-USDT.jsonl.gz` |
| WET-USDT | funding_rate_oi_weighted | 2026-09-19T17:30:00.000Z | 2026-12-18T17:15:00.000Z | 8640 | 0 | 0 | 0 | `WET-USDT.jsonl.gz` |
| WIF-USDT | price_ohlc_bingx | 2026-09-18T00:00:00.000Z | 2026-12-18T17:15:00.000Z | 8806 | 0 | 0 | 0 | `WIF-USDT.jsonl.gz` |
| WIF-USDT | futures_taker_buy_sell | 2026-09-19T17:30:00.000Z | 2026-12-18T17:15:00.000Z | 8640 | 0 | 0 | 0 | `WIF-USDT.jsonl.gz` |
| WIF-USDT | spot_taker_buy_sell | 2026-09-19T17:30:00.000Z | 2026-12-18T17:15:00.000Z | 8640 | 0 | 0 | 0 | `WIF-USDT.jsonl.gz` |
| WIF-USDT | open_interest_usd | 2026-09-19T17:30:00.000Z | 2026-12-18T17:15:00.000Z | 8619 | 0 | 0 | 0 | `WIF-USDT.jsonl.gz` |
| WIF-USDT | liquidations_long_short | 2026-09-19T17:30:00.000Z | 2026-12-18T17:15:00.000Z | 8640 | 0 | 0 | 0 | `WIF-USDT.jsonl.gz` |
| WIF-USDT | funding_rate_oi_weighted | 2026-09-19T17:30:00.000Z | 2026-12-18T17:15:00.000Z | 8640 | 0 | 0 | 0 | `WIF-USDT.jsonl.gz` |
| WLD-USDT | price_ohlc_bingx | 2026-09-18T00:00:00.000Z | 2026-12-18T17:15:00.000Z | 8806 | 0 | 0 | 0 | `WLD-USDT.jsonl.gz` |
| WLD-USDT | futures_taker_buy_sell | 2026-09-19T17:30:00.000Z | 2026-12-18T17:15:00.000Z | 8640 | 0 | 0 | 0 | `WLD-USDT.jsonl.gz` |
| WLD-USDT | spot_taker_buy_sell | 2026-09-19T17:30:00.000Z | 2026-12-18T17:15:00.000Z | 8640 | 0 | 0 | 0 | `WLD-USDT.jsonl.gz` |
| WLD-USDT | open_interest_usd | 2026-09-19T17:30:00.000Z | 2026-12-18T17:15:00.000Z | 8619 | 0 | 0 | 0 | `WLD-USDT.jsonl.gz` |
| WLD-USDT | liquidations_long_short | 2026-09-19T17:30:00.000Z | 2026-12-18T17:15:00.000Z | 8640 | 0 | 0 | 0 | `WLD-USDT.jsonl.gz` |
| WLD-USDT | funding_rate_oi_weighted | 2026-09-19T17:30:00.000Z | 2026-12-18T17:15:00.000Z | 8640 | 0 | 0 | 0 | `WLD-USDT.jsonl.gz` |
| WLFI-USDT | price_ohlc_bingx | 2026-09-18T00:00:00.000Z | 2026-12-18T17:15:00.000Z | 8806 | 0 | 0 | 0 | `WLFI-USDT.jsonl.gz` |
| WLFI-USDT | futures_taker_buy_sell | 2026-09-19T17:30:00.000Z | 2026-12-18T17:15:00.000Z | 8640 | 0 | 0 | 0 | `WLFI-USDT.jsonl.gz` |
| WLFI-USDT | spot_taker_buy_sell | 2026-09-19T17:30:00.000Z | 2026-12-18T17:15:00.000Z | 8640 | 0 | 0 | 0 | `WLFI-USDT.jsonl.gz` |
| WLFI-USDT | open_interest_usd | 2026-09-19T17:30:00.000Z | 2026-12-18T17:15:00.000Z | 8619 | 0 | 0 | 0 | `WLFI-USDT.jsonl.gz` |
| WLFI-USDT | liquidations_long_short | 2026-09-19T17:30:00.000Z | 2026-12-18T17:15:00.000Z | 8640 | 0 | 0 | 0 | `WLFI-USDT.jsonl.gz` |
| WLFI-USDT | funding_rate_oi_weighted | 2026-09-19T17:30:00.000Z | 2026-12-18T17:15:00.000Z | 8640 | 0 | 0 | 0 | `WLFI-USDT.jsonl.gz` |
| WOO-USDT | price_ohlc_bingx | 2026-09-18T00:00:00.000Z | 2026-12-18T17:15:00.000Z | 8806 | 0 | 0 | 0 | `WOO-USDT.jsonl.gz` |
| WOO-USDT | futures_taker_buy_sell | 2026-09-19T17:30:00.000Z | 2026-12-18T17:15:00.000Z | 8640 | 0 | 0 | 0 | `WOO-USDT.jsonl.gz` |
| WOO-USDT | spot_taker_buy_sell | 2026-09-19T17:30:00.000Z | 2026-12-18T17:15:00.000Z | 8640 | 0 | 0 | 0 | `WOO-USDT.jsonl.gz` |
| WOO-USDT | open_interest_usd | 2026-09-19T17:30:00.000Z | 2026-12-18T17:15:00.000Z | 8617 | 0 | 0 | 0 | `WOO-USDT.jsonl.gz` |
| WOO-USDT | liquidations_long_short | 2026-09-19T17:30:00.000Z | 2026-12-18T17:15:00.000Z | 8640 | 0 | 0 | 0 | `WOO-USDT.jsonl.gz` |
| WOO-USDT | funding_rate_oi_weighted | 2026-09-19T17:30:00.000Z | 2026-12-18T17:15:00.000Z | 8640 | 0 | 0 | 0 | `WOO-USDT.jsonl.gz` |
| WOTAMALAILE-USDT | price_ohlc_bingx | нет данных | нет данных | 0 | 0 | 0 | 9 | `WOTAMALAILE-USDT.jsonl.gz` |
| WOTAMALAILE-USDT | futures_taker_buy_sell | 2026-09-19T17:30:00.000Z | 2026-12-18T17:15:00.000Z | 8640 | 0 | 0 | 0 | `WOTAMALAILE-USDT.jsonl.gz` |
| WOTAMALAILE-USDT | spot_taker_buy_sell | нет данных | нет данных | 0 | 9 | 0 | 0 | `WOTAMALAILE-USDT.jsonl.gz` |
| WOTAMALAILE-USDT | open_interest_usd | 2026-09-19T17:30:00.000Z | 2026-12-18T17:15:00.000Z | 8617 | 0 | 0 | 0 | `WOTAMALAILE-USDT.jsonl.gz` |
| WOTAMALAILE-USDT | liquidations_long_short | нет данных | нет данных | 0 | 9 | 0 | 0 | `WOTAMALAILE-USDT.jsonl.gz` |
| WOTAMALAILE-USDT | funding_rate_oi_weighted | 2026-09-19T17:30:00.000Z | 2026-12-18T17:15:00.000Z | 8640 | 0 | 0 | 0 | `WOTAMALAILE-USDT.jsonl.gz` |
| XAI-USDT | price_ohlc_bingx | 2026-09-18T00:00:00.000Z | 2026-12-18T17:15:00.000Z | 8806 | 0 | 0 | 0 | `XAI-USDT.jsonl.gz` |
| XAI-USDT | futures_taker_buy_sell | 2026-09-19T17:30:00.000Z | 2026-12-18T17:15:00.000Z | 8640 | 0 | 0 | 0 | `XAI-USDT.jsonl.gz` |
| XAI-USDT | spot_taker_buy_sell | 2026-09-19T17:30:00.000Z | 2026-12-18T17:15:00.000Z | 8640 | 0 | 0 | 0 | `XAI-USDT.jsonl.gz` |
| XAI-USDT | open_interest_usd | 2026-09-19T17:30:00.000Z | 2026-12-18T17:15:00.000Z | 8604 | 0 | 0 | 0 | `XAI-USDT.jsonl.gz` |
| XAI-USDT | liquidations_long_short | 2026-09-19T17:30:00.000Z | 2026-12-18T17:15:00.000Z | 8640 | 0 | 0 | 0 | `XAI-USDT.jsonl.gz` |
| XAI-USDT | funding_rate_oi_weighted | 2026-09-19T17:30:00.000Z | 2026-12-18T17:15:00.000Z | 8640 | 0 | 0 | 0 | `XAI-USDT.jsonl.gz` |
| XAN-USDT | price_ohlc_bingx | 2026-09-18T00:00:00.000Z | 2026-12-18T17:15:00.000Z | 8806 | 0 | 0 | 0 | `XAN-USDT.jsonl.gz` |
| XAN-USDT | futures_taker_buy_sell | 2026-09-19T17:30:00.000Z | 2026-12-18T17:15:00.000Z | 8640 | 0 | 0 | 0 | `XAN-USDT.jsonl.gz` |
| XAN-USDT | spot_taker_buy_sell | 2026-09-19T17:30:00.000Z | 2026-12-18T17:15:00.000Z | 8640 | 0 | 0 | 0 | `XAN-USDT.jsonl.gz` |
| XAN-USDT | open_interest_usd | 2026-09-19T17:30:00.000Z | 2026-12-18T17:15:00.000Z | 8610 | 0 | 0 | 0 | `XAN-USDT.jsonl.gz` |
| XAN-USDT | liquidations_long_short | 2026-09-19T17:30:00.000Z | 2026-12-18T17:15:00.000Z | 8640 | 0 | 0 | 0 | `XAN-USDT.jsonl.gz` |
| XAN-USDT | funding_rate_oi_weighted | 2026-09-19T17:30:00.000Z | 2026-12-18T17:15:00.000Z | 8640 | 0 | 0 | 0 | `XAN-USDT.jsonl.gz` |
| XAUT-USDT | price_ohlc_bingx | нет данных | нет данных | 0 | 0 | 0 | 9 | `XAUT-USDT.jsonl.gz` |
| XAUT-USDT | futures_taker_buy_sell | 2026-09-19T17:30:00.000Z | 2026-12-18T17:15:00.000Z | 8640 | 0 | 0 | 0 | `XAUT-USDT.jsonl.gz` |
| XAUT-USDT | spot_taker_buy_sell | 2026-09-19T17:30:00.000Z | 2026-12-18T17:15:00.000Z | 8640 | 0 | 0 | 0 | `XAUT-USDT.jsonl.gz` |
| XAUT-USDT | open_interest_usd | 2026-09-19T17:30:00.000Z | 2026-12-18T17:15:00.000Z | 8619 | 0 | 0 | 0 | `XAUT-USDT.jsonl.gz` |
| XAUT-USDT | liquidations_long_short | 2026-09-19T17:30:00.000Z | 2026-12-18T17:15:00.000Z | 8640 | 0 | 0 | 0 | `XAUT-USDT.jsonl.gz` |
| XAUT-USDT | funding_rate_oi_weighted | 2026-09-19T17:30:00.000Z | 2026-12-18T17:15:00.000Z | 8640 | 0 | 0 | 0 | `XAUT-USDT.jsonl.gz` |
| XCN-USDT | price_ohlc_bingx | 2026-09-18T00:00:00.000Z | 2026-12-18T17:15:00.000Z | 8806 | 0 | 0 | 0 | `XCN-USDT.jsonl.gz` |
| XCN-USDT | futures_taker_buy_sell | 2026-09-19T17:30:00.000Z | 2026-12-18T17:15:00.000Z | 8640 | 0 | 0 | 0 | `XCN-USDT.jsonl.gz` |
| XCN-USDT | spot_taker_buy_sell | 2026-09-19T17:30:00.000Z | 2026-12-18T17:15:00.000Z | 8640 | 0 | 0 | 0 | `XCN-USDT.jsonl.gz` |
| XCN-USDT | open_interest_usd | 2026-09-19T17:30:00.000Z | 2026-12-18T17:15:00.000Z | 8617 | 0 | 0 | 0 | `XCN-USDT.jsonl.gz` |
| XCN-USDT | liquidations_long_short | 2026-09-19T17:30:00.000Z | 2026-12-18T17:15:00.000Z | 8640 | 0 | 0 | 0 | `XCN-USDT.jsonl.gz` |
| XCN-USDT | funding_rate_oi_weighted | 2026-09-19T17:30:00.000Z | 2026-12-18T17:15:00.000Z | 8640 | 0 | 0 | 0 | `XCN-USDT.jsonl.gz` |
| XDP-USDT | price_ohlc_bingx | 2026-09-30T03:30:00.000Z | 2026-12-18T17:15:00.000Z | 7640 | 1 | 0 | 0 | `XDP-USDT.jsonl.gz` |
| XDP-USDT | futures_taker_buy_sell | 2026-09-19T17:30:00.000Z | 2026-12-18T17:15:00.000Z | 8640 | 0 | 0 | 0 | `XDP-USDT.jsonl.gz` |
| XDP-USDT | spot_taker_buy_sell | 2026-09-19T17:30:00.000Z | 2026-12-18T17:15:00.000Z | 8640 | 0 | 0 | 0 | `XDP-USDT.jsonl.gz` |
| XDP-USDT | open_interest_usd | 2026-09-28T13:30:00.000Z | 2026-12-18T17:15:00.000Z | 7769 | 1 | 0 | 0 | `XDP-USDT.jsonl.gz` |
| XDP-USDT | liquidations_long_short | 2026-09-19T17:30:00.000Z | 2026-12-18T17:15:00.000Z | 8640 | 0 | 0 | 0 | `XDP-USDT.jsonl.gz` |
| XDP-USDT | funding_rate_oi_weighted | 2026-09-28T13:30:00.000Z | 2026-12-18T17:15:00.000Z | 7792 | 1 | 0 | 0 | `XDP-USDT.jsonl.gz` |
| XLM-USDT | price_ohlc_bingx | 2026-09-18T00:00:00.000Z | 2026-12-18T17:15:00.000Z | 8806 | 0 | 0 | 0 | `XLM-USDT.jsonl.gz` |
| XLM-USDT | futures_taker_buy_sell | 2026-09-19T17:30:00.000Z | 2026-12-18T17:15:00.000Z | 8640 | 0 | 0 | 0 | `XLM-USDT.jsonl.gz` |
| XLM-USDT | spot_taker_buy_sell | 2026-09-19T17:30:00.000Z | 2026-12-18T17:15:00.000Z | 8640 | 0 | 0 | 0 | `XLM-USDT.jsonl.gz` |
| XLM-USDT | open_interest_usd | 2026-09-19T17:30:00.000Z | 2026-12-18T17:15:00.000Z | 8620 | 0 | 0 | 0 | `XLM-USDT.jsonl.gz` |
| XLM-USDT | liquidations_long_short | 2026-09-19T17:30:00.000Z | 2026-12-18T17:15:00.000Z | 8640 | 0 | 0 | 0 | `XLM-USDT.jsonl.gz` |
| XLM-USDT | funding_rate_oi_weighted | 2026-09-19T17:30:00.000Z | 2026-12-18T17:15:00.000Z | 8640 | 0 | 0 | 0 | `XLM-USDT.jsonl.gz` |
| XMR-USDT | price_ohlc_bingx | 2026-09-18T00:00:00.000Z | 2026-12-18T17:15:00.000Z | 8806 | 0 | 0 | 0 | `XMR-USDT.jsonl.gz` |
| XMR-USDT | futures_taker_buy_sell | 2026-09-19T17:30:00.000Z | 2026-12-18T17:15:00.000Z | 8640 | 0 | 0 | 0 | `XMR-USDT.jsonl.gz` |
| XMR-USDT | spot_taker_buy_sell | 2026-09-19T17:30:00.000Z | 2026-12-18T17:15:00.000Z | 8640 | 0 | 0 | 0 | `XMR-USDT.jsonl.gz` |
| XMR-USDT | open_interest_usd | 2026-09-19T17:30:00.000Z | 2026-12-18T17:15:00.000Z | 8619 | 0 | 0 | 0 | `XMR-USDT.jsonl.gz` |
| XMR-USDT | liquidations_long_short | 2026-09-19T17:30:00.000Z | 2026-12-18T17:15:00.000Z | 8640 | 0 | 0 | 0 | `XMR-USDT.jsonl.gz` |
| XMR-USDT | funding_rate_oi_weighted | 2026-09-19T17:30:00.000Z | 2026-12-18T17:15:00.000Z | 8640 | 0 | 0 | 0 | `XMR-USDT.jsonl.gz` |
| XNY-USDT | price_ohlc_bingx | 2026-09-18T00:00:00.000Z | 2026-12-18T17:15:00.000Z | 8806 | 0 | 0 | 0 | `XNY-USDT.jsonl.gz` |
| XNY-USDT | futures_taker_buy_sell | 2026-09-19T17:30:00.000Z | 2026-12-18T17:15:00.000Z | 8640 | 0 | 0 | 0 | `XNY-USDT.jsonl.gz` |
| XNY-USDT | spot_taker_buy_sell | 2026-09-19T17:30:00.000Z | 2026-12-18T17:15:00.000Z | 8640 | 0 | 0 | 0 | `XNY-USDT.jsonl.gz` |
| XNY-USDT | open_interest_usd | 2026-09-19T17:30:00.000Z | 2026-12-18T17:15:00.000Z | 8609 | 0 | 0 | 0 | `XNY-USDT.jsonl.gz` |
| XNY-USDT | liquidations_long_short | 2026-09-19T17:30:00.000Z | 2026-12-18T17:15:00.000Z | 8640 | 0 | 0 | 0 | `XNY-USDT.jsonl.gz` |
| XNY-USDT | funding_rate_oi_weighted | 2026-09-19T17:30:00.000Z | 2026-12-18T17:15:00.000Z | 8640 | 0 | 0 | 0 | `XNY-USDT.jsonl.gz` |
| XPIN-USDT | price_ohlc_bingx | 2026-09-18T00:00:00.000Z | 2026-12-18T17:15:00.000Z | 8806 | 0 | 0 | 0 | `XPIN-USDT.jsonl.gz` |
| XPIN-USDT | futures_taker_buy_sell | 2026-09-19T17:30:00.000Z | 2026-12-18T17:15:00.000Z | 8640 | 0 | 0 | 0 | `XPIN-USDT.jsonl.gz` |
| XPIN-USDT | spot_taker_buy_sell | 2026-09-19T17:30:00.000Z | 2026-12-18T17:15:00.000Z | 8640 | 0 | 0 | 0 | `XPIN-USDT.jsonl.gz` |
| XPIN-USDT | open_interest_usd | 2026-09-19T17:30:00.000Z | 2026-12-18T17:15:00.000Z | 8609 | 0 | 0 | 0 | `XPIN-USDT.jsonl.gz` |
| XPIN-USDT | liquidations_long_short | 2026-09-19T17:30:00.000Z | 2026-12-18T17:15:00.000Z | 8640 | 0 | 0 | 0 | `XPIN-USDT.jsonl.gz` |
| XPIN-USDT | funding_rate_oi_weighted | 2026-09-19T17:30:00.000Z | 2026-12-18T17:15:00.000Z | 8640 | 0 | 0 | 0 | `XPIN-USDT.jsonl.gz` |
| XPL-USDT | price_ohlc_bingx | 2026-09-18T00:00:00.000Z | 2026-12-18T17:15:00.000Z | 8806 | 0 | 0 | 0 | `XPL-USDT.jsonl.gz` |
| XPL-USDT | futures_taker_buy_sell | 2026-09-19T17:30:00.000Z | 2026-12-18T17:30:00.000Z | 8641 | 0 | 0 | 0 | `XPL-USDT.jsonl.gz` |
| XPL-USDT | spot_taker_buy_sell | 2026-09-19T17:45:00.000Z | 2026-12-18T17:30:00.000Z | 8640 | 0 | 0 | 0 | `XPL-USDT.jsonl.gz` |
| XPL-USDT | open_interest_usd | 2026-09-19T17:45:00.000Z | 2026-12-18T17:30:00.000Z | 8619 | 0 | 0 | 0 | `XPL-USDT.jsonl.gz` |
| XPL-USDT | liquidations_long_short | 2026-09-19T17:45:00.000Z | 2026-12-18T17:30:00.000Z | 8640 | 0 | 0 | 0 | `XPL-USDT.jsonl.gz` |
| XPL-USDT | funding_rate_oi_weighted | 2026-09-19T17:45:00.000Z | 2026-12-18T17:30:00.000Z | 8640 | 0 | 0 | 0 | `XPL-USDT.jsonl.gz` |
| XRP-USDT | price_ohlc_bingx | 2026-09-18T00:00:00.000Z | 2026-12-18T17:30:00.000Z | 8807 | 0 | 0 | 0 | `XRP-USDT.jsonl.gz` |
| XRP-USDT | futures_taker_buy_sell | 2026-09-19T17:45:00.000Z | 2026-12-18T17:30:00.000Z | 8640 | 0 | 0 | 0 | `XRP-USDT.jsonl.gz` |
| XRP-USDT | spot_taker_buy_sell | 2026-09-19T17:45:00.000Z | 2026-12-18T17:30:00.000Z | 8640 | 0 | 0 | 0 | `XRP-USDT.jsonl.gz` |
| XRP-USDT | open_interest_usd | 2026-09-19T17:45:00.000Z | 2026-12-18T17:30:00.000Z | 8617 | 0 | 0 | 0 | `XRP-USDT.jsonl.gz` |
| XRP-USDT | liquidations_long_short | 2026-09-19T17:45:00.000Z | 2026-12-18T17:30:00.000Z | 8640 | 0 | 0 | 0 | `XRP-USDT.jsonl.gz` |
| XRP-USDT | funding_rate_oi_weighted | 2026-09-19T17:45:00.000Z | 2026-12-18T17:30:00.000Z | 8640 | 0 | 0 | 1 | `XRP-USDT.jsonl.gz` |
| XTEN-USDT | price_ohlc_bingx | нет данных | нет данных | 0 | 9 | 0 | 0 | `XTEN-USDT.jsonl.gz` |
| XTEN-USDT | futures_taker_buy_sell | 2026-09-19T17:45:00.000Z | 2026-12-18T17:30:00.000Z | 8640 | 0 | 0 | 0 | `XTEN-USDT.jsonl.gz` |
| XTEN-USDT | spot_taker_buy_sell | 2026-09-19T17:45:00.000Z | 2026-12-18T17:30:00.000Z | 8640 | 0 | 0 | 0 | `XTEN-USDT.jsonl.gz` |
| XTEN-USDT | open_interest_usd | 2026-10-26T14:30:00.000Z | 2026-12-18T17:30:00.000Z | 5080 | 3 | 0 | 0 | `XTEN-USDT.jsonl.gz` |
| XTEN-USDT | liquidations_long_short | 2026-09-19T17:45:00.000Z | 2026-12-18T17:30:00.000Z | 8640 | 0 | 0 | 0 | `XTEN-USDT.jsonl.gz` |
| XTEN-USDT | funding_rate_oi_weighted | 2026-10-26T14:30:00.000Z | 2026-12-18T17:30:00.000Z | 5101 | 3 | 0 | 0 | `XTEN-USDT.jsonl.gz` |
| XTZ-USDT | price_ohlc_bingx | 2026-09-18T00:00:00.000Z | 2026-12-18T17:30:00.000Z | 8807 | 0 | 0 | 3 | `XTZ-USDT.jsonl.gz` |
| XTZ-USDT | futures_taker_buy_sell | 2026-09-19T17:45:00.000Z | 2026-12-18T17:30:00.000Z | 8640 | 0 | 0 | 0 | `XTZ-USDT.jsonl.gz` |
| XTZ-USDT | spot_taker_buy_sell | 2026-09-19T17:45:00.000Z | 2026-12-18T17:30:00.000Z | 8640 | 0 | 0 | 0 | `XTZ-USDT.jsonl.gz` |
| XTZ-USDT | open_interest_usd | 2026-09-19T17:45:00.000Z | 2026-12-18T17:30:00.000Z | 8616 | 0 | 0 | 0 | `XTZ-USDT.jsonl.gz` |
| XTZ-USDT | liquidations_long_short | 2026-09-19T17:45:00.000Z | 2026-12-18T17:30:00.000Z | 8640 | 0 | 0 | 0 | `XTZ-USDT.jsonl.gz` |
| XTZ-USDT | funding_rate_oi_weighted | 2026-09-19T17:45:00.000Z | 2026-12-18T17:30:00.000Z | 8640 | 0 | 0 | 0 | `XTZ-USDT.jsonl.gz` |
| XVG-USDT | price_ohlc_bingx | 2026-09-18T00:00:00.000Z | 2026-12-18T17:30:00.000Z | 8807 | 0 | 0 | 0 | `XVG-USDT.jsonl.gz` |
| XVG-USDT | futures_taker_buy_sell | 2026-09-19T17:45:00.000Z | 2026-12-18T17:30:00.000Z | 8640 | 0 | 0 | 0 | `XVG-USDT.jsonl.gz` |
| XVG-USDT | spot_taker_buy_sell | 2026-09-19T17:45:00.000Z | 2026-12-18T17:30:00.000Z | 8640 | 0 | 0 | 0 | `XVG-USDT.jsonl.gz` |
| XVG-USDT | open_interest_usd | 2026-09-19T17:45:00.000Z | 2026-12-18T17:30:00.000Z | 8611 | 0 | 0 | 0 | `XVG-USDT.jsonl.gz` |
| XVG-USDT | liquidations_long_short | 2026-09-19T17:45:00.000Z | 2026-12-18T17:30:00.000Z | 8640 | 0 | 0 | 0 | `XVG-USDT.jsonl.gz` |
| XVG-USDT | funding_rate_oi_weighted | 2026-09-19T17:45:00.000Z | 2026-12-18T17:30:00.000Z | 8640 | 0 | 0 | 0 | `XVG-USDT.jsonl.gz` |
| YB-USDT | price_ohlc_bingx | 2026-09-18T00:00:00.000Z | 2026-12-18T17:30:00.000Z | 8807 | 0 | 0 | 0 | `YB-USDT.jsonl.gz` |
| YB-USDT | futures_taker_buy_sell | 2026-09-19T17:45:00.000Z | 2026-12-18T17:30:00.000Z | 8640 | 0 | 0 | 0 | `YB-USDT.jsonl.gz` |
| YB-USDT | spot_taker_buy_sell | 2026-09-19T17:45:00.000Z | 2026-12-18T17:30:00.000Z | 8640 | 0 | 0 | 0 | `YB-USDT.jsonl.gz` |
| YB-USDT | open_interest_usd | 2026-09-19T17:45:00.000Z | 2026-12-18T17:30:00.000Z | 8609 | 0 | 0 | 0 | `YB-USDT.jsonl.gz` |
| YB-USDT | liquidations_long_short | 2026-09-19T17:45:00.000Z | 2026-12-18T17:30:00.000Z | 8640 | 0 | 0 | 0 | `YB-USDT.jsonl.gz` |
| YB-USDT | funding_rate_oi_weighted | 2026-09-19T17:45:00.000Z | 2026-12-18T17:30:00.000Z | 8640 | 0 | 0 | 0 | `YB-USDT.jsonl.gz` |
| YFI-USDT | price_ohlc_bingx | 2026-09-18T00:00:00.000Z | 2026-12-18T17:30:00.000Z | 8807 | 0 | 0 | 0 | `YFI-USDT.jsonl.gz` |
| YFI-USDT | futures_taker_buy_sell | 2026-09-19T17:45:00.000Z | 2026-12-18T17:30:00.000Z | 8640 | 0 | 0 | 0 | `YFI-USDT.jsonl.gz` |
| YFI-USDT | spot_taker_buy_sell | 2026-09-19T17:45:00.000Z | 2026-12-18T17:30:00.000Z | 8640 | 0 | 0 | 0 | `YFI-USDT.jsonl.gz` |
| YFI-USDT | open_interest_usd | 2026-09-19T17:45:00.000Z | 2026-12-18T17:30:00.000Z | 8615 | 0 | 0 | 0 | `YFI-USDT.jsonl.gz` |
| YFI-USDT | liquidations_long_short | 2026-09-19T17:45:00.000Z | 2026-12-18T17:30:00.000Z | 8640 | 0 | 0 | 0 | `YFI-USDT.jsonl.gz` |
| YFI-USDT | funding_rate_oi_weighted | 2026-09-19T17:45:00.000Z | 2026-12-18T17:30:00.000Z | 8640 | 0 | 0 | 0 | `YFI-USDT.jsonl.gz` |
| YGG-USDT | price_ohlc_bingx | 2026-09-18T00:00:00.000Z | 2026-12-18T17:30:00.000Z | 8807 | 0 | 0 | 0 | `YGG-USDT.jsonl.gz` |
| YGG-USDT | futures_taker_buy_sell | 2026-09-19T17:45:00.000Z | 2026-12-18T17:30:00.000Z | 8640 | 0 | 0 | 0 | `YGG-USDT.jsonl.gz` |
| YGG-USDT | spot_taker_buy_sell | 2026-09-19T17:45:00.000Z | 2026-12-18T17:30:00.000Z | 8640 | 0 | 0 | 0 | `YGG-USDT.jsonl.gz` |
| YGG-USDT | open_interest_usd | 2026-09-19T17:45:00.000Z | 2026-12-18T17:30:00.000Z | 8611 | 0 | 0 | 0 | `YGG-USDT.jsonl.gz` |
| YGG-USDT | liquidations_long_short | 2026-09-19T17:45:00.000Z | 2026-12-18T17:30:00.000Z | 8640 | 0 | 0 | 0 | `YGG-USDT.jsonl.gz` |
| YGG-USDT | funding_rate_oi_weighted | 2026-09-19T17:45:00.000Z | 2026-12-18T17:30:00.000Z | 8640 | 0 | 0 | 0 | `YGG-USDT.jsonl.gz` |
| ZAMA-USDT | price_ohlc_bingx | 2026-09-18T00:00:00.000Z | 2026-12-18T17:30:00.000Z | 8807 | 0 | 0 | 0 | `ZAMA-USDT.jsonl.gz` |
| ZAMA-USDT | futures_taker_buy_sell | 2026-09-19T17:45:00.000Z | 2026-12-18T17:30:00.000Z | 8640 | 0 | 0 | 0 | `ZAMA-USDT.jsonl.gz` |
| ZAMA-USDT | spot_taker_buy_sell | 2026-09-19T17:45:00.000Z | 2026-12-18T17:30:00.000Z | 8640 | 0 | 0 | 0 | `ZAMA-USDT.jsonl.gz` |
| ZAMA-USDT | open_interest_usd | 2026-09-19T17:45:00.000Z | 2026-12-18T17:30:00.000Z | 8619 | 0 | 0 | 0 | `ZAMA-USDT.jsonl.gz` |
| ZAMA-USDT | liquidations_long_short | 2026-09-19T17:45:00.000Z | 2026-12-18T17:30:00.000Z | 8640 | 0 | 0 | 0 | `ZAMA-USDT.jsonl.gz` |
| ZAMA-USDT | funding_rate_oi_weighted | 2026-09-19T17:45:00.000Z | 2026-12-18T17:30:00.000Z | 8640 | 0 | 0 | 0 | `ZAMA-USDT.jsonl.gz` |
| ZBT-USDT | price_ohlc_bingx | 2026-09-18T00:00:00.000Z | 2026-12-18T17:30:00.000Z | 8807 | 0 | 0 | 0 | `ZBT-USDT.jsonl.gz` |
| ZBT-USDT | futures_taker_buy_sell | 2026-09-19T17:45:00.000Z | 2026-12-18T17:30:00.000Z | 8640 | 0 | 0 | 0 | `ZBT-USDT.jsonl.gz` |
| ZBT-USDT | spot_taker_buy_sell | 2026-09-19T17:45:00.000Z | 2026-12-18T17:30:00.000Z | 8640 | 0 | 0 | 0 | `ZBT-USDT.jsonl.gz` |
| ZBT-USDT | open_interest_usd | 2026-09-19T17:45:00.000Z | 2026-12-18T17:30:00.000Z | 8615 | 0 | 0 | 0 | `ZBT-USDT.jsonl.gz` |
| ZBT-USDT | liquidations_long_short | 2026-09-19T17:45:00.000Z | 2026-12-18T17:30:00.000Z | 8640 | 0 | 0 | 0 | `ZBT-USDT.jsonl.gz` |
| ZBT-USDT | funding_rate_oi_weighted | 2026-09-19T17:45:00.000Z | 2026-12-18T17:30:00.000Z | 8640 | 0 | 0 | 0 | `ZBT-USDT.jsonl.gz` |
| ZEC-USDT | price_ohlc_bingx | 2026-09-18T00:00:00.000Z | 2026-12-18T17:45:00.000Z | 8808 | 0 | 0 | 0 | `ZEC-USDT.jsonl.gz` |
| ZEC-USDT | futures_taker_buy_sell | 2026-09-19T18:00:00.000Z | 2026-12-18T17:45:00.000Z | 8640 | 0 | 0 | 0 | `ZEC-USDT.jsonl.gz` |
| ZEC-USDT | spot_taker_buy_sell | 2026-09-19T18:00:00.000Z | 2026-12-18T17:45:00.000Z | 8640 | 0 | 0 | 0 | `ZEC-USDT.jsonl.gz` |
| ZEC-USDT | open_interest_usd | 2026-09-19T18:00:00.000Z | 2026-12-18T17:45:00.000Z | 8619 | 0 | 0 | 0 | `ZEC-USDT.jsonl.gz` |
| ZEC-USDT | liquidations_long_short | 2026-09-19T18:00:00.000Z | 2026-12-18T17:45:00.000Z | 8640 | 0 | 0 | 0 | `ZEC-USDT.jsonl.gz` |
| ZEC-USDT | funding_rate_oi_weighted | 2026-09-19T18:00:00.000Z | 2026-12-18T17:45:00.000Z | 8640 | 0 | 0 | 0 | `ZEC-USDT.jsonl.gz` |
| ZEN-USDT | price_ohlc_bingx | 2026-09-18T00:00:00.000Z | 2026-12-18T18:00:00.000Z | 8809 | 0 | 0 | 0 | `ZEN-USDT.jsonl.gz` |
| ZEN-USDT | futures_taker_buy_sell | 2026-09-19T18:15:00.000Z | 2026-12-18T18:00:00.000Z | 8640 | 0 | 0 | 0 | `ZEN-USDT.jsonl.gz` |
| ZEN-USDT | spot_taker_buy_sell | 2026-09-19T18:15:00.000Z | 2026-12-18T18:00:00.000Z | 8640 | 0 | 0 | 0 | `ZEN-USDT.jsonl.gz` |
| ZEN-USDT | open_interest_usd | 2026-09-19T18:15:00.000Z | 2026-12-18T18:00:00.000Z | 8614 | 0 | 0 | 0 | `ZEN-USDT.jsonl.gz` |
| ZEN-USDT | liquidations_long_short | 2026-09-19T18:15:00.000Z | 2026-12-18T18:00:00.000Z | 8640 | 0 | 0 | 0 | `ZEN-USDT.jsonl.gz` |
| ZEN-USDT | funding_rate_oi_weighted | 2026-09-19T18:15:00.000Z | 2026-12-18T18:00:00.000Z | 8640 | 0 | 0 | 1 | `ZEN-USDT.jsonl.gz` |
| ZEREBRO-USDT | price_ohlc_bingx | 2026-09-18T00:00:00.000Z | 2026-12-18T18:00:00.000Z | 8809 | 0 | 0 | 0 | `ZEREBRO-USDT.jsonl.gz` |
| ZEREBRO-USDT | futures_taker_buy_sell | 2026-09-19T18:15:00.000Z | 2026-12-18T18:00:00.000Z | 8640 | 0 | 0 | 0 | `ZEREBRO-USDT.jsonl.gz` |
| ZEREBRO-USDT | spot_taker_buy_sell | 2026-09-19T18:15:00.000Z | 2026-12-18T18:00:00.000Z | 8640 | 0 | 0 | 2 | `ZEREBRO-USDT.jsonl.gz` |
| ZEREBRO-USDT | open_interest_usd | 2026-09-19T18:15:00.000Z | 2026-12-18T18:00:00.000Z | 8609 | 0 | 0 | 0 | `ZEREBRO-USDT.jsonl.gz` |
| ZEREBRO-USDT | liquidations_long_short | 2026-09-19T18:15:00.000Z | 2026-12-18T18:00:00.000Z | 8640 | 0 | 0 | 0 | `ZEREBRO-USDT.jsonl.gz` |
| ZEREBRO-USDT | funding_rate_oi_weighted | 2026-09-19T18:15:00.000Z | 2026-12-18T18:00:00.000Z | 8640 | 0 | 0 | 0 | `ZEREBRO-USDT.jsonl.gz` |
| ZEST-USDT | price_ohlc_bingx | 2026-09-18T00:00:00.000Z | 2026-12-18T18:00:00.000Z | 8809 | 0 | 0 | 0 | `ZEST-USDT.jsonl.gz` |
| ZEST-USDT | futures_taker_buy_sell | 2026-09-19T18:15:00.000Z | 2026-12-18T18:00:00.000Z | 8640 | 0 | 0 | 0 | `ZEST-USDT.jsonl.gz` |
| ZEST-USDT | spot_taker_buy_sell | 2026-09-19T18:15:00.000Z | 2026-12-18T18:00:00.000Z | 8640 | 0 | 0 | 0 | `ZEST-USDT.jsonl.gz` |
| ZEST-USDT | open_interest_usd | 2026-09-19T18:15:00.000Z | 2026-12-18T18:00:00.000Z | 8608 | 0 | 0 | 0 | `ZEST-USDT.jsonl.gz` |
| ZEST-USDT | liquidations_long_short | 2026-09-19T18:15:00.000Z | 2026-12-18T18:00:00.000Z | 8640 | 0 | 0 | 0 | `ZEST-USDT.jsonl.gz` |
| ZEST-USDT | funding_rate_oi_weighted | 2026-09-19T18:15:00.000Z | 2026-12-18T18:00:00.000Z | 8640 | 0 | 0 | 0 | `ZEST-USDT.jsonl.gz` |
| ZETA-USDT | price_ohlc_bingx | 2026-09-18T00:00:00.000Z | 2026-12-18T18:00:00.000Z | 8809 | 0 | 0 | 0 | `ZETA-USDT.jsonl.gz` |
| ZETA-USDT | futures_taker_buy_sell | 2026-09-19T18:15:00.000Z | 2026-12-18T18:00:00.000Z | 8640 | 0 | 0 | 0 | `ZETA-USDT.jsonl.gz` |
| ZETA-USDT | spot_taker_buy_sell | 2026-09-19T18:15:00.000Z | 2026-12-18T18:00:00.000Z | 8640 | 0 | 0 | 0 | `ZETA-USDT.jsonl.gz` |
| ZETA-USDT | open_interest_usd | 2026-09-19T18:15:00.000Z | 2026-12-18T18:00:00.000Z | 8615 | 0 | 0 | 0 | `ZETA-USDT.jsonl.gz` |
| ZETA-USDT | liquidations_long_short | 2026-09-19T18:15:00.000Z | 2026-12-18T18:00:00.000Z | 8640 | 0 | 0 | 0 | `ZETA-USDT.jsonl.gz` |
| ZETA-USDT | funding_rate_oi_weighted | 2026-09-19T18:15:00.000Z | 2026-12-18T18:00:00.000Z | 8640 | 0 | 0 | 0 | `ZETA-USDT.jsonl.gz` |
| ZIL-USDT | price_ohlc_bingx | 2026-09-18T00:00:00.000Z | 2026-12-18T18:00:00.000Z | 8809 | 0 | 0 | 1 | `ZIL-USDT.jsonl.gz` |
| ZIL-USDT | futures_taker_buy_sell | 2026-09-19T18:15:00.000Z | 2026-12-18T18:00:00.000Z | 8640 | 0 | 0 | 0 | `ZIL-USDT.jsonl.gz` |
| ZIL-USDT | spot_taker_buy_sell | 2026-09-19T18:15:00.000Z | 2026-12-18T18:00:00.000Z | 8640 | 0 | 0 | 0 | `ZIL-USDT.jsonl.gz` |
| ZIL-USDT | open_interest_usd | 2026-09-19T18:15:00.000Z | 2026-12-18T18:00:00.000Z | 8619 | 0 | 0 | 0 | `ZIL-USDT.jsonl.gz` |
| ZIL-USDT | liquidations_long_short | 2026-09-19T18:15:00.000Z | 2026-12-18T18:00:00.000Z | 8640 | 0 | 0 | 0 | `ZIL-USDT.jsonl.gz` |
| ZIL-USDT | funding_rate_oi_weighted | 2026-09-19T18:15:00.000Z | 2026-12-18T18:00:00.000Z | 8640 | 0 | 0 | 0 | `ZIL-USDT.jsonl.gz` |
| ZK-USDT | price_ohlc_bingx | 2026-09-18T00:00:00.000Z | 2026-12-18T18:00:00.000Z | 8809 | 0 | 0 | 0 | `ZK-USDT.jsonl.gz` |
| ZK-USDT | futures_taker_buy_sell | 2026-09-19T18:15:00.000Z | 2026-12-18T18:00:00.000Z | 8640 | 0 | 0 | 0 | `ZK-USDT.jsonl.gz` |
| ZK-USDT | spot_taker_buy_sell | 2026-09-19T18:15:00.000Z | 2026-12-18T18:00:00.000Z | 8640 | 0 | 0 | 0 | `ZK-USDT.jsonl.gz` |
| ZK-USDT | open_interest_usd | 2026-09-19T18:15:00.000Z | 2026-12-18T18:00:00.000Z | 8619 | 0 | 0 | 0 | `ZK-USDT.jsonl.gz` |
| ZK-USDT | liquidations_long_short | 2026-09-19T18:15:00.000Z | 2026-12-18T18:00:00.000Z | 8640 | 0 | 0 | 0 | `ZK-USDT.jsonl.gz` |
| ZK-USDT | funding_rate_oi_weighted | 2026-09-19T18:15:00.000Z | 2026-12-18T18:00:00.000Z | 8640 | 0 | 0 | 0 | `ZK-USDT.jsonl.gz` |
| ZKC-USDT | price_ohlc_bingx | 2026-09-18T00:00:00.000Z | 2026-12-18T18:00:00.000Z | 8809 | 0 | 0 | 0 | `ZKC-USDT.jsonl.gz` |
| ZKC-USDT | futures_taker_buy_sell | 2026-09-19T18:15:00.000Z | 2026-12-18T18:00:00.000Z | 8640 | 0 | 0 | 0 | `ZKC-USDT.jsonl.gz` |
| ZKC-USDT | spot_taker_buy_sell | 2026-09-19T18:15:00.000Z | 2026-12-18T18:00:00.000Z | 8640 | 0 | 0 | 0 | `ZKC-USDT.jsonl.gz` |
| ZKC-USDT | open_interest_usd | 2026-09-19T18:15:00.000Z | 2026-12-18T18:00:00.000Z | 8604 | 0 | 0 | 0 | `ZKC-USDT.jsonl.gz` |
| ZKC-USDT | liquidations_long_short | 2026-09-19T18:15:00.000Z | 2026-12-18T18:00:00.000Z | 8640 | 0 | 0 | 0 | `ZKC-USDT.jsonl.gz` |
| ZKC-USDT | funding_rate_oi_weighted | 2026-09-19T18:15:00.000Z | 2026-12-18T18:00:00.000Z | 8640 | 0 | 0 | 0 | `ZKC-USDT.jsonl.gz` |
| ZKP-USDT | price_ohlc_bingx | 2026-09-18T00:00:00.000Z | 2026-12-18T18:00:00.000Z | 8809 | 0 | 0 | 0 | `ZKP-USDT.jsonl.gz` |
| ZKP-USDT | futures_taker_buy_sell | 2026-09-19T18:15:00.000Z | 2026-12-18T18:00:00.000Z | 8640 | 0 | 0 | 0 | `ZKP-USDT.jsonl.gz` |
| ZKP-USDT | spot_taker_buy_sell | 2026-09-19T18:15:00.000Z | 2026-12-18T18:00:00.000Z | 8640 | 0 | 0 | 0 | `ZKP-USDT.jsonl.gz` |
| ZKP-USDT | open_interest_usd | 2026-09-19T18:15:00.000Z | 2026-12-18T18:00:00.000Z | 8599 | 0 | 0 | 0 | `ZKP-USDT.jsonl.gz` |
| ZKP-USDT | liquidations_long_short | 2026-09-19T18:15:00.000Z | 2026-12-18T18:00:00.000Z | 8640 | 0 | 0 | 0 | `ZKP-USDT.jsonl.gz` |
| ZKP-USDT | funding_rate_oi_weighted | 2026-09-19T18:15:00.000Z | 2026-12-18T18:00:00.000Z | 8640 | 0 | 0 | 0 | `ZKP-USDT.jsonl.gz` |
| ZORA-USDT | price_ohlc_bingx | 2026-09-18T00:00:00.000Z | 2026-12-18T18:00:00.000Z | 8809 | 0 | 0 | 0 | `ZORA-USDT.jsonl.gz` |
| ZORA-USDT | futures_taker_buy_sell | 2026-09-19T18:15:00.000Z | 2026-12-18T18:00:00.000Z | 8640 | 0 | 0 | 0 | `ZORA-USDT.jsonl.gz` |
| ZORA-USDT | spot_taker_buy_sell | 2026-09-19T18:15:00.000Z | 2026-12-18T18:00:00.000Z | 8640 | 0 | 0 | 0 | `ZORA-USDT.jsonl.gz` |
| ZORA-USDT | open_interest_usd | 2026-09-19T18:15:00.000Z | 2026-12-18T18:00:00.000Z | 8612 | 0 | 0 | 0 | `ZORA-USDT.jsonl.gz` |
| ZORA-USDT | liquidations_long_short | 2026-09-19T18:15:00.000Z | 2026-12-18T18:00:00.000Z | 8640 | 0 | 0 | 0 | `ZORA-USDT.jsonl.gz` |
| ZORA-USDT | funding_rate_oi_weighted | 2026-09-19T18:15:00.000Z | 2026-12-18T18:00:00.000Z | 8640 | 0 | 0 | 0 | `ZORA-USDT.jsonl.gz` |
| ZRO-USDT | price_ohlc_bingx | 2026-09-18T00:00:00.000Z | 2026-12-18T18:00:00.000Z | 8809 | 0 | 0 | 0 | `ZRO-USDT.jsonl.gz` |
| ZRO-USDT | futures_taker_buy_sell | 2026-09-19T18:15:00.000Z | 2026-12-18T18:00:00.000Z | 8640 | 0 | 0 | 0 | `ZRO-USDT.jsonl.gz` |
| ZRO-USDT | spot_taker_buy_sell | 2026-09-19T18:15:00.000Z | 2026-12-18T18:00:00.000Z | 8640 | 0 | 0 | 0 | `ZRO-USDT.jsonl.gz` |
| ZRO-USDT | open_interest_usd | 2026-09-19T18:15:00.000Z | 2026-12-18T18:00:00.000Z | 8619 | 0 | 0 | 0 | `ZRO-USDT.jsonl.gz` |
| ZRO-USDT | liquidations_long_short | 2026-09-19T18:15:00.000Z | 2026-12-18T18:00:00.000Z | 8640 | 0 | 0 | 0 | `ZRO-USDT.jsonl.gz` |
| ZRO-USDT | funding_rate_oi_weighted | 2026-09-19T18:15:00.000Z | 2026-12-18T18:00:00.000Z | 8640 | 0 | 0 | 0 | `ZRO-USDT.jsonl.gz` |
| ZRX-USDT | price_ohlc_bingx | 2026-09-18T00:00:00.000Z | 2026-12-18T18:00:00.000Z | 8809 | 0 | 0 | 0 | `ZRX-USDT.jsonl.gz` |
| ZRX-USDT | futures_taker_buy_sell | 2026-09-19T18:15:00.000Z | 2026-12-18T18:00:00.000Z | 8640 | 0 | 0 | 0 | `ZRX-USDT.jsonl.gz` |
| ZRX-USDT | spot_taker_buy_sell | 2026-09-19T18:15:00.000Z | 2026-12-18T18:00:00.000Z | 8640 | 0 | 0 | 0 | `ZRX-USDT.jsonl.gz` |
| ZRX-USDT | open_interest_usd | 2026-09-19T18:15:00.000Z | 2026-12-18T18:00:00.000Z | 8616 | 0 | 0 | 0 | `ZRX-USDT.jsonl.gz` |
| ZRX-USDT | liquidations_long_short | 2026-09-19T18:15:00.000Z | 2026-12-18T18:00:00.000Z | 8640 | 0 | 0 | 0 | `ZRX-USDT.jsonl.gz` |
| ZRX-USDT | funding_rate_oi_weighted | 2026-09-19T18:15:00.000Z | 2026-12-18T18:00:00.000Z | 8640 | 0 | 0 | 0 | `ZRX-USDT.jsonl.gz` |

## File checksums

| File | Size (bytes) | SHA-256 (12) |
| --- | ---: | --- |
| `universe.jsonl.gz` | 693683 | 16038f591414 |
| `0G-USDT.jsonl.gz` | 894154 | bddb4f822cd7 |
| `1000000BABYDOGE-USDT.jsonl.gz` | 755690 | fa51c8f09f01 |
| `1000000MOG-USDT.jsonl.gz` | 829448 | f3e5efea94f1 |
| `10000NEX-USDT.jsonl.gz` | 543230 | af92f34d246f |
| `10000SATS-USDT.jsonl.gz` | 697104 | f59aeda960df |
| `1000BONK-USDT.jsonl.gz` | 947671 | ffadaef7fe4f |
| `1000CAT-USDT.jsonl.gz` | 799033 | 1e6f0415ff9e |
| `1000CHEEMS-USDT.jsonl.gz` | 797633 | 66610bbb64bd |
| `1000PEPE-USDT.jsonl.gz` | 1048558 | 701a80cfae89 |
| `1000SHIB-USDT.jsonl.gz` | 934163 | e95131bc6cbe |
| `1000XEC-USDT.jsonl.gz` | 784914 | a8ea1d9622fa |
| `1INCH-USDT.jsonl.gz` | 917091 | a43749187a2a |
| `2Z-USDT.jsonl.gz` | 913166 | 895398762623 |
| `4-USDT.jsonl.gz` | 782403 | 0949214446e5 |
| `A-USDT.jsonl.gz` | 899696 | e78aa71c2cb7 |
| `AAVE-USDT.jsonl.gz` | 1016725 | 8d336b66a58a |
| `ACE-USDT.jsonl.gz` | 945068 | 70c1dd63179b |
| `ACH-USDT.jsonl.gz` | 868237 | 93164d20b19f |
| `ACT-USDT.jsonl.gz` | 912733 | 249246e7d86a |
| `ACU-USDT.jsonl.gz` | 864174 | 7ce5c8050421 |
| `ADA-USDT.jsonl.gz` | 996922 | 01f59a6941bf |
| `AEONBSC-USDT.jsonl.gz` | 39431 | dd458d5f9026 |
| `AERO-USDT.jsonl.gz` | 924524 | 28a7477a83d1 |
| `AEVO-USDT.jsonl.gz` | 858052 | 1dca6b9353b9 |
| `AGENC-USDT.jsonl.gz` | 145053 | 65d08850bcfb |
| `AGLD-USDT.jsonl.gz` | 862865 | b3affd2179ab |
| `AGT-USDT.jsonl.gz` | 845140 | 4dbb7cfc51ef |
| `AIA-USDT.jsonl.gz` | 854525 | 596846b017d0 |
| `AIN-USDT.jsonl.gz` | 943368 | b4e416804350 |
| `AIO-USDT.jsonl.gz` | 864878 | 42f6e45ad2cf |
| `AIOT-USDT.jsonl.gz` | 897983 | e5cd343d2a5a |
| `AIXBT-USDT.jsonl.gz` | 882134 | a67aff27e202 |
| `AKE-USDT.jsonl.gz` | 1030011 | 0d5bb63946eb |
| `AKT-USDT.jsonl.gz` | 874266 | e76758ac206b |
| `ALCH-USDT.jsonl.gz` | 847030 | 7d2f3e3cfaf7 |
| `ALGO-USDT.jsonl.gz` | 982836 | 08a1e42c7a68 |
| `ALICE-USDT.jsonl.gz` | 883071 | fe53387d401b |
| `ALLO-USDT.jsonl.gz` | 917531 | a16a95234a42 |
| `ALM-USDT.jsonl.gz` | 54852 | 809fdf456e17 |
| `ALPINE-USDT.jsonl.gz` | 847254 | 13140f04171b |
| `ALT-USDT.jsonl.gz` | 920851 | b2f05c1fffc7 |
| `ANIME-USDT.jsonl.gz` | 891661 | 587532111391 |
| `ANKR-USDT.jsonl.gz` | 886956 | 9b5af98c02d6 |
| `APEX-USDT.jsonl.gz` | 839843 | ef0fa5f9c4dc |
| `API3-USDT.jsonl.gz` | 898380 | a63c904a09f6 |
| `APR-USDT.jsonl.gz` | 938732 | bb4aff81b636 |
| `APT-USDT.jsonl.gz` | 987553 | f3c9355b7af8 |
| `AR-USDT.jsonl.gz` | 927375 | 5c18ab080793 |
| `ARB-USDT.jsonl.gz` | 1023370 | 0f50245336de |
| `ARC-USDT.jsonl.gz` | 917254 | 7b9aee910305 |
| `ARIA-USDT.jsonl.gz` | 971180 | 79e327101b20 |
| `ARK-USDT.jsonl.gz` | 901781 | d9c322c44fbf |
| `ARKM-USDT.jsonl.gz` | 891866 | 48293929c373 |
| `ARPA-USDT.jsonl.gz` | 886802 | 6b858bd727e0 |
| `ARX-USDT.jsonl.gz` | 899084 | 8780b1587a88 |
| `ASR-USDT.jsonl.gz` | 802104 | dfea02adf146 |
| `ASTER-USDT.jsonl.gz` | 977954 | 9838b39d10e6 |
| `ASTR-USDT.jsonl.gz` | 879028 | e7dbbb31c441 |
| `AT-USDT.jsonl.gz` | 864933 | f2ed51cff9b5 |
| `ATH-USDT.jsonl.gz` | 884057 | 585df818714b |
| `ATOM-USDT.jsonl.gz` | 949935 | 5804e89b994e |
| `AUCTION-USDT.jsonl.gz` | 866849 | e1e83a5c99f8 |
| `AVA-USDT.jsonl.gz` | 904327 | f42b301f8ac3 |
| `AVAAI-USDT.jsonl.gz` | 792612 | ff1326d99602 |
| `AVAX-USDT.jsonl.gz` | 1009035 | 8a63b22206c8 |
| `AVNT-USDT.jsonl.gz` | 923876 | f2ba2cff4882 |
| `AWE-USDT.jsonl.gz` | 839945 | 6d516e36dc3c |
| `AXIS-USDT.jsonl.gz` | 551911 | 4fad41e0d7e9 |
| `AXL-USDT.jsonl.gz` | 896047 | 8b9603e4d8e0 |
| `AXS-USDT.jsonl.gz` | 937082 | 7804781ec3e4 |
| `AZTEC-USDT.jsonl.gz` | 874245 | b06cda2964a8 |
| `B-USDT.jsonl.gz` | 871009 | df085180f28b |
| `B2-USDT.jsonl.gz` | 876678 | b993aa5b4818 |
| `BABY-USDT.jsonl.gz` | 881987 | d7669d6bce92 |
| `BANANA-USDT.jsonl.gz` | 869398 | ba512cf034e5 |
| `BANANAS31-USDT.jsonl.gz` | 828564 | 95dfc09f45e8 |
| `BANK-USDT.jsonl.gz` | 816939 | 81de1797ac98 |
| `BARD-USDT.jsonl.gz` | 896050 | 933c9d1ba4a9 |
| `BAS-USDT.jsonl.gz` | 819149 | 90ad179fb971 |
| `BASED-USDT.jsonl.gz` | 903659 | 130d664c35f3 |
| `BAT-USDT.jsonl.gz` | 966711 | 155fbc5264b0 |
| `BB-USDT.jsonl.gz` | 908457 | 31166ddd40a0 |
| `BCH-USDT.jsonl.gz` | 1013641 | 04091abf028d |
| `BEAM-USDT.jsonl.gz` | 863189 | cb88cf4606f7 |
| `BEAT-USDT.jsonl.gz` | 939645 | 200bb3c9da66 |
| `BERA-USDT.jsonl.gz` | 931882 | d49862812150 |
| `BICO-USDT.jsonl.gz` | 892950 | fbd4a8f2a779 |
| `BIGTIME-USDT.jsonl.gz` | 914386 | b6b4f6fc6bae |
| `BILL-USDT.jsonl.gz` | 880313 | 6298b609c8cc |
| `BIO-USDT.jsonl.gz` | 906266 | c5126c5c3fe3 |
| `BIRB-USDT.jsonl.gz` | 935149 | 675fefdf4378 |
| `BITLIGHT-USDT.jsonl.gz` | 423351 | 5242fc5197b0 |
| `BLEND-USDT.jsonl.gz` | 875882 | 30e733576554 |
| `BLESS-USDT.jsonl.gz` | 959511 | 565ffee1c64f |
| `BLUAI-USDT.jsonl.gz` | 899225 | 537ce063e6cd |
| `BLUR-USDT.jsonl.gz` | 929459 | 1d8876556e13 |
| `BMT-USDT.jsonl.gz` | 922228 | 3a73d11bafdb |
| `BNB-USDT.jsonl.gz` | 1041800 | eb3907154001 |
| `BNLIFE-USDT.jsonl.gz` | 348698 | 433e91fa4007 |
| `BOME-USDT.jsonl.gz` | 952325 | ce49fa6a2358 |
| `BR-USDT.jsonl.gz` | 971468 | b9c661fc4645 |
| `BRETT-USDT.jsonl.gz` | 889535 | f6c14aa539f2 |
| `BREV-USDT.jsonl.gz` | 910397 | 0ed23893b6df |
| `BROCCOLI-USDT.jsonl.gz` | 812378 | db15ba5de293 |
| `BROCCOLIF3B-USDT.jsonl.gz` | 659604 | 54eda98308ae |
| `BROK-USDT.jsonl.gz` | 50146 | 221283a82b62 |
| `BSB-USDT.jsonl.gz` | 900844 | c22d005adc13 |
| `BSV-USDT.jsonl.gz` | 834658 | 8ca66c1aa2ed |
| `BTR-USDT.jsonl.gz` | 905973 | 0d7037ec4e31 |
| `BTW-USDT.jsonl.gz` | 1046313 | d7286dbbe6f2 |
| `BULLA-USDT.jsonl.gz` | 817146 | d54e5fb7ce6e |
| `C-USDT.jsonl.gz` | 860478 | db2590ff4fd6 |
| `CAKE-USDT.jsonl.gz` | 949497 | edda7b8b9ba8 |
| `CAP-USDT.jsonl.gz` | 962020 | 67b37ec7110e |
| `CARV-USDT.jsonl.gz` | 834710 | 327ac2805c38 |
| `CASHCAT-USDT.jsonl.gz` | 946843 | 0a6e7cfdf8de |
| `CATI-USDT.jsonl.gz` | 875587 | 9088267e2ebd |
| `CC-USDT.jsonl.gz` | 950868 | a90e9b820a9b |
| `CELO-USDT.jsonl.gz` | 901380 | e3ed6b75a534 |
| `CELR-USDT.jsonl.gz` | 875420 | cd97bb9ce445 |
| `CETUS-USDT.jsonl.gz` | 840562 | fe7be24a19f8 |
| `CFG-USDT.jsonl.gz` | 907986 | bffddaf31a56 |
| `CFX-USDT.jsonl.gz` | 934640 | 0856bfd3762b |
| `CGPT-USDT.jsonl.gz` | 833956 | 1c216b3e0d51 |
| `CHILLGUY-USDT.jsonl.gz` | 903196 | b008f767e1a4 |
| `CHIP-USDT.jsonl.gz` | 953733 | 7f0fbfda1bf1 |
| `CHR-USDT.jsonl.gz` | 866648 | a41764c8c0a8 |
| `CHZ-USDT.jsonl.gz` | 903026 | 137ddd40a053 |
| `CITREA-USDT.jsonl.gz` | 39391 | fe5863a91f93 |
| `CKB-USDT.jsonl.gz` | 930916 | 6c3d034226e5 |
| `CLANKER-USDT.jsonl.gz` | 842860 | 2d233181b0a2 |
| `CLAWDE-USDT.jsonl.gz` | 83126 | e28e45b9b4d5 |
| `CLO-USDT.jsonl.gz` | 687129 | acda90835725 |
| `CNPY-USDT.jsonl.gz` | 754801 | fe1a6d7b67e5 |
| `COAI-USDT.jsonl.gz` | 873427 | cf48acfbfec5 |
| `COLLECT-USDT.jsonl.gz` | 869181 | 2ab26cdc4da0 |
| `COMP-USDT.jsonl.gz` | 917282 | 6b8c4a4973cf |
| `COOKIE-USDT.jsonl.gz` | 896256 | c4ecb0e5aa00 |
| `CORE-USDT.jsonl.gz` | 886769 | 1bc381192ed2 |
| `COTI-USDT.jsonl.gz` | 920548 | 9f39afb57b84 |
| `COW-USDT.jsonl.gz` | 861038 | 8d5d70c70498 |
| `CP-USDT.jsonl.gz` | 838527 | f43e7ab70016 |
| `CRO-USDT.jsonl.gz` | 922731 | 57b719e10725 |
| `CROSS-USDT.jsonl.gz` | 636156 | 27afb5f4e1da |
| `CRV-USDT.jsonl.gz` | 965824 | a18149f77d33 |
| `CT-USDT.jsonl.gz` | 843931 | 286555e6960c |
| `CTK-USDT.jsonl.gz` | 779384 | 27998249f33f |
| `CTSI-USDT.jsonl.gz` | 885040 | 4592800c9388 |
| `CVC-USDT.jsonl.gz` | 887369 | bdb5ff0e2247 |
| `CVX-USDT.jsonl.gz` | 898241 | dbaeee9cb9e6 |
| `CYBER-USDT.jsonl.gz` | 911826 | 65f92274c0ce |
| `CYBERLEEK-USDT.jsonl.gz` | 458555 | eae9c029049c |
| `CYS-USDT.jsonl.gz` | 868668 | 2d5a12886a5a |
| `DASH-USDT.jsonl.gz` | 971126 | 76020fe80625 |
| `DATANETWORK-USDT.jsonl.gz` | 39481 | 359fc18e5769 |
| `DCTY-USDT.jsonl.gz` | 193183 | cc93a3777e4f |
| `DEEP-USDT.jsonl.gz` | 881688 | 8cdd47ecdf70 |
| `DEXE-USDT.jsonl.gz` | 886980 | 18f701739926 |
| `DGAI-USDT.jsonl.gz` | 919296 | 219a53b68be6 |
| `DIA-USDT.jsonl.gz` | 795946 | efea7de2f8c3 |
| `DNA-USDT.jsonl.gz` | 638825 | 6c4988039dfd |
| `DOGS-USDT.jsonl.gz` | 870314 | 0864a281d748 |
| `DOLO-USDT.jsonl.gz` | 791834 | 42d6ee95f33a |
| `DOOD-USDT.jsonl.gz` | 901020 | 587ad63835f1 |
| `DOS-USDT.jsonl.gz` | 910765 | ebaa6c180b40 |
| `DOT-USDT.jsonl.gz` | 997448 | f9a9f5d1a7b5 |
| `DRIFT-USDT.jsonl.gz` | 841469 | 60dfaff4fba7 |
| `DRV-USDT.jsonl.gz` | 665577 | 0b9b8cbad4cf |
| `DUSK-USDT.jsonl.gz` | 900993 | e285732463a6 |
| `DYDX-USDT.jsonl.gz` | 912005 | 4b9c42d53c0b |
| `DYM-USDT.jsonl.gz` | 879197 | dc67151d3e17 |
| `EDGEX-USDT.jsonl.gz` | 526366 | 78940bd4f42a |
| `EDU-USDT.jsonl.gz` | 867837 | e5497879984a |
| `EGLD-USDT.jsonl.gz` | 918246 | 7dab0a9d7b48 |
| `EIGEN-USDT.jsonl.gz` | 940211 | da73e8a81ac3 |
| `ELSA-USDT.jsonl.gz` | 906181 | 76d7683b2143 |
| `ENA-USDT.jsonl.gz` | 1048752 | 914b262c6e1e |
| `ENJ-USDT.jsonl.gz` | 895778 | df31fa37ae89 |
| `ENS-USDT.jsonl.gz` | 926588 | 7d6316415f9e |
| `ENSO-USDT.jsonl.gz` | 893628 | 9d4fed305db5 |
| `ERA-USDT.jsonl.gz` | 955589 | 6b3fe2656199 |
| `ESP-USDT.jsonl.gz` | 928006 | 8a3cd0200c78 |
| `ESPORTS-USDT.jsonl.gz` | 886640 | f46121b4f4e6 |
| `ETC-USDT.jsonl.gz` | 964716 | de5e0420f861 |
| `ETCHY-USDT.jsonl.gz` | 68829 | b0772f9576ae |
| `ETHFI-USDT.jsonl.gz` | 968727 | 443eed55e1cf |
| `ETHW-USDT.jsonl.gz` | 771697 | c83cc15063ad |
| `EUL-USDT.jsonl.gz` | 904282 | f9048e334435 |
| `EVAA-USDT.jsonl.gz` | 999803 | 4a2250f075d7 |
| `F-USDT.jsonl.gz` | 852994 | de7ee7edd514 |
| `FARTCOIN-USDT.jsonl.gz` | 957594 | 0e9a6b25a271 |
| `FET-USDT.jsonl.gz` | 971143 | f9877fc15de1 |
| `FF-USDT.jsonl.gz` | 923359 | 4d389fbc7992 |
| `FHE-USDT.jsonl.gz` | 877098 | 66c02afa235a |
| `FIDA-USDT.jsonl.gz` | 833601 | 8be933ce4806 |
| `FIGHTID-USDT.jsonl.gz` | 654763 | 727d2faab67f |
| `FIL-USDT.jsonl.gz` | 1010449 | 53d35cac4228 |
| `FIONA-USDT.jsonl.gz` | 157220 | 0bb8af00ea11 |
| `FLOAT-USDT.jsonl.gz` | 242358 | ee964c22790b |
| `FLOCK-USDT.jsonl.gz` | 909785 | d3a405334803 |
| `FLOKI-USDT.jsonl.gz` | 913866 | 6ddeffd2f50f |
| `FLOW-USDT.jsonl.gz` | 899231 | 237b348d0ce0 |
| `FLUID-USDT.jsonl.gz` | 848832 | 59beb8a78a70 |
| `FLUX-USDT.jsonl.gz` | 891771 | df49d88290a3 |
| `FOGO-USDT.jsonl.gz` | 897442 | 91b529bbb441 |
| `FOLKS-USDT.jsonl.gz` | 834775 | 6c07be6a5d54 |
| `FORM-USDT.jsonl.gz` | 846437 | 4ca1cad68b00 |
| `FRAX-USDT.jsonl.gz` | 856561 | 18bcb65b08a7 |
| `G-USDT.jsonl.gz` | 784373 | 7a8ce4496f66 |
| `GALA-USDT.jsonl.gz` | 942014 | 2894f3e47628 |
| `GAS-USDT.jsonl.gz` | 845870 | d31baf40f27c |
| `GENIUS-USDT.jsonl.gz` | 842208 | b230f50501f4 |
| `GENSYN-USDT.jsonl.gz` | 627772 | 3ba10f45a4f5 |
| `GIGGLE-USDT.jsonl.gz` | 907117 | b5ca623f10a8 |
| `GLM-USDT.jsonl.gz` | 878159 | c807efa63e16 |
| `GMT-USDT.jsonl.gz` | 913908 | ba93d93c1dd4 |
| `GMX-USDT.jsonl.gz` | 893316 | 0cdc35864df4 |
| `GOAT-USDT.jsonl.gz` | 870742 | 39544596a5b7 |
| `GPS-USDT.jsonl.gz` | 901990 | 546ccbb37624 |
| `GRAMTON-USDT.jsonl.gz` | 39391 | 231433fa7eca |
| `GRASS-USDT.jsonl.gz` | 964098 | 2b07b9312963 |
| `GRIFFAIN-USDT.jsonl.gz` | 890964 | dad66b105534 |
| `GRT-USDT.jsonl.gz` | 919078 | 4f7f706c7152 |
| `GRVT-USDT.jsonl.gz` | 906392 | 42b46b0b6b58 |
| `GTA6-USDT.jsonl.gz` | 99603 | daae26d668f1 |
| `GTC-USDT.jsonl.gz` | 903624 | 2b0f3b029a43 |
| `GUN-USDT.jsonl.gz` | 872698 | c63acd7c1971 |
| `GWEI-USDT.jsonl.gz` | 883014 | 3acde335bb07 |
| `H-USDT.jsonl.gz` | 919210 | 09b46b0f9630 |
| `HAEDAL-USDT.jsonl.gz` | 860146 | 53522a807c08 |
| `HAJIMI-USDT.jsonl.gz` | 483625 | e43e95518ce6 |
| `HANA-USDT.jsonl.gz` | 892070 | 7677e0591228 |
| `HBAR-USDT.jsonl.gz` | 989752 | e84e41deed9f |
| `HEMI-USDT.jsonl.gz` | 897164 | a6e09a4bb1b8 |
| `HIVE-USDT.jsonl.gz` | 857935 | 641a2e92f5a5 |
| `HMSTR-USDT.jsonl.gz` | 867605 | c4afb0719cd5 |
| `HOLO-USDT.jsonl.gz` | 866723 | d7e0d857b316 |
| `HOME-USDT.jsonl.gz` | 914376 | 0212c484fa92 |
| `HOT-USDT.jsonl.gz` | 771569 | 997a93174a10 |
| `HUMA-USDT.jsonl.gz` | 958483 | ea0217c1558f |
| `HYPE-USDT.jsonl.gz` | 1082159 | 36e2237215dd |
| `HYPERLANE-USDT.jsonl.gz` | 384800 | 29e7bf451e78 |
| `ICEBERG-USDT.jsonl.gz` | 39411 | e69183897c36 |
| `ICNT-USDT.jsonl.gz` | 931985 | f9d98be8e5e4 |
| `ICP-USDT.jsonl.gz` | 967132 | 5219300a5e42 |
| `ID-USDT.jsonl.gz` | 886138 | e80772b0c9a8 |
| `IDOL-USDT.jsonl.gz` | 912795 | 675f85257d7e |
| `ILV-USDT.jsonl.gz` | 844328 | 0e8198ab0650 |
| `IMX-USDT.jsonl.gz` | 900578 | b1b8be2ed1cf |
| `IN-USDT.jsonl.gz` | 868966 | da3c05d2174d |
| `INIT-USDT.jsonl.gz` | 982331 | 5476e6f8425a |
| `INJ-USDT.jsonl.gz` | 1009572 | 6da6969e852c |
| `INX-USDT.jsonl.gz` | 898453 | 802a26e584fe |
| `IO-USDT.jsonl.gz` | 815731 | d19f8683a692 |
| `IOST-USDT.jsonl.gz` | 851239 | a888d5fdc9e9 |
| `IOTA-USDT.jsonl.gz` | 917217 | 31e3909f45b8 |
| `IOTX-USDT.jsonl.gz` | 901741 | a024eb3b065e |
| `IRYS-USDT.jsonl.gz` | 920149 | d3717212b932 |
| `JASMY-USDT.jsonl.gz` | 937512 | 3aa88096bcb3 |
| `JCT-USDT.jsonl.gz` | 965627 | b6b38aaeff93 |
| `JOE-USDT.jsonl.gz` | 716896 | d8327aa19910 |
| `JST-USDT.jsonl.gz` | 928377 | b807b92875bd |
| `JTO-USDT.jsonl.gz` | 953778 | 2a6d0c2b32dd |
| `JUP-USDT.jsonl.gz` | 963505 | f0892e7ae903 |
| `KAIA-USDT.jsonl.gz` | 920864 | 202f7d319605 |
| `KAITO-USDT.jsonl.gz` | 926189 | 8cdd19c9b5a2 |
| `KAS-USDT.jsonl.gz` | 936175 | 85aa19fd90f0 |
| `KAT-USDT.jsonl.gz` | 900362 | 538054500b3c |
| `KAVA-USDT.jsonl.gz` | 905968 | 2727a36ace57 |
| `KERNEL-USDT.jsonl.gz` | 866695 | fb2f71d0b769 |
| `KGEN-USDT.jsonl.gz` | 875415 | 5e092bf9e15d |
| `KII-USDT.jsonl.gz` | 819600 | 4dadeb1bc6a1 |
| `KITE-USDT.jsonl.gz` | 929216 | 9cbb1331aee0 |
| `KMNO-USDT.jsonl.gz` | 906945 | ef09343c0040 |
| `KNC-USDT.jsonl.gz` | 819445 | 4732ded68db7 |
| `KOMA-USDT.jsonl.gz` | 896339 | 0cc2380fe5ae |
| `KSM-USDT.jsonl.gz` | 899219 | b421c70703b0 |
| `LA-USDT.jsonl.gz` | 911929 | 889e39ab5d1e |
| `LAB-USDT.jsonl.gz` | 933289 | eb97125cd22e |
| `LAYER-USDT.jsonl.gz` | 886962 | ee53cbd02c15 |
| `LDO-USDT.jsonl.gz` | 953756 | a0f247254d51 |
| `LIGHTER-USDT.jsonl.gz` | 593020 | d7730cdaba75 |
| `LINEA-USDT.jsonl.gz` | 894653 | 98a678c70fb2 |
| `LINK-USDT.jsonl.gz` | 1014557 | 4aa06e23338e |
| `LISTA-USDT.jsonl.gz` | 857985 | a4fba7c2f6b9 |
| `LONGXIA-USDT.jsonl.gz` | 516686 | 191915f739fb |
| `LPT-USDT.jsonl.gz` | 892672 | 3b962ca6c0c4 |
| `LQTY-USDT.jsonl.gz` | 854658 | 62ecd38a5e56 |
| `LSK-USDT.jsonl.gz` | 976377 | f94a385737ee |
| `LTC-USDT.jsonl.gz` | 993929 | a00fd19dea50 |
| `LUMIA-USDT.jsonl.gz` | 881811 | 7021d8c249b1 |
| `LUNA-USDT.jsonl.gz` | 862930 | 6afe4bcf2921 |
| `LUNC-USDT.jsonl.gz` | 922667 | c9888fbd3a4a |
| `M-USDT.jsonl.gz` | 909466 | 65f03da92e31 |
| `MAGIC-USDT.jsonl.gz` | 938458 | e6bf9fc861ca |
| `MAGMA-USDT.jsonl.gz` | 943103 | 1b9a77e22cf2 |
| `MANA-USDT.jsonl.gz` | 936558 | 113ddd12e718 |
| `MANTA-USDT.jsonl.gz` | 859067 | b50a95243213 |
| `MANTRA-USDT.jsonl.gz` | 899129 | 5f49b0743957 |
| `MASK-USDT.jsonl.gz` | 874162 | 8dcb91d58213 |
| `MAV-USDT.jsonl.gz` | 872001 | 0ad60f447296 |
| `MAVIA-USDT.jsonl.gz` | 837713 | 43523cb9fe83 |
| `ME-USDT.jsonl.gz` | 902664 | 8c9fda247dc2 |
| `MEGA-USDT.jsonl.gz` | 929700 | 7a9ca22baf92 |
| `MELANIA-USDT.jsonl.gz` | 905139 | 4b13745690e2 |
| `MEME-USDT.jsonl.gz` | 774903 | 441cb8d66fde |
| `MERL-USDT.jsonl.gz` | 891216 | 8e7479312264 |
| `METEORA-USDT.jsonl.gz` | 526907 | 67cf7395d97b |
| `METIS-USDT.jsonl.gz` | 807748 | 62e69cbb8f1e |
| `MEW-USDT.jsonl.gz` | 908282 | 76e23fb8b94f |
| `MIHAO-USDT.jsonl.gz` | 136402 | 67cdd182c018 |
| `MINA-USDT.jsonl.gz` | 949181 | 34289564cdd4 |
| `MIRANETWORK-USDT.jsonl.gz` | 603982 | 727fe3ef517e |
| `MMT-USDT.jsonl.gz` | 925197 | c95c8e6f4426 |
| `MNT-USDT.jsonl.gz` | 944207 | b24689489e61 |
| `MONAD-USDT.jsonl.gz` | 384119 | 26cbd4aa1354 |
| `MONTRA-USDT.jsonl.gz` | 151659 | f662d2213e86 |
| `MOODENG-USDT.jsonl.gz` | 908873 | eaaa31ca8c0c |
| `MORPHO-USDT.jsonl.gz` | 958458 | 850487786581 |
| `MOVE-USDT.jsonl.gz` | 907813 | bfaaaac30b1f |
| `MTL-USDT.jsonl.gz` | 851081 | c6d4bba811fa |
| `MUBARAK-USDT.jsonl.gz` | 955536 | de23b04c343a |
| `MYX-USDT.jsonl.gz` | 903628 | d4a8390609c8 |
| `NAIWA-USDT.jsonl.gz` | 89752 | 88b466af6781 |
| `NAORIS-USDT.jsonl.gz` | 870466 | 74a2db825e0a |
| `NEAR-USDT.jsonl.gz` | 1056421 | 7d2ec611b9f9 |
| `NEIROCTO-USDT.jsonl.gz` | 551292 | 5ff2a2f48aa8 |
| `NEO-USDT.jsonl.gz` | 881568 | a2f429cbbe88 |
| `NES-USDT.jsonl.gz` | 879062 | 39ca2b99a4b8 |
| `NIGHT-USDT.jsonl.gz` | 968880 | ea854c5ddccc |
| `NIL-USDT.jsonl.gz` | 957807 | 7f7178647123 |
| `NIULAI-USDT.jsonl.gz` | 196000 | 50a38c562202 |
| `NMR-USDT.jsonl.gz` | 926433 | 488ede3872d0 |
| `NOMINA-USDT.jsonl.gz` | 39391 | 0486db1ba2ad |
| `NOT-USDT.jsonl.gz` | 907060 | 6da7c6f22bf0 |
| `NULLMASK-USDT.jsonl.gz` | 355669 | b5884973a056 |
| `NXPC-USDT.jsonl.gz` | 870773 | 0eb31b23a6c1 |
| `O-USDT.jsonl.gz` | 919563 | 8ac714727127 |
| `OFC-USDT.jsonl.gz` | 796715 | cefd74e06e3e |
| `OG-USDT.jsonl.gz` | 861132 | 254c9b9ec76f |
| `OGN-USDT.jsonl.gz` | 865075 | 8446bd5f65f3 |
| `OKB-USDT.jsonl.gz` | 922304 | 8216325c5491 |
| `ON-USDT.jsonl.gz` | 896886 | 35158a8c7cc0 |
| `ONDO-USDT.jsonl.gz` | 995503 | ccd7279c69f6 |
| `ONE-USDT.jsonl.gz` | 991496 | 7a7f8b836935 |
| `ONG-USDT.jsonl.gz` | 872128 | 8c2b48366aef |
| `ONT-USDT.jsonl.gz` | 890831 | 1c182293f5ee |
| `OP-USDT.jsonl.gz` | 995455 | a852704e6842 |
| `OPENEDEN-USDT.jsonl.gz` | 658768 | 6a2e2e7d9a4b |
| `OPENLEDGER-USDT.jsonl.gz` | 313525 | 06b2aee9621a |
| `OPG-USDT.jsonl.gz` | 881680 | 572e9c979406 |
| `OPN-USDT.jsonl.gz` | 907879 | 4ec2441763e9 |
| `ORCA-USDT.jsonl.gz` | 906913 | 9c49744a7e3c |
| `ORDER-USDT.jsonl.gz` | 888739 | 7e3970fb5963 |
| `ORDI-USDT.jsonl.gz` | 930084 | 95c2a97ca6a6 |
| `PARTI-USDT.jsonl.gz` | 895858 | c97c3d7cd749 |
| `PAXG-USDT.jsonl.gz` | 782015 | 933010cec6b6 |
| `PEARL-USDT.jsonl.gz` | 443120 | 3a3610563985 |
| `PENDLE-USDT.jsonl.gz` | 967728 | 04103904d4be |
| `PENGU-USDT.jsonl.gz` | 984105 | d60955c9e199 |
| `PEOPLE-USDT.jsonl.gz` | 925390 | 50ce359b40a5 |
| `PHA-USDT.jsonl.gz` | 922113 | 9afe4e028095 |
| `PHAROS-USDT.jsonl.gz` | 495604 | df4d9cafe4a7 |
| `PI-USDT.jsonl.gz` | 86733 | 2a0f779a4a83 |
| `PIEVERSE-USDT.jsonl.gz` | 900072 | c2956a97a286 |
| `PIPPIN-USDT.jsonl.gz` | 898238 | 5711a63b3c3d |
| `PIXEL-USDT.jsonl.gz` | 894440 | c9e8ba7dd420 |
| `PLAYSOUT-USDT.jsonl.gz` | 423878 | abfb6debf123 |
| `PLUME-USDT.jsonl.gz` | 892716 | fdff0f0fa5e9 |
| `POL-USDT.jsonl.gz` | 961790 | 32ae81aeefee |
| `POLYX-USDT.jsonl.gz` | 880254 | d261a8eaf934 |
| `PONS-USDT.jsonl.gz` | 989690 | 981ca7062a00 |
| `POPCAT-USDT.jsonl.gz` | 909253 | f0eccea72b5e |
| `PORTAL-USDT.jsonl.gz` | 900962 | 00e3f41fb75d |
| `POWER-USDT.jsonl.gz` | 945143 | a01c922f1940 |
| `POWR-USDT.jsonl.gz` | 874316 | 2ff3c25a7bda |
| `PREDICT-USDT.jsonl.gz` | 435538 | d892cc12a477 |
| `PRL-USDT.jsonl.gz` | 881663 | 807e6b676d54 |
| `PROM-USDT.jsonl.gz` | 918034 | 67c48a80468c |
| `PROVE-USDT.jsonl.gz` | 888844 | f52637b1e8e0 |
| `PUMP-USDT.jsonl.gz` | 1017165 | d350b18808d3 |
| `PUNDIX-USDT.jsonl.gz` | 838239 | 35d5ef776e42 |
| `PYTH-USDT.jsonl.gz` | 960515 | cc51816e78f5 |
| `Q-USDT.jsonl.gz` | 963516 | 0afcdafbcbc0 |
| `QNT-USDT.jsonl.gz` | 1029547 | e79ffd248915 |
| `QTUM-USDT.jsonl.gz` | 900945 | 3d17de2789f7 |
| `RARE-USDT.jsonl.gz` | 875548 | d633cea784ed |
| `RATS-USDT.jsonl.gz` | 781220 | 7db4783574f2 |
| `RAVE-USDT.jsonl.gz` | 874668 | 6bc2297277b1 |
| `RAY-USDT.jsonl.gz` | 963197 | 110b1aa93973 |
| `RE-USDT.jsonl.gz` | 906169 | aa228af1ce84 |
| `RECALL-USDT.jsonl.gz` | 840161 | 5d0a3f3e8dda |
| `REDSTONE-USDT.jsonl.gz` | 511908 | 3d35b5c81aab |
| `RENDER-USDT.jsonl.gz` | 942385 | 0b76802d1af7 |
| `RESOLV-USDT.jsonl.gz` | 873928 | 34554c34d8b3 |
| `REZ-USDT.jsonl.gz` | 912218 | 2a1035f74a2b |
| `RIF-USDT.jsonl.gz` | 877490 | df9682ef2aef |
| `RIVER-USDT.jsonl.gz` | 943198 | d2c6b4f98836 |
| `RLC-USDT.jsonl.gz` | 939740 | 0a49fd308c36 |
| `RLS-USDT.jsonl.gz` | 728651 | be45deba7807 |
| `ROBO-USDT.jsonl.gz` | 892756 | 1cbf0f5a1bab |
| `RON-USDT.jsonl.gz` | 778960 | fced4da96cf2 |
| `ROSE-USDT.jsonl.gz` | 907849 | 288422427c9a |
| `RPL-USDT.jsonl.gz` | 851044 | 31cf843c69aa |
| `RSR-USDT.jsonl.gz` | 912033 | 04a0fee0f2e5 |
| `RUNE-USDT.jsonl.gz` | 950997 | 04c8413cc027 |
| `RVN-USDT.jsonl.gz` | 890314 | 41ec7228080c |
| `S-USDT.jsonl.gz` | 949560 | 38c496c7fdd3 |
| `SAFE-USDT.jsonl.gz` | 881614 | f91fb84b37ad |
| `SAGA-USDT.jsonl.gz` | 923546 | eb14332aad8c |
| `SAHARA-USDT.jsonl.gz` | 885431 | 0202efb54d5c |
| `SAND-USDT.jsonl.gz` | 971275 | 9b644794f23f |
| `SANTOS-USDT.jsonl.gz` | 784727 | b9191fe6b7d3 |
| `SAPIEN-USDT.jsonl.gz` | 885200 | 36abd31b6614 |
| `SEI-USDT.jsonl.gz` | 970536 | c40fa4bd1c8d |
| `SENT-USDT.jsonl.gz` | 917665 | 4faabe75d971 |
| `SFP-USDT.jsonl.gz` | 782849 | 14a56621e82a |
| `SHELL-USDT.jsonl.gz` | 770919 | 50eec6d82a32 |
| `SIGN-USDT.jsonl.gz` | 785694 | 2810f78b40b0 |
| `SIREN-USDT.jsonl.gz` | 896671 | c46efe3da56e |
| `SKL-USDT.jsonl.gz` | 897633 | ffe5760e3cb8 |
| `SKR-USDT.jsonl.gz` | 910919 | 6819db7f07bd |
| `SKY-USDT.jsonl.gz` | 943316 | f2ca73a3618f |
| `SKYAI-USDT.jsonl.gz` | 899723 | 33d06414c774 |
| `SLP-USDT.jsonl.gz` | 862420 | 8d0383bcf9a5 |
| `SLX-USDT.jsonl.gz` | 892236 | abc5442a5b51 |
| `SNX-USDT.jsonl.gz` | 902521 | 6b9b84ddb7f9 |
| `SOLV-USDT.jsonl.gz` | 807692 | ca1031ee3947 |
| `SOMI-USDT.jsonl.gz` | 847308 | ee64105e17e0 |
| `SOON-USDT.jsonl.gz` | 935234 | 95ba60a8f3cc |
| `SOPH-USDT.jsonl.gz` | 921077 | dc0d56cd9b0a |
| `SPACECOIN-USDT.jsonl.gz` | 621683 | df804df42161 |
| `SPK-USDT.jsonl.gz` | 900380 | 798f3a7707af |
| `SPORTFUN-USDT.jsonl.gz` | 492792 | c0933861ce6f |
| `SPX-USDT.jsonl.gz` | 931013 | 9338e59f5368 |
| `SQD-USDT.jsonl.gz` | 818794 | 33138b4df5bd |
| `SSV-USDT.jsonl.gz` | 895202 | 0d4c68fd2887 |
| `STABLE-USDT.jsonl.gz` | 894839 | 5a0d23acbf87 |
| `STAR-USDT.jsonl.gz` | 760887 | 85f48f910adc |
| `STBL-USDT.jsonl.gz` | 850660 | db7bd2e0138a |
| `STEEM-USDT.jsonl.gz` | 889650 | dfd3c1dd1676 |
| `STO-USDT.jsonl.gz` | 858184 | 18f6f783ccd8 |
| `STONK-USDT.jsonl.gz` | 892597 | 54458efa0df6 |
| `STRK-USDT.jsonl.gz` | 1021121 | 460528e1ab62 |
| `STRN-USDT.jsonl.gz` | 188318 | fc0de4684aca |
| `STX-USDT.jsonl.gz` | 954678 | fc99046c3843 |
| `SUI-USDT.jsonl.gz` | 1036613 | d18f8598dcd3 |
| `SUN-USDT.jsonl.gz` | 865912 | bc0cfdfba9fd |
| `SUPER-USDT.jsonl.gz` | 929585 | c6bc41a7b1ce |
| `SUSHI-USDT.jsonl.gz` | 909127 | e3f064634bbd |
| `SWARMS-USDT.jsonl.gz` | 886720 | a87636bed0a4 |
| `SXT-USDT.jsonl.gz` | 903021 | a1bed2d55307 |
| `SYN-USDT.jsonl.gz` | 936786 | 69129e0f3943 |
| `SYRUP-USDT.jsonl.gz` | 938486 | 5e7b22a2357d |
| `TA-USDT.jsonl.gz` | 877956 | 9ad00a4d21ba |
| `TAC-USDT.jsonl.gz` | 810466 | e32573bb61f6 |
| `TAG-USDT.jsonl.gz` | 893631 | 7a8fe0b431e0 |
| `TAIKO-USDT.jsonl.gz` | 863946 | 11725f68bb10 |
| `TAKE-USDT.jsonl.gz` | 891710 | 4f90eba6a788 |
| `TAO-USDT.jsonl.gz` | 1021761 | ba2c2521a716 |
| `THE-USDT.jsonl.gz` | 886122 | df38b9397f35 |
| `THETA-USDT.jsonl.gz` | 902029 | 300c878eb5f3 |
| `TIA-USDT.jsonl.gz` | 988853 | b24057dfd932 |
| `TLM-USDT.jsonl.gz` | 872914 | 58f3e4cec6b0 |
| `TNSR-USDT.jsonl.gz` | 879463 | d253284b6097 |
| `TOSHI-USDT.jsonl.gz` | 822001 | 8c009526004a |
| `TOWNS-USDT.jsonl.gz` | 839037 | 69c6204cbf53 |
| `TRADOOR-USDT.jsonl.gz` | 886456 | ed42c639a481 |
| `TRB-USDT.jsonl.gz` | 937003 | 5cba355079be |
| `TREE-USDT.jsonl.gz` | 853677 | c471396fe1df |
| `TRIA-USDT.jsonl.gz` | 910318 | c63c44f5c4af |
| `TRUMPSOL-USDT.jsonl.gz` | 379572 | 99606a4b64d7 |
| `TRUST-USDT.jsonl.gz` | 819551 | f3053a69ea70 |
| `TRUTH-USDT.jsonl.gz` | 791402 | 9b9a39a3cce8 |
| `TRX-USDT.jsonl.gz` | 989011 | 194ac7a70881 |
| `TST-USDT.jsonl.gz` | 828531 | 68064a7e40fa |
| `TURBO-USDT.jsonl.gz` | 909973 | bb8b88138bba |
| `TURTLE-USDT.jsonl.gz` | 819562 | 0684a65393d4 |
| `TUT-USDT.jsonl.gz` | 851579 | a24889ab0b34 |
| `TWO-USDT.jsonl.gz` | 81852 | 055db15ffeb9 |
| `TWT-USDT.jsonl.gz` | 851394 | 593104c0c243 |
| `UAI-USDT.jsonl.gz` | 925837 | 97e1b05641c4 |
| `UB-USDT.jsonl.gz` | 878898 | eca52bea7812 |
| `UMA-USDT.jsonl.gz` | 869121 | 2bcdb566e6c2 |
| `UNI-USDT.jsonl.gz` | 1017034 | 94af446bc224 |
| `US-USDT.jsonl.gz` | 938532 | 32e6587ff9d8 |
| `USELESS-USDT.jsonl.gz` | 991746 | 043d197a1a78 |
| `USUAL-USDT.jsonl.gz` | 907338 | e47f0e17c4d7 |
| `VANA-USDT.jsonl.gz` | 907148 | 77ffaf8adc85 |
| `VELVET-USDT.jsonl.gz` | 926852 | 0035e89c8e7c |
| `VET-USDT.jsonl.gz` | 933223 | 480453510d16 |
| `VIRTUAL-USDT.jsonl.gz` | 958670 | 5c7b002752f2 |
| `VRAX-USDT.jsonl.gz` | 327386 | 6a1a08c21ece |
| `VTHO-USDT.jsonl.gz` | 889493 | af63f20e6d6f |
| `VVV-USDT.jsonl.gz` | 994695 | 58ba027d42cb |
| `W-USDT.jsonl.gz` | 968917 | 44036a146ec7 |
| `WAL-USDT.jsonl.gz` | 912511 | a95c2523c4cc |
| `WAVES-USDT.jsonl.gz` | 823449 | f34c1d04bf1b |
| `WAXP-USDT.jsonl.gz` | 846333 | 6419cf6fb2d1 |
| `WCT-USDT.jsonl.gz` | 883533 | 37f34a794eab |
| `WET-USDT.jsonl.gz` | 890665 | a2ca90c13472 |
| `WIF-USDT.jsonl.gz` | 950871 | 96833dd1e8b4 |
| `WLD-USDT.jsonl.gz` | 1032050 | 2fa45c7267ff |
| `WLFI-USDT.jsonl.gz` | 962474 | 352cd996db4f |
| `WOO-USDT.jsonl.gz` | 873613 | 85216cfb598a |
| `WOTAMALAILE-USDT.jsonl.gz` | 351558 | 6cbd733c121a |
| `XAI-USDT.jsonl.gz` | 809154 | 9e5a10d9c0a9 |
| `XAN-USDT.jsonl.gz` | 908799 | 8388f00f71ed |
| `XAUT-USDT.jsonl.gz` | 809440 | a5af38564266 |
| `XCN-USDT.jsonl.gz` | 883851 | b13b83de70a6 |
| `XDP-USDT.jsonl.gz` | 782764 | 525c388a82ee |
| `XLM-USDT.jsonl.gz` | 1004221 | 5fb19512abd4 |
| `XMR-USDT.jsonl.gz` | 1021065 | 5acca24baf7c |
| `XNY-USDT.jsonl.gz` | 856246 | 47b4d6ab4210 |
| `XPIN-USDT.jsonl.gz` | 875323 | 16aa073872d8 |
| `XPL-USDT.jsonl.gz` | 992949 | 3cb9bd86d08a |
| `XRP-USDT.jsonl.gz` | 1069376 | 1967928c68d5 |
| `XTEN-USDT.jsonl.gz` | 382524 | f1deb90854b7 |
| `XTZ-USDT.jsonl.gz` | 916629 | 6d3662a319ea |
| `XVG-USDT.jsonl.gz` | 850829 | 16e260e07b16 |
| `YB-USDT.jsonl.gz` | 867405 | f04f929da83c |
| `YFI-USDT.jsonl.gz` | 897591 | 6588d2522e93 |
| `YGG-USDT.jsonl.gz` | 874842 | 862c2468bbfb |
| `ZAMA-USDT.jsonl.gz` | 952422 | 556293a6c542 |
| `ZBT-USDT.jsonl.gz` | 806729 | b3482a81ac57 |
| `ZEC-USDT.jsonl.gz` | 1137598 | 23a8d859c7c6 |
| `ZEN-USDT.jsonl.gz` | 937392 | 95ede5ed0402 |
| `ZEREBRO-USDT.jsonl.gz` | 920198 | eb95dd8ff361 |
| `ZEST-USDT.jsonl.gz` | 903611 | d0c9d158f8f1 |
| `ZETA-USDT.jsonl.gz` | 909530 | 6e6e9c916e0e |
| `ZIL-USDT.jsonl.gz` | 912067 | 3cb85725087c |
| `ZK-USDT.jsonl.gz` | 960908 | f59a99874f03 |
| `ZKC-USDT.jsonl.gz` | 894832 | 830c7d410aa5 |
| `ZKP-USDT.jsonl.gz` | 862569 | c960e9be0253 |
| `ZORA-USDT.jsonl.gz` | 906936 | 6ce7dede9f33 |
| `ZRO-USDT.jsonl.gz` | 1010702 | 246370d0119b |
| `ZRX-USDT.jsonl.gz` | 870021 | 77dc8d1047c3 |

## CoinGecko daily samples

| Symbol | CoinGecko ID | Date UTC | Sample UTC | Market cap USD | Price USD | Status |
| --- | --- | --- | --- | ---: | ---: | --- |
| 0G-USDT | zero-gravity | 2026-09-18 | 2026-09-18T00:00:00.000Z | 44,039,423.94 | 0.21 | ok |
| 0G-USDT | zero-gravity | 2026-10-18 | 2026-10-18T00:00:00.000Z | 142,438,018.21 | 0.24 | ok |
| 0G-USDT | zero-gravity | 2026-11-18 | 2026-11-18T00:00:00.000Z | 80,909,410.7 | 0.13 | ok |
| 0G-USDT | zero-gravity | 2026-12-18 | 2026-12-18T00:00:00.000Z | 45,180,168.4 | 0.07 | ok |
| 1000000BABYDOGE-USDT | нет данных | 2026-09-18 | нет данных | нет данных | нет данных | нет данных |
| 1000000BABYDOGE-USDT | нет данных | 2026-10-18 | нет данных | нет данных | нет данных | нет данных |
| 1000000BABYDOGE-USDT | нет данных | 2026-11-18 | нет данных | нет данных | нет данных | нет данных |
| 1000000BABYDOGE-USDT | нет данных | 2026-12-18 | нет данных | нет данных | нет данных | нет данных |
| 1000000MOG-USDT | mog-coin | 2026-09-18 | 2026-09-18T00:00:00.000Z | 38,672,375.07 | 0 | ok |
| 1000000MOG-USDT | mog-coin | 2026-10-18 | 2026-10-18T00:00:00.000Z | 39,667,791.3 | 0 | ok |
| 1000000MOG-USDT | mog-coin | 2026-11-18 | 2026-11-18T00:00:00.000Z | 31,642,114.45 | 0 | ok |
| 1000000MOG-USDT | mog-coin | 2026-12-18 | 2026-12-18T00:00:00.000Z | 21,753,747.49 | 0 | ok |
| 10000NEX-USDT | нет данных | 2026-09-18 | нет данных | нет данных | нет данных | нет данных |
| 10000NEX-USDT | нет данных | 2026-10-18 | нет данных | нет данных | нет данных | нет данных |
| 10000NEX-USDT | нет данных | 2026-11-18 | нет данных | нет данных | нет данных | нет данных |
| 10000NEX-USDT | нет данных | 2026-12-18 | нет данных | нет данных | нет данных | нет данных |
| 10000SATS-USDT | нет данных | 2026-09-18 | нет данных | нет данных | нет данных | нет данных |
| 10000SATS-USDT | нет данных | 2026-10-18 | нет данных | нет данных | нет данных | нет данных |
| 10000SATS-USDT | нет данных | 2026-11-18 | нет данных | нет данных | нет данных | нет данных |
| 10000SATS-USDT | нет данных | 2026-12-18 | нет данных | нет данных | нет данных | нет данных |
| 1000BONK-USDT | bonk | 2026-09-18 | 2026-09-18T00:00:00.000Z | 240,360,832.58 | 0 | ok |
| 1000BONK-USDT | bonk | 2026-10-18 | 2026-10-18T00:00:00.000Z | 261,524,230.38 | 0 | ok |
| 1000BONK-USDT | bonk | 2026-11-18 | 2026-11-18T00:00:00.000Z | 211,441,043.7 | 0 | ok |
| 1000BONK-USDT | bonk | 2026-12-18 | 2026-12-18T00:00:00.000Z | 168,210,204.85 | 0 | ok |
| 1000CAT-USDT | 1000cat | 2026-09-18 | 2026-09-18T00:00:00.000Z | 0 | 0 | ok |
| 1000CAT-USDT | 1000cat | 2026-10-18 | 2026-10-18T00:00:00.000Z | 0 | 0 | ok |
| 1000CAT-USDT | 1000cat | 2026-11-18 | 2026-11-18T00:00:00.000Z | 0 | 0 | ok |
| 1000CAT-USDT | 1000cat | 2026-12-18 | 2026-12-18T00:00:00.000Z | 0 | 0 | ok |
| 1000CHEEMS-USDT | 1000chems | 2026-09-18 | 2026-09-18T00:00:00.000Z | 0 | 0 | ok |
| 1000CHEEMS-USDT | 1000chems | 2026-10-18 | 2026-10-18T00:00:00.000Z | 0 | 0 | ok |
| 1000CHEEMS-USDT | 1000chems | 2026-11-18 | 2026-11-18T00:00:00.000Z | 0 | 0 | ok |
| 1000CHEEMS-USDT | 1000chems | 2026-12-18 | 2026-12-18T00:00:00.000Z | 0 | 0 | ok |
| 1000PEPE-USDT | pepe | 2026-09-18 | 2026-09-18T00:00:00.000Z | 1,518,675,302.46 | 0 | ok |
| 1000PEPE-USDT | pepe | 2026-10-18 | 2026-10-18T00:00:00.000Z | 1,628,245,310.32 | 0 | ok |
| 1000PEPE-USDT | pepe | 2026-11-18 | 2026-11-18T00:00:00.000Z | 1,608,662,339.92 | 0 | ok |
| 1000PEPE-USDT | pepe | 2026-12-18 | 2026-12-18T00:00:00.000Z | 1,577,390,309.35 | 0 | ok |
| 1000SHIB-USDT | shiba-inu | 2026-09-18 | 2026-09-18T00:00:00.000Z | 3,035,184,697.15 | 0 | ok |
| 1000SHIB-USDT | shiba-inu | 2026-10-18 | 2026-10-18T00:00:00.000Z | 2,934,972,681.51 | 0 | ok |
| 1000SHIB-USDT | shiba-inu | 2026-11-18 | 2026-11-18T00:00:00.000Z | 2,289,784,099.39 | 0 | ok |
| 1000SHIB-USDT | shiba-inu | 2026-12-18 | 2026-12-18T00:00:00.000Z | 1,874,967,448.97 | 0 | ok |
| 1000XEC-USDT | ecash | 2026-09-18 | 2026-09-18T00:00:00.000Z | 147,964,015.1 | 0 | ok |
| 1000XEC-USDT | ecash | 2026-10-18 | 2026-10-18T00:00:00.000Z | 130,417,349.63 | 0 | ok |
| 1000XEC-USDT | ecash | 2026-11-18 | 2026-11-18T00:00:00.000Z | 107,987,443.39 | 0 | ok |
| 1000XEC-USDT | ecash | 2026-12-18 | 2026-12-18T00:00:00.000Z | 89,897,201.24 | 0 | ok |
| 1INCH-USDT | 1inch | 2026-09-18 | 2026-09-18T00:00:00.000Z | 127,804,534.03 | 0.09 | ok |
| 1INCH-USDT | 1inch | 2026-10-18 | 2026-10-18T00:00:00.000Z | 129,510,213.05 | 0.09 | ok |
| 1INCH-USDT | 1inch | 2026-11-18 | 2026-11-18T00:00:00.000Z | 96,608,059.41 | 0.07 | ok |
| 1INCH-USDT | 1inch | 2026-12-18 | 2026-12-18T00:00:00.000Z | 68,300,706.88 | 0.05 | ok |
| 2Z-USDT | doublezero | 2026-09-18 | 2026-09-18T00:00:00.000Z | 164,253,063.8 | 0.05 | ok |
| 2Z-USDT | doublezero | 2026-10-18 | 2026-10-18T00:00:00.000Z | 163,950,754.3 | 0.03 | ok |
| 2Z-USDT | doublezero | 2026-11-18 | 2026-11-18T00:00:00.000Z | 90,053,435.78 | 0.02 | ok |
| 2Z-USDT | doublezero | 2026-12-18 | 2026-12-18T00:00:00.000Z | 71,841,011.42 | 0.01 | ok |
| 4-USDT | 4-2 | 2026-09-18 | 2026-09-18T00:00:00.000Z | 22,024,526.35 | 0.02 | ok |
| 4-USDT | 4-2 | 2026-10-18 | 2026-10-18T00:00:00.000Z | 12,447,141.64 | 0.01 | ok |
| 4-USDT | 4-2 | 2026-11-18 | 2026-11-18T00:00:00.000Z | 8,931,481.58 | 0.01 | ok |
| 4-USDT | 4-2 | 2026-12-18 | 2026-12-18T00:00:00.000Z | 6,942,992.46 | 0.01 | ok |
| A-USDT | vaulta | 2026-09-18 | 2026-09-18T00:00:00.000Z | 131,584,670.56 | 0.08 | ok |
| A-USDT | vaulta | 2026-10-18 | 2026-10-18T00:00:00.000Z | 186,940,180.69 | 0.11 | ok |
| A-USDT | vaulta | 2026-11-18 | 2026-11-18T00:00:00.000Z | 116,749,379.53 | 0.07 | ok |
| A-USDT | vaulta | 2026-12-18 | 2026-12-18T00:00:00.000Z | 99,159,974.65 | 0.06 | ok |
| AAVE-USDT | aave | 2026-09-18 | 2026-09-18T00:00:00.000Z | 1,983,128,252.54 | 128.54 | ok |
| AAVE-USDT | aave | 2026-10-18 | 2026-10-18T00:00:00.000Z | 2,341,652,619.89 | 151.7 | ok |
| AAVE-USDT | aave | 2026-11-18 | 2026-11-18T00:00:00.000Z | 1,738,084,273.82 | 112.56 | ok |
| AAVE-USDT | aave | 2026-12-18 | 2026-12-18T00:00:00.000Z | 1,414,363,016.43 | 91.56 | ok |
| ACE-USDT | endurance | 2026-09-18 | 2026-09-18T00:00:00.000Z | 16,882,080.07 | 0.15 | ok |
| ACE-USDT | endurance | 2026-10-18 | 2026-10-18T00:00:00.000Z | 18,137,092.63 | 0.16 | ok |
| ACE-USDT | endurance | 2026-11-18 | 2026-11-18T00:00:00.000Z | 11,140,266.08 | 0.1 | ok |
| ACE-USDT | endurance | 2026-12-18 | 2026-12-18T00:00:00.000Z | 8,097,403.48 | 0.07 | ok |
| ACH-USDT | alchemy-pay | 2026-09-18 | 2026-09-18T00:00:00.000Z | 0 | 0.01 | ok |
| ACH-USDT | alchemy-pay | 2026-10-18 | 2026-10-18T00:00:00.000Z | 0 | 0.01 | ok |
| ACH-USDT | alchemy-pay | 2026-11-18 | 2026-11-18T00:00:00.000Z | 0 | 0 | ok |
| ACH-USDT | alchemy-pay | 2026-12-18 | 2026-12-18T00:00:00.000Z | 0 | 0 | ok |
| ACT-USDT | act-i-the-ai-prophecy | 2026-09-18 | 2026-09-18T00:00:00.000Z | 9,131,526.74 | 0.01 | ok |
| ACT-USDT | act-i-the-ai-prophecy | 2026-10-18 | 2026-10-18T00:00:00.000Z | 8,615,860.47 | 0.01 | ok |
| ACT-USDT | act-i-the-ai-prophecy | 2026-11-18 | 2026-11-18T00:00:00.000Z | 8,481,821.77 | 0.01 | ok |
| ACT-USDT | act-i-the-ai-prophecy | 2026-12-18 | 2026-12-18T00:00:00.000Z | 7,412,864 | 0.01 | ok |
| ACU-USDT | acurast | 2026-09-18 | 2026-09-18T00:00:00.000Z | 44,024,036.15 | 0.11 | ok |
| ACU-USDT | acurast | 2026-10-18 | 2026-10-18T00:00:00.000Z | 42,104,039.52 | 0.1 | ok |
| ACU-USDT | acurast | 2026-11-18 | 2026-11-18T00:00:00.000Z | 53,696,306.86 | 0.12 | ok |
| ACU-USDT | acurast | 2026-12-18 | 2026-12-18T00:00:00.000Z | 40,226,154.96 | 0.08 | ok |
| ADA-USDT | cardano | 2026-09-18 | 2026-09-18T00:00:00.000Z | 7,598,583,905.75 | 0.2 | ok |
| ADA-USDT | cardano | 2026-10-18 | 2026-10-18T00:00:00.000Z | 8,237,887,950.73 | 0.22 | ok |
| ADA-USDT | cardano | 2026-11-18 | 2026-11-18T00:00:00.000Z | 5,833,359,587.37 | 0.16 | ok |
| ADA-USDT | cardano | 2026-12-18 | 2026-12-18T00:00:00.000Z | 4,775,714,815.29 | 0.13 | ok |
| AEONBSC-USDT | нет данных | 2026-09-18 | нет данных | нет данных | нет данных | нет данных |
| AEONBSC-USDT | нет данных | 2026-10-18 | нет данных | нет данных | нет данных | нет данных |
| AEONBSC-USDT | нет данных | 2026-11-18 | нет данных | нет данных | нет данных | нет данных |
| AEONBSC-USDT | нет данных | 2026-12-18 | нет данных | нет данных | нет данных | нет данных |
| AERO-USDT | aero | 2026-09-18 | нет данных | нет данных | нет данных | нет данных |
| AERO-USDT | aero | 2026-10-18 | нет данных | нет данных | нет данных | нет данных |
| AERO-USDT | aero | 2026-11-18 | 2026-11-18T00:00:00.000Z | 325,177,836.21 | 0.45 | ok |
| AERO-USDT | aero | 2026-12-18 | 2026-12-18T00:00:00.000Z | 279,537,520.91 | 0.35 | ok |
| AEVO-USDT | aevo-exchange | 2026-09-18 | 2026-09-18T00:00:00.000Z | 20,344,446.9 | 0.02 | ok |
| AEVO-USDT | aevo-exchange | 2026-10-18 | 2026-10-18T00:00:00.000Z | 21,358,857.35 | 0.02 | ok |
| AEVO-USDT | aevo-exchange | 2026-11-18 | 2026-11-18T00:00:00.000Z | 16,624,082.65 | 0.02 | ok |
| AEVO-USDT | aevo-exchange | 2026-12-18 | 2026-12-18T00:00:00.000Z | 13,171,159.75 | 0.01 | ok |
| AGENC-USDT | agenc | 2026-09-18 | 2026-09-18T00:00:00.000Z | 495,598.12 | 0 | ok |
| AGENC-USDT | agenc | 2026-10-18 | 2026-10-18T00:00:00.000Z | 566,623.81 | 0 | ok |
| AGENC-USDT | agenc | 2026-11-18 | 2026-11-18T00:00:00.000Z | 945,700.85 | 0 | ok |
| AGENC-USDT | agenc | 2026-12-18 | 2026-12-18T00:00:00.000Z | 2,850,397.5 | 0 | ok |
| AGLD-USDT | adventure-gold | 2026-09-18 | 2026-09-18T00:00:00.000Z | 16,235,087.16 | 0.17 | ok |
| AGLD-USDT | adventure-gold | 2026-10-18 | 2026-10-18T00:00:00.000Z | 16,156,755.01 | 0.17 | ok |
| AGLD-USDT | adventure-gold | 2026-11-18 | 2026-11-18T00:00:00.000Z | 12,929,885.53 | 0.14 | ok |
| AGLD-USDT | adventure-gold | 2026-12-18 | 2026-12-18T00:00:00.000Z | 9,291,511.36 | 0.1 | ok |
| AGT-USDT | alaya-ai | 2026-09-18 | 2026-09-18T00:00:00.000Z | 0 | 0.02 | ok |
| AGT-USDT | alaya-ai | 2026-10-18 | 2026-10-18T00:00:00.000Z | 0 | 0.08 | ok |
| AGT-USDT | alaya-ai | 2026-11-18 | 2026-11-18T00:00:00.000Z | 0 | 0.03 | ok |
| AGT-USDT | alaya-ai | 2026-12-18 | 2026-12-18T00:00:00.000Z | 0 | 0.03 | ok |
| AIA-USDT | aia | 2026-09-18 | 2026-09-18T00:00:00.000Z | 6,501,640.56 | 0.07 | ok |
| AIA-USDT | aia | 2026-10-18 | 2026-10-18T00:00:00.000Z | 7,877,060.67 | 0.08 | ok |
| AIA-USDT | aia | 2026-11-18 | 2026-11-18T00:00:00.000Z | 6,907,196.36 | 0.07 | ok |
| AIA-USDT | aia | 2026-12-18 | 2026-12-18T00:00:00.000Z | 3,633,318.52 | 0.04 | ok |
| AIN-USDT | infinity-ground | 2026-09-18 | 2026-09-18T00:00:00.000Z | 4,127,624.33 | 0.02 | ok |
| AIN-USDT | infinity-ground | 2026-10-18 | 2026-10-18T00:00:00.000Z | 7,358,545.26 | 0.04 | ok |
| AIN-USDT | infinity-ground | 2026-11-18 | 2026-11-18T00:00:00.000Z | 20,301,344.06 | 0.11 | ok |
| AIN-USDT | infinity-ground | 2026-12-18 | 2026-12-18T00:00:00.000Z | 11,347,832.97 | 0.06 | ok |
| AIO-USDT | olaxbt | 2026-09-18 | 2026-09-18T00:00:00.000Z | 8,450,642.3 | 0.04 | ok |
| AIO-USDT | olaxbt | 2026-10-18 | 2026-10-18T00:00:00.000Z | 7,211,964.92 | 0.03 | ok |
| AIO-USDT | olaxbt | 2026-11-18 | 2026-11-18T00:00:00.000Z | 7,912,515.54 | 0.03 | ok |
| AIO-USDT | olaxbt | 2026-12-18 | 2026-12-18T00:00:00.000Z | 4,769,990.5 | 0.02 | ok |
| AIOT-USDT | okzoo | 2026-09-18 | 2026-09-18T00:00:00.000Z | 25,497,391.09 | 0.05 | ok |
| AIOT-USDT | okzoo | 2026-10-18 | 2026-10-18T00:00:00.000Z | 27,868,027.29 | 0.05 | ok |
| AIOT-USDT | okzoo | 2026-11-18 | 2026-11-18T00:00:00.000Z | 42,945,807.32 | 0.08 | ok |
| AIOT-USDT | okzoo | 2026-12-18 | 2026-12-18T00:00:00.000Z | 37,649,154.83 | 0.07 | ok |
| AIXBT-USDT | aixbt | 2026-09-18 | 2026-09-18T00:00:00.000Z | 19,688,745.87 | 0.02 | ok |
| AIXBT-USDT | aixbt | 2026-10-18 | 2026-10-18T00:00:00.000Z | 18,675,818.37 | 0.02 | ok |
| AIXBT-USDT | aixbt | 2026-11-18 | 2026-11-18T00:00:00.000Z | 13,284,625.88 | 0.01 | ok |
| AIXBT-USDT | aixbt | 2026-12-18 | 2026-12-18T00:00:00.000Z | 10,566,965.04 | 0.01 | ok |
| AKE-USDT | akedo | 2026-09-18 | 2026-09-18T00:00:00.000Z | 484,333,448.34 | 0.02 | ok |
| AKE-USDT | akedo | 2026-10-18 | 2026-10-18T00:00:00.000Z | 694,229,642.99 | 0.03 | ok |
| AKE-USDT | akedo | 2026-11-18 | 2026-11-18T00:00:00.000Z | 228,399,264.2 | 0.01 | ok |
| AKE-USDT | akedo | 2026-12-18 | 2026-12-18T00:00:00.000Z | 13,120,974.81 | 0 | ok |
| AKT-USDT | akash-network | 2026-09-18 | 2026-09-18T00:00:00.000Z | 155,277,740.61 | 0.52 | ok |
| AKT-USDT | akash-network | 2026-10-18 | 2026-10-18T00:00:00.000Z | 206,528,704.55 | 0.69 | ok |
| AKT-USDT | akash-network | 2026-11-18 | 2026-11-18T00:00:00.000Z | 153,367,816.67 | 0.51 | ok |
| AKT-USDT | akash-network | 2026-12-18 | 2026-12-18T00:00:00.000Z | 112,804,363.69 | 0.37 | ok |
| ALCH-USDT | alchemist-ai | 2026-09-18 | 2026-09-18T00:00:00.000Z | 34,415,718.73 | 0.03 | ok |
| ALCH-USDT | alchemist-ai | 2026-10-18 | 2026-10-18T00:00:00.000Z | 36,238,122.23 | 0.04 | ok |
| ALCH-USDT | alchemist-ai | 2026-11-18 | 2026-11-18T00:00:00.000Z | 30,159,514.62 | 0.03 | ok |
| ALCH-USDT | alchemist-ai | 2026-12-18 | 2026-12-18T00:00:00.000Z | 19,981,227.34 | 0.02 | ok |
| ALGO-USDT | algorand | 2026-09-18 | 2026-09-18T00:00:00.000Z | 817,066,188.82 | 0.09 | ok |
| ALGO-USDT | algorand | 2026-10-18 | 2026-10-18T00:00:00.000Z | 1,014,616,951.73 | 0.11 | ok |
| ALGO-USDT | algorand | 2026-11-18 | 2026-11-18T00:00:00.000Z | 728,018,205.24 | 0.08 | ok |
| ALGO-USDT | algorand | 2026-12-18 | 2026-12-18T00:00:00.000Z | 928,551,328.06 | 0.1 | ok |
| ALICE-USDT | my-neighbor-alice | 2026-09-18 | 2026-09-18T00:00:00.000Z | 13,035,915.4 | 0.13 | ok |
| ALICE-USDT | my-neighbor-alice | 2026-10-18 | 2026-10-18T00:00:00.000Z | 14,595,313.07 | 0.15 | ok |
| ALICE-USDT | my-neighbor-alice | 2026-11-18 | 2026-11-18T00:00:00.000Z | 10,695,909.09 | 0.11 | ok |
| ALICE-USDT | my-neighbor-alice | 2026-12-18 | 2026-12-18T00:00:00.000Z | 8,037,031.16 | 0.08 | ok |
| ALLO-USDT | allora | 2026-09-18 | 2026-09-18T00:00:00.000Z | 50,708,776.28 | 0.2 | ok |
| ALLO-USDT | allora | 2026-10-18 | 2026-10-18T00:00:00.000Z | 55,027,400.17 | 0.22 | ok |
| ALLO-USDT | allora | 2026-11-18 | 2026-11-18T00:00:00.000Z | 61,077,931.86 | 0.15 | ok |
| ALLO-USDT | allora | 2026-12-18 | 2026-12-18T00:00:00.000Z | 39,742,208.86 | 0.15 | ok |
| ALM-USDT | asian-lives-matter | 2026-09-18 | нет данных | нет данных | нет данных | нет данных |
| ALM-USDT | asian-lives-matter | 2026-10-18 | нет данных | нет данных | нет данных | нет данных |
| ALM-USDT | asian-lives-matter | 2026-11-18 | нет данных | нет данных | нет данных | нет данных |
| ALM-USDT | asian-lives-matter | 2026-12-18 | 2026-12-18T00:00:00.000Z | 253,177.02 | 0 | ok |
| ALPINE-USDT | alpine-f1-team-fan-token | 2026-09-18 | 2026-09-18T00:00:00.000Z | 3,687,551.83 | 0.32 | ok |
| ALPINE-USDT | alpine-f1-team-fan-token | 2026-10-18 | 2026-10-18T00:00:00.000Z | 3,694,649.39 | 0.33 | ok |
| ALPINE-USDT | alpine-f1-team-fan-token | 2026-11-18 | 2026-11-18T00:00:00.000Z | 3,030,516.7 | 0.27 | ok |
| ALPINE-USDT | alpine-f1-team-fan-token | 2026-12-18 | 2026-12-18T00:00:00.000Z | 2,345,036.16 | 0.21 | ok |
| ALT-USDT | altlayer | 2026-09-18 | 2026-09-18T00:00:00.000Z | 46,910,306.4 | 0.01 | ok |
| ALT-USDT | altlayer | 2026-10-18 | 2026-10-18T00:00:00.000Z | 63,632,743.52 | 0.01 | ok |
| ALT-USDT | altlayer | 2026-11-18 | 2026-11-18T00:00:00.000Z | 35,493,561.9 | 0 | ok |
| ALT-USDT | altlayer | 2026-12-18 | 2026-12-18T00:00:00.000Z | 28,547,082.48 | 0 | ok |
| ANIME-USDT | anime | 2026-09-18 | 2026-09-18T00:00:00.000Z | 15,752,898.73 | 0 | ok |
| ANIME-USDT | anime | 2026-10-18 | 2026-10-18T00:00:00.000Z | 15,362,204.26 | 0 | ok |
| ANIME-USDT | anime | 2026-11-18 | 2026-11-18T00:00:00.000Z | 11,857,161.62 | 0 | ok |
| ANIME-USDT | anime | 2026-12-18 | 2026-12-18T00:00:00.000Z | 10,749,458.92 | 0 | ok |
| ANKR-USDT | ankr | 2026-09-18 | 2026-09-18T00:00:00.000Z | 45,107,352.43 | 0 | ok |
| ANKR-USDT | ankr | 2026-10-18 | 2026-10-18T00:00:00.000Z | 42,008,082.28 | 0 | ok |
| ANKR-USDT | ankr | 2026-11-18 | 2026-11-18T00:00:00.000Z | 33,122,726.82 | 0 | ok |
| ANKR-USDT | ankr | 2026-12-18 | 2026-12-18T00:00:00.000Z | 25,288,405.76 | 0 | ok |
| APEX-USDT | apex-token-2 | 2026-09-18 | 2026-09-18T00:00:00.000Z | 35,372,508.05 | 0.23 | ok |
| APEX-USDT | apex-token-2 | 2026-10-18 | 2026-10-18T00:00:00.000Z | 37,921,391.27 | 0.24 | ok |
| APEX-USDT | apex-token-2 | 2026-11-18 | 2026-11-18T00:00:00.000Z | 21,240,591.41 | 0.13 | ok |
| APEX-USDT | apex-token-2 | 2026-12-18 | 2026-12-18T00:00:00.000Z | 18,929,294.12 | 0.12 | ok |
| API3-USDT | api3 | 2026-09-18 | 2026-09-18T00:00:00.000Z | 34,058,856.95 | 0.23 | ok |
| API3-USDT | api3 | 2026-10-18 | 2026-10-18T00:00:00.000Z | 40,541,120.55 | 0.28 | ok |
| API3-USDT | api3 | 2026-11-18 | 2026-11-18T00:00:00.000Z | 30,298,473.89 | 0.18 | ok |
| API3-USDT | api3 | 2026-12-18 | 2026-12-18T00:00:00.000Z | 24,821,892.13 | 0.15 | ok |
| APR-USDT | apriori | 2026-09-18 | 2026-09-18T00:00:00.000Z | 44,642,726.21 | 0.16 | ok |
| APR-USDT | apriori | 2026-10-18 | 2026-10-18T00:00:00.000Z | 11,232,243.25 | 0.04 | ok |
| APR-USDT | apriori | 2026-11-18 | 2026-11-18T00:00:00.000Z | 11,499,990.58 | 0.03 | ok |
| APR-USDT | apriori | 2026-12-18 | 2026-12-18T00:00:00.000Z | 7,696,358.5 | 0.02 | ok |
| APT-USDT | aptos | 2026-09-18 | 2026-09-18T00:00:00.000Z | 520,215,010.6 | 0.6 | ok |
| APT-USDT | aptos | 2026-10-18 | 2026-10-18T00:00:00.000Z | 702,749,231.97 | 0.8 | ok |
| APT-USDT | aptos | 2026-11-18 | 2026-11-18T00:00:00.000Z | 404,044,835.77 | 0.45 | ok |
| APT-USDT | aptos | 2026-12-18 | 2026-12-18T00:00:00.000Z | 306,046,823.4 | 0.34 | ok |
| AR-USDT | arweave | 2026-09-18 | 2026-09-18T00:00:00.000Z | 174,223,089.94 | 2.65 | ok |
| AR-USDT | arweave | 2026-10-18 | 2026-10-18T00:00:00.000Z | 251,808,431.9 | 3.84 | ok |
| AR-USDT | arweave | 2026-11-18 | 2026-11-18T00:00:00.000Z | 168,113,089.51 | 2.56 | ok |
| AR-USDT | arweave | 2026-12-18 | 2026-12-18T00:00:00.000Z | 125,418,755.91 | 1.91 | ok |
| ARB-USDT | arbitrum | 2026-09-18 | 2026-09-18T00:00:00.000Z | 1,202,867,840.75 | 0.18 | ok |
| ARB-USDT | arbitrum | 2026-10-18 | 2026-10-18T00:00:00.000Z | 1,247,670,429.26 | 0.18 | ok |
| ARB-USDT | arbitrum | 2026-11-18 | 2026-11-18T00:00:00.000Z | 934,714,487.5 | 0.13 | ok |
| ARB-USDT | arbitrum | 2026-12-18 | 2026-12-18T00:00:00.000Z | 729,859,771.18 | 0.1 | ok |
| ARC-USDT | ai-rig-complex | 2026-09-18 | 2026-09-18T00:00:00.000Z | 70,256,691.01 | 0.07 | ok |
| ARC-USDT | ai-rig-complex | 2026-10-18 | 2026-10-18T00:00:00.000Z | 39,905,537.32 | 0.04 | ok |
| ARC-USDT | ai-rig-complex | 2026-11-18 | 2026-11-18T00:00:00.000Z | 27,346,043.27 | 0.03 | ok |
| ARC-USDT | ai-rig-complex | 2026-12-18 | 2026-12-18T00:00:00.000Z | 26,379,982.75 | 0.03 | ok |
| ARIA-USDT | aria-ai | 2026-09-18 | 2026-09-18T00:00:00.000Z | 5,400,783.33 | 0.03 | ok |
| ARIA-USDT | aria-ai | 2026-10-18 | 2026-10-18T00:00:00.000Z | 7,572,492.51 | 0.04 | ok |
| ARIA-USDT | aria-ai | 2026-11-18 | 2026-11-18T00:00:00.000Z | 41,789,938.78 | 0.23 | ok |
| ARIA-USDT | aria-ai | 2026-12-18 | 2026-12-18T00:00:00.000Z | 32,509,059.4 | 0.18 | ok |
| ARK-USDT | ark | 2026-09-18 | 2026-09-18T00:00:00.000Z | 27,383,885.43 | 0.14 | ok |
| ARK-USDT | ark | 2026-10-18 | 2026-10-18T00:00:00.000Z | 34,911,816.96 | 0.17 | ok |
| ARK-USDT | ark | 2026-11-18 | 2026-11-18T00:00:00.000Z | 27,420,560.68 | 0.14 | ok |
| ARK-USDT | ark | 2026-12-18 | 2026-12-18T00:00:00.000Z | 26,953,333.95 | 0.13 | ok |
| ARKM-USDT | arkham | 2026-09-18 | 2026-09-18T00:00:00.000Z | 70,771,618.15 | 0.1 | ok |
| ARKM-USDT | arkham | 2026-10-18 | 2026-10-18T00:00:00.000Z | 84,625,820.02 | 0.12 | ok |
| ARKM-USDT | arkham | 2026-11-18 | 2026-11-18T00:00:00.000Z | 64,398,807.88 | 0.09 | ok |
| ARKM-USDT | arkham | 2026-12-18 | 2026-12-18T00:00:00.000Z | 42,550,890.38 | 0.06 | ok |
| ARPA-USDT | arpa | 2026-09-18 | 2026-09-18T00:00:00.000Z | 16,965,814.95 | 0.01 | ok |
| ARPA-USDT | arpa | 2026-10-18 | 2026-10-18T00:00:00.000Z | 17,845,492.15 | 0.01 | ok |
| ARPA-USDT | arpa | 2026-11-18 | 2026-11-18T00:00:00.000Z | 14,784,454.39 | 0.01 | ok |
| ARPA-USDT | arpa | 2026-12-18 | 2026-12-18T00:00:00.000Z | 11,551,846.31 | 0.01 | ok |
| ARX-USDT | arcium | 2026-09-18 | 2026-09-18T00:00:00.000Z | 36,010,024.44 | 0.17 | ok |
| ARX-USDT | arcium | 2026-10-18 | 2026-10-18T00:00:00.000Z | 49,484,231.59 | 0.24 | ok |
| ARX-USDT | arcium | 2026-11-18 | 2026-11-18T00:00:00.000Z | 38,378,065.83 | 0.18 | ok |
| ARX-USDT | arcium | 2026-12-18 | 2026-12-18T00:00:00.000Z | 37,821,000.06 | 0.18 | ok |
| ASR-USDT | as-roma-fan-token | 2026-09-18 | 2026-09-18T00:00:00.000Z | 7,451,205.92 | 0.83 | ok |
| ASR-USDT | as-roma-fan-token | 2026-10-18 | 2026-10-18T00:00:00.000Z | 7,321,949.06 | 0.81 | ok |
| ASR-USDT | as-roma-fan-token | 2026-11-18 | 2026-11-18T00:00:00.000Z | 5,982,353.79 | 0.65 | ok |
| ASR-USDT | as-roma-fan-token | 2026-12-18 | 2026-12-18T00:00:00.000Z | 5,279,230.07 | 0.57 | ok |
| ASTER-USDT | aster-2 | 2026-09-18 | 2026-09-18T00:00:00.000Z | 2,010,065,644.44 | 0.74 | ok |
| ASTER-USDT | aster-2 | 2026-10-18 | 2026-10-18T00:00:00.000Z | 1,905,219,151.11 | 0.7 | ok |
| ASTER-USDT | aster-2 | 2026-11-18 | 2026-11-18T00:00:00.000Z | 1,505,863,662 | 0.59 | ok |
| ASTER-USDT | aster-2 | 2026-12-18 | 2026-12-18T00:00:00.000Z | 994,762,526.43 | 0.39 | ok |
| ASTR-USDT | astar | 2026-09-18 | 2026-09-18T00:00:00.000Z | 55,708,200.38 | 0.01 | ok |
| ASTR-USDT | astar | 2026-10-18 | 2026-10-18T00:00:00.000Z | 53,139,539.43 | 0.01 | ok |
| ASTR-USDT | astar | 2026-11-18 | 2026-11-18T00:00:00.000Z | 40,350,566.83 | 0 | ok |
| ASTR-USDT | astar | 2026-12-18 | 2026-12-18T00:00:00.000Z | 30,948,358.21 | 0 | ok |
| AT-USDT | apro | 2026-09-18 | 2026-09-18T00:00:00.000Z | 33,075,852.94 | 0.14 | ok |
| AT-USDT | apro | 2026-10-18 | 2026-10-18T00:00:00.000Z | 32,258,647.62 | 0.14 | ok |
| AT-USDT | apro | 2026-11-18 | 2026-11-18T00:00:00.000Z | 20,218,327.35 | 0.09 | ok |
| AT-USDT | apro | 2026-12-18 | 2026-12-18T00:00:00.000Z | 15,654,806.98 | 0.05 | ok |
| ATH-USDT | aethir | 2026-09-18 | 2026-09-18T00:00:00.000Z | 89,214,782.23 | 0 | ok |
| ATH-USDT | aethir | 2026-10-18 | 2026-10-18T00:00:00.000Z | 111,500,401.88 | 0.01 | ok |
| ATH-USDT | aethir | 2026-11-18 | 2026-11-18T00:00:00.000Z | 84,130,569.58 | 0 | ok |
| ATH-USDT | aethir | 2026-12-18 | 2026-12-18T00:00:00.000Z | 53,459,297 | 0 | ok |
| ATOM-USDT | cosmos | 2026-09-18 | 2026-09-18T00:00:00.000Z | 835,761,595.29 | 1.57 | ok |
| ATOM-USDT | cosmos | 2026-10-18 | 2026-10-18T00:00:00.000Z | 913,360,898.37 | 1.7 | ok |
| ATOM-USDT | cosmos | 2026-11-18 | 2026-11-18T00:00:00.000Z | 723,466,265.32 | 1.33 | ok |
| ATOM-USDT | cosmos | 2026-12-18 | 2026-12-18T00:00:00.000Z | 510,323,720.65 | 0.93 | ok |
| AUCTION-USDT | auction | 2026-09-18 | 2026-09-18T00:00:00.000Z | 24,794,013.75 | 3.33 | ok |
| AUCTION-USDT | auction | 2026-10-18 | 2026-10-18T00:00:00.000Z | 24,626,616.26 | 3.32 | ok |
| AUCTION-USDT | auction | 2026-11-18 | 2026-11-18T00:00:00.000Z | 19,568,305.77 | 2.64 | ok |
| AUCTION-USDT | auction | 2026-12-18 | 2026-12-18T00:00:00.000Z | 14,423,656.03 | 1.95 | ok |
| AVA-USDT | concierge-io | 2026-09-18 | 2026-09-18T00:00:00.000Z | 19,582,297.59 | 0.26 | ok |
| AVA-USDT | concierge-io | 2026-10-18 | 2026-10-18T00:00:00.000Z | 26,712,975.53 | 0.38 | ok |
| AVA-USDT | concierge-io | 2026-11-18 | 2026-11-18T00:00:00.000Z | 14,897,255.89 | 0.21 | ok |
| AVA-USDT | concierge-io | 2026-12-18 | 2026-12-18T00:00:00.000Z | 12,800,785.12 | 0.18 | ok |
| AVAAI-USDT | нет данных | 2026-09-18 | нет данных | нет данных | нет данных | нет данных |
| AVAAI-USDT | нет данных | 2026-10-18 | нет данных | нет данных | нет данных | нет данных |
| AVAAI-USDT | нет данных | 2026-11-18 | нет данных | нет данных | нет данных | нет данных |
| AVAAI-USDT | нет данных | 2026-12-18 | нет данных | нет данных | нет данных | нет данных |
| AVAX-USDT | avalanche-2 | 2026-09-18 | 2026-09-18T00:00:00.000Z | 3,368,451,375.56 | 7.61 | ok |
| AVAX-USDT | avalanche-2 | 2026-10-18 | 2026-10-18T00:00:00.000Z | 4,328,199,422.66 | 9.76 | ok |
| AVAX-USDT | avalanche-2 | 2026-11-18 | 2026-11-18T00:00:00.000Z | 3,256,276,500.73 | 7.29 | ok |
| AVAX-USDT | avalanche-2 | 2026-12-18 | 2026-12-18T00:00:00.000Z | 2,641,616,171.51 | 5.91 | ok |
| AVNT-USDT | avantis | 2026-09-18 | 2026-09-18T00:00:00.000Z | 34,947,294.18 | 0.1 | ok |
| AVNT-USDT | avantis | 2026-10-18 | 2026-10-18T00:00:00.000Z | 39,856,228.72 | 0.11 | ok |
| AVNT-USDT | avantis | 2026-11-18 | 2026-11-18T00:00:00.000Z | 28,480,298.39 | 0.07 | ok |
| AVNT-USDT | avantis | 2026-12-18 | 2026-12-18T00:00:00.000Z | 21,907,510.9 | 0.05 | ok |
| AWE-USDT | stp-network | 2026-09-18 | 2026-09-18T00:00:00.000Z | 125,331,846.38 | 0.06 | ok |
| AWE-USDT | stp-network | 2026-10-18 | 2026-10-18T00:00:00.000Z | 120,525,141.01 | 0.06 | ok |
| AWE-USDT | stp-network | 2026-11-18 | 2026-11-18T00:00:00.000Z | 107,255,913.55 | 0.06 | ok |
| AWE-USDT | stp-network | 2026-12-18 | 2026-12-18T00:00:00.000Z | 79,401,999.83 | 0.04 | ok |
| AXIS-USDT | axis-robotics | 2026-09-18 | нет данных | нет данных | нет данных | нет данных |
| AXIS-USDT | axis-robotics | 2026-10-18 | нет данных | нет данных | нет данных | нет данных |
| AXIS-USDT | axis-robotics | 2026-11-18 | 2026-11-18T00:00:00.000Z | 15,148,674.63 | 0.09 | ok |
| AXIS-USDT | axis-robotics | 2026-12-18 | 2026-12-18T00:00:00.000Z | 9,378,799.18 | 0.06 | ok |
| AXL-USDT | axelar | 2026-09-18 | 2026-09-18T00:00:00.000Z | 53,064,659.13 | 0.04 | ok |
| AXL-USDT | axelar | 2026-10-18 | 2026-10-18T00:00:00.000Z | 71,493,923.35 | 0.06 | ok |
| AXL-USDT | axelar | 2026-11-18 | 2026-11-18T00:00:00.000Z | 41,485,719.9 | 0.03 | ok |
| AXL-USDT | axelar | 2026-12-18 | 2026-12-18T00:00:00.000Z | 32,988,773.51 | 0.03 | ok |
| AXS-USDT | axie-infinity | 2026-09-18 | 2026-09-18T00:00:00.000Z | 165,509,617.71 | 0.95 | ok |
| AXS-USDT | axie-infinity | 2026-10-18 | 2026-10-18T00:00:00.000Z | 181,924,547.08 | 1.04 | ok |
| AXS-USDT | axie-infinity | 2026-11-18 | 2026-11-18T00:00:00.000Z | 121,185,937.61 | 0.69 | ok |
| AXS-USDT | axie-infinity | 2026-12-18 | 2026-12-18T00:00:00.000Z | 92,573,553.66 | 0.53 | ok |
| AZTEC-USDT | aztec | 2026-09-18 | 2026-09-18T00:00:00.000Z | 39,290,083.11 | 0.01 | ok |
| AZTEC-USDT | aztec | 2026-10-18 | 2026-10-18T00:00:00.000Z | 56,646,190.31 | 0.02 | ok |
| AZTEC-USDT | aztec | 2026-11-18 | 2026-11-18T00:00:00.000Z | 39,936,229.71 | 0.01 | ok |
| AZTEC-USDT | aztec | 2026-12-18 | 2026-12-18T00:00:00.000Z | 31,887,626.3 | 0.01 | ok |
| B-USDT | build-on | 2026-09-18 | 2026-09-18T00:00:00.000Z | 181,423,744.86 | 0.18 | ok |
| B-USDT | build-on | 2026-10-18 | 2026-10-18T00:00:00.000Z | 134,594,456.53 | 0.13 | ok |
| B-USDT | build-on | 2026-11-18 | 2026-11-18T00:00:00.000Z | 101,475,598.15 | 0.1 | ok |
| B-USDT | build-on | 2026-12-18 | 2026-12-18T00:00:00.000Z | 78,958,922.22 | 0.08 | ok |
| B2-USDT | bsquared-network | 2026-09-18 | 2026-09-18T00:00:00.000Z | 17,664,795.37 | 0.43 | ok |
| B2-USDT | bsquared-network | 2026-10-18 | 2026-10-18T00:00:00.000Z | 17,385,421.71 | 0.42 | ok |
| B2-USDT | bsquared-network | 2026-11-18 | 2026-11-18T00:00:00.000Z | 15,921,194.89 | 0.38 | ok |
| B2-USDT | bsquared-network | 2026-12-18 | 2026-12-18T00:00:00.000Z | 19,422,284.37 | 0.47 | ok |
| BABY-USDT | babylon | 2026-09-18 | 2026-09-18T00:00:00.000Z | 52,207,543.64 | 0.01 | ok |
| BABY-USDT | babylon | 2026-10-18 | 2026-10-18T00:00:00.000Z | 58,951,073.82 | 0.01 | ok |
| BABY-USDT | babylon | 2026-11-18 | 2026-11-18T00:00:00.000Z | 43,488,035.93 | 0.01 | ok |
| BABY-USDT | babylon | 2026-12-18 | 2026-12-18T00:00:00.000Z | 25,535,702.14 | 0 | ok |
| BANANA-USDT | banana-gun | 2026-09-18 | 2026-09-18T00:00:00.000Z | 15,424,633.26 | 3.84 | ok |
| BANANA-USDT | banana-gun | 2026-10-18 | 2026-10-18T00:00:00.000Z | 14,417,009.25 | 3.59 | ok |
| BANANA-USDT | banana-gun | 2026-11-18 | 2026-11-18T00:00:00.000Z | 11,071,013.48 | 2.76 | ok |
| BANANA-USDT | banana-gun | 2026-12-18 | 2026-12-18T00:00:00.000Z | 9,068,491.84 | 2.26 | ok |
| BANANAS31-USDT | banana-for-scale-2 | 2026-09-18 | 2026-09-18T00:00:00.000Z | 74,288,670 | 0.01 | ok |
| BANANAS31-USDT | banana-for-scale-2 | 2026-10-18 | 2026-10-18T00:00:00.000Z | 63,316,078.62 | 0.01 | ok |
| BANANAS31-USDT | banana-for-scale-2 | 2026-11-18 | 2026-11-18T00:00:00.000Z | 52,666,390.8 | 0.01 | ok |
| BANANAS31-USDT | banana-for-scale-2 | 2026-12-18 | 2026-12-18T00:00:00.000Z | 51,704,791.45 | 0.01 | ok |
| BANK-USDT | lorenzo-protocol | 2026-09-18 | нет данных | нет данных | нет данных | нет данных |
| BANK-USDT | lorenzo-protocol | 2026-10-18 | нет данных | нет данных | нет данных | нет данных |
| BANK-USDT | lorenzo-protocol | 2026-11-18 | нет данных | нет данных | нет данных | нет данных |
| BANK-USDT | lorenzo-protocol | 2026-12-18 | нет данных | нет данных | нет данных | нет данных |
| BARD-USDT | lombard-protocol | 2026-09-18 | 2026-09-18T00:00:00.000Z | 43,305,259.76 | 0.12 | ok |
| BARD-USDT | lombard-protocol | 2026-10-18 | 2026-10-18T00:00:00.000Z | 39,974,716.89 | 0.11 | ok |
| BARD-USDT | lombard-protocol | 2026-11-18 | 2026-11-18T00:00:00.000Z | 36,978,153.73 | 0.09 | ok |
| BARD-USDT | lombard-protocol | 2026-12-18 | 2026-12-18T00:00:00.000Z | 32,525,403.42 | 0.08 | ok |
| BAS-USDT | bas | 2026-09-18 | 2026-09-18T00:00:00.000Z | 60,058,313.55 | 0.02 | ok |
| BAS-USDT | bas | 2026-10-18 | 2026-10-18T00:00:00.000Z | 46,646,029.48 | 0.02 | ok |
| BAS-USDT | bas | 2026-11-18 | 2026-11-18T00:00:00.000Z | 30,736,495.28 | 0.01 | ok |
| BAS-USDT | bas | 2026-12-18 | 2026-12-18T00:00:00.000Z | 26,075,526.94 | 0.01 | ok |
| BASED-USDT | based-one | 2026-09-18 | 2026-09-18T00:00:00.000Z | 14,678,793.91 | 0.06 | ok |
| BASED-USDT | based-one | 2026-10-18 | 2026-10-18T00:00:00.000Z | 12,478,254.86 | 0.05 | ok |
| BASED-USDT | based-one | 2026-11-18 | 2026-11-18T00:00:00.000Z | 9,492,347.11 | 0.04 | ok |
| BASED-USDT | based-one | 2026-12-18 | 2026-12-18T00:00:00.000Z | 13,032,473.65 | 0.06 | ok |
| BAT-USDT | basic-attention-token | 2026-09-18 | 2026-09-18T00:00:00.000Z | 110,520,162.41 | 0.07 | ok |
| BAT-USDT | basic-attention-token | 2026-10-18 | 2026-10-18T00:00:00.000Z | 268,136,284.47 | 0.18 | ok |
| BAT-USDT | basic-attention-token | 2026-11-18 | 2026-11-18T00:00:00.000Z | 142,188,341.63 | 0.1 | ok |
| BAT-USDT | basic-attention-token | 2026-12-18 | 2026-12-18T00:00:00.000Z | 92,548,647.96 | 0.06 | ok |
| BB-USDT | bitboard | 2026-09-18 | 2026-09-18T00:00:00.000Z | 540,559.77 | 0 | ok |
| BB-USDT | bitboard | 2026-10-18 | 2026-10-18T00:00:00.000Z | 518,830.86 | 0 | ok |
| BB-USDT | bitboard | 2026-11-18 | 2026-11-18T00:00:00.000Z | 455,677.54 | 0 | ok |
| BB-USDT | bitboard | 2026-12-18 | 2026-12-18T00:00:00.000Z | 392,927.19 | 0 | ok |
| BCH-USDT | bitcoin-cash | 2026-09-18 | 2026-09-18T00:00:00.000Z | 4,698,827,944.08 | 233.88 | ok |
| BCH-USDT | bitcoin-cash | 2026-10-18 | 2026-10-18T00:00:00.000Z | 5,533,323,526.66 | 275.23 | ok |
| BCH-USDT | bitcoin-cash | 2026-11-18 | 2026-11-18T00:00:00.000Z | 4,270,171,915.3 | 212.25 | ok |
| BCH-USDT | bitcoin-cash | 2026-12-18 | 2026-12-18T00:00:00.000Z | 3,620,170,693.99 | 179.82 | ok |
| BEAM-USDT | beam-2 | 2026-09-18 | 2026-09-18T00:00:00.000Z | 86,681,778.94 | 0 | ok |
| BEAM-USDT | beam-2 | 2026-10-18 | 2026-10-18T00:00:00.000Z | 150,253,784.11 | 0 | ok |
| BEAM-USDT | beam-2 | 2026-11-18 | 2026-11-18T00:00:00.000Z | 199,763,129.01 | 0 | ok |
| BEAM-USDT | beam-2 | 2026-12-18 | 2026-12-18T00:00:00.000Z | 199,376,799.81 | 0 | ok |
| BEAT-USDT | audiera | 2026-09-18 | 2026-09-18T00:00:00.000Z | 29,397,825.99 | 0.09 | ok |
| BEAT-USDT | audiera | 2026-10-18 | 2026-10-18T00:00:00.000Z | 26,518,463.27 | 0.08 | ok |
| BEAT-USDT | audiera | 2026-11-18 | 2026-11-18T00:00:00.000Z | 29,667,418.4 | 0.08 | ok |
| BEAT-USDT | audiera | 2026-12-18 | 2026-12-18T00:00:00.000Z | 16,302,177.64 | 0.04 | ok |
| BERA-USDT | berachain-bera | 2026-09-18 | 2026-09-18T00:00:00.000Z | 62,170,861 | 0.19 | ok |
| BERA-USDT | berachain-bera | 2026-10-18 | 2026-10-18T00:00:00.000Z | 62,773,880.26 | 0.18 | ok |
| BERA-USDT | berachain-bera | 2026-11-18 | 2026-11-18T00:00:00.000Z | 31,923,721.73 | 0.09 | ok |
| BERA-USDT | berachain-bera | 2026-12-18 | 2026-12-18T00:00:00.000Z | 24,275,148.8 | 0.06 | ok |
| BICO-USDT | biconomy | 2026-09-18 | 2026-09-18T00:00:00.000Z | 19,406,844.66 | 0.02 | ok |
| BICO-USDT | biconomy | 2026-10-18 | 2026-10-18T00:00:00.000Z | 16,681,708.99 | 0.02 | ok |
| BICO-USDT | biconomy | 2026-11-18 | 2026-11-18T00:00:00.000Z | 11,819,488.77 | 0.01 | ok |
| BICO-USDT | biconomy | 2026-12-18 | 2026-12-18T00:00:00.000Z | 7,075,444.53 | 0.01 | ok |
| BIGTIME-USDT | big-time | 2026-09-18 | 2026-09-18T00:00:00.000Z | 20,942,813.39 | 0.01 | ok |
| BIGTIME-USDT | big-time | 2026-10-18 | 2026-10-18T00:00:00.000Z | 19,995,665.3 | 0.01 | ok |
| BIGTIME-USDT | big-time | 2026-11-18 | 2026-11-18T00:00:00.000Z | 12,956,041.43 | 0 | ok |
| BIGTIME-USDT | big-time | 2026-12-18 | 2026-12-18T00:00:00.000Z | 12,930,483.85 | 0 | ok |
| BILL-USDT | billions-network | 2026-09-18 | 2026-09-18T00:00:00.000Z | 33,597,310.09 | 0.01 | ok |
| BILL-USDT | billions-network | 2026-10-18 | 2026-10-18T00:00:00.000Z | 16,496,059.48 | 0.01 | ok |
| BILL-USDT | billions-network | 2026-11-18 | 2026-11-18T00:00:00.000Z | 9,847,128.75 | 0 | ok |
| BILL-USDT | billions-network | 2026-12-18 | 2026-12-18T00:00:00.000Z | 8,611,731.19 | 0 | ok |
| BIO-USDT | bio-protocol | 2026-09-18 | 2026-09-18T00:00:00.000Z | 53,942,358.81 | 0.03 | ok |
| BIO-USDT | bio-protocol | 2026-10-18 | 2026-10-18T00:00:00.000Z | 52,108,064.89 | 0.02 | ok |
| BIO-USDT | bio-protocol | 2026-11-18 | 2026-11-18T00:00:00.000Z | 35,579,711.14 | 0.02 | ok |
| BIO-USDT | bio-protocol | 2026-12-18 | 2026-12-18T00:00:00.000Z | 26,494,079.85 | 0.01 | ok |
| BIRB-USDT | moonbirds | 2026-09-18 | 2026-09-18T00:00:00.000Z | 16,704,864.88 | 0.06 | ok |
| BIRB-USDT | moonbirds | 2026-10-18 | 2026-10-18T00:00:00.000Z | 13,741,120.45 | 0.05 | ok |
| BIRB-USDT | moonbirds | 2026-11-18 | 2026-11-18T00:00:00.000Z | 19,754,838.52 | 0.07 | ok |
| BIRB-USDT | moonbirds | 2026-12-18 | 2026-12-18T00:00:00.000Z | 20,586,417.18 | 0.07 | ok |
| BITLIGHT-USDT | нет данных | 2026-09-18 | нет данных | нет данных | нет данных | нет данных |
| BITLIGHT-USDT | нет данных | 2026-10-18 | нет данных | нет данных | нет данных | нет данных |
| BITLIGHT-USDT | нет данных | 2026-11-18 | нет данных | нет данных | нет данных | нет данных |
| BITLIGHT-USDT | нет данных | 2026-12-18 | нет данных | нет данных | нет данных | нет данных |
| BLEND-USDT | fluent-network | 2026-09-18 | 2026-09-18T00:00:00.000Z | 12,446,826.82 | 0.06 | ok |
| BLEND-USDT | fluent-network | 2026-10-18 | 2026-10-18T00:00:00.000Z | 11,225,927.44 | 0.06 | ok |
| BLEND-USDT | fluent-network | 2026-11-18 | 2026-11-18T00:00:00.000Z | 9,529,835.88 | 0.05 | ok |
| BLEND-USDT | fluent-network | 2026-12-18 | 2026-12-18T00:00:00.000Z | 7,303,600.94 | 0.04 | ok |
| BLESS-USDT | bless-2 | 2026-09-18 | 2026-09-18T00:00:00.000Z | 15,752,903.81 | 0.01 | ok |
| BLESS-USDT | bless-2 | 2026-10-18 | 2026-10-18T00:00:00.000Z | 13,686,655.91 | 0.01 | ok |
| BLESS-USDT | bless-2 | 2026-11-18 | 2026-11-18T00:00:00.000Z | 18,401,830.33 | 0.01 | ok |
| BLESS-USDT | bless-2 | 2026-12-18 | 2026-12-18T00:00:00.000Z | 16,835,793.79 | 0.01 | ok |
| BLUAI-USDT | bluwhale | 2026-09-18 | 2026-09-18T00:00:00.000Z | 13,519,526.11 | 0.01 | ok |
| BLUAI-USDT | bluwhale | 2026-10-18 | 2026-10-18T00:00:00.000Z | 10,906,672.64 | 0.01 | ok |
| BLUAI-USDT | bluwhale | 2026-11-18 | 2026-11-18T00:00:00.000Z | 7,445,577.92 | 0.01 | ok |
| BLUAI-USDT | bluwhale | 2026-12-18 | 2026-12-18T00:00:00.000Z | 7,189,107.73 | 0.01 | ok |
| BLUR-USDT | blur | 2026-09-18 | 2026-09-18T00:00:00.000Z | 49,902,312.45 | 0.02 | ok |
| BLUR-USDT | blur | 2026-10-18 | 2026-10-18T00:00:00.000Z | 29,644,586.42 | 0.01 | ok |
| BLUR-USDT | blur | 2026-11-18 | 2026-11-18T00:00:00.000Z | 18,355,733.01 | 0.01 | ok |
| BLUR-USDT | blur | 2026-12-18 | 2026-12-18T00:00:00.000Z | 8,494,599.03 | 0 | ok |
| BMT-USDT | bubblemaps | 2026-09-18 | 2026-09-18T00:00:00.000Z | 13,610,657.21 | 0.02 | ok |
| BMT-USDT | bubblemaps | 2026-10-18 | 2026-10-18T00:00:00.000Z | 12,528,169.12 | 0.02 | ok |
| BMT-USDT | bubblemaps | 2026-11-18 | 2026-11-18T00:00:00.000Z | 15,053,348.58 | 0.02 | ok |
| BMT-USDT | bubblemaps | 2026-12-18 | 2026-12-18T00:00:00.000Z | 10,517,730.85 | 0.01 | ok |
| BNB-USDT | binancecoin | 2026-09-18 | 2026-09-18T00:00:00.000Z | 98,246,752,669.5 | 737.81 | ok |
| BNB-USDT | binancecoin | 2026-10-18 | 2026-10-18T00:00:00.000Z | 95,529,495,055.75 | 717.41 | ok |
| BNB-USDT | binancecoin | 2026-11-18 | 2026-11-18T00:00:00.000Z | 78,492,579,092.2 | 596.85 | ok |
| BNB-USDT | binancecoin | 2026-12-18 | 2026-12-18T00:00:00.000Z | 57,207,987,651.91 | 435.01 | ok |
| BNLIFE-USDT | нет данных | 2026-09-18 | нет данных | нет данных | нет данных | нет данных |
| BNLIFE-USDT | нет данных | 2026-10-18 | нет данных | нет данных | нет данных | нет данных |
| BNLIFE-USDT | нет данных | 2026-11-18 | нет данных | нет данных | нет данных | нет данных |
| BNLIFE-USDT | нет данных | 2026-12-18 | нет данных | нет данных | нет данных | нет данных |
| BOME-USDT | book-of-meme | 2026-09-18 | 2026-09-18T00:00:00.000Z | 65,752,479.99 | 0 | ok |
| BOME-USDT | book-of-meme | 2026-10-18 | 2026-10-18T00:00:00.000Z | 44,559,853.9 | 0 | ok |
| BOME-USDT | book-of-meme | 2026-11-18 | 2026-11-18T00:00:00.000Z | 34,775,454.54 | 0 | ok |
| BOME-USDT | book-of-meme | 2026-12-18 | 2026-12-18T00:00:00.000Z | 29,700,269.15 | 0 | ok |
| BR-USDT | bedrock-token | 2026-09-18 | 2026-09-18T00:00:00.000Z | 196,874,822.39 | 0.66 | ok |
| BR-USDT | bedrock-token | 2026-10-18 | 2026-10-18T00:00:00.000Z | 133,550,973.11 | 0.45 | ok |
| BR-USDT | bedrock-token | 2026-11-18 | 2026-11-18T00:00:00.000Z | 134,530,719.98 | 0.45 | ok |
| BR-USDT | bedrock-token | 2026-12-18 | 2026-12-18T00:00:00.000Z | 110,514,230.46 | 0.37 | ok |
| BRETT-USDT | based-brett | 2026-09-18 | 2026-09-18T00:00:00.000Z | 47,194,404.7 | 0 | ok |
| BRETT-USDT | based-brett | 2026-10-18 | 2026-10-18T00:00:00.000Z | 46,271,715.05 | 0 | ok |
| BRETT-USDT | based-brett | 2026-11-18 | 2026-11-18T00:00:00.000Z | 34,385,740.98 | 0 | ok |
| BRETT-USDT | based-brett | 2026-12-18 | 2026-12-18T00:00:00.000Z | 24,638,919.37 | 0 | ok |
| BREV-USDT | brevis | 2026-09-18 | 2026-09-18T00:00:00.000Z | 18,651,191.93 | 0.07 | ok |
| BREV-USDT | brevis | 2026-10-18 | 2026-10-18T00:00:00.000Z | 18,490,650.9 | 0.07 | ok |
| BREV-USDT | brevis | 2026-11-18 | 2026-11-18T00:00:00.000Z | 27,925,764.17 | 0.11 | ok |
| BREV-USDT | brevis | 2026-12-18 | 2026-12-18T00:00:00.000Z | 12,942,175.31 | 0.05 | ok |
| BROCCOLI-USDT | czs-dog | 2026-09-18 | 2026-09-18T00:00:00.000Z | 17,562,297.39 | 0.02 | ok |
| BROCCOLI-USDT | czs-dog | 2026-10-18 | 2026-10-18T00:00:00.000Z | 19,407,408.24 | 0.02 | ok |
| BROCCOLI-USDT | czs-dog | 2026-11-18 | 2026-11-18T00:00:00.000Z | 14,695,894.85 | 0.02 | ok |
| BROCCOLI-USDT | czs-dog | 2026-12-18 | 2026-12-18T00:00:00.000Z | 10,055,449.04 | 0.01 | ok |
| BROCCOLIF3B-USDT | нет данных | 2026-09-18 | нет данных | нет данных | нет данных | нет данных |
| BROCCOLIF3B-USDT | нет данных | 2026-10-18 | нет данных | нет данных | нет данных | нет данных |
| BROCCOLIF3B-USDT | нет данных | 2026-11-18 | нет данных | нет данных | нет данных | нет данных |
| BROCCOLIF3B-USDT | нет данных | 2026-12-18 | нет данных | нет данных | нет данных | нет данных |
| BROK-USDT | нет данных | 2026-09-18 | нет данных | нет данных | нет данных | нет данных |
| BROK-USDT | нет данных | 2026-10-18 | нет данных | нет данных | нет данных | нет данных |
| BROK-USDT | нет данных | 2026-11-18 | нет данных | нет данных | нет данных | нет данных |
| BROK-USDT | нет данных | 2026-12-18 | нет данных | нет данных | нет данных | нет данных |
| BSB-USDT | block-street | 2026-09-18 | 2026-09-18T00:00:00.000Z | 22,114,719.64 | 0.09 | ok |
| BSB-USDT | block-street | 2026-10-18 | 2026-10-18T00:00:00.000Z | 20,339,459.64 | 0.09 | ok |
| BSB-USDT | block-street | 2026-11-18 | 2026-11-18T00:00:00.000Z | 18,704,818.49 | 0.07 | ok |
| BSB-USDT | block-street | 2026-12-18 | 2026-12-18T00:00:00.000Z | 15,082,378.45 | 0.06 | ok |
| BSV-USDT | bitcoin-cash-sv | 2026-09-18 | 2026-09-18T00:00:00.000Z | 330,040,325.87 | 16.43 | ok |
| BSV-USDT | bitcoin-cash-sv | 2026-10-18 | 2026-10-18T00:00:00.000Z | 362,956,321.93 | 18.06 | ok |
| BSV-USDT | bitcoin-cash-sv | 2026-11-18 | 2026-11-18T00:00:00.000Z | 303,100,948.32 | 15.07 | ok |
| BSV-USDT | bitcoin-cash-sv | 2026-12-18 | 2026-12-18T00:00:00.000Z | 283,619,926.2 | 14.09 | ok |
| BTR-USDT | bitlayer-bitvm | 2026-09-18 | 2026-09-18T00:00:00.000Z | 13,630,267.09 | 0.05 | ok |
| BTR-USDT | bitlayer-bitvm | 2026-10-18 | 2026-10-18T00:00:00.000Z | 11,651,776.91 | 0.04 | ok |
| BTR-USDT | bitlayer-bitvm | 2026-11-18 | 2026-11-18T00:00:00.000Z | 10,409,491.73 | 0.04 | ok |
| BTR-USDT | bitlayer-bitvm | 2026-12-18 | 2026-12-18T00:00:00.000Z | 11,918,862.24 | 0.05 | ok |
| BTW-USDT | bitway | 2026-09-18 | 2026-09-18T00:00:00.000Z | 1,946,495,411.79 | 0.72 | ok |
| BTW-USDT | bitway | 2026-10-18 | 2026-10-18T00:00:00.000Z | 3,661,584,698.92 | 2.43 | ok |
| BTW-USDT | bitway | 2026-11-18 | 2026-11-18T00:00:00.000Z | 646,053,110.62 | 0.43 | ok |
| BTW-USDT | bitway | 2026-12-18 | 2026-12-18T00:00:00.000Z | 2,559,781,878.36 | 3.56 | ok |
| BULLA-USDT | bulla-3 | 2026-09-18 | 2026-09-18T00:00:00.000Z | 93,237,002.19 | 0.09 | ok |
| BULLA-USDT | bulla-3 | 2026-10-18 | 2026-10-18T00:00:00.000Z | 27,864,882.24 | 0.07 | ok |
| BULLA-USDT | bulla-3 | 2026-11-18 | 2026-11-18T00:00:00.000Z | 4,843,930.98 | 0.01 | ok |
| BULLA-USDT | bulla-3 | 2026-12-18 | 2026-12-18T00:00:00.000Z | 1,986,975.75 | 0 | ok |
| C-USDT | chainbase | 2026-09-18 | 2026-09-18T00:00:00.000Z | 9,138,329.4 | 0.06 | ok |
| C-USDT | chainbase | 2026-10-18 | 2026-10-18T00:00:00.000Z | 13,044,237.54 | 0.08 | ok |
| C-USDT | chainbase | 2026-11-18 | 2026-11-18T00:00:00.000Z | 10,022,229.26 | 0.06 | ok |
| C-USDT | chainbase | 2026-12-18 | 2026-12-18T00:00:00.000Z | 7,835,611.06 | 0.05 | ok |
| CAKE-USDT | pancakeswap-token | 2026-09-18 | 2026-09-18T00:00:00.000Z | 849,949,526.14 | 2.44 | ok |
| CAKE-USDT | pancakeswap-token | 2026-10-18 | 2026-10-18T00:00:00.000Z | 695,192,739.29 | 2.19 | ok |
| CAKE-USDT | pancakeswap-token | 2026-11-18 | 2026-11-18T00:00:00.000Z | 548,971,489.59 | 1.65 | ok |
| CAKE-USDT | pancakeswap-token | 2026-12-18 | 2026-12-18T00:00:00.000Z | 465,819,177.46 | 1.39 | ok |
| CAP-USDT | cap-4 | 2026-09-18 | 2026-09-18T00:00:00.000Z | 85,960,247.81 | 0.06 | ok |
| CAP-USDT | cap-4 | 2026-10-18 | 2026-10-18T00:00:00.000Z | 115,329,931.63 | 0.07 | ok |
| CAP-USDT | cap-4 | 2026-11-18 | 2026-11-18T00:00:00.000Z | 157,593,494.05 | 0.1 | ok |
| CAP-USDT | cap-4 | 2026-12-18 | 2026-12-18T00:00:00.000Z | 143,954,173.84 | 0.09 | ok |
| CARV-USDT | carv | 2026-09-18 | 2026-09-18T00:00:00.000Z | 23,317,144.58 | 0.04 | ok |
| CARV-USDT | carv | 2026-10-18 | 2026-10-18T00:00:00.000Z | 25,667,901.3 | 0.04 | ok |
| CARV-USDT | carv | 2026-11-18 | 2026-11-18T00:00:00.000Z | 17,381,519 | 0.02 | ok |
| CARV-USDT | carv | 2026-12-18 | 2026-12-18T00:00:00.000Z | 15,866,070.05 | 0.02 | ok |
| CASHCAT-USDT | cash-cat | 2026-09-18 | 2026-09-18T00:00:00.000Z | 202,907,561.57 | 0.21 | ok |
| CASHCAT-USDT | cash-cat | 2026-10-18 | 2026-10-18T00:00:00.000Z | 100,217,234.93 | 0.1 | ok |
| CASHCAT-USDT | cash-cat | 2026-11-18 | 2026-11-18T00:00:00.000Z | 46,497,710.83 | 0.05 | ok |
| CASHCAT-USDT | cash-cat | 2026-12-18 | 2026-12-18T00:00:00.000Z | 47,424,095.45 | 0.05 | ok |
| CATI-USDT | catizen | 2026-09-18 | 2026-09-18T00:00:00.000Z | 41,798,787.67 | 0.06 | ok |
| CATI-USDT | catizen | 2026-10-18 | 2026-10-18T00:00:00.000Z | 34,645,517.81 | 0.05 | ok |
| CATI-USDT | catizen | 2026-11-18 | 2026-11-18T00:00:00.000Z | 22,039,924.05 | 0.03 | ok |
| CATI-USDT | catizen | 2026-12-18 | 2026-12-18T00:00:00.000Z | 23,113,338.67 | 0.03 | ok |
| CC-USDT | canton-network | 2026-09-18 | 2026-09-18T00:00:00.000Z | 4,023,053,572.64 | 0.1 | ok |
| CC-USDT | canton-network | 2026-10-18 | 2026-10-18T00:00:00.000Z | 4,114,168,807.34 | 0.1 | ok |
| CC-USDT | canton-network | 2026-11-18 | 2026-11-18T00:00:00.000Z | 3,299,391,346.71 | 0.08 | ok |
| CC-USDT | canton-network | 2026-12-18 | 2026-12-18T00:00:00.000Z | 2,943,622,174.37 | 0.07 | ok |
| CELO-USDT | celo | 2026-09-18 | 2026-09-18T00:00:00.000Z | 48,146,333.8 | 0.08 | ok |
| CELO-USDT | celo | 2026-10-18 | 2026-10-18T00:00:00.000Z | 50,535,122.52 | 0.08 | ok |
| CELO-USDT | celo | 2026-11-18 | 2026-11-18T00:00:00.000Z | 36,883,834.79 | 0.06 | ok |
| CELO-USDT | celo | 2026-12-18 | 2026-12-18T00:00:00.000Z | 29,185,161.29 | 0.05 | ok |
| CELR-USDT | celer-network | 2026-09-18 | 2026-09-18T00:00:00.000Z | 16,935,999.21 | 0 | ok |
| CELR-USDT | celer-network | 2026-10-18 | 2026-10-18T00:00:00.000Z | 20,815,037.48 | 0 | ok |
| CELR-USDT | celer-network | 2026-11-18 | 2026-11-18T00:00:00.000Z | 15,975,789.81 | 0 | ok |
| CELR-USDT | celer-network | 2026-12-18 | 2026-12-18T00:00:00.000Z | 12,115,536.62 | 0 | ok |
| CETUS-USDT | cetus-protocol | 2026-09-18 | 2026-09-18T00:00:00.000Z | 19,992,924.91 | 0.02 | ok |
| CETUS-USDT | cetus-protocol | 2026-10-18 | 2026-10-18T00:00:00.000Z | 21,965,922.96 | 0.02 | ok |
| CETUS-USDT | cetus-protocol | 2026-11-18 | 2026-11-18T00:00:00.000Z | 16,246,626.53 | 0.02 | ok |
| CETUS-USDT | cetus-protocol | 2026-12-18 | 2026-12-18T00:00:00.000Z | 12,620,045.73 | 0.01 | ok |
| CFG-USDT | centrifuge-2 | 2026-09-18 | 2026-09-18T00:00:00.000Z | 43,743,078.4 | 0.11 | ok |
| CFG-USDT | centrifuge-2 | 2026-10-18 | 2026-10-18T00:00:00.000Z | 46,713,475.23 | 0.12 | ok |
| CFG-USDT | centrifuge-2 | 2026-11-18 | 2026-11-18T00:00:00.000Z | 28,745,334.98 | 0.08 | ok |
| CFG-USDT | centrifuge-2 | 2026-12-18 | 2026-12-18T00:00:00.000Z | 20,456,120.91 | 0.05 | ok |
| CFX-USDT | conflux-token | 2026-09-18 | 2026-09-18T00:00:00.000Z | 241,882,895.48 | 0.05 | ok |
| CFX-USDT | conflux-token | 2026-10-18 | 2026-10-18T00:00:00.000Z | 281,759,794.73 | 0.05 | ok |
| CFX-USDT | conflux-token | 2026-11-18 | 2026-11-18T00:00:00.000Z | 181,362,268.18 | 0.03 | ok |
| CFX-USDT | conflux-token | 2026-12-18 | 2026-12-18T00:00:00.000Z | 172,038,690.78 | 0.03 | ok |
| CGPT-USDT | chaingpt | 2026-09-18 | 2026-09-18T00:00:00.000Z | 19,066,090.19 | 0.02 | ok |
| CGPT-USDT | chaingpt | 2026-10-18 | 2026-10-18T00:00:00.000Z | 21,076,803.1 | 0.02 | ok |
| CGPT-USDT | chaingpt | 2026-11-18 | 2026-11-18T00:00:00.000Z | 14,525,399.93 | 0.02 | ok |
| CGPT-USDT | chaingpt | 2026-12-18 | 2026-12-18T00:00:00.000Z | 9,586,155.17 | 0.01 | ok |
| CHILLGUY-USDT | chill-guy | 2026-09-18 | 2026-09-18T00:00:00.000Z | 12,624,037.12 | 0.01 | ok |
| CHILLGUY-USDT | chill-guy | 2026-10-18 | 2026-10-18T00:00:00.000Z | 10,281,981.84 | 0.01 | ok |
| CHILLGUY-USDT | chill-guy | 2026-11-18 | 2026-11-18T00:00:00.000Z | 7,545,543.42 | 0.01 | ok |
| CHILLGUY-USDT | chill-guy | 2026-12-18 | 2026-12-18T00:00:00.000Z | 6,956,318.28 | 0.01 | ok |
| CHIP-USDT | chip-2 | 2026-09-18 | 2026-09-18T00:00:00.000Z | 75,263,626.03 | 0.04 | ok |
| CHIP-USDT | chip-2 | 2026-10-18 | 2026-10-18T00:00:00.000Z | 86,308,369.97 | 0.04 | ok |
| CHIP-USDT | chip-2 | 2026-11-18 | 2026-11-18T00:00:00.000Z | 58,026,644.32 | 0.03 | ok |
| CHIP-USDT | chip-2 | 2026-12-18 | 2026-12-18T00:00:00.000Z | 34,817,497.22 | 0.02 | ok |
| CHR-USDT | chromaway | 2026-09-18 | 2026-09-18T00:00:00.000Z | 15,389,294.22 | 0.02 | ok |
| CHR-USDT | chromaway | 2026-10-18 | 2026-10-18T00:00:00.000Z | 18,537,443.34 | 0.02 | ok |
| CHR-USDT | chromaway | 2026-11-18 | 2026-11-18T00:00:00.000Z | 13,146,412.5 | 0.01 | ok |
| CHR-USDT | chromaway | 2026-12-18 | 2026-12-18T00:00:00.000Z | 10,901,146.17 | 0.01 | ok |
| CHZ-USDT | chiliz | 2026-09-18 | 2026-09-18T00:00:00.000Z | 152,709,656.79 | 0.01 | ok |
| CHZ-USDT | chiliz | 2026-10-18 | 2026-10-18T00:00:00.000Z | 147,514,412.46 | 0.01 | ok |
| CHZ-USDT | chiliz | 2026-11-18 | 2026-11-18T00:00:00.000Z | 104,281,096.06 | 0.01 | ok |
| CHZ-USDT | chiliz | 2026-12-18 | 2026-12-18T00:00:00.000Z | 70,058,203.27 | 0.01 | ok |
| CITREA-USDT | нет данных | 2026-09-18 | нет данных | нет данных | нет данных | нет данных |
| CITREA-USDT | нет данных | 2026-10-18 | нет данных | нет данных | нет данных | нет данных |
| CITREA-USDT | нет данных | 2026-11-18 | нет данных | нет данных | нет данных | нет данных |
| CITREA-USDT | нет данных | 2026-12-18 | нет данных | нет данных | нет данных | нет данных |
| CKB-USDT | nervos-network | 2026-09-18 | 2026-09-18T00:00:00.000Z | 54,562,738.59 | 0 | ok |
| CKB-USDT | nervos-network | 2026-10-18 | 2026-10-18T00:00:00.000Z | 74,843,571.6 | 0 | ok |
| CKB-USDT | nervos-network | 2026-11-18 | 2026-11-18T00:00:00.000Z | 45,319,962.52 | 0 | ok |
| CKB-USDT | nervos-network | 2026-12-18 | 2026-12-18T00:00:00.000Z | 68,138,833.35 | 0 | ok |
| CLANKER-USDT | tokenbot-2 | 2026-09-18 | 2026-09-18T00:00:00.000Z | 11,150,642.16 | 11.31 | ok |
| CLANKER-USDT | tokenbot-2 | 2026-10-18 | 2026-10-18T00:00:00.000Z | 11,163,125.93 | 11.32 | ok |
| CLANKER-USDT | tokenbot-2 | 2026-11-18 | 2026-11-18T00:00:00.000Z | 11,737,622.88 | 11.9 | ok |
| CLANKER-USDT | tokenbot-2 | 2026-12-18 | 2026-12-18T00:00:00.000Z | 8,508,055.12 | 8.63 | ok |
| CLAWDE-USDT | clawde | 2026-09-18 | нет данных | нет данных | нет данных | нет данных |
| CLAWDE-USDT | clawde | 2026-10-18 | нет данных | нет данных | нет данных | нет данных |
| CLAWDE-USDT | clawde | 2026-11-18 | нет данных | нет данных | нет данных | нет данных |
| CLAWDE-USDT | clawde | 2026-12-18 | 2026-12-18T00:00:00.000Z | 2,816,775.55 | 0 | ok |
| CLO-USDT | yei-finance | 2026-09-18 | нет данных | нет данных | нет данных | нет данных |
| CLO-USDT | yei-finance | 2026-10-18 | нет данных | нет данных | нет данных | нет данных |
| CLO-USDT | yei-finance | 2026-11-18 | нет данных | нет данных | нет данных | нет данных |
| CLO-USDT | yei-finance | 2026-12-18 | нет данных | нет данных | нет данных | нет данных |
| CNPY-USDT | canopy | 2026-09-18 | нет данных | нет данных | нет данных | нет данных |
| CNPY-USDT | canopy | 2026-10-18 | нет данных | нет данных | нет данных | нет данных |
| CNPY-USDT | canopy | 2026-11-18 | нет данных | нет данных | нет данных | нет данных |
| CNPY-USDT | canopy | 2026-12-18 | нет данных | нет данных | нет данных | нет данных |
| COAI-USDT | chainopera-ai | 2026-09-18 | 2026-09-18T00:00:00.000Z | 55,154,833.06 | 0.29 | ok |
| COAI-USDT | chainopera-ai | 2026-10-18 | 2026-10-18T00:00:00.000Z | 49,079,437.67 | 0.26 | ok |
| COAI-USDT | chainopera-ai | 2026-11-18 | 2026-11-18T00:00:00.000Z | 34,445,789.82 | 0.18 | ok |
| COAI-USDT | chainopera-ai | 2026-12-18 | 2026-12-18T00:00:00.000Z | 32,517,991.21 | 0.17 | ok |
| COLLECT-USDT | collect-on-fanable | 2026-09-18 | 2026-09-18T00:00:00.000Z | 8,989,011.52 | 0.02 | ok |
| COLLECT-USDT | collect-on-fanable | 2026-10-18 | 2026-10-18T00:00:00.000Z | 11,522,551.03 | 0.02 | ok |
| COLLECT-USDT | collect-on-fanable | 2026-11-18 | 2026-11-18T00:00:00.000Z | 14,032,538.99 | 0.03 | ok |
| COLLECT-USDT | collect-on-fanable | 2026-12-18 | 2026-12-18T00:00:00.000Z | 14,903,567.62 | 0.03 | ok |
| COMP-USDT | compound-governance-token | 2026-09-18 | 2026-09-18T00:00:00.000Z | 194,759,092.55 | 19.48 | ok |
| COMP-USDT | compound-governance-token | 2026-10-18 | 2026-10-18T00:00:00.000Z | 214,449,883.67 | 21.44 | ok |
| COMP-USDT | compound-governance-token | 2026-11-18 | 2026-11-18T00:00:00.000Z | 180,434,538.85 | 18.04 | ok |
| COMP-USDT | compound-governance-token | 2026-12-18 | 2026-12-18T00:00:00.000Z | 105,764,087.95 | 10.58 | ok |
| COOKIE-USDT | cookie | 2026-09-18 | 2026-09-18T00:00:00.000Z | 8,061,798.27 | 0.01 | ok |
| COOKIE-USDT | cookie | 2026-10-18 | 2026-10-18T00:00:00.000Z | 7,701,136.01 | 0.01 | ok |
| COOKIE-USDT | cookie | 2026-11-18 | 2026-11-18T00:00:00.000Z | 6,404,248.59 | 0.01 | ok |
| COOKIE-USDT | cookie | 2026-12-18 | 2026-12-18T00:00:00.000Z | 4,926,910.53 | 0.01 | ok |
| CORE-USDT | coredaoorg | 2026-09-18 | 2026-09-18T00:00:00.000Z | 28,110,262.82 | 0.02 | ok |
| CORE-USDT | coredaoorg | 2026-10-18 | 2026-10-18T00:00:00.000Z | 27,073,552.09 | 0.02 | ok |
| CORE-USDT | coredaoorg | 2026-11-18 | 2026-11-18T00:00:00.000Z | 15,202,018.19 | 0.01 | ok |
| CORE-USDT | coredaoorg | 2026-12-18 | 2026-12-18T00:00:00.000Z | 8,222,946.21 | 0.01 | ok |
| COTI-USDT | coti | 2026-09-18 | 2026-09-18T00:00:00.000Z | 75,459,689.55 | 0.03 | ok |
| COTI-USDT | coti | 2026-10-18 | 2026-10-18T00:00:00.000Z | 32,771,847.79 | 0.01 | ok |
| COTI-USDT | coti | 2026-11-18 | 2026-11-18T00:00:00.000Z | 25,600,519.79 | 0.01 | ok |
| COTI-USDT | coti | 2026-12-18 | 2026-12-18T00:00:00.000Z | 17,049,596.78 | 0.01 | ok |
| COW-USDT | cow-protocol | 2026-09-18 | 2026-09-18T00:00:00.000Z | 77,037,401.37 | 0.13 | ok |
| COW-USDT | cow-protocol | 2026-10-18 | 2026-10-18T00:00:00.000Z | 74,898,192.18 | 0.13 | ok |
| COW-USDT | cow-protocol | 2026-11-18 | 2026-11-18T00:00:00.000Z | 54,850,872.34 | 0.1 | ok |
| COW-USDT | cow-protocol | 2026-12-18 | 2026-12-18T00:00:00.000Z | 48,619,187.51 | 0.08 | ok |
| CP-USDT | cluster-protocol | 2026-09-18 | 2026-09-18T00:00:00.000Z | 17,005,178.57 | 0.01 | ok |
| CP-USDT | cluster-protocol | 2026-10-18 | 2026-10-18T00:00:00.000Z | 12,463,423.1 | 0.01 | ok |
| CP-USDT | cluster-protocol | 2026-11-18 | 2026-11-18T00:00:00.000Z | 8,155,496.18 | 0.01 | ok |
| CP-USDT | cluster-protocol | 2026-12-18 | 2026-12-18T00:00:00.000Z | 5,950,119.51 | 0 | ok |
| CRO-USDT | crypto-com-chain | 2026-09-18 | 2026-09-18T00:00:00.000Z | 2,887,286,810.63 | 0.06 | ok |
| CRO-USDT | crypto-com-chain | 2026-10-18 | 2026-10-18T00:00:00.000Z | 2,888,823,972.65 | 0.06 | ok |
| CRO-USDT | crypto-com-chain | 2026-11-18 | 2026-11-18T00:00:00.000Z | 2,302,710,347.15 | 0.04 | ok |
| CRO-USDT | crypto-com-chain | 2026-12-18 | 2026-12-18T00:00:00.000Z | 1,845,358,896.72 | 0.03 | ok |
| CROSS-USDT | нет данных | 2026-09-18 | нет данных | нет данных | нет данных | нет данных |
| CROSS-USDT | нет данных | 2026-10-18 | нет данных | нет данных | нет данных | нет данных |
| CROSS-USDT | нет данных | 2026-11-18 | нет данных | нет данных | нет данных | нет данных |
| CROSS-USDT | нет данных | 2026-12-18 | нет данных | нет данных | нет данных | нет данных |
| CRV-USDT | curve-dao-token | 2026-09-18 | 2026-09-18T00:00:00.000Z | 510,677,922.77 | 0.33 | ok |
| CRV-USDT | curve-dao-token | 2026-10-18 | 2026-10-18T00:00:00.000Z | 546,356,226.5 | 0.35 | ok |
| CRV-USDT | curve-dao-token | 2026-11-18 | 2026-11-18T00:00:00.000Z | 332,900,349.79 | 0.21 | ok |
| CRV-USDT | curve-dao-token | 2026-12-18 | 2026-12-18T00:00:00.000Z | 206,769,381.04 | 0.13 | ok |
| CT-USDT | concrete | 2026-09-18 | нет данных | нет данных | нет данных | нет данных |
| CT-USDT | concrete | 2026-10-18 | 2026-10-18T00:00:00.000Z | 0 | 0.33 | ok |
| CT-USDT | concrete | 2026-11-18 | 2026-11-18T00:00:00.000Z | 21,531,809.75 | 0.11 | ok |
| CT-USDT | concrete | 2026-12-18 | 2026-12-18T00:00:00.000Z | 27,387,873.02 | 0.14 | ok |
| CTK-USDT | certik | 2026-09-18 | 2026-09-18T00:00:00.000Z | 19,779,235.84 | 0.12 | ok |
| CTK-USDT | certik | 2026-10-18 | 2026-10-18T00:00:00.000Z | 19,040,996.45 | 0.12 | ok |
| CTK-USDT | certik | 2026-11-18 | 2026-11-18T00:00:00.000Z | 12,775,175.56 | 0.08 | ok |
| CTK-USDT | certik | 2026-12-18 | 2026-12-18T00:00:00.000Z | 10,025,050.36 | 0.06 | ok |
| CTSI-USDT | cartesi | 2026-09-18 | 2026-09-18T00:00:00.000Z | 23,615,031.18 | 0.02 | ok |
| CTSI-USDT | cartesi | 2026-10-18 | 2026-10-18T00:00:00.000Z | 30,155,503.93 | 0.03 | ok |
| CTSI-USDT | cartesi | 2026-11-18 | 2026-11-18T00:00:00.000Z | 20,852,897.53 | 0.02 | ok |
| CTSI-USDT | cartesi | 2026-12-18 | 2026-12-18T00:00:00.000Z | 16,418,142.2 | 0.02 | ok |
| CVC-USDT | civic | 2026-09-18 | 2026-09-18T00:00:00.000Z | 26,468,318.47 | 0.03 | ok |
| CVC-USDT | civic | 2026-10-18 | 2026-10-18T00:00:00.000Z | 22,253,009.08 | 0.02 | ok |
| CVC-USDT | civic | 2026-11-18 | 2026-11-18T00:00:00.000Z | 18,115,270.8 | 0.02 | ok |
| CVC-USDT | civic | 2026-12-18 | 2026-12-18T00:00:00.000Z | 10,737,909.27 | 0.01 | ok |
| CVX-USDT | convex-finance | 2026-09-18 | 2026-09-18T00:00:00.000Z | 178,169,440.99 | 1.91 | ok |
| CVX-USDT | convex-finance | 2026-10-18 | 2026-10-18T00:00:00.000Z | 178,404,295.1 | 1.91 | ok |
| CVX-USDT | convex-finance | 2026-11-18 | 2026-11-18T00:00:00.000Z | 134,468,502.75 | 1.44 | ok |
| CVX-USDT | convex-finance | 2026-12-18 | 2026-12-18T00:00:00.000Z | 80,096,901.51 | 0.86 | ok |
| CYBER-USDT | cyberconnect | 2026-09-18 | 2026-09-18T00:00:00.000Z | 17,134,307.11 | 0.28 | ok |
| CYBER-USDT | cyberconnect | 2026-10-18 | 2026-10-18T00:00:00.000Z | 19,811,478.81 | 0.32 | ok |
| CYBER-USDT | cyberconnect | 2026-11-18 | 2026-11-18T00:00:00.000Z | 13,266,926.81 | 0.22 | ok |
| CYBER-USDT | cyberconnect | 2026-12-18 | 2026-12-18T00:00:00.000Z | 9,802,588.59 | 0.16 | ok |
| CYBERLEEK-USDT | cyberleek | 2026-09-18 | 2026-09-18T00:00:00.000Z | 420,815.42 | 0 | ok |
| CYBERLEEK-USDT | cyberleek | 2026-10-18 | 2026-10-18T00:00:00.000Z | 1,413,500.73 | 0 | ok |
| CYBERLEEK-USDT | cyberleek | 2026-11-18 | 2026-11-18T00:00:00.000Z | 1,241,370.27 | 0 | ok |
| CYBERLEEK-USDT | cyberleek | 2026-12-18 | 2026-12-18T00:00:00.000Z | 454,555.78 | 0 | ok |
| CYS-USDT | cysic | 2026-09-18 | 2026-09-18T00:00:00.000Z | 22,237,295.67 | 0.14 | ok |
| CYS-USDT | cysic | 2026-10-18 | 2026-10-18T00:00:00.000Z | 20,411,461.84 | 0.13 | ok |
| CYS-USDT | cysic | 2026-11-18 | 2026-11-18T00:00:00.000Z | 9,839,104.12 | 0.06 | ok |
| CYS-USDT | cysic | 2026-12-18 | 2026-12-18T00:00:00.000Z | 5,781,140.14 | 0.04 | ok |
| DASH-USDT | dash | 2026-09-18 | 2026-09-18T00:00:00.000Z | 783,027,226.83 | 61.02 | ok |
| DASH-USDT | dash | 2026-10-18 | 2026-10-18T00:00:00.000Z | 623,828,658.2 | 48.49 | ok |
| DASH-USDT | dash | 2026-11-18 | 2026-11-18T00:00:00.000Z | 498,883,561.02 | 38.68 | ok |
| DASH-USDT | dash | 2026-12-18 | 2026-12-18T00:00:00.000Z | 356,947,745.43 | 27.74 | ok |
| DATANETWORK-USDT | нет данных | 2026-09-18 | нет данных | нет данных | нет данных | нет данных |
| DATANETWORK-USDT | нет данных | 2026-10-18 | нет данных | нет данных | нет данных | нет данных |
| DATANETWORK-USDT | нет данных | 2026-11-18 | нет данных | нет данных | нет данных | нет данных |
| DATANETWORK-USDT | нет данных | 2026-12-18 | нет данных | нет данных | нет данных | нет данных |
| DCTY-USDT | dacitycoin | 2026-09-18 | нет данных | нет данных | нет данных | нет данных |
| DCTY-USDT | dacitycoin | 2026-10-18 | нет данных | нет данных | нет данных | нет данных |
| DCTY-USDT | dacitycoin | 2026-11-18 | нет данных | нет данных | нет данных | нет данных |
| DCTY-USDT | dacitycoin | 2026-12-18 | 2026-12-18T00:00:00.000Z | 308,563.17 | 0 | ok |
| DEEP-USDT | deep | 2026-09-18 | 2026-09-18T00:00:00.000Z | 37,840,743.54 | 0.02 | ok |
| DEEP-USDT | deep | 2026-10-18 | 2026-10-18T00:00:00.000Z | 51,959,048.71 | 0.02 | ok |
| DEEP-USDT | deep | 2026-11-18 | 2026-11-18T00:00:00.000Z | 32,578,289.04 | 0.01 | ok |
| DEEP-USDT | deep | 2026-12-18 | 2026-12-18T00:00:00.000Z | 23,824,598.88 | 0.01 | ok |
| DEXE-USDT | dexe | 2026-09-18 | 2026-09-18T00:00:00.000Z | 63,828,479.76 | 1.81 | ok |
| DEXE-USDT | dexe | 2026-10-18 | 2026-10-18T00:00:00.000Z | 62,216,394.52 | 1.76 | ok |
| DEXE-USDT | dexe | 2026-11-18 | 2026-11-18T00:00:00.000Z | 40,448,185.31 | 1.15 | ok |
| DEXE-USDT | dexe | 2026-12-18 | 2026-12-18T00:00:00.000Z | 31,045,189.43 | 0.88 | ok |
| DGAI-USDT | dgrid-ai | 2026-09-18 | 2026-09-18T00:00:00.000Z | 138,807,743.3 | 0.93 | ok |
| DGAI-USDT | dgrid-ai | 2026-10-18 | 2026-10-18T00:00:00.000Z | 122,455,215.81 | 0.82 | ok |
| DGAI-USDT | dgrid-ai | 2026-11-18 | 2026-11-18T00:00:00.000Z | 103,305,813.97 | 0.69 | ok |
| DGAI-USDT | dgrid-ai | 2026-12-18 | 2026-12-18T00:00:00.000Z | 136,085,840.45 | 0.82 | ok |
| DIA-USDT | dia-data | 2026-09-18 | 2026-09-18T00:00:00.000Z | 14,526,422.84 | 0.12 | ok |
| DIA-USDT | dia-data | 2026-10-18 | 2026-10-18T00:00:00.000Z | 19,323,144.31 | 0.16 | ok |
| DIA-USDT | dia-data | 2026-11-18 | 2026-11-18T00:00:00.000Z | 14,403,196.44 | 0.12 | ok |
| DIA-USDT | dia-data | 2026-12-18 | 2026-12-18T00:00:00.000Z | 12,497,247.49 | 0.1 | ok |
| DNA-USDT | neosoul | 2026-09-18 | нет данных | нет данных | нет данных | нет данных |
| DNA-USDT | neosoul | 2026-10-18 | 2026-10-18T00:00:00.000Z | 33,811,158.4 | 0.26 | ok |
| DNA-USDT | neosoul | 2026-11-18 | 2026-11-18T00:00:00.000Z | 21,528,357.52 | 0.17 | ok |
| DNA-USDT | neosoul | 2026-12-18 | 2026-12-18T00:00:00.000Z | 18,199,994.92 | 0.14 | ok |
| DOGS-USDT | dogs-2 | 2026-09-18 | 2026-09-18T00:00:00.000Z | 23,977,561.94 | 0 | ok |
| DOGS-USDT | dogs-2 | 2026-10-18 | 2026-10-18T00:00:00.000Z | 20,226,147.07 | 0 | ok |
| DOGS-USDT | dogs-2 | 2026-11-18 | 2026-11-18T00:00:00.000Z | 13,924,559 | 0 | ok |
| DOGS-USDT | dogs-2 | 2026-12-18 | 2026-12-18T00:00:00.000Z | 10,942,316.67 | 0 | ok |
| DOLO-USDT | dolomite | 2026-09-18 | 2026-09-18T00:00:00.000Z | 12,499,160.43 | 0.02 | ok |
| DOLO-USDT | dolomite | 2026-10-18 | 2026-10-18T00:00:00.000Z | 12,565,849.89 | 0.02 | ok |
| DOLO-USDT | dolomite | 2026-11-18 | 2026-11-18T00:00:00.000Z | 10,252,323.61 | 0.02 | ok |
| DOLO-USDT | dolomite | 2026-12-18 | 2026-12-18T00:00:00.000Z | 7,640,477.98 | 0.01 | ok |
| DOOD-USDT | doodles | 2026-09-18 | 2026-09-18T00:00:00.000Z | 12,569,754.99 | 0 | ok |
| DOOD-USDT | doodles | 2026-10-18 | 2026-10-18T00:00:00.000Z | 10,568,941.61 | 0 | ok |
| DOOD-USDT | doodles | 2026-11-18 | 2026-11-18T00:00:00.000Z | 11,103,521.93 | 0 | ok |
| DOOD-USDT | doodles | 2026-12-18 | 2026-12-18T00:00:00.000Z | 8,339,497.22 | 0 | ok |
| DOS-USDT | dappos | 2026-09-18 | 2026-09-18T00:00:00.000Z | 40,460,666.2 | 0.2 | ok |
| DOS-USDT | dappos | 2026-10-18 | 2026-10-18T00:00:00.000Z | 36,470,812.68 | 0.18 | ok |
| DOS-USDT | dappos | 2026-11-18 | 2026-11-18T00:00:00.000Z | 30,735,450.88 | 0.15 | ok |
| DOS-USDT | dappos | 2026-12-18 | 2026-12-18T00:00:00.000Z | 10,212,888.74 | 0.05 | ok |
| DOT-USDT | polkadot | 2026-09-18 | 2026-09-18T00:00:00.000Z | 1,837,459,459.69 | 1.08 | ok |
| DOT-USDT | polkadot | 2026-10-18 | 2026-10-18T00:00:00.000Z | 1,903,674,580.95 | 1.11 | ok |
| DOT-USDT | polkadot | 2026-11-18 | 2026-11-18T00:00:00.000Z | 1,273,235,173.15 | 0.74 | ok |
| DOT-USDT | polkadot | 2026-12-18 | 2026-12-18T00:00:00.000Z | 978,884,889.32 | 0.57 | ok |
| DRIFT-USDT | drift-protocol | 2026-09-18 | 2026-09-18T00:00:00.000Z | 10,899,231.15 | 0.02 | ok |
| DRIFT-USDT | drift-protocol | 2026-10-18 | 2026-10-18T00:00:00.000Z | 11,336,817.65 | 0.02 | ok |
| DRIFT-USDT | drift-protocol | 2026-11-18 | 2026-11-18T00:00:00.000Z | 7,184,433.49 | 0.01 | ok |
| DRIFT-USDT | drift-protocol | 2026-12-18 | 2026-12-18T00:00:00.000Z | 4,254,019.93 | 0.01 | ok |
| DRV-USDT | derive | 2026-09-18 | 2026-09-18T00:00:00.000Z | 254,836,970.24 | 0.25 | ok |
| DRV-USDT | derive | 2026-10-18 | 2026-10-18T00:00:00.000Z | 411,431,192.52 | 0.41 | ok |
| DRV-USDT | derive | 2026-11-18 | 2026-11-18T00:00:00.000Z | 285,939,653.36 | 0.27 | ok |
| DRV-USDT | derive | 2026-12-18 | 2026-12-18T00:00:00.000Z | 338,035,515.65 | 0.32 | ok |
| DUSK-USDT | dusk-network | 2026-09-18 | 2026-09-18T00:00:00.000Z | 43,073,701.55 | 0.07 | ok |
| DUSK-USDT | dusk-network | 2026-10-18 | 2026-10-18T00:00:00.000Z | 80,245,456.01 | 0.13 | ok |
| DUSK-USDT | dusk-network | 2026-11-18 | 2026-11-18T00:00:00.000Z | 37,905,924.51 | 0.06 | ok |
| DUSK-USDT | dusk-network | 2026-12-18 | 2026-12-18T00:00:00.000Z | 33,301,124.82 | 0.05 | ok |
| DYDX-USDT | dydx-chain | 2026-09-18 | 2026-09-18T00:00:00.000Z | 97,296,937.73 | 0.11 | ok |
| DYDX-USDT | dydx-chain | 2026-10-18 | 2026-10-18T00:00:00.000Z | 100,315,445.38 | 0.12 | ok |
| DYDX-USDT | dydx-chain | 2026-11-18 | 2026-11-18T00:00:00.000Z | 69,943,147.66 | 0.08 | ok |
| DYDX-USDT | dydx-chain | 2026-12-18 | 2026-12-18T00:00:00.000Z | 45,576,327.01 | 0.05 | ok |
| DYM-USDT | dymension | 2026-09-18 | 2026-09-18T00:00:00.000Z | 9,926,281.85 | 0.02 | ok |
| DYM-USDT | dymension | 2026-10-18 | 2026-10-18T00:00:00.000Z | 11,942,265.02 | 0.02 | ok |
| DYM-USDT | dymension | 2026-11-18 | 2026-11-18T00:00:00.000Z | 8,712,515.5 | 0.01 | ok |
| DYM-USDT | dymension | 2026-12-18 | 2026-12-18T00:00:00.000Z | 5,825,143.05 | 0.01 | ok |
| EDGEX-USDT | нет данных | 2026-09-18 | нет данных | нет данных | нет данных | нет данных |
| EDGEX-USDT | нет данных | 2026-10-18 | нет данных | нет данных | нет данных | нет данных |
| EDGEX-USDT | нет данных | 2026-11-18 | нет данных | нет данных | нет данных | нет данных |
| EDGEX-USDT | нет данных | 2026-12-18 | нет данных | нет данных | нет данных | нет данных |
| EDU-USDT | edu-coin | 2026-09-18 | 2026-09-18T00:00:00.000Z | 40,617,747.81 | 0.05 | ok |
| EDU-USDT | edu-coin | 2026-10-18 | 2026-10-18T00:00:00.000Z | 66,703,102.16 | 0.08 | ok |
| EDU-USDT | edu-coin | 2026-11-18 | 2026-11-18T00:00:00.000Z | 39,065,347.53 | 0.05 | ok |
| EDU-USDT | edu-coin | 2026-12-18 | 2026-12-18T00:00:00.000Z | 28,758,354.32 | 0.03 | ok |
| EGLD-USDT | elrond-erd-2 | 2026-09-18 | 2026-09-18T00:00:00.000Z | 120,860,919.42 | 3.92 | ok |
| EGLD-USDT | elrond-erd-2 | 2026-10-18 | 2026-10-18T00:00:00.000Z | 111,223,273.34 | 3.59 | ok |
| EGLD-USDT | elrond-erd-2 | 2026-11-18 | 2026-11-18T00:00:00.000Z | 81,240,607.76 | 2.6 | ok |
| EGLD-USDT | elrond-erd-2 | 2026-12-18 | 2026-12-18T00:00:00.000Z | 74,139,873.46 | 2.36 | ok |
| EIGEN-USDT | eigenlayer | 2026-09-18 | 2026-09-18T00:00:00.000Z | 186,619,334.9 | 0.2 | ok |
| EIGEN-USDT | eigenlayer | 2026-10-18 | 2026-10-18T00:00:00.000Z | 243,355,094.12 | 0.25 | ok |
| EIGEN-USDT | eigenlayer | 2026-11-18 | 2026-11-18T00:00:00.000Z | 134,288,665.4 | 0.13 | ok |
| EIGEN-USDT | eigenlayer | 2026-12-18 | 2026-12-18T00:00:00.000Z | 76,419,794.03 | 0.07 | ok |
| ELSA-USDT | elsa | 2026-09-18 | 2026-09-18T00:00:00.000Z | 11,534,441.78 | 0.05 | ok |
| ELSA-USDT | elsa | 2026-10-18 | 2026-10-18T00:00:00.000Z | 13,648,437.66 | 0.06 | ok |
| ELSA-USDT | elsa | 2026-11-18 | 2026-11-18T00:00:00.000Z | 17,649,801.2 | 0.06 | ok |
| ELSA-USDT | elsa | 2026-12-18 | 2026-12-18T00:00:00.000Z | 32,737,227.17 | 0.11 | ok |
| ENA-USDT | ethena | 2026-09-18 | 2026-09-18T00:00:00.000Z | 1,560,847,271.25 | 0.15 | ok |
| ENA-USDT | ethena | 2026-10-18 | 2026-10-18T00:00:00.000Z | 2,521,175,585.89 | 0.19 | ok |
| ENA-USDT | ethena | 2026-11-18 | 2026-11-18T00:00:00.000Z | 1,593,696,485.57 | 0.12 | ok |
| ENA-USDT | ethena | 2026-12-18 | 2026-12-18T00:00:00.000Z | 1,571,583,709.25 | 0.12 | ok |
| ENJ-USDT | enjincoin | 2026-09-18 | 2026-09-18T00:00:00.000Z | 51,809,590.81 | 0.03 | ok |
| ENJ-USDT | enjincoin | 2026-10-18 | 2026-10-18T00:00:00.000Z | 57,462,788.31 | 0.03 | ok |
| ENJ-USDT | enjincoin | 2026-11-18 | 2026-11-18T00:00:00.000Z | 39,331,024.4 | 0.02 | ok |
| ENJ-USDT | enjincoin | 2026-12-18 | 2026-12-18T00:00:00.000Z | 31,915,237.35 | 0.02 | ok |
| ENS-USDT | ethereum-name-service | 2026-09-18 | 2026-09-18T00:00:00.000Z | 239,913,363.29 | 5.69 | ok |
| ENS-USDT | ethereum-name-service | 2026-10-18 | 2026-10-18T00:00:00.000Z | 234,313,080.43 | 5.54 | ok |
| ENS-USDT | ethereum-name-service | 2026-11-18 | 2026-11-18T00:00:00.000Z | 167,652,718.26 | 3.96 | ok |
| ENS-USDT | ethereum-name-service | 2026-12-18 | 2026-12-18T00:00:00.000Z | 122,140,015.45 | 2.89 | ok |
| ENSO-USDT | enso | 2026-09-18 | 2026-09-18T00:00:00.000Z | 18,790,792.92 | 0.91 | ok |
| ENSO-USDT | enso | 2026-10-18 | 2026-10-18T00:00:00.000Z | 14,311,823.06 | 0.7 | ok |
| ENSO-USDT | enso | 2026-11-18 | 2026-11-18T00:00:00.000Z | 8,161,897.54 | 0.4 | ok |
| ENSO-USDT | enso | 2026-12-18 | 2026-12-18T00:00:00.000Z | 6,448,558.56 | 0.31 | ok |
| ERA-USDT | caldera | 2026-09-18 | 2026-09-18T00:00:00.000Z | 10,132,580.59 | 0.06 | ok |
| ERA-USDT | caldera | 2026-10-18 | 2026-10-18T00:00:00.000Z | 11,130,092.09 | 0.06 | ok |
| ERA-USDT | caldera | 2026-11-18 | 2026-11-18T00:00:00.000Z | 12,729,847.87 | 0.07 | ok |
| ERA-USDT | caldera | 2026-12-18 | 2026-12-18T00:00:00.000Z | 8,330,754.94 | 0.05 | ok |
| ESP-USDT | espresso | 2026-09-18 | 2026-09-18T00:00:00.000Z | 58,489,809.74 | 0.08 | ok |
| ESP-USDT | espresso | 2026-10-18 | 2026-10-18T00:00:00.000Z | 62,952,381.94 | 0.09 | ok |
| ESP-USDT | espresso | 2026-11-18 | 2026-11-18T00:00:00.000Z | 55,606,781.98 | 0.08 | ok |
| ESP-USDT | espresso | 2026-12-18 | 2026-12-18T00:00:00.000Z | 60,051,018.82 | 0.08 | ok |
| ESPORTS-USDT | yooldo-games | 2026-09-18 | 2026-09-18T00:00:00.000Z | 1,422,591.91 | 0.01 | ok |
| ESPORTS-USDT | yooldo-games | 2026-10-18 | 2026-10-18T00:00:00.000Z | 1,304,544.22 | 0.01 | ok |
| ESPORTS-USDT | yooldo-games | 2026-11-18 | 2026-11-18T00:00:00.000Z | 1,406,987.02 | 0.01 | ok |
| ESPORTS-USDT | yooldo-games | 2026-12-18 | 2026-12-18T00:00:00.000Z | 1,095,353.55 | 0.01 | ok |
| ETC-USDT | ethereum-classic | 2026-09-18 | 2026-09-18T00:00:00.000Z | 1,187,799,461.49 | 7.51 | ok |
| ETC-USDT | ethereum-classic | 2026-10-18 | 2026-10-18T00:00:00.000Z | 1,237,639,640.36 | 7.79 | ok |
| ETC-USDT | ethereum-classic | 2026-11-18 | 2026-11-18T00:00:00.000Z | 957,107,898.15 | 6.02 | ok |
| ETC-USDT | ethereum-classic | 2026-12-18 | 2026-12-18T00:00:00.000Z | 745,450,219.34 | 4.68 | ok |
| ETCHY-USDT | etchy | 2026-09-18 | нет данных | нет данных | нет данных | нет данных |
| ETCHY-USDT | etchy | 2026-10-18 | нет данных | нет данных | нет данных | нет данных |
| ETCHY-USDT | etchy | 2026-11-18 | нет данных | нет данных | нет данных | нет данных |
| ETCHY-USDT | etchy | 2026-12-18 | 2026-12-18T00:00:00.000Z | 3,795,299.33 | 0 | ok |
| ETHFI-USDT | ether-fi | 2026-09-18 | 2026-09-18T00:00:00.000Z | 603,275,202.53 | 0.62 | ok |
| ETHFI-USDT | ether-fi | 2026-10-18 | 2026-10-18T00:00:00.000Z | 652,858,420.77 | 0.68 | ok |
| ETHFI-USDT | ether-fi | 2026-11-18 | 2026-11-18T00:00:00.000Z | 484,974,300.07 | 0.49 | ok |
| ETHFI-USDT | ether-fi | 2026-12-18 | 2026-12-18T00:00:00.000Z | 365,366,137.73 | 0.37 | ok |
| ETHW-USDT | ethereum-pow-iou | 2026-09-18 | 2026-09-18T00:00:00.000Z | 26,727,907.4 | 0.25 | ok |
| ETHW-USDT | ethereum-pow-iou | 2026-10-18 | 2026-10-18T00:00:00.000Z | 25,958,481.71 | 0.24 | ok |
| ETHW-USDT | ethereum-pow-iou | 2026-11-18 | 2026-11-18T00:00:00.000Z | 19,386,442.82 | 0.18 | ok |
| ETHW-USDT | ethereum-pow-iou | 2026-12-18 | 2026-12-18T00:00:00.000Z | 13,777,568.61 | 0.13 | ok |
| EUL-USDT | euler | 2026-09-18 | 2026-09-18T00:00:00.000Z | 31,190,156.55 | 1.3 | ok |
| EUL-USDT | euler | 2026-10-18 | 2026-10-18T00:00:00.000Z | 27,955,636.96 | 1.16 | ok |
| EUL-USDT | euler | 2026-11-18 | 2026-11-18T00:00:00.000Z | 20,429,560.51 | 0.85 | ok |
| EUL-USDT | euler | 2026-12-18 | 2026-12-18T00:00:00.000Z | 16,873,500.16 | 0.7 | ok |
| EVAA-USDT | evaa-protocol | 2026-09-18 | 2026-09-18T00:00:00.000Z | 3,011,014.33 | 0.45 | ok |
| EVAA-USDT | evaa-protocol | 2026-10-18 | 2026-10-18T00:00:00.000Z | 3,816,625.51 | 0.58 | ok |
| EVAA-USDT | evaa-protocol | 2026-11-18 | 2026-11-18T00:00:00.000Z | 21,620,180.19 | 3.27 | ok |
| EVAA-USDT | evaa-protocol | 2026-12-18 | 2026-12-18T00:00:00.000Z | 9,160,793.7 | 0.51 | ok |
| F-USDT | synfutures | 2026-09-18 | 2026-09-18T00:00:00.000Z | 15,628,550.54 | 0 | ok |
| F-USDT | synfutures | 2026-10-18 | 2026-10-18T00:00:00.000Z | 14,864,043.8 | 0 | ok |
| F-USDT | synfutures | 2026-11-18 | 2026-11-18T00:00:00.000Z | 11,568,385.61 | 0 | ok |
| F-USDT | synfutures | 2026-12-18 | 2026-12-18T00:00:00.000Z | 10,006,877.14 | 0 | ok |
| FARTCOIN-USDT | fartcoin | 2026-09-18 | 2026-09-18T00:00:00.000Z | 145,690,048.41 | 0.15 | ok |
| FARTCOIN-USDT | fartcoin | 2026-10-18 | 2026-10-18T00:00:00.000Z | 147,629,112.93 | 0.15 | ok |
| FARTCOIN-USDT | fartcoin | 2026-11-18 | 2026-11-18T00:00:00.000Z | 92,368,757.05 | 0.09 | ok |
| FARTCOIN-USDT | fartcoin | 2026-12-18 | 2026-12-18T00:00:00.000Z | 68,006,071.78 | 0.07 | ok |
| FET-USDT | fetch-ai | 2026-09-18 | 2026-09-18T00:00:00.000Z | 402,273,687.01 | 0.17 | ok |
| FET-USDT | fetch-ai | 2026-10-18 | 2026-10-18T00:00:00.000Z | 441,671,570.17 | 0.19 | ok |
| FET-USDT | fetch-ai | 2026-11-18 | 2026-11-18T00:00:00.000Z | 308,736,390.07 | 0.13 | ok |
| FET-USDT | fetch-ai | 2026-12-18 | 2026-12-18T00:00:00.000Z | 205,679,367 | 0.09 | ok |
| FF-USDT | falcon-finance-ff | 2026-09-18 | 2026-09-18T00:00:00.000Z | 410,636,359.72 | 0.13 | ok |
| FF-USDT | falcon-finance-ff | 2026-10-18 | 2026-10-18T00:00:00.000Z | 348,315,156.06 | 0.1 | ok |
| FF-USDT | falcon-finance-ff | 2026-11-18 | 2026-11-18T00:00:00.000Z | 367,382,692.3 | 0.1 | ok |
| FF-USDT | falcon-finance-ff | 2026-12-18 | 2026-12-18T00:00:00.000Z | 169,377,298.03 | 0.05 | ok |
| FHE-USDT | mind-network | 2026-09-18 | 2026-09-18T00:00:00.000Z | 5,016,917.7 | 0.02 | ok |
| FHE-USDT | mind-network | 2026-10-18 | 2026-10-18T00:00:00.000Z | 4,458,335.58 | 0.02 | ok |
| FHE-USDT | mind-network | 2026-11-18 | 2026-11-18T00:00:00.000Z | 3,777,018.54 | 0.02 | ok |
| FHE-USDT | mind-network | 2026-12-18 | 2026-12-18T00:00:00.000Z | 4,741,711.53 | 0.02 | ok |
| FIDA-USDT | bonfida | 2026-09-18 | 2026-09-18T00:00:00.000Z | 19,108,496.66 | 0.02 | ok |
| FIDA-USDT | bonfida | 2026-10-18 | 2026-10-18T00:00:00.000Z | 18,218,107.9 | 0.02 | ok |
| FIDA-USDT | bonfida | 2026-11-18 | 2026-11-18T00:00:00.000Z | 13,566,315.86 | 0.01 | ok |
| FIDA-USDT | bonfida | 2026-12-18 | 2026-12-18T00:00:00.000Z | 10,687,033 | 0.01 | ok |
| FIGHTID-USDT | нет данных | 2026-09-18 | нет данных | нет данных | нет данных | нет данных |
| FIGHTID-USDT | нет данных | 2026-10-18 | нет данных | нет данных | нет данных | нет данных |
| FIGHTID-USDT | нет данных | 2026-11-18 | нет данных | нет данных | нет данных | нет данных |
| FIGHTID-USDT | нет данных | 2026-12-18 | нет данных | нет данных | нет данных | нет данных |
| FIL-USDT | filecoin | 2026-09-18 | 2026-09-18T00:00:00.000Z | 696,125,837.06 | 0.84 | ok |
| FIL-USDT | filecoin | 2026-10-18 | 2026-10-18T00:00:00.000Z | 889,221,531.62 | 1.06 | ok |
| FIL-USDT | filecoin | 2026-11-18 | 2026-11-18T00:00:00.000Z | 515,235,358.98 | 0.61 | ok |
| FIL-USDT | filecoin | 2026-12-18 | 2026-12-18T00:00:00.000Z | 370,062,825.76 | 0.43 | ok |
| FIONA-USDT | fiona-the-hippo | 2026-09-18 | нет данных | нет данных | нет данных | нет данных |
| FIONA-USDT | fiona-the-hippo | 2026-10-18 | нет данных | нет данных | нет данных | нет данных |
| FIONA-USDT | fiona-the-hippo | 2026-11-18 | нет данных | нет данных | нет данных | нет данных |
| FIONA-USDT | fiona-the-hippo | 2026-12-18 | 2026-12-18T00:00:00.000Z | 193,000.61 | 0 | ok |
| FLOAT-USDT | float | 2026-09-18 | нет данных | нет данных | нет данных | нет данных |
| FLOAT-USDT | float | 2026-10-18 | нет данных | нет данных | нет данных | нет данных |
| FLOAT-USDT | float | 2026-11-18 | 2026-11-18T00:00:00.000Z | 1,987,909.64 | 0 | ok |
| FLOAT-USDT | float | 2026-12-18 | 2026-12-18T00:00:00.000Z | 1,001,839.22 | 0 | ok |
| FLOCK-USDT | flock-2 | 2026-09-18 | 2026-09-18T00:00:00.000Z | 32,845,861.28 | 0.07 | ok |
| FLOCK-USDT | flock-2 | 2026-10-18 | 2026-10-18T00:00:00.000Z | 21,854,053.31 | 0.04 | ok |
| FLOCK-USDT | flock-2 | 2026-11-18 | 2026-11-18T00:00:00.000Z | 16,610,811.94 | 0.03 | ok |
| FLOCK-USDT | flock-2 | 2026-12-18 | 2026-12-18T00:00:00.000Z | 14,351,577.15 | 0.03 | ok |
| FLOKI-USDT | floki | 2026-09-18 | 2026-09-18T00:00:00.000Z | 233,432,628.96 | 0 | ok |
| FLOKI-USDT | floki | 2026-10-18 | 2026-10-18T00:00:00.000Z | 227,272,708.64 | 0 | ok |
| FLOKI-USDT | floki | 2026-11-18 | 2026-11-18T00:00:00.000Z | 175,464,313.5 | 0 | ok |
| FLOKI-USDT | floki | 2026-12-18 | 2026-12-18T00:00:00.000Z | 147,200,736.38 | 0 | ok |
| FLOW-USDT | flow | 2026-09-18 | 2026-09-18T00:00:00.000Z | 50,139,718.43 | 0.03 | ok |
| FLOW-USDT | flow | 2026-10-18 | 2026-10-18T00:00:00.000Z | 52,295,885.01 | 0.03 | ok |
| FLOW-USDT | flow | 2026-11-18 | 2026-11-18T00:00:00.000Z | 26,776,430.84 | 0.02 | ok |
| FLOW-USDT | flow | 2026-12-18 | 2026-12-18T00:00:00.000Z | 19,070,703.32 | 0.01 | ok |
| FLUID-USDT | instadapp | 2026-09-18 | 2026-09-18T00:00:00.000Z | 92,573,904.14 | 1.11 | ok |
| FLUID-USDT | instadapp | 2026-10-18 | 2026-10-18T00:00:00.000Z | 195,027,113.6 | 2.33 | ok |
| FLUID-USDT | instadapp | 2026-11-18 | 2026-11-18T00:00:00.000Z | 152,777,920.39 | 1.83 | ok |
| FLUID-USDT | instadapp | 2026-12-18 | 2026-12-18T00:00:00.000Z | 88,214,197.61 | 1.05 | ok |
| FLUX-USDT | zelcash | 2026-09-18 | 2026-09-18T00:00:00.000Z | 22,424,587.89 | 0.05 | ok |
| FLUX-USDT | zelcash | 2026-10-18 | 2026-10-18T00:00:00.000Z | 31,373,011.66 | 0.07 | ok |
| FLUX-USDT | zelcash | 2026-11-18 | 2026-11-18T00:00:00.000Z | 21,010,697.95 | 0.05 | ok |
| FLUX-USDT | zelcash | 2026-12-18 | 2026-12-18T00:00:00.000Z | 16,382,626.03 | 0.04 | ok |
| FOGO-USDT | fogo | 2026-09-18 | 2026-09-18T00:00:00.000Z | 22,921,432.85 | 0.01 | ok |
| FOGO-USDT | fogo | 2026-10-18 | 2026-10-18T00:00:00.000Z | 20,996,891.19 | 0 | ok |
| FOGO-USDT | fogo | 2026-11-18 | 2026-11-18T00:00:00.000Z | 9,521,393.99 | 0 | ok |
| FOGO-USDT | fogo | 2026-12-18 | 2026-12-18T00:00:00.000Z | 6,264,746.72 | 0 | ok |
| FOLKS-USDT | folks | 2026-09-18 | 2026-09-18T00:00:00.000Z | 38,984,919.71 | 2.17 | ok |
| FOLKS-USDT | folks | 2026-10-18 | 2026-10-18T00:00:00.000Z | 38,327,638.25 | 2.13 | ok |
| FOLKS-USDT | folks | 2026-11-18 | 2026-11-18T00:00:00.000Z | 37,369,182.3 | 2.04 | ok |
| FOLKS-USDT | folks | 2026-12-18 | 2026-12-18T00:00:00.000Z | 43,368,997.94 | 2.33 | ok |
| FORM-USDT | four | 2026-09-18 | 2026-09-18T00:00:00.000Z | 96,307,937.44 | 0.25 | ok |
| FORM-USDT | four | 2026-10-18 | 2026-10-18T00:00:00.000Z | 97,059,243.03 | 0.25 | ok |
| FORM-USDT | four | 2026-11-18 | 2026-11-18T00:00:00.000Z | 65,210,036.64 | 0.17 | ok |
| FORM-USDT | four | 2026-12-18 | 2026-12-18T00:00:00.000Z | 46,918,192.59 | 0.12 | ok |
| FRAX-USDT | frax | 2026-09-18 | 2026-09-18T00:00:00.000Z | 217,477,123.28 | 0.99 | ok |
| FRAX-USDT | frax | 2026-10-18 | 2026-10-18T00:00:00.000Z | 217,582,840.65 | 0.99 | ok |
| FRAX-USDT | frax | 2026-11-18 | 2026-11-18T00:00:00.000Z | 217,122,817.25 | 0.99 | ok |
| FRAX-USDT | frax | 2026-12-18 | 2026-12-18T00:00:00.000Z | 217,400,515.51 | 0.99 | ok |
| G-USDT | g-token | 2026-09-18 | нет данных | нет данных | нет данных | нет данных |
| G-USDT | g-token | 2026-10-18 | нет данных | нет данных | нет данных | нет данных |
| G-USDT | g-token | 2026-11-18 | нет данных | нет данных | нет данных | нет данных |
| G-USDT | g-token | 2026-12-18 | нет данных | нет данных | нет данных | нет данных |
| GALA-USDT | gala | 2026-09-18 | 2026-09-18T00:00:00.000Z | 91,981,609.38 | 0 | ok |
| GALA-USDT | gala | 2026-10-18 | 2026-10-18T00:00:00.000Z | 99,427,156.27 | 0 | ok |
| GALA-USDT | gala | 2026-11-18 | 2026-11-18T00:00:00.000Z | 70,231,127.69 | 0 | ok |
| GALA-USDT | gala | 2026-12-18 | 2026-12-18T00:00:00.000Z | 57,351,735.48 | 0 | ok |
| GAS-USDT | gas | 2026-09-18 | 2026-09-18T00:00:00.000Z | 80,556,927.74 | 1.24 | ok |
| GAS-USDT | gas | 2026-10-18 | 2026-10-18T00:00:00.000Z | 82,462,305.06 | 1.27 | ok |
| GAS-USDT | gas | 2026-11-18 | 2026-11-18T00:00:00.000Z | 64,105,237.39 | 0.98 | ok |
| GAS-USDT | gas | 2026-12-18 | 2026-12-18T00:00:00.000Z | 55,786,028.16 | 0.86 | ok |
| GENIUS-USDT | genius-3 | 2026-09-18 | 2026-09-18T00:00:00.000Z | 120,803,417.41 | 0.36 | ok |
| GENIUS-USDT | genius-3 | 2026-10-18 | 2026-10-18T00:00:00.000Z | 100,511,457.4 | 0.3 | ok |
| GENIUS-USDT | genius-3 | 2026-11-18 | 2026-11-18T00:00:00.000Z | 95,000,658.84 | 0.28 | ok |
| GENIUS-USDT | genius-3 | 2026-12-18 | 2026-12-18T00:00:00.000Z | 95,247,350.34 | 0.28 | ok |
| GENSYN-USDT | нет данных | 2026-09-18 | нет данных | нет данных | нет данных | нет данных |
| GENSYN-USDT | нет данных | 2026-10-18 | нет данных | нет данных | нет данных | нет данных |
| GENSYN-USDT | нет данных | 2026-11-18 | нет данных | нет данных | нет данных | нет данных |
| GENSYN-USDT | нет данных | 2026-12-18 | нет данных | нет данных | нет данных | нет данных |
| GIGGLE-USDT | giggle-fund | 2026-09-18 | 2026-09-18T00:00:00.000Z | 35,164,515.43 | 35.16 | ok |
| GIGGLE-USDT | giggle-fund | 2026-10-18 | 2026-10-18T00:00:00.000Z | 33,127,434.05 | 33.13 | ok |
| GIGGLE-USDT | giggle-fund | 2026-11-18 | 2026-11-18T00:00:00.000Z | 23,187,648.75 | 23.19 | ok |
| GIGGLE-USDT | giggle-fund | 2026-12-18 | 2026-12-18T00:00:00.000Z | 17,949,440.78 | 17.95 | ok |
| GLM-USDT | golem | 2026-09-18 | 2026-09-18T00:00:00.000Z | 110,737,730.87 | 0.11 | ok |
| GLM-USDT | golem | 2026-10-18 | 2026-10-18T00:00:00.000Z | 113,536,682.15 | 0.11 | ok |
| GLM-USDT | golem | 2026-11-18 | 2026-11-18T00:00:00.000Z | 96,482,106.25 | 0.1 | ok |
| GLM-USDT | golem | 2026-12-18 | 2026-12-18T00:00:00.000Z | 75,172,629.47 | 0.08 | ok |
| GMT-USDT | stepn | 2026-09-18 | 2026-09-18T00:00:00.000Z | 22,255,308.65 | 0.01 | ok |
| GMT-USDT | stepn | 2026-10-18 | 2026-10-18T00:00:00.000Z | 23,415,268.89 | 0.01 | ok |
| GMT-USDT | stepn | 2026-11-18 | 2026-11-18T00:00:00.000Z | 17,501,645.1 | 0.01 | ok |
| GMT-USDT | stepn | 2026-12-18 | 2026-12-18T00:00:00.000Z | 13,543,431.31 | 0 | ok |
| GMX-USDT | gmx | 2026-09-18 | 2026-09-18T00:00:00.000Z | 77,108,274.64 | 7.37 | ok |
| GMX-USDT | gmx | 2026-10-18 | 2026-10-18T00:00:00.000Z | 92,114,368.59 | 8.62 | ok |
| GMX-USDT | gmx | 2026-11-18 | 2026-11-18T00:00:00.000Z | 79,567,077.97 | 7.41 | ok |
| GMX-USDT | gmx | 2026-12-18 | 2026-12-18T00:00:00.000Z | 72,566,692.86 | 6.75 | ok |
| GOAT-USDT | goatseus-maximus | 2026-09-18 | 2026-09-18T00:00:00.000Z | 15,710,533.44 | 0.02 | ok |
| GOAT-USDT | goatseus-maximus | 2026-10-18 | 2026-10-18T00:00:00.000Z | 14,516,693.69 | 0.01 | ok |
| GOAT-USDT | goatseus-maximus | 2026-11-18 | 2026-11-18T00:00:00.000Z | 10,952,995.71 | 0.01 | ok |
| GOAT-USDT | goatseus-maximus | 2026-12-18 | 2026-12-18T00:00:00.000Z | 9,662,270.17 | 0.01 | ok |
| GPS-USDT | goplus-security | 2026-09-18 | 2026-09-18T00:00:00.000Z | 65,304,752.22 | 0.01 | ok |
| GPS-USDT | goplus-security | 2026-10-18 | 2026-10-18T00:00:00.000Z | 48,327,655.45 | 0.01 | ok |
| GPS-USDT | goplus-security | 2026-11-18 | 2026-11-18T00:00:00.000Z | 52,708,757.08 | 0.01 | ok |
| GPS-USDT | goplus-security | 2026-12-18 | 2026-12-18T00:00:00.000Z | 41,910,619.1 | 0.01 | ok |
| GRAMTON-USDT | нет данных | 2026-09-18 | нет данных | нет данных | нет данных | нет данных |
| GRAMTON-USDT | нет данных | 2026-10-18 | нет данных | нет данных | нет данных | нет данных |
| GRAMTON-USDT | нет данных | 2026-11-18 | нет данных | нет данных | нет данных | нет данных |
| GRAMTON-USDT | нет данных | 2026-12-18 | нет данных | нет данных | нет данных | нет данных |
| GRASS-USDT | grass | 2026-09-18 | 2026-09-18T00:00:00.000Z | 225,727,986.54 | 0.33 | ok |
| GRASS-USDT | grass | 2026-10-18 | 2026-10-18T00:00:00.000Z | 432,513,374.52 | 0.62 | ok |
| GRASS-USDT | grass | 2026-11-18 | 2026-11-18T00:00:00.000Z | 301,024,175.43 | 0.42 | ok |
| GRASS-USDT | grass | 2026-12-18 | 2026-12-18T00:00:00.000Z | 218,039,500.76 | 0.3 | ok |
| GRIFFAIN-USDT | griffain | 2026-09-18 | 2026-09-18T00:00:00.000Z | 13,873,879.58 | 0.01 | ok |
| GRIFFAIN-USDT | griffain | 2026-10-18 | 2026-10-18T00:00:00.000Z | 14,899,154.25 | 0.01 | ok |
| GRIFFAIN-USDT | griffain | 2026-11-18 | 2026-11-18T00:00:00.000Z | 9,836,093.28 | 0.01 | ok |
| GRIFFAIN-USDT | griffain | 2026-12-18 | 2026-12-18T00:00:00.000Z | 8,422,424.98 | 0.01 | ok |
| GRT-USDT | the-graph | 2026-09-18 | 2026-09-18T00:00:00.000Z | 207,249,065.48 | 0.02 | ok |
| GRT-USDT | the-graph | 2026-10-18 | 2026-10-18T00:00:00.000Z | 265,613,201.33 | 0.02 | ok |
| GRT-USDT | the-graph | 2026-11-18 | 2026-11-18T00:00:00.000Z | 193,468,695.23 | 0.02 | ok |
| GRT-USDT | the-graph | 2026-12-18 | 2026-12-18T00:00:00.000Z | 153,779,763.36 | 0.01 | ok |
| GRVT-USDT | grvt | 2026-09-18 | 2026-09-18T00:00:00.000Z | 20,468,034.61 | 0.18 | ok |
| GRVT-USDT | grvt | 2026-10-18 | 2026-10-18T00:00:00.000Z | 24,610,557.59 | 0.22 | ok |
| GRVT-USDT | grvt | 2026-11-18 | 2026-11-18T00:00:00.000Z | 19,081,232.83 | 0.17 | ok |
| GRVT-USDT | grvt | 2026-12-18 | 2026-12-18T00:00:00.000Z | 14,656,485.11 | 0.13 | ok |
| GTA6-USDT | нет данных | 2026-09-18 | нет данных | нет данных | нет данных | нет данных |
| GTA6-USDT | нет данных | 2026-10-18 | нет данных | нет данных | нет данных | нет данных |
| GTA6-USDT | нет данных | 2026-11-18 | нет данных | нет данных | нет данных | нет данных |
| GTA6-USDT | нет данных | 2026-12-18 | нет данных | нет данных | нет данных | нет данных |
| GTC-USDT | gitcoin | 2026-09-18 | 2026-09-18T00:00:00.000Z | 6,731,489.58 | 0.08 | ok |
| GTC-USDT | gitcoin | 2026-10-18 | 2026-10-18T00:00:00.000Z | 20,823,761.72 | 0.24 | ok |
| GTC-USDT | gitcoin | 2026-11-18 | 2026-11-18T00:00:00.000Z | 12,175,288.86 | 0.14 | ok |
| GTC-USDT | gitcoin | 2026-12-18 | 2026-12-18T00:00:00.000Z | 7,680,131.16 | 0.09 | ok |
| GUN-USDT | gunz | 2026-09-18 | 2026-09-18T00:00:00.000Z | 8,938,777.62 | 0 | ok |
| GUN-USDT | gunz | 2026-10-18 | 2026-10-18T00:00:00.000Z | 8,780,122.02 | 0 | ok |
| GUN-USDT | gunz | 2026-11-18 | 2026-11-18T00:00:00.000Z | 6,403,126.82 | 0 | ok |
| GUN-USDT | gunz | 2026-12-18 | 2026-12-18T00:00:00.000Z | 4,494,436.66 | 0 | ok |
| GWEI-USDT | ethgas-2 | 2026-09-18 | 2026-09-18T00:00:00.000Z | 39,923,424.63 | 0.02 | ok |
| GWEI-USDT | ethgas-2 | 2026-10-18 | 2026-10-18T00:00:00.000Z | 42,141,298.61 | 0.02 | ok |
| GWEI-USDT | ethgas-2 | 2026-11-18 | 2026-11-18T00:00:00.000Z | 30,852,790.12 | 0.02 | ok |
| GWEI-USDT | ethgas-2 | 2026-12-18 | 2026-12-18T00:00:00.000Z | 20,075,962.11 | 0.01 | ok |
| H-USDT | humanity | 2026-09-18 | 2026-09-18T00:00:00.000Z | 175,881,185.46 | 0.09 | ok |
| H-USDT | humanity | 2026-10-18 | 2026-10-18T00:00:00.000Z | 121,842,870.84 | 0.06 | ok |
| H-USDT | humanity | 2026-11-18 | 2026-11-18T00:00:00.000Z | 32,911,501.2 | 0.02 | ok |
| H-USDT | humanity | 2026-12-18 | 2026-12-18T00:00:00.000Z | 9,396,353.49 | 0 | ok |
| HAEDAL-USDT | haedal | 2026-09-18 | 2026-09-18T00:00:00.000Z | 3,639,847.69 | 0.02 | ok |
| HAEDAL-USDT | haedal | 2026-10-18 | 2026-10-18T00:00:00.000Z | 3,652,663.13 | 0.02 | ok |
| HAEDAL-USDT | haedal | 2026-11-18 | 2026-11-18T00:00:00.000Z | 4,058,832.35 | 0.02 | ok |
| HAEDAL-USDT | haedal | 2026-12-18 | 2026-12-18T00:00:00.000Z | 2,922,124.15 | 0.01 | ok |
| HAJIMI-USDT | нет данных | 2026-09-18 | нет данных | нет данных | нет данных | нет данных |
| HAJIMI-USDT | нет данных | 2026-10-18 | нет данных | нет данных | нет данных | нет данных |
| HAJIMI-USDT | нет данных | 2026-11-18 | нет данных | нет данных | нет данных | нет данных |
| HAJIMI-USDT | нет данных | 2026-12-18 | нет данных | нет данных | нет данных | нет данных |
| HANA-USDT | hana-network | 2026-09-18 | 2026-09-18T00:00:00.000Z | 3,609,376.35 | 0.02 | ok |
| HANA-USDT | hana-network | 2026-10-18 | 2026-10-18T00:00:00.000Z | 2,874,868.91 | 0.01 | ok |
| HANA-USDT | hana-network | 2026-11-18 | 2026-11-18T00:00:00.000Z | 3,034,522.6 | 0.01 | ok |
| HANA-USDT | hana-network | 2026-12-18 | 2026-12-18T00:00:00.000Z | 3,396,546.15 | 0.01 | ok |
| HBAR-USDT | hedera-hashgraph | 2026-09-18 | 2026-09-18T00:00:00.000Z | 3,267,654,015.91 | 0.07 | ok |
| HBAR-USDT | hedera-hashgraph | 2026-10-18 | 2026-10-18T00:00:00.000Z | 3,754,407,630.98 | 0.09 | ok |
| HBAR-USDT | hedera-hashgraph | 2026-11-18 | 2026-11-18T00:00:00.000Z | 2,584,640,888.96 | 0.06 | ok |
| HBAR-USDT | hedera-hashgraph | 2026-12-18 | 2026-12-18T00:00:00.000Z | 2,086,663,079.2 | 0.05 | ok |
| HEMI-USDT | hemi | 2026-09-18 | 2026-09-18T00:00:00.000Z | 21,386,857.2 | 0.01 | ok |
| HEMI-USDT | hemi | 2026-10-18 | 2026-10-18T00:00:00.000Z | 21,978,637.68 | 0.01 | ok |
| HEMI-USDT | hemi | 2026-11-18 | 2026-11-18T00:00:00.000Z | 14,751,948.18 | 0 | ok |
| HEMI-USDT | hemi | 2026-12-18 | 2026-12-18T00:00:00.000Z | 8,626,587.68 | 0 | ok |
| HIVE-USDT | hive | 2026-09-18 | 2026-09-18T00:00:00.000Z | 28,172,940.98 | 0.05 | ok |
| HIVE-USDT | hive | 2026-10-18 | 2026-10-18T00:00:00.000Z | 27,387,866.15 | 0.05 | ok |
| HIVE-USDT | hive | 2026-11-18 | 2026-11-18T00:00:00.000Z | 21,360,716.62 | 0.04 | ok |
| HIVE-USDT | hive | 2026-12-18 | 2026-12-18T00:00:00.000Z | 15,743,977.93 | 0.03 | ok |
| HMSTR-USDT | hamster-kombat | 2026-09-18 | 2026-09-18T00:00:00.000Z | 10,323,108.54 | 0 | ok |
| HMSTR-USDT | hamster-kombat | 2026-10-18 | 2026-10-18T00:00:00.000Z | 9,546,369.43 | 0 | ok |
| HMSTR-USDT | hamster-kombat | 2026-11-18 | 2026-11-18T00:00:00.000Z | 9,233,584.2 | 0 | ok |
| HMSTR-USDT | hamster-kombat | 2026-12-18 | 2026-12-18T00:00:00.000Z | 6,129,541.02 | 0 | ok |
| HOLO-USDT | holoworld | 2026-09-18 | 2026-09-18T00:00:00.000Z | 44,644,186.34 | 0.06 | ok |
| HOLO-USDT | holoworld | 2026-10-18 | 2026-10-18T00:00:00.000Z | 44,962,452.02 | 0.06 | ok |
| HOLO-USDT | holoworld | 2026-11-18 | 2026-11-18T00:00:00.000Z | 39,277,461.62 | 0.05 | ok |
| HOLO-USDT | holoworld | 2026-12-18 | 2026-12-18T00:00:00.000Z | 28,199,527.82 | 0.03 | ok |
| HOME-USDT | home | 2026-09-18 | 2026-09-18T00:00:00.000Z | 24,114,080.22 | 0.01 | ok |
| HOME-USDT | home | 2026-10-18 | 2026-10-18T00:00:00.000Z | 21,564,431.98 | 0 | ok |
| HOME-USDT | home | 2026-11-18 | 2026-11-18T00:00:00.000Z | 18,625,220.18 | 0 | ok |
| HOME-USDT | home | 2026-12-18 | 2026-12-18T00:00:00.000Z | 13,476,469.91 | 0 | ok |
| HOT-USDT | holotoken | 2026-09-18 | 2026-09-18T00:00:00.000Z | 65,911,103.38 | 0 | ok |
| HOT-USDT | holotoken | 2026-10-18 | 2026-10-18T00:00:00.000Z | 66,242,452.87 | 0 | ok |
| HOT-USDT | holotoken | 2026-11-18 | 2026-11-18T00:00:00.000Z | 59,868,512.17 | 0 | ok |
| HOT-USDT | holotoken | 2026-12-18 | 2026-12-18T00:00:00.000Z | 51,056,751.68 | 0 | ok |
| HUMA-USDT | huma-finance | 2026-09-18 | 2026-09-18T00:00:00.000Z | 42,673,912.92 | 0.02 | ok |
| HUMA-USDT | huma-finance | 2026-10-18 | 2026-10-18T00:00:00.000Z | 49,076,076.97 | 0.03 | ok |
| HUMA-USDT | huma-finance | 2026-11-18 | 2026-11-18T00:00:00.000Z | 12,900,833.7 | 0.01 | ok |
| HUMA-USDT | huma-finance | 2026-12-18 | 2026-12-18T00:00:00.000Z | 8,570,726.46 | 0 | ok |
| HYPE-USDT | hyperliquid | 2026-09-18 | 2026-09-18T00:00:00.000Z | 18,922,029,532.99 | 85.06 | ok |
| HYPE-USDT | hyperliquid | 2026-10-18 | 2026-10-18T00:00:00.000Z | 17,347,044,732.37 | 77.98 | ok |
| HYPE-USDT | hyperliquid | 2026-11-18 | 2026-11-18T00:00:00.000Z | 16,628,165,151.65 | 69.95 | ok |
| HYPE-USDT | hyperliquid | 2026-12-18 | 2026-12-18T00:00:00.000Z | 14,863,666,444.17 | 62.58 | ok |
| HYPERLANE-USDT | нет данных | 2026-09-18 | нет данных | нет данных | нет данных | нет данных |
| HYPERLANE-USDT | нет данных | 2026-10-18 | нет данных | нет данных | нет данных | нет данных |
| HYPERLANE-USDT | нет данных | 2026-11-18 | нет данных | нет данных | нет данных | нет данных |
| HYPERLANE-USDT | нет данных | 2026-12-18 | нет данных | нет данных | нет данных | нет данных |
| ICEBERG-USDT | нет данных | 2026-09-18 | нет данных | нет данных | нет данных | нет данных |
| ICEBERG-USDT | нет данных | 2026-10-18 | нет данных | нет данных | нет данных | нет данных |
| ICEBERG-USDT | нет данных | 2026-11-18 | нет данных | нет данных | нет данных | нет данных |
| ICEBERG-USDT | нет данных | 2026-12-18 | нет данных | нет данных | нет данных | нет данных |
| ICNT-USDT | impossible-cloud-network-token | 2026-09-18 | 2026-09-18T00:00:00.000Z | 22,618,697.05 | 0.09 | ok |
| ICNT-USDT | impossible-cloud-network-token | 2026-10-18 | 2026-10-18T00:00:00.000Z | 43,072,046.4 | 0.17 | ok |
| ICNT-USDT | impossible-cloud-network-token | 2026-11-18 | 2026-11-18T00:00:00.000Z | 70,080,795.51 | 0.28 | ok |
| ICNT-USDT | impossible-cloud-network-token | 2026-12-18 | 2026-12-18T00:00:00.000Z | 114,121,923.72 | 0.45 | ok |
| ICP-USDT | internet-computer | 2026-09-18 | 2026-09-18T00:00:00.000Z | 1,467,042,842.93 | 2.63 | ok |
| ICP-USDT | internet-computer | 2026-10-18 | 2026-10-18T00:00:00.000Z | 1,636,228,584.63 | 2.93 | ok |
| ICP-USDT | internet-computer | 2026-11-18 | 2026-11-18T00:00:00.000Z | 1,284,230,461.52 | 2.3 | ok |
| ICP-USDT | internet-computer | 2026-12-18 | 2026-12-18T00:00:00.000Z | 808,441,349.69 | 1.44 | ok |
| ID-USDT | space-id | 2026-09-18 | 2026-09-18T00:00:00.000Z | 47,234,657.45 | 0.03 | ok |
| ID-USDT | space-id | 2026-10-18 | 2026-10-18T00:00:00.000Z | 49,194,191.14 | 0.03 | ok |
| ID-USDT | space-id | 2026-11-18 | 2026-11-18T00:00:00.000Z | 33,555,435.89 | 0.02 | ok |
| ID-USDT | space-id | 2026-12-18 | 2026-12-18T00:00:00.000Z | 28,185,703.47 | 0.02 | ok |
| IDOL-USDT | meet48 | 2026-09-18 | 2026-09-18T00:00:00.000Z | 21,593,769.79 | 0.01 | ok |
| IDOL-USDT | meet48 | 2026-10-18 | 2026-10-18T00:00:00.000Z | 16,158,605.7 | 0.01 | ok |
| IDOL-USDT | meet48 | 2026-11-18 | 2026-11-18T00:00:00.000Z | 43,263,851.16 | 0.02 | ok |
| IDOL-USDT | meet48 | 2026-12-18 | 2026-12-18T00:00:00.000Z | 57,210,732.63 | 0.03 | ok |
| ILV-USDT | illuvium | 2026-09-18 | 2026-09-18T00:00:00.000Z | 27,915,264.31 | 3.37 | ok |
| ILV-USDT | illuvium | 2026-10-18 | 2026-10-18T00:00:00.000Z | 27,987,252.13 | 3.38 | ok |
| ILV-USDT | illuvium | 2026-11-18 | 2026-11-18T00:00:00.000Z | 20,074,851.87 | 2.42 | ok |
| ILV-USDT | illuvium | 2026-12-18 | 2026-12-18T00:00:00.000Z | 16,254,233.73 | 1.96 | ok |
| IMX-USDT | immutable-x | 2026-09-18 | 2026-09-18T00:00:00.000Z | 106,505,692.37 | 0.12 | ok |
| IMX-USDT | immutable-x | 2026-10-18 | 2026-10-18T00:00:00.000Z | 141,975,792.18 | 0.16 | ok |
| IMX-USDT | immutable-x | 2026-11-18 | 2026-11-18T00:00:00.000Z | 90,419,558.8 | 0.1 | ok |
| IMX-USDT | immutable-x | 2026-12-18 | 2026-12-18T00:00:00.000Z | 65,429,722.62 | 0.07 | ok |
| IN-USDT | infinit | 2026-09-18 | 2026-09-18T00:00:00.000Z | 10,599,595.62 | 0.03 | ok |
| IN-USDT | infinit | 2026-10-18 | 2026-10-18T00:00:00.000Z | 9,593,342.2 | 0.03 | ok |
| IN-USDT | infinit | 2026-11-18 | 2026-11-18T00:00:00.000Z | 7,712,149.6 | 0.02 | ok |
| IN-USDT | infinit | 2026-12-18 | 2026-12-18T00:00:00.000Z | 5,320,189.86 | 0.02 | ok |
| INIT-USDT | initia | 2026-09-18 | 2026-09-18T00:00:00.000Z | 15,795,595.26 | 0.08 | ok |
| INIT-USDT | initia | 2026-10-18 | 2026-10-18T00:00:00.000Z | 26,091,187.3 | 0.12 | ok |
| INIT-USDT | initia | 2026-11-18 | 2026-11-18T00:00:00.000Z | 22,313,492.16 | 0.1 | ok |
| INIT-USDT | initia | 2026-12-18 | 2026-12-18T00:00:00.000Z | 53,264,744.55 | 0.24 | ok |
| INJ-USDT | injective-protocol | 2026-09-18 | 2026-09-18T00:00:00.000Z | 571,704,934.61 | 5.72 | ok |
| INJ-USDT | injective-protocol | 2026-10-18 | 2026-10-18T00:00:00.000Z | 859,067,403.56 | 8.59 | ok |
| INJ-USDT | injective-protocol | 2026-11-18 | 2026-11-18T00:00:00.000Z | 741,597,884.09 | 7.42 | ok |
| INJ-USDT | injective-protocol | 2026-12-18 | 2026-12-18T00:00:00.000Z | 473,999,147.65 | 4.74 | ok |
| INX-USDT | infinex-2 | 2026-09-18 | 2026-09-18T00:00:00.000Z | 11,518,227.56 | 0.01 | ok |
| INX-USDT | infinex-2 | 2026-10-18 | 2026-10-18T00:00:00.000Z | 8,545,806.32 | 0 | ok |
| INX-USDT | infinex-2 | 2026-11-18 | 2026-11-18T00:00:00.000Z | 7,137,099.98 | 0 | ok |
| INX-USDT | infinex-2 | 2026-12-18 | 2026-12-18T00:00:00.000Z | 5,907,150.3 | 0 | ok |
| IO-USDT | io | 2026-09-18 | нет данных | нет данных | нет данных | нет данных |
| IO-USDT | io | 2026-10-18 | нет данных | нет данных | нет данных | нет данных |
| IO-USDT | io | 2026-11-18 | нет данных | нет данных | нет данных | нет данных |
| IO-USDT | io | 2026-12-18 | нет данных | нет данных | нет данных | нет данных |
| IOST-USDT | iostoken | 2026-09-18 | нет данных | нет данных | нет данных | нет данных |
| IOST-USDT | iostoken | 2026-10-18 | нет данных | нет данных | нет данных | нет данных |
| IOST-USDT | iostoken | 2026-11-18 | нет данных | нет данных | нет данных | нет данных |
| IOST-USDT | iostoken | 2026-12-18 | нет данных | нет данных | нет данных | нет данных |
| IOTA-USDT | iota | 2026-09-18 | 2026-09-18T00:00:00.000Z | 190,426,665.9 | 0.04 | ok |
| IOTA-USDT | iota | 2026-10-18 | 2026-10-18T00:00:00.000Z | 218,404,962.01 | 0.05 | ok |
| IOTA-USDT | iota | 2026-11-18 | 2026-11-18T00:00:00.000Z | 155,976,039.11 | 0.03 | ok |
| IOTA-USDT | iota | 2026-12-18 | 2026-12-18T00:00:00.000Z | 122,013,457.69 | 0.03 | ok |
| IOTX-USDT | iotex | 2026-09-18 | 2026-09-18T00:00:00.000Z | 27,285,330.28 | 0 | ok |
| IOTX-USDT | iotex | 2026-10-18 | 2026-10-18T00:00:00.000Z | 36,404,182.53 | 0 | ok |
| IOTX-USDT | iotex | 2026-11-18 | 2026-11-18T00:00:00.000Z | 23,593,979.18 | 0 | ok |
| IOTX-USDT | iotex | 2026-12-18 | 2026-12-18T00:00:00.000Z | 30,370,855.64 | 0 | ok |
| IRYS-USDT | irys | 2026-09-18 | 2026-09-18T00:00:00.000Z | 27,109,467.91 | 0.01 | ok |
| IRYS-USDT | irys | 2026-10-18 | 2026-10-18T00:00:00.000Z | 25,552,056.49 | 0.01 | ok |
| IRYS-USDT | irys | 2026-11-18 | 2026-11-18T00:00:00.000Z | 29,589,499.95 | 0.01 | ok |
| IRYS-USDT | irys | 2026-12-18 | 2026-12-18T00:00:00.000Z | 24,204,640.24 | 0.01 | ok |
| JASMY-USDT | jasmycoin | 2026-09-18 | 2026-09-18T00:00:00.000Z | 191,734,613.38 | 0 | ok |
| JASMY-USDT | jasmycoin | 2026-10-18 | 2026-10-18T00:00:00.000Z | 225,454,485.32 | 0 | ok |
| JASMY-USDT | jasmycoin | 2026-11-18 | 2026-11-18T00:00:00.000Z | 164,596,877.75 | 0 | ok |
| JASMY-USDT | jasmycoin | 2026-12-18 | 2026-12-18T00:00:00.000Z | 133,528,206.76 | 0 | ok |
| JCT-USDT | janction | 2026-09-18 | 2026-09-18T00:00:00.000Z | 18,720,716.05 | 0 | ok |
| JCT-USDT | janction | 2026-10-18 | 2026-10-18T00:00:00.000Z | 22,097,422.04 | 0 | ok |
| JCT-USDT | janction | 2026-11-18 | 2026-11-18T00:00:00.000Z | 23,713,991.95 | 0 | ok |
| JCT-USDT | janction | 2026-12-18 | 2026-12-18T00:00:00.000Z | 8,954,445.07 | 0 | ok |
| JOE-USDT | joe | 2026-09-18 | 2026-09-18T00:00:00.000Z | 13,223,747.8 | 0.03 | ok |
| JOE-USDT | joe | 2026-10-18 | 2026-10-18T00:00:00.000Z | 14,869,328.09 | 0.03 | ok |
| JOE-USDT | joe | 2026-11-18 | 2026-11-18T00:00:00.000Z | 10,098,876 | 0.02 | ok |
| JOE-USDT | joe | 2026-12-18 | 2026-12-18T00:00:00.000Z | 11,190,671.66 | 0.02 | ok |
| JST-USDT | just | 2026-09-18 | 2026-09-18T00:00:00.000Z | 932,436,320.63 | 0.11 | ok |
| JST-USDT | just | 2026-10-18 | 2026-10-18T00:00:00.000Z | 1,087,116,356.29 | 0.14 | ok |
| JST-USDT | just | 2026-11-18 | 2026-11-18T00:00:00.000Z | 1,153,502,096.53 | 0.14 | ok |
| JST-USDT | just | 2026-12-18 | 2026-12-18T00:00:00.000Z | 1,286,897,411.44 | 0.16 | ok |
| JTO-USDT | jito-governance-token | 2026-09-18 | 2026-09-18T00:00:00.000Z | 232,869,836.53 | 0.45 | ok |
| JTO-USDT | jito-governance-token | 2026-10-18 | 2026-10-18T00:00:00.000Z | 238,785,365.82 | 0.45 | ok |
| JTO-USDT | jito-governance-token | 2026-11-18 | 2026-11-18T00:00:00.000Z | 144,792,098.3 | 0.27 | ok |
| JTO-USDT | jito-governance-token | 2026-12-18 | 2026-12-18T00:00:00.000Z | 82,106,727.81 | 0.15 | ok |
| JUP-USDT | jupiter-exchange-solana | 2026-09-18 | 2026-09-18T00:00:00.000Z | 789,048,801.06 | 0.24 | ok |
| JUP-USDT | jupiter-exchange-solana | 2026-10-18 | 2026-10-18T00:00:00.000Z | 970,478,124.98 | 0.29 | ok |
| JUP-USDT | jupiter-exchange-solana | 2026-11-18 | 2026-11-18T00:00:00.000Z | 871,384,334.52 | 0.26 | ok |
| JUP-USDT | jupiter-exchange-solana | 2026-12-18 | 2026-12-18T00:00:00.000Z | 639,236,353.84 | 0.19 | ok |
| KAIA-USDT | kaia | 2026-09-18 | 2026-09-18T00:00:00.000Z | 184,434,186.06 | 0.03 | ok |
| KAIA-USDT | kaia | 2026-10-18 | 2026-10-18T00:00:00.000Z | 283,023,498.62 | 0.04 | ok |
| KAIA-USDT | kaia | 2026-11-18 | 2026-11-18T00:00:00.000Z | 195,630,560.6 | 0.03 | ok |
| KAIA-USDT | kaia | 2026-12-18 | 2026-12-18T00:00:00.000Z | 182,631,391.67 | 0.03 | ok |
| KAITO-USDT | kaito | 2026-09-18 | 2026-09-18T00:00:00.000Z | 73,264,961.19 | 0.3 | ok |
| KAITO-USDT | kaito | 2026-10-18 | 2026-10-18T00:00:00.000Z | 68,856,783.67 | 0.29 | ok |
| KAITO-USDT | kaito | 2026-11-18 | 2026-11-18T00:00:00.000Z | 44,509,151.12 | 0.18 | ok |
| KAITO-USDT | kaito | 2026-12-18 | 2026-12-18T00:00:00.000Z | 26,256,530.05 | 0.11 | ok |
| KAS-USDT | kaspa | 2026-09-18 | 2026-09-18T00:00:00.000Z | 936,450,348.94 | 0.03 | ok |
| KAS-USDT | kaspa | 2026-10-18 | 2026-10-18T00:00:00.000Z | 980,435,617.31 | 0.04 | ok |
| KAS-USDT | kaspa | 2026-11-18 | 2026-11-18T00:00:00.000Z | 763,400,433.93 | 0.03 | ok |
| KAS-USDT | kaspa | 2026-12-18 | 2026-12-18T00:00:00.000Z | 612,134,105.81 | 0.02 | ok |
| KAT-USDT | katana-network-token | 2026-09-18 | 2026-09-18T00:00:00.000Z | 13,669,081.71 | 0 | ok |
| KAT-USDT | katana-network-token | 2026-10-18 | 2026-10-18T00:00:00.000Z | 13,086,502.12 | 0 | ok |
| KAT-USDT | katana-network-token | 2026-11-18 | 2026-11-18T00:00:00.000Z | 10,146,406.48 | 0 | ok |
| KAT-USDT | katana-network-token | 2026-12-18 | 2026-12-18T00:00:00.000Z | 7,413,349.07 | 0 | ok |
| KAVA-USDT | kava | 2026-09-18 | 2026-09-18T00:00:00.000Z | 72,298,563.67 | 0.07 | ok |
| KAVA-USDT | kava | 2026-10-18 | 2026-10-18T00:00:00.000Z | 75,592,256.6 | 0.07 | ok |
| KAVA-USDT | kava | 2026-11-18 | 2026-11-18T00:00:00.000Z | 30,673,707.75 | 0.03 | ok |
| KAVA-USDT | kava | 2026-12-18 | 2026-12-18T00:00:00.000Z | 25,431,967.67 | 0.02 | ok |
| KERNEL-USDT | kernel-2 | 2026-09-18 | 2026-09-18T00:00:00.000Z | 11,509,184.01 | 0.04 | ok |
| KERNEL-USDT | kernel-2 | 2026-10-18 | 2026-10-18T00:00:00.000Z | 12,096,472.48 | 0.04 | ok |
| KERNEL-USDT | kernel-2 | 2026-11-18 | 2026-11-18T00:00:00.000Z | 11,247,874.41 | 0.04 | ok |
| KERNEL-USDT | kernel-2 | 2026-12-18 | 2026-12-18T00:00:00.000Z | 12,069,349.71 | 0.04 | ok |
| KGEN-USDT | kgen | 2026-09-18 | 2026-09-18T00:00:00.000Z | 32,652,753.91 | 0.16 | ok |
| KGEN-USDT | kgen | 2026-10-18 | 2026-10-18T00:00:00.000Z | 25,822,833.3 | 0.09 | ok |
| KGEN-USDT | kgen | 2026-11-18 | 2026-11-18T00:00:00.000Z | 21,087,227.9 | 0.08 | ok |
| KGEN-USDT | kgen | 2026-12-18 | 2026-12-18T00:00:00.000Z | 16,239,709.76 | 0.06 | ok |
| KII-USDT | kiichain | 2026-09-18 | 2026-09-18T00:00:00.000Z | 28,433,729.95 | 0.08 | ok |
| KII-USDT | kiichain | 2026-10-18 | 2026-10-18T00:00:00.000Z | 30,947,368.61 | 0.09 | ok |
| KII-USDT | kiichain | 2026-11-18 | 2026-11-18T00:00:00.000Z | 29,749,389.25 | 0.08 | ok |
| KII-USDT | kiichain | 2026-12-18 | 2026-12-18T00:00:00.000Z | 30,514,320.21 | 0.09 | ok |
| KITE-USDT | kite-2 | 2026-09-18 | 2026-09-18T00:00:00.000Z | 252,898,522.46 | 0.11 | ok |
| KITE-USDT | kite-2 | 2026-10-18 | 2026-10-18T00:00:00.000Z | 277,554,860.34 | 0.12 | ok |
| KITE-USDT | kite-2 | 2026-11-18 | 2026-11-18T00:00:00.000Z | 308,584,062.22 | 0.13 | ok |
| KITE-USDT | kite-2 | 2026-12-18 | 2026-12-18T00:00:00.000Z | 145,001,077.69 | 0.06 | ok |
| KMNO-USDT | kamino | 2026-09-18 | 2026-09-18T00:00:00.000Z | 155,431,612.45 | 0.03 | ok |
| KMNO-USDT | kamino | 2026-10-18 | 2026-10-18T00:00:00.000Z | 230,087,998.18 | 0.04 | ok |
| KMNO-USDT | kamino | 2026-11-18 | 2026-11-18T00:00:00.000Z | 159,805,574.88 | 0.03 | ok |
| KMNO-USDT | kamino | 2026-12-18 | 2026-12-18T00:00:00.000Z | 105,109,844.76 | 0.02 | ok |
| KNC-USDT | kyber-network-crystal | 2026-09-18 | 2026-09-18T00:00:00.000Z | 27,523,619.99 | 0.13 | ok |
| KNC-USDT | kyber-network-crystal | 2026-10-18 | 2026-10-18T00:00:00.000Z | 25,271,036.19 | 0.12 | ok |
| KNC-USDT | kyber-network-crystal | 2026-11-18 | 2026-11-18T00:00:00.000Z | 20,539,039.32 | 0.1 | ok |
| KNC-USDT | kyber-network-crystal | 2026-12-18 | 2026-12-18T00:00:00.000Z | 16,853,793.45 | 0.08 | ok |
| KOMA-USDT | koma-inu | 2026-09-18 | 2026-09-18T00:00:00.000Z | 11,922,974.52 | 0.02 | ok |
| KOMA-USDT | koma-inu | 2026-10-18 | 2026-10-18T00:00:00.000Z | 11,403,316.35 | 0.02 | ok |
| KOMA-USDT | koma-inu | 2026-11-18 | 2026-11-18T00:00:00.000Z | 7,821,223.11 | 0.01 | ok |
| KOMA-USDT | koma-inu | 2026-12-18 | 2026-12-18T00:00:00.000Z | 5,783,582.1 | 0.01 | ok |
| KSM-USDT | kusama | 2026-09-18 | 2026-09-18T00:00:00.000Z | 79,428,303.1 | 4.21 | ok |
| KSM-USDT | kusama | 2026-10-18 | 2026-10-18T00:00:00.000Z | 81,862,973.59 | 4.31 | ok |
| KSM-USDT | kusama | 2026-11-18 | 2026-11-18T00:00:00.000Z | 53,591,514.46 | 2.8 | ok |
| KSM-USDT | kusama | 2026-12-18 | 2026-12-18T00:00:00.000Z | 40,111,627.35 | 2.08 | ok |
| LA-USDT | lagrange | 2026-09-18 | 2026-09-18T00:00:00.000Z | 12,886,382.2 | 0.07 | ok |
| LA-USDT | lagrange | 2026-10-18 | 2026-10-18T00:00:00.000Z | 10,748,263.17 | 0.06 | ok |
| LA-USDT | lagrange | 2026-11-18 | 2026-11-18T00:00:00.000Z | 16,296,636.17 | 0.04 | ok |
| LA-USDT | lagrange | 2026-12-18 | 2026-12-18T00:00:00.000Z | 11,637,950.51 | 0.03 | ok |
| LAB-USDT | lab | 2026-09-18 | 2026-09-18T00:00:00.000Z | 39,507,732.91 | 0.05 | ok |
| LAB-USDT | lab | 2026-10-18 | 2026-10-18T00:00:00.000Z | 34,706,636.92 | 0.04 | ok |
| LAB-USDT | lab | 2026-11-18 | 2026-11-18T00:00:00.000Z | 25,544,647.89 | 0.03 | ok |
| LAB-USDT | lab | 2026-12-18 | 2026-12-18T00:00:00.000Z | 15,842,206.05 | 0.02 | ok |
| LAYER-USDT | solayer | 2026-09-18 | 2026-09-18T00:00:00.000Z | 14,415,232.52 | 0.07 | ok |
| LAYER-USDT | solayer | 2026-10-18 | 2026-10-18T00:00:00.000Z | 13,762,636.75 | 0.07 | ok |
| LAYER-USDT | solayer | 2026-11-18 | 2026-11-18T00:00:00.000Z | 9,603,772.28 | 0.05 | ok |
| LAYER-USDT | solayer | 2026-12-18 | 2026-12-18T00:00:00.000Z | 7,340,509.19 | 0.03 | ok |
| LDO-USDT | lido-dao | 2026-09-18 | 2026-09-18T00:00:00.000Z | 300,137,314.11 | 0.36 | ok |
| LDO-USDT | lido-dao | 2026-10-18 | 2026-10-18T00:00:00.000Z | 322,986,558.64 | 0.39 | ok |
| LDO-USDT | lido-dao | 2026-11-18 | 2026-11-18T00:00:00.000Z | 229,352,469.88 | 0.28 | ok |
| LDO-USDT | lido-dao | 2026-12-18 | 2026-12-18T00:00:00.000Z | 167,392,261.39 | 0.2 | ok |
| LIGHTER-USDT | нет данных | 2026-09-18 | нет данных | нет данных | нет данных | нет данных |
| LIGHTER-USDT | нет данных | 2026-10-18 | нет данных | нет данных | нет данных | нет данных |
| LIGHTER-USDT | нет данных | 2026-11-18 | нет данных | нет данных | нет данных | нет данных |
| LIGHTER-USDT | нет данных | 2026-12-18 | нет данных | нет данных | нет данных | нет данных |
| LINEA-USDT | linea | 2026-09-18 | 2026-09-18T00:00:00.000Z | 61,842,477.83 | 0 | ok |
| LINEA-USDT | linea | 2026-10-18 | 2026-10-18T00:00:00.000Z | 67,266,943.23 | 0 | ok |
| LINEA-USDT | linea | 2026-11-18 | 2026-11-18T00:00:00.000Z | 46,495,457.3 | 0 | ok |
| LINEA-USDT | linea | 2026-12-18 | 2026-12-18T00:00:00.000Z | 40,805,579.15 | 0 | ok |
| LINK-USDT | chainlink | 2026-09-18 | 2026-09-18T00:00:00.000Z | 8,513,327,370.01 | 11.38 | ok |
| LINK-USDT | chainlink | 2026-10-18 | 2026-10-18T00:00:00.000Z | 9,184,776,726.4 | 11.98 | ok |
| LINK-USDT | chainlink | 2026-11-18 | 2026-11-18T00:00:00.000Z | 7,145,701,848.4 | 9.32 | ok |
| LINK-USDT | chainlink | 2026-12-18 | 2026-12-18T00:00:00.000Z | 5,712,445,362.56 | 7.45 | ok |
| LISTA-USDT | lista | 2026-09-18 | 2026-09-18T00:00:00.000Z | 31,366,694.36 | 0.07 | ok |
| LISTA-USDT | lista | 2026-10-18 | 2026-10-18T00:00:00.000Z | 33,134,963.64 | 0.08 | ok |
| LISTA-USDT | lista | 2026-11-18 | 2026-11-18T00:00:00.000Z | 29,758,640.84 | 0.07 | ok |
| LISTA-USDT | lista | 2026-12-18 | 2026-12-18T00:00:00.000Z | 39,816,168.38 | 0.09 | ok |
| LONGXIA-USDT | нет данных | 2026-09-18 | нет данных | нет данных | нет данных | нет данных |
| LONGXIA-USDT | нет данных | 2026-10-18 | нет данных | нет данных | нет данных | нет данных |
| LONGXIA-USDT | нет данных | 2026-11-18 | нет данных | нет данных | нет данных | нет данных |
| LONGXIA-USDT | нет данных | 2026-12-18 | нет данных | нет данных | нет данных | нет данных |
| LPT-USDT | livepeer | 2026-09-18 | 2026-09-18T00:00:00.000Z | 68,191,576.88 | 1.37 | ok |
| LPT-USDT | livepeer | 2026-10-18 | 2026-10-18T00:00:00.000Z | 83,567,700.78 | 1.68 | ok |
| LPT-USDT | livepeer | 2026-11-18 | 2026-11-18T00:00:00.000Z | 54,681,043.62 | 1.1 | ok |
| LPT-USDT | livepeer | 2026-12-18 | 2026-12-18T00:00:00.000Z | 46,723,404.88 | 0.78 | ok |
| LQTY-USDT | liquity | 2026-09-18 | 2026-09-18T00:00:00.000Z | 20,343,969.79 | 0.21 | ok |
| LQTY-USDT | liquity | 2026-10-18 | 2026-10-18T00:00:00.000Z | 19,163,624.18 | 0.19 | ok |
| LQTY-USDT | liquity | 2026-11-18 | 2026-11-18T00:00:00.000Z | 14,295,940.81 | 0.14 | ok |
| LQTY-USDT | liquity | 2026-12-18 | 2026-12-18T00:00:00.000Z | 11,109,493.02 | 0.11 | ok |
| LSK-USDT | lisk | 2026-09-18 | 2026-09-18T00:00:00.000Z | 102,818,785.28 | 0.44 | ok |
| LSK-USDT | lisk | 2026-10-18 | 2026-10-18T00:00:00.000Z | 47,262,455 | 0.22 | ok |
| LSK-USDT | lisk | 2026-11-18 | 2026-11-18T00:00:00.000Z | 40,995,419.53 | 0.14 | ok |
| LSK-USDT | lisk | 2026-12-18 | 2026-12-18T00:00:00.000Z | 25,097,652.15 | 0.13 | ok |
| LTC-USDT | litecoin | 2026-09-18 | 2026-09-18T00:00:00.000Z | 4,184,722,459.68 | 53.91 | ok |
| LTC-USDT | litecoin | 2026-10-18 | 2026-10-18T00:00:00.000Z | 4,568,977,248.7 | 58.78 | ok |
| LTC-USDT | litecoin | 2026-11-18 | 2026-11-18T00:00:00.000Z | 3,528,604,142.68 | 45.33 | ok |
| LTC-USDT | litecoin | 2026-12-18 | 2026-12-18T00:00:00.000Z | 3,198,130,813.49 | 41.03 | ok |
| LUMIA-USDT | lumia | 2026-09-18 | 2026-09-18T00:00:00.000Z | 17,508,339.54 | 0.07 | ok |
| LUMIA-USDT | lumia | 2026-10-18 | 2026-10-18T00:00:00.000Z | 22,757,481.81 | 0.1 | ok |
| LUMIA-USDT | lumia | 2026-11-18 | 2026-11-18T00:00:00.000Z | 18,130,856.18 | 0.08 | ok |
| LUMIA-USDT | lumia | 2026-12-18 | 2026-12-18T00:00:00.000Z | 8,167,521.51 | 0.03 | ok |
| LUNA-USDT | terra-luna-2 | 2026-09-18 | 2026-09-18T00:00:00.000Z | 32,226,548.54 | 0.05 | ok |
| LUNA-USDT | terra-luna-2 | 2026-10-18 | 2026-10-18T00:00:00.000Z | 31,198,314.86 | 0.04 | ok |
| LUNA-USDT | terra-luna-2 | 2026-11-18 | 2026-11-18T00:00:00.000Z | 23,503,975.53 | 0.03 | ok |
| LUNA-USDT | terra-luna-2 | 2026-12-18 | 2026-12-18T00:00:00.000Z | 18,862,385.2 | 0.03 | ok |
| LUNC-USDT | terra-luna | 2026-09-18 | 2026-09-18T00:00:00.000Z | 276,273,017.31 | 0 | ok |
| LUNC-USDT | terra-luna | 2026-10-18 | 2026-10-18T00:00:00.000Z | 263,811,304.09 | 0 | ok |
| LUNC-USDT | terra-luna | 2026-11-18 | 2026-11-18T00:00:00.000Z | 224,068,056.62 | 0 | ok |
| LUNC-USDT | terra-luna | 2026-12-18 | 2026-12-18T00:00:00.000Z | 207,359,370.94 | 0 | ok |
| M-USDT | memecore | 2026-09-18 | 2026-09-18T00:00:00.000Z | 2,729,362,081.18 | 1.2 | ok |
| M-USDT | memecore | 2026-10-18 | 2026-10-18T00:00:00.000Z | 1,709,792,624.23 | 0.75 | ok |
| M-USDT | memecore | 2026-11-18 | 2026-11-18T00:00:00.000Z | 2,050,124,031.08 | 0.89 | ok |
| M-USDT | memecore | 2026-12-18 | 2026-12-18T00:00:00.000Z | 1,263,537,220.54 | 0.55 | ok |
| MAGIC-USDT | magic | 2026-09-18 | 2026-09-18T00:00:00.000Z | 14,666,031.88 | 0.04 | ok |
| MAGIC-USDT | magic | 2026-10-18 | 2026-10-18T00:00:00.000Z | 36,000,621.84 | 0.11 | ok |
| MAGIC-USDT | magic | 2026-11-18 | 2026-11-18T00:00:00.000Z | 23,562,832.44 | 0.07 | ok |
| MAGIC-USDT | magic | 2026-12-18 | 2026-12-18T00:00:00.000Z | 24,289,524.26 | 0.07 | ok |
| MAGMA-USDT | magma-finance | 2026-09-18 | 2026-09-18T00:00:00.000Z | 37,312,434.04 | 0.2 | ok |
| MAGMA-USDT | magma-finance | 2026-10-18 | 2026-10-18T00:00:00.000Z | 47,338,977.82 | 0.25 | ok |
| MAGMA-USDT | magma-finance | 2026-11-18 | 2026-11-18T00:00:00.000Z | 41,220,908.4 | 0.22 | ok |
| MAGMA-USDT | magma-finance | 2026-12-18 | 2026-12-18T00:00:00.000Z | 39,053,930.84 | 0.21 | ok |
| MANA-USDT | decentraland | 2026-09-18 | 2026-09-18T00:00:00.000Z | 145,870,048.09 | 0.07 | ok |
| MANA-USDT | decentraland | 2026-10-18 | 2026-10-18T00:00:00.000Z | 171,156,549.63 | 0.09 | ok |
| MANA-USDT | decentraland | 2026-11-18 | 2026-11-18T00:00:00.000Z | 120,843,700.87 | 0.06 | ok |
| MANA-USDT | decentraland | 2026-12-18 | 2026-12-18T00:00:00.000Z | 96,134,651.63 | 0.05 | ok |
| MANTA-USDT | manta-network | 2026-09-18 | 2026-09-18T00:00:00.000Z | 28,390,663.3 | 0.06 | ok |
| MANTA-USDT | manta-network | 2026-10-18 | 2026-10-18T00:00:00.000Z | 32,538,260.79 | 0.07 | ok |
| MANTA-USDT | manta-network | 2026-11-18 | 2026-11-18T00:00:00.000Z | 20,771,482.27 | 0.04 | ok |
| MANTA-USDT | manta-network | 2026-12-18 | 2026-12-18T00:00:00.000Z | 13,652,553.9 | 0.03 | ok |
| MANTRA-USDT | mantra | 2026-09-18 | 2026-09-18T00:00:00.000Z | 26,378,485.91 | 0 | ok |
| MANTRA-USDT | mantra | 2026-10-18 | 2026-10-18T00:00:00.000Z | 25,850,236.7 | 0 | ok |
| MANTRA-USDT | mantra | 2026-11-18 | 2026-11-18T00:00:00.000Z | 15,402,090.43 | 0 | ok |
| MANTRA-USDT | mantra | 2026-12-18 | 2026-12-18T00:00:00.000Z | 8,681,339.26 | 0 | ok |
| MASK-USDT | mask-network | 2026-09-18 | 2026-09-18T00:00:00.000Z | 43,571,299.15 | 0.44 | ok |
| MASK-USDT | mask-network | 2026-10-18 | 2026-10-18T00:00:00.000Z | 41,899,510.72 | 0.42 | ok |
| MASK-USDT | mask-network | 2026-11-18 | 2026-11-18T00:00:00.000Z | 29,497,441.48 | 0.29 | ok |
| MASK-USDT | mask-network | 2026-12-18 | 2026-12-18T00:00:00.000Z | 23,165,281.83 | 0.23 | ok |
| MAV-USDT | maverick-protocol | 2026-09-18 | 2026-09-18T00:00:00.000Z | 12,003,127.05 | 0.01 | ok |
| MAV-USDT | maverick-protocol | 2026-10-18 | 2026-10-18T00:00:00.000Z | 11,789,263.44 | 0.01 | ok |
| MAV-USDT | maverick-protocol | 2026-11-18 | 2026-11-18T00:00:00.000Z | 8,631,192.72 | 0.01 | ok |
| MAV-USDT | maverick-protocol | 2026-12-18 | 2026-12-18T00:00:00.000Z | 6,807,249.04 | 0.01 | ok |
| MAVIA-USDT | heroes-of-mavia | 2026-09-18 | 2026-09-18T00:00:00.000Z | 7,188,877.1 | 0.03 | ok |
| MAVIA-USDT | heroes-of-mavia | 2026-10-18 | 2026-10-18T00:00:00.000Z | 6,698,793.34 | 0.03 | ok |
| MAVIA-USDT | heroes-of-mavia | 2026-11-18 | 2026-11-18T00:00:00.000Z | 5,353,588.58 | 0.02 | ok |
| MAVIA-USDT | heroes-of-mavia | 2026-12-18 | 2026-12-18T00:00:00.000Z | 4,101,063.33 | 0.02 | ok |
| ME-USDT | magic-eden | 2026-09-18 | 2026-09-18T00:00:00.000Z | 38,646,860.61 | 0.06 | ok |
| ME-USDT | magic-eden | 2026-10-18 | 2026-10-18T00:00:00.000Z | 38,221,020.46 | 0.06 | ok |
| ME-USDT | magic-eden | 2026-11-18 | 2026-11-18T00:00:00.000Z | 24,907,517.66 | 0.04 | ok |
| ME-USDT | magic-eden | 2026-12-18 | 2026-12-18T00:00:00.000Z | 18,417,403.89 | 0.03 | ok |
| MEGA-USDT | megaeth | 2026-09-18 | 2026-09-18T00:00:00.000Z | 39,887,075.42 | 0.04 | ok |
| MEGA-USDT | megaeth | 2026-10-18 | 2026-10-18T00:00:00.000Z | 51,182,654.07 | 0.05 | ok |
| MEGA-USDT | megaeth | 2026-11-18 | 2026-11-18T00:00:00.000Z | 58,350,903.49 | 0.05 | ok |
| MEGA-USDT | megaeth | 2026-12-18 | 2026-12-18T00:00:00.000Z | 42,748,947.14 | 0.04 | ok |
| MELANIA-USDT | melania-meme | 2026-09-18 | 2026-09-18T00:00:00.000Z | 97,268,308.06 | 0.1 | ok |
| MELANIA-USDT | melania-meme | 2026-10-18 | 2026-10-18T00:00:00.000Z | 83,330,628.13 | 0.08 | ok |
| MELANIA-USDT | melania-meme | 2026-11-18 | 2026-11-18T00:00:00.000Z | 48,324,464.82 | 0.05 | ok |
| MELANIA-USDT | melania-meme | 2026-12-18 | 2026-12-18T00:00:00.000Z | 44,076,991.91 | 0.04 | ok |
| MEME-USDT | memecoin-2 | 2026-09-18 | 2026-09-18T00:00:00.000Z | 33,809,821.61 | 0 | ok |
| MEME-USDT | memecoin-2 | 2026-10-18 | 2026-10-18T00:00:00.000Z | 31,879,738.59 | 0 | ok |
| MEME-USDT | memecoin-2 | 2026-11-18 | 2026-11-18T00:00:00.000Z | 21,099,701.55 | 0 | ok |
| MEME-USDT | memecoin-2 | 2026-12-18 | 2026-12-18T00:00:00.000Z | 22,649,558.9 | 0 | ok |
| MERL-USDT | merlin-chain | 2026-09-18 | 2026-09-18T00:00:00.000Z | 31,688,629.38 | 0.02 | ok |
| MERL-USDT | merlin-chain | 2026-10-18 | 2026-10-18T00:00:00.000Z | 54,569,882.9 | 0.03 | ok |
| MERL-USDT | merlin-chain | 2026-11-18 | 2026-11-18T00:00:00.000Z | 40,327,596.32 | 0.03 | ok |
| MERL-USDT | merlin-chain | 2026-12-18 | 2026-12-18T00:00:00.000Z | 37,695,192.23 | 0.03 | ok |
| METEORA-USDT | нет данных | 2026-09-18 | нет данных | нет данных | нет данных | нет данных |
| METEORA-USDT | нет данных | 2026-10-18 | нет данных | нет данных | нет данных | нет данных |
| METEORA-USDT | нет данных | 2026-11-18 | нет данных | нет данных | нет данных | нет данных |
| METEORA-USDT | нет данных | 2026-12-18 | нет данных | нет данных | нет данных | нет данных |
| METIS-USDT | metis-token | 2026-09-18 | нет данных | нет данных | нет данных | нет данных |
| METIS-USDT | metis-token | 2026-10-18 | нет данных | нет данных | нет данных | нет данных |
| METIS-USDT | metis-token | 2026-11-18 | нет данных | нет данных | нет данных | нет данных |
| METIS-USDT | metis-token | 2026-12-18 | нет данных | нет данных | нет данных | нет данных |
| MEW-USDT | cat-in-a-dogs-world | 2026-09-18 | 2026-09-18T00:00:00.000Z | 35,123,246.31 | 0 | ok |
| MEW-USDT | cat-in-a-dogs-world | 2026-10-18 | 2026-10-18T00:00:00.000Z | 36,838,439.03 | 0 | ok |
| MEW-USDT | cat-in-a-dogs-world | 2026-11-18 | 2026-11-18T00:00:00.000Z | 27,537,918.95 | 0 | ok |
| MEW-USDT | cat-in-a-dogs-world | 2026-12-18 | 2026-12-18T00:00:00.000Z | 22,585,137.96 | 0 | ok |
| MIHAO-USDT | ni-hao-cat-2 | 2026-09-18 | нет данных | нет данных | нет данных | нет данных |
| MIHAO-USDT | ni-hao-cat-2 | 2026-10-18 | нет данных | нет данных | нет данных | нет данных |
| MIHAO-USDT | ni-hao-cat-2 | 2026-11-18 | 2026-11-18T00:00:00.000Z | 10,093,837.96 | 0.01 | ok |
| MIHAO-USDT | ni-hao-cat-2 | 2026-12-18 | 2026-12-18T00:00:00.000Z | 3,150,444.51 | 0 | ok |
| MINA-USDT | mina-protocol | 2026-09-18 | 2026-09-18T00:00:00.000Z | 124,791,910.9 | 0.1 | ok |
| MINA-USDT | mina-protocol | 2026-10-18 | 2026-10-18T00:00:00.000Z | 94,855,619.55 | 0.07 | ok |
| MINA-USDT | mina-protocol | 2026-11-18 | 2026-11-18T00:00:00.000Z | 60,685,891.75 | 0.05 | ok |
| MINA-USDT | mina-protocol | 2026-12-18 | 2026-12-18T00:00:00.000Z | 47,182,798.65 | 0.04 | ok |
| MIRANETWORK-USDT | нет данных | 2026-09-18 | нет данных | нет данных | нет данных | нет данных |
| MIRANETWORK-USDT | нет данных | 2026-10-18 | нет данных | нет данных | нет данных | нет данных |
| MIRANETWORK-USDT | нет данных | 2026-11-18 | нет данных | нет данных | нет данных | нет данных |
| MIRANETWORK-USDT | нет данных | 2026-12-18 | нет данных | нет данных | нет данных | нет данных |
| MMT-USDT | momentum-3 | 2026-09-18 | 2026-09-18T00:00:00.000Z | 29,578,827.95 | 0.14 | ok |
| MMT-USDT | momentum-3 | 2026-10-18 | 2026-10-18T00:00:00.000Z | 28,143,843.73 | 0.14 | ok |
| MMT-USDT | momentum-3 | 2026-11-18 | 2026-11-18T00:00:00.000Z | 29,574,159.87 | 0.14 | ok |
| MMT-USDT | momentum-3 | 2026-12-18 | 2026-12-18T00:00:00.000Z | 27,615,834.54 | 0.14 | ok |
| MNT-USDT | mantle | 2026-09-18 | 2026-09-18T00:00:00.000Z | 1,881,781,278.47 | 0.57 | ok |
| MNT-USDT | mantle | 2026-10-18 | 2026-10-18T00:00:00.000Z | 1,742,863,777.11 | 0.53 | ok |
| MNT-USDT | mantle | 2026-11-18 | 2026-11-18T00:00:00.000Z | 1,237,174,548.39 | 0.37 | ok |
| MNT-USDT | mantle | 2026-12-18 | 2026-12-18T00:00:00.000Z | 644,017,367.79 | 0.19 | ok |
| MONAD-USDT | нет данных | 2026-09-18 | нет данных | нет данных | нет данных | нет данных |
| MONAD-USDT | нет данных | 2026-10-18 | нет данных | нет данных | нет данных | нет данных |
| MONAD-USDT | нет данных | 2026-11-18 | нет данных | нет данных | нет данных | нет данных |
| MONAD-USDT | нет данных | 2026-12-18 | нет данных | нет данных | нет данных | нет данных |
| MONTRA-USDT | montra | 2026-09-18 | нет данных | нет данных | нет данных | нет данных |
| MONTRA-USDT | montra | 2026-10-18 | нет данных | нет данных | нет данных | нет данных |
| MONTRA-USDT | montra | 2026-11-18 | 2026-11-18T00:00:00.000Z | 4,134,492.9 | 0 | ok |
| MONTRA-USDT | montra | 2026-12-18 | 2026-12-18T00:00:00.000Z | 13,745,128.52 | 0.02 | ok |
| MOODENG-USDT | moo-deng | 2026-09-18 | 2026-09-18T00:00:00.000Z | 40,904,374.71 | 0.04 | ok |
| MOODENG-USDT | moo-deng | 2026-10-18 | 2026-10-18T00:00:00.000Z | 36,966,482.59 | 0.04 | ok |
| MOODENG-USDT | moo-deng | 2026-11-18 | 2026-11-18T00:00:00.000Z | 27,495,871.36 | 0.03 | ok |
| MOODENG-USDT | moo-deng | 2026-12-18 | 2026-12-18T00:00:00.000Z | 22,976,095.02 | 0.02 | ok |
| MORPHO-USDT | morpho | 2026-09-18 | 2026-09-18T00:00:00.000Z | 1,549,736,694.65 | 2.22 | ok |
| MORPHO-USDT | morpho | 2026-10-18 | 2026-10-18T00:00:00.000Z | 1,668,671,507.31 | 2.38 | ok |
| MORPHO-USDT | morpho | 2026-11-18 | 2026-11-18T00:00:00.000Z | 1,247,699,856.96 | 1.77 | ok |
| MORPHO-USDT | morpho | 2026-12-18 | 2026-12-18T00:00:00.000Z | 1,008,495,953.53 | 1.43 | ok |
| MOVE-USDT | movement | 2026-09-18 | 2026-09-18T00:00:00.000Z | 36,649,859.04 | 0.01 | ok |
| MOVE-USDT | movement | 2026-10-18 | 2026-10-18T00:00:00.000Z | 35,140,077.4 | 0.01 | ok |
| MOVE-USDT | movement | 2026-11-18 | 2026-11-18T00:00:00.000Z | 23,461,379.1 | 0 | ok |
| MOVE-USDT | movement | 2026-12-18 | 2026-12-18T00:00:00.000Z | 18,238,112.19 | 0 | ok |
| MTL-USDT | metal | 2026-09-18 | 2026-09-18T00:00:00.000Z | 26,171,878.75 | 0.28 | ok |
| MTL-USDT | metal | 2026-10-18 | 2026-10-18T00:00:00.000Z | 25,058,493.64 | 0.27 | ok |
| MTL-USDT | metal | 2026-11-18 | 2026-11-18T00:00:00.000Z | 20,608,328.4 | 0.22 | ok |
| MTL-USDT | metal | 2026-12-18 | 2026-12-18T00:00:00.000Z | 16,718,781.03 | 0.18 | ok |
| MUBARAK-USDT | mubarak | 2026-09-18 | 2026-09-18T00:00:00.000Z | 31,256,557.73 | 0.03 | ok |
| MUBARAK-USDT | mubarak | 2026-10-18 | 2026-10-18T00:00:00.000Z | 56,584,101.63 | 0.06 | ok |
| MUBARAK-USDT | mubarak | 2026-11-18 | 2026-11-18T00:00:00.000Z | 28,630,350.69 | 0.03 | ok |
| MUBARAK-USDT | mubarak | 2026-12-18 | 2026-12-18T00:00:00.000Z | 26,018,985.04 | 0.03 | ok |
| MYX-USDT | myx-finance | 2026-09-18 | 2026-09-18T00:00:00.000Z | 14,673,981.12 | 0.06 | ok |
| MYX-USDT | myx-finance | 2026-10-18 | 2026-10-18T00:00:00.000Z | 14,111,547.84 | 0.06 | ok |
| MYX-USDT | myx-finance | 2026-11-18 | 2026-11-18T00:00:00.000Z | 9,489,652.66 | 0.04 | ok |
| MYX-USDT | myx-finance | 2026-12-18 | 2026-12-18T00:00:00.000Z | 6,673,967.3 | 0.03 | ok |
| NAIWA-USDT | нет данных | 2026-09-18 | нет данных | нет данных | нет данных | нет данных |
| NAIWA-USDT | нет данных | 2026-10-18 | нет данных | нет данных | нет данных | нет данных |
| NAIWA-USDT | нет данных | 2026-11-18 | нет данных | нет данных | нет данных | нет данных |
| NAIWA-USDT | нет данных | 2026-12-18 | нет данных | нет данных | нет данных | нет данных |
| NAORIS-USDT | naoris | 2026-09-18 | 2026-09-18T00:00:00.000Z | 20,512,747.46 | 0.03 | ok |
| NAORIS-USDT | naoris | 2026-10-18 | 2026-10-18T00:00:00.000Z | 18,456,355.68 | 0.03 | ok |
| NAORIS-USDT | naoris | 2026-11-18 | 2026-11-18T00:00:00.000Z | 14,394,148.03 | 0.02 | ok |
| NAORIS-USDT | naoris | 2026-12-18 | 2026-12-18T00:00:00.000Z | 11,158,032.5 | 0.02 | ok |
| NEAR-USDT | near | 2026-09-18 | 2026-09-18T00:00:00.000Z | 4,113,881,967.77 | 3.15 | ok |
| NEAR-USDT | near | 2026-10-18 | 2026-10-18T00:00:00.000Z | 6,358,356,952.41 | 4.86 | ok |
| NEAR-USDT | near | 2026-11-18 | 2026-11-18T00:00:00.000Z | 4,450,515,275.08 | 3.39 | ok |
| NEAR-USDT | near | 2026-12-18 | 2026-12-18T00:00:00.000Z | 2,933,743,472.58 | 2.23 | ok |
| NEIROCTO-USDT | нет данных | 2026-09-18 | нет данных | нет данных | нет данных | нет данных |
| NEIROCTO-USDT | нет данных | 2026-10-18 | нет данных | нет данных | нет данных | нет данных |
| NEIROCTO-USDT | нет данных | 2026-11-18 | нет данных | нет данных | нет данных | нет данных |
| NEIROCTO-USDT | нет данных | 2026-12-18 | нет данных | нет данных | нет данных | нет данных |
| NEO-USDT | neo | 2026-09-18 | 2026-09-18T00:00:00.000Z | 150,424,140.92 | 2.13 | ok |
| NEO-USDT | neo | 2026-10-18 | 2026-10-18T00:00:00.000Z | 159,023,388.22 | 2.25 | ok |
| NEO-USDT | neo | 2026-11-18 | 2026-11-18T00:00:00.000Z | 114,451,823.43 | 1.62 | ok |
| NEO-USDT | neo | 2026-12-18 | 2026-12-18T00:00:00.000Z | 94,392,509.04 | 1.34 | ok |
| NES-USDT | nesa | 2026-09-18 | 2026-09-18T00:00:00.000Z | 21,852,127.69 | 0.15 | ok |
| NES-USDT | nesa | 2026-10-18 | 2026-10-18T00:00:00.000Z | 35,150,894.47 | 0.12 | ok |
| NES-USDT | nesa | 2026-11-18 | 2026-11-18T00:00:00.000Z | 60,340,713.94 | 0.2 | ok |
| NES-USDT | nesa | 2026-12-18 | 2026-12-18T00:00:00.000Z | 19,318,588.67 | 0.06 | ok |
| NIGHT-USDT | midnight-3 | 2026-09-18 | 2026-09-18T00:00:00.000Z | 358,094,516.47 | 0.02 | ok |
| NIGHT-USDT | midnight-3 | 2026-10-18 | 2026-10-18T00:00:00.000Z | 676,808,280.19 | 0.04 | ok |
| NIGHT-USDT | midnight-3 | 2026-11-18 | 2026-11-18T00:00:00.000Z | 745,072,872.82 | 0.04 | ok |
| NIGHT-USDT | midnight-3 | 2026-12-18 | 2026-12-18T00:00:00.000Z | 581,114,169.3 | 0.03 | ok |
| NIL-USDT | nillion | 2026-09-18 | 2026-09-18T00:00:00.000Z | 21,066,574.51 | 0.04 | ok |
| NIL-USDT | nillion | 2026-10-18 | 2026-10-18T00:00:00.000Z | 41,304,656.46 | 0.08 | ok |
| NIL-USDT | nillion | 2026-11-18 | 2026-11-18T00:00:00.000Z | 29,205,728.31 | 0.05 | ok |
| NIL-USDT | nillion | 2026-12-18 | 2026-12-18T00:00:00.000Z | 19,654,429.25 | 0.03 | ok |
| NIULAI-USDT | нет данных | 2026-09-18 | нет данных | нет данных | нет данных | нет данных |
| NIULAI-USDT | нет данных | 2026-10-18 | нет данных | нет данных | нет данных | нет данных |
| NIULAI-USDT | нет данных | 2026-11-18 | нет данных | нет данных | нет данных | нет данных |
| NIULAI-USDT | нет данных | 2026-12-18 | нет данных | нет данных | нет данных | нет данных |
| NMR-USDT | numeraire | 2026-09-18 | 2026-09-18T00:00:00.000Z | 62,634,035.28 | 8.91 | ok |
| NMR-USDT | numeraire | 2026-10-18 | 2026-10-18T00:00:00.000Z | 87,297,733.71 | 12.18 | ok |
| NMR-USDT | numeraire | 2026-11-18 | 2026-11-18T00:00:00.000Z | 57,871,707.96 | 8.05 | ok |
| NMR-USDT | numeraire | 2026-12-18 | 2026-12-18T00:00:00.000Z | 64,870,401.67 | 8.95 | ok |
| NOMINA-USDT | нет данных | 2026-09-18 | нет данных | нет данных | нет данных | нет данных |
| NOMINA-USDT | нет данных | 2026-10-18 | нет данных | нет данных | нет данных | нет данных |
| NOMINA-USDT | нет данных | 2026-11-18 | нет данных | нет данных | нет данных | нет данных |
| NOMINA-USDT | нет данных | 2026-12-18 | нет данных | нет данных | нет данных | нет данных |
| NOT-USDT | notcoin | 2026-09-18 | 2026-09-18T00:00:00.000Z | 44,813,243.59 | 0 | ok |
| NOT-USDT | notcoin | 2026-10-18 | 2026-10-18T00:00:00.000Z | 39,064,909.91 | 0 | ok |
| NOT-USDT | notcoin | 2026-11-18 | 2026-11-18T00:00:00.000Z | 31,034,975.61 | 0 | ok |
| NOT-USDT | notcoin | 2026-12-18 | 2026-12-18T00:00:00.000Z | 30,263,599.94 | 0 | ok |
| NULLMASK-USDT | нет данных | 2026-09-18 | нет данных | нет данных | нет данных | нет данных |
| NULLMASK-USDT | нет данных | 2026-10-18 | нет данных | нет данных | нет данных | нет данных |
| NULLMASK-USDT | нет данных | 2026-11-18 | нет данных | нет данных | нет данных | нет данных |
| NULLMASK-USDT | нет данных | 2026-12-18 | нет данных | нет данных | нет данных | нет данных |
| NXPC-USDT | nexpace | 2026-09-18 | 2026-09-18T00:00:00.000Z | 65,608,646.25 | 0.21 | ok |
| NXPC-USDT | nexpace | 2026-10-18 | 2026-10-18T00:00:00.000Z | 54,072,245.36 | 0.17 | ok |
| NXPC-USDT | nexpace | 2026-11-18 | 2026-11-18T00:00:00.000Z | 41,684,246.1 | 0.13 | ok |
| NXPC-USDT | nexpace | 2026-12-18 | 2026-12-18T00:00:00.000Z | 22,775,674.75 | 0.1 | ok |
| O-USDT | o1-exchange | 2026-09-18 | 2026-09-18T00:00:00.000Z | 89,284,894.04 | 0.56 | ok |
| O-USDT | o1-exchange | 2026-10-18 | 2026-10-18T00:00:00.000Z | 71,194,332.98 | 0.44 | ok |
| O-USDT | o1-exchange | 2026-11-18 | 2026-11-18T00:00:00.000Z | 87,959,122.14 | 0.55 | ok |
| O-USDT | o1-exchange | 2026-12-18 | 2026-12-18T00:00:00.000Z | 188,924,460.2 | 1.18 | ok |
| OFC-USDT | onefootball-club | 2026-09-18 | 2026-09-18T00:00:00.000Z | 2,331,517.62 | 0.01 | ok |
| OFC-USDT | onefootball-club | 2026-10-18 | 2026-10-18T00:00:00.000Z | 2,074,954.85 | 0.01 | ok |
| OFC-USDT | onefootball-club | 2026-11-18 | 2026-11-18T00:00:00.000Z | 1,501,514.27 | 0 | ok |
| OFC-USDT | onefootball-club | 2026-12-18 | 2026-12-18T00:00:00.000Z | 825,294.37 | 0 | ok |
| OG-USDT | og-fan-token | 2026-09-18 | 2026-09-18T00:00:00.000Z | 13,037,899.15 | 2.71 | ok |
| OG-USDT | og-fan-token | 2026-10-18 | 2026-10-18T00:00:00.000Z | 13,026,907.07 | 2.68 | ok |
| OG-USDT | og-fan-token | 2026-11-18 | 2026-11-18T00:00:00.000Z | 9,434,225.38 | 1.92 | ok |
| OG-USDT | og-fan-token | 2026-12-18 | 2026-12-18T00:00:00.000Z | 7,960,314.21 | 1.59 | ok |
| OGN-USDT | origin-protocol | 2026-09-18 | 2026-09-18T00:00:00.000Z | 12,065,207.21 | 0.02 | ok |
| OGN-USDT | origin-protocol | 2026-10-18 | 2026-10-18T00:00:00.000Z | 23,104,328.09 | 0.03 | ok |
| OGN-USDT | origin-protocol | 2026-11-18 | 2026-11-18T00:00:00.000Z | 15,062,057.48 | 0.02 | ok |
| OGN-USDT | origin-protocol | 2026-12-18 | 2026-12-18T00:00:00.000Z | 12,081,918.64 | 0.02 | ok |
| OKB-USDT | okb | 2026-09-18 | 2026-09-18T00:00:00.000Z | 2,351,247,862.94 | 111.96 | ok |
| OKB-USDT | okb | 2026-10-18 | 2026-10-18T00:00:00.000Z | 2,413,018,764.4 | 114.91 | ok |
| OKB-USDT | okb | 2026-11-18 | 2026-11-18T00:00:00.000Z | 1,827,554,358.33 | 87.03 | ok |
| OKB-USDT | okb | 2026-12-18 | 2026-12-18T00:00:00.000Z | 1,655,360,448.22 | 78.83 | ok |
| ON-USDT | orochi-network | 2026-09-18 | 2026-09-18T00:00:00.000Z | 22,290,204.47 | 0.15 | ok |
| ON-USDT | orochi-network | 2026-10-18 | 2026-10-18T00:00:00.000Z | 17,944,940.48 | 0.12 | ok |
| ON-USDT | orochi-network | 2026-11-18 | 2026-11-18T00:00:00.000Z | 15,168,269.19 | 0.11 | ok |
| ON-USDT | orochi-network | 2026-12-18 | 2026-12-18T00:00:00.000Z | 9,727,207.55 | 0.07 | ok |
| ONDO-USDT | ondo-finance | 2026-09-18 | 2026-09-18T00:00:00.000Z | 1,811,653,584.62 | 0.37 | ok |
| ONDO-USDT | ondo-finance | 2026-10-18 | 2026-10-18T00:00:00.000Z | 2,135,252,384.79 | 0.44 | ok |
| ONDO-USDT | ondo-finance | 2026-11-18 | 2026-11-18T00:00:00.000Z | 1,519,647,452.69 | 0.31 | ok |
| ONDO-USDT | ondo-finance | 2026-12-18 | 2026-12-18T00:00:00.000Z | 1,001,826,719.52 | 0.21 | ok |
| ONE-USDT | cross-2 | 2026-09-18 | 2026-09-18T00:00:00.000Z | 89,295,540.35 | 0.17 | ok |
| ONE-USDT | cross-2 | 2026-10-18 | 2026-10-18T00:00:00.000Z | 54,952,118.29 | 0.1 | ok |
| ONE-USDT | cross-2 | 2026-11-18 | 2026-11-18T00:00:00.000Z | 89,144,095.81 | 0.16 | ok |
| ONE-USDT | cross-2 | 2026-12-18 | 2026-12-18T00:00:00.000Z | 54,395,935.13 | 0.09 | ok |
| ONG-USDT | ong | 2026-09-18 | 2026-09-18T00:00:00.000Z | 36,500,964.72 | 0.08 | ok |
| ONG-USDT | ong | 2026-10-18 | 2026-10-18T00:00:00.000Z | 36,936,044.08 | 0.08 | ok |
| ONG-USDT | ong | 2026-11-18 | 2026-11-18T00:00:00.000Z | 27,797,852.94 | 0.06 | ok |
| ONG-USDT | ong | 2026-12-18 | 2026-12-18T00:00:00.000Z | 23,597,589.38 | 0.05 | ok |
| ONT-USDT | ontology | 2026-09-18 | 2026-09-18T00:00:00.000Z | 49,595,619.5 | 0.05 | ok |
| ONT-USDT | ontology | 2026-10-18 | 2026-10-18T00:00:00.000Z | 51,510,619 | 0.05 | ok |
| ONT-USDT | ontology | 2026-11-18 | 2026-11-18T00:00:00.000Z | 37,214,981.04 | 0.04 | ok |
| ONT-USDT | ontology | 2026-12-18 | 2026-12-18T00:00:00.000Z | 30,624,025.32 | 0.03 | ok |
| OP-USDT | optimism | 2026-09-18 | 2026-09-18T00:00:00.000Z | 232,213,335.74 | 0.1 | ok |
| OP-USDT | optimism | 2026-10-18 | 2026-10-18T00:00:00.000Z | 296,829,364 | 0.13 | ok |
| OP-USDT | optimism | 2026-11-18 | 2026-11-18T00:00:00.000Z | 180,448,424.82 | 0.08 | ok |
| OP-USDT | optimism | 2026-12-18 | 2026-12-18T00:00:00.000Z | 147,115,431.27 | 0.06 | ok |
| OPENEDEN-USDT | нет данных | 2026-09-18 | нет данных | нет данных | нет данных | нет данных |
| OPENEDEN-USDT | нет данных | 2026-10-18 | нет данных | нет данных | нет данных | нет данных |
| OPENEDEN-USDT | нет данных | 2026-11-18 | нет данных | нет данных | нет данных | нет данных |
| OPENEDEN-USDT | нет данных | 2026-12-18 | нет данных | нет данных | нет данных | нет данных |
| OPENLEDGER-USDT | нет данных | 2026-09-18 | нет данных | нет данных | нет данных | нет данных |
| OPENLEDGER-USDT | нет данных | 2026-10-18 | нет данных | нет данных | нет данных | нет данных |
| OPENLEDGER-USDT | нет данных | 2026-11-18 | нет данных | нет данных | нет данных | нет данных |
| OPENLEDGER-USDT | нет данных | 2026-12-18 | нет данных | нет данных | нет данных | нет данных |
| OPG-USDT | opengradient | 2026-09-18 | 2026-09-18T00:00:00.000Z | 23,234,607.46 | 0.1 | ok |
| OPG-USDT | opengradient | 2026-10-18 | 2026-10-18T00:00:00.000Z | 29,628,036.24 | 0.13 | ok |
| OPG-USDT | opengradient | 2026-11-18 | 2026-11-18T00:00:00.000Z | 34,464,738.71 | 0.14 | ok |
| OPG-USDT | opengradient | 2026-12-18 | 2026-12-18T00:00:00.000Z | 35,776,014.32 | 0.14 | ok |
| OPN-USDT | opinion | 2026-09-18 | 2026-09-18T00:00:00.000Z | 8,166,962.55 | 0.04 | ok |
| OPN-USDT | opinion | 2026-10-18 | 2026-10-18T00:00:00.000Z | 9,381,846.09 | 0.05 | ok |
| OPN-USDT | opinion | 2026-11-18 | 2026-11-18T00:00:00.000Z | 5,728,837.17 | 0.03 | ok |
| OPN-USDT | opinion | 2026-12-18 | 2026-12-18T00:00:00.000Z | 4,535,730.75 | 0.02 | ok |
| ORCA-USDT | orca | 2026-09-18 | 2026-09-18T00:00:00.000Z | 84,353,046.2 | 1.39 | ok |
| ORCA-USDT | orca | 2026-10-18 | 2026-10-18T00:00:00.000Z | 109,270,707.42 | 1.8 | ok |
| ORCA-USDT | orca | 2026-11-18 | 2026-11-18T00:00:00.000Z | 72,413,244.98 | 1.19 | ok |
| ORCA-USDT | orca | 2026-12-18 | 2026-12-18T00:00:00.000Z | 58,124,534.42 | 0.96 | ok |
| ORDER-USDT | orderly-network | 2026-09-18 | 2026-09-18T00:00:00.000Z | 13,620,580.49 | 0.03 | ok |
| ORDER-USDT | orderly-network | 2026-10-18 | 2026-10-18T00:00:00.000Z | 12,706,800.53 | 0.03 | ok |
| ORDER-USDT | orderly-network | 2026-11-18 | 2026-11-18T00:00:00.000Z | 11,901,831.76 | 0.03 | ok |
| ORDER-USDT | orderly-network | 2026-12-18 | 2026-12-18T00:00:00.000Z | 8,969,372.5 | 0.02 | ok |
| ORDI-USDT | ordinals | 2026-09-18 | 2026-09-18T00:00:00.000Z | 87,899,390.13 | 4.19 | ok |
| ORDI-USDT | ordinals | 2026-10-18 | 2026-10-18T00:00:00.000Z | 79,788,804.64 | 3.8 | ok |
| ORDI-USDT | ordinals | 2026-11-18 | 2026-11-18T00:00:00.000Z | 59,075,407.89 | 2.81 | ok |
| ORDI-USDT | ordinals | 2026-12-18 | 2026-12-18T00:00:00.000Z | 46,074,361.07 | 2.19 | ok |
| PARTI-USDT | particle-network | 2026-09-18 | 2026-09-18T00:00:00.000Z | 5,324,456.53 | 0.02 | ok |
| PARTI-USDT | particle-network | 2026-10-18 | 2026-10-18T00:00:00.000Z | 6,756,289.26 | 0.03 | ok |
| PARTI-USDT | particle-network | 2026-11-18 | 2026-11-18T00:00:00.000Z | 7,873,335.05 | 0.03 | ok |
| PARTI-USDT | particle-network | 2026-12-18 | 2026-12-18T00:00:00.000Z | 7,713,967.33 | 0.03 | ok |
| PAXG-USDT | pax-gold | 2026-09-18 | 2026-09-18T00:00:00.000Z | 1,886,384,611.75 | 4,341.51 | ok |
| PAXG-USDT | pax-gold | 2026-10-18 | 2026-10-18T00:00:00.000Z | 1,828,851,883.48 | 4,150.61 | ok |
| PAXG-USDT | pax-gold | 2026-11-18 | 2026-11-18T00:00:00.000Z | 1,718,260,472.02 | 3,839.48 | ok |
| PAXG-USDT | pax-gold | 2026-12-18 | 2026-12-18T00:00:00.000Z | 1,600,419,549.95 | 3,669.87 | ok |
| PEARL-USDT | pearl-2 | 2026-09-18 | 2026-09-18T00:00:00.000Z | 242,151,636.7 | 0.77 | ok |
| PEARL-USDT | pearl-2 | 2026-10-18 | 2026-10-18T00:00:00.000Z | 639,013,984.1 | 1.83 | ok |
| PEARL-USDT | pearl-2 | 2026-11-18 | 2026-11-18T00:00:00.000Z | 693,428,919.6 | 1.81 | ok |
| PEARL-USDT | pearl-2 | 2026-12-18 | 2026-12-18T00:00:00.000Z | 679,590,196.48 | 1.65 | ok |
| PENDLE-USDT | pendle | 2026-09-18 | 2026-09-18T00:00:00.000Z | 407,464,490.28 | 2.35 | ok |
| PENDLE-USDT | pendle | 2026-10-18 | 2026-10-18T00:00:00.000Z | 360,213,794.65 | 2.07 | ok |
| PENDLE-USDT | pendle | 2026-11-18 | 2026-11-18T00:00:00.000Z | 253,475,938.71 | 1.46 | ok |
| PENDLE-USDT | pendle | 2026-12-18 | 2026-12-18T00:00:00.000Z | 151,173,295.7 | 0.87 | ok |
| PENGU-USDT | pudgy-penguins | 2026-09-18 | 2026-09-18T00:00:00.000Z | 456,312,805.21 | 0.01 | ok |
| PENGU-USDT | pudgy-penguins | 2026-10-18 | 2026-10-18T00:00:00.000Z | 469,835,196.05 | 0.01 | ok |
| PENGU-USDT | pudgy-penguins | 2026-11-18 | 2026-11-18T00:00:00.000Z | 307,973,950.68 | 0 | ok |
| PENGU-USDT | pudgy-penguins | 2026-12-18 | 2026-12-18T00:00:00.000Z | 205,460,068.28 | 0 | ok |
| PEOPLE-USDT | constitutiondao | 2026-09-18 | 2026-09-18T00:00:00.000Z | 42,217,651.54 | 0.01 | ok |
| PEOPLE-USDT | constitutiondao | 2026-10-18 | 2026-10-18T00:00:00.000Z | 38,683,764.61 | 0.01 | ok |
| PEOPLE-USDT | constitutiondao | 2026-11-18 | 2026-11-18T00:00:00.000Z | 26,107,403.46 | 0.01 | ok |
| PEOPLE-USDT | constitutiondao | 2026-12-18 | 2026-12-18T00:00:00.000Z | 20,840,603.67 | 0 | ok |
| PHA-USDT | pha | 2026-09-18 | 2026-09-18T00:00:00.000Z | 26,098,198.04 | 0.03 | ok |
| PHA-USDT | pha | 2026-10-18 | 2026-10-18T00:00:00.000Z | 43,545,301.71 | 0.05 | ok |
| PHA-USDT | pha | 2026-11-18 | 2026-11-18T00:00:00.000Z | 28,363,921.42 | 0.03 | ok |
| PHA-USDT | pha | 2026-12-18 | 2026-12-18T00:00:00.000Z | 19,925,442.61 | 0.02 | ok |
| PHAROS-USDT | нет данных | 2026-09-18 | нет данных | нет данных | нет данных | нет данных |
| PHAROS-USDT | нет данных | 2026-10-18 | нет данных | нет данных | нет данных | нет данных |
| PHAROS-USDT | нет данных | 2026-11-18 | нет данных | нет данных | нет данных | нет данных |
| PHAROS-USDT | нет данных | 2026-12-18 | нет данных | нет данных | нет данных | нет данных |
| PI-USDT | pi-network | 2026-09-18 | 2026-09-18T00:00:00.000Z | 911,728,164.1 | 0.08 | ok |
| PI-USDT | pi-network | 2026-10-18 | 2026-10-18T00:00:00.000Z | 894,648,983.39 | 0.08 | ok |
| PI-USDT | pi-network | 2026-11-18 | 2026-11-18T00:00:00.000Z | 697,467,222.16 | 0.06 | ok |
| PI-USDT | pi-network | 2026-12-18 | 2026-12-18T00:00:00.000Z | 591,738,440.21 | 0.05 | ok |
| PIEVERSE-USDT | pieverse | 2026-09-18 | нет данных | нет данных | нет данных | нет данных |
| PIEVERSE-USDT | pieverse | 2026-10-18 | нет данных | нет данных | нет данных | нет данных |
| PIEVERSE-USDT | pieverse | 2026-11-18 | нет данных | нет данных | нет данных | нет данных |
| PIEVERSE-USDT | pieverse | 2026-12-18 | нет данных | нет данных | нет данных | нет данных |
| PIPPIN-USDT | pippin | 2026-09-18 | 2026-09-18T00:00:00.000Z | 17,596,963.06 | 0.02 | ok |
| PIPPIN-USDT | pippin | 2026-10-18 | 2026-10-18T00:00:00.000Z | 15,664,668.84 | 0.02 | ok |
| PIPPIN-USDT | pippin | 2026-11-18 | 2026-11-18T00:00:00.000Z | 11,134,957.63 | 0.01 | ok |
| PIPPIN-USDT | pippin | 2026-12-18 | 2026-12-18T00:00:00.000Z | 9,595,661.9 | 0.01 | ok |
| PIXEL-USDT | pixels | 2026-09-18 | 2026-09-18T00:00:00.000Z | 3,749,497.01 | 0 | ok |
| PIXEL-USDT | pixels | 2026-10-18 | 2026-10-18T00:00:00.000Z | 4,116,896.27 | 0.01 | ok |
| PIXEL-USDT | pixels | 2026-11-18 | 2026-11-18T00:00:00.000Z | 2,597,802.78 | 0 | ok |
| PIXEL-USDT | pixels | 2026-12-18 | 2026-12-18T00:00:00.000Z | 1,760,435.92 | 0 | ok |
| PLAYSOUT-USDT | нет данных | 2026-09-18 | нет данных | нет данных | нет данных | нет данных |
| PLAYSOUT-USDT | нет данных | 2026-10-18 | нет данных | нет данных | нет данных | нет данных |
| PLAYSOUT-USDT | нет данных | 2026-11-18 | нет данных | нет данных | нет данных | нет данных |
| PLAYSOUT-USDT | нет данных | 2026-12-18 | нет данных | нет данных | нет данных | нет данных |
| PLUME-USDT | plume | 2026-09-18 | 2026-09-18T00:00:00.000Z | 83,348,909.45 | 0.01 | ok |
| PLUME-USDT | plume | 2026-10-18 | 2026-10-18T00:00:00.000Z | 122,299,423.26 | 0.02 | ok |
| PLUME-USDT | plume | 2026-11-18 | 2026-11-18T00:00:00.000Z | 82,512,457.22 | 0.01 | ok |
| PLUME-USDT | plume | 2026-12-18 | 2026-12-18T00:00:00.000Z | 54,960,937.13 | 0.01 | ok |
| POL-USDT | polygon-ecosystem-token | 2026-09-18 | 2026-09-18T00:00:00.000Z | 1,050,013,690.68 | 0.1 | ok |
| POL-USDT | polygon-ecosystem-token | 2026-10-18 | 2026-10-18T00:00:00.000Z | 986,528,157.58 | 0.09 | ok |
| POL-USDT | polygon-ecosystem-token | 2026-11-18 | 2026-11-18T00:00:00.000Z | 883,715,895.81 | 0.08 | ok |
| POL-USDT | polygon-ecosystem-token | 2026-12-18 | 2026-12-18T00:00:00.000Z | 632,399,332.47 | 0.06 | ok |
| POLYX-USDT | polymesh | 2026-09-18 | 2026-09-18T00:00:00.000Z | 49,933,341.15 | 0.04 | ok |
| POLYX-USDT | polymesh | 2026-10-18 | 2026-10-18T00:00:00.000Z | 46,883,172.62 | 0.04 | ok |
| POLYX-USDT | polymesh | 2026-11-18 | 2026-11-18T00:00:00.000Z | 35,022,099.3 | 0.03 | ok |
| POLYX-USDT | polymesh | 2026-12-18 | 2026-12-18T00:00:00.000Z | 29,255,369.32 | 0.02 | ok |
| PONS-USDT | pons | 2026-09-18 | 2026-09-18T00:00:00.000Z | 470,243,801.11 | 0.68 | ok |
| PONS-USDT | pons | 2026-10-18 | 2026-10-18T00:00:00.000Z | 192,000,851.42 | 0.28 | ok |
| PONS-USDT | pons | 2026-11-18 | 2026-11-18T00:00:00.000Z | 79,385,080.82 | 0.12 | ok |
| PONS-USDT | pons | 2026-12-18 | 2026-12-18T00:00:00.000Z | 92,252,630.65 | 0.14 | ok |
| POPCAT-USDT | popcat | 2026-09-18 | 2026-09-18T00:00:00.000Z | 44,591,716.44 | 0.05 | ok |
| POPCAT-USDT | popcat | 2026-10-18 | 2026-10-18T00:00:00.000Z | 44,366,086.69 | 0.05 | ok |
| POPCAT-USDT | popcat | 2026-11-18 | 2026-11-18T00:00:00.000Z | 28,183,043.89 | 0.03 | ok |
| POPCAT-USDT | popcat | 2026-12-18 | 2026-12-18T00:00:00.000Z | 23,282,020.78 | 0.02 | ok |
| PORTAL-USDT | portal-2 | 2026-09-18 | 2026-09-18T00:00:00.000Z | 16,012,877.9 | 0.02 | ok |
| PORTAL-USDT | portal-2 | 2026-10-18 | 2026-10-18T00:00:00.000Z | 13,353,730.41 | 0.01 | ok |
| PORTAL-USDT | portal-2 | 2026-11-18 | 2026-11-18T00:00:00.000Z | 10,667,943.51 | 0.01 | ok |
| PORTAL-USDT | portal-2 | 2026-12-18 | 2026-12-18T00:00:00.000Z | 13,569,316.53 | 0.02 | ok |
| POWER-USDT | power-protocol | 2026-09-18 | 2026-09-18T00:00:00.000Z | 27,402,520.22 | 0.13 | ok |
| POWER-USDT | power-protocol | 2026-10-18 | 2026-10-18T00:00:00.000Z | 16,271,497.65 | 0.08 | ok |
| POWER-USDT | power-protocol | 2026-11-18 | 2026-11-18T00:00:00.000Z | 12,113,186.43 | 0.06 | ok |
| POWER-USDT | power-protocol | 2026-12-18 | 2026-12-18T00:00:00.000Z | 26,278,826.66 | 0.13 | ok |
| POWR-USDT | power-ledger | 2026-09-18 | 2026-09-18T00:00:00.000Z | 35,953,070.84 | 0.06 | ok |
| POWR-USDT | power-ledger | 2026-10-18 | 2026-10-18T00:00:00.000Z | 29,396,615.11 | 0.05 | ok |
| POWR-USDT | power-ledger | 2026-11-18 | 2026-11-18T00:00:00.000Z | 25,097,799.08 | 0.04 | ok |
| POWR-USDT | power-ledger | 2026-12-18 | 2026-12-18T00:00:00.000Z | 23,254,238.06 | 0.04 | ok |
| PREDICT-USDT | predict-fun | 2026-09-18 | нет данных | нет данных | нет данных | нет данных |
| PREDICT-USDT | predict-fun | 2026-10-18 | нет данных | нет данных | нет данных | нет данных |
| PREDICT-USDT | predict-fun | 2026-11-18 | нет данных | нет данных | нет данных | нет данных |
| PREDICT-USDT | predict-fun | 2026-12-18 | 2026-12-18T00:00:00.000Z | 116,698,057.37 | 0.73 | ok |
| PRL-USDT | perle | 2026-09-18 | 2026-09-18T00:00:00.000Z | 19,031,930.43 | 0.11 | ok |
| PRL-USDT | perle | 2026-10-18 | 2026-10-18T00:00:00.000Z | 16,191,763.61 | 0.09 | ok |
| PRL-USDT | perle | 2026-11-18 | 2026-11-18T00:00:00.000Z | 12,000,514 | 0.07 | ok |
| PRL-USDT | perle | 2026-12-18 | 2026-12-18T00:00:00.000Z | 9,502,255.67 | 0.05 | ok |
| PROM-USDT | prometeus | 2026-09-18 | 2026-09-18T00:00:00.000Z | 100,347,949.21 | 5.5 | ok |
| PROM-USDT | prometeus | 2026-10-18 | 2026-10-18T00:00:00.000Z | 91,150,185.58 | 4.99 | ok |
| PROM-USDT | prometeus | 2026-11-18 | 2026-11-18T00:00:00.000Z | 101,033,775.72 | 5.54 | ok |
| PROM-USDT | prometeus | 2026-12-18 | 2026-12-18T00:00:00.000Z | 68,564,696.53 | 3.76 | ok |
| PROVE-USDT | succinct | 2026-09-18 | 2026-09-18T00:00:00.000Z | 38,492,426.26 | 0.2 | ok |
| PROVE-USDT | succinct | 2026-10-18 | 2026-10-18T00:00:00.000Z | 36,058,612.96 | 0.18 | ok |
| PROVE-USDT | succinct | 2026-11-18 | 2026-11-18T00:00:00.000Z | 28,079,750.36 | 0.14 | ok |
| PROVE-USDT | succinct | 2026-12-18 | 2026-12-18T00:00:00.000Z | 20,065,554.04 | 0.1 | ok |
| PUMP-USDT | pump-fun | 2026-09-18 | 2026-09-18T00:00:00.000Z | 1,387,336,388.06 | 0 | ok |
| PUMP-USDT | pump-fun | 2026-10-18 | 2026-10-18T00:00:00.000Z | 1,456,079,703.16 | 0 | ok |
| PUMP-USDT | pump-fun | 2026-11-18 | 2026-11-18T00:00:00.000Z | 943,546,911.72 | 0 | ok |
| PUMP-USDT | pump-fun | 2026-12-18 | 2026-12-18T00:00:00.000Z | 880,026,831.41 | 0 | ok |
| PUNDIX-USDT | pundi-x-2 | 2026-09-18 | 2026-09-18T00:00:00.000Z | 27,624,736.87 | 0.11 | ok |
| PUNDIX-USDT | pundi-x-2 | 2026-10-18 | 2026-10-18T00:00:00.000Z | 25,789,494.87 | 0.1 | ok |
| PUNDIX-USDT | pundi-x-2 | 2026-11-18 | 2026-11-18T00:00:00.000Z | 19,863,705.13 | 0.08 | ok |
| PUNDIX-USDT | pundi-x-2 | 2026-12-18 | 2026-12-18T00:00:00.000Z | 16,515,300.43 | 0.06 | ok |
| PYTH-USDT | pyth-network | 2026-09-18 | 2026-09-18T00:00:00.000Z | 442,305,535.04 | 0.06 | ok |
| PYTH-USDT | pyth-network | 2026-10-18 | 2026-10-18T00:00:00.000Z | 626,982,972.77 | 0.08 | ok |
| PYTH-USDT | pyth-network | 2026-11-18 | 2026-11-18T00:00:00.000Z | 426,510,781.66 | 0.05 | ok |
| PYTH-USDT | pyth-network | 2026-12-18 | 2026-12-18T00:00:00.000Z | 321,042,415.64 | 0.04 | ok |
| Q-USDT | quack-ai | 2026-09-18 | 2026-09-18T00:00:00.000Z | 110,134,185.12 | 0.02 | ok |
| Q-USDT | quack-ai | 2026-10-18 | 2026-10-18T00:00:00.000Z | 581,391,656.75 | 0.12 | ok |
| Q-USDT | quack-ai | 2026-11-18 | 2026-11-18T00:00:00.000Z | 125,713,765.01 | 0.03 | ok |
| Q-USDT | quack-ai | 2026-12-18 | 2026-12-18T00:00:00.000Z | 124,169,333.09 | 0.02 | ok |
| QNT-USDT | quant-network | 2026-09-18 | 2026-09-18T00:00:00.000Z | 889,180,662.8 | 61.14 | ok |
| QNT-USDT | quant-network | 2026-10-18 | 2026-10-18T00:00:00.000Z | 2,844,631,560.64 | 195.42 | ok |
| QNT-USDT | quant-network | 2026-11-18 | 2026-11-18T00:00:00.000Z | 2,272,606,727.96 | 156.13 | ok |
| QNT-USDT | quant-network | 2026-12-18 | 2026-12-18T00:00:00.000Z | 1,680,458,549.96 | 115.45 | ok |
| QTUM-USDT | qtum | 2026-09-18 | 2026-09-18T00:00:00.000Z | 92,510,271.95 | 0.87 | ok |
| QTUM-USDT | qtum | 2026-10-18 | 2026-10-18T00:00:00.000Z | 93,236,651.2 | 0.88 | ok |
| QTUM-USDT | qtum | 2026-11-18 | 2026-11-18T00:00:00.000Z | 71,064,600.56 | 0.67 | ok |
| QTUM-USDT | qtum | 2026-12-18 | 2026-12-18T00:00:00.000Z | 59,252,435.2 | 0.56 | ok |
| RARE-USDT | superrare | 2026-09-18 | 2026-09-18T00:00:00.000Z | 9,756,439.79 | 0.01 | ok |
| RARE-USDT | superrare | 2026-10-18 | 2026-10-18T00:00:00.000Z | 11,537,556.38 | 0.01 | ok |
| RARE-USDT | superrare | 2026-11-18 | 2026-11-18T00:00:00.000Z | 10,276,590.94 | 0.01 | ok |
| RARE-USDT | superrare | 2026-12-18 | 2026-12-18T00:00:00.000Z | 7,669,344.67 | 0.01 | ok |
| RATS-USDT | goldenrat | 2026-09-18 | нет данных | нет данных | нет данных | нет данных |
| RATS-USDT | goldenrat | 2026-10-18 | 2026-10-18T00:00:00.000Z | 13,844.91 | 0 | ok |
| RATS-USDT | goldenrat | 2026-11-18 | нет данных | нет данных | нет данных | нет данных |
| RATS-USDT | goldenrat | 2026-12-18 | нет данных | нет данных | нет данных | нет данных |
| RAVE-USDT | ravedao | 2026-09-18 | 2026-09-18T00:00:00.000Z | 48,576,717.79 | 0.18 | ok |
| RAVE-USDT | ravedao | 2026-10-18 | 2026-10-18T00:00:00.000Z | 41,713,324.22 | 0.15 | ok |
| RAVE-USDT | ravedao | 2026-11-18 | 2026-11-18T00:00:00.000Z | 27,802,962.89 | 0.1 | ok |
| RAVE-USDT | ravedao | 2026-12-18 | 2026-12-18T00:00:00.000Z | 17,529,812.44 | 0.06 | ok |
| RAY-USDT | raydium | 2026-09-18 | 2026-09-18T00:00:00.000Z | 396,811,989.17 | 1.47 | ok |
| RAY-USDT | raydium | 2026-10-18 | 2026-10-18T00:00:00.000Z | 483,730,399.95 | 1.79 | ok |
| RAY-USDT | raydium | 2026-11-18 | 2026-11-18T00:00:00.000Z | 394,256,118.93 | 1.46 | ok |
| RAY-USDT | raydium | 2026-12-18 | 2026-12-18T00:00:00.000Z | 322,563,773.65 | 1.19 | ok |
| RE-USDT | re | 2026-09-18 | 2026-09-18T00:00:00.000Z | 70,845,994.32 | 0.44 | ok |
| RE-USDT | re | 2026-10-18 | 2026-10-18T00:00:00.000Z | 62,854,905.54 | 0.39 | ok |
| RE-USDT | re | 2026-11-18 | 2026-11-18T00:00:00.000Z | 37,165,742.01 | 0.23 | ok |
| RE-USDT | re | 2026-12-18 | 2026-12-18T00:00:00.000Z | 27,239,440.75 | 0.17 | ok |
| RECALL-USDT | recall | 2026-09-18 | 2026-09-18T00:00:00.000Z | 11,317,503.19 | 0.04 | ok |
| RECALL-USDT | recall | 2026-10-18 | 2026-10-18T00:00:00.000Z | 10,840,471.65 | 0.04 | ok |
| RECALL-USDT | recall | 2026-11-18 | 2026-11-18T00:00:00.000Z | 7,153,787.16 | 0.03 | ok |
| RECALL-USDT | recall | 2026-12-18 | 2026-12-18T00:00:00.000Z | 3,999,628.51 | 0.01 | ok |
| REDSTONE-USDT | нет данных | 2026-09-18 | нет данных | нет данных | нет данных | нет данных |
| REDSTONE-USDT | нет данных | 2026-10-18 | нет данных | нет данных | нет данных | нет данных |
| REDSTONE-USDT | нет данных | 2026-11-18 | нет данных | нет данных | нет данных | нет данных |
| REDSTONE-USDT | нет данных | 2026-12-18 | нет данных | нет данных | нет данных | нет данных |
| RENDER-USDT | render-token | 2026-09-18 | 2026-09-18T00:00:00.000Z | 745,455,267.43 | 1.44 | ok |
| RENDER-USDT | render-token | 2026-10-18 | 2026-10-18T00:00:00.000Z | 959,608,069.11 | 1.85 | ok |
| RENDER-USDT | render-token | 2026-11-18 | 2026-11-18T00:00:00.000Z | 825,639,833.43 | 1.48 | ok |
| RENDER-USDT | render-token | 2026-12-18 | 2026-12-18T00:00:00.000Z | 575,497,432.57 | 1.03 | ok |
| RESOLV-USDT | resolv | 2026-09-18 | 2026-09-18T00:00:00.000Z | 7,900,200.79 | 0.02 | ok |
| RESOLV-USDT | resolv | 2026-10-18 | 2026-10-18T00:00:00.000Z | 8,428,850.99 | 0.02 | ok |
| RESOLV-USDT | resolv | 2026-11-18 | 2026-11-18T00:00:00.000Z | 7,037,817.49 | 0.01 | ok |
| RESOLV-USDT | resolv | 2026-12-18 | 2026-12-18T00:00:00.000Z | 5,053,873.83 | 0.01 | ok |
| REZ-USDT | renzo | 2026-09-18 | 2026-09-18T00:00:00.000Z | 34,136,148.02 | 0 | ok |
| REZ-USDT | renzo | 2026-10-18 | 2026-10-18T00:00:00.000Z | 32,383,239.64 | 0 | ok |
| REZ-USDT | renzo | 2026-11-18 | 2026-11-18T00:00:00.000Z | 26,049,293.68 | 0 | ok |
| REZ-USDT | renzo | 2026-12-18 | 2026-12-18T00:00:00.000Z | 22,278,290.32 | 0 | ok |
| RIF-USDT | rif-token | 2026-09-18 | 2026-09-18T00:00:00.000Z | 83,381,198.88 | 0.08 | ok |
| RIF-USDT | rif-token | 2026-10-18 | 2026-10-18T00:00:00.000Z | 78,288,579.36 | 0.08 | ok |
| RIF-USDT | rif-token | 2026-11-18 | 2026-11-18T00:00:00.000Z | 52,544,888.87 | 0.05 | ok |
| RIF-USDT | rif-token | 2026-12-18 | 2026-12-18T00:00:00.000Z | 37,233,504.68 | 0.04 | ok |
| RIVER-USDT | river | 2026-09-18 | 2026-09-18T00:00:00.000Z | 23,966,739.55 | 1.22 | ok |
| RIVER-USDT | river | 2026-10-18 | 2026-10-18T00:00:00.000Z | 20,593,425.12 | 1.05 | ok |
| RIVER-USDT | river | 2026-11-18 | 2026-11-18T00:00:00.000Z | 26,253,880.56 | 0.66 | ok |
| RIVER-USDT | river | 2026-12-18 | 2026-12-18T00:00:00.000Z | 42,457,267.8 | 1.03 | ok |
| RLC-USDT | iexec-rlc | 2026-09-18 | 2026-09-18T00:00:00.000Z | 24,289,755.71 | 0.28 | ok |
| RLC-USDT | iexec-rlc | 2026-10-18 | 2026-10-18T00:00:00.000Z | 67,598,874.11 | 0.78 | ok |
| RLC-USDT | iexec-rlc | 2026-11-18 | 2026-11-18T00:00:00.000Z | 30,955,878.99 | 0.36 | ok |
| RLC-USDT | iexec-rlc | 2026-12-18 | 2026-12-18T00:00:00.000Z | 26,132,006.09 | 0.3 | ok |
| RLS-USDT | rayls | 2026-09-18 | 2026-09-18T00:00:00.000Z | 5,098,165.3 | 0 | ok |
| RLS-USDT | rayls | 2026-10-18 | 2026-10-18T00:00:00.000Z | 3,561,554.87 | 0 | ok |
| RLS-USDT | rayls | 2026-11-18 | 2026-11-18T00:00:00.000Z | 3,313,780.46 | 0 | ok |
| RLS-USDT | rayls | 2026-12-18 | 2026-12-18T00:00:00.000Z | 2,440,689.75 | 0 | ok |
| ROBO-USDT | robo-token-2 | 2026-09-18 | 2026-09-18T00:00:00.000Z | 19,137,610.65 | 0.01 | ok |
| ROBO-USDT | robo-token-2 | 2026-10-18 | 2026-10-18T00:00:00.000Z | 15,248,930.42 | 0.01 | ok |
| ROBO-USDT | robo-token-2 | 2026-11-18 | 2026-11-18T00:00:00.000Z | 8,972,954.21 | 0 | ok |
| ROBO-USDT | robo-token-2 | 2026-12-18 | 2026-12-18T00:00:00.000Z | 5,318,435.79 | 0 | ok |
| RON-USDT | ronin | 2026-09-18 | 2026-09-18T00:00:00.000Z | 38,742,648.07 | 0.05 | ok |
| RON-USDT | ronin | 2026-10-18 | 2026-10-18T00:00:00.000Z | 46,132,770.7 | 0.06 | ok |
| RON-USDT | ronin | 2026-11-18 | 2026-11-18T00:00:00.000Z | 29,821,837.25 | 0.04 | ok |
| RON-USDT | ronin | 2026-12-18 | 2026-12-18T00:00:00.000Z | 22,564,189.01 | 0.03 | ok |
| ROSE-USDT | oasis-network | 2026-09-18 | 2026-09-18T00:00:00.000Z | 57,086,045.54 | 0.01 | ok |
| ROSE-USDT | oasis-network | 2026-10-18 | 2026-10-18T00:00:00.000Z | 61,418,012.4 | 0.01 | ok |
| ROSE-USDT | oasis-network | 2026-11-18 | 2026-11-18T00:00:00.000Z | 39,502,367.46 | 0 | ok |
| ROSE-USDT | oasis-network | 2026-12-18 | 2026-12-18T00:00:00.000Z | 28,814,017.31 | 0 | ok |
| RPL-USDT | rocket-pool | 2026-09-18 | 2026-09-18T00:00:00.000Z | 38,108,193.38 | 1.67 | ok |
| RPL-USDT | rocket-pool | 2026-10-18 | 2026-10-18T00:00:00.000Z | 35,593,681.27 | 1.56 | ok |
| RPL-USDT | rocket-pool | 2026-11-18 | 2026-11-18T00:00:00.000Z | 28,588,454.11 | 1.25 | ok |
| RPL-USDT | rocket-pool | 2026-12-18 | 2026-12-18T00:00:00.000Z | 24,012,623.79 | 1.04 | ok |
| RSR-USDT | reserve-rights-token | 2026-09-18 | 2026-09-18T00:00:00.000Z | 87,149,706.99 | 0 | ok |
| RSR-USDT | reserve-rights-token | 2026-10-18 | 2026-10-18T00:00:00.000Z | 129,516,130.96 | 0 | ok |
| RSR-USDT | reserve-rights-token | 2026-11-18 | 2026-11-18T00:00:00.000Z | 83,552,300.11 | 0 | ok |
| RSR-USDT | reserve-rights-token | 2026-12-18 | 2026-12-18T00:00:00.000Z | 62,966,362.39 | 0 | ok |
| RUNE-USDT | thorchain | 2026-09-18 | 2026-09-18T00:00:00.000Z | 164,842,504.09 | 0.5 | ok |
| RUNE-USDT | thorchain | 2026-10-18 | 2026-10-18T00:00:00.000Z | 208,161,449.99 | 0.63 | ok |
| RUNE-USDT | thorchain | 2026-11-18 | 2026-11-18T00:00:00.000Z | 184,782,971.38 | 0.56 | ok |
| RUNE-USDT | thorchain | 2026-12-18 | 2026-12-18T00:00:00.000Z | 143,425,503.96 | 0.44 | ok |
| RVN-USDT | ravencoin | 2026-09-18 | 2026-09-18T00:00:00.000Z | 36,061,037.64 | 0 | ok |
| RVN-USDT | ravencoin | 2026-10-18 | 2026-10-18T00:00:00.000Z | 24,117,962.83 | 0 | ok |
| RVN-USDT | ravencoin | 2026-11-18 | 2026-11-18T00:00:00.000Z | 18,614,641.73 | 0 | ok |
| RVN-USDT | ravencoin | 2026-12-18 | 2026-12-18T00:00:00.000Z | 9,566,288.96 | 0 | ok |
| S-USDT | sonic-3 | 2026-09-18 | 2026-09-18T00:00:00.000Z | 104,849,248.35 | 0.03 | ok |
| S-USDT | sonic-3 | 2026-10-18 | 2026-10-18T00:00:00.000Z | 204,904,749.32 | 0.05 | ok |
| S-USDT | sonic-3 | 2026-11-18 | 2026-11-18T00:00:00.000Z | 129,607,560.43 | 0.03 | ok |
| S-USDT | sonic-3 | 2026-12-18 | 2026-12-18T00:00:00.000Z | 109,012,693.28 | 0.02 | ok |
| SAFE-USDT | safe | 2026-09-18 | 2026-09-18T00:00:00.000Z | 71,875,784.66 | 0.09 | ok |
| SAFE-USDT | safe | 2026-10-18 | 2026-10-18T00:00:00.000Z | 84,934,172.24 | 0.11 | ok |
| SAFE-USDT | safe | 2026-11-18 | 2026-11-18T00:00:00.000Z | 62,951,669.61 | 0.08 | ok |
| SAFE-USDT | safe | 2026-12-18 | 2026-12-18T00:00:00.000Z | 44,827,569.02 | 0.06 | ok |
| SAGA-USDT | saga-2 | 2026-09-18 | 2026-09-18T00:00:00.000Z | 9,218,553.55 | 0.02 | ok |
| SAGA-USDT | saga-2 | 2026-10-18 | 2026-10-18T00:00:00.000Z | 7,958,246.59 | 0.02 | ok |
| SAGA-USDT | saga-2 | 2026-11-18 | 2026-11-18T00:00:00.000Z | 6,030,814.15 | 0.01 | ok |
| SAGA-USDT | saga-2 | 2026-12-18 | 2026-12-18T00:00:00.000Z | 5,171,334.76 | 0.01 | ok |
| SAHARA-USDT | sahara-ai | 2026-09-18 | 2026-09-18T00:00:00.000Z | 31,202,552.78 | 0.01 | ok |
| SAHARA-USDT | sahara-ai | 2026-10-18 | 2026-10-18T00:00:00.000Z | 32,299,816.08 | 0.01 | ok |
| SAHARA-USDT | sahara-ai | 2026-11-18 | 2026-11-18T00:00:00.000Z | 24,425,166.74 | 0.01 | ok |
| SAHARA-USDT | sahara-ai | 2026-12-18 | 2026-12-18T00:00:00.000Z | 16,296,495.71 | 0 | ok |
| SAND-USDT | the-sandbox | 2026-09-18 | 2026-09-18T00:00:00.000Z | 108,018,364.76 | 0.04 | ok |
| SAND-USDT | the-sandbox | 2026-10-18 | 2026-10-18T00:00:00.000Z | 176,139,494.07 | 0.06 | ok |
| SAND-USDT | the-sandbox | 2026-11-18 | 2026-11-18T00:00:00.000Z | 107,208,307.41 | 0.04 | ok |
| SAND-USDT | the-sandbox | 2026-12-18 | 2026-12-18T00:00:00.000Z | 82,759,665.37 | 0.03 | ok |
| SANTOS-USDT | santos-fc-fan-token | 2026-09-18 | 2026-09-18T00:00:00.000Z | 7,810,857.63 | 0.49 | ok |
| SANTOS-USDT | santos-fc-fan-token | 2026-10-18 | 2026-10-18T00:00:00.000Z | 7,603,358.71 | 0.47 | ok |
| SANTOS-USDT | santos-fc-fan-token | 2026-11-18 | 2026-11-18T00:00:00.000Z | 5,612,283.04 | 0.35 | ok |
| SANTOS-USDT | santos-fc-fan-token | 2026-12-18 | 2026-12-18T00:00:00.000Z | 4,404,272.97 | 0.27 | ok |
| SAPIEN-USDT | sapien-2 | 2026-09-18 | 2026-09-18T00:00:00.000Z | 13,865,911.98 | 0.07 | ok |
| SAPIEN-USDT | sapien-2 | 2026-10-18 | 2026-10-18T00:00:00.000Z | 15,124,652.57 | 0.06 | ok |
| SAPIEN-USDT | sapien-2 | 2026-11-18 | 2026-11-18T00:00:00.000Z | 9,497,077.67 | 0.04 | ok |
| SAPIEN-USDT | sapien-2 | 2026-12-18 | 2026-12-18T00:00:00.000Z | 12,469,178.99 | 0.04 | ok |
| SEI-USDT | sei-network | 2026-09-18 | 2026-09-18T00:00:00.000Z | 296,624,477.58 | 0.04 | ok |
| SEI-USDT | sei-network | 2026-10-18 | 2026-10-18T00:00:00.000Z | 420,815,160.13 | 0.06 | ok |
| SEI-USDT | sei-network | 2026-11-18 | 2026-11-18T00:00:00.000Z | 271,678,305.92 | 0.04 | ok |
| SEI-USDT | sei-network | 2026-12-18 | 2026-12-18T00:00:00.000Z | 199,926,132.46 | 0.03 | ok |
| SENT-USDT | sentient | 2026-09-18 | 2026-09-18T00:00:00.000Z | 115,000,866.22 | 0.02 | ok |
| SENT-USDT | sentient | 2026-10-18 | 2026-10-18T00:00:00.000Z | 153,082,948.72 | 0.02 | ok |
| SENT-USDT | sentient | 2026-11-18 | 2026-11-18T00:00:00.000Z | 135,131,629.76 | 0.02 | ok |
| SENT-USDT | sentient | 2026-12-18 | 2026-12-18T00:00:00.000Z | 197,686,231.32 | 0.03 | ok |
| SFP-USDT | safepal | 2026-09-18 | 2026-09-18T00:00:00.000Z | 139,765,613.01 | 0.28 | ok |
| SFP-USDT | safepal | 2026-10-18 | 2026-10-18T00:00:00.000Z | 124,474,398.29 | 0.25 | ok |
| SFP-USDT | safepal | 2026-11-18 | 2026-11-18T00:00:00.000Z | 89,793,492.31 | 0.18 | ok |
| SFP-USDT | safepal | 2026-12-18 | 2026-12-18T00:00:00.000Z | 74,103,713.46 | 0.15 | ok |
| SHELL-USDT | myshell | 2026-09-18 | нет данных | нет данных | нет данных | нет данных |
| SHELL-USDT | myshell | 2026-10-18 | нет данных | нет данных | нет данных | нет данных |
| SHELL-USDT | myshell | 2026-11-18 | нет данных | нет данных | нет данных | нет данных |
| SHELL-USDT | myshell | 2026-12-18 | нет данных | нет данных | нет данных | нет данных |
| SIGN-USDT | sign-global | 2026-09-18 | нет данных | нет данных | нет данных | нет данных |
| SIGN-USDT | sign-global | 2026-10-18 | нет данных | нет данных | нет данных | нет данных |
| SIGN-USDT | sign-global | 2026-11-18 | нет данных | нет данных | нет данных | нет данных |
| SIGN-USDT | sign-global | 2026-12-18 | нет данных | нет данных | нет данных | нет данных |
| SIREN-USDT | siren-2 | 2026-09-18 | 2026-09-18T00:00:00.000Z | 18,262,298.42 | 0.03 | ok |
| SIREN-USDT | siren-2 | 2026-10-18 | 2026-10-18T00:00:00.000Z | 33,157,545.13 | 0.05 | ok |
| SIREN-USDT | siren-2 | 2026-11-18 | 2026-11-18T00:00:00.000Z | 18,878,410.61 | 0.03 | ok |
| SIREN-USDT | siren-2 | 2026-12-18 | 2026-12-18T00:00:00.000Z | 7,960,244.39 | 0.01 | ok |
| SKL-USDT | skale | 2026-09-18 | 2026-09-18T00:00:00.000Z | 23,056,400.01 | 0 | ok |
| SKL-USDT | skale | 2026-10-18 | 2026-10-18T00:00:00.000Z | 28,981,490.46 | 0 | ok |
| SKL-USDT | skale | 2026-11-18 | 2026-11-18T00:00:00.000Z | 19,048,283.54 | 0 | ok |
| SKL-USDT | skale | 2026-12-18 | 2026-12-18T00:00:00.000Z | 13,973,943.04 | 0 | ok |
| SKR-USDT | seeker | 2026-09-18 | 2026-09-18T00:00:00.000Z | 135,229,918.83 | 0.02 | ok |
| SKR-USDT | seeker | 2026-10-18 | 2026-10-18T00:00:00.000Z | 106,845,390.59 | 0.01 | ok |
| SKR-USDT | seeker | 2026-11-18 | 2026-11-18T00:00:00.000Z | 73,905,112.35 | 0.01 | ok |
| SKR-USDT | seeker | 2026-12-18 | 2026-12-18T00:00:00.000Z | 64,365,853.08 | 0.01 | ok |
| SKY-USDT | sky | 2026-09-18 | 2026-09-18T00:00:00.000Z | 1,389,572,508.82 | 0.06 | ok |
| SKY-USDT | sky | 2026-10-18 | 2026-10-18T00:00:00.000Z | 1,654,399,260.91 | 0.07 | ok |
| SKY-USDT | sky | 2026-11-18 | 2026-11-18T00:00:00.000Z | 1,250,848,790.35 | 0.05 | ok |
| SKY-USDT | sky | 2026-12-18 | 2026-12-18T00:00:00.000Z | 1,103,114,169.93 | 0.05 | ok |
| SKYAI-USDT | skyai | 2026-09-18 | 2026-09-18T00:00:00.000Z | 51,114,855 | 0.05 | ok |
| SKYAI-USDT | skyai | 2026-10-18 | 2026-10-18T00:00:00.000Z | 29,907,281.36 | 0.03 | ok |
| SKYAI-USDT | skyai | 2026-11-18 | 2026-11-18T00:00:00.000Z | 39,659,572.44 | 0.04 | ok |
| SKYAI-USDT | skyai | 2026-12-18 | 2026-12-18T00:00:00.000Z | 49,038,813.38 | 0.05 | ok |
| SLP-USDT | smooth-love-potion | 2026-09-18 | 2026-09-18T00:00:00.000Z | 21,545,598.27 | 0 | ok |
| SLP-USDT | smooth-love-potion | 2026-10-18 | 2026-10-18T00:00:00.000Z | 20,587,784.67 | 0 | ok |
| SLP-USDT | smooth-love-potion | 2026-11-18 | 2026-11-18T00:00:00.000Z | 15,642,330.69 | 0 | ok |
| SLP-USDT | smooth-love-potion | 2026-12-18 | 2026-12-18T00:00:00.000Z | 12,759,065.13 | 0 | ok |
| SLX-USDT | solstice | 2026-09-18 | 2026-09-18T00:00:00.000Z | 14,645,794.4 | 0.06 | ok |
| SLX-USDT | solstice | 2026-10-18 | 2026-10-18T00:00:00.000Z | 11,860,086.71 | 0.05 | ok |
| SLX-USDT | solstice | 2026-11-18 | 2026-11-18T00:00:00.000Z | 7,692,303.4 | 0.03 | ok |
| SLX-USDT | solstice | 2026-12-18 | 2026-12-18T00:00:00.000Z | 11,611,023.07 | 0.02 | ok |
| SNX-USDT | havven | 2026-09-18 | 2026-09-18T00:00:00.000Z | 123,689,296.78 | 0.21 | ok |
| SNX-USDT | havven | 2026-10-18 | 2026-10-18T00:00:00.000Z | 124,989,337.06 | 0.22 | ok |
| SNX-USDT | havven | 2026-11-18 | 2026-11-18T00:00:00.000Z | 91,262,800.56 | 0.16 | ok |
| SNX-USDT | havven | 2026-12-18 | 2026-12-18T00:00:00.000Z | 65,488,393.49 | 0.11 | ok |
| SOLV-USDT | solv-protocol | 2026-09-18 | 2026-09-18T00:00:00.000Z | 24,879,093.46 | 0 | ok |
| SOLV-USDT | solv-protocol | 2026-10-18 | 2026-10-18T00:00:00.000Z | 24,337,819.44 | 0 | ok |
| SOLV-USDT | solv-protocol | 2026-11-18 | 2026-11-18T00:00:00.000Z | 25,991,748.09 | 0 | ok |
| SOLV-USDT | solv-protocol | 2026-12-18 | 2026-12-18T00:00:00.000Z | 21,968,518.09 | 0 | ok |
| SOMI-USDT | somnia | 2026-09-18 | 2026-09-18T00:00:00.000Z | 27,794,877.68 | 0.17 | ok |
| SOMI-USDT | somnia | 2026-10-18 | 2026-10-18T00:00:00.000Z | 30,850,762.31 | 0.19 | ok |
| SOMI-USDT | somnia | 2026-11-18 | 2026-11-18T00:00:00.000Z | 22,660,902.44 | 0.14 | ok |
| SOMI-USDT | somnia | 2026-12-18 | 2026-12-18T00:00:00.000Z | 24,897,694.67 | 0.16 | ok |
| SOON-USDT | soon-2 | 2026-09-18 | 2026-09-18T00:00:00.000Z | 61,570,378.39 | 0.18 | ok |
| SOON-USDT | soon-2 | 2026-10-18 | 2026-10-18T00:00:00.000Z | 105,125,975.14 | 0.31 | ok |
| SOON-USDT | soon-2 | 2026-11-18 | 2026-11-18T00:00:00.000Z | 80,645,229.81 | 0.24 | ok |
| SOON-USDT | soon-2 | 2026-12-18 | 2026-12-18T00:00:00.000Z | 142,180,123.7 | 0.21 | ok |
| SOPH-USDT | sophon | 2026-09-18 | 2026-09-18T00:00:00.000Z | 16,113,112.33 | 0 | ok |
| SOPH-USDT | sophon | 2026-10-18 | 2026-10-18T00:00:00.000Z | 10,925,342.68 | 0 | ok |
| SOPH-USDT | sophon | 2026-11-18 | 2026-11-18T00:00:00.000Z | 4,658,938.86 | 0 | ok |
| SOPH-USDT | sophon | 2026-12-18 | 2026-12-18T00:00:00.000Z | 3,233,689.02 | 0 | ok |
| SPACECOIN-USDT | нет данных | 2026-09-18 | нет данных | нет данных | нет данных | нет данных |
| SPACECOIN-USDT | нет данных | 2026-10-18 | нет данных | нет данных | нет данных | нет данных |
| SPACECOIN-USDT | нет данных | 2026-11-18 | нет данных | нет данных | нет данных | нет данных |
| SPACECOIN-USDT | нет данных | 2026-12-18 | нет данных | нет данных | нет данных | нет данных |
| SPK-USDT | spark-2 | 2026-09-18 | 2026-09-18T00:00:00.000Z | 63,758,268.66 | 0.02 | ok |
| SPK-USDT | spark-2 | 2026-10-18 | 2026-10-18T00:00:00.000Z | 66,412,996.27 | 0.02 | ok |
| SPK-USDT | spark-2 | 2026-11-18 | 2026-11-18T00:00:00.000Z | 49,548,933.58 | 0.01 | ok |
| SPK-USDT | spark-2 | 2026-12-18 | 2026-12-18T00:00:00.000Z | 51,096,000.01 | 0.01 | ok |
| SPORTFUN-USDT | нет данных | 2026-09-18 | нет данных | нет данных | нет данных | нет данных |
| SPORTFUN-USDT | нет данных | 2026-10-18 | нет данных | нет данных | нет данных | нет данных |
| SPORTFUN-USDT | нет данных | 2026-11-18 | нет данных | нет данных | нет данных | нет данных |
| SPORTFUN-USDT | нет данных | 2026-12-18 | нет данных | нет данных | нет данных | нет данных |
| SPX-USDT | spx6900 | 2026-09-18 | 2026-09-18T00:00:00.000Z | 430,653,080.16 | 0.46 | ok |
| SPX-USDT | spx6900 | 2026-10-18 | 2026-10-18T00:00:00.000Z | 349,450,526.21 | 0.38 | ok |
| SPX-USDT | spx6900 | 2026-11-18 | 2026-11-18T00:00:00.000Z | 299,350,304.65 | 0.32 | ok |
| SPX-USDT | spx6900 | 2026-12-18 | 2026-12-18T00:00:00.000Z | 217,538,548.44 | 0.23 | ok |
| SQD-USDT | subsquid | 2026-09-18 | 2026-09-18T00:00:00.000Z | 35,325,531.55 | 0.03 | ok |
| SQD-USDT | subsquid | 2026-10-18 | 2026-10-18T00:00:00.000Z | 26,365,987.46 | 0.02 | ok |
| SQD-USDT | subsquid | 2026-11-18 | 2026-11-18T00:00:00.000Z | 19,689,920.98 | 0.01 | ok |
| SQD-USDT | subsquid | 2026-12-18 | 2026-12-18T00:00:00.000Z | 12,515,864.53 | 0.01 | ok |
| SSV-USDT | ssv-network | 2026-09-18 | 2026-09-18T00:00:00.000Z | 41,864,423.33 | 2.85 | ok |
| SSV-USDT | ssv-network | 2026-10-18 | 2026-10-18T00:00:00.000Z | 37,752,032.3 | 2.57 | ok |
| SSV-USDT | ssv-network | 2026-11-18 | 2026-11-18T00:00:00.000Z | 27,809,819.12 | 1.89 | ok |
| SSV-USDT | ssv-network | 2026-12-18 | 2026-12-18T00:00:00.000Z | 24,774,148.11 | 1.69 | ok |
| STABLE-USDT | stable-2 | 2026-09-18 | 2026-09-18T00:00:00.000Z | 622,621,986.6 | 0.02 | ok |
| STABLE-USDT | stable-2 | 2026-10-18 | 2026-10-18T00:00:00.000Z | 698,873,289.93 | 0.03 | ok |
| STABLE-USDT | stable-2 | 2026-11-18 | 2026-11-18T00:00:00.000Z | 379,589,328.79 | 0.02 | ok |
| STABLE-USDT | stable-2 | 2026-12-18 | 2026-12-18T00:00:00.000Z | 218,080,816.6 | 0.01 | ok |
| STAR-USDT | starpower | 2026-09-18 | 2026-09-18T00:00:00.000Z | 15,293,615.36 | 0.04 | ok |
| STAR-USDT | starpower | 2026-10-18 | 2026-10-18T00:00:00.000Z | 12,778,813.95 | 0.03 | ok |
| STAR-USDT | starpower | 2026-11-18 | 2026-11-18T00:00:00.000Z | 14,653,988.15 | 0.04 | ok |
| STAR-USDT | starpower | 2026-12-18 | 2026-12-18T00:00:00.000Z | 12,816,319.93 | 0.03 | ok |
| STBL-USDT | stbl | 2026-09-18 | 2026-09-18T00:00:00.000Z | 12,760,091.29 | 0.03 | ok |
| STBL-USDT | stbl | 2026-10-18 | 2026-10-18T00:00:00.000Z | 11,812,610.61 | 0.02 | ok |
| STBL-USDT | stbl | 2026-11-18 | 2026-11-18T00:00:00.000Z | 10,026,389.05 | 0.02 | ok |
| STBL-USDT | stbl | 2026-12-18 | 2026-12-18T00:00:00.000Z | 7,936,613.55 | 0.02 | ok |
| STEEM-USDT | steem | 2026-09-18 | 2026-09-18T00:00:00.000Z | 30,200,578.29 | 0.05 | ok |
| STEEM-USDT | steem | 2026-10-18 | 2026-10-18T00:00:00.000Z | 29,803,361.56 | 0.05 | ok |
| STEEM-USDT | steem | 2026-11-18 | 2026-11-18T00:00:00.000Z | 24,259,108.46 | 0.04 | ok |
| STEEM-USDT | steem | 2026-12-18 | 2026-12-18T00:00:00.000Z | 21,801,990.48 | 0.04 | ok |
| STO-USDT | stakestone | 2026-09-18 | 2026-09-18T00:00:00.000Z | 8,732,008.56 | 0.04 | ok |
| STO-USDT | stakestone | 2026-10-18 | 2026-10-18T00:00:00.000Z | 7,563,128.24 | 0.03 | ok |
| STO-USDT | stakestone | 2026-11-18 | 2026-11-18T00:00:00.000Z | 5,285,419.83 | 0.02 | ok |
| STO-USDT | stakestone | 2026-12-18 | 2026-12-18T00:00:00.000Z | 3,533,113.26 | 0.02 | ok |
| STONK-USDT | stonk-3 | 2026-09-18 | 2026-09-18T00:00:00.000Z | 206,015,138.97 | 0.25 | ok |
| STONK-USDT | stonk-3 | 2026-10-18 | 2026-10-18T00:00:00.000Z | 83,704,712.75 | 0.11 | ok |
| STONK-USDT | stonk-3 | 2026-11-18 | 2026-11-18T00:00:00.000Z | 35,858,423.76 | 0.05 | ok |
| STONK-USDT | stonk-3 | 2026-12-18 | 2026-12-18T00:00:00.000Z | 43,545,745.98 | 0.06 | ok |
| STRK-USDT | starknet | 2026-09-18 | 2026-09-18T00:00:00.000Z | 212,994,404.16 | 0.03 | ok |
| STRK-USDT | starknet | 2026-10-18 | 2026-10-18T00:00:00.000Z | 489,040,019.97 | 0.06 | ok |
| STRK-USDT | starknet | 2026-11-18 | 2026-11-18T00:00:00.000Z | 263,246,364.91 | 0.03 | ok |
| STRK-USDT | starknet | 2026-12-18 | 2026-12-18T00:00:00.000Z | 328,599,006.73 | 0.04 | ok |
| STRN-USDT | saturn | 2026-09-18 | нет данных | нет данных | нет данных | нет данных |
| STRN-USDT | saturn | 2026-10-18 | нет данных | нет данных | нет данных | нет данных |
| STRN-USDT | saturn | 2026-11-18 | нет данных | нет данных | нет данных | нет данных |
| STRN-USDT | saturn | 2026-12-18 | 2026-12-18T00:00:00.000Z | 8,795,594.91 | 0.06 | ok |
| STX-USDT | blockstack | 2026-09-18 | 2026-09-18T00:00:00.000Z | 469,109,588.5 | 0.25 | ok |
| STX-USDT | blockstack | 2026-10-18 | 2026-10-18T00:00:00.000Z | 690,491,901.63 | 0.37 | ok |
| STX-USDT | blockstack | 2026-11-18 | 2026-11-18T00:00:00.000Z | 527,406,731.15 | 0.28 | ok |
| STX-USDT | blockstack | 2026-12-18 | 2026-12-18T00:00:00.000Z | 329,898,676.64 | 0.17 | ok |
| SUI-USDT | sui | 2026-09-18 | 2026-09-18T00:00:00.000Z | 3,034,556,408.92 | 0.74 | ok |
| SUI-USDT | sui | 2026-10-18 | 2026-10-18T00:00:00.000Z | 4,014,058,570.31 | 0.97 | ok |
| SUI-USDT | sui | 2026-11-18 | 2026-11-18T00:00:00.000Z | 3,055,892,365.95 | 0.74 | ok |
| SUI-USDT | sui | 2026-12-18 | 2026-12-18T00:00:00.000Z | 2,321,917,627.25 | 0.56 | ok |
| SUN-USDT | sun-token | 2026-09-18 | 2026-09-18T00:00:00.000Z | 320,630,626.7 | 0.02 | ok |
| SUN-USDT | sun-token | 2026-10-18 | 2026-10-18T00:00:00.000Z | 319,106,351.91 | 0.02 | ok |
| SUN-USDT | sun-token | 2026-11-18 | 2026-11-18T00:00:00.000Z | 286,251,793.05 | 0.01 | ok |
| SUN-USDT | sun-token | 2026-12-18 | 2026-12-18T00:00:00.000Z | 248,946,121.18 | 0.01 | ok |
| SUPER-USDT | superfarm | 2026-09-18 | 2026-09-18T00:00:00.000Z | 76,364,198.02 | 0.12 | ok |
| SUPER-USDT | superfarm | 2026-10-18 | 2026-10-18T00:00:00.000Z | 124,168,928.79 | 0.19 | ok |
| SUPER-USDT | superfarm | 2026-11-18 | 2026-11-18T00:00:00.000Z | 86,801,085.21 | 0.13 | ok |
| SUPER-USDT | superfarm | 2026-12-18 | 2026-12-18T00:00:00.000Z | 58,837,352.12 | 0.09 | ok |
| SUSHI-USDT | sushi | 2026-09-18 | 2026-09-18T00:00:00.000Z | 66,264,303.4 | 0.23 | ok |
| SUSHI-USDT | sushi | 2026-10-18 | 2026-10-18T00:00:00.000Z | 62,779,544.28 | 0.22 | ok |
| SUSHI-USDT | sushi | 2026-11-18 | 2026-11-18T00:00:00.000Z | 45,007,672.26 | 0.16 | ok |
| SUSHI-USDT | sushi | 2026-12-18 | 2026-12-18T00:00:00.000Z | 35,537,655.14 | 0.12 | ok |
| SWARMS-USDT | swarms | 2026-09-18 | 2026-09-18T00:00:00.000Z | 7,108,136.48 | 0.01 | ok |
| SWARMS-USDT | swarms | 2026-10-18 | 2026-10-18T00:00:00.000Z | 7,081,330.65 | 0.01 | ok |
| SWARMS-USDT | swarms | 2026-11-18 | 2026-11-18T00:00:00.000Z | 5,884,938.01 | 0.01 | ok |
| SWARMS-USDT | swarms | 2026-12-18 | 2026-12-18T00:00:00.000Z | 5,554,593.65 | 0.01 | ok |
| SXT-USDT | space-and-time | 2026-09-18 | 2026-09-18T00:00:00.000Z | 37,217,764.18 | 0.01 | ok |
| SXT-USDT | space-and-time | 2026-10-18 | 2026-10-18T00:00:00.000Z | 38,164,769.61 | 0.01 | ok |
| SXT-USDT | space-and-time | 2026-11-18 | 2026-11-18T00:00:00.000Z | 37,339,245.4 | 0.01 | ok |
| SXT-USDT | space-and-time | 2026-12-18 | 2026-12-18T00:00:00.000Z | 29,409,556.04 | 0.01 | ok |
| SYN-USDT | synapse-2 | 2026-09-18 | 2026-09-18T00:00:00.000Z | 40,981,189.26 | 0.19 | ok |
| SYN-USDT | synapse-2 | 2026-10-18 | 2026-10-18T00:00:00.000Z | 40,318,774.62 | 0.18 | ok |
| SYN-USDT | synapse-2 | 2026-11-18 | 2026-11-18T00:00:00.000Z | 25,212,662.52 | 0.12 | ok |
| SYN-USDT | synapse-2 | 2026-12-18 | 2026-12-18T00:00:00.000Z | 18,073,456.94 | 0.08 | ok |
| SYRUP-USDT | syrup | 2026-09-18 | 2026-09-18T00:00:00.000Z | 240,970,212.78 | 0.21 | ok |
| SYRUP-USDT | syrup | 2026-10-18 | 2026-10-18T00:00:00.000Z | 234,018,616.42 | 0.2 | ok |
| SYRUP-USDT | syrup | 2026-11-18 | 2026-11-18T00:00:00.000Z | 122,976,943.14 | 0.11 | ok |
| SYRUP-USDT | syrup | 2026-12-18 | 2026-12-18T00:00:00.000Z | 76,265,323.46 | 0.07 | ok |
| TA-USDT | trusta-ai | 2026-09-18 | 2026-09-18T00:00:00.000Z | 9,579,369.13 | 0.05 | ok |
| TA-USDT | trusta-ai | 2026-10-18 | 2026-10-18T00:00:00.000Z | 7,473,487.62 | 0.04 | ok |
| TA-USDT | trusta-ai | 2026-11-18 | 2026-11-18T00:00:00.000Z | 18,721,394.71 | 0.1 | ok |
| TA-USDT | trusta-ai | 2026-12-18 | 2026-12-18T00:00:00.000Z | 15,961,527.09 | 0.09 | ok |
| TAC-USDT | tacit-token | 2026-09-18 | нет данных | нет данных | нет данных | нет данных |
| TAC-USDT | tacit-token | 2026-10-18 | нет данных | нет данных | нет данных | нет данных |
| TAC-USDT | tacit-token | 2026-11-18 | нет данных | нет данных | нет данных | нет данных |
| TAC-USDT | tacit-token | 2026-12-18 | 2026-12-18T00:00:00.000Z | 24,971,697.54 | 1.27 | ok |
| TAG-USDT | tagger | 2026-09-18 | 2026-09-18T00:00:00.000Z | 76,944,920.18 | 0 | ok |
| TAG-USDT | tagger | 2026-10-18 | 2026-10-18T00:00:00.000Z | 60,364,170.29 | 0 | ok |
| TAG-USDT | tagger | 2026-11-18 | 2026-11-18T00:00:00.000Z | 56,561,770.48 | 0 | ok |
| TAG-USDT | tagger | 2026-12-18 | 2026-12-18T00:00:00.000Z | 79,568,271.01 | 0 | ok |
| TAIKO-USDT | taiko | 2026-09-18 | 2026-09-18T00:00:00.000Z | 15,890,515.34 | 0.08 | ok |
| TAIKO-USDT | taiko | 2026-10-18 | 2026-10-18T00:00:00.000Z | 16,192,172.06 | 0.07 | ok |
| TAIKO-USDT | taiko | 2026-11-18 | 2026-11-18T00:00:00.000Z | 14,467,017.99 | 0.06 | ok |
| TAIKO-USDT | taiko | 2026-12-18 | 2026-12-18T00:00:00.000Z | 13,623,437.13 | 0.05 | ok |
| TAKE-USDT | overtake | 2026-09-18 | 2026-09-18T00:00:00.000Z | 18,851,405.66 | 0.05 | ok |
| TAKE-USDT | overtake | 2026-10-18 | 2026-10-18T00:00:00.000Z | 20,693,668.71 | 0.06 | ok |
| TAKE-USDT | overtake | 2026-11-18 | 2026-11-18T00:00:00.000Z | 24,587,714.3 | 0.06 | ok |
| TAKE-USDT | overtake | 2026-12-18 | 2026-12-18T00:00:00.000Z | 23,620,182.96 | 0.06 | ok |
| TAO-USDT | bittensor | 2026-09-18 | 2026-09-18T00:00:00.000Z | 2,677,329,416.53 | 232.24 | ok |
| TAO-USDT | bittensor | 2026-10-18 | 2026-10-18T00:00:00.000Z | 3,131,196,931.79 | 269.16 | ok |
| TAO-USDT | bittensor | 2026-11-18 | 2026-11-18T00:00:00.000Z | 2,317,904,355.58 | 197.55 | ok |
| TAO-USDT | bittensor | 2026-12-18 | 2026-12-18T00:00:00.000Z | 1,867,014,941.79 | 159.12 | ok |
| THE-USDT | thena | 2026-09-18 | 2026-09-18T00:00:00.000Z | 9,439,273.18 | 0.07 | ok |
| THE-USDT | thena | 2026-10-18 | 2026-10-18T00:00:00.000Z | 7,677,804.44 | 0.06 | ok |
| THE-USDT | thena | 2026-11-18 | 2026-11-18T00:00:00.000Z | 4,102,413.43 | 0.03 | ok |
| THE-USDT | thena | 2026-12-18 | 2026-12-18T00:00:00.000Z | 2,862,168.89 | 0.02 | ok |
| THETA-USDT | theta-token | 2026-09-18 | 2026-09-18T00:00:00.000Z | 187,692,424.48 | 0.19 | ok |
| THETA-USDT | theta-token | 2026-10-18 | 2026-10-18T00:00:00.000Z | 193,752,829.41 | 0.19 | ok |
| THETA-USDT | theta-token | 2026-11-18 | 2026-11-18T00:00:00.000Z | 132,550,412.75 | 0.13 | ok |
| THETA-USDT | theta-token | 2026-12-18 | 2026-12-18T00:00:00.000Z | 114,132,684.96 | 0.11 | ok |
| TIA-USDT | celestia | 2026-09-18 | 2026-09-18T00:00:00.000Z | 342,225,110.72 | 0.35 | ok |
| TIA-USDT | celestia | 2026-10-18 | 2026-10-18T00:00:00.000Z | 634,192,486.24 | 0.65 | ok |
| TIA-USDT | celestia | 2026-11-18 | 2026-11-18T00:00:00.000Z | 356,337,013.75 | 0.36 | ok |
| TIA-USDT | celestia | 2026-12-18 | 2026-12-18T00:00:00.000Z | 243,301,828.65 | 0.24 | ok |
| TLM-USDT | alien-worlds | 2026-09-18 | 2026-09-18T00:00:00.000Z | 9,723,634.82 | 0 | ok |
| TLM-USDT | alien-worlds | 2026-10-18 | 2026-10-18T00:00:00.000Z | 8,692,762.58 | 0 | ok |
| TLM-USDT | alien-worlds | 2026-11-18 | 2026-11-18T00:00:00.000Z | 7,159,673.6 | 0 | ok |
| TLM-USDT | alien-worlds | 2026-12-18 | 2026-12-18T00:00:00.000Z | 4,997,180.21 | 0 | ok |
| TNSR-USDT | tensor | 2026-09-18 | 2026-09-18T00:00:00.000Z | 25,797,397.73 | 0.03 | ok |
| TNSR-USDT | tensor | 2026-10-18 | 2026-10-18T00:00:00.000Z | 23,803,097.16 | 0.03 | ok |
| TNSR-USDT | tensor | 2026-11-18 | 2026-11-18T00:00:00.000Z | 16,974,515.7 | 0.02 | ok |
| TNSR-USDT | tensor | 2026-12-18 | 2026-12-18T00:00:00.000Z | 10,470,640.76 | 0.01 | ok |
| TOSHI-USDT | toshi | 2026-09-18 | 2026-09-18T00:00:00.000Z | 45,374,625.64 | 0 | ok |
| TOSHI-USDT | toshi | 2026-10-18 | 2026-10-18T00:00:00.000Z | 45,007,449.09 | 0 | ok |
| TOSHI-USDT | toshi | 2026-11-18 | 2026-11-18T00:00:00.000Z | 34,429,990.08 | 0 | ok |
| TOSHI-USDT | toshi | 2026-12-18 | 2026-12-18T00:00:00.000Z | 26,734,079.46 | 0 | ok |
| TOWNS-USDT | towns | 2026-09-18 | 2026-09-18T00:00:00.000Z | 3,952,485.25 | 0 | ok |
| TOWNS-USDT | towns | 2026-10-18 | 2026-10-18T00:00:00.000Z | 3,434,018.76 | 0 | ok |
| TOWNS-USDT | towns | 2026-11-18 | 2026-11-18T00:00:00.000Z | 2,216,636.75 | 0 | ok |
| TOWNS-USDT | towns | 2026-12-18 | 2026-12-18T00:00:00.000Z | 1,287,962.59 | 0 | ok |
| TRADOOR-USDT | tradoor | 2026-09-18 | 2026-09-18T00:00:00.000Z | 8,874,150.93 | 0.62 | ok |
| TRADOOR-USDT | tradoor | 2026-10-18 | 2026-10-18T00:00:00.000Z | 8,283,571.45 | 0.58 | ok |
| TRADOOR-USDT | tradoor | 2026-11-18 | 2026-11-18T00:00:00.000Z | 7,957,384.39 | 0.55 | ok |
| TRADOOR-USDT | tradoor | 2026-12-18 | 2026-12-18T00:00:00.000Z | 8,441,095.19 | 0.59 | ok |
| TRB-USDT | tellor | 2026-09-18 | 2026-09-18T00:00:00.000Z | 48,383,446.88 | 17.18 | ok |
| TRB-USDT | tellor | 2026-10-18 | 2026-10-18T00:00:00.000Z | 50,709,727.98 | 17.91 | ok |
| TRB-USDT | tellor | 2026-11-18 | 2026-11-18T00:00:00.000Z | 37,407,313.43 | 13.19 | ok |
| TRB-USDT | tellor | 2026-12-18 | 2026-12-18T00:00:00.000Z | 33,242,992.09 | 11.7 | ok |
| TREE-USDT | tree-capital | 2026-09-18 | 2026-09-18T00:00:00.000Z | 14,666,955.04 | 0.16 | ok |
| TREE-USDT | tree-capital | 2026-10-18 | 2026-10-18T00:00:00.000Z | 13,343,337.24 | 0.15 | ok |
| TREE-USDT | tree-capital | 2026-11-18 | 2026-11-18T00:00:00.000Z | 15,705,113.29 | 0.17 | ok |
| TREE-USDT | tree-capital | 2026-12-18 | 2026-12-18T00:00:00.000Z | 15,454,254.9 | 0.17 | ok |
| TRIA-USDT | tria | 2026-09-18 | 2026-09-18T00:00:00.000Z | 7,914,962.15 | 0 | ok |
| TRIA-USDT | tria | 2026-10-18 | 2026-10-18T00:00:00.000Z | 5,607,775.52 | 0 | ok |
| TRIA-USDT | tria | 2026-11-18 | 2026-11-18T00:00:00.000Z | 5,139,568.47 | 0 | ok |
| TRIA-USDT | tria | 2026-12-18 | 2026-12-18T00:00:00.000Z | 4,939,543.85 | 0 | ok |
| TRUMPSOL-USDT | нет данных | 2026-09-18 | нет данных | нет данных | нет данных | нет данных |
| TRUMPSOL-USDT | нет данных | 2026-10-18 | нет данных | нет данных | нет данных | нет данных |
| TRUMPSOL-USDT | нет данных | 2026-11-18 | нет данных | нет данных | нет данных | нет данных |
| TRUMPSOL-USDT | нет данных | 2026-12-18 | нет данных | нет данных | нет данных | нет данных |
| TRUST-USDT | intuition | 2026-09-18 | нет данных | нет данных | нет данных | нет данных |
| TRUST-USDT | intuition | 2026-10-18 | нет данных | нет данных | нет данных | нет данных |
| TRUST-USDT | intuition | 2026-11-18 | нет данных | нет данных | нет данных | нет данных |
| TRUST-USDT | intuition | 2026-12-18 | нет данных | нет данных | нет данных | нет данных |
| TRUTH-USDT | swarm-network | 2026-09-18 | 2026-09-18T00:00:00.000Z | 27,870,628.71 | 0.01 | ok |
| TRUTH-USDT | swarm-network | 2026-10-18 | 2026-10-18T00:00:00.000Z | 39,744,770.49 | 0.02 | ok |
| TRUTH-USDT | swarm-network | 2026-11-18 | 2026-11-18T00:00:00.000Z | 28,477,743.17 | 0.01 | ok |
| TRUTH-USDT | swarm-network | 2026-12-18 | 2026-12-18T00:00:00.000Z | 15,670,889.68 | 0.01 | ok |
| TRX-USDT | tron | 2026-09-18 | 2026-09-18T00:00:00.000Z | 31,777,812,148.48 | 0.33 | ok |
| TRX-USDT | tron | 2026-10-18 | 2026-10-18T00:00:00.000Z | 31,674,176,585.15 | 0.33 | ok |
| TRX-USDT | tron | 2026-11-18 | 2026-11-18T00:00:00.000Z | 29,267,330,250.55 | 0.31 | ok |
| TRX-USDT | tron | 2026-12-18 | 2026-12-18T00:00:00.000Z | 26,475,233,275.02 | 0.28 | ok |
| TST-USDT | test-3 | 2026-09-18 | 2026-09-18T00:00:00.000Z | 14,331,118.27 | 0.02 | ok |
| TST-USDT | test-3 | 2026-10-18 | 2026-10-18T00:00:00.000Z | 14,362,582.68 | 0.02 | ok |
| TST-USDT | test-3 | 2026-11-18 | 2026-11-18T00:00:00.000Z | 9,924,412.05 | 0.01 | ok |
| TST-USDT | test-3 | 2026-12-18 | 2026-12-18T00:00:00.000Z | 9,124,921.82 | 0.01 | ok |
| TURBO-USDT | turbo | 2026-09-18 | 2026-09-18T00:00:00.000Z | 63,087,231.1 | 0 | ok |
| TURBO-USDT | turbo | 2026-10-18 | 2026-10-18T00:00:00.000Z | 60,343,335.39 | 0 | ok |
| TURBO-USDT | turbo | 2026-11-18 | 2026-11-18T00:00:00.000Z | 42,287,649.4 | 0 | ok |
| TURBO-USDT | turbo | 2026-12-18 | 2026-12-18T00:00:00.000Z | 32,084,331.76 | 0 | ok |
| TURTLE-USDT | turtle-4 | 2026-09-18 | 2026-09-18T00:00:00.000Z | 6,170,154.19 | 0.04 | ok |
| TURTLE-USDT | turtle-4 | 2026-10-18 | 2026-10-18T00:00:00.000Z | 5,723,735.04 | 0.04 | ok |
| TURTLE-USDT | turtle-4 | 2026-11-18 | 2026-11-18T00:00:00.000Z | 4,611,340.59 | 0.03 | ok |
| TURTLE-USDT | turtle-4 | 2026-12-18 | 2026-12-18T00:00:00.000Z | 3,705,839.57 | 0.02 | ok |
| TUT-USDT | tutorial | 2026-09-18 | 2026-09-18T00:00:00.000Z | 17,172,812.29 | 0.02 | ok |
| TUT-USDT | tutorial | 2026-10-18 | 2026-10-18T00:00:00.000Z | 15,900,533.1 | 0.02 | ok |
| TUT-USDT | tutorial | 2026-11-18 | 2026-11-18T00:00:00.000Z | 11,287,821.8 | 0.01 | ok |
| TUT-USDT | tutorial | 2026-12-18 | 2026-12-18T00:00:00.000Z | 8,286,875.88 | 0.01 | ok |
| TWO-USDT | twostrangers | 2026-09-18 | нет данных | нет данных | нет данных | нет данных |
| TWO-USDT | twostrangers | 2026-10-18 | нет данных | нет данных | нет данных | нет данных |
| TWO-USDT | twostrangers | 2026-11-18 | нет данных | нет данных | нет данных | нет данных |
| TWO-USDT | twostrangers | 2026-12-18 | 2026-12-18T00:00:00.000Z | 1,847,211.35 | 0 | ok |
| TWT-USDT | trust-wallet-token | 2026-09-18 | 2026-09-18T00:00:00.000Z | 219,743,148.68 | 0.53 | ok |
| TWT-USDT | trust-wallet-token | 2026-10-18 | 2026-10-18T00:00:00.000Z | 193,686,264.35 | 0.46 | ok |
| TWT-USDT | trust-wallet-token | 2026-11-18 | 2026-11-18T00:00:00.000Z | 151,466,100.59 | 0.36 | ok |
| TWT-USDT | trust-wallet-token | 2026-12-18 | 2026-12-18T00:00:00.000Z | 105,557,288.07 | 0.25 | ok |
| UAI-USDT | unifai-network | 2026-09-18 | 2026-09-18T00:00:00.000Z | 99,059,136.38 | 0.41 | ok |
| UAI-USDT | unifai-network | 2026-10-18 | 2026-10-18T00:00:00.000Z | 76,789,052.44 | 0.32 | ok |
| UAI-USDT | unifai-network | 2026-11-18 | 2026-11-18T00:00:00.000Z | 7,958,341.47 | 0.03 | ok |
| UAI-USDT | unifai-network | 2026-12-18 | 2026-12-18T00:00:00.000Z | 6,679,022.19 | 0.03 | ok |
| UB-USDT | unibase | 2026-09-18 | 2026-09-18T00:00:00.000Z | 339,721,310.17 | 0.14 | ok |
| UB-USDT | unibase | 2026-10-18 | 2026-10-18T00:00:00.000Z | 305,715,056.47 | 0.12 | ok |
| UB-USDT | unibase | 2026-11-18 | 2026-11-18T00:00:00.000Z | 266,037,318.25 | 0.11 | ok |
| UB-USDT | unibase | 2026-12-18 | 2026-12-18T00:00:00.000Z | 209,395,572.84 | 0.08 | ok |
| UMA-USDT | uma | 2026-09-18 | 2026-09-18T00:00:00.000Z | 33,786,414.53 | 0.37 | ok |
| UMA-USDT | uma | 2026-10-18 | 2026-10-18T00:00:00.000Z | 35,787,627.5 | 0.39 | ok |
| UMA-USDT | uma | 2026-11-18 | 2026-11-18T00:00:00.000Z | 24,179,386.67 | 0.26 | ok |
| UMA-USDT | uma | 2026-12-18 | 2026-12-18T00:00:00.000Z | 19,288,609.97 | 0.21 | ok |
| UNI-USDT | uniswap | 2026-09-18 | 2026-09-18T00:00:00.000Z | 4,600,686,464.23 | 7.79 | ok |
| UNI-USDT | uniswap | 2026-10-18 | 2026-10-18T00:00:00.000Z | 4,338,872,376.25 | 7.15 | ok |
| UNI-USDT | uniswap | 2026-11-18 | 2026-11-18T00:00:00.000Z | 3,227,617,374.34 | 5.31 | ok |
| UNI-USDT | uniswap | 2026-12-18 | 2026-12-18T00:00:00.000Z | 2,410,058,975.11 | 3.98 | ok |
| US-USDT | talus | 2026-09-18 | 2026-09-18T00:00:00.000Z | 44,922,959.04 | 0.02 | ok |
| US-USDT | talus | 2026-10-18 | 2026-10-18T00:00:00.000Z | 17,491,974.62 | 0.01 | ok |
| US-USDT | talus | 2026-11-18 | 2026-11-18T00:00:00.000Z | 10,474,635.3 | 0 | ok |
| US-USDT | talus | 2026-12-18 | 2026-12-18T00:00:00.000Z | 6,194,045.89 | 0 | ok |
| USELESS-USDT | useless-3 | 2026-09-18 | 2026-09-18T00:00:00.000Z | 264,083,728.35 | 0.26 | ok |
| USELESS-USDT | useless-3 | 2026-10-18 | 2026-10-18T00:00:00.000Z | 154,313,844.35 | 0.15 | ok |
| USELESS-USDT | useless-3 | 2026-11-18 | 2026-11-18T00:00:00.000Z | 97,768,513.26 | 0.1 | ok |
| USELESS-USDT | useless-3 | 2026-12-18 | 2026-12-18T00:00:00.000Z | 93,276,399.71 | 0.09 | ok |
| USUAL-USDT | usual | 2026-09-18 | 2026-09-18T00:00:00.000Z | 22,622,270.27 | 0.01 | ok |
| USUAL-USDT | usual | 2026-10-18 | 2026-10-18T00:00:00.000Z | 20,768,886.76 | 0.01 | ok |
| USUAL-USDT | usual | 2026-11-18 | 2026-11-18T00:00:00.000Z | 20,965,295.45 | 0.01 | ok |
| USUAL-USDT | usual | 2026-12-18 | 2026-12-18T00:00:00.000Z | 20,833,220.79 | 0.01 | ok |
| VANA-USDT | vana | 2026-09-18 | 2026-09-18T00:00:00.000Z | 29,746,630.38 | 0.97 | ok |
| VANA-USDT | vana | 2026-10-18 | 2026-10-18T00:00:00.000Z | 29,227,839.07 | 0.95 | ok |
| VANA-USDT | vana | 2026-11-18 | 2026-11-18T00:00:00.000Z | 20,189,688.43 | 0.66 | ok |
| VANA-USDT | vana | 2026-12-18 | 2026-12-18T00:00:00.000Z | 19,107,047.32 | 0.62 | ok |
| VELVET-USDT | velvet | 2026-09-18 | 2026-09-18T00:00:00.000Z | 26,142,478.85 | 0.06 | ok |
| VELVET-USDT | velvet | 2026-10-18 | 2026-10-18T00:00:00.000Z | 32,544,711.5 | 0.07 | ok |
| VELVET-USDT | velvet | 2026-11-18 | 2026-11-18T00:00:00.000Z | 25,963,809.69 | 0.05 | ok |
| VELVET-USDT | velvet | 2026-12-18 | 2026-12-18T00:00:00.000Z | 27,234,064.77 | 0.06 | ok |
| VET-USDT | vechain | 2026-09-18 | 2026-09-18T00:00:00.000Z | 632,783,314.77 | 0.01 | ok |
| VET-USDT | vechain | 2026-10-18 | 2026-10-18T00:00:00.000Z | 580,437,828.32 | 0.01 | ok |
| VET-USDT | vechain | 2026-11-18 | 2026-11-18T00:00:00.000Z | 427,613,195.61 | 0 | ok |
| VET-USDT | vechain | 2026-12-18 | 2026-12-18T00:00:00.000Z | 333,539,697.07 | 0 | ok |
| VIRTUAL-USDT | virtual-protocol | 2026-09-18 | 2026-09-18T00:00:00.000Z | 403,714,287.92 | 0.61 | ok |
| VIRTUAL-USDT | virtual-protocol | 2026-10-18 | 2026-10-18T00:00:00.000Z | 431,030,413.84 | 0.65 | ok |
| VIRTUAL-USDT | virtual-protocol | 2026-11-18 | 2026-11-18T00:00:00.000Z | 296,733,914.73 | 0.45 | ok |
| VIRTUAL-USDT | virtual-protocol | 2026-12-18 | 2026-12-18T00:00:00.000Z | 176,750,519.39 | 0.27 | ok |
| VRAX-USDT | commander-vrax-2 | 2026-09-18 | нет данных | нет данных | нет данных | нет данных |
| VRAX-USDT | commander-vrax-2 | 2026-10-18 | 2026-10-18T00:00:00.000Z | 4,509,767.01 | 0 | ok |
| VRAX-USDT | commander-vrax-2 | 2026-11-18 | 2026-11-18T00:00:00.000Z | 2,707,510.54 | 0 | ok |
| VRAX-USDT | commander-vrax-2 | 2026-12-18 | 2026-12-18T00:00:00.000Z | 2,408,293.24 | 0 | ok |
| VTHO-USDT | vethor-token | 2026-09-18 | 2026-09-18T00:00:00.000Z | 69,765,944.54 | 0 | ok |
| VTHO-USDT | vethor-token | 2026-10-18 | 2026-10-18T00:00:00.000Z | 67,583,885.88 | 0 | ok |
| VTHO-USDT | vethor-token | 2026-11-18 | 2026-11-18T00:00:00.000Z | 47,819,348.54 | 0 | ok |
| VTHO-USDT | vethor-token | 2026-12-18 | 2026-12-18T00:00:00.000Z | 38,496,111.36 | 0 | ok |
| VVV-USDT | venice-token | 2026-09-18 | 2026-09-18T00:00:00.000Z | 1,233,887,419.81 | 25.69 | ok |
| VVV-USDT | venice-token | 2026-10-18 | 2026-10-18T00:00:00.000Z | 1,083,465,327.57 | 22.32 | ok |
| VVV-USDT | venice-token | 2026-11-18 | 2026-11-18T00:00:00.000Z | 1,031,589,822.86 | 21.05 | ok |
| VVV-USDT | venice-token | 2026-12-18 | 2026-12-18T00:00:00.000Z | 1,294,294,361.68 | 26.08 | ok |
| W-USDT | wormhole | 2026-09-18 | 2026-09-18T00:00:00.000Z | 64,777,013.35 | 0.01 | ok |
| W-USDT | wormhole | 2026-10-18 | 2026-10-18T00:00:00.000Z | 92,297,864.91 | 0.01 | ok |
| W-USDT | wormhole | 2026-11-18 | 2026-11-18T00:00:00.000Z | 60,751,487.52 | 0.01 | ok |
| W-USDT | wormhole | 2026-12-18 | 2026-12-18T00:00:00.000Z | 46,535,062.07 | 0.01 | ok |
| WAL-USDT | walrus-2 | 2026-09-18 | 2026-09-18T00:00:00.000Z | 70,781,052.09 | 0.03 | ok |
| WAL-USDT | walrus-2 | 2026-10-18 | 2026-10-18T00:00:00.000Z | 106,772,337.04 | 0.04 | ok |
| WAL-USDT | walrus-2 | 2026-11-18 | 2026-11-18T00:00:00.000Z | 65,623,270.97 | 0.02 | ok |
| WAL-USDT | walrus-2 | 2026-12-18 | 2026-12-18T00:00:00.000Z | 51,748,990.38 | 0.02 | ok |
| WAVES-USDT | waves | 2026-09-18 | 2026-09-18T00:00:00.000Z | 25,938,506.38 | 0.26 | ok |
| WAVES-USDT | waves | 2026-10-18 | 2026-10-18T00:00:00.000Z | 23,721,537.15 | 0.24 | ok |
| WAVES-USDT | waves | 2026-11-18 | 2026-11-18T00:00:00.000Z | 17,077,037.85 | 0.17 | ok |
| WAVES-USDT | waves | 2026-12-18 | 2026-12-18T00:00:00.000Z | 8,230,201.28 | 0.08 | ok |
| WAXP-USDT | wax | 2026-09-18 | 2026-09-18T00:00:00.000Z | 22,820,099.77 | 0 | ok |
| WAXP-USDT | wax | 2026-10-18 | 2026-10-18T00:00:00.000Z | 22,671,445.04 | 0 | ok |
| WAXP-USDT | wax | 2026-11-18 | 2026-11-18T00:00:00.000Z | 16,420,385.09 | 0 | ok |
| WAXP-USDT | wax | 2026-12-18 | 2026-12-18T00:00:00.000Z | 14,005,839.75 | 0 | ok |
| WCT-USDT | connect-token-wct | 2026-09-18 | 2026-09-18T00:00:00.000Z | 16,332,439.13 | 0.04 | ok |
| WCT-USDT | connect-token-wct | 2026-10-18 | 2026-10-18T00:00:00.000Z | 17,054,087.97 | 0.04 | ok |
| WCT-USDT | connect-token-wct | 2026-11-18 | 2026-11-18T00:00:00.000Z | 13,955,615.64 | 0.03 | ok |
| WCT-USDT | connect-token-wct | 2026-12-18 | 2026-12-18T00:00:00.000Z | 11,159,626.61 | 0.02 | ok |
| WET-USDT | humidifi | 2026-09-18 | 2026-09-18T00:00:00.000Z | 13,452,077.69 | 0.06 | ok |
| WET-USDT | humidifi | 2026-10-18 | 2026-10-18T00:00:00.000Z | 11,914,391.1 | 0.05 | ok |
| WET-USDT | humidifi | 2026-11-18 | 2026-11-18T00:00:00.000Z | 9,213,895.08 | 0.04 | ok |
| WET-USDT | humidifi | 2026-12-18 | 2026-12-18T00:00:00.000Z | 7,119,687.42 | 0.03 | ok |
| WIF-USDT | dogwifcoin | 2026-09-18 | 2026-09-18T00:00:00.000Z | 185,945,430.39 | 0.19 | ok |
| WIF-USDT | dogwifcoin | 2026-10-18 | 2026-10-18T00:00:00.000Z | 198,077,589.75 | 0.2 | ok |
| WIF-USDT | dogwifcoin | 2026-11-18 | 2026-11-18T00:00:00.000Z | 136,406,984.89 | 0.14 | ok |
| WIF-USDT | dogwifcoin | 2026-12-18 | 2026-12-18T00:00:00.000Z | 111,281,328.22 | 0.11 | ok |
| WLD-USDT | worldcoin-wld | 2026-09-18 | 2026-09-18T00:00:00.000Z | 1,379,550,742.12 | 0.38 | ok |
| WLD-USDT | worldcoin-wld | 2026-10-18 | 2026-10-18T00:00:00.000Z | 1,876,802,279.32 | 0.49 | ok |
| WLD-USDT | worldcoin-wld | 2026-11-18 | 2026-11-18T00:00:00.000Z | 1,022,482,303.55 | 0.27 | ok |
| WLD-USDT | worldcoin-wld | 2026-12-18 | 2026-12-18T00:00:00.000Z | 847,860,022.79 | 0.22 | ok |
| WLFI-USDT | world-liberty-financial | 2026-09-18 | 2026-09-18T00:00:00.000Z | 1,852,314,289.53 | 0.06 | ok |
| WLFI-USDT | world-liberty-financial | 2026-10-18 | 2026-10-18T00:00:00.000Z | 1,810,267,125.08 | 0.06 | ok |
| WLFI-USDT | world-liberty-financial | 2026-11-18 | 2026-11-18T00:00:00.000Z | 1,452,229,036.78 | 0.05 | ok |
| WLFI-USDT | world-liberty-financial | 2026-12-18 | 2026-12-18T00:00:00.000Z | 172,184,617.48 | 0.01 | ok |
| WOO-USDT | woo-network | 2026-09-18 | 2026-09-18T00:00:00.000Z | 20,198,881.41 | 0.01 | ok |
| WOO-USDT | woo-network | 2026-10-18 | 2026-10-18T00:00:00.000Z | 20,692,528.08 | 0.01 | ok |
| WOO-USDT | woo-network | 2026-11-18 | 2026-11-18T00:00:00.000Z | 17,138,683.17 | 0.01 | ok |
| WOO-USDT | woo-network | 2026-12-18 | 2026-12-18T00:00:00.000Z | 22,298,350.4 | 0.01 | ok |
| WOTAMALAILE-USDT | нет данных | 2026-09-18 | нет данных | нет данных | нет данных | нет данных |
| WOTAMALAILE-USDT | нет данных | 2026-10-18 | нет данных | нет данных | нет данных | нет данных |
| WOTAMALAILE-USDT | нет данных | 2026-11-18 | нет данных | нет данных | нет данных | нет данных |
| WOTAMALAILE-USDT | нет данных | 2026-12-18 | нет данных | нет данных | нет данных | нет данных |
| XAI-USDT | sideshift-token | 2026-09-18 | нет данных | нет данных | нет данных | нет данных |
| XAI-USDT | sideshift-token | 2026-10-18 | нет данных | нет данных | нет данных | нет данных |
| XAI-USDT | sideshift-token | 2026-11-18 | нет данных | нет данных | нет данных | нет данных |
| XAI-USDT | sideshift-token | 2026-12-18 | нет данных | нет данных | нет данных | нет данных |
| XAN-USDT | anoma | 2026-09-18 | 2026-09-18T00:00:00.000Z | 29,629,564.29 | 0.01 | ok |
| XAN-USDT | anoma | 2026-10-18 | 2026-10-18T00:00:00.000Z | 24,537,986.41 | 0.01 | ok |
| XAN-USDT | anoma | 2026-11-18 | 2026-11-18T00:00:00.000Z | 22,017,978.17 | 0.01 | ok |
| XAN-USDT | anoma | 2026-12-18 | 2026-12-18T00:00:00.000Z | 26,325,323.41 | 0.01 | ok |
| XAUT-USDT | tether-gold | 2026-09-18 | 2026-09-18T00:00:00.000Z | 2,705,600,629.87 | 4,344.09 | ok |
| XAUT-USDT | tether-gold | 2026-10-18 | 2026-10-18T00:00:00.000Z | 3,356,556,213.13 | 4,149.05 | ok |
| XAUT-USDT | tether-gold | 2026-11-18 | 2026-11-18T00:00:00.000Z | 3,102,926,159.89 | 3,835.53 | ok |
| XAUT-USDT | tether-gold | 2026-12-18 | 2026-12-18T00:00:00.000Z | 2,970,360,538.06 | 3,671.67 | ok |
| XCN-USDT | chain-2 | 2026-09-18 | 2026-09-18T00:00:00.000Z | 156,829,217.92 | 0 | ok |
| XCN-USDT | chain-2 | 2026-10-18 | 2026-10-18T00:00:00.000Z | 160,185,008.31 | 0 | ok |
| XCN-USDT | chain-2 | 2026-11-18 | 2026-11-18T00:00:00.000Z | 122,670,419.44 | 0 | ok |
| XCN-USDT | chain-2 | 2026-12-18 | 2026-12-18T00:00:00.000Z | 100,284,788.61 | 0 | ok |
| XDP-USDT | doppler-finance | 2026-09-18 | нет данных | нет данных | нет данных | нет данных |
| XDP-USDT | doppler-finance | 2026-10-18 | 2026-10-18T00:00:00.000Z | 17,805,265.43 | 0.02 | ok |
| XDP-USDT | doppler-finance | 2026-11-18 | 2026-11-18T00:00:00.000Z | 16,943,666.35 | 0.02 | ok |
| XDP-USDT | doppler-finance | 2026-12-18 | 2026-12-18T00:00:00.000Z | 9,917,900.55 | 0.01 | ok |
| XLM-USDT | stellar | 2026-09-18 | 2026-09-18T00:00:00.000Z | 6,389,160,308.61 | 0.18 | ok |
| XLM-USDT | stellar | 2026-10-18 | 2026-10-18T00:00:00.000Z | 6,229,893,035.83 | 0.18 | ok |
| XLM-USDT | stellar | 2026-11-18 | 2026-11-18T00:00:00.000Z | 5,006,693,643.41 | 0.14 | ok |
| XLM-USDT | stellar | 2026-12-18 | 2026-12-18T00:00:00.000Z | 4,233,316,819.89 | 0.12 | ok |
| XMR-USDT | monero | 2026-09-18 | 2026-09-18T00:00:00.000Z | 9,726,002,517.65 | 517.18 | ok |
| XMR-USDT | monero | 2026-10-18 | 2026-10-18T00:00:00.000Z | 10,732,693,796.05 | 570.31 | ok |
| XMR-USDT | monero | 2026-11-18 | 2026-11-18T00:00:00.000Z | 9,588,250,554.22 | 509.14 | ok |
| XMR-USDT | monero | 2026-12-18 | 2026-12-18T00:00:00.000Z | 6,766,133,277.96 | 359.04 | ok |
| XNY-USDT | codatta | 2026-09-18 | 2026-09-18T00:00:00.000Z | 21,152,809.03 | 0.01 | ok |
| XNY-USDT | codatta | 2026-10-18 | 2026-10-18T00:00:00.000Z | 17,522,089.62 | 0 | ok |
| XNY-USDT | codatta | 2026-11-18 | 2026-11-18T00:00:00.000Z | 17,038,884.99 | 0 | ok |
| XNY-USDT | codatta | 2026-12-18 | 2026-12-18T00:00:00.000Z | 13,461,711.38 | 0 | ok |
| XPIN-USDT | xpin-network | 2026-09-18 | 2026-09-18T00:00:00.000Z | 35,306,568.23 | 0 | ok |
| XPIN-USDT | xpin-network | 2026-10-18 | 2026-10-18T00:00:00.000Z | 32,681,765.29 | 0 | ok |
| XPIN-USDT | xpin-network | 2026-11-18 | 2026-11-18T00:00:00.000Z | 30,731,816.78 | 0 | ok |
| XPIN-USDT | xpin-network | 2026-12-18 | 2026-12-18T00:00:00.000Z | 32,972,438.94 | 0 | ok |
| XPL-USDT | plasma | 2026-09-18 | 2026-09-18T00:00:00.000Z | 242,412,686.63 | 0.09 | ok |
| XPL-USDT | plasma | 2026-10-18 | 2026-10-18T00:00:00.000Z | 356,828,681.63 | 0.08 | ok |
| XPL-USDT | plasma | 2026-11-18 | 2026-11-18T00:00:00.000Z | 221,101,610 | 0.05 | ok |
| XPL-USDT | plasma | 2026-12-18 | 2026-12-18T00:00:00.000Z | 123,624,317.7 | 0.02 | ok |
| XRP-USDT | ripple | 2026-09-18 | 2026-09-18T00:00:00.000Z | 81,456,784,321.8 | 1.3 | ok |
| XRP-USDT | ripple | 2026-10-18 | 2026-10-18T00:00:00.000Z | 81,604,863,369.31 | 1.29 | ok |
| XRP-USDT | ripple | 2026-11-18 | 2026-11-18T00:00:00.000Z | 62,429,533,362.41 | 0.98 | ok |
| XRP-USDT | ripple | 2026-12-18 | 2026-12-18T00:00:00.000Z | 48,536,324,469.96 | 0.76 | ok |
| XTEN-USDT | extended-2 | 2026-09-18 | нет данных | нет данных | нет данных | нет данных |
| XTEN-USDT | extended-2 | 2026-10-18 | нет данных | нет данных | нет данных | нет данных |
| XTEN-USDT | extended-2 | 2026-11-18 | нет данных | нет данных | нет данных | нет данных |
| XTEN-USDT | extended-2 | 2026-12-18 | 2026-12-18T00:00:00.000Z | 46,076,810.41 | 0.15 | ok |
| XTZ-USDT | tezos | 2026-09-18 | 2026-09-18T00:00:00.000Z | 278,865,366.29 | 0.25 | ok |
| XTZ-USDT | tezos | 2026-10-18 | 2026-10-18T00:00:00.000Z | 330,496,285.79 | 0.3 | ok |
| XTZ-USDT | tezos | 2026-11-18 | 2026-11-18T00:00:00.000Z | 234,460,043.63 | 0.21 | ok |
| XTZ-USDT | tezos | 2026-12-18 | 2026-12-18T00:00:00.000Z | 197,904,669.9 | 0.18 | ok |
| XVG-USDT | verge | 2026-09-18 | 2026-09-18T00:00:00.000Z | 49,118,598.17 | 0 | ok |
| XVG-USDT | verge | 2026-10-18 | 2026-10-18T00:00:00.000Z | 42,450,254.99 | 0 | ok |
| XVG-USDT | verge | 2026-11-18 | 2026-11-18T00:00:00.000Z | 28,511,902.75 | 0 | ok |
| XVG-USDT | verge | 2026-12-18 | 2026-12-18T00:00:00.000Z | 26,718,654.56 | 0 | ok |
| YB-USDT | yield-basis | 2026-09-18 | 2026-09-18T00:00:00.000Z | 19,284,254.85 | 0.08 | ok |
| YB-USDT | yield-basis | 2026-10-18 | 2026-10-18T00:00:00.000Z | 17,920,670.36 | 0.07 | ok |
| YB-USDT | yield-basis | 2026-11-18 | 2026-11-18T00:00:00.000Z | 13,194,032.72 | 0.04 | ok |
| YB-USDT | yield-basis | 2026-12-18 | 2026-12-18T00:00:00.000Z | 18,925,712.45 | 0.06 | ok |
| YFI-USDT | yearn-finance | 2026-09-18 | 2026-09-18T00:00:00.000Z | 75,769,962.75 | 2,100.29 | ok |
| YFI-USDT | yearn-finance | 2026-10-18 | 2026-10-18T00:00:00.000Z | 79,718,622.28 | 2,209.75 | ok |
| YFI-USDT | yearn-finance | 2026-11-18 | 2026-11-18T00:00:00.000Z | 63,397,767.87 | 1,767.41 | ok |
| YFI-USDT | yearn-finance | 2026-12-18 | 2026-12-18T00:00:00.000Z | 50,273,575.65 | 1,401.53 | ok |
| YGG-USDT | yield-guild-games | 2026-09-18 | 2026-09-18T00:00:00.000Z | 21,293,505.42 | 0.02 | ok |
| YGG-USDT | yield-guild-games | 2026-10-18 | 2026-10-18T00:00:00.000Z | 22,174,591.33 | 0.02 | ok |
| YGG-USDT | yield-guild-games | 2026-11-18 | 2026-11-18T00:00:00.000Z | 17,511,404.22 | 0.02 | ok |
| YGG-USDT | yield-guild-games | 2026-12-18 | 2026-12-18T00:00:00.000Z | 16,623,796.03 | 0.02 | ok |
| ZAMA-USDT | zama | 2026-09-18 | 2026-09-18T00:00:00.000Z | 127,369,775.76 | 0.05 | ok |
| ZAMA-USDT | zama | 2026-10-18 | 2026-10-18T00:00:00.000Z | 183,038,210.04 | 0.07 | ok |
| ZAMA-USDT | zama | 2026-11-18 | 2026-11-18T00:00:00.000Z | 153,308,770.07 | 0.06 | ok |
| ZAMA-USDT | zama | 2026-12-18 | 2026-12-18T00:00:00.000Z | 79,984,821.45 | 0.03 | ok |
| ZBT-USDT | zerobase | 2026-09-18 | нет данных | нет данных | нет данных | нет данных |
| ZBT-USDT | zerobase | 2026-10-18 | нет данных | нет данных | нет данных | нет данных |
| ZBT-USDT | zerobase | 2026-11-18 | нет данных | нет данных | нет данных | нет данных |
| ZBT-USDT | zerobase | 2026-12-18 | нет данных | нет данных | нет данных | нет данных |
| ZEC-USDT | zcash | 2026-09-18 | 2026-09-18T00:00:00.000Z | 24,840,664,272.59 | 1,466.59 | ok |
| ZEC-USDT | zcash | 2026-10-18 | 2026-10-18T00:00:00.000Z | 19,135,676,997.8 | 1,126.24 | ok |
| ZEC-USDT | zcash | 2026-11-18 | 2026-11-18T00:00:00.000Z | 16,495,874,927.32 | 967.68 | ok |
| ZEC-USDT | zcash | 2026-12-18 | 2026-12-18T00:00:00.000Z | 11,223,967,540.89 | 656.34 | ok |
| ZEN-USDT | zencash | 2026-09-18 | 2026-09-18T00:00:00.000Z | 133,968,180.43 | 7.31 | ok |
| ZEN-USDT | zencash | 2026-10-18 | 2026-10-18T00:00:00.000Z | 108,974,852.87 | 5.92 | ok |
| ZEN-USDT | zencash | 2026-11-18 | 2026-11-18T00:00:00.000Z | 77,169,017.83 | 4.18 | ok |
| ZEN-USDT | zencash | 2026-12-18 | 2026-12-18T00:00:00.000Z | 59,755,999.63 | 3.22 | ok |
| ZEREBRO-USDT | zerebro | 2026-09-18 | 2026-09-18T00:00:00.000Z | 30,243,334.83 | 0.03 | ok |
| ZEREBRO-USDT | zerebro | 2026-10-18 | 2026-10-18T00:00:00.000Z | 25,250,521.5 | 0.03 | ok |
| ZEREBRO-USDT | zerebro | 2026-11-18 | 2026-11-18T00:00:00.000Z | 21,851,572.78 | 0.02 | ok |
| ZEREBRO-USDT | zerebro | 2026-12-18 | 2026-12-18T00:00:00.000Z | 24,557,731.57 | 0.02 | ok |
| ZEST-USDT | zest-protocol | 2026-09-18 | 2026-09-18T00:00:00.000Z | 19,602,934.68 | 0.13 | ok |
| ZEST-USDT | zest-protocol | 2026-10-18 | 2026-10-18T00:00:00.000Z | 26,355,328.63 | 0.18 | ok |
| ZEST-USDT | zest-protocol | 2026-11-18 | 2026-11-18T00:00:00.000Z | 16,903,950.68 | 0.12 | ok |
| ZEST-USDT | zest-protocol | 2026-12-18 | 2026-12-18T00:00:00.000Z | 14,085,917.25 | 0.1 | ok |
| ZETA-USDT | zetachain | 2026-09-18 | 2026-09-18T00:00:00.000Z | 54,933,981 | 0.03 | ok |
| ZETA-USDT | zetachain | 2026-10-18 | 2026-10-18T00:00:00.000Z | 70,234,983.51 | 0.04 | ok |
| ZETA-USDT | zetachain | 2026-11-18 | 2026-11-18T00:00:00.000Z | 49,937,712.88 | 0.03 | ok |
| ZETA-USDT | zetachain | 2026-12-18 | 2026-12-18T00:00:00.000Z | 38,995,674.78 | 0.02 | ok |
| ZIL-USDT | zilliqa | 2026-09-18 | 2026-09-18T00:00:00.000Z | 56,507,024.12 | 0 | ok |
| ZIL-USDT | zilliqa | 2026-10-18 | 2026-10-18T00:00:00.000Z | 44,904,132.14 | 0 | ok |
| ZIL-USDT | zilliqa | 2026-11-18 | 2026-11-18T00:00:00.000Z | 18,839,809.99 | 0 | ok |
| ZIL-USDT | zilliqa | 2026-12-18 | 2026-12-18T00:00:00.000Z | 15,998,630.03 | 0 | ok |
| ZK-USDT | zksync | 2026-09-18 | 2026-09-18T00:00:00.000Z | 95,641,002.65 | 0.01 | ok |
| ZK-USDT | zksync | 2026-10-18 | 2026-10-18T00:00:00.000Z | 162,893,234.61 | 0.02 | ok |
| ZK-USDT | zksync | 2026-11-18 | 2026-11-18T00:00:00.000Z | 87,158,431.17 | 0.01 | ok |
| ZK-USDT | zksync | 2026-12-18 | 2026-12-18T00:00:00.000Z | 66,696,142.5 | 0.01 | ok |
| ZKC-USDT | boundless | 2026-09-18 | 2026-09-18T00:00:00.000Z | 11,058,081.63 | 0.04 | ok |
| ZKC-USDT | boundless | 2026-10-18 | 2026-10-18T00:00:00.000Z | 10,125,955.49 | 0.03 | ok |
| ZKC-USDT | boundless | 2026-11-18 | 2026-11-18T00:00:00.000Z | 7,025,686.85 | 0.02 | ok |
| ZKC-USDT | boundless | 2026-12-18 | 2026-12-18T00:00:00.000Z | 5,007,479.16 | 0.02 | ok |
| ZKP-USDT | zkpass | 2026-09-18 | 2026-09-18T00:00:00.000Z | 8,754,883.93 | 0.04 | ok |
| ZKP-USDT | zkpass | 2026-10-18 | 2026-10-18T00:00:00.000Z | 8,683,934.38 | 0.04 | ok |
| ZKP-USDT | zkpass | 2026-11-18 | 2026-11-18T00:00:00.000Z | 6,396,679.45 | 0.03 | ok |
| ZKP-USDT | zkpass | 2026-12-18 | 2026-12-18T00:00:00.000Z | 4,417,970.13 | 0.02 | ok |
| ZORA-USDT | zora | 2026-09-18 | 2026-09-18T00:00:00.000Z | 34,298,224.3 | 0.01 | ok |
| ZORA-USDT | zora | 2026-10-18 | 2026-10-18T00:00:00.000Z | 29,366,912.39 | 0.01 | ok |
| ZORA-USDT | zora | 2026-11-18 | 2026-11-18T00:00:00.000Z | 21,370,340.89 | 0 | ok |
| ZORA-USDT | zora | 2026-12-18 | 2026-12-18T00:00:00.000Z | 15,155,403.62 | 0 | ok |
| ZRO-USDT | layerzero | 2026-09-18 | 2026-09-18T00:00:00.000Z | 368,636,656.18 | 1.04 | ok |
| ZRO-USDT | layerzero | 2026-10-18 | 2026-10-18T00:00:00.000Z | 747,191,306.72 | 1.87 | ok |
| ZRO-USDT | layerzero | 2026-11-18 | 2026-11-18T00:00:00.000Z | 569,416,764.46 | 1.42 | ok |
| ZRO-USDT | layerzero | 2026-12-18 | 2026-12-18T00:00:00.000Z | 424,314,315.65 | 0.65 | ok |
| ZRX-USDT | 0x | 2026-09-18 | 2026-09-18T00:00:00.000Z | 91,057,762.98 | 0.11 | ok |
| ZRX-USDT | 0x | 2026-10-18 | 2026-10-18T00:00:00.000Z | 92,212,802.34 | 0.11 | ok |
| ZRX-USDT | 0x | 2026-11-18 | 2026-11-18T00:00:00.000Z | 69,835,605.55 | 0.08 | ok |
| ZRX-USDT | 0x | 2026-12-18 | 2026-12-18T00:00:00.000Z | 54,910,270.85 | 0.06 | ok |
