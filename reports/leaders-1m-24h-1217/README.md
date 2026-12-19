# CoinGlass 1m market export — leaders-1m-24h-1217

- Branch: https://github.com/ukdarya-netizen/altbullet-scanner/tree/leaders-1m-24h-1217/reports/leaders-1m-24h-1217
- Source branch: https://github.com/ukdarya-netizen/altbullet-scanner/tree/leaders-1m-1217/reports/leaders-1m-1217
- Last README update: 2026-12-18T11:18:31.197Z
- Timezone: UTC. For each event, the requested range is `[event − 24h, event + 1h)`; each API request uses the half-open `start_time`/`end_time` range in milliseconds.
- Source pairs: reused the saved raw `supported_exchange_pairs` responses; no new pair lookup and no production database query.
- Saved pair-list SHA-256: `89aebe64bcc2`. Every listed instrument is queried independently; the response header and raw body are retained, with only the secret header redacted as [REDACTED].
- Requested pairs with no supported entry are listed as unsupported in the results section; a supported pair with an empty API response remains recorded as an empty response.
- Endpoints per futures pair: `/api/futures/price/history`, `/api/futures/open-interest/history` (`unit=usd`), `/api/futures/liquidation/history`, `/api/futures/v2/taker-buy-sell-volume/history`, and `/api/futures/orderbook/ask-bids-history` (`range=1,2,5,10`). Per spot pair: `/api/spot/price/history`, `/api/spot/taker-buy-sell-volume/history`, and `/api/spot/orderbook/ask-bids-history` (`range=1,2,5,10`).
- All series use `interval=1m`; requests are split into contiguous 1,000-minute pages (`limit=1000`) and paced at no more than 40 starts/minute, leaving quota for live traffic. HTTP/API 429 responses are retained and retried with `Retry-After`/backoff.
- Counts below are unique timestamps within the requested event window, derived from the saved raw JSON response bodies. If the first returned candle is later than the requested start, that first candle is the earliest point returned by CoinGlass for that series during this export.
- Production DB: not queried. Database schema/data were not changed. Tests were not run.

## Coin files

| Coin | Event # | Event UTC | Requested start UTC | Requested end UTC (exclusive) | Futures pairs | Spot pairs | Response records | Size | File | SHA-256 (12) |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| DOOD | 1 | 2026-12-12T01:51:00Z | 2026-12-11T01:51:00Z | 2026-12-12T02:51:00Z | 14 | 9 | 333 | 1.47 MiB | `dood.jsonl.gz` | `420cc6e50ec1` |
| VRAX | 1 | 2026-12-12T16:42:00Z | 2026-12-11T16:42:00Z | 2026-12-12T17:42:00Z | 1 | 0 | 16 | 0.09 MiB | `vrax.jsonl.gz` | `661013000160` |
| NAIWA | 1 | 2026-12-12T19:30:00Z | 2026-12-11T19:30:00Z | 2026-12-12T20:30:00Z | 2 | 0 | 32 | 0.19 MiB | `naiwa.jsonl.gz` | `a7633d10e327` |
| FLOAT | 1 | 2026-12-13T21:47:00Z | 2026-12-12T21:47:00Z | 2026-12-13T22:47:00Z | 2 | 0 | 32 | 0.25 MiB | `float.jsonl.gz` | `b8706f2f60f2` |
| TAIKO | 1 | 2026-12-13T21:55:00Z | 2026-12-12T21:55:00Z | 2026-12-13T22:55:00Z | 10 | 7 | 244 | 2.52 MiB | `taiko.jsonl.gz` | `32d983132239` |
| MIRANETWORK | 1 | 2026-12-14T00:35:00Z | 2026-12-13T00:35:00Z | 2026-12-14T01:35:00Z | 10 | 6 | 239 | 5.38 MiB | `miranetwork.jsonl.gz` | `5a8c8c4796ce` |
| MIRANETWORK | 2 | 2026-12-14T14:14:00Z | 2026-12-13T14:14:00Z | 2026-12-14T15:14:00Z | 10 | 6 | 232 | 5.38 MiB | `miranetwork.jsonl.gz` | `5a8c8c4796ce` |
| OPENEDEN | 1 | 2026-12-14T22:12:00Z | 2026-12-13T22:12:00Z | 2026-12-14T23:12:00Z | 11 | 4 | 225 | 2.93 MiB | `openeden.jsonl.gz` | `c8edde7075c9` |
| FRAX | 1 | 2026-12-15T07:01:00Z | 2026-12-14T07:01:00Z | 2026-12-15T08:01:00Z | 11 | 4 | 231 | 1.85 MiB | `frax.jsonl.gz` | `d161676a759f` |
| ARK | 1 | 2026-12-15T13:54:00Z | 2026-12-14T13:54:00Z | 2026-12-15T14:54:00Z | 14 | 4 | 272 | 2.40 MiB | `ark.jsonl.gz` | `70c346aa644e` |
| POWER | 1 | 2026-12-15T14:36:00Z | 2026-12-14T14:36:00Z | 2026-12-15T15:36:00Z | 11 | 4 | 224 | 2.61 MiB | `power.jsonl.gz` | `ecb0261da480` |
| BASED | 1 | 2026-12-15T17:07:00Z | 2026-12-14T17:07:00Z | 2026-12-15T18:07:00Z | 15 | 6 | 316 | 3.22 MiB | `based.jsonl.gz` | `f52c5646abb8` |
| CLO | 1 | 2026-12-16T03:01:00Z | 2026-12-15T03:01:00Z | 2026-12-16T04:01:00Z | 9 | 2 | 170 | 1.50 MiB | `clo.jsonl.gz` | `2ebb2451726d` |
| SENT | 1 | 2026-12-16T10:47:00Z | 2026-12-15T10:47:00Z | 2026-12-16T11:47:00Z | 14 | 10 | 344 | 4.11 MiB | `sent.jsonl.gz` | `690a154e9d2c` |
| AGENC | 1 | 2026-12-16T12:15:00Z | 2026-12-15T12:15:00Z | 2026-12-16T13:15:00Z | 2 | 0 | 32 | 0.16 MiB | `agenc.jsonl.gz` | `07e8c627663c` |
| B2 | 1 | 2026-12-16T15:30:00Z | 2026-12-15T15:30:00Z | 2026-12-16T16:30:00Z | 11 | 5 | 236 | 2.24 MiB | `b2.jsonl.gz` | `bd8f33a11450` |
| AEON | 1 | 2026-12-16T21:44:00Z | 2026-12-15T21:44:00Z | 2026-12-16T22:44:00Z | 9 | 6 | 223 | 1.83 MiB | `aeon.jsonl.gz` | `87619f4d44f7` |
| NOT | 1 | 2026-12-17T00:55:00Z | 2026-12-16T00:55:00Z | 2026-12-17T01:55:00Z | 18 | 10 | 408 | 4.07 MiB | `not.jsonl.gz` | `fd6e151eed4f` |

| SKYAI | graph window | 18.12 16:45–19.12 09:30 UTC+4 | 2026-12-18T12:45:00Z | 2026-12-19T05:30:00Z | 11 | 5 | 303 | 1.83 MiB | `skyai.jsonl.gz` | `8120a96f29cc` |

Pending in requested order: none.

## Per-series results

| Coin | Event # | Market | Exchange | Instrument | Dataset | Range | First point UTC | Last point UTC | Points | Start gap (min) | Empty replies | Errors | Retries |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| DOOD | 1 | futures | Aster | DOODUSDT | price_ohlc | — | 2026-12-11T11:57:00Z | 2026-12-12T02:50:00Z | 502 | 606 | 0 | 0 | 0 |
| DOOD | 1 | futures | Aster | DOODUSDT | open_interest_ohlc_usd | — | 2026-12-11T16:12:00Z | 2026-12-12T02:50:00Z | 639 | 861 | 0 | 0 | 0 |
| DOOD | 1 | futures | Aster | DOODUSDT | liquidation_usd | — | 2026-12-11T16:12:00Z | 2026-12-12T02:50:00Z | 639 | 861 | 0 | 0 | 0 |
| DOOD | 1 | futures | Aster | DOODUSDT | taker_buy_sell_usd | — | 2026-12-11T16:12:00Z | 2026-12-12T02:50:00Z | 639 | 861 | 0 | 0 | 0 |
| DOOD | 1 | futures | Aster | DOODUSDT | orderbook_ask_bids | range=1 | 2026-12-11T16:13:00Z | 2026-12-12T02:50:00Z | 636 | 862 | 0 | 0 | 0 |
| DOOD | 1 | futures | Aster | DOODUSDT | orderbook_ask_bids | range=2 | 2026-12-11T16:13:00Z | 2026-12-12T02:50:00Z | 636 | 862 | 0 | 0 | 0 |
| DOOD | 1 | futures | Aster | DOODUSDT | orderbook_ask_bids | range=5 | 2026-12-11T16:13:00Z | 2026-12-12T02:50:00Z | 636 | 862 | 0 | 0 | 0 |
| DOOD | 1 | futures | Aster | DOODUSDT | orderbook_ask_bids | range=10 | 2026-12-11T16:13:00Z | 2026-12-12T02:50:00Z | 636 | 862 | 0 | 0 | 0 |
| DOOD | 1 | futures | Binance | DOODUSDT | price_ohlc | — | 2026-12-11T01:51:00Z | 2026-12-12T02:50:00Z | 1500 | 0 | 0 | 0 | 0 |
| DOOD | 1 | futures | Binance | DOODUSDT | open_interest_ohlc_usd | — | 2026-12-11T16:12:00Z | 2026-12-12T02:50:00Z | 639 | 861 | 0 | 0 | 0 |
| DOOD | 1 | futures | Binance | DOODUSDT | liquidation_usd | — | 2026-12-11T16:12:00Z | 2026-12-12T02:50:00Z | 639 | 861 | 0 | 0 | 0 |
| DOOD | 1 | futures | Binance | DOODUSDT | taker_buy_sell_usd | — | 2026-12-11T16:13:00Z | 2026-12-12T02:50:00Z | 638 | 862 | 0 | 0 | 0 |
| DOOD | 1 | futures | Binance | DOODUSDT | orderbook_ask_bids | range=1 | 2026-12-11T16:13:00Z | 2026-12-12T02:50:00Z | 636 | 862 | 0 | 0 | 0 |
| DOOD | 1 | futures | Binance | DOODUSDT | orderbook_ask_bids | range=2 | 2026-12-11T16:13:00Z | 2026-12-12T02:50:00Z | 636 | 862 | 0 | 0 | 0 |
| DOOD | 1 | futures | Binance | DOODUSDT | orderbook_ask_bids | range=5 | 2026-12-11T16:13:00Z | 2026-12-12T02:50:00Z | 636 | 862 | 0 | 0 | 0 |
| DOOD | 1 | futures | Binance | DOODUSDT | orderbook_ask_bids | range=10 | 2026-12-11T16:13:00Z | 2026-12-12T02:50:00Z | 638 | 862 | 0 | 0 | 0 |
| DOOD | 1 | futures | BingX | DOOD-USDT | price_ohlc | — | 2026-12-11T01:51:00Z | 2026-12-12T02:50:00Z | 1500 | 0 | 0 | 0 | 0 |
| DOOD | 1 | futures | BingX | DOOD-USDT | open_interest_ohlc_usd | — | 2026-12-11T16:13:00Z | 2026-12-12T02:50:00Z | 638 | 862 | 0 | 0 | 0 |
| DOOD | 1 | futures | BingX | DOOD-USDT | liquidation_usd | — | 2026-12-11T16:13:00Z | 2026-12-12T02:50:00Z | 638 | 862 | 0 | 0 | 0 |
| DOOD | 1 | futures | BingX | DOOD-USDT | taker_buy_sell_usd | — | 2026-12-11T16:13:00Z | 2026-12-12T02:50:00Z | 638 | 862 | 0 | 0 | 0 |
| DOOD | 1 | futures | BingX | DOOD-USDT | orderbook_ask_bids | range=1 | 2026-12-11T16:13:00Z | 2026-12-12T02:50:00Z | 636 | 862 | 0 | 0 | 0 |
| DOOD | 1 | futures | BingX | DOOD-USDT | orderbook_ask_bids | range=2 | 2026-12-11T16:13:00Z | 2026-12-12T02:50:00Z | 636 | 862 | 0 | 0 | 0 |
| DOOD | 1 | futures | BingX | DOOD-USDT | orderbook_ask_bids | range=5 | 2026-12-11T16:13:00Z | 2026-12-12T02:50:00Z | 636 | 862 | 0 | 0 | 0 |
| DOOD | 1 | futures | BingX | DOOD-USDT | orderbook_ask_bids | range=10 | 2026-12-11T16:13:00Z | 2026-12-12T02:50:00Z | 636 | 862 | 0 | 0 | 0 |
| DOOD | 1 | futures | Bitget | DOODUSDT_UMCBL | price_ohlc | — | 2026-12-11T02:04:00Z | 2026-12-12T02:50:00Z | 1475 | 13 | 0 | 0 | 0 |
| DOOD | 1 | futures | Bitget | DOODUSDT_UMCBL | open_interest_ohlc_usd | — | 2026-12-11T16:13:00Z | 2026-12-12T02:50:00Z | 638 | 862 | 0 | 0 | 0 |
| DOOD | 1 | futures | Bitget | DOODUSDT_UMCBL | liquidation_usd | — | 2026-12-11T16:13:00Z | 2026-12-12T02:50:00Z | 638 | 862 | 0 | 0 | 0 |
| DOOD | 1 | futures | Bitget | DOODUSDT_UMCBL | taker_buy_sell_usd | — | 2026-12-11T16:13:00Z | 2026-12-12T02:50:00Z | 638 | 862 | 0 | 0 | 0 |
| DOOD | 1 | futures | Bitget | DOODUSDT_UMCBL | orderbook_ask_bids | range=1 | 2026-12-11T16:13:00Z | 2026-12-12T02:50:00Z | 636 | 862 | 0 | 0 | 0 |
| DOOD | 1 | futures | Bitget | DOODUSDT_UMCBL | orderbook_ask_bids | range=2 | 2026-12-11T16:13:00Z | 2026-12-12T02:50:00Z | 636 | 862 | 0 | 0 | 0 |
| DOOD | 1 | futures | Bitget | DOODUSDT_UMCBL | orderbook_ask_bids | range=5 | 2026-12-11T16:13:00Z | 2026-12-12T02:50:00Z | 636 | 862 | 0 | 0 | 0 |
| DOOD | 1 | futures | Bitget | DOODUSDT_UMCBL | orderbook_ask_bids | range=10 | 2026-12-11T16:13:00Z | 2026-12-12T02:50:00Z | 636 | 862 | 0 | 0 | 0 |
| DOOD | 1 | futures | Bitunix | DOODUSDT | price_ohlc | — | 2026-12-11T01:51:00Z | 2026-12-12T02:50:00Z | 1500 | 0 | 0 | 0 | 0 |
| DOOD | 1 | futures | Bitunix | DOODUSDT | open_interest_ohlc_usd | — | 2026-12-11T16:13:00Z | 2026-12-12T02:50:00Z | 638 | 862 | 0 | 0 | 0 |
| DOOD | 1 | futures | Bitunix | DOODUSDT | liquidation_usd | — | 2026-12-11T16:13:00Z | 2026-12-12T02:50:00Z | 638 | 862 | 0 | 0 | 0 |
| DOOD | 1 | futures | Bitunix | DOODUSDT | taker_buy_sell_usd | — | 2026-12-11T16:13:00Z | 2026-12-12T02:50:00Z | 638 | 862 | 0 | 0 | 0 |
| DOOD | 1 | futures | Bitunix | DOODUSDT | orderbook_ask_bids | range=1 | 2026-12-11T16:13:00Z | 2026-12-12T02:50:00Z | 636 | 862 | 0 | 0 | 0 |
| DOOD | 1 | futures | Bitunix | DOODUSDT | orderbook_ask_bids | range=2 | 2026-12-11T16:13:00Z | 2026-12-12T02:50:00Z | 636 | 862 | 0 | 0 | 0 |
| DOOD | 1 | futures | Bitunix | DOODUSDT | orderbook_ask_bids | range=5 | 2026-12-11T16:13:00Z | 2026-12-12T02:50:00Z | 636 | 862 | 0 | 0 | 1 |
| DOOD | 1 | futures | Bitunix | DOODUSDT | orderbook_ask_bids | range=10 | 2026-12-11T16:13:00Z | 2026-12-12T02:50:00Z | 636 | 862 | 0 | 0 | 0 |
| DOOD | 1 | futures | Bybit | DOODUSDT | price_ohlc | — | 2026-12-11T01:52:00Z | 2026-12-12T02:50:00Z | 1499 | 1 | 0 | 0 | 0 |
| DOOD | 1 | futures | Bybit | DOODUSDT | open_interest_ohlc_usd | — | 2026-12-11T16:14:00Z | 2026-12-12T02:50:00Z | 637 | 863 | 0 | 0 | 0 |
| DOOD | 1 | futures | Bybit | DOODUSDT | liquidation_usd | — | 2026-12-11T16:14:00Z | 2026-12-12T02:50:00Z | 637 | 863 | 0 | 0 | 0 |
| DOOD | 1 | futures | Bybit | DOODUSDT | taker_buy_sell_usd | — | 2026-12-11T16:14:00Z | 2026-12-12T02:50:00Z | 637 | 863 | 0 | 0 | 0 |
| DOOD | 1 | futures | Bybit | DOODUSDT | orderbook_ask_bids | range=1 | 2026-12-11T16:14:00Z | 2026-12-12T02:50:00Z | 635 | 863 | 0 | 0 | 0 |
| DOOD | 1 | futures | Bybit | DOODUSDT | orderbook_ask_bids | range=2 | 2026-12-11T16:14:00Z | 2026-12-12T02:50:00Z | 635 | 863 | 0 | 0 | 0 |
| DOOD | 1 | futures | Bybit | DOODUSDT | orderbook_ask_bids | range=5 | 2026-12-11T16:14:00Z | 2026-12-12T02:50:00Z | 635 | 863 | 0 | 0 | 0 |
| DOOD | 1 | futures | Bybit | DOODUSDT | orderbook_ask_bids | range=10 | 2026-12-11T16:14:00Z | 2026-12-12T02:50:00Z | 635 | 863 | 0 | 0 | 0 |
| DOOD | 1 | futures | Crypto.com | DOODUSD-PERP | price_ohlc | — | — | — | 0 | no data | 2 | 0 | 0 |
| DOOD | 1 | futures | Crypto.com | DOODUSD-PERP | open_interest_ohlc_usd | — | 2026-12-11T16:14:00Z | 2026-12-12T02:50:00Z | 637 | 863 | 0 | 0 | 0 |
| DOOD | 1 | futures | Crypto.com | DOODUSD-PERP | liquidation_usd | — | 2026-12-11T16:14:00Z | 2026-12-12T02:50:00Z | 637 | 863 | 0 | 0 | 0 |
| DOOD | 1 | futures | Crypto.com | DOODUSD-PERP | taker_buy_sell_usd | — | 2026-12-11T16:14:00Z | 2026-12-12T02:50:00Z | 637 | 863 | 0 | 0 | 0 |
| DOOD | 1 | futures | Crypto.com | DOODUSD-PERP | orderbook_ask_bids | range=1 | — | — | 0 | no data | 2 | 0 | 0 |
| DOOD | 1 | futures | Crypto.com | DOODUSD-PERP | orderbook_ask_bids | range=2 | — | — | 0 | no data | 2 | 0 | 0 |
| DOOD | 1 | futures | Crypto.com | DOODUSD-PERP | orderbook_ask_bids | range=5 | — | — | 0 | no data | 2 | 0 | 0 |
| DOOD | 1 | futures | Crypto.com | DOODUSD-PERP | orderbook_ask_bids | range=10 | — | — | 0 | no data | 2 | 0 | 0 |
| DOOD | 1 | futures | Gate | DOOD_USDT | price_ohlc | — | 2026-12-11T02:08:00Z | 2026-12-12T02:50:00Z | 1471 | 17 | 0 | 0 | 0 |
| DOOD | 1 | futures | Gate | DOOD_USDT | open_interest_ohlc_usd | — | 2026-12-11T16:14:00Z | 2026-12-12T02:50:00Z | 637 | 863 | 0 | 0 | 0 |
| DOOD | 1 | futures | Gate | DOOD_USDT | liquidation_usd | — | 2026-12-11T16:14:00Z | 2026-12-12T02:50:00Z | 637 | 863 | 0 | 0 | 0 |
| DOOD | 1 | futures | Gate | DOOD_USDT | taker_buy_sell_usd | — | 2026-12-11T16:14:00Z | 2026-12-12T02:50:00Z | 637 | 863 | 0 | 0 | 0 |
| DOOD | 1 | futures | Gate | DOOD_USDT | orderbook_ask_bids | range=1 | 2026-12-11T16:14:00Z | 2026-12-12T02:50:00Z | 635 | 863 | 0 | 0 | 0 |
| DOOD | 1 | futures | Gate | DOOD_USDT | orderbook_ask_bids | range=2 | 2026-12-11T16:14:00Z | 2026-12-12T02:50:00Z | 635 | 863 | 0 | 0 | 0 |
| DOOD | 1 | futures | Gate | DOOD_USDT | orderbook_ask_bids | range=5 | 2026-12-11T16:14:00Z | 2026-12-12T02:50:00Z | 635 | 863 | 0 | 0 | 0 |
| DOOD | 1 | futures | Gate | DOOD_USDT | orderbook_ask_bids | range=10 | 2026-12-11T16:14:00Z | 2026-12-12T02:50:00Z | 635 | 863 | 0 | 0 | 0 |
| DOOD | 1 | futures | Hyperliquid | DOOD-USD | price_ohlc | — | — | — | 0 | no data | 2 | 0 | 0 |
| DOOD | 1 | futures | Hyperliquid | DOOD-USD | open_interest_ohlc_usd | — | 2026-12-11T16:14:00Z | 2026-12-12T02:50:00Z | 637 | 863 | 0 | 0 | 0 |
| DOOD | 1 | futures | Hyperliquid | DOOD-USD | liquidation_usd | — | 2026-12-11T16:14:00Z | 2026-12-12T02:50:00Z | 637 | 863 | 0 | 0 | 0 |
| DOOD | 1 | futures | Hyperliquid | DOOD-USD | taker_buy_sell_usd | — | 2026-12-11T16:14:00Z | 2026-12-12T02:50:00Z | 637 | 863 | 0 | 0 | 0 |
| DOOD | 1 | futures | Hyperliquid | DOOD-USD | orderbook_ask_bids | range=1 | — | — | 0 | no data | 2 | 0 | 0 |
| DOOD | 1 | futures | Hyperliquid | DOOD-USD | orderbook_ask_bids | range=2 | — | — | 0 | no data | 2 | 0 | 0 |
| DOOD | 1 | futures | Hyperliquid | DOOD-USD | orderbook_ask_bids | range=5 | — | — | 0 | no data | 2 | 0 | 0 |
| DOOD | 1 | futures | Hyperliquid | DOOD-USD | orderbook_ask_bids | range=10 | — | — | 0 | no data | 2 | 0 | 0 |
| DOOD | 1 | futures | KuCoin | DOODUSDTM | price_ohlc | — | 2026-12-11T01:51:00Z | 2026-12-12T02:50:00Z | 1500 | 0 | 0 | 0 | 0 |
| DOOD | 1 | futures | KuCoin | DOODUSDTM | open_interest_ohlc_usd | — | 2026-12-11T16:15:00Z | 2026-12-12T02:50:00Z | 636 | 864 | 0 | 0 | 0 |
| DOOD | 1 | futures | KuCoin | DOODUSDTM | liquidation_usd | — | 2026-12-11T16:15:00Z | 2026-12-12T02:50:00Z | 636 | 864 | 0 | 0 | 0 |
| DOOD | 1 | futures | KuCoin | DOODUSDTM | taker_buy_sell_usd | — | 2026-12-11T16:15:00Z | 2026-12-12T02:50:00Z | 636 | 864 | 0 | 0 | 0 |
| DOOD | 1 | futures | KuCoin | DOODUSDTM | orderbook_ask_bids | range=1 | 2026-12-11T16:15:00Z | 2026-12-12T02:50:00Z | 634 | 864 | 0 | 0 | 0 |
| DOOD | 1 | futures | KuCoin | DOODUSDTM | orderbook_ask_bids | range=2 | 2026-12-11T16:15:00Z | 2026-12-12T02:50:00Z | 634 | 864 | 0 | 0 | 0 |
| DOOD | 1 | futures | KuCoin | DOODUSDTM | orderbook_ask_bids | range=5 | 2026-12-11T16:15:00Z | 2026-12-12T02:50:00Z | 634 | 864 | 0 | 0 | 0 |
| DOOD | 1 | futures | KuCoin | DOODUSDTM | orderbook_ask_bids | range=10 | 2026-12-11T16:15:00Z | 2026-12-12T02:50:00Z | 634 | 864 | 0 | 0 | 0 |
| DOOD | 1 | futures | LBank | DOODUSDT | price_ohlc | — | 2026-12-11T01:51:00Z | 2026-12-12T02:50:00Z | 1500 | 0 | 0 | 0 | 0 |
| DOOD | 1 | futures | LBank | DOODUSDT | open_interest_ohlc_usd | — | 2026-12-11T16:15:00Z | 2026-12-12T02:50:00Z | 636 | 864 | 0 | 0 | 0 |
| DOOD | 1 | futures | LBank | DOODUSDT | liquidation_usd | — | 2026-12-11T16:15:00Z | 2026-12-12T02:50:00Z | 636 | 864 | 0 | 0 | 0 |
| DOOD | 1 | futures | LBank | DOODUSDT | taker_buy_sell_usd | — | 2026-12-11T16:15:00Z | 2026-12-12T02:50:00Z | 636 | 864 | 0 | 0 | 0 |
| DOOD | 1 | futures | LBank | DOODUSDT | orderbook_ask_bids | range=1 | 2026-12-11T16:15:00Z | 2026-12-12T02:50:00Z | 634 | 864 | 0 | 0 | 0 |
| DOOD | 1 | futures | LBank | DOODUSDT | orderbook_ask_bids | range=2 | 2026-12-11T16:15:00Z | 2026-12-12T02:50:00Z | 634 | 864 | 0 | 0 | 0 |
| DOOD | 1 | futures | LBank | DOODUSDT | orderbook_ask_bids | range=5 | 2026-12-11T16:15:00Z | 2026-12-12T02:50:00Z | 634 | 864 | 0 | 0 | 0 |
| DOOD | 1 | futures | LBank | DOODUSDT | orderbook_ask_bids | range=10 | 2026-12-11T16:15:00Z | 2026-12-12T02:50:00Z | 634 | 864 | 0 | 0 | 0 |
| DOOD | 1 | futures | MEXC | DOOD_USDT | price_ohlc | — | 2026-12-11T01:51:00Z | 2026-12-12T02:50:00Z | 1500 | 0 | 0 | 0 | 0 |
| DOOD | 1 | futures | MEXC | DOOD_USDT | open_interest_ohlc_usd | — | 2026-12-11T16:16:00Z | 2026-12-12T02:50:00Z | 635 | 865 | 0 | 0 | 0 |
| DOOD | 1 | futures | MEXC | DOOD_USDT | liquidation_usd | — | 2026-12-11T16:16:00Z | 2026-12-12T02:50:00Z | 635 | 865 | 0 | 0 | 0 |
| DOOD | 1 | futures | MEXC | DOOD_USDT | taker_buy_sell_usd | — | 2026-12-11T16:16:00Z | 2026-12-12T02:50:00Z | 635 | 865 | 0 | 0 | 0 |
| DOOD | 1 | futures | MEXC | DOOD_USDT | orderbook_ask_bids | range=1 | 2026-12-11T16:19:00Z | 2026-12-12T02:50:00Z | 630 | 868 | 0 | 0 | 0 |
| DOOD | 1 | futures | MEXC | DOOD_USDT | orderbook_ask_bids | range=2 | 2026-12-11T16:19:00Z | 2026-12-12T02:50:00Z | 630 | 868 | 0 | 0 | 0 |
| DOOD | 1 | futures | MEXC | DOOD_USDT | orderbook_ask_bids | range=5 | 2026-12-11T16:19:00Z | 2026-12-12T02:50:00Z | 630 | 868 | 0 | 0 | 0 |
| DOOD | 1 | futures | MEXC | DOOD_USDT | orderbook_ask_bids | range=10 | 2026-12-11T16:19:00Z | 2026-12-12T02:50:00Z | 630 | 868 | 0 | 0 | 0 |
| DOOD | 1 | futures | OKX | DOOD-USDT-SWAP | price_ohlc | — | 2026-12-11T01:51:00Z | 2026-12-12T02:50:00Z | 1500 | 0 | 0 | 0 | 0 |
| DOOD | 1 | futures | OKX | DOOD-USDT-SWAP | open_interest_ohlc_usd | — | 2026-12-11T16:17:00Z | 2026-12-12T02:50:00Z | 634 | 866 | 0 | 0 | 0 |
| DOOD | 1 | futures | OKX | DOOD-USDT-SWAP | liquidation_usd | — | 2026-12-11T16:17:00Z | 2026-12-12T02:50:00Z | 634 | 866 | 0 | 0 | 0 |
| DOOD | 1 | futures | OKX | DOOD-USDT-SWAP | taker_buy_sell_usd | — | 2026-12-11T16:17:00Z | 2026-12-12T02:50:00Z | 634 | 866 | 0 | 0 | 0 |
| DOOD | 1 | futures | OKX | DOOD-USDT-SWAP | orderbook_ask_bids | range=1 | 2026-12-11T16:19:00Z | 2026-12-12T02:50:00Z | 630 | 868 | 0 | 0 | 0 |
| DOOD | 1 | futures | OKX | DOOD-USDT-SWAP | orderbook_ask_bids | range=2 | 2026-12-11T16:19:00Z | 2026-12-12T02:50:00Z | 630 | 868 | 0 | 0 | 0 |
| DOOD | 1 | futures | OKX | DOOD-USDT-SWAP | orderbook_ask_bids | range=5 | 2026-12-11T16:19:00Z | 2026-12-12T02:50:00Z | 630 | 868 | 0 | 0 | 0 |
| DOOD | 1 | futures | OKX | DOOD-USDT-SWAP | orderbook_ask_bids | range=10 | 2026-12-11T16:19:00Z | 2026-12-12T02:50:00Z | 630 | 868 | 0 | 0 | 0 |
| DOOD | 1 | futures | WhiteBIT | DOOD_PERP | price_ohlc | — | 2026-12-11T01:51:00Z | 2026-12-12T02:50:00Z | 1500 | 0 | 0 | 0 | 0 |
| DOOD | 1 | futures | WhiteBIT | DOOD_PERP | open_interest_ohlc_usd | — | 2026-12-11T16:17:00Z | 2026-12-12T02:50:00Z | 634 | 866 | 0 | 0 | 0 |
| DOOD | 1 | futures | WhiteBIT | DOOD_PERP | liquidation_usd | — | 2026-12-11T16:17:00Z | 2026-12-12T02:50:00Z | 634 | 866 | 0 | 0 | 0 |
| DOOD | 1 | futures | WhiteBIT | DOOD_PERP | taker_buy_sell_usd | — | 2026-12-11T16:17:00Z | 2026-12-12T02:50:00Z | 634 | 866 | 0 | 0 | 0 |
| DOOD | 1 | futures | WhiteBIT | DOOD_PERP | orderbook_ask_bids | range=1 | 2026-12-11T16:19:00Z | 2026-12-12T02:50:00Z | 630 | 868 | 0 | 0 | 0 |
| DOOD | 1 | futures | WhiteBIT | DOOD_PERP | orderbook_ask_bids | range=2 | 2026-12-11T16:19:00Z | 2026-12-12T02:50:00Z | 630 | 868 | 0 | 0 | 0 |
| DOOD | 1 | futures | WhiteBIT | DOOD_PERP | orderbook_ask_bids | range=5 | 2026-12-11T16:19:00Z | 2026-12-12T02:50:00Z | 630 | 868 | 0 | 0 | 0 |
| DOOD | 1 | futures | WhiteBIT | DOOD_PERP | orderbook_ask_bids | range=10 | 2026-12-11T16:19:00Z | 2026-12-12T02:50:00Z | 630 | 868 | 0 | 0 | 0 |
| DOOD | 1 | spot | Binance Alpha | DOOD_USDT | price_ohlc | — | 2026-12-11T16:22:00Z | 2026-12-12T02:50:00Z | 620 | 871 | 0 | 0 | 0 |
| DOOD | 1 | spot | Binance Alpha | DOOD_USDT | taker_buy_sell_usd | — | 2026-12-11T16:22:00Z | 2026-12-12T02:25:00Z | 20 | 871 | 0 | 0 | 0 |
| DOOD | 1 | spot | Binance Alpha | DOOD_USDT | orderbook_ask_bids | range=1 | — | — | 0 | no data | 2 | 0 | 0 |
| DOOD | 1 | spot | Binance Alpha | DOOD_USDT | orderbook_ask_bids | range=2 | — | — | 0 | no data | 2 | 0 | 0 |
| DOOD | 1 | spot | Binance Alpha | DOOD_USDT | orderbook_ask_bids | range=5 | — | — | 0 | no data | 2 | 0 | 0 |
| DOOD | 1 | spot | Binance Alpha | DOOD_USDT | orderbook_ask_bids | range=10 | — | — | 0 | no data | 2 | 0 | 0 |
| DOOD | 1 | spot | Binance Alpha | DOOD_USDC | price_ohlc | — | — | — | 0 | no data | 2 | 0 | 0 |
| DOOD | 1 | spot | Binance Alpha | DOOD_USDC | taker_buy_sell_usd | — | — | — | 0 | no data | 2 | 0 | 0 |
| DOOD | 1 | spot | Binance Alpha | DOOD_USDC | orderbook_ask_bids | range=1 | — | — | 0 | no data | 2 | 0 | 0 |
| DOOD | 1 | spot | Binance Alpha | DOOD_USDC | orderbook_ask_bids | range=2 | — | — | 0 | no data | 2 | 0 | 0 |
| DOOD | 1 | spot | Binance Alpha | DOOD_USDC | orderbook_ask_bids | range=5 | — | — | 0 | no data | 2 | 0 | 0 |
| DOOD | 1 | spot | Binance Alpha | DOOD_USDC | orderbook_ask_bids | range=10 | — | — | 0 | no data | 2 | 0 | 0 |
| DOOD | 1 | spot | Bybit | DOODUSDT | price_ohlc | — | 2026-12-11T16:18:00Z | 2026-12-12T02:50:00Z | 633 | 867 | 0 | 0 | 0 |
| DOOD | 1 | spot | Bybit | DOODUSDT | taker_buy_sell_usd | — | 2026-12-11T16:20:00Z | 2026-12-12T02:49:00Z | 296 | 869 | 0 | 0 | 0 |
| DOOD | 1 | spot | Bybit | DOODUSDT | orderbook_ask_bids | range=1 | 2026-12-11T16:18:00Z | 2026-12-12T02:50:00Z | 632 | 867 | 0 | 0 | 0 |
| DOOD | 1 | spot | Bybit | DOODUSDT | orderbook_ask_bids | range=2 | 2026-12-11T16:18:00Z | 2026-12-12T02:50:00Z | 632 | 867 | 0 | 0 | 0 |
| DOOD | 1 | spot | Bybit | DOODUSDT | orderbook_ask_bids | range=5 | 2026-12-11T16:18:00Z | 2026-12-12T02:50:00Z | 632 | 867 | 0 | 0 | 0 |
| DOOD | 1 | spot | Bybit | DOODUSDT | orderbook_ask_bids | range=10 | 2026-12-11T16:18:00Z | 2026-12-12T02:50:00Z | 632 | 867 | 0 | 0 | 0 |
| DOOD | 1 | spot | Coinbase | DOOD-USD | price_ohlc | — | 2026-12-11T16:18:00Z | 2026-12-12T02:50:00Z | 633 | 867 | 0 | 0 | 0 |
| DOOD | 1 | spot | Coinbase | DOOD-USD | taker_buy_sell_usd | — | 2026-12-11T16:28:00Z | 2026-12-12T02:22:00Z | 52 | 877 | 0 | 0 | 0 |
| DOOD | 1 | spot | Coinbase | DOOD-USD | orderbook_ask_bids | range=1 | 2026-12-11T16:18:00Z | 2026-12-12T02:50:00Z | 632 | 867 | 0 | 0 | 0 |
| DOOD | 1 | spot | Coinbase | DOOD-USD | orderbook_ask_bids | range=2 | 2026-12-11T16:18:00Z | 2026-12-12T02:50:00Z | 632 | 867 | 0 | 0 | 0 |
| DOOD | 1 | spot | Coinbase | DOOD-USD | orderbook_ask_bids | range=5 | 2026-12-11T16:18:00Z | 2026-12-12T02:50:00Z | 632 | 867 | 0 | 0 | 0 |
| DOOD | 1 | spot | Coinbase | DOOD-USD | orderbook_ask_bids | range=10 | 2026-12-11T16:19:00Z | 2026-12-12T02:50:00Z | 631 | 868 | 0 | 0 | 0 |
| DOOD | 1 | spot | Crypto.com | DOOD_USD | price_ohlc | — | — | — | 0 | no data | 2 | 0 | 0 |
| DOOD | 1 | spot | Crypto.com | DOOD_USD | taker_buy_sell_usd | — | — | — | 0 | no data | 2 | 0 | 0 |
| DOOD | 1 | spot | Crypto.com | DOOD_USD | orderbook_ask_bids | range=1 | 2026-12-11T16:19:00Z | 2026-12-12T02:50:00Z | 631 | 868 | 0 | 0 | 0 |
| DOOD | 1 | spot | Crypto.com | DOOD_USD | orderbook_ask_bids | range=2 | 2026-12-11T16:19:00Z | 2026-12-12T02:50:00Z | 631 | 868 | 0 | 0 | 0 |
| DOOD | 1 | spot | Crypto.com | DOOD_USD | orderbook_ask_bids | range=5 | 2026-12-11T16:19:00Z | 2026-12-12T02:50:00Z | 631 | 868 | 0 | 0 | 0 |
| DOOD | 1 | spot | Crypto.com | DOOD_USD | orderbook_ask_bids | range=10 | 2026-12-11T16:19:00Z | 2026-12-12T02:50:00Z | 631 | 868 | 0 | 0 | 0 |
| DOOD | 1 | spot | Gate | DOOD_USDT | price_ohlc | — | 2026-12-11T16:19:00Z | 2026-12-12T02:50:00Z | 615 | 868 | 0 | 0 | 0 |
| DOOD | 1 | spot | Gate | DOOD_USDT | taker_buy_sell_usd | — | 2026-12-11T16:28:00Z | 2026-12-12T02:46:00Z | 60 | 877 | 0 | 0 | 0 |
| DOOD | 1 | spot | Gate | DOOD_USDT | orderbook_ask_bids | range=1 | 2026-12-11T16:19:00Z | 2026-12-12T02:50:00Z | 631 | 868 | 0 | 0 | 0 |
| DOOD | 1 | spot | Gate | DOOD_USDT | orderbook_ask_bids | range=2 | 2026-12-11T16:19:00Z | 2026-12-12T02:50:00Z | 631 | 868 | 0 | 0 | 0 |
| DOOD | 1 | spot | Gate | DOOD_USDT | orderbook_ask_bids | range=5 | 2026-12-11T16:19:00Z | 2026-12-12T02:50:00Z | 631 | 868 | 0 | 0 | 0 |
| DOOD | 1 | spot | Gate | DOOD_USDT | orderbook_ask_bids | range=10 | 2026-12-11T16:19:00Z | 2026-12-12T02:50:00Z | 631 | 868 | 0 | 0 | 0 |
| DOOD | 1 | spot | OKX | DOOD-USDT | price_ohlc | — | 2026-12-11T16:19:00Z | 2026-12-12T02:50:00Z | 632 | 868 | 0 | 0 | 0 |
| DOOD | 1 | spot | OKX | DOOD-USDT | taker_buy_sell_usd | — | 2026-12-11T16:19:00Z | 2026-12-12T02:47:00Z | 230 | 868 | 0 | 0 | 0 |
| DOOD | 1 | spot | OKX | DOOD-USDT | orderbook_ask_bids | range=1 | 2026-12-11T16:19:00Z | 2026-12-12T02:50:00Z | 631 | 868 | 0 | 0 | 0 |
| DOOD | 1 | spot | OKX | DOOD-USDT | orderbook_ask_bids | range=2 | 2026-12-11T16:19:00Z | 2026-12-12T02:50:00Z | 631 | 868 | 0 | 0 | 0 |
| DOOD | 1 | spot | OKX | DOOD-USDT | orderbook_ask_bids | range=5 | 2026-12-11T16:19:00Z | 2026-12-12T02:50:00Z | 631 | 868 | 0 | 0 | 0 |
| DOOD | 1 | spot | OKX | DOOD-USDT | orderbook_ask_bids | range=10 | 2026-12-11T16:19:00Z | 2026-12-12T02:50:00Z | 631 | 868 | 0 | 0 | 0 |
| DOOD | 1 | spot | Upbit | DOOD-KRW | price_ohlc | — | 2026-12-11T16:19:00Z | 2026-12-12T02:50:00Z | 632 | 868 | 0 | 0 | 0 |
| DOOD | 1 | spot | Upbit | DOOD-KRW | taker_buy_sell_usd | — | 2026-12-11T16:20:00Z | 2026-12-12T02:42:00Z | 112 | 869 | 0 | 0 | 0 |
| DOOD | 1 | spot | Upbit | DOOD-KRW | orderbook_ask_bids | range=1 | 2026-12-11T16:20:00Z | 2026-12-12T02:50:00Z | 630 | 869 | 0 | 0 | 0 |
| DOOD | 1 | spot | Upbit | DOOD-KRW | orderbook_ask_bids | range=2 | 2026-12-11T16:20:00Z | 2026-12-12T02:50:00Z | 630 | 869 | 0 | 0 | 0 |
| DOOD | 1 | spot | Upbit | DOOD-KRW | orderbook_ask_bids | range=5 | 2026-12-11T16:20:00Z | 2026-12-12T02:50:00Z | 630 | 869 | 0 | 0 | 0 |
| DOOD | 1 | spot | Upbit | DOOD-KRW | orderbook_ask_bids | range=10 | 2026-12-11T16:20:00Z | 2026-12-12T02:50:00Z | 630 | 869 | 0 | 0 | 0 |
| DOOD | 1 | spot | Upbit | DOOD-USDT | price_ohlc | — | — | — | 0 | no data | 2 | 0 | 0 |
| DOOD | 1 | spot | Upbit | DOOD-USDT | taker_buy_sell_usd | — | — | — | 0 | no data | 2 | 0 | 0 |
| DOOD | 1 | spot | Upbit | DOOD-USDT | orderbook_ask_bids | range=1 | 2026-12-11T16:38:00Z | 2026-12-12T02:50:00Z | 607 | 887 | 0 | 0 | 0 |
| DOOD | 1 | spot | Upbit | DOOD-USDT | orderbook_ask_bids | range=2 | 2026-12-11T16:38:00Z | 2026-12-12T02:50:00Z | 607 | 887 | 0 | 0 | 0 |
| DOOD | 1 | spot | Upbit | DOOD-USDT | orderbook_ask_bids | range=5 | 2026-12-11T16:38:00Z | 2026-12-12T02:50:00Z | 607 | 887 | 0 | 0 | 0 |
| DOOD | 1 | spot | Upbit | DOOD-USDT | orderbook_ask_bids | range=10 | 2026-12-11T16:38:00Z | 2026-12-12T02:50:00Z | 607 | 887 | 0 | 0 | 0 |
| VRAX | 1 | futures | BingX | VRAX-USDT | price_ohlc | — | 2026-12-11T16:42:00Z | 2026-12-12T17:41:00Z | 1500 | 0 | 0 | 0 | 0 |
| VRAX | 1 | futures | BingX | VRAX-USDT | open_interest_ohlc_usd | — | 2026-12-11T16:42:00Z | 2026-12-12T17:41:00Z | 1500 | 0 | 0 | 0 | 0 |
| VRAX | 1 | futures | BingX | VRAX-USDT | liquidation_usd | — | 2026-12-11T16:42:00Z | 2026-12-12T17:41:00Z | 1500 | 0 | 0 | 0 | 0 |
| VRAX | 1 | futures | BingX | VRAX-USDT | taker_buy_sell_usd | — | 2026-12-11T16:42:00Z | 2026-12-12T17:41:00Z | 1500 | 0 | 0 | 0 | 0 |
| VRAX | 1 | futures | BingX | VRAX-USDT | orderbook_ask_bids | range=1 | 2026-12-11T16:42:00Z | 2026-12-12T17:41:00Z | 1497 | 0 | 0 | 0 | 0 |
| VRAX | 1 | futures | BingX | VRAX-USDT | orderbook_ask_bids | range=2 | 2026-12-11T16:42:00Z | 2026-12-12T17:41:00Z | 1497 | 0 | 0 | 0 | 0 |
| VRAX | 1 | futures | BingX | VRAX-USDT | orderbook_ask_bids | range=5 | 2026-12-11T16:42:00Z | 2026-12-12T17:41:00Z | 1497 | 0 | 0 | 0 | 0 |
| VRAX | 1 | futures | BingX | VRAX-USDT | orderbook_ask_bids | range=10 | 2026-12-11T16:42:00Z | 2026-12-12T17:41:00Z | 1497 | 0 | 0 | 0 | 0 |
| NAIWA | 1 | futures | BingX | 奶蛙-USDT | price_ohlc | — | — | — | 0 | no data | 2 | 0 | 0 |
| NAIWA | 1 | futures | BingX | 奶蛙-USDT | open_interest_ohlc_usd | — | — | — | 0 | no data | 2 | 0 | 0 |
| NAIWA | 1 | futures | BingX | 奶蛙-USDT | liquidation_usd | — | 2026-12-11T19:30:00Z | 2026-12-12T20:29:00Z | 1500 | 0 | 0 | 0 | 0 |
| NAIWA | 1 | futures | BingX | 奶蛙-USDT | taker_buy_sell_usd | — | 2026-12-11T19:30:00Z | 2026-12-12T20:29:00Z | 1500 | 0 | 0 | 0 | 0 |
| NAIWA | 1 | futures | BingX | 奶蛙-USDT | orderbook_ask_bids | range=1 | 2026-12-11T20:04:00Z | 2026-12-12T20:29:00Z | 1466 | 34 | 0 | 0 | 0 |
| NAIWA | 1 | futures | BingX | 奶蛙-USDT | orderbook_ask_bids | range=2 | 2026-12-11T20:04:00Z | 2026-12-12T20:29:00Z | 1466 | 34 | 0 | 0 | 0 |
| NAIWA | 1 | futures | BingX | 奶蛙-USDT | orderbook_ask_bids | range=5 | 2026-12-11T20:04:00Z | 2026-12-12T20:29:00Z | 1466 | 34 | 0 | 0 | 0 |
| NAIWA | 1 | futures | BingX | 奶蛙-USDT | orderbook_ask_bids | range=10 | 2026-12-11T20:04:00Z | 2026-12-12T20:29:00Z | 1466 | 34 | 0 | 0 | 0 |
| NAIWA | 1 | futures | MEXC | NAIWA_USDT | price_ohlc | — | 2026-12-11T19:30:00Z | 2026-12-12T20:29:00Z | 1500 | 0 | 0 | 0 | 0 |
| NAIWA | 1 | futures | MEXC | NAIWA_USDT | open_interest_ohlc_usd | — | 2026-12-11T19:30:00Z | 2026-12-12T20:29:00Z | 1500 | 0 | 0 | 0 | 0 |
| NAIWA | 1 | futures | MEXC | NAIWA_USDT | liquidation_usd | — | 2026-12-11T19:30:00Z | 2026-12-12T20:29:00Z | 1500 | 0 | 0 | 0 | 0 |
| NAIWA | 1 | futures | MEXC | NAIWA_USDT | taker_buy_sell_usd | — | 2026-12-11T19:30:00Z | 2026-12-12T20:29:00Z | 1500 | 0 | 0 | 0 | 0 |
| NAIWA | 1 | futures | MEXC | NAIWA_USDT | orderbook_ask_bids | range=1 | 2026-12-11T21:05:00Z | 2026-12-12T20:29:00Z | 1357 | 95 | 0 | 0 | 0 |
| NAIWA | 1 | futures | MEXC | NAIWA_USDT | orderbook_ask_bids | range=2 | 2026-12-11T21:05:00Z | 2026-12-12T20:29:00Z | 1357 | 95 | 0 | 0 | 0 |
| NAIWA | 1 | futures | MEXC | NAIWA_USDT | orderbook_ask_bids | range=5 | 2026-12-11T21:05:00Z | 2026-12-12T20:29:00Z | 1357 | 95 | 0 | 0 | 0 |
| NAIWA | 1 | futures | MEXC | NAIWA_USDT | orderbook_ask_bids | range=10 | 2026-12-11T21:05:00Z | 2026-12-12T20:29:00Z | 1357 | 95 | 0 | 0 | 0 |
| FLOAT | 1 | futures | BingX | FLOAT-USDT | price_ohlc | — | — | — | 0 | no data | 2 | 0 | 0 |
| FLOAT | 1 | futures | BingX | FLOAT-USDT | open_interest_ohlc_usd | — | 2026-12-12T21:47:00Z | 2026-12-13T22:46:00Z | 1500 | 0 | 0 | 0 | 0 |
| FLOAT | 1 | futures | BingX | FLOAT-USDT | liquidation_usd | — | 2026-12-12T21:47:00Z | 2026-12-13T22:46:00Z | 1500 | 0 | 0 | 0 | 0 |
| FLOAT | 1 | futures | BingX | FLOAT-USDT | taker_buy_sell_usd | — | 2026-12-12T21:47:00Z | 2026-12-13T22:46:00Z | 1500 | 0 | 0 | 0 | 0 |
| FLOAT | 1 | futures | BingX | FLOAT-USDT | orderbook_ask_bids | range=1 | 2026-12-12T21:47:00Z | 2026-12-13T22:46:00Z | 1500 | 0 | 0 | 0 | 0 |
| FLOAT | 1 | futures | BingX | FLOAT-USDT | orderbook_ask_bids | range=2 | 2026-12-12T21:47:00Z | 2026-12-13T22:46:00Z | 1500 | 0 | 0 | 0 | 0 |
| FLOAT | 1 | futures | BingX | FLOAT-USDT | orderbook_ask_bids | range=5 | 2026-12-12T21:47:00Z | 2026-12-13T22:46:00Z | 1500 | 0 | 0 | 0 | 0 |
| FLOAT | 1 | futures | BingX | FLOAT-USDT | orderbook_ask_bids | range=10 | 2026-12-12T21:47:00Z | 2026-12-13T22:46:00Z | 1500 | 0 | 0 | 0 | 0 |
| FLOAT | 1 | futures | MEXC | FLOAT_USDT | price_ohlc | — | 2026-12-12T21:47:00Z | 2026-12-13T22:46:00Z | 1500 | 0 | 0 | 0 | 0 |
| FLOAT | 1 | futures | MEXC | FLOAT_USDT | open_interest_ohlc_usd | — | 2026-12-12T21:47:00Z | 2026-12-13T22:46:00Z | 1500 | 0 | 0 | 0 | 0 |
| FLOAT | 1 | futures | MEXC | FLOAT_USDT | liquidation_usd | — | 2026-12-12T21:47:00Z | 2026-12-13T22:46:00Z | 1500 | 0 | 0 | 0 | 0 |
| FLOAT | 1 | futures | MEXC | FLOAT_USDT | taker_buy_sell_usd | — | 2026-12-12T21:47:00Z | 2026-12-13T22:46:00Z | 1500 | 0 | 0 | 0 | 0 |
| FLOAT | 1 | futures | MEXC | FLOAT_USDT | orderbook_ask_bids | range=1 | 2026-12-12T21:50:00Z | 2026-12-13T22:46:00Z | 1497 | 3 | 0 | 0 | 0 |
| FLOAT | 1 | futures | MEXC | FLOAT_USDT | orderbook_ask_bids | range=2 | 2026-12-12T21:50:00Z | 2026-12-13T22:46:00Z | 1497 | 3 | 0 | 0 | 0 |
| FLOAT | 1 | futures | MEXC | FLOAT_USDT | orderbook_ask_bids | range=5 | 2026-12-12T21:50:00Z | 2026-12-13T22:46:00Z | 1497 | 3 | 0 | 0 | 0 |
| FLOAT | 1 | futures | MEXC | FLOAT_USDT | orderbook_ask_bids | range=10 | 2026-12-12T21:50:00Z | 2026-12-13T22:46:00Z | 1497 | 3 | 0 | 0 | 0 |
| TAIKO | 1 | futures | Aster | TAIKOUSDT | price_ohlc | — | — | — | 0 | no data | 2 | 0 | 0 |
| TAIKO | 1 | futures | Aster | TAIKOUSDT | open_interest_ohlc_usd | — | 2026-12-12T21:55:00Z | 2026-12-13T22:54:00Z | 1500 | 0 | 0 | 0 | 0 |
| TAIKO | 1 | futures | Aster | TAIKOUSDT | liquidation_usd | — | 2026-12-12T21:55:00Z | 2026-12-13T22:54:00Z | 1500 | 0 | 0 | 0 | 0 |
| TAIKO | 1 | futures | Aster | TAIKOUSDT | taker_buy_sell_usd | — | 2026-12-12T21:55:00Z | 2026-12-13T22:54:00Z | 1500 | 0 | 0 | 0 | 0 |
| TAIKO | 1 | futures | Aster | TAIKOUSDT | orderbook_ask_bids | range=1 | 2026-12-12T21:55:00Z | 2026-12-13T22:54:00Z | 1500 | 0 | 0 | 0 | 0 |
| TAIKO | 1 | futures | Aster | TAIKOUSDT | orderbook_ask_bids | range=2 | 2026-12-12T21:55:00Z | 2026-12-13T22:54:00Z | 1500 | 0 | 0 | 0 | 0 |
| TAIKO | 1 | futures | Aster | TAIKOUSDT | orderbook_ask_bids | range=5 | 2026-12-12T21:55:00Z | 2026-12-13T22:54:00Z | 1500 | 0 | 0 | 0 | 0 |
| TAIKO | 1 | futures | Aster | TAIKOUSDT | orderbook_ask_bids | range=10 | 2026-12-12T21:55:00Z | 2026-12-13T22:54:00Z | 1500 | 0 | 0 | 0 | 0 |
| TAIKO | 1 | futures | Binance | TAIKOUSDT | price_ohlc | — | 2026-12-12T21:55:00Z | 2026-12-13T22:54:00Z | 1500 | 0 | 0 | 0 | 0 |
| TAIKO | 1 | futures | Binance | TAIKOUSDT | open_interest_ohlc_usd | — | 2026-12-12T21:55:00Z | 2026-12-13T22:54:00Z | 1500 | 0 | 0 | 0 | 0 |
| TAIKO | 1 | futures | Binance | TAIKOUSDT | liquidation_usd | — | 2026-12-12T21:55:00Z | 2026-12-13T22:54:00Z | 1500 | 0 | 0 | 0 | 0 |
| TAIKO | 1 | futures | Binance | TAIKOUSDT | taker_buy_sell_usd | — | 2026-12-12T21:55:00Z | 2026-12-13T22:54:00Z | 1500 | 0 | 0 | 0 | 0 |
| TAIKO | 1 | futures | Binance | TAIKOUSDT | orderbook_ask_bids | range=1 | 2026-12-12T21:55:00Z | 2026-12-13T22:54:00Z | 1500 | 0 | 0 | 0 | 0 |
| TAIKO | 1 | futures | Binance | TAIKOUSDT | orderbook_ask_bids | range=2 | 2026-12-12T21:55:00Z | 2026-12-13T22:54:00Z | 1500 | 0 | 0 | 0 | 0 |
| TAIKO | 1 | futures | Binance | TAIKOUSDT | orderbook_ask_bids | range=5 | 2026-12-12T21:55:00Z | 2026-12-13T22:54:00Z | 1500 | 0 | 0 | 0 | 0 |
| TAIKO | 1 | futures | Binance | TAIKOUSDT | orderbook_ask_bids | range=10 | 2026-12-12T21:55:00Z | 2026-12-13T22:54:00Z | 1500 | 0 | 0 | 0 | 0 |
| TAIKO | 1 | futures | BingX | TAIKO-USDT | price_ohlc | — | 2026-12-12T21:55:00Z | 2026-12-13T22:54:00Z | 1500 | 0 | 0 | 0 | 0 |
| TAIKO | 1 | futures | BingX | TAIKO-USDT | open_interest_ohlc_usd | — | 2026-12-12T21:55:00Z | 2026-12-13T22:54:00Z | 1500 | 0 | 0 | 0 | 0 |
| TAIKO | 1 | futures | BingX | TAIKO-USDT | liquidation_usd | — | 2026-12-12T21:55:00Z | 2026-12-13T22:54:00Z | 1500 | 0 | 0 | 0 | 0 |
| TAIKO | 1 | futures | BingX | TAIKO-USDT | taker_buy_sell_usd | — | 2026-12-12T21:55:00Z | 2026-12-13T22:54:00Z | 1500 | 0 | 0 | 0 | 0 |
| TAIKO | 1 | futures | BingX | TAIKO-USDT | orderbook_ask_bids | range=1 | 2026-12-12T21:55:00Z | 2026-12-13T22:54:00Z | 1500 | 0 | 0 | 0 | 0 |
| TAIKO | 1 | futures | BingX | TAIKO-USDT | orderbook_ask_bids | range=2 | 2026-12-12T21:55:00Z | 2026-12-13T22:54:00Z | 1500 | 0 | 0 | 0 | 0 |
| TAIKO | 1 | futures | BingX | TAIKO-USDT | orderbook_ask_bids | range=5 | 2026-12-12T21:55:00Z | 2026-12-13T22:54:00Z | 1500 | 0 | 0 | 0 | 0 |
| TAIKO | 1 | futures | BingX | TAIKO-USDT | orderbook_ask_bids | range=10 | 2026-12-12T21:55:00Z | 2026-12-13T22:54:00Z | 1500 | 0 | 0 | 0 | 0 |
| TAIKO | 1 | futures | Bitget | TAIKOUSDT_UMCBL | price_ohlc | — | 2026-12-12T23:16:00Z | 2026-12-13T22:54:00Z | 1416 | 81 | 0 | 0 | 0 |
| TAIKO | 1 | futures | Bitget | TAIKOUSDT_UMCBL | open_interest_ohlc_usd | — | 2026-12-12T21:55:00Z | 2026-12-13T22:54:00Z | 1500 | 0 | 0 | 0 | 0 |
| TAIKO | 1 | futures | Bitget | TAIKOUSDT_UMCBL | liquidation_usd | — | 2026-12-12T21:55:00Z | 2026-12-13T22:54:00Z | 1500 | 0 | 0 | 0 | 0 |
| TAIKO | 1 | futures | Bitget | TAIKOUSDT_UMCBL | taker_buy_sell_usd | — | 2026-12-12T21:55:00Z | 2026-12-13T22:54:00Z | 1500 | 0 | 0 | 0 | 0 |
| TAIKO | 1 | futures | Bitget | TAIKOUSDT_UMCBL | orderbook_ask_bids | range=1 | 2026-12-12T21:55:00Z | 2026-12-13T22:54:00Z | 1500 | 0 | 0 | 0 | 0 |
| TAIKO | 1 | futures | Bitget | TAIKOUSDT_UMCBL | orderbook_ask_bids | range=2 | 2026-12-12T21:55:00Z | 2026-12-13T22:54:00Z | 1500 | 0 | 0 | 0 | 0 |
| TAIKO | 1 | futures | Bitget | TAIKOUSDT_UMCBL | orderbook_ask_bids | range=5 | 2026-12-12T21:55:00Z | 2026-12-13T22:54:00Z | 1500 | 0 | 0 | 0 | 0 |
| TAIKO | 1 | futures | Bitget | TAIKOUSDT_UMCBL | orderbook_ask_bids | range=10 | 2026-12-12T21:55:00Z | 2026-12-13T22:54:00Z | 1500 | 0 | 0 | 0 | 0 |
| TAIKO | 1 | futures | Bitunix | TAIKOUSDT | price_ohlc | — | 2026-12-12T21:55:00Z | 2026-12-13T22:54:00Z | 1500 | 0 | 0 | 0 | 0 |
| TAIKO | 1 | futures | Bitunix | TAIKOUSDT | open_interest_ohlc_usd | — | 2026-12-12T21:55:00Z | 2026-12-13T22:54:00Z | 1500 | 0 | 0 | 0 | 0 |
| TAIKO | 1 | futures | Bitunix | TAIKOUSDT | liquidation_usd | — | 2026-12-12T21:55:00Z | 2026-12-13T22:54:00Z | 1500 | 0 | 0 | 0 | 0 |
| TAIKO | 1 | futures | Bitunix | TAIKOUSDT | taker_buy_sell_usd | — | 2026-12-12T21:55:00Z | 2026-12-13T22:54:00Z | 1500 | 0 | 0 | 0 | 0 |
| TAIKO | 1 | futures | Bitunix | TAIKOUSDT | orderbook_ask_bids | range=1 | 2026-12-12T21:55:00Z | 2026-12-13T22:54:00Z | 1500 | 0 | 0 | 0 | 0 |
| TAIKO | 1 | futures | Bitunix | TAIKOUSDT | orderbook_ask_bids | range=2 | 2026-12-12T21:55:00Z | 2026-12-13T22:54:00Z | 1500 | 0 | 0 | 0 | 0 |
| TAIKO | 1 | futures | Bitunix | TAIKOUSDT | orderbook_ask_bids | range=5 | 2026-12-12T21:55:00Z | 2026-12-13T22:54:00Z | 1500 | 0 | 0 | 0 | 0 |
| TAIKO | 1 | futures | Bitunix | TAIKOUSDT | orderbook_ask_bids | range=10 | 2026-12-12T21:55:00Z | 2026-12-13T22:54:00Z | 1500 | 0 | 0 | 0 | 0 |
| TAIKO | 1 | futures | Bybit | TAIKOUSDT | price_ohlc | — | 2026-12-12T21:55:00Z | 2026-12-13T22:54:00Z | 1500 | 0 | 0 | 0 | 0 |
| TAIKO | 1 | futures | Bybit | TAIKOUSDT | open_interest_ohlc_usd | — | 2026-12-12T21:55:00Z | 2026-12-13T22:54:00Z | 1500 | 0 | 0 | 0 | 0 |
| TAIKO | 1 | futures | Bybit | TAIKOUSDT | liquidation_usd | — | 2026-12-12T21:55:00Z | 2026-12-13T22:54:00Z | 1500 | 0 | 0 | 0 | 0 |
| TAIKO | 1 | futures | Bybit | TAIKOUSDT | taker_buy_sell_usd | — | 2026-12-12T21:55:00Z | 2026-12-13T22:54:00Z | 1500 | 0 | 0 | 0 | 0 |
| TAIKO | 1 | futures | Bybit | TAIKOUSDT | orderbook_ask_bids | range=1 | 2026-12-12T21:55:00Z | 2026-12-13T22:54:00Z | 1500 | 0 | 0 | 0 | 0 |
| TAIKO | 1 | futures | Bybit | TAIKOUSDT | orderbook_ask_bids | range=2 | 2026-12-12T21:55:00Z | 2026-12-13T22:54:00Z | 1500 | 0 | 0 | 0 | 0 |
| TAIKO | 1 | futures | Bybit | TAIKOUSDT | orderbook_ask_bids | range=5 | 2026-12-12T21:55:00Z | 2026-12-13T22:54:00Z | 1500 | 0 | 0 | 0 | 0 |
| TAIKO | 1 | futures | Bybit | TAIKOUSDT | orderbook_ask_bids | range=10 | 2026-12-12T21:55:00Z | 2026-12-13T22:54:00Z | 1500 | 0 | 0 | 0 | 0 |
| TAIKO | 1 | futures | Gate | TAIKO_USDT | price_ohlc | — | 2026-12-13T03:11:00Z | 2026-12-13T22:54:00Z | 1162 | 316 | 0 | 0 | 0 |
| TAIKO | 1 | futures | Gate | TAIKO_USDT | open_interest_ohlc_usd | — | 2026-12-12T21:55:00Z | 2026-12-13T22:54:00Z | 1500 | 0 | 0 | 0 | 0 |
| TAIKO | 1 | futures | Gate | TAIKO_USDT | liquidation_usd | — | 2026-12-12T21:55:00Z | 2026-12-13T22:54:00Z | 1500 | 0 | 0 | 0 | 0 |
| TAIKO | 1 | futures | Gate | TAIKO_USDT | taker_buy_sell_usd | — | 2026-12-12T21:55:00Z | 2026-12-13T22:54:00Z | 1500 | 0 | 0 | 0 | 0 |
| TAIKO | 1 | futures | Gate | TAIKO_USDT | orderbook_ask_bids | range=1 | — | — | 0 | no data | 2 | 0 | 0 |
| TAIKO | 1 | futures | Gate | TAIKO_USDT | orderbook_ask_bids | range=2 | — | — | 0 | no data | 2 | 0 | 0 |
| TAIKO | 1 | futures | Gate | TAIKO_USDT | orderbook_ask_bids | range=5 | — | — | 0 | no data | 2 | 0 | 0 |
| TAIKO | 1 | futures | Gate | TAIKO_USDT | orderbook_ask_bids | range=10 | — | — | 0 | no data | 2 | 0 | 0 |
| TAIKO | 1 | futures | KuCoin | TAIKOUSDTM | price_ohlc | — | 2026-12-12T21:55:00Z | 2026-12-13T22:54:00Z | 1500 | 0 | 0 | 0 | 0 |
| TAIKO | 1 | futures | KuCoin | TAIKOUSDTM | open_interest_ohlc_usd | — | 2026-12-12T21:55:00Z | 2026-12-13T22:54:00Z | 1500 | 0 | 0 | 0 | 0 |
| TAIKO | 1 | futures | KuCoin | TAIKOUSDTM | liquidation_usd | — | 2026-12-12T21:55:00Z | 2026-12-13T22:54:00Z | 1500 | 0 | 0 | 0 | 0 |
| TAIKO | 1 | futures | KuCoin | TAIKOUSDTM | taker_buy_sell_usd | — | 2026-12-12T21:55:00Z | 2026-12-13T22:54:00Z | 1500 | 0 | 0 | 0 | 0 |
| TAIKO | 1 | futures | KuCoin | TAIKOUSDTM | orderbook_ask_bids | range=1 | 2026-12-12T21:56:00Z | 2026-12-13T22:54:00Z | 1499 | 1 | 0 | 0 | 0 |
| TAIKO | 1 | futures | KuCoin | TAIKOUSDTM | orderbook_ask_bids | range=2 | 2026-12-12T21:56:00Z | 2026-12-13T22:54:00Z | 1499 | 1 | 0 | 0 | 0 |
| TAIKO | 1 | futures | KuCoin | TAIKOUSDTM | orderbook_ask_bids | range=5 | 2026-12-12T21:56:00Z | 2026-12-13T22:54:00Z | 1499 | 1 | 0 | 0 | 0 |
| TAIKO | 1 | futures | KuCoin | TAIKOUSDTM | orderbook_ask_bids | range=10 | 2026-12-12T21:56:00Z | 2026-12-13T22:54:00Z | 1499 | 1 | 0 | 0 | 0 |
| TAIKO | 1 | futures | LBank | TAIKOUSDT | price_ohlc | — | 2026-12-12T21:55:00Z | 2026-12-13T22:54:00Z | 1500 | 0 | 0 | 0 | 0 |
| TAIKO | 1 | futures | LBank | TAIKOUSDT | open_interest_ohlc_usd | — | 2026-12-12T21:55:00Z | 2026-12-13T22:54:00Z | 1500 | 0 | 0 | 0 | 0 |
| TAIKO | 1 | futures | LBank | TAIKOUSDT | liquidation_usd | — | 2026-12-12T21:55:00Z | 2026-12-13T22:54:00Z | 1500 | 0 | 0 | 0 | 0 |
| TAIKO | 1 | futures | LBank | TAIKOUSDT | taker_buy_sell_usd | — | 2026-12-12T21:55:00Z | 2026-12-13T22:54:00Z | 1500 | 0 | 0 | 0 | 0 |
| TAIKO | 1 | futures | LBank | TAIKOUSDT | orderbook_ask_bids | range=1 | 2026-12-12T21:55:00Z | 2026-12-13T22:54:00Z | 1500 | 0 | 0 | 0 | 0 |
| TAIKO | 1 | futures | LBank | TAIKOUSDT | orderbook_ask_bids | range=2 | 2026-12-12T21:55:00Z | 2026-12-13T22:54:00Z | 1500 | 0 | 0 | 0 | 0 |
| TAIKO | 1 | futures | LBank | TAIKOUSDT | orderbook_ask_bids | range=5 | 2026-12-12T21:55:00Z | 2026-12-13T22:54:00Z | 1500 | 0 | 0 | 0 | 0 |
| TAIKO | 1 | futures | LBank | TAIKOUSDT | orderbook_ask_bids | range=10 | 2026-12-12T21:55:00Z | 2026-12-13T22:54:00Z | 1500 | 0 | 0 | 0 | 0 |
| TAIKO | 1 | futures | MEXC | TAIKO_USDT | price_ohlc | — | 2026-12-12T21:55:00Z | 2026-12-13T22:54:00Z | 1500 | 0 | 0 | 0 | 0 |
| TAIKO | 1 | futures | MEXC | TAIKO_USDT | open_interest_ohlc_usd | — | 2026-12-12T21:55:00Z | 2026-12-13T22:54:00Z | 1500 | 0 | 0 | 0 | 0 |
| TAIKO | 1 | futures | MEXC | TAIKO_USDT | liquidation_usd | — | 2026-12-12T21:55:00Z | 2026-12-13T22:54:00Z | 1500 | 0 | 0 | 0 | 0 |
| TAIKO | 1 | futures | MEXC | TAIKO_USDT | taker_buy_sell_usd | — | 2026-12-12T21:55:00Z | 2026-12-13T22:54:00Z | 1500 | 0 | 0 | 0 | 0 |
| TAIKO | 1 | futures | MEXC | TAIKO_USDT | orderbook_ask_bids | range=1 | 2026-12-12T21:55:00Z | 2026-12-13T22:54:00Z | 1500 | 0 | 0 | 0 | 0 |
| TAIKO | 1 | futures | MEXC | TAIKO_USDT | orderbook_ask_bids | range=2 | 2026-12-12T21:55:00Z | 2026-12-13T22:54:00Z | 1500 | 0 | 0 | 0 | 0 |
| TAIKO | 1 | futures | MEXC | TAIKO_USDT | orderbook_ask_bids | range=5 | 2026-12-12T21:55:00Z | 2026-12-13T22:54:00Z | 1500 | 0 | 0 | 0 | 0 |
| TAIKO | 1 | futures | MEXC | TAIKO_USDT | orderbook_ask_bids | range=10 | 2026-12-12T21:55:00Z | 2026-12-13T22:54:00Z | 1500 | 0 | 0 | 0 | 0 |
| TAIKO | 1 | spot | Binance Alpha | TAIKO_USDT | price_ohlc | — | — | — | 0 | no data | 2 | 0 | 0 |
| TAIKO | 1 | spot | Binance Alpha | TAIKO_USDT | taker_buy_sell_usd | — | — | — | 0 | no data | 2 | 0 | 0 |
| TAIKO | 1 | spot | Binance Alpha | TAIKO_USDT | orderbook_ask_bids | range=1 | — | — | 0 | no data | 2 | 0 | 0 |
| TAIKO | 1 | spot | Binance Alpha | TAIKO_USDT | orderbook_ask_bids | range=2 | — | — | 0 | no data | 2 | 0 | 0 |
| TAIKO | 1 | spot | Binance Alpha | TAIKO_USDT | orderbook_ask_bids | range=5 | — | — | 0 | no data | 2 | 0 | 0 |
| TAIKO | 1 | spot | Binance Alpha | TAIKO_USDT | orderbook_ask_bids | range=10 | — | — | 0 | no data | 2 | 0 | 0 |
| TAIKO | 1 | spot | Binance Alpha | TAIKO_USDC | price_ohlc | — | 2026-12-13T20:26:00Z | 2026-12-13T22:54:00Z | 149 | 1351 | 1 | 0 | 0 |
| TAIKO | 1 | spot | Binance Alpha | TAIKO_USDC | taker_buy_sell_usd | — | 2026-12-13T20:26:00Z | 2026-12-13T20:26:00Z | 1 | 1351 | 1 | 0 | 0 |
| TAIKO | 1 | spot | Binance Alpha | TAIKO_USDC | orderbook_ask_bids | range=1 | — | — | 0 | no data | 2 | 0 | 0 |
| TAIKO | 1 | spot | Binance Alpha | TAIKO_USDC | orderbook_ask_bids | range=2 | — | — | 0 | no data | 2 | 0 | 0 |
| TAIKO | 1 | spot | Binance Alpha | TAIKO_USDC | orderbook_ask_bids | range=5 | — | — | 0 | no data | 2 | 0 | 0 |
| TAIKO | 1 | spot | Binance Alpha | TAIKO_USDC | orderbook_ask_bids | range=10 | — | — | 0 | no data | 2 | 0 | 0 |
| TAIKO | 1 | spot | Bitget | TAIKOUSDT | price_ohlc | — | 2026-12-12T21:55:00Z | 2026-12-13T22:54:00Z | 1500 | 0 | 0 | 0 | 0 |
| TAIKO | 1 | spot | Bitget | TAIKOUSDT | taker_buy_sell_usd | — | 2026-12-12T21:55:00Z | 2026-12-13T22:54:00Z | 1303 | 0 | 0 | 0 | 0 |
| TAIKO | 1 | spot | Bitget | TAIKOUSDT | orderbook_ask_bids | range=1 | 2026-12-12T21:55:00Z | 2026-12-13T22:54:00Z | 1500 | 0 | 0 | 0 | 0 |
| TAIKO | 1 | spot | Bitget | TAIKOUSDT | orderbook_ask_bids | range=2 | 2026-12-12T21:55:00Z | 2026-12-13T22:54:00Z | 1500 | 0 | 0 | 0 | 0 |
| TAIKO | 1 | spot | Bitget | TAIKOUSDT | orderbook_ask_bids | range=5 | 2026-12-12T21:55:00Z | 2026-12-13T22:54:00Z | 1500 | 0 | 0 | 0 | 0 |
| TAIKO | 1 | spot | Bitget | TAIKOUSDT | orderbook_ask_bids | range=10 | 2026-12-12T21:55:00Z | 2026-12-13T22:54:00Z | 1500 | 0 | 0 | 0 | 0 |
| TAIKO | 1 | spot | Bybit | TAIKOUSDT | price_ohlc | — | 2026-12-12T21:55:00Z | 2026-12-13T22:54:00Z | 1500 | 0 | 0 | 0 | 0 |
| TAIKO | 1 | spot | Bybit | TAIKOUSDT | taker_buy_sell_usd | — | 2026-12-12T21:55:00Z | 2026-12-13T22:54:00Z | 1351 | 0 | 0 | 0 | 0 |
| TAIKO | 1 | spot | Bybit | TAIKOUSDT | orderbook_ask_bids | range=1 | 2026-12-12T21:55:00Z | 2026-12-13T22:54:00Z | 1500 | 0 | 0 | 0 | 0 |
| TAIKO | 1 | spot | Bybit | TAIKOUSDT | orderbook_ask_bids | range=2 | 2026-12-12T21:55:00Z | 2026-12-13T22:54:00Z | 1500 | 0 | 0 | 0 | 0 |
| TAIKO | 1 | spot | Bybit | TAIKOUSDT | orderbook_ask_bids | range=5 | 2026-12-12T21:55:00Z | 2026-12-13T22:54:00Z | 1500 | 0 | 0 | 0 | 0 |
| TAIKO | 1 | spot | Bybit | TAIKOUSDT | orderbook_ask_bids | range=10 | 2026-12-12T21:55:00Z | 2026-12-13T22:54:00Z | 1500 | 0 | 0 | 0 | 0 |
| TAIKO | 1 | spot | Gate | TAIKO_USDT | price_ohlc | — | 2026-12-12T22:36:00Z | 2026-12-13T22:54:00Z | 1459 | 41 | 0 | 0 | 0 |
| TAIKO | 1 | spot | Gate | TAIKO_USDT | taker_buy_sell_usd | — | 2026-12-12T22:36:00Z | 2026-12-13T22:54:00Z | 552 | 41 | 0 | 0 | 0 |
| TAIKO | 1 | spot | Gate | TAIKO_USDT | orderbook_ask_bids | range=1 | 2026-12-12T21:55:00Z | 2026-12-13T22:54:00Z | 1500 | 0 | 0 | 0 | 0 |
| TAIKO | 1 | spot | Gate | TAIKO_USDT | orderbook_ask_bids | range=2 | 2026-12-12T21:55:00Z | 2026-12-13T22:54:00Z | 1500 | 0 | 0 | 0 | 0 |
| TAIKO | 1 | spot | Gate | TAIKO_USDT | orderbook_ask_bids | range=5 | 2026-12-12T21:55:00Z | 2026-12-13T22:54:00Z | 1500 | 0 | 0 | 0 | 0 |
| TAIKO | 1 | spot | Gate | TAIKO_USDT | orderbook_ask_bids | range=10 | 2026-12-12T21:55:00Z | 2026-12-13T22:54:00Z | 1500 | 0 | 0 | 0 | 0 |
| TAIKO | 1 | spot | Upbit | TAIKO-USDT | price_ohlc | — | — | — | 0 | no data | 2 | 0 | 0 |
| TAIKO | 1 | spot | Upbit | TAIKO-USDT | taker_buy_sell_usd | — | — | — | 0 | no data | 2 | 0 | 0 |
| TAIKO | 1 | spot | Upbit | TAIKO-USDT | orderbook_ask_bids | range=1 | — | — | 0 | no data | 2 | 0 | 0 |
| TAIKO | 1 | spot | Upbit | TAIKO-USDT | orderbook_ask_bids | range=2 | — | — | 0 | no data | 2 | 0 | 0 |
| TAIKO | 1 | spot | Upbit | TAIKO-USDT | orderbook_ask_bids | range=5 | — | — | 0 | no data | 2 | 0 | 0 |
| TAIKO | 1 | spot | Upbit | TAIKO-USDT | orderbook_ask_bids | range=10 | — | — | 0 | no data | 2 | 0 | 0 |
| TAIKO | 1 | spot | Upbit | TAIKO-KRW | price_ohlc | — | 2026-12-12T21:55:00Z | 2026-12-13T22:54:00Z | 1500 | 0 | 0 | 0 | 0 |
| TAIKO | 1 | spot | Upbit | TAIKO-KRW | taker_buy_sell_usd | — | 2026-12-12T21:59:00Z | 2026-12-13T22:54:00Z | 703 | 4 | 0 | 0 | 0 |
| TAIKO | 1 | spot | Upbit | TAIKO-KRW | orderbook_ask_bids | range=1 | 2026-12-12T21:55:00Z | 2026-12-13T22:54:00Z | 1500 | 0 | 0 | 0 | 0 |
| TAIKO | 1 | spot | Upbit | TAIKO-KRW | orderbook_ask_bids | range=2 | 2026-12-12T21:55:00Z | 2026-12-13T22:54:00Z | 1500 | 0 | 0 | 0 | 0 |
| TAIKO | 1 | spot | Upbit | TAIKO-KRW | orderbook_ask_bids | range=5 | 2026-12-12T21:55:00Z | 2026-12-13T22:54:00Z | 1500 | 0 | 0 | 0 | 0 |
| TAIKO | 1 | spot | Upbit | TAIKO-KRW | orderbook_ask_bids | range=10 | 2026-12-12T21:55:00Z | 2026-12-13T22:54:00Z | 1500 | 0 | 0 | 0 | 0 |
| MIRANETWORK | 1 | futures | Binance | MIRAUSDT | price_ohlc | — | 2026-12-13T00:35:00Z | 2026-12-14T01:34:00Z | 1500 | 0 | 0 | 0 | 0 |
| MIRANETWORK | 1 | futures | Binance | MIRAUSDT | open_interest_ohlc_usd | — | 2026-12-13T00:35:00Z | 2026-12-14T01:34:00Z | 1500 | 0 | 0 | 0 | 0 |
| MIRANETWORK | 1 | futures | Binance | MIRAUSDT | liquidation_usd | — | 2026-12-13T00:35:00Z | 2026-12-14T01:34:00Z | 1500 | 0 | 0 | 0 | 1 |
| MIRANETWORK | 1 | futures | Binance | MIRAUSDT | taker_buy_sell_usd | — | 2026-12-13T00:35:00Z | 2026-12-14T01:34:00Z | 1500 | 0 | 0 | 0 | 0 |
| MIRANETWORK | 1 | futures | Binance | MIRAUSDT | orderbook_ask_bids | range=1 | 2026-12-13T00:35:00Z | 2026-12-14T01:34:00Z | 1500 | 0 | 0 | 0 | 2 |
| MIRANETWORK | 1 | futures | Binance | MIRAUSDT | orderbook_ask_bids | range=2 | 2026-12-13T00:35:00Z | 2026-12-14T01:34:00Z | 1500 | 0 | 0 | 0 | 0 |
| MIRANETWORK | 1 | futures | Binance | MIRAUSDT | orderbook_ask_bids | range=5 | 2026-12-13T00:35:00Z | 2026-12-14T01:34:00Z | 1500 | 0 | 0 | 0 | 1 |
| MIRANETWORK | 1 | futures | Binance | MIRAUSDT | orderbook_ask_bids | range=10 | 2026-12-13T00:35:00Z | 2026-12-14T01:34:00Z | 1500 | 0 | 0 | 0 | 0 |
| MIRANETWORK | 1 | futures | Bitget | MIRAUSDT_UMCBL | price_ohlc | — | 2026-12-13T00:42:00Z | 2026-12-14T01:34:00Z | 1431 | 7 | 0 | 0 | 0 |
| MIRANETWORK | 1 | futures | Bitget | MIRAUSDT_UMCBL | open_interest_ohlc_usd | — | 2026-12-13T00:35:00Z | 2026-12-14T01:34:00Z | 1500 | 0 | 0 | 0 | 0 |
| MIRANETWORK | 1 | futures | Bitget | MIRAUSDT_UMCBL | liquidation_usd | — | 2026-12-13T00:35:00Z | 2026-12-14T01:34:00Z | 1500 | 0 | 0 | 0 | 1 |
| MIRANETWORK | 1 | futures | Bitget | MIRAUSDT_UMCBL | taker_buy_sell_usd | — | 2026-12-13T00:35:00Z | 2026-12-14T01:34:00Z | 1500 | 0 | 0 | 0 | 0 |
| MIRANETWORK | 1 | futures | Bitget | MIRAUSDT_UMCBL | orderbook_ask_bids | range=1 | 2026-12-13T00:35:00Z | 2026-12-14T01:34:00Z | 1500 | 0 | 0 | 0 | 1 |
| MIRANETWORK | 1 | futures | Bitget | MIRAUSDT_UMCBL | orderbook_ask_bids | range=2 | 2026-12-13T00:35:00Z | 2026-12-14T01:34:00Z | 1500 | 0 | 0 | 0 | 0 |
| MIRANETWORK | 1 | futures | Bitget | MIRAUSDT_UMCBL | orderbook_ask_bids | range=5 | 2026-12-13T00:35:00Z | 2026-12-14T01:34:00Z | 1500 | 0 | 0 | 0 | 0 |
| MIRANETWORK | 1 | futures | Bitget | MIRAUSDT_UMCBL | orderbook_ask_bids | range=10 | 2026-12-13T00:35:00Z | 2026-12-14T01:34:00Z | 1500 | 0 | 0 | 0 | 0 |
| MIRANETWORK | 1 | futures | Bitunix | MIRAUSDT | price_ohlc | — | 2026-12-13T00:35:00Z | 2026-12-14T01:34:00Z | 1500 | 0 | 0 | 0 | 0 |
| MIRANETWORK | 1 | futures | Bitunix | MIRAUSDT | open_interest_ohlc_usd | — | 2026-12-13T00:35:00Z | 2026-12-14T01:34:00Z | 1500 | 0 | 0 | 0 | 0 |
| MIRANETWORK | 1 | futures | Bitunix | MIRAUSDT | liquidation_usd | — | 2026-12-13T00:35:00Z | 2026-12-14T01:34:00Z | 1500 | 0 | 0 | 0 | 0 |
| MIRANETWORK | 1 | futures | Bitunix | MIRAUSDT | taker_buy_sell_usd | — | 2026-12-13T00:35:00Z | 2026-12-14T01:34:00Z | 1500 | 0 | 0 | 0 | 0 |
| MIRANETWORK | 1 | futures | Bitunix | MIRAUSDT | orderbook_ask_bids | range=1 | 2026-12-13T00:35:00Z | 2026-12-14T01:34:00Z | 1500 | 0 | 0 | 0 | 0 |
| MIRANETWORK | 1 | futures | Bitunix | MIRAUSDT | orderbook_ask_bids | range=2 | 2026-12-13T00:35:00Z | 2026-12-14T01:34:00Z | 1500 | 0 | 0 | 0 | 0 |
| MIRANETWORK | 1 | futures | Bitunix | MIRAUSDT | orderbook_ask_bids | range=5 | 2026-12-13T00:35:00Z | 2026-12-14T01:34:00Z | 1500 | 0 | 0 | 0 | 0 |
| MIRANETWORK | 1 | futures | Bitunix | MIRAUSDT | orderbook_ask_bids | range=10 | 2026-12-13T00:35:00Z | 2026-12-14T01:34:00Z | 1500 | 0 | 0 | 0 | 0 |
| MIRANETWORK | 1 | futures | Bybit | MIRAUSDT | price_ohlc | — | 2026-12-13T00:35:00Z | 2026-12-14T01:34:00Z | 1500 | 0 | 0 | 0 | 0 |
| MIRANETWORK | 1 | futures | Bybit | MIRAUSDT | open_interest_ohlc_usd | — | 2026-12-13T00:35:00Z | 2026-12-14T01:34:00Z | 1500 | 0 | 0 | 0 | 0 |
| MIRANETWORK | 1 | futures | Bybit | MIRAUSDT | liquidation_usd | — | 2026-12-13T00:35:00Z | 2026-12-14T01:34:00Z | 1500 | 0 | 0 | 0 | 0 |
| MIRANETWORK | 1 | futures | Bybit | MIRAUSDT | taker_buy_sell_usd | — | 2026-12-13T00:35:00Z | 2026-12-14T01:34:00Z | 1500 | 0 | 0 | 0 | 0 |
| MIRANETWORK | 1 | futures | Bybit | MIRAUSDT | orderbook_ask_bids | range=1 | 2026-12-13T00:35:00Z | 2026-12-14T01:34:00Z | 1500 | 0 | 0 | 0 | 0 |
| MIRANETWORK | 1 | futures | Bybit | MIRAUSDT | orderbook_ask_bids | range=2 | 2026-12-13T00:35:00Z | 2026-12-14T01:34:00Z | 1500 | 0 | 0 | 0 | 0 |
| MIRANETWORK | 1 | futures | Bybit | MIRAUSDT | orderbook_ask_bids | range=5 | 2026-12-13T00:35:00Z | 2026-12-14T01:34:00Z | 1500 | 0 | 0 | 0 | 0 |
| MIRANETWORK | 1 | futures | Bybit | MIRAUSDT | orderbook_ask_bids | range=10 | 2026-12-13T00:35:00Z | 2026-12-14T01:34:00Z | 1500 | 0 | 0 | 0 | 0 |
| MIRANETWORK | 1 | futures | Gate | MIRA_USDT | price_ohlc | — | 2026-12-13T00:55:00Z | 2026-12-14T01:34:00Z | 1437 | 20 | 0 | 0 | 0 |
| MIRANETWORK | 1 | futures | Gate | MIRA_USDT | open_interest_ohlc_usd | — | 2026-12-13T00:35:00Z | 2026-12-14T01:34:00Z | 1500 | 0 | 0 | 0 | 0 |
| MIRANETWORK | 1 | futures | Gate | MIRA_USDT | liquidation_usd | — | 2026-12-13T00:35:00Z | 2026-12-14T01:34:00Z | 1500 | 0 | 0 | 0 | 0 |
| MIRANETWORK | 1 | futures | Gate | MIRA_USDT | taker_buy_sell_usd | — | 2026-12-13T00:35:00Z | 2026-12-14T01:34:00Z | 1500 | 0 | 0 | 0 | 0 |
| MIRANETWORK | 1 | futures | Gate | MIRA_USDT | orderbook_ask_bids | range=1 | 2026-12-13T00:35:00Z | 2026-12-14T01:34:00Z | 1500 | 0 | 0 | 0 | 0 |
| MIRANETWORK | 1 | futures | Gate | MIRA_USDT | orderbook_ask_bids | range=2 | 2026-12-13T00:35:00Z | 2026-12-14T01:34:00Z | 1500 | 0 | 0 | 0 | 0 |
| MIRANETWORK | 1 | futures | Gate | MIRA_USDT | orderbook_ask_bids | range=5 | 2026-12-13T00:35:00Z | 2026-12-14T01:34:00Z | 1500 | 0 | 0 | 0 | 0 |
| MIRANETWORK | 1 | futures | Gate | MIRA_USDT | orderbook_ask_bids | range=10 | 2026-12-13T00:35:00Z | 2026-12-14T01:34:00Z | 1500 | 0 | 0 | 0 | 0 |
| MIRANETWORK | 1 | futures | Hotcoin | MIRAUSDT | price_ohlc | — | — | — | 0 | no data | 2 | 0 | 0 |
| MIRANETWORK | 1 | futures | Hotcoin | MIRAUSDT | open_interest_ohlc_usd | — | — | — | 0 | no data | 2 | 0 | 0 |
| MIRANETWORK | 1 | futures | Hotcoin | MIRAUSDT | liquidation_usd | — | — | — | 0 | no data | 2 | 0 | 0 |
| MIRANETWORK | 1 | futures | Hotcoin | MIRAUSDT | taker_buy_sell_usd | — | — | — | 0 | no data | 2 | 0 | 0 |
| MIRANETWORK | 1 | futures | Hotcoin | MIRAUSDT | orderbook_ask_bids | range=1 | — | — | 0 | no data | 2 | 0 | 0 |
| MIRANETWORK | 1 | futures | Hotcoin | MIRAUSDT | orderbook_ask_bids | range=2 | — | — | 0 | no data | 2 | 0 | 0 |
| MIRANETWORK | 1 | futures | Hotcoin | MIRAUSDT | orderbook_ask_bids | range=5 | — | — | 0 | no data | 2 | 0 | 0 |
| MIRANETWORK | 1 | futures | Hotcoin | MIRAUSDT | orderbook_ask_bids | range=10 | — | — | 0 | no data | 2 | 0 | 0 |
| MIRANETWORK | 1 | futures | KuCoin | MIRAUSDTM | price_ohlc | — | 2026-12-13T00:35:00Z | 2026-12-14T01:34:00Z | 1500 | 0 | 0 | 0 | 0 |
| MIRANETWORK | 1 | futures | KuCoin | MIRAUSDTM | open_interest_ohlc_usd | — | 2026-12-13T00:35:00Z | 2026-12-14T01:34:00Z | 1500 | 0 | 0 | 0 | 0 |
| MIRANETWORK | 1 | futures | KuCoin | MIRAUSDTM | liquidation_usd | — | 2026-12-13T00:35:00Z | 2026-12-14T01:34:00Z | 1500 | 0 | 0 | 0 | 0 |
| MIRANETWORK | 1 | futures | KuCoin | MIRAUSDTM | taker_buy_sell_usd | — | 2026-12-13T00:35:00Z | 2026-12-14T01:34:00Z | 1500 | 0 | 0 | 0 | 0 |
| MIRANETWORK | 1 | futures | KuCoin | MIRAUSDTM | orderbook_ask_bids | range=1 | 2026-12-13T00:35:00Z | 2026-12-14T01:34:00Z | 1500 | 0 | 0 | 0 | 0 |
| MIRANETWORK | 1 | futures | KuCoin | MIRAUSDTM | orderbook_ask_bids | range=2 | 2026-12-13T00:35:00Z | 2026-12-14T01:34:00Z | 1500 | 0 | 0 | 0 | 0 |
| MIRANETWORK | 1 | futures | KuCoin | MIRAUSDTM | orderbook_ask_bids | range=5 | 2026-12-13T00:35:00Z | 2026-12-14T01:34:00Z | 1500 | 0 | 0 | 0 | 0 |
| MIRANETWORK | 1 | futures | KuCoin | MIRAUSDTM | orderbook_ask_bids | range=10 | 2026-12-13T00:35:00Z | 2026-12-14T01:34:00Z | 1500 | 0 | 0 | 0 | 0 |
| MIRANETWORK | 1 | futures | LBank | MIRAUSDT | price_ohlc | — | — | — | 0 | no data | 2 | 0 | 0 |
| MIRANETWORK | 1 | futures | LBank | MIRAUSDT | open_interest_ohlc_usd | — | — | — | 0 | no data | 2 | 0 | 0 |
| MIRANETWORK | 1 | futures | LBank | MIRAUSDT | liquidation_usd | — | 2026-12-13T00:35:00Z | 2026-12-14T01:34:00Z | 1500 | 0 | 0 | 0 | 0 |
| MIRANETWORK | 1 | futures | LBank | MIRAUSDT | taker_buy_sell_usd | — | 2026-12-13T00:35:00Z | 2026-12-14T01:34:00Z | 1500 | 0 | 0 | 0 | 0 |
| MIRANETWORK | 1 | futures | LBank | MIRAUSDT | orderbook_ask_bids | range=1 | 2026-12-13T00:35:00Z | 2026-12-14T01:34:00Z | 1500 | 0 | 0 | 0 | 0 |
| MIRANETWORK | 1 | futures | LBank | MIRAUSDT | orderbook_ask_bids | range=2 | 2026-12-13T00:35:00Z | 2026-12-14T01:34:00Z | 1500 | 0 | 0 | 0 | 1 |
| MIRANETWORK | 1 | futures | LBank | MIRAUSDT | orderbook_ask_bids | range=5 | 2026-12-13T00:35:00Z | 2026-12-14T01:34:00Z | 1500 | 0 | 0 | 0 | 0 |
| MIRANETWORK | 1 | futures | LBank | MIRAUSDT | orderbook_ask_bids | range=10 | 2026-12-13T00:35:00Z | 2026-12-14T01:34:00Z | 1500 | 0 | 0 | 0 | 0 |
| MIRANETWORK | 1 | futures | MEXC | MIRA_USDT | price_ohlc | — | 2026-12-13T00:35:00Z | 2026-12-14T01:34:00Z | 1500 | 0 | 0 | 0 | 0 |
| MIRANETWORK | 1 | futures | MEXC | MIRA_USDT | open_interest_ohlc_usd | — | 2026-12-13T00:35:00Z | 2026-12-14T01:34:00Z | 1500 | 0 | 0 | 0 | 0 |
| MIRANETWORK | 1 | futures | MEXC | MIRA_USDT | liquidation_usd | — | 2026-12-13T00:35:00Z | 2026-12-14T01:34:00Z | 1500 | 0 | 0 | 0 | 0 |
| MIRANETWORK | 1 | futures | MEXC | MIRA_USDT | taker_buy_sell_usd | — | 2026-12-13T00:35:00Z | 2026-12-14T01:34:00Z | 1500 | 0 | 0 | 0 | 0 |
| MIRANETWORK | 1 | futures | MEXC | MIRA_USDT | orderbook_ask_bids | range=1 | 2026-12-13T00:35:00Z | 2026-12-14T01:34:00Z | 1500 | 0 | 0 | 0 | 0 |
| MIRANETWORK | 1 | futures | MEXC | MIRA_USDT | orderbook_ask_bids | range=2 | 2026-12-13T00:35:00Z | 2026-12-14T01:34:00Z | 1500 | 0 | 0 | 0 | 0 |
| MIRANETWORK | 1 | futures | MEXC | MIRA_USDT | orderbook_ask_bids | range=5 | 2026-12-13T00:35:00Z | 2026-12-14T01:34:00Z | 1500 | 0 | 0 | 0 | 0 |
| MIRANETWORK | 1 | futures | MEXC | MIRA_USDT | orderbook_ask_bids | range=10 | 2026-12-13T00:35:00Z | 2026-12-14T01:34:00Z | 1500 | 0 | 0 | 0 | 0 |
| MIRANETWORK | 1 | futures | WhiteBIT | MIRA_PERP | price_ohlc | — | 2026-12-13T00:35:00Z | 2026-12-14T01:34:00Z | 1500 | 0 | 0 | 0 | 0 |
| MIRANETWORK | 1 | futures | WhiteBIT | MIRA_PERP | open_interest_ohlc_usd | — | 2026-12-13T00:35:00Z | 2026-12-14T01:34:00Z | 1500 | 0 | 0 | 0 | 0 |
| MIRANETWORK | 1 | futures | WhiteBIT | MIRA_PERP | liquidation_usd | — | 2026-12-13T00:35:00Z | 2026-12-14T01:34:00Z | 1500 | 0 | 0 | 0 | 0 |
| MIRANETWORK | 1 | futures | WhiteBIT | MIRA_PERP | taker_buy_sell_usd | — | 2026-12-13T00:35:00Z | 2026-12-14T01:34:00Z | 1500 | 0 | 0 | 0 | 0 |
| MIRANETWORK | 1 | futures | WhiteBIT | MIRA_PERP | orderbook_ask_bids | range=1 | 2026-12-13T00:35:00Z | 2026-12-14T01:34:00Z | 1500 | 0 | 0 | 0 | 0 |
| MIRANETWORK | 1 | futures | WhiteBIT | MIRA_PERP | orderbook_ask_bids | range=2 | 2026-12-13T00:35:00Z | 2026-12-14T01:34:00Z | 1500 | 0 | 0 | 0 | 0 |
| MIRANETWORK | 1 | futures | WhiteBIT | MIRA_PERP | orderbook_ask_bids | range=5 | 2026-12-13T00:35:00Z | 2026-12-14T01:34:00Z | 1500 | 0 | 0 | 0 | 0 |
| MIRANETWORK | 1 | futures | WhiteBIT | MIRA_PERP | orderbook_ask_bids | range=10 | 2026-12-13T00:35:00Z | 2026-12-14T01:34:00Z | 1500 | 0 | 0 | 0 | 0 |
| MIRANETWORK | 1 | spot | Binance | MIRAUSDT | price_ohlc | — | 2026-12-13T00:35:00Z | 2026-12-14T01:34:00Z | 1500 | 0 | 0 | 0 | 0 |
| MIRANETWORK | 1 | spot | Binance | MIRAUSDT | taker_buy_sell_usd | — | 2026-12-13T00:37:00Z | 2026-12-14T01:34:00Z | 770 | 2 | 0 | 0 | 0 |
| MIRANETWORK | 1 | spot | Binance | MIRAUSDT | orderbook_ask_bids | range=1 | 2026-12-13T00:35:00Z | 2026-12-14T01:34:00Z | 1500 | 0 | 0 | 0 | 0 |
| MIRANETWORK | 1 | spot | Binance | MIRAUSDT | orderbook_ask_bids | range=2 | 2026-12-13T00:35:00Z | 2026-12-14T01:34:00Z | 1500 | 0 | 0 | 0 | 0 |
| MIRANETWORK | 1 | spot | Binance | MIRAUSDT | orderbook_ask_bids | range=5 | 2026-12-13T00:35:00Z | 2026-12-14T01:34:00Z | 1500 | 0 | 0 | 0 | 0 |
| MIRANETWORK | 1 | spot | Binance | MIRAUSDT | orderbook_ask_bids | range=10 | 2026-12-13T00:35:00Z | 2026-12-14T01:34:00Z | 1500 | 0 | 0 | 0 | 0 |
| MIRANETWORK | 1 | spot | Bitget | MIRAUSDT | price_ohlc | — | 2026-12-13T00:35:00Z | 2026-12-14T01:34:00Z | 1487 | 0 | 0 | 0 | 0 |
| MIRANETWORK | 1 | spot | Bitget | MIRAUSDT | taker_buy_sell_usd | — | 2026-12-13T00:36:00Z | 2026-12-14T01:30:00Z | 325 | 1 | 0 | 0 | 0 |
| MIRANETWORK | 1 | spot | Bitget | MIRAUSDT | orderbook_ask_bids | range=1 | 2026-12-13T00:35:00Z | 2026-12-14T01:34:00Z | 1500 | 0 | 0 | 0 | 0 |
| MIRANETWORK | 1 | spot | Bitget | MIRAUSDT | orderbook_ask_bids | range=2 | 2026-12-13T00:35:00Z | 2026-12-14T01:34:00Z | 1500 | 0 | 0 | 0 | 0 |
| MIRANETWORK | 1 | spot | Bitget | MIRAUSDT | orderbook_ask_bids | range=5 | 2026-12-13T00:35:00Z | 2026-12-14T01:34:00Z | 1500 | 0 | 0 | 0 | 0 |
| MIRANETWORK | 1 | spot | Bitget | MIRAUSDT | orderbook_ask_bids | range=10 | 2026-12-13T00:35:00Z | 2026-12-14T01:34:00Z | 1500 | 0 | 0 | 0 | 0 |
| MIRANETWORK | 1 | spot | Gate | MIRA_USDT | price_ohlc | — | 2026-12-13T01:00:00Z | 2026-12-14T01:34:00Z | 1426 | 25 | 0 | 0 | 0 |
| MIRANETWORK | 1 | spot | Gate | MIRA_USDT | taker_buy_sell_usd | — | 2026-12-13T01:00:00Z | 2026-12-14T01:24:00Z | 74 | 25 | 0 | 0 | 0 |
| MIRANETWORK | 1 | spot | Gate | MIRA_USDT | orderbook_ask_bids | range=1 | 2026-12-13T00:35:00Z | 2026-12-14T01:34:00Z | 1500 | 0 | 0 | 0 | 0 |
| MIRANETWORK | 1 | spot | Gate | MIRA_USDT | orderbook_ask_bids | range=2 | 2026-12-13T00:35:00Z | 2026-12-14T01:34:00Z | 1500 | 0 | 0 | 0 | 0 |
| MIRANETWORK | 1 | spot | Gate | MIRA_USDT | orderbook_ask_bids | range=5 | 2026-12-13T00:35:00Z | 2026-12-14T01:34:00Z | 1500 | 0 | 0 | 0 | 0 |
| MIRANETWORK | 1 | spot | Gate | MIRA_USDT | orderbook_ask_bids | range=10 | 2026-12-13T00:35:00Z | 2026-12-14T01:34:00Z | 1500 | 0 | 0 | 0 | 0 |
| MIRANETWORK | 1 | spot | Kraken | MIRA/USD | price_ohlc | — | 2026-12-13T00:35:00Z | 2026-12-14T01:34:00Z | 1439 | 0 | 0 | 0 | 0 |
| MIRANETWORK | 1 | spot | Kraken | MIRA/USD | taker_buy_sell_usd | — | 2026-12-13T00:35:00Z | 2026-12-14T00:49:00Z | 93 | 0 | 0 | 0 | 0 |
| MIRANETWORK | 1 | spot | Kraken | MIRA/USD | orderbook_ask_bids | range=1 | 2026-12-13T00:35:00Z | 2026-12-14T01:34:00Z | 1500 | 0 | 0 | 0 | 0 |
| MIRANETWORK | 1 | spot | Kraken | MIRA/USD | orderbook_ask_bids | range=2 | 2026-12-13T00:35:00Z | 2026-12-14T01:34:00Z | 1500 | 0 | 0 | 0 | 0 |
| MIRANETWORK | 1 | spot | Kraken | MIRA/USD | orderbook_ask_bids | range=5 | 2026-12-13T00:35:00Z | 2026-12-14T01:34:00Z | 1500 | 0 | 0 | 0 | 0 |
| MIRANETWORK | 1 | spot | Kraken | MIRA/USD | orderbook_ask_bids | range=10 | 2026-12-13T00:35:00Z | 2026-12-14T01:34:00Z | 1500 | 0 | 0 | 0 | 0 |
| MIRANETWORK | 1 | spot | Upbit | MIRA-USDT | price_ohlc | — | — | — | 0 | no data | 2 | 0 | 0 |
| MIRANETWORK | 1 | spot | Upbit | MIRA-USDT | taker_buy_sell_usd | — | — | — | 0 | no data | 2 | 0 | 0 |
| MIRANETWORK | 1 | spot | Upbit | MIRA-USDT | orderbook_ask_bids | range=1 | — | — | 0 | no data | 2 | 0 | 0 |
| MIRANETWORK | 1 | spot | Upbit | MIRA-USDT | orderbook_ask_bids | range=2 | — | — | 0 | no data | 2 | 0 | 0 |
| MIRANETWORK | 1 | spot | Upbit | MIRA-USDT | orderbook_ask_bids | range=5 | — | — | 0 | no data | 2 | 0 | 0 |
| MIRANETWORK | 1 | spot | Upbit | MIRA-USDT | orderbook_ask_bids | range=10 | — | — | 0 | no data | 2 | 0 | 0 |
| MIRANETWORK | 1 | spot | Upbit | MIRA-KRW | price_ohlc | — | 2026-12-13T00:35:00Z | 2026-12-14T01:34:00Z | 1432 | 0 | 0 | 0 | 0 |
| MIRANETWORK | 1 | spot | Upbit | MIRA-KRW | taker_buy_sell_usd | — | 2026-12-13T00:36:00Z | 2026-12-14T01:34:00Z | 635 | 1 | 0 | 0 | 0 |
| MIRANETWORK | 1 | spot | Upbit | MIRA-KRW | orderbook_ask_bids | range=1 | 2026-12-13T00:35:00Z | 2026-12-14T01:34:00Z | 1500 | 0 | 0 | 0 | 0 |
| MIRANETWORK | 1 | spot | Upbit | MIRA-KRW | orderbook_ask_bids | range=2 | 2026-12-13T00:35:00Z | 2026-12-14T01:34:00Z | 1500 | 0 | 0 | 0 | 0 |
| MIRANETWORK | 1 | spot | Upbit | MIRA-KRW | orderbook_ask_bids | range=5 | 2026-12-13T00:35:00Z | 2026-12-14T01:34:00Z | 1500 | 0 | 0 | 0 | 0 |
| MIRANETWORK | 1 | spot | Upbit | MIRA-KRW | orderbook_ask_bids | range=10 | 2026-12-13T00:35:00Z | 2026-12-14T01:34:00Z | 1500 | 0 | 0 | 0 | 0 |
| MIRANETWORK | 2 | futures | Binance | MIRAUSDT | price_ohlc | — | 2026-12-13T14:14:00Z | 2026-12-14T15:13:00Z | 1500 | 0 | 0 | 0 | 0 |
| MIRANETWORK | 2 | futures | Binance | MIRAUSDT | open_interest_ohlc_usd | — | 2026-12-13T14:14:00Z | 2026-12-14T15:13:00Z | 1500 | 0 | 0 | 0 | 0 |
| MIRANETWORK | 2 | futures | Binance | MIRAUSDT | liquidation_usd | — | 2026-12-13T14:14:00Z | 2026-12-14T15:13:00Z | 1500 | 0 | 0 | 0 | 0 |
| MIRANETWORK | 2 | futures | Binance | MIRAUSDT | taker_buy_sell_usd | — | 2026-12-13T14:14:00Z | 2026-12-14T15:13:00Z | 1500 | 0 | 0 | 0 | 0 |
| MIRANETWORK | 2 | futures | Binance | MIRAUSDT | orderbook_ask_bids | range=1 | 2026-12-13T14:14:00Z | 2026-12-14T15:13:00Z | 1500 | 0 | 0 | 0 | 0 |
| MIRANETWORK | 2 | futures | Binance | MIRAUSDT | orderbook_ask_bids | range=2 | 2026-12-13T14:14:00Z | 2026-12-14T15:13:00Z | 1500 | 0 | 0 | 0 | 0 |
| MIRANETWORK | 2 | futures | Binance | MIRAUSDT | orderbook_ask_bids | range=5 | 2026-12-13T14:14:00Z | 2026-12-14T15:13:00Z | 1500 | 0 | 0 | 0 | 0 |
| MIRANETWORK | 2 | futures | Binance | MIRAUSDT | orderbook_ask_bids | range=10 | 2026-12-13T14:14:00Z | 2026-12-14T15:13:00Z | 1500 | 0 | 0 | 0 | 0 |
| MIRANETWORK | 2 | futures | Bitget | MIRAUSDT_UMCBL | price_ohlc | — | 2026-12-13T16:02:00Z | 2026-12-14T15:13:00Z | 1392 | 108 | 0 | 0 | 0 |
| MIRANETWORK | 2 | futures | Bitget | MIRAUSDT_UMCBL | open_interest_ohlc_usd | — | 2026-12-13T14:14:00Z | 2026-12-14T15:13:00Z | 1500 | 0 | 0 | 0 | 0 |
| MIRANETWORK | 2 | futures | Bitget | MIRAUSDT_UMCBL | liquidation_usd | — | 2026-12-13T14:14:00Z | 2026-12-14T15:13:00Z | 1500 | 0 | 0 | 0 | 0 |
| MIRANETWORK | 2 | futures | Bitget | MIRAUSDT_UMCBL | taker_buy_sell_usd | — | 2026-12-13T14:14:00Z | 2026-12-14T15:13:00Z | 1500 | 0 | 0 | 0 | 0 |
| MIRANETWORK | 2 | futures | Bitget | MIRAUSDT_UMCBL | orderbook_ask_bids | range=1 | 2026-12-13T14:14:00Z | 2026-12-14T15:13:00Z | 1500 | 0 | 0 | 0 | 0 |
| MIRANETWORK | 2 | futures | Bitget | MIRAUSDT_UMCBL | orderbook_ask_bids | range=2 | 2026-12-13T14:14:00Z | 2026-12-14T15:13:00Z | 1500 | 0 | 0 | 0 | 0 |
| MIRANETWORK | 2 | futures | Bitget | MIRAUSDT_UMCBL | orderbook_ask_bids | range=5 | 2026-12-13T14:14:00Z | 2026-12-14T15:13:00Z | 1500 | 0 | 0 | 0 | 0 |
| MIRANETWORK | 2 | futures | Bitget | MIRAUSDT_UMCBL | orderbook_ask_bids | range=10 | 2026-12-13T14:14:00Z | 2026-12-14T15:13:00Z | 1500 | 0 | 0 | 0 | 0 |
| MIRANETWORK | 2 | futures | Bitunix | MIRAUSDT | price_ohlc | — | 2026-12-13T14:14:00Z | 2026-12-14T15:13:00Z | 1500 | 0 | 0 | 0 | 0 |
| MIRANETWORK | 2 | futures | Bitunix | MIRAUSDT | open_interest_ohlc_usd | — | 2026-12-13T14:14:00Z | 2026-12-14T15:13:00Z | 1500 | 0 | 0 | 0 | 0 |
| MIRANETWORK | 2 | futures | Bitunix | MIRAUSDT | liquidation_usd | — | 2026-12-13T14:14:00Z | 2026-12-14T15:13:00Z | 1500 | 0 | 0 | 0 | 0 |
| MIRANETWORK | 2 | futures | Bitunix | MIRAUSDT | taker_buy_sell_usd | — | 2026-12-13T14:14:00Z | 2026-12-14T15:13:00Z | 1500 | 0 | 0 | 0 | 0 |
| MIRANETWORK | 2 | futures | Bitunix | MIRAUSDT | orderbook_ask_bids | range=1 | 2026-12-13T14:14:00Z | 2026-12-14T15:13:00Z | 1500 | 0 | 0 | 0 | 0 |
| MIRANETWORK | 2 | futures | Bitunix | MIRAUSDT | orderbook_ask_bids | range=2 | 2026-12-13T14:14:00Z | 2026-12-14T15:13:00Z | 1500 | 0 | 0 | 0 | 0 |
| MIRANETWORK | 2 | futures | Bitunix | MIRAUSDT | orderbook_ask_bids | range=5 | 2026-12-13T14:14:00Z | 2026-12-14T15:13:00Z | 1500 | 0 | 0 | 0 | 0 |
| MIRANETWORK | 2 | futures | Bitunix | MIRAUSDT | orderbook_ask_bids | range=10 | 2026-12-13T14:14:00Z | 2026-12-14T15:13:00Z | 1500 | 0 | 0 | 0 | 0 |
| MIRANETWORK | 2 | futures | Bybit | MIRAUSDT | price_ohlc | — | 2026-12-13T14:14:00Z | 2026-12-14T15:13:00Z | 1500 | 0 | 0 | 0 | 0 |
| MIRANETWORK | 2 | futures | Bybit | MIRAUSDT | open_interest_ohlc_usd | — | 2026-12-13T14:14:00Z | 2026-12-14T15:13:00Z | 1500 | 0 | 0 | 0 | 0 |
| MIRANETWORK | 2 | futures | Bybit | MIRAUSDT | liquidation_usd | — | 2026-12-13T14:14:00Z | 2026-12-14T15:13:00Z | 1500 | 0 | 0 | 0 | 0 |
| MIRANETWORK | 2 | futures | Bybit | MIRAUSDT | taker_buy_sell_usd | — | 2026-12-13T14:14:00Z | 2026-12-14T15:13:00Z | 1500 | 0 | 0 | 0 | 0 |
| MIRANETWORK | 2 | futures | Bybit | MIRAUSDT | orderbook_ask_bids | range=1 | 2026-12-13T14:14:00Z | 2026-12-14T15:13:00Z | 1500 | 0 | 0 | 0 | 0 |
| MIRANETWORK | 2 | futures | Bybit | MIRAUSDT | orderbook_ask_bids | range=2 | 2026-12-13T14:14:00Z | 2026-12-14T15:13:00Z | 1500 | 0 | 0 | 0 | 0 |
| MIRANETWORK | 2 | futures | Bybit | MIRAUSDT | orderbook_ask_bids | range=5 | 2026-12-13T14:14:00Z | 2026-12-14T15:13:00Z | 1500 | 0 | 0 | 0 | 0 |
| MIRANETWORK | 2 | futures | Bybit | MIRAUSDT | orderbook_ask_bids | range=10 | 2026-12-13T14:14:00Z | 2026-12-14T15:13:00Z | 1500 | 0 | 0 | 0 | 0 |
| MIRANETWORK | 2 | futures | Gate | MIRA_USDT | price_ohlc | — | 2026-12-13T15:51:00Z | 2026-12-14T15:13:00Z | 1403 | 97 | 0 | 0 | 0 |
| MIRANETWORK | 2 | futures | Gate | MIRA_USDT | open_interest_ohlc_usd | — | 2026-12-13T14:14:00Z | 2026-12-14T15:13:00Z | 1500 | 0 | 0 | 0 | 0 |
| MIRANETWORK | 2 | futures | Gate | MIRA_USDT | liquidation_usd | — | 2026-12-13T14:14:00Z | 2026-12-14T15:13:00Z | 1500 | 0 | 0 | 0 | 0 |
| MIRANETWORK | 2 | futures | Gate | MIRA_USDT | taker_buy_sell_usd | — | 2026-12-13T14:14:00Z | 2026-12-14T15:13:00Z | 1500 | 0 | 0 | 0 | 0 |
| MIRANETWORK | 2 | futures | Gate | MIRA_USDT | orderbook_ask_bids | range=1 | 2026-12-13T14:14:00Z | 2026-12-14T15:13:00Z | 1500 | 0 | 0 | 0 | 0 |
| MIRANETWORK | 2 | futures | Gate | MIRA_USDT | orderbook_ask_bids | range=2 | 2026-12-13T14:14:00Z | 2026-12-14T15:13:00Z | 1500 | 0 | 0 | 0 | 0 |
| MIRANETWORK | 2 | futures | Gate | MIRA_USDT | orderbook_ask_bids | range=5 | 2026-12-13T14:14:00Z | 2026-12-14T15:13:00Z | 1500 | 0 | 0 | 0 | 0 |
| MIRANETWORK | 2 | futures | Gate | MIRA_USDT | orderbook_ask_bids | range=10 | 2026-12-13T14:14:00Z | 2026-12-14T15:13:00Z | 1500 | 0 | 0 | 0 | 0 |
| MIRANETWORK | 2 | futures | Hotcoin | MIRAUSDT | price_ohlc | — | — | — | 0 | no data | 2 | 0 | 0 |
| MIRANETWORK | 2 | futures | Hotcoin | MIRAUSDT | open_interest_ohlc_usd | — | — | — | 0 | no data | 2 | 0 | 0 |
| MIRANETWORK | 2 | futures | Hotcoin | MIRAUSDT | liquidation_usd | — | 2026-12-14T12:00:00Z | 2026-12-14T15:13:00Z | 194 | 1306 | 1 | 0 | 0 |
| MIRANETWORK | 2 | futures | Hotcoin | MIRAUSDT | taker_buy_sell_usd | — | 2026-12-14T12:00:00Z | 2026-12-14T15:13:00Z | 194 | 1306 | 1 | 0 | 0 |
| MIRANETWORK | 2 | futures | Hotcoin | MIRAUSDT | orderbook_ask_bids | range=1 | — | — | 0 | no data | 2 | 0 | 0 |
| MIRANETWORK | 2 | futures | Hotcoin | MIRAUSDT | orderbook_ask_bids | range=2 | — | — | 0 | no data | 2 | 0 | 0 |
| MIRANETWORK | 2 | futures | Hotcoin | MIRAUSDT | orderbook_ask_bids | range=5 | — | — | 0 | no data | 2 | 0 | 0 |
| MIRANETWORK | 2 | futures | Hotcoin | MIRAUSDT | orderbook_ask_bids | range=10 | — | — | 0 | no data | 2 | 0 | 0 |
| MIRANETWORK | 2 | futures | KuCoin | MIRAUSDTM | price_ohlc | — | 2026-12-13T14:14:00Z | 2026-12-14T15:13:00Z | 1500 | 0 | 0 | 0 | 0 |
| MIRANETWORK | 2 | futures | KuCoin | MIRAUSDTM | open_interest_ohlc_usd | — | 2026-12-13T14:14:00Z | 2026-12-14T15:13:00Z | 1500 | 0 | 0 | 0 | 0 |
| MIRANETWORK | 2 | futures | KuCoin | MIRAUSDTM | liquidation_usd | — | 2026-12-13T14:14:00Z | 2026-12-14T15:13:00Z | 1500 | 0 | 0 | 0 | 0 |
| MIRANETWORK | 2 | futures | KuCoin | MIRAUSDTM | taker_buy_sell_usd | — | 2026-12-13T14:14:00Z | 2026-12-14T15:13:00Z | 1500 | 0 | 0 | 0 | 0 |
| MIRANETWORK | 2 | futures | KuCoin | MIRAUSDTM | orderbook_ask_bids | range=1 | 2026-12-13T14:14:00Z | 2026-12-14T15:13:00Z | 1500 | 0 | 0 | 0 | 0 |
| MIRANETWORK | 2 | futures | KuCoin | MIRAUSDTM | orderbook_ask_bids | range=2 | 2026-12-13T14:14:00Z | 2026-12-14T15:13:00Z | 1500 | 0 | 0 | 0 | 0 |
| MIRANETWORK | 2 | futures | KuCoin | MIRAUSDTM | orderbook_ask_bids | range=5 | 2026-12-13T14:14:00Z | 2026-12-14T15:13:00Z | 1500 | 0 | 0 | 0 | 0 |
| MIRANETWORK | 2 | futures | KuCoin | MIRAUSDTM | orderbook_ask_bids | range=10 | 2026-12-13T14:14:00Z | 2026-12-14T15:13:00Z | 1500 | 0 | 0 | 0 | 0 |
| MIRANETWORK | 2 | futures | LBank | MIRAUSDT | price_ohlc | — | — | — | 0 | no data | 2 | 0 | 0 |
| MIRANETWORK | 2 | futures | LBank | MIRAUSDT | open_interest_ohlc_usd | — | — | — | 0 | no data | 2 | 0 | 0 |
| MIRANETWORK | 2 | futures | LBank | MIRAUSDT | liquidation_usd | — | 2026-12-13T14:14:00Z | 2026-12-14T15:13:00Z | 1500 | 0 | 0 | 0 | 0 |
| MIRANETWORK | 2 | futures | LBank | MIRAUSDT | taker_buy_sell_usd | — | 2026-12-13T14:14:00Z | 2026-12-14T15:13:00Z | 1500 | 0 | 0 | 0 | 0 |
| MIRANETWORK | 2 | futures | LBank | MIRAUSDT | orderbook_ask_bids | range=1 | 2026-12-13T14:14:00Z | 2026-12-14T15:13:00Z | 1500 | 0 | 0 | 0 | 0 |
| MIRANETWORK | 2 | futures | LBank | MIRAUSDT | orderbook_ask_bids | range=2 | 2026-12-13T14:14:00Z | 2026-12-14T15:13:00Z | 1500 | 0 | 0 | 0 | 0 |
| MIRANETWORK | 2 | futures | LBank | MIRAUSDT | orderbook_ask_bids | range=5 | 2026-12-13T14:14:00Z | 2026-12-14T15:13:00Z | 1500 | 0 | 0 | 0 | 0 |
| MIRANETWORK | 2 | futures | LBank | MIRAUSDT | orderbook_ask_bids | range=10 | 2026-12-13T14:14:00Z | 2026-12-14T15:13:00Z | 1500 | 0 | 0 | 0 | 0 |
| MIRANETWORK | 2 | futures | MEXC | MIRA_USDT | price_ohlc | — | 2026-12-13T14:14:00Z | 2026-12-14T15:13:00Z | 1500 | 0 | 0 | 0 | 0 |
| MIRANETWORK | 2 | futures | MEXC | MIRA_USDT | open_interest_ohlc_usd | — | 2026-12-13T14:14:00Z | 2026-12-14T15:13:00Z | 1500 | 0 | 0 | 0 | 0 |
| MIRANETWORK | 2 | futures | MEXC | MIRA_USDT | liquidation_usd | — | 2026-12-13T14:14:00Z | 2026-12-14T15:13:00Z | 1500 | 0 | 0 | 0 | 0 |
| MIRANETWORK | 2 | futures | MEXC | MIRA_USDT | taker_buy_sell_usd | — | 2026-12-13T14:14:00Z | 2026-12-14T15:13:00Z | 1500 | 0 | 0 | 0 | 0 |
| MIRANETWORK | 2 | futures | MEXC | MIRA_USDT | orderbook_ask_bids | range=1 | 2026-12-13T14:14:00Z | 2026-12-14T15:13:00Z | 1500 | 0 | 0 | 0 | 0 |
| MIRANETWORK | 2 | futures | MEXC | MIRA_USDT | orderbook_ask_bids | range=2 | 2026-12-13T14:14:00Z | 2026-12-14T15:13:00Z | 1500 | 0 | 0 | 0 | 0 |
| MIRANETWORK | 2 | futures | MEXC | MIRA_USDT | orderbook_ask_bids | range=5 | 2026-12-13T14:14:00Z | 2026-12-14T15:13:00Z | 1500 | 0 | 0 | 0 | 0 |
| MIRANETWORK | 2 | futures | MEXC | MIRA_USDT | orderbook_ask_bids | range=10 | 2026-12-13T14:14:00Z | 2026-12-14T15:13:00Z | 1500 | 0 | 0 | 0 | 0 |
| MIRANETWORK | 2 | futures | WhiteBIT | MIRA_PERP | price_ohlc | — | 2026-12-13T14:14:00Z | 2026-12-14T15:13:00Z | 1500 | 0 | 0 | 0 | 0 |
| MIRANETWORK | 2 | futures | WhiteBIT | MIRA_PERP | open_interest_ohlc_usd | — | 2026-12-13T14:14:00Z | 2026-12-14T15:13:00Z | 1500 | 0 | 0 | 0 | 0 |
| MIRANETWORK | 2 | futures | WhiteBIT | MIRA_PERP | liquidation_usd | — | 2026-12-13T14:14:00Z | 2026-12-14T15:13:00Z | 1500 | 0 | 0 | 0 | 0 |
| MIRANETWORK | 2 | futures | WhiteBIT | MIRA_PERP | taker_buy_sell_usd | — | 2026-12-13T14:14:00Z | 2026-12-14T15:13:00Z | 1500 | 0 | 0 | 0 | 0 |
| MIRANETWORK | 2 | futures | WhiteBIT | MIRA_PERP | orderbook_ask_bids | range=1 | 2026-12-13T14:14:00Z | 2026-12-14T15:13:00Z | 1500 | 0 | 0 | 0 | 0 |
| MIRANETWORK | 2 | futures | WhiteBIT | MIRA_PERP | orderbook_ask_bids | range=2 | 2026-12-13T14:14:00Z | 2026-12-14T15:13:00Z | 1500 | 0 | 0 | 0 | 0 |
| MIRANETWORK | 2 | futures | WhiteBIT | MIRA_PERP | orderbook_ask_bids | range=5 | 2026-12-13T14:14:00Z | 2026-12-14T15:13:00Z | 1500 | 0 | 0 | 0 | 0 |
| MIRANETWORK | 2 | futures | WhiteBIT | MIRA_PERP | orderbook_ask_bids | range=10 | 2026-12-13T14:14:00Z | 2026-12-14T15:13:00Z | 1500 | 0 | 0 | 0 | 0 |
| MIRANETWORK | 2 | spot | Binance | MIRAUSDT | price_ohlc | — | 2026-12-13T14:14:00Z | 2026-12-14T15:13:00Z | 1500 | 0 | 0 | 0 | 0 |
| MIRANETWORK | 2 | spot | Binance | MIRAUSDT | taker_buy_sell_usd | — | 2026-12-13T14:17:00Z | 2026-12-14T15:13:00Z | 954 | 3 | 0 | 0 | 0 |
| MIRANETWORK | 2 | spot | Binance | MIRAUSDT | orderbook_ask_bids | range=1 | 2026-12-13T14:14:00Z | 2026-12-14T15:13:00Z | 1500 | 0 | 0 | 0 | 0 |
| MIRANETWORK | 2 | spot | Binance | MIRAUSDT | orderbook_ask_bids | range=2 | 2026-12-13T14:14:00Z | 2026-12-14T15:13:00Z | 1500 | 0 | 0 | 0 | 0 |
| MIRANETWORK | 2 | spot | Binance | MIRAUSDT | orderbook_ask_bids | range=5 | 2026-12-13T14:14:00Z | 2026-12-14T15:13:00Z | 1500 | 0 | 0 | 0 | 0 |
| MIRANETWORK | 2 | spot | Binance | MIRAUSDT | orderbook_ask_bids | range=10 | 2026-12-13T14:14:00Z | 2026-12-14T15:13:00Z | 1500 | 0 | 0 | 0 | 0 |
| MIRANETWORK | 2 | spot | Bitget | MIRAUSDT | price_ohlc | — | 2026-12-13T14:14:00Z | 2026-12-14T15:13:00Z | 1500 | 0 | 0 | 0 | 0 |
| MIRANETWORK | 2 | spot | Bitget | MIRAUSDT | taker_buy_sell_usd | — | 2026-12-13T14:37:00Z | 2026-12-14T15:13:00Z | 496 | 23 | 0 | 0 | 0 |
| MIRANETWORK | 2 | spot | Bitget | MIRAUSDT | orderbook_ask_bids | range=1 | 2026-12-13T14:14:00Z | 2026-12-14T15:13:00Z | 1500 | 0 | 0 | 0 | 0 |
| MIRANETWORK | 2 | spot | Bitget | MIRAUSDT | orderbook_ask_bids | range=2 | 2026-12-13T14:14:00Z | 2026-12-14T15:13:00Z | 1500 | 0 | 0 | 0 | 0 |
| MIRANETWORK | 2 | spot | Bitget | MIRAUSDT | orderbook_ask_bids | range=5 | 2026-12-13T14:14:00Z | 2026-12-14T15:13:00Z | 1500 | 0 | 0 | 0 | 0 |
| MIRANETWORK | 2 | spot | Bitget | MIRAUSDT | orderbook_ask_bids | range=10 | 2026-12-13T14:14:00Z | 2026-12-14T15:13:00Z | 1500 | 0 | 0 | 0 | 0 |
| MIRANETWORK | 2 | spot | Gate | MIRA_USDT | price_ohlc | — | 2026-12-13T14:14:00Z | 2026-12-14T15:13:00Z | 1500 | 0 | 0 | 0 | 0 |
| MIRANETWORK | 2 | spot | Gate | MIRA_USDT | taker_buy_sell_usd | — | 2026-12-13T14:22:00Z | 2026-12-14T15:12:00Z | 252 | 8 | 0 | 0 | 0 |
| MIRANETWORK | 2 | spot | Gate | MIRA_USDT | orderbook_ask_bids | range=1 | 2026-12-13T14:14:00Z | 2026-12-14T15:13:00Z | 1500 | 0 | 0 | 0 | 0 |
| MIRANETWORK | 2 | spot | Gate | MIRA_USDT | orderbook_ask_bids | range=2 | 2026-12-13T14:14:00Z | 2026-12-14T15:13:00Z | 1500 | 0 | 0 | 0 | 0 |
| MIRANETWORK | 2 | spot | Gate | MIRA_USDT | orderbook_ask_bids | range=5 | 2026-12-13T14:14:00Z | 2026-12-14T15:13:00Z | 1500 | 0 | 0 | 0 | 0 |
| MIRANETWORK | 2 | spot | Gate | MIRA_USDT | orderbook_ask_bids | range=10 | 2026-12-13T14:14:00Z | 2026-12-14T15:13:00Z | 1500 | 0 | 0 | 0 | 0 |
| MIRANETWORK | 2 | spot | Kraken | MIRA/USD | price_ohlc | — | 2026-12-13T14:14:00Z | 2026-12-14T15:13:00Z | 1500 | 0 | 0 | 0 | 0 |
| MIRANETWORK | 2 | spot | Kraken | MIRA/USD | taker_buy_sell_usd | — | 2026-12-13T14:20:00Z | 2026-12-14T15:13:00Z | 153 | 6 | 0 | 0 | 0 |
| MIRANETWORK | 2 | spot | Kraken | MIRA/USD | orderbook_ask_bids | range=1 | 2026-12-13T14:14:00Z | 2026-12-14T15:13:00Z | 1500 | 0 | 0 | 0 | 0 |
| MIRANETWORK | 2 | spot | Kraken | MIRA/USD | orderbook_ask_bids | range=2 | 2026-12-13T14:14:00Z | 2026-12-14T15:13:00Z | 1500 | 0 | 0 | 0 | 0 |
| MIRANETWORK | 2 | spot | Kraken | MIRA/USD | orderbook_ask_bids | range=5 | 2026-12-13T14:14:00Z | 2026-12-14T15:13:00Z | 1500 | 0 | 0 | 0 | 0 |
| MIRANETWORK | 2 | spot | Kraken | MIRA/USD | orderbook_ask_bids | range=10 | 2026-12-13T14:14:00Z | 2026-12-14T15:13:00Z | 1500 | 0 | 0 | 0 | 0 |
| MIRANETWORK | 2 | spot | Upbit | MIRA-USDT | price_ohlc | — | — | — | 0 | no data | 2 | 0 | 0 |
| MIRANETWORK | 2 | spot | Upbit | MIRA-USDT | taker_buy_sell_usd | — | — | — | 0 | no data | 2 | 0 | 0 |
| MIRANETWORK | 2 | spot | Upbit | MIRA-USDT | orderbook_ask_bids | range=1 | — | — | 0 | no data | 2 | 0 | 0 |
| MIRANETWORK | 2 | spot | Upbit | MIRA-USDT | orderbook_ask_bids | range=2 | — | — | 0 | no data | 2 | 0 | 0 |
| MIRANETWORK | 2 | spot | Upbit | MIRA-USDT | orderbook_ask_bids | range=5 | — | — | 0 | no data | 2 | 0 | 0 |
| MIRANETWORK | 2 | spot | Upbit | MIRA-USDT | orderbook_ask_bids | range=10 | — | — | 0 | no data | 2 | 0 | 0 |
| MIRANETWORK | 2 | spot | Upbit | MIRA-KRW | price_ohlc | — | 2026-12-13T14:14:00Z | 2026-12-14T15:13:00Z | 1500 | 0 | 0 | 0 | 0 |
| MIRANETWORK | 2 | spot | Upbit | MIRA-KRW | taker_buy_sell_usd | — | 2026-12-13T14:28:00Z | 2026-12-14T15:13:00Z | 858 | 14 | 0 | 0 | 0 |
| MIRANETWORK | 2 | spot | Upbit | MIRA-KRW | orderbook_ask_bids | range=1 | 2026-12-13T14:14:00Z | 2026-12-14T15:13:00Z | 1500 | 0 | 0 | 0 | 0 |
| MIRANETWORK | 2 | spot | Upbit | MIRA-KRW | orderbook_ask_bids | range=2 | 2026-12-13T14:14:00Z | 2026-12-14T15:13:00Z | 1500 | 0 | 0 | 0 | 0 |
| MIRANETWORK | 2 | spot | Upbit | MIRA-KRW | orderbook_ask_bids | range=5 | 2026-12-13T14:14:00Z | 2026-12-14T15:13:00Z | 1500 | 0 | 0 | 0 | 0 |
| MIRANETWORK | 2 | spot | Upbit | MIRA-KRW | orderbook_ask_bids | range=10 | 2026-12-13T14:14:00Z | 2026-12-14T15:13:00Z | 1500 | 0 | 0 | 0 | 0 |
| OPENEDEN | 1 | futures | Aster | EDENUSDT | price_ohlc | — | 2026-12-13T22:12:00Z | 2026-12-14T23:11:00Z | 1500 | 0 | 0 | 0 | 0 |
| OPENEDEN | 1 | futures | Aster | EDENUSDT | open_interest_ohlc_usd | — | 2026-12-13T22:12:00Z | 2026-12-14T23:11:00Z | 1500 | 0 | 0 | 0 | 0 |
| OPENEDEN | 1 | futures | Aster | EDENUSDT | liquidation_usd | — | 2026-12-13T22:12:00Z | 2026-12-14T23:11:00Z | 1500 | 0 | 0 | 0 | 0 |
| OPENEDEN | 1 | futures | Aster | EDENUSDT | taker_buy_sell_usd | — | 2026-12-13T22:12:00Z | 2026-12-14T23:11:00Z | 1500 | 0 | 0 | 0 | 0 |
| OPENEDEN | 1 | futures | Aster | EDENUSDT | orderbook_ask_bids | range=1 | 2026-12-13T22:12:00Z | 2026-12-14T23:11:00Z | 1499 | 0 | 0 | 0 | 0 |
| OPENEDEN | 1 | futures | Aster | EDENUSDT | orderbook_ask_bids | range=2 | 2026-12-13T22:12:00Z | 2026-12-14T23:11:00Z | 1499 | 0 | 0 | 0 | 0 |
| OPENEDEN | 1 | futures | Aster | EDENUSDT | orderbook_ask_bids | range=5 | 2026-12-13T22:12:00Z | 2026-12-14T23:11:00Z | 1499 | 0 | 0 | 0 | 0 |
| OPENEDEN | 1 | futures | Aster | EDENUSDT | orderbook_ask_bids | range=10 | 2026-12-13T22:12:00Z | 2026-12-14T23:11:00Z | 1499 | 0 | 0 | 0 | 0 |
| OPENEDEN | 1 | futures | Binance | EDENUSDT | price_ohlc | — | 2026-12-13T22:12:00Z | 2026-12-14T23:11:00Z | 1500 | 0 | 0 | 0 | 0 |
| OPENEDEN | 1 | futures | Binance | EDENUSDT | open_interest_ohlc_usd | — | 2026-12-13T22:12:00Z | 2026-12-14T23:11:00Z | 1500 | 0 | 0 | 0 | 0 |
| OPENEDEN | 1 | futures | Binance | EDENUSDT | liquidation_usd | — | 2026-12-13T22:12:00Z | 2026-12-14T23:11:00Z | 1500 | 0 | 0 | 0 | 0 |
| OPENEDEN | 1 | futures | Binance | EDENUSDT | taker_buy_sell_usd | — | 2026-12-13T22:12:00Z | 2026-12-14T23:11:00Z | 1500 | 0 | 0 | 0 | 0 |
| OPENEDEN | 1 | futures | Binance | EDENUSDT | orderbook_ask_bids | range=1 | 2026-12-13T22:12:00Z | 2026-12-14T23:11:00Z | 1500 | 0 | 0 | 0 | 0 |
| OPENEDEN | 1 | futures | Binance | EDENUSDT | orderbook_ask_bids | range=2 | 2026-12-13T22:12:00Z | 2026-12-14T23:11:00Z | 1499 | 0 | 0 | 0 | 0 |
| OPENEDEN | 1 | futures | Binance | EDENUSDT | orderbook_ask_bids | range=5 | 2026-12-13T22:12:00Z | 2026-12-14T23:11:00Z | 1499 | 0 | 0 | 0 | 0 |
| OPENEDEN | 1 | futures | Binance | EDENUSDT | orderbook_ask_bids | range=10 | 2026-12-13T22:12:00Z | 2026-12-14T23:11:00Z | 1500 | 0 | 0 | 0 | 0 |
| OPENEDEN | 1 | futures | Bitunix | EDENUSDT | price_ohlc | — | 2026-12-13T22:12:00Z | 2026-12-14T23:11:00Z | 1500 | 0 | 0 | 0 | 0 |
| OPENEDEN | 1 | futures | Bitunix | EDENUSDT | open_interest_ohlc_usd | — | 2026-12-13T22:12:00Z | 2026-12-14T23:11:00Z | 1500 | 0 | 0 | 0 | 0 |
| OPENEDEN | 1 | futures | Bitunix | EDENUSDT | liquidation_usd | — | 2026-12-13T22:12:00Z | 2026-12-14T23:11:00Z | 1500 | 0 | 0 | 0 | 0 |
| OPENEDEN | 1 | futures | Bitunix | EDENUSDT | taker_buy_sell_usd | — | 2026-12-13T22:12:00Z | 2026-12-14T23:11:00Z | 1500 | 0 | 0 | 0 | 0 |
| OPENEDEN | 1 | futures | Bitunix | EDENUSDT | orderbook_ask_bids | range=1 | 2026-12-13T22:12:00Z | 2026-12-14T23:11:00Z | 1499 | 0 | 0 | 0 | 0 |
| OPENEDEN | 1 | futures | Bitunix | EDENUSDT | orderbook_ask_bids | range=2 | 2026-12-13T22:12:00Z | 2026-12-14T23:11:00Z | 1499 | 0 | 0 | 0 | 0 |
| OPENEDEN | 1 | futures | Bitunix | EDENUSDT | orderbook_ask_bids | range=5 | 2026-12-13T22:12:00Z | 2026-12-14T23:11:00Z | 1499 | 0 | 0 | 0 | 0 |
| OPENEDEN | 1 | futures | Bitunix | EDENUSDT | orderbook_ask_bids | range=10 | 2026-12-13T22:12:00Z | 2026-12-14T23:11:00Z | 1499 | 0 | 0 | 0 | 0 |
| OPENEDEN | 1 | futures | Bybit | EDENUSDT | price_ohlc | — | 2026-12-13T22:12:00Z | 2026-12-14T23:11:00Z | 1500 | 0 | 0 | 0 | 0 |
| OPENEDEN | 1 | futures | Bybit | EDENUSDT | open_interest_ohlc_usd | — | 2026-12-13T22:12:00Z | 2026-12-14T23:11:00Z | 1500 | 0 | 0 | 0 | 0 |
| OPENEDEN | 1 | futures | Bybit | EDENUSDT | liquidation_usd | — | 2026-12-13T22:12:00Z | 2026-12-14T23:11:00Z | 1500 | 0 | 0 | 0 | 0 |
| OPENEDEN | 1 | futures | Bybit | EDENUSDT | taker_buy_sell_usd | — | 2026-12-13T22:12:00Z | 2026-12-14T23:11:00Z | 1500 | 0 | 0 | 0 | 0 |
| OPENEDEN | 1 | futures | Bybit | EDENUSDT | orderbook_ask_bids | range=1 | 2026-12-13T22:12:00Z | 2026-12-14T23:11:00Z | 1500 | 0 | 0 | 0 | 0 |
| OPENEDEN | 1 | futures | Bybit | EDENUSDT | orderbook_ask_bids | range=2 | 2026-12-13T22:12:00Z | 2026-12-14T23:11:00Z | 1499 | 0 | 0 | 0 | 0 |
| OPENEDEN | 1 | futures | Bybit | EDENUSDT | orderbook_ask_bids | range=5 | 2026-12-13T22:12:00Z | 2026-12-14T23:11:00Z | 1499 | 0 | 0 | 0 | 0 |
| OPENEDEN | 1 | futures | Bybit | EDENUSDT | orderbook_ask_bids | range=10 | 2026-12-13T22:12:00Z | 2026-12-14T23:11:00Z | 1499 | 0 | 0 | 0 | 0 |
| OPENEDEN | 1 | futures | Gate | EDEN_USDT | price_ohlc | — | 2026-12-13T22:12:00Z | 2026-12-14T23:11:00Z | 1500 | 0 | 0 | 0 | 0 |
| OPENEDEN | 1 | futures | Gate | EDEN_USDT | open_interest_ohlc_usd | — | 2026-12-13T22:12:00Z | 2026-12-14T23:11:00Z | 1500 | 0 | 0 | 0 | 0 |
| OPENEDEN | 1 | futures | Gate | EDEN_USDT | liquidation_usd | — | 2026-12-13T22:12:00Z | 2026-12-14T23:11:00Z | 1500 | 0 | 0 | 0 | 0 |
| OPENEDEN | 1 | futures | Gate | EDEN_USDT | taker_buy_sell_usd | — | 2026-12-13T22:12:00Z | 2026-12-14T23:11:00Z | 1500 | 0 | 0 | 0 | 0 |
| OPENEDEN | 1 | futures | Gate | EDEN_USDT | orderbook_ask_bids | range=1 | 2026-12-13T22:12:00Z | 2026-12-14T23:11:00Z | 1499 | 0 | 0 | 0 | 0 |
| OPENEDEN | 1 | futures | Gate | EDEN_USDT | orderbook_ask_bids | range=2 | 2026-12-13T22:12:00Z | 2026-12-14T23:11:00Z | 1499 | 0 | 0 | 0 | 0 |
| OPENEDEN | 1 | futures | Gate | EDEN_USDT | orderbook_ask_bids | range=5 | 2026-12-13T22:12:00Z | 2026-12-14T23:11:00Z | 1499 | 0 | 0 | 0 | 0 |
| OPENEDEN | 1 | futures | Gate | EDEN_USDT | orderbook_ask_bids | range=10 | 2026-12-13T22:12:00Z | 2026-12-14T23:11:00Z | 1499 | 0 | 0 | 0 | 0 |
| OPENEDEN | 1 | futures | Hotcoin | EDENUSDT | price_ohlc | — | 2026-12-13T22:12:00Z | 2026-12-14T23:11:00Z | 1500 | 0 | 0 | 0 | 0 |
| OPENEDEN | 1 | futures | Hotcoin | EDENUSDT | open_interest_ohlc_usd | — | 2026-12-13T22:12:00Z | 2026-12-14T23:11:00Z | 1500 | 0 | 0 | 0 | 0 |
| OPENEDEN | 1 | futures | Hotcoin | EDENUSDT | liquidation_usd | — | 2026-12-13T22:12:00Z | 2026-12-14T23:11:00Z | 1500 | 0 | 0 | 0 | 0 |
| OPENEDEN | 1 | futures | Hotcoin | EDENUSDT | taker_buy_sell_usd | — | 2026-12-13T22:12:00Z | 2026-12-14T23:11:00Z | 1500 | 0 | 0 | 0 | 0 |
| OPENEDEN | 1 | futures | Hotcoin | EDENUSDT | orderbook_ask_bids | range=1 | — | — | 0 | no data | 2 | 0 | 1 |
| OPENEDEN | 1 | futures | Hotcoin | EDENUSDT | orderbook_ask_bids | range=2 | — | — | 0 | no data | 2 | 0 | 0 |
| OPENEDEN | 1 | futures | Hotcoin | EDENUSDT | orderbook_ask_bids | range=5 | — | — | 0 | no data | 2 | 0 | 0 |
| OPENEDEN | 1 | futures | Hotcoin | EDENUSDT | orderbook_ask_bids | range=10 | — | — | 0 | no data | 2 | 0 | 0 |
| OPENEDEN | 1 | futures | KuCoin | EDENUSDTM | price_ohlc | — | 2026-12-13T22:12:00Z | 2026-12-14T23:11:00Z | 1500 | 0 | 0 | 0 | 0 |
| OPENEDEN | 1 | futures | KuCoin | EDENUSDTM | open_interest_ohlc_usd | — | 2026-12-13T22:12:00Z | 2026-12-14T23:11:00Z | 1500 | 0 | 0 | 0 | 0 |
| OPENEDEN | 1 | futures | KuCoin | EDENUSDTM | liquidation_usd | — | 2026-12-13T22:12:00Z | 2026-12-14T23:11:00Z | 1500 | 0 | 0 | 0 | 0 |
| OPENEDEN | 1 | futures | KuCoin | EDENUSDTM | taker_buy_sell_usd | — | 2026-12-13T22:12:00Z | 2026-12-14T23:11:00Z | 1500 | 0 | 0 | 0 | 0 |
| OPENEDEN | 1 | futures | KuCoin | EDENUSDTM | orderbook_ask_bids | range=1 | 2026-12-13T22:12:00Z | 2026-12-14T23:11:00Z | 1500 | 0 | 0 | 0 | 0 |
| OPENEDEN | 1 | futures | KuCoin | EDENUSDTM | orderbook_ask_bids | range=2 | 2026-12-13T22:12:00Z | 2026-12-14T23:11:00Z | 1499 | 0 | 0 | 0 | 0 |
| OPENEDEN | 1 | futures | KuCoin | EDENUSDTM | orderbook_ask_bids | range=5 | 2026-12-13T22:12:00Z | 2026-12-14T23:11:00Z | 1499 | 0 | 0 | 0 | 0 |
| OPENEDEN | 1 | futures | KuCoin | EDENUSDTM | orderbook_ask_bids | range=10 | 2026-12-13T22:12:00Z | 2026-12-14T23:11:00Z | 1499 | 0 | 0 | 0 | 0 |
| OPENEDEN | 1 | futures | LBank | EDENUSDT | price_ohlc | — | 2026-12-13T22:12:00Z | 2026-12-14T23:11:00Z | 1500 | 0 | 0 | 0 | 0 |
| OPENEDEN | 1 | futures | LBank | EDENUSDT | open_interest_ohlc_usd | — | 2026-12-13T22:12:00Z | 2026-12-14T23:11:00Z | 1500 | 0 | 0 | 0 | 0 |
| OPENEDEN | 1 | futures | LBank | EDENUSDT | liquidation_usd | — | 2026-12-13T22:12:00Z | 2026-12-14T23:11:00Z | 1500 | 0 | 0 | 0 | 0 |
| OPENEDEN | 1 | futures | LBank | EDENUSDT | taker_buy_sell_usd | — | 2026-12-13T22:12:00Z | 2026-12-14T23:11:00Z | 1500 | 0 | 0 | 0 | 0 |
| OPENEDEN | 1 | futures | LBank | EDENUSDT | orderbook_ask_bids | range=1 | 2026-12-13T22:12:00Z | 2026-12-14T23:11:00Z | 1499 | 0 | 0 | 0 | 0 |
| OPENEDEN | 1 | futures | LBank | EDENUSDT | orderbook_ask_bids | range=2 | 2026-12-13T22:12:00Z | 2026-12-14T23:11:00Z | 1499 | 0 | 0 | 0 | 0 |
| OPENEDEN | 1 | futures | LBank | EDENUSDT | orderbook_ask_bids | range=5 | 2026-12-13T22:12:00Z | 2026-12-14T23:11:00Z | 1499 | 0 | 0 | 0 | 0 |
| OPENEDEN | 1 | futures | LBank | EDENUSDT | orderbook_ask_bids | range=10 | 2026-12-13T22:12:00Z | 2026-12-14T23:11:00Z | 1499 | 0 | 0 | 0 | 0 |
| OPENEDEN | 1 | futures | MEXC | EDEN_USDT | price_ohlc | — | 2026-12-13T22:12:00Z | 2026-12-14T23:11:00Z | 1500 | 0 | 0 | 0 | 0 |
| OPENEDEN | 1 | futures | MEXC | EDEN_USDT | open_interest_ohlc_usd | — | 2026-12-13T22:12:00Z | 2026-12-14T23:11:00Z | 1500 | 0 | 0 | 0 | 0 |
| OPENEDEN | 1 | futures | MEXC | EDEN_USDT | liquidation_usd | — | 2026-12-13T22:12:00Z | 2026-12-14T23:11:00Z | 1500 | 0 | 0 | 0 | 0 |
| OPENEDEN | 1 | futures | MEXC | EDEN_USDT | taker_buy_sell_usd | — | 2026-12-13T22:12:00Z | 2026-12-14T23:11:00Z | 1500 | 0 | 0 | 0 | 0 |
| OPENEDEN | 1 | futures | MEXC | EDEN_USDT | orderbook_ask_bids | range=1 | 2026-12-13T22:12:00Z | 2026-12-14T23:11:00Z | 1499 | 0 | 0 | 0 | 0 |
| OPENEDEN | 1 | futures | MEXC | EDEN_USDT | orderbook_ask_bids | range=2 | 2026-12-13T22:12:00Z | 2026-12-14T23:11:00Z | 1499 | 0 | 0 | 0 | 0 |
| OPENEDEN | 1 | futures | MEXC | EDEN_USDT | orderbook_ask_bids | range=5 | 2026-12-13T22:12:00Z | 2026-12-14T23:11:00Z | 1499 | 0 | 0 | 0 | 0 |
| OPENEDEN | 1 | futures | MEXC | EDEN_USDT | orderbook_ask_bids | range=10 | 2026-12-13T22:12:00Z | 2026-12-14T23:11:00Z | 1499 | 0 | 0 | 0 | 0 |
| OPENEDEN | 1 | futures | OKX | EDEN-USDT-SWAP | price_ohlc | — | 2026-12-13T22:12:00Z | 2026-12-14T23:11:00Z | 1500 | 0 | 0 | 0 | 0 |
| OPENEDEN | 1 | futures | OKX | EDEN-USDT-SWAP | open_interest_ohlc_usd | — | 2026-12-13T22:12:00Z | 2026-12-14T23:11:00Z | 1500 | 0 | 0 | 0 | 0 |
| OPENEDEN | 1 | futures | OKX | EDEN-USDT-SWAP | liquidation_usd | — | 2026-12-13T22:12:00Z | 2026-12-14T23:11:00Z | 1500 | 0 | 0 | 0 | 0 |
| OPENEDEN | 1 | futures | OKX | EDEN-USDT-SWAP | taker_buy_sell_usd | — | 2026-12-13T22:12:00Z | 2026-12-14T23:11:00Z | 1500 | 0 | 0 | 0 | 0 |
| OPENEDEN | 1 | futures | OKX | EDEN-USDT-SWAP | orderbook_ask_bids | range=1 | 2026-12-13T22:12:00Z | 2026-12-14T23:11:00Z | 1500 | 0 | 0 | 0 | 0 |
| OPENEDEN | 1 | futures | OKX | EDEN-USDT-SWAP | orderbook_ask_bids | range=2 | 2026-12-13T22:12:00Z | 2026-12-14T23:11:00Z | 1499 | 0 | 0 | 0 | 0 |
| OPENEDEN | 1 | futures | OKX | EDEN-USDT-SWAP | orderbook_ask_bids | range=5 | 2026-12-13T22:12:00Z | 2026-12-14T23:11:00Z | 1499 | 0 | 0 | 0 | 0 |
| OPENEDEN | 1 | futures | OKX | EDEN-USDT-SWAP | orderbook_ask_bids | range=10 | 2026-12-13T22:12:00Z | 2026-12-14T23:11:00Z | 1499 | 0 | 0 | 0 | 0 |
| OPENEDEN | 1 | futures | WhiteBIT | EDEN_PERP | price_ohlc | — | 2026-12-13T22:12:00Z | 2026-12-14T23:11:00Z | 1500 | 0 | 0 | 0 | 0 |
| OPENEDEN | 1 | futures | WhiteBIT | EDEN_PERP | open_interest_ohlc_usd | — | 2026-12-13T22:12:00Z | 2026-12-14T23:11:00Z | 1500 | 0 | 0 | 0 | 0 |
| OPENEDEN | 1 | futures | WhiteBIT | EDEN_PERP | liquidation_usd | — | 2026-12-13T22:12:00Z | 2026-12-14T23:11:00Z | 1500 | 0 | 0 | 0 | 0 |
| OPENEDEN | 1 | futures | WhiteBIT | EDEN_PERP | taker_buy_sell_usd | — | 2026-12-13T22:12:00Z | 2026-12-14T23:11:00Z | 1500 | 0 | 0 | 0 | 0 |
| OPENEDEN | 1 | futures | WhiteBIT | EDEN_PERP | orderbook_ask_bids | range=1 | 2026-12-13T22:12:00Z | 2026-12-14T23:11:00Z | 1487 | 0 | 0 | 0 | 0 |
| OPENEDEN | 1 | futures | WhiteBIT | EDEN_PERP | orderbook_ask_bids | range=2 | 2026-12-13T22:12:00Z | 2026-12-14T23:11:00Z | 1487 | 0 | 0 | 0 | 0 |
| OPENEDEN | 1 | futures | WhiteBIT | EDEN_PERP | orderbook_ask_bids | range=5 | 2026-12-13T22:12:00Z | 2026-12-14T23:11:00Z | 1487 | 0 | 0 | 0 | 0 |
| OPENEDEN | 1 | futures | WhiteBIT | EDEN_PERP | orderbook_ask_bids | range=10 | 2026-12-13T22:12:00Z | 2026-12-14T23:11:00Z | 1487 | 0 | 0 | 0 | 0 |
| OPENEDEN | 1 | spot | Binance | EDENUSDT | price_ohlc | — | 2026-12-13T22:12:00Z | 2026-12-14T23:11:00Z | 1500 | 0 | 0 | 0 | 0 |
| OPENEDEN | 1 | spot | Binance | EDENUSDT | taker_buy_sell_usd | — | 2026-12-13T22:12:00Z | 2026-12-14T23:11:00Z | 1500 | 0 | 0 | 0 | 0 |
| OPENEDEN | 1 | spot | Binance | EDENUSDT | orderbook_ask_bids | range=1 | 2026-12-13T22:12:00Z | 2026-12-14T23:11:00Z | 1500 | 0 | 0 | 0 | 0 |
| OPENEDEN | 1 | spot | Binance | EDENUSDT | orderbook_ask_bids | range=2 | 2026-12-13T22:12:00Z | 2026-12-14T23:11:00Z | 1500 | 0 | 0 | 0 | 0 |
| OPENEDEN | 1 | spot | Binance | EDENUSDT | orderbook_ask_bids | range=5 | 2026-12-13T22:12:00Z | 2026-12-14T23:11:00Z | 1500 | 0 | 0 | 0 | 0 |
| OPENEDEN | 1 | spot | Binance | EDENUSDT | orderbook_ask_bids | range=10 | 2026-12-13T22:12:00Z | 2026-12-14T23:11:00Z | 1500 | 0 | 0 | 0 | 0 |
| OPENEDEN | 1 | spot | Bitget | EDENUSDT | price_ohlc | — | 2026-12-13T22:12:00Z | 2026-12-14T23:11:00Z | 1500 | 0 | 0 | 0 | 0 |
| OPENEDEN | 1 | spot | Bitget | EDENUSDT | taker_buy_sell_usd | — | 2026-12-13T22:12:00Z | 2026-12-14T23:11:00Z | 1361 | 0 | 0 | 0 | 0 |
| OPENEDEN | 1 | spot | Bitget | EDENUSDT | orderbook_ask_bids | range=1 | 2026-12-13T22:12:00Z | 2026-12-14T23:11:00Z | 1500 | 0 | 0 | 0 | 0 |
| OPENEDEN | 1 | spot | Bitget | EDENUSDT | orderbook_ask_bids | range=2 | 2026-12-13T22:12:00Z | 2026-12-14T23:11:00Z | 1500 | 0 | 0 | 0 | 0 |
| OPENEDEN | 1 | spot | Bitget | EDENUSDT | orderbook_ask_bids | range=5 | 2026-12-13T22:12:00Z | 2026-12-14T23:11:00Z | 1500 | 0 | 0 | 0 | 0 |
| OPENEDEN | 1 | spot | Bitget | EDENUSDT | orderbook_ask_bids | range=10 | 2026-12-13T22:12:00Z | 2026-12-14T23:11:00Z | 1500 | 0 | 0 | 0 | 0 |
| OPENEDEN | 1 | spot | Gate | EDEN_USDT | price_ohlc | — | 2026-12-13T22:12:00Z | 2026-12-14T23:11:00Z | 1500 | 0 | 0 | 0 | 0 |
| OPENEDEN | 1 | spot | Gate | EDEN_USDT | taker_buy_sell_usd | — | 2026-12-13T22:12:00Z | 2026-12-14T23:11:00Z | 1500 | 0 | 0 | 0 | 0 |
| OPENEDEN | 1 | spot | Gate | EDEN_USDT | orderbook_ask_bids | range=1 | 2026-12-13T22:12:00Z | 2026-12-14T23:11:00Z | 1500 | 0 | 0 | 0 | 0 |
| OPENEDEN | 1 | spot | Gate | EDEN_USDT | orderbook_ask_bids | range=2 | 2026-12-13T22:12:00Z | 2026-12-14T23:11:00Z | 1500 | 0 | 0 | 0 | 0 |
| OPENEDEN | 1 | spot | Gate | EDEN_USDT | orderbook_ask_bids | range=5 | 2026-12-13T22:12:00Z | 2026-12-14T23:11:00Z | 1500 | 0 | 0 | 0 | 0 |
| OPENEDEN | 1 | spot | Gate | EDEN_USDT | orderbook_ask_bids | range=10 | 2026-12-13T22:12:00Z | 2026-12-14T23:11:00Z | 1500 | 0 | 0 | 0 | 0 |
| OPENEDEN | 1 | spot | Upbit | EDEN-USDT | price_ohlc | — | — | — | 0 | no data | 2 | 0 | 0 |
| OPENEDEN | 1 | spot | Upbit | EDEN-USDT | taker_buy_sell_usd | — | — | — | 0 | no data | 2 | 0 | 0 |
| OPENEDEN | 1 | spot | Upbit | EDEN-USDT | orderbook_ask_bids | range=1 | — | — | 0 | no data | 2 | 0 | 0 |
| OPENEDEN | 1 | spot | Upbit | EDEN-USDT | orderbook_ask_bids | range=2 | — | — | 0 | no data | 2 | 0 | 0 |
| OPENEDEN | 1 | spot | Upbit | EDEN-USDT | orderbook_ask_bids | range=5 | — | — | 0 | no data | 2 | 0 | 0 |
| OPENEDEN | 1 | spot | Upbit | EDEN-USDT | orderbook_ask_bids | range=10 | — | — | 0 | no data | 2 | 0 | 0 |
| FRAX | 1 | futures | Aster | FRAXUSDT | price_ohlc | — | 2026-12-14T07:01:00Z | 2026-12-15T08:00:00Z | 1206 | 0 | 0 | 0 | 0 |
| FRAX | 1 | futures | Aster | FRAXUSDT | open_interest_ohlc_usd | — | 2026-12-14T07:01:00Z | 2026-12-15T08:00:00Z | 1500 | 0 | 0 | 0 | 0 |
| FRAX | 1 | futures | Aster | FRAXUSDT | liquidation_usd | — | 2026-12-14T07:01:00Z | 2026-12-15T08:00:00Z | 1500 | 0 | 0 | 0 | 0 |
| FRAX | 1 | futures | Aster | FRAXUSDT | taker_buy_sell_usd | — | 2026-12-14T07:01:00Z | 2026-12-15T08:00:00Z | 1500 | 0 | 0 | 0 | 0 |
| FRAX | 1 | futures | Aster | FRAXUSDT | orderbook_ask_bids | range=1 | 2026-12-14T07:03:00Z | 2026-12-15T08:00:00Z | 1498 | 2 | 0 | 0 | 0 |
| FRAX | 1 | futures | Aster | FRAXUSDT | orderbook_ask_bids | range=2 | 2026-12-14T07:03:00Z | 2026-12-15T08:00:00Z | 1498 | 2 | 0 | 0 | 0 |
| FRAX | 1 | futures | Aster | FRAXUSDT | orderbook_ask_bids | range=5 | 2026-12-14T07:03:00Z | 2026-12-15T08:00:00Z | 1498 | 2 | 0 | 0 | 0 |
| FRAX | 1 | futures | Aster | FRAXUSDT | orderbook_ask_bids | range=10 | 2026-12-14T07:03:00Z | 2026-12-15T08:00:00Z | 1498 | 2 | 0 | 0 | 0 |
| FRAX | 1 | futures | Binance | FRAXUSDT | price_ohlc | — | 2026-12-14T07:01:00Z | 2026-12-15T08:00:00Z | 1500 | 0 | 0 | 0 | 0 |
| FRAX | 1 | futures | Binance | FRAXUSDT | open_interest_ohlc_usd | — | 2026-12-14T07:01:00Z | 2026-12-15T08:00:00Z | 1500 | 0 | 0 | 0 | 0 |
| FRAX | 1 | futures | Binance | FRAXUSDT | liquidation_usd | — | 2026-12-14T07:01:00Z | 2026-12-15T08:00:00Z | 1500 | 0 | 0 | 0 | 0 |
| FRAX | 1 | futures | Binance | FRAXUSDT | taker_buy_sell_usd | — | 2026-12-14T07:01:00Z | 2026-12-15T08:00:00Z | 1500 | 0 | 0 | 0 | 0 |
| FRAX | 1 | futures | Binance | FRAXUSDT | orderbook_ask_bids | range=1 | 2026-12-14T07:01:00Z | 2026-12-15T08:00:00Z | 1500 | 0 | 0 | 0 | 0 |
| FRAX | 1 | futures | Binance | FRAXUSDT | orderbook_ask_bids | range=2 | 2026-12-14T07:03:00Z | 2026-12-15T08:00:00Z | 1498 | 2 | 0 | 0 | 0 |
| FRAX | 1 | futures | Binance | FRAXUSDT | orderbook_ask_bids | range=5 | 2026-12-14T07:03:00Z | 2026-12-15T08:00:00Z | 1498 | 2 | 0 | 0 | 0 |
| FRAX | 1 | futures | Binance | FRAXUSDT | orderbook_ask_bids | range=10 | 2026-12-14T07:01:00Z | 2026-12-15T08:00:00Z | 1500 | 0 | 0 | 0 | 0 |
| FRAX | 1 | futures | BingX | FRAX-USDT | price_ohlc | — | 2026-12-14T07:01:00Z | 2026-12-15T08:00:00Z | 1500 | 0 | 0 | 0 | 0 |
| FRAX | 1 | futures | BingX | FRAX-USDT | open_interest_ohlc_usd | — | 2026-12-14T07:01:00Z | 2026-12-15T08:00:00Z | 1500 | 0 | 0 | 0 | 0 |
| FRAX | 1 | futures | BingX | FRAX-USDT | liquidation_usd | — | 2026-12-14T07:01:00Z | 2026-12-15T08:00:00Z | 1500 | 0 | 0 | 0 | 0 |
| FRAX | 1 | futures | BingX | FRAX-USDT | taker_buy_sell_usd | — | 2026-12-14T07:01:00Z | 2026-12-15T08:00:00Z | 1500 | 0 | 0 | 0 | 0 |
| FRAX | 1 | futures | BingX | FRAX-USDT | orderbook_ask_bids | range=1 | 2026-12-14T07:03:00Z | 2026-12-15T08:00:00Z | 1498 | 2 | 0 | 0 | 0 |
| FRAX | 1 | futures | BingX | FRAX-USDT | orderbook_ask_bids | range=2 | 2026-12-14T07:03:00Z | 2026-12-15T08:00:00Z | 1498 | 2 | 0 | 0 | 0 |
| FRAX | 1 | futures | BingX | FRAX-USDT | orderbook_ask_bids | range=5 | 2026-12-14T07:03:00Z | 2026-12-15T08:00:00Z | 1498 | 2 | 0 | 0 | 0 |
| FRAX | 1 | futures | BingX | FRAX-USDT | orderbook_ask_bids | range=10 | 2026-12-14T07:03:00Z | 2026-12-15T08:00:00Z | 1498 | 2 | 0 | 0 | 0 |
| FRAX | 1 | futures | Bitget | FRAXUSDT_UMCBL | price_ohlc | — | 2026-12-14T07:03:00Z | 2026-12-15T08:00:00Z | 1498 | 2 | 0 | 0 | 0 |
| FRAX | 1 | futures | Bitget | FRAXUSDT_UMCBL | open_interest_ohlc_usd | — | 2026-12-14T07:01:00Z | 2026-12-15T08:00:00Z | 1500 | 0 | 0 | 0 | 0 |
| FRAX | 1 | futures | Bitget | FRAXUSDT_UMCBL | liquidation_usd | — | 2026-12-14T07:01:00Z | 2026-12-15T08:00:00Z | 1500 | 0 | 0 | 0 | 0 |
| FRAX | 1 | futures | Bitget | FRAXUSDT_UMCBL | taker_buy_sell_usd | — | 2026-12-14T07:01:00Z | 2026-12-15T08:00:00Z | 1500 | 0 | 0 | 0 | 0 |
| FRAX | 1 | futures | Bitget | FRAXUSDT_UMCBL | orderbook_ask_bids | range=1 | 2026-12-14T07:03:00Z | 2026-12-15T08:00:00Z | 1498 | 2 | 0 | 0 | 0 |
| FRAX | 1 | futures | Bitget | FRAXUSDT_UMCBL | orderbook_ask_bids | range=2 | 2026-12-14T07:03:00Z | 2026-12-15T08:00:00Z | 1498 | 2 | 0 | 0 | 0 |
| FRAX | 1 | futures | Bitget | FRAXUSDT_UMCBL | orderbook_ask_bids | range=5 | 2026-12-14T07:03:00Z | 2026-12-15T08:00:00Z | 1498 | 2 | 0 | 0 | 0 |
| FRAX | 1 | futures | Bitget | FRAXUSDT_UMCBL | orderbook_ask_bids | range=10 | 2026-12-14T07:03:00Z | 2026-12-15T08:00:00Z | 1498 | 2 | 0 | 0 | 0 |
| FRAX | 1 | futures | Bitunix | FRAXUSDT | price_ohlc | — | 2026-12-14T07:01:00Z | 2026-12-15T08:00:00Z | 1500 | 0 | 0 | 0 | 0 |
| FRAX | 1 | futures | Bitunix | FRAXUSDT | open_interest_ohlc_usd | — | 2026-12-14T07:01:00Z | 2026-12-15T08:00:00Z | 1500 | 0 | 0 | 0 | 0 |
| FRAX | 1 | futures | Bitunix | FRAXUSDT | liquidation_usd | — | 2026-12-14T07:01:00Z | 2026-12-15T08:00:00Z | 1500 | 0 | 0 | 0 | 0 |
| FRAX | 1 | futures | Bitunix | FRAXUSDT | taker_buy_sell_usd | — | 2026-12-14T07:01:00Z | 2026-12-15T08:00:00Z | 1500 | 0 | 0 | 0 | 0 |
| FRAX | 1 | futures | Bitunix | FRAXUSDT | orderbook_ask_bids | range=1 | 2026-12-14T07:03:00Z | 2026-12-15T08:00:00Z | 1498 | 2 | 0 | 0 | 0 |
| FRAX | 1 | futures | Bitunix | FRAXUSDT | orderbook_ask_bids | range=2 | 2026-12-14T07:03:00Z | 2026-12-15T08:00:00Z | 1498 | 2 | 0 | 0 | 0 |
| FRAX | 1 | futures | Bitunix | FRAXUSDT | orderbook_ask_bids | range=5 | 2026-12-14T07:03:00Z | 2026-12-15T08:00:00Z | 1498 | 2 | 0 | 0 | 0 |
| FRAX | 1 | futures | Bitunix | FRAXUSDT | orderbook_ask_bids | range=10 | 2026-12-14T07:03:00Z | 2026-12-15T08:00:00Z | 1498 | 2 | 0 | 0 | 0 |
| FRAX | 1 | futures | Crypto.com | FRAXUSD-PERP | price_ohlc | — | — | — | 0 | no data | 2 | 0 | 0 |
| FRAX | 1 | futures | Crypto.com | FRAXUSD-PERP | open_interest_ohlc_usd | — | 2026-12-14T07:01:00Z | 2026-12-15T08:00:00Z | 1500 | 0 | 0 | 0 | 0 |
| FRAX | 1 | futures | Crypto.com | FRAXUSD-PERP | liquidation_usd | — | 2026-12-14T07:01:00Z | 2026-12-15T08:00:00Z | 1500 | 0 | 0 | 0 | 0 |
| FRAX | 1 | futures | Crypto.com | FRAXUSD-PERP | taker_buy_sell_usd | — | 2026-12-14T07:01:00Z | 2026-12-15T08:00:00Z | 1500 | 0 | 0 | 0 | 0 |
| FRAX | 1 | futures | Crypto.com | FRAXUSD-PERP | orderbook_ask_bids | range=1 | — | — | 0 | no data | 2 | 0 | 0 |
| FRAX | 1 | futures | Crypto.com | FRAXUSD-PERP | orderbook_ask_bids | range=2 | — | — | 0 | no data | 2 | 0 | 0 |
| FRAX | 1 | futures | Crypto.com | FRAXUSD-PERP | orderbook_ask_bids | range=5 | — | — | 0 | no data | 2 | 0 | 0 |
| FRAX | 1 | futures | Crypto.com | FRAXUSD-PERP | orderbook_ask_bids | range=10 | — | — | 0 | no data | 2 | 0 | 0 |
| FRAX | 1 | futures | Gate | FRAX_USDT | price_ohlc | — | 2026-12-14T07:01:00Z | 2026-12-15T08:00:00Z | 1500 | 0 | 0 | 0 | 0 |
| FRAX | 1 | futures | Gate | FRAX_USDT | open_interest_ohlc_usd | — | 2026-12-14T07:01:00Z | 2026-12-15T08:00:00Z | 1500 | 0 | 0 | 0 | 0 |
| FRAX | 1 | futures | Gate | FRAX_USDT | liquidation_usd | — | 2026-12-14T07:01:00Z | 2026-12-15T08:00:00Z | 1500 | 0 | 0 | 0 | 0 |
| FRAX | 1 | futures | Gate | FRAX_USDT | taker_buy_sell_usd | — | 2026-12-14T07:01:00Z | 2026-12-15T08:00:00Z | 1500 | 0 | 0 | 0 | 0 |
| FRAX | 1 | futures | Gate | FRAX_USDT | orderbook_ask_bids | range=1 | 2026-12-14T07:07:00Z | 2026-12-15T08:00:00Z | 1494 | 6 | 0 | 0 | 0 |
| FRAX | 1 | futures | Gate | FRAX_USDT | orderbook_ask_bids | range=2 | 2026-12-14T07:07:00Z | 2026-12-15T08:00:00Z | 1494 | 6 | 0 | 0 | 0 |
| FRAX | 1 | futures | Gate | FRAX_USDT | orderbook_ask_bids | range=5 | 2026-12-14T07:07:00Z | 2026-12-15T08:00:00Z | 1494 | 6 | 0 | 0 | 0 |
| FRAX | 1 | futures | Gate | FRAX_USDT | orderbook_ask_bids | range=10 | 2026-12-14T07:07:00Z | 2026-12-15T08:00:00Z | 1494 | 6 | 0 | 0 | 0 |
| FRAX | 1 | futures | Hotcoin | FRAXUSDT | price_ohlc | — | — | — | 0 | no data | 2 | 0 | 0 |
| FRAX | 1 | futures | Hotcoin | FRAXUSDT | open_interest_ohlc_usd | — | — | — | 0 | no data | 2 | 0 | 0 |
| FRAX | 1 | futures | Hotcoin | FRAXUSDT | liquidation_usd | — | — | — | 0 | no data | 2 | 0 | 0 |
| FRAX | 1 | futures | Hotcoin | FRAXUSDT | taker_buy_sell_usd | — | — | — | 0 | no data | 2 | 0 | 0 |
| FRAX | 1 | futures | Hotcoin | FRAXUSDT | orderbook_ask_bids | range=1 | — | — | 0 | no data | 2 | 0 | 0 |
| FRAX | 1 | futures | Hotcoin | FRAXUSDT | orderbook_ask_bids | range=2 | — | — | 0 | no data | 2 | 0 | 0 |
| FRAX | 1 | futures | Hotcoin | FRAXUSDT | orderbook_ask_bids | range=5 | — | — | 0 | no data | 2 | 0 | 0 |
| FRAX | 1 | futures | Hotcoin | FRAXUSDT | orderbook_ask_bids | range=10 | — | — | 0 | no data | 2 | 0 | 0 |
| FRAX | 1 | futures | KuCoin | FRAXUSDTM | price_ohlc | — | 2026-12-14T07:54:00Z | 2026-12-15T08:00:00Z | 1447 | 53 | 0 | 0 | 0 |
| FRAX | 1 | futures | KuCoin | FRAXUSDTM | open_interest_ohlc_usd | — | 2026-12-14T07:01:00Z | 2026-12-15T08:00:00Z | 1500 | 0 | 0 | 0 | 0 |
| FRAX | 1 | futures | KuCoin | FRAXUSDTM | liquidation_usd | — | 2026-12-14T07:01:00Z | 2026-12-15T08:00:00Z | 1500 | 0 | 0 | 0 | 0 |
| FRAX | 1 | futures | KuCoin | FRAXUSDTM | taker_buy_sell_usd | — | 2026-12-14T07:01:00Z | 2026-12-15T08:00:00Z | 1500 | 0 | 0 | 0 | 0 |
| FRAX | 1 | futures | KuCoin | FRAXUSDTM | orderbook_ask_bids | range=1 | 2026-12-14T07:01:00Z | 2026-12-15T08:00:00Z | 1500 | 0 | 0 | 0 | 0 |
| FRAX | 1 | futures | KuCoin | FRAXUSDTM | orderbook_ask_bids | range=2 | 2026-12-14T09:05:00Z | 2026-12-15T08:00:00Z | 1376 | 124 | 0 | 0 | 0 |
| FRAX | 1 | futures | KuCoin | FRAXUSDTM | orderbook_ask_bids | range=5 | 2026-12-14T09:05:00Z | 2026-12-15T08:00:00Z | 1376 | 124 | 0 | 0 | 0 |
| FRAX | 1 | futures | KuCoin | FRAXUSDTM | orderbook_ask_bids | range=10 | 2026-12-14T09:05:00Z | 2026-12-15T08:00:00Z | 1376 | 124 | 0 | 0 | 0 |
| FRAX | 1 | futures | LBank | FRAXUSDT | price_ohlc | — | — | — | 0 | no data | 2 | 0 | 0 |
| FRAX | 1 | futures | LBank | FRAXUSDT | open_interest_ohlc_usd | — | — | — | 0 | no data | 2 | 0 | 0 |
| FRAX | 1 | futures | LBank | FRAXUSDT | liquidation_usd | — | 2026-12-14T07:01:00Z | 2026-12-15T08:00:00Z | 1500 | 0 | 0 | 0 | 0 |
| FRAX | 1 | futures | LBank | FRAXUSDT | taker_buy_sell_usd | — | 2026-12-14T07:01:00Z | 2026-12-15T08:00:00Z | 1500 | 0 | 0 | 0 | 0 |
| FRAX | 1 | futures | LBank | FRAXUSDT | orderbook_ask_bids | range=1 | 2026-12-14T07:03:00Z | 2026-12-15T08:00:00Z | 1498 | 2 | 0 | 0 | 0 |
| FRAX | 1 | futures | LBank | FRAXUSDT | orderbook_ask_bids | range=2 | 2026-12-14T07:03:00Z | 2026-12-15T08:00:00Z | 1498 | 2 | 0 | 0 | 0 |
| FRAX | 1 | futures | LBank | FRAXUSDT | orderbook_ask_bids | range=5 | 2026-12-14T07:03:00Z | 2026-12-15T08:00:00Z | 1498 | 2 | 0 | 0 | 0 |
| FRAX | 1 | futures | LBank | FRAXUSDT | orderbook_ask_bids | range=10 | 2026-12-14T07:03:00Z | 2026-12-15T08:00:00Z | 1498 | 2 | 0 | 0 | 2 |
| FRAX | 1 | futures | MEXC | FRAX_USDT | price_ohlc | — | 2026-12-14T07:01:00Z | 2026-12-15T08:00:00Z | 1500 | 0 | 0 | 0 | 0 |
| FRAX | 1 | futures | MEXC | FRAX_USDT | open_interest_ohlc_usd | — | 2026-12-14T07:01:00Z | 2026-12-15T08:00:00Z | 1500 | 0 | 0 | 0 | 0 |
| FRAX | 1 | futures | MEXC | FRAX_USDT | liquidation_usd | — | 2026-12-14T07:01:00Z | 2026-12-15T08:00:00Z | 1500 | 0 | 0 | 0 | 1 |
| FRAX | 1 | futures | MEXC | FRAX_USDT | taker_buy_sell_usd | — | 2026-12-14T07:01:00Z | 2026-12-15T08:00:00Z | 1500 | 0 | 0 | 0 | 0 |
| FRAX | 1 | futures | MEXC | FRAX_USDT | orderbook_ask_bids | range=1 | 2026-12-14T07:03:00Z | 2026-12-15T08:00:00Z | 1498 | 2 | 0 | 0 | 1 |
| FRAX | 1 | futures | MEXC | FRAX_USDT | orderbook_ask_bids | range=2 | 2026-12-14T07:03:00Z | 2026-12-15T08:00:00Z | 1498 | 2 | 0 | 0 | 0 |
| FRAX | 1 | futures | MEXC | FRAX_USDT | orderbook_ask_bids | range=5 | 2026-12-14T07:03:00Z | 2026-12-15T08:00:00Z | 1498 | 2 | 0 | 0 | 0 |
| FRAX | 1 | futures | MEXC | FRAX_USDT | orderbook_ask_bids | range=10 | 2026-12-14T07:03:00Z | 2026-12-15T08:00:00Z | 1498 | 2 | 0 | 0 | 1 |
| FRAX | 1 | spot | Binance | FRAXUSDT | price_ohlc | — | 2026-12-14T07:01:00Z | 2026-12-15T08:00:00Z | 1500 | 0 | 0 | 0 | 0 |
| FRAX | 1 | spot | Binance | FRAXUSDT | taker_buy_sell_usd | — | 2026-12-14T07:01:00Z | 2026-12-15T08:00:00Z | 360 | 0 | 0 | 0 | 0 |
| FRAX | 1 | spot | Binance | FRAXUSDT | orderbook_ask_bids | range=1 | 2026-12-14T07:01:00Z | 2026-12-15T08:00:00Z | 1500 | 0 | 0 | 0 | 0 |
| FRAX | 1 | spot | Binance | FRAXUSDT | orderbook_ask_bids | range=2 | 2026-12-14T07:02:00Z | 2026-12-15T08:00:00Z | 1499 | 1 | 0 | 0 | 0 |
| FRAX | 1 | spot | Binance | FRAXUSDT | orderbook_ask_bids | range=5 | 2026-12-14T07:02:00Z | 2026-12-15T08:00:00Z | 1499 | 1 | 0 | 0 | 0 |
| FRAX | 1 | spot | Binance | FRAXUSDT | orderbook_ask_bids | range=10 | 2026-12-14T07:02:00Z | 2026-12-15T08:00:00Z | 1499 | 1 | 0 | 0 | 1 |
| FRAX | 1 | spot | Bybit | FRAXUSDT | price_ohlc | — | 2026-12-14T08:25:00Z | 2026-12-15T08:00:00Z | 1416 | 84 | 0 | 0 | 0 |
| FRAX | 1 | spot | Bybit | FRAXUSDT | taker_buy_sell_usd | — | 2026-12-14T08:25:00Z | 2026-12-15T05:57:00Z | 35 | 84 | 0 | 0 | 0 |
| FRAX | 1 | spot | Bybit | FRAXUSDT | orderbook_ask_bids | range=1 | 2026-12-14T07:01:00Z | 2026-12-15T08:00:00Z | 1500 | 0 | 0 | 0 | 1 |
| FRAX | 1 | spot | Bybit | FRAXUSDT | orderbook_ask_bids | range=2 | 2026-12-14T07:02:00Z | 2026-12-15T08:00:00Z | 1499 | 1 | 0 | 0 | 0 |
| FRAX | 1 | spot | Bybit | FRAXUSDT | orderbook_ask_bids | range=5 | 2026-12-14T07:02:00Z | 2026-12-15T08:00:00Z | 1499 | 1 | 0 | 0 | 0 |
| FRAX | 1 | spot | Bybit | FRAXUSDT | orderbook_ask_bids | range=10 | 2026-12-14T07:02:00Z | 2026-12-15T08:00:00Z | 1499 | 1 | 0 | 0 | 0 |
| FRAX | 1 | spot | Crypto.com | FRAX_USD | price_ohlc | — | — | — | 0 | no data | 2 | 0 | 0 |
| FRAX | 1 | spot | Crypto.com | FRAX_USD | taker_buy_sell_usd | — | — | — | 0 | no data | 2 | 0 | 0 |
| FRAX | 1 | spot | Crypto.com | FRAX_USD | orderbook_ask_bids | range=1 | 2026-12-14T07:02:00Z | 2026-12-15T08:00:00Z | 1499 | 1 | 0 | 0 | 0 |
| FRAX | 1 | spot | Crypto.com | FRAX_USD | orderbook_ask_bids | range=2 | 2026-12-14T07:02:00Z | 2026-12-15T08:00:00Z | 1499 | 1 | 0 | 0 | 0 |
| FRAX | 1 | spot | Crypto.com | FRAX_USD | orderbook_ask_bids | range=5 | 2026-12-14T07:02:00Z | 2026-12-15T08:00:00Z | 1499 | 1 | 0 | 0 | 0 |
| FRAX | 1 | spot | Crypto.com | FRAX_USD | orderbook_ask_bids | range=10 | 2026-12-14T07:02:00Z | 2026-12-15T08:00:00Z | 1499 | 1 | 0 | 0 | 0 |
| FRAX | 1 | spot | Gate | FRAX_USDT | price_ohlc | — | 2026-12-14T08:45:00Z | 2026-12-15T08:00:00Z | 1223 | 104 | 0 | 0 | 0 |
| FRAX | 1 | spot | Gate | FRAX_USDT | taker_buy_sell_usd | — | 2026-12-14T08:45:00Z | 2026-12-15T02:34:00Z | 15 | 104 | 0 | 0 | 0 |
| FRAX | 1 | spot | Gate | FRAX_USDT | orderbook_ask_bids | range=1 | 2026-12-14T07:02:00Z | 2026-12-15T08:00:00Z | 1499 | 1 | 0 | 0 | 0 |
| FRAX | 1 | spot | Gate | FRAX_USDT | orderbook_ask_bids | range=2 | 2026-12-14T07:02:00Z | 2026-12-15T08:00:00Z | 1499 | 1 | 0 | 0 | 0 |
| FRAX | 1 | spot | Gate | FRAX_USDT | orderbook_ask_bids | range=5 | 2026-12-14T07:02:00Z | 2026-12-15T08:00:00Z | 1499 | 1 | 0 | 0 | 0 |
| FRAX | 1 | spot | Gate | FRAX_USDT | orderbook_ask_bids | range=10 | 2026-12-14T07:02:00Z | 2026-12-15T08:00:00Z | 1499 | 1 | 0 | 0 | 0 |
| ARK | 1 | futures | Aster | ARKUSDT | price_ohlc | — | — | — | 0 | no data | 2 | 0 | 0 |
| ARK | 1 | futures | Aster | ARKUSDT | open_interest_ohlc_usd | — | — | — | 0 | no data | 2 | 0 | 0 |
| ARK | 1 | futures | Aster | ARKUSDT | liquidation_usd | — | 2026-12-15T13:40:00Z | 2026-12-15T14:53:00Z | 74 | 1426 | 1 | 0 | 0 |
| ARK | 1 | futures | Aster | ARKUSDT | taker_buy_sell_usd | — | 2026-12-15T13:40:00Z | 2026-12-15T14:53:00Z | 74 | 1426 | 1 | 0 | 0 |
| ARK | 1 | futures | Aster | ARKUSDT | orderbook_ask_bids | range=1 | — | — | 0 | no data | 2 | 0 | 0 |
| ARK | 1 | futures | Aster | ARKUSDT | orderbook_ask_bids | range=2 | — | — | 0 | no data | 2 | 0 | 0 |
| ARK | 1 | futures | Aster | ARKUSDT | orderbook_ask_bids | range=5 | — | — | 0 | no data | 2 | 0 | 0 |
| ARK | 1 | futures | Aster | ARKUSDT | orderbook_ask_bids | range=10 | — | — | 0 | no data | 2 | 0 | 0 |
| ARK | 1 | futures | Binance | ARKUSDT | price_ohlc | — | 2026-12-14T13:54:00Z | 2026-12-15T14:53:00Z | 1500 | 0 | 0 | 0 | 0 |
| ARK | 1 | futures | Binance | ARKUSDT | open_interest_ohlc_usd | — | 2026-12-14T13:54:00Z | 2026-12-15T14:53:00Z | 1500 | 0 | 0 | 0 | 0 |
| ARK | 1 | futures | Binance | ARKUSDT | liquidation_usd | — | 2026-12-14T13:54:00Z | 2026-12-15T14:53:00Z | 1500 | 0 | 0 | 0 | 0 |
| ARK | 1 | futures | Binance | ARKUSDT | taker_buy_sell_usd | — | 2026-12-14T13:54:00Z | 2026-12-15T14:53:00Z | 1500 | 0 | 0 | 0 | 0 |
| ARK | 1 | futures | Binance | ARKUSDT | orderbook_ask_bids | range=1 | 2026-12-14T13:54:00Z | 2026-12-15T14:53:00Z | 1500 | 0 | 0 | 0 | 0 |
| ARK | 1 | futures | Binance | ARKUSDT | orderbook_ask_bids | range=2 | 2026-12-14T13:54:00Z | 2026-12-15T14:53:00Z | 1500 | 0 | 0 | 0 | 0 |
| ARK | 1 | futures | Binance | ARKUSDT | orderbook_ask_bids | range=5 | 2026-12-14T13:54:00Z | 2026-12-15T14:53:00Z | 1500 | 0 | 0 | 0 | 0 |
| ARK | 1 | futures | Binance | ARKUSDT | orderbook_ask_bids | range=10 | 2026-12-14T13:54:00Z | 2026-12-15T14:53:00Z | 1500 | 0 | 0 | 0 | 0 |
| ARK | 1 | futures | BingX | ARK-USDT | price_ohlc | — | 2026-12-14T13:54:00Z | 2026-12-15T14:53:00Z | 1500 | 0 | 0 | 0 | 0 |
| ARK | 1 | futures | BingX | ARK-USDT | open_interest_ohlc_usd | — | 2026-12-14T13:54:00Z | 2026-12-15T14:53:00Z | 1500 | 0 | 0 | 0 | 0 |
| ARK | 1 | futures | BingX | ARK-USDT | liquidation_usd | — | 2026-12-14T13:54:00Z | 2026-12-15T14:53:00Z | 1500 | 0 | 0 | 0 | 0 |
| ARK | 1 | futures | BingX | ARK-USDT | taker_buy_sell_usd | — | 2026-12-14T13:54:00Z | 2026-12-15T14:53:00Z | 1500 | 0 | 0 | 0 | 0 |
| ARK | 1 | futures | BingX | ARK-USDT | orderbook_ask_bids | range=1 | 2026-12-14T13:54:00Z | 2026-12-15T14:53:00Z | 1500 | 0 | 0 | 0 | 0 |
| ARK | 1 | futures | BingX | ARK-USDT | orderbook_ask_bids | range=2 | 2026-12-14T13:54:00Z | 2026-12-15T14:53:00Z | 1500 | 0 | 0 | 0 | 0 |
| ARK | 1 | futures | BingX | ARK-USDT | orderbook_ask_bids | range=5 | 2026-12-14T13:54:00Z | 2026-12-15T14:53:00Z | 1500 | 0 | 0 | 0 | 0 |
| ARK | 1 | futures | BingX | ARK-USDT | orderbook_ask_bids | range=10 | 2026-12-14T13:54:00Z | 2026-12-15T14:53:00Z | 1500 | 0 | 0 | 0 | 0 |
| ARK | 1 | futures | Bitget | ARKUSDT_UMCBL | price_ohlc | — | 2026-12-14T14:06:00Z | 2026-12-15T14:53:00Z | 1488 | 12 | 0 | 0 | 0 |
| ARK | 1 | futures | Bitget | ARKUSDT_UMCBL | open_interest_ohlc_usd | — | 2026-12-14T13:54:00Z | 2026-12-15T14:53:00Z | 1500 | 0 | 0 | 0 | 0 |
| ARK | 1 | futures | Bitget | ARKUSDT_UMCBL | liquidation_usd | — | 2026-12-14T13:54:00Z | 2026-12-15T14:53:00Z | 1500 | 0 | 0 | 0 | 0 |
| ARK | 1 | futures | Bitget | ARKUSDT_UMCBL | taker_buy_sell_usd | — | 2026-12-14T13:54:00Z | 2026-12-15T14:53:00Z | 1500 | 0 | 0 | 0 | 0 |
| ARK | 1 | futures | Bitget | ARKUSDT_UMCBL | orderbook_ask_bids | range=1 | 2026-12-14T13:54:00Z | 2026-12-15T14:53:00Z | 1500 | 0 | 0 | 0 | 0 |
| ARK | 1 | futures | Bitget | ARKUSDT_UMCBL | orderbook_ask_bids | range=2 | 2026-12-14T13:54:00Z | 2026-12-15T14:53:00Z | 1500 | 0 | 0 | 0 | 0 |
| ARK | 1 | futures | Bitget | ARKUSDT_UMCBL | orderbook_ask_bids | range=5 | 2026-12-14T13:54:00Z | 2026-12-15T14:53:00Z | 1500 | 0 | 0 | 0 | 0 |
| ARK | 1 | futures | Bitget | ARKUSDT_UMCBL | orderbook_ask_bids | range=10 | 2026-12-14T13:54:00Z | 2026-12-15T14:53:00Z | 1500 | 0 | 0 | 0 | 0 |
| ARK | 1 | futures | Bitunix | ARKUSDT | price_ohlc | — | 2026-12-14T13:54:00Z | 2026-12-15T14:53:00Z | 1500 | 0 | 0 | 0 | 0 |
| ARK | 1 | futures | Bitunix | ARKUSDT | open_interest_ohlc_usd | — | 2026-12-14T13:54:00Z | 2026-12-15T14:53:00Z | 1500 | 0 | 0 | 0 | 0 |
| ARK | 1 | futures | Bitunix | ARKUSDT | liquidation_usd | — | 2026-12-14T13:54:00Z | 2026-12-15T14:53:00Z | 1500 | 0 | 0 | 0 | 0 |
| ARK | 1 | futures | Bitunix | ARKUSDT | taker_buy_sell_usd | — | 2026-12-14T13:54:00Z | 2026-12-15T14:53:00Z | 1500 | 0 | 0 | 0 | 0 |
| ARK | 1 | futures | Bitunix | ARKUSDT | orderbook_ask_bids | range=1 | 2026-12-14T13:54:00Z | 2026-12-15T14:53:00Z | 1500 | 0 | 0 | 0 | 0 |
| ARK | 1 | futures | Bitunix | ARKUSDT | orderbook_ask_bids | range=2 | 2026-12-14T13:54:00Z | 2026-12-15T14:53:00Z | 1500 | 0 | 0 | 0 | 0 |
| ARK | 1 | futures | Bitunix | ARKUSDT | orderbook_ask_bids | range=5 | 2026-12-14T13:54:00Z | 2026-12-15T14:53:00Z | 1500 | 0 | 0 | 0 | 0 |
| ARK | 1 | futures | Bitunix | ARKUSDT | orderbook_ask_bids | range=10 | 2026-12-14T13:54:00Z | 2026-12-15T14:53:00Z | 1500 | 0 | 0 | 0 | 0 |
| ARK | 1 | futures | Bybit | ARKUSDT | price_ohlc | — | 2026-12-14T13:54:00Z | 2026-12-15T14:53:00Z | 1500 | 0 | 0 | 0 | 0 |
| ARK | 1 | futures | Bybit | ARKUSDT | open_interest_ohlc_usd | — | 2026-12-14T13:54:00Z | 2026-12-15T14:53:00Z | 1500 | 0 | 0 | 0 | 0 |
| ARK | 1 | futures | Bybit | ARKUSDT | liquidation_usd | — | 2026-12-14T13:54:00Z | 2026-12-15T14:53:00Z | 1500 | 0 | 0 | 0 | 0 |
| ARK | 1 | futures | Bybit | ARKUSDT | taker_buy_sell_usd | — | 2026-12-14T13:54:00Z | 2026-12-15T14:53:00Z | 1500 | 0 | 0 | 0 | 0 |
| ARK | 1 | futures | Bybit | ARKUSDT | orderbook_ask_bids | range=1 | 2026-12-14T13:54:00Z | 2026-12-15T14:53:00Z | 1500 | 0 | 0 | 0 | 0 |
| ARK | 1 | futures | Bybit | ARKUSDT | orderbook_ask_bids | range=2 | 2026-12-14T13:54:00Z | 2026-12-15T14:53:00Z | 1497 | 0 | 0 | 0 | 0 |
| ARK | 1 | futures | Bybit | ARKUSDT | orderbook_ask_bids | range=5 | 2026-12-14T13:54:00Z | 2026-12-15T14:53:00Z | 1497 | 0 | 0 | 0 | 0 |
| ARK | 1 | futures | Bybit | ARKUSDT | orderbook_ask_bids | range=10 | 2026-12-14T13:54:00Z | 2026-12-15T14:53:00Z | 1497 | 0 | 0 | 0 | 0 |
| ARK | 1 | futures | Crypto.com | ARKUSD-PERP | price_ohlc | — | — | — | 0 | no data | 2 | 0 | 0 |
| ARK | 1 | futures | Crypto.com | ARKUSD-PERP | open_interest_ohlc_usd | — | 2026-12-14T13:54:00Z | 2026-12-15T14:53:00Z | 1500 | 0 | 0 | 0 | 0 |
| ARK | 1 | futures | Crypto.com | ARKUSD-PERP | liquidation_usd | — | 2026-12-14T13:54:00Z | 2026-12-15T14:53:00Z | 1500 | 0 | 0 | 0 | 0 |
| ARK | 1 | futures | Crypto.com | ARKUSD-PERP | taker_buy_sell_usd | — | 2026-12-14T13:54:00Z | 2026-12-15T14:53:00Z | 1500 | 0 | 0 | 0 | 0 |
| ARK | 1 | futures | Crypto.com | ARKUSD-PERP | orderbook_ask_bids | range=1 | — | — | 0 | no data | 2 | 0 | 0 |
| ARK | 1 | futures | Crypto.com | ARKUSD-PERP | orderbook_ask_bids | range=2 | — | — | 0 | no data | 2 | 0 | 0 |
| ARK | 1 | futures | Crypto.com | ARKUSD-PERP | orderbook_ask_bids | range=5 | — | — | 0 | no data | 2 | 0 | 0 |
| ARK | 1 | futures | Crypto.com | ARKUSD-PERP | orderbook_ask_bids | range=10 | — | — | 0 | no data | 2 | 0 | 0 |
| ARK | 1 | futures | Gate | ARK_USDT | price_ohlc | — | 2026-12-14T13:54:00Z | 2026-12-15T14:53:00Z | 1500 | 0 | 0 | 0 | 0 |
| ARK | 1 | futures | Gate | ARK_USDT | open_interest_ohlc_usd | — | 2026-12-14T13:54:00Z | 2026-12-15T14:53:00Z | 1500 | 0 | 0 | 0 | 0 |
| ARK | 1 | futures | Gate | ARK_USDT | liquidation_usd | — | 2026-12-14T13:54:00Z | 2026-12-15T14:53:00Z | 1500 | 0 | 0 | 0 | 0 |
| ARK | 1 | futures | Gate | ARK_USDT | taker_buy_sell_usd | — | 2026-12-14T13:54:00Z | 2026-12-15T14:53:00Z | 1500 | 0 | 0 | 0 | 0 |
| ARK | 1 | futures | Gate | ARK_USDT | orderbook_ask_bids | range=1 | 2026-12-14T13:56:00Z | 2026-12-15T14:53:00Z | 1498 | 2 | 0 | 0 | 0 |
| ARK | 1 | futures | Gate | ARK_USDT | orderbook_ask_bids | range=2 | 2026-12-14T13:56:00Z | 2026-12-15T14:53:00Z | 1498 | 2 | 0 | 0 | 0 |
| ARK | 1 | futures | Gate | ARK_USDT | orderbook_ask_bids | range=5 | 2026-12-14T13:56:00Z | 2026-12-15T14:53:00Z | 1498 | 2 | 0 | 0 | 0 |
| ARK | 1 | futures | Gate | ARK_USDT | orderbook_ask_bids | range=10 | 2026-12-14T13:56:00Z | 2026-12-15T14:53:00Z | 1498 | 2 | 0 | 0 | 0 |
| ARK | 1 | futures | Hotcoin | ARKUSDT | price_ohlc | — | 2026-12-14T13:54:00Z | 2026-12-15T14:53:00Z | 1500 | 0 | 0 | 0 | 0 |
| ARK | 1 | futures | Hotcoin | ARKUSDT | open_interest_ohlc_usd | — | 2026-12-14T13:54:00Z | 2026-12-15T14:53:00Z | 1500 | 0 | 0 | 0 | 0 |
| ARK | 1 | futures | Hotcoin | ARKUSDT | liquidation_usd | — | 2026-12-14T13:54:00Z | 2026-12-15T14:53:00Z | 1500 | 0 | 0 | 0 | 0 |
| ARK | 1 | futures | Hotcoin | ARKUSDT | taker_buy_sell_usd | — | 2026-12-14T13:54:00Z | 2026-12-15T14:53:00Z | 1500 | 0 | 0 | 0 | 0 |
| ARK | 1 | futures | Hotcoin | ARKUSDT | orderbook_ask_bids | range=1 | — | — | 0 | no data | 2 | 0 | 0 |
| ARK | 1 | futures | Hotcoin | ARKUSDT | orderbook_ask_bids | range=2 | — | — | 0 | no data | 2 | 0 | 0 |
| ARK | 1 | futures | Hotcoin | ARKUSDT | orderbook_ask_bids | range=5 | — | — | 0 | no data | 2 | 0 | 0 |
| ARK | 1 | futures | Hotcoin | ARKUSDT | orderbook_ask_bids | range=10 | — | — | 0 | no data | 2 | 0 | 0 |
| ARK | 1 | futures | Hyperliquid | ARK-USD | price_ohlc | — | — | — | 0 | no data | 2 | 0 | 0 |
| ARK | 1 | futures | Hyperliquid | ARK-USD | open_interest_ohlc_usd | — | 2026-12-14T13:54:00Z | 2026-12-15T14:53:00Z | 1500 | 0 | 0 | 0 | 0 |
| ARK | 1 | futures | Hyperliquid | ARK-USD | liquidation_usd | — | 2026-12-14T13:54:00Z | 2026-12-15T14:53:00Z | 1500 | 0 | 0 | 0 | 0 |
| ARK | 1 | futures | Hyperliquid | ARK-USD | taker_buy_sell_usd | — | 2026-12-14T13:54:00Z | 2026-12-15T14:53:00Z | 1500 | 0 | 0 | 0 | 0 |
| ARK | 1 | futures | Hyperliquid | ARK-USD | orderbook_ask_bids | range=1 | — | — | 0 | no data | 2 | 0 | 0 |
| ARK | 1 | futures | Hyperliquid | ARK-USD | orderbook_ask_bids | range=2 | — | — | 0 | no data | 2 | 0 | 0 |
| ARK | 1 | futures | Hyperliquid | ARK-USD | orderbook_ask_bids | range=5 | — | — | 0 | no data | 2 | 0 | 0 |
| ARK | 1 | futures | Hyperliquid | ARK-USD | orderbook_ask_bids | range=10 | — | — | 0 | no data | 2 | 0 | 0 |
| ARK | 1 | futures | KuCoin | ARKUSDTM | price_ohlc | — | 2026-12-14T13:54:00Z | 2026-12-15T14:53:00Z | 1499 | 0 | 0 | 0 | 0 |
| ARK | 1 | futures | KuCoin | ARKUSDTM | open_interest_ohlc_usd | — | 2026-12-14T13:54:00Z | 2026-12-15T14:53:00Z | 1500 | 0 | 0 | 0 | 0 |
| ARK | 1 | futures | KuCoin | ARKUSDTM | liquidation_usd | — | 2026-12-14T13:54:00Z | 2026-12-15T14:53:00Z | 1500 | 0 | 0 | 0 | 0 |
| ARK | 1 | futures | KuCoin | ARKUSDTM | taker_buy_sell_usd | — | 2026-12-14T13:54:00Z | 2026-12-15T14:53:00Z | 1500 | 0 | 0 | 0 | 0 |
| ARK | 1 | futures | KuCoin | ARKUSDTM | orderbook_ask_bids | range=1 | 2026-12-14T13:54:00Z | 2026-12-15T14:53:00Z | 1500 | 0 | 0 | 0 | 0 |
| ARK | 1 | futures | KuCoin | ARKUSDTM | orderbook_ask_bids | range=2 | 2026-12-14T13:54:00Z | 2026-12-15T14:53:00Z | 1500 | 0 | 0 | 0 | 0 |
| ARK | 1 | futures | KuCoin | ARKUSDTM | orderbook_ask_bids | range=5 | 2026-12-14T13:54:00Z | 2026-12-15T14:53:00Z | 1500 | 0 | 0 | 0 | 0 |
| ARK | 1 | futures | KuCoin | ARKUSDTM | orderbook_ask_bids | range=10 | 2026-12-14T13:54:00Z | 2026-12-15T14:53:00Z | 1500 | 0 | 0 | 0 | 0 |
| ARK | 1 | futures | LBank | ARKUSDT | price_ohlc | — | 2026-12-14T13:54:00Z | 2026-12-15T14:53:00Z | 1500 | 0 | 0 | 0 | 0 |
| ARK | 1 | futures | LBank | ARKUSDT | open_interest_ohlc_usd | — | 2026-12-14T13:54:00Z | 2026-12-15T14:53:00Z | 1500 | 0 | 0 | 0 | 0 |
| ARK | 1 | futures | LBank | ARKUSDT | liquidation_usd | — | 2026-12-14T13:54:00Z | 2026-12-15T14:53:00Z | 1500 | 0 | 0 | 0 | 0 |
| ARK | 1 | futures | LBank | ARKUSDT | taker_buy_sell_usd | — | 2026-12-14T13:54:00Z | 2026-12-15T14:53:00Z | 1500 | 0 | 0 | 0 | 0 |
| ARK | 1 | futures | LBank | ARKUSDT | orderbook_ask_bids | range=1 | 2026-12-14T13:54:00Z | 2026-12-15T14:53:00Z | 1500 | 0 | 0 | 0 | 0 |
| ARK | 1 | futures | LBank | ARKUSDT | orderbook_ask_bids | range=2 | 2026-12-14T13:54:00Z | 2026-12-15T14:53:00Z | 1500 | 0 | 0 | 0 | 0 |
| ARK | 1 | futures | LBank | ARKUSDT | orderbook_ask_bids | range=5 | 2026-12-14T13:54:00Z | 2026-12-15T14:53:00Z | 1500 | 0 | 0 | 0 | 0 |
| ARK | 1 | futures | LBank | ARKUSDT | orderbook_ask_bids | range=10 | 2026-12-14T13:54:00Z | 2026-12-15T14:53:00Z | 1500 | 0 | 0 | 0 | 0 |
| ARK | 1 | futures | MEXC | ARK_USDT | price_ohlc | — | 2026-12-14T13:54:00Z | 2026-12-15T14:53:00Z | 1500 | 0 | 0 | 0 | 0 |
| ARK | 1 | futures | MEXC | ARK_USDT | open_interest_ohlc_usd | — | 2026-12-14T13:54:00Z | 2026-12-15T14:53:00Z | 1500 | 0 | 0 | 0 | 0 |
| ARK | 1 | futures | MEXC | ARK_USDT | liquidation_usd | — | 2026-12-14T13:54:00Z | 2026-12-15T14:53:00Z | 1500 | 0 | 0 | 0 | 0 |
| ARK | 1 | futures | MEXC | ARK_USDT | taker_buy_sell_usd | — | 2026-12-14T13:54:00Z | 2026-12-15T14:53:00Z | 1500 | 0 | 0 | 0 | 0 |
| ARK | 1 | futures | MEXC | ARK_USDT | orderbook_ask_bids | range=1 | 2026-12-14T13:54:00Z | 2026-12-15T14:53:00Z | 1500 | 0 | 0 | 0 | 0 |
| ARK | 1 | futures | MEXC | ARK_USDT | orderbook_ask_bids | range=2 | 2026-12-14T13:54:00Z | 2026-12-15T14:53:00Z | 1500 | 0 | 0 | 0 | 0 |
| ARK | 1 | futures | MEXC | ARK_USDT | orderbook_ask_bids | range=5 | 2026-12-14T13:54:00Z | 2026-12-15T14:53:00Z | 1500 | 0 | 0 | 0 | 0 |
| ARK | 1 | futures | MEXC | ARK_USDT | orderbook_ask_bids | range=10 | 2026-12-14T13:54:00Z | 2026-12-15T14:53:00Z | 1500 | 0 | 0 | 0 | 0 |
| ARK | 1 | futures | WhiteBIT | ARK_PERP | price_ohlc | — | 2026-12-14T13:54:00Z | 2026-12-15T14:53:00Z | 1500 | 0 | 0 | 0 | 0 |
| ARK | 1 | futures | WhiteBIT | ARK_PERP | open_interest_ohlc_usd | — | 2026-12-14T13:54:00Z | 2026-12-15T14:53:00Z | 1500 | 0 | 0 | 0 | 0 |
| ARK | 1 | futures | WhiteBIT | ARK_PERP | liquidation_usd | — | 2026-12-14T13:54:00Z | 2026-12-15T14:53:00Z | 1500 | 0 | 0 | 0 | 0 |
| ARK | 1 | futures | WhiteBIT | ARK_PERP | taker_buy_sell_usd | — | 2026-12-14T13:54:00Z | 2026-12-15T14:53:00Z | 1500 | 0 | 0 | 0 | 0 |
| ARK | 1 | futures | WhiteBIT | ARK_PERP | orderbook_ask_bids | range=1 | 2026-12-14T13:54:00Z | 2026-12-15T14:53:00Z | 1500 | 0 | 0 | 0 | 0 |
| ARK | 1 | futures | WhiteBIT | ARK_PERP | orderbook_ask_bids | range=2 | 2026-12-14T13:54:00Z | 2026-12-15T14:53:00Z | 1500 | 0 | 0 | 0 | 0 |
| ARK | 1 | futures | WhiteBIT | ARK_PERP | orderbook_ask_bids | range=5 | 2026-12-14T13:54:00Z | 2026-12-15T14:53:00Z | 1500 | 0 | 0 | 0 | 0 |
| ARK | 1 | futures | WhiteBIT | ARK_PERP | orderbook_ask_bids | range=10 | 2026-12-14T13:54:00Z | 2026-12-15T14:53:00Z | 1500 | 0 | 0 | 0 | 0 |
| ARK | 1 | spot | Binance | ARKUSDT | price_ohlc | — | 2026-12-14T13:54:00Z | 2026-12-15T14:53:00Z | 1500 | 0 | 0 | 0 | 0 |
| ARK | 1 | spot | Binance | ARKUSDT | taker_buy_sell_usd | — | 2026-12-14T13:54:00Z | 2026-12-15T14:53:00Z | 699 | 0 | 0 | 0 | 0 |
| ARK | 1 | spot | Binance | ARKUSDT | orderbook_ask_bids | range=1 | 2026-12-14T13:54:00Z | 2026-12-15T14:53:00Z | 1500 | 0 | 0 | 0 | 0 |
| ARK | 1 | spot | Binance | ARKUSDT | orderbook_ask_bids | range=2 | 2026-12-14T13:54:00Z | 2026-12-15T14:53:00Z | 1500 | 0 | 0 | 0 | 0 |
| ARK | 1 | spot | Binance | ARKUSDT | orderbook_ask_bids | range=5 | 2026-12-14T13:54:00Z | 2026-12-15T14:53:00Z | 1500 | 0 | 0 | 0 | 0 |
| ARK | 1 | spot | Binance | ARKUSDT | orderbook_ask_bids | range=10 | 2026-12-14T13:54:00Z | 2026-12-15T14:53:00Z | 1500 | 0 | 0 | 0 | 0 |
| ARK | 1 | spot | Crypto.com | ARK_USD | price_ohlc | — | — | — | 0 | no data | 2 | 0 | 0 |
| ARK | 1 | spot | Crypto.com | ARK_USD | taker_buy_sell_usd | — | — | — | 0 | no data | 2 | 0 | 0 |
| ARK | 1 | spot | Crypto.com | ARK_USD | orderbook_ask_bids | range=1 | 2026-12-15T12:49:00Z | 2026-12-15T14:53:00Z | 125 | 1375 | 1 | 0 | 0 |
| ARK | 1 | spot | Crypto.com | ARK_USD | orderbook_ask_bids | range=2 | 2026-12-15T12:49:00Z | 2026-12-15T14:53:00Z | 125 | 1375 | 1 | 0 | 0 |
| ARK | 1 | spot | Crypto.com | ARK_USD | orderbook_ask_bids | range=5 | 2026-12-15T12:49:00Z | 2026-12-15T14:53:00Z | 125 | 1375 | 1 | 0 | 0 |
| ARK | 1 | spot | Crypto.com | ARK_USD | orderbook_ask_bids | range=10 | 2026-12-15T12:49:00Z | 2026-12-15T14:53:00Z | 125 | 1375 | 1 | 0 | 0 |
| ARK | 1 | spot | Gate | ARK_USDT | price_ohlc | — | 2026-12-14T13:59:00Z | 2026-12-15T14:53:00Z | 1460 | 5 | 0 | 0 | 0 |
| ARK | 1 | spot | Gate | ARK_USDT | taker_buy_sell_usd | — | 2026-12-14T13:59:00Z | 2026-12-15T14:53:00Z | 217 | 5 | 0 | 0 | 0 |
| ARK | 1 | spot | Gate | ARK_USDT | orderbook_ask_bids | range=1 | 2026-12-14T13:54:00Z | 2026-12-15T14:53:00Z | 1500 | 0 | 0 | 0 | 0 |
| ARK | 1 | spot | Gate | ARK_USDT | orderbook_ask_bids | range=2 | 2026-12-14T13:54:00Z | 2026-12-15T14:53:00Z | 1500 | 0 | 0 | 0 | 0 |
| ARK | 1 | spot | Gate | ARK_USDT | orderbook_ask_bids | range=5 | 2026-12-14T13:54:00Z | 2026-12-15T14:53:00Z | 1500 | 0 | 0 | 0 | 0 |
| ARK | 1 | spot | Gate | ARK_USDT | orderbook_ask_bids | range=10 | 2026-12-14T13:54:00Z | 2026-12-15T14:53:00Z | 1500 | 0 | 0 | 0 | 0 |
| ARK | 1 | spot | Upbit | ARK-KRW | price_ohlc | — | 2026-12-14T13:54:00Z | 2026-12-15T14:53:00Z | 1500 | 0 | 0 | 0 | 0 |
| ARK | 1 | spot | Upbit | ARK-KRW | taker_buy_sell_usd | — | 2026-12-14T13:58:00Z | 2026-12-15T14:53:00Z | 612 | 4 | 0 | 0 | 0 |
| ARK | 1 | spot | Upbit | ARK-KRW | orderbook_ask_bids | range=1 | 2026-12-14T13:54:00Z | 2026-12-15T14:53:00Z | 1500 | 0 | 0 | 0 | 0 |
| ARK | 1 | spot | Upbit | ARK-KRW | orderbook_ask_bids | range=2 | 2026-12-14T13:54:00Z | 2026-12-15T14:53:00Z | 1500 | 0 | 0 | 0 | 0 |
| ARK | 1 | spot | Upbit | ARK-KRW | orderbook_ask_bids | range=5 | 2026-12-14T13:54:00Z | 2026-12-15T14:53:00Z | 1500 | 0 | 0 | 0 | 0 |
| ARK | 1 | spot | Upbit | ARK-KRW | orderbook_ask_bids | range=10 | 2026-12-14T13:54:00Z | 2026-12-15T14:53:00Z | 1500 | 0 | 0 | 0 | 0 |
| POWER | 1 | futures | Aster | POWERUSDT | price_ohlc | — | 2026-12-14T14:36:00Z | 2026-12-15T15:35:00Z | 1500 | 0 | 0 | 0 | 0 |
| POWER | 1 | futures | Aster | POWERUSDT | open_interest_ohlc_usd | — | 2026-12-14T14:36:00Z | 2026-12-15T15:35:00Z | 1500 | 0 | 0 | 0 | 0 |
| POWER | 1 | futures | Aster | POWERUSDT | liquidation_usd | — | 2026-12-14T14:36:00Z | 2026-12-15T15:35:00Z | 1500 | 0 | 0 | 0 | 0 |
| POWER | 1 | futures | Aster | POWERUSDT | taker_buy_sell_usd | — | 2026-12-14T14:36:00Z | 2026-12-15T15:35:00Z | 1500 | 0 | 0 | 0 | 0 |
| POWER | 1 | futures | Aster | POWERUSDT | orderbook_ask_bids | range=1 | 2026-12-14T14:38:00Z | 2026-12-15T15:35:00Z | 1497 | 2 | 0 | 0 | 0 |
| POWER | 1 | futures | Aster | POWERUSDT | orderbook_ask_bids | range=2 | 2026-12-14T14:38:00Z | 2026-12-15T15:35:00Z | 1497 | 2 | 0 | 0 | 0 |
| POWER | 1 | futures | Aster | POWERUSDT | orderbook_ask_bids | range=5 | 2026-12-14T14:38:00Z | 2026-12-15T15:35:00Z | 1497 | 2 | 0 | 0 | 0 |
| POWER | 1 | futures | Aster | POWERUSDT | orderbook_ask_bids | range=10 | 2026-12-14T14:38:00Z | 2026-12-15T15:35:00Z | 1497 | 2 | 0 | 0 | 0 |
| POWER | 1 | futures | Binance | POWERUSDT | price_ohlc | — | 2026-12-14T14:36:00Z | 2026-12-15T15:35:00Z | 1500 | 0 | 0 | 0 | 0 |
| POWER | 1 | futures | Binance | POWERUSDT | open_interest_ohlc_usd | — | 2026-12-14T14:36:00Z | 2026-12-15T15:35:00Z | 1500 | 0 | 0 | 0 | 0 |
| POWER | 1 | futures | Binance | POWERUSDT | liquidation_usd | — | 2026-12-14T14:36:00Z | 2026-12-15T15:35:00Z | 1500 | 0 | 0 | 0 | 0 |
| POWER | 1 | futures | Binance | POWERUSDT | taker_buy_sell_usd | — | 2026-12-14T14:36:00Z | 2026-12-15T15:35:00Z | 1500 | 0 | 0 | 0 | 0 |
| POWER | 1 | futures | Binance | POWERUSDT | orderbook_ask_bids | range=1 | 2026-12-14T14:36:00Z | 2026-12-15T15:35:00Z | 1500 | 0 | 0 | 0 | 0 |
| POWER | 1 | futures | Binance | POWERUSDT | orderbook_ask_bids | range=2 | 2026-12-14T14:38:00Z | 2026-12-15T15:35:00Z | 1497 | 2 | 0 | 0 | 0 |
| POWER | 1 | futures | Binance | POWERUSDT | orderbook_ask_bids | range=5 | 2026-12-14T14:38:00Z | 2026-12-15T15:35:00Z | 1497 | 2 | 0 | 0 | 0 |
| POWER | 1 | futures | Binance | POWERUSDT | orderbook_ask_bids | range=10 | 2026-12-14T14:36:00Z | 2026-12-15T15:35:00Z | 1500 | 0 | 0 | 0 | 0 |
| POWER | 1 | futures | BingX | POWER-USDT | price_ohlc | — | 2026-12-14T14:36:00Z | 2026-12-15T15:35:00Z | 1500 | 0 | 0 | 0 | 0 |
| POWER | 1 | futures | BingX | POWER-USDT | open_interest_ohlc_usd | — | 2026-12-14T14:36:00Z | 2026-12-15T15:35:00Z | 1500 | 0 | 0 | 0 | 0 |
| POWER | 1 | futures | BingX | POWER-USDT | liquidation_usd | — | 2026-12-14T14:36:00Z | 2026-12-15T15:35:00Z | 1500 | 0 | 0 | 0 | 0 |
| POWER | 1 | futures | BingX | POWER-USDT | taker_buy_sell_usd | — | 2026-12-14T14:36:00Z | 2026-12-15T15:35:00Z | 1500 | 0 | 0 | 0 | 0 |
| POWER | 1 | futures | BingX | POWER-USDT | orderbook_ask_bids | range=1 | 2026-12-14T14:38:00Z | 2026-12-15T15:35:00Z | 1497 | 2 | 0 | 0 | 0 |
| POWER | 1 | futures | BingX | POWER-USDT | orderbook_ask_bids | range=2 | 2026-12-14T14:38:00Z | 2026-12-15T15:35:00Z | 1497 | 2 | 0 | 0 | 0 |
| POWER | 1 | futures | BingX | POWER-USDT | orderbook_ask_bids | range=5 | 2026-12-14T14:38:00Z | 2026-12-15T15:35:00Z | 1497 | 2 | 0 | 0 | 0 |
| POWER | 1 | futures | BingX | POWER-USDT | orderbook_ask_bids | range=10 | 2026-12-14T14:38:00Z | 2026-12-15T15:35:00Z | 1497 | 2 | 0 | 0 | 0 |
| POWER | 1 | futures | Bitget | POWERUSDT_UMCBL | price_ohlc | — | 2026-12-14T14:36:00Z | 2026-12-15T15:35:00Z | 1500 | 0 | 0 | 0 | 0 |
| POWER | 1 | futures | Bitget | POWERUSDT_UMCBL | open_interest_ohlc_usd | — | 2026-12-14T14:36:00Z | 2026-12-15T15:35:00Z | 1500 | 0 | 0 | 0 | 0 |
| POWER | 1 | futures | Bitget | POWERUSDT_UMCBL | liquidation_usd | — | 2026-12-14T14:36:00Z | 2026-12-15T15:35:00Z | 1500 | 0 | 0 | 0 | 0 |
| POWER | 1 | futures | Bitget | POWERUSDT_UMCBL | taker_buy_sell_usd | — | 2026-12-14T14:36:00Z | 2026-12-15T15:35:00Z | 1500 | 0 | 0 | 0 | 0 |
| POWER | 1 | futures | Bitget | POWERUSDT_UMCBL | orderbook_ask_bids | range=1 | 2026-12-14T14:38:00Z | 2026-12-15T15:35:00Z | 1497 | 2 | 0 | 0 | 0 |
| POWER | 1 | futures | Bitget | POWERUSDT_UMCBL | orderbook_ask_bids | range=2 | 2026-12-14T14:38:00Z | 2026-12-15T15:35:00Z | 1497 | 2 | 0 | 0 | 0 |
| POWER | 1 | futures | Bitget | POWERUSDT_UMCBL | orderbook_ask_bids | range=5 | 2026-12-14T14:38:00Z | 2026-12-15T15:35:00Z | 1497 | 2 | 0 | 0 | 0 |
| POWER | 1 | futures | Bitget | POWERUSDT_UMCBL | orderbook_ask_bids | range=10 | 2026-12-14T14:38:00Z | 2026-12-15T15:35:00Z | 1497 | 2 | 0 | 0 | 0 |
| POWER | 1 | futures | Bitunix | POWERUSDT | price_ohlc | — | 2026-12-14T14:36:00Z | 2026-12-15T15:35:00Z | 1500 | 0 | 0 | 0 | 0 |
| POWER | 1 | futures | Bitunix | POWERUSDT | open_interest_ohlc_usd | — | 2026-12-14T14:36:00Z | 2026-12-15T15:35:00Z | 1500 | 0 | 0 | 0 | 0 |
| POWER | 1 | futures | Bitunix | POWERUSDT | liquidation_usd | — | 2026-12-14T14:36:00Z | 2026-12-15T15:35:00Z | 1500 | 0 | 0 | 0 | 0 |
| POWER | 1 | futures | Bitunix | POWERUSDT | taker_buy_sell_usd | — | 2026-12-14T14:36:00Z | 2026-12-15T15:35:00Z | 1500 | 0 | 0 | 0 | 0 |
| POWER | 1 | futures | Bitunix | POWERUSDT | orderbook_ask_bids | range=1 | 2026-12-14T14:38:00Z | 2026-12-15T15:35:00Z | 1497 | 2 | 0 | 0 | 0 |
| POWER | 1 | futures | Bitunix | POWERUSDT | orderbook_ask_bids | range=2 | 2026-12-14T14:38:00Z | 2026-12-15T15:35:00Z | 1497 | 2 | 0 | 0 | 0 |
| POWER | 1 | futures | Bitunix | POWERUSDT | orderbook_ask_bids | range=5 | 2026-12-14T14:38:00Z | 2026-12-15T15:35:00Z | 1497 | 2 | 0 | 0 | 0 |
| POWER | 1 | futures | Bitunix | POWERUSDT | orderbook_ask_bids | range=10 | 2026-12-14T14:38:00Z | 2026-12-15T15:35:00Z | 1497 | 2 | 0 | 0 | 0 |
| POWER | 1 | futures | Bybit | POWERUSDT | price_ohlc | — | 2026-12-14T14:36:00Z | 2026-12-15T15:35:00Z | 1500 | 0 | 0 | 0 | 0 |
| POWER | 1 | futures | Bybit | POWERUSDT | open_interest_ohlc_usd | — | 2026-12-14T14:36:00Z | 2026-12-15T15:35:00Z | 1500 | 0 | 0 | 0 | 0 |
| POWER | 1 | futures | Bybit | POWERUSDT | liquidation_usd | — | 2026-12-14T14:36:00Z | 2026-12-15T15:35:00Z | 1500 | 0 | 0 | 0 | 0 |
| POWER | 1 | futures | Bybit | POWERUSDT | taker_buy_sell_usd | — | 2026-12-14T14:36:00Z | 2026-12-15T15:35:00Z | 1500 | 0 | 0 | 0 | 0 |
| POWER | 1 | futures | Bybit | POWERUSDT | orderbook_ask_bids | range=1 | 2026-12-14T14:36:00Z | 2026-12-15T15:35:00Z | 1500 | 0 | 0 | 0 | 0 |
| POWER | 1 | futures | Bybit | POWERUSDT | orderbook_ask_bids | range=2 | 2026-12-14T14:38:00Z | 2026-12-15T15:35:00Z | 1497 | 2 | 0 | 0 | 0 |
| POWER | 1 | futures | Bybit | POWERUSDT | orderbook_ask_bids | range=5 | 2026-12-14T14:38:00Z | 2026-12-15T15:35:00Z | 1497 | 2 | 0 | 0 | 0 |
| POWER | 1 | futures | Bybit | POWERUSDT | orderbook_ask_bids | range=10 | 2026-12-14T14:38:00Z | 2026-12-15T15:35:00Z | 1497 | 2 | 0 | 0 | 0 |
| POWER | 1 | futures | Gate | POWER_USDT | price_ohlc | — | 2026-12-14T14:36:00Z | 2026-12-15T15:35:00Z | 1500 | 0 | 0 | 0 | 0 |
| POWER | 1 | futures | Gate | POWER_USDT | open_interest_ohlc_usd | — | 2026-12-14T14:36:00Z | 2026-12-15T15:35:00Z | 1500 | 0 | 0 | 0 | 0 |
| POWER | 1 | futures | Gate | POWER_USDT | liquidation_usd | — | 2026-12-14T14:36:00Z | 2026-12-15T15:35:00Z | 1500 | 0 | 0 | 0 | 0 |
| POWER | 1 | futures | Gate | POWER_USDT | taker_buy_sell_usd | — | 2026-12-14T14:36:00Z | 2026-12-15T15:35:00Z | 1500 | 0 | 0 | 0 | 0 |
| POWER | 1 | futures | Gate | POWER_USDT | orderbook_ask_bids | range=1 | 2026-12-14T14:38:00Z | 2026-12-15T15:35:00Z | 1497 | 2 | 0 | 0 | 0 |
| POWER | 1 | futures | Gate | POWER_USDT | orderbook_ask_bids | range=2 | 2026-12-14T14:38:00Z | 2026-12-15T15:35:00Z | 1497 | 2 | 0 | 0 | 0 |
| POWER | 1 | futures | Gate | POWER_USDT | orderbook_ask_bids | range=5 | 2026-12-14T14:38:00Z | 2026-12-15T15:35:00Z | 1497 | 2 | 0 | 0 | 0 |
| POWER | 1 | futures | Gate | POWER_USDT | orderbook_ask_bids | range=10 | 2026-12-14T14:38:00Z | 2026-12-15T15:35:00Z | 1497 | 2 | 0 | 0 | 0 |
| POWER | 1 | futures | Hotcoin | POWERUSDT | price_ohlc | — | 2026-12-14T14:36:00Z | 2026-12-15T15:35:00Z | 1500 | 0 | 0 | 0 | 0 |
| POWER | 1 | futures | Hotcoin | POWERUSDT | open_interest_ohlc_usd | — | 2026-12-14T14:36:00Z | 2026-12-15T15:35:00Z | 1500 | 0 | 0 | 0 | 0 |
| POWER | 1 | futures | Hotcoin | POWERUSDT | liquidation_usd | — | 2026-12-14T14:36:00Z | 2026-12-15T15:35:00Z | 1500 | 0 | 0 | 0 | 0 |
| POWER | 1 | futures | Hotcoin | POWERUSDT | taker_buy_sell_usd | — | 2026-12-14T14:36:00Z | 2026-12-15T15:35:00Z | 1500 | 0 | 0 | 0 | 0 |
| POWER | 1 | futures | Hotcoin | POWERUSDT | orderbook_ask_bids | range=1 | — | — | 0 | no data | 2 | 0 | 0 |
| POWER | 1 | futures | Hotcoin | POWERUSDT | orderbook_ask_bids | range=2 | — | — | 0 | no data | 2 | 0 | 0 |
| POWER | 1 | futures | Hotcoin | POWERUSDT | orderbook_ask_bids | range=5 | — | — | 0 | no data | 2 | 0 | 0 |
| POWER | 1 | futures | Hotcoin | POWERUSDT | orderbook_ask_bids | range=10 | — | — | 0 | no data | 2 | 0 | 0 |
| POWER | 1 | futures | KuCoin | POWERUSDTM | price_ohlc | — | 2026-12-14T14:36:00Z | 2026-12-15T15:35:00Z | 1500 | 0 | 0 | 0 | 0 |
| POWER | 1 | futures | KuCoin | POWERUSDTM | open_interest_ohlc_usd | — | 2026-12-14T14:36:00Z | 2026-12-15T15:35:00Z | 1500 | 0 | 0 | 0 | 0 |
| POWER | 1 | futures | KuCoin | POWERUSDTM | liquidation_usd | — | 2026-12-14T14:36:00Z | 2026-12-15T15:35:00Z | 1500 | 0 | 0 | 0 | 0 |
| POWER | 1 | futures | KuCoin | POWERUSDTM | taker_buy_sell_usd | — | 2026-12-14T14:36:00Z | 2026-12-15T15:35:00Z | 1500 | 0 | 0 | 0 | 0 |
| POWER | 1 | futures | KuCoin | POWERUSDTM | orderbook_ask_bids | range=1 | 2026-12-14T14:36:00Z | 2026-12-15T15:35:00Z | 1500 | 0 | 0 | 0 | 0 |
| POWER | 1 | futures | KuCoin | POWERUSDTM | orderbook_ask_bids | range=2 | 2026-12-14T14:38:00Z | 2026-12-15T15:35:00Z | 1497 | 2 | 0 | 0 | 0 |
| POWER | 1 | futures | KuCoin | POWERUSDTM | orderbook_ask_bids | range=5 | 2026-12-14T14:38:00Z | 2026-12-15T15:35:00Z | 1497 | 2 | 0 | 0 | 0 |
| POWER | 1 | futures | KuCoin | POWERUSDTM | orderbook_ask_bids | range=10 | 2026-12-14T14:38:00Z | 2026-12-15T15:35:00Z | 1497 | 2 | 0 | 0 | 0 |
| POWER | 1 | futures | LBank | POWERUSDT | price_ohlc | — | 2026-12-14T14:36:00Z | 2026-12-15T07:15:00Z | 1000 | 0 | 1 | 0 | 0 |
| POWER | 1 | futures | LBank | POWERUSDT | open_interest_ohlc_usd | — | 2026-12-14T14:36:00Z | 2026-12-15T15:35:00Z | 1500 | 0 | 0 | 0 | 0 |
| POWER | 1 | futures | LBank | POWERUSDT | liquidation_usd | — | 2026-12-14T14:36:00Z | 2026-12-15T15:35:00Z | 1500 | 0 | 0 | 0 | 0 |
| POWER | 1 | futures | LBank | POWERUSDT | taker_buy_sell_usd | — | 2026-12-14T14:36:00Z | 2026-12-15T15:35:00Z | 1500 | 0 | 0 | 0 | 0 |
| POWER | 1 | futures | LBank | POWERUSDT | orderbook_ask_bids | range=1 | 2026-12-14T14:38:00Z | 2026-12-15T15:35:00Z | 1497 | 2 | 0 | 0 | 0 |
| POWER | 1 | futures | LBank | POWERUSDT | orderbook_ask_bids | range=2 | 2026-12-14T14:38:00Z | 2026-12-15T15:35:00Z | 1497 | 2 | 0 | 0 | 0 |
| POWER | 1 | futures | LBank | POWERUSDT | orderbook_ask_bids | range=5 | 2026-12-14T14:38:00Z | 2026-12-15T15:35:00Z | 1497 | 2 | 0 | 0 | 0 |
| POWER | 1 | futures | LBank | POWERUSDT | orderbook_ask_bids | range=10 | 2026-12-14T14:38:00Z | 2026-12-15T15:35:00Z | 1497 | 2 | 0 | 0 | 0 |
| POWER | 1 | futures | MEXC | POWER_USDT | price_ohlc | — | 2026-12-14T14:36:00Z | 2026-12-15T15:35:00Z | 1500 | 0 | 0 | 0 | 0 |
| POWER | 1 | futures | MEXC | POWER_USDT | open_interest_ohlc_usd | — | 2026-12-14T14:36:00Z | 2026-12-15T15:35:00Z | 1500 | 0 | 0 | 0 | 0 |
| POWER | 1 | futures | MEXC | POWER_USDT | liquidation_usd | — | 2026-12-14T14:36:00Z | 2026-12-15T15:35:00Z | 1500 | 0 | 0 | 0 | 0 |
| POWER | 1 | futures | MEXC | POWER_USDT | taker_buy_sell_usd | — | 2026-12-14T14:36:00Z | 2026-12-15T15:35:00Z | 1500 | 0 | 0 | 0 | 0 |
| POWER | 1 | futures | MEXC | POWER_USDT | orderbook_ask_bids | range=1 | 2026-12-14T14:38:00Z | 2026-12-15T15:35:00Z | 1497 | 2 | 0 | 0 | 0 |
| POWER | 1 | futures | MEXC | POWER_USDT | orderbook_ask_bids | range=2 | 2026-12-14T14:38:00Z | 2026-12-15T15:35:00Z | 1497 | 2 | 0 | 0 | 0 |
| POWER | 1 | futures | MEXC | POWER_USDT | orderbook_ask_bids | range=5 | 2026-12-14T14:38:00Z | 2026-12-15T15:35:00Z | 1497 | 2 | 0 | 0 | 0 |
| POWER | 1 | futures | MEXC | POWER_USDT | orderbook_ask_bids | range=10 | 2026-12-14T14:38:00Z | 2026-12-15T15:35:00Z | 1497 | 2 | 0 | 0 | 0 |
| POWER | 1 | spot | Binance Alpha | POWER_USDT | price_ohlc | — | 2026-12-14T14:36:00Z | 2026-12-15T15:35:00Z | 1500 | 0 | 0 | 0 | 0 |
| POWER | 1 | spot | Binance Alpha | POWER_USDT | taker_buy_sell_usd | — | 2026-12-14T14:36:00Z | 2026-12-15T15:35:00Z | 1408 | 0 | 0 | 0 | 0 |
| POWER | 1 | spot | Binance Alpha | POWER_USDT | orderbook_ask_bids | range=1 | — | — | 0 | no data | 2 | 0 | 0 |
| POWER | 1 | spot | Binance Alpha | POWER_USDT | orderbook_ask_bids | range=2 | — | — | 0 | no data | 2 | 0 | 0 |
| POWER | 1 | spot | Binance Alpha | POWER_USDT | orderbook_ask_bids | range=5 | — | — | 0 | no data | 2 | 0 | 0 |
| POWER | 1 | spot | Binance Alpha | POWER_USDT | orderbook_ask_bids | range=10 | — | — | 0 | no data | 2 | 0 | 0 |
| POWER | 1 | spot | Binance Alpha | POWER_USDC | price_ohlc | — | 2026-12-14T14:36:00Z | 2026-12-15T15:35:00Z | 1500 | 0 | 0 | 0 | 0 |
| POWER | 1 | spot | Binance Alpha | POWER_USDC | taker_buy_sell_usd | — | 2026-12-14T14:38:00Z | 2026-12-15T15:33:00Z | 448 | 2 | 0 | 0 | 0 |
| POWER | 1 | spot | Binance Alpha | POWER_USDC | orderbook_ask_bids | range=1 | — | — | 0 | no data | 2 | 0 | 0 |
| POWER | 1 | spot | Binance Alpha | POWER_USDC | orderbook_ask_bids | range=2 | — | — | 0 | no data | 2 | 0 | 0 |
| POWER | 1 | spot | Binance Alpha | POWER_USDC | orderbook_ask_bids | range=5 | — | — | 0 | no data | 2 | 0 | 0 |
| POWER | 1 | spot | Binance Alpha | POWER_USDC | orderbook_ask_bids | range=10 | — | — | 0 | no data | 2 | 0 | 0 |
| POWER | 1 | spot | Bitget | POWERUSDT | price_ohlc | — | 2026-12-14T14:36:00Z | 2026-12-15T15:35:00Z | 1500 | 0 | 0 | 0 | 0 |
| POWER | 1 | spot | Bitget | POWERUSDT | taker_buy_sell_usd | — | 2026-12-14T14:36:00Z | 2026-12-15T15:35:00Z | 1363 | 0 | 0 | 0 | 0 |
| POWER | 1 | spot | Bitget | POWERUSDT | orderbook_ask_bids | range=1 | 2026-12-14T14:37:00Z | 2026-12-15T15:35:00Z | 1498 | 1 | 0 | 0 | 0 |
| POWER | 1 | spot | Bitget | POWERUSDT | orderbook_ask_bids | range=2 | 2026-12-14T14:37:00Z | 2026-12-15T15:35:00Z | 1498 | 1 | 0 | 0 | 0 |
| POWER | 1 | spot | Bitget | POWERUSDT | orderbook_ask_bids | range=5 | 2026-12-14T14:37:00Z | 2026-12-15T15:35:00Z | 1498 | 1 | 0 | 0 | 0 |
| POWER | 1 | spot | Bitget | POWERUSDT | orderbook_ask_bids | range=10 | 2026-12-14T14:37:00Z | 2026-12-15T15:35:00Z | 1498 | 1 | 0 | 0 | 0 |
| POWER | 1 | spot | Gate | POWER_USDT | price_ohlc | — | 2026-12-14T14:36:00Z | 2026-12-15T15:35:00Z | 1500 | 0 | 0 | 0 | 0 |
| POWER | 1 | spot | Gate | POWER_USDT | taker_buy_sell_usd | — | 2026-12-14T14:36:00Z | 2026-12-15T15:35:00Z | 1353 | 0 | 0 | 0 | 0 |
| POWER | 1 | spot | Gate | POWER_USDT | orderbook_ask_bids | range=1 | 2026-12-14T14:37:00Z | 2026-12-15T15:35:00Z | 1498 | 1 | 0 | 0 | 0 |
| POWER | 1 | spot | Gate | POWER_USDT | orderbook_ask_bids | range=2 | 2026-12-14T14:37:00Z | 2026-12-15T15:35:00Z | 1498 | 1 | 0 | 0 | 0 |
| POWER | 1 | spot | Gate | POWER_USDT | orderbook_ask_bids | range=5 | 2026-12-14T14:37:00Z | 2026-12-15T15:35:00Z | 1498 | 1 | 0 | 0 | 0 |
| POWER | 1 | spot | Gate | POWER_USDT | orderbook_ask_bids | range=10 | 2026-12-14T14:37:00Z | 2026-12-15T15:35:00Z | 1498 | 1 | 0 | 0 | 0 |
| BASED | 1 | futures | Aster | BASEDUSDT | price_ohlc | — | 2026-12-14T17:14:00Z | 2026-12-15T18:06:00Z | 1480 | 7 | 0 | 0 | 0 |
| BASED | 1 | futures | Aster | BASEDUSDT | open_interest_ohlc_usd | — | 2026-12-14T17:07:00Z | 2026-12-15T18:06:00Z | 1500 | 0 | 0 | 0 | 0 |
| BASED | 1 | futures | Aster | BASEDUSDT | liquidation_usd | — | 2026-12-14T17:07:00Z | 2026-12-15T18:06:00Z | 1500 | 0 | 0 | 0 | 0 |
| BASED | 1 | futures | Aster | BASEDUSDT | taker_buy_sell_usd | — | 2026-12-14T17:07:00Z | 2026-12-15T18:06:00Z | 1500 | 0 | 0 | 0 | 0 |
| BASED | 1 | futures | Aster | BASEDUSDT | orderbook_ask_bids | range=1 | 2026-12-14T17:07:00Z | 2026-12-15T18:06:00Z | 1499 | 0 | 0 | 0 | 0 |
| BASED | 1 | futures | Aster | BASEDUSDT | orderbook_ask_bids | range=2 | 2026-12-14T17:07:00Z | 2026-12-15T18:06:00Z | 1499 | 0 | 0 | 0 | 0 |
| BASED | 1 | futures | Aster | BASEDUSDT | orderbook_ask_bids | range=5 | 2026-12-14T17:07:00Z | 2026-12-15T18:06:00Z | 1499 | 0 | 0 | 0 | 0 |
| BASED | 1 | futures | Aster | BASEDUSDT | orderbook_ask_bids | range=10 | 2026-12-14T17:07:00Z | 2026-12-15T18:06:00Z | 1499 | 0 | 0 | 0 | 0 |
| BASED | 1 | futures | Binance | BASEDUSDT | price_ohlc | — | 2026-12-14T17:07:00Z | 2026-12-15T18:06:00Z | 1500 | 0 | 0 | 0 | 0 |
| BASED | 1 | futures | Binance | BASEDUSDT | open_interest_ohlc_usd | — | 2026-12-14T17:07:00Z | 2026-12-15T18:06:00Z | 1500 | 0 | 0 | 0 | 0 |
| BASED | 1 | futures | Binance | BASEDUSDT | liquidation_usd | — | 2026-12-14T17:07:00Z | 2026-12-15T18:06:00Z | 1500 | 0 | 0 | 0 | 0 |
| BASED | 1 | futures | Binance | BASEDUSDT | taker_buy_sell_usd | — | 2026-12-14T17:07:00Z | 2026-12-15T18:06:00Z | 1500 | 0 | 0 | 0 | 0 |
| BASED | 1 | futures | Binance | BASEDUSDT | orderbook_ask_bids | range=1 | 2026-12-14T17:07:00Z | 2026-12-15T18:06:00Z | 1500 | 0 | 0 | 0 | 0 |
| BASED | 1 | futures | Binance | BASEDUSDT | orderbook_ask_bids | range=2 | 2026-12-14T17:07:00Z | 2026-12-15T18:06:00Z | 1499 | 0 | 0 | 0 | 0 |
| BASED | 1 | futures | Binance | BASEDUSDT | orderbook_ask_bids | range=5 | 2026-12-14T17:07:00Z | 2026-12-15T18:06:00Z | 1499 | 0 | 0 | 0 | 0 |
| BASED | 1 | futures | Binance | BASEDUSDT | orderbook_ask_bids | range=10 | 2026-12-14T17:07:00Z | 2026-12-15T18:06:00Z | 1500 | 0 | 0 | 0 | 0 |
| BASED | 1 | futures | BingX | BASED-USDT | price_ohlc | — | 2026-12-14T17:07:00Z | 2026-12-15T18:06:00Z | 1500 | 0 | 0 | 0 | 0 |
| BASED | 1 | futures | BingX | BASED-USDT | open_interest_ohlc_usd | — | 2026-12-14T17:07:00Z | 2026-12-15T18:06:00Z | 1500 | 0 | 0 | 0 | 0 |
| BASED | 1 | futures | BingX | BASED-USDT | liquidation_usd | — | 2026-12-14T17:07:00Z | 2026-12-15T18:06:00Z | 1500 | 0 | 0 | 0 | 0 |
| BASED | 1 | futures | BingX | BASED-USDT | taker_buy_sell_usd | — | 2026-12-14T17:07:00Z | 2026-12-15T18:06:00Z | 1500 | 0 | 0 | 0 | 0 |
| BASED | 1 | futures | BingX | BASED-USDT | orderbook_ask_bids | range=1 | 2026-12-14T17:07:00Z | 2026-12-15T18:06:00Z | 1499 | 0 | 0 | 0 | 0 |
| BASED | 1 | futures | BingX | BASED-USDT | orderbook_ask_bids | range=2 | 2026-12-14T17:07:00Z | 2026-12-15T18:06:00Z | 1499 | 0 | 0 | 0 | 0 |
| BASED | 1 | futures | BingX | BASED-USDT | orderbook_ask_bids | range=5 | 2026-12-14T17:07:00Z | 2026-12-15T18:06:00Z | 1499 | 0 | 0 | 0 | 0 |
| BASED | 1 | futures | BingX | BASED-USDT | orderbook_ask_bids | range=10 | 2026-12-14T17:07:00Z | 2026-12-15T18:06:00Z | 1499 | 0 | 0 | 0 | 0 |
| BASED | 1 | futures | Bitget | BASEDUSDT_UMCBL | price_ohlc | — | 2026-12-14T17:09:00Z | 2026-12-15T18:06:00Z | 1498 | 2 | 0 | 0 | 0 |
| BASED | 1 | futures | Bitget | BASEDUSDT_UMCBL | open_interest_ohlc_usd | — | 2026-12-14T17:07:00Z | 2026-12-15T18:06:00Z | 1500 | 0 | 0 | 0 | 0 |
| BASED | 1 | futures | Bitget | BASEDUSDT_UMCBL | liquidation_usd | — | 2026-12-14T17:07:00Z | 2026-12-15T18:06:00Z | 1500 | 0 | 0 | 0 | 0 |
| BASED | 1 | futures | Bitget | BASEDUSDT_UMCBL | taker_buy_sell_usd | — | 2026-12-14T17:07:00Z | 2026-12-15T18:06:00Z | 1500 | 0 | 0 | 0 | 0 |
| BASED | 1 | futures | Bitget | BASEDUSDT_UMCBL | orderbook_ask_bids | range=1 | 2026-12-14T17:07:00Z | 2026-12-15T18:06:00Z | 1499 | 0 | 0 | 0 | 0 |
| BASED | 1 | futures | Bitget | BASEDUSDT_UMCBL | orderbook_ask_bids | range=2 | 2026-12-14T17:07:00Z | 2026-12-15T18:06:00Z | 1499 | 0 | 0 | 0 | 0 |
| BASED | 1 | futures | Bitget | BASEDUSDT_UMCBL | orderbook_ask_bids | range=5 | 2026-12-14T17:07:00Z | 2026-12-15T18:06:00Z | 1499 | 0 | 0 | 0 | 0 |
| BASED | 1 | futures | Bitget | BASEDUSDT_UMCBL | orderbook_ask_bids | range=10 | 2026-12-14T17:07:00Z | 2026-12-15T18:06:00Z | 1499 | 0 | 0 | 0 | 0 |
| BASED | 1 | futures | Bitunix | BASEDUSDT | price_ohlc | — | 2026-12-14T17:07:00Z | 2026-12-15T18:06:00Z | 1500 | 0 | 0 | 0 | 0 |
| BASED | 1 | futures | Bitunix | BASEDUSDT | open_interest_ohlc_usd | — | 2026-12-14T17:07:00Z | 2026-12-15T18:06:00Z | 1500 | 0 | 0 | 0 | 0 |
| BASED | 1 | futures | Bitunix | BASEDUSDT | liquidation_usd | — | 2026-12-14T17:07:00Z | 2026-12-15T18:06:00Z | 1500 | 0 | 0 | 0 | 0 |
| BASED | 1 | futures | Bitunix | BASEDUSDT | taker_buy_sell_usd | — | 2026-12-14T17:07:00Z | 2026-12-15T18:06:00Z | 1500 | 0 | 0 | 0 | 0 |
| BASED | 1 | futures | Bitunix | BASEDUSDT | orderbook_ask_bids | range=1 | 2026-12-14T17:07:00Z | 2026-12-15T18:06:00Z | 1499 | 0 | 0 | 0 | 0 |
| BASED | 1 | futures | Bitunix | BASEDUSDT | orderbook_ask_bids | range=2 | 2026-12-14T17:07:00Z | 2026-12-15T18:06:00Z | 1499 | 0 | 0 | 0 | 0 |
| BASED | 1 | futures | Bitunix | BASEDUSDT | orderbook_ask_bids | range=5 | 2026-12-14T17:07:00Z | 2026-12-15T18:06:00Z | 1499 | 0 | 0 | 0 | 0 |
| BASED | 1 | futures | Bitunix | BASEDUSDT | orderbook_ask_bids | range=10 | 2026-12-14T17:07:00Z | 2026-12-15T18:06:00Z | 1499 | 0 | 0 | 0 | 0 |
| BASED | 1 | futures | Bybit | BASEDUSDT | price_ohlc | — | 2026-12-14T17:07:00Z | 2026-12-15T18:06:00Z | 1500 | 0 | 0 | 0 | 0 |
| BASED | 1 | futures | Bybit | BASEDUSDT | open_interest_ohlc_usd | — | 2026-12-14T17:07:00Z | 2026-12-15T18:06:00Z | 1500 | 0 | 0 | 0 | 0 |
| BASED | 1 | futures | Bybit | BASEDUSDT | liquidation_usd | — | 2026-12-14T17:07:00Z | 2026-12-15T18:06:00Z | 1500 | 0 | 0 | 0 | 0 |
| BASED | 1 | futures | Bybit | BASEDUSDT | taker_buy_sell_usd | — | 2026-12-14T17:07:00Z | 2026-12-15T18:06:00Z | 1500 | 0 | 0 | 0 | 0 |
| BASED | 1 | futures | Bybit | BASEDUSDT | orderbook_ask_bids | range=1 | 2026-12-14T17:07:00Z | 2026-12-15T18:06:00Z | 1500 | 0 | 0 | 0 | 0 |
| BASED | 1 | futures | Bybit | BASEDUSDT | orderbook_ask_bids | range=2 | 2026-12-14T17:07:00Z | 2026-12-15T18:06:00Z | 1499 | 0 | 0 | 0 | 0 |
| BASED | 1 | futures | Bybit | BASEDUSDT | orderbook_ask_bids | range=5 | 2026-12-14T17:07:00Z | 2026-12-15T18:06:00Z | 1499 | 0 | 0 | 0 | 0 |
| BASED | 1 | futures | Bybit | BASEDUSDT | orderbook_ask_bids | range=10 | 2026-12-14T17:07:00Z | 2026-12-15T18:06:00Z | 1499 | 0 | 0 | 0 | 0 |
| BASED | 1 | futures | Crypto.com | BASEDUSD-PERP | price_ohlc | — | — | — | 0 | no data | 2 | 0 | 0 |
| BASED | 1 | futures | Crypto.com | BASEDUSD-PERP | open_interest_ohlc_usd | — | 2026-12-14T17:07:00Z | 2026-12-15T18:06:00Z | 1500 | 0 | 0 | 0 | 0 |
| BASED | 1 | futures | Crypto.com | BASEDUSD-PERP | liquidation_usd | — | 2026-12-14T17:07:00Z | 2026-12-15T18:06:00Z | 1500 | 0 | 0 | 0 | 0 |
| BASED | 1 | futures | Crypto.com | BASEDUSD-PERP | taker_buy_sell_usd | — | 2026-12-14T17:07:00Z | 2026-12-15T18:06:00Z | 1500 | 0 | 0 | 0 | 0 |
| BASED | 1 | futures | Crypto.com | BASEDUSD-PERP | orderbook_ask_bids | range=1 | — | — | 0 | no data | 2 | 0 | 0 |
| BASED | 1 | futures | Crypto.com | BASEDUSD-PERP | orderbook_ask_bids | range=2 | — | — | 0 | no data | 2 | 0 | 0 |
| BASED | 1 | futures | Crypto.com | BASEDUSD-PERP | orderbook_ask_bids | range=5 | — | — | 0 | no data | 2 | 0 | 0 |
| BASED | 1 | futures | Crypto.com | BASEDUSD-PERP | orderbook_ask_bids | range=10 | — | — | 0 | no data | 2 | 0 | 0 |
| BASED | 1 | futures | Extended | BASED-USD | price_ohlc | — | 2026-12-15T16:09:00Z | 2026-12-15T18:06:00Z | 118 | 1382 | 1 | 0 | 0 |
| BASED | 1 | futures | Extended | BASED-USD | open_interest_ohlc_usd | — | 2026-12-14T17:07:00Z | 2026-12-15T18:06:00Z | 1500 | 0 | 0 | 0 | 0 |
| BASED | 1 | futures | Extended | BASED-USD | liquidation_usd | — | 2026-12-14T17:07:00Z | 2026-12-15T18:06:00Z | 1500 | 0 | 0 | 0 | 0 |
| BASED | 1 | futures | Extended | BASED-USD | taker_buy_sell_usd | — | 2026-12-14T17:07:00Z | 2026-12-15T18:06:00Z | 1500 | 0 | 0 | 0 | 0 |
| BASED | 1 | futures | Extended | BASED-USD | orderbook_ask_bids | range=1 | — | — | 0 | no data | 2 | 0 | 0 |
| BASED | 1 | futures | Extended | BASED-USD | orderbook_ask_bids | range=2 | — | — | 0 | no data | 2 | 0 | 0 |
| BASED | 1 | futures | Extended | BASED-USD | orderbook_ask_bids | range=5 | — | — | 0 | no data | 2 | 0 | 0 |
| BASED | 1 | futures | Extended | BASED-USD | orderbook_ask_bids | range=10 | — | — | 0 | no data | 2 | 0 | 0 |
| BASED | 1 | futures | Gate | BASED_USDT | price_ohlc | — | 2026-12-14T17:07:00Z | 2026-12-15T18:06:00Z | 1500 | 0 | 0 | 0 | 0 |
| BASED | 1 | futures | Gate | BASED_USDT | open_interest_ohlc_usd | — | 2026-12-14T17:07:00Z | 2026-12-15T18:06:00Z | 1500 | 0 | 0 | 0 | 0 |
| BASED | 1 | futures | Gate | BASED_USDT | liquidation_usd | — | 2026-12-14T17:07:00Z | 2026-12-15T18:06:00Z | 1500 | 0 | 0 | 0 | 0 |
| BASED | 1 | futures | Gate | BASED_USDT | taker_buy_sell_usd | — | 2026-12-14T17:07:00Z | 2026-12-15T18:06:00Z | 1500 | 0 | 0 | 0 | 0 |
| BASED | 1 | futures | Gate | BASED_USDT | orderbook_ask_bids | range=1 | 2026-12-14T17:07:00Z | 2026-12-15T18:06:00Z | 1499 | 0 | 0 | 0 | 0 |
| BASED | 1 | futures | Gate | BASED_USDT | orderbook_ask_bids | range=2 | 2026-12-14T17:07:00Z | 2026-12-15T18:06:00Z | 1499 | 0 | 0 | 0 | 0 |
| BASED | 1 | futures | Gate | BASED_USDT | orderbook_ask_bids | range=5 | 2026-12-14T17:07:00Z | 2026-12-15T18:06:00Z | 1499 | 0 | 0 | 0 | 0 |
| BASED | 1 | futures | Gate | BASED_USDT | orderbook_ask_bids | range=10 | 2026-12-14T17:07:00Z | 2026-12-15T18:06:00Z | 1499 | 0 | 0 | 0 | 0 |
| BASED | 1 | futures | Hotcoin | BASEDUSDT | price_ohlc | — | 2026-12-14T17:07:00Z | 2026-12-15T18:06:00Z | 1500 | 0 | 0 | 0 | 0 |
| BASED | 1 | futures | Hotcoin | BASEDUSDT | open_interest_ohlc_usd | — | 2026-12-14T17:07:00Z | 2026-12-15T18:06:00Z | 1500 | 0 | 0 | 0 | 0 |
| BASED | 1 | futures | Hotcoin | BASEDUSDT | liquidation_usd | — | 2026-12-14T17:07:00Z | 2026-12-15T18:06:00Z | 1500 | 0 | 0 | 0 | 0 |
| BASED | 1 | futures | Hotcoin | BASEDUSDT | taker_buy_sell_usd | — | 2026-12-14T17:07:00Z | 2026-12-15T18:06:00Z | 1500 | 0 | 0 | 0 | 0 |
| BASED | 1 | futures | Hotcoin | BASEDUSDT | orderbook_ask_bids | range=1 | — | — | 0 | no data | 2 | 0 | 0 |
| BASED | 1 | futures | Hotcoin | BASEDUSDT | orderbook_ask_bids | range=2 | — | — | 0 | no data | 2 | 0 | 0 |
| BASED | 1 | futures | Hotcoin | BASEDUSDT | orderbook_ask_bids | range=5 | — | — | 0 | no data | 2 | 0 | 0 |
| BASED | 1 | futures | Hotcoin | BASEDUSDT | orderbook_ask_bids | range=10 | — | — | 0 | no data | 2 | 0 | 0 |
| BASED | 1 | futures | KuCoin | BASEDUSDTM | price_ohlc | — | 2026-12-14T17:07:00Z | 2026-12-15T18:06:00Z | 1500 | 0 | 0 | 0 | 0 |
| BASED | 1 | futures | KuCoin | BASEDUSDTM | open_interest_ohlc_usd | — | 2026-12-14T17:07:00Z | 2026-12-15T18:06:00Z | 1500 | 0 | 0 | 0 | 0 |
| BASED | 1 | futures | KuCoin | BASEDUSDTM | liquidation_usd | — | 2026-12-14T17:07:00Z | 2026-12-15T18:06:00Z | 1500 | 0 | 0 | 0 | 0 |
| BASED | 1 | futures | KuCoin | BASEDUSDTM | taker_buy_sell_usd | — | 2026-12-14T17:07:00Z | 2026-12-15T18:06:00Z | 1500 | 0 | 0 | 0 | 0 |
| BASED | 1 | futures | KuCoin | BASEDUSDTM | orderbook_ask_bids | range=1 | 2026-12-14T17:07:00Z | 2026-12-15T18:06:00Z | 1499 | 0 | 0 | 0 | 0 |
| BASED | 1 | futures | KuCoin | BASEDUSDTM | orderbook_ask_bids | range=2 | 2026-12-14T17:07:00Z | 2026-12-15T18:06:00Z | 1499 | 0 | 0 | 0 | 0 |
| BASED | 1 | futures | KuCoin | BASEDUSDTM | orderbook_ask_bids | range=5 | 2026-12-14T17:07:00Z | 2026-12-15T18:06:00Z | 1499 | 0 | 0 | 0 | 0 |
| BASED | 1 | futures | KuCoin | BASEDUSDTM | orderbook_ask_bids | range=10 | 2026-12-14T17:07:00Z | 2026-12-15T18:06:00Z | 1499 | 0 | 0 | 0 | 0 |
| BASED | 1 | futures | LBank | BASEDUSDT | price_ohlc | — | 2026-12-14T17:07:00Z | 2026-12-15T09:46:00Z | 1000 | 0 | 1 | 0 | 0 |
| BASED | 1 | futures | LBank | BASEDUSDT | open_interest_ohlc_usd | — | — | — | 0 | no data | 2 | 0 | 0 |
| BASED | 1 | futures | LBank | BASEDUSDT | liquidation_usd | — | 2026-12-14T17:07:00Z | 2026-12-15T18:06:00Z | 1500 | 0 | 0 | 0 | 0 |
| BASED | 1 | futures | LBank | BASEDUSDT | taker_buy_sell_usd | — | 2026-12-14T17:07:00Z | 2026-12-15T18:06:00Z | 1500 | 0 | 0 | 0 | 0 |
| BASED | 1 | futures | LBank | BASEDUSDT | orderbook_ask_bids | range=1 | 2026-12-14T17:07:00Z | 2026-12-15T18:06:00Z | 1499 | 0 | 0 | 0 | 0 |
| BASED | 1 | futures | LBank | BASEDUSDT | orderbook_ask_bids | range=2 | 2026-12-14T17:07:00Z | 2026-12-15T18:06:00Z | 1499 | 0 | 0 | 0 | 0 |
| BASED | 1 | futures | LBank | BASEDUSDT | orderbook_ask_bids | range=5 | 2026-12-14T17:07:00Z | 2026-12-15T18:06:00Z | 1499 | 0 | 0 | 0 | 0 |
| BASED | 1 | futures | LBank | BASEDUSDT | orderbook_ask_bids | range=10 | 2026-12-14T17:07:00Z | 2026-12-15T18:06:00Z | 1499 | 0 | 0 | 0 | 0 |
| BASED | 1 | futures | MEXC | BASED_USDT | price_ohlc | — | 2026-12-14T17:07:00Z | 2026-12-15T18:06:00Z | 1500 | 0 | 0 | 0 | 0 |
| BASED | 1 | futures | MEXC | BASED_USDT | open_interest_ohlc_usd | — | 2026-12-14T17:07:00Z | 2026-12-15T18:06:00Z | 1500 | 0 | 0 | 0 | 0 |
| BASED | 1 | futures | MEXC | BASED_USDT | liquidation_usd | — | 2026-12-14T17:07:00Z | 2026-12-15T18:06:00Z | 1500 | 0 | 0 | 0 | 0 |
| BASED | 1 | futures | MEXC | BASED_USDT | taker_buy_sell_usd | — | 2026-12-14T17:07:00Z | 2026-12-15T18:06:00Z | 1500 | 0 | 0 | 0 | 0 |
| BASED | 1 | futures | MEXC | BASED_USDT | orderbook_ask_bids | range=1 | 2026-12-14T17:07:00Z | 2026-12-15T18:06:00Z | 1499 | 0 | 0 | 0 | 0 |
| BASED | 1 | futures | MEXC | BASED_USDT | orderbook_ask_bids | range=2 | 2026-12-14T17:07:00Z | 2026-12-15T18:06:00Z | 1499 | 0 | 0 | 0 | 0 |
| BASED | 1 | futures | MEXC | BASED_USDT | orderbook_ask_bids | range=5 | 2026-12-14T17:07:00Z | 2026-12-15T18:06:00Z | 1499 | 0 | 0 | 0 | 0 |
| BASED | 1 | futures | MEXC | BASED_USDT | orderbook_ask_bids | range=10 | 2026-12-14T17:07:00Z | 2026-12-15T18:06:00Z | 1499 | 0 | 0 | 0 | 0 |
| BASED | 1 | futures | OKX | BASED-USDT-SWAP | price_ohlc | — | 2026-12-14T17:07:00Z | 2026-12-15T18:06:00Z | 1500 | 0 | 0 | 0 | 0 |
| BASED | 1 | futures | OKX | BASED-USDT-SWAP | open_interest_ohlc_usd | — | 2026-12-14T17:07:00Z | 2026-12-15T18:06:00Z | 1500 | 0 | 0 | 0 | 0 |
| BASED | 1 | futures | OKX | BASED-USDT-SWAP | liquidation_usd | — | 2026-12-14T17:07:00Z | 2026-12-15T18:06:00Z | 1500 | 0 | 0 | 0 | 0 |
| BASED | 1 | futures | OKX | BASED-USDT-SWAP | taker_buy_sell_usd | — | 2026-12-14T17:07:00Z | 2026-12-15T18:06:00Z | 1500 | 0 | 0 | 0 | 0 |
| BASED | 1 | futures | OKX | BASED-USDT-SWAP | orderbook_ask_bids | range=1 | 2026-12-14T17:07:00Z | 2026-12-15T18:06:00Z | 1500 | 0 | 0 | 0 | 0 |
| BASED | 1 | futures | OKX | BASED-USDT-SWAP | orderbook_ask_bids | range=2 | 2026-12-14T17:07:00Z | 2026-12-15T18:06:00Z | 1499 | 0 | 0 | 0 | 0 |
| BASED | 1 | futures | OKX | BASED-USDT-SWAP | orderbook_ask_bids | range=5 | 2026-12-14T17:07:00Z | 2026-12-15T18:06:00Z | 1499 | 0 | 0 | 0 | 0 |
| BASED | 1 | futures | OKX | BASED-USDT-SWAP | orderbook_ask_bids | range=10 | 2026-12-14T17:07:00Z | 2026-12-15T18:06:00Z | 1499 | 0 | 0 | 0 | 0 |
| BASED | 1 | futures | WhiteBIT | BASED_PERP | price_ohlc | — | 2026-12-14T17:07:00Z | 2026-12-15T18:06:00Z | 1500 | 0 | 0 | 0 | 0 |
| BASED | 1 | futures | WhiteBIT | BASED_PERP | open_interest_ohlc_usd | — | 2026-12-14T17:07:00Z | 2026-12-15T18:06:00Z | 1500 | 0 | 0 | 0 | 0 |
| BASED | 1 | futures | WhiteBIT | BASED_PERP | liquidation_usd | — | 2026-12-14T17:07:00Z | 2026-12-15T18:06:00Z | 1500 | 0 | 0 | 0 | 0 |
| BASED | 1 | futures | WhiteBIT | BASED_PERP | taker_buy_sell_usd | — | 2026-12-14T17:07:00Z | 2026-12-15T18:06:00Z | 1500 | 0 | 0 | 0 | 0 |
| BASED | 1 | futures | WhiteBIT | BASED_PERP | orderbook_ask_bids | range=1 | 2026-12-14T17:07:00Z | 2026-12-15T18:06:00Z | 1499 | 0 | 0 | 0 | 0 |
| BASED | 1 | futures | WhiteBIT | BASED_PERP | orderbook_ask_bids | range=2 | 2026-12-14T17:07:00Z | 2026-12-15T18:06:00Z | 1499 | 0 | 0 | 0 | 0 |
| BASED | 1 | futures | WhiteBIT | BASED_PERP | orderbook_ask_bids | range=5 | 2026-12-14T17:07:00Z | 2026-12-15T18:06:00Z | 1499 | 0 | 0 | 0 | 0 |
| BASED | 1 | futures | WhiteBIT | BASED_PERP | orderbook_ask_bids | range=10 | 2026-12-14T17:07:00Z | 2026-12-15T18:06:00Z | 1499 | 0 | 0 | 0 | 0 |
| BASED | 1 | spot | Binance Alpha | BASED_USDT | price_ohlc | — | 2026-12-14T17:07:00Z | 2026-12-15T18:06:00Z | 1500 | 0 | 0 | 0 | 0 |
| BASED | 1 | spot | Binance Alpha | BASED_USDT | taker_buy_sell_usd | — | 2026-12-14T17:07:00Z | 2026-12-15T18:06:00Z | 462 | 0 | 0 | 0 | 0 |
| BASED | 1 | spot | Binance Alpha | BASED_USDT | orderbook_ask_bids | range=1 | — | — | 0 | no data | 2 | 0 | 0 |
| BASED | 1 | spot | Binance Alpha | BASED_USDT | orderbook_ask_bids | range=2 | — | — | 0 | no data | 2 | 0 | 0 |
| BASED | 1 | spot | Binance Alpha | BASED_USDT | orderbook_ask_bids | range=5 | — | — | 0 | no data | 2 | 0 | 0 |
| BASED | 1 | spot | Binance Alpha | BASED_USDT | orderbook_ask_bids | range=10 | — | — | 0 | no data | 2 | 0 | 0 |
| BASED | 1 | spot | Binance Alpha | BASED_USDC | price_ohlc | — | 2026-12-14T17:07:00Z | 2026-12-15T18:06:00Z | 1494 | 0 | 0 | 0 | 0 |
| BASED | 1 | spot | Binance Alpha | BASED_USDC | taker_buy_sell_usd | — | 2026-12-14T17:07:00Z | 2026-12-15T18:04:00Z | 69 | 0 | 0 | 0 | 0 |
| BASED | 1 | spot | Binance Alpha | BASED_USDC | orderbook_ask_bids | range=1 | — | — | 0 | no data | 2 | 0 | 0 |
| BASED | 1 | spot | Binance Alpha | BASED_USDC | orderbook_ask_bids | range=2 | — | — | 0 | no data | 2 | 0 | 0 |
| BASED | 1 | spot | Binance Alpha | BASED_USDC | orderbook_ask_bids | range=5 | — | — | 0 | no data | 2 | 0 | 0 |
| BASED | 1 | spot | Binance Alpha | BASED_USDC | orderbook_ask_bids | range=10 | — | — | 0 | no data | 2 | 0 | 0 |
| BASED | 1 | spot | Bybit | BASEDUSDT | price_ohlc | — | 2026-12-14T17:07:00Z | 2026-12-15T18:06:00Z | 1500 | 0 | 0 | 0 | 0 |
| BASED | 1 | spot | Bybit | BASEDUSDT | taker_buy_sell_usd | — | 2026-12-14T17:08:00Z | 2026-12-15T18:06:00Z | 1104 | 1 | 0 | 0 | 0 |
| BASED | 1 | spot | Bybit | BASEDUSDT | orderbook_ask_bids | range=1 | 2026-12-14T17:07:00Z | 2026-12-15T18:06:00Z | 1500 | 0 | 0 | 0 | 0 |
| BASED | 1 | spot | Bybit | BASEDUSDT | orderbook_ask_bids | range=2 | 2026-12-14T17:07:00Z | 2026-12-15T18:06:00Z | 1500 | 0 | 0 | 0 | 1 |
| BASED | 1 | spot | Bybit | BASEDUSDT | orderbook_ask_bids | range=5 | 2026-12-14T17:07:00Z | 2026-12-15T18:06:00Z | 1500 | 0 | 0 | 0 | 0 |
| BASED | 1 | spot | Bybit | BASEDUSDT | orderbook_ask_bids | range=10 | 2026-12-14T17:07:00Z | 2026-12-15T18:06:00Z | 1500 | 0 | 0 | 0 | 0 |
| BASED | 1 | spot | Crypto.com | BASED_USD | price_ohlc | — | — | — | 0 | no data | 2 | 0 | 0 |
| BASED | 1 | spot | Crypto.com | BASED_USD | taker_buy_sell_usd | — | — | — | 0 | no data | 2 | 0 | 2 |
| BASED | 1 | spot | Crypto.com | BASED_USD | orderbook_ask_bids | range=1 | 2026-12-14T17:07:00Z | 2026-12-15T18:06:00Z | 1500 | 0 | 0 | 0 | 0 |
| BASED | 1 | spot | Crypto.com | BASED_USD | orderbook_ask_bids | range=2 | 2026-12-14T17:07:00Z | 2026-12-15T18:06:00Z | 1500 | 0 | 0 | 0 | 0 |
| BASED | 1 | spot | Crypto.com | BASED_USD | orderbook_ask_bids | range=5 | 2026-12-14T17:07:00Z | 2026-12-15T18:06:00Z | 1500 | 0 | 0 | 0 | 0 |
| BASED | 1 | spot | Crypto.com | BASED_USD | orderbook_ask_bids | range=10 | 2026-12-14T17:07:00Z | 2026-12-15T18:06:00Z | 1500 | 0 | 0 | 0 | 0 |
| BASED | 1 | spot | Kraken | BASED/USD | price_ohlc | — | 2026-12-14T17:08:00Z | 2026-12-15T18:06:00Z | 1499 | 1 | 0 | 0 | 0 |
| BASED | 1 | spot | Kraken | BASED/USD | taker_buy_sell_usd | — | 2026-12-14T17:08:00Z | 2026-12-15T18:06:00Z | 450 | 1 | 0 | 0 | 0 |
| BASED | 1 | spot | Kraken | BASED/USD | orderbook_ask_bids | range=1 | 2026-12-14T17:07:00Z | 2026-12-15T18:06:00Z | 1500 | 0 | 0 | 0 | 0 |
| BASED | 1 | spot | Kraken | BASED/USD | orderbook_ask_bids | range=2 | 2026-12-14T17:07:00Z | 2026-12-15T18:06:00Z | 1500 | 0 | 0 | 0 | 1 |
| BASED | 1 | spot | Kraken | BASED/USD | orderbook_ask_bids | range=5 | 2026-12-14T17:07:00Z | 2026-12-15T18:06:00Z | 1500 | 0 | 0 | 0 | 0 |
| BASED | 1 | spot | Kraken | BASED/USD | orderbook_ask_bids | range=10 | 2026-12-14T17:07:00Z | 2026-12-15T18:06:00Z | 1500 | 0 | 0 | 0 | 0 |
| BASED | 1 | spot | OKX | BASED-USDT | price_ohlc | — | 2026-12-14T17:07:00Z | 2026-12-15T18:06:00Z | 1500 | 0 | 0 | 0 | 0 |
| BASED | 1 | spot | OKX | BASED-USDT | taker_buy_sell_usd | — | 2026-12-14T17:08:00Z | 2026-12-15T18:06:00Z | 1100 | 1 | 0 | 0 | 0 |
| BASED | 1 | spot | OKX | BASED-USDT | orderbook_ask_bids | range=1 | 2026-12-14T17:07:00Z | 2026-12-15T18:06:00Z | 1500 | 0 | 0 | 0 | 0 |
| BASED | 1 | spot | OKX | BASED-USDT | orderbook_ask_bids | range=2 | 2026-12-14T17:07:00Z | 2026-12-15T18:06:00Z | 1500 | 0 | 0 | 0 | 0 |
| BASED | 1 | spot | OKX | BASED-USDT | orderbook_ask_bids | range=5 | 2026-12-14T17:07:00Z | 2026-12-15T18:06:00Z | 1500 | 0 | 0 | 0 | 0 |
| BASED | 1 | spot | OKX | BASED-USDT | orderbook_ask_bids | range=10 | 2026-12-14T17:07:00Z | 2026-12-15T18:06:00Z | 1500 | 0 | 0 | 0 | 0 |
| CLO | 1 | futures | Aster | CLOUSDT | price_ohlc | — | 2026-12-15T03:01:00Z | 2026-12-16T04:00:00Z | 1500 | 0 | 0 | 0 | 0 |
| CLO | 1 | futures | Aster | CLOUSDT | open_interest_ohlc_usd | — | 2026-12-15T03:01:00Z | 2026-12-16T04:00:00Z | 1500 | 0 | 0 | 0 | 0 |
| CLO | 1 | futures | Aster | CLOUSDT | liquidation_usd | — | 2026-12-15T03:01:00Z | 2026-12-16T04:00:00Z | 1500 | 0 | 0 | 0 | 0 |
| CLO | 1 | futures | Aster | CLOUSDT | taker_buy_sell_usd | — | 2026-12-15T03:01:00Z | 2026-12-16T04:00:00Z | 1500 | 0 | 0 | 0 | 0 |
| CLO | 1 | futures | Aster | CLOUSDT | orderbook_ask_bids | range=1 | 2026-12-15T03:02:00Z | 2026-12-16T04:00:00Z | 1499 | 1 | 0 | 0 | 0 |
| CLO | 1 | futures | Aster | CLOUSDT | orderbook_ask_bids | range=2 | 2026-12-15T03:02:00Z | 2026-12-16T04:00:00Z | 1499 | 1 | 0 | 0 | 0 |
| CLO | 1 | futures | Aster | CLOUSDT | orderbook_ask_bids | range=5 | 2026-12-15T03:02:00Z | 2026-12-16T04:00:00Z | 1499 | 1 | 0 | 0 | 0 |
| CLO | 1 | futures | Aster | CLOUSDT | orderbook_ask_bids | range=10 | 2026-12-15T03:02:00Z | 2026-12-16T04:00:00Z | 1499 | 1 | 0 | 0 | 0 |
| CLO | 1 | futures | Binance | CLOUSDT | price_ohlc | — | 2026-12-15T03:01:00Z | 2026-12-16T04:00:00Z | 1500 | 0 | 0 | 0 | 0 |
| CLO | 1 | futures | Binance | CLOUSDT | open_interest_ohlc_usd | — | 2026-12-15T03:01:00Z | 2026-12-16T04:00:00Z | 1500 | 0 | 0 | 0 | 0 |
| CLO | 1 | futures | Binance | CLOUSDT | liquidation_usd | — | 2026-12-15T03:01:00Z | 2026-12-16T04:00:00Z | 1500 | 0 | 0 | 0 | 0 |
| CLO | 1 | futures | Binance | CLOUSDT | taker_buy_sell_usd | — | 2026-12-15T03:01:00Z | 2026-12-16T04:00:00Z | 1500 | 0 | 0 | 0 | 0 |
| CLO | 1 | futures | Binance | CLOUSDT | orderbook_ask_bids | range=1 | 2026-12-15T03:01:00Z | 2026-12-16T04:00:00Z | 1500 | 0 | 0 | 0 | 0 |
| CLO | 1 | futures | Binance | CLOUSDT | orderbook_ask_bids | range=2 | 2026-12-15T03:02:00Z | 2026-12-16T04:00:00Z | 1499 | 1 | 0 | 0 | 0 |
| CLO | 1 | futures | Binance | CLOUSDT | orderbook_ask_bids | range=5 | 2026-12-15T03:01:00Z | 2026-12-16T04:00:00Z | 1500 | 0 | 0 | 0 | 0 |
| CLO | 1 | futures | Binance | CLOUSDT | orderbook_ask_bids | range=10 | 2026-12-15T03:01:00Z | 2026-12-16T04:00:00Z | 1500 | 0 | 0 | 0 | 0 |
| CLO | 1 | futures | BingX | CLO-USDT | price_ohlc | — | 2026-12-15T03:01:00Z | 2026-12-16T04:00:00Z | 1500 | 0 | 0 | 0 | 0 |
| CLO | 1 | futures | BingX | CLO-USDT | open_interest_ohlc_usd | — | 2026-12-15T03:01:00Z | 2026-12-16T04:00:00Z | 1500 | 0 | 0 | 0 | 0 |
| CLO | 1 | futures | BingX | CLO-USDT | liquidation_usd | — | 2026-12-15T03:01:00Z | 2026-12-16T04:00:00Z | 1500 | 0 | 0 | 0 | 0 |
| CLO | 1 | futures | BingX | CLO-USDT | taker_buy_sell_usd | — | 2026-12-15T03:01:00Z | 2026-12-16T04:00:00Z | 1500 | 0 | 0 | 0 | 0 |
| CLO | 1 | futures | BingX | CLO-USDT | orderbook_ask_bids | range=1 | 2026-12-15T03:02:00Z | 2026-12-16T04:00:00Z | 1499 | 1 | 0 | 0 | 0 |
| CLO | 1 | futures | BingX | CLO-USDT | orderbook_ask_bids | range=2 | 2026-12-15T03:02:00Z | 2026-12-16T04:00:00Z | 1499 | 1 | 0 | 0 | 0 |
| CLO | 1 | futures | BingX | CLO-USDT | orderbook_ask_bids | range=5 | 2026-12-15T03:02:00Z | 2026-12-16T04:00:00Z | 1499 | 1 | 0 | 0 | 0 |
| CLO | 1 | futures | BingX | CLO-USDT | orderbook_ask_bids | range=10 | 2026-12-15T03:02:00Z | 2026-12-16T04:00:00Z | 1499 | 1 | 0 | 0 | 0 |
| CLO | 1 | futures | Bitunix | CLOUSDT | price_ohlc | — | 2026-12-15T03:01:00Z | 2026-12-16T04:00:00Z | 1500 | 0 | 0 | 0 | 0 |
| CLO | 1 | futures | Bitunix | CLOUSDT | open_interest_ohlc_usd | — | 2026-12-15T03:01:00Z | 2026-12-16T04:00:00Z | 1500 | 0 | 0 | 0 | 0 |
| CLO | 1 | futures | Bitunix | CLOUSDT | liquidation_usd | — | 2026-12-15T03:01:00Z | 2026-12-16T04:00:00Z | 1500 | 0 | 0 | 0 | 0 |
| CLO | 1 | futures | Bitunix | CLOUSDT | taker_buy_sell_usd | — | 2026-12-15T03:01:00Z | 2026-12-16T04:00:00Z | 1500 | 0 | 0 | 0 | 0 |
| CLO | 1 | futures | Bitunix | CLOUSDT | orderbook_ask_bids | range=1 | 2026-12-15T03:02:00Z | 2026-12-16T04:00:00Z | 1499 | 1 | 0 | 0 | 0 |
| CLO | 1 | futures | Bitunix | CLOUSDT | orderbook_ask_bids | range=2 | 2026-12-15T03:02:00Z | 2026-12-16T04:00:00Z | 1499 | 1 | 0 | 0 | 0 |
| CLO | 1 | futures | Bitunix | CLOUSDT | orderbook_ask_bids | range=5 | 2026-12-15T03:02:00Z | 2026-12-16T04:00:00Z | 1499 | 1 | 0 | 0 | 1 |
| CLO | 1 | futures | Bitunix | CLOUSDT | orderbook_ask_bids | range=10 | 2026-12-15T03:02:00Z | 2026-12-16T04:00:00Z | 1499 | 1 | 0 | 0 | 0 |
| CLO | 1 | futures | Bybit | CLOUSDT | price_ohlc | — | 2026-12-15T03:01:00Z | 2026-12-16T04:00:00Z | 1500 | 0 | 0 | 0 | 0 |
| CLO | 1 | futures | Bybit | CLOUSDT | open_interest_ohlc_usd | — | 2026-12-15T03:01:00Z | 2026-12-16T04:00:00Z | 1500 | 0 | 0 | 0 | 0 |
| CLO | 1 | futures | Bybit | CLOUSDT | liquidation_usd | — | 2026-12-15T03:01:00Z | 2026-12-16T04:00:00Z | 1500 | 0 | 0 | 0 | 0 |
| CLO | 1 | futures | Bybit | CLOUSDT | taker_buy_sell_usd | — | 2026-12-15T03:01:00Z | 2026-12-16T04:00:00Z | 1500 | 0 | 0 | 0 | 0 |
| CLO | 1 | futures | Bybit | CLOUSDT | orderbook_ask_bids | range=1 | 2026-12-15T03:01:00Z | 2026-12-16T04:00:00Z | 1500 | 0 | 0 | 0 | 0 |
| CLO | 1 | futures | Bybit | CLOUSDT | orderbook_ask_bids | range=2 | 2026-12-15T03:02:00Z | 2026-12-16T04:00:00Z | 1499 | 1 | 0 | 0 | 0 |
| CLO | 1 | futures | Bybit | CLOUSDT | orderbook_ask_bids | range=5 | 2026-12-15T03:01:00Z | 2026-12-16T04:00:00Z | 1500 | 0 | 0 | 0 | 0 |
| CLO | 1 | futures | Bybit | CLOUSDT | orderbook_ask_bids | range=10 | 2026-12-15T03:02:00Z | 2026-12-16T04:00:00Z | 1499 | 1 | 0 | 0 | 0 |
| CLO | 1 | futures | Gate | CLO_USDT | price_ohlc | — | 2026-12-15T03:56:00Z | 2026-12-16T04:00:00Z | 1180 | 55 | 0 | 0 | 0 |
| CLO | 1 | futures | Gate | CLO_USDT | open_interest_ohlc_usd | — | 2026-12-15T03:01:00Z | 2026-12-16T04:00:00Z | 1500 | 0 | 0 | 0 | 0 |
| CLO | 1 | futures | Gate | CLO_USDT | liquidation_usd | — | 2026-12-15T03:01:00Z | 2026-12-16T04:00:00Z | 1500 | 0 | 0 | 0 | 0 |
| CLO | 1 | futures | Gate | CLO_USDT | taker_buy_sell_usd | — | 2026-12-15T03:01:00Z | 2026-12-16T04:00:00Z | 1500 | 0 | 0 | 0 | 0 |
| CLO | 1 | futures | Gate | CLO_USDT | orderbook_ask_bids | range=1 | 2026-12-15T03:02:00Z | 2026-12-16T04:00:00Z | 1499 | 1 | 0 | 0 | 0 |
| CLO | 1 | futures | Gate | CLO_USDT | orderbook_ask_bids | range=2 | 2026-12-15T03:02:00Z | 2026-12-16T04:00:00Z | 1499 | 1 | 0 | 0 | 0 |
| CLO | 1 | futures | Gate | CLO_USDT | orderbook_ask_bids | range=5 | 2026-12-15T03:02:00Z | 2026-12-16T04:00:00Z | 1499 | 1 | 0 | 0 | 0 |
| CLO | 1 | futures | Gate | CLO_USDT | orderbook_ask_bids | range=10 | 2026-12-15T03:02:00Z | 2026-12-16T04:00:00Z | 1499 | 1 | 0 | 0 | 0 |
| CLO | 1 | futures | Hotcoin | CLOUSDT | price_ohlc | — | — | — | 0 | no data | 2 | 0 | 0 |
| CLO | 1 | futures | Hotcoin | CLOUSDT | open_interest_ohlc_usd | — | — | — | 0 | no data | 2 | 0 | 1 |
| CLO | 1 | futures | Hotcoin | CLOUSDT | liquidation_usd | — | — | — | 0 | no data | 2 | 0 | 0 |
| CLO | 1 | futures | Hotcoin | CLOUSDT | taker_buy_sell_usd | — | — | — | 0 | no data | 2 | 0 | 0 |
| CLO | 1 | futures | Hotcoin | CLOUSDT | orderbook_ask_bids | range=1 | — | — | 0 | no data | 2 | 0 | 0 |
| CLO | 1 | futures | Hotcoin | CLOUSDT | orderbook_ask_bids | range=2 | — | — | 0 | no data | 2 | 0 | 0 |
| CLO | 1 | futures | Hotcoin | CLOUSDT | orderbook_ask_bids | range=5 | — | — | 0 | no data | 2 | 0 | 0 |
| CLO | 1 | futures | Hotcoin | CLOUSDT | orderbook_ask_bids | range=10 | — | — | 0 | no data | 2 | 0 | 0 |
| CLO | 1 | futures | KuCoin | CLOUSDTM | price_ohlc | — | 2026-12-15T03:01:00Z | 2026-12-16T04:00:00Z | 1500 | 0 | 0 | 0 | 0 |
| CLO | 1 | futures | KuCoin | CLOUSDTM | open_interest_ohlc_usd | — | 2026-12-15T03:01:00Z | 2026-12-16T04:00:00Z | 1500 | 0 | 0 | 0 | 0 |
| CLO | 1 | futures | KuCoin | CLOUSDTM | liquidation_usd | — | 2026-12-15T03:01:00Z | 2026-12-16T04:00:00Z | 1500 | 0 | 0 | 0 | 0 |
| CLO | 1 | futures | KuCoin | CLOUSDTM | taker_buy_sell_usd | — | 2026-12-15T03:01:00Z | 2026-12-16T04:00:00Z | 1500 | 0 | 0 | 0 | 0 |
| CLO | 1 | futures | KuCoin | CLOUSDTM | orderbook_ask_bids | range=1 | 2026-12-15T03:01:00Z | 2026-12-16T04:00:00Z | 1500 | 0 | 0 | 0 | 0 |
| CLO | 1 | futures | KuCoin | CLOUSDTM | orderbook_ask_bids | range=2 | 2026-12-15T03:02:00Z | 2026-12-16T04:00:00Z | 1499 | 1 | 0 | 0 | 0 |
| CLO | 1 | futures | KuCoin | CLOUSDTM | orderbook_ask_bids | range=5 | 2026-12-15T03:02:00Z | 2026-12-16T04:00:00Z | 1499 | 1 | 0 | 0 | 0 |
| CLO | 1 | futures | KuCoin | CLOUSDTM | orderbook_ask_bids | range=10 | 2026-12-15T03:02:00Z | 2026-12-16T04:00:00Z | 1499 | 1 | 0 | 0 | 0 |
| CLO | 1 | futures | MEXC | CLO_USDT | price_ohlc | — | 2026-12-15T03:01:00Z | 2026-12-16T04:00:00Z | 1500 | 0 | 0 | 0 | 0 |
| CLO | 1 | futures | MEXC | CLO_USDT | open_interest_ohlc_usd | — | 2026-12-15T03:01:00Z | 2026-12-16T04:00:00Z | 1500 | 0 | 0 | 0 | 0 |
| CLO | 1 | futures | MEXC | CLO_USDT | liquidation_usd | — | 2026-12-15T03:01:00Z | 2026-12-16T04:00:00Z | 1500 | 0 | 0 | 0 | 0 |
| CLO | 1 | futures | MEXC | CLO_USDT | taker_buy_sell_usd | — | 2026-12-15T03:01:00Z | 2026-12-16T04:00:00Z | 1500 | 0 | 0 | 0 | 0 |
| CLO | 1 | futures | MEXC | CLO_USDT | orderbook_ask_bids | range=1 | 2026-12-15T03:02:00Z | 2026-12-16T04:00:00Z | 1499 | 1 | 0 | 0 | 0 |
| CLO | 1 | futures | MEXC | CLO_USDT | orderbook_ask_bids | range=2 | 2026-12-15T03:02:00Z | 2026-12-16T04:00:00Z | 1499 | 1 | 0 | 0 | 0 |
| CLO | 1 | futures | MEXC | CLO_USDT | orderbook_ask_bids | range=5 | 2026-12-15T03:02:00Z | 2026-12-16T04:00:00Z | 1499 | 1 | 0 | 0 | 0 |
| CLO | 1 | futures | MEXC | CLO_USDT | orderbook_ask_bids | range=10 | 2026-12-15T03:02:00Z | 2026-12-16T04:00:00Z | 1499 | 1 | 0 | 0 | 0 |
| CLO | 1 | spot | Binance Alpha | CLO_USDT | price_ohlc | — | 2026-12-15T03:34:00Z | 2026-12-16T04:00:00Z | 1467 | 33 | 0 | 0 | 0 |
| CLO | 1 | spot | Binance Alpha | CLO_USDT | taker_buy_sell_usd | — | 2026-12-15T03:34:00Z | 2026-12-16T03:59:00Z | 170 | 33 | 0 | 0 | 0 |
| CLO | 1 | spot | Binance Alpha | CLO_USDT | orderbook_ask_bids | range=1 | — | — | 0 | no data | 2 | 0 | 0 |
| CLO | 1 | spot | Binance Alpha | CLO_USDT | orderbook_ask_bids | range=2 | — | — | 0 | no data | 2 | 0 | 0 |
| CLO | 1 | spot | Binance Alpha | CLO_USDT | orderbook_ask_bids | range=5 | — | — | 0 | no data | 2 | 0 | 0 |
| CLO | 1 | spot | Binance Alpha | CLO_USDT | orderbook_ask_bids | range=10 | — | — | 0 | no data | 2 | 0 | 0 |
| CLO | 1 | spot | Binance Alpha | CLO_USDC | price_ohlc | — | 2026-12-15T04:12:00Z | 2026-12-16T04:00:00Z | 1429 | 71 | 0 | 0 | 0 |
| CLO | 1 | spot | Binance Alpha | CLO_USDC | taker_buy_sell_usd | — | 2026-12-15T04:12:00Z | 2026-12-16T01:37:00Z | 6 | 71 | 0 | 0 | 0 |
| CLO | 1 | spot | Binance Alpha | CLO_USDC | orderbook_ask_bids | range=1 | — | — | 0 | no data | 2 | 0 | 0 |
| CLO | 1 | spot | Binance Alpha | CLO_USDC | orderbook_ask_bids | range=2 | — | — | 0 | no data | 2 | 0 | 0 |
| CLO | 1 | spot | Binance Alpha | CLO_USDC | orderbook_ask_bids | range=5 | — | — | 0 | no data | 2 | 0 | 0 |
| CLO | 1 | spot | Binance Alpha | CLO_USDC | orderbook_ask_bids | range=10 | — | — | 0 | no data | 2 | 0 | 0 |
| SENT | 1 | futures | Aster | SENTUSDT | price_ohlc | — | 2026-12-15T11:06:00Z | 2026-12-16T11:46:00Z | 1480 | 19 | 0 | 0 | 0 |
| SENT | 1 | futures | Aster | SENTUSDT | open_interest_ohlc_usd | — | 2026-12-15T10:47:00Z | 2026-12-16T11:46:00Z | 1500 | 0 | 0 | 0 | 0 |
| SENT | 1 | futures | Aster | SENTUSDT | liquidation_usd | — | 2026-12-15T10:47:00Z | 2026-12-16T11:46:00Z | 1500 | 0 | 0 | 0 | 0 |
| SENT | 1 | futures | Aster | SENTUSDT | taker_buy_sell_usd | — | 2026-12-15T10:47:00Z | 2026-12-16T11:46:00Z | 1500 | 0 | 0 | 0 | 0 |
| SENT | 1 | futures | Aster | SENTUSDT | orderbook_ask_bids | range=1 | 2026-12-15T10:48:00Z | 2026-12-16T11:46:00Z | 1499 | 1 | 0 | 0 | 0 |
| SENT | 1 | futures | Aster | SENTUSDT | orderbook_ask_bids | range=2 | 2026-12-15T10:48:00Z | 2026-12-16T11:46:00Z | 1499 | 1 | 0 | 0 | 0 |
| SENT | 1 | futures | Aster | SENTUSDT | orderbook_ask_bids | range=5 | 2026-12-15T10:48:00Z | 2026-12-16T11:46:00Z | 1499 | 1 | 0 | 0 | 0 |
| SENT | 1 | futures | Aster | SENTUSDT | orderbook_ask_bids | range=10 | 2026-12-15T10:48:00Z | 2026-12-16T11:46:00Z | 1499 | 1 | 0 | 0 | 0 |
| SENT | 1 | futures | Binance | SENTUSDT | price_ohlc | — | 2026-12-15T10:47:00Z | 2026-12-16T11:46:00Z | 1500 | 0 | 0 | 0 | 0 |
| SENT | 1 | futures | Binance | SENTUSDT | open_interest_ohlc_usd | — | 2026-12-15T10:47:00Z | 2026-12-16T11:46:00Z | 1500 | 0 | 0 | 0 | 0 |
| SENT | 1 | futures | Binance | SENTUSDT | liquidation_usd | — | 2026-12-15T10:47:00Z | 2026-12-16T11:46:00Z | 1500 | 0 | 0 | 0 | 0 |
| SENT | 1 | futures | Binance | SENTUSDT | taker_buy_sell_usd | — | 2026-12-15T10:47:00Z | 2026-12-16T11:46:00Z | 1500 | 0 | 0 | 0 | 0 |
| SENT | 1 | futures | Binance | SENTUSDT | orderbook_ask_bids | range=1 | 2026-12-15T10:47:00Z | 2026-12-16T11:46:00Z | 1500 | 0 | 0 | 0 | 0 |
| SENT | 1 | futures | Binance | SENTUSDT | orderbook_ask_bids | range=2 | 2026-12-15T10:48:00Z | 2026-12-16T11:46:00Z | 1499 | 1 | 0 | 0 | 0 |
| SENT | 1 | futures | Binance | SENTUSDT | orderbook_ask_bids | range=5 | 2026-12-15T10:48:00Z | 2026-12-16T11:46:00Z | 1499 | 1 | 0 | 0 | 0 |
| SENT | 1 | futures | Binance | SENTUSDT | orderbook_ask_bids | range=10 | 2026-12-15T10:47:00Z | 2026-12-16T11:46:00Z | 1500 | 0 | 0 | 0 | 0 |
| SENT | 1 | futures | BingX | SENT-USDT | price_ohlc | — | 2026-12-15T10:47:00Z | 2026-12-16T11:46:00Z | 1500 | 0 | 0 | 0 | 0 |
| SENT | 1 | futures | BingX | SENT-USDT | open_interest_ohlc_usd | — | 2026-12-15T10:47:00Z | 2026-12-16T11:46:00Z | 1500 | 0 | 0 | 0 | 0 |
| SENT | 1 | futures | BingX | SENT-USDT | liquidation_usd | — | 2026-12-15T10:47:00Z | 2026-12-16T11:46:00Z | 1500 | 0 | 0 | 0 | 0 |
| SENT | 1 | futures | BingX | SENT-USDT | taker_buy_sell_usd | — | 2026-12-15T10:47:00Z | 2026-12-16T11:46:00Z | 1500 | 0 | 0 | 0 | 0 |
| SENT | 1 | futures | BingX | SENT-USDT | orderbook_ask_bids | range=1 | 2026-12-15T10:48:00Z | 2026-12-16T11:46:00Z | 1499 | 1 | 0 | 0 | 0 |
| SENT | 1 | futures | BingX | SENT-USDT | orderbook_ask_bids | range=2 | 2026-12-15T10:48:00Z | 2026-12-16T11:46:00Z | 1499 | 1 | 0 | 0 | 0 |
| SENT | 1 | futures | BingX | SENT-USDT | orderbook_ask_bids | range=5 | 2026-12-15T10:48:00Z | 2026-12-16T11:46:00Z | 1499 | 1 | 0 | 0 | 0 |
| SENT | 1 | futures | BingX | SENT-USDT | orderbook_ask_bids | range=10 | 2026-12-15T10:48:00Z | 2026-12-16T11:46:00Z | 1499 | 1 | 0 | 0 | 0 |
| SENT | 1 | futures | Bitget | SENTUSDT_UMCBL | price_ohlc | — | 2026-12-15T10:50:00Z | 2026-12-16T11:46:00Z | 1497 | 3 | 0 | 0 | 0 |
| SENT | 1 | futures | Bitget | SENTUSDT_UMCBL | open_interest_ohlc_usd | — | 2026-12-15T10:47:00Z | 2026-12-16T11:46:00Z | 1500 | 0 | 0 | 0 | 0 |
| SENT | 1 | futures | Bitget | SENTUSDT_UMCBL | liquidation_usd | — | 2026-12-15T10:47:00Z | 2026-12-16T11:46:00Z | 1500 | 0 | 0 | 0 | 0 |
| SENT | 1 | futures | Bitget | SENTUSDT_UMCBL | taker_buy_sell_usd | — | 2026-12-15T10:47:00Z | 2026-12-16T11:46:00Z | 1500 | 0 | 0 | 0 | 0 |
| SENT | 1 | futures | Bitget | SENTUSDT_UMCBL | orderbook_ask_bids | range=1 | 2026-12-15T10:48:00Z | 2026-12-16T11:46:00Z | 1499 | 1 | 0 | 0 | 0 |
| SENT | 1 | futures | Bitget | SENTUSDT_UMCBL | orderbook_ask_bids | range=2 | 2026-12-15T10:48:00Z | 2026-12-16T11:46:00Z | 1499 | 1 | 0 | 0 | 0 |
| SENT | 1 | futures | Bitget | SENTUSDT_UMCBL | orderbook_ask_bids | range=5 | 2026-12-15T10:48:00Z | 2026-12-16T11:46:00Z | 1499 | 1 | 0 | 0 | 0 |
| SENT | 1 | futures | Bitget | SENTUSDT_UMCBL | orderbook_ask_bids | range=10 | 2026-12-15T10:48:00Z | 2026-12-16T11:46:00Z | 1499 | 1 | 0 | 0 | 0 |
| SENT | 1 | futures | Bitunix | SENTUSDT | price_ohlc | — | 2026-12-15T10:47:00Z | 2026-12-16T11:46:00Z | 1500 | 0 | 0 | 0 | 0 |
| SENT | 1 | futures | Bitunix | SENTUSDT | open_interest_ohlc_usd | — | 2026-12-15T10:47:00Z | 2026-12-16T11:46:00Z | 1500 | 0 | 0 | 0 | 0 |
| SENT | 1 | futures | Bitunix | SENTUSDT | liquidation_usd | — | 2026-12-15T10:47:00Z | 2026-12-16T11:46:00Z | 1500 | 0 | 0 | 0 | 0 |
| SENT | 1 | futures | Bitunix | SENTUSDT | taker_buy_sell_usd | — | 2026-12-15T10:47:00Z | 2026-12-16T11:46:00Z | 1500 | 0 | 0 | 0 | 0 |
| SENT | 1 | futures | Bitunix | SENTUSDT | orderbook_ask_bids | range=1 | 2026-12-15T10:48:00Z | 2026-12-16T11:46:00Z | 1499 | 1 | 0 | 0 | 0 |
| SENT | 1 | futures | Bitunix | SENTUSDT | orderbook_ask_bids | range=2 | 2026-12-15T10:48:00Z | 2026-12-16T11:46:00Z | 1499 | 1 | 0 | 0 | 0 |
| SENT | 1 | futures | Bitunix | SENTUSDT | orderbook_ask_bids | range=5 | 2026-12-15T10:48:00Z | 2026-12-16T11:46:00Z | 1499 | 1 | 0 | 0 | 0 |
| SENT | 1 | futures | Bitunix | SENTUSDT | orderbook_ask_bids | range=10 | 2026-12-15T10:48:00Z | 2026-12-16T11:46:00Z | 1499 | 1 | 0 | 0 | 0 |
| SENT | 1 | futures | Bybit | SENTUSDT | price_ohlc | — | 2026-12-15T10:47:00Z | 2026-12-16T11:46:00Z | 1500 | 0 | 0 | 0 | 0 |
| SENT | 1 | futures | Bybit | SENTUSDT | open_interest_ohlc_usd | — | 2026-12-15T10:47:00Z | 2026-12-16T11:46:00Z | 1500 | 0 | 0 | 0 | 0 |
| SENT | 1 | futures | Bybit | SENTUSDT | liquidation_usd | — | 2026-12-15T10:47:00Z | 2026-12-16T11:46:00Z | 1500 | 0 | 0 | 0 | 0 |
| SENT | 1 | futures | Bybit | SENTUSDT | taker_buy_sell_usd | — | 2026-12-15T10:47:00Z | 2026-12-16T11:46:00Z | 1500 | 0 | 0 | 0 | 0 |
| SENT | 1 | futures | Bybit | SENTUSDT | orderbook_ask_bids | range=1 | 2026-12-15T10:47:00Z | 2026-12-16T11:46:00Z | 1500 | 0 | 0 | 0 | 0 |
| SENT | 1 | futures | Bybit | SENTUSDT | orderbook_ask_bids | range=2 | 2026-12-15T10:48:00Z | 2026-12-16T11:46:00Z | 1499 | 1 | 0 | 0 | 0 |
| SENT | 1 | futures | Bybit | SENTUSDT | orderbook_ask_bids | range=5 | 2026-12-15T10:48:00Z | 2026-12-16T11:46:00Z | 1499 | 1 | 0 | 0 | 0 |
| SENT | 1 | futures | Bybit | SENTUSDT | orderbook_ask_bids | range=10 | 2026-12-15T10:48:00Z | 2026-12-16T11:46:00Z | 1499 | 1 | 0 | 0 | 0 |
| SENT | 1 | futures | Crypto.com | SENTUSD-PERP | price_ohlc | — | — | — | 0 | no data | 2 | 0 | 0 |
| SENT | 1 | futures | Crypto.com | SENTUSD-PERP | open_interest_ohlc_usd | — | 2026-12-15T10:47:00Z | 2026-12-16T11:46:00Z | 1500 | 0 | 0 | 0 | 0 |
| SENT | 1 | futures | Crypto.com | SENTUSD-PERP | liquidation_usd | — | 2026-12-15T10:47:00Z | 2026-12-16T11:46:00Z | 1500 | 0 | 0 | 0 | 0 |
| SENT | 1 | futures | Crypto.com | SENTUSD-PERP | taker_buy_sell_usd | — | 2026-12-15T10:47:00Z | 2026-12-16T11:46:00Z | 1500 | 0 | 0 | 0 | 0 |
| SENT | 1 | futures | Crypto.com | SENTUSD-PERP | orderbook_ask_bids | range=1 | — | — | 0 | no data | 2 | 0 | 0 |
| SENT | 1 | futures | Crypto.com | SENTUSD-PERP | orderbook_ask_bids | range=2 | — | — | 0 | no data | 2 | 0 | 0 |
| SENT | 1 | futures | Crypto.com | SENTUSD-PERP | orderbook_ask_bids | range=5 | — | — | 0 | no data | 2 | 0 | 0 |
| SENT | 1 | futures | Crypto.com | SENTUSD-PERP | orderbook_ask_bids | range=10 | — | — | 0 | no data | 2 | 0 | 0 |
| SENT | 1 | futures | Gate | SENT_USDT | price_ohlc | — | 2026-12-15T10:50:00Z | 2026-12-16T11:46:00Z | 1496 | 3 | 0 | 0 | 0 |
| SENT | 1 | futures | Gate | SENT_USDT | open_interest_ohlc_usd | — | 2026-12-15T10:47:00Z | 2026-12-16T11:46:00Z | 1500 | 0 | 0 | 0 | 0 |
| SENT | 1 | futures | Gate | SENT_USDT | liquidation_usd | — | 2026-12-15T10:47:00Z | 2026-12-16T11:46:00Z | 1500 | 0 | 0 | 0 | 0 |
| SENT | 1 | futures | Gate | SENT_USDT | taker_buy_sell_usd | — | 2026-12-15T10:47:00Z | 2026-12-16T11:46:00Z | 1500 | 0 | 0 | 0 | 0 |
| SENT | 1 | futures | Gate | SENT_USDT | orderbook_ask_bids | range=1 | 2026-12-15T10:48:00Z | 2026-12-16T11:46:00Z | 1499 | 1 | 0 | 0 | 0 |
| SENT | 1 | futures | Gate | SENT_USDT | orderbook_ask_bids | range=2 | 2026-12-15T10:48:00Z | 2026-12-16T11:46:00Z | 1499 | 1 | 0 | 0 | 0 |
| SENT | 1 | futures | Gate | SENT_USDT | orderbook_ask_bids | range=5 | 2026-12-15T10:48:00Z | 2026-12-16T11:46:00Z | 1499 | 1 | 0 | 0 | 0 |
| SENT | 1 | futures | Gate | SENT_USDT | orderbook_ask_bids | range=10 | 2026-12-15T10:48:00Z | 2026-12-16T11:46:00Z | 1499 | 1 | 0 | 0 | 0 |
| SENT | 1 | futures | Hotcoin | SENTUSDT | price_ohlc | — | 2026-12-15T10:47:00Z | 2026-12-16T11:46:00Z | 1500 | 0 | 0 | 0 | 0 |
| SENT | 1 | futures | Hotcoin | SENTUSDT | open_interest_ohlc_usd | — | 2026-12-15T10:47:00Z | 2026-12-16T11:46:00Z | 1500 | 0 | 0 | 0 | 0 |
| SENT | 1 | futures | Hotcoin | SENTUSDT | liquidation_usd | — | 2026-12-15T10:47:00Z | 2026-12-16T11:46:00Z | 1500 | 0 | 0 | 0 | 0 |
| SENT | 1 | futures | Hotcoin | SENTUSDT | taker_buy_sell_usd | — | 2026-12-15T10:47:00Z | 2026-12-16T11:46:00Z | 1500 | 0 | 0 | 0 | 0 |
| SENT | 1 | futures | Hotcoin | SENTUSDT | orderbook_ask_bids | range=1 | — | — | 0 | no data | 2 | 0 | 0 |
| SENT | 1 | futures | Hotcoin | SENTUSDT | orderbook_ask_bids | range=2 | — | — | 0 | no data | 2 | 0 | 0 |
| SENT | 1 | futures | Hotcoin | SENTUSDT | orderbook_ask_bids | range=5 | — | — | 0 | no data | 2 | 0 | 0 |
| SENT | 1 | futures | Hotcoin | SENTUSDT | orderbook_ask_bids | range=10 | — | — | 0 | no data | 2 | 0 | 0 |
| SENT | 1 | futures | KuCoin | SENTUSDTM | price_ohlc | — | 2026-12-15T10:47:00Z | 2026-12-16T11:46:00Z | 1500 | 0 | 0 | 0 | 0 |
| SENT | 1 | futures | KuCoin | SENTUSDTM | open_interest_ohlc_usd | — | 2026-12-15T10:47:00Z | 2026-12-16T11:46:00Z | 1500 | 0 | 0 | 0 | 0 |
| SENT | 1 | futures | KuCoin | SENTUSDTM | liquidation_usd | — | 2026-12-15T10:47:00Z | 2026-12-16T11:46:00Z | 1500 | 0 | 0 | 0 | 0 |
| SENT | 1 | futures | KuCoin | SENTUSDTM | taker_buy_sell_usd | — | 2026-12-15T10:47:00Z | 2026-12-16T11:46:00Z | 1500 | 0 | 0 | 0 | 0 |
| SENT | 1 | futures | KuCoin | SENTUSDTM | orderbook_ask_bids | range=1 | 2026-12-15T10:48:00Z | 2026-12-16T11:46:00Z | 1499 | 1 | 0 | 0 | 0 |
| SENT | 1 | futures | KuCoin | SENTUSDTM | orderbook_ask_bids | range=2 | 2026-12-15T10:48:00Z | 2026-12-16T11:46:00Z | 1499 | 1 | 0 | 0 | 0 |
| SENT | 1 | futures | KuCoin | SENTUSDTM | orderbook_ask_bids | range=5 | 2026-12-15T10:48:00Z | 2026-12-16T11:46:00Z | 1499 | 1 | 0 | 0 | 0 |
| SENT | 1 | futures | KuCoin | SENTUSDTM | orderbook_ask_bids | range=10 | 2026-12-15T10:48:00Z | 2026-12-16T11:46:00Z | 1499 | 1 | 0 | 0 | 0 |
| SENT | 1 | futures | LBank | SENTUSDT | price_ohlc | — | — | — | 0 | no data | 2 | 0 | 0 |
| SENT | 1 | futures | LBank | SENTUSDT | open_interest_ohlc_usd | — | — | — | 0 | no data | 2 | 0 | 0 |
| SENT | 1 | futures | LBank | SENTUSDT | liquidation_usd | — | 2026-12-15T10:47:00Z | 2026-12-16T11:46:00Z | 1500 | 0 | 0 | 0 | 0 |
| SENT | 1 | futures | LBank | SENTUSDT | taker_buy_sell_usd | — | 2026-12-15T10:47:00Z | 2026-12-16T11:46:00Z | 1500 | 0 | 0 | 0 | 0 |
| SENT | 1 | futures | LBank | SENTUSDT | orderbook_ask_bids | range=1 | 2026-12-15T10:48:00Z | 2026-12-16T11:46:00Z | 1499 | 1 | 0 | 0 | 0 |
| SENT | 1 | futures | LBank | SENTUSDT | orderbook_ask_bids | range=2 | 2026-12-15T10:48:00Z | 2026-12-16T11:46:00Z | 1499 | 1 | 0 | 0 | 0 |
| SENT | 1 | futures | LBank | SENTUSDT | orderbook_ask_bids | range=5 | 2026-12-15T10:48:00Z | 2026-12-16T11:46:00Z | 1499 | 1 | 0 | 0 | 0 |
| SENT | 1 | futures | LBank | SENTUSDT | orderbook_ask_bids | range=10 | 2026-12-15T10:48:00Z | 2026-12-16T11:46:00Z | 1499 | 1 | 0 | 0 | 0 |
| SENT | 1 | futures | MEXC | SENT_USDT | price_ohlc | — | 2026-12-15T10:47:00Z | 2026-12-16T11:46:00Z | 1500 | 0 | 0 | 0 | 0 |
| SENT | 1 | futures | MEXC | SENT_USDT | open_interest_ohlc_usd | — | 2026-12-15T10:47:00Z | 2026-12-16T11:46:00Z | 1500 | 0 | 0 | 0 | 0 |
| SENT | 1 | futures | MEXC | SENT_USDT | liquidation_usd | — | 2026-12-15T10:47:00Z | 2026-12-16T11:46:00Z | 1500 | 0 | 0 | 0 | 0 |
| SENT | 1 | futures | MEXC | SENT_USDT | taker_buy_sell_usd | — | 2026-12-15T10:47:00Z | 2026-12-16T11:46:00Z | 1500 | 0 | 0 | 0 | 0 |
| SENT | 1 | futures | MEXC | SENT_USDT | orderbook_ask_bids | range=1 | 2026-12-15T10:48:00Z | 2026-12-16T11:46:00Z | 1499 | 1 | 0 | 0 | 0 |
| SENT | 1 | futures | MEXC | SENT_USDT | orderbook_ask_bids | range=2 | 2026-12-15T10:48:00Z | 2026-12-16T11:46:00Z | 1499 | 1 | 0 | 0 | 0 |
| SENT | 1 | futures | MEXC | SENT_USDT | orderbook_ask_bids | range=5 | 2026-12-15T10:48:00Z | 2026-12-16T11:46:00Z | 1499 | 1 | 0 | 0 | 0 |
| SENT | 1 | futures | MEXC | SENT_USDT | orderbook_ask_bids | range=10 | 2026-12-15T10:48:00Z | 2026-12-16T11:46:00Z | 1499 | 1 | 0 | 0 | 0 |
| SENT | 1 | futures | OKX | SENT-USDT-SWAP | price_ohlc | — | 2026-12-15T10:47:00Z | 2026-12-16T11:46:00Z | 1500 | 0 | 0 | 0 | 0 |
| SENT | 1 | futures | OKX | SENT-USDT-SWAP | open_interest_ohlc_usd | — | 2026-12-15T10:47:00Z | 2026-12-16T11:46:00Z | 1500 | 0 | 0 | 0 | 0 |
| SENT | 1 | futures | OKX | SENT-USDT-SWAP | liquidation_usd | — | 2026-12-15T10:47:00Z | 2026-12-16T11:46:00Z | 1500 | 0 | 0 | 0 | 0 |
| SENT | 1 | futures | OKX | SENT-USDT-SWAP | taker_buy_sell_usd | — | 2026-12-15T10:47:00Z | 2026-12-16T11:46:00Z | 1500 | 0 | 0 | 0 | 0 |
| SENT | 1 | futures | OKX | SENT-USDT-SWAP | orderbook_ask_bids | range=1 | 2026-12-15T10:48:00Z | 2026-12-16T11:46:00Z | 1499 | 1 | 0 | 0 | 0 |
| SENT | 1 | futures | OKX | SENT-USDT-SWAP | orderbook_ask_bids | range=2 | 2026-12-15T10:48:00Z | 2026-12-16T11:46:00Z | 1499 | 1 | 0 | 0 | 0 |
| SENT | 1 | futures | OKX | SENT-USDT-SWAP | orderbook_ask_bids | range=5 | 2026-12-15T10:48:00Z | 2026-12-16T11:46:00Z | 1499 | 1 | 0 | 0 | 0 |
| SENT | 1 | futures | OKX | SENT-USDT-SWAP | orderbook_ask_bids | range=10 | 2026-12-15T10:48:00Z | 2026-12-16T11:46:00Z | 1499 | 1 | 0 | 0 | 0 |
| SENT | 1 | futures | WhiteBIT | SENT_PERP | price_ohlc | — | 2026-12-15T10:47:00Z | 2026-12-16T11:46:00Z | 1500 | 0 | 0 | 0 | 0 |
| SENT | 1 | futures | WhiteBIT | SENT_PERP | open_interest_ohlc_usd | — | 2026-12-15T10:47:00Z | 2026-12-16T11:46:00Z | 1500 | 0 | 0 | 0 | 0 |
| SENT | 1 | futures | WhiteBIT | SENT_PERP | liquidation_usd | — | 2026-12-15T10:47:00Z | 2026-12-16T11:46:00Z | 1500 | 0 | 0 | 0 | 0 |
| SENT | 1 | futures | WhiteBIT | SENT_PERP | taker_buy_sell_usd | — | 2026-12-15T10:47:00Z | 2026-12-16T11:46:00Z | 1500 | 0 | 0 | 0 | 0 |
| SENT | 1 | futures | WhiteBIT | SENT_PERP | orderbook_ask_bids | range=1 | 2026-12-15T10:48:00Z | 2026-12-16T11:46:00Z | 1499 | 1 | 0 | 0 | 0 |
| SENT | 1 | futures | WhiteBIT | SENT_PERP | orderbook_ask_bids | range=2 | 2026-12-15T10:48:00Z | 2026-12-16T11:46:00Z | 1499 | 1 | 0 | 0 | 0 |
| SENT | 1 | futures | WhiteBIT | SENT_PERP | orderbook_ask_bids | range=5 | 2026-12-15T10:48:00Z | 2026-12-16T11:46:00Z | 1499 | 1 | 0 | 0 | 0 |
| SENT | 1 | futures | WhiteBIT | SENT_PERP | orderbook_ask_bids | range=10 | 2026-12-15T10:48:00Z | 2026-12-16T11:46:00Z | 1499 | 1 | 0 | 0 | 0 |
| SENT | 1 | spot | Binance | SENTUSDT | price_ohlc | — | 2026-12-15T10:47:00Z | 2026-12-16T11:46:00Z | 1500 | 0 | 0 | 0 | 0 |
| SENT | 1 | spot | Binance | SENTUSDT | taker_buy_sell_usd | — | 2026-12-15T10:47:00Z | 2026-12-16T11:45:00Z | 1465 | 0 | 0 | 0 | 0 |
| SENT | 1 | spot | Binance | SENTUSDT | orderbook_ask_bids | range=1 | 2026-12-15T10:47:00Z | 2026-12-16T11:46:00Z | 1500 | 0 | 0 | 0 | 0 |
| SENT | 1 | spot | Binance | SENTUSDT | orderbook_ask_bids | range=2 | 2026-12-15T10:47:00Z | 2026-12-16T11:46:00Z | 1500 | 0 | 0 | 0 | 0 |
| SENT | 1 | spot | Binance | SENTUSDT | orderbook_ask_bids | range=5 | 2026-12-15T10:47:00Z | 2026-12-16T11:46:00Z | 1500 | 0 | 0 | 0 | 0 |
| SENT | 1 | spot | Binance | SENTUSDT | orderbook_ask_bids | range=10 | 2026-12-15T10:47:00Z | 2026-12-16T11:46:00Z | 1500 | 0 | 0 | 0 | 0 |
| SENT | 1 | spot | Bitget | SENTUSDT | price_ohlc | — | 2026-12-15T10:47:00Z | 2026-12-16T11:46:00Z | 1500 | 0 | 0 | 0 | 0 |
| SENT | 1 | spot | Bitget | SENTUSDT | taker_buy_sell_usd | — | 2026-12-15T10:47:00Z | 2026-12-16T11:45:00Z | 1016 | 0 | 0 | 0 | 0 |
| SENT | 1 | spot | Bitget | SENTUSDT | orderbook_ask_bids | range=1 | 2026-12-15T10:47:00Z | 2026-12-16T11:46:00Z | 1500 | 0 | 0 | 0 | 0 |
| SENT | 1 | spot | Bitget | SENTUSDT | orderbook_ask_bids | range=2 | 2026-12-15T10:47:00Z | 2026-12-16T11:46:00Z | 1500 | 0 | 0 | 0 | 0 |
| SENT | 1 | spot | Bitget | SENTUSDT | orderbook_ask_bids | range=5 | 2026-12-15T10:47:00Z | 2026-12-16T11:46:00Z | 1500 | 0 | 0 | 0 | 0 |
| SENT | 1 | spot | Bitget | SENTUSDT | orderbook_ask_bids | range=10 | 2026-12-15T10:47:00Z | 2026-12-16T11:46:00Z | 1500 | 0 | 0 | 0 | 0 |
| SENT | 1 | spot | Bybit | SENTUSDT | price_ohlc | — | 2026-12-15T10:47:00Z | 2026-12-16T11:46:00Z | 1500 | 0 | 0 | 0 | 0 |
| SENT | 1 | spot | Bybit | SENTUSDT | taker_buy_sell_usd | — | 2026-12-15T10:50:00Z | 2026-12-16T11:45:00Z | 1270 | 3 | 0 | 0 | 0 |
| SENT | 1 | spot | Bybit | SENTUSDT | orderbook_ask_bids | range=1 | 2026-12-15T10:47:00Z | 2026-12-16T11:46:00Z | 1500 | 0 | 0 | 0 | 0 |
| SENT | 1 | spot | Bybit | SENTUSDT | orderbook_ask_bids | range=2 | 2026-12-15T10:47:00Z | 2026-12-16T11:46:00Z | 1500 | 0 | 0 | 0 | 0 |
| SENT | 1 | spot | Bybit | SENTUSDT | orderbook_ask_bids | range=5 | 2026-12-15T10:47:00Z | 2026-12-16T11:46:00Z | 1500 | 0 | 0 | 0 | 0 |
| SENT | 1 | spot | Bybit | SENTUSDT | orderbook_ask_bids | range=10 | 2026-12-15T10:47:00Z | 2026-12-16T11:46:00Z | 1500 | 0 | 0 | 0 | 0 |
| SENT | 1 | spot | Coinbase | SENT-USD | price_ohlc | — | 2026-12-15T10:47:00Z | 2026-12-16T11:46:00Z | 1500 | 0 | 0 | 0 | 0 |
| SENT | 1 | spot | Coinbase | SENT-USD | taker_buy_sell_usd | — | 2026-12-15T10:47:00Z | 2026-12-16T11:46:00Z | 1122 | 0 | 0 | 0 | 0 |
| SENT | 1 | spot | Coinbase | SENT-USD | orderbook_ask_bids | range=1 | 2026-12-15T10:47:00Z | 2026-12-16T11:46:00Z | 1500 | 0 | 0 | 0 | 0 |
| SENT | 1 | spot | Coinbase | SENT-USD | orderbook_ask_bids | range=2 | 2026-12-15T10:47:00Z | 2026-12-16T11:46:00Z | 1500 | 0 | 0 | 0 | 0 |
| SENT | 1 | spot | Coinbase | SENT-USD | orderbook_ask_bids | range=5 | 2026-12-15T10:47:00Z | 2026-12-16T11:46:00Z | 1500 | 0 | 0 | 0 | 0 |
| SENT | 1 | spot | Coinbase | SENT-USD | orderbook_ask_bids | range=10 | 2026-12-15T10:47:00Z | 2026-12-16T11:46:00Z | 1500 | 0 | 0 | 0 | 0 |
| SENT | 1 | spot | Crypto.com | SENT_USD | price_ohlc | — | — | — | 0 | no data | 2 | 0 | 0 |
| SENT | 1 | spot | Crypto.com | SENT_USD | taker_buy_sell_usd | — | — | — | 0 | no data | 2 | 0 | 0 |
| SENT | 1 | spot | Crypto.com | SENT_USD | orderbook_ask_bids | range=1 | 2026-12-15T10:47:00Z | 2026-12-16T11:46:00Z | 1500 | 0 | 0 | 0 | 0 |
| SENT | 1 | spot | Crypto.com | SENT_USD | orderbook_ask_bids | range=2 | 2026-12-15T10:47:00Z | 2026-12-16T11:46:00Z | 1500 | 0 | 0 | 0 | 0 |
| SENT | 1 | spot | Crypto.com | SENT_USD | orderbook_ask_bids | range=5 | 2026-12-15T10:47:00Z | 2026-12-16T11:46:00Z | 1500 | 0 | 0 | 0 | 0 |
| SENT | 1 | spot | Crypto.com | SENT_USD | orderbook_ask_bids | range=10 | 2026-12-15T10:47:00Z | 2026-12-16T11:46:00Z | 1500 | 0 | 0 | 0 | 0 |
| SENT | 1 | spot | Gate | SENT_USDT | price_ohlc | — | 2026-12-15T10:47:00Z | 2026-12-16T11:46:00Z | 1500 | 0 | 0 | 0 | 0 |
| SENT | 1 | spot | Gate | SENT_USDT | taker_buy_sell_usd | — | 2026-12-15T10:47:00Z | 2026-12-16T11:46:00Z | 1139 | 0 | 0 | 0 | 0 |
| SENT | 1 | spot | Gate | SENT_USDT | orderbook_ask_bids | range=1 | 2026-12-15T10:47:00Z | 2026-12-16T11:46:00Z | 1500 | 0 | 0 | 0 | 0 |
| SENT | 1 | spot | Gate | SENT_USDT | orderbook_ask_bids | range=2 | 2026-12-15T10:47:00Z | 2026-12-16T11:46:00Z | 1500 | 0 | 0 | 0 | 0 |
| SENT | 1 | spot | Gate | SENT_USDT | orderbook_ask_bids | range=5 | 2026-12-15T10:47:00Z | 2026-12-16T11:46:00Z | 1500 | 0 | 0 | 0 | 0 |
| SENT | 1 | spot | Gate | SENT_USDT | orderbook_ask_bids | range=10 | 2026-12-15T10:47:00Z | 2026-12-16T11:46:00Z | 1500 | 0 | 0 | 0 | 0 |
| SENT | 1 | spot | Kraken | SENT/USD | price_ohlc | — | 2026-12-15T10:47:00Z | 2026-12-16T11:46:00Z | 1500 | 0 | 0 | 0 | 0 |
| SENT | 1 | spot | Kraken | SENT/USD | taker_buy_sell_usd | — | 2026-12-15T10:49:00Z | 2026-12-16T11:44:00Z | 697 | 2 | 0 | 0 | 0 |
| SENT | 1 | spot | Kraken | SENT/USD | orderbook_ask_bids | range=1 | 2026-12-15T10:47:00Z | 2026-12-16T11:46:00Z | 1500 | 0 | 0 | 0 | 0 |
| SENT | 1 | spot | Kraken | SENT/USD | orderbook_ask_bids | range=2 | 2026-12-15T10:47:00Z | 2026-12-16T11:46:00Z | 1500 | 0 | 0 | 0 | 0 |
| SENT | 1 | spot | Kraken | SENT/USD | orderbook_ask_bids | range=5 | 2026-12-15T10:47:00Z | 2026-12-16T11:46:00Z | 1500 | 0 | 0 | 0 | 0 |
| SENT | 1 | spot | Kraken | SENT/USD | orderbook_ask_bids | range=10 | 2026-12-15T10:47:00Z | 2026-12-16T11:46:00Z | 1500 | 0 | 0 | 0 | 0 |
| SENT | 1 | spot | OKX | SENT-USDT | price_ohlc | — | 2026-12-15T10:47:00Z | 2026-12-16T11:46:00Z | 1500 | 0 | 0 | 0 | 0 |
| SENT | 1 | spot | OKX | SENT-USDT | taker_buy_sell_usd | — | 2026-12-15T10:47:00Z | 2026-12-16T11:46:00Z | 1170 | 0 | 0 | 0 | 0 |
| SENT | 1 | spot | OKX | SENT-USDT | orderbook_ask_bids | range=1 | 2026-12-15T10:47:00Z | 2026-12-16T11:46:00Z | 1500 | 0 | 0 | 0 | 0 |
| SENT | 1 | spot | OKX | SENT-USDT | orderbook_ask_bids | range=2 | 2026-12-15T10:47:00Z | 2026-12-16T11:46:00Z | 1500 | 0 | 0 | 0 | 0 |
| SENT | 1 | spot | OKX | SENT-USDT | orderbook_ask_bids | range=5 | 2026-12-15T10:47:00Z | 2026-12-16T11:46:00Z | 1500 | 0 | 0 | 0 | 0 |
| SENT | 1 | spot | OKX | SENT-USDT | orderbook_ask_bids | range=10 | 2026-12-15T10:47:00Z | 2026-12-16T11:46:00Z | 1500 | 0 | 0 | 0 | 0 |
| SENT | 1 | spot | Upbit | SENT-KRW | price_ohlc | — | 2026-12-15T10:47:00Z | 2026-12-16T11:46:00Z | 1500 | 0 | 0 | 0 | 0 |
| SENT | 1 | spot | Upbit | SENT-KRW | taker_buy_sell_usd | — | 2026-12-15T10:52:00Z | 2026-12-16T11:46:00Z | 285 | 5 | 0 | 0 | 0 |
| SENT | 1 | spot | Upbit | SENT-KRW | orderbook_ask_bids | range=1 | 2026-12-15T10:47:00Z | 2026-12-16T11:46:00Z | 1500 | 0 | 0 | 0 | 0 |
| SENT | 1 | spot | Upbit | SENT-KRW | orderbook_ask_bids | range=2 | 2026-12-15T10:47:00Z | 2026-12-16T11:46:00Z | 1500 | 0 | 0 | 0 | 0 |
| SENT | 1 | spot | Upbit | SENT-KRW | orderbook_ask_bids | range=5 | 2026-12-15T10:47:00Z | 2026-12-16T11:46:00Z | 1500 | 0 | 0 | 0 | 0 |
| SENT | 1 | spot | Upbit | SENT-KRW | orderbook_ask_bids | range=10 | 2026-12-15T10:47:00Z | 2026-12-16T11:46:00Z | 1500 | 0 | 0 | 0 | 0 |
| SENT | 1 | spot | Upbit | SENT-USDT | price_ohlc | — | — | — | 0 | no data | 2 | 0 | 0 |
| SENT | 1 | spot | Upbit | SENT-USDT | taker_buy_sell_usd | — | — | — | 0 | no data | 2 | 0 | 0 |
| SENT | 1 | spot | Upbit | SENT-USDT | orderbook_ask_bids | range=1 | — | — | 0 | no data | 2 | 0 | 0 |
| SENT | 1 | spot | Upbit | SENT-USDT | orderbook_ask_bids | range=2 | — | — | 0 | no data | 2 | 0 | 0 |
| SENT | 1 | spot | Upbit | SENT-USDT | orderbook_ask_bids | range=5 | — | — | 0 | no data | 2 | 0 | 0 |
| SENT | 1 | spot | Upbit | SENT-USDT | orderbook_ask_bids | range=10 | — | — | 0 | no data | 2 | 0 | 0 |
| AGENC | 1 | futures | BingX | AGENC-USDT | price_ohlc | — | 2026-12-15T12:15:00Z | 2026-12-16T13:14:00Z | 1500 | 0 | 0 | 0 | 0 |
| AGENC | 1 | futures | BingX | AGENC-USDT | open_interest_ohlc_usd | — | 2026-12-15T12:15:00Z | 2026-12-16T13:14:00Z | 1500 | 0 | 0 | 0 | 0 |
| AGENC | 1 | futures | BingX | AGENC-USDT | liquidation_usd | — | 2026-12-15T12:15:00Z | 2026-12-16T13:14:00Z | 1500 | 0 | 0 | 0 | 0 |
| AGENC | 1 | futures | BingX | AGENC-USDT | taker_buy_sell_usd | — | 2026-12-15T12:15:00Z | 2026-12-16T13:14:00Z | 1500 | 0 | 0 | 0 | 0 |
| AGENC | 1 | futures | BingX | AGENC-USDT | orderbook_ask_bids | range=1 | 2026-12-15T12:29:00Z | 2026-12-16T13:14:00Z | 1483 | 14 | 0 | 0 | 0 |
| AGENC | 1 | futures | BingX | AGENC-USDT | orderbook_ask_bids | range=2 | 2026-12-15T12:29:00Z | 2026-12-16T13:14:00Z | 1483 | 14 | 0 | 0 | 0 |
| AGENC | 1 | futures | BingX | AGENC-USDT | orderbook_ask_bids | range=5 | 2026-12-15T12:29:00Z | 2026-12-16T13:14:00Z | 1483 | 14 | 0 | 0 | 0 |
| AGENC | 1 | futures | BingX | AGENC-USDT | orderbook_ask_bids | range=10 | 2026-12-15T12:29:00Z | 2026-12-16T13:14:00Z | 1483 | 14 | 0 | 0 | 0 |
| AGENC | 1 | futures | MEXC | AGENC_USDT | price_ohlc | — | — | — | 0 | no data | 2 | 0 | 0 |
| AGENC | 1 | futures | MEXC | AGENC_USDT | open_interest_ohlc_usd | — | — | — | 0 | no data | 2 | 0 | 0 |
| AGENC | 1 | futures | MEXC | AGENC_USDT | liquidation_usd | — | 2026-12-15T12:15:00Z | 2026-12-16T13:14:00Z | 1500 | 0 | 0 | 0 | 0 |
| AGENC | 1 | futures | MEXC | AGENC_USDT | taker_buy_sell_usd | — | 2026-12-15T12:15:00Z | 2026-12-16T13:14:00Z | 1500 | 0 | 0 | 0 | 0 |
| AGENC | 1 | futures | MEXC | AGENC_USDT | orderbook_ask_bids | range=1 | — | — | 0 | no data | 2 | 0 | 0 |
| AGENC | 1 | futures | MEXC | AGENC_USDT | orderbook_ask_bids | range=2 | — | — | 0 | no data | 2 | 0 | 0 |
| AGENC | 1 | futures | MEXC | AGENC_USDT | orderbook_ask_bids | range=5 | — | — | 0 | no data | 2 | 0 | 0 |
| AGENC | 1 | futures | MEXC | AGENC_USDT | orderbook_ask_bids | range=10 | — | — | 0 | no data | 2 | 0 | 0 |
| B2 | 1 | futures | Aster | B2USDT | price_ohlc | — | 2026-12-15T15:44:00Z | 2026-12-16T16:29:00Z | 1147 | 14 | 0 | 0 | 0 |
| B2 | 1 | futures | Aster | B2USDT | open_interest_ohlc_usd | — | 2026-12-15T15:30:00Z | 2026-12-16T16:29:00Z | 1500 | 0 | 0 | 0 | 0 |
| B2 | 1 | futures | Aster | B2USDT | liquidation_usd | — | 2026-12-15T15:30:00Z | 2026-12-16T16:29:00Z | 1500 | 0 | 0 | 0 | 0 |
| B2 | 1 | futures | Aster | B2USDT | taker_buy_sell_usd | — | 2026-12-15T15:30:00Z | 2026-12-16T16:29:00Z | 1500 | 0 | 0 | 0 | 0 |
| B2 | 1 | futures | Aster | B2USDT | orderbook_ask_bids | range=1 | 2026-12-15T15:31:00Z | 2026-12-16T16:29:00Z | 1499 | 1 | 0 | 0 | 0 |
| B2 | 1 | futures | Aster | B2USDT | orderbook_ask_bids | range=2 | 2026-12-15T15:31:00Z | 2026-12-16T16:29:00Z | 1499 | 1 | 0 | 0 | 0 |
| B2 | 1 | futures | Aster | B2USDT | orderbook_ask_bids | range=5 | 2026-12-15T15:31:00Z | 2026-12-16T16:29:00Z | 1499 | 1 | 0 | 0 | 0 |
| B2 | 1 | futures | Aster | B2USDT | orderbook_ask_bids | range=10 | 2026-12-15T15:31:00Z | 2026-12-16T16:29:00Z | 1499 | 1 | 0 | 0 | 0 |
| B2 | 1 | futures | Binance | B2USDT | price_ohlc | — | 2026-12-15T15:30:00Z | 2026-12-16T16:29:00Z | 1500 | 0 | 0 | 0 | 0 |
| B2 | 1 | futures | Binance | B2USDT | open_interest_ohlc_usd | — | 2026-12-15T15:30:00Z | 2026-12-16T16:29:00Z | 1500 | 0 | 0 | 0 | 0 |
| B2 | 1 | futures | Binance | B2USDT | liquidation_usd | — | 2026-12-15T15:30:00Z | 2026-12-16T16:29:00Z | 1500 | 0 | 0 | 0 | 0 |
| B2 | 1 | futures | Binance | B2USDT | taker_buy_sell_usd | — | 2026-12-15T15:30:00Z | 2026-12-16T16:29:00Z | 1500 | 0 | 0 | 0 | 0 |
| B2 | 1 | futures | Binance | B2USDT | orderbook_ask_bids | range=1 | 2026-12-15T15:30:00Z | 2026-12-16T16:29:00Z | 1500 | 0 | 0 | 0 | 0 |
| B2 | 1 | futures | Binance | B2USDT | orderbook_ask_bids | range=2 | 2026-12-15T15:31:00Z | 2026-12-16T16:29:00Z | 1499 | 1 | 0 | 0 | 0 |
| B2 | 1 | futures | Binance | B2USDT | orderbook_ask_bids | range=5 | 2026-12-15T15:31:00Z | 2026-12-16T16:29:00Z | 1499 | 1 | 0 | 0 | 0 |
| B2 | 1 | futures | Binance | B2USDT | orderbook_ask_bids | range=10 | 2026-12-15T15:30:00Z | 2026-12-16T16:29:00Z | 1500 | 0 | 0 | 0 | 0 |
| B2 | 1 | futures | BingX | B2-USDT | price_ohlc | — | 2026-12-15T15:30:00Z | 2026-12-16T16:29:00Z | 1500 | 0 | 0 | 0 | 0 |
| B2 | 1 | futures | BingX | B2-USDT | open_interest_ohlc_usd | — | 2026-12-15T15:30:00Z | 2026-12-16T16:29:00Z | 1500 | 0 | 0 | 0 | 0 |
| B2 | 1 | futures | BingX | B2-USDT | liquidation_usd | — | 2026-12-15T15:30:00Z | 2026-12-16T16:29:00Z | 1500 | 0 | 0 | 0 | 0 |
| B2 | 1 | futures | BingX | B2-USDT | taker_buy_sell_usd | — | 2026-12-15T15:30:00Z | 2026-12-16T16:29:00Z | 1500 | 0 | 0 | 0 | 0 |
| B2 | 1 | futures | BingX | B2-USDT | orderbook_ask_bids | range=1 | 2026-12-15T15:31:00Z | 2026-12-16T16:29:00Z | 1499 | 1 | 0 | 0 | 0 |
| B2 | 1 | futures | BingX | B2-USDT | orderbook_ask_bids | range=2 | 2026-12-15T15:31:00Z | 2026-12-16T16:29:00Z | 1499 | 1 | 0 | 0 | 0 |
| B2 | 1 | futures | BingX | B2-USDT | orderbook_ask_bids | range=5 | 2026-12-15T15:31:00Z | 2026-12-16T16:29:00Z | 1499 | 1 | 0 | 0 | 0 |
| B2 | 1 | futures | BingX | B2-USDT | orderbook_ask_bids | range=10 | 2026-12-15T15:31:00Z | 2026-12-16T16:29:00Z | 1499 | 1 | 0 | 0 | 0 |
| B2 | 1 | futures | Bitget | B2USDT_UMCBL | price_ohlc | — | 2026-12-15T15:30:00Z | 2026-12-16T16:29:00Z | 1499 | 0 | 0 | 0 | 0 |
| B2 | 1 | futures | Bitget | B2USDT_UMCBL | open_interest_ohlc_usd | — | 2026-12-15T15:30:00Z | 2026-12-16T16:29:00Z | 1500 | 0 | 0 | 0 | 0 |
| B2 | 1 | futures | Bitget | B2USDT_UMCBL | liquidation_usd | — | 2026-12-15T15:30:00Z | 2026-12-16T16:29:00Z | 1500 | 0 | 0 | 0 | 0 |
| B2 | 1 | futures | Bitget | B2USDT_UMCBL | taker_buy_sell_usd | — | 2026-12-15T15:30:00Z | 2026-12-16T16:29:00Z | 1500 | 0 | 0 | 0 | 0 |
| B2 | 1 | futures | Bitget | B2USDT_UMCBL | orderbook_ask_bids | range=1 | 2026-12-15T15:31:00Z | 2026-12-16T16:29:00Z | 1499 | 1 | 0 | 0 | 0 |
| B2 | 1 | futures | Bitget | B2USDT_UMCBL | orderbook_ask_bids | range=2 | 2026-12-15T15:31:00Z | 2026-12-16T16:29:00Z | 1499 | 1 | 0 | 0 | 0 |
| B2 | 1 | futures | Bitget | B2USDT_UMCBL | orderbook_ask_bids | range=5 | 2026-12-15T15:31:00Z | 2026-12-16T16:29:00Z | 1499 | 1 | 0 | 0 | 0 |
| B2 | 1 | futures | Bitget | B2USDT_UMCBL | orderbook_ask_bids | range=10 | 2026-12-15T15:31:00Z | 2026-12-16T16:29:00Z | 1499 | 1 | 0 | 0 | 0 |
| B2 | 1 | futures | Bitunix | B2USDT | price_ohlc | — | 2026-12-15T15:30:00Z | 2026-12-16T16:29:00Z | 1500 | 0 | 0 | 0 | 0 |
| B2 | 1 | futures | Bitunix | B2USDT | open_interest_ohlc_usd | — | — | — | 0 | no data | 2 | 0 | 0 |
| B2 | 1 | futures | Bitunix | B2USDT | liquidation_usd | — | 2026-12-15T15:30:00Z | 2026-12-16T16:29:00Z | 1500 | 0 | 0 | 0 | 0 |
| B2 | 1 | futures | Bitunix | B2USDT | taker_buy_sell_usd | — | 2026-12-15T15:30:00Z | 2026-12-16T16:29:00Z | 1500 | 0 | 0 | 0 | 0 |
| B2 | 1 | futures | Bitunix | B2USDT | orderbook_ask_bids | range=1 | 2026-12-15T15:31:00Z | 2026-12-16T16:29:00Z | 1499 | 1 | 0 | 0 | 0 |
| B2 | 1 | futures | Bitunix | B2USDT | orderbook_ask_bids | range=2 | 2026-12-15T15:31:00Z | 2026-12-16T16:29:00Z | 1499 | 1 | 0 | 0 | 0 |
| B2 | 1 | futures | Bitunix | B2USDT | orderbook_ask_bids | range=5 | 2026-12-15T15:31:00Z | 2026-12-16T16:29:00Z | 1499 | 1 | 0 | 0 | 0 |
| B2 | 1 | futures | Bitunix | B2USDT | orderbook_ask_bids | range=10 | 2026-12-15T15:31:00Z | 2026-12-16T16:29:00Z | 1499 | 1 | 0 | 0 | 0 |
| B2 | 1 | futures | Bybit | B2USDT | price_ohlc | — | 2026-12-15T15:30:00Z | 2026-12-16T16:29:00Z | 1500 | 0 | 0 | 0 | 0 |
| B2 | 1 | futures | Bybit | B2USDT | open_interest_ohlc_usd | — | 2026-12-15T15:30:00Z | 2026-12-16T16:29:00Z | 1500 | 0 | 0 | 0 | 0 |
| B2 | 1 | futures | Bybit | B2USDT | liquidation_usd | — | 2026-12-15T15:30:00Z | 2026-12-16T16:29:00Z | 1500 | 0 | 0 | 0 | 0 |
| B2 | 1 | futures | Bybit | B2USDT | taker_buy_sell_usd | — | 2026-12-15T15:30:00Z | 2026-12-16T16:29:00Z | 1500 | 0 | 0 | 0 | 0 |
| B2 | 1 | futures | Bybit | B2USDT | orderbook_ask_bids | range=1 | 2026-12-15T15:30:00Z | 2026-12-16T16:29:00Z | 1500 | 0 | 0 | 0 | 0 |
| B2 | 1 | futures | Bybit | B2USDT | orderbook_ask_bids | range=2 | 2026-12-15T15:31:00Z | 2026-12-16T16:29:00Z | 1499 | 1 | 0 | 0 | 0 |
| B2 | 1 | futures | Bybit | B2USDT | orderbook_ask_bids | range=5 | 2026-12-15T15:31:00Z | 2026-12-16T16:29:00Z | 1499 | 1 | 0 | 0 | 0 |
| B2 | 1 | futures | Bybit | B2USDT | orderbook_ask_bids | range=10 | 2026-12-15T15:31:00Z | 2026-12-16T16:29:00Z | 1499 | 1 | 0 | 0 | 0 |
| B2 | 1 | futures | Gate | B2_USDT | price_ohlc | — | 2026-12-15T15:36:00Z | 2026-12-16T16:29:00Z | 1487 | 6 | 0 | 0 | 0 |
| B2 | 1 | futures | Gate | B2_USDT | open_interest_ohlc_usd | — | 2026-12-15T15:30:00Z | 2026-12-16T16:29:00Z | 1500 | 0 | 0 | 0 | 0 |
| B2 | 1 | futures | Gate | B2_USDT | liquidation_usd | — | 2026-12-15T15:30:00Z | 2026-12-16T16:29:00Z | 1500 | 0 | 0 | 0 | 0 |
| B2 | 1 | futures | Gate | B2_USDT | taker_buy_sell_usd | — | 2026-12-15T15:30:00Z | 2026-12-16T16:29:00Z | 1500 | 0 | 0 | 0 | 0 |
| B2 | 1 | futures | Gate | B2_USDT | orderbook_ask_bids | range=1 | 2026-12-15T15:31:00Z | 2026-12-16T16:29:00Z | 1499 | 1 | 0 | 0 | 0 |
| B2 | 1 | futures | Gate | B2_USDT | orderbook_ask_bids | range=2 | 2026-12-15T15:31:00Z | 2026-12-16T16:29:00Z | 1499 | 1 | 0 | 0 | 0 |
| B2 | 1 | futures | Gate | B2_USDT | orderbook_ask_bids | range=5 | 2026-12-15T15:31:00Z | 2026-12-16T16:29:00Z | 1499 | 1 | 0 | 0 | 0 |
| B2 | 1 | futures | Gate | B2_USDT | orderbook_ask_bids | range=10 | 2026-12-15T15:31:00Z | 2026-12-16T16:29:00Z | 1499 | 1 | 0 | 0 | 0 |
| B2 | 1 | futures | Hotcoin | B2USDT | price_ohlc | — | 2026-12-15T15:30:00Z | 2026-12-16T16:29:00Z | 1500 | 0 | 0 | 0 | 0 |
| B2 | 1 | futures | Hotcoin | B2USDT | open_interest_ohlc_usd | — | 2026-12-15T15:30:00Z | 2026-12-16T16:29:00Z | 1500 | 0 | 0 | 0 | 0 |
| B2 | 1 | futures | Hotcoin | B2USDT | liquidation_usd | — | 2026-12-15T15:30:00Z | 2026-12-16T16:29:00Z | 1500 | 0 | 0 | 0 | 0 |
| B2 | 1 | futures | Hotcoin | B2USDT | taker_buy_sell_usd | — | 2026-12-15T15:30:00Z | 2026-12-16T16:29:00Z | 1500 | 0 | 0 | 0 | 0 |
| B2 | 1 | futures | Hotcoin | B2USDT | orderbook_ask_bids | range=1 | — | — | 0 | no data | 2 | 0 | 0 |
| B2 | 1 | futures | Hotcoin | B2USDT | orderbook_ask_bids | range=2 | — | — | 0 | no data | 2 | 0 | 0 |
| B2 | 1 | futures | Hotcoin | B2USDT | orderbook_ask_bids | range=5 | — | — | 0 | no data | 2 | 0 | 0 |
| B2 | 1 | futures | Hotcoin | B2USDT | orderbook_ask_bids | range=10 | — | — | 0 | no data | 2 | 0 | 0 |
| B2 | 1 | futures | KuCoin | B2USDTM | price_ohlc | — | 2026-12-15T16:49:00Z | 2026-12-16T16:29:00Z | 1399 | 79 | 0 | 0 | 0 |
| B2 | 1 | futures | KuCoin | B2USDTM | open_interest_ohlc_usd | — | 2026-12-15T15:30:00Z | 2026-12-16T16:29:00Z | 1500 | 0 | 0 | 0 | 0 |
| B2 | 1 | futures | KuCoin | B2USDTM | liquidation_usd | — | 2026-12-15T15:30:00Z | 2026-12-16T16:29:00Z | 1500 | 0 | 0 | 0 | 0 |
| B2 | 1 | futures | KuCoin | B2USDTM | taker_buy_sell_usd | — | 2026-12-15T15:30:00Z | 2026-12-16T16:29:00Z | 1500 | 0 | 0 | 0 | 0 |
| B2 | 1 | futures | KuCoin | B2USDTM | orderbook_ask_bids | range=1 | 2026-12-15T17:12:00Z | 2026-12-16T16:29:00Z | 1123 | 102 | 0 | 0 | 0 |
| B2 | 1 | futures | KuCoin | B2USDTM | orderbook_ask_bids | range=2 | 2026-12-15T17:12:00Z | 2026-12-16T16:29:00Z | 1123 | 102 | 0 | 0 | 0 |
| B2 | 1 | futures | KuCoin | B2USDTM | orderbook_ask_bids | range=5 | 2026-12-15T17:12:00Z | 2026-12-16T16:29:00Z | 1123 | 102 | 0 | 0 | 0 |
| B2 | 1 | futures | KuCoin | B2USDTM | orderbook_ask_bids | range=10 | 2026-12-15T17:12:00Z | 2026-12-16T16:29:00Z | 1123 | 102 | 0 | 0 | 0 |
| B2 | 1 | futures | LBank | B2USDT | price_ohlc | — | 2026-12-15T15:30:00Z | 2026-12-16T16:29:00Z | 1500 | 0 | 0 | 0 | 0 |
| B2 | 1 | futures | LBank | B2USDT | open_interest_ohlc_usd | — | 2026-12-15T15:30:00Z | 2026-12-16T16:29:00Z | 1500 | 0 | 0 | 0 | 0 |
| B2 | 1 | futures | LBank | B2USDT | liquidation_usd | — | 2026-12-15T15:30:00Z | 2026-12-16T16:29:00Z | 1500 | 0 | 0 | 0 | 0 |
| B2 | 1 | futures | LBank | B2USDT | taker_buy_sell_usd | — | 2026-12-15T15:30:00Z | 2026-12-16T16:29:00Z | 1500 | 0 | 0 | 0 | 0 |
| B2 | 1 | futures | LBank | B2USDT | orderbook_ask_bids | range=1 | 2026-12-15T15:31:00Z | 2026-12-16T16:29:00Z | 1499 | 1 | 0 | 0 | 0 |
| B2 | 1 | futures | LBank | B2USDT | orderbook_ask_bids | range=2 | 2026-12-15T15:31:00Z | 2026-12-16T16:29:00Z | 1499 | 1 | 0 | 0 | 0 |
| B2 | 1 | futures | LBank | B2USDT | orderbook_ask_bids | range=5 | 2026-12-15T15:31:00Z | 2026-12-16T16:29:00Z | 1499 | 1 | 0 | 0 | 0 |
| B2 | 1 | futures | LBank | B2USDT | orderbook_ask_bids | range=10 | 2026-12-15T15:31:00Z | 2026-12-16T16:29:00Z | 1499 | 1 | 0 | 0 | 0 |
| B2 | 1 | futures | MEXC | B2_USDT | price_ohlc | — | 2026-12-15T15:30:00Z | 2026-12-16T16:29:00Z | 1500 | 0 | 0 | 0 | 0 |
| B2 | 1 | futures | MEXC | B2_USDT | open_interest_ohlc_usd | — | 2026-12-15T15:30:00Z | 2026-12-16T16:29:00Z | 1500 | 0 | 0 | 0 | 0 |
| B2 | 1 | futures | MEXC | B2_USDT | liquidation_usd | — | 2026-12-15T15:30:00Z | 2026-12-16T16:29:00Z | 1500 | 0 | 0 | 0 | 0 |
| B2 | 1 | futures | MEXC | B2_USDT | taker_buy_sell_usd | — | 2026-12-15T15:30:00Z | 2026-12-16T16:29:00Z | 1500 | 0 | 0 | 0 | 0 |
| B2 | 1 | futures | MEXC | B2_USDT | orderbook_ask_bids | range=1 | 2026-12-15T15:31:00Z | 2026-12-16T16:29:00Z | 1499 | 1 | 0 | 0 | 0 |
| B2 | 1 | futures | MEXC | B2_USDT | orderbook_ask_bids | range=2 | 2026-12-15T15:31:00Z | 2026-12-16T16:29:00Z | 1499 | 1 | 0 | 0 | 0 |
| B2 | 1 | futures | MEXC | B2_USDT | orderbook_ask_bids | range=5 | 2026-12-15T15:31:00Z | 2026-12-16T16:29:00Z | 1499 | 1 | 0 | 0 | 0 |
| B2 | 1 | futures | MEXC | B2_USDT | orderbook_ask_bids | range=10 | 2026-12-15T15:31:00Z | 2026-12-16T16:29:00Z | 1499 | 1 | 0 | 0 | 0 |
| B2 | 1 | spot | Binance Alpha | B2_USDT | price_ohlc | — | 2026-12-15T15:30:00Z | 2026-12-16T16:29:00Z | 1500 | 0 | 0 | 0 | 0 |
| B2 | 1 | spot | Binance Alpha | B2_USDT | taker_buy_sell_usd | — | 2026-12-15T15:30:00Z | 2026-12-16T16:29:00Z | 1441 | 0 | 0 | 0 | 0 |
| B2 | 1 | spot | Binance Alpha | B2_USDT | orderbook_ask_bids | range=1 | — | — | 0 | no data | 2 | 0 | 0 |
| B2 | 1 | spot | Binance Alpha | B2_USDT | orderbook_ask_bids | range=2 | — | — | 0 | no data | 2 | 0 | 0 |
| B2 | 1 | spot | Binance Alpha | B2_USDT | orderbook_ask_bids | range=5 | — | — | 0 | no data | 2 | 0 | 0 |
| B2 | 1 | spot | Binance Alpha | B2_USDT | orderbook_ask_bids | range=10 | — | — | 0 | no data | 2 | 0 | 0 |
| B2 | 1 | spot | Binance Alpha | B2_USDC | price_ohlc | — | 2026-12-15T15:30:00Z | 2026-12-16T16:29:00Z | 1500 | 0 | 0 | 0 | 0 |
| B2 | 1 | spot | Binance Alpha | B2_USDC | taker_buy_sell_usd | — | 2026-12-15T15:40:00Z | 2026-12-16T16:29:00Z | 358 | 10 | 0 | 0 | 0 |
| B2 | 1 | spot | Binance Alpha | B2_USDC | orderbook_ask_bids | range=1 | — | — | 0 | no data | 2 | 0 | 0 |
| B2 | 1 | spot | Binance Alpha | B2_USDC | orderbook_ask_bids | range=2 | — | — | 0 | no data | 2 | 0 | 0 |
| B2 | 1 | spot | Binance Alpha | B2_USDC | orderbook_ask_bids | range=5 | — | — | 0 | no data | 2 | 0 | 0 |
| B2 | 1 | spot | Binance Alpha | B2_USDC | orderbook_ask_bids | range=10 | — | — | 0 | no data | 2 | 0 | 0 |
| B2 | 1 | spot | Bitget | B2USDT | price_ohlc | — | 2026-12-15T15:30:00Z | 2026-12-16T16:29:00Z | 1500 | 0 | 0 | 0 | 0 |
| B2 | 1 | spot | Bitget | B2USDT | taker_buy_sell_usd | — | 2026-12-15T15:30:00Z | 2026-12-16T16:29:00Z | 558 | 0 | 0 | 0 | 0 |
| B2 | 1 | spot | Bitget | B2USDT | orderbook_ask_bids | range=1 | 2026-12-15T15:30:00Z | 2026-12-16T16:29:00Z | 1500 | 0 | 0 | 0 | 0 |
| B2 | 1 | spot | Bitget | B2USDT | orderbook_ask_bids | range=2 | 2026-12-15T15:30:00Z | 2026-12-16T16:29:00Z | 1500 | 0 | 0 | 0 | 0 |
| B2 | 1 | spot | Bitget | B2USDT | orderbook_ask_bids | range=5 | 2026-12-15T15:30:00Z | 2026-12-16T16:29:00Z | 1500 | 0 | 0 | 0 | 0 |
| B2 | 1 | spot | Bitget | B2USDT | orderbook_ask_bids | range=10 | 2026-12-15T15:30:00Z | 2026-12-16T16:29:00Z | 1500 | 0 | 0 | 0 | 0 |
| B2 | 1 | spot | Gate | B2_USDT | price_ohlc | — | 2026-12-15T15:30:00Z | 2026-12-16T16:29:00Z | 1500 | 0 | 0 | 0 | 0 |
| B2 | 1 | spot | Gate | B2_USDT | taker_buy_sell_usd | — | 2026-12-15T15:36:00Z | 2026-12-16T16:29:00Z | 278 | 6 | 0 | 0 | 0 |
| B2 | 1 | spot | Gate | B2_USDT | orderbook_ask_bids | range=1 | 2026-12-15T15:30:00Z | 2026-12-16T16:29:00Z | 1500 | 0 | 0 | 0 | 0 |
| B2 | 1 | spot | Gate | B2_USDT | orderbook_ask_bids | range=2 | 2026-12-15T15:30:00Z | 2026-12-16T16:29:00Z | 1500 | 0 | 0 | 0 | 0 |
| B2 | 1 | spot | Gate | B2_USDT | orderbook_ask_bids | range=5 | 2026-12-15T15:30:00Z | 2026-12-16T16:29:00Z | 1500 | 0 | 0 | 0 | 0 |
| B2 | 1 | spot | Gate | B2_USDT | orderbook_ask_bids | range=10 | 2026-12-15T15:30:00Z | 2026-12-16T16:29:00Z | 1500 | 0 | 0 | 0 | 0 |
| B2 | 1 | spot | Kraken | B2/USD | price_ohlc | — | 2026-12-15T15:41:00Z | 2026-12-16T16:29:00Z | 1489 | 11 | 0 | 0 | 0 |
| B2 | 1 | spot | Kraken | B2/USD | taker_buy_sell_usd | — | 2026-12-15T15:41:00Z | 2026-12-16T16:25:00Z | 71 | 11 | 0 | 0 | 0 |
| B2 | 1 | spot | Kraken | B2/USD | orderbook_ask_bids | range=1 | 2026-12-15T15:30:00Z | 2026-12-16T16:29:00Z | 1500 | 0 | 0 | 0 | 0 |
| B2 | 1 | spot | Kraken | B2/USD | orderbook_ask_bids | range=2 | 2026-12-15T15:30:00Z | 2026-12-16T16:29:00Z | 1500 | 0 | 0 | 0 | 0 |
| B2 | 1 | spot | Kraken | B2/USD | orderbook_ask_bids | range=5 | 2026-12-15T15:30:00Z | 2026-12-16T16:29:00Z | 1500 | 0 | 0 | 0 | 0 |
| B2 | 1 | spot | Kraken | B2/USD | orderbook_ask_bids | range=10 | 2026-12-15T15:30:00Z | 2026-12-16T16:29:00Z | 1500 | 0 | 0 | 0 | 0 |
| AEON | 1 | futures | Aster | AEONUSDT | price_ohlc | — | — | — | 0 | no data | 2 | 0 | 0 |
| AEON | 1 | futures | Aster | AEONUSDT | open_interest_ohlc_usd | — | 2026-12-15T21:44:00Z | 2026-12-16T22:43:00Z | 1500 | 0 | 0 | 0 | 0 |
| AEON | 1 | futures | Aster | AEONUSDT | liquidation_usd | — | 2026-12-15T21:44:00Z | 2026-12-16T22:43:00Z | 1500 | 0 | 0 | 0 | 0 |
| AEON | 1 | futures | Aster | AEONUSDT | taker_buy_sell_usd | — | 2026-12-15T21:44:00Z | 2026-12-16T22:43:00Z | 1500 | 0 | 0 | 0 | 0 |
| AEON | 1 | futures | Aster | AEONUSDT | orderbook_ask_bids | range=1 | 2026-12-15T21:45:00Z | 2026-12-16T22:43:00Z | 1499 | 1 | 0 | 0 | 0 |
| AEON | 1 | futures | Aster | AEONUSDT | orderbook_ask_bids | range=2 | 2026-12-15T21:45:00Z | 2026-12-16T22:43:00Z | 1499 | 1 | 0 | 0 | 0 |
| AEON | 1 | futures | Aster | AEONUSDT | orderbook_ask_bids | range=5 | 2026-12-15T21:45:00Z | 2026-12-16T22:43:00Z | 1499 | 1 | 0 | 0 | 0 |
| AEON | 1 | futures | Aster | AEONUSDT | orderbook_ask_bids | range=10 | 2026-12-15T21:45:00Z | 2026-12-16T22:43:00Z | 1499 | 1 | 0 | 0 | 0 |
| AEON | 1 | futures | Bitget | AEONUSDT_UMCBL | price_ohlc | — | 2026-12-15T21:56:00Z | 2026-12-16T22:43:00Z | 1488 | 12 | 0 | 0 | 0 |
| AEON | 1 | futures | Bitget | AEONUSDT_UMCBL | open_interest_ohlc_usd | — | 2026-12-15T21:44:00Z | 2026-12-16T22:43:00Z | 1500 | 0 | 0 | 0 | 0 |
| AEON | 1 | futures | Bitget | AEONUSDT_UMCBL | liquidation_usd | — | 2026-12-15T21:44:00Z | 2026-12-16T22:43:00Z | 1500 | 0 | 0 | 0 | 0 |
| AEON | 1 | futures | Bitget | AEONUSDT_UMCBL | taker_buy_sell_usd | — | 2026-12-15T21:44:00Z | 2026-12-16T22:43:00Z | 1500 | 0 | 0 | 0 | 0 |
| AEON | 1 | futures | Bitget | AEONUSDT_UMCBL | orderbook_ask_bids | range=1 | 2026-12-15T21:44:00Z | 2026-12-16T22:43:00Z | 1500 | 0 | 0 | 0 | 0 |
| AEON | 1 | futures | Bitget | AEONUSDT_UMCBL | orderbook_ask_bids | range=2 | 2026-12-15T21:44:00Z | 2026-12-16T22:43:00Z | 1500 | 0 | 0 | 0 | 1 |
| AEON | 1 | futures | Bitget | AEONUSDT_UMCBL | orderbook_ask_bids | range=5 | 2026-12-15T21:44:00Z | 2026-12-16T22:43:00Z | 1500 | 0 | 0 | 0 | 1 |
| AEON | 1 | futures | Bitget | AEONUSDT_UMCBL | orderbook_ask_bids | range=10 | 2026-12-15T21:44:00Z | 2026-12-16T22:43:00Z | 1500 | 0 | 0 | 0 | 2 |
| AEON | 1 | futures | Bitunix | AEONUSDT | price_ohlc | — | 2026-12-15T21:44:00Z | 2026-12-16T22:43:00Z | 1500 | 0 | 0 | 0 | 0 |
| AEON | 1 | futures | Bitunix | AEONUSDT | open_interest_ohlc_usd | — | 2026-12-15T21:44:00Z | 2026-12-16T22:43:00Z | 1500 | 0 | 0 | 0 | 0 |
| AEON | 1 | futures | Bitunix | AEONUSDT | liquidation_usd | — | 2026-12-15T21:44:00Z | 2026-12-16T22:43:00Z | 1500 | 0 | 0 | 0 | 0 |
| AEON | 1 | futures | Bitunix | AEONUSDT | taker_buy_sell_usd | — | 2026-12-15T21:44:00Z | 2026-12-16T22:43:00Z | 1500 | 0 | 0 | 0 | 0 |
| AEON | 1 | futures | Bitunix | AEONUSDT | orderbook_ask_bids | range=1 | 2026-12-15T21:44:00Z | 2026-12-16T22:43:00Z | 1500 | 0 | 0 | 0 | 0 |
| AEON | 1 | futures | Bitunix | AEONUSDT | orderbook_ask_bids | range=2 | 2026-12-15T21:44:00Z | 2026-12-16T22:43:00Z | 1500 | 0 | 0 | 0 | 0 |
| AEON | 1 | futures | Bitunix | AEONUSDT | orderbook_ask_bids | range=5 | 2026-12-15T21:44:00Z | 2026-12-16T22:43:00Z | 1500 | 0 | 0 | 0 | 0 |
| AEON | 1 | futures | Bitunix | AEONUSDT | orderbook_ask_bids | range=10 | 2026-12-15T21:44:00Z | 2026-12-16T22:43:00Z | 1500 | 0 | 0 | 0 | 0 |
| AEON | 1 | futures | Bybit | AEONUSDT | price_ohlc | — | 2026-12-15T21:44:00Z | 2026-12-16T22:43:00Z | 1500 | 0 | 0 | 0 | 0 |
| AEON | 1 | futures | Bybit | AEONUSDT | open_interest_ohlc_usd | — | 2026-12-15T21:44:00Z | 2026-12-16T22:43:00Z | 1500 | 0 | 0 | 0 | 0 |
| AEON | 1 | futures | Bybit | AEONUSDT | liquidation_usd | — | 2026-12-15T21:44:00Z | 2026-12-16T22:43:00Z | 1500 | 0 | 0 | 0 | 0 |
| AEON | 1 | futures | Bybit | AEONUSDT | taker_buy_sell_usd | — | 2026-12-15T21:44:00Z | 2026-12-16T22:43:00Z | 1500 | 0 | 0 | 0 | 0 |
| AEON | 1 | futures | Bybit | AEONUSDT | orderbook_ask_bids | range=1 | 2026-12-15T21:44:00Z | 2026-12-16T22:43:00Z | 1500 | 0 | 0 | 0 | 0 |
| AEON | 1 | futures | Bybit | AEONUSDT | orderbook_ask_bids | range=2 | 2026-12-15T21:44:00Z | 2026-12-16T22:43:00Z | 1500 | 0 | 0 | 0 | 0 |
| AEON | 1 | futures | Bybit | AEONUSDT | orderbook_ask_bids | range=5 | 2026-12-15T21:44:00Z | 2026-12-16T22:43:00Z | 1500 | 0 | 0 | 0 | 0 |
| AEON | 1 | futures | Bybit | AEONUSDT | orderbook_ask_bids | range=10 | 2026-12-15T21:44:00Z | 2026-12-16T22:43:00Z | 1500 | 0 | 0 | 0 | 0 |
| AEON | 1 | futures | Gate | AEON_USDT | price_ohlc | — | 2026-12-15T21:44:00Z | 2026-12-16T22:43:00Z | 1499 | 0 | 0 | 0 | 0 |
| AEON | 1 | futures | Gate | AEON_USDT | open_interest_ohlc_usd | — | 2026-12-15T21:44:00Z | 2026-12-16T22:43:00Z | 1500 | 0 | 0 | 0 | 0 |
| AEON | 1 | futures | Gate | AEON_USDT | liquidation_usd | — | 2026-12-15T21:44:00Z | 2026-12-16T22:43:00Z | 1500 | 0 | 0 | 0 | 0 |
| AEON | 1 | futures | Gate | AEON_USDT | taker_buy_sell_usd | — | 2026-12-15T21:44:00Z | 2026-12-16T22:43:00Z | 1500 | 0 | 0 | 0 | 1 |
| AEON | 1 | futures | Gate | AEON_USDT | orderbook_ask_bids | range=1 | 2026-12-15T21:48:00Z | 2026-12-16T22:43:00Z | 1496 | 4 | 0 | 0 | 0 |
| AEON | 1 | futures | Gate | AEON_USDT | orderbook_ask_bids | range=2 | 2026-12-15T21:48:00Z | 2026-12-16T22:43:00Z | 1496 | 4 | 0 | 0 | 1 |
| AEON | 1 | futures | Gate | AEON_USDT | orderbook_ask_bids | range=5 | 2026-12-15T21:48:00Z | 2026-12-16T22:43:00Z | 1496 | 4 | 0 | 0 | 0 |
| AEON | 1 | futures | Gate | AEON_USDT | orderbook_ask_bids | range=10 | 2026-12-15T21:48:00Z | 2026-12-16T22:43:00Z | 1496 | 4 | 0 | 0 | 0 |
| AEON | 1 | futures | Hotcoin | AEONUSDT | price_ohlc | — | 2026-12-15T21:44:00Z | 2026-12-16T22:43:00Z | 1500 | 0 | 0 | 0 | 0 |
| AEON | 1 | futures | Hotcoin | AEONUSDT | open_interest_ohlc_usd | — | 2026-12-15T21:44:00Z | 2026-12-16T22:43:00Z | 1500 | 0 | 0 | 0 | 0 |
| AEON | 1 | futures | Hotcoin | AEONUSDT | liquidation_usd | — | 2026-12-15T21:44:00Z | 2026-12-16T22:43:00Z | 1500 | 0 | 0 | 0 | 1 |
| AEON | 1 | futures | Hotcoin | AEONUSDT | taker_buy_sell_usd | — | 2026-12-15T21:44:00Z | 2026-12-16T22:43:00Z | 1500 | 0 | 0 | 0 | 0 |
| AEON | 1 | futures | Hotcoin | AEONUSDT | orderbook_ask_bids | range=1 | — | — | 0 | no data | 2 | 0 | 0 |
| AEON | 1 | futures | Hotcoin | AEONUSDT | orderbook_ask_bids | range=2 | — | — | 0 | no data | 2 | 0 | 0 |
| AEON | 1 | futures | Hotcoin | AEONUSDT | orderbook_ask_bids | range=5 | — | — | 0 | no data | 2 | 0 | 0 |
| AEON | 1 | futures | Hotcoin | AEONUSDT | orderbook_ask_bids | range=10 | — | — | 0 | no data | 2 | 0 | 0 |
| AEON | 1 | futures | KuCoin | AEONUSDTM | price_ohlc | — | 2026-12-15T21:44:00Z | 2026-12-16T22:43:00Z | 1500 | 0 | 0 | 0 | 0 |
| AEON | 1 | futures | KuCoin | AEONUSDTM | open_interest_ohlc_usd | — | 2026-12-15T21:44:00Z | 2026-12-16T22:43:00Z | 1500 | 0 | 0 | 0 | 0 |
| AEON | 1 | futures | KuCoin | AEONUSDTM | liquidation_usd | — | 2026-12-15T21:44:00Z | 2026-12-16T22:43:00Z | 1500 | 0 | 0 | 0 | 0 |
| AEON | 1 | futures | KuCoin | AEONUSDTM | taker_buy_sell_usd | — | 2026-12-15T21:44:00Z | 2026-12-16T22:43:00Z | 1500 | 0 | 0 | 0 | 0 |
| AEON | 1 | futures | KuCoin | AEONUSDTM | orderbook_ask_bids | range=1 | 2026-12-15T21:44:00Z | 2026-12-16T22:43:00Z | 1494 | 0 | 0 | 0 | 0 |
| AEON | 1 | futures | KuCoin | AEONUSDTM | orderbook_ask_bids | range=2 | 2026-12-15T21:44:00Z | 2026-12-16T22:43:00Z | 1494 | 0 | 0 | 0 | 0 |
| AEON | 1 | futures | KuCoin | AEONUSDTM | orderbook_ask_bids | range=5 | 2026-12-15T21:44:00Z | 2026-12-16T22:43:00Z | 1494 | 0 | 0 | 0 | 0 |
| AEON | 1 | futures | KuCoin | AEONUSDTM | orderbook_ask_bids | range=10 | 2026-12-15T21:44:00Z | 2026-12-16T22:43:00Z | 1494 | 0 | 0 | 0 | 0 |
| AEON | 1 | futures | LBank | AEONUSDT | price_ohlc | — | — | — | 0 | no data | 2 | 0 | 0 |
| AEON | 1 | futures | LBank | AEONUSDT | open_interest_ohlc_usd | — | — | — | 0 | no data | 2 | 0 | 0 |
| AEON | 1 | futures | LBank | AEONUSDT | liquidation_usd | — | 2026-12-15T21:44:00Z | 2026-12-16T22:43:00Z | 1500 | 0 | 0 | 0 | 0 |
| AEON | 1 | futures | LBank | AEONUSDT | taker_buy_sell_usd | — | 2026-12-15T21:44:00Z | 2026-12-16T22:43:00Z | 1500 | 0 | 0 | 0 | 0 |
| AEON | 1 | futures | LBank | AEONUSDT | orderbook_ask_bids | range=1 | 2026-12-15T21:44:00Z | 2026-12-16T22:43:00Z | 1500 | 0 | 0 | 0 | 0 |
| AEON | 1 | futures | LBank | AEONUSDT | orderbook_ask_bids | range=2 | 2026-12-15T21:44:00Z | 2026-12-16T22:43:00Z | 1500 | 0 | 0 | 0 | 0 |
| AEON | 1 | futures | LBank | AEONUSDT | orderbook_ask_bids | range=5 | 2026-12-15T21:44:00Z | 2026-12-16T22:43:00Z | 1500 | 0 | 0 | 0 | 0 |
| AEON | 1 | futures | LBank | AEONUSDT | orderbook_ask_bids | range=10 | 2026-12-15T21:44:00Z | 2026-12-16T22:43:00Z | 1500 | 0 | 0 | 0 | 0 |
| AEON | 1 | futures | OKX | AEON-USDT-SWAP | price_ohlc | — | 2026-12-15T21:44:00Z | 2026-12-16T22:43:00Z | 1500 | 0 | 0 | 0 | 0 |
| AEON | 1 | futures | OKX | AEON-USDT-SWAP | open_interest_ohlc_usd | — | 2026-12-15T21:44:00Z | 2026-12-16T22:43:00Z | 1500 | 0 | 0 | 0 | 0 |
| AEON | 1 | futures | OKX | AEON-USDT-SWAP | liquidation_usd | — | 2026-12-15T21:44:00Z | 2026-12-16T22:43:00Z | 1500 | 0 | 0 | 0 | 0 |
| AEON | 1 | futures | OKX | AEON-USDT-SWAP | taker_buy_sell_usd | — | 2026-12-15T21:44:00Z | 2026-12-16T22:43:00Z | 1500 | 0 | 0 | 0 | 0 |
| AEON | 1 | futures | OKX | AEON-USDT-SWAP | orderbook_ask_bids | range=1 | 2026-12-15T21:44:00Z | 2026-12-16T22:43:00Z | 1500 | 0 | 0 | 0 | 0 |
| AEON | 1 | futures | OKX | AEON-USDT-SWAP | orderbook_ask_bids | range=2 | 2026-12-15T21:44:00Z | 2026-12-16T22:43:00Z | 1500 | 0 | 0 | 0 | 0 |
| AEON | 1 | futures | OKX | AEON-USDT-SWAP | orderbook_ask_bids | range=5 | 2026-12-15T21:44:00Z | 2026-12-16T22:43:00Z | 1500 | 0 | 0 | 0 | 0 |
| AEON | 1 | futures | OKX | AEON-USDT-SWAP | orderbook_ask_bids | range=10 | 2026-12-15T21:44:00Z | 2026-12-16T22:43:00Z | 1500 | 0 | 0 | 0 | 0 |
| AEON | 1 | spot | Binance Alpha | AEON_USDT | price_ohlc | — | 2026-12-15T21:44:00Z | 2026-12-16T22:43:00Z | 1500 | 0 | 0 | 0 | 0 |
| AEON | 1 | spot | Binance Alpha | AEON_USDT | taker_buy_sell_usd | — | 2026-12-16T03:15:00Z | 2026-12-16T22:16:00Z | 21 | 331 | 0 | 0 | 0 |
| AEON | 1 | spot | Binance Alpha | AEON_USDT | orderbook_ask_bids | range=1 | — | — | 0 | no data | 2 | 0 | 0 |
| AEON | 1 | spot | Binance Alpha | AEON_USDT | orderbook_ask_bids | range=2 | — | — | 0 | no data | 2 | 0 | 0 |
| AEON | 1 | spot | Binance Alpha | AEON_USDT | orderbook_ask_bids | range=5 | — | — | 0 | no data | 2 | 0 | 0 |
| AEON | 1 | spot | Binance Alpha | AEON_USDT | orderbook_ask_bids | range=10 | — | — | 0 | no data | 2 | 0 | 0 |
| AEON | 1 | spot | Binance Alpha | AEON_USDC | price_ohlc | — | 2026-12-16T07:36:00Z | 2026-12-16T22:43:00Z | 908 | 592 | 0 | 0 | 0 |
| AEON | 1 | spot | Binance Alpha | AEON_USDC | taker_buy_sell_usd | — | 2026-12-16T07:36:00Z | 2026-12-16T13:01:00Z | 2 | 592 | 1 | 0 | 0 |
| AEON | 1 | spot | Binance Alpha | AEON_USDC | orderbook_ask_bids | range=1 | — | — | 0 | no data | 2 | 0 | 0 |
| AEON | 1 | spot | Binance Alpha | AEON_USDC | orderbook_ask_bids | range=2 | — | — | 0 | no data | 2 | 0 | 0 |
| AEON | 1 | spot | Binance Alpha | AEON_USDC | orderbook_ask_bids | range=5 | — | — | 0 | no data | 2 | 0 | 0 |
| AEON | 1 | spot | Binance Alpha | AEON_USDC | orderbook_ask_bids | range=10 | — | — | 0 | no data | 2 | 0 | 0 |
| AEON | 1 | spot | Bitget | AEONUSDT | price_ohlc | — | 2026-12-15T21:44:00Z | 2026-12-16T22:43:00Z | 1500 | 0 | 0 | 0 | 0 |
| AEON | 1 | spot | Bitget | AEONUSDT | taker_buy_sell_usd | — | 2026-12-15T22:01:00Z | 2026-12-16T22:43:00Z | 372 | 17 | 0 | 0 | 0 |
| AEON | 1 | spot | Bitget | AEONUSDT | orderbook_ask_bids | range=1 | 2026-12-15T21:44:00Z | 2026-12-16T22:43:00Z | 1500 | 0 | 0 | 0 | 0 |
| AEON | 1 | spot | Bitget | AEONUSDT | orderbook_ask_bids | range=2 | 2026-12-15T21:44:00Z | 2026-12-16T22:43:00Z | 1500 | 0 | 0 | 0 | 0 |
| AEON | 1 | spot | Bitget | AEONUSDT | orderbook_ask_bids | range=5 | 2026-12-15T21:44:00Z | 2026-12-16T22:43:00Z | 1500 | 0 | 0 | 0 | 0 |
| AEON | 1 | spot | Bitget | AEONUSDT | orderbook_ask_bids | range=10 | 2026-12-15T21:44:00Z | 2026-12-16T22:43:00Z | 1500 | 0 | 0 | 0 | 0 |
| AEON | 1 | spot | Gate | AEON_USDT | price_ohlc | — | 2026-12-15T21:44:00Z | 2026-12-16T22:43:00Z | 1500 | 0 | 0 | 0 | 0 |
| AEON | 1 | spot | Gate | AEON_USDT | taker_buy_sell_usd | — | 2026-12-15T22:35:00Z | 2026-12-16T22:34:00Z | 78 | 51 | 0 | 0 | 0 |
| AEON | 1 | spot | Gate | AEON_USDT | orderbook_ask_bids | range=1 | 2026-12-15T21:44:00Z | 2026-12-16T22:43:00Z | 1500 | 0 | 0 | 0 | 0 |
| AEON | 1 | spot | Gate | AEON_USDT | orderbook_ask_bids | range=2 | 2026-12-15T21:44:00Z | 2026-12-16T22:43:00Z | 1500 | 0 | 0 | 0 | 0 |
| AEON | 1 | spot | Gate | AEON_USDT | orderbook_ask_bids | range=5 | 2026-12-15T21:44:00Z | 2026-12-16T22:43:00Z | 1500 | 0 | 0 | 0 | 0 |
| AEON | 1 | spot | Gate | AEON_USDT | orderbook_ask_bids | range=10 | 2026-12-15T21:44:00Z | 2026-12-16T22:43:00Z | 1500 | 0 | 0 | 0 | 0 |
| AEON | 1 | spot | OKX | AEON-USDT | price_ohlc | — | 2026-12-15T21:44:00Z | 2026-12-16T22:43:00Z | 1500 | 0 | 0 | 0 | 0 |
| AEON | 1 | spot | OKX | AEON-USDT | taker_buy_sell_usd | — | 2026-12-15T21:48:00Z | 2026-12-16T22:43:00Z | 386 | 4 | 0 | 0 | 0 |
| AEON | 1 | spot | OKX | AEON-USDT | orderbook_ask_bids | range=1 | 2026-12-15T21:44:00Z | 2026-12-16T22:43:00Z | 1500 | 0 | 0 | 0 | 0 |
| AEON | 1 | spot | OKX | AEON-USDT | orderbook_ask_bids | range=2 | 2026-12-15T21:44:00Z | 2026-12-16T22:43:00Z | 1500 | 0 | 0 | 0 | 0 |
| AEON | 1 | spot | OKX | AEON-USDT | orderbook_ask_bids | range=5 | 2026-12-15T21:44:00Z | 2026-12-16T22:43:00Z | 1500 | 0 | 0 | 0 | 0 |
| AEON | 1 | spot | OKX | AEON-USDT | orderbook_ask_bids | range=10 | 2026-12-15T21:44:00Z | 2026-12-16T22:43:00Z | 1500 | 0 | 0 | 0 | 0 |
| AEON | 1 | spot | Upbit | AEON-USDT | price_ohlc | — | — | — | 0 | no data | 2 | 0 | 0 |
| AEON | 1 | spot | Upbit | AEON-USDT | taker_buy_sell_usd | — | — | — | 0 | no data | 2 | 0 | 0 |
| AEON | 1 | spot | Upbit | AEON-USDT | orderbook_ask_bids | range=1 | — | — | 0 | no data | 2 | 0 | 0 |
| AEON | 1 | spot | Upbit | AEON-USDT | orderbook_ask_bids | range=2 | — | — | 0 | no data | 2 | 0 | 0 |
| AEON | 1 | spot | Upbit | AEON-USDT | orderbook_ask_bids | range=5 | — | — | 0 | no data | 2 | 0 | 0 |
| AEON | 1 | spot | Upbit | AEON-USDT | orderbook_ask_bids | range=10 | — | — | 0 | no data | 2 | 0 | 0 |
| NOT | 1 | futures | Aster | NOTUSDT | price_ohlc | — | 2026-12-16T02:15:00Z | 2026-12-16T17:34:00Z | 920 | 80 | 1 | 0 | 0 |
| NOT | 1 | futures | Aster | NOTUSDT | open_interest_ohlc_usd | — | 2026-12-16T00:55:00Z | 2026-12-17T01:54:00Z | 1500 | 0 | 0 | 0 | 0 |
| NOT | 1 | futures | Aster | NOTUSDT | liquidation_usd | — | 2026-12-16T00:55:00Z | 2026-12-17T01:54:00Z | 1500 | 0 | 0 | 0 | 0 |
| NOT | 1 | futures | Aster | NOTUSDT | taker_buy_sell_usd | — | 2026-12-16T00:55:00Z | 2026-12-17T01:54:00Z | 1500 | 0 | 0 | 0 | 0 |
| NOT | 1 | futures | Aster | NOTUSDT | orderbook_ask_bids | range=1 | 2026-12-16T00:55:00Z | 2026-12-17T01:54:00Z | 1500 | 0 | 0 | 0 | 0 |
| NOT | 1 | futures | Aster | NOTUSDT | orderbook_ask_bids | range=2 | 2026-12-16T00:55:00Z | 2026-12-17T01:54:00Z | 1500 | 0 | 0 | 0 | 0 |
| NOT | 1 | futures | Aster | NOTUSDT | orderbook_ask_bids | range=5 | 2026-12-16T00:55:00Z | 2026-12-17T01:54:00Z | 1500 | 0 | 0 | 0 | 0 |
| NOT | 1 | futures | Aster | NOTUSDT | orderbook_ask_bids | range=10 | 2026-12-16T00:55:00Z | 2026-12-17T01:54:00Z | 1500 | 0 | 0 | 0 | 0 |
| NOT | 1 | futures | Binance | NOTUSDT | price_ohlc | — | 2026-12-16T00:55:00Z | 2026-12-17T01:54:00Z | 1500 | 0 | 0 | 0 | 0 |
| NOT | 1 | futures | Binance | NOTUSDT | open_interest_ohlc_usd | — | 2026-12-16T00:55:00Z | 2026-12-17T01:54:00Z | 1500 | 0 | 0 | 0 | 0 |
| NOT | 1 | futures | Binance | NOTUSDT | liquidation_usd | — | 2026-12-16T00:55:00Z | 2026-12-17T01:54:00Z | 1500 | 0 | 0 | 0 | 0 |
| NOT | 1 | futures | Binance | NOTUSDT | taker_buy_sell_usd | — | 2026-12-16T00:55:00Z | 2026-12-17T01:54:00Z | 1500 | 0 | 0 | 0 | 0 |
| NOT | 1 | futures | Binance | NOTUSDT | orderbook_ask_bids | range=1 | 2026-12-16T00:55:00Z | 2026-12-17T01:54:00Z | 1500 | 0 | 0 | 0 | 0 |
| NOT | 1 | futures | Binance | NOTUSDT | orderbook_ask_bids | range=2 | 2026-12-16T00:55:00Z | 2026-12-17T01:54:00Z | 1500 | 0 | 0 | 0 | 0 |
| NOT | 1 | futures | Binance | NOTUSDT | orderbook_ask_bids | range=5 | 2026-12-16T00:55:00Z | 2026-12-17T01:54:00Z | 1500 | 0 | 0 | 0 | 0 |
| NOT | 1 | futures | Binance | NOTUSDT | orderbook_ask_bids | range=10 | 2026-12-16T00:55:00Z | 2026-12-17T01:54:00Z | 1500 | 0 | 0 | 0 | 0 |
| NOT | 1 | futures | BingX | NOT-USDT | price_ohlc | — | 2026-12-16T00:55:00Z | 2026-12-17T01:54:00Z | 1500 | 0 | 0 | 0 | 0 |
| NOT | 1 | futures | BingX | NOT-USDT | open_interest_ohlc_usd | — | 2026-12-16T00:55:00Z | 2026-12-17T01:54:00Z | 1500 | 0 | 0 | 0 | 0 |
| NOT | 1 | futures | BingX | NOT-USDT | liquidation_usd | — | 2026-12-16T00:55:00Z | 2026-12-17T01:54:00Z | 1500 | 0 | 0 | 0 | 0 |
| NOT | 1 | futures | BingX | NOT-USDT | taker_buy_sell_usd | — | 2026-12-16T00:55:00Z | 2026-12-17T01:54:00Z | 1500 | 0 | 0 | 0 | 0 |
| NOT | 1 | futures | BingX | NOT-USDT | orderbook_ask_bids | range=1 | 2026-12-16T00:55:00Z | 2026-12-17T01:54:00Z | 1500 | 0 | 0 | 0 | 0 |
| NOT | 1 | futures | BingX | NOT-USDT | orderbook_ask_bids | range=2 | 2026-12-16T00:55:00Z | 2026-12-17T01:54:00Z | 1500 | 0 | 0 | 0 | 0 |
| NOT | 1 | futures | BingX | NOT-USDT | orderbook_ask_bids | range=5 | 2026-12-16T00:55:00Z | 2026-12-17T01:54:00Z | 1500 | 0 | 0 | 0 | 0 |
| NOT | 1 | futures | BingX | NOT-USDT | orderbook_ask_bids | range=10 | 2026-12-16T00:55:00Z | 2026-12-17T01:54:00Z | 1500 | 0 | 0 | 0 | 0 |
| NOT | 1 | futures | BingX | NOT-USDC | price_ohlc | — | 2026-12-16T00:55:00Z | 2026-12-17T01:54:00Z | 1500 | 0 | 0 | 0 | 0 |
| NOT | 1 | futures | BingX | NOT-USDC | open_interest_ohlc_usd | — | 2026-12-16T00:55:00Z | 2026-12-17T01:54:00Z | 1500 | 0 | 0 | 0 | 0 |
| NOT | 1 | futures | BingX | NOT-USDC | liquidation_usd | — | 2026-12-16T00:55:00Z | 2026-12-17T01:54:00Z | 1500 | 0 | 0 | 0 | 0 |
| NOT | 1 | futures | BingX | NOT-USDC | taker_buy_sell_usd | — | 2026-12-16T00:55:00Z | 2026-12-17T01:54:00Z | 1500 | 0 | 0 | 0 | 0 |
| NOT | 1 | futures | BingX | NOT-USDC | orderbook_ask_bids | range=1 | — | — | 0 | no data | 2 | 0 | 0 |
| NOT | 1 | futures | BingX | NOT-USDC | orderbook_ask_bids | range=2 | — | — | 0 | no data | 2 | 0 | 0 |
| NOT | 1 | futures | BingX | NOT-USDC | orderbook_ask_bids | range=5 | — | — | 0 | no data | 2 | 0 | 0 |
| NOT | 1 | futures | BingX | NOT-USDC | orderbook_ask_bids | range=10 | — | — | 0 | no data | 2 | 0 | 0 |
| NOT | 1 | futures | Bitget | NOTUSDT_UMCBL | price_ohlc | — | 2026-12-16T00:57:00Z | 2026-12-17T01:54:00Z | 1498 | 2 | 0 | 0 | 0 |
| NOT | 1 | futures | Bitget | NOTUSDT_UMCBL | open_interest_ohlc_usd | — | 2026-12-16T00:55:00Z | 2026-12-17T01:54:00Z | 1500 | 0 | 0 | 0 | 0 |
| NOT | 1 | futures | Bitget | NOTUSDT_UMCBL | liquidation_usd | — | 2026-12-16T00:55:00Z | 2026-12-17T01:54:00Z | 1500 | 0 | 0 | 0 | 0 |
| NOT | 1 | futures | Bitget | NOTUSDT_UMCBL | taker_buy_sell_usd | — | 2026-12-16T00:55:00Z | 2026-12-17T01:54:00Z | 1500 | 0 | 0 | 0 | 0 |
| NOT | 1 | futures | Bitget | NOTUSDT_UMCBL | orderbook_ask_bids | range=1 | 2026-12-16T00:55:00Z | 2026-12-17T01:54:00Z | 1500 | 0 | 0 | 0 | 0 |
| NOT | 1 | futures | Bitget | NOTUSDT_UMCBL | orderbook_ask_bids | range=2 | 2026-12-16T00:55:00Z | 2026-12-17T01:54:00Z | 1500 | 0 | 0 | 0 | 0 |
| NOT | 1 | futures | Bitget | NOTUSDT_UMCBL | orderbook_ask_bids | range=5 | 2026-12-16T00:55:00Z | 2026-12-17T01:54:00Z | 1500 | 0 | 0 | 0 | 0 |
| NOT | 1 | futures | Bitget | NOTUSDT_UMCBL | orderbook_ask_bids | range=10 | 2026-12-16T00:55:00Z | 2026-12-17T01:54:00Z | 1500 | 0 | 0 | 0 | 0 |
| NOT | 1 | futures | Bitunix | NOTUSDT | price_ohlc | — | 2026-12-16T00:55:00Z | 2026-12-17T01:54:00Z | 1500 | 0 | 0 | 0 | 0 |
| NOT | 1 | futures | Bitunix | NOTUSDT | open_interest_ohlc_usd | — | 2026-12-16T00:55:00Z | 2026-12-17T01:54:00Z | 1500 | 0 | 0 | 0 | 0 |
| NOT | 1 | futures | Bitunix | NOTUSDT | liquidation_usd | — | 2026-12-16T00:55:00Z | 2026-12-17T01:54:00Z | 1500 | 0 | 0 | 0 | 0 |
| NOT | 1 | futures | Bitunix | NOTUSDT | taker_buy_sell_usd | — | 2026-12-16T00:55:00Z | 2026-12-17T01:54:00Z | 1500 | 0 | 0 | 0 | 0 |
| NOT | 1 | futures | Bitunix | NOTUSDT | orderbook_ask_bids | range=1 | 2026-12-16T00:55:00Z | 2026-12-17T01:54:00Z | 1500 | 0 | 0 | 0 | 0 |
| NOT | 1 | futures | Bitunix | NOTUSDT | orderbook_ask_bids | range=2 | 2026-12-16T00:55:00Z | 2026-12-17T01:54:00Z | 1500 | 0 | 0 | 0 | 0 |
| NOT | 1 | futures | Bitunix | NOTUSDT | orderbook_ask_bids | range=5 | 2026-12-16T00:55:00Z | 2026-12-17T01:54:00Z | 1500 | 0 | 0 | 0 | 0 |
| NOT | 1 | futures | Bitunix | NOTUSDT | orderbook_ask_bids | range=10 | 2026-12-16T00:55:00Z | 2026-12-17T01:54:00Z | 1500 | 0 | 0 | 0 | 0 |
| NOT | 1 | futures | Bybit | NOTPERP | price_ohlc | — | 2026-12-16T01:21:00Z | 2026-12-17T01:54:00Z | 1466 | 26 | 0 | 0 | 0 |
| NOT | 1 | futures | Bybit | NOTPERP | open_interest_ohlc_usd | — | 2026-12-16T00:55:00Z | 2026-12-17T01:54:00Z | 1500 | 0 | 0 | 0 | 0 |
| NOT | 1 | futures | Bybit | NOTPERP | liquidation_usd | — | 2026-12-16T00:55:00Z | 2026-12-17T01:54:00Z | 1500 | 0 | 0 | 0 | 0 |
| NOT | 1 | futures | Bybit | NOTPERP | taker_buy_sell_usd | — | 2026-12-16T00:55:00Z | 2026-12-17T01:54:00Z | 1500 | 0 | 0 | 0 | 0 |
| NOT | 1 | futures | Bybit | NOTPERP | orderbook_ask_bids | range=1 | 2026-12-16T00:55:00Z | 2026-12-17T01:54:00Z | 1500 | 0 | 0 | 0 | 0 |
| NOT | 1 | futures | Bybit | NOTPERP | orderbook_ask_bids | range=2 | 2026-12-16T00:55:00Z | 2026-12-17T01:54:00Z | 1500 | 0 | 0 | 0 | 0 |
| NOT | 1 | futures | Bybit | NOTPERP | orderbook_ask_bids | range=5 | 2026-12-16T00:55:00Z | 2026-12-17T01:54:00Z | 1500 | 0 | 0 | 0 | 0 |
| NOT | 1 | futures | Bybit | NOTPERP | orderbook_ask_bids | range=10 | 2026-12-16T00:55:00Z | 2026-12-17T01:54:00Z | 1500 | 0 | 0 | 0 | 0 |
| NOT | 1 | futures | Bybit | NOTUSDT | price_ohlc | — | 2026-12-16T00:55:00Z | 2026-12-17T01:54:00Z | 1500 | 0 | 0 | 0 | 0 |
| NOT | 1 | futures | Bybit | NOTUSDT | open_interest_ohlc_usd | — | 2026-12-16T00:55:00Z | 2026-12-17T01:54:00Z | 1500 | 0 | 0 | 0 | 0 |
| NOT | 1 | futures | Bybit | NOTUSDT | liquidation_usd | — | 2026-12-16T00:55:00Z | 2026-12-17T01:54:00Z | 1500 | 0 | 0 | 0 | 0 |
| NOT | 1 | futures | Bybit | NOTUSDT | taker_buy_sell_usd | — | 2026-12-16T00:55:00Z | 2026-12-17T01:54:00Z | 1500 | 0 | 0 | 0 | 0 |
| NOT | 1 | futures | Bybit | NOTUSDT | orderbook_ask_bids | range=1 | 2026-12-16T00:55:00Z | 2026-12-17T01:54:00Z | 1500 | 0 | 0 | 0 | 0 |
| NOT | 1 | futures | Bybit | NOTUSDT | orderbook_ask_bids | range=2 | 2026-12-16T00:55:00Z | 2026-12-17T01:54:00Z | 1500 | 0 | 0 | 0 | 0 |
| NOT | 1 | futures | Bybit | NOTUSDT | orderbook_ask_bids | range=5 | 2026-12-16T00:55:00Z | 2026-12-17T01:54:00Z | 1500 | 0 | 0 | 0 | 0 |
| NOT | 1 | futures | Bybit | NOTUSDT | orderbook_ask_bids | range=10 | 2026-12-16T00:55:00Z | 2026-12-17T01:54:00Z | 1500 | 0 | 0 | 0 | 0 |
| NOT | 1 | futures | Crypto.com | NOTUSD-PERP | price_ohlc | — | — | — | 0 | no data | 2 | 0 | 0 |
| NOT | 1 | futures | Crypto.com | NOTUSD-PERP | open_interest_ohlc_usd | — | 2026-12-16T00:55:00Z | 2026-12-17T01:54:00Z | 1500 | 0 | 0 | 0 | 0 |
| NOT | 1 | futures | Crypto.com | NOTUSD-PERP | liquidation_usd | — | 2026-12-16T00:55:00Z | 2026-12-17T01:54:00Z | 1500 | 0 | 0 | 0 | 0 |
| NOT | 1 | futures | Crypto.com | NOTUSD-PERP | taker_buy_sell_usd | — | 2026-12-16T00:55:00Z | 2026-12-17T01:54:00Z | 1500 | 0 | 0 | 0 | 0 |
| NOT | 1 | futures | Crypto.com | NOTUSD-PERP | orderbook_ask_bids | range=1 | — | — | 0 | no data | 2 | 0 | 0 |
| NOT | 1 | futures | Crypto.com | NOTUSD-PERP | orderbook_ask_bids | range=2 | — | — | 0 | no data | 2 | 0 | 0 |
| NOT | 1 | futures | Crypto.com | NOTUSD-PERP | orderbook_ask_bids | range=5 | — | — | 0 | no data | 2 | 0 | 0 |
| NOT | 1 | futures | Crypto.com | NOTUSD-PERP | orderbook_ask_bids | range=10 | — | — | 0 | no data | 2 | 0 | 0 |
| NOT | 1 | futures | Gate | NOT_USDT | price_ohlc | — | 2026-12-16T00:55:00Z | 2026-12-17T01:54:00Z | 1500 | 0 | 0 | 0 | 0 |
| NOT | 1 | futures | Gate | NOT_USDT | open_interest_ohlc_usd | — | 2026-12-16T00:55:00Z | 2026-12-17T01:54:00Z | 1500 | 0 | 0 | 0 | 0 |
| NOT | 1 | futures | Gate | NOT_USDT | liquidation_usd | — | 2026-12-16T00:55:00Z | 2026-12-17T01:54:00Z | 1500 | 0 | 0 | 0 | 0 |
| NOT | 1 | futures | Gate | NOT_USDT | taker_buy_sell_usd | — | 2026-12-16T00:55:00Z | 2026-12-17T01:54:00Z | 1500 | 0 | 0 | 0 | 0 |
| NOT | 1 | futures | Gate | NOT_USDT | orderbook_ask_bids | range=1 | 2026-12-16T00:55:00Z | 2026-12-17T01:54:00Z | 1500 | 0 | 0 | 0 | 0 |
| NOT | 1 | futures | Gate | NOT_USDT | orderbook_ask_bids | range=2 | 2026-12-16T00:55:00Z | 2026-12-17T01:54:00Z | 1500 | 0 | 0 | 0 | 0 |
| NOT | 1 | futures | Gate | NOT_USDT | orderbook_ask_bids | range=5 | 2026-12-16T00:55:00Z | 2026-12-17T01:54:00Z | 1500 | 0 | 0 | 0 | 0 |
| NOT | 1 | futures | Gate | NOT_USDT | orderbook_ask_bids | range=10 | 2026-12-16T00:55:00Z | 2026-12-17T01:54:00Z | 1500 | 0 | 0 | 0 | 0 |
| NOT | 1 | futures | Hotcoin | NOTUSDT | price_ohlc | — | 2026-12-16T00:55:00Z | 2026-12-17T01:54:00Z | 1500 | 0 | 0 | 0 | 0 |
| NOT | 1 | futures | Hotcoin | NOTUSDT | open_interest_ohlc_usd | — | 2026-12-16T00:55:00Z | 2026-12-17T01:54:00Z | 1500 | 0 | 0 | 0 | 0 |
| NOT | 1 | futures | Hotcoin | NOTUSDT | liquidation_usd | — | 2026-12-16T00:55:00Z | 2026-12-17T01:54:00Z | 1500 | 0 | 0 | 0 | 0 |
| NOT | 1 | futures | Hotcoin | NOTUSDT | taker_buy_sell_usd | — | 2026-12-16T00:55:00Z | 2026-12-17T01:54:00Z | 1500 | 0 | 0 | 0 | 0 |
| NOT | 1 | futures | Hotcoin | NOTUSDT | orderbook_ask_bids | range=1 | — | — | 0 | no data | 2 | 0 | 0 |
| NOT | 1 | futures | Hotcoin | NOTUSDT | orderbook_ask_bids | range=2 | — | — | 0 | no data | 2 | 0 | 0 |
| NOT | 1 | futures | Hotcoin | NOTUSDT | orderbook_ask_bids | range=5 | — | — | 0 | no data | 2 | 0 | 0 |
| NOT | 1 | futures | Hotcoin | NOTUSDT | orderbook_ask_bids | range=10 | — | — | 0 | no data | 2 | 0 | 0 |
| NOT | 1 | futures | Hyperliquid | NOT-USD | price_ohlc | — | 2026-12-16T00:55:00Z | 2026-12-17T01:54:00Z | 1500 | 0 | 0 | 0 | 0 |
| NOT | 1 | futures | Hyperliquid | NOT-USD | open_interest_ohlc_usd | — | 2026-12-16T00:55:00Z | 2026-12-17T01:54:00Z | 1500 | 0 | 0 | 0 | 0 |
| NOT | 1 | futures | Hyperliquid | NOT-USD | liquidation_usd | — | 2026-12-16T00:55:00Z | 2026-12-17T01:54:00Z | 1500 | 0 | 0 | 0 | 0 |
| NOT | 1 | futures | Hyperliquid | NOT-USD | taker_buy_sell_usd | — | 2026-12-16T00:55:00Z | 2026-12-17T01:54:00Z | 1500 | 0 | 0 | 0 | 0 |
| NOT | 1 | futures | Hyperliquid | NOT-USD | orderbook_ask_bids | range=1 | 2026-12-16T00:55:00Z | 2026-12-17T01:54:00Z | 1500 | 0 | 0 | 0 | 0 |
| NOT | 1 | futures | Hyperliquid | NOT-USD | orderbook_ask_bids | range=2 | 2026-12-16T00:55:00Z | 2026-12-17T01:54:00Z | 1500 | 0 | 0 | 0 | 0 |
| NOT | 1 | futures | Hyperliquid | NOT-USD | orderbook_ask_bids | range=5 | 2026-12-16T00:55:00Z | 2026-12-17T01:54:00Z | 1500 | 0 | 0 | 0 | 0 |
| NOT | 1 | futures | Hyperliquid | NOT-USD | orderbook_ask_bids | range=10 | 2026-12-16T00:55:00Z | 2026-12-17T01:54:00Z | 1500 | 0 | 0 | 0 | 0 |
| NOT | 1 | futures | Kraken | PF_NOTUSD | price_ohlc | — | 2026-12-16T02:40:00Z | 2026-12-17T01:54:00Z | 1366 | 105 | 0 | 0 | 0 |
| NOT | 1 | futures | Kraken | PF_NOTUSD | open_interest_ohlc_usd | — | 2026-12-16T00:55:00Z | 2026-12-17T01:54:00Z | 1500 | 0 | 0 | 0 | 0 |
| NOT | 1 | futures | Kraken | PF_NOTUSD | liquidation_usd | — | 2026-12-16T00:55:00Z | 2026-12-17T01:54:00Z | 1500 | 0 | 0 | 0 | 0 |
| NOT | 1 | futures | Kraken | PF_NOTUSD | taker_buy_sell_usd | — | 2026-12-16T00:55:00Z | 2026-12-17T01:54:00Z | 1500 | 0 | 0 | 0 | 0 |
| NOT | 1 | futures | Kraken | PF_NOTUSD | orderbook_ask_bids | range=1 | — | — | 0 | no data | 2 | 0 | 0 |
| NOT | 1 | futures | Kraken | PF_NOTUSD | orderbook_ask_bids | range=2 | — | — | 0 | no data | 2 | 0 | 0 |
| NOT | 1 | futures | Kraken | PF_NOTUSD | orderbook_ask_bids | range=5 | — | — | 0 | no data | 2 | 0 | 0 |
| NOT | 1 | futures | Kraken | PF_NOTUSD | orderbook_ask_bids | range=10 | — | — | 0 | no data | 2 | 0 | 0 |
| NOT | 1 | futures | KuCoin | NOTUSDTM | price_ohlc | — | 2026-12-16T00:55:00Z | 2026-12-17T01:54:00Z | 1500 | 0 | 0 | 0 | 0 |
| NOT | 1 | futures | KuCoin | NOTUSDTM | open_interest_ohlc_usd | — | 2026-12-16T00:55:00Z | 2026-12-17T01:54:00Z | 1500 | 0 | 0 | 0 | 0 |
| NOT | 1 | futures | KuCoin | NOTUSDTM | liquidation_usd | — | 2026-12-16T00:55:00Z | 2026-12-17T01:54:00Z | 1500 | 0 | 0 | 0 | 0 |
| NOT | 1 | futures | KuCoin | NOTUSDTM | taker_buy_sell_usd | — | 2026-12-16T00:55:00Z | 2026-12-17T01:54:00Z | 1500 | 0 | 0 | 0 | 0 |
| NOT | 1 | futures | KuCoin | NOTUSDTM | orderbook_ask_bids | range=1 | 2026-12-16T00:55:00Z | 2026-12-17T01:54:00Z | 1500 | 0 | 0 | 0 | 0 |
| NOT | 1 | futures | KuCoin | NOTUSDTM | orderbook_ask_bids | range=2 | 2026-12-16T00:55:00Z | 2026-12-17T01:54:00Z | 1436 | 0 | 0 | 0 | 0 |
| NOT | 1 | futures | KuCoin | NOTUSDTM | orderbook_ask_bids | range=5 | 2026-12-16T00:55:00Z | 2026-12-17T01:54:00Z | 1436 | 0 | 0 | 0 | 0 |
| NOT | 1 | futures | KuCoin | NOTUSDTM | orderbook_ask_bids | range=10 | 2026-12-16T00:55:00Z | 2026-12-17T01:54:00Z | 1436 | 0 | 0 | 0 | 0 |
| NOT | 1 | futures | LBank | NOTUSDT | price_ohlc | — | 2026-12-16T00:55:00Z | 2026-12-17T01:54:00Z | 1500 | 0 | 0 | 0 | 0 |
| NOT | 1 | futures | LBank | NOTUSDT | open_interest_ohlc_usd | — | 2026-12-16T00:55:00Z | 2026-12-17T01:54:00Z | 1500 | 0 | 0 | 0 | 0 |
| NOT | 1 | futures | LBank | NOTUSDT | liquidation_usd | — | 2026-12-16T00:55:00Z | 2026-12-17T01:54:00Z | 1500 | 0 | 0 | 0 | 0 |
| NOT | 1 | futures | LBank | NOTUSDT | taker_buy_sell_usd | — | 2026-12-16T00:55:00Z | 2026-12-17T01:54:00Z | 1500 | 0 | 0 | 0 | 0 |
| NOT | 1 | futures | LBank | NOTUSDT | orderbook_ask_bids | range=1 | 2026-12-16T00:55:00Z | 2026-12-17T01:54:00Z | 1500 | 0 | 0 | 0 | 0 |
| NOT | 1 | futures | LBank | NOTUSDT | orderbook_ask_bids | range=2 | 2026-12-16T00:55:00Z | 2026-12-17T01:54:00Z | 1500 | 0 | 0 | 0 | 0 |
| NOT | 1 | futures | LBank | NOTUSDT | orderbook_ask_bids | range=5 | 2026-12-16T00:55:00Z | 2026-12-17T01:54:00Z | 1500 | 0 | 0 | 0 | 0 |
| NOT | 1 | futures | LBank | NOTUSDT | orderbook_ask_bids | range=10 | 2026-12-16T00:55:00Z | 2026-12-17T01:54:00Z | 1500 | 0 | 0 | 0 | 0 |
| NOT | 1 | futures | MEXC | NOT_USDT | price_ohlc | — | 2026-12-16T00:55:00Z | 2026-12-17T01:54:00Z | 1500 | 0 | 0 | 0 | 0 |
| NOT | 1 | futures | MEXC | NOT_USDT | open_interest_ohlc_usd | — | 2026-12-16T00:55:00Z | 2026-12-17T01:54:00Z | 1500 | 0 | 0 | 0 | 0 |
| NOT | 1 | futures | MEXC | NOT_USDT | liquidation_usd | — | 2026-12-16T00:55:00Z | 2026-12-17T01:54:00Z | 1500 | 0 | 0 | 0 | 0 |
| NOT | 1 | futures | MEXC | NOT_USDT | taker_buy_sell_usd | — | 2026-12-16T00:55:00Z | 2026-12-17T01:54:00Z | 1500 | 0 | 0 | 0 | 0 |
| NOT | 1 | futures | MEXC | NOT_USDT | orderbook_ask_bids | range=1 | 2026-12-16T00:55:00Z | 2026-12-17T01:54:00Z | 1500 | 0 | 0 | 0 | 0 |
| NOT | 1 | futures | MEXC | NOT_USDT | orderbook_ask_bids | range=2 | 2026-12-16T00:55:00Z | 2026-12-17T01:54:00Z | 1500 | 0 | 0 | 0 | 0 |
| NOT | 1 | futures | MEXC | NOT_USDT | orderbook_ask_bids | range=5 | 2026-12-16T00:55:00Z | 2026-12-17T01:54:00Z | 1500 | 0 | 0 | 0 | 0 |
| NOT | 1 | futures | MEXC | NOT_USDT | orderbook_ask_bids | range=10 | 2026-12-16T00:55:00Z | 2026-12-17T01:54:00Z | 1500 | 0 | 0 | 0 | 0 |
| NOT | 1 | futures | OKX | NOT-USDT-SWAP | price_ohlc | — | 2026-12-16T00:55:00Z | 2026-12-17T01:54:00Z | 1500 | 0 | 0 | 0 | 0 |
| NOT | 1 | futures | OKX | NOT-USDT-SWAP | open_interest_ohlc_usd | — | 2026-12-16T00:55:00Z | 2026-12-17T01:54:00Z | 1500 | 0 | 0 | 0 | 0 |
| NOT | 1 | futures | OKX | NOT-USDT-SWAP | liquidation_usd | — | 2026-12-16T00:55:00Z | 2026-12-17T01:54:00Z | 1500 | 0 | 0 | 0 | 0 |
| NOT | 1 | futures | OKX | NOT-USDT-SWAP | taker_buy_sell_usd | — | 2026-12-16T00:55:00Z | 2026-12-17T01:54:00Z | 1500 | 0 | 0 | 0 | 0 |
| NOT | 1 | futures | OKX | NOT-USDT-SWAP | orderbook_ask_bids | range=1 | 2026-12-16T00:55:00Z | 2026-12-17T01:54:00Z | 1500 | 0 | 0 | 0 | 0 |
| NOT | 1 | futures | OKX | NOT-USDT-SWAP | orderbook_ask_bids | range=2 | 2026-12-16T00:55:00Z | 2026-12-17T01:54:00Z | 1500 | 0 | 0 | 0 | 0 |
| NOT | 1 | futures | OKX | NOT-USDT-SWAP | orderbook_ask_bids | range=5 | 2026-12-16T00:55:00Z | 2026-12-17T01:54:00Z | 1500 | 0 | 0 | 0 | 0 |
| NOT | 1 | futures | OKX | NOT-USDT-SWAP | orderbook_ask_bids | range=10 | 2026-12-16T00:55:00Z | 2026-12-17T01:54:00Z | 1500 | 0 | 0 | 0 | 0 |
| NOT | 1 | futures | WhiteBIT | NOT_PERP | price_ohlc | — | 2026-12-16T00:55:00Z | 2026-12-17T01:54:00Z | 1500 | 0 | 0 | 0 | 0 |
| NOT | 1 | futures | WhiteBIT | NOT_PERP | open_interest_ohlc_usd | — | 2026-12-16T00:55:00Z | 2026-12-17T01:54:00Z | 1500 | 0 | 0 | 0 | 0 |
| NOT | 1 | futures | WhiteBIT | NOT_PERP | liquidation_usd | — | 2026-12-16T00:55:00Z | 2026-12-17T01:54:00Z | 1500 | 0 | 0 | 0 | 0 |
| NOT | 1 | futures | WhiteBIT | NOT_PERP | taker_buy_sell_usd | — | 2026-12-16T00:55:00Z | 2026-12-17T01:54:00Z | 1500 | 0 | 0 | 0 | 0 |
| NOT | 1 | futures | WhiteBIT | NOT_PERP | orderbook_ask_bids | range=1 | 2026-12-16T00:55:00Z | 2026-12-17T01:54:00Z | 1380 | 0 | 0 | 0 | 0 |
| NOT | 1 | futures | WhiteBIT | NOT_PERP | orderbook_ask_bids | range=2 | 2026-12-16T00:55:00Z | 2026-12-17T01:54:00Z | 1380 | 0 | 0 | 0 | 0 |
| NOT | 1 | futures | WhiteBIT | NOT_PERP | orderbook_ask_bids | range=5 | 2026-12-16T00:55:00Z | 2026-12-17T01:54:00Z | 1380 | 0 | 0 | 0 | 0 |
| NOT | 1 | futures | WhiteBIT | NOT_PERP | orderbook_ask_bids | range=10 | 2026-12-16T00:55:00Z | 2026-12-17T01:54:00Z | 1380 | 0 | 0 | 0 | 0 |
| NOT | 1 | spot | Binance | NOTUSDT | price_ohlc | — | 2026-12-16T00:55:00Z | 2026-12-17T01:54:00Z | 1500 | 0 | 0 | 0 | 0 |
| NOT | 1 | spot | Binance | NOTUSDT | taker_buy_sell_usd | — | 2026-12-16T00:57:00Z | 2026-12-17T01:50:00Z | 734 | 2 | 0 | 0 | 0 |
| NOT | 1 | spot | Binance | NOTUSDT | orderbook_ask_bids | range=1 | 2026-12-16T00:55:00Z | 2026-12-17T01:54:00Z | 1500 | 0 | 0 | 0 | 0 |
| NOT | 1 | spot | Binance | NOTUSDT | orderbook_ask_bids | range=2 | 2026-12-16T00:55:00Z | 2026-12-17T01:54:00Z | 1500 | 0 | 0 | 0 | 0 |
| NOT | 1 | spot | Binance | NOTUSDT | orderbook_ask_bids | range=5 | 2026-12-16T00:55:00Z | 2026-12-17T01:54:00Z | 1500 | 0 | 0 | 0 | 0 |
| NOT | 1 | spot | Binance | NOTUSDT | orderbook_ask_bids | range=10 | 2026-12-16T00:55:00Z | 2026-12-17T01:54:00Z | 1500 | 0 | 0 | 0 | 0 |
| NOT | 1 | spot | Bitget | NOTUSDT | price_ohlc | — | 2026-12-16T00:55:00Z | 2026-12-17T01:54:00Z | 1500 | 0 | 0 | 0 | 0 |
| NOT | 1 | spot | Bitget | NOTUSDT | taker_buy_sell_usd | — | 2026-12-16T00:57:00Z | 2026-12-17T01:53:00Z | 269 | 2 | 0 | 0 | 0 |
| NOT | 1 | spot | Bitget | NOTUSDT | orderbook_ask_bids | range=1 | 2026-12-16T00:55:00Z | 2026-12-17T01:54:00Z | 1500 | 0 | 0 | 0 | 0 |
| NOT | 1 | spot | Bitget | NOTUSDT | orderbook_ask_bids | range=2 | 2026-12-16T00:55:00Z | 2026-12-17T01:54:00Z | 1500 | 0 | 0 | 0 | 0 |
| NOT | 1 | spot | Bitget | NOTUSDT | orderbook_ask_bids | range=5 | 2026-12-16T00:55:00Z | 2026-12-17T01:54:00Z | 1500 | 0 | 0 | 0 | 0 |
| NOT | 1 | spot | Bitget | NOTUSDT | orderbook_ask_bids | range=10 | 2026-12-16T00:55:00Z | 2026-12-17T01:54:00Z | 1500 | 0 | 0 | 0 | 0 |
| NOT | 1 | spot | Bybit | NOTUSDT | price_ohlc | — | 2026-12-16T00:55:00Z | 2026-12-17T01:54:00Z | 1500 | 0 | 0 | 0 | 0 |
| NOT | 1 | spot | Bybit | NOTUSDT | taker_buy_sell_usd | — | 2026-12-16T01:05:00Z | 2026-12-17T01:45:00Z | 331 | 10 | 0 | 0 | 0 |
| NOT | 1 | spot | Bybit | NOTUSDT | orderbook_ask_bids | range=1 | 2026-12-16T00:55:00Z | 2026-12-17T01:54:00Z | 1500 | 0 | 0 | 0 | 0 |
| NOT | 1 | spot | Bybit | NOTUSDT | orderbook_ask_bids | range=2 | 2026-12-16T00:55:00Z | 2026-12-17T01:54:00Z | 1500 | 0 | 0 | 0 | 0 |
| NOT | 1 | spot | Bybit | NOTUSDT | orderbook_ask_bids | range=5 | 2026-12-16T00:55:00Z | 2026-12-17T01:54:00Z | 1500 | 0 | 0 | 0 | 0 |
| NOT | 1 | spot | Bybit | NOTUSDT | orderbook_ask_bids | range=10 | 2026-12-16T00:55:00Z | 2026-12-17T01:54:00Z | 1500 | 0 | 0 | 0 | 0 |
| NOT | 1 | spot | Crypto.com | NOT_USD | price_ohlc | — | 2026-12-16T00:55:00Z | 2026-12-17T01:54:00Z | 1500 | 0 | 0 | 0 | 0 |
| NOT | 1 | spot | Crypto.com | NOT_USD | taker_buy_sell_usd | — | 2026-12-16T04:48:00Z | 2026-12-16T22:54:00Z | 3 | 233 | 0 | 0 | 0 |
| NOT | 1 | spot | Crypto.com | NOT_USD | orderbook_ask_bids | range=1 | 2026-12-16T00:55:00Z | 2026-12-17T01:54:00Z | 1500 | 0 | 0 | 0 | 0 |
| NOT | 1 | spot | Crypto.com | NOT_USD | orderbook_ask_bids | range=2 | 2026-12-16T00:55:00Z | 2026-12-17T01:54:00Z | 1500 | 0 | 0 | 0 | 0 |
| NOT | 1 | spot | Crypto.com | NOT_USD | orderbook_ask_bids | range=5 | 2026-12-16T00:55:00Z | 2026-12-17T01:54:00Z | 1500 | 0 | 0 | 0 | 0 |
| NOT | 1 | spot | Crypto.com | NOT_USD | orderbook_ask_bids | range=10 | 2026-12-16T00:55:00Z | 2026-12-17T01:54:00Z | 1500 | 0 | 0 | 0 | 0 |
| NOT | 1 | spot | Crypto.com | NOT_USDT | price_ohlc | — | — | — | 0 | no data | 2 | 0 | 0 |
| NOT | 1 | spot | Crypto.com | NOT_USDT | taker_buy_sell_usd | — | — | — | 0 | no data | 2 | 0 | 0 |
| NOT | 1 | spot | Crypto.com | NOT_USDT | orderbook_ask_bids | range=1 | 2026-12-16T00:55:00Z | 2026-12-17T01:54:00Z | 1500 | 0 | 0 | 0 | 0 |
| NOT | 1 | spot | Crypto.com | NOT_USDT | orderbook_ask_bids | range=2 | 2026-12-16T00:55:00Z | 2026-12-17T01:54:00Z | 1500 | 0 | 0 | 0 | 0 |
| NOT | 1 | spot | Crypto.com | NOT_USDT | orderbook_ask_bids | range=5 | 2026-12-16T00:55:00Z | 2026-12-17T01:54:00Z | 1500 | 0 | 0 | 0 | 0 |
| NOT | 1 | spot | Crypto.com | NOT_USDT | orderbook_ask_bids | range=10 | 2026-12-16T00:55:00Z | 2026-12-17T01:54:00Z | 1500 | 0 | 0 | 0 | 0 |
| NOT | 1 | spot | Gate | NOT_USDT | price_ohlc | — | 2026-12-16T00:55:00Z | 2026-12-17T01:54:00Z | 1500 | 0 | 0 | 0 | 0 |
| NOT | 1 | spot | Gate | NOT_USDT | taker_buy_sell_usd | — | 2026-12-16T01:30:00Z | 2026-12-17T01:09:00Z | 106 | 35 | 0 | 0 | 0 |
| NOT | 1 | spot | Gate | NOT_USDT | orderbook_ask_bids | range=1 | 2026-12-16T00:55:00Z | 2026-12-17T01:54:00Z | 1500 | 0 | 0 | 0 | 0 |
| NOT | 1 | spot | Gate | NOT_USDT | orderbook_ask_bids | range=2 | 2026-12-16T00:55:00Z | 2026-12-17T01:54:00Z | 1500 | 0 | 0 | 0 | 0 |
| NOT | 1 | spot | Gate | NOT_USDT | orderbook_ask_bids | range=5 | 2026-12-16T00:55:00Z | 2026-12-17T01:54:00Z | 1500 | 0 | 0 | 0 | 0 |
| NOT | 1 | spot | Gate | NOT_USDT | orderbook_ask_bids | range=10 | 2026-12-16T00:55:00Z | 2026-12-17T01:54:00Z | 1500 | 0 | 0 | 0 | 0 |
| NOT | 1 | spot | Kraken | NOT/USD | price_ohlc | — | 2026-12-16T00:55:00Z | 2026-12-17T01:54:00Z | 1500 | 0 | 0 | 0 | 0 |
| NOT | 1 | spot | Kraken | NOT/USD | taker_buy_sell_usd | — | 2026-12-16T02:24:00Z | 2026-12-17T01:20:00Z | 82 | 89 | 0 | 0 | 0 |
| NOT | 1 | spot | Kraken | NOT/USD | orderbook_ask_bids | range=1 | 2026-12-16T00:55:00Z | 2026-12-17T01:54:00Z | 1500 | 0 | 0 | 0 | 0 |
| NOT | 1 | spot | Kraken | NOT/USD | orderbook_ask_bids | range=2 | 2026-12-16T00:55:00Z | 2026-12-17T01:54:00Z | 1500 | 0 | 0 | 0 | 0 |
| NOT | 1 | spot | Kraken | NOT/USD | orderbook_ask_bids | range=5 | 2026-12-16T00:55:00Z | 2026-12-17T01:54:00Z | 1500 | 0 | 0 | 0 | 0 |
| NOT | 1 | spot | Kraken | NOT/USD | orderbook_ask_bids | range=10 | 2026-12-16T00:55:00Z | 2026-12-17T01:54:00Z | 1500 | 0 | 0 | 0 | 0 |
| NOT | 1 | spot | OKX | NOT-USDT | price_ohlc | — | 2026-12-16T00:55:00Z | 2026-12-17T01:54:00Z | 1500 | 0 | 0 | 0 | 0 |
| NOT | 1 | spot | OKX | NOT-USDT | taker_buy_sell_usd | — | 2026-12-16T00:57:00Z | 2026-12-17T01:53:00Z | 450 | 2 | 0 | 0 | 0 |
| NOT | 1 | spot | OKX | NOT-USDT | orderbook_ask_bids | range=1 | 2026-12-16T00:55:00Z | 2026-12-17T01:54:00Z | 1500 | 0 | 0 | 0 | 0 |
| NOT | 1 | spot | OKX | NOT-USDT | orderbook_ask_bids | range=2 | 2026-12-16T00:55:00Z | 2026-12-17T01:54:00Z | 1500 | 0 | 0 | 0 | 0 |
| NOT | 1 | spot | OKX | NOT-USDT | orderbook_ask_bids | range=5 | 2026-12-16T00:55:00Z | 2026-12-17T01:54:00Z | 1500 | 0 | 0 | 0 | 0 |
| NOT | 1 | spot | OKX | NOT-USDT | orderbook_ask_bids | range=10 | 2026-12-16T00:55:00Z | 2026-12-17T01:54:00Z | 1500 | 0 | 0 | 0 | 0 |
| NOT | 1 | spot | Upbit | NOT-USDT | price_ohlc | — | — | — | 0 | no data | 2 | 0 | 0 |
| NOT | 1 | spot | Upbit | NOT-USDT | taker_buy_sell_usd | — | — | — | 0 | no data | 2 | 0 | 0 |
| NOT | 1 | spot | Upbit | NOT-USDT | orderbook_ask_bids | range=1 | — | — | 0 | no data | 2 | 0 | 0 |
| NOT | 1 | spot | Upbit | NOT-USDT | orderbook_ask_bids | range=2 | — | — | 0 | no data | 2 | 0 | 0 |
| NOT | 1 | spot | Upbit | NOT-USDT | orderbook_ask_bids | range=5 | — | — | 0 | no data | 2 | 0 | 0 |
| NOT | 1 | spot | Upbit | NOT-USDT | orderbook_ask_bids | range=10 | — | — | 0 | no data | 2 | 0 | 0 |
| NOT | 1 | spot | Upbit | NOT-KRW | price_ohlc | — | — | — | 0 | no data | 2 | 0 | 0 |
| NOT | 1 | spot | Upbit | NOT-KRW | taker_buy_sell_usd | — | — | — | 0 | no data | 2 | 0 | 0 |
| NOT | 1 | spot | Upbit | NOT-KRW | orderbook_ask_bids | range=1 | — | — | 0 | no data | 2 | 0 | 0 |
| NOT | 1 | spot | Upbit | NOT-KRW | orderbook_ask_bids | range=2 | — | — | 0 | no data | 2 | 0 | 0 |
| NOT | 1 | spot | Upbit | NOT-KRW | orderbook_ask_bids | range=5 | — | — | 0 | no data | 2 | 0 | 0 |
| NOT | 1 | spot | Upbit | NOT-KRW | orderbook_ask_bids | range=10 | — | — | 0 | no data | 2 | 0 | 0 |


| SKYAI | 1 | futures | Aster | SKYAIUSDT | large_limit_order_history | state=2 | — | — | 0 | — | 2 | 0 | 0 |
| SKYAI | 1 | futures | Aster | SKYAIUSDT | large_limit_order_history | state=3 | — | — | 0 | — | 2 | 0 | 0 |
| SKYAI | 1 | futures | Aster | SKYAIUSDT | liquidation_usd | — | 2026-12-18T12:45:00Z | 2026-12-19T05:29:00Z | 1005 | 0 | 0 | 0 | 0 |
| SKYAI | 1 | futures | Aster | SKYAIUSDT | open_interest_ohlc_usd | — | 2026-12-18T12:45:00Z | 2026-12-19T05:29:00Z | 1005 | 0 | 0 | 0 | 0 |
| SKYAI | 1 | futures | Aster | SKYAIUSDT | orderbook_ask_bids | range=1 | 2026-12-18T12:45:00Z | 2026-12-19T05:29:00Z | 1005 | 0 | 0 | 0 | 0 |
| SKYAI | 1 | futures | Aster | SKYAIUSDT | orderbook_ask_bids | range=2 | 2026-12-18T12:45:00Z | 2026-12-19T05:29:00Z | 1005 | 0 | 0 | 0 | 0 |
| SKYAI | 1 | futures | Aster | SKYAIUSDT | orderbook_ask_bids | range=5 | 2026-12-18T12:45:00Z | 2026-12-19T05:29:00Z | 1005 | 0 | 0 | 0 | 0 |
| SKYAI | 1 | futures | Aster | SKYAIUSDT | orderbook_ask_bids | range=10 | 2026-12-18T12:45:00Z | 2026-12-19T05:29:00Z | 1005 | 0 | 0 | 0 | 0 |
| SKYAI | 1 | futures | Aster | SKYAIUSDT | price_ohlc | — | 2026-12-18T12:45:00Z | 2026-12-19T05:29:00Z | 1005 | 0 | 0 | 0 | 0 |
| SKYAI | 1 | futures | Aster | SKYAIUSDT | taker_buy_sell_usd | — | 2026-12-18T12:45:00Z | 2026-12-19T05:29:00Z | 1005 | 0 | 0 | 0 | 0 |
| SKYAI | 1 | futures | Binance | SKYAIUSDT | large_limit_order_history | state=2 | 2026-12-19T02:52:17Z | 2026-12-19T04:25:00Z | 6 | 847 | 1 | 0 | 0 |
| SKYAI | 1 | futures | Binance | SKYAIUSDT | large_limit_order_history | state=3 | 2026-12-18T16:38:29Z | 2026-12-19T05:24:29Z | 11 | 233 | 1 | 0 | 0 |
| SKYAI | 1 | futures | Binance | SKYAIUSDT | liquidation_usd | — | 2026-12-18T12:45:00Z | 2026-12-19T05:29:00Z | 1005 | 0 | 0 | 0 | 0 |
| SKYAI | 1 | futures | Binance | SKYAIUSDT | open_interest_ohlc_usd | — | 2026-12-18T12:45:00Z | 2026-12-19T05:29:00Z | 1005 | 0 | 0 | 0 | 0 |
| SKYAI | 1 | futures | Binance | SKYAIUSDT | orderbook_ask_bids | range=1 | 2026-12-18T12:45:00Z | 2026-12-19T05:29:00Z | 1005 | 0 | 0 | 0 | 0 |
| SKYAI | 1 | futures | Binance | SKYAIUSDT | orderbook_ask_bids | range=2 | 2026-12-18T12:45:00Z | 2026-12-19T05:29:00Z | 1005 | 0 | 0 | 0 | 0 |
| SKYAI | 1 | futures | Binance | SKYAIUSDT | orderbook_ask_bids | range=5 | 2026-12-18T12:45:00Z | 2026-12-19T05:29:00Z | 1005 | 0 | 0 | 0 | 0 |
| SKYAI | 1 | futures | Binance | SKYAIUSDT | orderbook_ask_bids | range=10 | 2026-12-18T12:45:00Z | 2026-12-19T05:29:00Z | 1005 | 0 | 0 | 0 | 0 |
| SKYAI | 1 | futures | Binance | SKYAIUSDT | price_ohlc | — | 2026-12-18T12:45:00Z | 2026-12-19T05:29:00Z | 1005 | 0 | 0 | 0 | 0 |
| SKYAI | 1 | futures | Binance | SKYAIUSDT | taker_buy_sell_usd | — | 2026-12-18T12:45:00Z | 2026-12-19T05:29:00Z | 1005 | 0 | 0 | 0 | 0 |
| SKYAI | 1 | futures | BingX | SKYAI-USDT | large_limit_order_history | state=2 | — | — | 0 | — | 2 | 0 | 0 |
| SKYAI | 1 | futures | BingX | SKYAI-USDT | large_limit_order_history | state=3 | 2026-12-19T00:16:58Z | 2026-12-19T05:29:45Z | 672 | 691 | 0 | 0 | 0 |
| SKYAI | 1 | futures | BingX | SKYAI-USDT | liquidation_usd | — | 2026-12-18T12:45:00Z | 2026-12-19T05:29:00Z | 1005 | 0 | 0 | 0 | 0 |
| SKYAI | 1 | futures | BingX | SKYAI-USDT | open_interest_ohlc_usd | — | 2026-12-18T12:45:00Z | 2026-12-19T05:29:00Z | 1005 | 0 | 0 | 0 | 0 |
| SKYAI | 1 | futures | BingX | SKYAI-USDT | orderbook_ask_bids | range=1 | 2026-12-18T12:45:00Z | 2026-12-19T05:29:00Z | 1005 | 0 | 0 | 0 | 0 |
| SKYAI | 1 | futures | BingX | SKYAI-USDT | orderbook_ask_bids | range=2 | 2026-12-18T12:45:00Z | 2026-12-19T05:29:00Z | 1005 | 0 | 0 | 0 | 0 |
| SKYAI | 1 | futures | BingX | SKYAI-USDT | orderbook_ask_bids | range=5 | 2026-12-18T12:45:00Z | 2026-12-19T05:29:00Z | 1005 | 0 | 0 | 0 | 0 |
| SKYAI | 1 | futures | BingX | SKYAI-USDT | orderbook_ask_bids | range=10 | 2026-12-18T12:45:00Z | 2026-12-19T05:29:00Z | 1005 | 0 | 0 | 0 | 0 |
| SKYAI | 1 | futures | BingX | SKYAI-USDT | price_ohlc | — | 2026-12-18T12:45:00Z | 2026-12-19T05:29:00Z | 1005 | 0 | 0 | 0 | 0 |
| SKYAI | 1 | futures | BingX | SKYAI-USDT | taker_buy_sell_usd | — | 2026-12-18T12:45:00Z | 2026-12-19T05:29:00Z | 1005 | 0 | 0 | 0 | 0 |
| SKYAI | 1 | futures | Bitget | SKYAIUSDT_UMCBL | large_limit_order_history | state=2 | — | — | 0 | — | 2 | 0 | 0 |
| SKYAI | 1 | futures | Bitget | SKYAIUSDT_UMCBL | large_limit_order_history | state=3 | — | — | 0 | — | 2 | 0 | 0 |
| SKYAI | 1 | futures | Bitget | SKYAIUSDT_UMCBL | liquidation_usd | — | 2026-12-18T12:45:00Z | 2026-12-19T05:29:00Z | 1005 | 0 | 0 | 0 | 0 |
| SKYAI | 1 | futures | Bitget | SKYAIUSDT_UMCBL | open_interest_ohlc_usd | — | 2026-12-18T12:45:00Z | 2026-12-19T05:29:00Z | 1005 | 0 | 0 | 0 | 0 |
| SKYAI | 1 | futures | Bitget | SKYAIUSDT_UMCBL | orderbook_ask_bids | range=1 | 2026-12-18T12:45:00Z | 2026-12-19T05:29:00Z | 1005 | 0 | 0 | 0 | 0 |
| SKYAI | 1 | futures | Bitget | SKYAIUSDT_UMCBL | orderbook_ask_bids | range=2 | 2026-12-18T12:45:00Z | 2026-12-19T05:29:00Z | 1005 | 0 | 0 | 0 | 0 |
| SKYAI | 1 | futures | Bitget | SKYAIUSDT_UMCBL | orderbook_ask_bids | range=5 | 2026-12-18T12:45:00Z | 2026-12-19T05:29:00Z | 1005 | 0 | 0 | 0 | 0 |
| SKYAI | 1 | futures | Bitget | SKYAIUSDT_UMCBL | orderbook_ask_bids | range=10 | 2026-12-18T12:45:00Z | 2026-12-19T05:29:00Z | 1005 | 0 | 0 | 0 | 0 |
| SKYAI | 1 | futures | Bitget | SKYAIUSDT_UMCBL | price_ohlc | — | 2026-12-18T12:48:00Z | 2026-12-19T05:29:00Z | 1002 | 3 | 0 | 0 | 0 |
| SKYAI | 1 | futures | Bitget | SKYAIUSDT_UMCBL | taker_buy_sell_usd | — | 2026-12-18T12:45:00Z | 2026-12-19T05:29:00Z | 1005 | 0 | 0 | 0 | 0 |
| SKYAI | 1 | futures | Bitunix | SKYAIUSDT | large_limit_order_history | state=2 | — | — | 0 | — | 2 | 0 | 0 |
| SKYAI | 1 | futures | Bitunix | SKYAIUSDT | large_limit_order_history | state=3 | 2026-12-19T05:02:51Z | 2026-12-19T05:29:47Z | 91 | 977 | 0 | 0 | 0 |
| SKYAI | 1 | futures | Bitunix | SKYAIUSDT | liquidation_usd | — | 2026-12-18T12:45:00Z | 2026-12-19T05:29:00Z | 1005 | 0 | 0 | 0 | 0 |
| SKYAI | 1 | futures | Bitunix | SKYAIUSDT | open_interest_ohlc_usd | — | 2026-12-18T12:45:00Z | 2026-12-19T05:29:00Z | 1005 | 0 | 0 | 0 | 0 |
| SKYAI | 1 | futures | Bitunix | SKYAIUSDT | orderbook_ask_bids | range=1 | 2026-12-18T12:45:00Z | 2026-12-19T05:29:00Z | 1005 | 0 | 0 | 0 | 0 |
| SKYAI | 1 | futures | Bitunix | SKYAIUSDT | orderbook_ask_bids | range=2 | 2026-12-18T12:45:00Z | 2026-12-19T05:29:00Z | 1005 | 0 | 0 | 0 | 0 |
| SKYAI | 1 | futures | Bitunix | SKYAIUSDT | orderbook_ask_bids | range=5 | 2026-12-18T12:45:00Z | 2026-12-19T05:29:00Z | 1005 | 0 | 0 | 0 | 0 |
| SKYAI | 1 | futures | Bitunix | SKYAIUSDT | orderbook_ask_bids | range=10 | 2026-12-18T12:45:00Z | 2026-12-19T05:29:00Z | 1005 | 0 | 0 | 0 | 0 |
| SKYAI | 1 | futures | Bitunix | SKYAIUSDT | price_ohlc | — | 2026-12-18T12:45:00Z | 2026-12-19T05:29:00Z | 1005 | 0 | 0 | 0 | 0 |
| SKYAI | 1 | futures | Bitunix | SKYAIUSDT | taker_buy_sell_usd | — | 2026-12-18T12:45:00Z | 2026-12-19T05:29:00Z | 1005 | 0 | 0 | 0 | 0 |
| SKYAI | 1 | futures | Gate | SKYAI_USDT | large_limit_order_history | state=2 | — | — | 0 | — | 2 | 0 | 0 |
| SKYAI | 1 | futures | Gate | SKYAI_USDT | large_limit_order_history | state=3 | 2026-12-19T04:59:44Z | 2026-12-19T05:00:00Z | 2 | 974 | 1 | 0 | 0 |
| SKYAI | 1 | futures | Gate | SKYAI_USDT | liquidation_usd | — | 2026-12-18T12:45:00Z | 2026-12-19T05:29:00Z | 1005 | 0 | 0 | 0 | 0 |
| SKYAI | 1 | futures | Gate | SKYAI_USDT | open_interest_ohlc_usd | — | 2026-12-18T12:45:00Z | 2026-12-19T05:29:00Z | 1005 | 0 | 0 | 0 | 0 |
| SKYAI | 1 | futures | Gate | SKYAI_USDT | orderbook_ask_bids | range=1 | 2026-12-18T12:45:00Z | 2026-12-19T05:29:00Z | 1005 | 0 | 0 | 0 | 0 |
| SKYAI | 1 | futures | Gate | SKYAI_USDT | orderbook_ask_bids | range=2 | 2026-12-18T12:45:00Z | 2026-12-19T05:29:00Z | 1005 | 0 | 0 | 0 | 0 |
| SKYAI | 1 | futures | Gate | SKYAI_USDT | orderbook_ask_bids | range=5 | 2026-12-18T12:45:00Z | 2026-12-19T05:29:00Z | 1005 | 0 | 0 | 0 | 0 |
| SKYAI | 1 | futures | Gate | SKYAI_USDT | orderbook_ask_bids | range=10 | 2026-12-18T12:45:00Z | 2026-12-19T05:29:00Z | 1005 | 0 | 0 | 0 | 0 |
| SKYAI | 1 | futures | Gate | SKYAI_USDT | price_ohlc | — | 2026-12-18T12:45:00Z | 2026-12-19T05:29:00Z | 1005 | 0 | 0 | 0 | 0 |
| SKYAI | 1 | futures | Gate | SKYAI_USDT | taker_buy_sell_usd | — | 2026-12-18T12:45:00Z | 2026-12-19T05:29:00Z | 1005 | 0 | 0 | 0 | 0 |
| SKYAI | 1 | futures | HTX | SKYAI-USDT | large_limit_order_history | state=2 | — | — | 0 | — | 2 | 0 | 0 |
| SKYAI | 1 | futures | HTX | SKYAI-USDT | large_limit_order_history | state=3 | — | — | 0 | — | 2 | 0 | 0 |
| SKYAI | 1 | futures | HTX | SKYAI-USDT | liquidation_usd | — | 2026-12-18T12:45:00Z | 2026-12-19T05:29:00Z | 1005 | 0 | 0 | 0 | 0 |
| SKYAI | 1 | futures | HTX | SKYAI-USDT | open_interest_ohlc_usd | — | 2026-12-18T12:45:00Z | 2026-12-19T05:29:00Z | 1005 | 0 | 0 | 0 | 0 |
| SKYAI | 1 | futures | HTX | SKYAI-USDT | orderbook_ask_bids | range=1 | 2026-12-18T12:45:00Z | 2026-12-19T05:29:00Z | 1005 | 0 | 0 | 0 | 0 |
| SKYAI | 1 | futures | HTX | SKYAI-USDT | orderbook_ask_bids | range=2 | 2026-12-18T12:45:00Z | 2026-12-19T05:29:00Z | 1005 | 0 | 0 | 0 | 0 |
| SKYAI | 1 | futures | HTX | SKYAI-USDT | orderbook_ask_bids | range=5 | 2026-12-18T12:45:00Z | 2026-12-19T05:29:00Z | 1005 | 0 | 0 | 0 | 0 |
| SKYAI | 1 | futures | HTX | SKYAI-USDT | orderbook_ask_bids | range=10 | 2026-12-18T12:45:00Z | 2026-12-19T05:29:00Z | 1005 | 0 | 0 | 0 | 0 |
| SKYAI | 1 | futures | HTX | SKYAI-USDT | price_ohlc | — | 2026-12-18T12:46:00Z | 2026-12-19T05:29:00Z | 1003 | 1 | 0 | 0 | 0 |
| SKYAI | 1 | futures | HTX | SKYAI-USDT | taker_buy_sell_usd | — | 2026-12-18T12:45:00Z | 2026-12-19T05:29:00Z | 1005 | 0 | 0 | 0 | 0 |
| SKYAI | 1 | futures | Hotcoin | SKYAIUSDT | large_limit_order_history | state=2 | — | — | 0 | — | 2 | 0 | 0 |
| SKYAI | 1 | futures | Hotcoin | SKYAIUSDT | large_limit_order_history | state=3 | — | — | 0 | — | 2 | 0 | 0 |
| SKYAI | 1 | futures | Hotcoin | SKYAIUSDT | liquidation_usd | — | 2026-12-18T12:45:00Z | 2026-12-19T05:29:00Z | 1005 | 0 | 0 | 0 | 0 |
| SKYAI | 1 | futures | Hotcoin | SKYAIUSDT | open_interest_ohlc_usd | — | 2026-12-18T12:45:00Z | 2026-12-19T05:29:00Z | 1005 | 0 | 0 | 0 | 0 |
| SKYAI | 1 | futures | Hotcoin | SKYAIUSDT | orderbook_ask_bids | range=1 | — | — | 0 | — | 2 | 0 | 0 |
| SKYAI | 1 | futures | Hotcoin | SKYAIUSDT | orderbook_ask_bids | range=2 | — | — | 0 | — | 2 | 0 | 0 |
| SKYAI | 1 | futures | Hotcoin | SKYAIUSDT | orderbook_ask_bids | range=5 | — | — | 0 | — | 2 | 0 | 0 |
| SKYAI | 1 | futures | Hotcoin | SKYAIUSDT | orderbook_ask_bids | range=10 | — | — | 0 | — | 2 | 0 | 0 |
| SKYAI | 1 | futures | Hotcoin | SKYAIUSDT | price_ohlc | — | 2026-12-18T12:45:00Z | 2026-12-19T05:29:00Z | 1005 | 0 | 0 | 0 | 0 |
| SKYAI | 1 | futures | Hotcoin | SKYAIUSDT | taker_buy_sell_usd | — | 2026-12-18T12:45:00Z | 2026-12-19T05:29:00Z | 1005 | 0 | 0 | 0 | 0 |
| SKYAI | 1 | futures | KuCoin | SKYAIUSDTM | large_limit_order_history | state=2 | — | — | 0 | — | 2 | 0 | 0 |
| SKYAI | 1 | futures | KuCoin | SKYAIUSDTM | large_limit_order_history | state=3 | — | — | 0 | — | 2 | 0 | 0 |
| SKYAI | 1 | futures | KuCoin | SKYAIUSDTM | liquidation_usd | — | 2026-12-18T12:45:00Z | 2026-12-19T05:29:00Z | 1005 | 0 | 0 | 0 | 0 |
| SKYAI | 1 | futures | KuCoin | SKYAIUSDTM | open_interest_ohlc_usd | — | 2026-12-18T12:45:00Z | 2026-12-19T05:29:00Z | 1005 | 0 | 0 | 0 | 0 |
| SKYAI | 1 | futures | KuCoin | SKYAIUSDTM | orderbook_ask_bids | range=1 | 2026-12-18T12:45:00Z | 2026-12-19T05:29:00Z | 1005 | 0 | 0 | 0 | 0 |
| SKYAI | 1 | futures | KuCoin | SKYAIUSDTM | orderbook_ask_bids | range=2 | 2026-12-18T12:45:00Z | 2026-12-19T05:29:00Z | 1005 | 0 | 0 | 0 | 0 |
| SKYAI | 1 | futures | KuCoin | SKYAIUSDTM | orderbook_ask_bids | range=5 | 2026-12-18T12:45:00Z | 2026-12-19T05:29:00Z | 1005 | 0 | 0 | 0 | 0 |
| SKYAI | 1 | futures | KuCoin | SKYAIUSDTM | orderbook_ask_bids | range=10 | 2026-12-18T12:45:00Z | 2026-12-19T05:29:00Z | 1005 | 0 | 0 | 0 | 0 |
| SKYAI | 1 | futures | KuCoin | SKYAIUSDTM | price_ohlc | — | 2026-12-18T12:45:00Z | 2026-12-19T05:29:00Z | 1005 | 0 | 0 | 0 | 0 |
| SKYAI | 1 | futures | KuCoin | SKYAIUSDTM | taker_buy_sell_usd | — | 2026-12-18T12:45:00Z | 2026-12-19T05:29:00Z | 1005 | 0 | 0 | 0 | 0 |
| SKYAI | 1 | futures | LBank | SKYAIUSDT | large_limit_order_history | state=2 | — | — | 0 | — | 2 | 0 | 0 |
| SKYAI | 1 | futures | LBank | SKYAIUSDT | large_limit_order_history | state=3 | 2026-12-19T04:37:17Z | 2026-12-19T05:29:49Z | 118 | 952 | 0 | 0 | 0 |
| SKYAI | 1 | futures | LBank | SKYAIUSDT | liquidation_usd | — | 2026-12-18T12:45:00Z | 2026-12-19T05:29:00Z | 1005 | 0 | 0 | 0 | 0 |
| SKYAI | 1 | futures | LBank | SKYAIUSDT | open_interest_ohlc_usd | — | 2026-12-18T12:45:00Z | 2026-12-19T05:29:00Z | 1005 | 0 | 0 | 0 | 0 |
| SKYAI | 1 | futures | LBank | SKYAIUSDT | orderbook_ask_bids | range=1 | 2026-12-18T12:45:00Z | 2026-12-19T05:29:00Z | 1005 | 0 | 0 | 0 | 0 |
| SKYAI | 1 | futures | LBank | SKYAIUSDT | orderbook_ask_bids | range=2 | 2026-12-18T12:45:00Z | 2026-12-19T05:29:00Z | 1005 | 0 | 0 | 0 | 0 |
| SKYAI | 1 | futures | LBank | SKYAIUSDT | orderbook_ask_bids | range=5 | 2026-12-18T12:45:00Z | 2026-12-19T05:29:00Z | 1005 | 0 | 0 | 0 | 0 |
| SKYAI | 1 | futures | LBank | SKYAIUSDT | orderbook_ask_bids | range=10 | 2026-12-18T12:45:00Z | 2026-12-19T05:29:00Z | 1005 | 0 | 0 | 0 | 0 |
| SKYAI | 1 | futures | LBank | SKYAIUSDT | price_ohlc | — | 2026-12-18T12:45:00Z | 2026-12-19T05:29:00Z | 1005 | 0 | 0 | 0 | 0 |
| SKYAI | 1 | futures | LBank | SKYAIUSDT | taker_buy_sell_usd | — | 2026-12-18T12:45:00Z | 2026-12-19T05:29:00Z | 1005 | 0 | 0 | 0 | 0 |
| SKYAI | 1 | futures | MEXC | SKYAI_USDT | large_limit_order_history | state=2 | — | — | 0 | — | 2 | 0 | 0 |
| SKYAI | 1 | futures | MEXC | SKYAI_USDT | large_limit_order_history | state=3 | — | — | 0 | — | 2 | 0 | 0 |
| SKYAI | 1 | futures | MEXC | SKYAI_USDT | liquidation_usd | — | 2026-12-18T12:45:00Z | 2026-12-19T05:29:00Z | 1005 | 0 | 0 | 0 | 0 |
| SKYAI | 1 | futures | MEXC | SKYAI_USDT | open_interest_ohlc_usd | — | 2026-12-18T12:45:00Z | 2026-12-19T05:29:00Z | 1005 | 0 | 0 | 0 | 0 |
| SKYAI | 1 | futures | MEXC | SKYAI_USDT | orderbook_ask_bids | range=1 | 2026-12-18T12:45:00Z | 2026-12-19T05:29:00Z | 1005 | 0 | 0 | 0 | 0 |
| SKYAI | 1 | futures | MEXC | SKYAI_USDT | orderbook_ask_bids | range=2 | 2026-12-18T12:45:00Z | 2026-12-19T05:29:00Z | 1005 | 0 | 0 | 0 | 0 |
| SKYAI | 1 | futures | MEXC | SKYAI_USDT | orderbook_ask_bids | range=5 | 2026-12-18T12:45:00Z | 2026-12-19T05:29:00Z | 1005 | 0 | 0 | 0 | 0 |
| SKYAI | 1 | futures | MEXC | SKYAI_USDT | orderbook_ask_bids | range=10 | 2026-12-18T12:45:00Z | 2026-12-19T05:29:00Z | 1005 | 0 | 0 | 0 | 0 |
| SKYAI | 1 | futures | MEXC | SKYAI_USDT | price_ohlc | — | 2026-12-18T12:45:00Z | 2026-12-19T05:29:00Z | 1005 | 0 | 0 | 0 | 0 |
| SKYAI | 1 | futures | MEXC | SKYAI_USDT | taker_buy_sell_usd | — | 2026-12-18T12:45:00Z | 2026-12-19T05:29:00Z | 1005 | 0 | 0 | 0 | 0 |
| SKYAI | 1 | spot | Binance Alpha | SKYAI_USDC | large_limit_order_history | state=2 | — | — | 0 | — | 2 | 0 | 0 |
| SKYAI | 1 | spot | Binance Alpha | SKYAI_USDC | large_limit_order_history | state=3 | — | — | 0 | — | 2 | 0 | 0 |
| SKYAI | 1 | spot | Binance Alpha | SKYAI_USDC | orderbook_ask_bids | range=1 | — | — | 0 | — | 2 | 0 | 0 |
| SKYAI | 1 | spot | Binance Alpha | SKYAI_USDC | orderbook_ask_bids | range=2 | — | — | 0 | — | 2 | 0 | 0 |
| SKYAI | 1 | spot | Binance Alpha | SKYAI_USDC | orderbook_ask_bids | range=5 | — | — | 0 | — | 2 | 0 | 0 |
| SKYAI | 1 | spot | Binance Alpha | SKYAI_USDC | orderbook_ask_bids | range=10 | — | — | 0 | — | 2 | 0 | 0 |
| SKYAI | 1 | spot | Binance Alpha | SKYAI_USDC | price_ohlc | — | 2026-12-18T12:45:00Z | 2026-12-19T05:29:00Z | 1005 | 0 | 0 | 0 | 0 |
| SKYAI | 1 | spot | Binance Alpha | SKYAI_USDC | taker_buy_sell_usd | — | 2026-12-18T13:30:00Z | 2026-12-19T05:29:00Z | 191 | 45 | 0 | 0 | 0 |
| SKYAI | 1 | spot | Binance Alpha | SKYAI_USDT | large_limit_order_history | state=2 | — | — | 0 | — | 2 | 0 | 0 |
| SKYAI | 1 | spot | Binance Alpha | SKYAI_USDT | large_limit_order_history | state=3 | — | — | 0 | — | 2 | 0 | 0 |
| SKYAI | 1 | spot | Binance Alpha | SKYAI_USDT | orderbook_ask_bids | range=1 | — | — | 0 | — | 2 | 0 | 0 |
| SKYAI | 1 | spot | Binance Alpha | SKYAI_USDT | orderbook_ask_bids | range=2 | — | — | 0 | — | 2 | 0 | 0 |
| SKYAI | 1 | spot | Binance Alpha | SKYAI_USDT | orderbook_ask_bids | range=5 | — | — | 0 | — | 2 | 0 | 0 |
| SKYAI | 1 | spot | Binance Alpha | SKYAI_USDT | orderbook_ask_bids | range=10 | — | — | 0 | — | 2 | 0 | 0 |
| SKYAI | 1 | spot | Binance Alpha | SKYAI_USDT | price_ohlc | — | 2026-12-18T12:45:00Z | 2026-12-19T05:29:00Z | 1005 | 0 | 0 | 0 | 0 |
| SKYAI | 1 | spot | Binance Alpha | SKYAI_USDT | taker_buy_sell_usd | — | 2026-12-18T12:45:00Z | 2026-12-19T05:29:00Z | 621 | 0 | 0 | 0 | 0 |
| SKYAI | 1 | spot | BingX | SKYAI-USDT | large_limit_order_history | state=2 | — | — | 0 | — | 0 | 2 | 0 |
| SKYAI | 1 | spot | BingX | SKYAI-USDT | large_limit_order_history | state=3 | — | — | 0 | — | 0 | 2 | 0 |
| SKYAI | 1 | spot | BingX | SKYAI-USDT | orderbook_ask_bids | range=1 | — | — | 0 | — | 0 | 2 | 0 |
| SKYAI | 1 | spot | BingX | SKYAI-USDT | orderbook_ask_bids | range=2 | — | — | 0 | — | 0 | 2 | 0 |
| SKYAI | 1 | spot | BingX | SKYAI-USDT | orderbook_ask_bids | range=5 | — | — | 0 | — | 0 | 2 | 0 |
| SKYAI | 1 | spot | BingX | SKYAI-USDT | orderbook_ask_bids | range=10 | — | — | 0 | — | 0 | 2 | 0 |
| SKYAI | 1 | spot | BingX | SKYAI-USDT | price_ohlc | — | — | — | 0 | — | 0 | 2 | 0 |
| SKYAI | 1 | spot | BingX | SKYAI-USDT | taker_buy_sell_usd | — | — | — | 0 | — | 0 | 2 | 0 |
| SKYAI | 1 | spot | BingX | SKYAIUSDT | price_ohlc | — | — | — | 0 | — | 0 | 1 | 0 |
| SKYAI | 1 | spot | Bitget | SKYAIUSDT | large_limit_order_history | state=2 | — | — | 0 | — | 2 | 0 | 0 |
| SKYAI | 1 | spot | Bitget | SKYAIUSDT | large_limit_order_history | state=3 | — | — | 0 | — | 2 | 0 | 0 |
| SKYAI | 1 | spot | Bitget | SKYAIUSDT | orderbook_ask_bids | range=1 | 2026-12-18T12:45:00Z | 2026-12-19T05:29:00Z | 1005 | 0 | 0 | 0 | 0 |
| SKYAI | 1 | spot | Bitget | SKYAIUSDT | orderbook_ask_bids | range=2 | 2026-12-18T12:45:00Z | 2026-12-19T05:29:00Z | 1005 | 0 | 0 | 0 | 0 |
| SKYAI | 1 | spot | Bitget | SKYAIUSDT | orderbook_ask_bids | range=5 | 2026-12-18T12:45:00Z | 2026-12-19T05:29:00Z | 1005 | 0 | 0 | 0 | 0 |
| SKYAI | 1 | spot | Bitget | SKYAIUSDT | orderbook_ask_bids | range=10 | 2026-12-18T12:45:00Z | 2026-12-19T05:29:00Z | 1005 | 0 | 0 | 0 | 0 |
| SKYAI | 1 | spot | Bitget | SKYAIUSDT | price_ohlc | — | 2026-12-18T12:45:00Z | 2026-12-19T05:29:00Z | 1005 | 0 | 0 | 0 | 0 |
| SKYAI | 1 | spot | Bitget | SKYAIUSDT | taker_buy_sell_usd | — | 2026-12-18T12:45:00Z | 2026-12-19T05:29:00Z | 733 | 0 | 0 | 0 | 0 |
| SKYAI | 1 | spot | Gate | SKYAI_USDT | large_limit_order_history | state=2 | — | — | 0 | — | 2 | 0 | 0 |
| SKYAI | 1 | spot | Gate | SKYAI_USDT | large_limit_order_history | state=3 | 2026-12-18T12:45:21Z | 2026-12-19T04:10:09Z | 1233 | 0 | 1 | 0 | 0 |
| SKYAI | 1 | spot | Gate | SKYAI_USDT | orderbook_ask_bids | range=1 | 2026-12-18T12:45:00Z | 2026-12-19T05:29:00Z | 1005 | 0 | 0 | 0 | 0 |
| SKYAI | 1 | spot | Gate | SKYAI_USDT | orderbook_ask_bids | range=2 | 2026-12-18T12:45:00Z | 2026-12-19T05:29:00Z | 1005 | 0 | 0 | 0 | 0 |
| SKYAI | 1 | spot | Gate | SKYAI_USDT | orderbook_ask_bids | range=5 | 2026-12-18T12:45:00Z | 2026-12-19T05:29:00Z | 1005 | 0 | 0 | 0 | 0 |
| SKYAI | 1 | spot | Gate | SKYAI_USDT | orderbook_ask_bids | range=10 | 2026-12-18T12:45:00Z | 2026-12-19T05:29:00Z | 1005 | 0 | 0 | 0 | 0 |
| SKYAI | 1 | spot | Gate | SKYAI_USDT | price_ohlc | — | 2026-12-18T12:45:00Z | 2026-12-19T05:29:00Z | 1005 | 0 | 0 | 0 | 0 |
| SKYAI | 1 | spot | Gate | SKYAI_USDT | taker_buy_sell_usd | — | 2026-12-18T12:47:00Z | 2026-12-19T05:29:00Z | 776 | 2 | 0 | 0 | 0 |
## Unsupported markets

A market with no saved supported instrument has no per-instrument requests; it is not treated as a successful empty API response.

| Coin | Market | Reason |
| --- | --- | --- |
| VRAX | spot | No instrument in saved supported-exchange-pairs response |
| NAIWA | spot | No instrument in saved supported-exchange-pairs response |
| FLOAT | spot | No instrument in saved supported-exchange-pairs response |
| AGENC | spot | No instrument in saved supported-exchange-pairs response |

## DOOD 1m archive — 2026-12-12 01:00–07:00 UTC

- File: `dood-0515z.jsonl.gz`; size 0.56 MiB; SHA-256 (12): `9aeca5e3407a`.
- Supported pairs reused from `reports/leaders-1m-1217/supported_exchange_pairs_raw.jsonl.gz`; source SHA-256 (12): `89aebe64bcc2`. No new pair lookup and no production DB query.
- Saved instruments: 14 futures pairs and 9 spot pairs across 17 exchanges.
- Requested interval: `[2026-12-12T01:00:00Z, 2026-12-12T07:00:00Z)`; interval=1m. The end is exclusive, so the requested candle timestamps are 01:00 through 06:59 UTC.
- Raw file contains 224 response-attempt records. Successful returned rows: 25026; timestamp points (or order records for large-limit history): 25026.
- Every raw response body and request metadata are retained. CoinGlass API-key header is `[REDACTED]`; the key is also redacted from any response text.
- OHLC, OI (USD), liquidations, taker buy/sell, and orderbook ranges use interval=1m. Orderbook raw rows preserve both `asks_usd`/`bids_usd` and `asks_quantity`/`bids_quantity`.
- Large-limit order history includes states 2 and 3. Capped responses are subdivided into smaller half-open windows; parent responses remain in the raw archive.
- Counts below are computed from the saved raw response bodies. `Points` is unique timestamps for time series and returned order rows for large-limit history; the first/last columns are UTC.
- Database schema/data were not changed. Tests were not run. Main was not touched.

### Per-exchange / per-series figures

| Market | Exchange | Instrument | Dataset | Range/state | Final responses | Successful | Rows | Points | First UTC | Last UTC | Empty | Errors | Capped 1m leaves |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| futures | Aster | DOODUSDT | large_limit_order_history | state=2 | 1 | 1 | 0 | 0 | — | — | 1 | 0 | 0 |
| futures | Aster | DOODUSDT | large_limit_order_history | state=3 | 1 | 1 | 2 | 2 | 2026-12-12T06:03:28Z | 2026-12-12T06:39:32Z | 0 | 0 | 0 |
| futures | Aster | DOODUSDT | liquidation_usd | — | 1 | 1 | 135 | 135 | 2026-12-12T04:45:00Z | 2026-12-12T06:59:00Z | 0 | 0 | 0 |
| futures | Aster | DOODUSDT | open_interest_ohlc_usd | — | 1 | 1 | 135 | 135 | 2026-12-12T04:45:00Z | 2026-12-12T06:59:00Z | 0 | 0 | 0 |
| futures | Aster | DOODUSDT | orderbook_ask_bids | range=1 | 1 | 1 | 135 | 135 | 2026-12-12T04:45:00Z | 2026-12-12T06:59:00Z | 0 | 0 | 0 |
| futures | Aster | DOODUSDT | orderbook_ask_bids | range=10 | 1 | 1 | 135 | 135 | 2026-12-12T04:45:00Z | 2026-12-12T06:59:00Z | 0 | 0 | 0 |
| futures | Aster | DOODUSDT | orderbook_ask_bids | range=2 | 1 | 1 | 135 | 135 | 2026-12-12T04:45:00Z | 2026-12-12T06:59:00Z | 0 | 0 | 0 |
| futures | Aster | DOODUSDT | orderbook_ask_bids | range=5 | 1 | 1 | 135 | 135 | 2026-12-12T04:45:00Z | 2026-12-12T06:59:00Z | 0 | 0 | 0 |
| futures | Aster | DOODUSDT | price_ohlc | — | 1 | 1 | 357 | 357 | 2026-12-12T01:03:00Z | 2026-12-12T06:59:00Z | 0 | 0 | 0 |
| futures | Aster | DOODUSDT | taker_buy_sell_usd | — | 1 | 1 | 135 | 135 | 2026-12-12T04:45:00Z | 2026-12-12T06:59:00Z | 0 | 0 | 0 |
| futures | Binance | DOODUSDT | large_limit_order_history | state=2 | 1 | 1 | 4 | 4 | 2026-12-12T05:21:39Z | 2026-12-12T05:46:19Z | 0 | 0 | 0 |
| futures | Binance | DOODUSDT | large_limit_order_history | state=3 | 1 | 1 | 9 | 9 | 2026-12-12T05:35:32Z | 2026-12-12T06:17:54Z | 0 | 0 | 0 |
| futures | Binance | DOODUSDT | liquidation_usd | — | 1 | 1 | 135 | 135 | 2026-12-12T04:45:00Z | 2026-12-12T06:59:00Z | 0 | 0 | 0 |
| futures | Binance | DOODUSDT | open_interest_ohlc_usd | — | 1 | 1 | 135 | 135 | 2026-12-12T04:45:00Z | 2026-12-12T06:59:00Z | 0 | 0 | 0 |
| futures | Binance | DOODUSDT | orderbook_ask_bids | range=1 | 1 | 1 | 135 | 135 | 2026-12-12T04:45:00Z | 2026-12-12T06:59:00Z | 0 | 0 | 0 |
| futures | Binance | DOODUSDT | orderbook_ask_bids | range=10 | 1 | 1 | 135 | 135 | 2026-12-12T04:45:00Z | 2026-12-12T06:59:00Z | 0 | 0 | 0 |
| futures | Binance | DOODUSDT | orderbook_ask_bids | range=2 | 1 | 1 | 135 | 135 | 2026-12-12T04:45:00Z | 2026-12-12T06:59:00Z | 0 | 0 | 0 |
| futures | Binance | DOODUSDT | orderbook_ask_bids | range=5 | 1 | 1 | 135 | 135 | 2026-12-12T04:45:00Z | 2026-12-12T06:59:00Z | 0 | 0 | 0 |
| futures | Binance | DOODUSDT | price_ohlc | — | 1 | 1 | 360 | 360 | 2026-12-12T01:00:00Z | 2026-12-12T06:59:00Z | 0 | 0 | 0 |
| futures | Binance | DOODUSDT | taker_buy_sell_usd | — | 1 | 1 | 135 | 135 | 2026-12-12T04:45:00Z | 2026-12-12T06:59:00Z | 0 | 0 | 0 |
| futures | BingX | DOOD-USDT | large_limit_order_history | state=2 | 1 | 1 | 0 | 0 | — | — | 1 | 0 | 0 |
| futures | BingX | DOOD-USDT | large_limit_order_history | state=3 | 6 | 6 | 1657 | 1657 | 2026-12-12T01:01:09Z | 2026-12-12T06:59:45Z | 0 | 0 | 0 |
| futures | BingX | DOOD-USDT | liquidation_usd | — | 1 | 1 | 135 | 135 | 2026-12-12T04:45:00Z | 2026-12-12T06:59:00Z | 0 | 0 | 0 |
| futures | BingX | DOOD-USDT | open_interest_ohlc_usd | — | 1 | 1 | 135 | 135 | 2026-12-12T04:45:00Z | 2026-12-12T06:59:00Z | 0 | 0 | 0 |
| futures | BingX | DOOD-USDT | orderbook_ask_bids | range=1 | 1 | 1 | 135 | 135 | 2026-12-12T04:45:00Z | 2026-12-12T06:59:00Z | 0 | 0 | 0 |
| futures | BingX | DOOD-USDT | orderbook_ask_bids | range=10 | 1 | 1 | 135 | 135 | 2026-12-12T04:45:00Z | 2026-12-12T06:59:00Z | 0 | 0 | 0 |
| futures | BingX | DOOD-USDT | orderbook_ask_bids | range=2 | 1 | 1 | 135 | 135 | 2026-12-12T04:45:00Z | 2026-12-12T06:59:00Z | 0 | 0 | 0 |
| futures | BingX | DOOD-USDT | orderbook_ask_bids | range=5 | 1 | 1 | 135 | 135 | 2026-12-12T04:45:00Z | 2026-12-12T06:59:00Z | 0 | 0 | 0 |
| futures | BingX | DOOD-USDT | price_ohlc | — | 1 | 1 | 360 | 360 | 2026-12-12T01:00:00Z | 2026-12-12T06:59:00Z | 0 | 0 | 0 |
| futures | BingX | DOOD-USDT | taker_buy_sell_usd | — | 1 | 1 | 135 | 135 | 2026-12-12T04:45:00Z | 2026-12-12T06:59:00Z | 0 | 0 | 0 |
| futures | Bitget | DOODUSDT_UMCBL | large_limit_order_history | state=2 | 1 | 1 | 0 | 0 | — | — | 1 | 0 | 0 |
| futures | Bitget | DOODUSDT_UMCBL | large_limit_order_history | state=3 | 1 | 1 | 0 | 0 | — | — | 1 | 0 | 0 |
| futures | Bitget | DOODUSDT_UMCBL | liquidation_usd | — | 1 | 1 | 134 | 134 | 2026-12-12T04:46:00Z | 2026-12-12T06:59:00Z | 0 | 0 | 0 |
| futures | Bitget | DOODUSDT_UMCBL | open_interest_ohlc_usd | — | 1 | 1 | 134 | 134 | 2026-12-12T04:46:00Z | 2026-12-12T06:59:00Z | 0 | 0 | 0 |
| futures | Bitget | DOODUSDT_UMCBL | orderbook_ask_bids | range=1 | 1 | 1 | 134 | 134 | 2026-12-12T04:46:00Z | 2026-12-12T06:59:00Z | 0 | 0 | 0 |
| futures | Bitget | DOODUSDT_UMCBL | orderbook_ask_bids | range=10 | 1 | 1 | 134 | 134 | 2026-12-12T04:46:00Z | 2026-12-12T06:59:00Z | 0 | 0 | 0 |
| futures | Bitget | DOODUSDT_UMCBL | orderbook_ask_bids | range=2 | 1 | 1 | 134 | 134 | 2026-12-12T04:46:00Z | 2026-12-12T06:59:00Z | 0 | 0 | 0 |
| futures | Bitget | DOODUSDT_UMCBL | orderbook_ask_bids | range=5 | 1 | 1 | 134 | 134 | 2026-12-12T04:46:00Z | 2026-12-12T06:59:00Z | 0 | 0 | 0 |
| futures | Bitget | DOODUSDT_UMCBL | price_ohlc | — | 1 | 1 | 360 | 360 | 2026-12-12T01:00:00Z | 2026-12-12T06:59:00Z | 0 | 0 | 0 |
| futures | Bitget | DOODUSDT_UMCBL | taker_buy_sell_usd | — | 1 | 1 | 134 | 134 | 2026-12-12T04:46:00Z | 2026-12-12T06:59:00Z | 0 | 0 | 0 |
| futures | Bitunix | DOODUSDT | large_limit_order_history | state=2 | 1 | 1 | 0 | 0 | — | — | 1 | 0 | 0 |
| futures | Bitunix | DOODUSDT | large_limit_order_history | state=3 | 1 | 1 | 0 | 0 | — | — | 1 | 0 | 0 |
| futures | Bitunix | DOODUSDT | liquidation_usd | — | 1 | 1 | 134 | 134 | 2026-12-12T04:46:00Z | 2026-12-12T06:59:00Z | 0 | 0 | 0 |
| futures | Bitunix | DOODUSDT | open_interest_ohlc_usd | — | 1 | 1 | 134 | 134 | 2026-12-12T04:46:00Z | 2026-12-12T06:59:00Z | 0 | 0 | 0 |
| futures | Bitunix | DOODUSDT | orderbook_ask_bids | range=1 | 1 | 1 | 134 | 134 | 2026-12-12T04:46:00Z | 2026-12-12T06:59:00Z | 0 | 0 | 0 |
| futures | Bitunix | DOODUSDT | orderbook_ask_bids | range=10 | 1 | 1 | 134 | 134 | 2026-12-12T04:46:00Z | 2026-12-12T06:59:00Z | 0 | 0 | 0 |
| futures | Bitunix | DOODUSDT | orderbook_ask_bids | range=2 | 1 | 1 | 134 | 134 | 2026-12-12T04:46:00Z | 2026-12-12T06:59:00Z | 0 | 0 | 0 |
| futures | Bitunix | DOODUSDT | orderbook_ask_bids | range=5 | 1 | 1 | 134 | 134 | 2026-12-12T04:46:00Z | 2026-12-12T06:59:00Z | 0 | 0 | 0 |
| futures | Bitunix | DOODUSDT | price_ohlc | — | 1 | 1 | 360 | 360 | 2026-12-12T01:00:00Z | 2026-12-12T06:59:00Z | 0 | 0 | 0 |
| futures | Bitunix | DOODUSDT | taker_buy_sell_usd | — | 1 | 1 | 134 | 134 | 2026-12-12T04:46:00Z | 2026-12-12T06:59:00Z | 0 | 0 | 0 |
| futures | Bybit | DOODUSDT | large_limit_order_history | state=2 | 1 | 1 | 0 | 0 | — | — | 1 | 0 | 0 |
| futures | Bybit | DOODUSDT | large_limit_order_history | state=3 | 1 | 1 | 0 | 0 | — | — | 1 | 0 | 0 |
| futures | Bybit | DOODUSDT | liquidation_usd | — | 1 | 1 | 134 | 134 | 2026-12-12T04:46:00Z | 2026-12-12T06:59:00Z | 0 | 0 | 0 |
| futures | Bybit | DOODUSDT | open_interest_ohlc_usd | — | 1 | 1 | 134 | 134 | 2026-12-12T04:46:00Z | 2026-12-12T06:59:00Z | 0 | 0 | 0 |
| futures | Bybit | DOODUSDT | orderbook_ask_bids | range=1 | 1 | 1 | 134 | 134 | 2026-12-12T04:46:00Z | 2026-12-12T06:59:00Z | 0 | 0 | 0 |
| futures | Bybit | DOODUSDT | orderbook_ask_bids | range=10 | 1 | 1 | 134 | 134 | 2026-12-12T04:46:00Z | 2026-12-12T06:59:00Z | 0 | 0 | 0 |
| futures | Bybit | DOODUSDT | orderbook_ask_bids | range=2 | 1 | 1 | 134 | 134 | 2026-12-12T04:46:00Z | 2026-12-12T06:59:00Z | 0 | 0 | 0 |
| futures | Bybit | DOODUSDT | orderbook_ask_bids | range=5 | 1 | 1 | 134 | 134 | 2026-12-12T04:46:00Z | 2026-12-12T06:59:00Z | 0 | 0 | 0 |
| futures | Bybit | DOODUSDT | price_ohlc | — | 1 | 1 | 360 | 360 | 2026-12-12T01:00:00Z | 2026-12-12T06:59:00Z | 0 | 0 | 0 |
| futures | Bybit | DOODUSDT | taker_buy_sell_usd | — | 1 | 1 | 134 | 134 | 2026-12-12T04:46:00Z | 2026-12-12T06:59:00Z | 0 | 0 | 0 |
| futures | Crypto.com | DOODUSD-PERP | large_limit_order_history | state=2 | 1 | 1 | 0 | 0 | — | — | 1 | 0 | 0 |
| futures | Crypto.com | DOODUSD-PERP | large_limit_order_history | state=3 | 1 | 1 | 0 | 0 | — | — | 1 | 0 | 0 |
| futures | Crypto.com | DOODUSD-PERP | liquidation_usd | — | 1 | 1 | 134 | 134 | 2026-12-12T04:46:00Z | 2026-12-12T06:59:00Z | 0 | 0 | 0 |
| futures | Crypto.com | DOODUSD-PERP | open_interest_ohlc_usd | — | 1 | 1 | 134 | 134 | 2026-12-12T04:46:00Z | 2026-12-12T06:59:00Z | 0 | 0 | 0 |
| futures | Crypto.com | DOODUSD-PERP | orderbook_ask_bids | range=1 | 1 | 1 | 0 | 0 | — | — | 1 | 0 | 0 |
| futures | Crypto.com | DOODUSD-PERP | orderbook_ask_bids | range=10 | 1 | 1 | 0 | 0 | — | — | 1 | 0 | 0 |
| futures | Crypto.com | DOODUSD-PERP | orderbook_ask_bids | range=2 | 1 | 1 | 0 | 0 | — | — | 1 | 0 | 0 |
| futures | Crypto.com | DOODUSD-PERP | orderbook_ask_bids | range=5 | 1 | 1 | 0 | 0 | — | — | 1 | 0 | 0 |
| futures | Crypto.com | DOODUSD-PERP | price_ohlc | — | 1 | 1 | 0 | 0 | — | — | 1 | 0 | 0 |
| futures | Crypto.com | DOODUSD-PERP | taker_buy_sell_usd | — | 1 | 1 | 134 | 134 | 2026-12-12T04:46:00Z | 2026-12-12T06:59:00Z | 0 | 0 | 0 |
| futures | Gate | DOOD_USDT | large_limit_order_history | state=2 | 1 | 1 | 0 | 0 | — | — | 1 | 0 | 0 |
| futures | Gate | DOOD_USDT | large_limit_order_history | state=3 | 1 | 1 | 0 | 0 | — | — | 1 | 0 | 0 |
| futures | Gate | DOOD_USDT | liquidation_usd | — | 1 | 1 | 133 | 133 | 2026-12-12T04:47:00Z | 2026-12-12T06:59:00Z | 0 | 0 | 0 |
| futures | Gate | DOOD_USDT | open_interest_ohlc_usd | — | 1 | 1 | 133 | 133 | 2026-12-12T04:47:00Z | 2026-12-12T06:59:00Z | 0 | 0 | 0 |
| futures | Gate | DOOD_USDT | orderbook_ask_bids | range=1 | 1 | 1 | 133 | 133 | 2026-12-12T04:47:00Z | 2026-12-12T06:59:00Z | 0 | 0 | 0 |
| futures | Gate | DOOD_USDT | orderbook_ask_bids | range=10 | 1 | 1 | 133 | 133 | 2026-12-12T04:47:00Z | 2026-12-12T06:59:00Z | 0 | 0 | 0 |
| futures | Gate | DOOD_USDT | orderbook_ask_bids | range=2 | 1 | 1 | 133 | 133 | 2026-12-12T04:47:00Z | 2026-12-12T06:59:00Z | 0 | 0 | 0 |
| futures | Gate | DOOD_USDT | orderbook_ask_bids | range=5 | 1 | 1 | 133 | 133 | 2026-12-12T04:47:00Z | 2026-12-12T06:59:00Z | 0 | 0 | 0 |
| futures | Gate | DOOD_USDT | price_ohlc | — | 1 | 1 | 358 | 358 | 2026-12-12T01:02:00Z | 2026-12-12T06:59:00Z | 0 | 0 | 0 |
| futures | Gate | DOOD_USDT | taker_buy_sell_usd | — | 1 | 1 | 133 | 133 | 2026-12-12T04:47:00Z | 2026-12-12T06:59:00Z | 0 | 0 | 0 |
| futures | Hyperliquid | DOOD-USD | large_limit_order_history | state=2 | 1 | 1 | 0 | 0 | — | — | 1 | 0 | 0 |
| futures | Hyperliquid | DOOD-USD | large_limit_order_history | state=3 | 1 | 1 | 0 | 0 | — | — | 1 | 0 | 0 |
| futures | Hyperliquid | DOOD-USD | liquidation_usd | — | 1 | 1 | 133 | 133 | 2026-12-12T04:47:00Z | 2026-12-12T06:59:00Z | 0 | 0 | 0 |
| futures | Hyperliquid | DOOD-USD | open_interest_ohlc_usd | — | 1 | 1 | 133 | 133 | 2026-12-12T04:47:00Z | 2026-12-12T06:59:00Z | 0 | 0 | 0 |
| futures | Hyperliquid | DOOD-USD | orderbook_ask_bids | range=1 | 1 | 1 | 0 | 0 | — | — | 1 | 0 | 0 |
| futures | Hyperliquid | DOOD-USD | orderbook_ask_bids | range=10 | 1 | 1 | 0 | 0 | — | — | 1 | 0 | 0 |
| futures | Hyperliquid | DOOD-USD | orderbook_ask_bids | range=2 | 1 | 1 | 0 | 0 | — | — | 1 | 0 | 0 |
| futures | Hyperliquid | DOOD-USD | orderbook_ask_bids | range=5 | 1 | 1 | 0 | 0 | — | — | 1 | 0 | 0 |
| futures | Hyperliquid | DOOD-USD | price_ohlc | — | 1 | 1 | 0 | 0 | — | — | 1 | 0 | 0 |
| futures | Hyperliquid | DOOD-USD | taker_buy_sell_usd | — | 1 | 1 | 133 | 133 | 2026-12-12T04:47:00Z | 2026-12-12T06:59:00Z | 0 | 0 | 0 |
| futures | KuCoin | DOODUSDTM | large_limit_order_history | state=2 | 1 | 1 | 0 | 0 | — | — | 1 | 0 | 0 |
| futures | KuCoin | DOODUSDTM | large_limit_order_history | state=3 | 1 | 1 | 0 | 0 | — | — | 1 | 0 | 0 |
| futures | KuCoin | DOODUSDTM | liquidation_usd | — | 1 | 1 | 133 | 133 | 2026-12-12T04:47:00Z | 2026-12-12T06:59:00Z | 0 | 0 | 0 |
| futures | KuCoin | DOODUSDTM | open_interest_ohlc_usd | — | 1 | 1 | 133 | 133 | 2026-12-12T04:47:00Z | 2026-12-12T06:59:00Z | 0 | 0 | 0 |
| futures | KuCoin | DOODUSDTM | orderbook_ask_bids | range=1 | 1 | 1 | 133 | 133 | 2026-12-12T04:47:00Z | 2026-12-12T06:59:00Z | 0 | 0 | 0 |
| futures | KuCoin | DOODUSDTM | orderbook_ask_bids | range=10 | 1 | 1 | 133 | 133 | 2026-12-12T04:47:00Z | 2026-12-12T06:59:00Z | 0 | 0 | 0 |
| futures | KuCoin | DOODUSDTM | orderbook_ask_bids | range=2 | 1 | 1 | 133 | 133 | 2026-12-12T04:47:00Z | 2026-12-12T06:59:00Z | 0 | 0 | 0 |
| futures | KuCoin | DOODUSDTM | orderbook_ask_bids | range=5 | 1 | 1 | 133 | 133 | 2026-12-12T04:47:00Z | 2026-12-12T06:59:00Z | 0 | 0 | 0 |
| futures | KuCoin | DOODUSDTM | price_ohlc | — | 1 | 1 | 360 | 360 | 2026-12-12T01:00:00Z | 2026-12-12T06:59:00Z | 0 | 0 | 0 |
| futures | KuCoin | DOODUSDTM | taker_buy_sell_usd | — | 1 | 1 | 133 | 133 | 2026-12-12T04:47:00Z | 2026-12-12T06:59:00Z | 0 | 0 | 0 |
| futures | LBank | DOODUSDT | large_limit_order_history | state=2 | 1 | 1 | 0 | 0 | — | — | 1 | 0 | 0 |
| futures | LBank | DOODUSDT | large_limit_order_history | state=3 | 6 | 6 | 1664 | 1664 | 2026-12-12T01:05:02Z | 2026-12-12T06:59:47Z | 0 | 0 | 0 |
| futures | LBank | DOODUSDT | liquidation_usd | — | 1 | 1 | 133 | 133 | 2026-12-12T04:47:00Z | 2026-12-12T06:59:00Z | 0 | 0 | 0 |
| futures | LBank | DOODUSDT | open_interest_ohlc_usd | — | 1 | 1 | 133 | 133 | 2026-12-12T04:47:00Z | 2026-12-12T06:59:00Z | 0 | 0 | 0 |
| futures | LBank | DOODUSDT | orderbook_ask_bids | range=1 | 1 | 1 | 133 | 133 | 2026-12-12T04:47:00Z | 2026-12-12T06:59:00Z | 0 | 0 | 0 |
| futures | LBank | DOODUSDT | orderbook_ask_bids | range=10 | 1 | 1 | 133 | 133 | 2026-12-12T04:47:00Z | 2026-12-12T06:59:00Z | 0 | 0 | 0 |
| futures | LBank | DOODUSDT | orderbook_ask_bids | range=2 | 1 | 1 | 133 | 133 | 2026-12-12T04:47:00Z | 2026-12-12T06:59:00Z | 0 | 0 | 0 |
| futures | LBank | DOODUSDT | orderbook_ask_bids | range=5 | 1 | 1 | 133 | 133 | 2026-12-12T04:47:00Z | 2026-12-12T06:59:00Z | 0 | 0 | 0 |
| futures | LBank | DOODUSDT | price_ohlc | — | 1 | 1 | 360 | 360 | 2026-12-12T01:00:00Z | 2026-12-12T06:59:00Z | 0 | 0 | 0 |
| futures | LBank | DOODUSDT | taker_buy_sell_usd | — | 1 | 1 | 133 | 133 | 2026-12-12T04:47:00Z | 2026-12-12T06:59:00Z | 0 | 0 | 0 |
| futures | MEXC | DOOD_USDT | large_limit_order_history | state=2 | 1 | 1 | 0 | 0 | — | — | 1 | 0 | 0 |
| futures | MEXC | DOOD_USDT | large_limit_order_history | state=3 | 1 | 1 | 348 | 348 | 2026-12-12T01:01:40Z | 2026-12-12T06:58:15Z | 0 | 0 | 0 |
| futures | MEXC | DOOD_USDT | liquidation_usd | — | 1 | 1 | 132 | 132 | 2026-12-12T04:48:00Z | 2026-12-12T06:59:00Z | 0 | 0 | 0 |
| futures | MEXC | DOOD_USDT | open_interest_ohlc_usd | — | 1 | 1 | 132 | 132 | 2026-12-12T04:48:00Z | 2026-12-12T06:59:00Z | 0 | 0 | 0 |
| futures | MEXC | DOOD_USDT | orderbook_ask_bids | range=1 | 1 | 1 | 132 | 132 | 2026-12-12T04:48:00Z | 2026-12-12T06:59:00Z | 0 | 0 | 0 |
| futures | MEXC | DOOD_USDT | orderbook_ask_bids | range=10 | 1 | 1 | 132 | 132 | 2026-12-12T04:48:00Z | 2026-12-12T06:59:00Z | 0 | 0 | 0 |
| futures | MEXC | DOOD_USDT | orderbook_ask_bids | range=2 | 1 | 1 | 132 | 132 | 2026-12-12T04:48:00Z | 2026-12-12T06:59:00Z | 0 | 0 | 0 |
| futures | MEXC | DOOD_USDT | orderbook_ask_bids | range=5 | 1 | 1 | 132 | 132 | 2026-12-12T04:48:00Z | 2026-12-12T06:59:00Z | 0 | 0 | 0 |
| futures | MEXC | DOOD_USDT | price_ohlc | — | 1 | 1 | 360 | 360 | 2026-12-12T01:00:00Z | 2026-12-12T06:59:00Z | 0 | 0 | 0 |
| futures | MEXC | DOOD_USDT | taker_buy_sell_usd | — | 1 | 1 | 132 | 132 | 2026-12-12T04:48:00Z | 2026-12-12T06:59:00Z | 0 | 0 | 0 |
| futures | OKX | DOOD-USDT-SWAP | large_limit_order_history | state=2 | 1 | 1 | 0 | 0 | — | — | 1 | 0 | 0 |
| futures | OKX | DOOD-USDT-SWAP | large_limit_order_history | state=3 | 1 | 1 | 0 | 0 | — | — | 1 | 0 | 0 |
| futures | OKX | DOOD-USDT-SWAP | liquidation_usd | — | 1 | 1 | 132 | 132 | 2026-12-12T04:48:00Z | 2026-12-12T06:59:00Z | 0 | 0 | 0 |
| futures | OKX | DOOD-USDT-SWAP | open_interest_ohlc_usd | — | 1 | 1 | 132 | 132 | 2026-12-12T04:48:00Z | 2026-12-12T06:59:00Z | 0 | 0 | 0 |
| futures | OKX | DOOD-USDT-SWAP | orderbook_ask_bids | range=1 | 1 | 1 | 132 | 132 | 2026-12-12T04:48:00Z | 2026-12-12T06:59:00Z | 0 | 0 | 0 |
| futures | OKX | DOOD-USDT-SWAP | orderbook_ask_bids | range=10 | 1 | 1 | 132 | 132 | 2026-12-12T04:48:00Z | 2026-12-12T06:59:00Z | 0 | 0 | 0 |
| futures | OKX | DOOD-USDT-SWAP | orderbook_ask_bids | range=2 | 1 | 1 | 132 | 132 | 2026-12-12T04:48:00Z | 2026-12-12T06:59:00Z | 0 | 0 | 0 |
| futures | OKX | DOOD-USDT-SWAP | orderbook_ask_bids | range=5 | 1 | 1 | 132 | 132 | 2026-12-12T04:48:00Z | 2026-12-12T06:59:00Z | 0 | 0 | 0 |
| futures | OKX | DOOD-USDT-SWAP | price_ohlc | — | 1 | 1 | 360 | 360 | 2026-12-12T01:00:00Z | 2026-12-12T06:59:00Z | 0 | 0 | 0 |
| futures | OKX | DOOD-USDT-SWAP | taker_buy_sell_usd | — | 1 | 1 | 132 | 132 | 2026-12-12T04:48:00Z | 2026-12-12T06:59:00Z | 0 | 0 | 0 |
| futures | WhiteBIT | DOOD_PERP | large_limit_order_history | state=2 | 1 | 1 | 0 | 0 | — | — | 1 | 0 | 0 |
| futures | WhiteBIT | DOOD_PERP | large_limit_order_history | state=3 | 1 | 1 | 0 | 0 | — | — | 1 | 0 | 0 |
| futures | WhiteBIT | DOOD_PERP | liquidation_usd | — | 1 | 1 | 132 | 132 | 2026-12-12T04:48:00Z | 2026-12-12T06:59:00Z | 0 | 0 | 0 |
| futures | WhiteBIT | DOOD_PERP | open_interest_ohlc_usd | — | 1 | 1 | 132 | 132 | 2026-12-12T04:48:00Z | 2026-12-12T06:59:00Z | 0 | 0 | 0 |
| futures | WhiteBIT | DOOD_PERP | orderbook_ask_bids | range=1 | 1 | 1 | 132 | 132 | 2026-12-12T04:48:00Z | 2026-12-12T06:59:00Z | 0 | 0 | 0 |
| futures | WhiteBIT | DOOD_PERP | orderbook_ask_bids | range=10 | 1 | 1 | 132 | 132 | 2026-12-12T04:48:00Z | 2026-12-12T06:59:00Z | 0 | 0 | 0 |
| futures | WhiteBIT | DOOD_PERP | orderbook_ask_bids | range=2 | 1 | 1 | 132 | 132 | 2026-12-12T04:48:00Z | 2026-12-12T06:59:00Z | 0 | 0 | 0 |
| futures | WhiteBIT | DOOD_PERP | orderbook_ask_bids | range=5 | 1 | 1 | 132 | 132 | 2026-12-12T04:48:00Z | 2026-12-12T06:59:00Z | 0 | 0 | 0 |
| futures | WhiteBIT | DOOD_PERP | price_ohlc | — | 1 | 1 | 360 | 360 | 2026-12-12T01:00:00Z | 2026-12-12T06:59:00Z | 0 | 0 | 0 |
| futures | WhiteBIT | DOOD_PERP | taker_buy_sell_usd | — | 1 | 1 | 132 | 132 | 2026-12-12T04:48:00Z | 2026-12-12T06:59:00Z | 0 | 0 | 0 |
| spot | Binance Alpha | DOOD_USDC | large_limit_order_history | state=2 | 1 | 1 | 0 | 0 | — | — | 1 | 0 | 0 |
| spot | Binance Alpha | DOOD_USDC | large_limit_order_history | state=3 | 1 | 1 | 0 | 0 | — | — | 1 | 0 | 0 |
| spot | Binance Alpha | DOOD_USDC | orderbook_ask_bids | range=1 | 1 | 1 | 0 | 0 | — | — | 1 | 0 | 0 |
| spot | Binance Alpha | DOOD_USDC | orderbook_ask_bids | range=10 | 1 | 1 | 0 | 0 | — | — | 1 | 0 | 0 |
| spot | Binance Alpha | DOOD_USDC | orderbook_ask_bids | range=2 | 1 | 1 | 0 | 0 | — | — | 1 | 0 | 0 |
| spot | Binance Alpha | DOOD_USDC | orderbook_ask_bids | range=5 | 1 | 1 | 0 | 0 | — | — | 1 | 0 | 0 |
| spot | Binance Alpha | DOOD_USDC | price_ohlc | — | 1 | 1 | 0 | 0 | — | — | 1 | 0 | 0 |
| spot | Binance Alpha | DOOD_USDC | taker_buy_sell_usd | — | 1 | 1 | 0 | 0 | — | — | 1 | 0 | 0 |
| spot | Binance Alpha | DOOD_USDT | large_limit_order_history | state=2 | 1 | 1 | 0 | 0 | — | — | 1 | 0 | 0 |
| spot | Binance Alpha | DOOD_USDT | large_limit_order_history | state=3 | 1 | 1 | 0 | 0 | — | — | 1 | 0 | 0 |
| spot | Binance Alpha | DOOD_USDT | orderbook_ask_bids | range=1 | 1 | 1 | 0 | 0 | — | — | 1 | 0 | 0 |
| spot | Binance Alpha | DOOD_USDT | orderbook_ask_bids | range=10 | 1 | 1 | 0 | 0 | — | — | 1 | 0 | 0 |
| spot | Binance Alpha | DOOD_USDT | orderbook_ask_bids | range=2 | 1 | 1 | 0 | 0 | — | — | 1 | 0 | 0 |
| spot | Binance Alpha | DOOD_USDT | orderbook_ask_bids | range=5 | 1 | 1 | 0 | 0 | — | — | 1 | 0 | 0 |
| spot | Binance Alpha | DOOD_USDT | price_ohlc | — | 1 | 1 | 131 | 131 | 2026-12-12T04:49:00Z | 2026-12-12T06:59:00Z | 0 | 0 | 0 |
| spot | Binance Alpha | DOOD_USDT | taker_buy_sell_usd | — | 1 | 1 | 70 | 70 | 2026-12-12T05:19:00Z | 2026-12-12T06:57:00Z | 0 | 0 | 0 |
| spot | Bybit | DOODUSDT | large_limit_order_history | state=2 | 1 | 1 | 0 | 0 | — | — | 1 | 0 | 0 |
| spot | Bybit | DOODUSDT | large_limit_order_history | state=3 | 1 | 1 | 0 | 0 | — | — | 1 | 0 | 0 |
| spot | Bybit | DOODUSDT | orderbook_ask_bids | range=1 | 1 | 1 | 131 | 131 | 2026-12-12T04:49:00Z | 2026-12-12T06:59:00Z | 0 | 0 | 0 |
| spot | Bybit | DOODUSDT | orderbook_ask_bids | range=10 | 1 | 1 | 131 | 131 | 2026-12-12T04:49:00Z | 2026-12-12T06:59:00Z | 0 | 0 | 0 |
| spot | Bybit | DOODUSDT | orderbook_ask_bids | range=2 | 1 | 1 | 131 | 131 | 2026-12-12T04:49:00Z | 2026-12-12T06:59:00Z | 0 | 0 | 0 |
| spot | Bybit | DOODUSDT | orderbook_ask_bids | range=5 | 1 | 1 | 131 | 131 | 2026-12-12T04:49:00Z | 2026-12-12T06:59:00Z | 0 | 0 | 0 |
| spot | Bybit | DOODUSDT | price_ohlc | — | 1 | 1 | 131 | 131 | 2026-12-12T04:49:00Z | 2026-12-12T06:59:00Z | 0 | 0 | 0 |
| spot | Bybit | DOODUSDT | taker_buy_sell_usd | — | 1 | 1 | 116 | 116 | 2026-12-12T04:51:00Z | 2026-12-12T06:59:00Z | 0 | 0 | 0 |
| spot | Coinbase | DOOD-USD | large_limit_order_history | state=2 | 1 | 1 | 0 | 0 | — | — | 1 | 0 | 0 |
| spot | Coinbase | DOOD-USD | large_limit_order_history | state=3 | 1 | 1 | 0 | 0 | — | — | 1 | 0 | 0 |
| spot | Coinbase | DOOD-USD | orderbook_ask_bids | range=1 | 1 | 1 | 131 | 131 | 2026-12-12T04:49:00Z | 2026-12-12T06:59:00Z | 0 | 0 | 0 |
| spot | Coinbase | DOOD-USD | orderbook_ask_bids | range=10 | 1 | 1 | 131 | 131 | 2026-12-12T04:49:00Z | 2026-12-12T06:59:00Z | 0 | 0 | 0 |
| spot | Coinbase | DOOD-USD | orderbook_ask_bids | range=2 | 1 | 1 | 131 | 131 | 2026-12-12T04:49:00Z | 2026-12-12T06:59:00Z | 0 | 0 | 0 |
| spot | Coinbase | DOOD-USD | orderbook_ask_bids | range=5 | 1 | 1 | 131 | 131 | 2026-12-12T04:49:00Z | 2026-12-12T06:59:00Z | 0 | 0 | 0 |
| spot | Coinbase | DOOD-USD | price_ohlc | — | 1 | 1 | 101 | 101 | 2026-12-12T05:19:00Z | 2026-12-12T06:59:00Z | 0 | 0 | 0 |
| spot | Coinbase | DOOD-USD | taker_buy_sell_usd | — | 1 | 1 | 100 | 100 | 2026-12-12T05:19:00Z | 2026-12-12T06:59:00Z | 0 | 0 | 0 |
| spot | Crypto.com | DOOD_USD | large_limit_order_history | state=2 | 1 | 1 | 0 | 0 | — | — | 1 | 0 | 0 |
| spot | Crypto.com | DOOD_USD | large_limit_order_history | state=3 | 1 | 1 | 0 | 0 | — | — | 1 | 0 | 0 |
| spot | Crypto.com | DOOD_USD | orderbook_ask_bids | range=1 | 1 | 1 | 131 | 131 | 2026-12-12T04:49:00Z | 2026-12-12T06:59:00Z | 0 | 0 | 0 |
| spot | Crypto.com | DOOD_USD | orderbook_ask_bids | range=10 | 1 | 1 | 131 | 131 | 2026-12-12T04:49:00Z | 2026-12-12T06:59:00Z | 0 | 0 | 0 |
| spot | Crypto.com | DOOD_USD | orderbook_ask_bids | range=2 | 1 | 1 | 131 | 131 | 2026-12-12T04:49:00Z | 2026-12-12T06:59:00Z | 0 | 0 | 0 |
| spot | Crypto.com | DOOD_USD | orderbook_ask_bids | range=5 | 1 | 1 | 131 | 131 | 2026-12-12T04:49:00Z | 2026-12-12T06:59:00Z | 0 | 0 | 0 |
| spot | Crypto.com | DOOD_USD | price_ohlc | — | 1 | 1 | 0 | 0 | — | — | 1 | 0 | 0 |
| spot | Crypto.com | DOOD_USD | taker_buy_sell_usd | — | 1 | 1 | 0 | 0 | — | — | 1 | 0 | 0 |
| spot | Gate | DOOD_USDT | large_limit_order_history | state=2 | 1 | 1 | 0 | 0 | — | — | 1 | 0 | 0 |
| spot | Gate | DOOD_USDT | large_limit_order_history | state=3 | 1 | 1 | 0 | 0 | — | — | 1 | 0 | 0 |
| spot | Gate | DOOD_USDT | orderbook_ask_bids | range=1 | 1 | 1 | 131 | 131 | 2026-12-12T04:49:00Z | 2026-12-12T06:59:00Z | 0 | 0 | 0 |
| spot | Gate | DOOD_USDT | orderbook_ask_bids | range=10 | 1 | 1 | 130 | 130 | 2026-12-12T04:50:00Z | 2026-12-12T06:59:00Z | 0 | 0 | 0 |
| spot | Gate | DOOD_USDT | orderbook_ask_bids | range=2 | 1 | 1 | 131 | 131 | 2026-12-12T04:49:00Z | 2026-12-12T06:59:00Z | 0 | 0 | 0 |
| spot | Gate | DOOD_USDT | orderbook_ask_bids | range=5 | 1 | 1 | 131 | 131 | 2026-12-12T04:49:00Z | 2026-12-12T06:59:00Z | 0 | 0 | 0 |
| spot | Gate | DOOD_USDT | price_ohlc | — | 1 | 1 | 131 | 131 | 2026-12-12T04:49:00Z | 2026-12-12T06:59:00Z | 0 | 0 | 0 |
| spot | Gate | DOOD_USDT | taker_buy_sell_usd | — | 1 | 1 | 102 | 102 | 2026-12-12T04:54:00Z | 2026-12-12T06:59:00Z | 0 | 0 | 0 |
| spot | OKX | DOOD-USDT | large_limit_order_history | state=2 | 1 | 1 | 0 | 0 | — | — | 1 | 0 | 0 |
| spot | OKX | DOOD-USDT | large_limit_order_history | state=3 | 1 | 1 | 0 | 0 | — | — | 1 | 0 | 0 |
| spot | OKX | DOOD-USDT | orderbook_ask_bids | range=1 | 1 | 1 | 130 | 130 | 2026-12-12T04:50:00Z | 2026-12-12T06:59:00Z | 0 | 0 | 0 |
| spot | OKX | DOOD-USDT | orderbook_ask_bids | range=10 | 1 | 1 | 130 | 130 | 2026-12-12T04:50:00Z | 2026-12-12T06:59:00Z | 0 | 0 | 0 |
| spot | OKX | DOOD-USDT | orderbook_ask_bids | range=2 | 1 | 1 | 130 | 130 | 2026-12-12T04:50:00Z | 2026-12-12T06:59:00Z | 0 | 0 | 0 |
| spot | OKX | DOOD-USDT | orderbook_ask_bids | range=5 | 1 | 1 | 130 | 130 | 2026-12-12T04:50:00Z | 2026-12-12T06:59:00Z | 0 | 0 | 0 |
| spot | OKX | DOOD-USDT | price_ohlc | — | 1 | 1 | 130 | 130 | 2026-12-12T04:50:00Z | 2026-12-12T06:59:00Z | 0 | 0 | 0 |
| spot | OKX | DOOD-USDT | taker_buy_sell_usd | — | 1 | 1 | 109 | 109 | 2026-12-12T04:50:00Z | 2026-12-12T06:59:00Z | 0 | 0 | 0 |
| spot | Upbit | DOOD-KRW | large_limit_order_history | state=2 | 1 | 1 | 2 | 2 | 2026-12-12T05:38:17Z | 2026-12-12T05:42:00Z | 0 | 0 | 0 |
| spot | Upbit | DOOD-KRW | large_limit_order_history | state=3 | 1 | 1 | 2 | 2 | 2026-12-12T05:40:54Z | 2026-12-12T06:50:48Z | 0 | 0 | 0 |
| spot | Upbit | DOOD-KRW | orderbook_ask_bids | range=1 | 1 | 1 | 130 | 130 | 2026-12-12T04:50:00Z | 2026-12-12T06:59:00Z | 0 | 0 | 0 |
| spot | Upbit | DOOD-KRW | orderbook_ask_bids | range=10 | 1 | 1 | 130 | 130 | 2026-12-12T04:50:00Z | 2026-12-12T06:59:00Z | 0 | 0 | 0 |
| spot | Upbit | DOOD-KRW | orderbook_ask_bids | range=2 | 1 | 1 | 130 | 130 | 2026-12-12T04:50:00Z | 2026-12-12T06:59:00Z | 0 | 0 | 0 |
| spot | Upbit | DOOD-KRW | orderbook_ask_bids | range=5 | 1 | 1 | 130 | 130 | 2026-12-12T04:50:00Z | 2026-12-12T06:59:00Z | 0 | 0 | 0 |
| spot | Upbit | DOOD-KRW | price_ohlc | — | 1 | 1 | 127 | 127 | 2026-12-12T04:53:00Z | 2026-12-12T06:59:00Z | 0 | 0 | 0 |
| spot | Upbit | DOOD-KRW | taker_buy_sell_usd | — | 1 | 1 | 105 | 105 | 2026-12-12T04:53:00Z | 2026-12-12T06:59:00Z | 0 | 0 | 0 |
| spot | Upbit | DOOD-USDT | large_limit_order_history | state=2 | 1 | 1 | 0 | 0 | — | — | 1 | 0 | 0 |
| spot | Upbit | DOOD-USDT | large_limit_order_history | state=3 | 1 | 1 | 0 | 0 | — | — | 1 | 0 | 0 |
| spot | Upbit | DOOD-USDT | orderbook_ask_bids | range=1 | 1 | 1 | 130 | 130 | 2026-12-12T04:50:00Z | 2026-12-12T06:59:00Z | 0 | 0 | 0 |
| spot | Upbit | DOOD-USDT | orderbook_ask_bids | range=10 | 1 | 1 | 130 | 130 | 2026-12-12T04:50:00Z | 2026-12-12T06:59:00Z | 0 | 0 | 0 |
| spot | Upbit | DOOD-USDT | orderbook_ask_bids | range=2 | 1 | 1 | 130 | 130 | 2026-12-12T04:50:00Z | 2026-12-12T06:59:00Z | 0 | 0 | 0 |
| spot | Upbit | DOOD-USDT | orderbook_ask_bids | range=5 | 1 | 1 | 130 | 130 | 2026-12-12T04:50:00Z | 2026-12-12T06:59:00Z | 0 | 0 | 0 |
| spot | Upbit | DOOD-USDT | price_ohlc | — | 1 | 1 | 0 | 0 | — | — | 1 | 0 | 0 |
| spot | Upbit | DOOD-USDT | taker_buy_sell_usd | — | 1 | 1 | 0 | 0 | — | — | 1 | 0 | 0 |

## BLESS 1m archive — 2026-12-16 20:00–2026-12-18 03:00 UTC

- File: `bless.jsonl.gz`; size 5.52 MiB; SHA-256 (12): `e0e68011a5ff`.
- Saved instruments: 10 futures pairs and 5 spot pairs across 12 exchanges.
- Saved supported-exchange-pairs archive SHA-256 (12): `89aebe64bcc2`. BLESS was present in the saved list; no new pair lookup was needed.
- Requested interval: `[2026-12-16T20:00:00Z, 2026-12-18T03:00:00Z)`; interval=1m. Event starts recorded: 2026-12-17T20:00:00Z and 2026-12-18T00:15:00Z.
- CoinGlass response-attempt records: 553; successful returned rows: 230823; timestamp points (or large-limit order records): 230823.
- All CoinGlass request/response bodies are retained; the API-key header is `[REDACTED]`, and the key is redacted from response text. Orderbook rows include `asks_usd`, `bids_usd`, `asks_quantity`, and `bids_quantity`; liquidation rows preserve long and short fields.
- OHLC, OI (USD), liquidations, takers, and orderbook ranges use interval=1m with half-open pages. Large-limit order history includes states 2 and 3; capped responses are subdivided, with parent responses retained.
- CoinGecko historical row for 2026-12-17: price close **$0.00914161**, market capitalization **$16,703,791** (source: [CoinGecko BLESS history](https://www.coingecko.com/en/coins/bless/historical_data)). The public history page was used; no CoinGecko API key was accessed. A normalized reference record is included (no raw API body was available).
- The successful BingX daily futures candle opens at **2026-12-18T00:00:00Z**, the UTC boundary immediately after 2026-12-17: open **$0.009139**, high **$0.012927**, low **$0.009083**, close **$0.012203**. Comparing CoinGecko's 2026-12-17 close **$0.00914161** with the BingX open at that same day boundary gives a **0.03%** difference (≤5% check: **pass**). The separate request for BingX's 2026-12-17 daily candle returned API code `100410` (“Too many requests”); both raw BingX responses are included, and the successful record identifies its UTC boundary.
- Counts below come from the saved CoinGlass response bodies. `Points` is unique UTC timestamps for time series and returned order rows for large-limit history.
- Production DB/schema were not queried or changed. Tests were not run. Main was not touched.

### Per-exchange / per-series figures

| Market | Exchange | Instrument | Dataset | Range/state | Final responses | Successful | Rows | Points | First UTC | Last UTC | Empty | Errors | Capped 1m leaves |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| futures | Aster | BLESSUSDT | large_limit_order_history | state=2 | 1 | 1 | 0 | 0 | — | — | 1 | 0 | 0 |
| futures | Aster | BLESSUSDT | large_limit_order_history | state=3 | 1 | 1 | 0 | 0 | — | — | 1 | 0 | 0 |
| futures | Aster | BLESSUSDT | liquidation_usd | — | 2 | 2 | 1860 | 1860 | 2026-12-16T20:00:00Z | 2026-12-18T02:59:00Z | 0 | 0 | 0 |
| futures | Aster | BLESSUSDT | open_interest_ohlc_usd | — | 2 | 2 | 1860 | 1860 | 2026-12-16T20:00:00Z | 2026-12-18T02:59:00Z | 0 | 0 | 0 |
| futures | Aster | BLESSUSDT | orderbook_ask_bids | range=1 | 2 | 2 | 1859 | 1859 | 2026-12-16T20:00:00Z | 2026-12-18T02:59:00Z | 0 | 0 | 0 |
| futures | Aster | BLESSUSDT | orderbook_ask_bids | range=10 | 2 | 2 | 1859 | 1859 | 2026-12-16T20:00:00Z | 2026-12-18T02:59:00Z | 0 | 0 | 0 |
| futures | Aster | BLESSUSDT | orderbook_ask_bids | range=2 | 2 | 2 | 1859 | 1859 | 2026-12-16T20:00:00Z | 2026-12-18T02:59:00Z | 0 | 0 | 0 |
| futures | Aster | BLESSUSDT | orderbook_ask_bids | range=5 | 2 | 2 | 1859 | 1859 | 2026-12-16T20:00:00Z | 2026-12-18T02:59:00Z | 0 | 0 | 0 |
| futures | Aster | BLESSUSDT | price_ohlc | — | 2 | 2 | 1860 | 1860 | 2026-12-16T20:00:00Z | 2026-12-18T02:59:00Z | 0 | 0 | 0 |
| futures | Aster | BLESSUSDT | taker_buy_sell_usd | — | 2 | 2 | 1860 | 1860 | 2026-12-16T20:00:00Z | 2026-12-18T02:59:00Z | 0 | 0 | 0 |
| futures | Binance | BLESSUSDT | large_limit_order_history | state=2 | 1 | 1 | 1 | 1 | 2026-12-18T01:03:22Z | 2026-12-18T01:03:22Z | 0 | 0 | 0 |
| futures | Binance | BLESSUSDT | large_limit_order_history | state=3 | 1 | 1 | 384 | 384 | 2026-12-16T20:06:44Z | 2026-12-18T02:59:38Z | 0 | 0 | 0 |
| futures | Binance | BLESSUSDT | liquidation_usd | — | 2 | 2 | 1860 | 1860 | 2026-12-16T20:00:00Z | 2026-12-18T02:59:00Z | 0 | 0 | 0 |
| futures | Binance | BLESSUSDT | open_interest_ohlc_usd | — | 2 | 2 | 1860 | 1860 | 2026-12-16T20:00:00Z | 2026-12-18T02:59:00Z | 0 | 0 | 0 |
| futures | Binance | BLESSUSDT | orderbook_ask_bids | range=1 | 2 | 2 | 1859 | 1859 | 2026-12-16T20:00:00Z | 2026-12-18T02:59:00Z | 0 | 0 | 0 |
| futures | Binance | BLESSUSDT | orderbook_ask_bids | range=10 | 2 | 2 | 1859 | 1859 | 2026-12-16T20:00:00Z | 2026-12-18T02:59:00Z | 0 | 0 | 0 |
| futures | Binance | BLESSUSDT | orderbook_ask_bids | range=2 | 2 | 2 | 1859 | 1859 | 2026-12-16T20:00:00Z | 2026-12-18T02:59:00Z | 0 | 0 | 0 |
| futures | Binance | BLESSUSDT | orderbook_ask_bids | range=5 | 2 | 2 | 1859 | 1859 | 2026-12-16T20:00:00Z | 2026-12-18T02:59:00Z | 0 | 0 | 0 |
| futures | Binance | BLESSUSDT | price_ohlc | — | 2 | 2 | 1860 | 1860 | 2026-12-16T20:00:00Z | 2026-12-18T02:59:00Z | 0 | 0 | 0 |
| futures | Binance | BLESSUSDT | taker_buy_sell_usd | — | 2 | 2 | 1860 | 1860 | 2026-12-16T20:00:00Z | 2026-12-18T02:59:00Z | 0 | 0 | 0 |
| futures | BingX | BLESS-USDT | large_limit_order_history | state=2 | 1 | 1 | 0 | 0 | — | — | 1 | 0 | 0 |
| futures | BingX | BLESS-USDT | large_limit_order_history | state=3 | 31 | 31 | 6378 | 6378 | 2026-12-16T20:02:01Z | 2026-12-18T02:59:41Z | 0 | 0 | 0 |
| futures | BingX | BLESS-USDT | liquidation_usd | — | 2 | 2 | 1860 | 1860 | 2026-12-16T20:00:00Z | 2026-12-18T02:59:00Z | 0 | 0 | 0 |
| futures | BingX | BLESS-USDT | open_interest_ohlc_usd | — | 2 | 2 | 1860 | 1860 | 2026-12-16T20:00:00Z | 2026-12-18T02:59:00Z | 0 | 0 | 0 |
| futures | BingX | BLESS-USDT | orderbook_ask_bids | range=1 | 2 | 2 | 1859 | 1859 | 2026-12-16T20:00:00Z | 2026-12-18T02:59:00Z | 0 | 0 | 0 |
| futures | BingX | BLESS-USDT | orderbook_ask_bids | range=10 | 2 | 2 | 1859 | 1859 | 2026-12-16T20:00:00Z | 2026-12-18T02:59:00Z | 0 | 0 | 0 |
| futures | BingX | BLESS-USDT | orderbook_ask_bids | range=2 | 2 | 2 | 1859 | 1859 | 2026-12-16T20:00:00Z | 2026-12-18T02:59:00Z | 0 | 0 | 0 |
| futures | BingX | BLESS-USDT | orderbook_ask_bids | range=5 | 2 | 2 | 1859 | 1859 | 2026-12-16T20:00:00Z | 2026-12-18T02:59:00Z | 0 | 0 | 0 |
| futures | BingX | BLESS-USDT | price_ohlc | — | 2 | 2 | 1860 | 1860 | 2026-12-16T20:00:00Z | 2026-12-18T02:59:00Z | 0 | 0 | 0 |
| futures | BingX | BLESS-USDT | taker_buy_sell_usd | — | 2 | 2 | 1860 | 1860 | 2026-12-16T20:00:00Z | 2026-12-18T02:59:00Z | 0 | 0 | 0 |
| futures | Bitget | BLESSUSDT_UMCBL | large_limit_order_history | state=2 | 1 | 1 | 0 | 0 | — | — | 1 | 0 | 0 |
| futures | Bitget | BLESSUSDT_UMCBL | large_limit_order_history | state=3 | 1 | 1 | 0 | 0 | — | — | 1 | 0 | 0 |
| futures | Bitget | BLESSUSDT_UMCBL | liquidation_usd | — | 2 | 2 | 1860 | 1860 | 2026-12-16T20:00:00Z | 2026-12-18T02:59:00Z | 0 | 0 | 0 |
| futures | Bitget | BLESSUSDT_UMCBL | open_interest_ohlc_usd | — | 2 | 2 | 1860 | 1860 | 2026-12-16T20:00:00Z | 2026-12-18T02:59:00Z | 0 | 0 | 0 |
| futures | Bitget | BLESSUSDT_UMCBL | orderbook_ask_bids | range=1 | 2 | 2 | 1859 | 1859 | 2026-12-16T20:00:00Z | 2026-12-18T02:59:00Z | 0 | 0 | 0 |
| futures | Bitget | BLESSUSDT_UMCBL | orderbook_ask_bids | range=10 | 2 | 2 | 1859 | 1859 | 2026-12-16T20:00:00Z | 2026-12-18T02:59:00Z | 0 | 0 | 0 |
| futures | Bitget | BLESSUSDT_UMCBL | orderbook_ask_bids | range=2 | 2 | 2 | 1859 | 1859 | 2026-12-16T20:00:00Z | 2026-12-18T02:59:00Z | 0 | 0 | 0 |
| futures | Bitget | BLESSUSDT_UMCBL | orderbook_ask_bids | range=5 | 2 | 2 | 1859 | 1859 | 2026-12-16T20:00:00Z | 2026-12-18T02:59:00Z | 0 | 0 | 0 |
| futures | Bitget | BLESSUSDT_UMCBL | price_ohlc | — | 2 | 2 | 1860 | 1860 | 2026-12-16T20:00:00Z | 2026-12-18T02:59:00Z | 0 | 0 | 0 |
| futures | Bitget | BLESSUSDT_UMCBL | taker_buy_sell_usd | — | 2 | 2 | 1860 | 1860 | 2026-12-16T20:00:00Z | 2026-12-18T02:59:00Z | 0 | 0 | 0 |
| futures | Bitunix | BLESSUSDT | large_limit_order_history | state=2 | 1 | 1 | 0 | 0 | — | — | 1 | 0 | 0 |
| futures | Bitunix | BLESSUSDT | large_limit_order_history | state=3 | 218 | 218 | 38328 | 38328 | 2026-12-16T20:03:31Z | 2026-12-18T01:17:07Z | 11 | 0 | 0 |
| futures | Bitunix | BLESSUSDT | liquidation_usd | — | 2 | 2 | 1860 | 1860 | 2026-12-16T20:00:00Z | 2026-12-18T02:59:00Z | 0 | 0 | 0 |
| futures | Bitunix | BLESSUSDT | open_interest_ohlc_usd | — | 2 | 2 | 1860 | 1860 | 2026-12-16T20:00:00Z | 2026-12-18T02:59:00Z | 0 | 0 | 0 |
| futures | Bitunix | BLESSUSDT | orderbook_ask_bids | range=1 | 2 | 2 | 1859 | 1859 | 2026-12-16T20:00:00Z | 2026-12-18T02:59:00Z | 0 | 0 | 0 |
| futures | Bitunix | BLESSUSDT | orderbook_ask_bids | range=10 | 2 | 2 | 1859 | 1859 | 2026-12-16T20:00:00Z | 2026-12-18T02:59:00Z | 0 | 0 | 0 |
| futures | Bitunix | BLESSUSDT | orderbook_ask_bids | range=2 | 2 | 2 | 1859 | 1859 | 2026-12-16T20:00:00Z | 2026-12-18T02:59:00Z | 0 | 0 | 0 |
| futures | Bitunix | BLESSUSDT | orderbook_ask_bids | range=5 | 2 | 2 | 1859 | 1859 | 2026-12-16T20:00:00Z | 2026-12-18T02:59:00Z | 0 | 0 | 0 |
| futures | Bitunix | BLESSUSDT | price_ohlc | — | 2 | 2 | 1860 | 1860 | 2026-12-16T20:00:00Z | 2026-12-18T02:59:00Z | 0 | 0 | 0 |
| futures | Bitunix | BLESSUSDT | taker_buy_sell_usd | — | 2 | 2 | 1860 | 1860 | 2026-12-16T20:00:00Z | 2026-12-18T02:59:00Z | 0 | 0 | 0 |
| futures | Bybit | BLESSUSDT | large_limit_order_history | state=2 | 1 | 1 | 4 | 4 | 2026-12-18T01:20:51Z | 2026-12-18T01:30:34Z | 0 | 0 | 0 |
| futures | Bybit | BLESSUSDT | large_limit_order_history | state=3 | 31 | 31 | 3043 | 3043 | 2026-12-16T20:01:58Z | 2026-12-18T02:59:39Z | 0 | 0 | 0 |
| futures | Bybit | BLESSUSDT | liquidation_usd | — | 2 | 2 | 1860 | 1860 | 2026-12-16T20:00:00Z | 2026-12-18T02:59:00Z | 0 | 0 | 0 |
| futures | Bybit | BLESSUSDT | open_interest_ohlc_usd | — | 2 | 2 | 1860 | 1860 | 2026-12-16T20:00:00Z | 2026-12-18T02:59:00Z | 0 | 0 | 0 |
| futures | Bybit | BLESSUSDT | orderbook_ask_bids | range=1 | 2 | 2 | 1859 | 1859 | 2026-12-16T20:00:00Z | 2026-12-18T02:59:00Z | 0 | 0 | 0 |
| futures | Bybit | BLESSUSDT | orderbook_ask_bids | range=10 | 2 | 2 | 1855 | 1855 | 2026-12-16T20:04:00Z | 2026-12-18T02:59:00Z | 0 | 0 | 0 |
| futures | Bybit | BLESSUSDT | orderbook_ask_bids | range=2 | 2 | 2 | 1855 | 1855 | 2026-12-16T20:04:00Z | 2026-12-18T02:59:00Z | 0 | 0 | 0 |
| futures | Bybit | BLESSUSDT | orderbook_ask_bids | range=5 | 2 | 2 | 1855 | 1855 | 2026-12-16T20:04:00Z | 2026-12-18T02:59:00Z | 0 | 0 | 0 |
| futures | Bybit | BLESSUSDT | price_ohlc | — | 2 | 2 | 1860 | 1860 | 2026-12-16T20:00:00Z | 2026-12-18T02:59:00Z | 0 | 0 | 0 |
| futures | Bybit | BLESSUSDT | taker_buy_sell_usd | — | 2 | 2 | 1860 | 1860 | 2026-12-16T20:00:00Z | 2026-12-18T02:59:00Z | 0 | 0 | 0 |
| futures | Gate | BLESS_USDT | large_limit_order_history | state=2 | 1 | 1 | 0 | 0 | — | — | 1 | 0 | 0 |
| futures | Gate | BLESS_USDT | large_limit_order_history | state=3 | 1 | 1 | 0 | 0 | — | — | 1 | 0 | 0 |
| futures | Gate | BLESS_USDT | liquidation_usd | — | 2 | 2 | 1860 | 1860 | 2026-12-16T20:00:00Z | 2026-12-18T02:59:00Z | 0 | 0 | 0 |
| futures | Gate | BLESS_USDT | open_interest_ohlc_usd | — | 2 | 2 | 1860 | 1860 | 2026-12-16T20:00:00Z | 2026-12-18T02:59:00Z | 0 | 0 | 0 |
| futures | Gate | BLESS_USDT | orderbook_ask_bids | range=1 | 2 | 2 | 1859 | 1859 | 2026-12-16T20:00:00Z | 2026-12-18T02:59:00Z | 0 | 0 | 0 |
| futures | Gate | BLESS_USDT | orderbook_ask_bids | range=10 | 2 | 2 | 1859 | 1859 | 2026-12-16T20:00:00Z | 2026-12-18T02:59:00Z | 0 | 0 | 0 |
| futures | Gate | BLESS_USDT | orderbook_ask_bids | range=2 | 2 | 2 | 1859 | 1859 | 2026-12-16T20:00:00Z | 2026-12-18T02:59:00Z | 0 | 0 | 0 |
| futures | Gate | BLESS_USDT | orderbook_ask_bids | range=5 | 2 | 2 | 1859 | 1859 | 2026-12-16T20:00:00Z | 2026-12-18T02:59:00Z | 0 | 0 | 0 |
| futures | Gate | BLESS_USDT | price_ohlc | — | 2 | 2 | 1860 | 1860 | 2026-12-16T20:00:00Z | 2026-12-18T02:59:00Z | 0 | 0 | 0 |
| futures | Gate | BLESS_USDT | taker_buy_sell_usd | — | 2 | 2 | 1860 | 1860 | 2026-12-16T20:00:00Z | 2026-12-18T02:59:00Z | 0 | 0 | 0 |
| futures | KuCoin | BLESSUSDTM | large_limit_order_history | state=2 | 1 | 1 | 0 | 0 | — | — | 1 | 0 | 0 |
| futures | KuCoin | BLESSUSDTM | large_limit_order_history | state=3 | 1 | 1 | 0 | 0 | — | — | 1 | 0 | 0 |
| futures | KuCoin | BLESSUSDTM | liquidation_usd | — | 2 | 2 | 1860 | 1860 | 2026-12-16T20:00:00Z | 2026-12-18T02:59:00Z | 0 | 0 | 0 |
| futures | KuCoin | BLESSUSDTM | open_interest_ohlc_usd | — | 2 | 2 | 1860 | 1860 | 2026-12-16T20:00:00Z | 2026-12-18T02:59:00Z | 0 | 0 | 0 |
| futures | KuCoin | BLESSUSDTM | orderbook_ask_bids | range=1 | 2 | 2 | 1858 | 1858 | 2026-12-16T20:00:00Z | 2026-12-18T02:59:00Z | 0 | 0 | 0 |
| futures | KuCoin | BLESSUSDTM | orderbook_ask_bids | range=10 | 2 | 2 | 1858 | 1858 | 2026-12-16T20:00:00Z | 2026-12-18T02:59:00Z | 0 | 0 | 0 |
| futures | KuCoin | BLESSUSDTM | orderbook_ask_bids | range=2 | 2 | 2 | 1858 | 1858 | 2026-12-16T20:00:00Z | 2026-12-18T02:59:00Z | 0 | 0 | 0 |
| futures | KuCoin | BLESSUSDTM | orderbook_ask_bids | range=5 | 2 | 2 | 1858 | 1858 | 2026-12-16T20:00:00Z | 2026-12-18T02:59:00Z | 0 | 0 | 0 |
| futures | KuCoin | BLESSUSDTM | price_ohlc | — | 2 | 2 | 1860 | 1860 | 2026-12-16T20:00:00Z | 2026-12-18T02:59:00Z | 0 | 0 | 0 |
| futures | KuCoin | BLESSUSDTM | taker_buy_sell_usd | — | 2 | 2 | 1860 | 1860 | 2026-12-16T20:00:00Z | 2026-12-18T02:59:00Z | 0 | 0 | 0 |
| futures | LBank | BLESSUSDT | large_limit_order_history | state=2 | 1 | 1 | 0 | 0 | — | — | 1 | 0 | 0 |
| futures | LBank | BLESSUSDT | large_limit_order_history | state=3 | 1 | 1 | 91 | 91 | 2026-12-16T20:56:44Z | 2026-12-18T01:25:19Z | 0 | 0 | 0 |
| futures | LBank | BLESSUSDT | liquidation_usd | — | 2 | 2 | 1860 | 1860 | 2026-12-16T20:00:00Z | 2026-12-18T02:59:00Z | 0 | 0 | 0 |
| futures | LBank | BLESSUSDT | open_interest_ohlc_usd | — | 2 | 2 | 0 | 0 | — | — | 2 | 0 | 0 |
| futures | LBank | BLESSUSDT | orderbook_ask_bids | range=1 | 2 | 2 | 1859 | 1859 | 2026-12-16T20:00:00Z | 2026-12-18T02:59:00Z | 0 | 0 | 0 |
| futures | LBank | BLESSUSDT | orderbook_ask_bids | range=10 | 2 | 2 | 1859 | 1859 | 2026-12-16T20:00:00Z | 2026-12-18T02:59:00Z | 0 | 0 | 0 |
| futures | LBank | BLESSUSDT | orderbook_ask_bids | range=2 | 2 | 2 | 1859 | 1859 | 2026-12-16T20:00:00Z | 2026-12-18T02:59:00Z | 0 | 0 | 0 |
| futures | LBank | BLESSUSDT | orderbook_ask_bids | range=5 | 2 | 2 | 1859 | 1859 | 2026-12-16T20:00:00Z | 2026-12-18T02:59:00Z | 0 | 0 | 0 |
| futures | LBank | BLESSUSDT | price_ohlc | — | 2 | 2 | 0 | 0 | — | — | 2 | 0 | 0 |
| futures | LBank | BLESSUSDT | taker_buy_sell_usd | — | 2 | 2 | 1860 | 1860 | 2026-12-16T20:00:00Z | 2026-12-18T02:59:00Z | 0 | 0 | 0 |
| futures | MEXC | BLESS_USDT | large_limit_order_history | state=2 | 1 | 1 | 0 | 0 | — | — | 1 | 0 | 0 |
| futures | MEXC | BLESS_USDT | large_limit_order_history | state=3 | 1 | 1 | 1 | 1 | 2026-12-18T00:38:39Z | 2026-12-18T00:38:39Z | 0 | 0 | 0 |
| futures | MEXC | BLESS_USDT | liquidation_usd | — | 2 | 2 | 1860 | 1860 | 2026-12-16T20:00:00Z | 2026-12-18T02:59:00Z | 0 | 0 | 0 |
| futures | MEXC | BLESS_USDT | open_interest_ohlc_usd | — | 2 | 2 | 1860 | 1860 | 2026-12-16T20:00:00Z | 2026-12-18T02:59:00Z | 0 | 0 | 0 |
| futures | MEXC | BLESS_USDT | orderbook_ask_bids | range=1 | 2 | 2 | 1859 | 1859 | 2026-12-16T20:00:00Z | 2026-12-18T02:59:00Z | 0 | 0 | 0 |
| futures | MEXC | BLESS_USDT | orderbook_ask_bids | range=10 | 2 | 2 | 1859 | 1859 | 2026-12-16T20:00:00Z | 2026-12-18T02:59:00Z | 0 | 0 | 0 |
| futures | MEXC | BLESS_USDT | orderbook_ask_bids | range=2 | 2 | 2 | 1859 | 1859 | 2026-12-16T20:00:00Z | 2026-12-18T02:59:00Z | 0 | 0 | 0 |
| futures | MEXC | BLESS_USDT | orderbook_ask_bids | range=5 | 2 | 2 | 1859 | 1859 | 2026-12-16T20:00:00Z | 2026-12-18T02:59:00Z | 0 | 0 | 0 |
| futures | MEXC | BLESS_USDT | price_ohlc | — | 2 | 2 | 1860 | 1860 | 2026-12-16T20:00:00Z | 2026-12-18T02:59:00Z | 0 | 0 | 0 |
| futures | MEXC | BLESS_USDT | taker_buy_sell_usd | — | 2 | 2 | 1860 | 1860 | 2026-12-16T20:00:00Z | 2026-12-18T02:59:00Z | 0 | 0 | 0 |
| spot | Binance Alpha | BLESS_USDC | large_limit_order_history | state=2 | 1 | 1 | 0 | 0 | — | — | 1 | 0 | 0 |
| spot | Binance Alpha | BLESS_USDC | large_limit_order_history | state=3 | 1 | 1 | 0 | 0 | — | — | 1 | 0 | 0 |
| spot | Binance Alpha | BLESS_USDC | orderbook_ask_bids | range=1 | 2 | 2 | 0 | 0 | — | — | 2 | 0 | 0 |
| spot | Binance Alpha | BLESS_USDC | orderbook_ask_bids | range=10 | 2 | 2 | 0 | 0 | — | — | 2 | 0 | 0 |
| spot | Binance Alpha | BLESS_USDC | orderbook_ask_bids | range=2 | 2 | 2 | 0 | 0 | — | — | 2 | 0 | 0 |
| spot | Binance Alpha | BLESS_USDC | orderbook_ask_bids | range=5 | 2 | 2 | 0 | 0 | — | — | 2 | 0 | 0 |
| spot | Binance Alpha | BLESS_USDC | price_ohlc | — | 2 | 2 | 1860 | 1860 | 2026-12-16T20:00:00Z | 2026-12-18T02:59:00Z | 0 | 0 | 0 |
| spot | Binance Alpha | BLESS_USDC | taker_buy_sell_usd | — | 2 | 2 | 261 | 261 | 2026-12-16T20:05:00Z | 2026-12-18T02:52:00Z | 0 | 0 | 0 |
| spot | Binance Alpha | BLESS_USDT | large_limit_order_history | state=2 | 1 | 1 | 0 | 0 | — | — | 1 | 0 | 0 |
| spot | Binance Alpha | BLESS_USDT | large_limit_order_history | state=3 | 1 | 1 | 0 | 0 | — | — | 1 | 0 | 0 |
| spot | Binance Alpha | BLESS_USDT | orderbook_ask_bids | range=1 | 2 | 2 | 0 | 0 | — | — | 2 | 0 | 0 |
| spot | Binance Alpha | BLESS_USDT | orderbook_ask_bids | range=10 | 2 | 2 | 0 | 0 | — | — | 2 | 0 | 0 |
| spot | Binance Alpha | BLESS_USDT | orderbook_ask_bids | range=2 | 2 | 2 | 0 | 0 | — | — | 2 | 0 | 0 |
| spot | Binance Alpha | BLESS_USDT | orderbook_ask_bids | range=5 | 2 | 2 | 0 | 0 | — | — | 2 | 0 | 0 |
| spot | Binance Alpha | BLESS_USDT | price_ohlc | — | 2 | 2 | 1860 | 1860 | 2026-12-16T20:00:00Z | 2026-12-18T02:59:00Z | 0 | 0 | 0 |
| spot | Binance Alpha | BLESS_USDT | taker_buy_sell_usd | — | 2 | 2 | 1474 | 1474 | 2026-12-16T20:03:00Z | 2026-12-18T02:59:00Z | 0 | 0 | 0 |
| spot | Bitget | BLESSUSDT | large_limit_order_history | state=2 | 1 | 1 | 0 | 0 | — | — | 1 | 0 | 0 |
| spot | Bitget | BLESSUSDT | large_limit_order_history | state=3 | 1 | 1 | 1 | 1 | 2026-12-17T22:34:57Z | 2026-12-17T22:34:57Z | 0 | 0 | 0 |
| spot | Bitget | BLESSUSDT | orderbook_ask_bids | range=1 | 2 | 2 | 1860 | 1860 | 2026-12-16T20:00:00Z | 2026-12-18T02:59:00Z | 0 | 0 | 0 |
| spot | Bitget | BLESSUSDT | orderbook_ask_bids | range=10 | 2 | 2 | 1860 | 1860 | 2026-12-16T20:00:00Z | 2026-12-18T02:59:00Z | 0 | 0 | 0 |
| spot | Bitget | BLESSUSDT | orderbook_ask_bids | range=2 | 2 | 2 | 1860 | 1860 | 2026-12-16T20:00:00Z | 2026-12-18T02:59:00Z | 0 | 0 | 0 |
| spot | Bitget | BLESSUSDT | orderbook_ask_bids | range=5 | 2 | 2 | 1860 | 1860 | 2026-12-16T20:00:00Z | 2026-12-18T02:59:00Z | 0 | 0 | 0 |
| spot | Bitget | BLESSUSDT | price_ohlc | — | 2 | 2 | 1860 | 1860 | 2026-12-16T20:00:00Z | 2026-12-18T02:59:00Z | 0 | 0 | 0 |
| spot | Bitget | BLESSUSDT | taker_buy_sell_usd | — | 2 | 2 | 1723 | 1723 | 2026-12-16T20:00:00Z | 2026-12-18T02:59:00Z | 0 | 0 | 0 |
| spot | Gate | BLESS_USDT | large_limit_order_history | state=2 | 1 | 1 | 2 | 2 | 2026-12-18T01:27:52Z | 2026-12-18T01:35:50Z | 0 | 0 | 0 |
| spot | Gate | BLESS_USDT | large_limit_order_history | state=3 | 1 | 1 | 30 | 30 | 2026-12-17T12:16:48Z | 2026-12-18T02:54:43Z | 0 | 0 | 0 |
| spot | Gate | BLESS_USDT | orderbook_ask_bids | range=1 | 2 | 2 | 1860 | 1860 | 2026-12-16T20:00:00Z | 2026-12-18T02:59:00Z | 0 | 0 | 0 |
| spot | Gate | BLESS_USDT | orderbook_ask_bids | range=10 | 2 | 2 | 1860 | 1860 | 2026-12-16T20:00:00Z | 2026-12-18T02:59:00Z | 0 | 0 | 0 |
| spot | Gate | BLESS_USDT | orderbook_ask_bids | range=2 | 2 | 2 | 1860 | 1860 | 2026-12-16T20:00:00Z | 2026-12-18T02:59:00Z | 0 | 0 | 0 |
| spot | Gate | BLESS_USDT | orderbook_ask_bids | range=5 | 2 | 2 | 1860 | 1860 | 2026-12-16T20:00:00Z | 2026-12-18T02:59:00Z | 0 | 0 | 0 |
| spot | Gate | BLESS_USDT | price_ohlc | — | 2 | 2 | 1860 | 1860 | 2026-12-16T20:00:00Z | 2026-12-18T02:59:00Z | 0 | 0 | 0 |
| spot | Gate | BLESS_USDT | taker_buy_sell_usd | — | 2 | 2 | 1708 | 1708 | 2026-12-16T20:00:00Z | 2026-12-18T02:59:00Z | 0 | 0 | 0 |
| spot | Kraken | BLESS/USD | large_limit_order_history | state=2 | 1 | 1 | 0 | 0 | — | — | 1 | 0 | 0 |
| spot | Kraken | BLESS/USD | large_limit_order_history | state=3 | 1 | 1 | 39 | 39 | 2026-12-17T16:04:48Z | 2026-12-18T02:55:43Z | 0 | 0 | 0 |
| spot | Kraken | BLESS/USD | orderbook_ask_bids | range=1 | 2 | 2 | 1860 | 1860 | 2026-12-16T20:00:00Z | 2026-12-18T02:59:00Z | 0 | 0 | 0 |
| spot | Kraken | BLESS/USD | orderbook_ask_bids | range=10 | 2 | 2 | 1860 | 1860 | 2026-12-16T20:00:00Z | 2026-12-18T02:59:00Z | 0 | 0 | 0 |
| spot | Kraken | BLESS/USD | orderbook_ask_bids | range=2 | 2 | 2 | 1860 | 1860 | 2026-12-16T20:00:00Z | 2026-12-18T02:59:00Z | 0 | 0 | 0 |
| spot | Kraken | BLESS/USD | orderbook_ask_bids | range=5 | 2 | 2 | 1860 | 1860 | 2026-12-16T20:00:00Z | 2026-12-18T02:59:00Z | 0 | 0 | 0 |
| spot | Kraken | BLESS/USD | price_ohlc | — | 2 | 2 | 1860 | 1860 | 2026-12-16T20:00:00Z | 2026-12-18T02:59:00Z | 0 | 0 | 0 |
| spot | Kraken | BLESS/USD | taker_buy_sell_usd | — | 2 | 2 | 711 | 711 | 2026-12-16T20:00:00Z | 2026-12-18T02:59:00Z | 0 | 0 | 0 |

<!-- FIX_EXPORT_TAIKO_START -->
## Owner-requested fix capture — TAIKO

- Event: `2026-12-13T23:30:00Z`; requested half-open UTC window: `[2026-12-12T23:30:00.000Z, 2026-12-14T01:30:00.000Z)`; interval: `1m`.
- CoinGlass symbol: `TAIKO`; saved supported-pairs source SHA-256 (12): `89aebe64bcc2`.
- Supported instruments queried: futures **10**, spot **7**. Orderbook rows contain bids/asks in both USD and quantity; ranges 1, 2, 5, 10. Large-limit history queried for states 2 and 3.
- Response attempts: **278**; empty successful replies: **68**; terminal API errors: **0**; retries: **0**.
- File: `taiko-fix.jsonl.gz`; size **2695456** bytes; SHA-256 (12): `dd9eeb606ed4`.


| Market | Exchange | Instrument | Dataset | Range/state | First UTC | Last UTC | Count | Raw rows | Empty replies | API errors | Retries | Duplicates |
| --- | --- | --- | --- | --- | --- | --- | ---: | ---: | ---: | ---: | ---: | ---: |
| futures | Aster | TAIKOUSDT | large_limit_order_history | state=2 | — | — | 0 | 0 | 1 | 0 | 0 | 0 |
| futures | Aster | TAIKOUSDT | large_limit_order_history | state=3 | — | — | 0 | 0 | 1 | 0 | 0 | 0 |
| futures | Aster | TAIKOUSDT | liquidation_usd | — | 2026-12-12T23:30:00Z | 2026-12-14T01:29:00Z | 1560 | 1560 | 0 | 0 | 0 | 0 |
| futures | Aster | TAIKOUSDT | open_interest_ohlc_usd | — | 2026-12-12T23:30:00Z | 2026-12-14T01:29:00Z | 1560 | 1560 | 0 | 0 | 0 | 0 |
| futures | Aster | TAIKOUSDT | orderbook_ask_bids | range=1 | 2026-12-12T23:30:00Z | 2026-12-14T01:29:00Z | 1560 | 1560 | 0 | 0 | 0 | 0 |
| futures | Aster | TAIKOUSDT | orderbook_ask_bids | range=2 | 2026-12-12T23:30:00Z | 2026-12-14T01:29:00Z | 1560 | 1560 | 0 | 0 | 0 | 0 |
| futures | Aster | TAIKOUSDT | orderbook_ask_bids | range=5 | 2026-12-12T23:30:00Z | 2026-12-14T01:29:00Z | 1560 | 1560 | 0 | 0 | 0 | 0 |
| futures | Aster | TAIKOUSDT | orderbook_ask_bids | range=10 | 2026-12-12T23:30:00Z | 2026-12-14T01:29:00Z | 1560 | 1560 | 0 | 0 | 0 | 0 |
| futures | Aster | TAIKOUSDT | price_ohlc | — | — | — | 0 | 0 | 2 | 0 | 0 | 0 |
| futures | Aster | TAIKOUSDT | taker_buy_sell_usd | — | 2026-12-12T23:30:00Z | 2026-12-14T01:29:00Z | 1560 | 1560 | 0 | 0 | 0 | 0 |
| futures | Binance | TAIKOUSDT | large_limit_order_history | state=2 | 2026-12-14T00:11:59Z | 2026-12-14T00:16:46Z | 2 | 2 | 0 | 0 | 0 | 0 |
| futures | Binance | TAIKOUSDT | large_limit_order_history | state=3 | 2026-12-13T12:43:12Z | 2026-12-14T01:08:02Z | 7 | 7 | 0 | 0 | 0 | 0 |
| futures | Binance | TAIKOUSDT | liquidation_usd | — | 2026-12-12T23:30:00Z | 2026-12-14T01:29:00Z | 1560 | 1560 | 0 | 0 | 0 | 0 |
| futures | Binance | TAIKOUSDT | open_interest_ohlc_usd | — | 2026-12-12T23:30:00Z | 2026-12-14T01:29:00Z | 1560 | 1560 | 0 | 0 | 0 | 0 |
| futures | Binance | TAIKOUSDT | orderbook_ask_bids | range=1 | 2026-12-12T23:30:00Z | 2026-12-14T01:29:00Z | 1560 | 1560 | 0 | 0 | 0 | 0 |
| futures | Binance | TAIKOUSDT | orderbook_ask_bids | range=2 | 2026-12-12T23:30:00Z | 2026-12-14T01:29:00Z | 1560 | 1560 | 0 | 0 | 0 | 0 |
| futures | Binance | TAIKOUSDT | orderbook_ask_bids | range=5 | 2026-12-12T23:30:00Z | 2026-12-14T01:29:00Z | 1560 | 1560 | 0 | 0 | 0 | 0 |
| futures | Binance | TAIKOUSDT | orderbook_ask_bids | range=10 | 2026-12-12T23:30:00Z | 2026-12-14T01:29:00Z | 1560 | 1560 | 0 | 0 | 0 | 0 |
| futures | Binance | TAIKOUSDT | price_ohlc | — | 2026-12-12T23:30:00Z | 2026-12-14T01:29:00Z | 1560 | 1560 | 0 | 0 | 0 | 0 |
| futures | Binance | TAIKOUSDT | taker_buy_sell_usd | — | 2026-12-12T23:30:00Z | 2026-12-14T01:29:00Z | 1560 | 1560 | 0 | 0 | 0 | 0 |
| futures | BingX | TAIKO-USDT | large_limit_order_history | state=2 | — | — | 0 | 0 | 1 | 0 | 0 | 0 |
| futures | BingX | TAIKO-USDT | large_limit_order_history | state=3 | 2026-12-13T06:15:38Z | 2026-12-14T01:29:30Z | 1000 | 1000 | 0 | 0 | 0 | 0 |
| futures | BingX | TAIKO-USDT | liquidation_usd | — | 2026-12-12T23:30:00Z | 2026-12-14T01:29:00Z | 1560 | 1560 | 0 | 0 | 0 | 0 |
| futures | BingX | TAIKO-USDT | open_interest_ohlc_usd | — | 2026-12-12T23:30:00Z | 2026-12-14T01:29:00Z | 1560 | 1560 | 0 | 0 | 0 | 0 |
| futures | BingX | TAIKO-USDT | orderbook_ask_bids | range=1 | 2026-12-12T23:30:00Z | 2026-12-14T01:29:00Z | 1560 | 1560 | 0 | 0 | 0 | 0 |
| futures | BingX | TAIKO-USDT | orderbook_ask_bids | range=2 | 2026-12-12T23:30:00Z | 2026-12-14T01:29:00Z | 1560 | 1560 | 0 | 0 | 0 | 0 |
| futures | BingX | TAIKO-USDT | orderbook_ask_bids | range=5 | 2026-12-12T23:30:00Z | 2026-12-14T01:29:00Z | 1560 | 1560 | 0 | 0 | 0 | 0 |
| futures | BingX | TAIKO-USDT | orderbook_ask_bids | range=10 | 2026-12-12T23:30:00Z | 2026-12-14T01:29:00Z | 1560 | 1560 | 0 | 0 | 0 | 0 |
| futures | BingX | TAIKO-USDT | price_ohlc | — | 2026-12-12T23:30:00Z | 2026-12-14T01:29:00Z | 1560 | 1560 | 0 | 0 | 0 | 0 |
| futures | BingX | TAIKO-USDT | taker_buy_sell_usd | — | 2026-12-12T23:30:00Z | 2026-12-14T01:29:00Z | 1560 | 1560 | 0 | 0 | 0 | 0 |
| futures | Bitget | TAIKOUSDT_UMCBL | large_limit_order_history | state=2 | — | — | 0 | 0 | 1 | 0 | 0 | 0 |
| futures | Bitget | TAIKOUSDT_UMCBL | large_limit_order_history | state=3 | — | — | 0 | 0 | 1 | 0 | 0 | 0 |
| futures | Bitget | TAIKOUSDT_UMCBL | liquidation_usd | — | 2026-12-12T23:30:00Z | 2026-12-14T01:29:00Z | 1560 | 1560 | 0 | 0 | 0 | 0 |
| futures | Bitget | TAIKOUSDT_UMCBL | open_interest_ohlc_usd | — | 2026-12-12T23:30:00Z | 2026-12-14T01:29:00Z | 1560 | 1560 | 0 | 0 | 0 | 0 |
| futures | Bitget | TAIKOUSDT_UMCBL | orderbook_ask_bids | range=1 | 2026-12-12T23:30:00Z | 2026-12-14T01:29:00Z | 1560 | 1560 | 0 | 0 | 0 | 0 |
| futures | Bitget | TAIKOUSDT_UMCBL | orderbook_ask_bids | range=2 | 2026-12-12T23:30:00Z | 2026-12-14T01:29:00Z | 1560 | 1560 | 0 | 0 | 0 | 0 |
| futures | Bitget | TAIKOUSDT_UMCBL | orderbook_ask_bids | range=5 | 2026-12-12T23:30:00Z | 2026-12-14T01:29:00Z | 1560 | 1560 | 0 | 0 | 0 | 0 |
| futures | Bitget | TAIKOUSDT_UMCBL | orderbook_ask_bids | range=10 | 2026-12-12T23:30:00Z | 2026-12-14T01:29:00Z | 1560 | 1560 | 0 | 0 | 0 | 0 |
| futures | Bitget | TAIKOUSDT_UMCBL | price_ohlc | — | 2026-12-13T00:35:00Z | 2026-12-14T01:29:00Z | 1485 | 1485 | 0 | 0 | 0 | 0 |
| futures | Bitget | TAIKOUSDT_UMCBL | taker_buy_sell_usd | — | 2026-12-12T23:30:00Z | 2026-12-14T01:29:00Z | 1560 | 1560 | 0 | 0 | 0 | 0 |
| futures | Bitunix | TAIKOUSDT | large_limit_order_history | state=2 | — | — | 0 | 0 | 1 | 0 | 0 | 0 |
| futures | Bitunix | TAIKOUSDT | large_limit_order_history | state=3 | — | — | 0 | 0 | 1 | 0 | 0 | 0 |
| futures | Bitunix | TAIKOUSDT | liquidation_usd | — | 2026-12-12T23:30:00Z | 2026-12-14T01:29:00Z | 1560 | 1560 | 0 | 0 | 0 | 0 |
| futures | Bitunix | TAIKOUSDT | open_interest_ohlc_usd | — | 2026-12-12T23:30:00Z | 2026-12-14T01:29:00Z | 1560 | 1560 | 0 | 0 | 0 | 0 |
| futures | Bitunix | TAIKOUSDT | orderbook_ask_bids | range=1 | 2026-12-12T23:30:00Z | 2026-12-14T01:29:00Z | 1560 | 1560 | 0 | 0 | 0 | 0 |
| futures | Bitunix | TAIKOUSDT | orderbook_ask_bids | range=2 | 2026-12-12T23:30:00Z | 2026-12-14T01:29:00Z | 1560 | 1560 | 0 | 0 | 0 | 0 |
| futures | Bitunix | TAIKOUSDT | orderbook_ask_bids | range=5 | 2026-12-12T23:30:00Z | 2026-12-14T01:29:00Z | 1560 | 1560 | 0 | 0 | 0 | 0 |
| futures | Bitunix | TAIKOUSDT | orderbook_ask_bids | range=10 | 2026-12-12T23:30:00Z | 2026-12-14T01:29:00Z | 1560 | 1560 | 0 | 0 | 0 | 0 |
| futures | Bitunix | TAIKOUSDT | price_ohlc | — | 2026-12-12T23:30:00Z | 2026-12-14T01:29:00Z | 1560 | 1560 | 0 | 0 | 0 | 0 |
| futures | Bitunix | TAIKOUSDT | taker_buy_sell_usd | — | 2026-12-12T23:30:00Z | 2026-12-14T01:29:00Z | 1560 | 1560 | 0 | 0 | 0 | 0 |
| futures | Bybit | TAIKOUSDT | large_limit_order_history | state=2 | — | — | 0 | 0 | 1 | 0 | 0 | 0 |
| futures | Bybit | TAIKOUSDT | large_limit_order_history | state=3 | — | — | 0 | 0 | 1 | 0 | 0 | 0 |
| futures | Bybit | TAIKOUSDT | liquidation_usd | — | 2026-12-12T23:30:00Z | 2026-12-14T01:29:00Z | 1560 | 1560 | 0 | 0 | 0 | 0 |
| futures | Bybit | TAIKOUSDT | open_interest_ohlc_usd | — | 2026-12-12T23:30:00Z | 2026-12-14T01:29:00Z | 1560 | 1560 | 0 | 0 | 0 | 0 |
| futures | Bybit | TAIKOUSDT | orderbook_ask_bids | range=1 | 2026-12-12T23:30:00Z | 2026-12-14T01:29:00Z | 1560 | 1560 | 0 | 0 | 0 | 0 |
| futures | Bybit | TAIKOUSDT | orderbook_ask_bids | range=2 | 2026-12-12T23:30:00Z | 2026-12-14T01:29:00Z | 1560 | 1560 | 0 | 0 | 0 | 0 |
| futures | Bybit | TAIKOUSDT | orderbook_ask_bids | range=5 | 2026-12-12T23:30:00Z | 2026-12-14T01:29:00Z | 1560 | 1560 | 0 | 0 | 0 | 0 |
| futures | Bybit | TAIKOUSDT | orderbook_ask_bids | range=10 | 2026-12-12T23:30:00Z | 2026-12-14T01:29:00Z | 1560 | 1560 | 0 | 0 | 0 | 0 |
| futures | Bybit | TAIKOUSDT | price_ohlc | — | 2026-12-12T23:30:00Z | 2026-12-14T01:29:00Z | 1560 | 1560 | 0 | 0 | 0 | 0 |
| futures | Bybit | TAIKOUSDT | taker_buy_sell_usd | — | 2026-12-12T23:30:00Z | 2026-12-14T01:29:00Z | 1560 | 1560 | 0 | 0 | 0 | 0 |
| futures | Gate | TAIKO_USDT | large_limit_order_history | state=2 | — | — | 0 | 0 | 1 | 0 | 0 | 0 |
| futures | Gate | TAIKO_USDT | large_limit_order_history | state=3 | — | — | 0 | 0 | 1 | 0 | 0 | 0 |
| futures | Gate | TAIKO_USDT | liquidation_usd | — | 2026-12-12T23:30:00Z | 2026-12-14T01:29:00Z | 1560 | 1560 | 0 | 0 | 0 | 0 |
| futures | Gate | TAIKO_USDT | open_interest_ohlc_usd | — | 2026-12-12T23:30:00Z | 2026-12-14T01:29:00Z | 1560 | 1560 | 0 | 0 | 0 | 0 |
| futures | Gate | TAIKO_USDT | orderbook_ask_bids | range=1 | — | — | 0 | 0 | 2 | 0 | 0 | 0 |
| futures | Gate | TAIKO_USDT | orderbook_ask_bids | range=2 | — | — | 0 | 0 | 2 | 0 | 0 | 0 |
| futures | Gate | TAIKO_USDT | orderbook_ask_bids | range=5 | — | — | 0 | 0 | 2 | 0 | 0 | 0 |
| futures | Gate | TAIKO_USDT | orderbook_ask_bids | range=10 | — | — | 0 | 0 | 2 | 0 | 0 | 0 |
| futures | Gate | TAIKO_USDT | price_ohlc | — | 2026-12-13T03:11:00Z | 2026-12-14T01:29:00Z | 1330 | 1330 | 0 | 0 | 0 | 0 |
| futures | Gate | TAIKO_USDT | taker_buy_sell_usd | — | 2026-12-12T23:30:00Z | 2026-12-14T01:29:00Z | 1560 | 1560 | 0 | 0 | 0 | 0 |
| futures | KuCoin | TAIKOUSDTM | large_limit_order_history | state=2 | — | — | 0 | 0 | 1 | 0 | 0 | 0 |
| futures | KuCoin | TAIKOUSDTM | large_limit_order_history | state=3 | — | — | 0 | 0 | 1 | 0 | 0 | 0 |
| futures | KuCoin | TAIKOUSDTM | liquidation_usd | — | 2026-12-12T23:30:00Z | 2026-12-14T01:29:00Z | 1560 | 1560 | 0 | 0 | 0 | 0 |
| futures | KuCoin | TAIKOUSDTM | open_interest_ohlc_usd | — | 2026-12-12T23:30:00Z | 2026-12-14T01:29:00Z | 1560 | 1560 | 0 | 0 | 0 | 0 |
| futures | KuCoin | TAIKOUSDTM | orderbook_ask_bids | range=1 | 2026-12-12T23:32:00Z | 2026-12-14T01:29:00Z | 1557 | 1557 | 0 | 0 | 0 | 0 |
| futures | KuCoin | TAIKOUSDTM | orderbook_ask_bids | range=2 | 2026-12-12T23:32:00Z | 2026-12-14T01:29:00Z | 1557 | 1557 | 0 | 0 | 0 | 0 |
| futures | KuCoin | TAIKOUSDTM | orderbook_ask_bids | range=5 | 2026-12-12T23:32:00Z | 2026-12-14T01:29:00Z | 1557 | 1557 | 0 | 0 | 0 | 0 |
| futures | KuCoin | TAIKOUSDTM | orderbook_ask_bids | range=10 | 2026-12-12T23:32:00Z | 2026-12-14T01:29:00Z | 1557 | 1557 | 0 | 0 | 0 | 0 |
| futures | KuCoin | TAIKOUSDTM | price_ohlc | — | 2026-12-12T23:31:00Z | 2026-12-14T01:29:00Z | 1558 | 1558 | 0 | 0 | 0 | 0 |
| futures | KuCoin | TAIKOUSDTM | taker_buy_sell_usd | — | 2026-12-12T23:30:00Z | 2026-12-14T01:29:00Z | 1560 | 1560 | 0 | 0 | 0 | 0 |
| futures | LBank | TAIKOUSDT | large_limit_order_history | state=2 | — | — | 0 | 0 | 1 | 0 | 0 | 0 |
| futures | LBank | TAIKOUSDT | large_limit_order_history | state=3 | 2026-12-14T00:12:41Z | 2026-12-14T00:18:41Z | 4 | 4 | 0 | 0 | 0 | 0 |
| futures | LBank | TAIKOUSDT | liquidation_usd | — | 2026-12-12T23:30:00Z | 2026-12-14T01:29:00Z | 1560 | 1560 | 0 | 0 | 0 | 0 |
| futures | LBank | TAIKOUSDT | open_interest_ohlc_usd | — | 2026-12-12T23:30:00Z | 2026-12-14T01:29:00Z | 1560 | 1560 | 0 | 0 | 0 | 0 |
| futures | LBank | TAIKOUSDT | orderbook_ask_bids | range=1 | 2026-12-12T23:30:00Z | 2026-12-14T01:29:00Z | 1560 | 1560 | 0 | 0 | 0 | 0 |
| futures | LBank | TAIKOUSDT | orderbook_ask_bids | range=2 | 2026-12-12T23:30:00Z | 2026-12-14T01:29:00Z | 1560 | 1560 | 0 | 0 | 0 | 0 |
| futures | LBank | TAIKOUSDT | orderbook_ask_bids | range=5 | 2026-12-12T23:30:00Z | 2026-12-14T01:29:00Z | 1560 | 1560 | 0 | 0 | 0 | 0 |
| futures | LBank | TAIKOUSDT | orderbook_ask_bids | range=10 | 2026-12-12T23:30:00Z | 2026-12-14T01:29:00Z | 1560 | 1560 | 0 | 0 | 0 | 0 |
| futures | LBank | TAIKOUSDT | price_ohlc | — | 2026-12-12T23:30:00Z | 2026-12-14T01:29:00Z | 1560 | 1560 | 0 | 0 | 0 | 0 |
| futures | LBank | TAIKOUSDT | taker_buy_sell_usd | — | 2026-12-12T23:30:00Z | 2026-12-14T01:29:00Z | 1560 | 1560 | 0 | 0 | 0 | 0 |
| futures | MEXC | TAIKO_USDT | large_limit_order_history | state=2 | — | — | 0 | 0 | 1 | 0 | 0 | 0 |
| futures | MEXC | TAIKO_USDT | large_limit_order_history | state=3 | 2026-12-13T12:43:17Z | 2026-12-13T12:43:17Z | 1 | 1 | 0 | 0 | 0 | 0 |
| futures | MEXC | TAIKO_USDT | liquidation_usd | — | 2026-12-12T23:30:00Z | 2026-12-14T01:29:00Z | 1560 | 1560 | 0 | 0 | 0 | 0 |
| futures | MEXC | TAIKO_USDT | open_interest_ohlc_usd | — | 2026-12-12T23:30:00Z | 2026-12-14T01:29:00Z | 1560 | 1560 | 0 | 0 | 0 | 0 |
| futures | MEXC | TAIKO_USDT | orderbook_ask_bids | range=1 | 2026-12-12T23:30:00Z | 2026-12-14T01:29:00Z | 1560 | 1560 | 0 | 0 | 0 | 0 |
| futures | MEXC | TAIKO_USDT | orderbook_ask_bids | range=2 | 2026-12-12T23:30:00Z | 2026-12-14T01:29:00Z | 1560 | 1560 | 0 | 0 | 0 | 0 |
| futures | MEXC | TAIKO_USDT | orderbook_ask_bids | range=5 | 2026-12-12T23:30:00Z | 2026-12-14T01:29:00Z | 1560 | 1560 | 0 | 0 | 0 | 0 |
| futures | MEXC | TAIKO_USDT | orderbook_ask_bids | range=10 | 2026-12-12T23:30:00Z | 2026-12-14T01:29:00Z | 1560 | 1560 | 0 | 0 | 0 | 0 |
| futures | MEXC | TAIKO_USDT | price_ohlc | — | 2026-12-12T23:30:00Z | 2026-12-14T01:29:00Z | 1560 | 1560 | 0 | 0 | 0 | 0 |
| futures | MEXC | TAIKO_USDT | taker_buy_sell_usd | — | 2026-12-12T23:30:00Z | 2026-12-14T01:29:00Z | 1560 | 1560 | 0 | 0 | 0 | 0 |
| spot | Binance Alpha | TAIKO_USDC | large_limit_order_history | state=2 | — | — | 0 | 0 | 1 | 0 | 0 | 0 |
| spot | Binance Alpha | TAIKO_USDC | large_limit_order_history | state=3 | — | — | 0 | 0 | 1 | 0 | 0 | 0 |
| spot | Binance Alpha | TAIKO_USDC | orderbook_ask_bids | range=1 | — | — | 0 | 0 | 2 | 0 | 0 | 0 |
| spot | Binance Alpha | TAIKO_USDC | orderbook_ask_bids | range=2 | — | — | 0 | 0 | 2 | 0 | 0 | 0 |
| spot | Binance Alpha | TAIKO_USDC | orderbook_ask_bids | range=5 | — | — | 0 | 0 | 2 | 0 | 0 | 0 |
| spot | Binance Alpha | TAIKO_USDC | orderbook_ask_bids | range=10 | — | — | 0 | 0 | 2 | 0 | 0 | 0 |
| spot | Binance Alpha | TAIKO_USDC | price_ohlc | — | 2026-12-13T20:26:00Z | 2026-12-14T01:29:00Z | 304 | 304 | 1 | 0 | 0 | 0 |
| spot | Binance Alpha | TAIKO_USDC | taker_buy_sell_usd | — | 2026-12-13T20:26:00Z | 2026-12-14T01:21:00Z | 15 | 15 | 1 | 0 | 0 | 0 |
| spot | Binance Alpha | TAIKO_USDT | large_limit_order_history | state=2 | — | — | 0 | 0 | 1 | 0 | 0 | 0 |
| spot | Binance Alpha | TAIKO_USDT | large_limit_order_history | state=3 | — | — | 0 | 0 | 1 | 0 | 0 | 0 |
| spot | Binance Alpha | TAIKO_USDT | orderbook_ask_bids | range=1 | — | — | 0 | 0 | 2 | 0 | 0 | 0 |
| spot | Binance Alpha | TAIKO_USDT | orderbook_ask_bids | range=2 | — | — | 0 | 0 | 2 | 0 | 0 | 0 |
| spot | Binance Alpha | TAIKO_USDT | orderbook_ask_bids | range=5 | — | — | 0 | 0 | 2 | 0 | 0 | 0 |
| spot | Binance Alpha | TAIKO_USDT | orderbook_ask_bids | range=10 | — | — | 0 | 0 | 2 | 0 | 0 | 0 |
| spot | Binance Alpha | TAIKO_USDT | price_ohlc | — | 2026-12-14T00:03:00Z | 2026-12-14T01:29:00Z | 87 | 87 | 1 | 0 | 0 | 0 |
| spot | Binance Alpha | TAIKO_USDT | taker_buy_sell_usd | — | 2026-12-14T00:03:00Z | 2026-12-14T01:29:00Z | 67 | 67 | 1 | 0 | 0 | 0 |
| spot | Bitget | TAIKOUSDT | large_limit_order_history | state=2 | — | — | 0 | 0 | 1 | 0 | 0 | 0 |
| spot | Bitget | TAIKOUSDT | large_limit_order_history | state=3 | — | — | 0 | 0 | 1 | 0 | 0 | 0 |
| spot | Bitget | TAIKOUSDT | orderbook_ask_bids | range=1 | 2026-12-12T23:30:00Z | 2026-12-14T01:29:00Z | 1560 | 1560 | 0 | 0 | 0 | 0 |
| spot | Bitget | TAIKOUSDT | orderbook_ask_bids | range=2 | 2026-12-12T23:30:00Z | 2026-12-14T01:29:00Z | 1560 | 1560 | 0 | 0 | 0 | 0 |
| spot | Bitget | TAIKOUSDT | orderbook_ask_bids | range=5 | 2026-12-12T23:30:00Z | 2026-12-14T01:29:00Z | 1560 | 1560 | 0 | 0 | 0 | 0 |
| spot | Bitget | TAIKOUSDT | orderbook_ask_bids | range=10 | 2026-12-12T23:30:00Z | 2026-12-14T01:29:00Z | 1560 | 1560 | 0 | 0 | 0 | 0 |
| spot | Bitget | TAIKOUSDT | price_ohlc | — | 2026-12-12T23:30:00Z | 2026-12-14T01:29:00Z | 1560 | 1560 | 0 | 0 | 0 | 0 |
| spot | Bitget | TAIKOUSDT | taker_buy_sell_usd | — | 2026-12-12T23:31:00Z | 2026-12-14T01:29:00Z | 1363 | 1363 | 0 | 0 | 0 | 0 |
| spot | Bybit | TAIKOUSDT | large_limit_order_history | state=2 | — | — | 0 | 0 | 1 | 0 | 0 | 0 |
| spot | Bybit | TAIKOUSDT | large_limit_order_history | state=3 | 2026-12-14T00:47:36Z | 2026-12-14T00:47:36Z | 1 | 1 | 0 | 0 | 0 | 0 |
| spot | Bybit | TAIKOUSDT | orderbook_ask_bids | range=1 | 2026-12-12T23:30:00Z | 2026-12-14T01:29:00Z | 1560 | 1560 | 0 | 0 | 0 | 0 |
| spot | Bybit | TAIKOUSDT | orderbook_ask_bids | range=2 | 2026-12-12T23:30:00Z | 2026-12-14T01:29:00Z | 1560 | 1560 | 0 | 0 | 0 | 0 |
| spot | Bybit | TAIKOUSDT | orderbook_ask_bids | range=5 | 2026-12-12T23:30:00Z | 2026-12-14T01:29:00Z | 1560 | 1560 | 0 | 0 | 0 | 0 |
| spot | Bybit | TAIKOUSDT | orderbook_ask_bids | range=10 | 2026-12-12T23:30:00Z | 2026-12-14T01:29:00Z | 1560 | 1560 | 0 | 0 | 0 | 0 |
| spot | Bybit | TAIKOUSDT | price_ohlc | — | 2026-12-12T23:30:00Z | 2026-12-14T01:29:00Z | 1560 | 1560 | 0 | 0 | 0 | 0 |
| spot | Bybit | TAIKOUSDT | taker_buy_sell_usd | — | 2026-12-12T23:30:00Z | 2026-12-14T01:29:00Z | 1421 | 1421 | 0 | 0 | 0 | 0 |
| spot | Gate | TAIKO_USDT | large_limit_order_history | state=2 | — | — | 0 | 0 | 1 | 0 | 0 | 0 |
| spot | Gate | TAIKO_USDT | large_limit_order_history | state=3 | — | — | 0 | 0 | 1 | 0 | 0 | 0 |
| spot | Gate | TAIKO_USDT | orderbook_ask_bids | range=1 | 2026-12-12T23:30:00Z | 2026-12-14T01:29:00Z | 1560 | 1560 | 0 | 0 | 0 | 0 |
| spot | Gate | TAIKO_USDT | orderbook_ask_bids | range=2 | 2026-12-12T23:30:00Z | 2026-12-14T01:29:00Z | 1560 | 1560 | 0 | 0 | 0 | 0 |
| spot | Gate | TAIKO_USDT | orderbook_ask_bids | range=5 | 2026-12-12T23:30:00Z | 2026-12-14T01:29:00Z | 1560 | 1560 | 0 | 0 | 0 | 0 |
| spot | Gate | TAIKO_USDT | orderbook_ask_bids | range=10 | 2026-12-12T23:30:00Z | 2026-12-14T01:29:00Z | 1560 | 1560 | 0 | 0 | 0 | 0 |
| spot | Gate | TAIKO_USDT | price_ohlc | — | 2026-12-12T23:30:00Z | 2026-12-14T01:29:00Z | 1560 | 1560 | 0 | 0 | 0 | 0 |
| spot | Gate | TAIKO_USDT | taker_buy_sell_usd | — | 2026-12-12T23:45:00Z | 2026-12-14T01:29:00Z | 672 | 672 | 0 | 0 | 0 | 0 |
| spot | Upbit | TAIKO-KRW | large_limit_order_history | state=2 | 2026-12-14T00:05:06Z | 2026-12-14T00:32:55Z | 3 | 3 | 0 | 0 | 0 | 0 |
| spot | Upbit | TAIKO-KRW | large_limit_order_history | state=3 | 2026-12-14T00:06:47Z | 2026-12-14T00:43:58Z | 18 | 18 | 0 | 0 | 0 | 0 |
| spot | Upbit | TAIKO-KRW | orderbook_ask_bids | range=1 | 2026-12-12T23:30:00Z | 2026-12-14T01:29:00Z | 1560 | 1560 | 0 | 0 | 0 | 0 |
| spot | Upbit | TAIKO-KRW | orderbook_ask_bids | range=2 | 2026-12-12T23:30:00Z | 2026-12-14T01:29:00Z | 1560 | 1560 | 0 | 0 | 0 | 0 |
| spot | Upbit | TAIKO-KRW | orderbook_ask_bids | range=5 | 2026-12-12T23:30:00Z | 2026-12-14T01:29:00Z | 1560 | 1560 | 0 | 0 | 0 | 0 |
| spot | Upbit | TAIKO-KRW | orderbook_ask_bids | range=10 | 2026-12-12T23:30:00Z | 2026-12-14T01:29:00Z | 1560 | 1560 | 0 | 0 | 0 | 0 |
| spot | Upbit | TAIKO-KRW | price_ohlc | — | 2026-12-12T23:30:00Z | 2026-12-14T01:29:00Z | 1560 | 1560 | 0 | 0 | 0 | 0 |
| spot | Upbit | TAIKO-KRW | taker_buy_sell_usd | — | 2026-12-12T23:32:00Z | 2026-12-14T01:29:00Z | 819 | 819 | 0 | 0 | 0 | 0 |
| spot | Upbit | TAIKO-USDT | large_limit_order_history | state=2 | — | — | 0 | 0 | 1 | 0 | 0 | 0 |
| spot | Upbit | TAIKO-USDT | large_limit_order_history | state=3 | — | — | 0 | 0 | 1 | 0 | 0 | 0 |
| spot | Upbit | TAIKO-USDT | orderbook_ask_bids | range=1 | — | — | 0 | 0 | 2 | 0 | 0 | 0 |
| spot | Upbit | TAIKO-USDT | orderbook_ask_bids | range=2 | — | — | 0 | 0 | 2 | 0 | 0 | 0 |
| spot | Upbit | TAIKO-USDT | orderbook_ask_bids | range=5 | — | — | 0 | 0 | 2 | 0 | 0 | 0 |
| spot | Upbit | TAIKO-USDT | orderbook_ask_bids | range=10 | — | — | 0 | 0 | 2 | 0 | 0 | 0 |
| spot | Upbit | TAIKO-USDT | price_ohlc | — | — | — | 0 | 0 | 2 | 0 | 0 | 0 |
| spot | Upbit | TAIKO-USDT | taker_buy_sell_usd | — | — | — | 0 | 0 | 2 | 0 | 0 | 0 |
<!-- FIX_EXPORT_TAIKO_END -->

<!-- FIX_EXPORT_MIRANETWORK_START -->
## Owner-requested fix capture — MIRANETWORK

- Event: `2026-12-14T04:30:00Z`; requested half-open UTC window: `[2026-12-13T04:30:00.000Z, 2026-12-14T06:30:00.000Z)`; interval: `1m`.
- CoinGlass symbol: `MIRA` (saved alias for MIRANETWORK); saved supported-pairs source SHA-256 (12): `89aebe64bcc2`.
- Supported instruments queried: futures **10**, spot **6**. Orderbook rows contain bids/asks in both USD and quantity; ranges 1, 2, 5, 10. Large-limit history queried for states 2 and 3.
- Response attempts: **264**; empty successful replies: **59**; terminal API errors: **0**; retries: **0**.
- File: `miranetwork-fix.jsonl.gz`; size **2786611** bytes; SHA-256 (12): `42dfbdf9887d`.


| Market | Exchange | Instrument | Dataset | Range/state | First UTC | Last UTC | Count | Raw rows | Empty replies | API errors | Retries | Duplicates |
| --- | --- | --- | --- | --- | --- | --- | ---: | ---: | ---: | ---: | ---: | ---: |
| futures | Binance | MIRAUSDT | large_limit_order_history | state=2 | — | — | 0 | 0 | 1 | 0 | 0 | 0 |
| futures | Binance | MIRAUSDT | large_limit_order_history | state=3 | — | — | 0 | 0 | 1 | 0 | 0 | 0 |
| futures | Binance | MIRAUSDT | liquidation_usd | — | 2026-12-13T04:30:00Z | 2026-12-14T06:29:00Z | 1560 | 1560 | 0 | 0 | 0 | 0 |
| futures | Binance | MIRAUSDT | open_interest_ohlc_usd | — | 2026-12-13T04:30:00Z | 2026-12-14T06:29:00Z | 1560 | 1560 | 0 | 0 | 0 | 0 |
| futures | Binance | MIRAUSDT | orderbook_ask_bids | range=1 | 2026-12-13T04:30:00Z | 2026-12-14T06:29:00Z | 1560 | 1560 | 0 | 0 | 0 | 0 |
| futures | Binance | MIRAUSDT | orderbook_ask_bids | range=2 | 2026-12-13T04:30:00Z | 2026-12-14T06:29:00Z | 1560 | 1560 | 0 | 0 | 0 | 0 |
| futures | Binance | MIRAUSDT | orderbook_ask_bids | range=5 | 2026-12-13T04:30:00Z | 2026-12-14T06:29:00Z | 1560 | 1560 | 0 | 0 | 0 | 0 |
| futures | Binance | MIRAUSDT | orderbook_ask_bids | range=10 | 2026-12-13T04:30:00Z | 2026-12-14T06:29:00Z | 1560 | 1560 | 0 | 0 | 0 | 0 |
| futures | Binance | MIRAUSDT | price_ohlc | — | 2026-12-13T04:30:00Z | 2026-12-14T06:29:00Z | 1560 | 1560 | 0 | 0 | 0 | 0 |
| futures | Binance | MIRAUSDT | taker_buy_sell_usd | — | 2026-12-13T04:30:00Z | 2026-12-14T06:29:00Z | 1560 | 1560 | 0 | 0 | 0 | 0 |
| futures | Bitget | MIRAUSDT_UMCBL | large_limit_order_history | state=2 | — | — | 0 | 0 | 1 | 0 | 0 | 0 |
| futures | Bitget | MIRAUSDT_UMCBL | large_limit_order_history | state=3 | — | — | 0 | 0 | 1 | 0 | 0 | 0 |
| futures | Bitget | MIRAUSDT_UMCBL | liquidation_usd | — | 2026-12-13T04:30:00Z | 2026-12-14T06:29:00Z | 1560 | 1560 | 0 | 0 | 0 | 0 |
| futures | Bitget | MIRAUSDT_UMCBL | open_interest_ohlc_usd | — | 2026-12-13T04:30:00Z | 2026-12-14T06:29:00Z | 1560 | 1560 | 0 | 0 | 0 | 0 |
| futures | Bitget | MIRAUSDT_UMCBL | orderbook_ask_bids | range=1 | 2026-12-13T04:30:00Z | 2026-12-14T06:29:00Z | 1560 | 1560 | 0 | 0 | 0 | 0 |
| futures | Bitget | MIRAUSDT_UMCBL | orderbook_ask_bids | range=2 | 2026-12-13T04:30:00Z | 2026-12-14T06:29:00Z | 1560 | 1560 | 0 | 0 | 0 | 0 |
| futures | Bitget | MIRAUSDT_UMCBL | orderbook_ask_bids | range=5 | 2026-12-13T04:30:00Z | 2026-12-14T06:29:00Z | 1560 | 1560 | 0 | 0 | 0 | 0 |
| futures | Bitget | MIRAUSDT_UMCBL | orderbook_ask_bids | range=10 | 2026-12-13T04:30:00Z | 2026-12-14T06:29:00Z | 1560 | 1560 | 0 | 0 | 0 | 0 |
| futures | Bitget | MIRAUSDT_UMCBL | price_ohlc | — | 2026-12-13T04:31:00Z | 2026-12-14T06:29:00Z | 1533 | 1533 | 0 | 0 | 0 | 0 |
| futures | Bitget | MIRAUSDT_UMCBL | taker_buy_sell_usd | — | 2026-12-13T04:30:00Z | 2026-12-14T06:29:00Z | 1560 | 1560 | 0 | 0 | 0 | 0 |
| futures | Bitunix | MIRAUSDT | large_limit_order_history | state=2 | — | — | 0 | 0 | 1 | 0 | 0 | 0 |
| futures | Bitunix | MIRAUSDT | large_limit_order_history | state=3 | 2026-12-14T01:56:37Z | 2026-12-14T06:16:52Z | 1000 | 1000 | 0 | 0 | 0 | 0 |
| futures | Bitunix | MIRAUSDT | liquidation_usd | — | 2026-12-13T04:30:00Z | 2026-12-14T06:29:00Z | 1560 | 1560 | 0 | 0 | 0 | 0 |
| futures | Bitunix | MIRAUSDT | open_interest_ohlc_usd | — | 2026-12-13T04:30:00Z | 2026-12-14T06:29:00Z | 1560 | 1560 | 0 | 0 | 0 | 0 |
| futures | Bitunix | MIRAUSDT | orderbook_ask_bids | range=1 | 2026-12-13T04:30:00Z | 2026-12-14T06:29:00Z | 1560 | 1560 | 0 | 0 | 0 | 0 |
| futures | Bitunix | MIRAUSDT | orderbook_ask_bids | range=2 | 2026-12-13T04:30:00Z | 2026-12-14T06:29:00Z | 1560 | 1560 | 0 | 0 | 0 | 0 |
| futures | Bitunix | MIRAUSDT | orderbook_ask_bids | range=5 | 2026-12-13T04:30:00Z | 2026-12-14T06:29:00Z | 1560 | 1560 | 0 | 0 | 0 | 0 |
| futures | Bitunix | MIRAUSDT | orderbook_ask_bids | range=10 | 2026-12-13T04:30:00Z | 2026-12-14T06:29:00Z | 1560 | 1560 | 0 | 0 | 0 | 0 |
| futures | Bitunix | MIRAUSDT | price_ohlc | — | 2026-12-13T04:30:00Z | 2026-12-14T06:29:00Z | 1560 | 1560 | 0 | 0 | 0 | 0 |
| futures | Bitunix | MIRAUSDT | taker_buy_sell_usd | — | 2026-12-13T04:30:00Z | 2026-12-14T06:29:00Z | 1560 | 1560 | 0 | 0 | 0 | 0 |
| futures | Bybit | MIRAUSDT | large_limit_order_history | state=2 | — | — | 0 | 0 | 1 | 0 | 0 | 0 |
| futures | Bybit | MIRAUSDT | large_limit_order_history | state=3 | — | — | 0 | 0 | 1 | 0 | 0 | 0 |
| futures | Bybit | MIRAUSDT | liquidation_usd | — | 2026-12-13T04:30:00Z | 2026-12-14T06:29:00Z | 1560 | 1560 | 0 | 0 | 0 | 0 |
| futures | Bybit | MIRAUSDT | open_interest_ohlc_usd | — | 2026-12-13T04:30:00Z | 2026-12-14T06:29:00Z | 1560 | 1560 | 0 | 0 | 0 | 0 |
| futures | Bybit | MIRAUSDT | orderbook_ask_bids | range=1 | 2026-12-13T04:30:00Z | 2026-12-14T06:29:00Z | 1560 | 1560 | 0 | 0 | 0 | 0 |
| futures | Bybit | MIRAUSDT | orderbook_ask_bids | range=2 | 2026-12-13T04:30:00Z | 2026-12-14T06:29:00Z | 1560 | 1560 | 0 | 0 | 0 | 0 |
| futures | Bybit | MIRAUSDT | orderbook_ask_bids | range=5 | 2026-12-13T04:30:00Z | 2026-12-14T06:29:00Z | 1560 | 1560 | 0 | 0 | 0 | 0 |
| futures | Bybit | MIRAUSDT | orderbook_ask_bids | range=10 | 2026-12-13T04:30:00Z | 2026-12-14T06:29:00Z | 1560 | 1560 | 0 | 0 | 0 | 0 |
| futures | Bybit | MIRAUSDT | price_ohlc | — | 2026-12-13T04:30:00Z | 2026-12-14T06:29:00Z | 1560 | 1560 | 0 | 0 | 0 | 0 |
| futures | Bybit | MIRAUSDT | taker_buy_sell_usd | — | 2026-12-13T04:30:00Z | 2026-12-14T06:29:00Z | 1560 | 1560 | 0 | 0 | 0 | 0 |
| futures | Gate | MIRA_USDT | large_limit_order_history | state=2 | — | — | 0 | 0 | 1 | 0 | 0 | 0 |
| futures | Gate | MIRA_USDT | large_limit_order_history | state=3 | — | — | 0 | 0 | 1 | 0 | 0 | 0 |
| futures | Gate | MIRA_USDT | liquidation_usd | — | 2026-12-13T04:30:00Z | 2026-12-14T06:29:00Z | 1560 | 1560 | 0 | 0 | 0 | 0 |
| futures | Gate | MIRA_USDT | open_interest_ohlc_usd | — | 2026-12-13T04:30:00Z | 2026-12-14T06:29:00Z | 1560 | 1560 | 0 | 0 | 0 | 0 |
| futures | Gate | MIRA_USDT | orderbook_ask_bids | range=1 | 2026-12-13T04:30:00Z | 2026-12-14T06:29:00Z | 1560 | 1560 | 0 | 0 | 0 | 0 |
| futures | Gate | MIRA_USDT | orderbook_ask_bids | range=2 | 2026-12-13T04:30:00Z | 2026-12-14T06:29:00Z | 1560 | 1560 | 0 | 0 | 0 | 0 |
| futures | Gate | MIRA_USDT | orderbook_ask_bids | range=5 | 2026-12-13T04:30:00Z | 2026-12-14T06:29:00Z | 1560 | 1560 | 0 | 0 | 0 | 0 |
| futures | Gate | MIRA_USDT | orderbook_ask_bids | range=10 | 2026-12-13T04:30:00Z | 2026-12-14T06:29:00Z | 1560 | 1560 | 0 | 0 | 0 | 0 |
| futures | Gate | MIRA_USDT | price_ohlc | — | 2026-12-13T04:42:00Z | 2026-12-14T06:29:00Z | 1479 | 1479 | 0 | 0 | 0 | 0 |
| futures | Gate | MIRA_USDT | taker_buy_sell_usd | — | 2026-12-13T04:30:00Z | 2026-12-14T06:29:00Z | 1560 | 1560 | 0 | 0 | 0 | 0 |
| futures | Hotcoin | MIRAUSDT | large_limit_order_history | state=2 | — | — | 0 | 0 | 1 | 0 | 0 | 0 |
| futures | Hotcoin | MIRAUSDT | large_limit_order_history | state=3 | — | — | 0 | 0 | 1 | 0 | 0 | 0 |
| futures | Hotcoin | MIRAUSDT | liquidation_usd | — | — | — | 0 | 0 | 2 | 0 | 0 | 0 |
| futures | Hotcoin | MIRAUSDT | open_interest_ohlc_usd | — | — | — | 0 | 0 | 2 | 0 | 0 | 0 |
| futures | Hotcoin | MIRAUSDT | orderbook_ask_bids | range=1 | — | — | 0 | 0 | 2 | 0 | 0 | 0 |
| futures | Hotcoin | MIRAUSDT | orderbook_ask_bids | range=2 | — | — | 0 | 0 | 2 | 0 | 0 | 0 |
| futures | Hotcoin | MIRAUSDT | orderbook_ask_bids | range=5 | — | — | 0 | 0 | 2 | 0 | 0 | 0 |
| futures | Hotcoin | MIRAUSDT | orderbook_ask_bids | range=10 | — | — | 0 | 0 | 2 | 0 | 0 | 0 |
| futures | Hotcoin | MIRAUSDT | price_ohlc | — | — | — | 0 | 0 | 2 | 0 | 0 | 0 |
| futures | Hotcoin | MIRAUSDT | taker_buy_sell_usd | — | — | — | 0 | 0 | 2 | 0 | 0 | 0 |
| futures | KuCoin | MIRAUSDTM | large_limit_order_history | state=2 | — | — | 0 | 0 | 1 | 0 | 0 | 0 |
| futures | KuCoin | MIRAUSDTM | large_limit_order_history | state=3 | — | — | 0 | 0 | 1 | 0 | 0 | 0 |
| futures | KuCoin | MIRAUSDTM | liquidation_usd | — | 2026-12-13T04:30:00Z | 2026-12-14T06:29:00Z | 1560 | 1560 | 0 | 0 | 0 | 0 |
| futures | KuCoin | MIRAUSDTM | open_interest_ohlc_usd | — | 2026-12-13T04:30:00Z | 2026-12-14T06:29:00Z | 1560 | 1560 | 0 | 0 | 0 | 0 |
| futures | KuCoin | MIRAUSDTM | orderbook_ask_bids | range=1 | 2026-12-13T04:30:00Z | 2026-12-14T06:29:00Z | 1560 | 1560 | 0 | 0 | 0 | 0 |
| futures | KuCoin | MIRAUSDTM | orderbook_ask_bids | range=2 | 2026-12-13T04:30:00Z | 2026-12-14T06:29:00Z | 1560 | 1560 | 0 | 0 | 0 | 0 |
| futures | KuCoin | MIRAUSDTM | orderbook_ask_bids | range=5 | 2026-12-13T04:30:00Z | 2026-12-14T06:29:00Z | 1560 | 1560 | 0 | 0 | 0 | 0 |
| futures | KuCoin | MIRAUSDTM | orderbook_ask_bids | range=10 | 2026-12-13T04:30:00Z | 2026-12-14T06:29:00Z | 1560 | 1560 | 0 | 0 | 0 | 0 |
| futures | KuCoin | MIRAUSDTM | price_ohlc | — | 2026-12-13T04:30:00Z | 2026-12-14T06:29:00Z | 1560 | 1560 | 0 | 0 | 0 | 0 |
| futures | KuCoin | MIRAUSDTM | taker_buy_sell_usd | — | 2026-12-13T04:30:00Z | 2026-12-14T06:29:00Z | 1560 | 1560 | 0 | 0 | 0 | 0 |
| futures | LBank | MIRAUSDT | large_limit_order_history | state=2 | — | — | 0 | 0 | 1 | 0 | 0 | 0 |
| futures | LBank | MIRAUSDT | large_limit_order_history | state=3 | 2026-12-13T05:44:42Z | 2026-12-14T05:50:05Z | 22 | 22 | 0 | 0 | 0 | 0 |
| futures | LBank | MIRAUSDT | liquidation_usd | — | 2026-12-13T04:30:00Z | 2026-12-14T06:29:00Z | 1560 | 1560 | 0 | 0 | 0 | 0 |
| futures | LBank | MIRAUSDT | open_interest_ohlc_usd | — | — | — | 0 | 0 | 2 | 0 | 0 | 0 |
| futures | LBank | MIRAUSDT | orderbook_ask_bids | range=1 | 2026-12-13T04:30:00Z | 2026-12-14T06:29:00Z | 1560 | 1560 | 0 | 0 | 0 | 0 |
| futures | LBank | MIRAUSDT | orderbook_ask_bids | range=2 | 2026-12-13T04:30:00Z | 2026-12-14T06:29:00Z | 1560 | 1560 | 0 | 0 | 0 | 0 |
| futures | LBank | MIRAUSDT | orderbook_ask_bids | range=5 | 2026-12-13T04:30:00Z | 2026-12-14T06:29:00Z | 1560 | 1560 | 0 | 0 | 0 | 0 |
| futures | LBank | MIRAUSDT | orderbook_ask_bids | range=10 | 2026-12-13T04:30:00Z | 2026-12-14T06:29:00Z | 1560 | 1560 | 0 | 0 | 0 | 0 |
| futures | LBank | MIRAUSDT | price_ohlc | — | — | — | 0 | 0 | 2 | 0 | 0 | 0 |
| futures | LBank | MIRAUSDT | taker_buy_sell_usd | — | 2026-12-13T04:30:00Z | 2026-12-14T06:29:00Z | 1560 | 1560 | 0 | 0 | 0 | 0 |
| futures | MEXC | MIRA_USDT | large_limit_order_history | state=2 | — | — | 0 | 0 | 1 | 0 | 0 | 0 |
| futures | MEXC | MIRA_USDT | large_limit_order_history | state=3 | — | — | 0 | 0 | 1 | 0 | 0 | 0 |
| futures | MEXC | MIRA_USDT | liquidation_usd | — | 2026-12-13T04:30:00Z | 2026-12-14T06:29:00Z | 1560 | 1560 | 0 | 0 | 0 | 0 |
| futures | MEXC | MIRA_USDT | open_interest_ohlc_usd | — | 2026-12-13T04:30:00Z | 2026-12-14T06:29:00Z | 1560 | 1560 | 0 | 0 | 0 | 0 |
| futures | MEXC | MIRA_USDT | orderbook_ask_bids | range=1 | 2026-12-13T04:30:00Z | 2026-12-14T06:29:00Z | 1560 | 1560 | 0 | 0 | 0 | 0 |
| futures | MEXC | MIRA_USDT | orderbook_ask_bids | range=2 | 2026-12-13T04:30:00Z | 2026-12-14T06:29:00Z | 1560 | 1560 | 0 | 0 | 0 | 0 |
| futures | MEXC | MIRA_USDT | orderbook_ask_bids | range=5 | 2026-12-13T04:30:00Z | 2026-12-14T06:29:00Z | 1560 | 1560 | 0 | 0 | 0 | 0 |
| futures | MEXC | MIRA_USDT | orderbook_ask_bids | range=10 | 2026-12-13T04:30:00Z | 2026-12-14T06:29:00Z | 1560 | 1560 | 0 | 0 | 0 | 0 |
| futures | MEXC | MIRA_USDT | price_ohlc | — | 2026-12-13T04:30:00Z | 2026-12-14T06:29:00Z | 1560 | 1560 | 0 | 0 | 0 | 0 |
| futures | MEXC | MIRA_USDT | taker_buy_sell_usd | — | 2026-12-13T04:30:00Z | 2026-12-14T06:29:00Z | 1560 | 1560 | 0 | 0 | 0 | 0 |
| futures | WhiteBIT | MIRA_PERP | large_limit_order_history | state=2 | — | — | 0 | 0 | 1 | 0 | 0 | 0 |
| futures | WhiteBIT | MIRA_PERP | large_limit_order_history | state=3 | — | — | 0 | 0 | 1 | 0 | 0 | 0 |
| futures | WhiteBIT | MIRA_PERP | liquidation_usd | — | 2026-12-13T04:30:00Z | 2026-12-14T06:29:00Z | 1560 | 1560 | 0 | 0 | 0 | 0 |
| futures | WhiteBIT | MIRA_PERP | open_interest_ohlc_usd | — | 2026-12-13T04:30:00Z | 2026-12-14T06:29:00Z | 1560 | 1560 | 0 | 0 | 0 | 0 |
| futures | WhiteBIT | MIRA_PERP | orderbook_ask_bids | range=1 | 2026-12-13T04:30:00Z | 2026-12-14T06:29:00Z | 1560 | 1560 | 0 | 0 | 0 | 0 |
| futures | WhiteBIT | MIRA_PERP | orderbook_ask_bids | range=2 | 2026-12-13T04:30:00Z | 2026-12-14T06:29:00Z | 1560 | 1560 | 0 | 0 | 0 | 0 |
| futures | WhiteBIT | MIRA_PERP | orderbook_ask_bids | range=5 | 2026-12-13T04:30:00Z | 2026-12-14T06:29:00Z | 1560 | 1560 | 0 | 0 | 0 | 0 |
| futures | WhiteBIT | MIRA_PERP | orderbook_ask_bids | range=10 | 2026-12-13T04:30:00Z | 2026-12-14T06:29:00Z | 1560 | 1560 | 0 | 0 | 0 | 0 |
| futures | WhiteBIT | MIRA_PERP | price_ohlc | — | 2026-12-13T04:30:00Z | 2026-12-14T06:29:00Z | 1560 | 1560 | 0 | 0 | 0 | 0 |
| futures | WhiteBIT | MIRA_PERP | taker_buy_sell_usd | — | 2026-12-13T04:30:00Z | 2026-12-14T06:29:00Z | 1560 | 1560 | 0 | 0 | 0 | 0 |
| spot | Binance | MIRAUSDT | large_limit_order_history | state=2 | — | — | 0 | 0 | 1 | 0 | 0 | 0 |
| spot | Binance | MIRAUSDT | large_limit_order_history | state=3 | — | — | 0 | 0 | 1 | 0 | 0 | 0 |
| spot | Binance | MIRAUSDT | orderbook_ask_bids | range=1 | 2026-12-13T04:30:00Z | 2026-12-14T06:29:00Z | 1560 | 1560 | 0 | 0 | 0 | 0 |
| spot | Binance | MIRAUSDT | orderbook_ask_bids | range=2 | 2026-12-13T04:30:00Z | 2026-12-14T06:29:00Z | 1560 | 1560 | 0 | 0 | 0 | 0 |
| spot | Binance | MIRAUSDT | orderbook_ask_bids | range=5 | 2026-12-13T04:30:00Z | 2026-12-14T06:29:00Z | 1560 | 1560 | 0 | 0 | 0 | 0 |
| spot | Binance | MIRAUSDT | orderbook_ask_bids | range=10 | 2026-12-13T04:30:00Z | 2026-12-14T06:29:00Z | 1560 | 1560 | 0 | 0 | 0 | 0 |
| spot | Binance | MIRAUSDT | price_ohlc | — | 2026-12-13T04:30:00Z | 2026-12-14T06:29:00Z | 1560 | 1560 | 0 | 0 | 0 | 0 |
| spot | Binance | MIRAUSDT | taker_buy_sell_usd | — | 2026-12-13T04:30:00Z | 2026-12-14T06:29:00Z | 794 | 794 | 0 | 0 | 0 | 0 |
| spot | Bitget | MIRAUSDT | large_limit_order_history | state=2 | — | — | 0 | 0 | 1 | 0 | 0 | 0 |
| spot | Bitget | MIRAUSDT | large_limit_order_history | state=3 | 2026-12-14T06:06:55Z | 2026-12-14T06:06:55Z | 1 | 1 | 0 | 0 | 0 | 0 |
| spot | Bitget | MIRAUSDT | orderbook_ask_bids | range=1 | 2026-12-13T04:30:00Z | 2026-12-14T06:29:00Z | 1560 | 1560 | 0 | 0 | 0 | 0 |
| spot | Bitget | MIRAUSDT | orderbook_ask_bids | range=2 | 2026-12-13T04:30:00Z | 2026-12-14T06:29:00Z | 1560 | 1560 | 0 | 0 | 0 | 0 |
| spot | Bitget | MIRAUSDT | orderbook_ask_bids | range=5 | 2026-12-13T04:30:00Z | 2026-12-14T06:29:00Z | 1560 | 1560 | 0 | 0 | 0 | 0 |
| spot | Bitget | MIRAUSDT | orderbook_ask_bids | range=10 | 2026-12-13T04:30:00Z | 2026-12-14T06:29:00Z | 1560 | 1560 | 0 | 0 | 0 | 0 |
| spot | Bitget | MIRAUSDT | price_ohlc | — | 2026-12-13T04:30:00Z | 2026-12-14T06:29:00Z | 1560 | 1560 | 0 | 0 | 0 | 0 |
| spot | Bitget | MIRAUSDT | taker_buy_sell_usd | — | 2026-12-13T04:30:00Z | 2026-12-14T06:29:00Z | 352 | 352 | 0 | 0 | 0 | 0 |
| spot | Gate | MIRA_USDT | large_limit_order_history | state=2 | — | — | 0 | 0 | 1 | 0 | 0 | 0 |
| spot | Gate | MIRA_USDT | large_limit_order_history | state=3 | — | — | 0 | 0 | 1 | 0 | 0 | 0 |
| spot | Gate | MIRA_USDT | orderbook_ask_bids | range=1 | 2026-12-13T04:30:00Z | 2026-12-14T06:29:00Z | 1560 | 1560 | 0 | 0 | 0 | 0 |
| spot | Gate | MIRA_USDT | orderbook_ask_bids | range=2 | 2026-12-13T04:30:00Z | 2026-12-14T06:29:00Z | 1560 | 1560 | 0 | 0 | 0 | 0 |
| spot | Gate | MIRA_USDT | orderbook_ask_bids | range=5 | 2026-12-13T04:30:00Z | 2026-12-14T06:29:00Z | 1560 | 1560 | 0 | 0 | 0 | 0 |
| spot | Gate | MIRA_USDT | orderbook_ask_bids | range=10 | 2026-12-13T04:30:00Z | 2026-12-14T06:29:00Z | 1560 | 1560 | 0 | 0 | 0 | 0 |
| spot | Gate | MIRA_USDT | price_ohlc | — | 2026-12-13T04:30:00Z | 2026-12-14T06:29:00Z | 1560 | 1560 | 0 | 0 | 0 | 0 |
| spot | Gate | MIRA_USDT | taker_buy_sell_usd | — | 2026-12-13T04:41:00Z | 2026-12-14T06:29:00Z | 121 | 121 | 0 | 0 | 0 | 0 |
| spot | Kraken | MIRA/USD | large_limit_order_history | state=2 | — | — | 0 | 0 | 1 | 0 | 0 | 0 |
| spot | Kraken | MIRA/USD | large_limit_order_history | state=3 | — | — | 0 | 0 | 1 | 0 | 0 | 0 |
| spot | Kraken | MIRA/USD | orderbook_ask_bids | range=1 | 2026-12-13T04:30:00Z | 2026-12-14T06:29:00Z | 1560 | 1560 | 0 | 0 | 0 | 0 |
| spot | Kraken | MIRA/USD | orderbook_ask_bids | range=2 | 2026-12-13T04:30:00Z | 2026-12-14T06:29:00Z | 1560 | 1560 | 0 | 0 | 0 | 0 |
| spot | Kraken | MIRA/USD | orderbook_ask_bids | range=5 | 2026-12-13T04:30:00Z | 2026-12-14T06:29:00Z | 1560 | 1560 | 0 | 0 | 0 | 0 |
| spot | Kraken | MIRA/USD | orderbook_ask_bids | range=10 | 2026-12-13T04:30:00Z | 2026-12-14T06:29:00Z | 1560 | 1560 | 0 | 0 | 0 | 0 |
| spot | Kraken | MIRA/USD | price_ohlc | — | 2026-12-13T04:30:00Z | 2026-12-14T06:29:00Z | 1386 | 1386 | 0 | 0 | 0 | 0 |
| spot | Kraken | MIRA/USD | taker_buy_sell_usd | — | 2026-12-13T04:31:00Z | 2026-12-14T06:28:00Z | 113 | 113 | 0 | 0 | 0 | 0 |
| spot | Upbit | MIRA-KRW | large_limit_order_history | state=2 | 2026-12-14T05:47:10Z | 2026-12-14T05:47:10Z | 1 | 1 | 0 | 0 | 0 | 0 |
| spot | Upbit | MIRA-KRW | large_limit_order_history | state=3 | 2026-12-14T05:46:31Z | 2026-12-14T05:59:33Z | 3 | 3 | 0 | 0 | 0 | 0 |
| spot | Upbit | MIRA-KRW | orderbook_ask_bids | range=1 | 2026-12-13T04:30:00Z | 2026-12-14T06:29:00Z | 1560 | 1560 | 0 | 0 | 0 | 0 |
| spot | Upbit | MIRA-KRW | orderbook_ask_bids | range=2 | 2026-12-13T04:30:00Z | 2026-12-14T06:29:00Z | 1560 | 1560 | 0 | 0 | 0 | 0 |
| spot | Upbit | MIRA-KRW | orderbook_ask_bids | range=5 | 2026-12-13T04:30:00Z | 2026-12-14T06:29:00Z | 1560 | 1560 | 0 | 0 | 0 | 0 |
| spot | Upbit | MIRA-KRW | orderbook_ask_bids | range=10 | 2026-12-13T04:30:00Z | 2026-12-14T06:29:00Z | 1560 | 1560 | 0 | 0 | 0 | 0 |
| spot | Upbit | MIRA-KRW | price_ohlc | — | 2026-12-13T04:30:00Z | 2026-12-14T06:29:00Z | 1560 | 1560 | 0 | 0 | 0 | 0 |
| spot | Upbit | MIRA-KRW | taker_buy_sell_usd | — | 2026-12-13T04:30:00Z | 2026-12-14T06:29:00Z | 654 | 654 | 0 | 0 | 0 | 0 |
| spot | Upbit | MIRA-USDT | large_limit_order_history | state=2 | — | — | 0 | 0 | 1 | 0 | 0 | 0 |
| spot | Upbit | MIRA-USDT | large_limit_order_history | state=3 | — | — | 0 | 0 | 1 | 0 | 0 | 0 |
| spot | Upbit | MIRA-USDT | orderbook_ask_bids | range=1 | — | — | 0 | 0 | 2 | 0 | 0 | 0 |
| spot | Upbit | MIRA-USDT | orderbook_ask_bids | range=2 | — | — | 0 | 0 | 2 | 0 | 0 | 0 |
| spot | Upbit | MIRA-USDT | orderbook_ask_bids | range=5 | — | — | 0 | 0 | 2 | 0 | 0 | 0 |
| spot | Upbit | MIRA-USDT | orderbook_ask_bids | range=10 | — | — | 0 | 0 | 2 | 0 | 0 | 0 |
| spot | Upbit | MIRA-USDT | price_ohlc | — | — | — | 0 | 0 | 2 | 0 | 0 | 0 |
| spot | Upbit | MIRA-USDT | taker_buy_sell_usd | — | — | — | 0 | 0 | 2 | 0 | 0 | 0 |
<!-- FIX_EXPORT_MIRANETWORK_END -->

<!-- FIX_EXPORT_FRAX_START -->
## Owner-requested fix capture — FRAX

- Event: `2026-12-15T09:30:00Z`; requested half-open UTC window: `[2026-12-14T09:30:00.000Z, 2026-12-15T11:30:00.000Z)`; interval: `1m`.
- CoinGlass symbol: `FRAX`; saved supported-pairs source SHA-256 (12): `89aebe64bcc2`.
- Supported instruments queried: futures **11**, spot **4**. Orderbook rows contain bids/asks in both USD and quantity; ranges 1, 2, 5, 10. Large-limit history queried for states 2 and 3.
- Response attempts: **278**; empty successful replies: **58**; terminal API errors: **0**; retries: **24**.
- File: `frax-fix.jsonl.gz`; size **2006030** bytes; SHA-256 (12): `bb84258a04b2`.


| Market | Exchange | Instrument | Dataset | Range/state | First UTC | Last UTC | Count | Raw rows | Empty replies | API errors | Retries | Duplicates |
| --- | --- | --- | --- | --- | --- | --- | ---: | ---: | ---: | ---: | ---: | ---: |
| futures | Aster | FRAXUSDT | large_limit_order_history | state=2 | — | — | 0 | 0 | 1 | 0 | 1 | 0 |
| futures | Aster | FRAXUSDT | large_limit_order_history | state=3 | — | — | 0 | 0 | 1 | 0 | 1 | 0 |
| futures | Aster | FRAXUSDT | liquidation_usd | — | 2026-12-14T09:30:00Z | 2026-12-15T11:29:00Z | 1560 | 1560 | 0 | 0 | 0 | 0 |
| futures | Aster | FRAXUSDT | open_interest_ohlc_usd | — | 2026-12-14T09:30:00Z | 2026-12-15T11:29:00Z | 1560 | 1560 | 0 | 0 | 0 | 0 |
| futures | Aster | FRAXUSDT | orderbook_ask_bids | range=1 | 2026-12-14T09:30:00Z | 2026-12-15T11:29:00Z | 1560 | 1560 | 0 | 0 | 0 | 0 |
| futures | Aster | FRAXUSDT | orderbook_ask_bids | range=2 | 2026-12-14T09:30:00Z | 2026-12-15T11:29:00Z | 1560 | 1560 | 0 | 0 | 0 | 0 |
| futures | Aster | FRAXUSDT | orderbook_ask_bids | range=5 | 2026-12-14T09:30:00Z | 2026-12-15T11:29:00Z | 1560 | 1560 | 0 | 0 | 0 | 0 |
| futures | Aster | FRAXUSDT | orderbook_ask_bids | range=10 | 2026-12-14T09:30:00Z | 2026-12-15T11:29:00Z | 1560 | 1560 | 0 | 0 | 0 | 0 |
| futures | Aster | FRAXUSDT | price_ohlc | — | 2026-12-14T09:30:00Z | 2026-12-15T11:29:00Z | 1415 | 1415 | 0 | 0 | 0 | 0 |
| futures | Aster | FRAXUSDT | taker_buy_sell_usd | — | 2026-12-14T09:30:00Z | 2026-12-15T11:29:00Z | 1560 | 1560 | 0 | 0 | 0 | 0 |
| futures | Binance | FRAXUSDT | large_limit_order_history | state=2 | 2026-12-14T22:46:55Z | 2026-12-14T22:46:55Z | 1 | 1 | 0 | 0 | 1 | 0 |
| futures | Binance | FRAXUSDT | large_limit_order_history | state=3 | 2026-12-14T16:45:33Z | 2026-12-15T11:15:40Z | 38 | 38 | 0 | 0 | 1 | 0 |
| futures | Binance | FRAXUSDT | liquidation_usd | — | 2026-12-14T09:30:00Z | 2026-12-15T11:29:00Z | 1560 | 1560 | 0 | 0 | 0 | 0 |
| futures | Binance | FRAXUSDT | open_interest_ohlc_usd | — | 2026-12-14T09:30:00Z | 2026-12-15T11:29:00Z | 1560 | 1560 | 0 | 0 | 0 | 0 |
| futures | Binance | FRAXUSDT | orderbook_ask_bids | range=1 | 2026-12-14T09:30:00Z | 2026-12-15T11:29:00Z | 1560 | 1560 | 0 | 0 | 0 | 0 |
| futures | Binance | FRAXUSDT | orderbook_ask_bids | range=2 | 2026-12-14T09:30:00Z | 2026-12-15T11:29:00Z | 1560 | 1560 | 0 | 0 | 0 | 0 |
| futures | Binance | FRAXUSDT | orderbook_ask_bids | range=5 | 2026-12-14T09:30:00Z | 2026-12-15T11:29:00Z | 1560 | 1560 | 0 | 0 | 0 | 0 |
| futures | Binance | FRAXUSDT | orderbook_ask_bids | range=10 | 2026-12-14T09:30:00Z | 2026-12-15T11:29:00Z | 1560 | 1560 | 0 | 0 | 0 | 0 |
| futures | Binance | FRAXUSDT | price_ohlc | — | 2026-12-14T09:30:00Z | 2026-12-15T11:29:00Z | 1560 | 1560 | 0 | 0 | 0 | 0 |
| futures | Binance | FRAXUSDT | taker_buy_sell_usd | — | 2026-12-14T09:30:00Z | 2026-12-15T11:29:00Z | 1560 | 1560 | 0 | 0 | 0 | 0 |
| futures | BingX | FRAX-USDT | large_limit_order_history | state=2 | — | — | 0 | 0 | 1 | 0 | 1 | 0 |
| futures | BingX | FRAX-USDT | large_limit_order_history | state=3 | 2026-12-10T13:36:03Z | 2026-12-15T11:29:31Z | 1000 | 1000 | 0 | 0 | 0 | 0 |
| futures | BingX | FRAX-USDT | liquidation_usd | — | 2026-12-14T09:30:00Z | 2026-12-15T11:29:00Z | 1560 | 1560 | 0 | 0 | 0 | 0 |
| futures | BingX | FRAX-USDT | open_interest_ohlc_usd | — | 2026-12-14T09:30:00Z | 2026-12-15T11:29:00Z | 1560 | 1560 | 0 | 0 | 0 | 0 |
| futures | BingX | FRAX-USDT | orderbook_ask_bids | range=1 | 2026-12-14T09:30:00Z | 2026-12-15T11:29:00Z | 1560 | 1560 | 0 | 0 | 0 | 0 |
| futures | BingX | FRAX-USDT | orderbook_ask_bids | range=2 | 2026-12-14T09:30:00Z | 2026-12-15T11:29:00Z | 1560 | 1560 | 0 | 0 | 0 | 0 |
| futures | BingX | FRAX-USDT | orderbook_ask_bids | range=5 | 2026-12-14T09:30:00Z | 2026-12-15T11:29:00Z | 1560 | 1560 | 0 | 0 | 0 | 0 |
| futures | BingX | FRAX-USDT | orderbook_ask_bids | range=10 | 2026-12-14T09:30:00Z | 2026-12-15T11:29:00Z | 1560 | 1560 | 0 | 0 | 0 | 0 |
| futures | BingX | FRAX-USDT | price_ohlc | — | 2026-12-14T09:30:00Z | 2026-12-15T11:29:00Z | 1560 | 1560 | 0 | 0 | 0 | 0 |
| futures | BingX | FRAX-USDT | taker_buy_sell_usd | — | 2026-12-14T09:30:00Z | 2026-12-15T11:29:00Z | 1560 | 1560 | 0 | 0 | 0 | 0 |
| futures | Bitget | FRAXUSDT_UMCBL | large_limit_order_history | state=2 | — | — | 0 | 0 | 1 | 0 | 0 | 0 |
| futures | Bitget | FRAXUSDT_UMCBL | large_limit_order_history | state=3 | — | — | 0 | 0 | 1 | 0 | 0 | 0 |
| futures | Bitget | FRAXUSDT_UMCBL | liquidation_usd | — | 2026-12-14T09:30:00Z | 2026-12-15T11:29:00Z | 1560 | 1560 | 0 | 0 | 0 | 0 |
| futures | Bitget | FRAXUSDT_UMCBL | open_interest_ohlc_usd | — | 2026-12-14T09:30:00Z | 2026-12-15T11:29:00Z | 1560 | 1560 | 0 | 0 | 0 | 0 |
| futures | Bitget | FRAXUSDT_UMCBL | orderbook_ask_bids | range=1 | 2026-12-14T09:30:00Z | 2026-12-15T11:29:00Z | 1560 | 1560 | 0 | 0 | 0 | 0 |
| futures | Bitget | FRAXUSDT_UMCBL | orderbook_ask_bids | range=2 | 2026-12-14T09:30:00Z | 2026-12-15T11:29:00Z | 1560 | 1560 | 0 | 0 | 0 | 0 |
| futures | Bitget | FRAXUSDT_UMCBL | orderbook_ask_bids | range=5 | 2026-12-14T09:30:00Z | 2026-12-15T11:29:00Z | 1560 | 1560 | 0 | 0 | 0 | 0 |
| futures | Bitget | FRAXUSDT_UMCBL | orderbook_ask_bids | range=10 | 2026-12-14T09:30:00Z | 2026-12-15T11:29:00Z | 1560 | 1560 | 0 | 0 | 0 | 0 |
| futures | Bitget | FRAXUSDT_UMCBL | price_ohlc | — | 2026-12-14T09:32:00Z | 2026-12-15T11:29:00Z | 1558 | 1558 | 0 | 0 | 0 | 0 |
| futures | Bitget | FRAXUSDT_UMCBL | taker_buy_sell_usd | — | 2026-12-14T09:30:00Z | 2026-12-15T11:29:00Z | 1560 | 1560 | 0 | 0 | 0 | 0 |
| futures | Bitunix | FRAXUSDT | large_limit_order_history | state=2 | — | — | 0 | 0 | 1 | 0 | 0 | 0 |
| futures | Bitunix | FRAXUSDT | large_limit_order_history | state=3 | 2026-12-14T09:32:31Z | 2026-12-15T11:27:53Z | 353 | 353 | 0 | 0 | 0 | 0 |
| futures | Bitunix | FRAXUSDT | liquidation_usd | — | 2026-12-14T09:30:00Z | 2026-12-15T11:29:00Z | 1560 | 1560 | 0 | 0 | 0 | 0 |
| futures | Bitunix | FRAXUSDT | open_interest_ohlc_usd | — | 2026-12-14T09:30:00Z | 2026-12-15T11:29:00Z | 1560 | 1560 | 0 | 0 | 0 | 0 |
| futures | Bitunix | FRAXUSDT | orderbook_ask_bids | range=1 | 2026-12-14T09:30:00Z | 2026-12-15T11:29:00Z | 1560 | 1560 | 0 | 0 | 0 | 0 |
| futures | Bitunix | FRAXUSDT | orderbook_ask_bids | range=2 | 2026-12-14T09:30:00Z | 2026-12-15T11:29:00Z | 1560 | 1560 | 0 | 0 | 0 | 0 |
| futures | Bitunix | FRAXUSDT | orderbook_ask_bids | range=5 | 2026-12-14T09:30:00Z | 2026-12-15T11:29:00Z | 1560 | 1560 | 0 | 0 | 0 | 0 |
| futures | Bitunix | FRAXUSDT | orderbook_ask_bids | range=10 | 2026-12-14T09:30:00Z | 2026-12-15T11:29:00Z | 1560 | 1560 | 0 | 0 | 0 | 0 |
| futures | Bitunix | FRAXUSDT | price_ohlc | — | 2026-12-14T09:30:00Z | 2026-12-15T11:29:00Z | 1560 | 1560 | 0 | 0 | 0 | 0 |
| futures | Bitunix | FRAXUSDT | taker_buy_sell_usd | — | 2026-12-14T09:30:00Z | 2026-12-15T11:29:00Z | 1560 | 1560 | 0 | 0 | 0 | 0 |
| futures | Crypto.com | FRAXUSD-PERP | large_limit_order_history | state=2 | — | — | 0 | 0 | 1 | 0 | 0 | 0 |
| futures | Crypto.com | FRAXUSD-PERP | large_limit_order_history | state=3 | — | — | 0 | 0 | 1 | 0 | 0 | 0 |
| futures | Crypto.com | FRAXUSD-PERP | liquidation_usd | — | 2026-12-14T09:30:00Z | 2026-12-15T11:29:00Z | 1560 | 1560 | 0 | 0 | 0 | 0 |
| futures | Crypto.com | FRAXUSD-PERP | open_interest_ohlc_usd | — | 2026-12-14T09:30:00Z | 2026-12-15T11:29:00Z | 1560 | 1560 | 0 | 0 | 0 | 0 |
| futures | Crypto.com | FRAXUSD-PERP | orderbook_ask_bids | range=1 | — | — | 0 | 0 | 2 | 0 | 0 | 0 |
| futures | Crypto.com | FRAXUSD-PERP | orderbook_ask_bids | range=2 | — | — | 0 | 0 | 2 | 0 | 0 | 0 |
| futures | Crypto.com | FRAXUSD-PERP | orderbook_ask_bids | range=5 | — | — | 0 | 0 | 2 | 0 | 0 | 0 |
| futures | Crypto.com | FRAXUSD-PERP | orderbook_ask_bids | range=10 | — | — | 0 | 0 | 2 | 0 | 0 | 0 |
| futures | Crypto.com | FRAXUSD-PERP | price_ohlc | — | — | — | 0 | 0 | 2 | 0 | 0 | 0 |
| futures | Crypto.com | FRAXUSD-PERP | taker_buy_sell_usd | — | 2026-12-14T09:30:00Z | 2026-12-15T11:29:00Z | 1560 | 1560 | 0 | 0 | 0 | 0 |
| futures | Gate | FRAX_USDT | large_limit_order_history | state=2 | — | — | 0 | 0 | 1 | 0 | 0 | 0 |
| futures | Gate | FRAX_USDT | large_limit_order_history | state=3 | — | — | 0 | 0 | 1 | 0 | 0 | 0 |
| futures | Gate | FRAX_USDT | liquidation_usd | — | 2026-12-14T09:30:00Z | 2026-12-15T11:29:00Z | 1560 | 1560 | 0 | 0 | 0 | 0 |
| futures | Gate | FRAX_USDT | open_interest_ohlc_usd | — | 2026-12-14T09:30:00Z | 2026-12-15T11:29:00Z | 1560 | 1560 | 0 | 0 | 0 | 0 |
| futures | Gate | FRAX_USDT | orderbook_ask_bids | range=1 | 2026-12-14T09:30:00Z | 2026-12-15T11:29:00Z | 1550 | 1550 | 0 | 0 | 0 | 0 |
| futures | Gate | FRAX_USDT | orderbook_ask_bids | range=2 | 2026-12-14T09:30:00Z | 2026-12-15T11:29:00Z | 1550 | 1550 | 0 | 0 | 0 | 0 |
| futures | Gate | FRAX_USDT | orderbook_ask_bids | range=5 | 2026-12-14T09:30:00Z | 2026-12-15T11:29:00Z | 1550 | 1550 | 0 | 0 | 0 | 0 |
| futures | Gate | FRAX_USDT | orderbook_ask_bids | range=10 | 2026-12-14T09:30:00Z | 2026-12-15T11:29:00Z | 1550 | 1550 | 0 | 0 | 0 | 0 |
| futures | Gate | FRAX_USDT | price_ohlc | — | 2026-12-14T09:30:00Z | 2026-12-15T11:29:00Z | 1560 | 1560 | 0 | 0 | 0 | 0 |
| futures | Gate | FRAX_USDT | taker_buy_sell_usd | — | 2026-12-14T09:30:00Z | 2026-12-15T11:29:00Z | 1560 | 1560 | 0 | 0 | 0 | 0 |
| futures | Hotcoin | FRAXUSDT | large_limit_order_history | state=2 | — | — | 0 | 0 | 1 | 0 | 0 | 0 |
| futures | Hotcoin | FRAXUSDT | large_limit_order_history | state=3 | — | — | 0 | 0 | 1 | 0 | 0 | 0 |
| futures | Hotcoin | FRAXUSDT | liquidation_usd | — | — | — | 0 | 0 | 2 | 0 | 0 | 0 |
| futures | Hotcoin | FRAXUSDT | open_interest_ohlc_usd | — | — | — | 0 | 0 | 2 | 0 | 0 | 0 |
| futures | Hotcoin | FRAXUSDT | orderbook_ask_bids | range=1 | — | — | 0 | 0 | 2 | 0 | 0 | 0 |
| futures | Hotcoin | FRAXUSDT | orderbook_ask_bids | range=2 | — | — | 0 | 0 | 2 | 0 | 0 | 0 |
| futures | Hotcoin | FRAXUSDT | orderbook_ask_bids | range=5 | — | — | 0 | 0 | 2 | 0 | 0 | 0 |
| futures | Hotcoin | FRAXUSDT | orderbook_ask_bids | range=10 | — | — | 0 | 0 | 2 | 0 | 0 | 0 |
| futures | Hotcoin | FRAXUSDT | price_ohlc | — | — | — | 0 | 0 | 2 | 0 | 0 | 0 |
| futures | Hotcoin | FRAXUSDT | taker_buy_sell_usd | — | — | — | 0 | 0 | 2 | 0 | 0 | 0 |
| futures | KuCoin | FRAXUSDTM | large_limit_order_history | state=2 | — | — | 0 | 0 | 1 | 0 | 0 | 0 |
| futures | KuCoin | FRAXUSDTM | large_limit_order_history | state=3 | — | — | 0 | 0 | 1 | 0 | 0 | 0 |
| futures | KuCoin | FRAXUSDTM | liquidation_usd | — | 2026-12-14T09:30:00Z | 2026-12-15T11:29:00Z | 1560 | 1560 | 0 | 0 | 0 | 0 |
| futures | KuCoin | FRAXUSDTM | open_interest_ohlc_usd | — | 2026-12-14T09:30:00Z | 2026-12-15T11:29:00Z | 1560 | 1560 | 0 | 0 | 0 | 0 |
| futures | KuCoin | FRAXUSDTM | orderbook_ask_bids | range=1 | 2026-12-14T09:30:00Z | 2026-12-15T11:29:00Z | 1560 | 1560 | 0 | 0 | 0 | 0 |
| futures | KuCoin | FRAXUSDTM | orderbook_ask_bids | range=2 | 2026-12-14T11:44:00Z | 2026-12-15T11:29:00Z | 1426 | 1426 | 0 | 0 | 0 | 0 |
| futures | KuCoin | FRAXUSDTM | orderbook_ask_bids | range=5 | 2026-12-14T11:44:00Z | 2026-12-15T11:29:00Z | 1426 | 1426 | 0 | 0 | 0 | 0 |
| futures | KuCoin | FRAXUSDTM | orderbook_ask_bids | range=10 | 2026-12-14T11:44:00Z | 2026-12-15T11:29:00Z | 1426 | 1426 | 0 | 0 | 0 | 0 |
| futures | KuCoin | FRAXUSDTM | price_ohlc | — | 2026-12-14T10:51:00Z | 2026-12-15T11:29:00Z | 1479 | 1479 | 0 | 0 | 0 | 0 |
| futures | KuCoin | FRAXUSDTM | taker_buy_sell_usd | — | 2026-12-14T09:30:00Z | 2026-12-15T11:29:00Z | 1560 | 1560 | 0 | 0 | 0 | 0 |
| futures | LBank | FRAXUSDT | large_limit_order_history | state=2 | — | — | 0 | 0 | 1 | 0 | 0 | 0 |
| futures | LBank | FRAXUSDT | large_limit_order_history | state=3 | 2026-12-14T00:41:41Z | 2026-12-15T11:29:10Z | 811 | 811 | 0 | 0 | 0 | 0 |
| futures | LBank | FRAXUSDT | liquidation_usd | — | 2026-12-14T09:30:00Z | 2026-12-15T11:29:00Z | 1560 | 1560 | 0 | 0 | 0 | 0 |
| futures | LBank | FRAXUSDT | open_interest_ohlc_usd | — | — | — | 0 | 0 | 2 | 0 | 0 | 0 |
| futures | LBank | FRAXUSDT | orderbook_ask_bids | range=1 | 2026-12-14T09:30:00Z | 2026-12-15T11:29:00Z | 1560 | 1560 | 0 | 0 | 0 | 0 |
| futures | LBank | FRAXUSDT | orderbook_ask_bids | range=2 | 2026-12-14T09:30:00Z | 2026-12-15T11:29:00Z | 1560 | 1560 | 0 | 0 | 0 | 0 |
| futures | LBank | FRAXUSDT | orderbook_ask_bids | range=5 | 2026-12-14T09:30:00Z | 2026-12-15T11:29:00Z | 1560 | 1560 | 0 | 0 | 0 | 0 |
| futures | LBank | FRAXUSDT | orderbook_ask_bids | range=10 | 2026-12-14T09:30:00Z | 2026-12-15T11:29:00Z | 1560 | 1560 | 0 | 0 | 1 | 0 |
| futures | LBank | FRAXUSDT | price_ohlc | — | — | — | 0 | 0 | 2 | 0 | 0 | 0 |
| futures | LBank | FRAXUSDT | taker_buy_sell_usd | — | 2026-12-14T09:30:00Z | 2026-12-15T11:29:00Z | 1560 | 1560 | 0 | 0 | 0 | 0 |
| futures | MEXC | FRAX_USDT | large_limit_order_history | state=2 | — | — | 0 | 0 | 1 | 0 | 0 | 0 |
| futures | MEXC | FRAX_USDT | large_limit_order_history | state=3 | 2026-12-14T22:37:42Z | 2026-12-14T22:37:42Z | 1 | 1 | 0 | 0 | 0 | 0 |
| futures | MEXC | FRAX_USDT | liquidation_usd | — | 2026-12-14T09:30:00Z | 2026-12-15T11:29:00Z | 1560 | 1560 | 0 | 0 | 0 | 0 |
| futures | MEXC | FRAX_USDT | open_interest_ohlc_usd | — | 2026-12-14T09:30:00Z | 2026-12-15T11:29:00Z | 1560 | 1560 | 0 | 0 | 0 | 0 |
| futures | MEXC | FRAX_USDT | orderbook_ask_bids | range=1 | 2026-12-14T09:30:00Z | 2026-12-15T11:29:00Z | 1560 | 1560 | 0 | 0 | 2 | 0 |
| futures | MEXC | FRAX_USDT | orderbook_ask_bids | range=2 | 2026-12-14T09:30:00Z | 2026-12-15T11:29:00Z | 1560 | 1560 | 0 | 0 | 2 | 0 |
| futures | MEXC | FRAX_USDT | orderbook_ask_bids | range=5 | 2026-12-14T09:30:00Z | 2026-12-15T11:29:00Z | 1560 | 1560 | 0 | 0 | 2 | 0 |
| futures | MEXC | FRAX_USDT | orderbook_ask_bids | range=10 | 2026-12-14T09:30:00Z | 2026-12-15T11:29:00Z | 1560 | 1560 | 0 | 0 | 2 | 0 |
| futures | MEXC | FRAX_USDT | price_ohlc | — | 2026-12-14T09:30:00Z | 2026-12-15T11:29:00Z | 1560 | 1560 | 0 | 0 | 0 | 0 |
| futures | MEXC | FRAX_USDT | taker_buy_sell_usd | — | 2026-12-14T09:30:00Z | 2026-12-15T11:29:00Z | 1560 | 1560 | 0 | 0 | 0 | 0 |
| spot | Binance | FRAXUSDT | large_limit_order_history | state=2 | — | — | 0 | 0 | 1 | 0 | 0 | 0 |
| spot | Binance | FRAXUSDT | large_limit_order_history | state=3 | — | — | 0 | 0 | 1 | 0 | 0 | 0 |
| spot | Binance | FRAXUSDT | orderbook_ask_bids | range=1 | 2026-12-14T09:30:00Z | 2026-12-15T11:29:00Z | 1560 | 1560 | 0 | 0 | 2 | 0 |
| spot | Binance | FRAXUSDT | orderbook_ask_bids | range=2 | 2026-12-14T09:30:00Z | 2026-12-15T11:29:00Z | 1560 | 1560 | 0 | 0 | 2 | 0 |
| spot | Binance | FRAXUSDT | orderbook_ask_bids | range=5 | 2026-12-14T09:30:00Z | 2026-12-15T11:29:00Z | 1560 | 1560 | 0 | 0 | 2 | 0 |
| spot | Binance | FRAXUSDT | orderbook_ask_bids | range=10 | 2026-12-14T09:30:00Z | 2026-12-15T11:29:00Z | 1560 | 1560 | 0 | 0 | 1 | 0 |
| spot | Binance | FRAXUSDT | price_ohlc | — | 2026-12-14T09:30:00Z | 2026-12-15T11:29:00Z | 1555 | 1555 | 0 | 0 | 0 | 0 |
| spot | Binance | FRAXUSDT | taker_buy_sell_usd | — | 2026-12-14T09:33:00Z | 2026-12-15T11:29:00Z | 504 | 504 | 0 | 0 | 0 | 0 |
| spot | Bybit | FRAXUSDT | large_limit_order_history | state=2 | — | — | 0 | 0 | 1 | 0 | 0 | 0 |
| spot | Bybit | FRAXUSDT | large_limit_order_history | state=3 | — | — | 0 | 0 | 1 | 0 | 0 | 0 |
| spot | Bybit | FRAXUSDT | orderbook_ask_bids | range=1 | 2026-12-14T09:30:00Z | 2026-12-15T11:29:00Z | 1560 | 1560 | 0 | 0 | 0 | 0 |
| spot | Bybit | FRAXUSDT | orderbook_ask_bids | range=2 | 2026-12-14T09:30:00Z | 2026-12-15T11:29:00Z | 1560 | 1560 | 0 | 0 | 0 | 0 |
| spot | Bybit | FRAXUSDT | orderbook_ask_bids | range=5 | 2026-12-14T09:30:00Z | 2026-12-15T11:29:00Z | 1560 | 1560 | 0 | 0 | 0 | 0 |
| spot | Bybit | FRAXUSDT | orderbook_ask_bids | range=10 | 2026-12-14T09:30:00Z | 2026-12-15T11:29:00Z | 1560 | 1560 | 0 | 0 | 0 | 0 |
| spot | Bybit | FRAXUSDT | price_ohlc | — | 2026-12-14T09:41:00Z | 2026-12-15T11:29:00Z | 1514 | 1514 | 0 | 0 | 0 | 0 |
| spot | Bybit | FRAXUSDT | taker_buy_sell_usd | — | 2026-12-14T09:41:00Z | 2026-12-15T11:28:00Z | 108 | 108 | 0 | 0 | 0 | 0 |
| spot | Crypto.com | FRAX_USD | large_limit_order_history | state=2 | — | — | 0 | 0 | 1 | 0 | 0 | 0 |
| spot | Crypto.com | FRAX_USD | large_limit_order_history | state=3 | — | — | 0 | 0 | 1 | 0 | 0 | 0 |
| spot | Crypto.com | FRAX_USD | orderbook_ask_bids | range=1 | 2026-12-14T09:30:00Z | 2026-12-15T11:29:00Z | 1560 | 1560 | 0 | 0 | 0 | 0 |
| spot | Crypto.com | FRAX_USD | orderbook_ask_bids | range=2 | 2026-12-14T09:30:00Z | 2026-12-15T11:29:00Z | 1560 | 1560 | 0 | 0 | 0 | 0 |
| spot | Crypto.com | FRAX_USD | orderbook_ask_bids | range=5 | 2026-12-14T09:30:00Z | 2026-12-15T11:29:00Z | 1560 | 1560 | 0 | 0 | 0 | 0 |
| spot | Crypto.com | FRAX_USD | orderbook_ask_bids | range=10 | 2026-12-14T09:30:00Z | 2026-12-15T11:29:00Z | 1560 | 1560 | 0 | 0 | 0 | 0 |
| spot | Crypto.com | FRAX_USD | price_ohlc | — | — | — | 0 | 0 | 2 | 0 | 0 | 0 |
| spot | Crypto.com | FRAX_USD | taker_buy_sell_usd | — | — | — | 0 | 0 | 2 | 0 | 1 | 0 |
| spot | Gate | FRAX_USDT | large_limit_order_history | state=2 | — | — | 0 | 0 | 1 | 0 | 0 | 0 |
| spot | Gate | FRAX_USDT | large_limit_order_history | state=3 | — | — | 0 | 0 | 1 | 0 | 0 | 0 |
| spot | Gate | FRAX_USDT | orderbook_ask_bids | range=1 | 2026-12-14T09:30:00Z | 2026-12-15T11:29:00Z | 1560 | 1560 | 0 | 0 | 0 | 0 |
| spot | Gate | FRAX_USDT | orderbook_ask_bids | range=2 | 2026-12-14T09:30:00Z | 2026-12-15T11:29:00Z | 1560 | 1560 | 0 | 0 | 0 | 0 |
| spot | Gate | FRAX_USDT | orderbook_ask_bids | range=5 | 2026-12-14T09:30:00Z | 2026-12-15T11:29:00Z | 1560 | 1560 | 0 | 0 | 0 | 0 |
| spot | Gate | FRAX_USDT | orderbook_ask_bids | range=10 | 2026-12-14T09:30:00Z | 2026-12-15T11:29:00Z | 1560 | 1560 | 0 | 0 | 0 | 0 |
| spot | Gate | FRAX_USDT | price_ohlc | — | 2026-12-14T12:51:00Z | 2026-12-15T11:29:00Z | 1335 | 1335 | 0 | 0 | 0 | 0 |
| spot | Gate | FRAX_USDT | taker_buy_sell_usd | — | 2026-12-14T12:51:00Z | 2026-12-15T11:29:00Z | 38 | 38 | 0 | 0 | 2 | 0 |
<!-- FIX_EXPORT_FRAX_END -->

<!-- FIX_EXPORT_NOT_START -->
## Owner-requested fix capture — NOT

- Event: `2026-12-17T02:30:00Z`; requested half-open UTC window: `[2026-12-16T02:30:00.000Z, 2026-12-17T04:30:00.000Z)`; interval: `1m`.
- CoinGlass symbol: `NOT`; saved supported-pairs source SHA-256 (12): `89aebe64bcc2`.
- Supported instruments queried: futures **18**, spot **10**. Orderbook rows contain bids/asks in both USD and quantity; ranges 1, 2, 5, 10. Large-limit history queried for states 2 and 3.
- Response attempts: **467**; empty successful replies: **97**; terminal API errors: **0**; retries: **3**.
- File: `not-fix.jsonl.gz`; size **4346556** bytes; SHA-256 (12): `530340cc5545`.


| Market | Exchange | Instrument | Dataset | Range/state | First UTC | Last UTC | Count | Raw rows | Empty replies | API errors | Retries | Duplicates |
| --- | --- | --- | --- | --- | --- | --- | ---: | ---: | ---: | ---: | ---: | ---: |
| futures | Aster | NOTUSDT | large_limit_order_history | state=2 | — | — | 0 | 0 | 1 | 0 | 0 | 0 |
| futures | Aster | NOTUSDT | large_limit_order_history | state=3 | — | — | 0 | 0 | 1 | 0 | 0 | 0 |
| futures | Aster | NOTUSDT | liquidation_usd | — | 2026-12-16T02:30:00Z | 2026-12-17T04:29:00Z | 1560 | 1560 | 0 | 0 | 0 | 0 |
| futures | Aster | NOTUSDT | open_interest_ohlc_usd | — | 2026-12-16T02:30:00Z | 2026-12-17T04:29:00Z | 1560 | 1560 | 0 | 0 | 0 | 0 |
| futures | Aster | NOTUSDT | orderbook_ask_bids | range=1 | 2026-12-16T02:30:00Z | 2026-12-17T04:29:00Z | 1559 | 1559 | 0 | 0 | 0 | 0 |
| futures | Aster | NOTUSDT | orderbook_ask_bids | range=2 | 2026-12-16T02:30:00Z | 2026-12-17T04:29:00Z | 1559 | 1559 | 0 | 0 | 0 | 0 |
| futures | Aster | NOTUSDT | orderbook_ask_bids | range=5 | 2026-12-16T02:30:00Z | 2026-12-17T04:29:00Z | 1559 | 1559 | 0 | 0 | 0 | 0 |
| futures | Aster | NOTUSDT | orderbook_ask_bids | range=10 | 2026-12-16T02:30:00Z | 2026-12-17T04:29:00Z | 1559 | 1559 | 0 | 0 | 0 | 0 |
| futures | Aster | NOTUSDT | price_ohlc | — | 2026-12-16T04:47:00Z | 2026-12-17T04:29:00Z | 983 | 983 | 0 | 0 | 0 | 0 |
| futures | Aster | NOTUSDT | taker_buy_sell_usd | — | 2026-12-16T02:30:00Z | 2026-12-17T04:29:00Z | 1560 | 1560 | 0 | 0 | 0 | 0 |
| futures | Binance | NOTUSDT | large_limit_order_history | state=2 | 2026-12-17T02:37:44Z | 2026-12-17T04:23:10Z | 4 | 4 | 0 | 0 | 0 | 0 |
| futures | Binance | NOTUSDT | large_limit_order_history | state=3 | 2026-12-16T02:43:22Z | 2026-12-17T04:29:11Z | 107 | 107 | 0 | 0 | 0 | 0 |
| futures | Binance | NOTUSDT | liquidation_usd | — | 2026-12-16T02:30:00Z | 2026-12-17T04:29:00Z | 1560 | 1560 | 0 | 0 | 0 | 0 |
| futures | Binance | NOTUSDT | open_interest_ohlc_usd | — | 2026-12-16T02:30:00Z | 2026-12-17T04:29:00Z | 1560 | 1560 | 0 | 0 | 0 | 0 |
| futures | Binance | NOTUSDT | orderbook_ask_bids | range=1 | 2026-12-16T02:30:00Z | 2026-12-17T04:29:00Z | 1560 | 1560 | 0 | 0 | 0 | 0 |
| futures | Binance | NOTUSDT | orderbook_ask_bids | range=2 | 2026-12-16T02:30:00Z | 2026-12-17T04:29:00Z | 1559 | 1559 | 0 | 0 | 0 | 0 |
| futures | Binance | NOTUSDT | orderbook_ask_bids | range=5 | 2026-12-16T02:30:00Z | 2026-12-17T04:29:00Z | 1560 | 1560 | 0 | 0 | 0 | 0 |
| futures | Binance | NOTUSDT | orderbook_ask_bids | range=10 | 2026-12-16T02:30:00Z | 2026-12-17T04:29:00Z | 1560 | 1560 | 0 | 0 | 0 | 0 |
| futures | Binance | NOTUSDT | price_ohlc | — | 2026-12-16T02:30:00Z | 2026-12-17T04:29:00Z | 1560 | 1560 | 0 | 0 | 0 | 0 |
| futures | Binance | NOTUSDT | taker_buy_sell_usd | — | 2026-12-16T02:30:00Z | 2026-12-17T04:29:00Z | 1560 | 1560 | 0 | 0 | 0 | 0 |
| futures | BingX | NOT-USDC | large_limit_order_history | state=2 | — | — | 0 | 0 | 1 | 0 | 0 | 0 |
| futures | BingX | NOT-USDC | large_limit_order_history | state=3 | — | — | 0 | 0 | 1 | 0 | 0 | 0 |
| futures | BingX | NOT-USDC | liquidation_usd | — | 2026-12-16T02:30:00Z | 2026-12-17T04:29:00Z | 1560 | 1560 | 0 | 0 | 0 | 0 |
| futures | BingX | NOT-USDC | open_interest_ohlc_usd | — | 2026-12-16T02:30:00Z | 2026-12-17T04:29:00Z | 1560 | 1560 | 0 | 0 | 0 | 0 |
| futures | BingX | NOT-USDC | orderbook_ask_bids | range=1 | — | — | 0 | 0 | 2 | 0 | 0 | 0 |
| futures | BingX | NOT-USDC | orderbook_ask_bids | range=2 | — | — | 0 | 0 | 2 | 0 | 0 | 0 |
| futures | BingX | NOT-USDC | orderbook_ask_bids | range=5 | — | — | 0 | 0 | 2 | 0 | 0 | 0 |
| futures | BingX | NOT-USDC | orderbook_ask_bids | range=10 | — | — | 0 | 0 | 2 | 0 | 0 | 0 |
| futures | BingX | NOT-USDC | price_ohlc | — | 2026-12-16T02:30:00Z | 2026-12-17T04:29:00Z | 1560 | 1560 | 0 | 0 | 0 | 0 |
| futures | BingX | NOT-USDC | taker_buy_sell_usd | — | 2026-12-16T02:30:00Z | 2026-12-17T04:29:00Z | 1560 | 1560 | 0 | 0 | 0 | 0 |
| futures | BingX | NOT-USDT | large_limit_order_history | state=2 | — | — | 0 | 0 | 1 | 0 | 0 | 0 |
| futures | BingX | NOT-USDT | large_limit_order_history | state=3 | 2026-12-17T02:37:18Z | 2026-12-17T04:29:16Z | 1000 | 1000 | 0 | 0 | 0 | 0 |
| futures | BingX | NOT-USDT | liquidation_usd | — | 2026-12-16T02:30:00Z | 2026-12-17T04:29:00Z | 1560 | 1560 | 0 | 0 | 0 | 0 |
| futures | BingX | NOT-USDT | open_interest_ohlc_usd | — | 2026-12-16T02:30:00Z | 2026-12-17T04:29:00Z | 1560 | 1560 | 0 | 0 | 0 | 0 |
| futures | BingX | NOT-USDT | orderbook_ask_bids | range=1 | 2026-12-16T02:30:00Z | 2026-12-17T04:29:00Z | 1559 | 1559 | 0 | 0 | 0 | 0 |
| futures | BingX | NOT-USDT | orderbook_ask_bids | range=2 | 2026-12-16T02:30:00Z | 2026-12-17T04:29:00Z | 1559 | 1559 | 0 | 0 | 0 | 0 |
| futures | BingX | NOT-USDT | orderbook_ask_bids | range=5 | 2026-12-16T02:30:00Z | 2026-12-17T04:29:00Z | 1559 | 1559 | 0 | 0 | 0 | 0 |
| futures | BingX | NOT-USDT | orderbook_ask_bids | range=10 | 2026-12-16T02:30:00Z | 2026-12-17T04:29:00Z | 1559 | 1559 | 0 | 0 | 0 | 0 |
| futures | BingX | NOT-USDT | price_ohlc | — | 2026-12-16T02:30:00Z | 2026-12-17T04:29:00Z | 1560 | 1560 | 0 | 0 | 0 | 0 |
| futures | BingX | NOT-USDT | taker_buy_sell_usd | — | 2026-12-16T02:30:00Z | 2026-12-17T04:29:00Z | 1560 | 1560 | 0 | 0 | 0 | 0 |
| futures | Bitget | NOTUSDT_UMCBL | large_limit_order_history | state=2 | — | — | 0 | 0 | 1 | 0 | 0 | 0 |
| futures | Bitget | NOTUSDT_UMCBL | large_limit_order_history | state=3 | — | — | 0 | 0 | 1 | 0 | 0 | 0 |
| futures | Bitget | NOTUSDT_UMCBL | liquidation_usd | — | 2026-12-16T02:30:00Z | 2026-12-17T04:29:00Z | 1560 | 1560 | 0 | 0 | 0 | 0 |
| futures | Bitget | NOTUSDT_UMCBL | open_interest_ohlc_usd | — | 2026-12-16T02:30:00Z | 2026-12-17T04:29:00Z | 1560 | 1560 | 0 | 0 | 0 | 0 |
| futures | Bitget | NOTUSDT_UMCBL | orderbook_ask_bids | range=1 | 2026-12-16T02:30:00Z | 2026-12-17T04:29:00Z | 1560 | 1560 | 0 | 0 | 0 | 0 |
| futures | Bitget | NOTUSDT_UMCBL | orderbook_ask_bids | range=2 | 2026-12-16T02:30:00Z | 2026-12-17T04:29:00Z | 1559 | 1559 | 0 | 0 | 0 | 0 |
| futures | Bitget | NOTUSDT_UMCBL | orderbook_ask_bids | range=5 | 2026-12-16T02:30:00Z | 2026-12-17T04:29:00Z | 1559 | 1559 | 0 | 0 | 0 | 0 |
| futures | Bitget | NOTUSDT_UMCBL | orderbook_ask_bids | range=10 | 2026-12-16T02:30:00Z | 2026-12-17T04:29:00Z | 1559 | 1559 | 0 | 0 | 0 | 0 |
| futures | Bitget | NOTUSDT_UMCBL | price_ohlc | — | 2026-12-16T02:30:00Z | 2026-12-17T04:29:00Z | 1560 | 1560 | 0 | 0 | 0 | 0 |
| futures | Bitget | NOTUSDT_UMCBL | taker_buy_sell_usd | — | 2026-12-16T02:30:00Z | 2026-12-17T04:29:00Z | 1560 | 1560 | 0 | 0 | 0 | 0 |
| futures | Bitunix | NOTUSDT | large_limit_order_history | state=2 | — | — | 0 | 0 | 1 | 0 | 0 | 0 |
| futures | Bitunix | NOTUSDT | large_limit_order_history | state=3 | 2026-12-16T02:29:05Z | 2026-12-17T02:26:59Z | 282 | 282 | 0 | 0 | 0 | 0 |
| futures | Bitunix | NOTUSDT | liquidation_usd | — | 2026-12-16T02:30:00Z | 2026-12-17T04:29:00Z | 1560 | 1560 | 0 | 0 | 0 | 0 |
| futures | Bitunix | NOTUSDT | open_interest_ohlc_usd | — | 2026-12-16T02:30:00Z | 2026-12-17T04:29:00Z | 1560 | 1560 | 0 | 0 | 0 | 0 |
| futures | Bitunix | NOTUSDT | orderbook_ask_bids | range=1 | 2026-12-16T02:30:00Z | 2026-12-17T04:29:00Z | 1560 | 1560 | 0 | 0 | 0 | 0 |
| futures | Bitunix | NOTUSDT | orderbook_ask_bids | range=2 | 2026-12-16T02:30:00Z | 2026-12-17T04:29:00Z | 1559 | 1559 | 0 | 0 | 0 | 0 |
| futures | Bitunix | NOTUSDT | orderbook_ask_bids | range=5 | 2026-12-16T02:30:00Z | 2026-12-17T04:29:00Z | 1559 | 1559 | 0 | 0 | 0 | 0 |
| futures | Bitunix | NOTUSDT | orderbook_ask_bids | range=10 | 2026-12-16T02:30:00Z | 2026-12-17T04:29:00Z | 1559 | 1559 | 0 | 0 | 0 | 0 |
| futures | Bitunix | NOTUSDT | price_ohlc | — | 2026-12-16T02:30:00Z | 2026-12-17T04:29:00Z | 1560 | 1560 | 0 | 0 | 0 | 0 |
| futures | Bitunix | NOTUSDT | taker_buy_sell_usd | — | 2026-12-16T02:30:00Z | 2026-12-17T04:29:00Z | 1560 | 1560 | 0 | 0 | 0 | 0 |
| futures | Bybit | NOTPERP | large_limit_order_history | state=2 | — | — | 0 | 0 | 1 | 0 | 0 | 0 |
| futures | Bybit | NOTPERP | large_limit_order_history | state=3 | — | — | 0 | 0 | 1 | 0 | 0 | 0 |
| futures | Bybit | NOTPERP | liquidation_usd | — | 2026-12-16T02:30:00Z | 2026-12-17T04:29:00Z | 1560 | 1560 | 0 | 0 | 0 | 0 |
| futures | Bybit | NOTPERP | open_interest_ohlc_usd | — | 2026-12-16T02:30:00Z | 2026-12-17T04:29:00Z | 1560 | 1560 | 0 | 0 | 0 | 0 |
| futures | Bybit | NOTPERP | orderbook_ask_bids | range=1 | 2026-12-16T02:30:00Z | 2026-12-17T04:29:00Z | 1560 | 1560 | 0 | 0 | 0 | 0 |
| futures | Bybit | NOTPERP | orderbook_ask_bids | range=2 | 2026-12-16T02:30:00Z | 2026-12-17T04:29:00Z | 1559 | 1559 | 0 | 0 | 0 | 0 |
| futures | Bybit | NOTPERP | orderbook_ask_bids | range=5 | 2026-12-16T02:30:00Z | 2026-12-17T04:29:00Z | 1559 | 1559 | 0 | 0 | 0 | 0 |
| futures | Bybit | NOTPERP | orderbook_ask_bids | range=10 | 2026-12-16T02:30:00Z | 2026-12-17T04:29:00Z | 1559 | 1559 | 0 | 0 | 0 | 0 |
| futures | Bybit | NOTPERP | price_ohlc | — | 2026-12-16T03:07:00Z | 2026-12-17T04:29:00Z | 1302 | 1302 | 0 | 0 | 0 | 0 |
| futures | Bybit | NOTPERP | taker_buy_sell_usd | — | 2026-12-16T02:30:00Z | 2026-12-17T04:29:00Z | 1560 | 1560 | 0 | 0 | 0 | 0 |
| futures | Bybit | NOTUSDT | large_limit_order_history | state=2 | 2026-12-17T03:18:28Z | 2026-12-17T03:31:40Z | 2 | 2 | 0 | 0 | 0 | 0 |
| futures | Bybit | NOTUSDT | large_limit_order_history | state=3 | 2026-12-17T02:31:16Z | 2026-12-17T03:28:42Z | 5 | 5 | 0 | 0 | 0 | 0 |
| futures | Bybit | NOTUSDT | liquidation_usd | — | 2026-12-16T02:30:00Z | 2026-12-17T04:29:00Z | 1560 | 1560 | 0 | 0 | 0 | 0 |
| futures | Bybit | NOTUSDT | open_interest_ohlc_usd | — | 2026-12-16T02:30:00Z | 2026-12-17T04:29:00Z | 1560 | 1560 | 0 | 0 | 0 | 0 |
| futures | Bybit | NOTUSDT | orderbook_ask_bids | range=1 | 2026-12-16T02:30:00Z | 2026-12-17T04:29:00Z | 1560 | 1560 | 0 | 0 | 0 | 0 |
| futures | Bybit | NOTUSDT | orderbook_ask_bids | range=2 | 2026-12-16T02:30:00Z | 2026-12-17T04:29:00Z | 1559 | 1559 | 0 | 0 | 0 | 0 |
| futures | Bybit | NOTUSDT | orderbook_ask_bids | range=5 | 2026-12-16T02:30:00Z | 2026-12-17T04:29:00Z | 1560 | 1560 | 0 | 0 | 0 | 0 |
| futures | Bybit | NOTUSDT | orderbook_ask_bids | range=10 | 2026-12-16T02:30:00Z | 2026-12-17T04:29:00Z | 1559 | 1559 | 0 | 0 | 0 | 0 |
| futures | Bybit | NOTUSDT | price_ohlc | — | 2026-12-16T02:30:00Z | 2026-12-17T04:29:00Z | 1560 | 1560 | 0 | 0 | 0 | 0 |
| futures | Bybit | NOTUSDT | taker_buy_sell_usd | — | 2026-12-16T02:30:00Z | 2026-12-17T04:29:00Z | 1560 | 1560 | 0 | 0 | 0 | 0 |
| futures | Crypto.com | NOTUSD-PERP | large_limit_order_history | state=2 | — | — | 0 | 0 | 1 | 0 | 0 | 0 |
| futures | Crypto.com | NOTUSD-PERP | large_limit_order_history | state=3 | — | — | 0 | 0 | 1 | 0 | 0 | 0 |
| futures | Crypto.com | NOTUSD-PERP | liquidation_usd | — | 2026-12-16T02:30:00Z | 2026-12-17T04:29:00Z | 1560 | 1560 | 0 | 0 | 0 | 0 |
| futures | Crypto.com | NOTUSD-PERP | open_interest_ohlc_usd | — | 2026-12-16T02:30:00Z | 2026-12-17T04:29:00Z | 1560 | 1560 | 0 | 0 | 0 | 0 |
| futures | Crypto.com | NOTUSD-PERP | orderbook_ask_bids | range=1 | — | — | 0 | 0 | 2 | 0 | 0 | 0 |
| futures | Crypto.com | NOTUSD-PERP | orderbook_ask_bids | range=2 | — | — | 0 | 0 | 2 | 0 | 0 | 0 |
| futures | Crypto.com | NOTUSD-PERP | orderbook_ask_bids | range=5 | — | — | 0 | 0 | 2 | 0 | 0 | 0 |
| futures | Crypto.com | NOTUSD-PERP | orderbook_ask_bids | range=10 | — | — | 0 | 0 | 2 | 0 | 0 | 0 |
| futures | Crypto.com | NOTUSD-PERP | price_ohlc | — | — | — | 0 | 0 | 2 | 0 | 0 | 0 |
| futures | Crypto.com | NOTUSD-PERP | taker_buy_sell_usd | — | 2026-12-16T02:30:00Z | 2026-12-17T04:29:00Z | 1560 | 1560 | 0 | 0 | 0 | 0 |
| futures | Gate | NOT_USDT | large_limit_order_history | state=2 | 2026-12-17T02:36:17Z | 2026-12-17T02:36:17Z | 1 | 1 | 0 | 0 | 0 | 0 |
| futures | Gate | NOT_USDT | large_limit_order_history | state=3 | — | — | 0 | 0 | 1 | 0 | 0 | 0 |
| futures | Gate | NOT_USDT | liquidation_usd | — | 2026-12-16T02:30:00Z | 2026-12-17T04:29:00Z | 1560 | 1560 | 0 | 0 | 0 | 0 |
| futures | Gate | NOT_USDT | open_interest_ohlc_usd | — | 2026-12-16T02:30:00Z | 2026-12-17T04:29:00Z | 1560 | 1560 | 0 | 0 | 0 | 0 |
| futures | Gate | NOT_USDT | orderbook_ask_bids | range=1 | 2026-12-16T02:30:00Z | 2026-12-17T04:29:00Z | 1560 | 1560 | 0 | 0 | 0 | 0 |
| futures | Gate | NOT_USDT | orderbook_ask_bids | range=2 | 2026-12-16T02:30:00Z | 2026-12-17T04:29:00Z | 1559 | 1559 | 0 | 0 | 0 | 0 |
| futures | Gate | NOT_USDT | orderbook_ask_bids | range=5 | 2026-12-16T02:30:00Z | 2026-12-17T04:29:00Z | 1560 | 1560 | 0 | 0 | 0 | 0 |
| futures | Gate | NOT_USDT | orderbook_ask_bids | range=10 | 2026-12-16T02:30:00Z | 2026-12-17T04:29:00Z | 1559 | 1559 | 0 | 0 | 0 | 0 |
| futures | Gate | NOT_USDT | price_ohlc | — | 2026-12-16T02:30:00Z | 2026-12-17T04:29:00Z | 1560 | 1560 | 0 | 0 | 0 | 0 |
| futures | Gate | NOT_USDT | taker_buy_sell_usd | — | 2026-12-16T02:30:00Z | 2026-12-17T04:29:00Z | 1560 | 1560 | 0 | 0 | 0 | 0 |
| futures | Hotcoin | NOTUSDT | large_limit_order_history | state=2 | — | — | 0 | 0 | 1 | 0 | 0 | 0 |
| futures | Hotcoin | NOTUSDT | large_limit_order_history | state=3 | — | — | 0 | 0 | 1 | 0 | 0 | 0 |
| futures | Hotcoin | NOTUSDT | liquidation_usd | — | 2026-12-16T02:30:00Z | 2026-12-17T04:29:00Z | 1560 | 1560 | 0 | 0 | 0 | 0 |
| futures | Hotcoin | NOTUSDT | open_interest_ohlc_usd | — | 2026-12-16T02:30:00Z | 2026-12-17T04:29:00Z | 1560 | 1560 | 0 | 0 | 0 | 0 |
| futures | Hotcoin | NOTUSDT | orderbook_ask_bids | range=1 | — | — | 0 | 0 | 2 | 0 | 0 | 0 |
| futures | Hotcoin | NOTUSDT | orderbook_ask_bids | range=2 | — | — | 0 | 0 | 2 | 0 | 0 | 0 |
| futures | Hotcoin | NOTUSDT | orderbook_ask_bids | range=5 | — | — | 0 | 0 | 2 | 0 | 0 | 0 |
| futures | Hotcoin | NOTUSDT | orderbook_ask_bids | range=10 | — | — | 0 | 0 | 2 | 0 | 0 | 0 |
| futures | Hotcoin | NOTUSDT | price_ohlc | — | 2026-12-16T02:30:00Z | 2026-12-17T04:29:00Z | 1560 | 1560 | 0 | 0 | 0 | 0 |
| futures | Hotcoin | NOTUSDT | taker_buy_sell_usd | — | 2026-12-16T02:30:00Z | 2026-12-17T04:29:00Z | 1560 | 1560 | 0 | 0 | 0 | 0 |
| futures | Hyperliquid | NOT-USD | large_limit_order_history | state=2 | — | — | 0 | 0 | 1 | 0 | 0 | 0 |
| futures | Hyperliquid | NOT-USD | large_limit_order_history | state=3 | — | — | 0 | 0 | 1 | 0 | 0 | 0 |
| futures | Hyperliquid | NOT-USD | liquidation_usd | — | 2026-12-16T02:30:00Z | 2026-12-17T04:29:00Z | 1560 | 1560 | 0 | 0 | 0 | 0 |
| futures | Hyperliquid | NOT-USD | open_interest_ohlc_usd | — | 2026-12-16T02:30:00Z | 2026-12-17T04:29:00Z | 1560 | 1560 | 0 | 0 | 0 | 0 |
| futures | Hyperliquid | NOT-USD | orderbook_ask_bids | range=1 | 2026-12-16T02:30:00Z | 2026-12-17T04:29:00Z | 1560 | 1560 | 0 | 0 | 0 | 0 |
| futures | Hyperliquid | NOT-USD | orderbook_ask_bids | range=2 | 2026-12-16T02:30:00Z | 2026-12-17T04:29:00Z | 1560 | 1560 | 0 | 0 | 0 | 0 |
| futures | Hyperliquid | NOT-USD | orderbook_ask_bids | range=5 | 2026-12-16T02:30:00Z | 2026-12-17T04:29:00Z | 1560 | 1560 | 0 | 0 | 0 | 0 |
| futures | Hyperliquid | NOT-USD | orderbook_ask_bids | range=10 | 2026-12-16T02:30:00Z | 2026-12-17T04:29:00Z | 1560 | 1560 | 0 | 0 | 0 | 0 |
| futures | Hyperliquid | NOT-USD | price_ohlc | — | 2026-12-16T02:30:00Z | 2026-12-17T04:29:00Z | 1560 | 1560 | 0 | 0 | 0 | 0 |
| futures | Hyperliquid | NOT-USD | taker_buy_sell_usd | — | 2026-12-16T02:30:00Z | 2026-12-17T04:29:00Z | 1560 | 1560 | 0 | 0 | 0 | 0 |
| futures | Kraken | PF_NOTUSD | large_limit_order_history | state=2 | — | — | 0 | 0 | 1 | 0 | 0 | 0 |
| futures | Kraken | PF_NOTUSD | large_limit_order_history | state=3 | — | — | 0 | 0 | 1 | 0 | 0 | 0 |
| futures | Kraken | PF_NOTUSD | liquidation_usd | — | 2026-12-16T02:30:00Z | 2026-12-17T04:29:00Z | 1560 | 1560 | 0 | 0 | 0 | 0 |
| futures | Kraken | PF_NOTUSD | open_interest_ohlc_usd | — | 2026-12-16T02:30:00Z | 2026-12-17T04:29:00Z | 1560 | 1560 | 0 | 0 | 0 | 0 |
| futures | Kraken | PF_NOTUSD | orderbook_ask_bids | range=1 | — | — | 0 | 0 | 2 | 0 | 0 | 0 |
| futures | Kraken | PF_NOTUSD | orderbook_ask_bids | range=2 | — | — | 0 | 0 | 2 | 0 | 0 | 0 |
| futures | Kraken | PF_NOTUSD | orderbook_ask_bids | range=5 | — | — | 0 | 0 | 2 | 0 | 0 | 0 |
| futures | Kraken | PF_NOTUSD | orderbook_ask_bids | range=10 | — | — | 0 | 0 | 2 | 0 | 0 | 0 |
| futures | Kraken | PF_NOTUSD | price_ohlc | — | 2026-12-16T02:40:00Z | 2026-12-17T04:29:00Z | 1359 | 1359 | 0 | 0 | 0 | 0 |
| futures | Kraken | PF_NOTUSD | taker_buy_sell_usd | — | 2026-12-16T02:30:00Z | 2026-12-17T04:29:00Z | 1560 | 1560 | 0 | 0 | 0 | 0 |
| futures | KuCoin | NOTUSDTM | large_limit_order_history | state=2 | — | — | 0 | 0 | 1 | 0 | 0 | 0 |
| futures | KuCoin | NOTUSDTM | large_limit_order_history | state=3 | — | — | 0 | 0 | 1 | 0 | 0 | 0 |
| futures | KuCoin | NOTUSDTM | liquidation_usd | — | 2026-12-16T02:30:00Z | 2026-12-17T04:29:00Z | 1560 | 1560 | 0 | 0 | 0 | 0 |
| futures | KuCoin | NOTUSDTM | open_interest_ohlc_usd | — | 2026-12-16T02:30:00Z | 2026-12-17T04:29:00Z | 1560 | 1560 | 0 | 0 | 0 | 0 |
| futures | KuCoin | NOTUSDTM | orderbook_ask_bids | range=1 | 2026-12-16T02:30:00Z | 2026-12-17T04:29:00Z | 1533 | 1533 | 0 | 0 | 0 | 0 |
| futures | KuCoin | NOTUSDTM | orderbook_ask_bids | range=2 | 2026-12-16T02:30:00Z | 2026-12-17T04:29:00Z | 1533 | 1533 | 0 | 0 | 0 | 0 |
| futures | KuCoin | NOTUSDTM | orderbook_ask_bids | range=5 | 2026-12-16T02:30:00Z | 2026-12-17T04:29:00Z | 1533 | 1533 | 0 | 0 | 0 | 0 |
| futures | KuCoin | NOTUSDTM | orderbook_ask_bids | range=10 | 2026-12-16T02:30:00Z | 2026-12-17T04:29:00Z | 1533 | 1533 | 0 | 0 | 0 | 0 |
| futures | KuCoin | NOTUSDTM | price_ohlc | — | 2026-12-16T02:30:00Z | 2026-12-17T04:29:00Z | 1537 | 1537 | 0 | 0 | 0 | 0 |
| futures | KuCoin | NOTUSDTM | taker_buy_sell_usd | — | 2026-12-16T02:30:00Z | 2026-12-17T04:29:00Z | 1560 | 1560 | 0 | 0 | 0 | 0 |
| futures | LBank | NOTUSDT | large_limit_order_history | state=2 | — | — | 0 | 0 | 1 | 0 | 0 | 0 |
| futures | LBank | NOTUSDT | large_limit_order_history | state=3 | 2026-12-15T12:39:09Z | 2026-12-17T02:40:49Z | 1000 | 1000 | 0 | 0 | 0 | 0 |
| futures | LBank | NOTUSDT | liquidation_usd | — | 2026-12-16T02:30:00Z | 2026-12-17T04:29:00Z | 1560 | 1560 | 0 | 0 | 0 | 0 |
| futures | LBank | NOTUSDT | open_interest_ohlc_usd | — | 2026-12-16T02:30:00Z | 2026-12-17T04:29:00Z | 1560 | 1560 | 0 | 0 | 0 | 0 |
| futures | LBank | NOTUSDT | orderbook_ask_bids | range=1 | 2026-12-16T02:30:00Z | 2026-12-17T04:29:00Z | 1560 | 1560 | 0 | 0 | 0 | 0 |
| futures | LBank | NOTUSDT | orderbook_ask_bids | range=2 | 2026-12-16T02:30:00Z | 2026-12-17T04:29:00Z | 1559 | 1559 | 0 | 0 | 0 | 0 |
| futures | LBank | NOTUSDT | orderbook_ask_bids | range=5 | 2026-12-16T02:30:00Z | 2026-12-17T04:29:00Z | 1560 | 1560 | 0 | 0 | 0 | 0 |
| futures | LBank | NOTUSDT | orderbook_ask_bids | range=10 | 2026-12-16T02:30:00Z | 2026-12-17T04:29:00Z | 1559 | 1559 | 0 | 0 | 0 | 0 |
| futures | LBank | NOTUSDT | price_ohlc | — | 2026-12-16T02:30:00Z | 2026-12-17T04:29:00Z | 1560 | 1560 | 0 | 0 | 0 | 0 |
| futures | LBank | NOTUSDT | taker_buy_sell_usd | — | 2026-12-16T02:30:00Z | 2026-12-17T04:29:00Z | 1560 | 1560 | 0 | 0 | 0 | 0 |
| futures | MEXC | NOT_USDT | large_limit_order_history | state=2 | — | — | 0 | 0 | 1 | 0 | 0 | 0 |
| futures | MEXC | NOT_USDT | large_limit_order_history | state=3 | 2026-12-16T02:34:27Z | 2026-12-17T04:05:32Z | 394 | 394 | 0 | 0 | 0 | 0 |
| futures | MEXC | NOT_USDT | liquidation_usd | — | 2026-12-16T02:30:00Z | 2026-12-17T04:29:00Z | 1560 | 1560 | 0 | 0 | 0 | 0 |
| futures | MEXC | NOT_USDT | open_interest_ohlc_usd | — | 2026-12-16T02:30:00Z | 2026-12-17T04:29:00Z | 1560 | 1560 | 0 | 0 | 0 | 0 |
| futures | MEXC | NOT_USDT | orderbook_ask_bids | range=1 | 2026-12-16T02:30:00Z | 2026-12-17T04:29:00Z | 1560 | 1560 | 0 | 0 | 0 | 0 |
| futures | MEXC | NOT_USDT | orderbook_ask_bids | range=2 | 2026-12-16T02:30:00Z | 2026-12-17T04:29:00Z | 1559 | 1559 | 0 | 0 | 0 | 0 |
| futures | MEXC | NOT_USDT | orderbook_ask_bids | range=5 | 2026-12-16T02:30:00Z | 2026-12-17T04:29:00Z | 1559 | 1559 | 0 | 0 | 0 | 0 |
| futures | MEXC | NOT_USDT | orderbook_ask_bids | range=10 | 2026-12-16T02:30:00Z | 2026-12-17T04:29:00Z | 1559 | 1559 | 0 | 0 | 0 | 0 |
| futures | MEXC | NOT_USDT | price_ohlc | — | 2026-12-16T02:30:00Z | 2026-12-17T04:29:00Z | 1560 | 1560 | 0 | 0 | 0 | 0 |
| futures | MEXC | NOT_USDT | taker_buy_sell_usd | — | 2026-12-16T02:30:00Z | 2026-12-17T04:29:00Z | 1560 | 1560 | 0 | 0 | 0 | 0 |
| futures | OKX | NOT-USDT-SWAP | large_limit_order_history | state=2 | 2026-12-17T02:38:59Z | 2026-12-17T03:58:38Z | 2 | 2 | 0 | 0 | 0 | 0 |
| futures | OKX | NOT-USDT-SWAP | large_limit_order_history | state=3 | 2026-12-17T02:31:14Z | 2026-12-17T03:55:34Z | 2 | 2 | 0 | 0 | 0 | 0 |
| futures | OKX | NOT-USDT-SWAP | liquidation_usd | — | 2026-12-16T02:30:00Z | 2026-12-17T04:29:00Z | 1560 | 1560 | 0 | 0 | 0 | 0 |
| futures | OKX | NOT-USDT-SWAP | open_interest_ohlc_usd | — | 2026-12-16T02:30:00Z | 2026-12-17T04:29:00Z | 1560 | 1560 | 0 | 0 | 0 | 0 |
| futures | OKX | NOT-USDT-SWAP | orderbook_ask_bids | range=1 | 2026-12-16T02:30:00Z | 2026-12-17T04:29:00Z | 1560 | 1560 | 0 | 0 | 0 | 0 |
| futures | OKX | NOT-USDT-SWAP | orderbook_ask_bids | range=2 | 2026-12-16T02:30:00Z | 2026-12-17T04:29:00Z | 1559 | 1559 | 0 | 0 | 0 | 0 |
| futures | OKX | NOT-USDT-SWAP | orderbook_ask_bids | range=5 | 2026-12-16T02:30:00Z | 2026-12-17T04:29:00Z | 1559 | 1559 | 0 | 0 | 0 | 0 |
| futures | OKX | NOT-USDT-SWAP | orderbook_ask_bids | range=10 | 2026-12-16T02:30:00Z | 2026-12-17T04:29:00Z | 1559 | 1559 | 0 | 0 | 0 | 0 |
| futures | OKX | NOT-USDT-SWAP | price_ohlc | — | 2026-12-16T02:30:00Z | 2026-12-17T04:29:00Z | 1560 | 1560 | 0 | 0 | 0 | 0 |
| futures | OKX | NOT-USDT-SWAP | taker_buy_sell_usd | — | 2026-12-16T02:30:00Z | 2026-12-17T04:29:00Z | 1560 | 1560 | 0 | 0 | 0 | 0 |
| futures | WhiteBIT | NOT_PERP | large_limit_order_history | state=2 | — | — | 0 | 0 | 1 | 0 | 0 | 0 |
| futures | WhiteBIT | NOT_PERP | large_limit_order_history | state=3 | 2026-12-17T02:43:18Z | 2026-12-17T02:50:26Z | 4 | 4 | 0 | 0 | 0 | 0 |
| futures | WhiteBIT | NOT_PERP | liquidation_usd | — | 2026-12-16T02:30:00Z | 2026-12-17T04:29:00Z | 1560 | 1560 | 0 | 0 | 0 | 0 |
| futures | WhiteBIT | NOT_PERP | open_interest_ohlc_usd | — | 2026-12-16T02:30:00Z | 2026-12-17T04:29:00Z | 1560 | 1560 | 0 | 0 | 0 | 0 |
| futures | WhiteBIT | NOT_PERP | orderbook_ask_bids | range=1 | 2026-12-16T02:30:00Z | 2026-12-17T04:29:00Z | 1535 | 1535 | 0 | 0 | 0 | 0 |
| futures | WhiteBIT | NOT_PERP | orderbook_ask_bids | range=2 | 2026-12-16T02:30:00Z | 2026-12-17T04:29:00Z | 1535 | 1535 | 0 | 0 | 0 | 0 |
| futures | WhiteBIT | NOT_PERP | orderbook_ask_bids | range=5 | 2026-12-16T02:30:00Z | 2026-12-17T04:29:00Z | 1535 | 1535 | 0 | 0 | 0 | 0 |
| futures | WhiteBIT | NOT_PERP | orderbook_ask_bids | range=10 | 2026-12-16T02:30:00Z | 2026-12-17T04:29:00Z | 1535 | 1535 | 0 | 0 | 0 | 0 |
| futures | WhiteBIT | NOT_PERP | price_ohlc | — | 2026-12-16T02:30:00Z | 2026-12-17T04:29:00Z | 1560 | 1560 | 0 | 0 | 0 | 0 |
| futures | WhiteBIT | NOT_PERP | taker_buy_sell_usd | — | 2026-12-16T02:30:00Z | 2026-12-17T04:29:00Z | 1560 | 1560 | 0 | 0 | 0 | 0 |
| spot | Binance | NOTUSDT | large_limit_order_history | state=2 | 2026-12-17T02:31:27Z | 2026-12-17T03:30:52Z | 14 | 14 | 0 | 0 | 0 | 0 |
| spot | Binance | NOTUSDT | large_limit_order_history | state=3 | 2026-12-17T02:30:12Z | 2026-12-17T04:16:51Z | 35 | 35 | 0 | 0 | 0 | 0 |
| spot | Binance | NOTUSDT | orderbook_ask_bids | range=1 | 2026-12-16T02:30:00Z | 2026-12-17T04:29:00Z | 1560 | 1560 | 0 | 0 | 0 | 0 |
| spot | Binance | NOTUSDT | orderbook_ask_bids | range=2 | 2026-12-16T02:30:00Z | 2026-12-17T04:29:00Z | 1560 | 1560 | 0 | 0 | 0 | 0 |
| spot | Binance | NOTUSDT | orderbook_ask_bids | range=5 | 2026-12-16T02:30:00Z | 2026-12-17T04:29:00Z | 1560 | 1560 | 0 | 0 | 0 | 0 |
| spot | Binance | NOTUSDT | orderbook_ask_bids | range=10 | 2026-12-16T02:30:00Z | 2026-12-17T04:29:00Z | 1560 | 1560 | 0 | 0 | 0 | 0 |
| spot | Binance | NOTUSDT | price_ohlc | — | 2026-12-16T02:30:00Z | 2026-12-17T04:29:00Z | 1560 | 1560 | 0 | 0 | 0 | 0 |
| spot | Binance | NOTUSDT | taker_buy_sell_usd | — | 2026-12-16T02:35:00Z | 2026-12-17T04:29:00Z | 830 | 830 | 0 | 0 | 0 | 0 |
| spot | Bitget | NOTUSDT | large_limit_order_history | state=2 | 2026-12-17T02:30:12Z | 2026-12-17T03:41:09Z | 4 | 4 | 0 | 0 | 0 | 0 |
| spot | Bitget | NOTUSDT | large_limit_order_history | state=3 | — | — | 0 | 0 | 1 | 0 | 0 | 0 |
| spot | Bitget | NOTUSDT | orderbook_ask_bids | range=1 | 2026-12-16T02:30:00Z | 2026-12-17T04:29:00Z | 1560 | 1560 | 0 | 0 | 0 | 0 |
| spot | Bitget | NOTUSDT | orderbook_ask_bids | range=2 | 2026-12-16T02:30:00Z | 2026-12-17T04:29:00Z | 1560 | 1560 | 0 | 0 | 0 | 0 |
| spot | Bitget | NOTUSDT | orderbook_ask_bids | range=5 | 2026-12-16T02:30:00Z | 2026-12-17T04:29:00Z | 1560 | 1560 | 0 | 0 | 0 | 0 |
| spot | Bitget | NOTUSDT | orderbook_ask_bids | range=10 | 2026-12-16T02:30:00Z | 2026-12-17T04:29:00Z | 1560 | 1560 | 0 | 0 | 0 | 0 |
| spot | Bitget | NOTUSDT | price_ohlc | — | 2026-12-16T02:30:00Z | 2026-12-17T04:29:00Z | 1560 | 1560 | 0 | 0 | 0 | 0 |
| spot | Bitget | NOTUSDT | taker_buy_sell_usd | — | 2026-12-16T02:33:00Z | 2026-12-17T04:29:00Z | 379 | 379 | 0 | 0 | 0 | 0 |
| spot | Bybit | NOTUSDT | large_limit_order_history | state=2 | — | — | 0 | 0 | 1 | 0 | 0 | 0 |
| spot | Bybit | NOTUSDT | large_limit_order_history | state=3 | 2026-12-17T02:30:12Z | 2026-12-17T02:54:06Z | 6 | 6 | 0 | 0 | 0 | 0 |
| spot | Bybit | NOTUSDT | orderbook_ask_bids | range=1 | 2026-12-16T02:30:00Z | 2026-12-17T04:29:00Z | 1560 | 1560 | 0 | 0 | 0 | 0 |
| spot | Bybit | NOTUSDT | orderbook_ask_bids | range=2 | 2026-12-16T02:30:00Z | 2026-12-17T04:29:00Z | 1560 | 1560 | 0 | 0 | 0 | 0 |
| spot | Bybit | NOTUSDT | orderbook_ask_bids | range=5 | 2026-12-16T02:30:00Z | 2026-12-17T04:29:00Z | 1560 | 1560 | 0 | 0 | 0 | 0 |
| spot | Bybit | NOTUSDT | orderbook_ask_bids | range=10 | 2026-12-16T02:30:00Z | 2026-12-17T04:29:00Z | 1560 | 1560 | 0 | 0 | 0 | 0 |
| spot | Bybit | NOTUSDT | price_ohlc | — | 2026-12-16T02:30:00Z | 2026-12-17T04:29:00Z | 1560 | 1560 | 0 | 0 | 0 | 0 |
| spot | Bybit | NOTUSDT | taker_buy_sell_usd | — | 2026-12-16T02:30:00Z | 2026-12-17T04:29:00Z | 451 | 451 | 0 | 0 | 0 | 0 |
| spot | Crypto.com | NOT_USD | large_limit_order_history | state=2 | — | — | 0 | 0 | 1 | 0 | 0 | 0 |
| spot | Crypto.com | NOT_USD | large_limit_order_history | state=3 | — | — | 0 | 0 | 1 | 0 | 0 | 0 |
| spot | Crypto.com | NOT_USD | orderbook_ask_bids | range=1 | 2026-12-16T02:30:00Z | 2026-12-17T04:29:00Z | 1560 | 1560 | 0 | 0 | 0 | 0 |
| spot | Crypto.com | NOT_USD | orderbook_ask_bids | range=2 | 2026-12-16T02:30:00Z | 2026-12-17T04:29:00Z | 1560 | 1560 | 0 | 0 | 0 | 0 |
| spot | Crypto.com | NOT_USD | orderbook_ask_bids | range=5 | 2026-12-16T02:30:00Z | 2026-12-17T04:29:00Z | 1560 | 1560 | 0 | 0 | 0 | 0 |
| spot | Crypto.com | NOT_USD | orderbook_ask_bids | range=10 | 2026-12-16T02:30:00Z | 2026-12-17T04:29:00Z | 1560 | 1560 | 0 | 0 | 0 | 0 |
| spot | Crypto.com | NOT_USD | price_ohlc | — | 2026-12-16T04:48:00Z | 2026-12-17T04:29:00Z | 1422 | 1422 | 0 | 0 | 0 | 0 |
| spot | Crypto.com | NOT_USD | taker_buy_sell_usd | — | 2026-12-16T04:48:00Z | 2026-12-17T04:28:00Z | 58 | 58 | 0 | 0 | 0 | 0 |
| spot | Crypto.com | NOT_USDT | large_limit_order_history | state=2 | — | — | 0 | 0 | 1 | 0 | 0 | 0 |
| spot | Crypto.com | NOT_USDT | large_limit_order_history | state=3 | — | — | 0 | 0 | 1 | 0 | 0 | 0 |
| spot | Crypto.com | NOT_USDT | orderbook_ask_bids | range=1 | 2026-12-16T02:30:00Z | 2026-12-17T04:29:00Z | 1560 | 1560 | 0 | 0 | 0 | 0 |
| spot | Crypto.com | NOT_USDT | orderbook_ask_bids | range=2 | 2026-12-16T02:30:00Z | 2026-12-17T04:29:00Z | 1560 | 1560 | 0 | 0 | 0 | 0 |
| spot | Crypto.com | NOT_USDT | orderbook_ask_bids | range=5 | 2026-12-16T02:30:00Z | 2026-12-17T04:29:00Z | 1560 | 1560 | 0 | 0 | 0 | 0 |
| spot | Crypto.com | NOT_USDT | orderbook_ask_bids | range=10 | 2026-12-16T02:30:00Z | 2026-12-17T04:29:00Z | 1560 | 1560 | 0 | 0 | 0 | 0 |
| spot | Crypto.com | NOT_USDT | price_ohlc | — | — | — | 0 | 0 | 2 | 0 | 0 | 0 |
| spot | Crypto.com | NOT_USDT | taker_buy_sell_usd | — | — | — | 0 | 0 | 2 | 0 | 0 | 0 |
| spot | Gate | NOT_USDT | large_limit_order_history | state=2 | 2026-12-17T02:30:12Z | 2026-12-17T02:30:12Z | 1 | 1 | 0 | 0 | 0 | 0 |
| spot | Gate | NOT_USDT | large_limit_order_history | state=3 | — | — | 0 | 0 | 1 | 0 | 3 | 0 |
| spot | Gate | NOT_USDT | orderbook_ask_bids | range=1 | 2026-12-16T02:30:00Z | 2026-12-17T04:29:00Z | 1560 | 1560 | 0 | 0 | 0 | 0 |
| spot | Gate | NOT_USDT | orderbook_ask_bids | range=2 | 2026-12-16T02:30:00Z | 2026-12-17T04:29:00Z | 1560 | 1560 | 0 | 0 | 0 | 0 |
| spot | Gate | NOT_USDT | orderbook_ask_bids | range=5 | 2026-12-16T02:30:00Z | 2026-12-17T04:29:00Z | 1560 | 1560 | 0 | 0 | 0 | 0 |
| spot | Gate | NOT_USDT | orderbook_ask_bids | range=10 | 2026-12-16T02:30:00Z | 2026-12-17T04:29:00Z | 1560 | 1560 | 0 | 0 | 0 | 0 |
| spot | Gate | NOT_USDT | price_ohlc | — | 2026-12-16T02:30:00Z | 2026-12-17T04:29:00Z | 1560 | 1560 | 0 | 0 | 0 | 0 |
| spot | Gate | NOT_USDT | taker_buy_sell_usd | — | 2026-12-16T02:40:00Z | 2026-12-17T04:29:00Z | 227 | 227 | 0 | 0 | 0 | 0 |
| spot | Kraken | NOT/USD | large_limit_order_history | state=2 | 2026-12-17T02:30:12Z | 2026-12-17T02:30:12Z | 1 | 1 | 0 | 0 | 0 | 0 |
| spot | Kraken | NOT/USD | large_limit_order_history | state=3 | 2025-10-10T14:34:05Z | 2026-10-30T19:03:32Z | 7 | 7 | 0 | 0 | 0 | 0 |
| spot | Kraken | NOT/USD | orderbook_ask_bids | range=1 | 2026-12-16T02:30:00Z | 2026-12-17T04:29:00Z | 1560 | 1560 | 0 | 0 | 0 | 0 |
| spot | Kraken | NOT/USD | orderbook_ask_bids | range=2 | 2026-12-16T02:30:00Z | 2026-12-17T04:29:00Z | 1560 | 1560 | 0 | 0 | 0 | 0 |
| spot | Kraken | NOT/USD | orderbook_ask_bids | range=5 | 2026-12-16T02:30:00Z | 2026-12-17T04:29:00Z | 1560 | 1560 | 0 | 0 | 0 | 0 |
| spot | Kraken | NOT/USD | orderbook_ask_bids | range=10 | 2026-12-16T02:30:00Z | 2026-12-17T04:29:00Z | 1560 | 1560 | 0 | 0 | 0 | 0 |
| spot | Kraken | NOT/USD | price_ohlc | — | 2026-12-16T02:30:00Z | 2026-12-17T04:29:00Z | 1560 | 1560 | 0 | 0 | 0 | 0 |
| spot | Kraken | NOT/USD | taker_buy_sell_usd | — | 2026-12-16T02:35:00Z | 2026-12-17T04:29:00Z | 180 | 180 | 0 | 0 | 0 | 0 |
| spot | OKX | NOT-USDT | large_limit_order_history | state=2 | 2026-12-17T02:30:47Z | 2026-12-17T03:09:04Z | 3 | 3 | 0 | 0 | 0 | 0 |
| spot | OKX | NOT-USDT | large_limit_order_history | state=3 | 2026-12-17T02:30:12Z | 2026-12-17T03:35:35Z | 3 | 3 | 0 | 0 | 0 | 0 |
| spot | OKX | NOT-USDT | orderbook_ask_bids | range=1 | 2026-12-16T02:30:00Z | 2026-12-17T04:29:00Z | 1560 | 1560 | 0 | 0 | 0 | 0 |
| spot | OKX | NOT-USDT | orderbook_ask_bids | range=2 | 2026-12-16T02:30:00Z | 2026-12-17T04:29:00Z | 1560 | 1560 | 0 | 0 | 0 | 0 |
| spot | OKX | NOT-USDT | orderbook_ask_bids | range=5 | 2026-12-16T02:30:00Z | 2026-12-17T04:29:00Z | 1560 | 1560 | 0 | 0 | 0 | 0 |
| spot | OKX | NOT-USDT | orderbook_ask_bids | range=10 | 2026-12-16T02:30:00Z | 2026-12-17T04:29:00Z | 1560 | 1560 | 0 | 0 | 0 | 0 |
| spot | OKX | NOT-USDT | price_ohlc | — | 2026-12-16T02:30:00Z | 2026-12-17T04:29:00Z | 1560 | 1560 | 0 | 0 | 0 | 0 |
| spot | OKX | NOT-USDT | taker_buy_sell_usd | — | 2026-12-16T02:30:00Z | 2026-12-17T04:29:00Z | 547 | 547 | 0 | 0 | 0 | 0 |
| spot | Upbit | NOT-KRW | large_limit_order_history | state=2 | — | — | 0 | 0 | 1 | 0 | 0 | 0 |
| spot | Upbit | NOT-KRW | large_limit_order_history | state=3 | — | — | 0 | 0 | 1 | 0 | 0 | 0 |
| spot | Upbit | NOT-KRW | orderbook_ask_bids | range=1 | — | — | 0 | 0 | 2 | 0 | 0 | 0 |
| spot | Upbit | NOT-KRW | orderbook_ask_bids | range=2 | — | — | 0 | 0 | 2 | 0 | 0 | 0 |
| spot | Upbit | NOT-KRW | orderbook_ask_bids | range=5 | — | — | 0 | 0 | 2 | 0 | 0 | 0 |
| spot | Upbit | NOT-KRW | orderbook_ask_bids | range=10 | — | — | 0 | 0 | 2 | 0 | 0 | 0 |
| spot | Upbit | NOT-KRW | price_ohlc | — | — | — | 0 | 0 | 2 | 0 | 0 | 0 |
| spot | Upbit | NOT-KRW | taker_buy_sell_usd | — | — | — | 0 | 0 | 2 | 0 | 0 | 0 |
| spot | Upbit | NOT-USDT | large_limit_order_history | state=2 | — | — | 0 | 0 | 1 | 0 | 0 | 0 |
| spot | Upbit | NOT-USDT | large_limit_order_history | state=3 | — | — | 0 | 0 | 1 | 0 | 0 | 0 |
| spot | Upbit | NOT-USDT | orderbook_ask_bids | range=1 | — | — | 0 | 0 | 2 | 0 | 0 | 0 |
| spot | Upbit | NOT-USDT | orderbook_ask_bids | range=2 | — | — | 0 | 0 | 2 | 0 | 0 | 0 |
| spot | Upbit | NOT-USDT | orderbook_ask_bids | range=5 | — | — | 0 | 0 | 2 | 0 | 0 | 0 |
| spot | Upbit | NOT-USDT | orderbook_ask_bids | range=10 | — | — | 0 | 0 | 2 | 0 | 0 | 0 |
| spot | Upbit | NOT-USDT | price_ohlc | — | — | — | 0 | 0 | 2 | 0 | 0 | 0 |
| spot | Upbit | NOT-USDT | taker_buy_sell_usd | — | — | — | 0 | 0 | 2 | 0 | 0 | 0 |
<!-- FIX_EXPORT_NOT_END -->

## Market cap at requested dates (UTC)

CSV: `market-cap-starts.csv` — 1,246 bytes; SHA-256 (12): `e30e5c3e8767`.

For each date, the BingX reference is the `open` of the 1-minute futures candle beginning at `00:00:00Z`, fetched from the public [BingX swap klines endpoint](https://open-api.bingx.com/openApi/swap/v3/quote/klines). CoinGecko historical data is a snapshot at `00:00:00 UTC` ([endpoint documentation](https://docs.coingecko.com/reference/coins-id-history)); the CSV compares that USD price with the BingX open using `abs(provider price − BingX open) / BingX open × 100`. A match is accepted only at or below 5%.

| Symbol | Date UTC | BingX open USD | Provider price USD | Circulating market cap USD | Result |
| --- | --- | ---: | ---: | ---: | --- |
| NAIWA | 2026-12-12 | 0.002518 | нет данных | нет данных | нет данных — no exact matching listing found on CoinGecko or CoinMarketCap |
| FRAX | 2026-12-15 | 0.1642 | 0.1648827266298622 | 19,072,053.15616333 | CoinGecko `frax-share`, 0.415790% difference |
| CLO | 2026-12-16 | 0.03105 | нет данных | нет данных | нет данных — no eligible CoinGecko/CoinMarketCap match within 5%; the previously rejected candidate was not reused |

## TAKE 1m archive — 2026-12-16 17:00–2026-12-18 09:00 UTC

- Branch: https://github.com/ukdarya-netizen/altbullet-scanner/tree/leaders-1m-24h-1217/reports/leaders-1m-24h-1217
- File: `take.jsonl.gz`; size **3792557 bytes**; SHA-256 (12): `6f9931f6d2d3`.
- Requested interval: [2026-12-16T17:00:00Z, 2026-12-18T09:00:00Z) UTC; interval=1m. Event-focus windows: [2026-12-17T17:00:00Z, 2026-12-17T19:00:00Z) and [2026-12-18T05:00:00Z, 2026-12-18T07:00:00Z).
- Saved supported-pair source: `leaders-1m-1217/reports/leaders-1m-1217/supported_exchange_pairs_raw.jsonl.gz`, SHA-256 (12) `89aebe64bcc2`; TAKE instruments found: **8 futures**, **4 spot**. No new supported-pair lookup was needed.
- CoinGlass limit from the saved response: **300 requests/min**; collector ceiling: **40/min**. Attempts: **320 CoinGlass**, **0 429 responses**; terminal series errors: **0**; successful final responses: **304**; empty: **44**; returned rows: **194056**; unique time points/orders: **194056**.
- Orderbook ranges 1, 2, 5, and 10 preserve both USD and quantity fields. Large-limit order history includes states 2 and 3; capped 1,000-row responses are subdivided and parent raw responses retained.
- Raw request/response records are in the gzip JSONL. CoinGlass API-key header is `[REDACTED]`; no production DB query, schema change, tests, main change, or force push.
- Circulating market cap at 2026-12-17 (sample 2026-12-17T00:00:00Z): CoinGecko ID `overtake`, market cap **$19431285.924683105**, CoinGecko price **$0.04721384929668729**, BingX TAKE-USDT close **$0.04735** at 2026-12-17T00:00:00Z, deviation **0.288%**.

### Per-exchange figures

| Market | Exchange | Instrument | Dataset | Range/state | Attempts | Successful leaves | Rows | Points/orders | First UTC | Last UTC | Empty | Errors | Capped parents |
| --- | --- | --- | --- | --- | ---: | ---: | ---: | ---: | --- | --- | ---: | ---: | ---: |
| futures | Aster | TAKEUSDT | price_ohlc | — | 3 | 3 | 2398 | 2398 | 2026-12-16T17:00:00Z | 2026-12-18T08:59:00Z | 0 | 0 | 0 |
| futures | Aster | TAKEUSDT | open_interest_usd | — | 3 | 3 | 2400 | 2400 | 2026-12-16T17:00:00Z | 2026-12-18T08:59:00Z | 0 | 0 | 0 |
| futures | Aster | TAKEUSDT | liquidations_long_short | — | 3 | 3 | 2400 | 2400 | 2026-12-16T17:00:00Z | 2026-12-18T08:59:00Z | 0 | 0 | 0 |
| futures | Aster | TAKEUSDT | taker_buy_sell | — | 3 | 3 | 2400 | 2400 | 2026-12-16T17:00:00Z | 2026-12-18T08:59:00Z | 0 | 0 | 0 |
| futures | Aster | TAKEUSDT | orderbook_ask_bids | range=1 | 3 | 3 | 2400 | 2400 | 2026-12-16T17:00:00Z | 2026-12-18T08:59:00Z | 0 | 0 | 0 |
| futures | Aster | TAKEUSDT | orderbook_ask_bids | range=2 | 3 | 3 | 2400 | 2400 | 2026-12-16T17:00:00Z | 2026-12-18T08:59:00Z | 0 | 0 | 0 |
| futures | Aster | TAKEUSDT | orderbook_ask_bids | range=5 | 3 | 3 | 2400 | 2400 | 2026-12-16T17:00:00Z | 2026-12-18T08:59:00Z | 0 | 0 | 0 |
| futures | Aster | TAKEUSDT | orderbook_ask_bids | range=10 | 3 | 3 | 2400 | 2400 | 2026-12-16T17:00:00Z | 2026-12-18T08:59:00Z | 0 | 0 | 0 |
| futures | Aster | TAKEUSDT | large_limit_order_history | state=2 | 1 | 1 | 0 | 0 | — | — | 1 | 0 | 0 |
| futures | Aster | TAKEUSDT | large_limit_order_history | state=3 | 1 | 1 | 0 | 0 | — | — | 1 | 0 | 0 |
| futures | Binance | TAKEUSDT | price_ohlc | — | 3 | 3 | 2400 | 2400 | 2026-12-16T17:00:00Z | 2026-12-18T08:59:00Z | 0 | 0 | 0 |
| futures | Binance | TAKEUSDT | open_interest_usd | — | 3 | 3 | 2400 | 2400 | 2026-12-16T17:00:00Z | 2026-12-18T08:59:00Z | 0 | 0 | 0 |
| futures | Binance | TAKEUSDT | liquidations_long_short | — | 3 | 3 | 2400 | 2400 | 2026-12-16T17:00:00Z | 2026-12-18T08:59:00Z | 0 | 0 | 0 |
| futures | Binance | TAKEUSDT | taker_buy_sell | — | 3 | 3 | 2400 | 2400 | 2026-12-16T17:00:00Z | 2026-12-18T08:59:00Z | 0 | 0 | 0 |
| futures | Binance | TAKEUSDT | orderbook_ask_bids | range=1 | 3 | 3 | 2400 | 2400 | 2026-12-16T17:00:00Z | 2026-12-18T08:59:00Z | 0 | 0 | 0 |
| futures | Binance | TAKEUSDT | orderbook_ask_bids | range=2 | 3 | 3 | 2400 | 2400 | 2026-12-16T17:00:00Z | 2026-12-18T08:59:00Z | 0 | 0 | 0 |
| futures | Binance | TAKEUSDT | orderbook_ask_bids | range=5 | 3 | 3 | 2400 | 2400 | 2026-12-16T17:00:00Z | 2026-12-18T08:59:00Z | 0 | 0 | 0 |
| futures | Binance | TAKEUSDT | orderbook_ask_bids | range=10 | 3 | 3 | 2400 | 2400 | 2026-12-16T17:00:00Z | 2026-12-18T08:59:00Z | 0 | 0 | 0 |
| futures | Binance | TAKEUSDT | large_limit_order_history | state=2 | 1 | 1 | 7 | 7 | — | — | 0 | 0 | 0 |
| futures | Binance | TAKEUSDT | large_limit_order_history | state=3 | 1 | 1 | 227 | 227 | — | — | 0 | 0 | 0 |
| futures | BingX | TAKE-USDT | price_ohlc | — | 3 | 3 | 2400 | 2400 | 2026-12-16T17:00:00Z | 2026-12-18T08:59:00Z | 0 | 0 | 0 |
| futures | BingX | TAKE-USDT | open_interest_usd | — | 3 | 3 | 2400 | 2400 | 2026-12-16T17:00:00Z | 2026-12-18T08:59:00Z | 0 | 0 | 0 |
| futures | BingX | TAKE-USDT | liquidations_long_short | — | 3 | 3 | 2400 | 2400 | 2026-12-16T17:00:00Z | 2026-12-18T08:59:00Z | 0 | 0 | 0 |
| futures | BingX | TAKE-USDT | taker_buy_sell | — | 3 | 3 | 2400 | 2400 | 2026-12-16T17:00:00Z | 2026-12-18T08:59:00Z | 0 | 0 | 0 |
| futures | BingX | TAKE-USDT | orderbook_ask_bids | range=1 | 3 | 3 | 2400 | 2400 | 2026-12-16T17:00:00Z | 2026-12-18T08:59:00Z | 0 | 0 | 0 |
| futures | BingX | TAKE-USDT | orderbook_ask_bids | range=2 | 3 | 3 | 2400 | 2400 | 2026-12-16T17:00:00Z | 2026-12-18T08:59:00Z | 0 | 0 | 0 |
| futures | BingX | TAKE-USDT | orderbook_ask_bids | range=5 | 3 | 3 | 2400 | 2400 | 2026-12-16T17:00:00Z | 2026-12-18T08:59:00Z | 0 | 0 | 0 |
| futures | BingX | TAKE-USDT | orderbook_ask_bids | range=10 | 3 | 3 | 2400 | 2400 | 2026-12-16T17:00:00Z | 2026-12-18T08:59:00Z | 0 | 0 | 0 |
| futures | BingX | TAKE-USDT | large_limit_order_history | state=2 | 1 | 1 | 0 | 0 | — | — | 1 | 0 | 0 |
| futures | BingX | TAKE-USDT | large_limit_order_history | state=3 | 3 | 2 | 1385 | 1385 | — | — | 0 | 0 | 1 |
| futures | Bitunix | TAKEUSDT | price_ohlc | — | 3 | 3 | 2400 | 2400 | 2026-12-16T17:00:00Z | 2026-12-18T08:59:00Z | 0 | 0 | 0 |
| futures | Bitunix | TAKEUSDT | open_interest_usd | — | 3 | 3 | 2400 | 2400 | 2026-12-16T17:00:00Z | 2026-12-18T08:59:00Z | 0 | 0 | 0 |
| futures | Bitunix | TAKEUSDT | liquidations_long_short | — | 3 | 3 | 2400 | 2400 | 2026-12-16T17:00:00Z | 2026-12-18T08:59:00Z | 0 | 0 | 0 |
| futures | Bitunix | TAKEUSDT | taker_buy_sell | — | 3 | 3 | 2400 | 2400 | 2026-12-16T17:00:00Z | 2026-12-18T08:59:00Z | 0 | 0 | 0 |
| futures | Bitunix | TAKEUSDT | orderbook_ask_bids | range=1 | 3 | 3 | 2400 | 2400 | 2026-12-16T17:00:00Z | 2026-12-18T08:59:00Z | 0 | 0 | 0 |
| futures | Bitunix | TAKEUSDT | orderbook_ask_bids | range=2 | 3 | 3 | 2400 | 2400 | 2026-12-16T17:00:00Z | 2026-12-18T08:59:00Z | 0 | 0 | 0 |
| futures | Bitunix | TAKEUSDT | orderbook_ask_bids | range=5 | 3 | 3 | 2400 | 2400 | 2026-12-16T17:00:00Z | 2026-12-18T08:59:00Z | 0 | 0 | 0 |
| futures | Bitunix | TAKEUSDT | orderbook_ask_bids | range=10 | 3 | 3 | 2400 | 2400 | 2026-12-16T17:00:00Z | 2026-12-18T08:59:00Z | 0 | 0 | 0 |
| futures | Bitunix | TAKEUSDT | large_limit_order_history | state=2 | 1 | 1 | 0 | 0 | — | — | 1 | 0 | 0 |
| futures | Bitunix | TAKEUSDT | large_limit_order_history | state=3 | 29 | 15 | 6186 | 6186 | — | — | 2 | 0 | 14 |
| futures | Gate | TAKE_USDT | price_ohlc | — | 3 | 3 | 2400 | 2400 | 2026-12-16T17:00:00Z | 2026-12-18T08:59:00Z | 0 | 0 | 0 |
| futures | Gate | TAKE_USDT | open_interest_usd | — | 3 | 3 | 2400 | 2400 | 2026-12-16T17:00:00Z | 2026-12-18T08:59:00Z | 0 | 0 | 0 |
| futures | Gate | TAKE_USDT | liquidations_long_short | — | 3 | 3 | 2400 | 2400 | 2026-12-16T17:00:00Z | 2026-12-18T08:59:00Z | 0 | 0 | 0 |
| futures | Gate | TAKE_USDT | taker_buy_sell | — | 3 | 3 | 2400 | 2400 | 2026-12-16T17:00:00Z | 2026-12-18T08:59:00Z | 0 | 0 | 0 |
| futures | Gate | TAKE_USDT | orderbook_ask_bids | range=1 | 3 | 3 | 2400 | 2400 | 2026-12-16T17:00:00Z | 2026-12-18T08:59:00Z | 0 | 0 | 0 |
| futures | Gate | TAKE_USDT | orderbook_ask_bids | range=2 | 3 | 3 | 2400 | 2400 | 2026-12-16T17:00:00Z | 2026-12-18T08:59:00Z | 0 | 0 | 0 |
| futures | Gate | TAKE_USDT | orderbook_ask_bids | range=5 | 3 | 3 | 2400 | 2400 | 2026-12-16T17:00:00Z | 2026-12-18T08:59:00Z | 0 | 0 | 0 |
| futures | Gate | TAKE_USDT | orderbook_ask_bids | range=10 | 3 | 3 | 2400 | 2400 | 2026-12-16T17:00:00Z | 2026-12-18T08:59:00Z | 0 | 0 | 0 |
| futures | Gate | TAKE_USDT | large_limit_order_history | state=2 | 1 | 1 | 0 | 0 | — | — | 1 | 0 | 0 |
| futures | Gate | TAKE_USDT | large_limit_order_history | state=3 | 1 | 1 | 0 | 0 | — | — | 1 | 0 | 0 |
| futures | KuCoin | TAKEUSDTM | price_ohlc | — | 3 | 3 | 2330 | 2330 | 2026-12-16T18:10:00Z | 2026-12-18T08:59:00Z | 0 | 0 | 0 |
| futures | KuCoin | TAKEUSDTM | open_interest_usd | — | 3 | 3 | 2400 | 2400 | 2026-12-16T17:00:00Z | 2026-12-18T08:59:00Z | 0 | 0 | 0 |
| futures | KuCoin | TAKEUSDTM | liquidations_long_short | — | 3 | 3 | 2400 | 2400 | 2026-12-16T17:00:00Z | 2026-12-18T08:59:00Z | 0 | 0 | 0 |
| futures | KuCoin | TAKEUSDTM | taker_buy_sell | — | 3 | 3 | 2400 | 2400 | 2026-12-16T17:00:00Z | 2026-12-18T08:59:00Z | 0 | 0 | 0 |
| futures | KuCoin | TAKEUSDTM | orderbook_ask_bids | range=1 | 3 | 3 | 2400 | 2400 | 2026-12-16T17:00:00Z | 2026-12-18T08:59:00Z | 0 | 0 | 0 |
| futures | KuCoin | TAKEUSDTM | orderbook_ask_bids | range=2 | 3 | 3 | 2214 | 2214 | 2026-12-16T18:59:00Z | 2026-12-18T08:59:00Z | 0 | 0 | 0 |
| futures | KuCoin | TAKEUSDTM | orderbook_ask_bids | range=5 | 3 | 3 | 2214 | 2214 | 2026-12-16T18:59:00Z | 2026-12-18T08:59:00Z | 0 | 0 | 0 |
| futures | KuCoin | TAKEUSDTM | orderbook_ask_bids | range=10 | 3 | 3 | 2214 | 2214 | 2026-12-16T18:59:00Z | 2026-12-18T08:59:00Z | 0 | 0 | 0 |
| futures | KuCoin | TAKEUSDTM | large_limit_order_history | state=2 | 1 | 1 | 0 | 0 | — | — | 1 | 0 | 0 |
| futures | KuCoin | TAKEUSDTM | large_limit_order_history | state=3 | 1 | 1 | 0 | 0 | — | — | 1 | 0 | 0 |
| futures | LBank | TAKEUSDT | price_ohlc | — | 3 | 3 | 2400 | 2400 | 2026-12-16T17:00:00Z | 2026-12-18T08:59:00Z | 0 | 0 | 0 |
| futures | LBank | TAKEUSDT | open_interest_usd | — | 3 | 3 | 2400 | 2400 | 2026-12-16T17:00:00Z | 2026-12-18T08:59:00Z | 0 | 0 | 0 |
| futures | LBank | TAKEUSDT | liquidations_long_short | — | 3 | 3 | 2400 | 2400 | 2026-12-16T17:00:00Z | 2026-12-18T08:59:00Z | 0 | 0 | 0 |
| futures | LBank | TAKEUSDT | taker_buy_sell | — | 3 | 3 | 2400 | 2400 | 2026-12-16T17:00:00Z | 2026-12-18T08:59:00Z | 0 | 0 | 0 |
| futures | LBank | TAKEUSDT | orderbook_ask_bids | range=1 | 3 | 3 | 2400 | 2400 | 2026-12-16T17:00:00Z | 2026-12-18T08:59:00Z | 0 | 0 | 0 |
| futures | LBank | TAKEUSDT | orderbook_ask_bids | range=2 | 3 | 3 | 2400 | 2400 | 2026-12-16T17:00:00Z | 2026-12-18T08:59:00Z | 0 | 0 | 0 |
| futures | LBank | TAKEUSDT | orderbook_ask_bids | range=5 | 3 | 3 | 2400 | 2400 | 2026-12-16T17:00:00Z | 2026-12-18T08:59:00Z | 0 | 0 | 0 |
| futures | LBank | TAKEUSDT | orderbook_ask_bids | range=10 | 3 | 3 | 2400 | 2400 | 2026-12-16T17:00:00Z | 2026-12-18T08:59:00Z | 0 | 0 | 0 |
| futures | LBank | TAKEUSDT | large_limit_order_history | state=2 | 1 | 1 | 0 | 0 | — | — | 1 | 0 | 0 |
| futures | LBank | TAKEUSDT | large_limit_order_history | state=3 | 3 | 2 | 1139 | 1139 | — | — | 0 | 0 | 1 |
| futures | MEXC | TAKE_USDT | price_ohlc | — | 3 | 3 | 2400 | 2400 | 2026-12-16T17:00:00Z | 2026-12-18T08:59:00Z | 0 | 0 | 0 |
| futures | MEXC | TAKE_USDT | open_interest_usd | — | 3 | 3 | 2400 | 2400 | 2026-12-16T17:00:00Z | 2026-12-18T08:59:00Z | 0 | 0 | 0 |
| futures | MEXC | TAKE_USDT | liquidations_long_short | — | 3 | 3 | 2400 | 2400 | 2026-12-16T17:00:00Z | 2026-12-18T08:59:00Z | 0 | 0 | 0 |
| futures | MEXC | TAKE_USDT | taker_buy_sell | — | 3 | 3 | 2400 | 2400 | 2026-12-16T17:00:00Z | 2026-12-18T08:59:00Z | 0 | 0 | 0 |
| futures | MEXC | TAKE_USDT | orderbook_ask_bids | range=1 | 3 | 3 | 2400 | 2400 | 2026-12-16T17:00:00Z | 2026-12-18T08:59:00Z | 0 | 0 | 0 |
| futures | MEXC | TAKE_USDT | orderbook_ask_bids | range=2 | 3 | 3 | 2400 | 2400 | 2026-12-16T17:00:00Z | 2026-12-18T08:59:00Z | 0 | 0 | 0 |
| futures | MEXC | TAKE_USDT | orderbook_ask_bids | range=5 | 3 | 3 | 2400 | 2400 | 2026-12-16T17:00:00Z | 2026-12-18T08:59:00Z | 0 | 0 | 0 |
| futures | MEXC | TAKE_USDT | orderbook_ask_bids | range=10 | 3 | 3 | 2400 | 2400 | 2026-12-16T17:00:00Z | 2026-12-18T08:59:00Z | 0 | 0 | 0 |
| futures | MEXC | TAKE_USDT | large_limit_order_history | state=2 | 1 | 1 | 0 | 0 | — | — | 1 | 0 | 0 |
| futures | MEXC | TAKE_USDT | large_limit_order_history | state=3 | 1 | 1 | 0 | 0 | — | — | 1 | 0 | 0 |
| spot | Binance Alpha | TAKE_USDC | price_ohlc | — | 3 | 3 | 2400 | 2400 | 2026-12-16T17:00:00Z | 2026-12-18T08:59:00Z | 0 | 0 | 0 |
| spot | Binance Alpha | TAKE_USDC | taker_buy_sell | — | 3 | 3 | 30 | 30 | 2026-12-16T18:03:00Z | 2026-12-18T08:56:00Z | 0 | 0 | 0 |
| spot | Binance Alpha | TAKE_USDC | orderbook_ask_bids | range=1 | 3 | 3 | 0 | 0 | — | — | 3 | 0 | 0 |
| spot | Binance Alpha | TAKE_USDC | orderbook_ask_bids | range=2 | 3 | 3 | 0 | 0 | — | — | 3 | 0 | 0 |
| spot | Binance Alpha | TAKE_USDC | orderbook_ask_bids | range=5 | 3 | 3 | 0 | 0 | — | — | 3 | 0 | 0 |
| spot | Binance Alpha | TAKE_USDC | orderbook_ask_bids | range=10 | 3 | 3 | 0 | 0 | — | — | 3 | 0 | 0 |
| spot | Binance Alpha | TAKE_USDC | large_limit_order_history | state=2 | 1 | 1 | 0 | 0 | — | — | 1 | 0 | 0 |
| spot | Binance Alpha | TAKE_USDC | large_limit_order_history | state=3 | 1 | 1 | 0 | 0 | — | — | 1 | 0 | 0 |
| spot | Binance Alpha | TAKE_USDT | price_ohlc | — | 3 | 3 | 2400 | 2400 | 2026-12-16T17:00:00Z | 2026-12-18T08:59:00Z | 0 | 0 | 0 |
| spot | Binance Alpha | TAKE_USDT | taker_buy_sell | — | 3 | 3 | 896 | 896 | 2026-12-16T17:01:00Z | 2026-12-18T08:59:00Z | 0 | 0 | 0 |
| spot | Binance Alpha | TAKE_USDT | orderbook_ask_bids | range=1 | 3 | 3 | 0 | 0 | — | — | 3 | 0 | 0 |
| spot | Binance Alpha | TAKE_USDT | orderbook_ask_bids | range=2 | 3 | 3 | 0 | 0 | — | — | 3 | 0 | 0 |
| spot | Binance Alpha | TAKE_USDT | orderbook_ask_bids | range=5 | 3 | 3 | 0 | 0 | — | — | 3 | 0 | 0 |
| spot | Binance Alpha | TAKE_USDT | orderbook_ask_bids | range=10 | 3 | 3 | 0 | 0 | — | — | 3 | 0 | 0 |
| spot | Binance Alpha | TAKE_USDT | large_limit_order_history | state=2 | 1 | 1 | 0 | 0 | — | — | 1 | 0 | 0 |
| spot | Binance Alpha | TAKE_USDT | large_limit_order_history | state=3 | 1 | 1 | 0 | 0 | — | — | 1 | 0 | 0 |
| spot | Gate | TAKE_USDT | price_ohlc | — | 3 | 3 | 2400 | 2400 | 2026-12-16T17:00:00Z | 2026-12-18T08:59:00Z | 0 | 0 | 0 |
| spot | Gate | TAKE_USDT | taker_buy_sell | — | 3 | 3 | 1726 | 1726 | 2026-12-16T17:00:00Z | 2026-12-18T08:59:00Z | 0 | 0 | 0 |
| spot | Gate | TAKE_USDT | orderbook_ask_bids | range=1 | 3 | 3 | 2400 | 2400 | 2026-12-16T17:00:00Z | 2026-12-18T08:59:00Z | 0 | 0 | 0 |
| spot | Gate | TAKE_USDT | orderbook_ask_bids | range=2 | 3 | 3 | 2400 | 2400 | 2026-12-16T17:00:00Z | 2026-12-18T08:59:00Z | 0 | 0 | 0 |
| spot | Gate | TAKE_USDT | orderbook_ask_bids | range=5 | 3 | 3 | 2400 | 2400 | 2026-12-16T17:00:00Z | 2026-12-18T08:59:00Z | 0 | 0 | 0 |
| spot | Gate | TAKE_USDT | orderbook_ask_bids | range=10 | 3 | 3 | 2400 | 2400 | 2026-12-16T17:00:00Z | 2026-12-18T08:59:00Z | 0 | 0 | 0 |
| spot | Gate | TAKE_USDT | large_limit_order_history | state=2 | 1 | 1 | 0 | 0 | — | — | 1 | 0 | 0 |
| spot | Gate | TAKE_USDT | large_limit_order_history | state=3 | 1 | 1 | 582 | 582 | — | — | 0 | 0 | 0 |
| spot | Kraken | TAKE/USD | price_ohlc | — | 3 | 3 | 2400 | 2400 | 2026-12-16T17:00:00Z | 2026-12-18T08:59:00Z | 0 | 0 | 0 |
| spot | Kraken | TAKE/USD | taker_buy_sell | — | 3 | 3 | 108 | 108 | 2026-12-16T17:09:00Z | 2026-12-18T08:54:00Z | 0 | 0 | 0 |
| spot | Kraken | TAKE/USD | orderbook_ask_bids | range=1 | 3 | 3 | 2400 | 2400 | 2026-12-16T17:00:00Z | 2026-12-18T08:59:00Z | 0 | 0 | 0 |
| spot | Kraken | TAKE/USD | orderbook_ask_bids | range=2 | 3 | 3 | 2400 | 2400 | 2026-12-16T17:00:00Z | 2026-12-18T08:59:00Z | 0 | 0 | 0 |
| spot | Kraken | TAKE/USD | orderbook_ask_bids | range=5 | 3 | 3 | 2400 | 2400 | 2026-12-16T17:00:00Z | 2026-12-18T08:59:00Z | 0 | 0 | 0 |
| spot | Kraken | TAKE/USD | orderbook_ask_bids | range=10 | 3 | 3 | 2400 | 2400 | 2026-12-16T17:00:00Z | 2026-12-18T08:59:00Z | 0 | 0 | 0 |
| spot | Kraken | TAKE/USD | large_limit_order_history | state=2 | 1 | 1 | 0 | 0 | — | — | 1 | 0 | 0 |
| spot | Kraken | TAKE/USD | large_limit_order_history | state=3 | 1 | 1 | 0 | 0 | — | — | 1 | 0 | 0 |


## SKYAI chart-window archive

- Image timezone and requested interval: `2026-12-18 16:45–2026-12-19 09:30 UTC+4`.
- CoinGlass half-open UTC interval: `[2026-12-18T12:45:00Z, 2026-12-19T05:30:00Z)`.
- Saved supported pairs: 11 futures and 4 spot; CoinGlass rejected BingX spot, so BingX native OHLC was added as a fifth spot instrument from its public API.
- CoinGlass BingX spot probes were unsuccessful (13 code 400, 4 code 500); all responses remain in the raw JSONL. Public BingX spot OHLC is recorded separately below.
- Data file: `skyai.jsonl.gz`, 303 response-attempt records, 1,916,311 bytes, SHA-256 (12): `8120a96f29cc`.
- CoinGlass requests were paced to no more than 40 starts/minute or the lower `api-key-max-limit`; HTTP/API 429 retries used `Retry-After` or exponential backoff.
- The API key is not stored in request metadata or body; any exact key echo was replaced with `[REDACTED]`.

## Direct BingX Spot OHLC

- Source: BingX public spot endpoint `/openApi/spot/v2/market/kline`; no API key was sent.
- Pair and interval: `SKYAI-USDT`, `1m`; BingX request bounds in UTC: `startTime=2026-12-18T12:45:00Z`, `endTime=2026-12-19T05:30:00Z` (the response includes the end-minute candle).
- Raw response records appended: 2; unique candles: 1005; first: 2026-12-18T12:46:00Z; last: 2026-12-19T05:30:00Z.
- First candle OHLCV: `{"time":1797597960000,"open":"0.05014","high":"0.05026","low":"0.04992","close":"0.04992","volume":"650.18"}`.
- Last candle OHLCV: `{"time":1797658200000,"open":"0.06468","high":"0.06565","low":"0.06465","close":"0.06548","volume":"5096.59"}`.
- This source adds spot OHLCV only; CoinGlass spot taker/orderbook/large-limit history for BingX remains unavailable, as shown by the preserved raw responses.
