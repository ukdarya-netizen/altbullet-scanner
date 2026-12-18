# Stealth market history — 15m — 2026-09-18 through 2026-12-18 UTC

Generated: 2026-12-18T05:59:25.342Z

Coverage uses the half-open UTC interval `[2026-09-18T00:00:00Z, 2026-12-19T00:00:00Z)`, which includes all of 18.12 when available. The last expected candle starts at `2026-12-18T23:45:00Z`.

## Collection status — paused

Paused at 2026-12-18T05:59:24.348Z. The last complete symbol is `AIO-USDT`; resume at `AIOT-USDT`. **30** complete per-symbol archives are saved. The in-progress symbol had no complete archive file and must be recollected.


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

## File checksums

| File | Size (bytes) | SHA-256 (12) |
| --- | ---: | --- |
| `universe.jsonl.gz` | 693603 | 8f322d46e1c8 |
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
