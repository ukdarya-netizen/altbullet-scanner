# CoinGlass 1m orderbook export — leaders-1m-1217

- Branch: https://github.com/ukdarya-netizen/altbullet-scanner/tree/leaders-1m-1217/reports/leaders-1m-1217
- Snapshot started: 2026-12-17T14:20:56.873187+00:00
- Last update: 2026-12-17T14:45:11Z
- Timezone: UTC; each requested window starts 3 hours before the supplied signal time and ends 1 hour after it (end exclusive).
- Source: saved CoinGlass `supported-exchange-pairs` responses, reused without an extra lookup; raw responses are in `supported_exchange_pairs_raw.jsonl.gz`.
- GATO and ICEBERG are intentionally omitted as requested because their data is no longer available.
- For each coin and market, every instrument in the saved supported-exchange-pairs list is queried separately; no supported pair is intentionally discarded. Project aliases are applied from `cg-symbol-alias.ts` (OPENEDEN → EDEN).
- Interval: 1m for ask-bids-history and per-exchange taker-buy-sell-volume. Large-limit-order-history has no interval parameter; queried by state 2 and 3 over the same window.
- CoinGlass `api-key-max-limit` observed: 300 requests/min; requests were paced at about 109/min, with retry-after/backoff for 429.
- Secret request headers are recorded as `[REDACTED]`; response bodies are retained as raw text in JSONL.GZ.

## Coins completed and windows

| Coin | Signal time (UTC) | Window start | Window end | Exchanges futures | Futures pairs | Exchanges spot | Spot pairs | API response records | File | SHA-256 (12) |
|---|---|---|---|---:|---:|---:|---:|---:|---|---|
| MONTRA | 2026-12-11T19:15:00Z | 2026-12-11 16:15:00 UTC | 2026-12-11 20:15:00 UTC | 3 | 3 | 0 | 0 | 19 | `montra.jsonl.gz` | `319d9300be94` |
| VRAX | 2026-12-12T16:30:00Z | 2026-12-12 13:30:00 UTC | 2026-12-12 17:30:00 UTC | 1 | 1 | 0 | 0 | 7 | `vrax.jsonl.gz` | `62065775f336` |
| NAIWA | 2026-12-12T19:30:00Z | 2026-12-12 16:30:00 UTC | 2026-12-12 20:30:00 UTC | 2 | 2 | 0 | 0 | 14 | `naiwa.jsonl.gz` | `638babd3c2fd` |
| FLOAT | 2026-12-13T21:45:00Z | 2026-12-13 18:45:00 UTC | 2026-12-13 22:45:00 UTC | 2 | 2 | 0 | 0 | 13 | `float.jsonl.gz` | `333eb5b40697` |
| OPENEDEN | 2026-12-14T22:00:00Z | 2026-12-14 19:00:00 UTC | 2026-12-14 23:00:00 UTC | 11 | 11 | 4 | 4 | 105 | `openeden.jsonl.gz` | `82a1c22d98c7` |
| BROK | 2026-12-15T01:00:00Z | 2026-12-14 22:00:00 UTC | 2026-12-15 02:00:00 UTC | 2 | 2 | 0 | 0 | 12 | `brok.jsonl.gz` | `aba74691ae9b` |
| FRAX | 2026-12-15T09:30:00Z | 2026-12-15 06:30:00 UTC | 2026-12-15 10:30:00 UTC | 11 | 11 | 4 | 4 | 91 | `frax.jsonl.gz` | `4db059848449` |
| ARK | 2026-12-15T13:45:00Z | 2026-12-15 10:45:00 UTC | 2026-12-15 14:45:00 UTC | 14 | 14 | 4 | 4 | 109 | `ark.jsonl.gz` | `02e5ab5e66b6` |
| POWER | 2026-12-15T14:30:00Z | 2026-12-15 11:30:00 UTC | 2026-12-15 15:30:00 UTC | 11 | 11 | 3 | 4 | 82 | `power.jsonl.gz` | `c00c669660b8` |
| BASED | 2026-12-15T17:15:00Z | 2026-12-15 14:15:00 UTC | 2026-12-15 18:15:00 UTC | 15 | 15 | 5 | 6 | 112 | `based.jsonl.gz` | `5c1a5756c933` |
| CLO | 2026-12-16T03:00:00Z | 2026-12-16 00:00:00 UTC | 2026-12-16 04:00:00 UTC | 9 | 9 | 1 | 2 | 59 | `clo.jsonl.gz` | `e1784a95c114` |
| SENT | 2026-12-16T10:45:00Z | 2026-12-16 07:45:00 UTC | 2026-12-16 11:45:00 UTC | 14 | 14 | 9 | 10 | 143 | `sent.jsonl.gz` | `4c101b44ce51` |
| AGENC | 2026-12-16T12:15:00Z | 2026-12-16 09:15:00 UTC | 2026-12-16 13:15:00 UTC | 2 | 2 | 0 | 0 | 13 | `agenc.jsonl.gz` | `a20f8bd5c899` |
| B2 | 2026-12-16T15:30:00Z | 2026-12-16 12:30:00 UTC | 2026-12-16 16:30:00 UTC | 11 | 11 | 4 | 5 | 89 | `b2.jsonl.gz` | `23ab20890b17` |
| AEON | 2026-12-16T21:45:00Z | 2026-12-16 18:45:00 UTC | 2026-12-16 22:45:00 UTC | 9 | 9 | 5 | 6 | 83 | `aeon.jsonl.gz` | `025288b54cf1` |
| NOT | 2026-12-17T02:30:00Z | 2026-12-16 23:30:00 UTC | 2026-12-17 03:30:00 UTC | 16 | 18 | 8 | 10 | 177 | `not.jsonl.gz` | `8f3b37d3e50a` |

## Per-series results

| Coin | Market | Exchange | Instrument | Dataset | Range/state | First point UTC | Last point UTC | Points | Empty replies | Retries |
|---|---|---|---|---|---|---|---|---:|---:|---:|
| MONTRA | futures | BingX | MONTRA-USDT | orderbook | range=1 | 2026-12-11 16:19:00 UTC | 2026-12-11 20:14:00 UTC | 236 | 1 | 0 |
| MONTRA | futures | BingX | MONTRA-USDT | orderbook | range=2 | 2026-12-11 16:19:00 UTC | 2026-12-11 20:14:00 UTC | 236 | 1 | 0 |
| MONTRA | futures | BingX | MONTRA-USDT | taker | — | — | — | 0 | 1 | 0 |
| MONTRA | futures | BingX | MONTRA-USDT | large_limit | state=2 | — | — | 0 | 1 | 0 |
| MONTRA | futures | BingX | MONTRA-USDT | large_limit | state=3 | — | — | 0 | 1 | 0 |
| MONTRA | futures | LBank | MONTRAUSDT | orderbook | range=1 | 2026-12-11 19:00:00 UTC | 2026-12-11 20:14:00 UTC | 75 | 1 | 0 |
| MONTRA | futures | LBank | MONTRAUSDT | orderbook | range=2 | 2026-12-11 19:00:00 UTC | 2026-12-11 20:14:00 UTC | 75 | 1 | 0 |
| MONTRA | futures | LBank | MONTRAUSDT | taker | — | — | — | 0 | 1 | 0 |
| MONTRA | futures | LBank | MONTRAUSDT | large_limit | state=2 | — | — | 0 | 1 | 0 |
| MONTRA | futures | LBank | MONTRAUSDT | large_limit | state=3 | — | — | 0 | 1 | 0 |
| MONTRA | futures | MEXC | MONTRA_USDT | orderbook | range=1 | — | — | 0 | 1 | 0 |
| MONTRA | futures | MEXC | MONTRA_USDT | orderbook | range=2 | — | — | 0 | 1 | 0 |
| MONTRA | futures | MEXC | MONTRA_USDT | taker | — | 2026-12-11 16:15:00 UTC | 2026-12-11 20:14:00 UTC | 240 | 0 | 0 |
| MONTRA | futures | MEXC | MONTRA_USDT | large_limit | state=2 | — | — | 0 | 1 | 0 |
| MONTRA | futures | MEXC | MONTRA_USDT | large_limit | state=3 | — | — | 0 | 1 | 0 |
| MONTRA | spot | none | — | not_supported | — | — | — | 0 | 0 | 0 |
| VRAX | futures | BingX | VRAX-USDT | orderbook | range=1 | 2026-12-12 14:58:00 UTC | 2026-12-12 17:29:00 UTC | 152 | 1 | 0 |
| VRAX | futures | BingX | VRAX-USDT | orderbook | range=2 | 2026-12-12 14:58:00 UTC | 2026-12-12 17:29:00 UTC | 152 | 1 | 0 |
| VRAX | futures | BingX | VRAX-USDT | taker | — | 2026-12-12 13:30:00 UTC | 2026-12-12 17:29:00 UTC | 240 | 0 | 0 |
| VRAX | futures | BingX | VRAX-USDT | large_limit | state=2 | — | — | 0 | 1 | 0 |
| VRAX | futures | BingX | VRAX-USDT | large_limit | state=3 | — | — | 0 | 1 | 0 |
| VRAX | spot | none | — | not_supported | — | — | — | 0 | 0 | 0 |
| NAIWA | futures | BingX | 奶蛙-USDT | orderbook | range=1 | 2026-12-12 18:56:00 UTC | 2026-12-12 20:29:00 UTC | 94 | 1 | 0 |
| NAIWA | futures | BingX | 奶蛙-USDT | orderbook | range=2 | 2026-12-12 18:56:00 UTC | 2026-12-12 20:29:00 UTC | 94 | 1 | 0 |
| NAIWA | futures | BingX | 奶蛙-USDT | taker | — | — | — | 0 | 1 | 0 |
| NAIWA | futures | BingX | 奶蛙-USDT | large_limit | state=2 | — | — | 0 | 1 | 0 |
| NAIWA | futures | BingX | 奶蛙-USDT | large_limit | state=3 | — | — | 0 | 1 | 0 |
| NAIWA | futures | MEXC | NAIWA_USDT | orderbook | range=1 | 2026-12-12 16:32:00 UTC | 2026-12-12 20:29:00 UTC | 238 | 1 | 0 |
| NAIWA | futures | MEXC | NAIWA_USDT | orderbook | range=2 | 2026-12-12 16:32:00 UTC | 2026-12-12 20:29:00 UTC | 238 | 1 | 0 |
| NAIWA | futures | MEXC | NAIWA_USDT | taker | — | 2026-12-12 16:30:00 UTC | 2026-12-12 20:29:00 UTC | 240 | 0 | 0 |
| NAIWA | futures | MEXC | NAIWA_USDT | large_limit | state=2 | — | — | 0 | 1 | 0 |
| NAIWA | futures | MEXC | NAIWA_USDT | large_limit | state=3 | — | — | 0 | 1 | 0 |
| NAIWA | spot | none | — | not_supported | — | — | — | 0 | 0 | 0 |
| FLOAT | futures | BingX | FLOAT-USDT | orderbook | range=1 | 2026-12-13 18:45:00 UTC | 2026-12-13 22:44:00 UTC | 240 | 0 | 3 |
| FLOAT | futures | BingX | FLOAT-USDT | orderbook | range=2 | 2026-12-13 18:45:00 UTC | 2026-12-13 22:44:00 UTC | 240 | 0 | 0 |
| FLOAT | futures | BingX | FLOAT-USDT | taker | — | — | — | 0 | 1 | 0 |
| FLOAT | futures | BingX | FLOAT-USDT | large_limit | state=2 | — | — | 0 | 1 | 0 |
| FLOAT | futures | BingX | FLOAT-USDT | large_limit | state=3 | — | — | 0 | 1 | 0 |
| FLOAT | futures | MEXC | FLOAT_USDT | orderbook | range=1 | 2026-12-13 18:45:00 UTC | 2026-12-13 22:44:00 UTC | 240 | 0 | 0 |
| FLOAT | futures | MEXC | FLOAT_USDT | orderbook | range=2 | 2026-12-13 18:45:00 UTC | 2026-12-13 22:44:00 UTC | 240 | 0 | 0 |
| FLOAT | futures | MEXC | FLOAT_USDT | taker | — | 2026-12-13 18:45:00 UTC | 2026-12-13 22:44:00 UTC | 240 | 0 | 0 |
| FLOAT | futures | MEXC | FLOAT_USDT | large_limit | state=2 | — | — | 0 | 1 | 0 |
| FLOAT | futures | MEXC | FLOAT_USDT | large_limit | state=3 | — | — | 0 | 1 | 0 |
| FLOAT | spot | none | — | not_supported | — | — | — | 0 | 0 | 0 |
| OPENEDEN | spot | Binance | EDENUSDT | orderbook | range=1 | 2026-12-14 19:00:00 UTC | 2026-12-14 22:59:00 UTC | 240 | 0 | 0 |
| OPENEDEN | spot | Binance | EDENUSDT | orderbook | range=2 | 2026-12-14 19:00:00 UTC | 2026-12-14 22:59:00 UTC | 240 | 0 | 0 |
| OPENEDEN | spot | Binance | EDENUSDT | taker | — | 2026-12-14 19:00:00 UTC | 2026-12-14 22:59:00 UTC | 240 | 0 | 0 |
| OPENEDEN | spot | Binance | EDENUSDT | large_limit | state=2 | — | — | 0 | 1 | 0 |
| OPENEDEN | spot | Binance | EDENUSDT | large_limit | state=3 | — | — | 0 | 1 | 0 |
| OPENEDEN | spot | Bitget | EDENUSDT | orderbook | range=1 | 2026-12-14 19:00:00 UTC | 2026-12-14 22:59:00 UTC | 240 | 0 | 0 |
| OPENEDEN | spot | Bitget | EDENUSDT | orderbook | range=2 | 2026-12-14 19:00:00 UTC | 2026-12-14 22:59:00 UTC | 240 | 0 | 0 |
| OPENEDEN | spot | Bitget | EDENUSDT | taker | — | 2026-12-14 19:00:00 UTC | 2026-12-14 22:59:00 UTC | 226 | 0 | 0 |
| OPENEDEN | spot | Bitget | EDENUSDT | large_limit | state=2 | — | — | 0 | 1 | 0 |
| OPENEDEN | spot | Bitget | EDENUSDT | large_limit | state=3 | — | — | 0 | 1 | 0 |
| OPENEDEN | spot | Gate | EDEN_USDT | orderbook | range=1 | 2026-12-14 19:00:00 UTC | 2026-12-14 22:59:00 UTC | 240 | 0 | 0 |
| OPENEDEN | spot | Gate | EDEN_USDT | orderbook | range=2 | 2026-12-14 19:00:00 UTC | 2026-12-14 22:59:00 UTC | 240 | 0 | 0 |
| OPENEDEN | spot | Gate | EDEN_USDT | taker | — | 2026-12-14 19:00:00 UTC | 2026-12-14 22:59:00 UTC | 240 | 0 | 0 |
| OPENEDEN | spot | Gate | EDEN_USDT | large_limit | state=2 | — | — | 0 | 1 | 0 |
| OPENEDEN | spot | Gate | EDEN_USDT | large_limit | state=3 | 2026-12-14 19:54:09 UTC | 2026-12-14 19:54:09 UTC | 1 | 1 | 0 |
| OPENEDEN | spot | Upbit | EDEN-USDT | orderbook | range=1 | — | — | 0 | 1 | 0 |
| OPENEDEN | spot | Upbit | EDEN-USDT | orderbook | range=2 | — | — | 0 | 1 | 0 |
| OPENEDEN | spot | Upbit | EDEN-USDT | taker | — | — | — | 0 | 1 | 0 |
| OPENEDEN | spot | Upbit | EDEN-USDT | large_limit | state=2 | — | — | 0 | 1 | 0 |
| OPENEDEN | spot | Upbit | EDEN-USDT | large_limit | state=3 | — | — | 0 | 1 | 0 |
| OPENEDEN | futures | Aster | EDENUSDT | orderbook | range=1 | 2026-12-14 19:00:00 UTC | 2026-12-14 22:59:00 UTC | 240 | 0 | 0 |
| OPENEDEN | futures | Aster | EDENUSDT | orderbook | range=2 | 2026-12-14 19:00:00 UTC | 2026-12-14 22:59:00 UTC | 240 | 0 | 0 |
| OPENEDEN | futures | Aster | EDENUSDT | taker | — | 2026-12-14 19:00:00 UTC | 2026-12-14 22:59:00 UTC | 240 | 0 | 0 |
| OPENEDEN | futures | Aster | EDENUSDT | large_limit | state=2 | — | — | 0 | 1 | 0 |
| OPENEDEN | futures | Aster | EDENUSDT | large_limit | state=3 | — | — | 0 | 1 | 0 |
| OPENEDEN | futures | Binance | EDENUSDT | orderbook | range=1 | 2026-12-14 19:00:00 UTC | 2026-12-14 22:59:00 UTC | 240 | 0 | 0 |
| OPENEDEN | futures | Binance | EDENUSDT | orderbook | range=2 | 2026-12-14 19:00:00 UTC | 2026-12-14 22:59:00 UTC | 240 | 0 | 0 |
| OPENEDEN | futures | Binance | EDENUSDT | taker | — | 2026-12-14 19:00:00 UTC | 2026-12-14 22:59:00 UTC | 240 | 0 | 0 |
| OPENEDEN | futures | Binance | EDENUSDT | large_limit | state=2 | 2026-12-14 19:37:41 UTC | 2026-12-14 22:49:38 UTC | 8 | 1 | 0 |
| OPENEDEN | futures | Binance | EDENUSDT | large_limit | state=3 | 2026-12-14 19:00:59 UTC | 2026-12-14 22:38:08 UTC | 43 | 0 | 0 |
| OPENEDEN | futures | Bitunix | EDENUSDT | orderbook | range=1 | 2026-12-14 19:00:00 UTC | 2026-12-14 22:59:00 UTC | 240 | 0 | 0 |
| OPENEDEN | futures | Bitunix | EDENUSDT | orderbook | range=2 | 2026-12-14 19:00:00 UTC | 2026-12-14 22:59:00 UTC | 240 | 0 | 0 |
| OPENEDEN | futures | Bitunix | EDENUSDT | taker | — | 2026-12-14 19:00:00 UTC | 2026-12-14 22:59:00 UTC | 240 | 0 | 0 |
| OPENEDEN | futures | Bitunix | EDENUSDT | large_limit | state=2 | — | — | 0 | 1 | 0 |
| OPENEDEN | futures | Bitunix | EDENUSDT | large_limit | state=3 | 2026-12-14 19:00:33 UTC | 2026-12-14 22:59:46 UTC | 425 | 0 | 4 |
| OPENEDEN | futures | Bybit | EDENUSDT | orderbook | range=1 | 2026-12-14 19:00:00 UTC | 2026-12-14 22:59:00 UTC | 240 | 0 | 0 |
| OPENEDEN | futures | Bybit | EDENUSDT | orderbook | range=2 | 2026-12-14 19:00:00 UTC | 2026-12-14 22:59:00 UTC | 240 | 0 | 0 |
| OPENEDEN | futures | Bybit | EDENUSDT | taker | — | 2026-12-14 19:00:00 UTC | 2026-12-14 22:59:00 UTC | 240 | 0 | 0 |
| OPENEDEN | futures | Bybit | EDENUSDT | large_limit | state=2 | 2026-12-14 19:10:34 UTC | 2026-12-14 22:53:03 UTC | 12 | 1 | 0 |
| OPENEDEN | futures | Bybit | EDENUSDT | large_limit | state=3 | 2026-12-14 19:00:27 UTC | 2026-12-14 22:57:00 UTC | 412 | 0 | 0 |
| OPENEDEN | futures | Gate | EDEN_USDT | orderbook | range=1 | 2026-12-14 19:00:00 UTC | 2026-12-14 22:59:00 UTC | 240 | 0 | 0 |
| OPENEDEN | futures | Gate | EDEN_USDT | orderbook | range=2 | 2026-12-14 19:00:00 UTC | 2026-12-14 22:59:00 UTC | 240 | 0 | 0 |
| OPENEDEN | futures | Gate | EDEN_USDT | taker | — | 2026-12-14 19:00:00 UTC | 2026-12-14 22:59:00 UTC | 240 | 0 | 0 |
| OPENEDEN | futures | Gate | EDEN_USDT | large_limit | state=2 | 2026-12-14 20:43:40 UTC | 2026-12-14 22:53:33 UTC | 12 | 1 | 0 |
| OPENEDEN | futures | Gate | EDEN_USDT | large_limit | state=3 | 2026-12-14 19:02:00 UTC | 2026-12-14 22:59:42 UTC | 279 | 1 | 0 |
| OPENEDEN | futures | Hotcoin | EDENUSDT | orderbook | range=1 | — | — | 0 | 1 | 0 |
| OPENEDEN | futures | Hotcoin | EDENUSDT | orderbook | range=2 | — | — | 0 | 1 | 0 |
| OPENEDEN | futures | Hotcoin | EDENUSDT | taker | — | 2026-12-14 19:00:00 UTC | 2026-12-14 22:59:00 UTC | 240 | 0 | 0 |
| OPENEDEN | futures | Hotcoin | EDENUSDT | large_limit | state=2 | — | — | 0 | 1 | 0 |
| OPENEDEN | futures | Hotcoin | EDENUSDT | large_limit | state=3 | — | — | 0 | 1 | 0 |
| OPENEDEN | futures | KuCoin | EDENUSDTM | orderbook | range=1 | 2026-12-14 19:00:00 UTC | 2026-12-14 22:59:00 UTC | 240 | 0 | 0 |
| OPENEDEN | futures | KuCoin | EDENUSDTM | orderbook | range=2 | 2026-12-14 19:00:00 UTC | 2026-12-14 22:59:00 UTC | 240 | 0 | 0 |
| OPENEDEN | futures | KuCoin | EDENUSDTM | taker | — | 2026-12-14 19:00:00 UTC | 2026-12-14 22:59:00 UTC | 240 | 0 | 0 |
| OPENEDEN | futures | KuCoin | EDENUSDTM | large_limit | state=2 | — | — | 0 | 1 | 0 |
| OPENEDEN | futures | KuCoin | EDENUSDTM | large_limit | state=3 | — | — | 0 | 1 | 0 |
| OPENEDEN | futures | LBank | EDENUSDT | orderbook | range=1 | 2026-12-14 19:00:00 UTC | 2026-12-14 22:59:00 UTC | 240 | 0 | 0 |
| OPENEDEN | futures | LBank | EDENUSDT | orderbook | range=2 | 2026-12-14 19:00:00 UTC | 2026-12-14 22:59:00 UTC | 240 | 0 | 0 |
| OPENEDEN | futures | LBank | EDENUSDT | taker | — | 2026-12-14 19:00:00 UTC | 2026-12-14 22:59:00 UTC | 240 | 0 | 0 |
| OPENEDEN | futures | LBank | EDENUSDT | large_limit | state=2 | — | — | 0 | 1 | 0 |
| OPENEDEN | futures | LBank | EDENUSDT | large_limit | state=3 | 2026-12-14 19:00:03 UTC | 2026-12-14 22:59:49 UTC | 376 | 0 | 0 |
| OPENEDEN | futures | MEXC | EDEN_USDT | orderbook | range=1 | 2026-12-14 19:00:00 UTC | 2026-12-14 22:59:00 UTC | 240 | 0 | 0 |
| OPENEDEN | futures | MEXC | EDEN_USDT | orderbook | range=2 | 2026-12-14 19:00:00 UTC | 2026-12-14 22:59:00 UTC | 240 | 0 | 0 |
| OPENEDEN | futures | MEXC | EDEN_USDT | taker | — | 2026-12-14 19:00:00 UTC | 2026-12-14 22:59:00 UTC | 240 | 0 | 0 |
| OPENEDEN | futures | MEXC | EDEN_USDT | large_limit | state=2 | — | — | 0 | 1 | 0 |
| OPENEDEN | futures | MEXC | EDEN_USDT | large_limit | state=3 | — | — | 0 | 1 | 0 |
| OPENEDEN | futures | OKX | EDEN-USDT-SWAP | orderbook | range=1 | 2026-12-14 19:00:00 UTC | 2026-12-14 22:59:00 UTC | 240 | 0 | 0 |
| OPENEDEN | futures | OKX | EDEN-USDT-SWAP | orderbook | range=2 | 2026-12-14 19:00:00 UTC | 2026-12-14 22:59:00 UTC | 240 | 0 | 0 |
| OPENEDEN | futures | OKX | EDEN-USDT-SWAP | taker | — | 2026-12-14 19:00:00 UTC | 2026-12-14 22:59:00 UTC | 240 | 0 | 0 |
| OPENEDEN | futures | OKX | EDEN-USDT-SWAP | large_limit | state=2 | 2026-12-14 22:13:19 UTC | 2026-12-14 22:14:55 UTC | 2 | 1 | 0 |
| OPENEDEN | futures | OKX | EDEN-USDT-SWAP | large_limit | state=3 | 2026-12-14 20:45:59 UTC | 2026-12-14 22:10:24 UTC | 2 | 1 | 0 |
| OPENEDEN | futures | WhiteBIT | EDEN_PERP | orderbook | range=1 | 2026-12-14 19:09:00 UTC | 2026-12-14 22:59:00 UTC | 231 | 1 | 0 |
| OPENEDEN | futures | WhiteBIT | EDEN_PERP | orderbook | range=2 | 2026-12-14 19:09:00 UTC | 2026-12-14 22:59:00 UTC | 231 | 1 | 0 |
| OPENEDEN | futures | WhiteBIT | EDEN_PERP | taker | — | 2026-12-14 19:00:00 UTC | 2026-12-14 22:59:00 UTC | 240 | 0 | 0 |
| OPENEDEN | futures | WhiteBIT | EDEN_PERP | large_limit | state=2 | — | — | 0 | 1 | 0 |
| OPENEDEN | futures | WhiteBIT | EDEN_PERP | large_limit | state=3 | 2026-12-14 19:35:54 UTC | 2026-12-14 22:29:18 UTC | 7 | 1 | 0 |
| BROK | futures | BingX | BROK-USDT | orderbook | range=1 | 2026-12-14 22:12:00 UTC | 2026-12-15 01:59:00 UTC | 228 | 1 | 0 |
| BROK | futures | BingX | BROK-USDT | orderbook | range=2 | 2026-12-14 22:12:00 UTC | 2026-12-15 01:59:00 UTC | 228 | 1 | 0 |
| BROK | futures | BingX | BROK-USDT | taker | — | — | — | 0 | 1 | 0 |
| BROK | futures | BingX | BROK-USDT | large_limit | state=2 | — | — | 0 | 1 | 0 |
| BROK | futures | BingX | BROK-USDT | large_limit | state=3 | — | — | 0 | 1 | 0 |
| BROK | futures | MEXC | BROK_USDT | orderbook | range=1 | — | — | 0 | 1 | 0 |
| BROK | futures | MEXC | BROK_USDT | orderbook | range=2 | — | — | 0 | 1 | 0 |
| BROK | futures | MEXC | BROK_USDT | taker | — | — | — | 0 | 1 | 0 |
| BROK | futures | MEXC | BROK_USDT | large_limit | state=2 | — | — | 0 | 1 | 0 |
| BROK | futures | MEXC | BROK_USDT | large_limit | state=3 | — | — | 0 | 1 | 0 |
| BROK | spot | none | — | not_supported | — | — | — | 0 | 0 | 0 |
| FRAX | spot | Binance | FRAXUSDT | orderbook | range=1 | 2026-12-15 06:30:00 UTC | 2026-12-15 10:29:00 UTC | 240 | 0 | 0 |
| FRAX | spot | Binance | FRAXUSDT | orderbook | range=2 | 2026-12-15 06:30:00 UTC | 2026-12-15 10:29:00 UTC | 240 | 0 | 0 |
| FRAX | spot | Binance | FRAXUSDT | taker | — | 2026-12-15 06:33:00 UTC | 2026-12-15 10:29:00 UTC | 149 | 1 | 0 |
| FRAX | spot | Binance | FRAXUSDT | large_limit | state=2 | — | — | 0 | 1 | 0 |
| FRAX | spot | Binance | FRAXUSDT | large_limit | state=3 | — | — | 0 | 1 | 0 |
| FRAX | spot | Bybit | FRAXUSDT | orderbook | range=1 | 2026-12-15 06:30:00 UTC | 2026-12-15 10:29:00 UTC | 240 | 0 | 0 |
| FRAX | spot | Bybit | FRAXUSDT | orderbook | range=2 | 2026-12-15 06:30:00 UTC | 2026-12-15 10:29:00 UTC | 240 | 0 | 0 |
| FRAX | spot | Bybit | FRAXUSDT | taker | — | 2026-12-15 08:01:00 UTC | 2026-12-15 10:28:00 UTC | 40 | 1 | 0 |
| FRAX | spot | Bybit | FRAXUSDT | large_limit | state=2 | — | — | 0 | 1 | 2 |
| FRAX | spot | Bybit | FRAXUSDT | large_limit | state=3 | — | — | 0 | 1 | 0 |
| FRAX | spot | Crypto.com | FRAX_USD | orderbook | range=1 | 2026-12-15 06:30:00 UTC | 2026-12-15 10:29:00 UTC | 240 | 0 | 0 |
| FRAX | spot | Crypto.com | FRAX_USD | orderbook | range=2 | 2026-12-15 06:30:00 UTC | 2026-12-15 10:29:00 UTC | 240 | 0 | 0 |
| FRAX | spot | Crypto.com | FRAX_USD | taker | — | — | — | 0 | 1 | 0 |
| FRAX | spot | Crypto.com | FRAX_USD | large_limit | state=2 | — | — | 0 | 1 | 0 |
| FRAX | spot | Crypto.com | FRAX_USD | large_limit | state=3 | — | — | 0 | 1 | 0 |
| FRAX | spot | Gate | FRAX_USDT | orderbook | range=1 | 2026-12-15 06:30:00 UTC | 2026-12-15 10:29:00 UTC | 240 | 0 | 0 |
| FRAX | spot | Gate | FRAX_USDT | orderbook | range=2 | 2026-12-15 06:30:00 UTC | 2026-12-15 10:29:00 UTC | 240 | 0 | 0 |
| FRAX | spot | Gate | FRAX_USDT | taker | — | 2026-12-15 08:22:00 UTC | 2026-12-15 10:22:00 UTC | 17 | 1 | 0 |
| FRAX | spot | Gate | FRAX_USDT | large_limit | state=2 | — | — | 0 | 1 | 0 |
| FRAX | spot | Gate | FRAX_USDT | large_limit | state=3 | — | — | 0 | 1 | 0 |
| FRAX | futures | Aster | FRAXUSDT | orderbook | range=1 | 2026-12-15 06:30:00 UTC | 2026-12-15 10:29:00 UTC | 240 | 0 | 0 |
| FRAX | futures | Aster | FRAXUSDT | orderbook | range=2 | 2026-12-15 06:30:00 UTC | 2026-12-15 10:29:00 UTC | 240 | 0 | 0 |
| FRAX | futures | Aster | FRAXUSDT | taker | — | 2026-12-15 10:10:00 UTC | 2026-12-15 10:11:00 UTC | 2 | 1 | 0 |
| FRAX | futures | Aster | FRAXUSDT | large_limit | state=2 | — | — | 0 | 1 | 0 |
| FRAX | futures | Aster | FRAXUSDT | large_limit | state=3 | — | — | 0 | 1 | 0 |
| FRAX | futures | Binance | FRAXUSDT | orderbook | range=1 | 2026-12-15 06:30:00 UTC | 2026-12-15 10:29:00 UTC | 240 | 0 | 0 |
| FRAX | futures | Binance | FRAXUSDT | orderbook | range=2 | 2026-12-15 06:30:00 UTC | 2026-12-15 10:29:00 UTC | 240 | 0 | 0 |
| FRAX | futures | Binance | FRAXUSDT | taker | — | 2026-12-15 06:30:00 UTC | 2026-12-15 10:29:00 UTC | 223 | 0 | 0 |
| FRAX | futures | Binance | FRAXUSDT | large_limit | state=2 | — | — | 0 | 1 | 0 |
| FRAX | futures | Binance | FRAXUSDT | large_limit | state=3 | — | — | 0 | 1 | 0 |
| FRAX | futures | BingX | FRAX-USDT | orderbook | range=1 | 2026-12-15 06:30:00 UTC | 2026-12-15 10:29:00 UTC | 240 | 0 | 0 |
| FRAX | futures | BingX | FRAX-USDT | orderbook | range=2 | 2026-12-15 06:30:00 UTC | 2026-12-15 10:29:00 UTC | 240 | 0 | 0 |
| FRAX | futures | BingX | FRAX-USDT | taker | — | 2026-12-15 06:30:00 UTC | 2026-12-15 10:29:00 UTC | 240 | 0 | 0 |
| FRAX | futures | BingX | FRAX-USDT | large_limit | state=2 | — | — | 0 | 1 | 0 |
| FRAX | futures | BingX | FRAX-USDT | large_limit | state=3 | 2026-12-15 06:33:17 UTC | 2026-12-15 10:29:47 UTC | 162 | 1 | 0 |
| FRAX | futures | Bitget | FRAXUSDT_UMCBL | orderbook | range=1 | 2026-12-15 06:30:00 UTC | 2026-12-15 10:29:00 UTC | 240 | 0 | 0 |
| FRAX | futures | Bitget | FRAXUSDT_UMCBL | orderbook | range=2 | 2026-12-15 06:30:00 UTC | 2026-12-15 10:29:00 UTC | 240 | 0 | 0 |
| FRAX | futures | Bitget | FRAXUSDT_UMCBL | taker | — | 2026-12-15 06:32:00 UTC | 2026-12-15 10:29:00 UTC | 75 | 1 | 0 |
| FRAX | futures | Bitget | FRAXUSDT_UMCBL | large_limit | state=2 | — | — | 0 | 1 | 0 |
| FRAX | futures | Bitget | FRAXUSDT_UMCBL | large_limit | state=3 | — | — | 0 | 1 | 0 |
| FRAX | futures | Bitunix | FRAXUSDT | orderbook | range=1 | 2026-12-15 06:30:00 UTC | 2026-12-15 10:29:00 UTC | 240 | 0 | 0 |
| FRAX | futures | Bitunix | FRAXUSDT | orderbook | range=2 | 2026-12-15 06:30:00 UTC | 2026-12-15 10:29:00 UTC | 240 | 0 | 0 |
| FRAX | futures | Bitunix | FRAXUSDT | taker | — | 2026-12-15 06:30:00 UTC | 2026-12-15 10:29:00 UTC | 240 | 0 | 0 |
| FRAX | futures | Bitunix | FRAXUSDT | large_limit | state=2 | — | — | 0 | 1 | 0 |
| FRAX | futures | Bitunix | FRAXUSDT | large_limit | state=3 | 2026-12-15 06:35:30 UTC | 2026-12-15 10:25:21 UTC | 44 | 1 | 0 |
| FRAX | futures | Crypto.com | FRAXUSD-PERP | orderbook | range=1 | — | — | 0 | 1 | 0 |
| FRAX | futures | Crypto.com | FRAXUSD-PERP | orderbook | range=2 | — | — | 0 | 1 | 0 |
| FRAX | futures | Crypto.com | FRAXUSD-PERP | taker | — | — | — | 0 | 1 | 0 |
| FRAX | futures | Crypto.com | FRAXUSD-PERP | large_limit | state=2 | — | — | 0 | 1 | 0 |
| FRAX | futures | Crypto.com | FRAXUSD-PERP | large_limit | state=3 | — | — | 0 | 1 | 0 |
| FRAX | futures | Gate | FRAX_USDT | orderbook | range=1 | 2026-12-15 06:30:00 UTC | 2026-12-15 10:29:00 UTC | 240 | 0 | 0 |
| FRAX | futures | Gate | FRAX_USDT | orderbook | range=2 | 2026-12-15 06:30:00 UTC | 2026-12-15 10:29:00 UTC | 240 | 0 | 0 |
| FRAX | futures | Gate | FRAX_USDT | taker | — | 2026-12-15 06:41:00 UTC | 2026-12-15 10:25:00 UTC | 42 | 1 | 0 |
| FRAX | futures | Gate | FRAX_USDT | large_limit | state=2 | — | — | 0 | 1 | 0 |
| FRAX | futures | Gate | FRAX_USDT | large_limit | state=3 | — | — | 0 | 1 | 0 |
| FRAX | futures | Hotcoin | FRAXUSDT | orderbook | range=1 | — | — | 0 | 1 | 0 |
| FRAX | futures | Hotcoin | FRAXUSDT | orderbook | range=2 | — | — | 0 | 1 | 0 |
| FRAX | futures | Hotcoin | FRAXUSDT | taker | — | — | — | 0 | 1 | 0 |
| FRAX | futures | Hotcoin | FRAXUSDT | large_limit | state=2 | — | — | 0 | 1 | 0 |
| FRAX | futures | Hotcoin | FRAXUSDT | large_limit | state=3 | — | — | 0 | 1 | 0 |
| FRAX | futures | KuCoin | FRAXUSDTM | orderbook | range=1 | 2026-12-15 06:30:00 UTC | 2026-12-15 10:29:00 UTC | 240 | 0 | 0 |
| FRAX | futures | KuCoin | FRAXUSDTM | orderbook | range=2 | 2026-12-15 06:30:00 UTC | 2026-12-15 10:29:00 UTC | 240 | 0 | 0 |
| FRAX | futures | KuCoin | FRAXUSDTM | taker | — | 2026-12-15 06:41:00 UTC | 2026-12-15 10:20:00 UTC | 71 | 1 | 4 |
| FRAX | futures | KuCoin | FRAXUSDTM | large_limit | state=2 | — | — | 0 | 1 | 0 |
| FRAX | futures | KuCoin | FRAXUSDTM | large_limit | state=3 | — | — | 0 | 1 | 0 |
| FRAX | futures | LBank | FRAXUSDT | orderbook | range=1 | 2026-12-15 06:30:00 UTC | 2026-12-15 10:29:00 UTC | 240 | 0 | 0 |
| FRAX | futures | LBank | FRAXUSDT | orderbook | range=2 | 2026-12-15 06:30:00 UTC | 2026-12-15 10:29:00 UTC | 240 | 0 | 0 |
| FRAX | futures | LBank | FRAXUSDT | taker | — | — | — | 0 | 1 | 0 |
| FRAX | futures | LBank | FRAXUSDT | large_limit | state=2 | — | — | 0 | 1 | 0 |
| FRAX | futures | LBank | FRAXUSDT | large_limit | state=3 | 2026-12-15 06:37:13 UTC | 2026-12-15 10:23:17 UTC | 57 | 1 | 0 |
| FRAX | futures | MEXC | FRAX_USDT | orderbook | range=1 | 2026-12-15 06:30:00 UTC | 2026-12-15 10:29:00 UTC | 240 | 0 | 0 |
| FRAX | futures | MEXC | FRAX_USDT | orderbook | range=2 | 2026-12-15 06:30:00 UTC | 2026-12-15 10:29:00 UTC | 240 | 0 | 0 |
| FRAX | futures | MEXC | FRAX_USDT | taker | — | 2026-12-15 06:30:00 UTC | 2026-12-15 10:29:00 UTC | 240 | 0 | 0 |
| FRAX | futures | MEXC | FRAX_USDT | large_limit | state=2 | — | — | 0 | 1 | 0 |
| FRAX | futures | MEXC | FRAX_USDT | large_limit | state=3 | — | — | 0 | 1 | 0 |
| ARK | spot | Binance | ARKUSDT | orderbook | range=1 | 2026-12-15 10:45:00 UTC | 2026-12-15 14:44:00 UTC | 240 | 0 | 0 |
| ARK | spot | Binance | ARKUSDT | orderbook | range=2 | 2026-12-15 10:45:00 UTC | 2026-12-15 14:44:00 UTC | 240 | 0 | 0 |
| ARK | spot | Binance | ARKUSDT | taker | — | 2026-12-15 10:45:00 UTC | 2026-12-15 14:44:00 UTC | 184 | 0 | 0 |
| ARK | spot | Binance | ARKUSDT | large_limit | state=2 | — | — | 0 | 1 | 0 |
| ARK | spot | Binance | ARKUSDT | large_limit | state=3 | — | — | 0 | 1 | 0 |
| ARK | spot | Crypto.com | ARK_USD | orderbook | range=1 | 2026-12-15 12:49:00 UTC | 2026-12-15 14:44:00 UTC | 116 | 1 | 0 |
| ARK | spot | Crypto.com | ARK_USD | orderbook | range=2 | 2026-12-15 12:49:00 UTC | 2026-12-15 14:44:00 UTC | 116 | 1 | 0 |
| ARK | spot | Crypto.com | ARK_USD | taker | — | — | — | 0 | 1 | 0 |
| ARK | spot | Crypto.com | ARK_USD | large_limit | state=2 | — | — | 0 | 1 | 0 |
| ARK | spot | Crypto.com | ARK_USD | large_limit | state=3 | — | — | 0 | 1 | 0 |
| ARK | spot | Gate | ARK_USDT | orderbook | range=1 | 2026-12-15 10:45:00 UTC | 2026-12-15 14:44:00 UTC | 240 | 0 | 0 |
| ARK | spot | Gate | ARK_USDT | orderbook | range=2 | 2026-12-15 10:45:00 UTC | 2026-12-15 14:44:00 UTC | 240 | 0 | 0 |
| ARK | spot | Gate | ARK_USDT | taker | — | 2026-12-15 11:00:00 UTC | 2026-12-15 14:44:00 UTC | 108 | 1 | 0 |
| ARK | spot | Gate | ARK_USDT | large_limit | state=2 | — | — | 0 | 1 | 0 |
| ARK | spot | Gate | ARK_USDT | large_limit | state=3 | — | — | 0 | 1 | 0 |
| ARK | spot | Upbit | ARK-KRW | orderbook | range=1 | 2026-12-15 10:45:00 UTC | 2026-12-15 14:44:00 UTC | 240 | 0 | 0 |
| ARK | spot | Upbit | ARK-KRW | orderbook | range=2 | 2026-12-15 10:45:00 UTC | 2026-12-15 14:44:00 UTC | 240 | 0 | 0 |
| ARK | spot | Upbit | ARK-KRW | taker | — | 2026-12-15 10:45:00 UTC | 2026-12-15 14:44:00 UTC | 145 | 0 | 0 |
| ARK | spot | Upbit | ARK-KRW | large_limit | state=2 | 2026-12-15 14:00:39 UTC | 2026-12-15 14:00:39 UTC | 1 | 1 | 0 |
| ARK | spot | Upbit | ARK-KRW | large_limit | state=3 | 2026-12-15 10:46:21 UTC | 2026-12-15 14:03:06 UTC | 17 | 1 | 0 |
| ARK | futures | Aster | ARKUSDT | orderbook | range=1 | — | — | 0 | 1 | 0 |
| ARK | futures | Aster | ARKUSDT | orderbook | range=2 | — | — | 0 | 1 | 0 |
| ARK | futures | Aster | ARKUSDT | taker | — | — | — | 0 | 1 | 0 |
| ARK | futures | Aster | ARKUSDT | large_limit | state=2 | — | — | 0 | 1 | 0 |
| ARK | futures | Aster | ARKUSDT | large_limit | state=3 | — | — | 0 | 1 | 0 |
| ARK | futures | Binance | ARKUSDT | orderbook | range=1 | 2026-12-15 10:45:00 UTC | 2026-12-15 14:44:00 UTC | 240 | 0 | 0 |
| ARK | futures | Binance | ARKUSDT | orderbook | range=2 | 2026-12-15 10:45:00 UTC | 2026-12-15 14:44:00 UTC | 240 | 0 | 0 |
| ARK | futures | Binance | ARKUSDT | taker | — | 2026-12-15 10:45:00 UTC | 2026-12-15 14:44:00 UTC | 240 | 0 | 0 |
| ARK | futures | Binance | ARKUSDT | large_limit | state=2 | — | — | 0 | 1 | 0 |
| ARK | futures | Binance | ARKUSDT | large_limit | state=3 | 2026-12-15 14:39:10 UTC | 2026-12-15 14:40:15 UTC | 2 | 1 | 0 |
| ARK | futures | BingX | ARK-USDT | orderbook | range=1 | 2026-12-15 10:45:00 UTC | 2026-12-15 14:44:00 UTC | 240 | 0 | 0 |
| ARK | futures | BingX | ARK-USDT | orderbook | range=2 | 2026-12-15 10:45:00 UTC | 2026-12-15 14:44:00 UTC | 240 | 0 | 0 |
| ARK | futures | BingX | ARK-USDT | taker | — | 2026-12-15 10:45:00 UTC | 2026-12-15 14:44:00 UTC | 240 | 0 | 0 |
| ARK | futures | BingX | ARK-USDT | large_limit | state=2 | — | — | 0 | 1 | 0 |
| ARK | futures | BingX | ARK-USDT | large_limit | state=3 | 2026-12-15 10:45:52 UTC | 2026-12-15 14:43:32 UTC | 245 | 0 | 0 |
| ARK | futures | Bitget | ARKUSDT_UMCBL | orderbook | range=1 | 2026-12-15 10:45:00 UTC | 2026-12-15 14:44:00 UTC | 240 | 0 | 0 |
| ARK | futures | Bitget | ARKUSDT_UMCBL | orderbook | range=2 | 2026-12-15 10:45:00 UTC | 2026-12-15 14:44:00 UTC | 240 | 0 | 0 |
| ARK | futures | Bitget | ARKUSDT_UMCBL | taker | — | 2026-12-15 10:46:00 UTC | 2026-12-15 14:44:00 UTC | 136 | 0 | 0 |
| ARK | futures | Bitget | ARKUSDT_UMCBL | large_limit | state=2 | — | — | 0 | 1 | 0 |
| ARK | futures | Bitget | ARKUSDT_UMCBL | large_limit | state=3 | — | — | 0 | 1 | 0 |
| ARK | futures | Bitunix | ARKUSDT | orderbook | range=1 | 2026-12-15 10:45:00 UTC | 2026-12-15 14:44:00 UTC | 240 | 0 | 0 |
| ARK | futures | Bitunix | ARKUSDT | orderbook | range=2 | 2026-12-15 10:45:00 UTC | 2026-12-15 14:44:00 UTC | 240 | 0 | 0 |
| ARK | futures | Bitunix | ARKUSDT | taker | — | 2026-12-15 10:45:00 UTC | 2026-12-15 14:44:00 UTC | 240 | 0 | 0 |
| ARK | futures | Bitunix | ARKUSDT | large_limit | state=2 | — | — | 0 | 1 | 0 |
| ARK | futures | Bitunix | ARKUSDT | large_limit | state=3 | 2026-12-15 14:06:58 UTC | 2026-12-15 14:43:33 UTC | 36 | 1 | 0 |
| ARK | futures | Bybit | ARKUSDT | orderbook | range=1 | 2026-12-15 10:45:00 UTC | 2026-12-15 14:44:00 UTC | 240 | 0 | 0 |
| ARK | futures | Bybit | ARKUSDT | orderbook | range=2 | 2026-12-15 10:45:00 UTC | 2026-12-15 14:44:00 UTC | 240 | 0 | 0 |
| ARK | futures | Bybit | ARKUSDT | taker | — | 2026-12-15 10:45:00 UTC | 2026-12-15 14:44:00 UTC | 232 | 0 | 4 |
| ARK | futures | Bybit | ARKUSDT | large_limit | state=2 | — | — | 0 | 1 | 0 |
| ARK | futures | Bybit | ARKUSDT | large_limit | state=3 | 2026-12-15 14:19:35 UTC | 2026-12-15 14:19:35 UTC | 1 | 1 | 0 |
| ARK | futures | Crypto.com | ARKUSD-PERP | orderbook | range=1 | — | — | 0 | 1 | 0 |
| ARK | futures | Crypto.com | ARKUSD-PERP | orderbook | range=2 | — | — | 0 | 1 | 0 |
| ARK | futures | Crypto.com | ARKUSD-PERP | taker | — | — | — | 0 | 1 | 0 |
| ARK | futures | Crypto.com | ARKUSD-PERP | large_limit | state=2 | — | — | 0 | 1 | 0 |
| ARK | futures | Crypto.com | ARKUSD-PERP | large_limit | state=3 | — | — | 0 | 1 | 0 |
| ARK | futures | Gate | ARK_USDT | orderbook | range=1 | 2026-12-15 10:45:00 UTC | 2026-12-15 14:44:00 UTC | 240 | 0 | 0 |
| ARK | futures | Gate | ARK_USDT | orderbook | range=2 | 2026-12-15 10:45:00 UTC | 2026-12-15 14:44:00 UTC | 240 | 0 | 0 |
| ARK | futures | Gate | ARK_USDT | taker | — | 2026-12-15 10:45:00 UTC | 2026-12-15 14:44:00 UTC | 109 | 0 | 0 |
| ARK | futures | Gate | ARK_USDT | large_limit | state=2 | — | — | 0 | 1 | 0 |
| ARK | futures | Gate | ARK_USDT | large_limit | state=3 | — | — | 0 | 1 | 0 |
| ARK | futures | Hotcoin | ARKUSDT | orderbook | range=1 | — | — | 0 | 1 | 0 |
| ARK | futures | Hotcoin | ARKUSDT | orderbook | range=2 | — | — | 0 | 1 | 0 |
| ARK | futures | Hotcoin | ARKUSDT | taker | — | 2026-12-15 10:45:00 UTC | 2026-12-15 14:44:00 UTC | 240 | 0 | 0 |
| ARK | futures | Hotcoin | ARKUSDT | large_limit | state=2 | — | — | 0 | 1 | 0 |
| ARK | futures | Hotcoin | ARKUSDT | large_limit | state=3 | — | — | 0 | 1 | 0 |
| ARK | futures | Hyperliquid | ARK-USD | orderbook | range=1 | — | — | 0 | 1 | 0 |
| ARK | futures | Hyperliquid | ARK-USD | orderbook | range=2 | — | — | 0 | 1 | 0 |
| ARK | futures | Hyperliquid | ARK-USD | taker | — | — | — | 0 | 1 | 0 |
| ARK | futures | Hyperliquid | ARK-USD | large_limit | state=2 | — | — | 0 | 1 | 0 |
| ARK | futures | Hyperliquid | ARK-USD | large_limit | state=3 | — | — | 0 | 1 | 0 |
| ARK | futures | KuCoin | ARKUSDTM | orderbook | range=1 | 2026-12-15 10:45:00 UTC | 2026-12-15 14:44:00 UTC | 240 | 0 | 0 |
| ARK | futures | KuCoin | ARKUSDTM | orderbook | range=2 | 2026-12-15 10:45:00 UTC | 2026-12-15 14:44:00 UTC | 240 | 0 | 0 |
| ARK | futures | KuCoin | ARKUSDTM | taker | — | 2026-12-15 10:45:00 UTC | 2026-12-15 14:44:00 UTC | 117 | 0 | 0 |
| ARK | futures | KuCoin | ARKUSDTM | large_limit | state=2 | — | — | 0 | 1 | 0 |
| ARK | futures | KuCoin | ARKUSDTM | large_limit | state=3 | — | — | 0 | 1 | 0 |
| ARK | futures | LBank | ARKUSDT | orderbook | range=1 | 2026-12-15 10:45:00 UTC | 2026-12-15 14:44:00 UTC | 240 | 0 | 0 |
| ARK | futures | LBank | ARKUSDT | orderbook | range=2 | 2026-12-15 10:45:00 UTC | 2026-12-15 14:44:00 UTC | 240 | 0 | 0 |
| ARK | futures | LBank | ARKUSDT | taker | — | 2026-12-15 10:45:00 UTC | 2026-12-15 14:44:00 UTC | 239 | 0 | 0 |
| ARK | futures | LBank | ARKUSDT | large_limit | state=2 | — | — | 0 | 1 | 0 |
| ARK | futures | LBank | ARKUSDT | large_limit | state=3 | 2026-12-15 10:48:02 UTC | 2026-12-15 14:27:18 UTC | 44 | 1 | 0 |
| ARK | futures | MEXC | ARK_USDT | orderbook | range=1 | 2026-12-15 10:45:00 UTC | 2026-12-15 14:44:00 UTC | 240 | 0 | 0 |
| ARK | futures | MEXC | ARK_USDT | orderbook | range=2 | 2026-12-15 10:45:00 UTC | 2026-12-15 14:44:00 UTC | 240 | 0 | 0 |
| ARK | futures | MEXC | ARK_USDT | taker | — | 2026-12-15 10:45:00 UTC | 2026-12-15 14:44:00 UTC | 240 | 0 | 0 |
| ARK | futures | MEXC | ARK_USDT | large_limit | state=2 | — | — | 0 | 1 | 0 |
| ARK | futures | MEXC | ARK_USDT | large_limit | state=3 | 2026-12-15 14:27:17 UTC | 2026-12-15 14:27:17 UTC | 1 | 1 | 0 |
| ARK | futures | WhiteBIT | ARK_PERP | orderbook | range=1 | 2026-12-15 10:45:00 UTC | 2026-12-15 14:44:00 UTC | 240 | 0 | 0 |
| ARK | futures | WhiteBIT | ARK_PERP | orderbook | range=2 | 2026-12-15 10:45:00 UTC | 2026-12-15 14:44:00 UTC | 240 | 0 | 0 |
| ARK | futures | WhiteBIT | ARK_PERP | taker | — | 2026-12-15 10:45:00 UTC | 2026-12-15 14:44:00 UTC | 239 | 0 | 0 |
| ARK | futures | WhiteBIT | ARK_PERP | large_limit | state=2 | — | — | 0 | 1 | 4 |
| ARK | futures | WhiteBIT | ARK_PERP | large_limit | state=3 | — | — | 0 | 1 | 0 |
| POWER | spot | Binance Alpha | POWER_USDT | orderbook | range=1 | — | — | 0 | 1 | 0 |
| POWER | spot | Binance Alpha | POWER_USDT | orderbook | range=2 | — | — | 0 | 1 | 0 |
| POWER | spot | Binance Alpha | POWER_USDT | taker | — | 2026-12-15 11:30:00 UTC | 2026-12-15 15:29:00 UTC | 221 | 0 | 0 |
| POWER | spot | Binance Alpha | POWER_USDT | large_limit | state=2 | — | — | 0 | 1 | 0 |
| POWER | spot | Binance Alpha | POWER_USDT | large_limit | state=3 | — | — | 0 | 1 | 0 |
| POWER | spot | Binance Alpha | POWER_USDC | orderbook | range=1 | — | — | 0 | 1 | 0 |
| POWER | spot | Binance Alpha | POWER_USDC | orderbook | range=2 | — | — | 0 | 1 | 0 |
| POWER | spot | Binance Alpha | POWER_USDC | taker | — | 2026-12-15 11:35:00 UTC | 2026-12-15 15:28:00 UTC | 103 | 1 | 0 |
| POWER | spot | Binance Alpha | POWER_USDC | large_limit | state=2 | — | — | 0 | 1 | 0 |
| POWER | spot | Binance Alpha | POWER_USDC | large_limit | state=3 | — | — | 0 | 1 | 0 |
| POWER | spot | Bitget | POWERUSDT | orderbook | range=1 | 2026-12-15 11:30:00 UTC | 2026-12-15 15:29:00 UTC | 240 | 0 | 0 |
| POWER | spot | Bitget | POWERUSDT | orderbook | range=2 | 2026-12-15 11:30:00 UTC | 2026-12-15 15:29:00 UTC | 240 | 0 | 0 |
| POWER | spot | Bitget | POWERUSDT | taker | — | 2026-12-15 11:30:00 UTC | 2026-12-15 15:29:00 UTC | 223 | 0 | 0 |
| POWER | spot | Bitget | POWERUSDT | large_limit | state=2 | — | — | 0 | 1 | 0 |
| POWER | spot | Bitget | POWERUSDT | large_limit | state=3 | — | — | 0 | 1 | 0 |
| POWER | spot | Gate | POWER_USDT | orderbook | range=1 | 2026-12-15 11:30:00 UTC | 2026-12-15 15:29:00 UTC | 240 | 0 | 0 |
| POWER | spot | Gate | POWER_USDT | orderbook | range=2 | 2026-12-15 11:30:00 UTC | 2026-12-15 15:29:00 UTC | 240 | 0 | 0 |
| POWER | spot | Gate | POWER_USDT | taker | — | 2026-12-15 11:30:00 UTC | 2026-12-15 15:29:00 UTC | 214 | 0 | 0 |
| POWER | spot | Gate | POWER_USDT | large_limit | state=2 | — | — | 0 | 1 | 0 |
| POWER | spot | Gate | POWER_USDT | large_limit | state=3 | 2026-12-15 14:32:59 UTC | 2026-12-15 14:35:45 UTC | 5 | 1 | 0 |
| POWER | futures | Aster | POWERUSDT | orderbook | range=1 | 2026-12-15 11:30:00 UTC | 2026-12-15 15:29:00 UTC | 240 | 0 | 0 |
| POWER | futures | Aster | POWERUSDT | orderbook | range=2 | 2026-12-15 11:30:00 UTC | 2026-12-15 15:29:00 UTC | 240 | 0 | 0 |
| POWER | futures | Aster | POWERUSDT | taker | — | 2026-12-15 11:30:00 UTC | 2026-12-15 15:29:00 UTC | 179 | 0 | 0 |
| POWER | futures | Aster | POWERUSDT | large_limit | state=2 | — | — | 0 | 1 | 0 |
| POWER | futures | Aster | POWERUSDT | large_limit | state=3 | — | — | 0 | 1 | 0 |
| POWER | futures | Binance | POWERUSDT | orderbook | range=1 | 2026-12-15 11:30:00 UTC | 2026-12-15 15:29:00 UTC | 240 | 0 | 0 |
| POWER | futures | Binance | POWERUSDT | orderbook | range=2 | 2026-12-15 11:30:00 UTC | 2026-12-15 15:29:00 UTC | 240 | 0 | 0 |
| POWER | futures | Binance | POWERUSDT | taker | — | 2026-12-15 11:30:00 UTC | 2026-12-15 15:29:00 UTC | 240 | 0 | 0 |
| POWER | futures | Binance | POWERUSDT | large_limit | state=2 | — | — | 0 | 1 | 0 |
| POWER | futures | Binance | POWERUSDT | large_limit | state=3 | 2026-12-15 15:00:36 UTC | 2026-12-15 15:00:36 UTC | 1 | 1 | 0 |
| POWER | futures | BingX | POWER-USDT | orderbook | range=1 | 2026-12-15 11:30:00 UTC | 2026-12-15 15:29:00 UTC | 240 | 0 | 0 |
| POWER | futures | BingX | POWER-USDT | orderbook | range=2 | 2026-12-15 11:30:00 UTC | 2026-12-15 15:29:00 UTC | 240 | 0 | 0 |
| POWER | futures | BingX | POWER-USDT | taker | — | 2026-12-15 11:30:00 UTC | 2026-12-15 15:29:00 UTC | 240 | 0 | 0 |
| POWER | futures | BingX | POWER-USDT | large_limit | state=2 | — | — | 0 | 1 | 0 |
| POWER | futures | BingX | POWER-USDT | large_limit | state=3 | 2026-12-15 11:30:53 UTC | 2026-12-15 15:28:53 UTC | 104 | 0 | 0 |
| POWER | futures | Bitget | POWERUSDT_UMCBL | orderbook | range=1 | 2026-12-15 11:30:00 UTC | 2026-12-15 15:29:00 UTC | 240 | 0 | 0 |
| POWER | futures | Bitget | POWERUSDT_UMCBL | orderbook | range=2 | 2026-12-15 11:30:00 UTC | 2026-12-15 15:29:00 UTC | 240 | 0 | 0 |
| POWER | futures | Bitget | POWERUSDT_UMCBL | taker | — | 2026-12-15 11:30:00 UTC | 2026-12-15 15:29:00 UTC | 240 | 0 | 0 |
| POWER | futures | Bitget | POWERUSDT_UMCBL | large_limit | state=2 | — | — | 0 | 1 | 0 |
| POWER | futures | Bitget | POWERUSDT_UMCBL | large_limit | state=3 | — | — | 0 | 1 | 0 |
| POWER | futures | Bitunix | POWERUSDT | orderbook | range=1 | 2026-12-15 11:30:00 UTC | 2026-12-15 15:29:00 UTC | 240 | 0 | 0 |
| POWER | futures | Bitunix | POWERUSDT | orderbook | range=2 | 2026-12-15 11:30:00 UTC | 2026-12-15 15:29:00 UTC | 240 | 0 | 0 |
| POWER | futures | Bitunix | POWERUSDT | taker | — | 2026-12-15 11:30:00 UTC | 2026-12-15 15:29:00 UTC | 240 | 0 | 0 |
| POWER | futures | Bitunix | POWERUSDT | large_limit | state=2 | — | — | 0 | 1 | 0 |
| POWER | futures | Bitunix | POWERUSDT | large_limit | state=3 | — | — | 0 | 1 | 0 |
| POWER | futures | Bybit | POWERUSDT | orderbook | range=1 | 2026-12-15 11:30:00 UTC | 2026-12-15 15:29:00 UTC | 240 | 0 | 0 |
| POWER | futures | Bybit | POWERUSDT | orderbook | range=2 | 2026-12-15 11:30:00 UTC | 2026-12-15 15:29:00 UTC | 240 | 0 | 0 |
| POWER | futures | Bybit | POWERUSDT | taker | — | 2026-12-15 11:30:00 UTC | 2026-12-15 15:29:00 UTC | 240 | 0 | 0 |
| POWER | futures | Bybit | POWERUSDT | large_limit | state=2 | 2026-12-15 14:41:20 UTC | 2026-12-15 14:41:20 UTC | 1 | 1 | 0 |
| POWER | futures | Bybit | POWERUSDT | large_limit | state=3 | 2026-12-15 14:41:20 UTC | 2026-12-15 14:45:11 UTC | 7 | 1 | 0 |
| POWER | futures | Gate | POWER_USDT | orderbook | range=1 | 2026-12-15 11:30:00 UTC | 2026-12-15 15:29:00 UTC | 240 | 0 | 0 |
| POWER | futures | Gate | POWER_USDT | orderbook | range=2 | 2026-12-15 11:30:00 UTC | 2026-12-15 15:29:00 UTC | 240 | 0 | 0 |
| POWER | futures | Gate | POWER_USDT | taker | — | 2026-12-15 11:30:00 UTC | 2026-12-15 15:29:00 UTC | 235 | 0 | 0 |
| POWER | futures | Gate | POWER_USDT | large_limit | state=2 | — | — | 0 | 1 | 0 |
| POWER | futures | Gate | POWER_USDT | large_limit | state=3 | 2026-12-15 14:46:55 UTC | 2026-12-15 15:29:22 UTC | 2 | 1 | 0 |
| POWER | futures | Hotcoin | POWERUSDT | orderbook | range=1 | — | — | 0 | 1 | 0 |
| POWER | futures | Hotcoin | POWERUSDT | orderbook | range=2 | — | — | 0 | 1 | 0 |
| POWER | futures | Hotcoin | POWERUSDT | taker | — | 2026-12-15 11:30:00 UTC | 2026-12-15 15:29:00 UTC | 240 | 0 | 0 |
| POWER | futures | Hotcoin | POWERUSDT | large_limit | state=2 | — | — | 0 | 1 | 0 |
| POWER | futures | Hotcoin | POWERUSDT | large_limit | state=3 | — | — | 0 | 1 | 0 |
| POWER | futures | KuCoin | POWERUSDTM | orderbook | range=1 | 2026-12-15 11:30:00 UTC | 2026-12-15 15:29:00 UTC | 240 | 0 | 0 |
| POWER | futures | KuCoin | POWERUSDTM | orderbook | range=2 | 2026-12-15 11:30:00 UTC | 2026-12-15 15:29:00 UTC | 240 | 0 | 0 |
| POWER | futures | KuCoin | POWERUSDTM | taker | — | 2026-12-15 11:30:00 UTC | 2026-12-15 15:29:00 UTC | 240 | 0 | 0 |
| POWER | futures | KuCoin | POWERUSDTM | large_limit | state=2 | — | — | 0 | 1 | 0 |
| POWER | futures | KuCoin | POWERUSDTM | large_limit | state=3 | — | — | 0 | 1 | 0 |
| POWER | futures | LBank | POWERUSDT | orderbook | range=1 | 2026-12-15 11:30:00 UTC | 2026-12-15 15:29:00 UTC | 240 | 0 | 0 |
| POWER | futures | LBank | POWERUSDT | orderbook | range=2 | 2026-12-15 11:30:00 UTC | 2026-12-15 15:29:00 UTC | 240 | 0 | 0 |
| POWER | futures | LBank | POWERUSDT | taker | — | — | — | 0 | 1 | 0 |
| POWER | futures | LBank | POWERUSDT | large_limit | state=2 | — | — | 0 | 1 | 0 |
| POWER | futures | LBank | POWERUSDT | large_limit | state=3 | 2026-12-15 12:51:12 UTC | 2026-12-15 12:51:12 UTC | 1 | 1 | 0 |
| POWER | futures | MEXC | POWER_USDT | orderbook | range=1 | 2026-12-15 11:30:00 UTC | 2026-12-15 15:29:00 UTC | 240 | 0 | 0 |
| POWER | futures | MEXC | POWER_USDT | orderbook | range=2 | 2026-12-15 11:30:00 UTC | 2026-12-15 15:29:00 UTC | 240 | 0 | 0 |
| POWER | futures | MEXC | POWER_USDT | taker | — | 2026-12-15 11:30:00 UTC | 2026-12-15 15:29:00 UTC | 240 | 0 | 0 |
| POWER | futures | MEXC | POWER_USDT | large_limit | state=2 | — | — | 0 | 1 | 0 |
| POWER | futures | MEXC | POWER_USDT | large_limit | state=3 | — | — | 0 | 1 | 0 |
| BASED | spot | Binance Alpha | BASED_USDT | orderbook | range=1 | — | — | 0 | 1 | 0 |
| BASED | spot | Binance Alpha | BASED_USDT | orderbook | range=2 | — | — | 0 | 1 | 0 |
| BASED | spot | Binance Alpha | BASED_USDT | taker | — | 2026-12-15 14:20:00 UTC | 2026-12-15 18:14:00 UTC | 129 | 1 | 0 |
| BASED | spot | Binance Alpha | BASED_USDT | large_limit | state=2 | — | — | 0 | 1 | 0 |
| BASED | spot | Binance Alpha | BASED_USDT | large_limit | state=3 | — | — | 0 | 1 | 0 |
| BASED | spot | Binance Alpha | BASED_USDC | orderbook | range=1 | — | — | 0 | 1 | 0 |
| BASED | spot | Binance Alpha | BASED_USDC | orderbook | range=2 | — | — | 0 | 1 | 0 |
| BASED | spot | Binance Alpha | BASED_USDC | taker | — | 2026-12-15 14:20:00 UTC | 2026-12-15 18:14:00 UTC | 51 | 1 | 0 |
| BASED | spot | Binance Alpha | BASED_USDC | large_limit | state=2 | — | — | 0 | 1 | 0 |
| BASED | spot | Binance Alpha | BASED_USDC | large_limit | state=3 | — | — | 0 | 1 | 0 |
| BASED | spot | Bybit | BASEDUSDT | orderbook | range=1 | 2026-12-15 14:15:00 UTC | 2026-12-15 18:14:00 UTC | 240 | 0 | 0 |
| BASED | spot | Bybit | BASEDUSDT | orderbook | range=2 | 2026-12-15 14:15:00 UTC | 2026-12-15 18:14:00 UTC | 240 | 0 | 0 |
| BASED | spot | Bybit | BASEDUSDT | taker | — | 2026-12-15 14:16:00 UTC | 2026-12-15 18:14:00 UTC | 223 | 0 | 0 |
| BASED | spot | Bybit | BASEDUSDT | large_limit | state=2 | — | — | 0 | 1 | 0 |
| BASED | spot | Bybit | BASEDUSDT | large_limit | state=3 | — | — | 0 | 1 | 0 |
| BASED | spot | Crypto.com | BASED_USD | orderbook | range=1 | 2026-12-15 14:15:00 UTC | 2026-12-15 18:14:00 UTC | 240 | 0 | 0 |
| BASED | spot | Crypto.com | BASED_USD | orderbook | range=2 | 2026-12-15 14:15:00 UTC | 2026-12-15 18:14:00 UTC | 240 | 0 | 0 |
| BASED | spot | Crypto.com | BASED_USD | taker | — | — | — | 0 | 1 | 0 |
| BASED | spot | Crypto.com | BASED_USD | large_limit | state=2 | — | — | 0 | 1 | 0 |
| BASED | spot | Crypto.com | BASED_USD | large_limit | state=3 | — | — | 0 | 1 | 0 |
| BASED | spot | Kraken | BASED/USD | orderbook | range=1 | 2026-12-15 14:15:00 UTC | 2026-12-15 18:14:00 UTC | 240 | 0 | 0 |
| BASED | spot | Kraken | BASED/USD | orderbook | range=2 | 2026-12-15 14:15:00 UTC | 2026-12-15 18:14:00 UTC | 240 | 0 | 0 |
| BASED | spot | Kraken | BASED/USD | taker | — | 2026-12-15 14:15:00 UTC | 2026-12-15 18:14:00 UTC | 138 | 0 | 0 |
| BASED | spot | Kraken | BASED/USD | large_limit | state=2 | — | — | 0 | 1 | 0 |
| BASED | spot | Kraken | BASED/USD | large_limit | state=3 | — | — | 0 | 1 | 0 |
| BASED | spot | OKX | BASED-USDT | orderbook | range=1 | 2026-12-15 14:15:00 UTC | 2026-12-15 18:14:00 UTC | 240 | 0 | 0 |
| BASED | spot | OKX | BASED-USDT | orderbook | range=2 | 2026-12-15 14:15:00 UTC | 2026-12-15 18:14:00 UTC | 240 | 0 | 0 |
| BASED | spot | OKX | BASED-USDT | taker | — | 2026-12-15 14:15:00 UTC | 2026-12-15 18:14:00 UTC | 222 | 0 | 0 |
| BASED | spot | OKX | BASED-USDT | large_limit | state=2 | — | — | 0 | 1 | 0 |
| BASED | spot | OKX | BASED-USDT | large_limit | state=3 | — | — | 0 | 1 | 0 |
| BASED | futures | Aster | BASEDUSDT | orderbook | range=1 | 2026-12-15 14:15:00 UTC | 2026-12-15 18:14:00 UTC | 240 | 0 | 0 |
| BASED | futures | Aster | BASEDUSDT | orderbook | range=2 | 2026-12-15 14:15:00 UTC | 2026-12-15 18:14:00 UTC | 240 | 0 | 0 |
| BASED | futures | Aster | BASEDUSDT | taker | — | 2026-12-15 14:15:00 UTC | 2026-12-15 18:14:00 UTC | 60 | 0 | 0 |
| BASED | futures | Aster | BASEDUSDT | large_limit | state=2 | — | — | 0 | 1 | 0 |
| BASED | futures | Aster | BASEDUSDT | large_limit | state=3 | — | — | 0 | 1 | 0 |
| BASED | futures | Binance | BASEDUSDT | orderbook | range=1 | 2026-12-15 14:15:00 UTC | 2026-12-15 18:14:00 UTC | 240 | 0 | 0 |
| BASED | futures | Binance | BASEDUSDT | orderbook | range=2 | 2026-12-15 14:15:00 UTC | 2026-12-15 18:14:00 UTC | 240 | 0 | 0 |
| BASED | futures | Binance | BASEDUSDT | taker | — | 2026-12-15 14:15:00 UTC | 2026-12-15 18:14:00 UTC | 240 | 0 | 0 |
| BASED | futures | Binance | BASEDUSDT | large_limit | state=2 | — | — | 0 | 1 | 0 |
| BASED | futures | Binance | BASEDUSDT | large_limit | state=3 | — | — | 0 | 1 | 0 |
| BASED | futures | BingX | BASED-USDT | orderbook | range=1 | 2026-12-15 14:15:00 UTC | 2026-12-15 18:14:00 UTC | 240 | 0 | 0 |
| BASED | futures | BingX | BASED-USDT | orderbook | range=2 | 2026-12-15 14:15:00 UTC | 2026-12-15 18:14:00 UTC | 240 | 0 | 0 |
| BASED | futures | BingX | BASED-USDT | taker | — | 2026-12-15 14:15:00 UTC | 2026-12-15 18:14:00 UTC | 240 | 0 | 0 |
| BASED | futures | BingX | BASED-USDT | large_limit | state=2 | — | — | 0 | 1 | 0 |
| BASED | futures | BingX | BASED-USDT | large_limit | state=3 | 2026-12-15 14:55:08 UTC | 2026-12-15 18:13:39 UTC | 47 | 1 | 0 |
| BASED | futures | Bitget | BASEDUSDT_UMCBL | orderbook | range=1 | 2026-12-15 14:15:00 UTC | 2026-12-15 18:14:00 UTC | 240 | 0 | 0 |
| BASED | futures | Bitget | BASEDUSDT_UMCBL | orderbook | range=2 | 2026-12-15 14:15:00 UTC | 2026-12-15 18:14:00 UTC | 240 | 0 | 0 |
| BASED | futures | Bitget | BASEDUSDT_UMCBL | taker | — | 2026-12-15 14:15:00 UTC | 2026-12-15 18:14:00 UTC | 180 | 0 | 0 |
| BASED | futures | Bitget | BASEDUSDT_UMCBL | large_limit | state=2 | — | — | 0 | 1 | 0 |
| BASED | futures | Bitget | BASEDUSDT_UMCBL | large_limit | state=3 | — | — | 0 | 1 | 0 |
| BASED | futures | Bitunix | BASEDUSDT | orderbook | range=1 | 2026-12-15 14:15:00 UTC | 2026-12-15 18:14:00 UTC | 240 | 0 | 0 |
| BASED | futures | Bitunix | BASEDUSDT | orderbook | range=2 | 2026-12-15 14:15:00 UTC | 2026-12-15 18:14:00 UTC | 240 | 0 | 0 |
| BASED | futures | Bitunix | BASEDUSDT | taker | — | 2026-12-15 14:15:00 UTC | 2026-12-15 18:14:00 UTC | 240 | 0 | 0 |
| BASED | futures | Bitunix | BASEDUSDT | large_limit | state=2 | — | — | 0 | 1 | 0 |
| BASED | futures | Bitunix | BASEDUSDT | large_limit | state=3 | — | — | 0 | 1 | 0 |
| BASED | futures | Bybit | BASEDUSDT | orderbook | range=1 | 2026-12-15 14:15:00 UTC | 2026-12-15 18:14:00 UTC | 240 | 0 | 0 |
| BASED | futures | Bybit | BASEDUSDT | orderbook | range=2 | 2026-12-15 14:15:00 UTC | 2026-12-15 18:14:00 UTC | 240 | 0 | 0 |
| BASED | futures | Bybit | BASEDUSDT | taker | — | 2026-12-15 14:15:00 UTC | 2026-12-15 18:14:00 UTC | 231 | 0 | 0 |
| BASED | futures | Bybit | BASEDUSDT | large_limit | state=2 | — | — | 0 | 1 | 0 |
| BASED | futures | Bybit | BASEDUSDT | large_limit | state=3 | — | — | 0 | 1 | 0 |
| BASED | futures | Crypto.com | BASEDUSD-PERP | orderbook | range=1 | — | — | 0 | 1 | 0 |
| BASED | futures | Crypto.com | BASEDUSD-PERP | orderbook | range=2 | — | — | 0 | 1 | 0 |
| BASED | futures | Crypto.com | BASEDUSD-PERP | taker | — | — | — | 0 | 1 | 0 |
| BASED | futures | Crypto.com | BASEDUSD-PERP | large_limit | state=2 | — | — | 0 | 1 | 0 |
| BASED | futures | Crypto.com | BASEDUSD-PERP | large_limit | state=3 | — | — | 0 | 1 | 0 |
| BASED | futures | Extended | BASED-USD | orderbook | range=1 | — | — | 0 | 1 | 0 |
| BASED | futures | Extended | BASED-USD | orderbook | range=2 | — | — | 0 | 1 | 0 |
| BASED | futures | Extended | BASED-USD | taker | — | 2026-12-15 16:09:00 UTC | 2026-12-15 17:38:00 UTC | 3 | 1 | 0 |
| BASED | futures | Extended | BASED-USD | large_limit | state=2 | — | — | 0 | 1 | 0 |
| BASED | futures | Extended | BASED-USD | large_limit | state=3 | — | — | 0 | 1 | 0 |
| BASED | futures | Gate | BASED_USDT | orderbook | range=1 | 2026-12-15 14:15:00 UTC | 2026-12-15 18:14:00 UTC | 240 | 0 | 0 |
| BASED | futures | Gate | BASED_USDT | orderbook | range=2 | 2026-12-15 14:15:00 UTC | 2026-12-15 18:14:00 UTC | 240 | 0 | 0 |
| BASED | futures | Gate | BASED_USDT | taker | — | 2026-12-15 14:16:00 UTC | 2026-12-15 18:14:00 UTC | 227 | 0 | 0 |
| BASED | futures | Gate | BASED_USDT | large_limit | state=2 | — | — | 0 | 1 | 0 |
| BASED | futures | Gate | BASED_USDT | large_limit | state=3 | — | — | 0 | 1 | 0 |
| BASED | futures | Hotcoin | BASEDUSDT | orderbook | range=1 | — | — | 0 | 1 | 0 |
| BASED | futures | Hotcoin | BASEDUSDT | orderbook | range=2 | — | — | 0 | 1 | 0 |
| BASED | futures | Hotcoin | BASEDUSDT | taker | — | 2026-12-15 14:15:00 UTC | 2026-12-15 18:14:00 UTC | 240 | 0 | 0 |
| BASED | futures | Hotcoin | BASEDUSDT | large_limit | state=2 | — | — | 0 | 1 | 0 |
| BASED | futures | Hotcoin | BASEDUSDT | large_limit | state=3 | — | — | 0 | 1 | 0 |
| BASED | futures | KuCoin | BASEDUSDTM | orderbook | range=1 | 2026-12-15 14:15:00 UTC | 2026-12-15 18:14:00 UTC | 240 | 0 | 0 |
| BASED | futures | KuCoin | BASEDUSDTM | orderbook | range=2 | 2026-12-15 14:15:00 UTC | 2026-12-15 18:14:00 UTC | 240 | 0 | 0 |
| BASED | futures | KuCoin | BASEDUSDTM | taker | — | 2026-12-15 14:15:00 UTC | 2026-12-15 18:14:00 UTC | 240 | 0 | 0 |
| BASED | futures | KuCoin | BASEDUSDTM | large_limit | state=2 | — | — | 0 | 1 | 0 |
| BASED | futures | KuCoin | BASEDUSDTM | large_limit | state=3 | — | — | 0 | 1 | 0 |
| BASED | futures | LBank | BASEDUSDT | orderbook | range=1 | 2026-12-15 14:15:00 UTC | 2026-12-15 18:14:00 UTC | 240 | 0 | 0 |
| BASED | futures | LBank | BASEDUSDT | orderbook | range=2 | 2026-12-15 14:15:00 UTC | 2026-12-15 18:14:00 UTC | 240 | 0 | 0 |
| BASED | futures | LBank | BASEDUSDT | taker | — | — | — | 0 | 1 | 0 |
| BASED | futures | LBank | BASEDUSDT | large_limit | state=2 | — | — | 0 | 1 | 0 |
| BASED | futures | LBank | BASEDUSDT | large_limit | state=3 | 2026-12-15 14:23:03 UTC | 2026-12-15 18:14:19 UTC | 67 | 1 | 0 |
| BASED | futures | MEXC | BASED_USDT | orderbook | range=1 | 2026-12-15 14:15:00 UTC | 2026-12-15 18:14:00 UTC | 240 | 0 | 0 |
| BASED | futures | MEXC | BASED_USDT | orderbook | range=2 | 2026-12-15 14:15:00 UTC | 2026-12-15 18:14:00 UTC | 240 | 0 | 0 |
| BASED | futures | MEXC | BASED_USDT | taker | — | 2026-12-15 14:15:00 UTC | 2026-12-15 18:14:00 UTC | 240 | 0 | 0 |
| BASED | futures | MEXC | BASED_USDT | large_limit | state=2 | — | — | 0 | 1 | 0 |
| BASED | futures | MEXC | BASED_USDT | large_limit | state=3 | 2026-12-15 17:09:42 UTC | 2026-12-15 17:11:21 UTC | 2 | 1 | 0 |
| BASED | futures | OKX | BASED-USDT-SWAP | orderbook | range=1 | 2026-12-15 14:15:00 UTC | 2026-12-15 18:14:00 UTC | 240 | 0 | 0 |
| BASED | futures | OKX | BASED-USDT-SWAP | orderbook | range=2 | 2026-12-15 14:15:00 UTC | 2026-12-15 18:14:00 UTC | 240 | 0 | 0 |
| BASED | futures | OKX | BASED-USDT-SWAP | taker | — | 2026-12-15 14:15:00 UTC | 2026-12-15 18:14:00 UTC | 240 | 0 | 0 |
| BASED | futures | OKX | BASED-USDT-SWAP | large_limit | state=2 | — | — | 0 | 1 | 0 |
| BASED | futures | OKX | BASED-USDT-SWAP | large_limit | state=3 | — | — | 0 | 1 | 0 |
| BASED | futures | WhiteBIT | BASED_PERP | orderbook | range=1 | 2026-12-15 14:15:00 UTC | 2026-12-15 18:14:00 UTC | 240 | 0 | 0 |
| BASED | futures | WhiteBIT | BASED_PERP | orderbook | range=2 | 2026-12-15 14:15:00 UTC | 2026-12-15 18:14:00 UTC | 240 | 0 | 0 |
| BASED | futures | WhiteBIT | BASED_PERP | taker | — | 2026-12-15 14:15:00 UTC | 2026-12-15 18:14:00 UTC | 240 | 0 | 0 |
| BASED | futures | WhiteBIT | BASED_PERP | large_limit | state=2 | — | — | 0 | 1 | 0 |
| BASED | futures | WhiteBIT | BASED_PERP | large_limit | state=3 | 2026-12-15 17:27:12 UTC | 2026-12-15 17:27:12 UTC | 1 | 1 | 0 |
| CLO | spot | Binance Alpha | CLO_USDT | orderbook | range=1 | — | — | 0 | 1 | 0 |
| CLO | spot | Binance Alpha | CLO_USDT | orderbook | range=2 | — | — | 0 | 1 | 0 |
| CLO | spot | Binance Alpha | CLO_USDT | taker | — | 2026-12-16 00:17:00 UTC | 2026-12-16 03:59:00 UTC | 43 | 1 | 0 |
| CLO | spot | Binance Alpha | CLO_USDT | large_limit | state=2 | — | — | 0 | 1 | 0 |
| CLO | spot | Binance Alpha | CLO_USDT | large_limit | state=3 | — | — | 0 | 1 | 0 |
| CLO | spot | Binance Alpha | CLO_USDC | orderbook | range=1 | — | — | 0 | 1 | 0 |
| CLO | spot | Binance Alpha | CLO_USDC | orderbook | range=2 | — | — | 0 | 1 | 0 |
| CLO | spot | Binance Alpha | CLO_USDC | taker | — | 2026-12-16 01:37:00 UTC | 2026-12-16 01:37:00 UTC | 1 | 1 | 0 |
| CLO | spot | Binance Alpha | CLO_USDC | large_limit | state=2 | — | — | 0 | 1 | 0 |
| CLO | spot | Binance Alpha | CLO_USDC | large_limit | state=3 | — | — | 0 | 1 | 0 |
| CLO | futures | Aster | CLOUSDT | orderbook | range=1 | 2026-12-16 00:00:00 UTC | 2026-12-16 03:59:00 UTC | 240 | 0 | 0 |
| CLO | futures | Aster | CLOUSDT | orderbook | range=2 | 2026-12-16 00:00:00 UTC | 2026-12-16 03:59:00 UTC | 240 | 0 | 0 |
| CLO | futures | Aster | CLOUSDT | taker | — | 2026-12-16 02:31:00 UTC | 2026-12-16 03:35:00 UTC | 12 | 1 | 0 |
| CLO | futures | Aster | CLOUSDT | large_limit | state=2 | — | — | 0 | 1 | 0 |
| CLO | futures | Aster | CLOUSDT | large_limit | state=3 | — | — | 0 | 1 | 0 |
| CLO | futures | Binance | CLOUSDT | orderbook | range=1 | 2026-12-16 00:00:00 UTC | 2026-12-16 03:59:00 UTC | 240 | 0 | 0 |
| CLO | futures | Binance | CLOUSDT | orderbook | range=2 | 2026-12-16 00:00:00 UTC | 2026-12-16 03:59:00 UTC | 240 | 0 | 0 |
| CLO | futures | Binance | CLOUSDT | taker | — | 2026-12-16 00:00:00 UTC | 2026-12-16 03:59:00 UTC | 239 | 0 | 0 |
| CLO | futures | Binance | CLOUSDT | large_limit | state=2 | — | — | 0 | 1 | 0 |
| CLO | futures | Binance | CLOUSDT | large_limit | state=3 | — | — | 0 | 1 | 0 |
| CLO | futures | BingX | CLO-USDT | orderbook | range=1 | 2026-12-16 00:00:00 UTC | 2026-12-16 03:59:00 UTC | 240 | 0 | 0 |
| CLO | futures | BingX | CLO-USDT | orderbook | range=2 | 2026-12-16 00:00:00 UTC | 2026-12-16 03:59:00 UTC | 240 | 0 | 0 |
| CLO | futures | BingX | CLO-USDT | taker | — | 2026-12-16 00:00:00 UTC | 2026-12-16 03:59:00 UTC | 240 | 0 | 0 |
| CLO | futures | BingX | CLO-USDT | large_limit | state=2 | — | — | 0 | 1 | 0 |
| CLO | futures | BingX | CLO-USDT | large_limit | state=3 | — | — | 0 | 1 | 0 |
| CLO | futures | Bitunix | CLOUSDT | orderbook | range=1 | 2026-12-16 00:00:00 UTC | 2026-12-16 03:59:00 UTC | 240 | 0 | 0 |
| CLO | futures | Bitunix | CLOUSDT | orderbook | range=2 | 2026-12-16 00:00:00 UTC | 2026-12-16 03:59:00 UTC | 240 | 0 | 0 |
| CLO | futures | Bitunix | CLOUSDT | taker | — | 2026-12-16 00:00:00 UTC | 2026-12-16 03:59:00 UTC | 240 | 0 | 0 |
| CLO | futures | Bitunix | CLOUSDT | large_limit | state=2 | — | — | 0 | 1 | 0 |
| CLO | futures | Bitunix | CLOUSDT | large_limit | state=3 | — | — | 0 | 1 | 0 |
| CLO | futures | Bybit | CLOUSDT | orderbook | range=1 | 2026-12-16 00:00:00 UTC | 2026-12-16 03:59:00 UTC | 240 | 0 | 0 |
| CLO | futures | Bybit | CLOUSDT | orderbook | range=2 | 2026-12-16 00:00:00 UTC | 2026-12-16 03:59:00 UTC | 240 | 0 | 0 |
| CLO | futures | Bybit | CLOUSDT | taker | — | 2026-12-16 00:00:00 UTC | 2026-12-16 03:59:00 UTC | 164 | 0 | 0 |
| CLO | futures | Bybit | CLOUSDT | large_limit | state=2 | — | — | 0 | 1 | 0 |
| CLO | futures | Bybit | CLOUSDT | large_limit | state=3 | — | — | 0 | 1 | 0 |
| CLO | futures | Gate | CLO_USDT | orderbook | range=1 | 2026-12-16 00:00:00 UTC | 2026-12-16 03:59:00 UTC | 240 | 0 | 0 |
| CLO | futures | Gate | CLO_USDT | orderbook | range=2 | 2026-12-16 00:00:00 UTC | 2026-12-16 03:59:00 UTC | 240 | 0 | 0 |
| CLO | futures | Gate | CLO_USDT | taker | — | 2026-12-16 00:06:00 UTC | 2026-12-16 03:58:00 UTC | 31 | 1 | 0 |
| CLO | futures | Gate | CLO_USDT | large_limit | state=2 | — | — | 0 | 1 | 0 |
| CLO | futures | Gate | CLO_USDT | large_limit | state=3 | — | — | 0 | 1 | 0 |
| CLO | futures | Hotcoin | CLOUSDT | orderbook | range=1 | — | — | 0 | 1 | 0 |
| CLO | futures | Hotcoin | CLOUSDT | orderbook | range=2 | — | — | 0 | 1 | 0 |
| CLO | futures | Hotcoin | CLOUSDT | taker | — | — | — | 0 | 1 | 0 |
| CLO | futures | Hotcoin | CLOUSDT | large_limit | state=2 | — | — | 0 | 1 | 0 |
| CLO | futures | Hotcoin | CLOUSDT | large_limit | state=3 | — | — | 0 | 1 | 0 |
| CLO | futures | KuCoin | CLOUSDTM | orderbook | range=1 | 2026-12-16 00:00:00 UTC | 2026-12-16 03:59:00 UTC | 240 | 0 | 0 |
| CLO | futures | KuCoin | CLOUSDTM | orderbook | range=2 | 2026-12-16 00:00:00 UTC | 2026-12-16 03:59:00 UTC | 240 | 0 | 0 |
| CLO | futures | KuCoin | CLOUSDTM | taker | — | 2026-12-16 00:00:00 UTC | 2026-12-16 03:59:00 UTC | 239 | 0 | 0 |
| CLO | futures | KuCoin | CLOUSDTM | large_limit | state=2 | — | — | 0 | 1 | 0 |
| CLO | futures | KuCoin | CLOUSDTM | large_limit | state=3 | — | — | 0 | 1 | 0 |
| CLO | futures | MEXC | CLO_USDT | orderbook | range=1 | 2026-12-16 00:00:00 UTC | 2026-12-16 03:59:00 UTC | 240 | 0 | 0 |
| CLO | futures | MEXC | CLO_USDT | orderbook | range=2 | 2026-12-16 00:00:00 UTC | 2026-12-16 03:59:00 UTC | 240 | 0 | 0 |
| CLO | futures | MEXC | CLO_USDT | taker | — | 2026-12-16 00:00:00 UTC | 2026-12-16 03:59:00 UTC | 240 | 0 | 0 |
| CLO | futures | MEXC | CLO_USDT | large_limit | state=2 | — | — | 0 | 1 | 0 |
| CLO | futures | MEXC | CLO_USDT | large_limit | state=3 | — | — | 0 | 1 | 0 |
| SENT | spot | Binance | SENTUSDT | orderbook | range=1 | 2026-12-16 07:45:00 UTC | 2026-12-16 11:44:00 UTC | 240 | 0 | 0 |
| SENT | spot | Binance | SENTUSDT | orderbook | range=2 | 2026-12-16 07:45:00 UTC | 2026-12-16 11:44:00 UTC | 240 | 0 | 0 |
| SENT | spot | Binance | SENTUSDT | taker | — | 2026-12-16 07:45:00 UTC | 2026-12-16 11:44:00 UTC | 233 | 0 | 0 |
| SENT | spot | Binance | SENTUSDT | large_limit | state=2 | — | — | 0 | 1 | 0 |
| SENT | spot | Binance | SENTUSDT | large_limit | state=3 | — | — | 0 | 1 | 0 |
| SENT | spot | Bitget | SENTUSDT | orderbook | range=1 | 2026-12-16 07:45:00 UTC | 2026-12-16 11:44:00 UTC | 240 | 0 | 0 |
| SENT | spot | Bitget | SENTUSDT | orderbook | range=2 | 2026-12-16 07:45:00 UTC | 2026-12-16 11:44:00 UTC | 240 | 0 | 0 |
| SENT | spot | Bitget | SENTUSDT | taker | — | 2026-12-16 07:46:00 UTC | 2026-12-16 11:44:00 UTC | 152 | 0 | 0 |
| SENT | spot | Bitget | SENTUSDT | large_limit | state=2 | — | — | 0 | 1 | 0 |
| SENT | spot | Bitget | SENTUSDT | large_limit | state=3 | — | — | 0 | 1 | 0 |
| SENT | spot | Bybit | SENTUSDT | orderbook | range=1 | 2026-12-16 07:45:00 UTC | 2026-12-16 11:44:00 UTC | 240 | 0 | 0 |
| SENT | spot | Bybit | SENTUSDT | orderbook | range=2 | 2026-12-16 07:45:00 UTC | 2026-12-16 11:44:00 UTC | 240 | 0 | 0 |
| SENT | spot | Bybit | SENTUSDT | taker | — | 2026-12-16 07:45:00 UTC | 2026-12-16 11:44:00 UTC | 198 | 0 | 0 |
| SENT | spot | Bybit | SENTUSDT | large_limit | state=2 | — | — | 0 | 1 | 0 |
| SENT | spot | Bybit | SENTUSDT | large_limit | state=3 | — | — | 0 | 1 | 0 |
| SENT | spot | Coinbase | SENT-USD | orderbook | range=1 | 2026-12-16 07:45:00 UTC | 2026-12-16 11:44:00 UTC | 240 | 0 | 0 |
| SENT | spot | Coinbase | SENT-USD | orderbook | range=2 | 2026-12-16 07:45:00 UTC | 2026-12-16 11:44:00 UTC | 240 | 0 | 0 |
| SENT | spot | Coinbase | SENT-USD | taker | — | 2026-12-16 07:45:00 UTC | 2026-12-16 11:42:00 UTC | 153 | 0 | 0 |
| SENT | spot | Coinbase | SENT-USD | large_limit | state=2 | — | — | 0 | 1 | 0 |
| SENT | spot | Coinbase | SENT-USD | large_limit | state=3 | — | — | 0 | 1 | 0 |
| SENT | spot | Crypto.com | SENT_USD | orderbook | range=1 | 2026-12-16 07:45:00 UTC | 2026-12-16 11:44:00 UTC | 240 | 0 | 0 |
| SENT | spot | Crypto.com | SENT_USD | orderbook | range=2 | 2026-12-16 07:45:00 UTC | 2026-12-16 11:44:00 UTC | 240 | 0 | 0 |
| SENT | spot | Crypto.com | SENT_USD | taker | — | — | — | 0 | 1 | 0 |
| SENT | spot | Crypto.com | SENT_USD | large_limit | state=2 | — | — | 0 | 1 | 0 |
| SENT | spot | Crypto.com | SENT_USD | large_limit | state=3 | — | — | 0 | 1 | 0 |
| SENT | spot | Gate | SENT_USDT | orderbook | range=1 | 2026-12-16 07:45:00 UTC | 2026-12-16 11:44:00 UTC | 240 | 0 | 0 |
| SENT | spot | Gate | SENT_USDT | orderbook | range=2 | 2026-12-16 07:45:00 UTC | 2026-12-16 11:44:00 UTC | 240 | 0 | 0 |
| SENT | spot | Gate | SENT_USDT | taker | — | 2026-12-16 07:46:00 UTC | 2026-12-16 11:44:00 UTC | 166 | 0 | 0 |
| SENT | spot | Gate | SENT_USDT | large_limit | state=2 | — | — | 0 | 1 | 0 |
| SENT | spot | Gate | SENT_USDT | large_limit | state=3 | — | — | 0 | 1 | 0 |
| SENT | spot | Kraken | SENT/USD | orderbook | range=1 | 2026-12-16 07:45:00 UTC | 2026-12-16 11:44:00 UTC | 240 | 0 | 0 |
| SENT | spot | Kraken | SENT/USD | orderbook | range=2 | 2026-12-16 07:45:00 UTC | 2026-12-16 11:44:00 UTC | 240 | 0 | 0 |
| SENT | spot | Kraken | SENT/USD | taker | — | 2026-12-16 07:53:00 UTC | 2026-12-16 11:44:00 UTC | 119 | 1 | 0 |
| SENT | spot | Kraken | SENT/USD | large_limit | state=2 | — | — | 0 | 1 | 0 |
| SENT | spot | Kraken | SENT/USD | large_limit | state=3 | — | — | 0 | 1 | 0 |
| SENT | spot | OKX | SENT-USDT | orderbook | range=1 | 2026-12-16 07:45:00 UTC | 2026-12-16 11:44:00 UTC | 240 | 0 | 0 |
| SENT | spot | OKX | SENT-USDT | orderbook | range=2 | 2026-12-16 07:45:00 UTC | 2026-12-16 11:44:00 UTC | 240 | 0 | 0 |
| SENT | spot | OKX | SENT-USDT | taker | — | 2026-12-16 07:45:00 UTC | 2026-12-16 11:44:00 UTC | 188 | 0 | 0 |
| SENT | spot | OKX | SENT-USDT | large_limit | state=2 | — | — | 0 | 1 | 0 |
| SENT | spot | OKX | SENT-USDT | large_limit | state=3 | — | — | 0 | 1 | 0 |
| SENT | spot | Upbit | SENT-USDT | orderbook | range=1 | — | — | 0 | 1 | 0 |
| SENT | spot | Upbit | SENT-USDT | orderbook | range=2 | — | — | 0 | 1 | 0 |
| SENT | spot | Upbit | SENT-USDT | taker | — | — | — | 0 | 1 | 0 |
| SENT | spot | Upbit | SENT-USDT | large_limit | state=2 | — | — | 0 | 1 | 0 |
| SENT | spot | Upbit | SENT-USDT | large_limit | state=3 | — | — | 0 | 1 | 0 |
| SENT | spot | Upbit | SENT-KRW | orderbook | range=1 | 2026-12-16 07:45:00 UTC | 2026-12-16 11:44:00 UTC | 240 | 0 | 0 |
| SENT | spot | Upbit | SENT-KRW | orderbook | range=2 | 2026-12-16 07:45:00 UTC | 2026-12-16 11:44:00 UTC | 240 | 0 | 0 |
| SENT | spot | Upbit | SENT-KRW | taker | — | 2026-12-16 07:48:00 UTC | 2026-12-16 11:44:00 UTC | 59 | 1 | 0 |
| SENT | spot | Upbit | SENT-KRW | large_limit | state=2 | — | — | 0 | 1 | 0 |
| SENT | spot | Upbit | SENT-KRW | large_limit | state=3 | — | — | 0 | 1 | 0 |
| SENT | futures | Aster | SENTUSDT | orderbook | range=1 | 2026-12-16 07:45:00 UTC | 2026-12-16 11:44:00 UTC | 240 | 0 | 0 |
| SENT | futures | Aster | SENTUSDT | orderbook | range=2 | 2026-12-16 07:45:00 UTC | 2026-12-16 11:44:00 UTC | 240 | 0 | 0 |
| SENT | futures | Aster | SENTUSDT | taker | — | 2026-12-16 07:52:00 UTC | 2026-12-16 11:41:00 UTC | 58 | 1 | 0 |
| SENT | futures | Aster | SENTUSDT | large_limit | state=2 | — | — | 0 | 1 | 0 |
| SENT | futures | Aster | SENTUSDT | large_limit | state=3 | — | — | 0 | 1 | 0 |
| SENT | futures | Binance | SENTUSDT | orderbook | range=1 | 2026-12-16 07:45:00 UTC | 2026-12-16 11:44:00 UTC | 240 | 0 | 0 |
| SENT | futures | Binance | SENTUSDT | orderbook | range=2 | 2026-12-16 07:45:00 UTC | 2026-12-16 11:44:00 UTC | 240 | 0 | 0 |
| SENT | futures | Binance | SENTUSDT | taker | — | 2026-12-16 07:45:00 UTC | 2026-12-16 11:44:00 UTC | 240 | 0 | 0 |
| SENT | futures | Binance | SENTUSDT | large_limit | state=2 | — | — | 0 | 1 | 0 |
| SENT | futures | Binance | SENTUSDT | large_limit | state=3 | 2026-12-16 10:42:46 UTC | 2026-12-16 11:42:38 UTC | 8 | 1 | 0 |
| SENT | futures | BingX | SENT-USDT | orderbook | range=1 | 2026-12-16 07:45:00 UTC | 2026-12-16 11:44:00 UTC | 240 | 0 | 0 |
| SENT | futures | BingX | SENT-USDT | orderbook | range=2 | 2026-12-16 07:45:00 UTC | 2026-12-16 11:44:00 UTC | 240 | 0 | 0 |
| SENT | futures | BingX | SENT-USDT | taker | — | 2026-12-16 07:45:00 UTC | 2026-12-16 11:44:00 UTC | 240 | 0 | 0 |
| SENT | futures | BingX | SENT-USDT | large_limit | state=2 | — | — | 0 | 1 | 0 |
| SENT | futures | BingX | SENT-USDT | large_limit | state=3 | 2026-12-16 07:45:24 UTC | 2026-12-16 11:43:38 UTC | 300 | 0 | 0 |
| SENT | futures | Bitget | SENTUSDT_UMCBL | orderbook | range=1 | 2026-12-16 07:45:00 UTC | 2026-12-16 11:44:00 UTC | 240 | 0 | 0 |
| SENT | futures | Bitget | SENTUSDT_UMCBL | orderbook | range=2 | 2026-12-16 07:45:00 UTC | 2026-12-16 11:44:00 UTC | 240 | 0 | 0 |
| SENT | futures | Bitget | SENTUSDT_UMCBL | taker | — | 2026-12-16 07:45:00 UTC | 2026-12-16 11:44:00 UTC | 191 | 0 | 0 |
| SENT | futures | Bitget | SENTUSDT_UMCBL | large_limit | state=2 | — | — | 0 | 1 | 0 |
| SENT | futures | Bitget | SENTUSDT_UMCBL | large_limit | state=3 | — | — | 0 | 1 | 0 |
| SENT | futures | Bitunix | SENTUSDT | orderbook | range=1 | 2026-12-16 07:45:00 UTC | 2026-12-16 11:44:00 UTC | 240 | 0 | 0 |
| SENT | futures | Bitunix | SENTUSDT | orderbook | range=2 | 2026-12-16 07:45:00 UTC | 2026-12-16 11:44:00 UTC | 240 | 0 | 0 |
| SENT | futures | Bitunix | SENTUSDT | taker | — | 2026-12-16 07:45:00 UTC | 2026-12-16 11:44:00 UTC | 240 | 0 | 0 |
| SENT | futures | Bitunix | SENTUSDT | large_limit | state=2 | — | — | 0 | 1 | 0 |
| SENT | futures | Bitunix | SENTUSDT | large_limit | state=3 | 2026-12-16 07:45:27 UTC | 2026-12-16 11:44:35 UTC | 398 | 0 | 0 |
| SENT | futures | Bybit | SENTUSDT | orderbook | range=1 | 2026-12-16 07:45:00 UTC | 2026-12-16 11:44:00 UTC | 240 | 0 | 0 |
| SENT | futures | Bybit | SENTUSDT | orderbook | range=2 | 2026-12-16 07:45:00 UTC | 2026-12-16 11:44:00 UTC | 240 | 0 | 0 |
| SENT | futures | Bybit | SENTUSDT | taker | — | 2026-12-16 07:45:00 UTC | 2026-12-16 11:44:00 UTC | 235 | 0 | 0 |
| SENT | futures | Bybit | SENTUSDT | large_limit | state=2 | — | — | 0 | 1 | 0 |
| SENT | futures | Bybit | SENTUSDT | large_limit | state=3 | 2026-12-16 07:45:56 UTC | 2026-12-16 09:57:20 UTC | 208 | 0 | 0 |
| SENT | futures | Crypto.com | SENTUSD-PERP | orderbook | range=1 | — | — | 0 | 1 | 0 |
| SENT | futures | Crypto.com | SENTUSD-PERP | orderbook | range=2 | — | — | 0 | 1 | 0 |
| SENT | futures | Crypto.com | SENTUSD-PERP | taker | — | — | — | 0 | 1 | 0 |
| SENT | futures | Crypto.com | SENTUSD-PERP | large_limit | state=2 | — | — | 0 | 1 | 0 |
| SENT | futures | Crypto.com | SENTUSD-PERP | large_limit | state=3 | — | — | 0 | 1 | 0 |
| SENT | futures | Gate | SENT_USDT | orderbook | range=1 | 2026-12-16 07:45:00 UTC | 2026-12-16 11:44:00 UTC | 240 | 0 | 0 |
| SENT | futures | Gate | SENT_USDT | orderbook | range=2 | 2026-12-16 07:45:00 UTC | 2026-12-16 11:44:00 UTC | 240 | 0 | 0 |
| SENT | futures | Gate | SENT_USDT | taker | — | 2026-12-16 07:45:00 UTC | 2026-12-16 11:44:00 UTC | 142 | 0 | 0 |
| SENT | futures | Gate | SENT_USDT | large_limit | state=2 | — | — | 0 | 1 | 0 |
| SENT | futures | Gate | SENT_USDT | large_limit | state=3 | — | — | 0 | 1 | 0 |
| SENT | futures | Hotcoin | SENTUSDT | orderbook | range=1 | — | — | 0 | 1 | 0 |
| SENT | futures | Hotcoin | SENTUSDT | orderbook | range=2 | — | — | 0 | 1 | 0 |
| SENT | futures | Hotcoin | SENTUSDT | taker | — | 2026-12-16 07:45:00 UTC | 2026-12-16 11:44:00 UTC | 240 | 0 | 0 |
| SENT | futures | Hotcoin | SENTUSDT | large_limit | state=2 | — | — | 0 | 1 | 0 |
| SENT | futures | Hotcoin | SENTUSDT | large_limit | state=3 | — | — | 0 | 1 | 0 |
| SENT | futures | KuCoin | SENTUSDTM | orderbook | range=1 | 2026-12-16 07:45:00 UTC | 2026-12-16 11:44:00 UTC | 240 | 0 | 0 |
| SENT | futures | KuCoin | SENTUSDTM | orderbook | range=2 | 2026-12-16 07:45:00 UTC | 2026-12-16 11:44:00 UTC | 240 | 0 | 0 |
| SENT | futures | KuCoin | SENTUSDTM | taker | — | 2026-12-16 07:45:00 UTC | 2026-12-16 11:44:00 UTC | 198 | 0 | 0 |
| SENT | futures | KuCoin | SENTUSDTM | large_limit | state=2 | — | — | 0 | 1 | 0 |
| SENT | futures | KuCoin | SENTUSDTM | large_limit | state=3 | 2026-12-16 08:04:38 UTC | 2026-12-16 10:45:45 UTC | 14 | 1 | 0 |
| SENT | futures | LBank | SENTUSDT | orderbook | range=1 | 2026-12-16 07:45:00 UTC | 2026-12-16 11:44:00 UTC | 240 | 0 | 0 |
| SENT | futures | LBank | SENTUSDT | orderbook | range=2 | 2026-12-16 07:45:00 UTC | 2026-12-16 11:44:00 UTC | 240 | 0 | 0 |
| SENT | futures | LBank | SENTUSDT | taker | — | — | — | 0 | 1 | 0 |
| SENT | futures | LBank | SENTUSDT | large_limit | state=2 | — | — | 0 | 1 | 0 |
| SENT | futures | LBank | SENTUSDT | large_limit | state=3 | 2026-12-16 07:49:37 UTC | 2026-12-16 11:43:16 UTC | 168 | 1 | 0 |
| SENT | futures | MEXC | SENT_USDT | orderbook | range=1 | 2026-12-16 07:45:00 UTC | 2026-12-16 11:44:00 UTC | 240 | 0 | 0 |
| SENT | futures | MEXC | SENT_USDT | orderbook | range=2 | 2026-12-16 07:45:00 UTC | 2026-12-16 11:44:00 UTC | 240 | 0 | 0 |
| SENT | futures | MEXC | SENT_USDT | taker | — | 2026-12-16 07:45:00 UTC | 2026-12-16 11:44:00 UTC | 240 | 0 | 0 |
| SENT | futures | MEXC | SENT_USDT | large_limit | state=2 | — | — | 0 | 1 | 0 |
| SENT | futures | MEXC | SENT_USDT | large_limit | state=3 | 2026-12-16 10:48:50 UTC | 2026-12-16 11:33:05 UTC | 5 | 1 | 0 |
| SENT | futures | OKX | SENT-USDT-SWAP | orderbook | range=1 | 2026-12-16 07:45:00 UTC | 2026-12-16 11:44:00 UTC | 240 | 0 | 3 |
| SENT | futures | OKX | SENT-USDT-SWAP | orderbook | range=2 | 2026-12-16 07:45:00 UTC | 2026-12-16 11:44:00 UTC | 240 | 0 | 0 |
| SENT | futures | OKX | SENT-USDT-SWAP | taker | — | 2026-12-16 07:45:00 UTC | 2026-12-16 11:44:00 UTC | 233 | 0 | 0 |
| SENT | futures | OKX | SENT-USDT-SWAP | large_limit | state=2 | — | — | 0 | 1 | 0 |
| SENT | futures | OKX | SENT-USDT-SWAP | large_limit | state=3 | 2026-12-16 11:08:54 UTC | 2026-12-16 11:10:56 UTC | 2 | 1 | 0 |
| SENT | futures | WhiteBIT | SENT_PERP | orderbook | range=1 | 2026-12-16 07:45:00 UTC | 2026-12-16 11:44:00 UTC | 240 | 0 | 0 |
| SENT | futures | WhiteBIT | SENT_PERP | orderbook | range=2 | 2026-12-16 07:45:00 UTC | 2026-12-16 11:44:00 UTC | 240 | 0 | 0 |
| SENT | futures | WhiteBIT | SENT_PERP | taker | — | 2026-12-16 07:45:00 UTC | 2026-12-16 11:44:00 UTC | 240 | 0 | 0 |
| SENT | futures | WhiteBIT | SENT_PERP | large_limit | state=2 | — | — | 0 | 1 | 0 |
| SENT | futures | WhiteBIT | SENT_PERP | large_limit | state=3 | 2026-12-16 10:57:24 UTC | 2026-12-16 10:58:18 UTC | 2 | 1 | 0 |
| AGENC | futures | BingX | AGENC-USDT | orderbook | range=1 | 2026-12-16 09:29:00 UTC | 2026-12-16 13:14:00 UTC | 226 | 1 | 0 |
| AGENC | futures | BingX | AGENC-USDT | orderbook | range=2 | 2026-12-16 09:29:00 UTC | 2026-12-16 13:14:00 UTC | 226 | 1 | 0 |
| AGENC | futures | BingX | AGENC-USDT | taker | — | 2026-12-16 09:15:00 UTC | 2026-12-16 13:14:00 UTC | 240 | 0 | 0 |
| AGENC | futures | BingX | AGENC-USDT | large_limit | state=2 | — | — | 0 | 1 | 0 |
| AGENC | futures | BingX | AGENC-USDT | large_limit | state=3 | 2026-12-16 09:56:25 UTC | 2026-12-16 13:14:40 UTC | 174 | 1 | 0 |
| AGENC | futures | MEXC | AGENC_USDT | orderbook | range=1 | — | — | 0 | 1 | 0 |
| AGENC | futures | MEXC | AGENC_USDT | orderbook | range=2 | — | — | 0 | 1 | 0 |
| AGENC | futures | MEXC | AGENC_USDT | taker | — | — | — | 0 | 1 | 0 |
| AGENC | futures | MEXC | AGENC_USDT | large_limit | state=2 | — | — | 0 | 1 | 0 |
| AGENC | futures | MEXC | AGENC_USDT | large_limit | state=3 | — | — | 0 | 1 | 0 |
| AGENC | spot | none | — | not_supported | — | — | — | 0 | 0 | 0 |
| B2 | spot | Binance Alpha | B2_USDT | orderbook | range=1 | — | — | 0 | 1 | 0 |
| B2 | spot | Binance Alpha | B2_USDT | orderbook | range=2 | — | — | 0 | 1 | 0 |
| B2 | spot | Binance Alpha | B2_USDT | taker | — | 2026-12-16 12:30:00 UTC | 2026-12-16 16:29:00 UTC | 233 | 0 | 0 |
| B2 | spot | Binance Alpha | B2_USDT | large_limit | state=2 | — | — | 0 | 1 | 0 |
| B2 | spot | Binance Alpha | B2_USDT | large_limit | state=3 | — | — | 0 | 1 | 0 |
| B2 | spot | Binance Alpha | B2_USDC | orderbook | range=1 | — | — | 0 | 1 | 0 |
| B2 | spot | Binance Alpha | B2_USDC | orderbook | range=2 | — | — | 0 | 1 | 0 |
| B2 | spot | Binance Alpha | B2_USDC | taker | — | 2026-12-16 12:32:00 UTC | 2026-12-16 16:29:00 UTC | 98 | 1 | 0 |
| B2 | spot | Binance Alpha | B2_USDC | large_limit | state=2 | — | — | 0 | 1 | 0 |
| B2 | spot | Binance Alpha | B2_USDC | large_limit | state=3 | — | — | 0 | 1 | 0 |
| B2 | spot | Bitget | B2USDT | orderbook | range=1 | 2026-12-16 12:30:00 UTC | 2026-12-16 16:29:00 UTC | 240 | 0 | 0 |
| B2 | spot | Bitget | B2USDT | orderbook | range=2 | 2026-12-16 12:30:00 UTC | 2026-12-16 16:29:00 UTC | 240 | 0 | 0 |
| B2 | spot | Bitget | B2USDT | taker | — | 2026-12-16 12:31:00 UTC | 2026-12-16 16:29:00 UTC | 130 | 0 | 0 |
| B2 | spot | Bitget | B2USDT | large_limit | state=2 | — | — | 0 | 1 | 0 |
| B2 | spot | Bitget | B2USDT | large_limit | state=3 | — | — | 0 | 1 | 0 |
| B2 | spot | Gate | B2_USDT | orderbook | range=1 | 2026-12-16 12:30:00 UTC | 2026-12-16 16:29:00 UTC | 240 | 0 | 0 |
| B2 | spot | Gate | B2_USDT | orderbook | range=2 | 2026-12-16 12:30:00 UTC | 2026-12-16 16:29:00 UTC | 240 | 0 | 0 |
| B2 | spot | Gate | B2_USDT | taker | — | 2026-12-16 12:30:00 UTC | 2026-12-16 16:29:00 UTC | 108 | 0 | 0 |
| B2 | spot | Gate | B2_USDT | large_limit | state=2 | — | — | 0 | 1 | 0 |
| B2 | spot | Gate | B2_USDT | large_limit | state=3 | — | — | 0 | 1 | 0 |
| B2 | spot | Kraken | B2/USD | orderbook | range=1 | 2026-12-16 12:30:00 UTC | 2026-12-16 16:29:00 UTC | 240 | 0 | 0 |
| B2 | spot | Kraken | B2/USD | orderbook | range=2 | 2026-12-16 12:30:00 UTC | 2026-12-16 16:29:00 UTC | 240 | 0 | 0 |
| B2 | spot | Kraken | B2/USD | taker | — | 2026-12-16 12:36:00 UTC | 2026-12-16 16:25:00 UTC | 18 | 1 | 0 |
| B2 | spot | Kraken | B2/USD | large_limit | state=2 | — | — | 0 | 1 | 0 |
| B2 | spot | Kraken | B2/USD | large_limit | state=3 | — | — | 0 | 1 | 0 |
| B2 | futures | Aster | B2USDT | orderbook | range=1 | 2026-12-16 12:30:00 UTC | 2026-12-16 16:29:00 UTC | 240 | 0 | 0 |
| B2 | futures | Aster | B2USDT | orderbook | range=2 | 2026-12-16 12:30:00 UTC | 2026-12-16 16:29:00 UTC | 240 | 0 | 0 |
| B2 | futures | Aster | B2USDT | taker | — | 2026-12-16 13:49:00 UTC | 2026-12-16 16:20:00 UTC | 36 | 1 | 0 |
| B2 | futures | Aster | B2USDT | large_limit | state=2 | — | — | 0 | 1 | 0 |
| B2 | futures | Aster | B2USDT | large_limit | state=3 | — | — | 0 | 1 | 0 |
| B2 | futures | Binance | B2USDT | orderbook | range=1 | 2026-12-16 12:30:00 UTC | 2026-12-16 16:29:00 UTC | 240 | 0 | 0 |
| B2 | futures | Binance | B2USDT | orderbook | range=2 | 2026-12-16 12:30:00 UTC | 2026-12-16 16:29:00 UTC | 240 | 0 | 0 |
| B2 | futures | Binance | B2USDT | taker | — | 2026-12-16 12:30:00 UTC | 2026-12-16 16:29:00 UTC | 231 | 0 | 0 |
| B2 | futures | Binance | B2USDT | large_limit | state=2 | — | — | 0 | 1 | 0 |
| B2 | futures | Binance | B2USDT | large_limit | state=3 | 2026-12-16 16:21:53 UTC | 2026-12-16 16:21:53 UTC | 1 | 1 | 0 |
| B2 | futures | BingX | B2-USDT | orderbook | range=1 | 2026-12-16 12:30:00 UTC | 2026-12-16 16:29:00 UTC | 240 | 0 | 0 |
| B2 | futures | BingX | B2-USDT | orderbook | range=2 | 2026-12-16 12:30:00 UTC | 2026-12-16 16:29:00 UTC | 240 | 0 | 0 |
| B2 | futures | BingX | B2-USDT | taker | — | 2026-12-16 12:30:00 UTC | 2026-12-16 16:29:00 UTC | 240 | 0 | 0 |
| B2 | futures | BingX | B2-USDT | large_limit | state=2 | — | — | 0 | 1 | 0 |
| B2 | futures | BingX | B2-USDT | large_limit | state=3 | 2026-12-16 12:30:15 UTC | 2026-12-16 16:29:43 UTC | 210 | 0 | 0 |
| B2 | futures | Bitget | B2USDT_UMCBL | orderbook | range=1 | 2026-12-16 12:30:00 UTC | 2026-12-16 16:29:00 UTC | 240 | 0 | 0 |
| B2 | futures | Bitget | B2USDT_UMCBL | orderbook | range=2 | 2026-12-16 12:30:00 UTC | 2026-12-16 16:29:00 UTC | 240 | 0 | 0 |
| B2 | futures | Bitget | B2USDT_UMCBL | taker | — | 2026-12-16 12:31:00 UTC | 2026-12-16 16:29:00 UTC | 121 | 0 | 0 |
| B2 | futures | Bitget | B2USDT_UMCBL | large_limit | state=2 | — | — | 0 | 1 | 0 |
| B2 | futures | Bitget | B2USDT_UMCBL | large_limit | state=3 | — | — | 0 | 1 | 0 |
| B2 | futures | Bitunix | B2USDT | orderbook | range=1 | 2026-12-16 12:30:00 UTC | 2026-12-16 16:29:00 UTC | 240 | 0 | 0 |
| B2 | futures | Bitunix | B2USDT | orderbook | range=2 | 2026-12-16 12:30:00 UTC | 2026-12-16 16:29:00 UTC | 240 | 0 | 1 |
| B2 | futures | Bitunix | B2USDT | taker | — | 2026-12-16 12:30:00 UTC | 2026-12-16 16:29:00 UTC | 240 | 0 | 0 |
| B2 | futures | Bitunix | B2USDT | large_limit | state=2 | — | — | 0 | 1 | 0 |
| B2 | futures | Bitunix | B2USDT | large_limit | state=3 | 2026-12-16 15:55:11 UTC | 2026-12-16 16:19:43 UTC | 12 | 1 | 0 |
| B2 | futures | Bybit | B2USDT | orderbook | range=1 | 2026-12-16 12:30:00 UTC | 2026-12-16 16:29:00 UTC | 240 | 0 | 0 |
| B2 | futures | Bybit | B2USDT | orderbook | range=2 | 2026-12-16 12:30:00 UTC | 2026-12-16 16:29:00 UTC | 240 | 0 | 0 |
| B2 | futures | Bybit | B2USDT | taker | — | 2026-12-16 12:30:00 UTC | 2026-12-16 16:29:00 UTC | 191 | 0 | 0 |
| B2 | futures | Bybit | B2USDT | large_limit | state=2 | — | — | 0 | 1 | 0 |
| B2 | futures | Bybit | B2USDT | large_limit | state=3 | — | — | 0 | 1 | 0 |
| B2 | futures | Gate | B2_USDT | orderbook | range=1 | 2026-12-16 12:30:00 UTC | 2026-12-16 16:29:00 UTC | 240 | 0 | 0 |
| B2 | futures | Gate | B2_USDT | orderbook | range=2 | 2026-12-16 12:30:00 UTC | 2026-12-16 16:29:00 UTC | 240 | 0 | 0 |
| B2 | futures | Gate | B2_USDT | taker | — | 2026-12-16 12:30:00 UTC | 2026-12-16 16:29:00 UTC | 109 | 0 | 0 |
| B2 | futures | Gate | B2_USDT | large_limit | state=2 | — | — | 0 | 1 | 0 |
| B2 | futures | Gate | B2_USDT | large_limit | state=3 | — | — | 0 | 1 | 0 |
| B2 | futures | Hotcoin | B2USDT | orderbook | range=1 | — | — | 0 | 1 | 0 |
| B2 | futures | Hotcoin | B2USDT | orderbook | range=2 | — | — | 0 | 1 | 0 |
| B2 | futures | Hotcoin | B2USDT | taker | — | 2026-12-16 12:30:00 UTC | 2026-12-16 16:29:00 UTC | 229 | 0 | 0 |
| B2 | futures | Hotcoin | B2USDT | large_limit | state=2 | — | — | 0 | 1 | 0 |
| B2 | futures | Hotcoin | B2USDT | large_limit | state=3 | — | — | 0 | 1 | 0 |
| B2 | futures | KuCoin | B2USDTM | orderbook | range=1 | 2026-12-16 12:45:00 UTC | 2026-12-16 16:29:00 UTC | 225 | 1 | 0 |
| B2 | futures | KuCoin | B2USDTM | orderbook | range=2 | 2026-12-16 12:45:00 UTC | 2026-12-16 16:29:00 UTC | 225 | 1 | 0 |
| B2 | futures | KuCoin | B2USDTM | taker | — | 2026-12-16 12:36:00 UTC | 2026-12-16 16:20:00 UTC | 85 | 1 | 0 |
| B2 | futures | KuCoin | B2USDTM | large_limit | state=2 | — | — | 0 | 1 | 0 |
| B2 | futures | KuCoin | B2USDTM | large_limit | state=3 | — | — | 0 | 1 | 0 |
| B2 | futures | LBank | B2USDT | orderbook | range=1 | 2026-12-16 12:30:00 UTC | 2026-12-16 16:29:00 UTC | 240 | 0 | 0 |
| B2 | futures | LBank | B2USDT | orderbook | range=2 | 2026-12-16 12:30:00 UTC | 2026-12-16 16:29:00 UTC | 240 | 0 | 0 |
| B2 | futures | LBank | B2USDT | taker | — | 2026-12-16 12:30:00 UTC | 2026-12-16 16:29:00 UTC | 235 | 0 | 0 |
| B2 | futures | LBank | B2USDT | large_limit | state=2 | — | — | 0 | 1 | 0 |
| B2 | futures | LBank | B2USDT | large_limit | state=3 | — | — | 0 | 1 | 0 |
| B2 | futures | MEXC | B2_USDT | orderbook | range=1 | 2026-12-16 12:30:00 UTC | 2026-12-16 16:29:00 UTC | 240 | 0 | 0 |
| B2 | futures | MEXC | B2_USDT | orderbook | range=2 | 2026-12-16 12:30:00 UTC | 2026-12-16 16:29:00 UTC | 240 | 0 | 0 |
| B2 | futures | MEXC | B2_USDT | taker | — | 2026-12-16 12:30:00 UTC | 2026-12-16 16:29:00 UTC | 240 | 0 | 0 |
| B2 | futures | MEXC | B2_USDT | large_limit | state=2 | — | — | 0 | 1 | 0 |
| B2 | futures | MEXC | B2_USDT | large_limit | state=3 | — | — | 0 | 1 | 0 |
| AEON | spot | Binance Alpha | AEON_USDT | orderbook | range=1 | — | — | 0 | 1 | 0 |
| AEON | spot | Binance Alpha | AEON_USDT | orderbook | range=2 | — | — | 0 | 1 | 0 |
| AEON | spot | Binance Alpha | AEON_USDT | taker | — | 2026-12-16 20:40:00 UTC | 2026-12-16 22:16:00 UTC | 4 | 1 | 0 |
| AEON | spot | Binance Alpha | AEON_USDT | large_limit | state=2 | — | — | 0 | 1 | 0 |
| AEON | spot | Binance Alpha | AEON_USDT | large_limit | state=3 | — | — | 0 | 1 | 0 |
| AEON | spot | Binance Alpha | AEON_USDC | orderbook | range=1 | — | — | 0 | 1 | 0 |
| AEON | spot | Binance Alpha | AEON_USDC | orderbook | range=2 | — | — | 0 | 1 | 0 |
| AEON | spot | Binance Alpha | AEON_USDC | taker | — | — | — | 0 | 1 | 0 |
| AEON | spot | Binance Alpha | AEON_USDC | large_limit | state=2 | — | — | 0 | 1 | 0 |
| AEON | spot | Binance Alpha | AEON_USDC | large_limit | state=3 | — | — | 0 | 1 | 0 |
| AEON | spot | Bitget | AEONUSDT | orderbook | range=1 | 2026-12-16 18:45:00 UTC | 2026-12-16 22:44:00 UTC | 240 | 0 | 0 |
| AEON | spot | Bitget | AEONUSDT | orderbook | range=2 | 2026-12-16 18:45:00 UTC | 2026-12-16 22:44:00 UTC | 240 | 0 | 0 |
| AEON | spot | Bitget | AEONUSDT | taker | — | 2026-12-16 18:48:00 UTC | 2026-12-16 22:44:00 UTC | 100 | 1 | 0 |
| AEON | spot | Bitget | AEONUSDT | large_limit | state=2 | — | — | 0 | 1 | 0 |
| AEON | spot | Bitget | AEONUSDT | large_limit | state=3 | — | — | 0 | 1 | 0 |
| AEON | spot | Gate | AEON_USDT | orderbook | range=1 | 2026-12-16 18:45:00 UTC | 2026-12-16 22:44:00 UTC | 240 | 0 | 0 |
| AEON | spot | Gate | AEON_USDT | orderbook | range=2 | 2026-12-16 18:45:00 UTC | 2026-12-16 22:44:00 UTC | 240 | 0 | 0 |
| AEON | spot | Gate | AEON_USDT | taker | — | 2026-12-16 19:48:00 UTC | 2026-12-16 22:34:00 UTC | 33 | 1 | 0 |
| AEON | spot | Gate | AEON_USDT | large_limit | state=2 | — | — | 0 | 1 | 0 |
| AEON | spot | Gate | AEON_USDT | large_limit | state=3 | — | — | 0 | 1 | 0 |
| AEON | spot | OKX | AEON-USDT | orderbook | range=1 | 2026-12-16 18:45:00 UTC | 2026-12-16 22:44:00 UTC | 240 | 0 | 0 |
| AEON | spot | OKX | AEON-USDT | orderbook | range=2 | 2026-12-16 18:45:00 UTC | 2026-12-16 22:44:00 UTC | 240 | 0 | 0 |
| AEON | spot | OKX | AEON-USDT | taker | — | 2026-12-16 18:52:00 UTC | 2026-12-16 22:44:00 UTC | 90 | 1 | 0 |
| AEON | spot | OKX | AEON-USDT | large_limit | state=2 | — | — | 0 | 1 | 0 |
| AEON | spot | OKX | AEON-USDT | large_limit | state=3 | 2026-12-16 18:52:45 UTC | 2026-12-16 21:53:15 UTC | 5 | 1 | 0 |
| AEON | spot | Upbit | AEON-USDT | orderbook | range=1 | — | — | 0 | 1 | 0 |
| AEON | spot | Upbit | AEON-USDT | orderbook | range=2 | — | — | 0 | 1 | 0 |
| AEON | spot | Upbit | AEON-USDT | taker | — | — | — | 0 | 1 | 0 |
| AEON | spot | Upbit | AEON-USDT | large_limit | state=2 | — | — | 0 | 1 | 0 |
| AEON | spot | Upbit | AEON-USDT | large_limit | state=3 | — | — | 0 | 1 | 0 |
| AEON | futures | Aster | AEONUSDT | orderbook | range=1 | 2026-12-16 18:45:00 UTC | 2026-12-16 22:44:00 UTC | 240 | 0 | 0 |
| AEON | futures | Aster | AEONUSDT | orderbook | range=2 | 2026-12-16 18:45:00 UTC | 2026-12-16 22:44:00 UTC | 240 | 0 | 0 |
| AEON | futures | Aster | AEONUSDT | taker | — | — | — | 0 | 1 | 0 |
| AEON | futures | Aster | AEONUSDT | large_limit | state=2 | — | — | 0 | 1 | 0 |
| AEON | futures | Aster | AEONUSDT | large_limit | state=3 | — | — | 0 | 1 | 0 |
| AEON | futures | Bitget | AEONUSDT_UMCBL | orderbook | range=1 | 2026-12-16 18:45:00 UTC | 2026-12-16 22:44:00 UTC | 240 | 0 | 0 |
| AEON | futures | Bitget | AEONUSDT_UMCBL | orderbook | range=2 | 2026-12-16 18:45:00 UTC | 2026-12-16 22:44:00 UTC | 240 | 0 | 0 |
| AEON | futures | Bitget | AEONUSDT_UMCBL | taker | — | 2026-12-16 18:48:00 UTC | 2026-12-16 22:43:00 UTC | 117 | 1 | 0 |
| AEON | futures | Bitget | AEONUSDT_UMCBL | large_limit | state=2 | — | — | 0 | 1 | 0 |
| AEON | futures | Bitget | AEONUSDT_UMCBL | large_limit | state=3 | — | — | 0 | 1 | 0 |
| AEON | futures | Bitunix | AEONUSDT | orderbook | range=1 | 2026-12-16 18:45:00 UTC | 2026-12-16 22:44:00 UTC | 240 | 0 | 0 |
| AEON | futures | Bitunix | AEONUSDT | orderbook | range=2 | 2026-12-16 18:45:00 UTC | 2026-12-16 22:44:00 UTC | 240 | 0 | 0 |
| AEON | futures | Bitunix | AEONUSDT | taker | — | 2026-12-16 18:45:00 UTC | 2026-12-16 22:44:00 UTC | 240 | 0 | 0 |
| AEON | futures | Bitunix | AEONUSDT | large_limit | state=2 | — | — | 0 | 1 | 0 |
| AEON | futures | Bitunix | AEONUSDT | large_limit | state=3 | — | — | 0 | 1 | 0 |
| AEON | futures | Bybit | AEONUSDT | orderbook | range=1 | 2026-12-16 18:45:00 UTC | 2026-12-16 22:44:00 UTC | 240 | 0 | 0 |
| AEON | futures | Bybit | AEONUSDT | orderbook | range=2 | 2026-12-16 18:45:00 UTC | 2026-12-16 22:44:00 UTC | 240 | 0 | 0 |
| AEON | futures | Bybit | AEONUSDT | taker | — | 2026-12-16 18:45:00 UTC | 2026-12-16 22:44:00 UTC | 182 | 0 | 0 |
| AEON | futures | Bybit | AEONUSDT | large_limit | state=2 | — | — | 0 | 1 | 0 |
| AEON | futures | Bybit | AEONUSDT | large_limit | state=3 | — | — | 0 | 1 | 0 |
| AEON | futures | Gate | AEON_USDT | orderbook | range=1 | 2026-12-16 18:45:00 UTC | 2026-12-16 22:44:00 UTC | 240 | 0 | 0 |
| AEON | futures | Gate | AEON_USDT | orderbook | range=2 | 2026-12-16 18:45:00 UTC | 2026-12-16 22:44:00 UTC | 240 | 0 | 0 |
| AEON | futures | Gate | AEON_USDT | taker | — | 2026-12-16 18:47:00 UTC | 2026-12-16 22:40:00 UTC | 82 | 1 | 0 |
| AEON | futures | Gate | AEON_USDT | large_limit | state=2 | — | — | 0 | 1 | 0 |
| AEON | futures | Gate | AEON_USDT | large_limit | state=3 | — | — | 0 | 1 | 0 |
| AEON | futures | Hotcoin | AEONUSDT | orderbook | range=1 | — | — | 0 | 1 | 0 |
| AEON | futures | Hotcoin | AEONUSDT | orderbook | range=2 | — | — | 0 | 1 | 0 |
| AEON | futures | Hotcoin | AEONUSDT | taker | — | 2026-12-16 18:45:00 UTC | 2026-12-16 22:44:00 UTC | 225 | 0 | 0 |
| AEON | futures | Hotcoin | AEONUSDT | large_limit | state=2 | — | — | 0 | 1 | 0 |
| AEON | futures | Hotcoin | AEONUSDT | large_limit | state=3 | — | — | 0 | 1 | 0 |
| AEON | futures | KuCoin | AEONUSDTM | orderbook | range=1 | 2026-12-16 18:45:00 UTC | 2026-12-16 22:44:00 UTC | 240 | 0 | 0 |
| AEON | futures | KuCoin | AEONUSDTM | orderbook | range=2 | 2026-12-16 18:45:00 UTC | 2026-12-16 22:44:00 UTC | 240 | 0 | 0 |
| AEON | futures | KuCoin | AEONUSDTM | taker | — | 2026-12-16 18:45:00 UTC | 2026-12-16 22:44:00 UTC | 240 | 0 | 0 |
| AEON | futures | KuCoin | AEONUSDTM | large_limit | state=2 | — | — | 0 | 1 | 0 |
| AEON | futures | KuCoin | AEONUSDTM | large_limit | state=3 | — | — | 0 | 1 | 0 |
| AEON | futures | LBank | AEONUSDT | orderbook | range=1 | 2026-12-16 18:45:00 UTC | 2026-12-16 22:44:00 UTC | 240 | 0 | 0 |
| AEON | futures | LBank | AEONUSDT | orderbook | range=2 | 2026-12-16 18:45:00 UTC | 2026-12-16 22:44:00 UTC | 240 | 0 | 0 |
| AEON | futures | LBank | AEONUSDT | taker | — | — | — | 0 | 1 | 0 |
| AEON | futures | LBank | AEONUSDT | large_limit | state=2 | — | — | 0 | 1 | 0 |
| AEON | futures | LBank | AEONUSDT | large_limit | state=3 | 2026-12-16 18:58:28 UTC | 2026-12-16 22:44:22 UTC | 197 | 1 | 0 |
| AEON | futures | OKX | AEON-USDT-SWAP | orderbook | range=1 | 2026-12-16 18:45:00 UTC | 2026-12-16 22:44:00 UTC | 240 | 0 | 0 |
| AEON | futures | OKX | AEON-USDT-SWAP | orderbook | range=2 | 2026-12-16 18:45:00 UTC | 2026-12-16 22:44:00 UTC | 240 | 0 | 0 |
| AEON | futures | OKX | AEON-USDT-SWAP | taker | — | 2026-12-16 18:45:00 UTC | 2026-12-16 22:44:00 UTC | 226 | 0 | 0 |
| AEON | futures | OKX | AEON-USDT-SWAP | large_limit | state=2 | — | — | 0 | 1 | 0 |
| AEON | futures | OKX | AEON-USDT-SWAP | large_limit | state=3 | — | — | 0 | 1 | 0 |
| NOT | spot | Binance | NOTUSDT | orderbook | range=1 | 2026-12-16 23:30:00 UTC | 2026-12-17 03:29:00 UTC | 240 | 0 | 0 |
| NOT | spot | Binance | NOTUSDT | orderbook | range=2 | 2026-12-16 23:30:00 UTC | 2026-12-17 03:29:00 UTC | 240 | 0 | 0 |
| NOT | spot | Binance | NOTUSDT | taker | — | 2026-12-16 23:41:00 UTC | 2026-12-17 03:29:00 UTC | 108 | 1 | 0 |
| NOT | spot | Binance | NOTUSDT | large_limit | state=2 | 2026-12-17 02:31:33 UTC | 2026-12-17 03:27:54 UTC | 13 | 1 | 0 |
| NOT | spot | Binance | NOTUSDT | large_limit | state=3 | 2026-12-17 02:30:18 UTC | 2026-12-17 03:28:45 UTC | 29 | 1 | 0 |
| NOT | spot | Bitget | NOTUSDT | orderbook | range=1 | 2026-12-16 23:30:00 UTC | 2026-12-17 03:29:00 UTC | 240 | 0 | 0 |
| NOT | spot | Bitget | NOTUSDT | orderbook | range=2 | 2026-12-16 23:30:00 UTC | 2026-12-17 03:29:00 UTC | 240 | 0 | 0 |
| NOT | spot | Bitget | NOTUSDT | taker | — | 2026-12-16 23:32:00 UTC | 2026-12-17 03:29:00 UTC | 96 | 1 | 0 |
| NOT | spot | Bitget | NOTUSDT | large_limit | state=2 | 2026-12-17 02:40:12 UTC | 2026-12-17 02:40:12 UTC | 1 | 1 | 0 |
| NOT | spot | Bitget | NOTUSDT | large_limit | state=3 | — | — | 0 | 1 | 0 |
| NOT | spot | Bybit | NOTUSDT | orderbook | range=1 | 2026-12-16 23:30:00 UTC | 2026-12-17 03:29:00 UTC | 240 | 0 | 0 |
| NOT | spot | Bybit | NOTUSDT | orderbook | range=2 | 2026-12-16 23:30:00 UTC | 2026-12-17 03:29:00 UTC | 240 | 0 | 0 |
| NOT | spot | Bybit | NOTUSDT | taker | — | 2026-12-16 23:39:00 UTC | 2026-12-17 03:29:00 UTC | 91 | 1 | 0 |
| NOT | spot | Bybit | NOTUSDT | large_limit | state=2 | — | — | 0 | 1 | 0 |
| NOT | spot | Bybit | NOTUSDT | large_limit | state=3 | 2026-12-17 02:30:17 UTC | 2026-12-17 02:30:41 UTC | 5 | 1 | 0 |
| NOT | spot | Crypto.com | NOT_USDT | orderbook | range=1 | 2026-12-16 23:30:00 UTC | 2026-12-17 03:29:00 UTC | 240 | 0 | 0 |
| NOT | spot | Crypto.com | NOT_USDT | orderbook | range=2 | 2026-12-16 23:30:00 UTC | 2026-12-17 03:29:00 UTC | 240 | 0 | 0 |
| NOT | spot | Crypto.com | NOT_USDT | taker | — | — | — | 0 | 1 | 0 |
| NOT | spot | Crypto.com | NOT_USDT | large_limit | state=2 | — | — | 0 | 1 | 0 |
| NOT | spot | Crypto.com | NOT_USDT | large_limit | state=3 | — | — | 0 | 1 | 0 |
| NOT | spot | Crypto.com | NOT_USD | orderbook | range=1 | 2026-12-16 23:30:00 UTC | 2026-12-17 03:29:00 UTC | 240 | 0 | 0 |
| NOT | spot | Crypto.com | NOT_USD | orderbook | range=2 | 2026-12-16 23:30:00 UTC | 2026-12-17 03:29:00 UTC | 240 | 0 | 0 |
| NOT | spot | Crypto.com | NOT_USD | taker | — | 2026-12-17 02:30:00 UTC | 2026-12-17 03:29:00 UTC | 24 | 1 | 0 |
| NOT | spot | Crypto.com | NOT_USD | large_limit | state=2 | — | — | 0 | 1 | 0 |
| NOT | spot | Crypto.com | NOT_USD | large_limit | state=3 | — | — | 0 | 1 | 0 |
| NOT | spot | Gate | NOT_USDT | orderbook | range=1 | 2026-12-16 23:30:00 UTC | 2026-12-17 03:29:00 UTC | 240 | 0 | 0 |
| NOT | spot | Gate | NOT_USDT | orderbook | range=2 | 2026-12-16 23:30:00 UTC | 2026-12-17 03:29:00 UTC | 240 | 0 | 0 |
| NOT | spot | Gate | NOT_USDT | taker | — | 2026-12-16 23:59:00 UTC | 2026-12-17 03:29:00 UTC | 69 | 1 | 0 |
| NOT | spot | Gate | NOT_USDT | large_limit | state=2 | 2026-12-17 02:40:12 UTC | 2026-12-17 02:40:12 UTC | 1 | 1 | 0 |
| NOT | spot | Gate | NOT_USDT | large_limit | state=3 | — | — | 0 | 1 | 0 |
| NOT | spot | Kraken | NOT/USD | orderbook | range=1 | 2026-12-16 23:30:00 UTC | 2026-12-17 03:29:00 UTC | 240 | 0 | 0 |
| NOT | spot | Kraken | NOT/USD | orderbook | range=2 | 2026-12-16 23:30:00 UTC | 2026-12-17 03:29:00 UTC | 240 | 0 | 0 |
| NOT | spot | Kraken | NOT/USD | taker | — | 2026-12-16 23:56:00 UTC | 2026-12-17 03:29:00 UTC | 58 | 1 | 0 |
| NOT | spot | Kraken | NOT/USD | large_limit | state=2 | 2026-12-17 02:30:18 UTC | 2026-12-17 02:30:18 UTC | 1 | 1 | 0 |
| NOT | spot | Kraken | NOT/USD | large_limit | state=3 | 2026-12-17 02:52:49 UTC | 2026-12-17 02:52:49 UTC | 1 | 1 | 0 |
| NOT | spot | OKX | NOT-USDT | orderbook | range=1 | 2026-12-16 23:30:00 UTC | 2026-12-17 03:29:00 UTC | 240 | 0 | 0 |
| NOT | spot | OKX | NOT-USDT | orderbook | range=2 | 2026-12-16 23:30:00 UTC | 2026-12-17 03:29:00 UTC | 240 | 0 | 0 |
| NOT | spot | OKX | NOT-USDT | taker | — | 2026-12-16 23:30:00 UTC | 2026-12-17 03:29:00 UTC | 103 | 0 | 0 |
| NOT | spot | OKX | NOT-USDT | large_limit | state=2 | 2026-12-17 02:31:17 UTC | 2026-12-17 03:11:14 UTC | 3 | 1 | 0 |
| NOT | spot | OKX | NOT-USDT | large_limit | state=3 | 2026-12-17 02:30:42 UTC | 2026-12-17 02:30:42 UTC | 1 | 1 | 0 |
| NOT | spot | Upbit | NOT-USDT | orderbook | range=1 | — | — | 0 | 1 | 0 |
| NOT | spot | Upbit | NOT-USDT | orderbook | range=2 | — | — | 0 | 1 | 0 |
| NOT | spot | Upbit | NOT-USDT | taker | — | — | — | 0 | 1 | 0 |
| NOT | spot | Upbit | NOT-USDT | large_limit | state=2 | — | — | 0 | 1 | 0 |
| NOT | spot | Upbit | NOT-USDT | large_limit | state=3 | — | — | 0 | 1 | 0 |
| NOT | spot | Upbit | NOT-KRW | orderbook | range=1 | — | — | 0 | 1 | 0 |
| NOT | spot | Upbit | NOT-KRW | orderbook | range=2 | — | — | 0 | 1 | 0 |
| NOT | spot | Upbit | NOT-KRW | taker | — | — | — | 0 | 1 | 0 |
| NOT | spot | Upbit | NOT-KRW | large_limit | state=2 | — | — | 0 | 1 | 0 |
| NOT | spot | Upbit | NOT-KRW | large_limit | state=3 | — | — | 0 | 1 | 0 |
| NOT | futures | Aster | NOTUSDT | orderbook | range=1 | 2026-12-16 23:30:00 UTC | 2026-12-17 03:29:00 UTC | 240 | 0 | 0 |
| NOT | futures | Aster | NOTUSDT | orderbook | range=2 | 2026-12-16 23:30:00 UTC | 2026-12-17 03:29:00 UTC | 240 | 0 | 0 |
| NOT | futures | Aster | NOTUSDT | taker | — | 2026-12-17 02:30:00 UTC | 2026-12-17 03:29:00 UTC | 60 | 1 | 0 |
| NOT | futures | Aster | NOTUSDT | large_limit | state=2 | — | — | 0 | 1 | 3 |
| NOT | futures | Aster | NOTUSDT | large_limit | state=3 | — | — | 0 | 1 | 0 |
| NOT | futures | Binance | NOTUSDT | orderbook | range=1 | 2026-12-16 23:30:00 UTC | 2026-12-17 03:29:00 UTC | 240 | 0 | 0 |
| NOT | futures | Binance | NOTUSDT | orderbook | range=2 | 2026-12-16 23:30:00 UTC | 2026-12-17 03:29:00 UTC | 240 | 0 | 0 |
| NOT | futures | Binance | NOTUSDT | taker | — | 2026-12-16 23:31:00 UTC | 2026-12-17 03:29:00 UTC | 232 | 0 | 0 |
| NOT | futures | Binance | NOTUSDT | large_limit | state=2 | 2026-12-17 02:43:09 UTC | 2026-12-17 02:43:09 UTC | 1 | 1 | 0 |
| NOT | futures | Binance | NOTUSDT | large_limit | state=3 | 2026-12-17 01:45:49 UTC | 2026-12-17 03:29:34 UTC | 18 | 1 | 0 |
| NOT | futures | BingX | NOT-USDT | orderbook | range=1 | 2026-12-16 23:30:00 UTC | 2026-12-17 03:29:00 UTC | 240 | 0 | 0 |
| NOT | futures | BingX | NOT-USDT | orderbook | range=2 | 2026-12-16 23:30:00 UTC | 2026-12-17 03:29:00 UTC | 240 | 0 | 0 |
| NOT | futures | BingX | NOT-USDT | taker | — | 2026-12-16 23:30:00 UTC | 2026-12-17 03:29:00 UTC | 240 | 0 | 0 |
| NOT | futures | BingX | NOT-USDT | large_limit | state=2 | — | — | 0 | 1 | 0 |
| NOT | futures | BingX | NOT-USDT | large_limit | state=3 | 2026-12-16 23:30:20 UTC | 2026-12-17 03:29:38 UTC | 257 | 0 | 0 |
| NOT | futures | BingX | NOT-USDC | orderbook | range=1 | — | — | 0 | 1 | 0 |
| NOT | futures | BingX | NOT-USDC | orderbook | range=2 | — | — | 0 | 1 | 0 |
| NOT | futures | BingX | NOT-USDC | taker | — | 2026-12-16 23:30:00 UTC | 2026-12-17 03:29:00 UTC | 240 | 0 | 0 |
| NOT | futures | BingX | NOT-USDC | large_limit | state=2 | — | — | 0 | 1 | 0 |
| NOT | futures | BingX | NOT-USDC | large_limit | state=3 | — | — | 0 | 1 | 0 |
| NOT | futures | Bitget | NOTUSDT_UMCBL | orderbook | range=1 | 2026-12-16 23:30:00 UTC | 2026-12-17 03:29:00 UTC | 240 | 0 | 0 |
| NOT | futures | Bitget | NOTUSDT_UMCBL | orderbook | range=2 | 2026-12-16 23:30:00 UTC | 2026-12-17 03:29:00 UTC | 240 | 0 | 0 |
| NOT | futures | Bitget | NOTUSDT_UMCBL | taker | — | 2026-12-16 23:41:00 UTC | 2026-12-17 03:29:00 UTC | 85 | 1 | 0 |
| NOT | futures | Bitget | NOTUSDT_UMCBL | large_limit | state=2 | — | — | 0 | 1 | 0 |
| NOT | futures | Bitget | NOTUSDT_UMCBL | large_limit | state=3 | — | — | 0 | 1 | 0 |
| NOT | futures | Bitunix | NOTUSDT | orderbook | range=1 | 2026-12-16 23:30:00 UTC | 2026-12-17 03:29:00 UTC | 240 | 0 | 0 |
| NOT | futures | Bitunix | NOTUSDT | orderbook | range=2 | 2026-12-16 23:30:00 UTC | 2026-12-17 03:29:00 UTC | 240 | 0 | 0 |
| NOT | futures | Bitunix | NOTUSDT | taker | — | 2026-12-16 23:30:00 UTC | 2026-12-17 03:29:00 UTC | 240 | 0 | 0 |
| NOT | futures | Bitunix | NOTUSDT | large_limit | state=2 | — | — | 0 | 1 | 0 |
| NOT | futures | Bitunix | NOTUSDT | large_limit | state=3 | 2026-12-16 23:35:12 UTC | 2026-12-17 02:28:22 UTC | 29 | 1 | 0 |
| NOT | futures | Bybit | NOTUSDT | orderbook | range=1 | 2026-12-16 23:30:00 UTC | 2026-12-17 03:29:00 UTC | 240 | 0 | 0 |
| NOT | futures | Bybit | NOTUSDT | orderbook | range=2 | 2026-12-16 23:30:00 UTC | 2026-12-17 03:29:00 UTC | 240 | 0 | 0 |
| NOT | futures | Bybit | NOTUSDT | taker | — | 2026-12-16 23:31:00 UTC | 2026-12-17 03:29:00 UTC | 217 | 0 | 0 |
| NOT | futures | Bybit | NOTUSDT | large_limit | state=2 | 2026-12-17 03:25:07 UTC | 2026-12-17 03:25:07 UTC | 1 | 1 | 0 |
| NOT | futures | Bybit | NOTUSDT | large_limit | state=3 | 2026-12-17 02:40:39 UTC | 2026-12-17 03:07:08 UTC | 3 | 1 | 0 |
| NOT | futures | Bybit | NOTPERP | orderbook | range=1 | 2026-12-16 23:30:00 UTC | 2026-12-17 03:29:00 UTC | 240 | 0 | 0 |
| NOT | futures | Bybit | NOTPERP | orderbook | range=2 | 2026-12-16 23:30:00 UTC | 2026-12-17 03:29:00 UTC | 240 | 0 | 0 |
| NOT | futures | Bybit | NOTPERP | taker | — | 2026-12-16 23:44:00 UTC | 2026-12-17 03:29:00 UTC | 64 | 1 | 0 |
| NOT | futures | Bybit | NOTPERP | large_limit | state=2 | — | — | 0 | 1 | 0 |
| NOT | futures | Bybit | NOTPERP | large_limit | state=3 | — | — | 0 | 1 | 0 |
| NOT | futures | Crypto.com | NOTUSD-PERP | orderbook | range=1 | — | — | 0 | 1 | 0 |
| NOT | futures | Crypto.com | NOTUSD-PERP | orderbook | range=2 | — | — | 0 | 1 | 0 |
| NOT | futures | Crypto.com | NOTUSD-PERP | taker | — | — | — | 0 | 1 | 0 |
| NOT | futures | Crypto.com | NOTUSD-PERP | large_limit | state=2 | — | — | 0 | 1 | 0 |
| NOT | futures | Crypto.com | NOTUSD-PERP | large_limit | state=3 | — | — | 0 | 1 | 0 |
| NOT | futures | Gate | NOT_USDT | orderbook | range=1 | 2026-12-16 23:30:00 UTC | 2026-12-17 03:29:00 UTC | 240 | 0 | 0 |
| NOT | futures | Gate | NOT_USDT | orderbook | range=2 | 2026-12-16 23:30:00 UTC | 2026-12-17 03:29:00 UTC | 240 | 0 | 0 |
| NOT | futures | Gate | NOT_USDT | taker | — | 2026-12-16 23:56:00 UTC | 2026-12-17 03:29:00 UTC | 70 | 1 | 0 |
| NOT | futures | Gate | NOT_USDT | large_limit | state=2 | 2026-12-17 02:36:44 UTC | 2026-12-17 02:36:44 UTC | 1 | 1 | 0 |
| NOT | futures | Gate | NOT_USDT | large_limit | state=3 | — | — | 0 | 1 | 0 |
| NOT | futures | Hotcoin | NOTUSDT | orderbook | range=1 | — | — | 0 | 1 | 0 |
| NOT | futures | Hotcoin | NOTUSDT | orderbook | range=2 | — | — | 0 | 1 | 0 |
| NOT | futures | Hotcoin | NOTUSDT | taker | — | 2026-12-16 23:31:00 UTC | 2026-12-17 03:29:00 UTC | 231 | 0 | 0 |
| NOT | futures | Hotcoin | NOTUSDT | large_limit | state=2 | — | — | 0 | 1 | 0 |
| NOT | futures | Hotcoin | NOTUSDT | large_limit | state=3 | — | — | 0 | 1 | 0 |
| NOT | futures | Hyperliquid | NOT-USD | orderbook | range=1 | 2026-12-16 23:30:00 UTC | 2026-12-17 03:29:00 UTC | 240 | 0 | 0 |
| NOT | futures | Hyperliquid | NOT-USD | orderbook | range=2 | 2026-12-16 23:30:00 UTC | 2026-12-17 03:29:00 UTC | 240 | 0 | 0 |
| NOT | futures | Hyperliquid | NOT-USD | taker | — | 2026-12-16 23:30:00 UTC | 2026-12-17 03:29:00 UTC | 90 | 0 | 0 |
| NOT | futures | Hyperliquid | NOT-USD | large_limit | state=2 | — | — | 0 | 1 | 0 |
| NOT | futures | Hyperliquid | NOT-USD | large_limit | state=3 | — | — | 0 | 1 | 0 |
| NOT | futures | Kraken | PF_NOTUSD | orderbook | range=1 | — | — | 0 | 1 | 0 |
| NOT | futures | Kraken | PF_NOTUSD | orderbook | range=2 | — | — | 0 | 1 | 0 |
| NOT | futures | Kraken | PF_NOTUSD | taker | — | 2026-12-17 02:23:00 UTC | 2026-12-17 03:29:00 UTC | 36 | 1 | 0 |
| NOT | futures | Kraken | PF_NOTUSD | large_limit | state=2 | — | — | 0 | 1 | 0 |
| NOT | futures | Kraken | PF_NOTUSD | large_limit | state=3 | — | — | 0 | 1 | 0 |
| NOT | futures | KuCoin | NOTUSDTM | orderbook | range=1 | 2026-12-16 23:30:00 UTC | 2026-12-17 03:29:00 UTC | 240 | 0 | 0 |
| NOT | futures | KuCoin | NOTUSDTM | orderbook | range=2 | 2026-12-17 01:55:00 UTC | 2026-12-17 03:29:00 UTC | 95 | 1 | 0 |
| NOT | futures | KuCoin | NOTUSDTM | taker | — | 2026-12-16 23:55:00 UTC | 2026-12-17 03:29:00 UTC | 69 | 1 | 0 |
| NOT | futures | KuCoin | NOTUSDTM | large_limit | state=2 | — | — | 0 | 1 | 0 |
| NOT | futures | KuCoin | NOTUSDTM | large_limit | state=3 | — | — | 0 | 1 | 0 |
| NOT | futures | LBank | NOTUSDT | orderbook | range=1 | 2026-12-16 23:30:00 UTC | 2026-12-17 03:29:00 UTC | 240 | 0 | 0 |
| NOT | futures | LBank | NOTUSDT | orderbook | range=2 | 2026-12-16 23:30:00 UTC | 2026-12-17 03:29:00 UTC | 240 | 0 | 0 |
| NOT | futures | LBank | NOTUSDT | taker | — | 2026-12-16 23:30:00 UTC | 2026-12-17 03:29:00 UTC | 230 | 0 | 0 |
| NOT | futures | LBank | NOTUSDT | large_limit | state=2 | — | — | 0 | 1 | 0 |
| NOT | futures | LBank | NOTUSDT | large_limit | state=3 | 2026-12-16 23:30:55 UTC | 2026-12-17 02:41:18 UTC | 190 | 0 | 0 |
| NOT | futures | MEXC | NOT_USDT | orderbook | range=1 | 2026-12-16 23:30:00 UTC | 2026-12-17 03:29:00 UTC | 240 | 0 | 0 |
| NOT | futures | MEXC | NOT_USDT | orderbook | range=2 | 2026-12-16 23:30:00 UTC | 2026-12-17 03:29:00 UTC | 240 | 0 | 0 |
| NOT | futures | MEXC | NOT_USDT | taker | — | 2026-12-16 23:30:00 UTC | 2026-12-17 03:29:00 UTC | 240 | 0 | 0 |
| NOT | futures | MEXC | NOT_USDT | large_limit | state=2 | — | — | 0 | 1 | 0 |
| NOT | futures | MEXC | NOT_USDT | large_limit | state=3 | 2026-12-16 23:45:32 UTC | 2026-12-17 02:55:29 UTC | 25 | 1 | 0 |
| NOT | futures | OKX | NOT-USDT-SWAP | orderbook | range=1 | 2026-12-16 23:30:00 UTC | 2026-12-17 03:29:00 UTC | 240 | 0 | 0 |
| NOT | futures | OKX | NOT-USDT-SWAP | orderbook | range=2 | 2026-12-16 23:30:00 UTC | 2026-12-17 03:29:00 UTC | 240 | 0 | 0 |
| NOT | futures | OKX | NOT-USDT-SWAP | taker | — | 2026-12-16 23:30:00 UTC | 2026-12-17 03:29:00 UTC | 223 | 0 | 1 |
| NOT | futures | OKX | NOT-USDT-SWAP | large_limit | state=2 | 2026-12-17 02:44:33 UTC | 2026-12-17 02:44:33 UTC | 1 | 1 | 0 |
| NOT | futures | OKX | NOT-USDT-SWAP | large_limit | state=3 | 2026-12-17 02:31:48 UTC | 2026-12-17 02:31:48 UTC | 1 | 1 | 0 |
| NOT | futures | WhiteBIT | NOT_PERP | orderbook | range=1 | 2026-12-16 23:30:00 UTC | 2026-12-17 03:29:00 UTC | 240 | 0 | 0 |
| NOT | futures | WhiteBIT | NOT_PERP | orderbook | range=2 | 2026-12-16 23:30:00 UTC | 2026-12-17 03:29:00 UTC | 240 | 0 | 0 |
| NOT | futures | WhiteBIT | NOT_PERP | taker | — | 2026-12-16 23:30:00 UTC | 2026-12-17 03:29:00 UTC | 225 | 0 | 0 |
| NOT | futures | WhiteBIT | NOT_PERP | large_limit | state=2 | — | — | 0 | 1 | 0 |
| NOT | futures | WhiteBIT | NOT_PERP | large_limit | state=3 | 2026-12-17 02:43:48 UTC | 2026-12-17 02:53:15 UTC | 3 | 1 | 0 |

No requested window start required adjustment to the rolling API cutoff.

## Files and hashes

| File | Bytes | SHA-256 (12) |
|---|---:|---|
| `aeon.jsonl.gz` | 280386 | `025288b54cf1` |
| `agenc.jsonl.gz` | 45697 | `a20f8bd5c899` |
| `ark.jsonl.gz` | 462412 | `02e5ab5e66b6` |
| `b2.jsonl.gz` | 346678 | `23ab20890b17` |
| `based.jsonl.gz` | 454471 | `5c1a5756c933` |
| `brok.jsonl.gz` | 10047 | `aba74691ae9b` |
| `clo.jsonl.gz` | 201486 | `e1784a95c114` |
| `float.jsonl.gz` | 37639 | `333eb5b40697` |
| `frax.jsonl.gz` | 292215 | `4db059848449` |
| `montra.jsonl.gz` | 16969 | `319d9300be94` |
| `naiwa.jsonl.gz` | 21468 | `638babd3c2fd` |
| `not.jsonl.gz` | 721346 | `8f3b37d3e50a` |
| `openeden.jsonl.gz` | 1461981 | `82a1c22d98c7` |
| `power.jsonl.gz` | 336507 | `c00c669660b8` |
| `sent.jsonl.gz` | 1478252 | `4c101b44ce51` |
| `supported_exchange_pairs_raw.jsonl.gz` | 423065 | `89aebe64bcc2` |
| `vrax.jsonl.gz` | 11979 | `62065775f336` |

Raw body is preserved in each JSONL record; summary columns are derived from those bodies. An empty reply counts as a successful API response with an empty `data` array. Rows with `not_supported` mean the supported-pairs list had no instrument for that market, so no request was sent.

## Addendum: requested CoinGlass windows

- Addendum captured: 2026-12-17T14:49:52.115443+00:00
- Latest update: 2026-12-17T14:53:56Z

The following windows were added separately. Each uses every instrument listed for the exchange in the saved `supported-exchange-pairs` responses. All requested base assets were found in the saved lists, so no extra supported-pairs API query was needed. Ask-bids and taker histories use the listed interval; large-limit history has no interval parameter and uses the same time window. Request and response bodies are preserved in JSONL.GZ; API-key request headers are `[REDACTED]`. End time is exclusive.

| Coin | Signal UTC | Interval | Window start UTC | Window end UTC | Spot exchanges/pairs | Futures exchanges/pairs | Raw response records | File | SHA-256 (12) |
|---|---|---|---|---|---:|---:|---:|---|---|
| MIRANETWORK | 2026-12-14T04:30:00Z | 1m | 2026-12-14 00:30:00 UTC | 2026-12-14 06:30:00 UTC | 5/6 | 10/10 | 89 | `miranetwork-20261214-0430z.jsonl.gz` | `588088058afd` |
| MIRANETWORK | 2026-12-14T13:30:00Z | 1m | 2026-12-14 09:30:00 UTC | 2026-12-14 15:30:00 UTC | 5/6 | 10/10 | 93 | `miranetwork-20261214-1330z.jsonl.gz` | `86aa3000cc88` |
| TAIKO | 2026-12-13T23:30:00Z | 1m | 2026-12-13 19:30:00 UTC | 2026-12-14 01:30:00 UTC | 5/7 | 10/10 | 102 | `taiko-20261213-2330z.jsonl.gz` | `f3d529c4c938` |
| AT | 2026-12-11T05:00:00Z | 5m | 2026-12-11 01:00:00 UTC | 2026-12-11 07:00:00 UTC | 2/2 | 10/10 | 66 | `at-20261211-0500z.jsonl.gz` | `72ff25182f58` |
| PHAROS | 2026-12-11T08:00:00Z | 5m | 2026-12-11 04:00:00 UTC | 2026-12-11 10:00:00 UTC | 1/1 | 6/6 | 39 | `pharos-20261211-0800z.jsonl.gz` | `c4bcf6b5d6ac` |

### Per-series results

| Coin | Signal UTC | Market | Exchange | Instrument | Interval | Dataset | Range/state | First point UTC | Last point UTC | Points | Empty replies | Retries | API errors |
|---|---|---|---|---|---|---|---|---|---|---:|---:|---:|---:|
| MIRANETWORK | 2026-12-14T04:30:00Z | spot | Binance | MIRAUSDT | 1m | orderbook | range=1 | 2026-12-14 00:30:00 UTC | 2026-12-14 06:29:00 UTC | 360 | 0 | 0 | 0 |
| MIRANETWORK | 2026-12-14T04:30:00Z | spot | Binance | MIRAUSDT | 1m | orderbook | range=2 | 2026-12-14 00:30:00 UTC | 2026-12-14 06:29:00 UTC | 360 | 0 | 0 | 0 |
| MIRANETWORK | 2026-12-14T04:30:00Z | spot | Binance | MIRAUSDT | 1m | taker | — | 2026-12-14 00:31:00 UTC | 2026-12-14 06:29:00 UTC | 267 | 0 | 0 | 0 |
| MIRANETWORK | 2026-12-14T04:30:00Z | spot | Binance | MIRAUSDT | 1m | large_limit | state=2 | — | — | 0 | 1 | 0 | 0 |
| MIRANETWORK | 2026-12-14T04:30:00Z | spot | Binance | MIRAUSDT | 1m | large_limit | state=3 | — | — | 0 | 1 | 0 | 0 |
| MIRANETWORK | 2026-12-14T04:30:00Z | spot | Bitget | MIRAUSDT | 1m | orderbook | range=1 | 2026-12-14 00:30:00 UTC | 2026-12-14 06:29:00 UTC | 360 | 0 | 0 | 0 |
| MIRANETWORK | 2026-12-14T04:30:00Z | spot | Bitget | MIRAUSDT | 1m | orderbook | range=2 | 2026-12-14 00:30:00 UTC | 2026-12-14 06:29:00 UTC | 360 | 0 | 0 | 0 |
| MIRANETWORK | 2026-12-14T04:30:00Z | spot | Bitget | MIRAUSDT | 1m | taker | — | 2026-12-14 00:31:00 UTC | 2026-12-14 06:29:00 UTC | 136 | 0 | 0 | 0 |
| MIRANETWORK | 2026-12-14T04:30:00Z | spot | Bitget | MIRAUSDT | 1m | large_limit | state=2 | — | — | 0 | 1 | 0 | 0 |
| MIRANETWORK | 2026-12-14T04:30:00Z | spot | Bitget | MIRAUSDT | 1m | large_limit | state=3 | 2026-12-14 06:10:28 UTC | 2026-12-14 06:10:28 UTC | 1 | 1 | 0 | 0 |
| MIRANETWORK | 2026-12-14T04:30:00Z | spot | Gate | MIRA_USDT | 1m | orderbook | range=1 | 2026-12-14 00:30:00 UTC | 2026-12-14 06:29:00 UTC | 360 | 0 | 0 | 0 |
| MIRANETWORK | 2026-12-14T04:30:00Z | spot | Gate | MIRA_USDT | 1m | orderbook | range=2 | 2026-12-14 00:30:00 UTC | 2026-12-14 06:29:00 UTC | 360 | 0 | 0 | 0 |
| MIRANETWORK | 2026-12-14T04:30:00Z | spot | Gate | MIRA_USDT | 1m | taker | — | 2026-12-14 00:35:00 UTC | 2026-12-14 06:29:00 UTC | 79 | 1 | 0 | 0 |
| MIRANETWORK | 2026-12-14T04:30:00Z | spot | Gate | MIRA_USDT | 1m | large_limit | state=2 | — | — | 0 | 1 | 0 | 0 |
| MIRANETWORK | 2026-12-14T04:30:00Z | spot | Gate | MIRA_USDT | 1m | large_limit | state=3 | — | — | 0 | 1 | 0 | 0 |
| MIRANETWORK | 2026-12-14T04:30:00Z | spot | Kraken | MIRA/USD | 1m | orderbook | range=1 | 2026-12-14 00:30:00 UTC | 2026-12-14 06:29:00 UTC | 360 | 0 | 0 | 0 |
| MIRANETWORK | 2026-12-14T04:30:00Z | spot | Kraken | MIRA/USD | 1m | orderbook | range=2 | 2026-12-14 00:30:00 UTC | 2026-12-14 06:29:00 UTC | 360 | 0 | 0 | 0 |
| MIRANETWORK | 2026-12-14T04:30:00Z | spot | Kraken | MIRA/USD | 1m | taker | — | 2026-12-14 00:31:00 UTC | 2026-12-14 06:28:00 UTC | 50 | 0 | 0 | 0 |
| MIRANETWORK | 2026-12-14T04:30:00Z | spot | Kraken | MIRA/USD | 1m | large_limit | state=2 | — | — | 0 | 1 | 0 | 0 |
| MIRANETWORK | 2026-12-14T04:30:00Z | spot | Kraken | MIRA/USD | 1m | large_limit | state=3 | — | — | 0 | 1 | 0 | 0 |
| MIRANETWORK | 2026-12-14T04:30:00Z | spot | Upbit | MIRA-KRW | 1m | orderbook | range=1 | 2026-12-14 00:30:00 UTC | 2026-12-14 06:29:00 UTC | 360 | 0 | 0 | 0 |
| MIRANETWORK | 2026-12-14T04:30:00Z | spot | Upbit | MIRA-KRW | 1m | orderbook | range=2 | 2026-12-14 00:30:00 UTC | 2026-12-14 06:29:00 UTC | 360 | 0 | 0 | 0 |
| MIRANETWORK | 2026-12-14T04:30:00Z | spot | Upbit | MIRA-KRW | 1m | taker | — | 2026-12-14 00:30:00 UTC | 2026-12-14 06:29:00 UTC | 254 | 0 | 0 | 0 |
| MIRANETWORK | 2026-12-14T04:30:00Z | spot | Upbit | MIRA-KRW | 1m | large_limit | state=2 | 2026-12-14 05:47:16 UTC | 2026-12-14 05:47:16 UTC | 1 | 1 | 0 | 0 |
| MIRANETWORK | 2026-12-14T04:30:00Z | spot | Upbit | MIRA-KRW | 1m | large_limit | state=3 | 2026-12-14 05:46:36 UTC | 2026-12-14 05:59:40 UTC | 3 | 1 | 0 | 0 |
| MIRANETWORK | 2026-12-14T04:30:00Z | spot | Upbit | MIRA-USDT | 1m | orderbook | range=1 | — | — | 0 | 1 | 0 | 0 |
| MIRANETWORK | 2026-12-14T04:30:00Z | spot | Upbit | MIRA-USDT | 1m | orderbook | range=2 | — | — | 0 | 1 | 0 | 0 |
| MIRANETWORK | 2026-12-14T04:30:00Z | spot | Upbit | MIRA-USDT | 1m | taker | — | — | — | 0 | 1 | 0 | 0 |
| MIRANETWORK | 2026-12-14T04:30:00Z | spot | Upbit | MIRA-USDT | 1m | large_limit | state=2 | — | — | 0 | 1 | 0 | 0 |
| MIRANETWORK | 2026-12-14T04:30:00Z | spot | Upbit | MIRA-USDT | 1m | large_limit | state=3 | — | — | 0 | 1 | 0 | 0 |
| MIRANETWORK | 2026-12-14T04:30:00Z | futures | Binance | MIRAUSDT | 1m | orderbook | range=1 | 2026-12-14 00:30:00 UTC | 2026-12-14 06:29:00 UTC | 360 | 0 | 0 | 0 |
| MIRANETWORK | 2026-12-14T04:30:00Z | futures | Binance | MIRAUSDT | 1m | orderbook | range=2 | 2026-12-14 00:30:00 UTC | 2026-12-14 06:29:00 UTC | 360 | 0 | 0 | 0 |
| MIRANETWORK | 2026-12-14T04:30:00Z | futures | Binance | MIRAUSDT | 1m | taker | — | 2026-12-14 00:30:00 UTC | 2026-12-14 06:29:00 UTC | 360 | 0 | 0 | 0 |
| MIRANETWORK | 2026-12-14T04:30:00Z | futures | Binance | MIRAUSDT | 1m | large_limit | state=2 | — | — | 0 | 1 | 0 | 0 |
| MIRANETWORK | 2026-12-14T04:30:00Z | futures | Binance | MIRAUSDT | 1m | large_limit | state=3 | — | — | 0 | 1 | 0 | 0 |
| MIRANETWORK | 2026-12-14T04:30:00Z | futures | Bitget | MIRAUSDT_UMCBL | 1m | orderbook | range=1 | 2026-12-14 00:30:00 UTC | 2026-12-14 06:29:00 UTC | 360 | 0 | 0 | 0 |
| MIRANETWORK | 2026-12-14T04:30:00Z | futures | Bitget | MIRAUSDT_UMCBL | 1m | orderbook | range=2 | 2026-12-14 00:30:00 UTC | 2026-12-14 06:29:00 UTC | 360 | 0 | 0 | 0 |
| MIRANETWORK | 2026-12-14T04:30:00Z | futures | Bitget | MIRAUSDT_UMCBL | 1m | taker | — | 2026-12-14 00:32:00 UTC | 2026-12-14 06:29:00 UTC | 118 | 1 | 0 | 0 |
| MIRANETWORK | 2026-12-14T04:30:00Z | futures | Bitget | MIRAUSDT_UMCBL | 1m | large_limit | state=2 | — | — | 0 | 1 | 0 | 0 |
| MIRANETWORK | 2026-12-14T04:30:00Z | futures | Bitget | MIRAUSDT_UMCBL | 1m | large_limit | state=3 | — | — | 0 | 1 | 0 | 0 |
| MIRANETWORK | 2026-12-14T04:30:00Z | futures | Bitunix | MIRAUSDT | 1m | orderbook | range=1 | 2026-12-14 00:30:00 UTC | 2026-12-14 06:29:00 UTC | 360 | 0 | 0 | 0 |
| MIRANETWORK | 2026-12-14T04:30:00Z | futures | Bitunix | MIRAUSDT | 1m | orderbook | range=2 | 2026-12-14 00:30:00 UTC | 2026-12-14 06:29:00 UTC | 360 | 0 | 0 | 0 |
| MIRANETWORK | 2026-12-14T04:30:00Z | futures | Bitunix | MIRAUSDT | 1m | taker | — | 2026-12-14 00:30:00 UTC | 2026-12-14 06:29:00 UTC | 360 | 0 | 0 | 0 |
| MIRANETWORK | 2026-12-14T04:30:00Z | futures | Bitunix | MIRAUSDT | 1m | large_limit | state=2 | — | — | 0 | 1 | 0 | 0 |
| MIRANETWORK | 2026-12-14T04:30:00Z | futures | Bitunix | MIRAUSDT | 1m | large_limit | state=3 | 2026-12-14 00:30:12 UTC | 2026-12-14 06:17:20 UTC | 398 | 0 | 0 | 0 |
| MIRANETWORK | 2026-12-14T04:30:00Z | futures | Bybit | MIRAUSDT | 1m | orderbook | range=1 | 2026-12-14 00:30:00 UTC | 2026-12-14 06:29:00 UTC | 360 | 0 | 0 | 0 |
| MIRANETWORK | 2026-12-14T04:30:00Z | futures | Bybit | MIRAUSDT | 1m | orderbook | range=2 | 2026-12-14 00:30:00 UTC | 2026-12-14 06:29:00 UTC | 360 | 0 | 0 | 0 |
| MIRANETWORK | 2026-12-14T04:30:00Z | futures | Bybit | MIRAUSDT | 1m | taker | — | 2026-12-14 00:30:00 UTC | 2026-12-14 06:29:00 UTC | 273 | 0 | 0 | 0 |
| MIRANETWORK | 2026-12-14T04:30:00Z | futures | Bybit | MIRAUSDT | 1m | large_limit | state=2 | — | — | 0 | 1 | 0 | 0 |
| MIRANETWORK | 2026-12-14T04:30:00Z | futures | Bybit | MIRAUSDT | 1m | large_limit | state=3 | — | — | 0 | 1 | 0 | 0 |
| MIRANETWORK | 2026-12-14T04:30:00Z | futures | Gate | MIRA_USDT | 1m | orderbook | range=1 | 2026-12-14 00:30:00 UTC | 2026-12-14 06:29:00 UTC | 360 | 0 | 0 | 0 |
| MIRANETWORK | 2026-12-14T04:30:00Z | futures | Gate | MIRA_USDT | 1m | orderbook | range=2 | 2026-12-14 00:30:00 UTC | 2026-12-14 06:29:00 UTC | 360 | 0 | 0 | 0 |
| MIRANETWORK | 2026-12-14T04:30:00Z | futures | Gate | MIRA_USDT | 1m | taker | — | 2026-12-14 00:35:00 UTC | 2026-12-14 06:28:00 UTC | 119 | 1 | 0 | 0 |
| MIRANETWORK | 2026-12-14T04:30:00Z | futures | Gate | MIRA_USDT | 1m | large_limit | state=2 | — | — | 0 | 1 | 0 | 0 |
| MIRANETWORK | 2026-12-14T04:30:00Z | futures | Gate | MIRA_USDT | 1m | large_limit | state=3 | — | — | 0 | 1 | 0 | 0 |
| MIRANETWORK | 2026-12-14T04:30:00Z | futures | Hotcoin | MIRAUSDT | 1m | orderbook | range=1 | — | — | 0 | 1 | 0 | 0 |
| MIRANETWORK | 2026-12-14T04:30:00Z | futures | Hotcoin | MIRAUSDT | 1m | orderbook | range=2 | — | — | 0 | 1 | 0 | 0 |
| MIRANETWORK | 2026-12-14T04:30:00Z | futures | Hotcoin | MIRAUSDT | 1m | taker | — | — | — | 0 | 1 | 0 | 0 |
| MIRANETWORK | 2026-12-14T04:30:00Z | futures | Hotcoin | MIRAUSDT | 1m | large_limit | state=2 | — | — | 0 | 1 | 0 | 0 |
| MIRANETWORK | 2026-12-14T04:30:00Z | futures | Hotcoin | MIRAUSDT | 1m | large_limit | state=3 | — | — | 0 | 1 | 0 | 0 |
| MIRANETWORK | 2026-12-14T04:30:00Z | futures | KuCoin | MIRAUSDTM | 1m | orderbook | range=1 | 2026-12-14 00:30:00 UTC | 2026-12-14 06:29:00 UTC | 360 | 0 | 0 | 0 |
| MIRANETWORK | 2026-12-14T04:30:00Z | futures | KuCoin | MIRAUSDTM | 1m | orderbook | range=2 | 2026-12-14 00:30:00 UTC | 2026-12-14 06:29:00 UTC | 360 | 0 | 0 | 0 |
| MIRANETWORK | 2026-12-14T04:30:00Z | futures | KuCoin | MIRAUSDTM | 1m | taker | — | 2026-12-14 00:30:00 UTC | 2026-12-14 06:29:00 UTC | 351 | 0 | 0 | 0 |
| MIRANETWORK | 2026-12-14T04:30:00Z | futures | KuCoin | MIRAUSDTM | 1m | large_limit | state=2 | — | — | 0 | 1 | 0 | 0 |
| MIRANETWORK | 2026-12-14T04:30:00Z | futures | KuCoin | MIRAUSDTM | 1m | large_limit | state=3 | — | — | 0 | 1 | 0 | 0 |
| MIRANETWORK | 2026-12-14T04:30:00Z | futures | LBank | MIRAUSDT | 1m | orderbook | range=1 | 2026-12-14 00:30:00 UTC | 2026-12-14 06:29:00 UTC | 360 | 0 | 0 | 0 |
| MIRANETWORK | 2026-12-14T04:30:00Z | futures | LBank | MIRAUSDT | 1m | orderbook | range=2 | 2026-12-14 00:30:00 UTC | 2026-12-14 06:29:00 UTC | 360 | 0 | 0 | 0 |
| MIRANETWORK | 2026-12-14T04:30:00Z | futures | LBank | MIRAUSDT | 1m | taker | — | — | — | 0 | 1 | 0 | 0 |
| MIRANETWORK | 2026-12-14T04:30:00Z | futures | LBank | MIRAUSDT | 1m | large_limit | state=2 | — | — | 0 | 1 | 0 | 0 |
| MIRANETWORK | 2026-12-14T04:30:00Z | futures | LBank | MIRAUSDT | 1m | large_limit | state=3 | 2026-12-14 01:36:55 UTC | 2026-12-14 05:50:32 UTC | 8 | 1 | 0 | 0 |
| MIRANETWORK | 2026-12-14T04:30:00Z | futures | MEXC | MIRA_USDT | 1m | orderbook | range=1 | 2026-12-14 00:30:00 UTC | 2026-12-14 06:29:00 UTC | 360 | 0 | 0 | 0 |
| MIRANETWORK | 2026-12-14T04:30:00Z | futures | MEXC | MIRA_USDT | 1m | orderbook | range=2 | 2026-12-14 00:30:00 UTC | 2026-12-14 06:29:00 UTC | 360 | 0 | 0 | 0 |
| MIRANETWORK | 2026-12-14T04:30:00Z | futures | MEXC | MIRA_USDT | 1m | taker | — | 2026-12-14 00:30:00 UTC | 2026-12-14 06:29:00 UTC | 360 | 0 | 0 | 0 |
| MIRANETWORK | 2026-12-14T04:30:00Z | futures | MEXC | MIRA_USDT | 1m | large_limit | state=2 | — | — | 0 | 1 | 0 | 0 |
| MIRANETWORK | 2026-12-14T04:30:00Z | futures | MEXC | MIRA_USDT | 1m | large_limit | state=3 | — | — | 0 | 1 | 0 | 0 |
| MIRANETWORK | 2026-12-14T04:30:00Z | futures | WhiteBIT | MIRA_PERP | 1m | orderbook | range=1 | 2026-12-14 00:30:00 UTC | 2026-12-14 06:29:00 UTC | 360 | 0 | 0 | 0 |
| MIRANETWORK | 2026-12-14T04:30:00Z | futures | WhiteBIT | MIRA_PERP | 1m | orderbook | range=2 | 2026-12-14 00:30:00 UTC | 2026-12-14 06:29:00 UTC | 360 | 0 | 0 | 0 |
| MIRANETWORK | 2026-12-14T04:30:00Z | futures | WhiteBIT | MIRA_PERP | 1m | taker | — | 2026-12-14 00:30:00 UTC | 2026-12-14 06:29:00 UTC | 360 | 0 | 0 | 0 |
| MIRANETWORK | 2026-12-14T04:30:00Z | futures | WhiteBIT | MIRA_PERP | 1m | large_limit | state=2 | — | — | 0 | 1 | 0 | 0 |
| MIRANETWORK | 2026-12-14T04:30:00Z | futures | WhiteBIT | MIRA_PERP | 1m | large_limit | state=3 | — | — | 0 | 1 | 0 | 0 |
| MIRANETWORK | 2026-12-14T13:30:00Z | spot | Binance | MIRAUSDT | 1m | orderbook | range=1 | 2026-12-14 09:30:00 UTC | 2026-12-14 15:29:00 UTC | 360 | 0 | 0 | 0 |
| MIRANETWORK | 2026-12-14T13:30:00Z | spot | Binance | MIRAUSDT | 1m | orderbook | range=2 | 2026-12-14 09:30:00 UTC | 2026-12-14 15:29:00 UTC | 360 | 0 | 0 | 0 |
| MIRANETWORK | 2026-12-14T13:30:00Z | spot | Binance | MIRAUSDT | 1m | taker | — | 2026-12-14 09:30:00 UTC | 2026-12-14 15:29:00 UTC | 359 | 0 | 0 | 0 |
| MIRANETWORK | 2026-12-14T13:30:00Z | spot | Binance | MIRAUSDT | 1m | large_limit | state=2 | — | — | 0 | 1 | 0 | 0 |
| MIRANETWORK | 2026-12-14T13:30:00Z | spot | Binance | MIRAUSDT | 1m | large_limit | state=3 | — | — | 0 | 1 | 0 | 0 |
| MIRANETWORK | 2026-12-14T13:30:00Z | spot | Bitget | MIRAUSDT | 1m | orderbook | range=1 | 2026-12-14 09:30:00 UTC | 2026-12-14 15:29:00 UTC | 360 | 0 | 0 | 0 |
| MIRANETWORK | 2026-12-14T13:30:00Z | spot | Bitget | MIRAUSDT | 1m | orderbook | range=2 | 2026-12-14 09:30:00 UTC | 2026-12-14 15:29:00 UTC | 360 | 0 | 0 | 0 |
| MIRANETWORK | 2026-12-14T13:30:00Z | spot | Bitget | MIRAUSDT | 1m | taker | — | 2026-12-14 09:32:00 UTC | 2026-12-14 15:29:00 UTC | 167 | 1 | 0 | 0 |
| MIRANETWORK | 2026-12-14T13:30:00Z | spot | Bitget | MIRAUSDT | 1m | large_limit | state=2 | — | — | 0 | 1 | 0 | 0 |
| MIRANETWORK | 2026-12-14T13:30:00Z | spot | Bitget | MIRAUSDT | 1m | large_limit | state=3 | — | — | 0 | 1 | 0 | 0 |
| MIRANETWORK | 2026-12-14T13:30:00Z | spot | Gate | MIRA_USDT | 1m | orderbook | range=1 | 2026-12-14 09:30:00 UTC | 2026-12-14 15:29:00 UTC | 360 | 0 | 0 | 0 |
| MIRANETWORK | 2026-12-14T13:30:00Z | spot | Gate | MIRA_USDT | 1m | orderbook | range=2 | 2026-12-14 09:30:00 UTC | 2026-12-14 15:29:00 UTC | 360 | 0 | 0 | 0 |
| MIRANETWORK | 2026-12-14T13:30:00Z | spot | Gate | MIRA_USDT | 1m | taker | — | 2026-12-14 09:36:00 UTC | 2026-12-14 15:29:00 UTC | 96 | 1 | 0 | 0 |
| MIRANETWORK | 2026-12-14T13:30:00Z | spot | Gate | MIRA_USDT | 1m | large_limit | state=2 | — | — | 0 | 1 | 0 | 0 |
| MIRANETWORK | 2026-12-14T13:30:00Z | spot | Gate | MIRA_USDT | 1m | large_limit | state=3 | — | — | 0 | 1 | 0 | 0 |
| MIRANETWORK | 2026-12-14T13:30:00Z | spot | Kraken | MIRA/USD | 1m | orderbook | range=1 | 2026-12-14 09:30:00 UTC | 2026-12-14 15:29:00 UTC | 360 | 0 | 0 | 0 |
| MIRANETWORK | 2026-12-14T13:30:00Z | spot | Kraken | MIRA/USD | 1m | orderbook | range=2 | 2026-12-14 09:30:00 UTC | 2026-12-14 15:29:00 UTC | 360 | 0 | 0 | 0 |
| MIRANETWORK | 2026-12-14T13:30:00Z | spot | Kraken | MIRA/USD | 1m | taker | — | 2026-12-14 09:35:00 UTC | 2026-12-14 15:29:00 UTC | 59 | 1 | 0 | 0 |
| MIRANETWORK | 2026-12-14T13:30:00Z | spot | Kraken | MIRA/USD | 1m | large_limit | state=2 | — | — | 0 | 1 | 0 | 0 |
| MIRANETWORK | 2026-12-14T13:30:00Z | spot | Kraken | MIRA/USD | 1m | large_limit | state=3 | — | — | 0 | 1 | 0 | 0 |
| MIRANETWORK | 2026-12-14T13:30:00Z | spot | Upbit | MIRA-KRW | 1m | orderbook | range=1 | 2026-12-14 09:30:00 UTC | 2026-12-14 15:29:00 UTC | 360 | 0 | 0 | 0 |
| MIRANETWORK | 2026-12-14T13:30:00Z | spot | Upbit | MIRA-KRW | 1m | orderbook | range=2 | 2026-12-14 09:30:00 UTC | 2026-12-14 15:29:00 UTC | 360 | 0 | 0 | 0 |
| MIRANETWORK | 2026-12-14T13:30:00Z | spot | Upbit | MIRA-KRW | 1m | taker | — | 2026-12-14 09:30:00 UTC | 2026-12-14 15:29:00 UTC | 358 | 0 | 0 | 0 |
| MIRANETWORK | 2026-12-14T13:30:00Z | spot | Upbit | MIRA-KRW | 1m | large_limit | state=2 | 2026-12-14 09:32:12 UTC | 2026-12-14 15:29:10 UTC | 5 | 1 | 0 | 0 |
| MIRANETWORK | 2026-12-14T13:30:00Z | spot | Upbit | MIRA-KRW | 1m | large_limit | state=3 | 2026-12-14 09:30:07 UTC | 2026-12-14 15:26:47 UTC | 97 | 0 | 0 | 0 |
| MIRANETWORK | 2026-12-14T13:30:00Z | spot | Upbit | MIRA-USDT | 1m | orderbook | range=1 | — | — | 0 | 1 | 0 | 0 |
| MIRANETWORK | 2026-12-14T13:30:00Z | spot | Upbit | MIRA-USDT | 1m | orderbook | range=2 | — | — | 0 | 1 | 0 | 0 |
| MIRANETWORK | 2026-12-14T13:30:00Z | spot | Upbit | MIRA-USDT | 1m | taker | — | — | — | 0 | 1 | 0 | 0 |
| MIRANETWORK | 2026-12-14T13:30:00Z | spot | Upbit | MIRA-USDT | 1m | large_limit | state=2 | — | — | 0 | 1 | 0 | 0 |
| MIRANETWORK | 2026-12-14T13:30:00Z | spot | Upbit | MIRA-USDT | 1m | large_limit | state=3 | — | — | 0 | 1 | 0 | 0 |
| MIRANETWORK | 2026-12-14T13:30:00Z | futures | Binance | MIRAUSDT | 1m | orderbook | range=1 | 2026-12-14 09:30:00 UTC | 2026-12-14 15:29:00 UTC | 360 | 0 | 0 | 0 |
| MIRANETWORK | 2026-12-14T13:30:00Z | futures | Binance | MIRAUSDT | 1m | orderbook | range=2 | 2026-12-14 09:30:00 UTC | 2026-12-14 15:29:00 UTC | 360 | 0 | 0 | 0 |
| MIRANETWORK | 2026-12-14T13:30:00Z | futures | Binance | MIRAUSDT | 1m | taker | — | 2026-12-14 09:30:00 UTC | 2026-12-14 15:29:00 UTC | 360 | 0 | 0 | 0 |
| MIRANETWORK | 2026-12-14T13:30:00Z | futures | Binance | MIRAUSDT | 1m | large_limit | state=2 | — | — | 0 | 1 | 0 | 0 |
| MIRANETWORK | 2026-12-14T13:30:00Z | futures | Binance | MIRAUSDT | 1m | large_limit | state=3 | 2026-12-14 11:08:08 UTC | 2026-12-14 15:29:21 UTC | 74 | 1 | 0 | 0 |
| MIRANETWORK | 2026-12-14T13:30:00Z | futures | Bitget | MIRAUSDT_UMCBL | 1m | orderbook | range=1 | 2026-12-14 09:30:00 UTC | 2026-12-14 15:29:00 UTC | 360 | 0 | 0 | 0 |
| MIRANETWORK | 2026-12-14T13:30:00Z | futures | Bitget | MIRAUSDT_UMCBL | 1m | orderbook | range=2 | 2026-12-14 09:30:00 UTC | 2026-12-14 15:29:00 UTC | 360 | 0 | 0 | 0 |
| MIRANETWORK | 2026-12-14T13:30:00Z | futures | Bitget | MIRAUSDT_UMCBL | 1m | taker | — | 2026-12-14 09:30:00 UTC | 2026-12-14 15:29:00 UTC | 346 | 0 | 0 | 0 |
| MIRANETWORK | 2026-12-14T13:30:00Z | futures | Bitget | MIRAUSDT_UMCBL | 1m | large_limit | state=2 | — | — | 0 | 1 | 0 | 0 |
| MIRANETWORK | 2026-12-14T13:30:00Z | futures | Bitget | MIRAUSDT_UMCBL | 1m | large_limit | state=3 | — | — | 0 | 1 | 0 | 0 |
| MIRANETWORK | 2026-12-14T13:30:00Z | futures | Bitunix | MIRAUSDT | 1m | orderbook | range=1 | 2026-12-14 09:30:00 UTC | 2026-12-14 15:29:00 UTC | 360 | 0 | 0 | 0 |
| MIRANETWORK | 2026-12-14T13:30:00Z | futures | Bitunix | MIRAUSDT | 1m | orderbook | range=2 | 2026-12-14 09:30:00 UTC | 2026-12-14 15:29:00 UTC | 360 | 0 | 0 | 0 |
| MIRANETWORK | 2026-12-14T13:30:00Z | futures | Bitunix | MIRAUSDT | 1m | taker | — | 2026-12-14 09:30:00 UTC | 2026-12-14 15:29:00 UTC | 360 | 0 | 0 | 0 |
| MIRANETWORK | 2026-12-14T13:30:00Z | futures | Bitunix | MIRAUSDT | 1m | large_limit | state=2 | — | — | 0 | 1 | 0 | 0 |
| MIRANETWORK | 2026-12-14T13:30:00Z | futures | Bitunix | MIRAUSDT | 1m | large_limit | state=3 | 2026-12-14 09:33:00 UTC | 2026-12-14 15:29:31 UTC | 404 | 0 | 0 | 0 |
| MIRANETWORK | 2026-12-14T13:30:00Z | futures | Bybit | MIRAUSDT | 1m | orderbook | range=1 | 2026-12-14 09:30:00 UTC | 2026-12-14 15:29:00 UTC | 360 | 0 | 0 | 0 |
| MIRANETWORK | 2026-12-14T13:30:00Z | futures | Bybit | MIRAUSDT | 1m | orderbook | range=2 | 2026-12-14 09:30:00 UTC | 2026-12-14 15:29:00 UTC | 360 | 0 | 0 | 0 |
| MIRANETWORK | 2026-12-14T13:30:00Z | futures | Bybit | MIRAUSDT | 1m | taker | — | 2026-12-14 09:30:00 UTC | 2026-12-14 15:29:00 UTC | 360 | 0 | 0 | 0 |
| MIRANETWORK | 2026-12-14T13:30:00Z | futures | Bybit | MIRAUSDT | 1m | large_limit | state=2 | 2026-12-14 14:24:47 UTC | 2026-12-14 14:24:47 UTC | 1 | 1 | 0 | 0 |
| MIRANETWORK | 2026-12-14T13:30:00Z | futures | Bybit | MIRAUSDT | 1m | large_limit | state=3 | — | — | 0 | 1 | 0 | 0 |
| MIRANETWORK | 2026-12-14T13:30:00Z | futures | Gate | MIRA_USDT | 1m | orderbook | range=1 | 2026-12-14 09:30:00 UTC | 2026-12-14 15:29:00 UTC | 360 | 0 | 0 | 0 |
| MIRANETWORK | 2026-12-14T13:30:00Z | futures | Gate | MIRA_USDT | 1m | orderbook | range=2 | 2026-12-14 09:30:00 UTC | 2026-12-14 15:29:00 UTC | 360 | 0 | 0 | 0 |
| MIRANETWORK | 2026-12-14T13:30:00Z | futures | Gate | MIRA_USDT | 1m | taker | — | 2026-12-14 09:30:00 UTC | 2026-12-14 15:29:00 UTC | 293 | 0 | 0 | 0 |
| MIRANETWORK | 2026-12-14T13:30:00Z | futures | Gate | MIRA_USDT | 1m | large_limit | state=2 | — | — | 0 | 1 | 0 | 0 |
| MIRANETWORK | 2026-12-14T13:30:00Z | futures | Gate | MIRA_USDT | 1m | large_limit | state=3 | — | — | 0 | 1 | 0 | 0 |
| MIRANETWORK | 2026-12-14T13:30:00Z | futures | Hotcoin | MIRAUSDT | 1m | orderbook | range=1 | — | — | 0 | 1 | 0 | 0 |
| MIRANETWORK | 2026-12-14T13:30:00Z | futures | Hotcoin | MIRAUSDT | 1m | orderbook | range=2 | — | — | 0 | 1 | 0 | 0 |
| MIRANETWORK | 2026-12-14T13:30:00Z | futures | Hotcoin | MIRAUSDT | 1m | taker | — | — | — | 0 | 1 | 0 | 0 |
| MIRANETWORK | 2026-12-14T13:30:00Z | futures | Hotcoin | MIRAUSDT | 1m | large_limit | state=2 | — | — | 0 | 1 | 0 | 0 |
| MIRANETWORK | 2026-12-14T13:30:00Z | futures | Hotcoin | MIRAUSDT | 1m | large_limit | state=3 | — | — | 0 | 1 | 0 | 0 |
| MIRANETWORK | 2026-12-14T13:30:00Z | futures | KuCoin | MIRAUSDTM | 1m | orderbook | range=1 | 2026-12-14 09:30:00 UTC | 2026-12-14 15:29:00 UTC | 360 | 0 | 0 | 0 |
| MIRANETWORK | 2026-12-14T13:30:00Z | futures | KuCoin | MIRAUSDTM | 1m | orderbook | range=2 | 2026-12-14 09:30:00 UTC | 2026-12-14 15:29:00 UTC | 360 | 0 | 0 | 0 |
| MIRANETWORK | 2026-12-14T13:30:00Z | futures | KuCoin | MIRAUSDTM | 1m | taker | — | 2026-12-14 09:30:00 UTC | 2026-12-14 15:29:00 UTC | 359 | 0 | 0 | 0 |
| MIRANETWORK | 2026-12-14T13:30:00Z | futures | KuCoin | MIRAUSDTM | 1m | large_limit | state=2 | — | — | 0 | 1 | 0 | 0 |
| MIRANETWORK | 2026-12-14T13:30:00Z | futures | KuCoin | MIRAUSDTM | 1m | large_limit | state=3 | — | — | 0 | 1 | 0 | 0 |
| MIRANETWORK | 2026-12-14T13:30:00Z | futures | LBank | MIRAUSDT | 1m | orderbook | range=1 | 2026-12-14 09:30:00 UTC | 2026-12-14 15:29:00 UTC | 360 | 0 | 0 | 0 |
| MIRANETWORK | 2026-12-14T13:30:00Z | futures | LBank | MIRAUSDT | 1m | orderbook | range=2 | 2026-12-14 09:30:00 UTC | 2026-12-14 15:29:00 UTC | 360 | 0 | 0 | 0 |
| MIRANETWORK | 2026-12-14T13:30:00Z | futures | LBank | MIRAUSDT | 1m | taker | — | — | — | 0 | 1 | 0 | 0 |
| MIRANETWORK | 2026-12-14T13:30:00Z | futures | LBank | MIRAUSDT | 1m | large_limit | state=2 | — | — | 0 | 1 | 0 | 0 |
| MIRANETWORK | 2026-12-14T13:30:00Z | futures | LBank | MIRAUSDT | 1m | large_limit | state=3 | 2026-12-14 14:13:49 UTC | 2026-12-14 14:17:30 UTC | 2 | 1 | 0 | 0 |
| MIRANETWORK | 2026-12-14T13:30:00Z | futures | MEXC | MIRA_USDT | 1m | orderbook | range=1 | 2026-12-14 09:30:00 UTC | 2026-12-14 15:29:00 UTC | 360 | 0 | 0 | 0 |
| MIRANETWORK | 2026-12-14T13:30:00Z | futures | MEXC | MIRA_USDT | 1m | orderbook | range=2 | 2026-12-14 09:30:00 UTC | 2026-12-14 15:29:00 UTC | 360 | 0 | 0 | 0 |
| MIRANETWORK | 2026-12-14T13:30:00Z | futures | MEXC | MIRA_USDT | 1m | taker | — | 2026-12-14 09:30:00 UTC | 2026-12-14 15:29:00 UTC | 360 | 0 | 0 | 0 |
| MIRANETWORK | 2026-12-14T13:30:00Z | futures | MEXC | MIRA_USDT | 1m | large_limit | state=2 | — | — | 0 | 1 | 0 | 0 |
| MIRANETWORK | 2026-12-14T13:30:00Z | futures | MEXC | MIRA_USDT | 1m | large_limit | state=3 | 2026-12-14 09:50:34 UTC | 2026-12-14 09:50:34 UTC | 1 | 1 | 0 | 0 |
| MIRANETWORK | 2026-12-14T13:30:00Z | futures | WhiteBIT | MIRA_PERP | 1m | orderbook | range=1 | 2026-12-14 09:30:00 UTC | 2026-12-14 15:29:00 UTC | 360 | 0 | 0 | 0 |
| MIRANETWORK | 2026-12-14T13:30:00Z | futures | WhiteBIT | MIRA_PERP | 1m | orderbook | range=2 | 2026-12-14 09:30:00 UTC | 2026-12-14 15:29:00 UTC | 360 | 0 | 0 | 0 |
| MIRANETWORK | 2026-12-14T13:30:00Z | futures | WhiteBIT | MIRA_PERP | 1m | taker | — | 2026-12-14 09:30:00 UTC | 2026-12-14 15:29:00 UTC | 358 | 0 | 0 | 0 |
| MIRANETWORK | 2026-12-14T13:30:00Z | futures | WhiteBIT | MIRA_PERP | 1m | large_limit | state=2 | — | — | 0 | 1 | 0 | 0 |
| MIRANETWORK | 2026-12-14T13:30:00Z | futures | WhiteBIT | MIRA_PERP | 1m | large_limit | state=3 | — | — | 0 | 1 | 0 | 0 |
| TAIKO | 2026-12-13T23:30:00Z | spot | Binance Alpha | TAIKO_USDC | 1m | orderbook | range=1 | — | — | 0 | 1 | 0 | 0 |
| TAIKO | 2026-12-13T23:30:00Z | spot | Binance Alpha | TAIKO_USDC | 1m | orderbook | range=2 | — | — | 0 | 1 | 0 | 0 |
| TAIKO | 2026-12-13T23:30:00Z | spot | Binance Alpha | TAIKO_USDC | 1m | taker | — | 2026-12-13 20:26:00 UTC | 2026-12-14 01:21:00 UTC | 15 | 1 | 0 | 0 |
| TAIKO | 2026-12-13T23:30:00Z | spot | Binance Alpha | TAIKO_USDC | 1m | large_limit | state=2 | — | — | 0 | 1 | 0 | 0 |
| TAIKO | 2026-12-13T23:30:00Z | spot | Binance Alpha | TAIKO_USDC | 1m | large_limit | state=3 | — | — | 0 | 1 | 0 | 0 |
| TAIKO | 2026-12-13T23:30:00Z | spot | Binance Alpha | TAIKO_USDT | 1m | orderbook | range=1 | — | — | 0 | 1 | 0 | 0 |
| TAIKO | 2026-12-13T23:30:00Z | spot | Binance Alpha | TAIKO_USDT | 1m | orderbook | range=2 | — | — | 0 | 1 | 0 | 0 |
| TAIKO | 2026-12-13T23:30:00Z | spot | Binance Alpha | TAIKO_USDT | 1m | taker | — | 2026-12-14 00:03:00 UTC | 2026-12-14 01:29:00 UTC | 67 | 1 | 0 | 0 |
| TAIKO | 2026-12-13T23:30:00Z | spot | Binance Alpha | TAIKO_USDT | 1m | large_limit | state=2 | — | — | 0 | 1 | 0 | 0 |
| TAIKO | 2026-12-13T23:30:00Z | spot | Binance Alpha | TAIKO_USDT | 1m | large_limit | state=3 | — | — | 0 | 1 | 0 | 0 |
| TAIKO | 2026-12-13T23:30:00Z | spot | Bitget | TAIKOUSDT | 1m | orderbook | range=1 | 2026-12-13 19:30:00 UTC | 2026-12-14 01:29:00 UTC | 360 | 0 | 0 | 0 |
| TAIKO | 2026-12-13T23:30:00Z | spot | Bitget | TAIKOUSDT | 1m | orderbook | range=2 | 2026-12-13 19:30:00 UTC | 2026-12-14 01:29:00 UTC | 360 | 0 | 0 | 0 |
| TAIKO | 2026-12-13T23:30:00Z | spot | Bitget | TAIKOUSDT | 1m | taker | — | 2026-12-13 19:30:00 UTC | 2026-12-14 01:29:00 UTC | 318 | 0 | 0 | 0 |
| TAIKO | 2026-12-13T23:30:00Z | spot | Bitget | TAIKOUSDT | 1m | large_limit | state=2 | — | — | 0 | 1 | 0 | 0 |
| TAIKO | 2026-12-13T23:30:00Z | spot | Bitget | TAIKOUSDT | 1m | large_limit | state=3 | — | — | 0 | 1 | 0 | 0 |
| TAIKO | 2026-12-13T23:30:00Z | spot | Bybit | TAIKOUSDT | 1m | orderbook | range=1 | 2026-12-13 19:30:00 UTC | 2026-12-14 01:29:00 UTC | 360 | 0 | 0 | 0 |
| TAIKO | 2026-12-13T23:30:00Z | spot | Bybit | TAIKOUSDT | 1m | orderbook | range=2 | 2026-12-13 19:30:00 UTC | 2026-12-14 01:29:00 UTC | 360 | 0 | 0 | 0 |
| TAIKO | 2026-12-13T23:30:00Z | spot | Bybit | TAIKOUSDT | 1m | taker | — | 2026-12-13 19:30:00 UTC | 2026-12-14 01:29:00 UTC | 324 | 0 | 0 | 0 |
| TAIKO | 2026-12-13T23:30:00Z | spot | Bybit | TAIKOUSDT | 1m | large_limit | state=2 | — | — | 0 | 1 | 0 | 0 |
| TAIKO | 2026-12-13T23:30:00Z | spot | Bybit | TAIKOUSDT | 1m | large_limit | state=3 | 2026-12-14 00:49:30 UTC | 2026-12-14 00:49:30 UTC | 1 | 1 | 0 | 0 |
| TAIKO | 2026-12-13T23:30:00Z | spot | Gate | TAIKO_USDT | 1m | orderbook | range=1 | 2026-12-13 19:30:00 UTC | 2026-12-14 01:29:00 UTC | 360 | 0 | 0 | 0 |
| TAIKO | 2026-12-13T23:30:00Z | spot | Gate | TAIKO_USDT | 1m | orderbook | range=2 | 2026-12-13 19:30:00 UTC | 2026-12-14 01:29:00 UTC | 360 | 0 | 0 | 0 |
| TAIKO | 2026-12-13T23:30:00Z | spot | Gate | TAIKO_USDT | 1m | taker | — | 2026-12-13 19:32:00 UTC | 2026-12-14 01:29:00 UTC | 206 | 1 | 0 | 0 |
| TAIKO | 2026-12-13T23:30:00Z | spot | Gate | TAIKO_USDT | 1m | large_limit | state=2 | — | — | 0 | 1 | 0 | 0 |
| TAIKO | 2026-12-13T23:30:00Z | spot | Gate | TAIKO_USDT | 1m | large_limit | state=3 | — | — | 0 | 1 | 0 | 0 |
| TAIKO | 2026-12-13T23:30:00Z | spot | Upbit | TAIKO-KRW | 1m | orderbook | range=1 | 2026-12-13 19:30:00 UTC | 2026-12-14 01:29:00 UTC | 360 | 0 | 0 | 0 |
| TAIKO | 2026-12-13T23:30:00Z | spot | Upbit | TAIKO-KRW | 1m | orderbook | range=2 | 2026-12-13 19:30:00 UTC | 2026-12-14 01:29:00 UTC | 360 | 0 | 0 | 0 |
| TAIKO | 2026-12-13T23:30:00Z | spot | Upbit | TAIKO-KRW | 1m | taker | — | 2026-12-13 19:40:00 UTC | 2026-12-14 01:29:00 UTC | 193 | 1 | 0 | 0 |
| TAIKO | 2026-12-13T23:30:00Z | spot | Upbit | TAIKO-KRW | 1m | large_limit | state=2 | 2026-12-14 00:06:05 UTC | 2026-12-14 00:33:18 UTC | 3 | 1 | 0 | 0 |
| TAIKO | 2026-12-13T23:30:00Z | spot | Upbit | TAIKO-KRW | 1m | large_limit | state=3 | 2026-12-14 00:06:53 UTC | 2026-12-14 00:44:04 UTC | 17 | 1 | 0 | 0 |
| TAIKO | 2026-12-13T23:30:00Z | spot | Upbit | TAIKO-USDT | 1m | orderbook | range=1 | — | — | 0 | 1 | 0 | 0 |
| TAIKO | 2026-12-13T23:30:00Z | spot | Upbit | TAIKO-USDT | 1m | orderbook | range=2 | — | — | 0 | 1 | 0 | 0 |
| TAIKO | 2026-12-13T23:30:00Z | spot | Upbit | TAIKO-USDT | 1m | taker | — | — | — | 0 | 1 | 0 | 0 |
| TAIKO | 2026-12-13T23:30:00Z | spot | Upbit | TAIKO-USDT | 1m | large_limit | state=2 | — | — | 0 | 1 | 0 | 0 |
| TAIKO | 2026-12-13T23:30:00Z | spot | Upbit | TAIKO-USDT | 1m | large_limit | state=3 | — | — | 0 | 1 | 0 | 0 |
| TAIKO | 2026-12-13T23:30:00Z | futures | Aster | TAIKOUSDT | 1m | orderbook | range=1 | 2026-12-13 19:30:00 UTC | 2026-12-14 01:29:00 UTC | 360 | 0 | 0 | 0 |
| TAIKO | 2026-12-13T23:30:00Z | futures | Aster | TAIKOUSDT | 1m | orderbook | range=2 | 2026-12-13 19:30:00 UTC | 2026-12-14 01:29:00 UTC | 360 | 0 | 0 | 0 |
| TAIKO | 2026-12-13T23:30:00Z | futures | Aster | TAIKOUSDT | 1m | taker | — | — | — | 0 | 1 | 0 | 0 |
| TAIKO | 2026-12-13T23:30:00Z | futures | Aster | TAIKOUSDT | 1m | large_limit | state=2 | — | — | 0 | 1 | 0 | 0 |
| TAIKO | 2026-12-13T23:30:00Z | futures | Aster | TAIKOUSDT | 1m | large_limit | state=3 | — | — | 0 | 1 | 0 | 0 |
| TAIKO | 2026-12-13T23:30:00Z | futures | Binance | TAIKOUSDT | 1m | orderbook | range=1 | 2026-12-13 19:30:00 UTC | 2026-12-14 01:29:00 UTC | 360 | 0 | 0 | 0 |
| TAIKO | 2026-12-13T23:30:00Z | futures | Binance | TAIKOUSDT | 1m | orderbook | range=2 | 2026-12-13 19:30:00 UTC | 2026-12-14 01:29:00 UTC | 360 | 0 | 0 | 0 |
| TAIKO | 2026-12-13T23:30:00Z | futures | Binance | TAIKOUSDT | 1m | taker | — | 2026-12-13 19:30:00 UTC | 2026-12-14 01:29:00 UTC | 355 | 0 | 0 | 0 |
| TAIKO | 2026-12-13T23:30:00Z | futures | Binance | TAIKOUSDT | 1m | large_limit | state=2 | 2026-12-14 00:18:30 UTC | 2026-12-14 00:19:26 UTC | 2 | 1 | 0 | 0 |
| TAIKO | 2026-12-13T23:30:00Z | futures | Binance | TAIKOUSDT | 1m | large_limit | state=3 | 2026-12-14 00:09:08 UTC | 2026-12-14 01:10:57 UTC | 6 | 1 | 0 | 0 |
| TAIKO | 2026-12-13T23:30:00Z | futures | BingX | TAIKO-USDT | 1m | orderbook | range=1 | 2026-12-13 19:30:00 UTC | 2026-12-14 01:29:00 UTC | 360 | 0 | 0 | 0 |
| TAIKO | 2026-12-13T23:30:00Z | futures | BingX | TAIKO-USDT | 1m | orderbook | range=2 | 2026-12-13 19:30:00 UTC | 2026-12-14 01:29:00 UTC | 360 | 0 | 0 | 0 |
| TAIKO | 2026-12-13T23:30:00Z | futures | BingX | TAIKO-USDT | 1m | taker | — | 2026-12-13 19:30:00 UTC | 2026-12-14 01:29:00 UTC | 360 | 0 | 0 | 0 |
| TAIKO | 2026-12-13T23:30:00Z | futures | BingX | TAIKO-USDT | 1m | large_limit | state=2 | — | — | 0 | 1 | 0 | 0 |
| TAIKO | 2026-12-13T23:30:00Z | futures | BingX | TAIKO-USDT | 1m | large_limit | state=3 | 2026-12-13 21:21:41 UTC | 2026-12-14 01:29:53 UTC | 111 | 1 | 0 | 0 |
| TAIKO | 2026-12-13T23:30:00Z | futures | Bitget | TAIKOUSDT_UMCBL | 1m | orderbook | range=1 | 2026-12-13 19:30:00 UTC | 2026-12-14 01:29:00 UTC | 360 | 0 | 0 | 0 |
| TAIKO | 2026-12-13T23:30:00Z | futures | Bitget | TAIKOUSDT_UMCBL | 1m | orderbook | range=2 | 2026-12-13 19:30:00 UTC | 2026-12-14 01:29:00 UTC | 360 | 0 | 0 | 0 |
| TAIKO | 2026-12-13T23:30:00Z | futures | Bitget | TAIKOUSDT_UMCBL | 1m | taker | — | 2026-12-13 20:16:00 UTC | 2026-12-14 01:29:00 UTC | 99 | 1 | 0 | 0 |
| TAIKO | 2026-12-13T23:30:00Z | futures | Bitget | TAIKOUSDT_UMCBL | 1m | large_limit | state=2 | — | — | 0 | 1 | 0 | 0 |
| TAIKO | 2026-12-13T23:30:00Z | futures | Bitget | TAIKOUSDT_UMCBL | 1m | large_limit | state=3 | — | — | 0 | 1 | 0 | 0 |
| TAIKO | 2026-12-13T23:30:00Z | futures | Bitunix | TAIKOUSDT | 1m | orderbook | range=1 | 2026-12-13 19:30:00 UTC | 2026-12-14 01:29:00 UTC | 360 | 0 | 0 | 0 |
| TAIKO | 2026-12-13T23:30:00Z | futures | Bitunix | TAIKOUSDT | 1m | orderbook | range=2 | 2026-12-13 19:30:00 UTC | 2026-12-14 01:29:00 UTC | 360 | 0 | 0 | 0 |
| TAIKO | 2026-12-13T23:30:00Z | futures | Bitunix | TAIKOUSDT | 1m | taker | — | 2026-12-13 19:30:00 UTC | 2026-12-14 01:29:00 UTC | 360 | 0 | 0 | 0 |
| TAIKO | 2026-12-13T23:30:00Z | futures | Bitunix | TAIKOUSDT | 1m | large_limit | state=2 | — | — | 0 | 1 | 0 | 0 |
| TAIKO | 2026-12-13T23:30:00Z | futures | Bitunix | TAIKOUSDT | 1m | large_limit | state=3 | — | — | 0 | 1 | 0 | 0 |
| TAIKO | 2026-12-13T23:30:00Z | futures | Bybit | TAIKOUSDT | 1m | orderbook | range=1 | 2026-12-13 19:30:00 UTC | 2026-12-14 01:29:00 UTC | 360 | 0 | 0 | 0 |
| TAIKO | 2026-12-13T23:30:00Z | futures | Bybit | TAIKOUSDT | 1m | orderbook | range=2 | 2026-12-13 19:30:00 UTC | 2026-12-14 01:29:00 UTC | 360 | 0 | 0 | 0 |
| TAIKO | 2026-12-13T23:30:00Z | futures | Bybit | TAIKOUSDT | 1m | taker | — | 2026-12-13 19:30:00 UTC | 2026-12-14 01:29:00 UTC | 285 | 0 | 0 | 0 |
| TAIKO | 2026-12-13T23:30:00Z | futures | Bybit | TAIKOUSDT | 1m | large_limit | state=2 | — | — | 0 | 1 | 0 | 0 |
| TAIKO | 2026-12-13T23:30:00Z | futures | Bybit | TAIKOUSDT | 1m | large_limit | state=3 | — | — | 0 | 1 | 0 | 0 |
| TAIKO | 2026-12-13T23:30:00Z | futures | Gate | TAIKO_USDT | 1m | orderbook | range=1 | — | — | 0 | 1 | 0 | 0 |
| TAIKO | 2026-12-13T23:30:00Z | futures | Gate | TAIKO_USDT | 1m | orderbook | range=2 | — | — | 0 | 1 | 0 | 0 |
| TAIKO | 2026-12-13T23:30:00Z | futures | Gate | TAIKO_USDT | 1m | taker | — | 2026-12-13 20:04:00 UTC | 2026-12-14 01:29:00 UTC | 95 | 1 | 0 | 0 |
| TAIKO | 2026-12-13T23:30:00Z | futures | Gate | TAIKO_USDT | 1m | large_limit | state=2 | — | — | 0 | 1 | 0 | 0 |
| TAIKO | 2026-12-13T23:30:00Z | futures | Gate | TAIKO_USDT | 1m | large_limit | state=3 | — | — | 0 | 1 | 0 | 0 |
| TAIKO | 2026-12-13T23:30:00Z | futures | KuCoin | TAIKOUSDTM | 1m | orderbook | range=1 | 2026-12-13 19:37:00 UTC | 2026-12-14 01:29:00 UTC | 353 | 1 | 0 | 0 |
| TAIKO | 2026-12-13T23:30:00Z | futures | KuCoin | TAIKOUSDTM | 1m | orderbook | range=2 | 2026-12-13 19:37:00 UTC | 2026-12-14 01:29:00 UTC | 353 | 1 | 0 | 0 |
| TAIKO | 2026-12-13T23:30:00Z | futures | KuCoin | TAIKOUSDTM | 1m | taker | — | 2026-12-13 19:36:00 UTC | 2026-12-14 01:29:00 UTC | 250 | 1 | 0 | 0 |
| TAIKO | 2026-12-13T23:30:00Z | futures | KuCoin | TAIKOUSDTM | 1m | large_limit | state=2 | — | — | 0 | 1 | 0 | 0 |
| TAIKO | 2026-12-13T23:30:00Z | futures | KuCoin | TAIKOUSDTM | 1m | large_limit | state=3 | — | — | 0 | 1 | 0 | 0 |
| TAIKO | 2026-12-13T23:30:00Z | futures | LBank | TAIKOUSDT | 1m | orderbook | range=1 | 2026-12-13 19:30:00 UTC | 2026-12-14 01:29:00 UTC | 360 | 0 | 0 | 0 |
| TAIKO | 2026-12-13T23:30:00Z | futures | LBank | TAIKOUSDT | 1m | orderbook | range=2 | 2026-12-13 19:30:00 UTC | 2026-12-14 01:29:00 UTC | 360 | 0 | 0 | 0 |
| TAIKO | 2026-12-13T23:30:00Z | futures | LBank | TAIKOUSDT | 1m | taker | — | 2026-12-13 19:30:00 UTC | 2026-12-14 01:29:00 UTC | 357 | 0 | 0 | 0 |
| TAIKO | 2026-12-13T23:30:00Z | futures | LBank | TAIKOUSDT | 1m | large_limit | state=2 | — | — | 0 | 1 | 0 | 0 |
| TAIKO | 2026-12-13T23:30:00Z | futures | LBank | TAIKOUSDT | 1m | large_limit | state=3 | 2026-12-14 00:13:09 UTC | 2026-12-14 00:19:08 UTC | 2 | 1 | 1 | 0 |
| TAIKO | 2026-12-13T23:30:00Z | futures | MEXC | TAIKO_USDT | 1m | orderbook | range=1 | 2026-12-13 19:30:00 UTC | 2026-12-14 01:29:00 UTC | 360 | 0 | 0 | 0 |
| TAIKO | 2026-12-13T23:30:00Z | futures | MEXC | TAIKO_USDT | 1m | orderbook | range=2 | 2026-12-13 19:30:00 UTC | 2026-12-14 01:29:00 UTC | 360 | 0 | 0 | 0 |
| TAIKO | 2026-12-13T23:30:00Z | futures | MEXC | TAIKO_USDT | 1m | taker | — | 2026-12-13 19:30:00 UTC | 2026-12-14 01:29:00 UTC | 360 | 0 | 0 | 0 |
| TAIKO | 2026-12-13T23:30:00Z | futures | MEXC | TAIKO_USDT | 1m | large_limit | state=2 | — | — | 0 | 1 | 0 | 0 |
| TAIKO | 2026-12-13T23:30:00Z | futures | MEXC | TAIKO_USDT | 1m | large_limit | state=3 | — | — | 0 | 1 | 0 | 0 |
| AT | 2026-12-11T05:00:00Z | spot | Binance | ATUSDT | 5m | orderbook | range=1 | 2026-12-11 01:00:00 UTC | 2026-12-11 06:55:00 UTC | 72 | 0 | 0 | 0 |
| AT | 2026-12-11T05:00:00Z | spot | Binance | ATUSDT | 5m | orderbook | range=2 | 2026-12-11 01:00:00 UTC | 2026-12-11 06:55:00 UTC | 72 | 0 | 0 | 0 |
| AT | 2026-12-11T05:00:00Z | spot | Binance | ATUSDT | 5m | taker | — | 2026-12-11 01:00:00 UTC | 2026-12-11 06:55:00 UTC | 65 | 0 | 0 | 0 |
| AT | 2026-12-11T05:00:00Z | spot | Binance | ATUSDT | 5m | large_limit | state=2 | — | — | 0 | 1 | 0 | 0 |
| AT | 2026-12-11T05:00:00Z | spot | Binance | ATUSDT | 5m | large_limit | state=3 | — | — | 0 | 1 | 0 | 0 |
| AT | 2026-12-11T05:00:00Z | spot | Gate | AT_USDT | 5m | orderbook | range=1 | 2026-12-11 01:00:00 UTC | 2026-12-11 06:55:00 UTC | 72 | 0 | 0 | 0 |
| AT | 2026-12-11T05:00:00Z | spot | Gate | AT_USDT | 5m | orderbook | range=2 | 2026-12-11 01:00:00 UTC | 2026-12-11 06:55:00 UTC | 72 | 0 | 0 | 0 |
| AT | 2026-12-11T05:00:00Z | spot | Gate | AT_USDT | 5m | taker | — | 2026-12-11 02:15:00 UTC | 2026-12-11 06:55:00 UTC | 18 | 1 | 0 | 0 |
| AT | 2026-12-11T05:00:00Z | spot | Gate | AT_USDT | 5m | large_limit | state=2 | — | — | 0 | 1 | 0 | 0 |
| AT | 2026-12-11T05:00:00Z | spot | Gate | AT_USDT | 5m | large_limit | state=3 | — | — | 0 | 1 | 0 | 0 |
| AT | 2026-12-11T05:00:00Z | futures | Aster | ATUSDT | 5m | orderbook | range=1 | 2026-12-11 01:00:00 UTC | 2026-12-11 06:55:00 UTC | 72 | 0 | 0 | 0 |
| AT | 2026-12-11T05:00:00Z | futures | Aster | ATUSDT | 5m | orderbook | range=2 | 2026-12-11 01:00:00 UTC | 2026-12-11 06:55:00 UTC | 72 | 0 | 0 | 0 |
| AT | 2026-12-11T05:00:00Z | futures | Aster | ATUSDT | 5m | taker | — | 2026-12-11 01:35:00 UTC | 2026-12-11 06:55:00 UTC | 19 | 1 | 0 | 0 |
| AT | 2026-12-11T05:00:00Z | futures | Aster | ATUSDT | 5m | large_limit | state=2 | — | — | 0 | 1 | 0 | 0 |
| AT | 2026-12-11T05:00:00Z | futures | Aster | ATUSDT | 5m | large_limit | state=3 | — | — | 0 | 1 | 0 | 0 |
| AT | 2026-12-11T05:00:00Z | futures | Binance | ATUSDT | 5m | orderbook | range=1 | 2026-12-11 01:00:00 UTC | 2026-12-11 06:55:00 UTC | 72 | 0 | 0 | 0 |
| AT | 2026-12-11T05:00:00Z | futures | Binance | ATUSDT | 5m | orderbook | range=2 | 2026-12-11 01:00:00 UTC | 2026-12-11 06:55:00 UTC | 72 | 0 | 0 | 0 |
| AT | 2026-12-11T05:00:00Z | futures | Binance | ATUSDT | 5m | taker | — | 2026-12-11 01:00:00 UTC | 2026-12-11 06:55:00 UTC | 72 | 0 | 0 | 0 |
| AT | 2026-12-11T05:00:00Z | futures | Binance | ATUSDT | 5m | large_limit | state=2 | — | — | 0 | 1 | 0 | 0 |
| AT | 2026-12-11T05:00:00Z | futures | Binance | ATUSDT | 5m | large_limit | state=3 | 2026-12-11 06:18:43 UTC | 2026-12-11 06:34:22 UTC | 3 | 1 | 0 | 0 |
| AT | 2026-12-11T05:00:00Z | futures | BingX | AT-USDT | 5m | orderbook | range=1 | 2026-12-11 01:00:00 UTC | 2026-12-11 06:55:00 UTC | 72 | 0 | 0 | 0 |
| AT | 2026-12-11T05:00:00Z | futures | BingX | AT-USDT | 5m | orderbook | range=2 | 2026-12-11 01:00:00 UTC | 2026-12-11 06:55:00 UTC | 72 | 0 | 0 | 0 |
| AT | 2026-12-11T05:00:00Z | futures | BingX | AT-USDT | 5m | taker | — | 2026-12-11 01:00:00 UTC | 2026-12-11 06:55:00 UTC | 72 | 0 | 0 | 0 |
| AT | 2026-12-11T05:00:00Z | futures | BingX | AT-USDT | 5m | large_limit | state=2 | — | — | 0 | 1 | 0 | 0 |
| AT | 2026-12-11T05:00:00Z | futures | BingX | AT-USDT | 5m | large_limit | state=3 | 2026-12-11 01:03:38 UTC | 2026-12-11 06:59:28 UTC | 357 | 1 | 0 | 0 |
| AT | 2026-12-11T05:00:00Z | futures | Bitget | ATUSDT_UMCBL | 5m | orderbook | range=1 | 2026-12-11 01:00:00 UTC | 2026-12-11 06:55:00 UTC | 72 | 0 | 0 | 0 |
| AT | 2026-12-11T05:00:00Z | futures | Bitget | ATUSDT_UMCBL | 5m | orderbook | range=2 | 2026-12-11 01:00:00 UTC | 2026-12-11 06:55:00 UTC | 72 | 0 | 0 | 0 |
| AT | 2026-12-11T05:00:00Z | futures | Bitget | ATUSDT_UMCBL | 5m | taker | — | 2026-12-11 01:00:00 UTC | 2026-12-11 06:55:00 UTC | 41 | 0 | 0 | 0 |
| AT | 2026-12-11T05:00:00Z | futures | Bitget | ATUSDT_UMCBL | 5m | large_limit | state=2 | — | — | 0 | 1 | 0 | 0 |
| AT | 2026-12-11T05:00:00Z | futures | Bitget | ATUSDT_UMCBL | 5m | large_limit | state=3 | — | — | 0 | 1 | 0 | 0 |
| AT | 2026-12-11T05:00:00Z | futures | Bitunix | ATUSDT | 5m | orderbook | range=1 | 2026-12-11 01:00:00 UTC | 2026-12-11 06:55:00 UTC | 72 | 0 | 0 | 0 |
| AT | 2026-12-11T05:00:00Z | futures | Bitunix | ATUSDT | 5m | orderbook | range=2 | 2026-12-11 01:00:00 UTC | 2026-12-11 06:55:00 UTC | 72 | 0 | 0 | 0 |
| AT | 2026-12-11T05:00:00Z | futures | Bitunix | ATUSDT | 5m | taker | — | 2026-12-11 01:00:00 UTC | 2026-12-11 06:55:00 UTC | 72 | 0 | 0 | 0 |
| AT | 2026-12-11T05:00:00Z | futures | Bitunix | ATUSDT | 5m | large_limit | state=2 | — | — | 0 | 1 | 0 | 0 |
| AT | 2026-12-11T05:00:00Z | futures | Bitunix | ATUSDT | 5m | large_limit | state=3 | — | — | 0 | 1 | 0 | 0 |
| AT | 2026-12-11T05:00:00Z | futures | Bybit | ATUSDT | 5m | orderbook | range=1 | 2026-12-11 01:00:00 UTC | 2026-12-11 06:55:00 UTC | 72 | 0 | 0 | 0 |
| AT | 2026-12-11T05:00:00Z | futures | Bybit | ATUSDT | 5m | orderbook | range=2 | 2026-12-11 01:00:00 UTC | 2026-12-11 06:55:00 UTC | 72 | 0 | 0 | 0 |
| AT | 2026-12-11T05:00:00Z | futures | Bybit | ATUSDT | 5m | taker | — | 2026-12-11 01:00:00 UTC | 2026-12-11 06:55:00 UTC | 68 | 0 | 0 | 0 |
| AT | 2026-12-11T05:00:00Z | futures | Bybit | ATUSDT | 5m | large_limit | state=2 | — | — | 0 | 1 | 0 | 0 |
| AT | 2026-12-11T05:00:00Z | futures | Bybit | ATUSDT | 5m | large_limit | state=3 | — | — | 0 | 1 | 0 | 0 |
| AT | 2026-12-11T05:00:00Z | futures | Gate | AT_USDT | 5m | orderbook | range=1 | 2026-12-11 01:00:00 UTC | 2026-12-11 06:55:00 UTC | 72 | 0 | 0 | 0 |
| AT | 2026-12-11T05:00:00Z | futures | Gate | AT_USDT | 5m | orderbook | range=2 | 2026-12-11 01:00:00 UTC | 2026-12-11 06:55:00 UTC | 72 | 0 | 0 | 0 |
| AT | 2026-12-11T05:00:00Z | futures | Gate | AT_USDT | 5m | taker | — | 2026-12-11 01:05:00 UTC | 2026-12-11 06:55:00 UTC | 47 | 1 | 0 | 0 |
| AT | 2026-12-11T05:00:00Z | futures | Gate | AT_USDT | 5m | large_limit | state=2 | — | — | 0 | 1 | 0 | 0 |
| AT | 2026-12-11T05:00:00Z | futures | Gate | AT_USDT | 5m | large_limit | state=3 | — | — | 0 | 1 | 0 | 0 |
| AT | 2026-12-11T05:00:00Z | futures | KuCoin | ATUSDTM | 5m | orderbook | range=1 | 2026-12-11 01:00:00 UTC | 2026-12-11 06:55:00 UTC | 72 | 0 | 0 | 0 |
| AT | 2026-12-11T05:00:00Z | futures | KuCoin | ATUSDTM | 5m | orderbook | range=2 | 2026-12-11 01:00:00 UTC | 2026-12-11 06:55:00 UTC | 72 | 0 | 0 | 0 |
| AT | 2026-12-11T05:00:00Z | futures | KuCoin | ATUSDTM | 5m | taker | — | 2026-12-11 01:00:00 UTC | 2026-12-11 06:55:00 UTC | 72 | 0 | 0 | 0 |
| AT | 2026-12-11T05:00:00Z | futures | KuCoin | ATUSDTM | 5m | large_limit | state=2 | — | — | 0 | 1 | 0 | 0 |
| AT | 2026-12-11T05:00:00Z | futures | KuCoin | ATUSDTM | 5m | large_limit | state=3 | — | — | 0 | 1 | 0 | 0 |
| AT | 2026-12-11T05:00:00Z | futures | MEXC | AT_USDT | 5m | orderbook | range=1 | 2026-12-11 01:00:00 UTC | 2026-12-11 06:55:00 UTC | 72 | 0 | 0 | 0 |
| AT | 2026-12-11T05:00:00Z | futures | MEXC | AT_USDT | 5m | orderbook | range=2 | 2026-12-11 01:00:00 UTC | 2026-12-11 06:55:00 UTC | 72 | 0 | 0 | 0 |
| AT | 2026-12-11T05:00:00Z | futures | MEXC | AT_USDT | 5m | taker | — | 2026-12-11 01:00:00 UTC | 2026-12-11 06:55:00 UTC | 72 | 0 | 0 | 0 |
| AT | 2026-12-11T05:00:00Z | futures | MEXC | AT_USDT | 5m | large_limit | state=2 | — | — | 0 | 1 | 0 | 0 |
| AT | 2026-12-11T05:00:00Z | futures | MEXC | AT_USDT | 5m | large_limit | state=3 | 2026-12-11 05:52:31 UTC | 2026-12-11 05:52:31 UTC | 1 | 1 | 0 | 0 |
| AT | 2026-12-11T05:00:00Z | futures | OKX | AT-USDT-SWAP | 5m | orderbook | range=1 | 2026-12-11 01:00:00 UTC | 2026-12-11 06:55:00 UTC | 72 | 0 | 0 | 0 |
| AT | 2026-12-11T05:00:00Z | futures | OKX | AT-USDT-SWAP | 5m | orderbook | range=2 | 2026-12-11 01:00:00 UTC | 2026-12-11 06:55:00 UTC | 72 | 0 | 0 | 0 |
| AT | 2026-12-11T05:00:00Z | futures | OKX | AT-USDT-SWAP | 5m | taker | — | 2026-12-11 01:00:00 UTC | 2026-12-11 06:55:00 UTC | 59 | 0 | 0 | 0 |
| AT | 2026-12-11T05:00:00Z | futures | OKX | AT-USDT-SWAP | 5m | large_limit | state=2 | — | — | 0 | 1 | 0 | 0 |
| AT | 2026-12-11T05:00:00Z | futures | OKX | AT-USDT-SWAP | 5m | large_limit | state=3 | — | — | 0 | 1 | 0 | 0 |
| PHAROS | 2026-12-11T08:00:00Z | spot | Binance Alpha | PHAROS_USDC | 5m | orderbook | range=1 | — | — | 0 | 1 | 0 | 0 |
| PHAROS | 2026-12-11T08:00:00Z | spot | Binance Alpha | PHAROS_USDC | 5m | orderbook | range=2 | — | — | 0 | 1 | 0 | 0 |
| PHAROS | 2026-12-11T08:00:00Z | spot | Binance Alpha | PHAROS_USDC | 5m | taker | — | 2026-12-11 06:25:00 UTC | 2026-12-11 09:55:00 UTC | 12 | 1 | 0 | 0 |
| PHAROS | 2026-12-11T08:00:00Z | spot | Binance Alpha | PHAROS_USDC | 5m | large_limit | state=2 | — | — | 0 | 1 | 0 | 0 |
| PHAROS | 2026-12-11T08:00:00Z | spot | Binance Alpha | PHAROS_USDC | 5m | large_limit | state=3 | — | — | 0 | 1 | 0 | 0 |
| PHAROS | 2026-12-11T08:00:00Z | futures | Binance | PHAROSUSDT | 5m | orderbook | range=1 | 2026-12-11 04:00:00 UTC | 2026-12-11 09:55:00 UTC | 72 | 0 | 0 | 0 |
| PHAROS | 2026-12-11T08:00:00Z | futures | Binance | PHAROSUSDT | 5m | orderbook | range=2 | 2026-12-11 04:00:00 UTC | 2026-12-11 09:55:00 UTC | 72 | 0 | 0 | 0 |
| PHAROS | 2026-12-11T08:00:00Z | futures | Binance | PHAROSUSDT | 5m | taker | — | 2026-12-11 04:00:00 UTC | 2026-12-11 09:55:00 UTC | 72 | 0 | 0 | 0 |
| PHAROS | 2026-12-11T08:00:00Z | futures | Binance | PHAROSUSDT | 5m | large_limit | state=2 | — | — | 0 | 1 | 0 | 0 |
| PHAROS | 2026-12-11T08:00:00Z | futures | Binance | PHAROSUSDT | 5m | large_limit | state=3 | 2026-12-11 08:33:33 UTC | 2026-12-11 08:33:33 UTC | 1 | 1 | 0 | 0 |
| PHAROS | 2026-12-11T08:00:00Z | futures | BingX | PROS-USDT | 5m | orderbook | range=1 | 2026-12-11 04:00:00 UTC | 2026-12-11 09:55:00 UTC | 72 | 0 | 0 | 0 |
| PHAROS | 2026-12-11T08:00:00Z | futures | BingX | PROS-USDT | 5m | orderbook | range=2 | 2026-12-11 04:00:00 UTC | 2026-12-11 09:55:00 UTC | 72 | 0 | 0 | 0 |
| PHAROS | 2026-12-11T08:00:00Z | futures | BingX | PROS-USDT | 5m | taker | — | — | — | 0 | 1 | 0 | 0 |
| PHAROS | 2026-12-11T08:00:00Z | futures | BingX | PROS-USDT | 5m | large_limit | state=2 | — | — | 0 | 1 | 0 | 0 |
| PHAROS | 2026-12-11T08:00:00Z | futures | BingX | PROS-USDT | 5m | large_limit | state=3 | 2026-12-11 04:03:13 UTC | 2026-12-11 09:59:47 UTC | 129 | 1 | 0 | 0 |
| PHAROS | 2026-12-11T08:00:00Z | futures | Bitunix | PHAROSUSDT | 5m | orderbook | range=1 | 2026-12-11 04:00:00 UTC | 2026-12-11 09:55:00 UTC | 72 | 0 | 0 | 0 |
| PHAROS | 2026-12-11T08:00:00Z | futures | Bitunix | PHAROSUSDT | 5m | orderbook | range=2 | 2026-12-11 04:00:00 UTC | 2026-12-11 09:55:00 UTC | 72 | 0 | 0 | 0 |
| PHAROS | 2026-12-11T08:00:00Z | futures | Bitunix | PHAROSUSDT | 5m | taker | — | 2026-12-11 04:00:00 UTC | 2026-12-11 09:55:00 UTC | 72 | 0 | 0 | 0 |
| PHAROS | 2026-12-11T08:00:00Z | futures | Bitunix | PHAROSUSDT | 5m | large_limit | state=2 | — | — | 0 | 1 | 0 | 0 |
| PHAROS | 2026-12-11T08:00:00Z | futures | Bitunix | PHAROSUSDT | 5m | large_limit | state=3 | — | — | 0 | 1 | 0 | 0 |
| PHAROS | 2026-12-11T08:00:00Z | futures | Bybit | PHAROSUSDT | 5m | orderbook | range=1 | 2026-12-11 04:00:00 UTC | 2026-12-11 09:55:00 UTC | 72 | 0 | 0 | 0 |
| PHAROS | 2026-12-11T08:00:00Z | futures | Bybit | PHAROSUSDT | 5m | orderbook | range=2 | 2026-12-11 04:00:00 UTC | 2026-12-11 09:55:00 UTC | 72 | 0 | 0 | 0 |
| PHAROS | 2026-12-11T08:00:00Z | futures | Bybit | PHAROSUSDT | 5m | taker | — | 2026-12-11 04:00:00 UTC | 2026-12-11 09:55:00 UTC | 70 | 0 | 0 | 0 |
| PHAROS | 2026-12-11T08:00:00Z | futures | Bybit | PHAROSUSDT | 5m | large_limit | state=2 | — | — | 0 | 1 | 0 | 0 |
| PHAROS | 2026-12-11T08:00:00Z | futures | Bybit | PHAROSUSDT | 5m | large_limit | state=3 | — | — | 0 | 1 | 0 | 0 |
| PHAROS | 2026-12-11T08:00:00Z | futures | MEXC | PHAROS_USDT | 5m | orderbook | range=1 | 2026-12-11 04:00:00 UTC | 2026-12-11 09:55:00 UTC | 72 | 0 | 0 | 0 |
| PHAROS | 2026-12-11T08:00:00Z | futures | MEXC | PHAROS_USDT | 5m | orderbook | range=2 | 2026-12-11 04:00:00 UTC | 2026-12-11 09:55:00 UTC | 72 | 0 | 0 | 0 |
| PHAROS | 2026-12-11T08:00:00Z | futures | MEXC | PHAROS_USDT | 5m | taker | — | 2026-12-11 04:00:00 UTC | 2026-12-11 09:55:00 UTC | 72 | 0 | 0 | 0 |
| PHAROS | 2026-12-11T08:00:00Z | futures | MEXC | PHAROS_USDT | 5m | large_limit | state=2 | — | — | 0 | 1 | 0 | 0 |
| PHAROS | 2026-12-11T08:00:00Z | futures | MEXC | PHAROS_USDT | 5m | large_limit | state=3 | — | — | 0 | 1 | 0 | 0 |
| PHAROS | 2026-12-11T08:00:00Z | futures | WhiteBIT | PHAROS_PERP | 5m | orderbook | range=1 | 2026-12-11 04:00:00 UTC | 2026-12-11 09:55:00 UTC | 72 | 0 | 0 | 0 |
| PHAROS | 2026-12-11T08:00:00Z | futures | WhiteBIT | PHAROS_PERP | 5m | orderbook | range=2 | 2026-12-11 04:00:00 UTC | 2026-12-11 09:55:00 UTC | 72 | 0 | 0 | 0 |
| PHAROS | 2026-12-11T08:00:00Z | futures | WhiteBIT | PHAROS_PERP | 5m | taker | — | 2026-12-11 04:00:00 UTC | 2026-12-11 09:55:00 UTC | 72 | 0 | 0 | 0 |
| PHAROS | 2026-12-11T08:00:00Z | futures | WhiteBIT | PHAROS_PERP | 5m | large_limit | state=2 | — | — | 0 | 1 | 0 | 0 |
| PHAROS | 2026-12-11T08:00:00Z | futures | WhiteBIT | PHAROS_PERP | 5m | large_limit | state=3 | 2026-12-11 09:44:31 UTC | 2026-12-11 09:56:31 UTC | 2 | 1 | 0 | 0 |

No requested window required a start-time cutoff adjustment.

### New files and hashes

| File | Bytes | SHA-256 (12) |
|---|---:|---|
| `miranetwork-20261214-0430z.jsonl.gz` | 743106 | `588088058afd` |
| `miranetwork-20261214-1330z.jsonl.gz` | 968123 | `86aa3000cc88` |
| `taiko-20261213-2330z.jsonl.gz` | 589925 | `f3d529c4c938` |
| `at-20261211-0500z.jsonl.gz` | 160263 | `72ff25182f58` |
| `pharos-20261211-0800z.jsonl.gz` | 63286 | `c4bcf6b5d6ac` |

## Addendum: DOOD, ZETA and GUA windows

- Addendum captured: 2026-12-17T14:56:17.944724+00:00
- Latest update: 2026-12-17T15:08:51Z

The following windows were added separately. Each uses every instrument listed for the exchange in the saved `supported-exchange-pairs` responses. Saved supported-pairs lists were reused; when a coin was absent, its market list response was archived in the same JSONL.GZ file. Ask-bids and taker histories use the listed interval; large-limit history has no interval parameter and uses the same time window. Request and response bodies are preserved in JSONL.GZ; API-key request headers are `[REDACTED]`. End time is exclusive.

| Coin | Signal UTC | Interval | Window start UTC | Window end UTC | Spot exchanges/pairs | Futures exchanges/pairs | Raw response records | File | SHA-256 (12) |
|---|---|---|---|---|---:|---:|---:|---|---|
| DOOD | 2026-12-12T01:00:00Z | 1m | 2026-12-11 21:00:00 UTC | 2026-12-12 03:00:00 UTC | 7/9 | 14/14 | 126 | `dood-20261212-0100z.jsonl.gz` | `428b3381e45f` |
| ZETA | 2026-12-07T05:00:00Z | 5m | 2026-12-07 01:00:00 UTC | 2026-12-07 07:00:00 UTC | 9/11 | 14/14 | 161 | `zeta-20261207-0500z.jsonl.gz` | `e8ae2436d66c` |
| ZETA | 2026-12-08T00:00:00Z | 5m | 2026-12-07 20:00:00 UTC | 2026-12-08 02:00:00 UTC | 9/11 | 14/14 | 166 | `zeta-20261208-0000z.jsonl.gz` | `0170c5ef5257` |
| GUA | — | 5m | 2026-11-24 12:00:00 UTC | 2026-11-25 00:00:00 UTC | 1/1 | 0/0 | 7 | `gua-20261124-1200z.jsonl.gz` | `4aa91d18b69c` |

### 5m availability preflight

| Coin | Market / exchange / instrument | Requested start UTC | First returned point UTC | Points | HTTP / API code | File | SHA-256 (12) |
|---|---|---|---|---:|---|---|---|
| ZETA | futures / Binance / ZETAUSDT | 2026-12-07T01:00:00Z | 2026-12-07 01:00:00 UTC | 120 | 200 / 0 | `zeta-earliest-5m-probe.jsonl.gz` | `e420cbf52cb4` |
| GUA | spot / Gate / GUA_USDT | 2026-11-24T12:00:00Z | 2026-11-24 13:00:00 UTC | 132 | 200 / 0 | `gua-earliest-5m-probe.jsonl.gz` | `c196ba4e39ce` |

### Per-series results

| Coin | Signal UTC | Market | Exchange | Instrument | Interval | Dataset | Range/state | First point UTC | Last point UTC | Points | Empty replies | Retries | API errors |
|---|---|---|---|---|---|---|---|---|---|---:|---:|---:|---:|
| DOOD | 2026-12-12T01:00:00Z | spot | Binance Alpha | DOOD_USDC | 1m | orderbook | range=1 | — | — | 0 | 1 | 0 | 0 |
| DOOD | 2026-12-12T01:00:00Z | spot | Binance Alpha | DOOD_USDC | 1m | orderbook | range=2 | — | — | 0 | 1 | 0 | 0 |
| DOOD | 2026-12-12T01:00:00Z | spot | Binance Alpha | DOOD_USDC | 1m | taker | — | — | — | 0 | 1 | 0 | 0 |
| DOOD | 2026-12-12T01:00:00Z | spot | Binance Alpha | DOOD_USDC | 1m | large_limit | state=2 | — | — | 0 | 1 | 0 | 0 |
| DOOD | 2026-12-12T01:00:00Z | spot | Binance Alpha | DOOD_USDC | 1m | large_limit | state=3 | — | — | 0 | 1 | 0 | 0 |
| DOOD | 2026-12-12T01:00:00Z | spot | Binance Alpha | DOOD_USDT | 1m | orderbook | range=1 | — | — | 0 | 1 | 0 | 0 |
| DOOD | 2026-12-12T01:00:00Z | spot | Binance Alpha | DOOD_USDT | 1m | orderbook | range=2 | — | — | 0 | 1 | 0 | 0 |
| DOOD | 2026-12-12T01:00:00Z | spot | Binance Alpha | DOOD_USDT | 1m | taker | — | 2026-12-11 21:13:00 UTC | 2026-12-12 02:25:00 UTC | 7 | 1 | 0 | 0 |
| DOOD | 2026-12-12T01:00:00Z | spot | Binance Alpha | DOOD_USDT | 1m | large_limit | state=2 | — | — | 0 | 1 | 0 | 0 |
| DOOD | 2026-12-12T01:00:00Z | spot | Binance Alpha | DOOD_USDT | 1m | large_limit | state=3 | — | — | 0 | 1 | 0 | 0 |
| DOOD | 2026-12-12T01:00:00Z | spot | Bybit | DOODUSDT | 1m | orderbook | range=1 | 2026-12-11 21:00:00 UTC | 2026-12-12 02:59:00 UTC | 360 | 0 | 0 | 0 |
| DOOD | 2026-12-12T01:00:00Z | spot | Bybit | DOODUSDT | 1m | orderbook | range=2 | 2026-12-11 21:00:00 UTC | 2026-12-12 02:59:00 UTC | 360 | 0 | 0 | 0 |
| DOOD | 2026-12-12T01:00:00Z | spot | Bybit | DOODUSDT | 1m | taker | — | 2026-12-11 21:04:00 UTC | 2026-12-12 02:57:00 UTC | 151 | 1 | 0 | 0 |
| DOOD | 2026-12-12T01:00:00Z | spot | Bybit | DOODUSDT | 1m | large_limit | state=2 | — | — | 0 | 1 | 0 | 0 |
| DOOD | 2026-12-12T01:00:00Z | spot | Bybit | DOODUSDT | 1m | large_limit | state=3 | — | — | 0 | 1 | 0 | 0 |
| DOOD | 2026-12-12T01:00:00Z | spot | Coinbase | DOOD-USD | 1m | orderbook | range=1 | 2026-12-11 21:00:00 UTC | 2026-12-12 02:59:00 UTC | 360 | 0 | 0 | 0 |
| DOOD | 2026-12-12T01:00:00Z | spot | Coinbase | DOOD-USD | 1m | orderbook | range=2 | 2026-12-11 21:00:00 UTC | 2026-12-12 02:59:00 UTC | 360 | 0 | 0 | 0 |
| DOOD | 2026-12-12T01:00:00Z | spot | Coinbase | DOOD-USD | 1m | taker | — | 2026-12-11 21:13:00 UTC | 2026-12-12 02:22:00 UTC | 24 | 1 | 0 | 0 |
| DOOD | 2026-12-12T01:00:00Z | spot | Coinbase | DOOD-USD | 1m | large_limit | state=2 | — | — | 0 | 1 | 0 | 0 |
| DOOD | 2026-12-12T01:00:00Z | spot | Coinbase | DOOD-USD | 1m | large_limit | state=3 | — | — | 0 | 1 | 0 | 0 |
| DOOD | 2026-12-12T01:00:00Z | spot | Crypto.com | DOOD_USD | 1m | orderbook | range=1 | 2026-12-11 21:00:00 UTC | 2026-12-12 02:59:00 UTC | 360 | 0 | 0 | 0 |
| DOOD | 2026-12-12T01:00:00Z | spot | Crypto.com | DOOD_USD | 1m | orderbook | range=2 | 2026-12-11 21:00:00 UTC | 2026-12-12 02:59:00 UTC | 360 | 0 | 0 | 0 |
| DOOD | 2026-12-12T01:00:00Z | spot | Crypto.com | DOOD_USD | 1m | taker | — | — | — | 0 | 1 | 0 | 0 |
| DOOD | 2026-12-12T01:00:00Z | spot | Crypto.com | DOOD_USD | 1m | large_limit | state=2 | — | — | 0 | 1 | 0 | 0 |
| DOOD | 2026-12-12T01:00:00Z | spot | Crypto.com | DOOD_USD | 1m | large_limit | state=3 | — | — | 0 | 1 | 0 | 0 |
| DOOD | 2026-12-12T01:00:00Z | spot | Gate | DOOD_USDT | 1m | orderbook | range=1 | 2026-12-11 21:00:00 UTC | 2026-12-12 02:59:00 UTC | 360 | 0 | 0 | 0 |
| DOOD | 2026-12-12T01:00:00Z | spot | Gate | DOOD_USDT | 1m | orderbook | range=2 | 2026-12-11 21:00:00 UTC | 2026-12-12 02:59:00 UTC | 360 | 0 | 0 | 0 |
| DOOD | 2026-12-12T01:00:00Z | spot | Gate | DOOD_USDT | 1m | taker | — | 2026-12-11 21:09:00 UTC | 2026-12-12 02:52:00 UTC | 42 | 1 | 0 | 0 |
| DOOD | 2026-12-12T01:00:00Z | spot | Gate | DOOD_USDT | 1m | large_limit | state=2 | — | — | 0 | 1 | 0 | 0 |
| DOOD | 2026-12-12T01:00:00Z | spot | Gate | DOOD_USDT | 1m | large_limit | state=3 | — | — | 0 | 1 | 0 | 0 |
| DOOD | 2026-12-12T01:00:00Z | spot | OKX | DOOD-USDT | 1m | orderbook | range=1 | 2026-12-11 21:00:00 UTC | 2026-12-12 02:59:00 UTC | 360 | 0 | 0 | 0 |
| DOOD | 2026-12-12T01:00:00Z | spot | OKX | DOOD-USDT | 1m | orderbook | range=2 | 2026-12-11 21:00:00 UTC | 2026-12-12 02:59:00 UTC | 360 | 0 | 0 | 0 |
| DOOD | 2026-12-12T01:00:00Z | spot | OKX | DOOD-USDT | 1m | taker | — | 2026-12-11 21:01:00 UTC | 2026-12-12 02:52:00 UTC | 111 | 0 | 0 | 0 |
| DOOD | 2026-12-12T01:00:00Z | spot | OKX | DOOD-USDT | 1m | large_limit | state=2 | — | — | 0 | 1 | 0 | 0 |
| DOOD | 2026-12-12T01:00:00Z | spot | OKX | DOOD-USDT | 1m | large_limit | state=3 | — | — | 0 | 1 | 0 | 0 |
| DOOD | 2026-12-12T01:00:00Z | spot | Upbit | DOOD-KRW | 1m | orderbook | range=1 | 2026-12-11 21:00:00 UTC | 2026-12-12 02:59:00 UTC | 360 | 0 | 0 | 0 |
| DOOD | 2026-12-12T01:00:00Z | spot | Upbit | DOOD-KRW | 1m | orderbook | range=2 | 2026-12-11 21:00:00 UTC | 2026-12-12 02:59:00 UTC | 360 | 0 | 0 | 0 |
| DOOD | 2026-12-12T01:00:00Z | spot | Upbit | DOOD-KRW | 1m | taker | — | 2026-12-11 21:13:00 UTC | 2026-12-12 02:59:00 UTC | 80 | 1 | 0 | 0 |
| DOOD | 2026-12-12T01:00:00Z | spot | Upbit | DOOD-KRW | 1m | large_limit | state=2 | — | — | 0 | 1 | 0 | 0 |
| DOOD | 2026-12-12T01:00:00Z | spot | Upbit | DOOD-KRW | 1m | large_limit | state=3 | — | — | 0 | 1 | 0 | 0 |
| DOOD | 2026-12-12T01:00:00Z | spot | Upbit | DOOD-USDT | 1m | orderbook | range=1 | 2026-12-11 21:00:00 UTC | 2026-12-12 02:59:00 UTC | 360 | 0 | 0 | 0 |
| DOOD | 2026-12-12T01:00:00Z | spot | Upbit | DOOD-USDT | 1m | orderbook | range=2 | 2026-12-11 21:00:00 UTC | 2026-12-12 02:59:00 UTC | 360 | 0 | 0 | 0 |
| DOOD | 2026-12-12T01:00:00Z | spot | Upbit | DOOD-USDT | 1m | taker | — | — | — | 0 | 1 | 0 | 0 |
| DOOD | 2026-12-12T01:00:00Z | spot | Upbit | DOOD-USDT | 1m | large_limit | state=2 | — | — | 0 | 1 | 0 | 0 |
| DOOD | 2026-12-12T01:00:00Z | spot | Upbit | DOOD-USDT | 1m | large_limit | state=3 | — | — | 0 | 1 | 0 | 0 |
| DOOD | 2026-12-12T01:00:00Z | futures | Aster | DOODUSDT | 1m | orderbook | range=1 | 2026-12-11 21:00:00 UTC | 2026-12-12 02:59:00 UTC | 360 | 0 | 0 | 0 |
| DOOD | 2026-12-12T01:00:00Z | futures | Aster | DOODUSDT | 1m | orderbook | range=2 | 2026-12-11 21:00:00 UTC | 2026-12-12 02:59:00 UTC | 360 | 0 | 0 | 0 |
| DOOD | 2026-12-12T01:00:00Z | futures | Aster | DOODUSDT | 1m | taker | — | 2026-12-12 01:03:00 UTC | 2026-12-12 01:33:00 UTC | 2 | 1 | 0 | 0 |
| DOOD | 2026-12-12T01:00:00Z | futures | Aster | DOODUSDT | 1m | large_limit | state=2 | — | — | 0 | 1 | 0 | 0 |
| DOOD | 2026-12-12T01:00:00Z | futures | Aster | DOODUSDT | 1m | large_limit | state=3 | — | — | 0 | 1 | 0 | 0 |
| DOOD | 2026-12-12T01:00:00Z | futures | Binance | DOODUSDT | 1m | orderbook | range=1 | 2026-12-11 21:00:00 UTC | 2026-12-12 02:59:00 UTC | 360 | 0 | 0 | 0 |
| DOOD | 2026-12-12T01:00:00Z | futures | Binance | DOODUSDT | 1m | orderbook | range=2 | 2026-12-11 21:00:00 UTC | 2026-12-12 02:59:00 UTC | 360 | 0 | 0 | 0 |
| DOOD | 2026-12-12T01:00:00Z | futures | Binance | DOODUSDT | 1m | taker | — | 2026-12-11 21:00:00 UTC | 2026-12-12 02:59:00 UTC | 351 | 0 | 0 | 0 |
| DOOD | 2026-12-12T01:00:00Z | futures | Binance | DOODUSDT | 1m | large_limit | state=2 | — | — | 0 | 1 | 0 | 0 |
| DOOD | 2026-12-12T01:00:00Z | futures | Binance | DOODUSDT | 1m | large_limit | state=3 | — | — | 0 | 1 | 0 | 0 |
| DOOD | 2026-12-12T01:00:00Z | futures | BingX | DOOD-USDT | 1m | orderbook | range=1 | 2026-12-11 21:00:00 UTC | 2026-12-12 02:59:00 UTC | 360 | 0 | 0 | 0 |
| DOOD | 2026-12-12T01:00:00Z | futures | BingX | DOOD-USDT | 1m | orderbook | range=2 | 2026-12-11 21:00:00 UTC | 2026-12-12 02:59:00 UTC | 360 | 0 | 0 | 0 |
| DOOD | 2026-12-12T01:00:00Z | futures | BingX | DOOD-USDT | 1m | taker | — | 2026-12-11 21:00:00 UTC | 2026-12-12 02:59:00 UTC | 360 | 0 | 0 | 0 |
| DOOD | 2026-12-12T01:00:00Z | futures | BingX | DOOD-USDT | 1m | large_limit | state=2 | — | — | 0 | 1 | 0 | 0 |
| DOOD | 2026-12-12T01:00:00Z | futures | BingX | DOOD-USDT | 1m | large_limit | state=3 | 2026-12-11 21:02:24 UTC | 2026-12-12 02:58:17 UTC | 217 | 1 | 0 | 0 |
| DOOD | 2026-12-12T01:00:00Z | futures | Bitget | DOODUSDT_UMCBL | 1m | orderbook | range=1 | 2026-12-11 21:00:00 UTC | 2026-12-12 02:59:00 UTC | 360 | 0 | 0 | 0 |
| DOOD | 2026-12-12T01:00:00Z | futures | Bitget | DOODUSDT_UMCBL | 1m | orderbook | range=2 | 2026-12-11 21:00:00 UTC | 2026-12-12 02:59:00 UTC | 360 | 0 | 0 | 0 |
| DOOD | 2026-12-12T01:00:00Z | futures | Bitget | DOODUSDT_UMCBL | 1m | taker | — | 2026-12-11 21:02:00 UTC | 2026-12-12 02:56:00 UTC | 74 | 1 | 0 | 0 |
| DOOD | 2026-12-12T01:00:00Z | futures | Bitget | DOODUSDT_UMCBL | 1m | large_limit | state=2 | — | — | 0 | 1 | 0 | 0 |
| DOOD | 2026-12-12T01:00:00Z | futures | Bitget | DOODUSDT_UMCBL | 1m | large_limit | state=3 | — | — | 0 | 1 | 0 | 0 |
| DOOD | 2026-12-12T01:00:00Z | futures | Bitunix | DOODUSDT | 1m | orderbook | range=1 | 2026-12-11 21:00:00 UTC | 2026-12-12 02:59:00 UTC | 360 | 0 | 0 | 0 |
| DOOD | 2026-12-12T01:00:00Z | futures | Bitunix | DOODUSDT | 1m | orderbook | range=2 | 2026-12-11 21:00:00 UTC | 2026-12-12 02:59:00 UTC | 360 | 0 | 0 | 0 |
| DOOD | 2026-12-12T01:00:00Z | futures | Bitunix | DOODUSDT | 1m | taker | — | 2026-12-11 21:00:00 UTC | 2026-12-12 02:59:00 UTC | 360 | 0 | 0 | 0 |
| DOOD | 2026-12-12T01:00:00Z | futures | Bitunix | DOODUSDT | 1m | large_limit | state=2 | — | — | 0 | 1 | 0 | 0 |
| DOOD | 2026-12-12T01:00:00Z | futures | Bitunix | DOODUSDT | 1m | large_limit | state=3 | — | — | 0 | 1 | 0 | 0 |
| DOOD | 2026-12-12T01:00:00Z | futures | Bybit | DOODUSDT | 1m | orderbook | range=1 | 2026-12-11 21:00:00 UTC | 2026-12-12 02:59:00 UTC | 360 | 0 | 0 | 0 |
| DOOD | 2026-12-12T01:00:00Z | futures | Bybit | DOODUSDT | 1m | orderbook | range=2 | 2026-12-11 21:00:00 UTC | 2026-12-12 02:59:00 UTC | 360 | 0 | 0 | 0 |
| DOOD | 2026-12-12T01:00:00Z | futures | Bybit | DOODUSDT | 1m | taker | — | 2026-12-11 21:00:00 UTC | 2026-12-12 02:58:00 UTC | 233 | 0 | 0 | 0 |
| DOOD | 2026-12-12T01:00:00Z | futures | Bybit | DOODUSDT | 1m | large_limit | state=2 | — | — | 0 | 1 | 0 | 0 |
| DOOD | 2026-12-12T01:00:00Z | futures | Bybit | DOODUSDT | 1m | large_limit | state=3 | — | — | 0 | 1 | 0 | 0 |
| DOOD | 2026-12-12T01:00:00Z | futures | Crypto.com | DOODUSD-PERP | 1m | orderbook | range=1 | — | — | 0 | 1 | 0 | 0 |
| DOOD | 2026-12-12T01:00:00Z | futures | Crypto.com | DOODUSD-PERP | 1m | orderbook | range=2 | — | — | 0 | 1 | 0 | 0 |
| DOOD | 2026-12-12T01:00:00Z | futures | Crypto.com | DOODUSD-PERP | 1m | taker | — | — | — | 0 | 1 | 0 | 0 |
| DOOD | 2026-12-12T01:00:00Z | futures | Crypto.com | DOODUSD-PERP | 1m | large_limit | state=2 | — | — | 0 | 1 | 0 | 0 |
| DOOD | 2026-12-12T01:00:00Z | futures | Crypto.com | DOODUSD-PERP | 1m | large_limit | state=3 | — | — | 0 | 1 | 0 | 0 |
| DOOD | 2026-12-12T01:00:00Z | futures | Gate | DOOD_USDT | 1m | orderbook | range=1 | 2026-12-11 21:00:00 UTC | 2026-12-12 02:59:00 UTC | 360 | 0 | 0 | 0 |
| DOOD | 2026-12-12T01:00:00Z | futures | Gate | DOOD_USDT | 1m | orderbook | range=2 | 2026-12-11 21:00:00 UTC | 2026-12-12 02:59:00 UTC | 360 | 0 | 0 | 0 |
| DOOD | 2026-12-12T01:00:00Z | futures | Gate | DOOD_USDT | 1m | taker | — | 2026-12-11 21:09:00 UTC | 2026-12-12 02:38:00 UTC | 27 | 1 | 0 | 0 |
| DOOD | 2026-12-12T01:00:00Z | futures | Gate | DOOD_USDT | 1m | large_limit | state=2 | — | — | 0 | 1 | 0 | 0 |
| DOOD | 2026-12-12T01:00:00Z | futures | Gate | DOOD_USDT | 1m | large_limit | state=3 | — | — | 0 | 1 | 0 | 0 |
| DOOD | 2026-12-12T01:00:00Z | futures | Hyperliquid | DOOD-USD | 1m | orderbook | range=1 | — | — | 0 | 1 | 0 | 0 |
| DOOD | 2026-12-12T01:00:00Z | futures | Hyperliquid | DOOD-USD | 1m | orderbook | range=2 | — | — | 0 | 1 | 0 | 0 |
| DOOD | 2026-12-12T01:00:00Z | futures | Hyperliquid | DOOD-USD | 1m | taker | — | — | — | 0 | 1 | 0 | 0 |
| DOOD | 2026-12-12T01:00:00Z | futures | Hyperliquid | DOOD-USD | 1m | large_limit | state=2 | — | — | 0 | 1 | 0 | 0 |
| DOOD | 2026-12-12T01:00:00Z | futures | Hyperliquid | DOOD-USD | 1m | large_limit | state=3 | — | — | 0 | 1 | 0 | 0 |
| DOOD | 2026-12-12T01:00:00Z | futures | KuCoin | DOODUSDTM | 1m | orderbook | range=1 | 2026-12-11 21:00:00 UTC | 2026-12-12 02:59:00 UTC | 360 | 0 | 0 | 0 |
| DOOD | 2026-12-12T01:00:00Z | futures | KuCoin | DOODUSDTM | 1m | orderbook | range=2 | 2026-12-11 21:00:00 UTC | 2026-12-12 02:59:00 UTC | 360 | 0 | 0 | 0 |
| DOOD | 2026-12-12T01:00:00Z | futures | KuCoin | DOODUSDTM | 1m | taker | — | 2026-12-11 21:00:00 UTC | 2026-12-12 02:59:00 UTC | 360 | 0 | 0 | 0 |
| DOOD | 2026-12-12T01:00:00Z | futures | KuCoin | DOODUSDTM | 1m | large_limit | state=2 | — | — | 0 | 1 | 0 | 0 |
| DOOD | 2026-12-12T01:00:00Z | futures | KuCoin | DOODUSDTM | 1m | large_limit | state=3 | — | — | 0 | 1 | 0 | 0 |
| DOOD | 2026-12-12T01:00:00Z | futures | LBank | DOODUSDT | 1m | orderbook | range=1 | 2026-12-11 21:00:00 UTC | 2026-12-12 02:59:00 UTC | 360 | 0 | 0 | 0 |
| DOOD | 2026-12-12T01:00:00Z | futures | LBank | DOODUSDT | 1m | orderbook | range=2 | 2026-12-11 21:00:00 UTC | 2026-12-12 02:59:00 UTC | 360 | 0 | 0 | 0 |
| DOOD | 2026-12-12T01:00:00Z | futures | LBank | DOODUSDT | 1m | taker | — | 2026-12-11 21:00:00 UTC | 2026-12-12 02:59:00 UTC | 360 | 0 | 0 | 0 |
| DOOD | 2026-12-12T01:00:00Z | futures | LBank | DOODUSDT | 1m | large_limit | state=2 | — | — | 0 | 1 | 0 | 0 |
| DOOD | 2026-12-12T01:00:00Z | futures | LBank | DOODUSDT | 1m | large_limit | state=3 | 2026-12-11 21:14:07 UTC | 2026-12-12 02:57:16 UTC | 48 | 1 | 0 | 0 |
| DOOD | 2026-12-12T01:00:00Z | futures | MEXC | DOOD_USDT | 1m | orderbook | range=1 | 2026-12-11 21:00:00 UTC | 2026-12-12 02:59:00 UTC | 360 | 0 | 0 | 0 |
| DOOD | 2026-12-12T01:00:00Z | futures | MEXC | DOOD_USDT | 1m | orderbook | range=2 | 2026-12-11 21:00:00 UTC | 2026-12-12 02:59:00 UTC | 360 | 0 | 0 | 0 |
| DOOD | 2026-12-12T01:00:00Z | futures | MEXC | DOOD_USDT | 1m | taker | — | 2026-12-11 21:00:00 UTC | 2026-12-12 02:59:00 UTC | 360 | 0 | 0 | 0 |
| DOOD | 2026-12-12T01:00:00Z | futures | MEXC | DOOD_USDT | 1m | large_limit | state=2 | — | — | 0 | 1 | 0 | 0 |
| DOOD | 2026-12-12T01:00:00Z | futures | MEXC | DOOD_USDT | 1m | large_limit | state=3 | 2026-12-11 21:06:25 UTC | 2026-12-12 02:59:30 UTC | 183 | 1 | 0 | 0 |
| DOOD | 2026-12-12T01:00:00Z | futures | OKX | DOOD-USDT-SWAP | 1m | orderbook | range=1 | 2026-12-11 21:00:00 UTC | 2026-12-12 02:59:00 UTC | 360 | 0 | 0 | 0 |
| DOOD | 2026-12-12T01:00:00Z | futures | OKX | DOOD-USDT-SWAP | 1m | orderbook | range=2 | 2026-12-11 21:00:00 UTC | 2026-12-12 02:59:00 UTC | 360 | 0 | 0 | 0 |
| DOOD | 2026-12-12T01:00:00Z | futures | OKX | DOOD-USDT-SWAP | 1m | taker | — | 2026-12-11 21:00:00 UTC | 2026-12-12 02:58:00 UTC | 265 | 0 | 0 | 0 |
| DOOD | 2026-12-12T01:00:00Z | futures | OKX | DOOD-USDT-SWAP | 1m | large_limit | state=2 | — | — | 0 | 1 | 0 | 0 |
| DOOD | 2026-12-12T01:00:00Z | futures | OKX | DOOD-USDT-SWAP | 1m | large_limit | state=3 | — | — | 0 | 1 | 0 | 0 |
| DOOD | 2026-12-12T01:00:00Z | futures | WhiteBIT | DOOD_PERP | 1m | orderbook | range=1 | 2026-12-11 21:00:00 UTC | 2026-12-12 02:59:00 UTC | 360 | 0 | 0 | 0 |
| DOOD | 2026-12-12T01:00:00Z | futures | WhiteBIT | DOOD_PERP | 1m | orderbook | range=2 | 2026-12-11 21:00:00 UTC | 2026-12-12 02:59:00 UTC | 360 | 0 | 0 | 0 |
| DOOD | 2026-12-12T01:00:00Z | futures | WhiteBIT | DOOD_PERP | 1m | taker | — | 2026-12-11 21:00:00 UTC | 2026-12-12 02:59:00 UTC | 360 | 0 | 0 | 0 |
| DOOD | 2026-12-12T01:00:00Z | futures | WhiteBIT | DOOD_PERP | 1m | large_limit | state=2 | — | — | 0 | 1 | 0 | 0 |
| DOOD | 2026-12-12T01:00:00Z | futures | WhiteBIT | DOOD_PERP | 1m | large_limit | state=3 | — | — | 0 | 1 | 0 | 0 |
| ZETA | 2026-12-07T05:00:00Z | spot | Binance Alpha | ZETA_USDC | 5m | orderbook | range=1 | — | — | 0 | 1 | 3 | 0 |
| ZETA | 2026-12-07T05:00:00Z | spot | Binance Alpha | ZETA_USDC | 5m | orderbook | range=2 | — | — | 0 | 1 | 0 | 0 |
| ZETA | 2026-12-07T05:00:00Z | spot | Binance Alpha | ZETA_USDC | 5m | taker | — | — | — | 0 | 1 | 0 | 0 |
| ZETA | 2026-12-07T05:00:00Z | spot | Binance Alpha | ZETA_USDC | 5m | large_limit | state=2 | — | — | 0 | 1 | 0 | 0 |
| ZETA | 2026-12-07T05:00:00Z | spot | Binance Alpha | ZETA_USDC | 5m | large_limit | state=3 | — | — | 0 | 1 | 0 | 0 |
| ZETA | 2026-12-07T05:00:00Z | spot | Binance Alpha | ZETA_USDT | 5m | orderbook | range=1 | — | — | 0 | 1 | 0 | 0 |
| ZETA | 2026-12-07T05:00:00Z | spot | Binance Alpha | ZETA_USDT | 5m | orderbook | range=2 | — | — | 0 | 1 | 0 | 0 |
| ZETA | 2026-12-07T05:00:00Z | spot | Binance Alpha | ZETA_USDT | 5m | taker | — | — | — | 0 | 1 | 0 | 0 |
| ZETA | 2026-12-07T05:00:00Z | spot | Binance Alpha | ZETA_USDT | 5m | large_limit | state=2 | — | — | 0 | 1 | 0 | 0 |
| ZETA | 2026-12-07T05:00:00Z | spot | Binance Alpha | ZETA_USDT | 5m | large_limit | state=3 | — | — | 0 | 1 | 0 | 0 |
| ZETA | 2026-12-07T05:00:00Z | spot | Bitget | ZETAUSDT | 5m | orderbook | range=1 | 2026-12-07 01:00:00 UTC | 2026-12-07 06:55:00 UTC | 72 | 0 | 0 | 0 |
| ZETA | 2026-12-07T05:00:00Z | spot | Bitget | ZETAUSDT | 5m | orderbook | range=2 | 2026-12-07 01:00:00 UTC | 2026-12-07 06:55:00 UTC | 72 | 0 | 0 | 0 |
| ZETA | 2026-12-07T05:00:00Z | spot | Bitget | ZETAUSDT | 5m | taker | — | 2026-12-07 01:00:00 UTC | 2026-12-07 06:55:00 UTC | 56 | 0 | 0 | 0 |
| ZETA | 2026-12-07T05:00:00Z | spot | Bitget | ZETAUSDT | 5m | large_limit | state=2 | — | — | 0 | 1 | 0 | 0 |
| ZETA | 2026-12-07T05:00:00Z | spot | Bitget | ZETAUSDT | 5m | large_limit | state=3 | — | — | 0 | 1 | 0 | 0 |
| ZETA | 2026-12-07T05:00:00Z | spot | Bybit | ZETAUSDT | 5m | orderbook | range=1 | 2026-12-07 01:00:00 UTC | 2026-12-07 06:55:00 UTC | 72 | 0 | 0 | 0 |
| ZETA | 2026-12-07T05:00:00Z | spot | Bybit | ZETAUSDT | 5m | orderbook | range=2 | 2026-12-07 01:00:00 UTC | 2026-12-07 06:55:00 UTC | 72 | 0 | 0 | 0 |
| ZETA | 2026-12-07T05:00:00Z | spot | Bybit | ZETAUSDT | 5m | taker | — | 2026-12-07 01:00:00 UTC | 2026-12-07 06:55:00 UTC | 72 | 0 | 0 | 0 |
| ZETA | 2026-12-07T05:00:00Z | spot | Bybit | ZETAUSDT | 5m | large_limit | state=2 | — | — | 0 | 1 | 0 | 0 |
| ZETA | 2026-12-07T05:00:00Z | spot | Bybit | ZETAUSDT | 5m | large_limit | state=3 | — | — | 0 | 1 | 0 | 0 |
| ZETA | 2026-12-07T05:00:00Z | spot | Coinbase | ZETA-USD | 5m | orderbook | range=1 | 2026-12-07 01:00:00 UTC | 2026-12-07 06:55:00 UTC | 72 | 0 | 0 | 0 |
| ZETA | 2026-12-07T05:00:00Z | spot | Coinbase | ZETA-USD | 5m | orderbook | range=2 | 2026-12-07 01:00:00 UTC | 2026-12-07 06:55:00 UTC | 72 | 0 | 0 | 0 |
| ZETA | 2026-12-07T05:00:00Z | spot | Coinbase | ZETA-USD | 5m | taker | — | 2026-12-07 01:00:00 UTC | 2026-12-07 06:55:00 UTC | 72 | 0 | 0 | 0 |
| ZETA | 2026-12-07T05:00:00Z | spot | Coinbase | ZETA-USD | 5m | large_limit | state=2 | — | — | 0 | 1 | 0 | 0 |
| ZETA | 2026-12-07T05:00:00Z | spot | Coinbase | ZETA-USD | 5m | large_limit | state=3 | — | — | 0 | 1 | 0 | 0 |
| ZETA | 2026-12-07T05:00:00Z | spot | Crypto.com | ZETA_USD | 5m | orderbook | range=1 | 2026-12-07 01:00:00 UTC | 2026-12-07 06:55:00 UTC | 72 | 0 | 0 | 0 |
| ZETA | 2026-12-07T05:00:00Z | spot | Crypto.com | ZETA_USD | 5m | orderbook | range=2 | 2026-12-07 01:00:00 UTC | 2026-12-07 06:55:00 UTC | 72 | 0 | 0 | 0 |
| ZETA | 2026-12-07T05:00:00Z | spot | Crypto.com | ZETA_USD | 5m | taker | — | 2026-12-07 01:00:00 UTC | 2026-12-07 06:55:00 UTC | 39 | 0 | 0 | 0 |
| ZETA | 2026-12-07T05:00:00Z | spot | Crypto.com | ZETA_USD | 5m | large_limit | state=2 | — | — | 0 | 1 | 0 | 0 |
| ZETA | 2026-12-07T05:00:00Z | spot | Crypto.com | ZETA_USD | 5m | large_limit | state=3 | — | — | 0 | 1 | 0 | 0 |
| ZETA | 2026-12-07T05:00:00Z | spot | Gate | ZETA_USDT | 5m | orderbook | range=1 | 2026-12-07 01:00:00 UTC | 2026-12-07 06:55:00 UTC | 72 | 0 | 0 | 0 |
| ZETA | 2026-12-07T05:00:00Z | spot | Gate | ZETA_USDT | 5m | orderbook | range=2 | 2026-12-07 01:00:00 UTC | 2026-12-07 06:55:00 UTC | 72 | 0 | 0 | 0 |
| ZETA | 2026-12-07T05:00:00Z | spot | Gate | ZETA_USDT | 5m | taker | — | 2026-12-07 01:05:00 UTC | 2026-12-07 06:50:00 UTC | 66 | 1 | 0 | 0 |
| ZETA | 2026-12-07T05:00:00Z | spot | Gate | ZETA_USDT | 5m | large_limit | state=2 | — | — | 0 | 1 | 0 | 0 |
| ZETA | 2026-12-07T05:00:00Z | spot | Gate | ZETA_USDT | 5m | large_limit | state=3 | — | — | 0 | 1 | 0 | 0 |
| ZETA | 2026-12-07T05:00:00Z | spot | Kraken | ZETA/USD | 5m | orderbook | range=1 | 2026-12-07 01:00:00 UTC | 2026-12-07 06:55:00 UTC | 72 | 0 | 0 | 0 |
| ZETA | 2026-12-07T05:00:00Z | spot | Kraken | ZETA/USD | 5m | orderbook | range=2 | 2026-12-07 01:00:00 UTC | 2026-12-07 06:55:00 UTC | 72 | 0 | 0 | 0 |
| ZETA | 2026-12-07T05:00:00Z | spot | Kraken | ZETA/USD | 5m | taker | — | 2026-12-07 01:45:00 UTC | 2026-12-07 06:55:00 UTC | 34 | 1 | 0 | 0 |
| ZETA | 2026-12-07T05:00:00Z | spot | Kraken | ZETA/USD | 5m | large_limit | state=2 | — | — | 0 | 1 | 0 | 0 |
| ZETA | 2026-12-07T05:00:00Z | spot | Kraken | ZETA/USD | 5m | large_limit | state=3 | — | — | 0 | 1 | 0 | 0 |
| ZETA | 2026-12-07T05:00:00Z | spot | OKX | ZETA-USDT | 5m | orderbook | range=1 | 2026-12-07 01:00:00 UTC | 2026-12-07 06:55:00 UTC | 72 | 0 | 0 | 0 |
| ZETA | 2026-12-07T05:00:00Z | spot | OKX | ZETA-USDT | 5m | orderbook | range=2 | 2026-12-07 01:00:00 UTC | 2026-12-07 06:55:00 UTC | 72 | 0 | 0 | 0 |
| ZETA | 2026-12-07T05:00:00Z | spot | OKX | ZETA-USDT | 5m | taker | — | — | — | 0 | 1 | 0 | 0 |
| ZETA | 2026-12-07T05:00:00Z | spot | OKX | ZETA-USDT | 5m | large_limit | state=2 | — | — | 0 | 1 | 0 | 0 |
| ZETA | 2026-12-07T05:00:00Z | spot | OKX | ZETA-USDT | 5m | large_limit | state=3 | — | — | 0 | 1 | 0 | 0 |
| ZETA | 2026-12-07T05:00:00Z | spot | Upbit | ZETA-KRW | 5m | orderbook | range=1 | 2026-12-07 01:00:00 UTC | 2026-12-07 06:55:00 UTC | 72 | 0 | 0 | 0 |
| ZETA | 2026-12-07T05:00:00Z | spot | Upbit | ZETA-KRW | 5m | orderbook | range=2 | 2026-12-07 01:00:00 UTC | 2026-12-07 06:55:00 UTC | 72 | 0 | 0 | 0 |
| ZETA | 2026-12-07T05:00:00Z | spot | Upbit | ZETA-KRW | 5m | taker | — | 2026-12-07 01:00:00 UTC | 2026-12-07 06:55:00 UTC | 72 | 0 | 0 | 0 |
| ZETA | 2026-12-07T05:00:00Z | spot | Upbit | ZETA-KRW | 5m | large_limit | state=2 | 2026-12-07 05:31:07 UTC | 2026-12-07 05:31:07 UTC | 1 | 1 | 0 | 0 |
| ZETA | 2026-12-07T05:00:00Z | spot | Upbit | ZETA-KRW | 5m | large_limit | state=3 | 2026-12-07 04:26:34 UTC | 2026-12-07 04:29:20 UTC | 2 | 1 | 0 | 0 |
| ZETA | 2026-12-07T05:00:00Z | spot | Upbit | ZETA-USDT | 5m | orderbook | range=1 | — | — | 0 | 1 | 0 | 0 |
| ZETA | 2026-12-07T05:00:00Z | spot | Upbit | ZETA-USDT | 5m | orderbook | range=2 | — | — | 0 | 1 | 0 | 0 |
| ZETA | 2026-12-07T05:00:00Z | spot | Upbit | ZETA-USDT | 5m | taker | — | — | — | 0 | 1 | 0 | 0 |
| ZETA | 2026-12-07T05:00:00Z | spot | Upbit | ZETA-USDT | 5m | large_limit | state=2 | — | — | 0 | 1 | 0 | 0 |
| ZETA | 2026-12-07T05:00:00Z | spot | Upbit | ZETA-USDT | 5m | large_limit | state=3 | — | — | 0 | 1 | 0 | 0 |
| ZETA | 2026-12-07T05:00:00Z | futures | Binance | ZETAUSDT | 5m | orderbook | range=1 | 2026-12-07 01:00:00 UTC | 2026-12-07 06:55:00 UTC | 72 | 0 | 0 | 0 |
| ZETA | 2026-12-07T05:00:00Z | futures | Binance | ZETAUSDT | 5m | orderbook | range=2 | 2026-12-07 01:00:00 UTC | 2026-12-07 06:55:00 UTC | 72 | 0 | 0 | 0 |
| ZETA | 2026-12-07T05:00:00Z | futures | Binance | ZETAUSDT | 5m | taker | — | 2026-12-07 01:00:00 UTC | 2026-12-07 06:55:00 UTC | 72 | 0 | 0 | 0 |
| ZETA | 2026-12-07T05:00:00Z | futures | Binance | ZETAUSDT | 5m | large_limit | state=2 | 2026-12-07 05:10:59 UTC | 2026-12-07 05:10:59 UTC | 1 | 1 | 0 | 0 |
| ZETA | 2026-12-07T05:00:00Z | futures | Binance | ZETAUSDT | 5m | large_limit | state=3 | 2026-12-07 05:07:17 UTC | 2026-12-07 06:42:51 UTC | 5 | 1 | 0 | 0 |
| ZETA | 2026-12-07T05:00:00Z | futures | BingX | ZETA-USDT | 5m | orderbook | range=1 | 2026-12-07 01:00:00 UTC | 2026-12-07 06:55:00 UTC | 72 | 0 | 0 | 0 |
| ZETA | 2026-12-07T05:00:00Z | futures | BingX | ZETA-USDT | 5m | orderbook | range=2 | 2026-12-07 01:00:00 UTC | 2026-12-07 06:55:00 UTC | 72 | 0 | 0 | 0 |
| ZETA | 2026-12-07T05:00:00Z | futures | BingX | ZETA-USDT | 5m | taker | — | 2026-12-07 01:00:00 UTC | 2026-12-07 06:55:00 UTC | 72 | 0 | 0 | 0 |
| ZETA | 2026-12-07T05:00:00Z | futures | BingX | ZETA-USDT | 5m | large_limit | state=2 | — | — | 0 | 1 | 4 | 0 |
| ZETA | 2026-12-07T05:00:00Z | futures | BingX | ZETA-USDT | 5m | large_limit | state=3 | 2026-12-07 01:00:06 UTC | 2026-12-07 06:59:49 UTC | 652 | 0 | 0 | 0 |
| ZETA | 2026-12-07T05:00:00Z | futures | Bitget | ZETAUSDT_UMCBL | 5m | orderbook | range=1 | 2026-12-07 01:00:00 UTC | 2026-12-07 06:55:00 UTC | 72 | 0 | 0 | 0 |
| ZETA | 2026-12-07T05:00:00Z | futures | Bitget | ZETAUSDT_UMCBL | 5m | orderbook | range=2 | 2026-12-07 01:00:00 UTC | 2026-12-07 06:55:00 UTC | 72 | 0 | 0 | 0 |
| ZETA | 2026-12-07T05:00:00Z | futures | Bitget | ZETAUSDT_UMCBL | 5m | taker | — | 2026-12-07 01:00:00 UTC | 2026-12-07 06:55:00 UTC | 72 | 0 | 0 | 0 |
| ZETA | 2026-12-07T05:00:00Z | futures | Bitget | ZETAUSDT_UMCBL | 5m | large_limit | state=2 | — | — | 0 | 1 | 0 | 0 |
| ZETA | 2026-12-07T05:00:00Z | futures | Bitget | ZETAUSDT_UMCBL | 5m | large_limit | state=3 | — | — | 0 | 1 | 0 | 0 |
| ZETA | 2026-12-07T05:00:00Z | futures | Bitunix | ZETAUSDT | 5m | orderbook | range=1 | 2026-12-07 01:00:00 UTC | 2026-12-07 06:55:00 UTC | 72 | 0 | 0 | 0 |
| ZETA | 2026-12-07T05:00:00Z | futures | Bitunix | ZETAUSDT | 5m | orderbook | range=2 | 2026-12-07 01:00:00 UTC | 2026-12-07 06:55:00 UTC | 72 | 0 | 0 | 0 |
| ZETA | 2026-12-07T05:00:00Z | futures | Bitunix | ZETAUSDT | 5m | taker | — | 2026-12-07 01:00:00 UTC | 2026-12-07 06:55:00 UTC | 72 | 0 | 0 | 0 |
| ZETA | 2026-12-07T05:00:00Z | futures | Bitunix | ZETAUSDT | 5m | large_limit | state=2 | — | — | 0 | 1 | 0 | 0 |
| ZETA | 2026-12-07T05:00:00Z | futures | Bitunix | ZETAUSDT | 5m | large_limit | state=3 | 2026-12-07 03:03:41 UTC | 2026-12-07 06:59:53 UTC | 399 | 0 | 0 | 0 |
| ZETA | 2026-12-07T05:00:00Z | futures | Bybit | ZETAUSDT | 5m | orderbook | range=1 | 2026-12-07 01:00:00 UTC | 2026-12-07 06:55:00 UTC | 72 | 0 | 0 | 0 |
| ZETA | 2026-12-07T05:00:00Z | futures | Bybit | ZETAUSDT | 5m | orderbook | range=2 | 2026-12-07 01:00:00 UTC | 2026-12-07 06:55:00 UTC | 72 | 0 | 0 | 0 |
| ZETA | 2026-12-07T05:00:00Z | futures | Bybit | ZETAUSDT | 5m | taker | — | 2026-12-07 01:00:00 UTC | 2026-12-07 06:55:00 UTC | 72 | 0 | 0 | 0 |
| ZETA | 2026-12-07T05:00:00Z | futures | Bybit | ZETAUSDT | 5m | large_limit | state=2 | — | — | 0 | 1 | 0 | 0 |
| ZETA | 2026-12-07T05:00:00Z | futures | Bybit | ZETAUSDT | 5m | large_limit | state=3 | — | — | 0 | 1 | 0 | 0 |
| ZETA | 2026-12-07T05:00:00Z | futures | Crypto.com | ZETAUSD-PERP | 5m | orderbook | range=1 | — | — | 0 | 1 | 0 | 0 |
| ZETA | 2026-12-07T05:00:00Z | futures | Crypto.com | ZETAUSD-PERP | 5m | orderbook | range=2 | — | — | 0 | 1 | 0 | 0 |
| ZETA | 2026-12-07T05:00:00Z | futures | Crypto.com | ZETAUSD-PERP | 5m | taker | — | — | — | 0 | 1 | 0 | 0 |
| ZETA | 2026-12-07T05:00:00Z | futures | Crypto.com | ZETAUSD-PERP | 5m | large_limit | state=2 | — | — | 0 | 1 | 0 | 0 |
| ZETA | 2026-12-07T05:00:00Z | futures | Crypto.com | ZETAUSD-PERP | 5m | large_limit | state=3 | — | — | 0 | 1 | 0 | 0 |
| ZETA | 2026-12-07T05:00:00Z | futures | Gate | ZETA_USDT | 5m | orderbook | range=1 | 2026-12-07 01:00:00 UTC | 2026-12-07 06:55:00 UTC | 72 | 0 | 0 | 0 |
| ZETA | 2026-12-07T05:00:00Z | futures | Gate | ZETA_USDT | 5m | orderbook | range=2 | 2026-12-07 01:00:00 UTC | 2026-12-07 06:55:00 UTC | 72 | 0 | 0 | 0 |
| ZETA | 2026-12-07T05:00:00Z | futures | Gate | ZETA_USDT | 5m | taker | — | 2026-12-07 01:00:00 UTC | 2026-12-07 06:55:00 UTC | 71 | 0 | 0 | 0 |
| ZETA | 2026-12-07T05:00:00Z | futures | Gate | ZETA_USDT | 5m | large_limit | state=2 | — | — | 0 | 1 | 0 | 0 |
| ZETA | 2026-12-07T05:00:00Z | futures | Gate | ZETA_USDT | 5m | large_limit | state=3 | — | — | 0 | 1 | 0 | 0 |
| ZETA | 2026-12-07T05:00:00Z | futures | Hotcoin | ZETAUSDT | 5m | orderbook | range=1 | — | — | 0 | 1 | 0 | 0 |
| ZETA | 2026-12-07T05:00:00Z | futures | Hotcoin | ZETAUSDT | 5m | orderbook | range=2 | — | — | 0 | 1 | 0 | 0 |
| ZETA | 2026-12-07T05:00:00Z | futures | Hotcoin | ZETAUSDT | 5m | taker | — | 2026-12-07 01:00:00 UTC | 2026-12-07 06:55:00 UTC | 72 | 0 | 0 | 0 |
| ZETA | 2026-12-07T05:00:00Z | futures | Hotcoin | ZETAUSDT | 5m | large_limit | state=2 | — | — | 0 | 1 | 0 | 0 |
| ZETA | 2026-12-07T05:00:00Z | futures | Hotcoin | ZETAUSDT | 5m | large_limit | state=3 | — | — | 0 | 1 | 0 | 0 |
| ZETA | 2026-12-07T05:00:00Z | futures | Hyperliquid | ZETA-USD | 5m | orderbook | range=1 | 2026-12-07 01:00:00 UTC | 2026-12-07 06:55:00 UTC | 72 | 0 | 0 | 0 |
| ZETA | 2026-12-07T05:00:00Z | futures | Hyperliquid | ZETA-USD | 5m | orderbook | range=2 | 2026-12-07 01:00:00 UTC | 2026-12-07 06:55:00 UTC | 72 | 0 | 0 | 0 |
| ZETA | 2026-12-07T05:00:00Z | futures | Hyperliquid | ZETA-USD | 5m | taker | — | 2026-12-07 01:00:00 UTC | 2026-12-07 06:55:00 UTC | 72 | 0 | 4 | 0 |
| ZETA | 2026-12-07T05:00:00Z | futures | Hyperliquid | ZETA-USD | 5m | large_limit | state=2 | — | — | 0 | 1 | 0 | 0 |
| ZETA | 2026-12-07T05:00:00Z | futures | Hyperliquid | ZETA-USD | 5m | large_limit | state=3 | — | — | 0 | 1 | 0 | 0 |
| ZETA | 2026-12-07T05:00:00Z | futures | KuCoin | ZETAUSDTM | 5m | orderbook | range=1 | 2026-12-07 01:00:00 UTC | 2026-12-07 06:55:00 UTC | 72 | 0 | 0 | 0 |
| ZETA | 2026-12-07T05:00:00Z | futures | KuCoin | ZETAUSDTM | 5m | orderbook | range=2 | 2026-12-07 01:00:00 UTC | 2026-12-07 06:55:00 UTC | 72 | 0 | 0 | 0 |
| ZETA | 2026-12-07T05:00:00Z | futures | KuCoin | ZETAUSDTM | 5m | taker | — | 2026-12-07 01:00:00 UTC | 2026-12-07 06:55:00 UTC | 72 | 0 | 0 | 0 |
| ZETA | 2026-12-07T05:00:00Z | futures | KuCoin | ZETAUSDTM | 5m | large_limit | state=2 | — | — | 0 | 1 | 0 | 0 |
| ZETA | 2026-12-07T05:00:00Z | futures | KuCoin | ZETAUSDTM | 5m | large_limit | state=3 | — | — | 0 | 1 | 0 | 0 |
| ZETA | 2026-12-07T05:00:00Z | futures | LBank | ZETAUSDT | 5m | orderbook | range=1 | 2026-12-07 01:00:00 UTC | 2026-12-07 06:55:00 UTC | 72 | 0 | 0 | 0 |
| ZETA | 2026-12-07T05:00:00Z | futures | LBank | ZETAUSDT | 5m | orderbook | range=2 | 2026-12-07 01:00:00 UTC | 2026-12-07 06:55:00 UTC | 72 | 0 | 0 | 0 |
| ZETA | 2026-12-07T05:00:00Z | futures | LBank | ZETAUSDT | 5m | taker | — | 2026-12-07 01:00:00 UTC | 2026-12-07 06:55:00 UTC | 72 | 0 | 0 | 0 |
| ZETA | 2026-12-07T05:00:00Z | futures | LBank | ZETAUSDT | 5m | large_limit | state=2 | — | — | 0 | 1 | 0 | 0 |
| ZETA | 2026-12-07T05:00:00Z | futures | LBank | ZETAUSDT | 5m | large_limit | state=3 | 2026-12-07 01:00:15 UTC | 2026-12-07 06:59:56 UTC | 493 | 0 | 0 | 0 |
| ZETA | 2026-12-07T05:00:00Z | futures | MEXC | ZETA_USDT | 5m | orderbook | range=1 | 2026-12-07 01:00:00 UTC | 2026-12-07 06:55:00 UTC | 72 | 0 | 0 | 0 |
| ZETA | 2026-12-07T05:00:00Z | futures | MEXC | ZETA_USDT | 5m | orderbook | range=2 | 2026-12-07 01:00:00 UTC | 2026-12-07 06:55:00 UTC | 72 | 0 | 0 | 0 |
| ZETA | 2026-12-07T05:00:00Z | futures | MEXC | ZETA_USDT | 5m | taker | — | 2026-12-07 01:00:00 UTC | 2026-12-07 06:55:00 UTC | 72 | 0 | 0 | 0 |
| ZETA | 2026-12-07T05:00:00Z | futures | MEXC | ZETA_USDT | 5m | large_limit | state=2 | — | — | 0 | 1 | 0 | 0 |
| ZETA | 2026-12-07T05:00:00Z | futures | MEXC | ZETA_USDT | 5m | large_limit | state=3 | 2026-12-07 01:16:22 UTC | 2026-12-07 06:56:33 UTC | 6 | 1 | 0 | 0 |
| ZETA | 2026-12-07T05:00:00Z | futures | OKX | ZETA-USDT-SWAP | 5m | orderbook | range=1 | 2026-12-07 01:00:00 UTC | 2026-12-07 06:55:00 UTC | 72 | 0 | 0 | 0 |
| ZETA | 2026-12-07T05:00:00Z | futures | OKX | ZETA-USDT-SWAP | 5m | orderbook | range=2 | 2026-12-07 01:00:00 UTC | 2026-12-07 06:55:00 UTC | 72 | 0 | 0 | 0 |
| ZETA | 2026-12-07T05:00:00Z | futures | OKX | ZETA-USDT-SWAP | 5m | taker | — | 2026-12-07 01:00:00 UTC | 2026-12-07 06:55:00 UTC | 72 | 0 | 0 | 0 |
| ZETA | 2026-12-07T05:00:00Z | futures | OKX | ZETA-USDT-SWAP | 5m | large_limit | state=2 | — | — | 0 | 1 | 0 | 0 |
| ZETA | 2026-12-07T05:00:00Z | futures | OKX | ZETA-USDT-SWAP | 5m | large_limit | state=3 | 2026-12-07 04:53:11 UTC | 2026-12-07 04:53:11 UTC | 1 | 1 | 0 | 0 |
| ZETA | 2026-12-07T05:00:00Z | futures | WhiteBIT | ZETA_PERP | 5m | orderbook | range=1 | 2026-12-07 01:00:00 UTC | 2026-12-07 06:55:00 UTC | 72 | 0 | 0 | 0 |
| ZETA | 2026-12-07T05:00:00Z | futures | WhiteBIT | ZETA_PERP | 5m | orderbook | range=2 | 2026-12-07 01:00:00 UTC | 2026-12-07 06:55:00 UTC | 72 | 0 | 0 | 0 |
| ZETA | 2026-12-07T05:00:00Z | futures | WhiteBIT | ZETA_PERP | 5m | taker | — | 2026-12-07 01:00:00 UTC | 2026-12-07 06:55:00 UTC | 72 | 0 | 0 | 0 |
| ZETA | 2026-12-07T05:00:00Z | futures | WhiteBIT | ZETA_PERP | 5m | large_limit | state=2 | — | — | 0 | 1 | 0 | 0 |
| ZETA | 2026-12-07T05:00:00Z | futures | WhiteBIT | ZETA_PERP | 5m | large_limit | state=3 | 2026-12-07 06:45:59 UTC | 2026-12-07 06:49:04 UTC | 2 | 1 | 0 | 0 |
| ZETA | 2026-12-08T00:00:00Z | spot | Binance Alpha | ZETA_USDC | 5m | orderbook | range=1 | — | — | 0 | 1 | 0 | 0 |
| ZETA | 2026-12-08T00:00:00Z | spot | Binance Alpha | ZETA_USDC | 5m | orderbook | range=2 | — | — | 0 | 1 | 0 | 0 |
| ZETA | 2026-12-08T00:00:00Z | spot | Binance Alpha | ZETA_USDC | 5m | taker | — | — | — | 0 | 1 | 0 | 0 |
| ZETA | 2026-12-08T00:00:00Z | spot | Binance Alpha | ZETA_USDC | 5m | large_limit | state=2 | — | — | 0 | 1 | 0 | 0 |
| ZETA | 2026-12-08T00:00:00Z | spot | Binance Alpha | ZETA_USDC | 5m | large_limit | state=3 | — | — | 0 | 1 | 0 | 0 |
| ZETA | 2026-12-08T00:00:00Z | spot | Binance Alpha | ZETA_USDT | 5m | orderbook | range=1 | — | — | 0 | 1 | 0 | 0 |
| ZETA | 2026-12-08T00:00:00Z | spot | Binance Alpha | ZETA_USDT | 5m | orderbook | range=2 | — | — | 0 | 1 | 0 | 0 |
| ZETA | 2026-12-08T00:00:00Z | spot | Binance Alpha | ZETA_USDT | 5m | taker | — | — | — | 0 | 1 | 0 | 0 |
| ZETA | 2026-12-08T00:00:00Z | spot | Binance Alpha | ZETA_USDT | 5m | large_limit | state=2 | — | — | 0 | 1 | 0 | 0 |
| ZETA | 2026-12-08T00:00:00Z | spot | Binance Alpha | ZETA_USDT | 5m | large_limit | state=3 | — | — | 0 | 1 | 0 | 0 |
| ZETA | 2026-12-08T00:00:00Z | spot | Bitget | ZETAUSDT | 5m | orderbook | range=1 | 2026-12-07 20:00:00 UTC | 2026-12-08 01:55:00 UTC | 72 | 0 | 0 | 0 |
| ZETA | 2026-12-08T00:00:00Z | spot | Bitget | ZETAUSDT | 5m | orderbook | range=2 | 2026-12-07 20:00:00 UTC | 2026-12-08 01:55:00 UTC | 72 | 0 | 0 | 0 |
| ZETA | 2026-12-08T00:00:00Z | spot | Bitget | ZETAUSDT | 5m | taker | — | 2026-12-07 20:00:00 UTC | 2026-12-08 01:55:00 UTC | 72 | 0 | 0 | 0 |
| ZETA | 2026-12-08T00:00:00Z | spot | Bitget | ZETAUSDT | 5m | large_limit | state=2 | — | — | 0 | 1 | 0 | 0 |
| ZETA | 2026-12-08T00:00:00Z | spot | Bitget | ZETAUSDT | 5m | large_limit | state=3 | 2026-12-07 20:59:41 UTC | 2026-12-08 01:29:52 UTC | 6 | 1 | 0 | 0 |
| ZETA | 2026-12-08T00:00:00Z | spot | Bybit | ZETAUSDT | 5m | orderbook | range=1 | 2026-12-07 20:00:00 UTC | 2026-12-08 01:55:00 UTC | 72 | 0 | 0 | 0 |
| ZETA | 2026-12-08T00:00:00Z | spot | Bybit | ZETAUSDT | 5m | orderbook | range=2 | 2026-12-07 20:00:00 UTC | 2026-12-08 01:55:00 UTC | 72 | 0 | 0 | 0 |
| ZETA | 2026-12-08T00:00:00Z | spot | Bybit | ZETAUSDT | 5m | taker | — | 2026-12-07 20:00:00 UTC | 2026-12-08 01:55:00 UTC | 72 | 0 | 0 | 0 |
| ZETA | 2026-12-08T00:00:00Z | spot | Bybit | ZETAUSDT | 5m | large_limit | state=2 | — | — | 0 | 1 | 0 | 0 |
| ZETA | 2026-12-08T00:00:00Z | spot | Bybit | ZETAUSDT | 5m | large_limit | state=3 | — | — | 0 | 1 | 0 | 0 |
| ZETA | 2026-12-08T00:00:00Z | spot | Coinbase | ZETA-USD | 5m | orderbook | range=1 | 2026-12-07 20:00:00 UTC | 2026-12-08 01:55:00 UTC | 72 | 0 | 0 | 0 |
| ZETA | 2026-12-08T00:00:00Z | spot | Coinbase | ZETA-USD | 5m | orderbook | range=2 | 2026-12-07 20:00:00 UTC | 2026-12-08 01:55:00 UTC | 72 | 0 | 0 | 0 |
| ZETA | 2026-12-08T00:00:00Z | spot | Coinbase | ZETA-USD | 5m | taker | — | 2026-12-07 20:00:00 UTC | 2026-12-08 01:55:00 UTC | 72 | 0 | 0 | 0 |
| ZETA | 2026-12-08T00:00:00Z | spot | Coinbase | ZETA-USD | 5m | large_limit | state=2 | — | — | 0 | 1 | 0 | 0 |
| ZETA | 2026-12-08T00:00:00Z | spot | Coinbase | ZETA-USD | 5m | large_limit | state=3 | 2026-12-07 23:46:21 UTC | 2026-12-08 00:04:33 UTC | 2 | 1 | 0 | 0 |
| ZETA | 2026-12-08T00:00:00Z | spot | Crypto.com | ZETA_USD | 5m | orderbook | range=1 | 2026-12-07 20:00:00 UTC | 2026-12-08 01:55:00 UTC | 72 | 0 | 3 | 0 |
| ZETA | 2026-12-08T00:00:00Z | spot | Crypto.com | ZETA_USD | 5m | orderbook | range=2 | 2026-12-07 20:00:00 UTC | 2026-12-08 01:55:00 UTC | 72 | 0 | 0 | 0 |
| ZETA | 2026-12-08T00:00:00Z | spot | Crypto.com | ZETA_USD | 5m | taker | — | 2026-12-07 20:00:00 UTC | 2026-12-08 01:55:00 UTC | 67 | 0 | 0 | 0 |
| ZETA | 2026-12-08T00:00:00Z | spot | Crypto.com | ZETA_USD | 5m | large_limit | state=2 | — | — | 0 | 1 | 0 | 0 |
| ZETA | 2026-12-08T00:00:00Z | spot | Crypto.com | ZETA_USD | 5m | large_limit | state=3 | — | — | 0 | 1 | 0 | 0 |
| ZETA | 2026-12-08T00:00:00Z | spot | Gate | ZETA_USDT | 5m | orderbook | range=1 | 2026-12-07 20:00:00 UTC | 2026-12-08 01:55:00 UTC | 72 | 0 | 0 | 0 |
| ZETA | 2026-12-08T00:00:00Z | spot | Gate | ZETA_USDT | 5m | orderbook | range=2 | 2026-12-07 20:00:00 UTC | 2026-12-08 01:55:00 UTC | 72 | 0 | 0 | 0 |
| ZETA | 2026-12-08T00:00:00Z | spot | Gate | ZETA_USDT | 5m | taker | — | 2026-12-07 20:00:00 UTC | 2026-12-08 01:55:00 UTC | 72 | 0 | 0 | 0 |
| ZETA | 2026-12-08T00:00:00Z | spot | Gate | ZETA_USDT | 5m | large_limit | state=2 | — | — | 0 | 1 | 0 | 0 |
| ZETA | 2026-12-08T00:00:00Z | spot | Gate | ZETA_USDT | 5m | large_limit | state=3 | 2026-12-07 20:04:20 UTC | 2026-12-08 01:59:49 UTC | 227 | 1 | 0 | 0 |
| ZETA | 2026-12-08T00:00:00Z | spot | Kraken | ZETA/USD | 5m | orderbook | range=1 | 2026-12-07 20:00:00 UTC | 2026-12-08 01:55:00 UTC | 72 | 0 | 0 | 0 |
| ZETA | 2026-12-08T00:00:00Z | spot | Kraken | ZETA/USD | 5m | orderbook | range=2 | 2026-12-07 20:00:00 UTC | 2026-12-08 01:55:00 UTC | 72 | 0 | 0 | 0 |
| ZETA | 2026-12-08T00:00:00Z | spot | Kraken | ZETA/USD | 5m | taker | — | 2026-12-07 20:00:00 UTC | 2026-12-08 01:55:00 UTC | 71 | 0 | 0 | 0 |
| ZETA | 2026-12-08T00:00:00Z | spot | Kraken | ZETA/USD | 5m | large_limit | state=2 | — | — | 0 | 1 | 0 | 0 |
| ZETA | 2026-12-08T00:00:00Z | spot | Kraken | ZETA/USD | 5m | large_limit | state=3 | — | — | 0 | 1 | 0 | 0 |
| ZETA | 2026-12-08T00:00:00Z | spot | OKX | ZETA-USDT | 5m | orderbook | range=1 | 2026-12-07 20:00:00 UTC | 2026-12-08 01:55:00 UTC | 72 | 0 | 0 | 0 |
| ZETA | 2026-12-08T00:00:00Z | spot | OKX | ZETA-USDT | 5m | orderbook | range=2 | 2026-12-07 20:00:00 UTC | 2026-12-08 01:55:00 UTC | 72 | 0 | 0 | 0 |
| ZETA | 2026-12-08T00:00:00Z | spot | OKX | ZETA-USDT | 5m | taker | — | — | — | 0 | 1 | 0 | 0 |
| ZETA | 2026-12-08T00:00:00Z | spot | OKX | ZETA-USDT | 5m | large_limit | state=2 | — | — | 0 | 1 | 0 | 0 |
| ZETA | 2026-12-08T00:00:00Z | spot | OKX | ZETA-USDT | 5m | large_limit | state=3 | — | — | 0 | 1 | 0 | 0 |
| ZETA | 2026-12-08T00:00:00Z | spot | Upbit | ZETA-KRW | 5m | orderbook | range=1 | 2026-12-07 20:00:00 UTC | 2026-12-08 01:55:00 UTC | 72 | 0 | 0 | 0 |
| ZETA | 2026-12-08T00:00:00Z | spot | Upbit | ZETA-KRW | 5m | orderbook | range=2 | 2026-12-07 20:00:00 UTC | 2026-12-08 01:55:00 UTC | 72 | 0 | 0 | 0 |
| ZETA | 2026-12-08T00:00:00Z | spot | Upbit | ZETA-KRW | 5m | taker | — | 2026-12-07 20:00:00 UTC | 2026-12-08 01:55:00 UTC | 72 | 0 | 0 | 0 |
| ZETA | 2026-12-08T00:00:00Z | spot | Upbit | ZETA-KRW | 5m | large_limit | state=2 | 2026-12-08 01:21:07 UTC | 2026-12-08 01:21:54 UTC | 2 | 1 | 0 | 0 |
| ZETA | 2026-12-08T00:00:00Z | spot | Upbit | ZETA-KRW | 5m | large_limit | state=3 | 2026-12-07 20:36:58 UTC | 2026-12-08 01:50:56 UTC | 2 | 1 | 0 | 0 |
| ZETA | 2026-12-08T00:00:00Z | spot | Upbit | ZETA-USDT | 5m | orderbook | range=1 | — | — | 0 | 1 | 0 | 0 |
| ZETA | 2026-12-08T00:00:00Z | spot | Upbit | ZETA-USDT | 5m | orderbook | range=2 | — | — | 0 | 1 | 0 | 0 |
| ZETA | 2026-12-08T00:00:00Z | spot | Upbit | ZETA-USDT | 5m | taker | — | — | — | 0 | 1 | 0 | 0 |
| ZETA | 2026-12-08T00:00:00Z | spot | Upbit | ZETA-USDT | 5m | large_limit | state=2 | — | — | 0 | 1 | 0 | 0 |
| ZETA | 2026-12-08T00:00:00Z | spot | Upbit | ZETA-USDT | 5m | large_limit | state=3 | — | — | 0 | 1 | 0 | 0 |
| ZETA | 2026-12-08T00:00:00Z | futures | Binance | ZETAUSDT | 5m | orderbook | range=1 | 2026-12-07 20:00:00 UTC | 2026-12-08 01:55:00 UTC | 72 | 0 | 0 | 0 |
| ZETA | 2026-12-08T00:00:00Z | futures | Binance | ZETAUSDT | 5m | orderbook | range=2 | 2026-12-07 20:00:00 UTC | 2026-12-08 01:55:00 UTC | 72 | 0 | 0 | 0 |
| ZETA | 2026-12-08T00:00:00Z | futures | Binance | ZETAUSDT | 5m | taker | — | 2026-12-07 20:00:00 UTC | 2026-12-08 01:55:00 UTC | 72 | 0 | 0 | 0 |
| ZETA | 2026-12-08T00:00:00Z | futures | Binance | ZETAUSDT | 5m | large_limit | state=2 | 2026-12-07 20:01:18 UTC | 2026-12-08 01:09:33 UTC | 2 | 1 | 0 | 0 |
| ZETA | 2026-12-08T00:00:00Z | futures | Binance | ZETAUSDT | 5m | large_limit | state=3 | 2026-12-07 20:00:24 UTC | 2026-12-08 01:59:57 UTC | 685 | 0 | 0 | 0 |
| ZETA | 2026-12-08T00:00:00Z | futures | BingX | ZETA-USDT | 5m | orderbook | range=1 | 2026-12-07 20:00:00 UTC | 2026-12-08 01:55:00 UTC | 72 | 0 | 0 | 0 |
| ZETA | 2026-12-08T00:00:00Z | futures | BingX | ZETA-USDT | 5m | orderbook | range=2 | 2026-12-07 20:00:00 UTC | 2026-12-08 01:55:00 UTC | 72 | 0 | 0 | 0 |
| ZETA | 2026-12-08T00:00:00Z | futures | BingX | ZETA-USDT | 5m | taker | — | 2026-12-07 20:00:00 UTC | 2026-12-08 01:55:00 UTC | 72 | 0 | 0 | 0 |
| ZETA | 2026-12-08T00:00:00Z | futures | BingX | ZETA-USDT | 5m | large_limit | state=2 | — | — | 0 | 1 | 0 | 0 |
| ZETA | 2026-12-08T00:00:00Z | futures | BingX | ZETA-USDT | 5m | large_limit | state=3 | 2026-12-07 20:00:28 UTC | 2026-12-08 01:59:36 UTC | 796 | 0 | 0 | 0 |
| ZETA | 2026-12-08T00:00:00Z | futures | Bitget | ZETAUSDT_UMCBL | 5m | orderbook | range=1 | 2026-12-07 20:00:00 UTC | 2026-12-08 01:55:00 UTC | 72 | 0 | 0 | 0 |
| ZETA | 2026-12-08T00:00:00Z | futures | Bitget | ZETAUSDT_UMCBL | 5m | orderbook | range=2 | 2026-12-07 20:00:00 UTC | 2026-12-08 01:55:00 UTC | 72 | 0 | 0 | 0 |
| ZETA | 2026-12-08T00:00:00Z | futures | Bitget | ZETAUSDT_UMCBL | 5m | taker | — | 2026-12-07 20:00:00 UTC | 2026-12-08 01:55:00 UTC | 72 | 0 | 0 | 0 |
| ZETA | 2026-12-08T00:00:00Z | futures | Bitget | ZETAUSDT_UMCBL | 5m | large_limit | state=2 | — | — | 0 | 1 | 0 | 0 |
| ZETA | 2026-12-08T00:00:00Z | futures | Bitget | ZETAUSDT_UMCBL | 5m | large_limit | state=3 | — | — | 0 | 1 | 0 | 0 |
| ZETA | 2026-12-08T00:00:00Z | futures | Bitunix | ZETAUSDT | 5m | orderbook | range=1 | 2026-12-07 20:00:00 UTC | 2026-12-08 01:55:00 UTC | 72 | 0 | 0 | 0 |
| ZETA | 2026-12-08T00:00:00Z | futures | Bitunix | ZETAUSDT | 5m | orderbook | range=2 | 2026-12-07 20:00:00 UTC | 2026-12-08 01:55:00 UTC | 72 | 0 | 0 | 0 |
| ZETA | 2026-12-08T00:00:00Z | futures | Bitunix | ZETAUSDT | 5m | taker | — | 2026-12-07 20:00:00 UTC | 2026-12-08 01:55:00 UTC | 72 | 0 | 0 | 0 |
| ZETA | 2026-12-08T00:00:00Z | futures | Bitunix | ZETAUSDT | 5m | large_limit | state=2 | — | — | 0 | 1 | 0 | 0 |
| ZETA | 2026-12-08T00:00:00Z | futures | Bitunix | ZETAUSDT | 5m | large_limit | state=3 | 2026-12-08 00:14:00 UTC | 2026-12-08 01:59:39 UTC | 212 | 0 | 0 | 0 |
| ZETA | 2026-12-08T00:00:00Z | futures | Bybit | ZETAUSDT | 5m | orderbook | range=1 | 2026-12-07 20:00:00 UTC | 2026-12-08 01:55:00 UTC | 72 | 0 | 0 | 0 |
| ZETA | 2026-12-08T00:00:00Z | futures | Bybit | ZETAUSDT | 5m | orderbook | range=2 | 2026-12-07 20:00:00 UTC | 2026-12-08 01:55:00 UTC | 72 | 0 | 0 | 0 |
| ZETA | 2026-12-08T00:00:00Z | futures | Bybit | ZETAUSDT | 5m | taker | — | 2026-12-07 20:00:00 UTC | 2026-12-08 01:55:00 UTC | 72 | 0 | 4 | 0 |
| ZETA | 2026-12-08T00:00:00Z | futures | Bybit | ZETAUSDT | 5m | large_limit | state=2 | — | — | 0 | 1 | 0 | 0 |
| ZETA | 2026-12-08T00:00:00Z | futures | Bybit | ZETAUSDT | 5m | large_limit | state=3 | 2026-12-07 20:56:29 UTC | 2026-12-08 01:12:53 UTC | 7 | 1 | 0 | 0 |
| ZETA | 2026-12-08T00:00:00Z | futures | Crypto.com | ZETAUSD-PERP | 5m | orderbook | range=1 | — | — | 0 | 1 | 0 | 0 |
| ZETA | 2026-12-08T00:00:00Z | futures | Crypto.com | ZETAUSD-PERP | 5m | orderbook | range=2 | — | — | 0 | 1 | 0 | 0 |
| ZETA | 2026-12-08T00:00:00Z | futures | Crypto.com | ZETAUSD-PERP | 5m | taker | — | — | — | 0 | 1 | 0 | 0 |
| ZETA | 2026-12-08T00:00:00Z | futures | Crypto.com | ZETAUSD-PERP | 5m | large_limit | state=2 | — | — | 0 | 1 | 0 | 0 |
| ZETA | 2026-12-08T00:00:00Z | futures | Crypto.com | ZETAUSD-PERP | 5m | large_limit | state=3 | — | — | 0 | 1 | 0 | 0 |
| ZETA | 2026-12-08T00:00:00Z | futures | Gate | ZETA_USDT | 5m | orderbook | range=1 | 2026-12-07 20:00:00 UTC | 2026-12-08 01:55:00 UTC | 72 | 0 | 0 | 0 |
| ZETA | 2026-12-08T00:00:00Z | futures | Gate | ZETA_USDT | 5m | orderbook | range=2 | 2026-12-07 20:00:00 UTC | 2026-12-08 01:55:00 UTC | 72 | 0 | 0 | 0 |
| ZETA | 2026-12-08T00:00:00Z | futures | Gate | ZETA_USDT | 5m | taker | — | 2026-12-07 20:00:00 UTC | 2026-12-08 01:55:00 UTC | 72 | 0 | 0 | 0 |
| ZETA | 2026-12-08T00:00:00Z | futures | Gate | ZETA_USDT | 5m | large_limit | state=2 | — | — | 0 | 1 | 0 | 0 |
| ZETA | 2026-12-08T00:00:00Z | futures | Gate | ZETA_USDT | 5m | large_limit | state=3 | — | — | 0 | 1 | 0 | 0 |
| ZETA | 2026-12-08T00:00:00Z | futures | Hotcoin | ZETAUSDT | 5m | orderbook | range=1 | — | — | 0 | 1 | 0 | 0 |
| ZETA | 2026-12-08T00:00:00Z | futures | Hotcoin | ZETAUSDT | 5m | orderbook | range=2 | — | — | 0 | 1 | 0 | 0 |
| ZETA | 2026-12-08T00:00:00Z | futures | Hotcoin | ZETAUSDT | 5m | taker | — | 2026-12-07 20:00:00 UTC | 2026-12-08 01:55:00 UTC | 72 | 0 | 0 | 0 |
| ZETA | 2026-12-08T00:00:00Z | futures | Hotcoin | ZETAUSDT | 5m | large_limit | state=2 | — | — | 0 | 1 | 0 | 0 |
| ZETA | 2026-12-08T00:00:00Z | futures | Hotcoin | ZETAUSDT | 5m | large_limit | state=3 | — | — | 0 | 1 | 0 | 0 |
| ZETA | 2026-12-08T00:00:00Z | futures | Hyperliquid | ZETA-USD | 5m | orderbook | range=1 | 2026-12-07 20:00:00 UTC | 2026-12-08 01:55:00 UTC | 72 | 0 | 0 | 0 |
| ZETA | 2026-12-08T00:00:00Z | futures | Hyperliquid | ZETA-USD | 5m | orderbook | range=2 | 2026-12-07 20:00:00 UTC | 2026-12-08 01:55:00 UTC | 72 | 0 | 0 | 0 |
| ZETA | 2026-12-08T00:00:00Z | futures | Hyperliquid | ZETA-USD | 5m | taker | — | 2026-12-07 20:00:00 UTC | 2026-12-08 01:55:00 UTC | 72 | 0 | 0 | 0 |
| ZETA | 2026-12-08T00:00:00Z | futures | Hyperliquid | ZETA-USD | 5m | large_limit | state=2 | 2026-12-07 22:37:10 UTC | 2026-12-08 01:23:59 UTC | 4 | 1 | 0 | 0 |
| ZETA | 2026-12-08T00:00:00Z | futures | Hyperliquid | ZETA-USD | 5m | large_limit | state=3 | 2026-12-07 20:00:03 UTC | 2026-12-08 01:56:15 UTC | 167 | 0 | 0 | 0 |
| ZETA | 2026-12-08T00:00:00Z | futures | KuCoin | ZETAUSDTM | 5m | orderbook | range=1 | 2026-12-07 20:00:00 UTC | 2026-12-08 01:55:00 UTC | 72 | 0 | 0 | 0 |
| ZETA | 2026-12-08T00:00:00Z | futures | KuCoin | ZETAUSDTM | 5m | orderbook | range=2 | 2026-12-07 20:00:00 UTC | 2026-12-08 01:55:00 UTC | 72 | 0 | 0 | 0 |
| ZETA | 2026-12-08T00:00:00Z | futures | KuCoin | ZETAUSDTM | 5m | taker | — | 2026-12-07 20:00:00 UTC | 2026-12-08 01:55:00 UTC | 72 | 0 | 0 | 0 |
| ZETA | 2026-12-08T00:00:00Z | futures | KuCoin | ZETAUSDTM | 5m | large_limit | state=2 | — | — | 0 | 1 | 0 | 0 |
| ZETA | 2026-12-08T00:00:00Z | futures | KuCoin | ZETAUSDTM | 5m | large_limit | state=3 | — | — | 0 | 1 | 0 | 0 |
| ZETA | 2026-12-08T00:00:00Z | futures | LBank | ZETAUSDT | 5m | orderbook | range=1 | 2026-12-07 20:00:00 UTC | 2026-12-08 01:55:00 UTC | 72 | 0 | 0 | 0 |
| ZETA | 2026-12-08T00:00:00Z | futures | LBank | ZETAUSDT | 5m | orderbook | range=2 | 2026-12-07 20:00:00 UTC | 2026-12-08 01:55:00 UTC | 72 | 0 | 0 | 0 |
| ZETA | 2026-12-08T00:00:00Z | futures | LBank | ZETAUSDT | 5m | taker | — | 2026-12-07 20:00:00 UTC | 2026-12-08 01:55:00 UTC | 72 | 0 | 0 | 0 |
| ZETA | 2026-12-08T00:00:00Z | futures | LBank | ZETAUSDT | 5m | large_limit | state=2 | — | — | 0 | 1 | 0 | 0 |
| ZETA | 2026-12-08T00:00:00Z | futures | LBank | ZETAUSDT | 5m | large_limit | state=3 | 2026-12-07 20:02:58 UTC | 2026-12-08 01:59:42 UTC | 736 | 0 | 0 | 0 |
| ZETA | 2026-12-08T00:00:00Z | futures | MEXC | ZETA_USDT | 5m | orderbook | range=1 | 2026-12-07 20:00:00 UTC | 2026-12-08 01:55:00 UTC | 72 | 0 | 0 | 0 |
| ZETA | 2026-12-08T00:00:00Z | futures | MEXC | ZETA_USDT | 5m | orderbook | range=2 | 2026-12-07 20:00:00 UTC | 2026-12-08 01:55:00 UTC | 72 | 0 | 0 | 0 |
| ZETA | 2026-12-08T00:00:00Z | futures | MEXC | ZETA_USDT | 5m | taker | — | 2026-12-07 20:00:00 UTC | 2026-12-08 01:55:00 UTC | 72 | 0 | 0 | 0 |
| ZETA | 2026-12-08T00:00:00Z | futures | MEXC | ZETA_USDT | 5m | large_limit | state=2 | — | — | 0 | 1 | 0 | 0 |
| ZETA | 2026-12-08T00:00:00Z | futures | MEXC | ZETA_USDT | 5m | large_limit | state=3 | 2026-12-08 00:08:24 UTC | 2026-12-08 01:54:23 UTC | 4 | 1 | 0 | 0 |
| ZETA | 2026-12-08T00:00:00Z | futures | OKX | ZETA-USDT-SWAP | 5m | orderbook | range=1 | 2026-12-07 20:00:00 UTC | 2026-12-08 01:55:00 UTC | 72 | 0 | 0 | 0 |
| ZETA | 2026-12-08T00:00:00Z | futures | OKX | ZETA-USDT-SWAP | 5m | orderbook | range=2 | 2026-12-07 20:00:00 UTC | 2026-12-08 01:55:00 UTC | 72 | 0 | 0 | 0 |
| ZETA | 2026-12-08T00:00:00Z | futures | OKX | ZETA-USDT-SWAP | 5m | taker | — | 2026-12-07 20:00:00 UTC | 2026-12-08 01:55:00 UTC | 72 | 0 | 4 | 0 |
| ZETA | 2026-12-08T00:00:00Z | futures | OKX | ZETA-USDT-SWAP | 5m | large_limit | state=2 | — | — | 0 | 1 | 0 | 0 |
| ZETA | 2026-12-08T00:00:00Z | futures | OKX | ZETA-USDT-SWAP | 5m | large_limit | state=3 | 2026-12-08 00:41:55 UTC | 2026-12-08 00:41:55 UTC | 1 | 1 | 0 | 0 |
| ZETA | 2026-12-08T00:00:00Z | futures | WhiteBIT | ZETA_PERP | 5m | orderbook | range=1 | 2026-12-07 20:00:00 UTC | 2026-12-08 01:55:00 UTC | 72 | 0 | 0 | 0 |
| ZETA | 2026-12-08T00:00:00Z | futures | WhiteBIT | ZETA_PERP | 5m | orderbook | range=2 | 2026-12-07 20:00:00 UTC | 2026-12-08 01:55:00 UTC | 72 | 0 | 0 | 0 |
| ZETA | 2026-12-08T00:00:00Z | futures | WhiteBIT | ZETA_PERP | 5m | taker | — | 2026-12-07 20:00:00 UTC | 2026-12-08 01:55:00 UTC | 72 | 0 | 0 | 0 |
| ZETA | 2026-12-08T00:00:00Z | futures | WhiteBIT | ZETA_PERP | 5m | large_limit | state=2 | — | — | 0 | 1 | 0 | 0 |
| ZETA | 2026-12-08T00:00:00Z | futures | WhiteBIT | ZETA_PERP | 5m | large_limit | state=3 | 2026-12-07 20:02:57 UTC | 2026-12-08 01:59:41 UTC | 255 | 1 | 0 | 0 |
| GUA | — | spot | Gate | GUA_USDT | 5m | orderbook | range=1 | 2026-11-24 13:00:00 UTC | 2026-11-24 23:55:00 UTC | 132 | 1 | 0 | 0 |
| GUA | — | spot | Gate | GUA_USDT | 5m | orderbook | range=2 | 2026-11-24 13:00:00 UTC | 2026-11-24 23:55:00 UTC | 132 | 1 | 0 | 0 |
| GUA | — | spot | Gate | GUA_USDT | 5m | taker | — | 2026-11-24 12:00:00 UTC | 2026-11-24 23:55:00 UTC | 80 | 0 | 0 | 0 |
| GUA | — | spot | Gate | GUA_USDT | 5m | large_limit | state=2 | — | — | 0 | 1 | 0 | 0 |
| GUA | — | spot | Gate | GUA_USDT | 5m | large_limit | state=3 | — | — | 0 | 1 | 0 | 0 |
| GUA | — | futures | none | — | 5m | not_supported | — | — | — | 0 | 0 | 0 | 0 |

No requested window required a start-time cutoff adjustment.

### New files and hashes

| File | Bytes | SHA-256 (12) |
|---|---:|---|
| `dood-20261212-0100z.jsonl.gz` | 749621 | `428b3381e45f` |
| `zeta-20261207-0500z.jsonl.gz` | 1369734 | `e8ae2436d66c` |
| `zeta-20261208-0000z.jsonl.gz` | 1615940 | `0170c5ef5257` |
| `gua-20261124-1200z.jsonl.gz` | 5843 | `4aa91d18b69c` |
| `zeta-earliest-5m-probe.jsonl.gz` | 6849 | `e420cbf52cb4` |
| `gua-earliest-5m-probe.jsonl.gz` | 405552 | `c196ba4e39ce` |

## Historical market cap and circulating supply

`impulse_marketcap_supply.csv` contains 24 coin/date rows for the 23 requested coins. The two MIRANETWORK impulses fall on the same UTC date, so they share one daily row; ZETA has separate rows for December 7 and 8. GUA's impulse date was found from its production signal at `2026-11-24T16:36:08.096Z`.

### Production database lookup

Read-only query used to find bot-captured market caps:

```sql
SELECT id, symbol, signal_id, detected_at, market_cap_usd, sentiment_key
FROM tracked_signals
WHERE upper(split_part(symbol, '-', 1)) = ANY($1::text[])
  AND detected_at::date = ANY($2::date[])
ORDER BY detected_at
LIMIT 300;
```

- `$1`: `NOT, CLO, AGENC, NAIWA, AEON, VRAX, OPENEDEN, EDEN, B2, MONTRA, BASED, SENT, BROK, FRAX, POWER, FLOAT, ARK, MIRA, MIRANETWORK, TAIKO, AT, PHAROS, DOOD, ZETA, GUA, SUPERFORTUNE`
- `$2`: `2026-11-24, 2026-11-25, 2026-12-07, 2026-12-08, 2026-12-11, 2026-12-12, 2026-12-13, 2026-12-14, 2026-12-15, 2026-12-16, 2026-12-17`

Bot values use `tracked_signals.market_cap_usd`; their actual `detected_at` timestamps and row IDs are recorded in the CSV. These are same-UTC-date bot observations, not claims that the tracker timestamp equals the supplied impulse time. The bot schema/code does not store circulating supply.

### CoinGecko and missing data

External market caps use CoinGecko's daily historical endpoint:

```text
GET https://api.coingecko.com/api/v3/coins/{id}/history?date=DD-MM-YYYY
```

The CSV records the exact CoinGecko ID for each value. For duplicate exact-symbol matches, the ID with the highest current market cap was selected, matching the bot's CoinGecko resolver. Name-based matches are `OPENEDEN → openeden`, `NAIWA → naiwa`, `MIRANETWORK → mira-3`, and `GUA → superfortune`. CoinGecko identifies PHAROS as `pharos` (display symbol `PROS`); its historical API endpoint returned inactive-coin error `10005`, so the public historical page supplied the December 11 market cap, rounded to USD.

Circulating supply is blank for every row: the bot does not persist it, and the historical CoinGecko response exposes `current_price`, `market_cap`, and `total_volume`, but no supply field. CoinGecko's historical circulating-supply chart is Enterprise-only. No supply was inferred from price and market cap.

BROK has no bot market cap for December 15 and no matching active CoinGecko symbol ID. The keyless CoinMarketCap symbol-map request `GET https://pro-api.coinmarketcap.com/public-api/v1/cryptocurrency/map?symbol=BROK&listing_status=active,inactive,untracked` returned HTTP 400 (`Invalid value for "symbol": "BROK"`); both value columns are blank rather than substituted from another provider.

### File hash

| File | Bytes | SHA-256 (12) |
|---|---:|---|
| `impulse_marketcap_supply.csv` | 2362 | `e4aa78eb05b8` |
