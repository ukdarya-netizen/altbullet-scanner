# CoinGlass 1m orderbook export — leaders-1m-1217

- Branch: https://github.replit.internal/ukdarya-netizen/altbullet-scanner/tree/leaders-1m-1217/reports/leaders-1m-1217
- Snapshot started: 2026-12-17T14:20:56.873187+00:00
- Last update: 2026-12-17T14:33:28Z
- Timezone: UTC; each requested window starts 3 hours before the supplied signal time and ends 1 hour after it (end exclusive).
- Source: saved CoinGlass `supported-exchange-pairs` responses, reused without an extra lookup; raw responses are in `supported_exchange_pairs_raw.jsonl.gz`.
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

No requested window start required adjustment to the rolling API cutoff.

## Files and hashes

| File | Bytes | SHA-256 (12) |
|---|---:|---|
| `brok.jsonl.gz` | 10047 | `aba74691ae9b` |
| `float.jsonl.gz` | 37639 | `333eb5b40697` |
| `montra.jsonl.gz` | 16969 | `319d9300be94` |
| `naiwa.jsonl.gz` | 21468 | `638babd3c2fd` |
| `openeden.jsonl.gz` | 1461981 | `82a1c22d98c7` |
| `supported_exchange_pairs_raw.jsonl.gz` | 423065 | `89aebe64bcc2` |
| `vrax.jsonl.gz` | 11979 | `62065775f336` |

Raw body is preserved in each JSONL record; summary columns are derived from those bodies. An empty reply counts as a successful API response with an empty `data` array. Rows with `not_supported` mean the supported-pairs list had no instrument for that market, so no request was sent.
