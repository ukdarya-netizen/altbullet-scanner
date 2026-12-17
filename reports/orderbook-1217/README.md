# CoinGlass orderbook export — requested bases

- Requested window: **2026-12-08 00:00:00 UTC – 2026-12-17 06:31:57.929 UTC** (history query end is exclusive).
- Branch: `orderbook-1217`, based on `cab-sync-fixes` at [`c09c0a67e2e52db5ad224374a25103fea46b58b8`](https://github.com/ukdarya-netizen/altbullet-scanner/commit/c09c0a67e2e52db5ad224374a25103fea46b58b8).
- Data commit: [`5dee9b4cf911f4f6a779b0a563df780320a795cf`](https://github.com/ukdarya-netizen/altbullet-scanner/commit/5dee9b4cf911f4f6a779b0a563df780320a795cf).
- All calls were read-only. `CG-API-KEY` values are redacted in saved request metadata. Response bodies are preserved as received.

## Supported exchange pairs

The raw `/api/futures/supported-exchange-pairs` and `/api/spot/supported-exchange-pairs` responses are saved in `market/supported_exchange_pairs_raw.jsonl.gz`. The complete API responses list 28 futures exchanges and 11 spot exchanges (13,389 futures pairs and 9,866 spot pairs). Filtering to the requested bases and aliases yielded **192 exchange/instrument pairs**: 137 futures and 55 spot. Every listed pair was queried for individual ask/bids history, large-limit history, and one current snapshot; all pair/range combinations were queried for aggregate history.

CoinGlass base aliases are represented as returned by the supported-pair endpoint: `OPENEDEN` → requested `EDEN (OPENEDEN)`, `ICEBERG` → `ICE (ICEBERG)`, and `NAIWA` includes the `奶蛙-USDT` BingX instrument. Multiple exchange instruments for the same coin are all included.

| Requested coin | Supported market pairs | Exchanges / instruments |
|---|---:|---|
| AEON | 15 | futures:Aster:AEONUSDT[AEON/USDT], futures:Bitget:AEONUSDT_UMCBL[AEON/USDT], futures:Bitunix:AEONUSDT[AEON/USDT], futures:Bybit:AEONUSDT[AEON/USDT], futures:Gate:AEON_USDT[AEON/USDT], futures:Hotcoin:AEONUSDT[AEON/USDT], futures:KuCoin:AEONUSDTM[AEON/USDT], futures:LBank:AEONUSDT[AEON/USDT], futures:OKX:AEON-USDT-SWAP[AEON/USDT], spot:Binance Alpha:AEON_USDC[AEON/USDC], spot:Binance Alpha:AEON_USDT[AEON/USDT], spot:Bitget:AEONUSDT[AEON/USDT], spot:Gate:AEON_USDT[AEON/USDT], spot:OKX:AEON-USDT[AEON/USDT], spot:Upbit:AEON-USDT[AEON/USDT] |
| AGENC | 2 | futures:BingX:AGENC-USDT[AGENC/USDT], futures:MEXC:AGENC_USDT[AGENC/USDT] |
| ARK | 18 | futures:Aster:ARKUSDT[ARK/USDT], futures:Binance:ARKUSDT[ARK/USDT], futures:BingX:ARK-USDT[ARK/USDT], futures:Bitget:ARKUSDT_UMCBL[ARK/USDT], futures:Bitunix:ARKUSDT[ARK/USDT], futures:Bybit:ARKUSDT[ARK/USDT], futures:Crypto.com:ARKUSD-PERP[ARK/USD], futures:Gate:ARK_USDT[ARK/USDT], futures:Hotcoin:ARKUSDT[ARK/USDT], futures:Hyperliquid:ARK-USD[ARK/USD], futures:KuCoin:ARKUSDTM[ARK/USDT], futures:LBank:ARKUSDT[ARK/USDT], futures:MEXC:ARK_USDT[ARK/USDT], futures:WhiteBIT:ARK_PERP[ARK/USDT], spot:Binance:ARKUSDT[ARK/USDT], spot:Crypto.com:ARK_USD[ARK/USD], spot:Gate:ARK_USDT[ARK/USDT], spot:Upbit:ARK-KRW[ARK/KRW] |
| B2 | 16 | futures:Aster:B2USDT[B2/USDT], futures:Binance:B2USDT[B2/USDT], futures:BingX:B2-USDT[B2/USDT], futures:Bitget:B2USDT_UMCBL[B2/USDT], futures:Bitunix:B2USDT[B2/USDT], futures:Bybit:B2USDT[B2/USDT], futures:Gate:B2_USDT[B2/USDT], futures:Hotcoin:B2USDT[B2/USDT], futures:KuCoin:B2USDTM[B2/USDT], futures:LBank:B2USDT[B2/USDT], futures:MEXC:B2_USDT[B2/USDT], spot:Binance Alpha:B2_USDC[B2/USDC], spot:Binance Alpha:B2_USDT[B2/USDT], spot:Bitget:B2USDT[B2/USDT], spot:Gate:B2_USDT[B2/USDT], spot:Kraken:B2/USD[B2/USD] |
| BASED | 21 | futures:Aster:BASEDUSDT[BASED/USDT], futures:Binance:BASEDUSDT[BASED/USDT], futures:BingX:BASED-USDT[BASED/USDT], futures:Bitget:BASEDUSDT_UMCBL[BASED/USDT], futures:Bitunix:BASEDUSDT[BASED/USDT], futures:Bybit:BASEDUSDT[BASED/USDT], futures:Crypto.com:BASEDUSD-PERP[BASED/USD], futures:Extended:BASED-USD[BASED/USD], futures:Gate:BASED_USDT[BASED/USDT], futures:Hotcoin:BASEDUSDT[BASED/USDT], futures:KuCoin:BASEDUSDTM[BASED/USDT], futures:LBank:BASEDUSDT[BASED/USDT], futures:MEXC:BASED_USDT[BASED/USDT], futures:OKX:BASED-USDT-SWAP[BASED/USDT], futures:WhiteBIT:BASED_PERP[BASED/USDT], spot:Binance Alpha:BASED_USDC[BASED/USDC], spot:Binance Alpha:BASED_USDT[BASED/USDT], spot:Bybit:BASEDUSDT[BASED/USDT], spot:Crypto.com:BASED_USD[BASED/USD], spot:Kraken:BASED/USD[BASED/USD], spot:OKX:BASED-USDT[BASED/USDT] |
| BROK | 2 | futures:BingX:BROK-USDT[BROK/USDT], futures:MEXC:BROK_USDT[BROK/USDT] |
| CLO | 10 | futures:Aster:CLOUSDT[CLO/USDT], futures:Binance:CLOUSDT[CLO/USDT], futures:BingX:CLO-USDT[CLO/USDT], futures:Bitunix:CLOUSDT[CLO/USDT], futures:Bybit:CLOUSDT[CLO/USDT], futures:Gate:CLO_USDT[CLO/USDT], futures:KuCoin:CLOUSDTM[CLO/USDT], futures:MEXC:CLO_USDT[CLO/USDT], spot:Binance Alpha:CLO_USDC[CLO/USDC], spot:Binance Alpha:CLO_USDT[CLO/USDT] |
| EDEN (OPENEDEN) | 16 | futures:Aster:EDENUSDT[EDEN/USDT], futures:Binance:EDENUSDT[EDEN/USDT], futures:BingX:EDEN-USDT[OPENEDEN/USDT], futures:Bitunix:EDENUSDT[EDEN/USDT], futures:Bybit:EDENUSDT[EDEN/USDT], futures:Gate:EDEN_USDT[EDEN/USDT], futures:Hotcoin:EDENUSDT[EDEN/USDT], futures:KuCoin:EDENUSDTM[EDEN/USDT], futures:LBank:EDENUSDT[EDEN/USDT], futures:MEXC:EDEN_USDT[EDEN/USDT], futures:OKX:EDEN-USDT-SWAP[EDEN/USDT], futures:WhiteBIT:EDEN_PERP[EDEN/USDT], spot:Binance:EDENUSDT[EDEN/USDT], spot:Bitget:EDENUSDT[EDEN/USDT], spot:Gate:EDEN_USDT[EDEN/USDT], spot:Upbit:EDEN-USDT[EDEN/USDT] |
| FLOAT | 2 | futures:BingX:FLOAT-USDT[FLOAT/USDT], futures:MEXC:FLOAT_USDT[FLOAT/USDT] |
| FRAX | 15 | futures:Aster:FRAXUSDT[FRAX/USDT], futures:Binance:FRAXUSDT[FRAX/USDT], futures:BingX:FRAX-USDT[FRAX/USDT], futures:Bitget:FRAXUSDT_UMCBL[FRAX/USDT], futures:Bitunix:FRAXUSDT[FRAX/USDT], futures:Crypto.com:FRAXUSD-PERP[FRAX/USD], futures:Gate:FRAX_USDT[FRAX/USDT], futures:Hotcoin:FRAXUSDT[FRAX/USDT], futures:KuCoin:FRAXUSDTM[FRAX/USDT], futures:LBank:FRAXUSDT[FRAX/USDT], futures:MEXC:FRAX_USDT[FRAX/USDT], spot:Binance:FRAXUSDT[FRAX/USDT], spot:Bybit:FRAXUSDT[FRAX/USDT], spot:Crypto.com:FRAX_USD[FRAX/USD], spot:Gate:FRAX_USDT[FRAX/USDT] |
| GATO | 1 | futures:BingX:GATO-USDT[GATO/USDT] |
| ICE (ICEBERG) | 1 | futures:BingX:ICE-USDT[ICEBERG/USDT] |
| MONTRA | 3 | futures:BingX:MONTRA-USDT[MONTRA/USDT], futures:LBank:MONTRAUSDT[MONTRA/USDT], futures:MEXC:MONTRA_USDT[MONTRA/USDT] |
| NAIWA (奶蛙) | 2 | futures:BingX:奶蛙-USDT[NAIWA/USDT], futures:MEXC:NAIWA_USDT[NAIWA/USDT] |
| NOT | 28 | futures:Aster:NOTUSDT[NOT/USDT], futures:Binance:NOTUSDT[NOT/USDT], futures:BingX:NOT-USDC[NOT/USDC], futures:BingX:NOT-USDT[NOT/USDT], futures:Bitget:NOTUSDT_UMCBL[NOT/USDT], futures:Bitunix:NOTUSDT[NOT/USDT], futures:Bybit:NOTPERP[NOT/USDC], futures:Bybit:NOTUSDT[NOT/USDT], futures:Crypto.com:NOTUSD-PERP[NOT/USD], futures:Gate:NOT_USDT[NOT/USDT], futures:Hotcoin:NOTUSDT[NOT/USDT], futures:Hyperliquid:NOT-USD[NOT/USD], futures:Kraken:PF_NOTUSD[NOT/USDT], futures:KuCoin:NOTUSDTM[NOT/USDT], futures:LBank:NOTUSDT[NOT/USDT], futures:MEXC:NOT_USDT[NOT/USDT], futures:OKX:NOT-USDT-SWAP[NOT/USDT], futures:WhiteBIT:NOT_PERP[NOT/USDT], spot:Binance:NOTUSDT[NOT/USDT], spot:Bitget:NOTUSDT[NOT/USDT], spot:Bybit:NOTUSDT[NOT/USDT], spot:Crypto.com:NOT_USD[NOT/USD], spot:Crypto.com:NOT_USDT[NOT/USDT], spot:Gate:NOT_USDT[NOT/USDT], spot:Kraken:NOT/USD[NOT/USD], spot:OKX:NOT-USDT[NOT/USDT], spot:Upbit:NOT-KRW[NOT/KRW], spot:Upbit:NOT-USDT[NOT/USDT] |
| POWER | 15 | futures:Aster:POWERUSDT[POWER/USDT], futures:Binance:POWERUSDT[POWER/USDT], futures:BingX:POWER-USDT[POWER/USDT], futures:Bitget:POWERUSDT_UMCBL[POWER/USDT], futures:Bitunix:POWERUSDT[POWER/USDT], futures:Bybit:POWERUSDT[POWER/USDT], futures:Gate:POWER_USDT[POWER/USDT], futures:Hotcoin:POWERUSDT[POWER/USDT], futures:KuCoin:POWERUSDTM[POWER/USDT], futures:LBank:POWERUSDT[POWER/USDT], futures:MEXC:POWER_USDT[POWER/USDT], spot:Binance Alpha:POWER_USDC[POWER/USDC], spot:Binance Alpha:POWER_USDT[POWER/USDT], spot:Bitget:POWERUSDT[POWER/USDT], spot:Gate:POWER_USDT[POWER/USDT] |
| SENT | 24 | futures:Aster:SENTUSDT[SENT/USDT], futures:Binance:SENTUSDT[SENT/USDT], futures:BingX:SENT-USDT[SENT/USDT], futures:Bitget:SENTUSDT_UMCBL[SENT/USDT], futures:Bitunix:SENTUSDT[SENT/USDT], futures:Bybit:SENTUSDT[SENT/USDT], futures:Crypto.com:SENTUSD-PERP[SENT/USD], futures:Gate:SENT_USDT[SENT/USDT], futures:Hotcoin:SENTUSDT[SENT/USDT], futures:KuCoin:SENTUSDTM[SENT/USDT], futures:LBank:SENTUSDT[SENT/USDT], futures:MEXC:SENT_USDT[SENT/USDT], futures:OKX:SENT-USDT-SWAP[SENT/USDT], futures:WhiteBIT:SENT_PERP[SENT/USDT], spot:Binance:SENTUSDT[SENT/USDT], spot:Bitget:SENTUSDT[SENT/USDT], spot:Bybit:SENTUSDT[SENT/USDT], spot:Coinbase:SENT-USD[SENT/USD], spot:Crypto.com:SENT_USD[SENT/USD], spot:Gate:SENT_USDT[SENT/USDT], spot:Kraken:SENT/USD[SENT/USD], spot:OKX:SENT-USDT[SENT/USDT], spot:Upbit:SENT-KRW[SENT/KRW], spot:Upbit:SENT-USDT[SENT/USDT] |
| VRAX | 1 | futures:BingX:VRAX-USDT[VRAX/USDT] |

## Endpoint and response summary

For individual and aggregated ask/bids history, the first accepted interval was **5m** for every queried pair and each range (`1`, `2`, `5`, `10`); no larger interval was needed. Each range was a separate request. Aggregate history was queried for all 192 supported pairs; pairs with empty data remain represented. Large-limit history used states `2` (executed) and `3` (cancelled/removed) in parent windows of at most seven days. To avoid the API `limit=1000`, some parent windows were split into smaller time windows; all captured requests are retained.

| Endpoint family | Raw responses | Successful unique queries | Successful empty responses | Rate-limit/error attempts |
|---|---:|---:|---:|---:|
| Supported pairs | 2 | 2 | 0 | 0 |
| Ask/bids history | 768 | 768 | 132 | 0 |
| Aggregated ask/bids history | 772 | 768 | 72 | 4 |
| Large-limit order history | 4320 | 4290 | 558 | 30 |
| Current large-limit orders | 193 | 192 | 132 | 1 |

Rate limits were returned with HTTP 200 and CoinGlass body code `429`. The aggregate-history file contains 4 such attempts, large-limit history 29, and current snapshots 1; each has a successful response for the same request. One large-limit history request had an SSL EOF with no HTTP response; it was retried and the retry returned HTTP 200/code `0` with 1,000 records. Those original errors and successful retries are both preserved.

### Individual ask/bids history

Endpoint path is `/api/{futures|spot}/orderbook/ask-bids-history`. Rows show response-data records per pair and range, with first/last `time` in UTC. `—` means the API returned an empty `data` list.

| Coin | Market | Exchange | Instrument | API base | Quote | Range | Interval | Records | First point (UTC) | Last point (UTC) | Empty responses | 429 attempts |
|---|---|---|---|---|---|---:|---|---:|---|---|---:|---:|
| AEON | futures | Aster | AEONUSDT | AEON | USDT | 1 | 5m | 2619 | 2026-12-08 03:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| AEON | futures | Aster | AEONUSDT | AEON | USDT | 2 | 5m | 2619 | 2026-12-08 03:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| AEON | futures | Aster | AEONUSDT | AEON | USDT | 5 | 5m | 2619 | 2026-12-08 03:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| AEON | futures | Aster | AEONUSDT | AEON | USDT | 10 | 5m | 2619 | 2026-12-08 03:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| AEON | futures | Bitget | AEONUSDT_UMCBL | AEON | USDT | 1 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| AEON | futures | Bitget | AEONUSDT_UMCBL | AEON | USDT | 2 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| AEON | futures | Bitget | AEONUSDT_UMCBL | AEON | USDT | 5 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| AEON | futures | Bitget | AEONUSDT_UMCBL | AEON | USDT | 10 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| AEON | futures | Bitunix | AEONUSDT | AEON | USDT | 1 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| AEON | futures | Bitunix | AEONUSDT | AEON | USDT | 2 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| AEON | futures | Bitunix | AEONUSDT | AEON | USDT | 5 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| AEON | futures | Bitunix | AEONUSDT | AEON | USDT | 10 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| AEON | futures | Bybit | AEONUSDT | AEON | USDT | 1 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| AEON | futures | Bybit | AEONUSDT | AEON | USDT | 2 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| AEON | futures | Bybit | AEONUSDT | AEON | USDT | 5 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| AEON | futures | Bybit | AEONUSDT | AEON | USDT | 10 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| AEON | futures | Gate | AEON_USDT | AEON | USDT | 1 | 5m | 2638 | 2026-12-08 01:25:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| AEON | futures | Gate | AEON_USDT | AEON | USDT | 2 | 5m | 2638 | 2026-12-08 01:25:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| AEON | futures | Gate | AEON_USDT | AEON | USDT | 5 | 5m | 2638 | 2026-12-08 01:25:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| AEON | futures | Gate | AEON_USDT | AEON | USDT | 10 | 5m | 2638 | 2026-12-08 01:25:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| AEON | futures | Hotcoin | AEONUSDT | AEON | USDT | 1 | 5m | 0 | — | — | 1 | 0 |
| AEON | futures | Hotcoin | AEONUSDT | AEON | USDT | 2 | 5m | 0 | — | — | 1 | 0 |
| AEON | futures | Hotcoin | AEONUSDT | AEON | USDT | 5 | 5m | 0 | — | — | 1 | 0 |
| AEON | futures | Hotcoin | AEONUSDT | AEON | USDT | 10 | 5m | 0 | — | — | 1 | 0 |
| AEON | futures | KuCoin | AEONUSDTM | AEON | USDT | 1 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| AEON | futures | KuCoin | AEONUSDTM | AEON | USDT | 2 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| AEON | futures | KuCoin | AEONUSDTM | AEON | USDT | 5 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| AEON | futures | KuCoin | AEONUSDTM | AEON | USDT | 10 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| AEON | futures | LBank | AEONUSDT | AEON | USDT | 1 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| AEON | futures | LBank | AEONUSDT | AEON | USDT | 2 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| AEON | futures | LBank | AEONUSDT | AEON | USDT | 5 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| AEON | futures | LBank | AEONUSDT | AEON | USDT | 10 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| AEON | futures | OKX | AEON-USDT-SWAP | AEON | USDT | 1 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| AEON | futures | OKX | AEON-USDT-SWAP | AEON | USDT | 2 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| AEON | futures | OKX | AEON-USDT-SWAP | AEON | USDT | 5 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| AEON | futures | OKX | AEON-USDT-SWAP | AEON | USDT | 10 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| AGENC | futures | BingX | AGENC-USDT | AGENC | USDT | 1 | 5m | 764 | 2026-12-14 13:35:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| AGENC | futures | BingX | AGENC-USDT | AGENC | USDT | 2 | 5m | 764 | 2026-12-14 13:35:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| AGENC | futures | BingX | AGENC-USDT | AGENC | USDT | 5 | 5m | 764 | 2026-12-14 13:35:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| AGENC | futures | BingX | AGENC-USDT | AGENC | USDT | 10 | 5m | 764 | 2026-12-14 13:35:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| AGENC | futures | MEXC | AGENC_USDT | AGENC | USDT | 1 | 5m | 180 | 2026-12-16 14:15:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| AGENC | futures | MEXC | AGENC_USDT | AGENC | USDT | 2 | 5m | 180 | 2026-12-16 14:15:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| AGENC | futures | MEXC | AGENC_USDT | AGENC | USDT | 5 | 5m | 180 | 2026-12-16 14:15:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| AGENC | futures | MEXC | AGENC_USDT | AGENC | USDT | 10 | 5m | 180 | 2026-12-16 14:15:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| ARK | futures | Aster | ARKUSDT | ARK | USDT | 1 | 5m | 187 | 2026-12-16 13:40:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| ARK | futures | Aster | ARKUSDT | ARK | USDT | 2 | 5m | 187 | 2026-12-16 13:40:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| ARK | futures | Aster | ARKUSDT | ARK | USDT | 5 | 5m | 187 | 2026-12-16 13:40:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| ARK | futures | Aster | ARKUSDT | ARK | USDT | 10 | 5m | 187 | 2026-12-16 13:40:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| ARK | futures | Binance | ARKUSDT | ARK | USDT | 1 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| ARK | futures | Binance | ARKUSDT | ARK | USDT | 2 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| ARK | futures | Binance | ARKUSDT | ARK | USDT | 5 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| ARK | futures | Binance | ARKUSDT | ARK | USDT | 10 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| ARK | futures | BingX | ARK-USDT | ARK | USDT | 1 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| ARK | futures | BingX | ARK-USDT | ARK | USDT | 2 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| ARK | futures | BingX | ARK-USDT | ARK | USDT | 5 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| ARK | futures | BingX | ARK-USDT | ARK | USDT | 10 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| ARK | futures | Bitget | ARKUSDT_UMCBL | ARK | USDT | 1 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| ARK | futures | Bitget | ARKUSDT_UMCBL | ARK | USDT | 2 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| ARK | futures | Bitget | ARKUSDT_UMCBL | ARK | USDT | 5 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| ARK | futures | Bitget | ARKUSDT_UMCBL | ARK | USDT | 10 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| ARK | futures | Bitunix | ARKUSDT | ARK | USDT | 1 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| ARK | futures | Bitunix | ARKUSDT | ARK | USDT | 2 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| ARK | futures | Bitunix | ARKUSDT | ARK | USDT | 5 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| ARK | futures | Bitunix | ARKUSDT | ARK | USDT | 10 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| ARK | futures | Bybit | ARKUSDT | ARK | USDT | 1 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| ARK | futures | Bybit | ARKUSDT | ARK | USDT | 2 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| ARK | futures | Bybit | ARKUSDT | ARK | USDT | 5 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| ARK | futures | Bybit | ARKUSDT | ARK | USDT | 10 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| ARK | futures | Crypto.com | ARKUSD-PERP | ARK | USD | 1 | 5m | 0 | — | — | 1 | 0 |
| ARK | futures | Crypto.com | ARKUSD-PERP | ARK | USD | 2 | 5m | 0 | — | — | 1 | 0 |
| ARK | futures | Crypto.com | ARKUSD-PERP | ARK | USD | 5 | 5m | 0 | — | — | 1 | 0 |
| ARK | futures | Crypto.com | ARKUSD-PERP | ARK | USD | 10 | 5m | 0 | — | — | 1 | 0 |
| ARK | futures | Gate | ARK_USDT | ARK | USDT | 1 | 5m | 2654 | 2026-12-08 00:05:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| ARK | futures | Gate | ARK_USDT | ARK | USDT | 2 | 5m | 2654 | 2026-12-08 00:05:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| ARK | futures | Gate | ARK_USDT | ARK | USDT | 5 | 5m | 2654 | 2026-12-08 00:05:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| ARK | futures | Gate | ARK_USDT | ARK | USDT | 10 | 5m | 2654 | 2026-12-08 00:05:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| ARK | futures | Hotcoin | ARKUSDT | ARK | USDT | 1 | 5m | 0 | — | — | 1 | 0 |
| ARK | futures | Hotcoin | ARKUSDT | ARK | USDT | 2 | 5m | 0 | — | — | 1 | 0 |
| ARK | futures | Hotcoin | ARKUSDT | ARK | USDT | 5 | 5m | 0 | — | — | 1 | 0 |
| ARK | futures | Hotcoin | ARKUSDT | ARK | USDT | 10 | 5m | 0 | — | — | 1 | 0 |
| ARK | futures | Hyperliquid | ARK-USD | ARK | USD | 1 | 5m | 0 | — | — | 1 | 0 |
| ARK | futures | Hyperliquid | ARK-USD | ARK | USD | 2 | 5m | 0 | — | — | 1 | 0 |
| ARK | futures | Hyperliquid | ARK-USD | ARK | USD | 5 | 5m | 0 | — | — | 1 | 0 |
| ARK | futures | Hyperliquid | ARK-USD | ARK | USD | 10 | 5m | 0 | — | — | 1 | 0 |
| ARK | futures | KuCoin | ARKUSDTM | ARK | USDT | 1 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| ARK | futures | KuCoin | ARKUSDTM | ARK | USDT | 2 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| ARK | futures | KuCoin | ARKUSDTM | ARK | USDT | 5 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| ARK | futures | KuCoin | ARKUSDTM | ARK | USDT | 10 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| ARK | futures | LBank | ARKUSDT | ARK | USDT | 1 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| ARK | futures | LBank | ARKUSDT | ARK | USDT | 2 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| ARK | futures | LBank | ARKUSDT | ARK | USDT | 5 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| ARK | futures | LBank | ARKUSDT | ARK | USDT | 10 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| ARK | futures | MEXC | ARK_USDT | ARK | USDT | 1 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| ARK | futures | MEXC | ARK_USDT | ARK | USDT | 2 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| ARK | futures | MEXC | ARK_USDT | ARK | USDT | 5 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| ARK | futures | MEXC | ARK_USDT | ARK | USDT | 10 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| ARK | futures | WhiteBIT | ARK_PERP | ARK | USDT | 1 | 5m | 2582 | 2026-12-08 06:05:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| ARK | futures | WhiteBIT | ARK_PERP | ARK | USDT | 2 | 5m | 2582 | 2026-12-08 06:05:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| ARK | futures | WhiteBIT | ARK_PERP | ARK | USDT | 5 | 5m | 2582 | 2026-12-08 06:05:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| ARK | futures | WhiteBIT | ARK_PERP | ARK | USDT | 10 | 5m | 2582 | 2026-12-08 06:05:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| B2 | futures | Aster | B2USDT | B2 | USDT | 1 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| B2 | futures | Aster | B2USDT | B2 | USDT | 2 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| B2 | futures | Aster | B2USDT | B2 | USDT | 5 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| B2 | futures | Aster | B2USDT | B2 | USDT | 10 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| B2 | futures | Binance | B2USDT | B2 | USDT | 1 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| B2 | futures | Binance | B2USDT | B2 | USDT | 2 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| B2 | futures | Binance | B2USDT | B2 | USDT | 5 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| B2 | futures | Binance | B2USDT | B2 | USDT | 10 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| B2 | futures | BingX | B2-USDT | B2 | USDT | 1 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| B2 | futures | BingX | B2-USDT | B2 | USDT | 2 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| B2 | futures | BingX | B2-USDT | B2 | USDT | 5 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| B2 | futures | BingX | B2-USDT | B2 | USDT | 10 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| B2 | futures | Bitget | B2USDT_UMCBL | B2 | USDT | 1 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| B2 | futures | Bitget | B2USDT_UMCBL | B2 | USDT | 2 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| B2 | futures | Bitget | B2USDT_UMCBL | B2 | USDT | 5 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| B2 | futures | Bitget | B2USDT_UMCBL | B2 | USDT | 10 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| B2 | futures | Bitunix | B2USDT | B2 | USDT | 1 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| B2 | futures | Bitunix | B2USDT | B2 | USDT | 2 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| B2 | futures | Bitunix | B2USDT | B2 | USDT | 5 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| B2 | futures | Bitunix | B2USDT | B2 | USDT | 10 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| B2 | futures | Bybit | B2USDT | B2 | USDT | 1 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| B2 | futures | Bybit | B2USDT | B2 | USDT | 2 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| B2 | futures | Bybit | B2USDT | B2 | USDT | 5 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| B2 | futures | Bybit | B2USDT | B2 | USDT | 10 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| B2 | futures | Gate | B2_USDT | B2 | USDT | 1 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| B2 | futures | Gate | B2_USDT | B2 | USDT | 2 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| B2 | futures | Gate | B2_USDT | B2 | USDT | 5 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| B2 | futures | Gate | B2_USDT | B2 | USDT | 10 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| B2 | futures | Hotcoin | B2USDT | B2 | USDT | 1 | 5m | 0 | — | — | 1 | 0 |
| B2 | futures | Hotcoin | B2USDT | B2 | USDT | 2 | 5m | 0 | — | — | 1 | 0 |
| B2 | futures | Hotcoin | B2USDT | B2 | USDT | 5 | 5m | 0 | — | — | 1 | 0 |
| B2 | futures | Hotcoin | B2USDT | B2 | USDT | 10 | 5m | 0 | — | — | 1 | 0 |
| B2 | futures | KuCoin | B2USDTM | B2 | USDT | 1 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| B2 | futures | KuCoin | B2USDTM | B2 | USDT | 2 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| B2 | futures | KuCoin | B2USDTM | B2 | USDT | 5 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| B2 | futures | KuCoin | B2USDTM | B2 | USDT | 10 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| B2 | futures | LBank | B2USDT | B2 | USDT | 1 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| B2 | futures | LBank | B2USDT | B2 | USDT | 2 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| B2 | futures | LBank | B2USDT | B2 | USDT | 5 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| B2 | futures | LBank | B2USDT | B2 | USDT | 10 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| B2 | futures | MEXC | B2_USDT | B2 | USDT | 1 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| B2 | futures | MEXC | B2_USDT | B2 | USDT | 2 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| B2 | futures | MEXC | B2_USDT | B2 | USDT | 5 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| B2 | futures | MEXC | B2_USDT | B2 | USDT | 10 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| BASED | futures | Aster | BASEDUSDT | BASED | USDT | 1 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| BASED | futures | Aster | BASEDUSDT | BASED | USDT | 2 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| BASED | futures | Aster | BASEDUSDT | BASED | USDT | 5 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| BASED | futures | Aster | BASEDUSDT | BASED | USDT | 10 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| BASED | futures | Binance | BASEDUSDT | BASED | USDT | 1 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| BASED | futures | Binance | BASEDUSDT | BASED | USDT | 2 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| BASED | futures | Binance | BASEDUSDT | BASED | USDT | 5 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| BASED | futures | Binance | BASEDUSDT | BASED | USDT | 10 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| BASED | futures | BingX | BASED-USDT | BASED | USDT | 1 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| BASED | futures | BingX | BASED-USDT | BASED | USDT | 2 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| BASED | futures | BingX | BASED-USDT | BASED | USDT | 5 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| BASED | futures | BingX | BASED-USDT | BASED | USDT | 10 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| BASED | futures | Bitget | BASEDUSDT_UMCBL | BASED | USDT | 1 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| BASED | futures | Bitget | BASEDUSDT_UMCBL | BASED | USDT | 2 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| BASED | futures | Bitget | BASEDUSDT_UMCBL | BASED | USDT | 5 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| BASED | futures | Bitget | BASEDUSDT_UMCBL | BASED | USDT | 10 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| BASED | futures | Bitunix | BASEDUSDT | BASED | USDT | 1 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| BASED | futures | Bitunix | BASEDUSDT | BASED | USDT | 2 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| BASED | futures | Bitunix | BASEDUSDT | BASED | USDT | 5 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| BASED | futures | Bitunix | BASEDUSDT | BASED | USDT | 10 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| BASED | futures | Bybit | BASEDUSDT | BASED | USDT | 1 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| BASED | futures | Bybit | BASEDUSDT | BASED | USDT | 2 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| BASED | futures | Bybit | BASEDUSDT | BASED | USDT | 5 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| BASED | futures | Bybit | BASEDUSDT | BASED | USDT | 10 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| BASED | futures | Crypto.com | BASEDUSD-PERP | BASED | USD | 1 | 5m | 0 | — | — | 1 | 0 |
| BASED | futures | Crypto.com | BASEDUSD-PERP | BASED | USD | 2 | 5m | 0 | — | — | 1 | 0 |
| BASED | futures | Crypto.com | BASEDUSD-PERP | BASED | USD | 5 | 5m | 0 | — | — | 1 | 0 |
| BASED | futures | Crypto.com | BASEDUSD-PERP | BASED | USD | 10 | 5m | 0 | — | — | 1 | 0 |
| BASED | futures | Extended | BASED-USD | BASED | USD | 1 | 5m | 0 | — | — | 1 | 0 |
| BASED | futures | Extended | BASED-USD | BASED | USD | 2 | 5m | 0 | — | — | 1 | 0 |
| BASED | futures | Extended | BASED-USD | BASED | USD | 5 | 5m | 0 | — | — | 1 | 0 |
| BASED | futures | Extended | BASED-USD | BASED | USD | 10 | 5m | 0 | — | — | 1 | 0 |
| BASED | futures | Gate | BASED_USDT | BASED | USDT | 1 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| BASED | futures | Gate | BASED_USDT | BASED | USDT | 2 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| BASED | futures | Gate | BASED_USDT | BASED | USDT | 5 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| BASED | futures | Gate | BASED_USDT | BASED | USDT | 10 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| BASED | futures | Hotcoin | BASEDUSDT | BASED | USDT | 1 | 5m | 0 | — | — | 1 | 0 |
| BASED | futures | Hotcoin | BASEDUSDT | BASED | USDT | 2 | 5m | 0 | — | — | 1 | 0 |
| BASED | futures | Hotcoin | BASEDUSDT | BASED | USDT | 5 | 5m | 0 | — | — | 1 | 0 |
| BASED | futures | Hotcoin | BASEDUSDT | BASED | USDT | 10 | 5m | 0 | — | — | 1 | 0 |
| BASED | futures | KuCoin | BASEDUSDTM | BASED | USDT | 1 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| BASED | futures | KuCoin | BASEDUSDTM | BASED | USDT | 2 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| BASED | futures | KuCoin | BASEDUSDTM | BASED | USDT | 5 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| BASED | futures | KuCoin | BASEDUSDTM | BASED | USDT | 10 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| BASED | futures | LBank | BASEDUSDT | BASED | USDT | 1 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| BASED | futures | LBank | BASEDUSDT | BASED | USDT | 2 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| BASED | futures | LBank | BASEDUSDT | BASED | USDT | 5 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| BASED | futures | LBank | BASEDUSDT | BASED | USDT | 10 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| BASED | futures | MEXC | BASED_USDT | BASED | USDT | 1 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| BASED | futures | MEXC | BASED_USDT | BASED | USDT | 2 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| BASED | futures | MEXC | BASED_USDT | BASED | USDT | 5 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| BASED | futures | MEXC | BASED_USDT | BASED | USDT | 10 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| BASED | futures | OKX | BASED-USDT-SWAP | BASED | USDT | 1 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| BASED | futures | OKX | BASED-USDT-SWAP | BASED | USDT | 2 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| BASED | futures | OKX | BASED-USDT-SWAP | BASED | USDT | 5 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| BASED | futures | OKX | BASED-USDT-SWAP | BASED | USDT | 10 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| BASED | futures | WhiteBIT | BASED_PERP | BASED | USDT | 1 | 5m | 2652 | 2026-12-08 00:15:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| BASED | futures | WhiteBIT | BASED_PERP | BASED | USDT | 2 | 5m | 2652 | 2026-12-08 00:15:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| BASED | futures | WhiteBIT | BASED_PERP | BASED | USDT | 5 | 5m | 2652 | 2026-12-08 00:15:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| BASED | futures | WhiteBIT | BASED_PERP | BASED | USDT | 10 | 5m | 2652 | 2026-12-08 00:15:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| BROK | futures | BingX | BROK-USDT | BROK | USDT | 1 | 5m | 812 | 2026-12-14 09:35:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| BROK | futures | BingX | BROK-USDT | BROK | USDT | 2 | 5m | 812 | 2026-12-14 09:35:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| BROK | futures | BingX | BROK-USDT | BROK | USDT | 5 | 5m | 812 | 2026-12-14 09:35:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| BROK | futures | BingX | BROK-USDT | BROK | USDT | 10 | 5m | 812 | 2026-12-14 09:35:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| BROK | futures | MEXC | BROK_USDT | BROK | USDT | 1 | 5m | 302 | 2026-12-16 04:05:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| BROK | futures | MEXC | BROK_USDT | BROK | USDT | 2 | 5m | 302 | 2026-12-16 04:05:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| BROK | futures | MEXC | BROK_USDT | BROK | USDT | 5 | 5m | 302 | 2026-12-16 04:05:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| BROK | futures | MEXC | BROK_USDT | BROK | USDT | 10 | 5m | 302 | 2026-12-16 04:05:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| CLO | futures | Aster | CLOUSDT | CLO | USDT | 1 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| CLO | futures | Aster | CLOUSDT | CLO | USDT | 2 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| CLO | futures | Aster | CLOUSDT | CLO | USDT | 5 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| CLO | futures | Aster | CLOUSDT | CLO | USDT | 10 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| CLO | futures | Binance | CLOUSDT | CLO | USDT | 1 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| CLO | futures | Binance | CLOUSDT | CLO | USDT | 2 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| CLO | futures | Binance | CLOUSDT | CLO | USDT | 5 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| CLO | futures | Binance | CLOUSDT | CLO | USDT | 10 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| CLO | futures | BingX | CLO-USDT | CLO | USDT | 1 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| CLO | futures | BingX | CLO-USDT | CLO | USDT | 2 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| CLO | futures | BingX | CLO-USDT | CLO | USDT | 5 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| CLO | futures | BingX | CLO-USDT | CLO | USDT | 10 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| CLO | futures | Bitunix | CLOUSDT | CLO | USDT | 1 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| CLO | futures | Bitunix | CLOUSDT | CLO | USDT | 2 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| CLO | futures | Bitunix | CLOUSDT | CLO | USDT | 5 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| CLO | futures | Bitunix | CLOUSDT | CLO | USDT | 10 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| CLO | futures | Bybit | CLOUSDT | CLO | USDT | 1 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| CLO | futures | Bybit | CLOUSDT | CLO | USDT | 2 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| CLO | futures | Bybit | CLOUSDT | CLO | USDT | 5 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| CLO | futures | Bybit | CLOUSDT | CLO | USDT | 10 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| CLO | futures | Gate | CLO_USDT | CLO | USDT | 1 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| CLO | futures | Gate | CLO_USDT | CLO | USDT | 2 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| CLO | futures | Gate | CLO_USDT | CLO | USDT | 5 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| CLO | futures | Gate | CLO_USDT | CLO | USDT | 10 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| CLO | futures | KuCoin | CLOUSDTM | CLO | USDT | 1 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| CLO | futures | KuCoin | CLOUSDTM | CLO | USDT | 2 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| CLO | futures | KuCoin | CLOUSDTM | CLO | USDT | 5 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| CLO | futures | KuCoin | CLOUSDTM | CLO | USDT | 10 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| CLO | futures | MEXC | CLO_USDT | CLO | USDT | 1 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| CLO | futures | MEXC | CLO_USDT | CLO | USDT | 2 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| CLO | futures | MEXC | CLO_USDT | CLO | USDT | 5 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| CLO | futures | MEXC | CLO_USDT | CLO | USDT | 10 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| EDEN (OPENEDEN) | futures | Aster | EDENUSDT | EDEN | USDT | 1 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| EDEN (OPENEDEN) | futures | Aster | EDENUSDT | EDEN | USDT | 2 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| EDEN (OPENEDEN) | futures | Aster | EDENUSDT | EDEN | USDT | 5 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| EDEN (OPENEDEN) | futures | Aster | EDENUSDT | EDEN | USDT | 10 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| EDEN (OPENEDEN) | futures | Binance | EDENUSDT | EDEN | USDT | 1 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| EDEN (OPENEDEN) | futures | Binance | EDENUSDT | EDEN | USDT | 2 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| EDEN (OPENEDEN) | futures | Binance | EDENUSDT | EDEN | USDT | 5 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| EDEN (OPENEDEN) | futures | Binance | EDENUSDT | EDEN | USDT | 10 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| EDEN (OPENEDEN) | futures | BingX | EDEN-USDT | OPENEDEN | USDT | 1 | 5m | 0 | — | — | 1 | 0 |
| EDEN (OPENEDEN) | futures | BingX | EDEN-USDT | OPENEDEN | USDT | 2 | 5m | 0 | — | — | 1 | 0 |
| EDEN (OPENEDEN) | futures | BingX | EDEN-USDT | OPENEDEN | USDT | 5 | 5m | 0 | — | — | 1 | 0 |
| EDEN (OPENEDEN) | futures | BingX | EDEN-USDT | OPENEDEN | USDT | 10 | 5m | 0 | — | — | 1 | 0 |
| EDEN (OPENEDEN) | futures | Bitunix | EDENUSDT | EDEN | USDT | 1 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| EDEN (OPENEDEN) | futures | Bitunix | EDENUSDT | EDEN | USDT | 2 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| EDEN (OPENEDEN) | futures | Bitunix | EDENUSDT | EDEN | USDT | 5 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| EDEN (OPENEDEN) | futures | Bitunix | EDENUSDT | EDEN | USDT | 10 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| EDEN (OPENEDEN) | futures | Bybit | EDENUSDT | EDEN | USDT | 1 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| EDEN (OPENEDEN) | futures | Bybit | EDENUSDT | EDEN | USDT | 2 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| EDEN (OPENEDEN) | futures | Bybit | EDENUSDT | EDEN | USDT | 5 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| EDEN (OPENEDEN) | futures | Bybit | EDENUSDT | EDEN | USDT | 10 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| EDEN (OPENEDEN) | futures | Gate | EDEN_USDT | EDEN | USDT | 1 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| EDEN (OPENEDEN) | futures | Gate | EDEN_USDT | EDEN | USDT | 2 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| EDEN (OPENEDEN) | futures | Gate | EDEN_USDT | EDEN | USDT | 5 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| EDEN (OPENEDEN) | futures | Gate | EDEN_USDT | EDEN | USDT | 10 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| EDEN (OPENEDEN) | futures | Hotcoin | EDENUSDT | EDEN | USDT | 1 | 5m | 0 | — | — | 1 | 0 |
| EDEN (OPENEDEN) | futures | Hotcoin | EDENUSDT | EDEN | USDT | 2 | 5m | 0 | — | — | 1 | 0 |
| EDEN (OPENEDEN) | futures | Hotcoin | EDENUSDT | EDEN | USDT | 5 | 5m | 0 | — | — | 1 | 0 |
| EDEN (OPENEDEN) | futures | Hotcoin | EDENUSDT | EDEN | USDT | 10 | 5m | 0 | — | — | 1 | 0 |
| EDEN (OPENEDEN) | futures | KuCoin | EDENUSDTM | EDEN | USDT | 1 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| EDEN (OPENEDEN) | futures | KuCoin | EDENUSDTM | EDEN | USDT | 2 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| EDEN (OPENEDEN) | futures | KuCoin | EDENUSDTM | EDEN | USDT | 5 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| EDEN (OPENEDEN) | futures | KuCoin | EDENUSDTM | EDEN | USDT | 10 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| EDEN (OPENEDEN) | futures | LBank | EDENUSDT | EDEN | USDT | 1 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| EDEN (OPENEDEN) | futures | LBank | EDENUSDT | EDEN | USDT | 2 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| EDEN (OPENEDEN) | futures | LBank | EDENUSDT | EDEN | USDT | 5 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| EDEN (OPENEDEN) | futures | LBank | EDENUSDT | EDEN | USDT | 10 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| EDEN (OPENEDEN) | futures | MEXC | EDEN_USDT | EDEN | USDT | 1 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| EDEN (OPENEDEN) | futures | MEXC | EDEN_USDT | EDEN | USDT | 2 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| EDEN (OPENEDEN) | futures | MEXC | EDEN_USDT | EDEN | USDT | 5 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| EDEN (OPENEDEN) | futures | MEXC | EDEN_USDT | EDEN | USDT | 10 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| EDEN (OPENEDEN) | futures | OKX | EDEN-USDT-SWAP | EDEN | USDT | 1 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| EDEN (OPENEDEN) | futures | OKX | EDEN-USDT-SWAP | EDEN | USDT | 2 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| EDEN (OPENEDEN) | futures | OKX | EDEN-USDT-SWAP | EDEN | USDT | 5 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| EDEN (OPENEDEN) | futures | OKX | EDEN-USDT-SWAP | EDEN | USDT | 10 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| EDEN (OPENEDEN) | futures | WhiteBIT | EDEN_PERP | EDEN | USDT | 1 | 5m | 2652 | 2026-12-08 00:15:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| EDEN (OPENEDEN) | futures | WhiteBIT | EDEN_PERP | EDEN | USDT | 2 | 5m | 2652 | 2026-12-08 00:15:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| EDEN (OPENEDEN) | futures | WhiteBIT | EDEN_PERP | EDEN | USDT | 5 | 5m | 2652 | 2026-12-08 00:15:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| EDEN (OPENEDEN) | futures | WhiteBIT | EDEN_PERP | EDEN | USDT | 10 | 5m | 2652 | 2026-12-08 00:15:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| FLOAT | futures | BingX | FLOAT-USDT | FLOAT | USDT | 1 | 5m | 2654 | 2026-12-08 00:05:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| FLOAT | futures | BingX | FLOAT-USDT | FLOAT | USDT | 2 | 5m | 2654 | 2026-12-08 00:05:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| FLOAT | futures | BingX | FLOAT-USDT | FLOAT | USDT | 5 | 5m | 2654 | 2026-12-08 00:05:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| FLOAT | futures | BingX | FLOAT-USDT | FLOAT | USDT | 10 | 5m | 2654 | 2026-12-08 00:05:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| FLOAT | futures | MEXC | FLOAT_USDT | FLOAT | USDT | 1 | 5m | 2643 | 2026-12-08 01:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| FLOAT | futures | MEXC | FLOAT_USDT | FLOAT | USDT | 2 | 5m | 2643 | 2026-12-08 01:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| FLOAT | futures | MEXC | FLOAT_USDT | FLOAT | USDT | 5 | 5m | 2643 | 2026-12-08 01:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| FLOAT | futures | MEXC | FLOAT_USDT | FLOAT | USDT | 10 | 5m | 2643 | 2026-12-08 01:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| FRAX | futures | Aster | FRAXUSDT | FRAX | USDT | 1 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| FRAX | futures | Aster | FRAXUSDT | FRAX | USDT | 2 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| FRAX | futures | Aster | FRAXUSDT | FRAX | USDT | 5 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| FRAX | futures | Aster | FRAXUSDT | FRAX | USDT | 10 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| FRAX | futures | Binance | FRAXUSDT | FRAX | USDT | 1 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| FRAX | futures | Binance | FRAXUSDT | FRAX | USDT | 2 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| FRAX | futures | Binance | FRAXUSDT | FRAX | USDT | 5 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| FRAX | futures | Binance | FRAXUSDT | FRAX | USDT | 10 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| FRAX | futures | BingX | FRAX-USDT | FRAX | USDT | 1 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| FRAX | futures | BingX | FRAX-USDT | FRAX | USDT | 2 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| FRAX | futures | BingX | FRAX-USDT | FRAX | USDT | 5 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| FRAX | futures | BingX | FRAX-USDT | FRAX | USDT | 10 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| FRAX | futures | Bitget | FRAXUSDT_UMCBL | FRAX | USDT | 1 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| FRAX | futures | Bitget | FRAXUSDT_UMCBL | FRAX | USDT | 2 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| FRAX | futures | Bitget | FRAXUSDT_UMCBL | FRAX | USDT | 5 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| FRAX | futures | Bitget | FRAXUSDT_UMCBL | FRAX | USDT | 10 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| FRAX | futures | Bitunix | FRAXUSDT | FRAX | USDT | 1 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| FRAX | futures | Bitunix | FRAXUSDT | FRAX | USDT | 2 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| FRAX | futures | Bitunix | FRAXUSDT | FRAX | USDT | 5 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| FRAX | futures | Bitunix | FRAXUSDT | FRAX | USDT | 10 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| FRAX | futures | Crypto.com | FRAXUSD-PERP | FRAX | USD | 1 | 5m | 0 | — | — | 1 | 0 |
| FRAX | futures | Crypto.com | FRAXUSD-PERP | FRAX | USD | 2 | 5m | 0 | — | — | 1 | 0 |
| FRAX | futures | Crypto.com | FRAXUSD-PERP | FRAX | USD | 5 | 5m | 0 | — | — | 1 | 0 |
| FRAX | futures | Crypto.com | FRAXUSD-PERP | FRAX | USD | 10 | 5m | 0 | — | — | 1 | 0 |
| FRAX | futures | Gate | FRAX_USDT | FRAX | USDT | 1 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| FRAX | futures | Gate | FRAX_USDT | FRAX | USDT | 2 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| FRAX | futures | Gate | FRAX_USDT | FRAX | USDT | 5 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| FRAX | futures | Gate | FRAX_USDT | FRAX | USDT | 10 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| FRAX | futures | Hotcoin | FRAXUSDT | FRAX | USDT | 1 | 5m | 0 | — | — | 1 | 0 |
| FRAX | futures | Hotcoin | FRAXUSDT | FRAX | USDT | 2 | 5m | 0 | — | — | 1 | 0 |
| FRAX | futures | Hotcoin | FRAXUSDT | FRAX | USDT | 5 | 5m | 0 | — | — | 1 | 0 |
| FRAX | futures | Hotcoin | FRAXUSDT | FRAX | USDT | 10 | 5m | 0 | — | — | 1 | 0 |
| FRAX | futures | KuCoin | FRAXUSDTM | FRAX | USDT | 1 | 5m | 2468 | 2026-12-08 15:35:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| FRAX | futures | KuCoin | FRAXUSDTM | FRAX | USDT | 2 | 5m | 2468 | 2026-12-08 15:35:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| FRAX | futures | KuCoin | FRAXUSDTM | FRAX | USDT | 5 | 5m | 2468 | 2026-12-08 15:35:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| FRAX | futures | KuCoin | FRAXUSDTM | FRAX | USDT | 10 | 5m | 2468 | 2026-12-08 15:35:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| FRAX | futures | LBank | FRAXUSDT | FRAX | USDT | 1 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| FRAX | futures | LBank | FRAXUSDT | FRAX | USDT | 2 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| FRAX | futures | LBank | FRAXUSDT | FRAX | USDT | 5 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| FRAX | futures | LBank | FRAXUSDT | FRAX | USDT | 10 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| FRAX | futures | MEXC | FRAX_USDT | FRAX | USDT | 1 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| FRAX | futures | MEXC | FRAX_USDT | FRAX | USDT | 2 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| FRAX | futures | MEXC | FRAX_USDT | FRAX | USDT | 5 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| FRAX | futures | MEXC | FRAX_USDT | FRAX | USDT | 10 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| GATO | futures | BingX | GATO-USDT | GATO | USDT | 1 | 5m | 2646 | 2026-12-08 00:45:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| GATO | futures | BingX | GATO-USDT | GATO | USDT | 2 | 5m | 2646 | 2026-12-08 00:45:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| GATO | futures | BingX | GATO-USDT | GATO | USDT | 5 | 5m | 2646 | 2026-12-08 00:45:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| GATO | futures | BingX | GATO-USDT | GATO | USDT | 10 | 5m | 2646 | 2026-12-08 00:45:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| ICE (ICEBERG) | futures | BingX | ICE-USDT | ICEBERG | USDT | 1 | 5m | 0 | — | — | 1 | 0 |
| ICE (ICEBERG) | futures | BingX | ICE-USDT | ICEBERG | USDT | 2 | 5m | 0 | — | — | 1 | 0 |
| ICE (ICEBERG) | futures | BingX | ICE-USDT | ICEBERG | USDT | 5 | 5m | 0 | — | — | 1 | 0 |
| ICE (ICEBERG) | futures | BingX | ICE-USDT | ICEBERG | USDT | 10 | 5m | 0 | — | — | 1 | 0 |
| MONTRA | futures | BingX | MONTRA-USDT | MONTRA | USDT | 1 | 5m | 2648 | 2026-12-08 00:35:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| MONTRA | futures | BingX | MONTRA-USDT | MONTRA | USDT | 2 | 5m | 2648 | 2026-12-08 00:35:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| MONTRA | futures | BingX | MONTRA-USDT | MONTRA | USDT | 5 | 5m | 2648 | 2026-12-08 00:35:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| MONTRA | futures | BingX | MONTRA-USDT | MONTRA | USDT | 10 | 5m | 2648 | 2026-12-08 00:35:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| MONTRA | futures | LBank | MONTRAUSDT | MONTRA | USDT | 1 | 5m | 2500 | 2026-12-08 12:55:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| MONTRA | futures | LBank | MONTRAUSDT | MONTRA | USDT | 2 | 5m | 2500 | 2026-12-08 12:55:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| MONTRA | futures | LBank | MONTRAUSDT | MONTRA | USDT | 5 | 5m | 2500 | 2026-12-08 12:55:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| MONTRA | futures | LBank | MONTRAUSDT | MONTRA | USDT | 10 | 5m | 2500 | 2026-12-08 12:55:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| MONTRA | futures | MEXC | MONTRA_USDT | MONTRA | USDT | 1 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| MONTRA | futures | MEXC | MONTRA_USDT | MONTRA | USDT | 2 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| MONTRA | futures | MEXC | MONTRA_USDT | MONTRA | USDT | 5 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| MONTRA | futures | MEXC | MONTRA_USDT | MONTRA | USDT | 10 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| NAIWA (奶蛙) | futures | BingX | 奶蛙-USDT | NAIWA | USDT | 1 | 5m | 2643 | 2026-12-08 01:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| NAIWA (奶蛙) | futures | BingX | 奶蛙-USDT | NAIWA | USDT | 2 | 5m | 2643 | 2026-12-08 01:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| NAIWA (奶蛙) | futures | BingX | 奶蛙-USDT | NAIWA | USDT | 5 | 5m | 2643 | 2026-12-08 01:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| NAIWA (奶蛙) | futures | BingX | 奶蛙-USDT | NAIWA | USDT | 10 | 5m | 2643 | 2026-12-08 01:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| NAIWA (奶蛙) | futures | MEXC | NAIWA_USDT | NAIWA | USDT | 1 | 5m | 2644 | 2026-12-08 00:55:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| NAIWA (奶蛙) | futures | MEXC | NAIWA_USDT | NAIWA | USDT | 2 | 5m | 2644 | 2026-12-08 00:55:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| NAIWA (奶蛙) | futures | MEXC | NAIWA_USDT | NAIWA | USDT | 5 | 5m | 2644 | 2026-12-08 00:55:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| NAIWA (奶蛙) | futures | MEXC | NAIWA_USDT | NAIWA | USDT | 10 | 5m | 2644 | 2026-12-08 00:55:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| NOT | futures | Aster | NOTUSDT | NOT | USDT | 1 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| NOT | futures | Aster | NOTUSDT | NOT | USDT | 2 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| NOT | futures | Aster | NOTUSDT | NOT | USDT | 5 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| NOT | futures | Aster | NOTUSDT | NOT | USDT | 10 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| NOT | futures | Binance | NOTUSDT | NOT | USDT | 1 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| NOT | futures | Binance | NOTUSDT | NOT | USDT | 2 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| NOT | futures | Binance | NOTUSDT | NOT | USDT | 5 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| NOT | futures | Binance | NOTUSDT | NOT | USDT | 10 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| NOT | futures | BingX | NOT-USDC | NOT | USDC | 1 | 5m | 0 | — | — | 1 | 0 |
| NOT | futures | BingX | NOT-USDC | NOT | USDC | 2 | 5m | 0 | — | — | 1 | 0 |
| NOT | futures | BingX | NOT-USDC | NOT | USDC | 5 | 5m | 0 | — | — | 1 | 0 |
| NOT | futures | BingX | NOT-USDC | NOT | USDC | 10 | 5m | 0 | — | — | 1 | 0 |
| NOT | futures | BingX | NOT-USDT | NOT | USDT | 1 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| NOT | futures | BingX | NOT-USDT | NOT | USDT | 2 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| NOT | futures | BingX | NOT-USDT | NOT | USDT | 5 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| NOT | futures | BingX | NOT-USDT | NOT | USDT | 10 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| NOT | futures | Bitget | NOTUSDT_UMCBL | NOT | USDT | 1 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| NOT | futures | Bitget | NOTUSDT_UMCBL | NOT | USDT | 2 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| NOT | futures | Bitget | NOTUSDT_UMCBL | NOT | USDT | 5 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| NOT | futures | Bitget | NOTUSDT_UMCBL | NOT | USDT | 10 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| NOT | futures | Bitunix | NOTUSDT | NOT | USDT | 1 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| NOT | futures | Bitunix | NOTUSDT | NOT | USDT | 2 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| NOT | futures | Bitunix | NOTUSDT | NOT | USDT | 5 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| NOT | futures | Bitunix | NOTUSDT | NOT | USDT | 10 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| NOT | futures | Bybit | NOTPERP | NOT | USDC | 1 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| NOT | futures | Bybit | NOTPERP | NOT | USDC | 2 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| NOT | futures | Bybit | NOTPERP | NOT | USDC | 5 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| NOT | futures | Bybit | NOTPERP | NOT | USDC | 10 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| NOT | futures | Bybit | NOTUSDT | NOT | USDT | 1 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| NOT | futures | Bybit | NOTUSDT | NOT | USDT | 2 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| NOT | futures | Bybit | NOTUSDT | NOT | USDT | 5 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| NOT | futures | Bybit | NOTUSDT | NOT | USDT | 10 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| NOT | futures | Crypto.com | NOTUSD-PERP | NOT | USD | 1 | 5m | 0 | — | — | 1 | 0 |
| NOT | futures | Crypto.com | NOTUSD-PERP | NOT | USD | 2 | 5m | 0 | — | — | 1 | 0 |
| NOT | futures | Crypto.com | NOTUSD-PERP | NOT | USD | 5 | 5m | 0 | — | — | 1 | 0 |
| NOT | futures | Crypto.com | NOTUSD-PERP | NOT | USD | 10 | 5m | 0 | — | — | 1 | 0 |
| NOT | futures | Gate | NOT_USDT | NOT | USDT | 1 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| NOT | futures | Gate | NOT_USDT | NOT | USDT | 2 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| NOT | futures | Gate | NOT_USDT | NOT | USDT | 5 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| NOT | futures | Gate | NOT_USDT | NOT | USDT | 10 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| NOT | futures | Hotcoin | NOTUSDT | NOT | USDT | 1 | 5m | 0 | — | — | 1 | 0 |
| NOT | futures | Hotcoin | NOTUSDT | NOT | USDT | 2 | 5m | 0 | — | — | 1 | 0 |
| NOT | futures | Hotcoin | NOTUSDT | NOT | USDT | 5 | 5m | 0 | — | — | 1 | 0 |
| NOT | futures | Hotcoin | NOTUSDT | NOT | USDT | 10 | 5m | 0 | — | — | 1 | 0 |
| NOT | futures | Hyperliquid | NOT-USD | NOT | USD | 1 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| NOT | futures | Hyperliquid | NOT-USD | NOT | USD | 2 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| NOT | futures | Hyperliquid | NOT-USD | NOT | USD | 5 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| NOT | futures | Hyperliquid | NOT-USD | NOT | USD | 10 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| NOT | futures | Kraken | PF_NOTUSD | NOT | USDT | 1 | 5m | 0 | — | — | 1 | 0 |
| NOT | futures | Kraken | PF_NOTUSD | NOT | USDT | 2 | 5m | 0 | — | — | 1 | 0 |
| NOT | futures | Kraken | PF_NOTUSD | NOT | USDT | 5 | 5m | 0 | — | — | 1 | 0 |
| NOT | futures | Kraken | PF_NOTUSD | NOT | USDT | 10 | 5m | 0 | — | — | 1 | 0 |
| NOT | futures | KuCoin | NOTUSDTM | NOT | USDT | 1 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| NOT | futures | KuCoin | NOTUSDTM | NOT | USDT | 2 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| NOT | futures | KuCoin | NOTUSDTM | NOT | USDT | 5 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| NOT | futures | KuCoin | NOTUSDTM | NOT | USDT | 10 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| NOT | futures | LBank | NOTUSDT | NOT | USDT | 1 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| NOT | futures | LBank | NOTUSDT | NOT | USDT | 2 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| NOT | futures | LBank | NOTUSDT | NOT | USDT | 5 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| NOT | futures | LBank | NOTUSDT | NOT | USDT | 10 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| NOT | futures | MEXC | NOT_USDT | NOT | USDT | 1 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| NOT | futures | MEXC | NOT_USDT | NOT | USDT | 2 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| NOT | futures | MEXC | NOT_USDT | NOT | USDT | 5 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| NOT | futures | MEXC | NOT_USDT | NOT | USDT | 10 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| NOT | futures | OKX | NOT-USDT-SWAP | NOT | USDT | 1 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| NOT | futures | OKX | NOT-USDT-SWAP | NOT | USDT | 2 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| NOT | futures | OKX | NOT-USDT-SWAP | NOT | USDT | 5 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| NOT | futures | OKX | NOT-USDT-SWAP | NOT | USDT | 10 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| NOT | futures | WhiteBIT | NOT_PERP | NOT | USDT | 1 | 5m | 2652 | 2026-12-08 00:15:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| NOT | futures | WhiteBIT | NOT_PERP | NOT | USDT | 2 | 5m | 2652 | 2026-12-08 00:15:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| NOT | futures | WhiteBIT | NOT_PERP | NOT | USDT | 5 | 5m | 2652 | 2026-12-08 00:15:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| NOT | futures | WhiteBIT | NOT_PERP | NOT | USDT | 10 | 5m | 2652 | 2026-12-08 00:15:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| POWER | futures | Aster | POWERUSDT | POWER | USDT | 1 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| POWER | futures | Aster | POWERUSDT | POWER | USDT | 2 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| POWER | futures | Aster | POWERUSDT | POWER | USDT | 5 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| POWER | futures | Aster | POWERUSDT | POWER | USDT | 10 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| POWER | futures | Binance | POWERUSDT | POWER | USDT | 1 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| POWER | futures | Binance | POWERUSDT | POWER | USDT | 2 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| POWER | futures | Binance | POWERUSDT | POWER | USDT | 5 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| POWER | futures | Binance | POWERUSDT | POWER | USDT | 10 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| POWER | futures | BingX | POWER-USDT | POWER | USDT | 1 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| POWER | futures | BingX | POWER-USDT | POWER | USDT | 2 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| POWER | futures | BingX | POWER-USDT | POWER | USDT | 5 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| POWER | futures | BingX | POWER-USDT | POWER | USDT | 10 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| POWER | futures | Bitget | POWERUSDT_UMCBL | POWER | USDT | 1 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| POWER | futures | Bitget | POWERUSDT_UMCBL | POWER | USDT | 2 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| POWER | futures | Bitget | POWERUSDT_UMCBL | POWER | USDT | 5 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| POWER | futures | Bitget | POWERUSDT_UMCBL | POWER | USDT | 10 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| POWER | futures | Bitunix | POWERUSDT | POWER | USDT | 1 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| POWER | futures | Bitunix | POWERUSDT | POWER | USDT | 2 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| POWER | futures | Bitunix | POWERUSDT | POWER | USDT | 5 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| POWER | futures | Bitunix | POWERUSDT | POWER | USDT | 10 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| POWER | futures | Bybit | POWERUSDT | POWER | USDT | 1 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| POWER | futures | Bybit | POWERUSDT | POWER | USDT | 2 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| POWER | futures | Bybit | POWERUSDT | POWER | USDT | 5 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| POWER | futures | Bybit | POWERUSDT | POWER | USDT | 10 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| POWER | futures | Gate | POWER_USDT | POWER | USDT | 1 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| POWER | futures | Gate | POWER_USDT | POWER | USDT | 2 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| POWER | futures | Gate | POWER_USDT | POWER | USDT | 5 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| POWER | futures | Gate | POWER_USDT | POWER | USDT | 10 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| POWER | futures | Hotcoin | POWERUSDT | POWER | USDT | 1 | 5m | 0 | — | — | 1 | 0 |
| POWER | futures | Hotcoin | POWERUSDT | POWER | USDT | 2 | 5m | 0 | — | — | 1 | 0 |
| POWER | futures | Hotcoin | POWERUSDT | POWER | USDT | 5 | 5m | 0 | — | — | 1 | 0 |
| POWER | futures | Hotcoin | POWERUSDT | POWER | USDT | 10 | 5m | 0 | — | — | 1 | 0 |
| POWER | futures | KuCoin | POWERUSDTM | POWER | USDT | 1 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| POWER | futures | KuCoin | POWERUSDTM | POWER | USDT | 2 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| POWER | futures | KuCoin | POWERUSDTM | POWER | USDT | 5 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| POWER | futures | KuCoin | POWERUSDTM | POWER | USDT | 10 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| POWER | futures | LBank | POWERUSDT | POWER | USDT | 1 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| POWER | futures | LBank | POWERUSDT | POWER | USDT | 2 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| POWER | futures | LBank | POWERUSDT | POWER | USDT | 5 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| POWER | futures | LBank | POWERUSDT | POWER | USDT | 10 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| POWER | futures | MEXC | POWER_USDT | POWER | USDT | 1 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| POWER | futures | MEXC | POWER_USDT | POWER | USDT | 2 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| POWER | futures | MEXC | POWER_USDT | POWER | USDT | 5 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| POWER | futures | MEXC | POWER_USDT | POWER | USDT | 10 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| SENT | futures | Aster | SENTUSDT | SENT | USDT | 1 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| SENT | futures | Aster | SENTUSDT | SENT | USDT | 2 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| SENT | futures | Aster | SENTUSDT | SENT | USDT | 5 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| SENT | futures | Aster | SENTUSDT | SENT | USDT | 10 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| SENT | futures | Binance | SENTUSDT | SENT | USDT | 1 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| SENT | futures | Binance | SENTUSDT | SENT | USDT | 2 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| SENT | futures | Binance | SENTUSDT | SENT | USDT | 5 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| SENT | futures | Binance | SENTUSDT | SENT | USDT | 10 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| SENT | futures | BingX | SENT-USDT | SENT | USDT | 1 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| SENT | futures | BingX | SENT-USDT | SENT | USDT | 2 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| SENT | futures | BingX | SENT-USDT | SENT | USDT | 5 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| SENT | futures | BingX | SENT-USDT | SENT | USDT | 10 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| SENT | futures | Bitget | SENTUSDT_UMCBL | SENT | USDT | 1 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| SENT | futures | Bitget | SENTUSDT_UMCBL | SENT | USDT | 2 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| SENT | futures | Bitget | SENTUSDT_UMCBL | SENT | USDT | 5 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| SENT | futures | Bitget | SENTUSDT_UMCBL | SENT | USDT | 10 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| SENT | futures | Bitunix | SENTUSDT | SENT | USDT | 1 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| SENT | futures | Bitunix | SENTUSDT | SENT | USDT | 2 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| SENT | futures | Bitunix | SENTUSDT | SENT | USDT | 5 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| SENT | futures | Bitunix | SENTUSDT | SENT | USDT | 10 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| SENT | futures | Bybit | SENTUSDT | SENT | USDT | 1 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| SENT | futures | Bybit | SENTUSDT | SENT | USDT | 2 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| SENT | futures | Bybit | SENTUSDT | SENT | USDT | 5 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| SENT | futures | Bybit | SENTUSDT | SENT | USDT | 10 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| SENT | futures | Crypto.com | SENTUSD-PERP | SENT | USD | 1 | 5m | 0 | — | — | 1 | 0 |
| SENT | futures | Crypto.com | SENTUSD-PERP | SENT | USD | 2 | 5m | 0 | — | — | 1 | 0 |
| SENT | futures | Crypto.com | SENTUSD-PERP | SENT | USD | 5 | 5m | 0 | — | — | 1 | 0 |
| SENT | futures | Crypto.com | SENTUSD-PERP | SENT | USD | 10 | 5m | 0 | — | — | 1 | 0 |
| SENT | futures | Gate | SENT_USDT | SENT | USDT | 1 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| SENT | futures | Gate | SENT_USDT | SENT | USDT | 2 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| SENT | futures | Gate | SENT_USDT | SENT | USDT | 5 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| SENT | futures | Gate | SENT_USDT | SENT | USDT | 10 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| SENT | futures | Hotcoin | SENTUSDT | SENT | USDT | 1 | 5m | 0 | — | — | 1 | 0 |
| SENT | futures | Hotcoin | SENTUSDT | SENT | USDT | 2 | 5m | 0 | — | — | 1 | 0 |
| SENT | futures | Hotcoin | SENTUSDT | SENT | USDT | 5 | 5m | 0 | — | — | 1 | 0 |
| SENT | futures | Hotcoin | SENTUSDT | SENT | USDT | 10 | 5m | 0 | — | — | 1 | 0 |
| SENT | futures | KuCoin | SENTUSDTM | SENT | USDT | 1 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| SENT | futures | KuCoin | SENTUSDTM | SENT | USDT | 2 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| SENT | futures | KuCoin | SENTUSDTM | SENT | USDT | 5 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| SENT | futures | KuCoin | SENTUSDTM | SENT | USDT | 10 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| SENT | futures | LBank | SENTUSDT | SENT | USDT | 1 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| SENT | futures | LBank | SENTUSDT | SENT | USDT | 2 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| SENT | futures | LBank | SENTUSDT | SENT | USDT | 5 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| SENT | futures | LBank | SENTUSDT | SENT | USDT | 10 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| SENT | futures | MEXC | SENT_USDT | SENT | USDT | 1 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| SENT | futures | MEXC | SENT_USDT | SENT | USDT | 2 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| SENT | futures | MEXC | SENT_USDT | SENT | USDT | 5 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| SENT | futures | MEXC | SENT_USDT | SENT | USDT | 10 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| SENT | futures | OKX | SENT-USDT-SWAP | SENT | USDT | 1 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| SENT | futures | OKX | SENT-USDT-SWAP | SENT | USDT | 2 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| SENT | futures | OKX | SENT-USDT-SWAP | SENT | USDT | 5 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| SENT | futures | OKX | SENT-USDT-SWAP | SENT | USDT | 10 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| SENT | futures | WhiteBIT | SENT_PERP | SENT | USDT | 1 | 5m | 2652 | 2026-12-08 00:15:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| SENT | futures | WhiteBIT | SENT_PERP | SENT | USDT | 2 | 5m | 2652 | 2026-12-08 00:15:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| SENT | futures | WhiteBIT | SENT_PERP | SENT | USDT | 5 | 5m | 2652 | 2026-12-08 00:15:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| SENT | futures | WhiteBIT | SENT_PERP | SENT | USDT | 10 | 5m | 2652 | 2026-12-08 00:15:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| VRAX | futures | BingX | VRAX-USDT | VRAX | USDT | 1 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| VRAX | futures | BingX | VRAX-USDT | VRAX | USDT | 2 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| VRAX | futures | BingX | VRAX-USDT | VRAX | USDT | 5 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| VRAX | futures | BingX | VRAX-USDT | VRAX | USDT | 10 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| AEON | spot | Binance Alpha | AEON_USDC | AEON | USDC | 1 | 5m | 0 | — | — | 1 | 0 |
| AEON | spot | Binance Alpha | AEON_USDC | AEON | USDC | 2 | 5m | 0 | — | — | 1 | 0 |
| AEON | spot | Binance Alpha | AEON_USDC | AEON | USDC | 5 | 5m | 0 | — | — | 1 | 0 |
| AEON | spot | Binance Alpha | AEON_USDC | AEON | USDC | 10 | 5m | 0 | — | — | 1 | 0 |
| AEON | spot | Binance Alpha | AEON_USDT | AEON | USDT | 1 | 5m | 0 | — | — | 1 | 0 |
| AEON | spot | Binance Alpha | AEON_USDT | AEON | USDT | 2 | 5m | 0 | — | — | 1 | 0 |
| AEON | spot | Binance Alpha | AEON_USDT | AEON | USDT | 5 | 5m | 0 | — | — | 1 | 0 |
| AEON | spot | Binance Alpha | AEON_USDT | AEON | USDT | 10 | 5m | 0 | — | — | 1 | 0 |
| AEON | spot | Bitget | AEONUSDT | AEON | USDT | 1 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| AEON | spot | Bitget | AEONUSDT | AEON | USDT | 2 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| AEON | spot | Bitget | AEONUSDT | AEON | USDT | 5 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| AEON | spot | Bitget | AEONUSDT | AEON | USDT | 10 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| AEON | spot | Gate | AEON_USDT | AEON | USDT | 1 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| AEON | spot | Gate | AEON_USDT | AEON | USDT | 2 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| AEON | spot | Gate | AEON_USDT | AEON | USDT | 5 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| AEON | spot | Gate | AEON_USDT | AEON | USDT | 10 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| AEON | spot | OKX | AEON-USDT | AEON | USDT | 1 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| AEON | spot | OKX | AEON-USDT | AEON | USDT | 2 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| AEON | spot | OKX | AEON-USDT | AEON | USDT | 5 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| AEON | spot | OKX | AEON-USDT | AEON | USDT | 10 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| AEON | spot | Upbit | AEON-USDT | AEON | USDT | 1 | 5m | 0 | — | — | 1 | 0 |
| AEON | spot | Upbit | AEON-USDT | AEON | USDT | 2 | 5m | 0 | — | — | 1 | 0 |
| AEON | spot | Upbit | AEON-USDT | AEON | USDT | 5 | 5m | 0 | — | — | 1 | 0 |
| AEON | spot | Upbit | AEON-USDT | AEON | USDT | 10 | 5m | 0 | — | — | 1 | 0 |
| ARK | spot | Binance | ARKUSDT | ARK | USDT | 1 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| ARK | spot | Binance | ARKUSDT | ARK | USDT | 2 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| ARK | spot | Binance | ARKUSDT | ARK | USDT | 5 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| ARK | spot | Binance | ARKUSDT | ARK | USDT | 10 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| ARK | spot | Crypto.com | ARK_USD | ARK | USD | 1 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| ARK | spot | Crypto.com | ARK_USD | ARK | USD | 2 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| ARK | spot | Crypto.com | ARK_USD | ARK | USD | 5 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| ARK | spot | Crypto.com | ARK_USD | ARK | USD | 10 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| ARK | spot | Gate | ARK_USDT | ARK | USDT | 1 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| ARK | spot | Gate | ARK_USDT | ARK | USDT | 2 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| ARK | spot | Gate | ARK_USDT | ARK | USDT | 5 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| ARK | spot | Gate | ARK_USDT | ARK | USDT | 10 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| ARK | spot | Upbit | ARK-KRW | ARK | KRW | 1 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| ARK | spot | Upbit | ARK-KRW | ARK | KRW | 2 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| ARK | spot | Upbit | ARK-KRW | ARK | KRW | 5 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| ARK | spot | Upbit | ARK-KRW | ARK | KRW | 10 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| B2 | spot | Binance Alpha | B2_USDC | B2 | USDC | 1 | 5m | 0 | — | — | 1 | 0 |
| B2 | spot | Binance Alpha | B2_USDC | B2 | USDC | 2 | 5m | 0 | — | — | 1 | 0 |
| B2 | spot | Binance Alpha | B2_USDC | B2 | USDC | 5 | 5m | 0 | — | — | 1 | 0 |
| B2 | spot | Binance Alpha | B2_USDC | B2 | USDC | 10 | 5m | 0 | — | — | 1 | 0 |
| B2 | spot | Binance Alpha | B2_USDT | B2 | USDT | 1 | 5m | 0 | — | — | 1 | 0 |
| B2 | spot | Binance Alpha | B2_USDT | B2 | USDT | 2 | 5m | 0 | — | — | 1 | 0 |
| B2 | spot | Binance Alpha | B2_USDT | B2 | USDT | 5 | 5m | 0 | — | — | 1 | 0 |
| B2 | spot | Binance Alpha | B2_USDT | B2 | USDT | 10 | 5m | 0 | — | — | 1 | 0 |
| B2 | spot | Bitget | B2USDT | B2 | USDT | 1 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| B2 | spot | Bitget | B2USDT | B2 | USDT | 2 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| B2 | spot | Bitget | B2USDT | B2 | USDT | 5 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| B2 | spot | Bitget | B2USDT | B2 | USDT | 10 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| B2 | spot | Gate | B2_USDT | B2 | USDT | 1 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| B2 | spot | Gate | B2_USDT | B2 | USDT | 2 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| B2 | spot | Gate | B2_USDT | B2 | USDT | 5 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| B2 | spot | Gate | B2_USDT | B2 | USDT | 10 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| B2 | spot | Kraken | B2/USD | B2 | USD | 1 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| B2 | spot | Kraken | B2/USD | B2 | USD | 2 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| B2 | spot | Kraken | B2/USD | B2 | USD | 5 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| B2 | spot | Kraken | B2/USD | B2 | USD | 10 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| BASED | spot | Binance Alpha | BASED_USDC | BASED | USDC | 1 | 5m | 0 | — | — | 1 | 0 |
| BASED | spot | Binance Alpha | BASED_USDC | BASED | USDC | 2 | 5m | 0 | — | — | 1 | 0 |
| BASED | spot | Binance Alpha | BASED_USDC | BASED | USDC | 5 | 5m | 0 | — | — | 1 | 0 |
| BASED | spot | Binance Alpha | BASED_USDC | BASED | USDC | 10 | 5m | 0 | — | — | 1 | 0 |
| BASED | spot | Binance Alpha | BASED_USDT | BASED | USDT | 1 | 5m | 0 | — | — | 1 | 0 |
| BASED | spot | Binance Alpha | BASED_USDT | BASED | USDT | 2 | 5m | 0 | — | — | 1 | 0 |
| BASED | spot | Binance Alpha | BASED_USDT | BASED | USDT | 5 | 5m | 0 | — | — | 1 | 0 |
| BASED | spot | Binance Alpha | BASED_USDT | BASED | USDT | 10 | 5m | 0 | — | — | 1 | 0 |
| BASED | spot | Bybit | BASEDUSDT | BASED | USDT | 1 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| BASED | spot | Bybit | BASEDUSDT | BASED | USDT | 2 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| BASED | spot | Bybit | BASEDUSDT | BASED | USDT | 5 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| BASED | spot | Bybit | BASEDUSDT | BASED | USDT | 10 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| BASED | spot | Crypto.com | BASED_USD | BASED | USD | 1 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| BASED | spot | Crypto.com | BASED_USD | BASED | USD | 2 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| BASED | spot | Crypto.com | BASED_USD | BASED | USD | 5 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| BASED | spot | Crypto.com | BASED_USD | BASED | USD | 10 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| BASED | spot | Kraken | BASED/USD | BASED | USD | 1 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| BASED | spot | Kraken | BASED/USD | BASED | USD | 2 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| BASED | spot | Kraken | BASED/USD | BASED | USD | 5 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| BASED | spot | Kraken | BASED/USD | BASED | USD | 10 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| BASED | spot | OKX | BASED-USDT | BASED | USDT | 1 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| BASED | spot | OKX | BASED-USDT | BASED | USDT | 2 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| BASED | spot | OKX | BASED-USDT | BASED | USDT | 5 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| BASED | spot | OKX | BASED-USDT | BASED | USDT | 10 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| CLO | spot | Binance Alpha | CLO_USDC | CLO | USDC | 1 | 5m | 0 | — | — | 1 | 0 |
| CLO | spot | Binance Alpha | CLO_USDC | CLO | USDC | 2 | 5m | 0 | — | — | 1 | 0 |
| CLO | spot | Binance Alpha | CLO_USDC | CLO | USDC | 5 | 5m | 0 | — | — | 1 | 0 |
| CLO | spot | Binance Alpha | CLO_USDC | CLO | USDC | 10 | 5m | 0 | — | — | 1 | 0 |
| CLO | spot | Binance Alpha | CLO_USDT | CLO | USDT | 1 | 5m | 0 | — | — | 1 | 0 |
| CLO | spot | Binance Alpha | CLO_USDT | CLO | USDT | 2 | 5m | 0 | — | — | 1 | 0 |
| CLO | spot | Binance Alpha | CLO_USDT | CLO | USDT | 5 | 5m | 0 | — | — | 1 | 0 |
| CLO | spot | Binance Alpha | CLO_USDT | CLO | USDT | 10 | 5m | 0 | — | — | 1 | 0 |
| EDEN (OPENEDEN) | spot | Binance | EDENUSDT | EDEN | USDT | 1 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| EDEN (OPENEDEN) | spot | Binance | EDENUSDT | EDEN | USDT | 2 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| EDEN (OPENEDEN) | spot | Binance | EDENUSDT | EDEN | USDT | 5 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| EDEN (OPENEDEN) | spot | Binance | EDENUSDT | EDEN | USDT | 10 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| EDEN (OPENEDEN) | spot | Bitget | EDENUSDT | EDEN | USDT | 1 | 5m | 2602 | 2026-12-08 04:25:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| EDEN (OPENEDEN) | spot | Bitget | EDENUSDT | EDEN | USDT | 2 | 5m | 2602 | 2026-12-08 04:25:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| EDEN (OPENEDEN) | spot | Bitget | EDENUSDT | EDEN | USDT | 5 | 5m | 2602 | 2026-12-08 04:25:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| EDEN (OPENEDEN) | spot | Bitget | EDENUSDT | EDEN | USDT | 10 | 5m | 2602 | 2026-12-08 04:25:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| EDEN (OPENEDEN) | spot | Gate | EDEN_USDT | EDEN | USDT | 1 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| EDEN (OPENEDEN) | spot | Gate | EDEN_USDT | EDEN | USDT | 2 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| EDEN (OPENEDEN) | spot | Gate | EDEN_USDT | EDEN | USDT | 5 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| EDEN (OPENEDEN) | spot | Gate | EDEN_USDT | EDEN | USDT | 10 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| EDEN (OPENEDEN) | spot | Upbit | EDEN-USDT | EDEN | USDT | 1 | 5m | 2417 | 2026-12-08 19:50:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| EDEN (OPENEDEN) | spot | Upbit | EDEN-USDT | EDEN | USDT | 2 | 5m | 2417 | 2026-12-08 19:50:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| EDEN (OPENEDEN) | spot | Upbit | EDEN-USDT | EDEN | USDT | 5 | 5m | 2417 | 2026-12-08 19:50:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| EDEN (OPENEDEN) | spot | Upbit | EDEN-USDT | EDEN | USDT | 10 | 5m | 2417 | 2026-12-08 19:50:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| FRAX | spot | Binance | FRAXUSDT | FRAX | USDT | 1 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| FRAX | spot | Binance | FRAXUSDT | FRAX | USDT | 2 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| FRAX | spot | Binance | FRAXUSDT | FRAX | USDT | 5 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| FRAX | spot | Binance | FRAXUSDT | FRAX | USDT | 10 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| FRAX | spot | Bybit | FRAXUSDT | FRAX | USDT | 1 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| FRAX | spot | Bybit | FRAXUSDT | FRAX | USDT | 2 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| FRAX | spot | Bybit | FRAXUSDT | FRAX | USDT | 5 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| FRAX | spot | Bybit | FRAXUSDT | FRAX | USDT | 10 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| FRAX | spot | Crypto.com | FRAX_USD | FRAX | USD | 1 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| FRAX | spot | Crypto.com | FRAX_USD | FRAX | USD | 2 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| FRAX | spot | Crypto.com | FRAX_USD | FRAX | USD | 5 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| FRAX | spot | Crypto.com | FRAX_USD | FRAX | USD | 10 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| FRAX | spot | Gate | FRAX_USDT | FRAX | USDT | 1 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| FRAX | spot | Gate | FRAX_USDT | FRAX | USDT | 2 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| FRAX | spot | Gate | FRAX_USDT | FRAX | USDT | 5 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| FRAX | spot | Gate | FRAX_USDT | FRAX | USDT | 10 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| NOT | spot | Binance | NOTUSDT | NOT | USDT | 1 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| NOT | spot | Binance | NOTUSDT | NOT | USDT | 2 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| NOT | spot | Binance | NOTUSDT | NOT | USDT | 5 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| NOT | spot | Binance | NOTUSDT | NOT | USDT | 10 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| NOT | spot | Bitget | NOTUSDT | NOT | USDT | 1 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| NOT | spot | Bitget | NOTUSDT | NOT | USDT | 2 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| NOT | spot | Bitget | NOTUSDT | NOT | USDT | 5 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| NOT | spot | Bitget | NOTUSDT | NOT | USDT | 10 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| NOT | spot | Bybit | NOTUSDT | NOT | USDT | 1 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| NOT | spot | Bybit | NOTUSDT | NOT | USDT | 2 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| NOT | spot | Bybit | NOTUSDT | NOT | USDT | 5 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| NOT | spot | Bybit | NOTUSDT | NOT | USDT | 10 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| NOT | spot | Crypto.com | NOT_USD | NOT | USD | 1 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| NOT | spot | Crypto.com | NOT_USD | NOT | USD | 2 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| NOT | spot | Crypto.com | NOT_USD | NOT | USD | 5 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| NOT | spot | Crypto.com | NOT_USD | NOT | USD | 10 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| NOT | spot | Crypto.com | NOT_USDT | NOT | USDT | 1 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| NOT | spot | Crypto.com | NOT_USDT | NOT | USDT | 2 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| NOT | spot | Crypto.com | NOT_USDT | NOT | USDT | 5 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| NOT | spot | Crypto.com | NOT_USDT | NOT | USDT | 10 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| NOT | spot | Gate | NOT_USDT | NOT | USDT | 1 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| NOT | spot | Gate | NOT_USDT | NOT | USDT | 2 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| NOT | spot | Gate | NOT_USDT | NOT | USDT | 5 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| NOT | spot | Gate | NOT_USDT | NOT | USDT | 10 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| NOT | spot | Kraken | NOT/USD | NOT | USD | 1 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| NOT | spot | Kraken | NOT/USD | NOT | USD | 2 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| NOT | spot | Kraken | NOT/USD | NOT | USD | 5 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| NOT | spot | Kraken | NOT/USD | NOT | USD | 10 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| NOT | spot | OKX | NOT-USDT | NOT | USDT | 1 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| NOT | spot | OKX | NOT-USDT | NOT | USDT | 2 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| NOT | spot | OKX | NOT-USDT | NOT | USDT | 5 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| NOT | spot | OKX | NOT-USDT | NOT | USDT | 10 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| NOT | spot | Upbit | NOT-KRW | NOT | KRW | 1 | 5m | 0 | — | — | 1 | 0 |
| NOT | spot | Upbit | NOT-KRW | NOT | KRW | 2 | 5m | 0 | — | — | 1 | 0 |
| NOT | spot | Upbit | NOT-KRW | NOT | KRW | 5 | 5m | 0 | — | — | 1 | 0 |
| NOT | spot | Upbit | NOT-KRW | NOT | KRW | 10 | 5m | 0 | — | — | 1 | 0 |
| NOT | spot | Upbit | NOT-USDT | NOT | USDT | 1 | 5m | 0 | — | — | 1 | 0 |
| NOT | spot | Upbit | NOT-USDT | NOT | USDT | 2 | 5m | 0 | — | — | 1 | 0 |
| NOT | spot | Upbit | NOT-USDT | NOT | USDT | 5 | 5m | 0 | — | — | 1 | 0 |
| NOT | spot | Upbit | NOT-USDT | NOT | USDT | 10 | 5m | 0 | — | — | 1 | 0 |
| POWER | spot | Binance Alpha | POWER_USDC | POWER | USDC | 1 | 5m | 0 | — | — | 1 | 0 |
| POWER | spot | Binance Alpha | POWER_USDC | POWER | USDC | 2 | 5m | 0 | — | — | 1 | 0 |
| POWER | spot | Binance Alpha | POWER_USDC | POWER | USDC | 5 | 5m | 0 | — | — | 1 | 0 |
| POWER | spot | Binance Alpha | POWER_USDC | POWER | USDC | 10 | 5m | 0 | — | — | 1 | 0 |
| POWER | spot | Binance Alpha | POWER_USDT | POWER | USDT | 1 | 5m | 0 | — | — | 1 | 0 |
| POWER | spot | Binance Alpha | POWER_USDT | POWER | USDT | 2 | 5m | 0 | — | — | 1 | 0 |
| POWER | spot | Binance Alpha | POWER_USDT | POWER | USDT | 5 | 5m | 0 | — | — | 1 | 0 |
| POWER | spot | Binance Alpha | POWER_USDT | POWER | USDT | 10 | 5m | 0 | — | — | 1 | 0 |
| POWER | spot | Bitget | POWERUSDT | POWER | USDT | 1 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| POWER | spot | Bitget | POWERUSDT | POWER | USDT | 2 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| POWER | spot | Bitget | POWERUSDT | POWER | USDT | 5 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| POWER | spot | Bitget | POWERUSDT | POWER | USDT | 10 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| POWER | spot | Gate | POWER_USDT | POWER | USDT | 1 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| POWER | spot | Gate | POWER_USDT | POWER | USDT | 2 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| POWER | spot | Gate | POWER_USDT | POWER | USDT | 5 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| POWER | spot | Gate | POWER_USDT | POWER | USDT | 10 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| SENT | spot | Binance | SENTUSDT | SENT | USDT | 1 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| SENT | spot | Binance | SENTUSDT | SENT | USDT | 2 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| SENT | spot | Binance | SENTUSDT | SENT | USDT | 5 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| SENT | spot | Binance | SENTUSDT | SENT | USDT | 10 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| SENT | spot | Bitget | SENTUSDT | SENT | USDT | 1 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| SENT | spot | Bitget | SENTUSDT | SENT | USDT | 2 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| SENT | spot | Bitget | SENTUSDT | SENT | USDT | 5 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| SENT | spot | Bitget | SENTUSDT | SENT | USDT | 10 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| SENT | spot | Bybit | SENTUSDT | SENT | USDT | 1 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| SENT | spot | Bybit | SENTUSDT | SENT | USDT | 2 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| SENT | spot | Bybit | SENTUSDT | SENT | USDT | 5 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| SENT | spot | Bybit | SENTUSDT | SENT | USDT | 10 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| SENT | spot | Coinbase | SENT-USD | SENT | USD | 1 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| SENT | spot | Coinbase | SENT-USD | SENT | USD | 2 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| SENT | spot | Coinbase | SENT-USD | SENT | USD | 5 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| SENT | spot | Coinbase | SENT-USD | SENT | USD | 10 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| SENT | spot | Crypto.com | SENT_USD | SENT | USD | 1 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| SENT | spot | Crypto.com | SENT_USD | SENT | USD | 2 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| SENT | spot | Crypto.com | SENT_USD | SENT | USD | 5 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| SENT | spot | Crypto.com | SENT_USD | SENT | USD | 10 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| SENT | spot | Gate | SENT_USDT | SENT | USDT | 1 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| SENT | spot | Gate | SENT_USDT | SENT | USDT | 2 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| SENT | spot | Gate | SENT_USDT | SENT | USDT | 5 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| SENT | spot | Gate | SENT_USDT | SENT | USDT | 10 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| SENT | spot | Kraken | SENT/USD | SENT | USD | 1 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| SENT | spot | Kraken | SENT/USD | SENT | USD | 2 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| SENT | spot | Kraken | SENT/USD | SENT | USD | 5 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| SENT | spot | Kraken | SENT/USD | SENT | USD | 10 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| SENT | spot | OKX | SENT-USDT | SENT | USDT | 1 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| SENT | spot | OKX | SENT-USDT | SENT | USDT | 2 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| SENT | spot | OKX | SENT-USDT | SENT | USDT | 5 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| SENT | spot | OKX | SENT-USDT | SENT | USDT | 10 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| SENT | spot | Upbit | SENT-KRW | SENT | KRW | 1 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| SENT | spot | Upbit | SENT-KRW | SENT | KRW | 2 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| SENT | spot | Upbit | SENT-KRW | SENT | KRW | 5 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| SENT | spot | Upbit | SENT-KRW | SENT | KRW | 10 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| SENT | spot | Upbit | SENT-USDT | SENT | USDT | 1 | 5m | 2376 | 2026-12-08 23:15:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| SENT | spot | Upbit | SENT-USDT | SENT | USDT | 2 | 5m | 2376 | 2026-12-08 23:15:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| SENT | spot | Upbit | SENT-USDT | SENT | USDT | 5 | 5m | 2376 | 2026-12-08 23:15:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| SENT | spot | Upbit | SENT-USDT | SENT | USDT | 10 | 5m | 2376 | 2026-12-08 23:15:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |

### Aggregated ask/bids history

Endpoint path is `/api/{futures|spot}/orderbook/aggregated-ask-bids-history`; each range is a separate 5m request. The `time` field defines first/last point.

| Coin | Market | Exchange | Instrument | API base | Quote | Range | Interval | Records | First point (UTC) | Last point (UTC) | Empty responses | 429 attempts |
|---|---|---|---|---|---|---:|---|---:|---|---|---:|---:|
| AEON | futures | Aster | AEONUSDT | AEON | USDT | 1 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| AEON | futures | Aster | AEONUSDT | AEON | USDT | 2 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| AEON | futures | Aster | AEONUSDT | AEON | USDT | 5 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| AEON | futures | Aster | AEONUSDT | AEON | USDT | 10 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| AEON | futures | Bitget | AEONUSDT_UMCBL | AEON | USDT | 1 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| AEON | futures | Bitget | AEONUSDT_UMCBL | AEON | USDT | 2 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| AEON | futures | Bitget | AEONUSDT_UMCBL | AEON | USDT | 5 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| AEON | futures | Bitget | AEONUSDT_UMCBL | AEON | USDT | 10 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| AEON | futures | Bitunix | AEONUSDT | AEON | USDT | 1 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| AEON | futures | Bitunix | AEONUSDT | AEON | USDT | 2 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| AEON | futures | Bitunix | AEONUSDT | AEON | USDT | 5 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| AEON | futures | Bitunix | AEONUSDT | AEON | USDT | 10 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| AEON | futures | Bybit | AEONUSDT | AEON | USDT | 1 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| AEON | futures | Bybit | AEONUSDT | AEON | USDT | 2 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| AEON | futures | Bybit | AEONUSDT | AEON | USDT | 5 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| AEON | futures | Bybit | AEONUSDT | AEON | USDT | 10 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| AEON | futures | Gate | AEON_USDT | AEON | USDT | 1 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| AEON | futures | Gate | AEON_USDT | AEON | USDT | 2 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| AEON | futures | Gate | AEON_USDT | AEON | USDT | 5 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| AEON | futures | Gate | AEON_USDT | AEON | USDT | 10 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| AEON | futures | Hotcoin | AEONUSDT | AEON | USDT | 1 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| AEON | futures | Hotcoin | AEONUSDT | AEON | USDT | 2 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| AEON | futures | Hotcoin | AEONUSDT | AEON | USDT | 5 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| AEON | futures | Hotcoin | AEONUSDT | AEON | USDT | 10 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 1 |
| AEON | futures | KuCoin | AEONUSDTM | AEON | USDT | 1 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| AEON | futures | KuCoin | AEONUSDTM | AEON | USDT | 2 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| AEON | futures | KuCoin | AEONUSDTM | AEON | USDT | 5 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| AEON | futures | KuCoin | AEONUSDTM | AEON | USDT | 10 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| AEON | futures | LBank | AEONUSDT | AEON | USDT | 1 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| AEON | futures | LBank | AEONUSDT | AEON | USDT | 2 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| AEON | futures | LBank | AEONUSDT | AEON | USDT | 5 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| AEON | futures | LBank | AEONUSDT | AEON | USDT | 10 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| AEON | futures | OKX | AEON-USDT-SWAP | AEON | USDT | 1 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| AEON | futures | OKX | AEON-USDT-SWAP | AEON | USDT | 2 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| AEON | futures | OKX | AEON-USDT-SWAP | AEON | USDT | 5 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| AEON | futures | OKX | AEON-USDT-SWAP | AEON | USDT | 10 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| AGENC | futures | BingX | AGENC-USDT | AGENC | USDT | 1 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| AGENC | futures | BingX | AGENC-USDT | AGENC | USDT | 2 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| AGENC | futures | BingX | AGENC-USDT | AGENC | USDT | 5 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| AGENC | futures | BingX | AGENC-USDT | AGENC | USDT | 10 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| AGENC | futures | MEXC | AGENC_USDT | AGENC | USDT | 1 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| AGENC | futures | MEXC | AGENC_USDT | AGENC | USDT | 2 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| AGENC | futures | MEXC | AGENC_USDT | AGENC | USDT | 5 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| AGENC | futures | MEXC | AGENC_USDT | AGENC | USDT | 10 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| ARK | futures | Aster | ARKUSDT | ARK | USDT | 1 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| ARK | futures | Aster | ARKUSDT | ARK | USDT | 2 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| ARK | futures | Aster | ARKUSDT | ARK | USDT | 5 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| ARK | futures | Aster | ARKUSDT | ARK | USDT | 10 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| ARK | futures | Binance | ARKUSDT | ARK | USDT | 1 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| ARK | futures | Binance | ARKUSDT | ARK | USDT | 2 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| ARK | futures | Binance | ARKUSDT | ARK | USDT | 5 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| ARK | futures | Binance | ARKUSDT | ARK | USDT | 10 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| ARK | futures | BingX | ARK-USDT | ARK | USDT | 1 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| ARK | futures | BingX | ARK-USDT | ARK | USDT | 2 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| ARK | futures | BingX | ARK-USDT | ARK | USDT | 5 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| ARK | futures | BingX | ARK-USDT | ARK | USDT | 10 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| ARK | futures | Bitget | ARKUSDT_UMCBL | ARK | USDT | 1 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| ARK | futures | Bitget | ARKUSDT_UMCBL | ARK | USDT | 2 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 1 |
| ARK | futures | Bitget | ARKUSDT_UMCBL | ARK | USDT | 5 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| ARK | futures | Bitget | ARKUSDT_UMCBL | ARK | USDT | 10 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| ARK | futures | Bitunix | ARKUSDT | ARK | USDT | 1 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| ARK | futures | Bitunix | ARKUSDT | ARK | USDT | 2 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| ARK | futures | Bitunix | ARKUSDT | ARK | USDT | 5 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| ARK | futures | Bitunix | ARKUSDT | ARK | USDT | 10 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| ARK | futures | Bybit | ARKUSDT | ARK | USDT | 1 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| ARK | futures | Bybit | ARKUSDT | ARK | USDT | 2 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| ARK | futures | Bybit | ARKUSDT | ARK | USDT | 5 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| ARK | futures | Bybit | ARKUSDT | ARK | USDT | 10 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| ARK | futures | Crypto.com | ARKUSD-PERP | ARK | USD | 1 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| ARK | futures | Crypto.com | ARKUSD-PERP | ARK | USD | 2 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| ARK | futures | Crypto.com | ARKUSD-PERP | ARK | USD | 5 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| ARK | futures | Crypto.com | ARKUSD-PERP | ARK | USD | 10 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| ARK | futures | Gate | ARK_USDT | ARK | USDT | 1 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| ARK | futures | Gate | ARK_USDT | ARK | USDT | 2 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| ARK | futures | Gate | ARK_USDT | ARK | USDT | 5 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| ARK | futures | Gate | ARK_USDT | ARK | USDT | 10 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| ARK | futures | Hotcoin | ARKUSDT | ARK | USDT | 1 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| ARK | futures | Hotcoin | ARKUSDT | ARK | USDT | 2 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| ARK | futures | Hotcoin | ARKUSDT | ARK | USDT | 5 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| ARK | futures | Hotcoin | ARKUSDT | ARK | USDT | 10 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| ARK | futures | Hyperliquid | ARK-USD | ARK | USD | 1 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| ARK | futures | Hyperliquid | ARK-USD | ARK | USD | 2 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| ARK | futures | Hyperliquid | ARK-USD | ARK | USD | 5 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| ARK | futures | Hyperliquid | ARK-USD | ARK | USD | 10 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| ARK | futures | KuCoin | ARKUSDTM | ARK | USDT | 1 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| ARK | futures | KuCoin | ARKUSDTM | ARK | USDT | 2 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| ARK | futures | KuCoin | ARKUSDTM | ARK | USDT | 5 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| ARK | futures | KuCoin | ARKUSDTM | ARK | USDT | 10 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| ARK | futures | LBank | ARKUSDT | ARK | USDT | 1 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| ARK | futures | LBank | ARKUSDT | ARK | USDT | 2 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| ARK | futures | LBank | ARKUSDT | ARK | USDT | 5 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| ARK | futures | LBank | ARKUSDT | ARK | USDT | 10 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| ARK | futures | MEXC | ARK_USDT | ARK | USDT | 1 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| ARK | futures | MEXC | ARK_USDT | ARK | USDT | 2 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| ARK | futures | MEXC | ARK_USDT | ARK | USDT | 5 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| ARK | futures | MEXC | ARK_USDT | ARK | USDT | 10 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| ARK | futures | WhiteBIT | ARK_PERP | ARK | USDT | 1 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| ARK | futures | WhiteBIT | ARK_PERP | ARK | USDT | 2 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| ARK | futures | WhiteBIT | ARK_PERP | ARK | USDT | 5 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| ARK | futures | WhiteBIT | ARK_PERP | ARK | USDT | 10 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| B2 | futures | Aster | B2USDT | B2 | USDT | 1 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| B2 | futures | Aster | B2USDT | B2 | USDT | 2 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| B2 | futures | Aster | B2USDT | B2 | USDT | 5 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| B2 | futures | Aster | B2USDT | B2 | USDT | 10 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| B2 | futures | Binance | B2USDT | B2 | USDT | 1 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| B2 | futures | Binance | B2USDT | B2 | USDT | 2 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| B2 | futures | Binance | B2USDT | B2 | USDT | 5 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| B2 | futures | Binance | B2USDT | B2 | USDT | 10 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| B2 | futures | BingX | B2-USDT | B2 | USDT | 1 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| B2 | futures | BingX | B2-USDT | B2 | USDT | 2 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| B2 | futures | BingX | B2-USDT | B2 | USDT | 5 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| B2 | futures | BingX | B2-USDT | B2 | USDT | 10 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| B2 | futures | Bitget | B2USDT_UMCBL | B2 | USDT | 1 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| B2 | futures | Bitget | B2USDT_UMCBL | B2 | USDT | 2 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| B2 | futures | Bitget | B2USDT_UMCBL | B2 | USDT | 5 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| B2 | futures | Bitget | B2USDT_UMCBL | B2 | USDT | 10 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| B2 | futures | Bitunix | B2USDT | B2 | USDT | 1 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| B2 | futures | Bitunix | B2USDT | B2 | USDT | 2 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| B2 | futures | Bitunix | B2USDT | B2 | USDT | 5 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| B2 | futures | Bitunix | B2USDT | B2 | USDT | 10 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| B2 | futures | Bybit | B2USDT | B2 | USDT | 1 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| B2 | futures | Bybit | B2USDT | B2 | USDT | 2 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| B2 | futures | Bybit | B2USDT | B2 | USDT | 5 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| B2 | futures | Bybit | B2USDT | B2 | USDT | 10 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| B2 | futures | Gate | B2_USDT | B2 | USDT | 1 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| B2 | futures | Gate | B2_USDT | B2 | USDT | 2 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| B2 | futures | Gate | B2_USDT | B2 | USDT | 5 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| B2 | futures | Gate | B2_USDT | B2 | USDT | 10 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| B2 | futures | Hotcoin | B2USDT | B2 | USDT | 1 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| B2 | futures | Hotcoin | B2USDT | B2 | USDT | 2 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| B2 | futures | Hotcoin | B2USDT | B2 | USDT | 5 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| B2 | futures | Hotcoin | B2USDT | B2 | USDT | 10 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| B2 | futures | KuCoin | B2USDTM | B2 | USDT | 1 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| B2 | futures | KuCoin | B2USDTM | B2 | USDT | 2 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| B2 | futures | KuCoin | B2USDTM | B2 | USDT | 5 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| B2 | futures | KuCoin | B2USDTM | B2 | USDT | 10 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| B2 | futures | LBank | B2USDT | B2 | USDT | 1 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| B2 | futures | LBank | B2USDT | B2 | USDT | 2 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| B2 | futures | LBank | B2USDT | B2 | USDT | 5 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| B2 | futures | LBank | B2USDT | B2 | USDT | 10 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| B2 | futures | MEXC | B2_USDT | B2 | USDT | 1 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| B2 | futures | MEXC | B2_USDT | B2 | USDT | 2 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| B2 | futures | MEXC | B2_USDT | B2 | USDT | 5 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| B2 | futures | MEXC | B2_USDT | B2 | USDT | 10 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| BASED | futures | Aster | BASEDUSDT | BASED | USDT | 1 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| BASED | futures | Aster | BASEDUSDT | BASED | USDT | 2 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| BASED | futures | Aster | BASEDUSDT | BASED | USDT | 5 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| BASED | futures | Aster | BASEDUSDT | BASED | USDT | 10 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| BASED | futures | Binance | BASEDUSDT | BASED | USDT | 1 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| BASED | futures | Binance | BASEDUSDT | BASED | USDT | 2 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| BASED | futures | Binance | BASEDUSDT | BASED | USDT | 5 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| BASED | futures | Binance | BASEDUSDT | BASED | USDT | 10 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| BASED | futures | BingX | BASED-USDT | BASED | USDT | 1 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| BASED | futures | BingX | BASED-USDT | BASED | USDT | 2 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| BASED | futures | BingX | BASED-USDT | BASED | USDT | 5 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| BASED | futures | BingX | BASED-USDT | BASED | USDT | 10 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| BASED | futures | Bitget | BASEDUSDT_UMCBL | BASED | USDT | 1 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| BASED | futures | Bitget | BASEDUSDT_UMCBL | BASED | USDT | 2 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| BASED | futures | Bitget | BASEDUSDT_UMCBL | BASED | USDT | 5 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| BASED | futures | Bitget | BASEDUSDT_UMCBL | BASED | USDT | 10 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| BASED | futures | Bitunix | BASEDUSDT | BASED | USDT | 1 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| BASED | futures | Bitunix | BASEDUSDT | BASED | USDT | 2 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| BASED | futures | Bitunix | BASEDUSDT | BASED | USDT | 5 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| BASED | futures | Bitunix | BASEDUSDT | BASED | USDT | 10 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| BASED | futures | Bybit | BASEDUSDT | BASED | USDT | 1 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| BASED | futures | Bybit | BASEDUSDT | BASED | USDT | 2 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| BASED | futures | Bybit | BASEDUSDT | BASED | USDT | 5 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| BASED | futures | Bybit | BASEDUSDT | BASED | USDT | 10 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| BASED | futures | Crypto.com | BASEDUSD-PERP | BASED | USD | 1 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| BASED | futures | Crypto.com | BASEDUSD-PERP | BASED | USD | 2 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| BASED | futures | Crypto.com | BASEDUSD-PERP | BASED | USD | 5 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| BASED | futures | Crypto.com | BASEDUSD-PERP | BASED | USD | 10 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| BASED | futures | Extended | BASED-USD | BASED | USD | 1 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| BASED | futures | Extended | BASED-USD | BASED | USD | 2 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| BASED | futures | Extended | BASED-USD | BASED | USD | 5 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| BASED | futures | Extended | BASED-USD | BASED | USD | 10 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| BASED | futures | Gate | BASED_USDT | BASED | USDT | 1 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| BASED | futures | Gate | BASED_USDT | BASED | USDT | 2 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| BASED | futures | Gate | BASED_USDT | BASED | USDT | 5 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| BASED | futures | Gate | BASED_USDT | BASED | USDT | 10 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| BASED | futures | Hotcoin | BASEDUSDT | BASED | USDT | 1 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| BASED | futures | Hotcoin | BASEDUSDT | BASED | USDT | 2 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| BASED | futures | Hotcoin | BASEDUSDT | BASED | USDT | 5 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| BASED | futures | Hotcoin | BASEDUSDT | BASED | USDT | 10 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| BASED | futures | KuCoin | BASEDUSDTM | BASED | USDT | 1 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| BASED | futures | KuCoin | BASEDUSDTM | BASED | USDT | 2 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| BASED | futures | KuCoin | BASEDUSDTM | BASED | USDT | 5 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| BASED | futures | KuCoin | BASEDUSDTM | BASED | USDT | 10 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| BASED | futures | LBank | BASEDUSDT | BASED | USDT | 1 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| BASED | futures | LBank | BASEDUSDT | BASED | USDT | 2 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| BASED | futures | LBank | BASEDUSDT | BASED | USDT | 5 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| BASED | futures | LBank | BASEDUSDT | BASED | USDT | 10 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| BASED | futures | MEXC | BASED_USDT | BASED | USDT | 1 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| BASED | futures | MEXC | BASED_USDT | BASED | USDT | 2 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| BASED | futures | MEXC | BASED_USDT | BASED | USDT | 5 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| BASED | futures | MEXC | BASED_USDT | BASED | USDT | 10 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| BASED | futures | OKX | BASED-USDT-SWAP | BASED | USDT | 1 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| BASED | futures | OKX | BASED-USDT-SWAP | BASED | USDT | 2 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| BASED | futures | OKX | BASED-USDT-SWAP | BASED | USDT | 5 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| BASED | futures | OKX | BASED-USDT-SWAP | BASED | USDT | 10 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| BASED | futures | WhiteBIT | BASED_PERP | BASED | USDT | 1 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| BASED | futures | WhiteBIT | BASED_PERP | BASED | USDT | 2 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| BASED | futures | WhiteBIT | BASED_PERP | BASED | USDT | 5 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| BASED | futures | WhiteBIT | BASED_PERP | BASED | USDT | 10 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| BROK | futures | BingX | BROK-USDT | BROK | USDT | 1 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| BROK | futures | BingX | BROK-USDT | BROK | USDT | 2 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| BROK | futures | BingX | BROK-USDT | BROK | USDT | 5 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| BROK | futures | BingX | BROK-USDT | BROK | USDT | 10 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| BROK | futures | MEXC | BROK_USDT | BROK | USDT | 1 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| BROK | futures | MEXC | BROK_USDT | BROK | USDT | 2 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| BROK | futures | MEXC | BROK_USDT | BROK | USDT | 5 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| BROK | futures | MEXC | BROK_USDT | BROK | USDT | 10 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| CLO | futures | Aster | CLOUSDT | CLO | USDT | 1 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| CLO | futures | Aster | CLOUSDT | CLO | USDT | 2 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| CLO | futures | Aster | CLOUSDT | CLO | USDT | 5 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| CLO | futures | Aster | CLOUSDT | CLO | USDT | 10 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| CLO | futures | Binance | CLOUSDT | CLO | USDT | 1 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| CLO | futures | Binance | CLOUSDT | CLO | USDT | 2 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| CLO | futures | Binance | CLOUSDT | CLO | USDT | 5 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| CLO | futures | Binance | CLOUSDT | CLO | USDT | 10 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| CLO | futures | BingX | CLO-USDT | CLO | USDT | 1 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| CLO | futures | BingX | CLO-USDT | CLO | USDT | 2 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| CLO | futures | BingX | CLO-USDT | CLO | USDT | 5 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| CLO | futures | BingX | CLO-USDT | CLO | USDT | 10 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| CLO | futures | Bitunix | CLOUSDT | CLO | USDT | 1 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| CLO | futures | Bitunix | CLOUSDT | CLO | USDT | 2 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| CLO | futures | Bitunix | CLOUSDT | CLO | USDT | 5 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| CLO | futures | Bitunix | CLOUSDT | CLO | USDT | 10 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| CLO | futures | Bybit | CLOUSDT | CLO | USDT | 1 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| CLO | futures | Bybit | CLOUSDT | CLO | USDT | 2 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| CLO | futures | Bybit | CLOUSDT | CLO | USDT | 5 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| CLO | futures | Bybit | CLOUSDT | CLO | USDT | 10 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| CLO | futures | Gate | CLO_USDT | CLO | USDT | 1 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| CLO | futures | Gate | CLO_USDT | CLO | USDT | 2 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| CLO | futures | Gate | CLO_USDT | CLO | USDT | 5 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| CLO | futures | Gate | CLO_USDT | CLO | USDT | 10 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| CLO | futures | KuCoin | CLOUSDTM | CLO | USDT | 1 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| CLO | futures | KuCoin | CLOUSDTM | CLO | USDT | 2 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| CLO | futures | KuCoin | CLOUSDTM | CLO | USDT | 5 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| CLO | futures | KuCoin | CLOUSDTM | CLO | USDT | 10 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| CLO | futures | MEXC | CLO_USDT | CLO | USDT | 1 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| CLO | futures | MEXC | CLO_USDT | CLO | USDT | 2 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| CLO | futures | MEXC | CLO_USDT | CLO | USDT | 5 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| CLO | futures | MEXC | CLO_USDT | CLO | USDT | 10 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| EDEN (OPENEDEN) | futures | Aster | EDENUSDT | EDEN | USDT | 1 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| EDEN (OPENEDEN) | futures | Aster | EDENUSDT | EDEN | USDT | 2 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| EDEN (OPENEDEN) | futures | Aster | EDENUSDT | EDEN | USDT | 5 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| EDEN (OPENEDEN) | futures | Aster | EDENUSDT | EDEN | USDT | 10 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| EDEN (OPENEDEN) | futures | Binance | EDENUSDT | EDEN | USDT | 1 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| EDEN (OPENEDEN) | futures | Binance | EDENUSDT | EDEN | USDT | 2 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| EDEN (OPENEDEN) | futures | Binance | EDENUSDT | EDEN | USDT | 5 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| EDEN (OPENEDEN) | futures | Binance | EDENUSDT | EDEN | USDT | 10 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| EDEN (OPENEDEN) | futures | BingX | EDEN-USDT | OPENEDEN | USDT | 1 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| EDEN (OPENEDEN) | futures | BingX | EDEN-USDT | OPENEDEN | USDT | 2 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| EDEN (OPENEDEN) | futures | BingX | EDEN-USDT | OPENEDEN | USDT | 5 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| EDEN (OPENEDEN) | futures | BingX | EDEN-USDT | OPENEDEN | USDT | 10 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| EDEN (OPENEDEN) | futures | Bitunix | EDENUSDT | EDEN | USDT | 1 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| EDEN (OPENEDEN) | futures | Bitunix | EDENUSDT | EDEN | USDT | 2 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| EDEN (OPENEDEN) | futures | Bitunix | EDENUSDT | EDEN | USDT | 5 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| EDEN (OPENEDEN) | futures | Bitunix | EDENUSDT | EDEN | USDT | 10 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| EDEN (OPENEDEN) | futures | Bybit | EDENUSDT | EDEN | USDT | 1 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| EDEN (OPENEDEN) | futures | Bybit | EDENUSDT | EDEN | USDT | 2 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| EDEN (OPENEDEN) | futures | Bybit | EDENUSDT | EDEN | USDT | 5 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| EDEN (OPENEDEN) | futures | Bybit | EDENUSDT | EDEN | USDT | 10 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| EDEN (OPENEDEN) | futures | Gate | EDEN_USDT | EDEN | USDT | 1 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| EDEN (OPENEDEN) | futures | Gate | EDEN_USDT | EDEN | USDT | 2 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| EDEN (OPENEDEN) | futures | Gate | EDEN_USDT | EDEN | USDT | 5 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| EDEN (OPENEDEN) | futures | Gate | EDEN_USDT | EDEN | USDT | 10 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| EDEN (OPENEDEN) | futures | Hotcoin | EDENUSDT | EDEN | USDT | 1 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| EDEN (OPENEDEN) | futures | Hotcoin | EDENUSDT | EDEN | USDT | 2 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| EDEN (OPENEDEN) | futures | Hotcoin | EDENUSDT | EDEN | USDT | 5 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| EDEN (OPENEDEN) | futures | Hotcoin | EDENUSDT | EDEN | USDT | 10 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| EDEN (OPENEDEN) | futures | KuCoin | EDENUSDTM | EDEN | USDT | 1 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| EDEN (OPENEDEN) | futures | KuCoin | EDENUSDTM | EDEN | USDT | 2 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| EDEN (OPENEDEN) | futures | KuCoin | EDENUSDTM | EDEN | USDT | 5 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| EDEN (OPENEDEN) | futures | KuCoin | EDENUSDTM | EDEN | USDT | 10 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| EDEN (OPENEDEN) | futures | LBank | EDENUSDT | EDEN | USDT | 1 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| EDEN (OPENEDEN) | futures | LBank | EDENUSDT | EDEN | USDT | 2 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| EDEN (OPENEDEN) | futures | LBank | EDENUSDT | EDEN | USDT | 5 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| EDEN (OPENEDEN) | futures | LBank | EDENUSDT | EDEN | USDT | 10 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| EDEN (OPENEDEN) | futures | MEXC | EDEN_USDT | EDEN | USDT | 1 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| EDEN (OPENEDEN) | futures | MEXC | EDEN_USDT | EDEN | USDT | 2 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| EDEN (OPENEDEN) | futures | MEXC | EDEN_USDT | EDEN | USDT | 5 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| EDEN (OPENEDEN) | futures | MEXC | EDEN_USDT | EDEN | USDT | 10 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| EDEN (OPENEDEN) | futures | OKX | EDEN-USDT-SWAP | EDEN | USDT | 1 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| EDEN (OPENEDEN) | futures | OKX | EDEN-USDT-SWAP | EDEN | USDT | 2 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| EDEN (OPENEDEN) | futures | OKX | EDEN-USDT-SWAP | EDEN | USDT | 5 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| EDEN (OPENEDEN) | futures | OKX | EDEN-USDT-SWAP | EDEN | USDT | 10 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| EDEN (OPENEDEN) | futures | WhiteBIT | EDEN_PERP | EDEN | USDT | 1 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| EDEN (OPENEDEN) | futures | WhiteBIT | EDEN_PERP | EDEN | USDT | 2 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| EDEN (OPENEDEN) | futures | WhiteBIT | EDEN_PERP | EDEN | USDT | 5 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| EDEN (OPENEDEN) | futures | WhiteBIT | EDEN_PERP | EDEN | USDT | 10 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| FLOAT | futures | BingX | FLOAT-USDT | FLOAT | USDT | 1 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| FLOAT | futures | BingX | FLOAT-USDT | FLOAT | USDT | 2 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| FLOAT | futures | BingX | FLOAT-USDT | FLOAT | USDT | 5 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| FLOAT | futures | BingX | FLOAT-USDT | FLOAT | USDT | 10 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| FLOAT | futures | MEXC | FLOAT_USDT | FLOAT | USDT | 1 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| FLOAT | futures | MEXC | FLOAT_USDT | FLOAT | USDT | 2 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| FLOAT | futures | MEXC | FLOAT_USDT | FLOAT | USDT | 5 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| FLOAT | futures | MEXC | FLOAT_USDT | FLOAT | USDT | 10 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| FRAX | futures | Aster | FRAXUSDT | FRAX | USDT | 1 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| FRAX | futures | Aster | FRAXUSDT | FRAX | USDT | 2 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| FRAX | futures | Aster | FRAXUSDT | FRAX | USDT | 5 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| FRAX | futures | Aster | FRAXUSDT | FRAX | USDT | 10 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| FRAX | futures | Binance | FRAXUSDT | FRAX | USDT | 1 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| FRAX | futures | Binance | FRAXUSDT | FRAX | USDT | 2 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| FRAX | futures | Binance | FRAXUSDT | FRAX | USDT | 5 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| FRAX | futures | Binance | FRAXUSDT | FRAX | USDT | 10 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| FRAX | futures | BingX | FRAX-USDT | FRAX | USDT | 1 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| FRAX | futures | BingX | FRAX-USDT | FRAX | USDT | 2 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| FRAX | futures | BingX | FRAX-USDT | FRAX | USDT | 5 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| FRAX | futures | BingX | FRAX-USDT | FRAX | USDT | 10 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| FRAX | futures | Bitget | FRAXUSDT_UMCBL | FRAX | USDT | 1 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| FRAX | futures | Bitget | FRAXUSDT_UMCBL | FRAX | USDT | 2 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| FRAX | futures | Bitget | FRAXUSDT_UMCBL | FRAX | USDT | 5 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| FRAX | futures | Bitget | FRAXUSDT_UMCBL | FRAX | USDT | 10 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| FRAX | futures | Bitunix | FRAXUSDT | FRAX | USDT | 1 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| FRAX | futures | Bitunix | FRAXUSDT | FRAX | USDT | 2 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| FRAX | futures | Bitunix | FRAXUSDT | FRAX | USDT | 5 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| FRAX | futures | Bitunix | FRAXUSDT | FRAX | USDT | 10 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| FRAX | futures | Crypto.com | FRAXUSD-PERP | FRAX | USD | 1 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| FRAX | futures | Crypto.com | FRAXUSD-PERP | FRAX | USD | 2 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| FRAX | futures | Crypto.com | FRAXUSD-PERP | FRAX | USD | 5 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| FRAX | futures | Crypto.com | FRAXUSD-PERP | FRAX | USD | 10 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| FRAX | futures | Gate | FRAX_USDT | FRAX | USDT | 1 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| FRAX | futures | Gate | FRAX_USDT | FRAX | USDT | 2 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| FRAX | futures | Gate | FRAX_USDT | FRAX | USDT | 5 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| FRAX | futures | Gate | FRAX_USDT | FRAX | USDT | 10 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| FRAX | futures | Hotcoin | FRAXUSDT | FRAX | USDT | 1 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| FRAX | futures | Hotcoin | FRAXUSDT | FRAX | USDT | 2 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| FRAX | futures | Hotcoin | FRAXUSDT | FRAX | USDT | 5 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| FRAX | futures | Hotcoin | FRAXUSDT | FRAX | USDT | 10 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| FRAX | futures | KuCoin | FRAXUSDTM | FRAX | USDT | 1 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| FRAX | futures | KuCoin | FRAXUSDTM | FRAX | USDT | 2 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| FRAX | futures | KuCoin | FRAXUSDTM | FRAX | USDT | 5 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| FRAX | futures | KuCoin | FRAXUSDTM | FRAX | USDT | 10 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| FRAX | futures | LBank | FRAXUSDT | FRAX | USDT | 1 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| FRAX | futures | LBank | FRAXUSDT | FRAX | USDT | 2 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| FRAX | futures | LBank | FRAXUSDT | FRAX | USDT | 5 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| FRAX | futures | LBank | FRAXUSDT | FRAX | USDT | 10 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| FRAX | futures | MEXC | FRAX_USDT | FRAX | USDT | 1 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| FRAX | futures | MEXC | FRAX_USDT | FRAX | USDT | 2 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| FRAX | futures | MEXC | FRAX_USDT | FRAX | USDT | 5 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| FRAX | futures | MEXC | FRAX_USDT | FRAX | USDT | 10 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| GATO | futures | BingX | GATO-USDT | GATO | USDT | 1 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| GATO | futures | BingX | GATO-USDT | GATO | USDT | 2 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| GATO | futures | BingX | GATO-USDT | GATO | USDT | 5 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| GATO | futures | BingX | GATO-USDT | GATO | USDT | 10 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| ICE (ICEBERG) | futures | BingX | ICE-USDT | ICEBERG | USDT | 1 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| ICE (ICEBERG) | futures | BingX | ICE-USDT | ICEBERG | USDT | 2 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| ICE (ICEBERG) | futures | BingX | ICE-USDT | ICEBERG | USDT | 5 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| ICE (ICEBERG) | futures | BingX | ICE-USDT | ICEBERG | USDT | 10 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| MONTRA | futures | BingX | MONTRA-USDT | MONTRA | USDT | 1 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| MONTRA | futures | BingX | MONTRA-USDT | MONTRA | USDT | 2 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| MONTRA | futures | BingX | MONTRA-USDT | MONTRA | USDT | 5 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| MONTRA | futures | BingX | MONTRA-USDT | MONTRA | USDT | 10 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| MONTRA | futures | LBank | MONTRAUSDT | MONTRA | USDT | 1 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| MONTRA | futures | LBank | MONTRAUSDT | MONTRA | USDT | 2 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| MONTRA | futures | LBank | MONTRAUSDT | MONTRA | USDT | 5 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| MONTRA | futures | LBank | MONTRAUSDT | MONTRA | USDT | 10 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| MONTRA | futures | MEXC | MONTRA_USDT | MONTRA | USDT | 1 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| MONTRA | futures | MEXC | MONTRA_USDT | MONTRA | USDT | 2 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| MONTRA | futures | MEXC | MONTRA_USDT | MONTRA | USDT | 5 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| MONTRA | futures | MEXC | MONTRA_USDT | MONTRA | USDT | 10 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| NAIWA (奶蛙) | futures | BingX | 奶蛙-USDT | NAIWA | USDT | 1 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| NAIWA (奶蛙) | futures | BingX | 奶蛙-USDT | NAIWA | USDT | 2 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| NAIWA (奶蛙) | futures | BingX | 奶蛙-USDT | NAIWA | USDT | 5 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| NAIWA (奶蛙) | futures | BingX | 奶蛙-USDT | NAIWA | USDT | 10 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| NAIWA (奶蛙) | futures | MEXC | NAIWA_USDT | NAIWA | USDT | 1 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| NAIWA (奶蛙) | futures | MEXC | NAIWA_USDT | NAIWA | USDT | 2 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| NAIWA (奶蛙) | futures | MEXC | NAIWA_USDT | NAIWA | USDT | 5 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| NAIWA (奶蛙) | futures | MEXC | NAIWA_USDT | NAIWA | USDT | 10 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| NOT | futures | Aster | NOTUSDT | NOT | USDT | 1 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| NOT | futures | Aster | NOTUSDT | NOT | USDT | 2 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| NOT | futures | Aster | NOTUSDT | NOT | USDT | 5 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| NOT | futures | Aster | NOTUSDT | NOT | USDT | 10 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| NOT | futures | Binance | NOTUSDT | NOT | USDT | 1 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| NOT | futures | Binance | NOTUSDT | NOT | USDT | 2 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| NOT | futures | Binance | NOTUSDT | NOT | USDT | 5 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| NOT | futures | Binance | NOTUSDT | NOT | USDT | 10 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| NOT | futures | BingX | NOT-USDC | NOT | USDC | 1 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| NOT | futures | BingX | NOT-USDC | NOT | USDC | 2 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| NOT | futures | BingX | NOT-USDC | NOT | USDC | 5 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| NOT | futures | BingX | NOT-USDC | NOT | USDC | 10 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| NOT | futures | BingX | NOT-USDT | NOT | USDT | 1 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| NOT | futures | BingX | NOT-USDT | NOT | USDT | 2 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| NOT | futures | BingX | NOT-USDT | NOT | USDT | 5 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| NOT | futures | BingX | NOT-USDT | NOT | USDT | 10 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| NOT | futures | Bitget | NOTUSDT_UMCBL | NOT | USDT | 1 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| NOT | futures | Bitget | NOTUSDT_UMCBL | NOT | USDT | 2 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| NOT | futures | Bitget | NOTUSDT_UMCBL | NOT | USDT | 5 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| NOT | futures | Bitget | NOTUSDT_UMCBL | NOT | USDT | 10 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| NOT | futures | Bitunix | NOTUSDT | NOT | USDT | 1 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| NOT | futures | Bitunix | NOTUSDT | NOT | USDT | 2 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| NOT | futures | Bitunix | NOTUSDT | NOT | USDT | 5 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| NOT | futures | Bitunix | NOTUSDT | NOT | USDT | 10 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| NOT | futures | Bybit | NOTPERP | NOT | USDC | 1 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| NOT | futures | Bybit | NOTPERP | NOT | USDC | 2 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 1 |
| NOT | futures | Bybit | NOTPERP | NOT | USDC | 5 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| NOT | futures | Bybit | NOTPERP | NOT | USDC | 10 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| NOT | futures | Bybit | NOTUSDT | NOT | USDT | 1 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| NOT | futures | Bybit | NOTUSDT | NOT | USDT | 2 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| NOT | futures | Bybit | NOTUSDT | NOT | USDT | 5 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| NOT | futures | Bybit | NOTUSDT | NOT | USDT | 10 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| NOT | futures | Crypto.com | NOTUSD-PERP | NOT | USD | 1 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| NOT | futures | Crypto.com | NOTUSD-PERP | NOT | USD | 2 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| NOT | futures | Crypto.com | NOTUSD-PERP | NOT | USD | 5 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| NOT | futures | Crypto.com | NOTUSD-PERP | NOT | USD | 10 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| NOT | futures | Gate | NOT_USDT | NOT | USDT | 1 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| NOT | futures | Gate | NOT_USDT | NOT | USDT | 2 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 1 |
| NOT | futures | Gate | NOT_USDT | NOT | USDT | 5 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| NOT | futures | Gate | NOT_USDT | NOT | USDT | 10 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| NOT | futures | Hotcoin | NOTUSDT | NOT | USDT | 1 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| NOT | futures | Hotcoin | NOTUSDT | NOT | USDT | 2 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| NOT | futures | Hotcoin | NOTUSDT | NOT | USDT | 5 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| NOT | futures | Hotcoin | NOTUSDT | NOT | USDT | 10 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| NOT | futures | Hyperliquid | NOT-USD | NOT | USD | 1 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| NOT | futures | Hyperliquid | NOT-USD | NOT | USD | 2 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| NOT | futures | Hyperliquid | NOT-USD | NOT | USD | 5 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| NOT | futures | Hyperliquid | NOT-USD | NOT | USD | 10 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| NOT | futures | Kraken | PF_NOTUSD | NOT | USDT | 1 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| NOT | futures | Kraken | PF_NOTUSD | NOT | USDT | 2 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| NOT | futures | Kraken | PF_NOTUSD | NOT | USDT | 5 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| NOT | futures | Kraken | PF_NOTUSD | NOT | USDT | 10 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| NOT | futures | KuCoin | NOTUSDTM | NOT | USDT | 1 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| NOT | futures | KuCoin | NOTUSDTM | NOT | USDT | 2 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| NOT | futures | KuCoin | NOTUSDTM | NOT | USDT | 5 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| NOT | futures | KuCoin | NOTUSDTM | NOT | USDT | 10 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| NOT | futures | LBank | NOTUSDT | NOT | USDT | 1 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| NOT | futures | LBank | NOTUSDT | NOT | USDT | 2 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| NOT | futures | LBank | NOTUSDT | NOT | USDT | 5 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| NOT | futures | LBank | NOTUSDT | NOT | USDT | 10 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| NOT | futures | MEXC | NOT_USDT | NOT | USDT | 1 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| NOT | futures | MEXC | NOT_USDT | NOT | USDT | 2 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| NOT | futures | MEXC | NOT_USDT | NOT | USDT | 5 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| NOT | futures | MEXC | NOT_USDT | NOT | USDT | 10 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| NOT | futures | OKX | NOT-USDT-SWAP | NOT | USDT | 1 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| NOT | futures | OKX | NOT-USDT-SWAP | NOT | USDT | 2 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| NOT | futures | OKX | NOT-USDT-SWAP | NOT | USDT | 5 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| NOT | futures | OKX | NOT-USDT-SWAP | NOT | USDT | 10 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| NOT | futures | WhiteBIT | NOT_PERP | NOT | USDT | 1 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| NOT | futures | WhiteBIT | NOT_PERP | NOT | USDT | 2 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| NOT | futures | WhiteBIT | NOT_PERP | NOT | USDT | 5 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| NOT | futures | WhiteBIT | NOT_PERP | NOT | USDT | 10 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| POWER | futures | Aster | POWERUSDT | POWER | USDT | 1 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| POWER | futures | Aster | POWERUSDT | POWER | USDT | 2 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| POWER | futures | Aster | POWERUSDT | POWER | USDT | 5 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| POWER | futures | Aster | POWERUSDT | POWER | USDT | 10 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| POWER | futures | Binance | POWERUSDT | POWER | USDT | 1 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| POWER | futures | Binance | POWERUSDT | POWER | USDT | 2 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| POWER | futures | Binance | POWERUSDT | POWER | USDT | 5 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| POWER | futures | Binance | POWERUSDT | POWER | USDT | 10 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| POWER | futures | BingX | POWER-USDT | POWER | USDT | 1 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| POWER | futures | BingX | POWER-USDT | POWER | USDT | 2 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| POWER | futures | BingX | POWER-USDT | POWER | USDT | 5 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| POWER | futures | BingX | POWER-USDT | POWER | USDT | 10 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| POWER | futures | Bitget | POWERUSDT_UMCBL | POWER | USDT | 1 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| POWER | futures | Bitget | POWERUSDT_UMCBL | POWER | USDT | 2 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| POWER | futures | Bitget | POWERUSDT_UMCBL | POWER | USDT | 5 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| POWER | futures | Bitget | POWERUSDT_UMCBL | POWER | USDT | 10 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| POWER | futures | Bitunix | POWERUSDT | POWER | USDT | 1 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| POWER | futures | Bitunix | POWERUSDT | POWER | USDT | 2 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| POWER | futures | Bitunix | POWERUSDT | POWER | USDT | 5 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| POWER | futures | Bitunix | POWERUSDT | POWER | USDT | 10 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| POWER | futures | Bybit | POWERUSDT | POWER | USDT | 1 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| POWER | futures | Bybit | POWERUSDT | POWER | USDT | 2 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| POWER | futures | Bybit | POWERUSDT | POWER | USDT | 5 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| POWER | futures | Bybit | POWERUSDT | POWER | USDT | 10 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| POWER | futures | Gate | POWER_USDT | POWER | USDT | 1 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| POWER | futures | Gate | POWER_USDT | POWER | USDT | 2 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| POWER | futures | Gate | POWER_USDT | POWER | USDT | 5 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| POWER | futures | Gate | POWER_USDT | POWER | USDT | 10 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| POWER | futures | Hotcoin | POWERUSDT | POWER | USDT | 1 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| POWER | futures | Hotcoin | POWERUSDT | POWER | USDT | 2 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| POWER | futures | Hotcoin | POWERUSDT | POWER | USDT | 5 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| POWER | futures | Hotcoin | POWERUSDT | POWER | USDT | 10 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| POWER | futures | KuCoin | POWERUSDTM | POWER | USDT | 1 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| POWER | futures | KuCoin | POWERUSDTM | POWER | USDT | 2 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| POWER | futures | KuCoin | POWERUSDTM | POWER | USDT | 5 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| POWER | futures | KuCoin | POWERUSDTM | POWER | USDT | 10 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| POWER | futures | LBank | POWERUSDT | POWER | USDT | 1 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| POWER | futures | LBank | POWERUSDT | POWER | USDT | 2 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| POWER | futures | LBank | POWERUSDT | POWER | USDT | 5 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| POWER | futures | LBank | POWERUSDT | POWER | USDT | 10 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| POWER | futures | MEXC | POWER_USDT | POWER | USDT | 1 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| POWER | futures | MEXC | POWER_USDT | POWER | USDT | 2 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| POWER | futures | MEXC | POWER_USDT | POWER | USDT | 5 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| POWER | futures | MEXC | POWER_USDT | POWER | USDT | 10 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| SENT | futures | Aster | SENTUSDT | SENT | USDT | 1 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| SENT | futures | Aster | SENTUSDT | SENT | USDT | 2 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| SENT | futures | Aster | SENTUSDT | SENT | USDT | 5 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| SENT | futures | Aster | SENTUSDT | SENT | USDT | 10 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| SENT | futures | Binance | SENTUSDT | SENT | USDT | 1 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| SENT | futures | Binance | SENTUSDT | SENT | USDT | 2 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| SENT | futures | Binance | SENTUSDT | SENT | USDT | 5 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| SENT | futures | Binance | SENTUSDT | SENT | USDT | 10 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| SENT | futures | BingX | SENT-USDT | SENT | USDT | 1 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| SENT | futures | BingX | SENT-USDT | SENT | USDT | 2 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| SENT | futures | BingX | SENT-USDT | SENT | USDT | 5 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| SENT | futures | BingX | SENT-USDT | SENT | USDT | 10 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| SENT | futures | Bitget | SENTUSDT_UMCBL | SENT | USDT | 1 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| SENT | futures | Bitget | SENTUSDT_UMCBL | SENT | USDT | 2 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| SENT | futures | Bitget | SENTUSDT_UMCBL | SENT | USDT | 5 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| SENT | futures | Bitget | SENTUSDT_UMCBL | SENT | USDT | 10 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| SENT | futures | Bitunix | SENTUSDT | SENT | USDT | 1 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| SENT | futures | Bitunix | SENTUSDT | SENT | USDT | 2 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| SENT | futures | Bitunix | SENTUSDT | SENT | USDT | 5 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| SENT | futures | Bitunix | SENTUSDT | SENT | USDT | 10 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| SENT | futures | Bybit | SENTUSDT | SENT | USDT | 1 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| SENT | futures | Bybit | SENTUSDT | SENT | USDT | 2 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| SENT | futures | Bybit | SENTUSDT | SENT | USDT | 5 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| SENT | futures | Bybit | SENTUSDT | SENT | USDT | 10 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| SENT | futures | Crypto.com | SENTUSD-PERP | SENT | USD | 1 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| SENT | futures | Crypto.com | SENTUSD-PERP | SENT | USD | 2 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| SENT | futures | Crypto.com | SENTUSD-PERP | SENT | USD | 5 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| SENT | futures | Crypto.com | SENTUSD-PERP | SENT | USD | 10 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| SENT | futures | Gate | SENT_USDT | SENT | USDT | 1 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| SENT | futures | Gate | SENT_USDT | SENT | USDT | 2 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| SENT | futures | Gate | SENT_USDT | SENT | USDT | 5 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| SENT | futures | Gate | SENT_USDT | SENT | USDT | 10 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| SENT | futures | Hotcoin | SENTUSDT | SENT | USDT | 1 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| SENT | futures | Hotcoin | SENTUSDT | SENT | USDT | 2 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| SENT | futures | Hotcoin | SENTUSDT | SENT | USDT | 5 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| SENT | futures | Hotcoin | SENTUSDT | SENT | USDT | 10 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| SENT | futures | KuCoin | SENTUSDTM | SENT | USDT | 1 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| SENT | futures | KuCoin | SENTUSDTM | SENT | USDT | 2 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| SENT | futures | KuCoin | SENTUSDTM | SENT | USDT | 5 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| SENT | futures | KuCoin | SENTUSDTM | SENT | USDT | 10 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| SENT | futures | LBank | SENTUSDT | SENT | USDT | 1 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| SENT | futures | LBank | SENTUSDT | SENT | USDT | 2 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| SENT | futures | LBank | SENTUSDT | SENT | USDT | 5 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| SENT | futures | LBank | SENTUSDT | SENT | USDT | 10 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| SENT | futures | MEXC | SENT_USDT | SENT | USDT | 1 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| SENT | futures | MEXC | SENT_USDT | SENT | USDT | 2 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| SENT | futures | MEXC | SENT_USDT | SENT | USDT | 5 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| SENT | futures | MEXC | SENT_USDT | SENT | USDT | 10 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| SENT | futures | OKX | SENT-USDT-SWAP | SENT | USDT | 1 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| SENT | futures | OKX | SENT-USDT-SWAP | SENT | USDT | 2 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| SENT | futures | OKX | SENT-USDT-SWAP | SENT | USDT | 5 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| SENT | futures | OKX | SENT-USDT-SWAP | SENT | USDT | 10 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| SENT | futures | WhiteBIT | SENT_PERP | SENT | USDT | 1 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| SENT | futures | WhiteBIT | SENT_PERP | SENT | USDT | 2 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| SENT | futures | WhiteBIT | SENT_PERP | SENT | USDT | 5 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| SENT | futures | WhiteBIT | SENT_PERP | SENT | USDT | 10 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| VRAX | futures | BingX | VRAX-USDT | VRAX | USDT | 1 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| VRAX | futures | BingX | VRAX-USDT | VRAX | USDT | 2 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| VRAX | futures | BingX | VRAX-USDT | VRAX | USDT | 5 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| VRAX | futures | BingX | VRAX-USDT | VRAX | USDT | 10 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| AEON | spot | Binance Alpha | AEON_USDC | AEON | USDC | 1 | 5m | 0 | — | — | 1 | 0 |
| AEON | spot | Binance Alpha | AEON_USDC | AEON | USDC | 2 | 5m | 0 | — | — | 1 | 0 |
| AEON | spot | Binance Alpha | AEON_USDC | AEON | USDC | 5 | 5m | 0 | — | — | 1 | 0 |
| AEON | spot | Binance Alpha | AEON_USDC | AEON | USDC | 10 | 5m | 0 | — | — | 1 | 0 |
| AEON | spot | Binance Alpha | AEON_USDT | AEON | USDT | 1 | 5m | 0 | — | — | 1 | 0 |
| AEON | spot | Binance Alpha | AEON_USDT | AEON | USDT | 2 | 5m | 0 | — | — | 1 | 0 |
| AEON | spot | Binance Alpha | AEON_USDT | AEON | USDT | 5 | 5m | 0 | — | — | 1 | 0 |
| AEON | spot | Binance Alpha | AEON_USDT | AEON | USDT | 10 | 5m | 0 | — | — | 1 | 0 |
| AEON | spot | Bitget | AEONUSDT | AEON | USDT | 1 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| AEON | spot | Bitget | AEONUSDT | AEON | USDT | 2 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| AEON | spot | Bitget | AEONUSDT | AEON | USDT | 5 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| AEON | spot | Bitget | AEONUSDT | AEON | USDT | 10 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| AEON | spot | Gate | AEON_USDT | AEON | USDT | 1 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| AEON | spot | Gate | AEON_USDT | AEON | USDT | 2 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| AEON | spot | Gate | AEON_USDT | AEON | USDT | 5 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| AEON | spot | Gate | AEON_USDT | AEON | USDT | 10 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| AEON | spot | OKX | AEON-USDT | AEON | USDT | 1 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| AEON | spot | OKX | AEON-USDT | AEON | USDT | 2 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| AEON | spot | OKX | AEON-USDT | AEON | USDT | 5 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| AEON | spot | OKX | AEON-USDT | AEON | USDT | 10 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| AEON | spot | Upbit | AEON-USDT | AEON | USDT | 1 | 5m | 0 | — | — | 1 | 0 |
| AEON | spot | Upbit | AEON-USDT | AEON | USDT | 2 | 5m | 0 | — | — | 1 | 0 |
| AEON | spot | Upbit | AEON-USDT | AEON | USDT | 5 | 5m | 0 | — | — | 1 | 0 |
| AEON | spot | Upbit | AEON-USDT | AEON | USDT | 10 | 5m | 0 | — | — | 1 | 0 |
| ARK | spot | Binance | ARKUSDT | ARK | USDT | 1 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| ARK | spot | Binance | ARKUSDT | ARK | USDT | 2 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| ARK | spot | Binance | ARKUSDT | ARK | USDT | 5 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| ARK | spot | Binance | ARKUSDT | ARK | USDT | 10 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| ARK | spot | Crypto.com | ARK_USD | ARK | USD | 1 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| ARK | spot | Crypto.com | ARK_USD | ARK | USD | 2 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| ARK | spot | Crypto.com | ARK_USD | ARK | USD | 5 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| ARK | spot | Crypto.com | ARK_USD | ARK | USD | 10 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| ARK | spot | Gate | ARK_USDT | ARK | USDT | 1 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| ARK | spot | Gate | ARK_USDT | ARK | USDT | 2 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| ARK | spot | Gate | ARK_USDT | ARK | USDT | 5 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| ARK | spot | Gate | ARK_USDT | ARK | USDT | 10 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| ARK | spot | Upbit | ARK-KRW | ARK | KRW | 1 | 5m | 0 | — | — | 1 | 0 |
| ARK | spot | Upbit | ARK-KRW | ARK | KRW | 2 | 5m | 0 | — | — | 1 | 0 |
| ARK | spot | Upbit | ARK-KRW | ARK | KRW | 5 | 5m | 0 | — | — | 1 | 0 |
| ARK | spot | Upbit | ARK-KRW | ARK | KRW | 10 | 5m | 0 | — | — | 1 | 0 |
| B2 | spot | Binance Alpha | B2_USDC | B2 | USDC | 1 | 5m | 0 | — | — | 1 | 0 |
| B2 | spot | Binance Alpha | B2_USDC | B2 | USDC | 2 | 5m | 0 | — | — | 1 | 0 |
| B2 | spot | Binance Alpha | B2_USDC | B2 | USDC | 5 | 5m | 0 | — | — | 1 | 0 |
| B2 | spot | Binance Alpha | B2_USDC | B2 | USDC | 10 | 5m | 0 | — | — | 1 | 0 |
| B2 | spot | Binance Alpha | B2_USDT | B2 | USDT | 1 | 5m | 0 | — | — | 1 | 0 |
| B2 | spot | Binance Alpha | B2_USDT | B2 | USDT | 2 | 5m | 0 | — | — | 1 | 0 |
| B2 | spot | Binance Alpha | B2_USDT | B2 | USDT | 5 | 5m | 0 | — | — | 1 | 0 |
| B2 | spot | Binance Alpha | B2_USDT | B2 | USDT | 10 | 5m | 0 | — | — | 1 | 0 |
| B2 | spot | Bitget | B2USDT | B2 | USDT | 1 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| B2 | spot | Bitget | B2USDT | B2 | USDT | 2 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| B2 | spot | Bitget | B2USDT | B2 | USDT | 5 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| B2 | spot | Bitget | B2USDT | B2 | USDT | 10 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| B2 | spot | Gate | B2_USDT | B2 | USDT | 1 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| B2 | spot | Gate | B2_USDT | B2 | USDT | 2 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| B2 | spot | Gate | B2_USDT | B2 | USDT | 5 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| B2 | spot | Gate | B2_USDT | B2 | USDT | 10 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| B2 | spot | Kraken | B2/USD | B2 | USD | 1 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| B2 | spot | Kraken | B2/USD | B2 | USD | 2 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| B2 | spot | Kraken | B2/USD | B2 | USD | 5 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| B2 | spot | Kraken | B2/USD | B2 | USD | 10 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| BASED | spot | Binance Alpha | BASED_USDC | BASED | USDC | 1 | 5m | 0 | — | — | 1 | 0 |
| BASED | spot | Binance Alpha | BASED_USDC | BASED | USDC | 2 | 5m | 0 | — | — | 1 | 0 |
| BASED | spot | Binance Alpha | BASED_USDC | BASED | USDC | 5 | 5m | 0 | — | — | 1 | 0 |
| BASED | spot | Binance Alpha | BASED_USDC | BASED | USDC | 10 | 5m | 0 | — | — | 1 | 0 |
| BASED | spot | Binance Alpha | BASED_USDT | BASED | USDT | 1 | 5m | 0 | — | — | 1 | 0 |
| BASED | spot | Binance Alpha | BASED_USDT | BASED | USDT | 2 | 5m | 0 | — | — | 1 | 0 |
| BASED | spot | Binance Alpha | BASED_USDT | BASED | USDT | 5 | 5m | 0 | — | — | 1 | 0 |
| BASED | spot | Binance Alpha | BASED_USDT | BASED | USDT | 10 | 5m | 0 | — | — | 1 | 0 |
| BASED | spot | Bybit | BASEDUSDT | BASED | USDT | 1 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| BASED | spot | Bybit | BASEDUSDT | BASED | USDT | 2 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| BASED | spot | Bybit | BASEDUSDT | BASED | USDT | 5 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| BASED | spot | Bybit | BASEDUSDT | BASED | USDT | 10 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| BASED | spot | Crypto.com | BASED_USD | BASED | USD | 1 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| BASED | spot | Crypto.com | BASED_USD | BASED | USD | 2 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| BASED | spot | Crypto.com | BASED_USD | BASED | USD | 5 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| BASED | spot | Crypto.com | BASED_USD | BASED | USD | 10 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| BASED | spot | Kraken | BASED/USD | BASED | USD | 1 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| BASED | spot | Kraken | BASED/USD | BASED | USD | 2 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| BASED | spot | Kraken | BASED/USD | BASED | USD | 5 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| BASED | spot | Kraken | BASED/USD | BASED | USD | 10 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| BASED | spot | OKX | BASED-USDT | BASED | USDT | 1 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| BASED | spot | OKX | BASED-USDT | BASED | USDT | 2 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| BASED | spot | OKX | BASED-USDT | BASED | USDT | 5 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| BASED | spot | OKX | BASED-USDT | BASED | USDT | 10 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| CLO | spot | Binance Alpha | CLO_USDC | CLO | USDC | 1 | 5m | 0 | — | — | 1 | 0 |
| CLO | spot | Binance Alpha | CLO_USDC | CLO | USDC | 2 | 5m | 0 | — | — | 1 | 0 |
| CLO | spot | Binance Alpha | CLO_USDC | CLO | USDC | 5 | 5m | 0 | — | — | 1 | 0 |
| CLO | spot | Binance Alpha | CLO_USDC | CLO | USDC | 10 | 5m | 0 | — | — | 1 | 0 |
| CLO | spot | Binance Alpha | CLO_USDT | CLO | USDT | 1 | 5m | 0 | — | — | 1 | 0 |
| CLO | spot | Binance Alpha | CLO_USDT | CLO | USDT | 2 | 5m | 0 | — | — | 1 | 0 |
| CLO | spot | Binance Alpha | CLO_USDT | CLO | USDT | 5 | 5m | 0 | — | — | 1 | 0 |
| CLO | spot | Binance Alpha | CLO_USDT | CLO | USDT | 10 | 5m | 0 | — | — | 1 | 0 |
| EDEN (OPENEDEN) | spot | Binance | EDENUSDT | EDEN | USDT | 1 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| EDEN (OPENEDEN) | spot | Binance | EDENUSDT | EDEN | USDT | 2 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| EDEN (OPENEDEN) | spot | Binance | EDENUSDT | EDEN | USDT | 5 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| EDEN (OPENEDEN) | spot | Binance | EDENUSDT | EDEN | USDT | 10 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| EDEN (OPENEDEN) | spot | Bitget | EDENUSDT | EDEN | USDT | 1 | 5m | 2602 | 2026-12-08 04:25:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| EDEN (OPENEDEN) | spot | Bitget | EDENUSDT | EDEN | USDT | 2 | 5m | 2602 | 2026-12-08 04:25:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| EDEN (OPENEDEN) | spot | Bitget | EDENUSDT | EDEN | USDT | 5 | 5m | 2602 | 2026-12-08 04:25:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| EDEN (OPENEDEN) | spot | Bitget | EDENUSDT | EDEN | USDT | 10 | 5m | 2602 | 2026-12-08 04:25:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| EDEN (OPENEDEN) | spot | Gate | EDEN_USDT | EDEN | USDT | 1 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| EDEN (OPENEDEN) | spot | Gate | EDEN_USDT | EDEN | USDT | 2 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| EDEN (OPENEDEN) | spot | Gate | EDEN_USDT | EDEN | USDT | 5 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| EDEN (OPENEDEN) | spot | Gate | EDEN_USDT | EDEN | USDT | 10 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| EDEN (OPENEDEN) | spot | Upbit | EDEN-USDT | EDEN | USDT | 1 | 5m | 0 | — | — | 1 | 0 |
| EDEN (OPENEDEN) | spot | Upbit | EDEN-USDT | EDEN | USDT | 2 | 5m | 0 | — | — | 1 | 0 |
| EDEN (OPENEDEN) | spot | Upbit | EDEN-USDT | EDEN | USDT | 5 | 5m | 0 | — | — | 1 | 0 |
| EDEN (OPENEDEN) | spot | Upbit | EDEN-USDT | EDEN | USDT | 10 | 5m | 0 | — | — | 1 | 0 |
| FRAX | spot | Binance | FRAXUSDT | FRAX | USDT | 1 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| FRAX | spot | Binance | FRAXUSDT | FRAX | USDT | 2 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| FRAX | spot | Binance | FRAXUSDT | FRAX | USDT | 5 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| FRAX | spot | Binance | FRAXUSDT | FRAX | USDT | 10 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| FRAX | spot | Bybit | FRAXUSDT | FRAX | USDT | 1 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| FRAX | spot | Bybit | FRAXUSDT | FRAX | USDT | 2 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| FRAX | spot | Bybit | FRAXUSDT | FRAX | USDT | 5 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| FRAX | spot | Bybit | FRAXUSDT | FRAX | USDT | 10 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| FRAX | spot | Crypto.com | FRAX_USD | FRAX | USD | 1 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| FRAX | spot | Crypto.com | FRAX_USD | FRAX | USD | 2 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| FRAX | spot | Crypto.com | FRAX_USD | FRAX | USD | 5 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| FRAX | spot | Crypto.com | FRAX_USD | FRAX | USD | 10 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| FRAX | spot | Gate | FRAX_USDT | FRAX | USDT | 1 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| FRAX | spot | Gate | FRAX_USDT | FRAX | USDT | 2 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| FRAX | spot | Gate | FRAX_USDT | FRAX | USDT | 5 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| FRAX | spot | Gate | FRAX_USDT | FRAX | USDT | 10 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| NOT | spot | Binance | NOTUSDT | NOT | USDT | 1 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| NOT | spot | Binance | NOTUSDT | NOT | USDT | 2 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| NOT | spot | Binance | NOTUSDT | NOT | USDT | 5 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| NOT | spot | Binance | NOTUSDT | NOT | USDT | 10 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| NOT | spot | Bitget | NOTUSDT | NOT | USDT | 1 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| NOT | spot | Bitget | NOTUSDT | NOT | USDT | 2 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| NOT | spot | Bitget | NOTUSDT | NOT | USDT | 5 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| NOT | spot | Bitget | NOTUSDT | NOT | USDT | 10 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| NOT | spot | Bybit | NOTUSDT | NOT | USDT | 1 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| NOT | spot | Bybit | NOTUSDT | NOT | USDT | 2 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| NOT | spot | Bybit | NOTUSDT | NOT | USDT | 5 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| NOT | spot | Bybit | NOTUSDT | NOT | USDT | 10 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| NOT | spot | Crypto.com | NOT_USD | NOT | USD | 1 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| NOT | spot | Crypto.com | NOT_USD | NOT | USD | 2 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| NOT | spot | Crypto.com | NOT_USD | NOT | USD | 5 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| NOT | spot | Crypto.com | NOT_USD | NOT | USD | 10 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| NOT | spot | Crypto.com | NOT_USDT | NOT | USDT | 1 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| NOT | spot | Crypto.com | NOT_USDT | NOT | USDT | 2 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| NOT | spot | Crypto.com | NOT_USDT | NOT | USDT | 5 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| NOT | spot | Crypto.com | NOT_USDT | NOT | USDT | 10 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| NOT | spot | Gate | NOT_USDT | NOT | USDT | 1 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| NOT | spot | Gate | NOT_USDT | NOT | USDT | 2 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| NOT | spot | Gate | NOT_USDT | NOT | USDT | 5 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| NOT | spot | Gate | NOT_USDT | NOT | USDT | 10 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| NOT | spot | Kraken | NOT/USD | NOT | USD | 1 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| NOT | spot | Kraken | NOT/USD | NOT | USD | 2 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| NOT | spot | Kraken | NOT/USD | NOT | USD | 5 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| NOT | spot | Kraken | NOT/USD | NOT | USD | 10 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| NOT | spot | OKX | NOT-USDT | NOT | USDT | 1 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| NOT | spot | OKX | NOT-USDT | NOT | USDT | 2 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| NOT | spot | OKX | NOT-USDT | NOT | USDT | 5 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| NOT | spot | OKX | NOT-USDT | NOT | USDT | 10 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| NOT | spot | Upbit | NOT-KRW | NOT | KRW | 1 | 5m | 0 | — | — | 1 | 0 |
| NOT | spot | Upbit | NOT-KRW | NOT | KRW | 2 | 5m | 0 | — | — | 1 | 0 |
| NOT | spot | Upbit | NOT-KRW | NOT | KRW | 5 | 5m | 0 | — | — | 1 | 0 |
| NOT | spot | Upbit | NOT-KRW | NOT | KRW | 10 | 5m | 0 | — | — | 1 | 0 |
| NOT | spot | Upbit | NOT-USDT | NOT | USDT | 1 | 5m | 0 | — | — | 1 | 0 |
| NOT | spot | Upbit | NOT-USDT | NOT | USDT | 2 | 5m | 0 | — | — | 1 | 0 |
| NOT | spot | Upbit | NOT-USDT | NOT | USDT | 5 | 5m | 0 | — | — | 1 | 0 |
| NOT | spot | Upbit | NOT-USDT | NOT | USDT | 10 | 5m | 0 | — | — | 1 | 0 |
| POWER | spot | Binance Alpha | POWER_USDC | POWER | USDC | 1 | 5m | 0 | — | — | 1 | 0 |
| POWER | spot | Binance Alpha | POWER_USDC | POWER | USDC | 2 | 5m | 0 | — | — | 1 | 0 |
| POWER | spot | Binance Alpha | POWER_USDC | POWER | USDC | 5 | 5m | 0 | — | — | 1 | 0 |
| POWER | spot | Binance Alpha | POWER_USDC | POWER | USDC | 10 | 5m | 0 | — | — | 1 | 0 |
| POWER | spot | Binance Alpha | POWER_USDT | POWER | USDT | 1 | 5m | 0 | — | — | 1 | 0 |
| POWER | spot | Binance Alpha | POWER_USDT | POWER | USDT | 2 | 5m | 0 | — | — | 1 | 0 |
| POWER | spot | Binance Alpha | POWER_USDT | POWER | USDT | 5 | 5m | 0 | — | — | 1 | 0 |
| POWER | spot | Binance Alpha | POWER_USDT | POWER | USDT | 10 | 5m | 0 | — | — | 1 | 0 |
| POWER | spot | Bitget | POWERUSDT | POWER | USDT | 1 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| POWER | spot | Bitget | POWERUSDT | POWER | USDT | 2 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| POWER | spot | Bitget | POWERUSDT | POWER | USDT | 5 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| POWER | spot | Bitget | POWERUSDT | POWER | USDT | 10 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| POWER | spot | Gate | POWER_USDT | POWER | USDT | 1 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| POWER | spot | Gate | POWER_USDT | POWER | USDT | 2 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| POWER | spot | Gate | POWER_USDT | POWER | USDT | 5 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| POWER | spot | Gate | POWER_USDT | POWER | USDT | 10 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| SENT | spot | Binance | SENTUSDT | SENT | USDT | 1 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| SENT | spot | Binance | SENTUSDT | SENT | USDT | 2 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| SENT | spot | Binance | SENTUSDT | SENT | USDT | 5 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| SENT | spot | Binance | SENTUSDT | SENT | USDT | 10 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| SENT | spot | Bitget | SENTUSDT | SENT | USDT | 1 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| SENT | spot | Bitget | SENTUSDT | SENT | USDT | 2 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| SENT | spot | Bitget | SENTUSDT | SENT | USDT | 5 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| SENT | spot | Bitget | SENTUSDT | SENT | USDT | 10 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| SENT | spot | Bybit | SENTUSDT | SENT | USDT | 1 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| SENT | spot | Bybit | SENTUSDT | SENT | USDT | 2 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| SENT | spot | Bybit | SENTUSDT | SENT | USDT | 5 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| SENT | spot | Bybit | SENTUSDT | SENT | USDT | 10 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| SENT | spot | Coinbase | SENT-USD | SENT | USD | 1 | 5m | 0 | — | — | 1 | 0 |
| SENT | spot | Coinbase | SENT-USD | SENT | USD | 2 | 5m | 0 | — | — | 1 | 0 |
| SENT | spot | Coinbase | SENT-USD | SENT | USD | 5 | 5m | 0 | — | — | 1 | 0 |
| SENT | spot | Coinbase | SENT-USD | SENT | USD | 10 | 5m | 0 | — | — | 1 | 0 |
| SENT | spot | Crypto.com | SENT_USD | SENT | USD | 1 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| SENT | spot | Crypto.com | SENT_USD | SENT | USD | 2 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| SENT | spot | Crypto.com | SENT_USD | SENT | USD | 5 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| SENT | spot | Crypto.com | SENT_USD | SENT | USD | 10 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| SENT | spot | Gate | SENT_USDT | SENT | USDT | 1 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| SENT | spot | Gate | SENT_USDT | SENT | USDT | 2 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| SENT | spot | Gate | SENT_USDT | SENT | USDT | 5 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| SENT | spot | Gate | SENT_USDT | SENT | USDT | 10 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| SENT | spot | Kraken | SENT/USD | SENT | USD | 1 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| SENT | spot | Kraken | SENT/USD | SENT | USD | 2 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| SENT | spot | Kraken | SENT/USD | SENT | USD | 5 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| SENT | spot | Kraken | SENT/USD | SENT | USD | 10 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| SENT | spot | OKX | SENT-USDT | SENT | USDT | 1 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| SENT | spot | OKX | SENT-USDT | SENT | USDT | 2 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| SENT | spot | OKX | SENT-USDT | SENT | USDT | 5 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| SENT | spot | OKX | SENT-USDT | SENT | USDT | 10 | 5m | 2655 | 2026-12-08 00:00:00.000Z | 2026-12-17 05:10:00.000Z | 0 | 0 |
| SENT | spot | Upbit | SENT-KRW | SENT | KRW | 1 | 5m | 0 | — | — | 1 | 0 |
| SENT | spot | Upbit | SENT-KRW | SENT | KRW | 2 | 5m | 0 | — | — | 1 | 0 |
| SENT | spot | Upbit | SENT-KRW | SENT | KRW | 5 | 5m | 0 | — | — | 1 | 0 |
| SENT | spot | Upbit | SENT-KRW | SENT | KRW | 10 | 5m | 0 | — | — | 1 | 0 |
| SENT | spot | Upbit | SENT-USDT | SENT | USDT | 1 | 5m | 0 | — | — | 1 | 0 |
| SENT | spot | Upbit | SENT-USDT | SENT | USDT | 2 | 5m | 0 | — | — | 1 | 0 |
| SENT | spot | Upbit | SENT-USDT | SENT | USDT | 5 | 5m | 0 | — | — | 1 | 0 |
| SENT | spot | Upbit | SENT-USDT | SENT | USDT | 10 | 5m | 0 | — | — | 1 | 0 |

### Large-limit order history

Endpoint path is `/api/{futures|spot}/orderbook/v2/large-limit-order-history`; `state=2` and `state=3` were requested separately. `Records` is the sum of response `data` entries over distinct successful subwindows (retries are not double-counted). First/last event use `order_end_time`, then `current_time`, then `start_time`. `Query coverage` is the union of successful requested time windows; any `gaps` are visible per pair/state.

| Coin | Market | Exchange | Instrument | API base | Quote | State | Successful windows | Records | First event (UTC) | Last event (UTC) | Empty windows | 429 attempts | Query coverage |
|---|---|---|---|---|---|---:|---:|---:|---|---|---:|---:|---|
| AEON | futures | Aster | AEONUSDT | AEON | USDT | 2 | 2 | 0 | — | — | 2 | 0 | 2026-12-08 00:00:00.000Z – 2026-12-17 05:11:57.929Z; gaps=0 |
| AEON | futures | Aster | AEONUSDT | AEON | USDT | 3 | 2 | 0 | — | — | 2 | 0 | 2026-12-08 00:00:00.000Z – 2026-12-17 05:11:57.929Z; gaps=0 |
| AEON | futures | Bitget | AEONUSDT_UMCBL | AEON | USDT | 2 | 2 | 0 | — | — | 2 | 0 | 2026-12-08 00:00:00.000Z – 2026-12-17 05:11:57.929Z; gaps=0 |
| AEON | futures | Bitget | AEONUSDT_UMCBL | AEON | USDT | 3 | 2 | 0 | — | — | 2 | 0 | 2026-12-08 00:00:00.000Z – 2026-12-17 05:11:57.929Z; gaps=0 |
| AEON | futures | Bitunix | AEONUSDT | AEON | USDT | 2 | 2 | 0 | — | — | 2 | 0 | 2026-12-08 00:00:00.000Z – 2026-12-17 05:11:57.929Z; gaps=0 |
| AEON | futures | Bitunix | AEONUSDT | AEON | USDT | 3 | 2 | 3 | 2026-12-11 21:15:35.000Z | 2026-12-11 21:16:05.000Z | 1 | 0 | 2026-12-08 00:00:00.000Z – 2026-12-17 05:11:57.929Z; gaps=0 |
| AEON | futures | Bybit | AEONUSDT | AEON | USDT | 2 | 2 | 0 | — | — | 2 | 0 | 2026-12-08 00:00:00.000Z – 2026-12-17 05:11:57.929Z; gaps=0 |
| AEON | futures | Bybit | AEONUSDT | AEON | USDT | 3 | 2 | 0 | — | — | 2 | 0 | 2026-12-08 00:00:00.000Z – 2026-12-17 05:11:57.929Z; gaps=0 |
| AEON | futures | Gate | AEON_USDT | AEON | USDT | 2 | 2 | 0 | — | — | 2 | 0 | 2026-12-08 00:00:00.000Z – 2026-12-17 05:11:57.929Z; gaps=0 |
| AEON | futures | Gate | AEON_USDT | AEON | USDT | 3 | 2 | 0 | — | — | 2 | 0 | 2026-12-08 00:00:00.000Z – 2026-12-17 05:11:57.929Z; gaps=0 |
| AEON | futures | Hotcoin | AEONUSDT | AEON | USDT | 2 | 2 | 0 | — | — | 2 | 0 | 2026-12-08 00:00:00.000Z – 2026-12-17 05:11:57.929Z; gaps=0 |
| AEON | futures | Hotcoin | AEONUSDT | AEON | USDT | 3 | 2 | 0 | — | — | 2 | 0 | 2026-12-08 00:00:00.000Z – 2026-12-17 05:11:57.929Z; gaps=0 |
| AEON | futures | KuCoin | AEONUSDTM | AEON | USDT | 2 | 2 | 0 | — | — | 2 | 0 | 2026-12-08 00:00:00.000Z – 2026-12-17 05:11:57.929Z; gaps=0 |
| AEON | futures | KuCoin | AEONUSDTM | AEON | USDT | 3 | 2 | 0 | — | — | 2 | 0 | 2026-12-08 00:00:00.000Z – 2026-12-17 05:11:57.929Z; gaps=0 |
| AEON | futures | LBank | AEONUSDT | AEON | USDT | 2 | 2 | 0 | — | — | 2 | 0 | 2026-12-08 00:00:00.000Z – 2026-12-17 05:11:57.929Z; gaps=0 |
| AEON | futures | LBank | AEONUSDT | AEON | USDT | 3 | 50 | 41756 | 2026-12-08 00:07:56.000Z | 2026-12-17 05:11:43.000Z | 0 | 0 | 2026-12-08 00:00:00.000Z – 2026-12-17 05:11:57.929Z; gaps=0 |
| AEON | futures | OKX | AEON-USDT-SWAP | AEON | USDT | 2 | 2 | 0 | — | — | 2 | 0 | 2026-12-08 00:00:00.000Z – 2026-12-17 05:11:57.929Z; gaps=0 |
| AEON | futures | OKX | AEON-USDT-SWAP | AEON | USDT | 3 | 2 | 0 | — | — | 2 | 0 | 2026-12-08 00:00:00.000Z – 2026-12-17 05:11:57.929Z; gaps=0 |
| AGENC | futures | BingX | AGENC-USDT | AGENC | USDT | 2 | 2 | 0 | — | — | 2 | 0 | 2026-12-08 00:00:00.000Z – 2026-12-17 05:11:57.929Z; gaps=0 |
| AGENC | futures | BingX | AGENC-USDT | AGENC | USDT | 3 | 6 | 3883 | 2026-12-14 14:56:12.000Z | 2026-12-17 05:11:07.000Z | 0 | 1 | 2026-12-08 00:00:00.000Z – 2026-12-17 05:11:57.929Z; gaps=0 |
| AGENC | futures | MEXC | AGENC_USDT | AGENC | USDT | 2 | 2 | 0 | — | — | 2 | 0 | 2026-12-08 00:00:00.000Z – 2026-12-17 05:11:57.929Z; gaps=0 |
| AGENC | futures | MEXC | AGENC_USDT | AGENC | USDT | 3 | 2 | 0 | — | — | 2 | 0 | 2026-12-08 00:00:00.000Z – 2026-12-17 05:11:57.929Z; gaps=0 |
| ARK | futures | Aster | ARKUSDT | ARK | USDT | 2 | 2 | 0 | — | — | 2 | 0 | 2026-12-08 00:00:00.000Z – 2026-12-17 05:11:57.929Z; gaps=0 |
| ARK | futures | Aster | ARKUSDT | ARK | USDT | 3 | 2 | 0 | — | — | 2 | 0 | 2026-12-08 00:00:00.000Z – 2026-12-17 05:11:57.929Z; gaps=0 |
| ARK | futures | Binance | ARKUSDT | ARK | USDT | 2 | 2 | 2 | 2026-12-13 09:02:31.000Z | 2026-12-16 01:02:20.000Z | 0 | 0 | 2026-12-08 00:00:00.000Z – 2026-12-17 05:11:57.929Z; gaps=0 |
| ARK | futures | Binance | ARKUSDT | ARK | USDT | 3 | 2 | 79 | 2026-12-13 11:30:33.000Z | 2026-12-17 00:32:00.000Z | 0 | 0 | 2026-12-08 00:00:00.000Z – 2026-12-17 05:11:57.929Z; gaps=0 |
| ARK | futures | BingX | ARK-USDT | ARK | USDT | 2 | 2 | 0 | — | — | 2 | 0 | 2026-12-08 00:00:00.000Z – 2026-12-17 05:11:57.929Z; gaps=0 |
| ARK | futures | BingX | ARK-USDT | ARK | USDT | 3 | 102 | 86429 | 2026-12-08 00:00:46.000Z | 2026-12-17 05:11:38.000Z | 0 | 0 | 2026-12-08 00:00:00.000Z – 2026-12-17 05:11:57.929Z; gaps=0 |
| ARK | futures | Bitget | ARKUSDT_UMCBL | ARK | USDT | 2 | 2 | 0 | — | — | 2 | 0 | 2026-12-08 00:00:00.000Z – 2026-12-17 05:11:57.929Z; gaps=0 |
| ARK | futures | Bitget | ARKUSDT_UMCBL | ARK | USDT | 3 | 2 | 0 | — | — | 2 | 0 | 2026-12-08 00:00:00.000Z – 2026-12-17 05:11:57.929Z; gaps=0 |
| ARK | futures | Bitunix | ARKUSDT | ARK | USDT | 2 | 2 | 0 | — | — | 2 | 0 | 2026-12-08 00:00:00.000Z – 2026-12-17 05:11:57.929Z; gaps=0 |
| ARK | futures | Bitunix | ARKUSDT | ARK | USDT | 3 | 96 | 83440 | 2026-12-13 08:42:49.000Z | 2026-12-17 05:11:39.000Z | 4 | 2 | 2026-12-08 00:00:00.000Z – 2026-12-17 05:11:57.929Z; gaps=0 |
| ARK | futures | Bybit | ARKUSDT | ARK | USDT | 2 | 2 | 0 | — | — | 2 | 0 | 2026-12-08 00:00:00.000Z – 2026-12-17 05:11:57.929Z; gaps=0 |
| ARK | futures | Bybit | ARKUSDT | ARK | USDT | 3 | 2 | 4 | 2026-12-15 14:19:35.000Z | 2026-12-16 12:58:04.000Z | 1 | 0 | 2026-12-08 00:00:00.000Z – 2026-12-17 05:11:57.929Z; gaps=0 |
| ARK | futures | Crypto.com | ARKUSD-PERP | ARK | USD | 2 | 2 | 0 | — | — | 2 | 0 | 2026-12-08 00:00:00.000Z – 2026-12-17 05:11:57.929Z; gaps=0 |
| ARK | futures | Crypto.com | ARKUSD-PERP | ARK | USD | 3 | 2 | 0 | — | — | 2 | 1 | 2026-12-08 00:00:00.000Z – 2026-12-17 05:11:57.929Z; gaps=0 |
| ARK | futures | Gate | ARK_USDT | ARK | USDT | 2 | 2 | 1 | 2026-12-16 13:21:21.000Z | 2026-12-16 13:21:21.000Z | 1 | 0 | 2026-12-08 00:00:00.000Z – 2026-12-17 05:11:57.929Z; gaps=0 |
| ARK | futures | Gate | ARK_USDT | ARK | USDT | 3 | 2 | 298 | 2026-12-13 11:59:02.000Z | 2026-12-17 04:58:56.000Z | 0 | 0 | 2026-12-08 00:00:00.000Z – 2026-12-17 05:11:57.929Z; gaps=0 |
| ARK | futures | Hotcoin | ARKUSDT | ARK | USDT | 2 | 2 | 0 | — | — | 2 | 0 | 2026-12-08 00:00:00.000Z – 2026-12-17 05:11:57.929Z; gaps=0 |
| ARK | futures | Hotcoin | ARKUSDT | ARK | USDT | 3 | 2 | 0 | — | — | 2 | 0 | 2026-12-08 00:00:00.000Z – 2026-12-17 05:11:57.929Z; gaps=0 |
| ARK | futures | Hyperliquid | ARK-USD | ARK | USD | 2 | 2 | 0 | — | — | 2 | 0 | 2026-12-08 00:00:00.000Z – 2026-12-17 05:11:57.929Z; gaps=0 |
| ARK | futures | Hyperliquid | ARK-USD | ARK | USD | 3 | 2 | 0 | — | — | 2 | 0 | 2026-12-08 00:00:00.000Z – 2026-12-17 05:11:57.929Z; gaps=0 |
| ARK | futures | KuCoin | ARKUSDTM | ARK | USDT | 2 | 2 | 0 | — | — | 2 | 0 | 2026-12-08 00:00:00.000Z – 2026-12-17 05:11:57.929Z; gaps=0 |
| ARK | futures | KuCoin | ARKUSDTM | ARK | USDT | 3 | 2 | 0 | — | — | 2 | 0 | 2026-12-08 00:00:00.000Z – 2026-12-17 05:11:57.929Z; gaps=0 |
| ARK | futures | LBank | ARKUSDT | ARK | USDT | 2 | 2 | 0 | — | — | 2 | 0 | 2026-12-08 00:00:00.000Z – 2026-12-17 05:11:57.929Z; gaps=0 |
| ARK | futures | LBank | ARKUSDT | ARK | USDT | 3 | 22 | 17725 | 2026-12-08 00:06:13.000Z | 2026-12-17 05:11:42.000Z | 0 | 1 | 2026-12-08 00:00:00.000Z – 2026-12-17 05:11:57.929Z; gaps=0 |
| ARK | futures | MEXC | ARK_USDT | ARK | USDT | 2 | 2 | 0 | — | — | 2 | 0 | 2026-12-08 00:00:00.000Z – 2026-12-17 05:11:57.929Z; gaps=0 |
| ARK | futures | MEXC | ARK_USDT | ARK | USDT | 3 | 6 | 3579 | 2026-12-13 08:47:23.000Z | 2026-12-17 05:11:41.000Z | 0 | 0 | 2026-12-08 00:00:00.000Z – 2026-12-17 05:11:57.929Z; gaps=0 |
| ARK | futures | WhiteBIT | ARK_PERP | ARK | USDT | 2 | 2 | 0 | — | — | 2 | 0 | 2026-12-08 00:00:00.000Z – 2026-12-17 05:11:57.929Z; gaps=0 |
| ARK | futures | WhiteBIT | ARK_PERP | ARK | USDT | 3 | 2 | 55 | 2026-12-13 08:55:45.000Z | 2026-12-16 21:38:45.000Z | 0 | 0 | 2026-12-08 00:00:00.000Z – 2026-12-17 05:11:57.929Z; gaps=0 |
| B2 | futures | Aster | B2USDT | B2 | USDT | 2 | 2 | 0 | — | — | 2 | 0 | 2026-12-08 00:00:00.000Z – 2026-12-17 05:11:57.929Z; gaps=0 |
| B2 | futures | Aster | B2USDT | B2 | USDT | 3 | 2 | 0 | — | — | 2 | 0 | 2026-12-08 00:00:00.000Z – 2026-12-17 05:11:57.929Z; gaps=0 |
| B2 | futures | Binance | B2USDT | B2 | USDT | 2 | 2 | 5 | 2026-12-10 17:12:13.000Z | 2026-12-17 03:43:06.000Z | 0 | 0 | 2026-12-08 00:00:00.000Z – 2026-12-17 05:11:57.929Z; gaps=0 |
| B2 | futures | Binance | B2USDT | B2 | USDT | 3 | 2 | 3 | 2026-12-08 13:23:18.000Z | 2026-12-16 17:16:13.000Z | 0 | 0 | 2026-12-08 00:00:00.000Z – 2026-12-17 05:11:57.929Z; gaps=0 |
| B2 | futures | BingX | B2-USDT | B2 | USDT | 2 | 2 | 0 | — | — | 2 | 0 | 2026-12-08 00:00:00.000Z – 2026-12-17 05:11:57.929Z; gaps=0 |
| B2 | futures | BingX | B2-USDT | B2 | USDT | 3 | 40 | 33186 | 2026-12-08 00:00:05.000Z | 2026-12-17 05:11:36.000Z | 0 | 0 | 2026-12-08 00:00:00.000Z – 2026-12-17 05:11:57.929Z; gaps=0 |
| B2 | futures | Bitget | B2USDT_UMCBL | B2 | USDT | 2 | 2 | 0 | — | — | 2 | 0 | 2026-12-08 00:00:00.000Z – 2026-12-17 05:11:57.929Z; gaps=0 |
| B2 | futures | Bitget | B2USDT_UMCBL | B2 | USDT | 3 | 2 | 0 | — | — | 2 | 0 | 2026-12-08 00:00:00.000Z – 2026-12-17 05:11:57.929Z; gaps=0 |
| B2 | futures | Bitunix | B2USDT | B2 | USDT | 2 | 2 | 0 | — | — | 2 | 0 | 2026-12-08 00:00:00.000Z – 2026-12-17 05:11:57.929Z; gaps=0 |
| B2 | futures | Bitunix | B2USDT | B2 | USDT | 3 | 30 | 23063 | 2026-12-16 15:55:11.000Z | 2026-12-17 04:18:28.000Z | 4 | 0 | 2026-12-08 00:00:00.000Z – 2026-12-17 05:11:57.929Z; gaps=0 |
| B2 | futures | Bybit | B2USDT | B2 | USDT | 2 | 2 | 0 | — | — | 2 | 0 | 2026-12-08 00:00:00.000Z – 2026-12-17 05:11:57.929Z; gaps=0 |
| B2 | futures | Bybit | B2USDT | B2 | USDT | 3 | 2 | 1 | 2026-12-09 03:25:17.000Z | 2026-12-09 03:25:17.000Z | 1 | 1 | 2026-12-08 00:00:00.000Z – 2026-12-17 05:11:57.929Z; gaps=0 |
| B2 | futures | Gate | B2_USDT | B2 | USDT | 2 | 2 | 0 | — | — | 2 | 0 | 2026-12-08 00:00:00.000Z – 2026-12-17 05:11:57.929Z; gaps=0 |
| B2 | futures | Gate | B2_USDT | B2 | USDT | 3 | 2 | 0 | — | — | 2 | 0 | 2026-12-08 00:00:00.000Z – 2026-12-17 05:11:57.929Z; gaps=0 |
| B2 | futures | Hotcoin | B2USDT | B2 | USDT | 2 | 2 | 0 | — | — | 2 | 0 | 2026-12-08 00:00:00.000Z – 2026-12-17 05:11:57.929Z; gaps=0 |
| B2 | futures | Hotcoin | B2USDT | B2 | USDT | 3 | 2 | 0 | — | — | 2 | 0 | 2026-12-08 00:00:00.000Z – 2026-12-17 05:11:57.929Z; gaps=0 |
| B2 | futures | KuCoin | B2USDTM | B2 | USDT | 2 | 2 | 0 | — | — | 2 | 0 | 2026-12-08 00:00:00.000Z – 2026-12-17 05:11:57.929Z; gaps=0 |
| B2 | futures | KuCoin | B2USDTM | B2 | USDT | 3 | 2 | 1 | 2026-12-11 21:05:24.000Z | 2026-12-11 21:05:24.000Z | 1 | 0 | 2026-12-08 00:00:00.000Z – 2026-12-17 05:11:57.929Z; gaps=0 |
| B2 | futures | LBank | B2USDT | B2 | USDT | 2 | 2 | 0 | — | — | 2 | 0 | 2026-12-08 00:00:00.000Z – 2026-12-17 05:11:57.929Z; gaps=0 |
| B2 | futures | LBank | B2USDT | B2 | USDT | 3 | 2 | 8 | 2026-12-16 18:26:58.000Z | 2026-12-17 03:43:19.000Z | 1 | 0 | 2026-12-08 00:00:00.000Z – 2026-12-17 05:11:57.929Z; gaps=0 |
| B2 | futures | MEXC | B2_USDT | B2 | USDT | 2 | 2 | 0 | — | — | 2 | 0 | 2026-12-08 00:00:00.000Z – 2026-12-17 05:11:57.929Z; gaps=0 |
| B2 | futures | MEXC | B2_USDT | B2 | USDT | 3 | 2 | 14 | 2026-12-08 13:21:51.000Z | 2026-12-17 03:43:18.000Z | 0 | 0 | 2026-12-08 00:00:00.000Z – 2026-12-17 05:11:57.929Z; gaps=0 |
| BASED | futures | Aster | BASEDUSDT | BASED | USDT | 2 | 2 | 0 | — | — | 2 | 0 | 2026-12-08 00:00:00.000Z – 2026-12-17 05:11:57.929Z; gaps=0 |
| BASED | futures | Aster | BASEDUSDT | BASED | USDT | 3 | 2 | 0 | — | — | 2 | 0 | 2026-12-08 00:00:00.000Z – 2026-12-17 05:11:57.929Z; gaps=0 |
| BASED | futures | Binance | BASEDUSDT | BASED | USDT | 2 | 2 | 3 | 2026-12-14 19:26:18.000Z | 2026-12-16 21:33:39.000Z | 0 | 0 | 2026-12-08 00:00:00.000Z – 2026-12-17 05:11:57.929Z; gaps=0 |
| BASED | futures | Binance | BASEDUSDT | BASED | USDT | 3 | 2 | 14 | 2026-12-10 07:48:20.000Z | 2026-12-17 04:52:06.000Z | 0 | 0 | 2026-12-08 00:00:00.000Z – 2026-12-17 05:11:57.929Z; gaps=0 |
| BASED | futures | BingX | BASED-USDT | BASED | USDT | 2 | 2 | 0 | — | — | 2 | 0 | 2026-12-08 00:00:00.000Z – 2026-12-17 05:11:57.929Z; gaps=0 |
| BASED | futures | BingX | BASED-USDT | BASED | USDT | 3 | 70 | 57551 | 2026-12-08 00:00:06.000Z | 2026-12-17 05:11:37.000Z | 0 | 1 | 2026-12-08 00:00:00.000Z – 2026-12-17 05:11:57.929Z; gaps=0 |
| BASED | futures | Bitget | BASEDUSDT_UMCBL | BASED | USDT | 2 | 2 | 0 | — | — | 2 | 0 | 2026-12-08 00:00:00.000Z – 2026-12-17 05:11:57.929Z; gaps=0 |
| BASED | futures | Bitget | BASEDUSDT_UMCBL | BASED | USDT | 3 | 2 | 0 | — | — | 2 | 0 | 2026-12-08 00:00:00.000Z – 2026-12-17 05:11:57.929Z; gaps=0 |
| BASED | futures | Bitunix | BASEDUSDT | BASED | USDT | 2 | 2 | 0 | — | — | 2 | 0 | 2026-12-08 00:00:00.000Z – 2026-12-17 05:11:57.929Z; gaps=0 |
| BASED | futures | Bitunix | BASEDUSDT | BASED | USDT | 3 | 2 | 653 | 2026-12-08 00:20:08.000Z | 2026-12-16 18:23:07.000Z | 0 | 0 | 2026-12-08 00:00:00.000Z – 2026-12-17 05:11:57.929Z; gaps=0 |
| BASED | futures | Bybit | BASEDUSDT | BASED | USDT | 2 | 2 | 0 | — | — | 2 | 0 | 2026-12-08 00:00:00.000Z – 2026-12-17 05:11:57.929Z; gaps=0 |
| BASED | futures | Bybit | BASEDUSDT | BASED | USDT | 3 | 2 | 10 | 2026-12-12 08:14:47.000Z | 2026-12-14 07:35:38.000Z | 1 | 0 | 2026-12-08 00:00:00.000Z – 2026-12-17 05:11:57.929Z; gaps=0 |
| BASED | futures | Crypto.com | BASEDUSD-PERP | BASED | USD | 2 | 2 | 0 | — | — | 2 | 0 | 2026-12-08 00:00:00.000Z – 2026-12-17 05:11:57.929Z; gaps=0 |
| BASED | futures | Crypto.com | BASEDUSD-PERP | BASED | USD | 3 | 2 | 0 | — | — | 2 | 0 | 2026-12-08 00:00:00.000Z – 2026-12-17 05:11:57.929Z; gaps=0 |
| BASED | futures | Extended | BASED-USD | BASED | USD | 2 | 2 | 0 | — | — | 2 | 0 | 2026-12-08 00:00:00.000Z – 2026-12-17 05:11:57.929Z; gaps=0 |
| BASED | futures | Extended | BASED-USD | BASED | USD | 3 | 2 | 0 | — | — | 2 | 0 | 2026-12-08 00:00:00.000Z – 2026-12-17 05:11:57.929Z; gaps=0 |
| BASED | futures | Gate | BASED_USDT | BASED | USDT | 2 | 2 | 1 | 2026-12-08 05:22:56.000Z | 2026-12-08 05:22:56.000Z | 1 | 0 | 2026-12-08 00:00:00.000Z – 2026-12-17 05:11:57.929Z; gaps=0 |
| BASED | futures | Gate | BASED_USDT | BASED | USDT | 3 | 2 | 2 | 2026-12-16 05:24:58.000Z | 2026-12-16 08:26:04.000Z | 1 | 0 | 2026-12-08 00:00:00.000Z – 2026-12-17 05:11:57.929Z; gaps=0 |
| BASED | futures | Hotcoin | BASEDUSDT | BASED | USDT | 2 | 2 | 0 | — | — | 2 | 0 | 2026-12-08 00:00:00.000Z – 2026-12-17 05:11:57.929Z; gaps=0 |
| BASED | futures | Hotcoin | BASEDUSDT | BASED | USDT | 3 | 2 | 0 | — | — | 2 | 0 | 2026-12-08 00:00:00.000Z – 2026-12-17 05:11:57.929Z; gaps=0 |
| BASED | futures | KuCoin | BASEDUSDTM | BASED | USDT | 2 | 2 | 0 | — | — | 2 | 0 | 2026-12-08 00:00:00.000Z – 2026-12-17 05:11:57.929Z; gaps=0 |
| BASED | futures | KuCoin | BASEDUSDTM | BASED | USDT | 3 | 2 | 0 | — | — | 2 | 0 | 2026-12-08 00:00:00.000Z – 2026-12-17 05:11:57.929Z; gaps=0 |
| BASED | futures | LBank | BASEDUSDT | BASED | USDT | 2 | 2 | 0 | — | — | 2 | 0 | 2026-12-08 00:00:00.000Z – 2026-12-17 05:11:57.929Z; gaps=0 |
| BASED | futures | LBank | BASEDUSDT | BASED | USDT | 3 | 106 | 87650 | 2026-12-08 00:00:13.000Z | 2026-12-17 05:11:43.000Z | 0 | 1 | 2026-12-08 00:00:00.000Z – 2026-12-17 05:11:57.929Z; gaps=0 |
| BASED | futures | MEXC | BASED_USDT | BASED | USDT | 2 | 2 | 0 | — | — | 2 | 0 | 2026-12-08 00:00:00.000Z – 2026-12-17 05:11:57.929Z; gaps=0 |
| BASED | futures | MEXC | BASED_USDT | BASED | USDT | 3 | 2 | 46 | 2026-12-08 05:26:13.000Z | 2026-12-16 10:08:59.000Z | 0 | 0 | 2026-12-08 00:00:00.000Z – 2026-12-17 05:11:57.929Z; gaps=0 |
| BASED | futures | OKX | BASED-USDT-SWAP | BASED | USDT | 2 | 2 | 2 | 2026-12-16 23:40:33.000Z | 2026-12-16 23:40:33.000Z | 1 | 0 | 2026-12-08 00:00:00.000Z – 2026-12-17 05:11:57.929Z; gaps=0 |
| BASED | futures | OKX | BASED-USDT-SWAP | BASED | USDT | 3 | 2 | 35 | 2026-12-13 17:22:57.000Z | 2026-12-16 23:13:33.000Z | 0 | 0 | 2026-12-08 00:00:00.000Z – 2026-12-17 05:11:57.929Z; gaps=0 |
| BASED | futures | WhiteBIT | BASED_PERP | BASED | USDT | 2 | 2 | 0 | — | — | 2 | 0 | 2026-12-08 00:00:00.000Z – 2026-12-17 05:11:57.929Z; gaps=0 |
| BASED | futures | WhiteBIT | BASED_PERP | BASED | USDT | 3 | 2 | 13 | 2026-12-10 13:08:36.000Z | 2026-12-17 03:35:11.000Z | 0 | 0 | 2026-12-08 00:00:00.000Z – 2026-12-17 05:11:57.929Z; gaps=0 |
| BROK | futures | BingX | BROK-USDT | BROK | USDT | 2 | 2 | 0 | — | — | 2 | 0 | 2026-12-08 00:00:00.000Z – 2026-12-17 05:11:57.929Z; gaps=0 |
| BROK | futures | BingX | BROK-USDT | BROK | USDT | 3 | 2 | 0 | — | — | 2 | 0 | 2026-12-08 00:00:00.000Z – 2026-12-17 05:11:57.929Z; gaps=0 |
| BROK | futures | MEXC | BROK_USDT | BROK | USDT | 2 | 2 | 0 | — | — | 2 | 0 | 2026-12-08 00:00:00.000Z – 2026-12-17 05:11:57.929Z; gaps=0 |
| BROK | futures | MEXC | BROK_USDT | BROK | USDT | 3 | 2 | 0 | — | — | 2 | 0 | 2026-12-08 00:00:00.000Z – 2026-12-17 05:11:57.929Z; gaps=0 |
| CLO | futures | Aster | CLOUSDT | CLO | USDT | 2 | 2 | 0 | — | — | 2 | 0 | 2026-12-08 00:00:00.000Z – 2026-12-17 05:11:57.929Z; gaps=0 |
| CLO | futures | Aster | CLOUSDT | CLO | USDT | 3 | 2 | 0 | — | — | 2 | 0 | 2026-12-08 00:00:00.000Z – 2026-12-17 05:11:57.929Z; gaps=0 |
| CLO | futures | Binance | CLOUSDT | CLO | USDT | 2 | 2 | 15 | 2026-12-16 12:06:22.000Z | 2026-12-17 02:36:42.000Z | 1 | 0 | 2026-12-08 00:00:00.000Z – 2026-12-17 05:11:57.929Z; gaps=0 |
| CLO | futures | Binance | CLOUSDT | CLO | USDT | 3 | 2 | 252 | 2026-12-12 01:51:48.000Z | 2026-12-17 05:11:33.000Z | 0 | 0 | 2026-12-08 00:00:00.000Z – 2026-12-17 05:11:57.929Z; gaps=0 |
| CLO | futures | BingX | CLO-USDT | CLO | USDT | 2 | 2 | 0 | — | — | 2 | 0 | 2026-12-08 00:00:00.000Z – 2026-12-17 05:11:57.929Z; gaps=0 |
| CLO | futures | BingX | CLO-USDT | CLO | USDT | 3 | 2 | 298 | 2026-12-08 02:22:09.000Z | 2026-12-17 04:35:37.000Z | 0 | 0 | 2026-12-08 00:00:00.000Z – 2026-12-17 05:11:57.929Z; gaps=0 |
| CLO | futures | Bitunix | CLOUSDT | CLO | USDT | 2 | 2 | 0 | — | — | 2 | 0 | 2026-12-08 00:00:00.000Z – 2026-12-17 05:11:57.929Z; gaps=0 |
| CLO | futures | Bitunix | CLOUSDT | CLO | USDT | 3 | 42 | 35084 | 2026-12-16 12:31:24.000Z | 2026-12-17 05:11:40.000Z | 3 | 0 | 2026-12-08 00:00:00.000Z – 2026-12-17 05:11:57.929Z; gaps=0 |
| CLO | futures | Bybit | CLOUSDT | CLO | USDT | 2 | 2 | 0 | — | — | 2 | 0 | 2026-12-08 00:00:00.000Z – 2026-12-17 05:11:57.929Z; gaps=0 |
| CLO | futures | Bybit | CLOUSDT | CLO | USDT | 3 | 2 | 6 | 2026-12-16 13:29:48.000Z | 2026-12-17 05:09:27.000Z | 1 | 0 | 2026-12-08 00:00:00.000Z – 2026-12-17 05:11:57.929Z; gaps=0 |
| CLO | futures | Gate | CLO_USDT | CLO | USDT | 2 | 2 | 0 | — | — | 2 | 0 | 2026-12-08 00:00:00.000Z – 2026-12-17 05:11:57.929Z; gaps=0 |
| CLO | futures | Gate | CLO_USDT | CLO | USDT | 3 | 2 | 0 | — | — | 2 | 0 | 2026-12-08 00:00:00.000Z – 2026-12-17 05:11:57.929Z; gaps=0 |
| CLO | futures | KuCoin | CLOUSDTM | CLO | USDT | 2 | 2 | 0 | — | — | 2 | 0 | 2026-12-08 00:00:00.000Z – 2026-12-17 05:11:57.929Z; gaps=0 |
| CLO | futures | KuCoin | CLOUSDTM | CLO | USDT | 3 | 2 | 0 | — | — | 2 | 0 | 2026-12-08 00:00:00.000Z – 2026-12-17 05:11:57.929Z; gaps=0 |
| CLO | futures | MEXC | CLO_USDT | CLO | USDT | 2 | 2 | 0 | — | — | 2 | 0 | 2026-12-08 00:00:00.000Z – 2026-12-17 05:11:57.929Z; gaps=0 |
| CLO | futures | MEXC | CLO_USDT | CLO | USDT | 3 | 2 | 1 | 2026-12-12 02:05:38.000Z | 2026-12-12 02:05:38.000Z | 1 | 1 | 2026-12-08 00:00:00.000Z – 2026-12-17 05:11:57.929Z; gaps=0 |
| EDEN (OPENEDEN) | futures | Aster | EDENUSDT | EDEN | USDT | 2 | 2 | 25 | 2026-12-08 04:32:48.000Z | 2026-12-16 19:51:36.000Z | 0 | 0 | 2026-12-08 00:00:00.000Z – 2026-12-17 05:11:57.929Z; gaps=0 |
| EDEN (OPENEDEN) | futures | Aster | EDENUSDT | EDEN | USDT | 3 | 2 | 458 | 2026-12-08 04:23:13.000Z | 2026-12-17 05:11:42.000Z | 0 | 0 | 2026-12-08 00:00:00.000Z – 2026-12-17 05:11:57.929Z; gaps=0 |
| EDEN (OPENEDEN) | futures | Binance | EDENUSDT | EDEN | USDT | 2 | 2 | 402 | 2026-12-08 02:17:47.000Z | 2026-12-17 01:06:01.000Z | 0 | 0 | 2026-12-08 00:00:00.000Z – 2026-12-17 05:11:57.929Z; gaps=0 |
| EDEN (OPENEDEN) | futures | Binance | EDENUSDT | EDEN | USDT | 3 | 4 | 3190 | 2026-12-08 01:23:22.000Z | 2026-12-17 05:10:28.000Z | 0 | 0 | 2026-12-08 00:00:00.000Z – 2026-12-17 05:11:57.929Z; gaps=0 |
| EDEN (OPENEDEN) | futures | BingX | EDEN-USDT | OPENEDEN | USDT | 2 | 2 | 0 | — | — | 2 | 0 | 2026-12-08 00:00:00.000Z – 2026-12-17 05:11:57.929Z; gaps=0 |
| EDEN (OPENEDEN) | futures | BingX | EDEN-USDT | OPENEDEN | USDT | 3 | 170 | 144769 | 2026-12-08 00:00:07.000Z | 2026-12-17 05:11:38.000Z | 0 | 0 | 2026-12-08 00:00:00.000Z – 2026-12-17 05:11:57.929Z; gaps=0 |
| EDEN (OPENEDEN) | futures | Bitunix | EDENUSDT | EDEN | USDT | 2 | 2 | 0 | — | — | 2 | 0 | 2026-12-08 00:00:00.000Z – 2026-12-17 05:11:57.929Z; gaps=0 |
| EDEN (OPENEDEN) | futures | Bitunix | EDENUSDT | EDEN | USDT | 3 | 628 | 621567 | 2026-12-08 00:00:09.000Z | 2026-12-17 05:11:39.000Z | 0 | 0 | 2026-12-08 00:00:00.000Z – 2026-12-17 05:11:57.929Z; gaps=0 |
| EDEN (OPENEDEN) | futures | Bybit | EDENUSDT | EDEN | USDT | 2 | 8 | 5741 | 2026-12-08 00:58:22.000Z | 2026-12-17 04:26:38.000Z | 0 | 0 | 2026-12-08 00:00:00.000Z – 2026-12-17 05:11:57.929Z; gaps=0 |
| EDEN (OPENEDEN) | futures | Bybit | EDENUSDT | EDEN | USDT | 3 | 312 | 262513 | 2026-12-08 00:00:02.000Z | 2026-12-17 05:11:34.000Z | 0 | 5 | 2026-12-08 00:00:00.000Z – 2026-12-17 05:11:57.929Z; gaps=0 |
| EDEN (OPENEDEN) | futures | Gate | EDEN_USDT | EDEN | USDT | 2 | 2 | 72 | 2026-12-08 13:24:22.000Z | 2026-12-16 12:40:34.000Z | 0 | 0 | 2026-12-08 00:00:00.000Z – 2026-12-17 05:11:57.929Z; gaps=0 |
| EDEN (OPENEDEN) | futures | Gate | EDEN_USDT | EDEN | USDT | 3 | 56 | 44510 | 2026-12-08 20:57:35.000Z | 2026-12-17 04:47:39.000Z | 0 | 0 | 2026-12-08 00:00:00.000Z – 2026-12-17 05:11:57.929Z; gaps=0 |
| EDEN (OPENEDEN) | futures | Hotcoin | EDENUSDT | EDEN | USDT | 2 | 2 | 0 | — | — | 2 | 0 | 2026-12-08 00:00:00.000Z – 2026-12-17 05:11:57.929Z; gaps=0 |
| EDEN (OPENEDEN) | futures | Hotcoin | EDENUSDT | EDEN | USDT | 3 | 2 | 0 | — | — | 2 | 0 | 2026-12-08 00:00:00.000Z – 2026-12-17 05:11:57.929Z; gaps=0 |
| EDEN (OPENEDEN) | futures | KuCoin | EDENUSDTM | EDEN | USDT | 2 | 2 | 0 | — | — | 2 | 0 | 2026-12-08 00:00:00.000Z – 2026-12-17 05:11:57.929Z; gaps=0 |
| EDEN (OPENEDEN) | futures | KuCoin | EDENUSDTM | EDEN | USDT | 3 | 2 | 3 | 2026-12-10 08:55:07.000Z | 2026-12-10 10:49:13.000Z | 1 | 0 | 2026-12-08 00:00:00.000Z – 2026-12-17 05:11:57.929Z; gaps=0 |
| EDEN (OPENEDEN) | futures | LBank | EDENUSDT | EDEN | USDT | 2 | 2 | 0 | — | — | 2 | 0 | 2026-12-08 00:00:00.000Z – 2026-12-17 05:11:57.929Z; gaps=0 |
| EDEN (OPENEDEN) | futures | LBank | EDENUSDT | EDEN | USDT | 3 | 504 | 445293 | 2026-12-08 00:00:12.000Z | 2026-12-17 05:11:42.000Z | 1 | 4 | 2026-12-08 00:00:00.000Z – 2026-12-17 05:11:57.929Z; gaps=0 |
| EDEN (OPENEDEN) | futures | MEXC | EDEN_USDT | EDEN | USDT | 2 | 2 | 0 | — | — | 2 | 0 | 2026-12-08 00:00:00.000Z – 2026-12-17 05:11:57.929Z; gaps=0 |
| EDEN (OPENEDEN) | futures | MEXC | EDEN_USDT | EDEN | USDT | 3 | 2 | 6 | 2026-12-13 03:47:59.000Z | 2026-12-16 17:56:46.000Z | 0 | 0 | 2026-12-08 00:00:00.000Z – 2026-12-17 05:11:57.929Z; gaps=0 |
| EDEN (OPENEDEN) | futures | OKX | EDEN-USDT-SWAP | EDEN | USDT | 2 | 2 | 77 | 2026-12-08 02:23:26.000Z | 2026-12-15 12:32:25.000Z | 0 | 0 | 2026-12-08 00:00:00.000Z – 2026-12-17 05:11:57.929Z; gaps=0 |
| EDEN (OPENEDEN) | futures | OKX | EDEN-USDT-SWAP | EDEN | USDT | 3 | 2 | 197 | 2026-12-08 01:23:46.000Z | 2026-12-15 11:50:06.000Z | 0 | 0 | 2026-12-08 00:00:00.000Z – 2026-12-17 05:11:57.929Z; gaps=0 |
| EDEN (OPENEDEN) | futures | WhiteBIT | EDEN_PERP | EDEN | USDT | 2 | 2 | 0 | — | — | 2 | 0 | 2026-12-08 00:00:00.000Z – 2026-12-17 05:11:57.929Z; gaps=0 |
| EDEN (OPENEDEN) | futures | WhiteBIT | EDEN_PERP | EDEN | USDT | 3 | 2 | 563 | 2026-12-08 04:26:32.000Z | 2026-12-16 13:21:29.000Z | 0 | 0 | 2026-12-08 00:00:00.000Z – 2026-12-17 05:11:57.929Z; gaps=0 |
| FLOAT | futures | BingX | FLOAT-USDT | FLOAT | USDT | 2 | 2 | 0 | — | — | 2 | 0 | 2026-12-08 00:00:00.000Z – 2026-12-17 05:11:57.929Z; gaps=0 |
| FLOAT | futures | BingX | FLOAT-USDT | FLOAT | USDT | 3 | 2 | 0 | — | — | 2 | 0 | 2026-12-08 00:00:00.000Z – 2026-12-17 05:11:57.929Z; gaps=0 |
| FLOAT | futures | MEXC | FLOAT_USDT | FLOAT | USDT | 2 | 2 | 0 | — | — | 2 | 0 | 2026-12-08 00:00:00.000Z – 2026-12-17 05:11:57.929Z; gaps=0 |
| FLOAT | futures | MEXC | FLOAT_USDT | FLOAT | USDT | 3 | 2 | 0 | — | — | 2 | 0 | 2026-12-08 00:00:00.000Z – 2026-12-17 05:11:57.929Z; gaps=0 |
| FRAX | futures | Aster | FRAXUSDT | FRAX | USDT | 2 | 2 | 0 | — | — | 2 | 1 | 2026-12-08 00:00:00.000Z – 2026-12-17 05:11:57.929Z; gaps=0 |
| FRAX | futures | Aster | FRAXUSDT | FRAX | USDT | 3 | 2 | 0 | — | — | 2 | 0 | 2026-12-08 00:00:00.000Z – 2026-12-17 05:11:57.929Z; gaps=0 |
| FRAX | futures | Binance | FRAXUSDT | FRAX | USDT | 2 | 2 | 31 | 2026-12-14 22:48:04.000Z | 2026-12-17 00:30:24.000Z | 0 | 0 | 2026-12-08 00:00:00.000Z – 2026-12-17 05:11:57.929Z; gaps=0 |
| FRAX | futures | Binance | FRAXUSDT | FRAX | USDT | 3 | 6 | 4402 | 2026-12-12 13:31:55.000Z | 2026-12-17 05:09:56.000Z | 0 | 0 | 2026-12-08 00:00:00.000Z – 2026-12-17 05:11:57.929Z; gaps=0 |
| FRAX | futures | BingX | FRAX-USDT | FRAX | USDT | 2 | 2 | 0 | — | — | 2 | 0 | 2026-12-08 00:00:00.000Z – 2026-12-17 05:11:57.929Z; gaps=0 |
| FRAX | futures | BingX | FRAX-USDT | FRAX | USDT | 3 | 70 | 58572 | 2026-12-08 00:00:42.000Z | 2026-12-17 05:11:36.000Z | 0 | 1 | 2026-12-08 00:00:00.000Z – 2026-12-17 05:11:57.929Z; gaps=0 |
| FRAX | futures | Bitget | FRAXUSDT_UMCBL | FRAX | USDT | 2 | 2 | 3 | 2026-12-16 00:41:38.000Z | 2026-12-16 10:31:32.000Z | 1 | 0 | 2026-12-08 00:00:00.000Z – 2026-12-17 05:11:57.929Z; gaps=0 |
| FRAX | futures | Bitget | FRAXUSDT_UMCBL | FRAX | USDT | 3 | 2 | 0 | — | — | 2 | 0 | 2026-12-08 00:00:00.000Z – 2026-12-17 05:11:57.929Z; gaps=0 |
| FRAX | futures | Bitunix | FRAXUSDT | FRAX | USDT | 2 | 2 | 0 | — | — | 2 | 0 | 2026-12-08 00:00:00.000Z – 2026-12-17 05:11:57.929Z; gaps=0 |
| FRAX | futures | Bitunix | FRAXUSDT | FRAX | USDT | 3 | 8 | 6346 | 2026-12-08 00:09:41.000Z | 2026-12-17 05:09:02.000Z | 0 | 0 | 2026-12-08 00:00:00.000Z – 2026-12-17 05:11:57.929Z; gaps=0 |
| FRAX | futures | Crypto.com | FRAXUSD-PERP | FRAX | USD | 2 | 2 | 0 | — | — | 2 | 0 | 2026-12-08 00:00:00.000Z – 2026-12-17 05:11:57.929Z; gaps=0 |
| FRAX | futures | Crypto.com | FRAXUSD-PERP | FRAX | USD | 3 | 2 | 0 | — | — | 2 | 0 | 2026-12-08 00:00:00.000Z – 2026-12-17 05:11:57.929Z; gaps=0 |
| FRAX | futures | Gate | FRAX_USDT | FRAX | USDT | 2 | 2 | 0 | — | — | 2 | 0 | 2026-12-08 00:00:00.000Z – 2026-12-17 05:11:57.929Z; gaps=0 |
| FRAX | futures | Gate | FRAX_USDT | FRAX | USDT | 3 | 2 | 0 | — | — | 2 | 0 | 2026-12-08 00:00:00.000Z – 2026-12-17 05:11:57.929Z; gaps=0 |
| FRAX | futures | Hotcoin | FRAXUSDT | FRAX | USDT | 2 | 2 | 0 | — | — | 2 | 0 | 2026-12-08 00:00:00.000Z – 2026-12-17 05:11:57.929Z; gaps=0 |
| FRAX | futures | Hotcoin | FRAXUSDT | FRAX | USDT | 3 | 2 | 0 | — | — | 2 | 0 | 2026-12-08 00:00:00.000Z – 2026-12-17 05:11:57.929Z; gaps=0 |
| FRAX | futures | KuCoin | FRAXUSDTM | FRAX | USDT | 2 | 2 | 0 | — | — | 2 | 0 | 2026-12-08 00:00:00.000Z – 2026-12-17 05:11:57.929Z; gaps=0 |
| FRAX | futures | KuCoin | FRAXUSDTM | FRAX | USDT | 3 | 2 | 0 | — | — | 2 | 0 | 2026-12-08 00:00:00.000Z – 2026-12-17 05:11:57.929Z; gaps=0 |
| FRAX | futures | LBank | FRAXUSDT | FRAX | USDT | 2 | 2 | 0 | — | — | 2 | 0 | 2026-12-08 00:00:00.000Z – 2026-12-17 05:11:57.929Z; gaps=0 |
| FRAX | futures | LBank | FRAXUSDT | FRAX | USDT | 3 | 18 | 14239 | 2026-12-08 00:07:56.000Z | 2026-12-17 05:11:43.000Z | 0 | 0 | 2026-12-08 00:00:00.000Z – 2026-12-17 05:11:57.929Z; gaps=0 |
| FRAX | futures | MEXC | FRAX_USDT | FRAX | USDT | 2 | 2 | 0 | — | — | 2 | 0 | 2026-12-08 00:00:00.000Z – 2026-12-17 05:11:57.929Z; gaps=0 |
| FRAX | futures | MEXC | FRAX_USDT | FRAX | USDT | 3 | 2 | 55 | 2026-12-14 22:49:48.000Z | 2026-12-17 02:20:47.000Z | 0 | 0 | 2026-12-08 00:00:00.000Z – 2026-12-17 05:11:57.929Z; gaps=0 |
| GATO | futures | BingX | GATO-USDT | GATO | USDT | 2 | 2 | 0 | — | — | 2 | 0 | 2026-12-08 00:00:00.000Z – 2026-12-17 05:11:57.929Z; gaps=0 |
| GATO | futures | BingX | GATO-USDT | GATO | USDT | 3 | 2 | 0 | — | — | 2 | 0 | 2026-12-08 00:00:00.000Z – 2026-12-17 05:11:57.929Z; gaps=0 |
| ICE (ICEBERG) | futures | BingX | ICE-USDT | ICEBERG | USDT | 2 | 2 | 0 | — | — | 2 | 0 | 2026-12-08 00:00:00.000Z – 2026-12-17 05:11:57.929Z; gaps=0 |
| ICE (ICEBERG) | futures | BingX | ICE-USDT | ICEBERG | USDT | 3 | 2 | 0 | — | — | 2 | 0 | 2026-12-08 00:00:00.000Z – 2026-12-17 05:11:57.929Z; gaps=0 |
| MONTRA | futures | BingX | MONTRA-USDT | MONTRA | USDT | 2 | 2 | 0 | — | — | 2 | 0 | 2026-12-08 00:00:00.000Z – 2026-12-17 05:11:57.929Z; gaps=0 |
| MONTRA | futures | BingX | MONTRA-USDT | MONTRA | USDT | 3 | 2 | 0 | — | — | 2 | 0 | 2026-12-08 00:00:00.000Z – 2026-12-17 05:11:57.929Z; gaps=0 |
| MONTRA | futures | LBank | MONTRAUSDT | MONTRA | USDT | 2 | 2 | 0 | — | — | 2 | 0 | 2026-12-08 00:00:00.000Z – 2026-12-17 05:11:57.929Z; gaps=0 |
| MONTRA | futures | LBank | MONTRAUSDT | MONTRA | USDT | 3 | 2 | 0 | — | — | 2 | 0 | 2026-12-08 00:00:00.000Z – 2026-12-17 05:11:57.929Z; gaps=0 |
| MONTRA | futures | MEXC | MONTRA_USDT | MONTRA | USDT | 2 | 2 | 0 | — | — | 2 | 0 | 2026-12-08 00:00:00.000Z – 2026-12-17 05:11:57.929Z; gaps=0 |
| MONTRA | futures | MEXC | MONTRA_USDT | MONTRA | USDT | 3 | 2 | 0 | — | — | 2 | 0 | 2026-12-08 00:00:00.000Z – 2026-12-17 05:11:57.929Z; gaps=0 |
| NAIWA (奶蛙) | futures | BingX | 奶蛙-USDT | NAIWA | USDT | 2 | 2 | 0 | — | — | 2 | 0 | 2026-12-08 00:00:00.000Z – 2026-12-17 05:11:57.929Z; gaps=0 |
| NAIWA (奶蛙) | futures | BingX | 奶蛙-USDT | NAIWA | USDT | 3 | 2 | 0 | — | — | 2 | 0 | 2026-12-08 00:00:00.000Z – 2026-12-17 05:11:57.929Z; gaps=0 |
| NAIWA (奶蛙) | futures | MEXC | NAIWA_USDT | NAIWA | USDT | 2 | 2 | 0 | — | — | 2 | 0 | 2026-12-08 00:00:00.000Z – 2026-12-17 05:11:57.929Z; gaps=0 |
| NAIWA (奶蛙) | futures | MEXC | NAIWA_USDT | NAIWA | USDT | 3 | 2 | 0 | — | — | 2 | 0 | 2026-12-08 00:00:00.000Z – 2026-12-17 05:11:57.929Z; gaps=0 |
| NOT | futures | Aster | NOTUSDT | NOT | USDT | 2 | 2 | 0 | — | — | 2 | 0 | 2026-12-08 00:00:00.000Z – 2026-12-17 05:11:57.929Z; gaps=0 |
| NOT | futures | Aster | NOTUSDT | NOT | USDT | 3 | 2 | 0 | — | — | 2 | 0 | 2026-12-08 00:00:00.000Z – 2026-12-17 05:11:57.929Z; gaps=0 |
| NOT | futures | Binance | NOTUSDT | NOT | USDT | 2 | 2 | 7 | 2026-12-17 02:43:09.000Z | 2026-12-17 05:00:27.000Z | 1 | 0 | 2026-12-08 00:00:00.000Z – 2026-12-17 05:11:57.929Z; gaps=0 |
| NOT | futures | Binance | NOTUSDT | NOT | USDT | 3 | 2 | 209 | 2026-12-08 00:16:41.000Z | 2026-12-17 05:11:00.000Z | 0 | 0 | 2026-12-08 00:00:00.000Z – 2026-12-17 05:11:57.929Z; gaps=0 |
| NOT | futures | BingX | NOT-USDC | NOT | USDC | 2 | 2 | 0 | — | — | 2 | 0 | 2026-12-08 00:00:00.000Z – 2026-12-17 05:11:57.929Z; gaps=0 |
| NOT | futures | BingX | NOT-USDC | NOT | USDC | 3 | 2 | 0 | — | — | 2 | 0 | 2026-12-08 00:00:00.000Z – 2026-12-17 05:11:57.929Z; gaps=0 |
| NOT | futures | BingX | NOT-USDT | NOT | USDT | 2 | 2 | 0 | — | — | 2 | 0 | 2026-12-08 00:00:00.000Z – 2026-12-17 05:11:57.929Z; gaps=0 |
| NOT | futures | BingX | NOT-USDT | NOT | USDT | 3 | 128 | 104794 | 2026-12-08 00:00:07.000Z | 2026-12-17 05:11:38.000Z | 0 | 0 | 2026-12-08 00:00:00.000Z – 2026-12-17 05:11:57.929Z; gaps=0 |
| NOT | futures | Bitget | NOTUSDT_UMCBL | NOT | USDT | 2 | 2 | 0 | — | — | 2 | 0 | 2026-12-08 00:00:00.000Z – 2026-12-17 05:11:57.929Z; gaps=0 |
| NOT | futures | Bitget | NOTUSDT_UMCBL | NOT | USDT | 3 | 2 | 0 | — | — | 2 | 0 | 2026-12-08 00:00:00.000Z – 2026-12-17 05:11:57.929Z; gaps=0 |
| NOT | futures | Bitunix | NOTUSDT | NOT | USDT | 2 | 2 | 0 | — | — | 2 | 0 | 2026-12-08 00:00:00.000Z – 2026-12-17 05:11:57.929Z; gaps=0 |
| NOT | futures | Bitunix | NOTUSDT | NOT | USDT | 3 | 4 | 3452 | 2026-12-08 00:01:17.000Z | 2026-12-17 02:28:22.000Z | 0 | 0 | 2026-12-08 00:00:00.000Z – 2026-12-17 05:11:57.929Z; gaps=0 |
| NOT | futures | Bybit | NOTPERP | NOT | USDC | 2 | 2 | 0 | — | — | 2 | 0 | 2026-12-08 00:00:00.000Z – 2026-12-17 05:11:57.929Z; gaps=0 |
| NOT | futures | Bybit | NOTPERP | NOT | USDC | 3 | 2 | 0 | — | — | 2 | 0 | 2026-12-08 00:00:00.000Z – 2026-12-17 05:11:57.929Z; gaps=0 |
| NOT | futures | Bybit | NOTUSDT | NOT | USDT | 2 | 2 | 3 | 2026-12-17 03:25:07.000Z | 2026-12-17 04:58:19.000Z | 1 | 0 | 2026-12-08 00:00:00.000Z – 2026-12-17 05:11:57.929Z; gaps=0 |
| NOT | futures | Bybit | NOTUSDT | NOT | USDT | 3 | 2 | 45 | 2026-12-13 17:33:29.000Z | 2026-12-17 04:52:46.000Z | 0 | 0 | 2026-12-08 00:00:00.000Z – 2026-12-17 05:11:57.929Z; gaps=0 |
| NOT | futures | Crypto.com | NOTUSD-PERP | NOT | USD | 2 | 2 | 0 | — | — | 2 | 0 | 2026-12-08 00:00:00.000Z – 2026-12-17 05:11:57.929Z; gaps=0 |
| NOT | futures | Crypto.com | NOTUSD-PERP | NOT | USD | 3 | 2 | 0 | — | — | 2 | 0 | 2026-12-08 00:00:00.000Z – 2026-12-17 05:11:57.929Z; gaps=0 |
| NOT | futures | Gate | NOT_USDT | NOT | USDT | 2 | 2 | 2 | 2026-12-17 02:36:44.000Z | 2026-12-17 04:52:08.000Z | 1 | 0 | 2026-12-08 00:00:00.000Z – 2026-12-17 05:11:57.929Z; gaps=0 |
| NOT | futures | Gate | NOT_USDT | NOT | USDT | 3 | 2 | 0 | — | — | 2 | 0 | 2026-12-08 00:00:00.000Z – 2026-12-17 05:11:57.929Z; gaps=0 |
| NOT | futures | Hotcoin | NOTUSDT | NOT | USDT | 2 | 2 | 0 | — | — | 2 | 0 | 2026-12-08 00:00:00.000Z – 2026-12-17 05:11:57.929Z; gaps=0 |
| NOT | futures | Hotcoin | NOTUSDT | NOT | USDT | 3 | 2 | 0 | — | — | 2 | 0 | 2026-12-08 00:00:00.000Z – 2026-12-17 05:11:57.929Z; gaps=0 |
| NOT | futures | Hyperliquid | NOT-USD | NOT | USD | 2 | 2 | 0 | — | — | 2 | 0 | 2026-12-08 00:00:00.000Z – 2026-12-17 05:11:57.929Z; gaps=0 |
| NOT | futures | Hyperliquid | NOT-USD | NOT | USD | 3 | 2 | 0 | — | — | 2 | 0 | 2026-12-08 00:00:00.000Z – 2026-12-17 05:11:57.929Z; gaps=0 |
| NOT | futures | Kraken | PF_NOTUSD | NOT | USDT | 2 | 2 | 0 | — | — | 2 | 0 | 2026-12-08 00:00:00.000Z – 2026-12-17 05:11:57.929Z; gaps=0 |
| NOT | futures | Kraken | PF_NOTUSD | NOT | USDT | 3 | 2 | 0 | — | — | 2 | 0 | 2026-12-08 00:00:00.000Z – 2026-12-17 05:11:57.929Z; gaps=0 |
| NOT | futures | KuCoin | NOTUSDTM | NOT | USDT | 2 | 2 | 0 | — | — | 2 | 0 | 2026-12-08 00:00:00.000Z – 2026-12-17 05:11:57.929Z; gaps=0 |
| NOT | futures | KuCoin | NOTUSDTM | NOT | USDT | 3 | 2 | 0 | — | — | 2 | 0 | 2026-12-08 00:00:00.000Z – 2026-12-17 05:11:57.929Z; gaps=0 |
| NOT | futures | LBank | NOTUSDT | NOT | USDT | 2 | 2 | 0 | — | — | 2 | 0 | 2026-12-08 00:00:00.000Z – 2026-12-17 05:11:57.929Z; gaps=0 |
| NOT | futures | LBank | NOTUSDT | NOT | USDT | 3 | 72 | 62182 | 2026-12-08 00:00:12.000Z | 2026-12-17 05:01:09.000Z | 0 | 1 | 2026-12-08 00:00:00.000Z – 2026-12-17 05:11:57.929Z; gaps=0 |
| NOT | futures | MEXC | NOT_USDT | NOT | USDT | 2 | 2 | 0 | — | — | 2 | 0 | 2026-12-08 00:00:00.000Z – 2026-12-17 05:11:57.929Z; gaps=0 |
| NOT | futures | MEXC | NOT_USDT | NOT | USDT | 3 | 2 | 1425 | 2026-12-08 00:05:40.000Z | 2026-12-17 05:01:40.000Z | 0 | 0 | 2026-12-08 00:00:00.000Z – 2026-12-17 05:11:57.929Z; gaps=0 |
| NOT | futures | OKX | NOT-USDT-SWAP | NOT | USDT | 2 | 2 | 2 | 2026-12-17 02:44:33.000Z | 2026-12-17 04:00:08.000Z | 1 | 0 | 2026-12-08 00:00:00.000Z – 2026-12-17 05:11:57.929Z; gaps=0 |
| NOT | futures | OKX | NOT-USDT-SWAP | NOT | USDT | 3 | 2 | 3 | 2026-12-17 02:31:48.000Z | 2026-12-17 04:41:46.000Z | 1 | 0 | 2026-12-08 00:00:00.000Z – 2026-12-17 05:11:57.929Z; gaps=0 |
| NOT | futures | WhiteBIT | NOT_PERP | NOT | USDT | 2 | 2 | 0 | — | — | 2 | 0 | 2026-12-08 00:00:00.000Z – 2026-12-17 05:11:57.929Z; gaps=0 |
| NOT | futures | WhiteBIT | NOT_PERP | NOT | USDT | 3 | 2 | 7 | 2026-12-12 00:48:45.000Z | 2026-12-17 05:07:37.000Z | 0 | 0 | 2026-12-08 00:00:00.000Z – 2026-12-17 05:11:57.929Z; gaps=0 |
| POWER | futures | Aster | POWERUSDT | POWER | USDT | 2 | 2 | 0 | — | — | 2 | 0 | 2026-12-08 00:00:00.000Z – 2026-12-17 05:11:57.929Z; gaps=0 |
| POWER | futures | Aster | POWERUSDT | POWER | USDT | 3 | 2 | 9 | 2026-12-10 23:27:11.000Z | 2026-12-16 23:04:39.000Z | 0 | 0 | 2026-12-08 00:00:00.000Z – 2026-12-17 05:11:57.929Z; gaps=0 |
| POWER | futures | Binance | POWERUSDT | POWER | USDT | 2 | 2 | 97 | 2026-12-08 01:50:59.000Z | 2026-12-16 18:01:01.000Z | 0 | 0 | 2026-12-08 00:00:00.000Z – 2026-12-17 05:11:57.929Z; gaps=0 |
| POWER | futures | Binance | POWERUSDT | POWER | USDT | 3 | 22 | 16554 | 2026-12-08 00:00:37.000Z | 2026-12-17 04:21:06.000Z | 0 | 0 | 2026-12-08 00:00:00.000Z – 2026-12-17 05:11:57.929Z; gaps=0 |
| POWER | futures | BingX | POWER-USDT | POWER | USDT | 2 | 2 | 0 | — | — | 2 | 0 | 2026-12-08 00:00:00.000Z – 2026-12-17 05:11:57.929Z; gaps=0 |
| POWER | futures | BingX | POWER-USDT | POWER | USDT | 3 | 84 | 68804 | 2026-12-08 00:00:45.000Z | 2026-12-17 05:11:38.000Z | 0 | 0 | 2026-12-08 00:00:00.000Z – 2026-12-17 05:11:57.929Z; gaps=0 |
| POWER | futures | Bitget | POWERUSDT_UMCBL | POWER | USDT | 2 | 2 | 6 | 2026-12-09 03:22:57.000Z | 2026-12-13 04:40:28.000Z | 1 | 0 | 2026-12-08 00:00:00.000Z – 2026-12-17 05:11:57.929Z; gaps=0 |
| POWER | futures | Bitget | POWERUSDT_UMCBL | POWER | USDT | 3 | 2 | 9 | 2026-12-10 15:33:10.000Z | 2026-12-11 10:17:20.000Z | 1 | 0 | 2026-12-08 00:00:00.000Z – 2026-12-17 05:11:57.929Z; gaps=0 |
| POWER | futures | Bitunix | POWERUSDT | POWER | USDT | 2 | 2 | 0 | — | — | 2 | 0 | 2026-12-08 00:00:00.000Z – 2026-12-17 05:11:57.929Z; gaps=0 |
| POWER | futures | Bitunix | POWERUSDT | POWER | USDT | 3 | 6 | 3323 | 2026-12-09 08:55:39.000Z | 2026-12-14 22:23:56.000Z | 1 | 0 | 2026-12-08 00:00:00.000Z – 2026-12-17 05:11:57.929Z; gaps=0 |
| POWER | futures | Bybit | POWERUSDT | POWER | USDT | 2 | 2 | 14 | 2026-12-09 08:55:34.000Z | 2026-12-16 21:45:32.000Z | 0 | 0 | 2026-12-08 00:00:00.000Z – 2026-12-17 05:11:57.929Z; gaps=0 |
| POWER | futures | Bybit | POWERUSDT | POWER | USDT | 3 | 2 | 380 | 2026-12-08 00:30:38.000Z | 2026-12-17 04:41:48.000Z | 0 | 0 | 2026-12-08 00:00:00.000Z – 2026-12-17 05:11:57.929Z; gaps=0 |
| POWER | futures | Gate | POWER_USDT | POWER | USDT | 2 | 2 | 3 | 2026-12-16 12:59:03.000Z | 2026-12-17 01:17:31.000Z | 1 | 0 | 2026-12-08 00:00:00.000Z – 2026-12-17 05:11:57.929Z; gaps=0 |
| POWER | futures | Gate | POWER_USDT | POWER | USDT | 3 | 2 | 113 | 2026-12-10 18:15:32.000Z | 2026-12-17 05:02:57.000Z | 0 | 0 | 2026-12-08 00:00:00.000Z – 2026-12-17 05:11:57.929Z; gaps=0 |
| POWER | futures | Hotcoin | POWERUSDT | POWER | USDT | 2 | 2 | 0 | — | — | 2 | 0 | 2026-12-08 00:00:00.000Z – 2026-12-17 05:11:57.929Z; gaps=0 |
| POWER | futures | Hotcoin | POWERUSDT | POWER | USDT | 3 | 2 | 0 | — | — | 2 | 0 | 2026-12-08 00:00:00.000Z – 2026-12-17 05:11:57.929Z; gaps=0 |
| POWER | futures | KuCoin | POWERUSDTM | POWER | USDT | 2 | 2 | 0 | — | — | 2 | 0 | 2026-12-08 00:00:00.000Z – 2026-12-17 05:11:57.929Z; gaps=0 |
| POWER | futures | KuCoin | POWERUSDTM | POWER | USDT | 3 | 2 | 0 | — | — | 2 | 0 | 2026-12-08 00:00:00.000Z – 2026-12-17 05:11:57.929Z; gaps=0 |
| POWER | futures | LBank | POWERUSDT | POWER | USDT | 2 | 2 | 0 | — | — | 2 | 0 | 2026-12-08 00:00:00.000Z – 2026-12-17 05:11:57.929Z; gaps=0 |
| POWER | futures | LBank | POWERUSDT | POWER | USDT | 3 | 4 | 2672 | 2026-12-08 00:15:32.000Z | 2026-12-17 04:54:07.000Z | 0 | 0 | 2026-12-08 00:00:00.000Z – 2026-12-17 05:11:57.929Z; gaps=0 |
| POWER | futures | MEXC | POWER_USDT | POWER | USDT | 2 | 2 | 0 | — | — | 2 | 0 | 2026-12-08 00:00:00.000Z – 2026-12-17 05:11:57.929Z; gaps=0 |
| POWER | futures | MEXC | POWER_USDT | POWER | USDT | 3 | 2 | 65 | 2026-12-08 01:04:26.000Z | 2026-12-17 04:39:30.000Z | 0 | 0 | 2026-12-08 00:00:00.000Z – 2026-12-17 05:11:57.929Z; gaps=0 |
| SENT | futures | Aster | SENTUSDT | SENT | USDT | 2 | 2 | 0 | — | — | 2 | 0 | 2026-12-08 00:00:00.000Z – 2026-12-17 05:11:57.929Z; gaps=0 |
| SENT | futures | Aster | SENTUSDT | SENT | USDT | 3 | 2 | 1 | 2026-12-11 09:55:27.000Z | 2026-12-11 09:55:27.000Z | 1 | 0 | 2026-12-08 00:00:00.000Z – 2026-12-17 05:11:57.929Z; gaps=0 |
| SENT | futures | Binance | SENTUSDT | SENT | USDT | 2 | 2 | 4 | 2026-12-08 15:00:55.000Z | 2026-12-15 05:16:59.000Z | 0 | 0 | 2026-12-08 00:00:00.000Z – 2026-12-17 05:11:57.929Z; gaps=0 |
| SENT | futures | Binance | SENTUSDT | SENT | USDT | 3 | 2 | 877 | 2026-12-08 00:12:15.000Z | 2026-12-17 05:02:56.000Z | 0 | 0 | 2026-12-08 00:00:00.000Z – 2026-12-17 05:11:57.929Z; gaps=0 |
| SENT | futures | BingX | SENT-USDT | SENT | USDT | 2 | 2 | 0 | — | — | 2 | 0 | 2026-12-08 00:00:00.000Z – 2026-12-17 05:11:57.929Z; gaps=0 |
| SENT | futures | BingX | SENT-USDT | SENT | USDT | 3 | 68 | 56860 | 2026-12-08 00:00:45.000Z | 2026-12-17 05:11:38.000Z | 0 | 0 | 2026-12-08 00:00:00.000Z – 2026-12-17 05:11:57.929Z; gaps=0 |
| SENT | futures | Bitget | SENTUSDT_UMCBL | SENT | USDT | 2 | 2 | 0 | — | — | 2 | 0 | 2026-12-08 00:00:00.000Z – 2026-12-17 05:11:57.929Z; gaps=0 |
| SENT | futures | Bitget | SENTUSDT_UMCBL | SENT | USDT | 3 | 2 | 0 | — | — | 2 | 0 | 2026-12-08 00:00:00.000Z – 2026-12-17 05:11:57.929Z; gaps=0 |
| SENT | futures | Bitunix | SENTUSDT | SENT | USDT | 2 | 2 | 0 | — | — | 2 | 0 | 2026-12-08 00:00:00.000Z – 2026-12-17 05:11:57.929Z; gaps=0 |
| SENT | futures | Bitunix | SENTUSDT | SENT | USDT | 3 | 628 | 623502 | 2026-12-08 00:20:37.000Z | 2026-12-17 05:11:40.000Z | 0 | 7 | 2026-12-08 00:00:00.000Z – 2026-12-17 05:11:57.929Z; gaps=0 |
| SENT | futures | Bybit | SENTUSDT | SENT | USDT | 2 | 2 | 41 | 2026-12-08 04:18:27.000Z | 2026-12-14 21:57:41.000Z | 1 | 0 | 2026-12-08 00:00:00.000Z – 2026-12-17 05:11:57.929Z; gaps=0 |
| SENT | futures | Bybit | SENTUSDT | SENT | USDT | 3 | 134 | 109515 | 2026-12-08 00:00:03.000Z | 2026-12-17 04:28:20.000Z | 0 | 0 | 2026-12-08 00:00:00.000Z – 2026-12-17 05:11:57.929Z; gaps=0 |
| SENT | futures | Crypto.com | SENTUSD-PERP | SENT | USD | 2 | 2 | 0 | — | — | 2 | 0 | 2026-12-08 00:00:00.000Z – 2026-12-17 05:11:57.929Z; gaps=0 |
| SENT | futures | Crypto.com | SENTUSD-PERP | SENT | USD | 3 | 2 | 0 | — | — | 2 | 0 | 2026-12-08 00:00:00.000Z – 2026-12-17 05:11:57.929Z; gaps=0 |
| SENT | futures | Gate | SENT_USDT | SENT | USDT | 2 | 2 | 0 | — | — | 2 | 0 | 2026-12-08 00:00:00.000Z – 2026-12-17 05:11:57.929Z; gaps=0 |
| SENT | futures | Gate | SENT_USDT | SENT | USDT | 3 | 2 | 0 | — | — | 2 | 0 | 2026-12-08 00:00:00.000Z – 2026-12-17 05:11:57.929Z; gaps=0 |
| SENT | futures | Hotcoin | SENTUSDT | SENT | USDT | 2 | 2 | 0 | — | — | 2 | 0 | 2026-12-08 00:00:00.000Z – 2026-12-17 05:11:57.929Z; gaps=0 |
| SENT | futures | Hotcoin | SENTUSDT | SENT | USDT | 3 | 2 | 0 | — | — | 2 | 0 | 2026-12-08 00:00:00.000Z – 2026-12-17 05:11:57.929Z; gaps=0 |
| SENT | futures | KuCoin | SENTUSDTM | SENT | USDT | 2 | 2 | 0 | — | — | 2 | 0 | 2026-12-08 00:00:00.000Z – 2026-12-17 05:11:57.929Z; gaps=0 |
| SENT | futures | KuCoin | SENTUSDTM | SENT | USDT | 3 | 2 | 780 | 2026-12-09 14:27:54.000Z | 2026-12-17 04:41:22.000Z | 0 | 0 | 2026-12-08 00:00:00.000Z – 2026-12-17 05:11:57.929Z; gaps=0 |
| SENT | futures | LBank | SENTUSDT | SENT | USDT | 2 | 2 | 0 | — | — | 2 | 0 | 2026-12-08 00:00:00.000Z – 2026-12-17 05:11:57.929Z; gaps=0 |
| SENT | futures | LBank | SENTUSDT | SENT | USDT | 3 | 66 | 55840 | 2026-12-08 00:08:26.000Z | 2026-12-17 05:11:43.000Z | 0 | 0 | 2026-12-08 00:00:00.000Z – 2026-12-17 05:11:57.929Z; gaps=0 |
| SENT | futures | MEXC | SENT_USDT | SENT | USDT | 2 | 2 | 0 | — | — | 2 | 0 | 2026-12-08 00:00:00.000Z – 2026-12-17 05:11:57.929Z; gaps=0 |
| SENT | futures | MEXC | SENT_USDT | SENT | USDT | 3 | 2 | 116 | 2026-12-08 02:33:52.000Z | 2026-12-16 23:27:31.000Z | 0 | 0 | 2026-12-08 00:00:00.000Z – 2026-12-17 05:11:57.929Z; gaps=0 |
| SENT | futures | OKX | SENT-USDT-SWAP | SENT | USDT | 2 | 2 | 1 | 2026-12-08 02:28:46.000Z | 2026-12-08 02:28:46.000Z | 1 | 0 | 2026-12-08 00:00:00.000Z – 2026-12-17 05:11:57.929Z; gaps=0 |
| SENT | futures | OKX | SENT-USDT-SWAP | SENT | USDT | 3 | 2 | 252 | 2026-12-08 03:01:41.000Z | 2026-12-16 11:10:56.000Z | 0 | 0 | 2026-12-08 00:00:00.000Z – 2026-12-17 05:11:57.929Z; gaps=0 |
| SENT | futures | WhiteBIT | SENT_PERP | SENT | USDT | 2 | 2 | 0 | — | — | 2 | 0 | 2026-12-08 00:00:00.000Z – 2026-12-17 05:11:57.929Z; gaps=0 |
| SENT | futures | WhiteBIT | SENT_PERP | SENT | USDT | 3 | 2 | 82 | 2026-12-08 02:53:40.000Z | 2026-12-17 04:52:16.000Z | 0 | 0 | 2026-12-08 00:00:00.000Z – 2026-12-17 05:11:57.929Z; gaps=0 |
| VRAX | futures | BingX | VRAX-USDT | VRAX | USDT | 2 | 2 | 0 | — | — | 2 | 1 | 2026-12-08 00:00:00.000Z – 2026-12-17 05:11:57.929Z; gaps=0 |
| VRAX | futures | BingX | VRAX-USDT | VRAX | USDT | 3 | 2 | 0 | — | — | 2 | 0 | 2026-12-08 00:00:00.000Z – 2026-12-17 05:11:57.929Z; gaps=0 |
| AEON | spot | Binance Alpha | AEON_USDC | AEON | USDC | 2 | 2 | 0 | — | — | 2 | 0 | 2026-12-08 00:00:00.000Z – 2026-12-17 05:11:57.929Z; gaps=0 |
| AEON | spot | Binance Alpha | AEON_USDC | AEON | USDC | 3 | 2 | 0 | — | — | 2 | 0 | 2026-12-08 00:00:00.000Z – 2026-12-17 05:11:57.929Z; gaps=0 |
| AEON | spot | Binance Alpha | AEON_USDT | AEON | USDT | 2 | 2 | 0 | — | — | 2 | 0 | 2026-12-08 00:00:00.000Z – 2026-12-17 05:11:57.929Z; gaps=0 |
| AEON | spot | Binance Alpha | AEON_USDT | AEON | USDT | 3 | 2 | 0 | — | — | 2 | 0 | 2026-12-08 00:00:00.000Z – 2026-12-17 05:11:57.929Z; gaps=0 |
| AEON | spot | Bitget | AEONUSDT | AEON | USDT | 2 | 2 | 0 | — | — | 2 | 0 | 2026-12-08 00:00:00.000Z – 2026-12-17 05:11:57.929Z; gaps=0 |
| AEON | spot | Bitget | AEONUSDT | AEON | USDT | 3 | 2 | 1 | 2026-12-15 19:27:09.000Z | 2026-12-15 19:27:09.000Z | 1 | 0 | 2026-12-08 00:00:00.000Z – 2026-12-17 05:11:57.929Z; gaps=0 |
| AEON | spot | Gate | AEON_USDT | AEON | USDT | 2 | 2 | 0 | — | — | 2 | 0 | 2026-12-08 00:00:00.000Z – 2026-12-17 05:11:57.929Z; gaps=0 |
| AEON | spot | Gate | AEON_USDT | AEON | USDT | 3 | 2 | 2 | 2026-12-11 08:23:49.000Z | 2026-12-13 21:18:02.000Z | 1 | 0 | 2026-12-08 00:00:00.000Z – 2026-12-17 05:11:57.929Z; gaps=0 |
| AEON | spot | OKX | AEON-USDT | AEON | USDT | 2 | 2 | 0 | — | — | 2 | 0 | 2026-12-08 00:00:00.000Z – 2026-12-17 05:11:57.929Z; gaps=0 |
| AEON | spot | OKX | AEON-USDT | AEON | USDT | 3 | 2 | 482 | 2026-12-13 11:37:32.000Z | 2026-12-16 21:53:15.000Z | 0 | 0 | 2026-12-08 00:00:00.000Z – 2026-12-17 05:11:57.929Z; gaps=0 |
| AEON | spot | Upbit | AEON-USDT | AEON | USDT | 2 | 2 | 0 | — | — | 2 | 0 | 2026-12-08 00:00:00.000Z – 2026-12-17 05:11:57.929Z; gaps=0 |
| AEON | spot | Upbit | AEON-USDT | AEON | USDT | 3 | 2 | 0 | — | — | 2 | 0 | 2026-12-08 00:00:00.000Z – 2026-12-17 05:11:57.929Z; gaps=0 |
| ARK | spot | Binance | ARKUSDT | ARK | USDT | 2 | 2 | 0 | — | — | 2 | 0 | 2026-12-08 00:00:00.000Z – 2026-12-17 05:11:57.929Z; gaps=0 |
| ARK | spot | Binance | ARKUSDT | ARK | USDT | 3 | 2 | 12 | 2026-12-14 00:11:05.000Z | 2026-12-16 21:55:09.000Z | 0 | 0 | 2026-12-08 00:00:00.000Z – 2026-12-17 05:11:57.929Z; gaps=0 |
| ARK | spot | Crypto.com | ARK_USD | ARK | USD | 2 | 2 | 0 | — | — | 2 | 0 | 2026-12-08 00:00:00.000Z – 2026-12-17 05:11:57.929Z; gaps=0 |
| ARK | spot | Crypto.com | ARK_USD | ARK | USD | 3 | 2 | 1 | 2026-12-13 09:39:48.000Z | 2026-12-13 09:39:48.000Z | 1 | 0 | 2026-12-08 00:00:00.000Z – 2026-12-17 05:11:57.929Z; gaps=0 |
| ARK | spot | Gate | ARK_USDT | ARK | USDT | 2 | 2 | 0 | — | — | 2 | 0 | 2026-12-08 00:00:00.000Z – 2026-12-17 05:11:57.929Z; gaps=0 |
| ARK | spot | Gate | ARK_USDT | ARK | USDT | 3 | 2 | 3 | 2026-12-15 16:55:47.000Z | 2026-12-16 01:05:41.000Z | 1 | 0 | 2026-12-08 00:00:00.000Z – 2026-12-17 05:11:57.929Z; gaps=0 |
| ARK | spot | Upbit | ARK-KRW | ARK | KRW | 2 | 2 | 11 | 2026-12-08 15:23:56.000Z | 2026-12-15 15:13:28.000Z | 0 | 0 | 2026-12-08 00:00:00.000Z – 2026-12-17 05:11:57.929Z; gaps=0 |
| ARK | spot | Upbit | ARK-KRW | ARK | KRW | 3 | 2 | 299 | 2026-12-08 03:27:51.000Z | 2026-12-17 05:09:11.000Z | 0 | 0 | 2026-12-08 00:00:00.000Z – 2026-12-17 05:11:57.929Z; gaps=0 |
| B2 | spot | Binance Alpha | B2_USDC | B2 | USDC | 2 | 2 | 0 | — | — | 2 | 0 | 2026-12-08 00:00:00.000Z – 2026-12-17 05:11:57.929Z; gaps=0 |
| B2 | spot | Binance Alpha | B2_USDC | B2 | USDC | 3 | 2 | 0 | — | — | 2 | 0 | 2026-12-08 00:00:00.000Z – 2026-12-17 05:11:57.929Z; gaps=0 |
| B2 | spot | Binance Alpha | B2_USDT | B2 | USDT | 2 | 2 | 0 | — | — | 2 | 0 | 2026-12-08 00:00:00.000Z – 2026-12-17 05:11:57.929Z; gaps=0 |
| B2 | spot | Binance Alpha | B2_USDT | B2 | USDT | 3 | 2 | 0 | — | — | 2 | 0 | 2026-12-08 00:00:00.000Z – 2026-12-17 05:11:57.929Z; gaps=0 |
| B2 | spot | Bitget | B2USDT | B2 | USDT | 2 | 2 | 0 | — | — | 2 | 0 | 2026-12-08 00:00:00.000Z – 2026-12-17 05:11:57.929Z; gaps=0 |
| B2 | spot | Bitget | B2USDT | B2 | USDT | 3 | 2 | 0 | — | — | 2 | 0 | 2026-12-08 00:00:00.000Z – 2026-12-17 05:11:57.929Z; gaps=0 |
| B2 | spot | Gate | B2_USDT | B2 | USDT | 2 | 2 | 0 | — | — | 2 | 0 | 2026-12-08 00:00:00.000Z – 2026-12-17 05:11:57.929Z; gaps=0 |
| B2 | spot | Gate | B2_USDT | B2 | USDT | 3 | 2 | 0 | — | — | 2 | 0 | 2026-12-08 00:00:00.000Z – 2026-12-17 05:11:57.929Z; gaps=0 |
| B2 | spot | Kraken | B2/USD | B2 | USD | 2 | 2 | 0 | — | — | 2 | 0 | 2026-12-08 00:00:00.000Z – 2026-12-17 05:11:57.929Z; gaps=0 |
| B2 | spot | Kraken | B2/USD | B2 | USD | 3 | 2 | 0 | — | — | 2 | 0 | 2026-12-08 00:00:00.000Z – 2026-12-17 05:11:57.929Z; gaps=0 |
| BASED | spot | Binance Alpha | BASED_USDC | BASED | USDC | 2 | 2 | 0 | — | — | 2 | 0 | 2026-12-08 00:00:00.000Z – 2026-12-17 05:11:57.929Z; gaps=0 |
| BASED | spot | Binance Alpha | BASED_USDC | BASED | USDC | 3 | 2 | 0 | — | — | 2 | 0 | 2026-12-08 00:00:00.000Z – 2026-12-17 05:11:57.929Z; gaps=0 |
| BASED | spot | Binance Alpha | BASED_USDT | BASED | USDT | 2 | 2 | 0 | — | — | 2 | 0 | 2026-12-08 00:00:00.000Z – 2026-12-17 05:11:57.929Z; gaps=0 |
| BASED | spot | Binance Alpha | BASED_USDT | BASED | USDT | 3 | 2 | 0 | — | — | 2 | 0 | 2026-12-08 00:00:00.000Z – 2026-12-17 05:11:57.929Z; gaps=0 |
| BASED | spot | Bybit | BASEDUSDT | BASED | USDT | 2 | 2 | 0 | — | — | 2 | 0 | 2026-12-08 00:00:00.000Z – 2026-12-17 05:11:57.929Z; gaps=0 |
| BASED | spot | Bybit | BASEDUSDT | BASED | USDT | 3 | 2 | 1 | 2026-12-15 07:43:30.000Z | 2026-12-15 07:43:30.000Z | 1 | 0 | 2026-12-08 00:00:00.000Z – 2026-12-17 05:11:57.929Z; gaps=0 |
| BASED | spot | Crypto.com | BASED_USD | BASED | USD | 2 | 2 | 0 | — | — | 2 | 0 | 2026-12-08 00:00:00.000Z – 2026-12-17 05:11:57.929Z; gaps=0 |
| BASED | spot | Crypto.com | BASED_USD | BASED | USD | 3 | 2 | 0 | — | — | 2 | 0 | 2026-12-08 00:00:00.000Z – 2026-12-17 05:11:57.929Z; gaps=0 |
| BASED | spot | Kraken | BASED/USD | BASED | USD | 2 | 2 | 0 | — | — | 2 | 0 | 2026-12-08 00:00:00.000Z – 2026-12-17 05:11:57.929Z; gaps=0 |
| BASED | spot | Kraken | BASED/USD | BASED | USD | 3 | 2 | 0 | — | — | 2 | 0 | 2026-12-08 00:00:00.000Z – 2026-12-17 05:11:57.929Z; gaps=0 |
| BASED | spot | OKX | BASED-USDT | BASED | USDT | 2 | 2 | 0 | — | — | 2 | 0 | 2026-12-08 00:00:00.000Z – 2026-12-17 05:11:57.929Z; gaps=0 |
| BASED | spot | OKX | BASED-USDT | BASED | USDT | 3 | 2 | 35 | 2026-12-16 11:19:23.000Z | 2026-12-16 21:33:07.000Z | 1 | 0 | 2026-12-08 00:00:00.000Z – 2026-12-17 05:11:57.929Z; gaps=0 |
| CLO | spot | Binance Alpha | CLO_USDC | CLO | USDC | 2 | 2 | 0 | — | — | 2 | 0 | 2026-12-08 00:00:00.000Z – 2026-12-17 05:11:57.929Z; gaps=0 |
| CLO | spot | Binance Alpha | CLO_USDC | CLO | USDC | 3 | 2 | 0 | — | — | 2 | 0 | 2026-12-08 00:00:00.000Z – 2026-12-17 05:11:57.929Z; gaps=0 |
| CLO | spot | Binance Alpha | CLO_USDT | CLO | USDT | 2 | 2 | 0 | — | — | 2 | 0 | 2026-12-08 00:00:00.000Z – 2026-12-17 05:11:57.929Z; gaps=0 |
| CLO | spot | Binance Alpha | CLO_USDT | CLO | USDT | 3 | 2 | 0 | — | — | 2 | 0 | 2026-12-08 00:00:00.000Z – 2026-12-17 05:11:57.929Z; gaps=0 |
| EDEN (OPENEDEN) | spot | Binance | EDENUSDT | EDEN | USDT | 2 | 2 | 37 | 2026-12-08 07:05:26.000Z | 2026-12-16 21:53:43.000Z | 0 | 0 | 2026-12-08 00:00:00.000Z – 2026-12-17 05:11:57.929Z; gaps=0 |
| EDEN (OPENEDEN) | spot | Binance | EDENUSDT | EDEN | USDT | 3 | 2 | 149 | 2026-12-08 07:34:27.000Z | 2026-12-17 02:32:19.000Z | 0 | 0 | 2026-12-08 00:00:00.000Z – 2026-12-17 05:11:57.929Z; gaps=0 |
| EDEN (OPENEDEN) | spot | Bitget | EDENUSDT | EDEN | USDT | 2 | 2 | 0 | — | — | 2 | 0 | 2026-12-08 00:00:00.000Z – 2026-12-17 05:11:57.929Z; gaps=0 |
| EDEN (OPENEDEN) | spot | Bitget | EDENUSDT | EDEN | USDT | 3 | 2 | 41 | 2026-12-08 14:17:00.000Z | 2026-12-16 10:00:19.000Z | 0 | 0 | 2026-12-08 00:00:00.000Z – 2026-12-17 05:11:57.929Z; gaps=0 |
| EDEN (OPENEDEN) | spot | Gate | EDEN_USDT | EDEN | USDT | 2 | 2 | 0 | — | — | 2 | 0 | 2026-12-08 00:00:00.000Z – 2026-12-17 05:11:57.929Z; gaps=0 |
| EDEN (OPENEDEN) | spot | Gate | EDEN_USDT | EDEN | USDT | 3 | 2 | 8 | 2026-12-08 20:23:11.000Z | 2026-12-16 15:30:29.000Z | 0 | 0 | 2026-12-08 00:00:00.000Z – 2026-12-17 05:11:57.929Z; gaps=0 |
| EDEN (OPENEDEN) | spot | Upbit | EDEN-USDT | EDEN | USDT | 2 | 2 | 0 | — | — | 2 | 0 | 2026-12-08 00:00:00.000Z – 2026-12-17 05:11:57.929Z; gaps=0 |
| EDEN (OPENEDEN) | spot | Upbit | EDEN-USDT | EDEN | USDT | 3 | 14 | 9395 | 2026-12-08 00:13:04.000Z | 2026-12-15 14:34:49.000Z | 1 | 0 | 2026-12-08 00:00:00.000Z – 2026-12-17 05:11:57.929Z; gaps=0 |
| FRAX | spot | Binance | FRAXUSDT | FRAX | USDT | 2 | 2 | 11 | 2026-12-15 21:14:01.000Z | 2026-12-17 01:02:03.000Z | 1 | 0 | 2026-12-08 00:00:00.000Z – 2026-12-17 05:11:57.929Z; gaps=0 |
| FRAX | spot | Binance | FRAXUSDT | FRAX | USDT | 3 | 2 | 29 | 2026-12-15 13:33:45.000Z | 2026-12-17 00:33:30.000Z | 1 | 0 | 2026-12-08 00:00:00.000Z – 2026-12-17 05:11:57.929Z; gaps=0 |
| FRAX | spot | Bybit | FRAXUSDT | FRAX | USDT | 2 | 2 | 0 | — | — | 2 | 0 | 2026-12-08 00:00:00.000Z – 2026-12-17 05:11:57.929Z; gaps=0 |
| FRAX | spot | Bybit | FRAXUSDT | FRAX | USDT | 3 | 2 | 0 | — | — | 2 | 0 | 2026-12-08 00:00:00.000Z – 2026-12-17 05:11:57.929Z; gaps=0 |
| FRAX | spot | Crypto.com | FRAX_USD | FRAX | USD | 2 | 2 | 0 | — | — | 2 | 0 | 2026-12-08 00:00:00.000Z – 2026-12-17 05:11:57.929Z; gaps=0 |
| FRAX | spot | Crypto.com | FRAX_USD | FRAX | USD | 3 | 2 | 0 | — | — | 2 | 0 | 2026-12-08 00:00:00.000Z – 2026-12-17 05:11:57.929Z; gaps=0 |
| FRAX | spot | Gate | FRAX_USDT | FRAX | USDT | 2 | 2 | 0 | — | — | 2 | 0 | 2026-12-08 00:00:00.000Z – 2026-12-17 05:11:57.929Z; gaps=0 |
| FRAX | spot | Gate | FRAX_USDT | FRAX | USDT | 3 | 2 | 1 | 2026-12-16 05:26:57.000Z | 2026-12-16 05:26:57.000Z | 1 | 0 | 2026-12-08 00:00:00.000Z – 2026-12-17 05:11:57.929Z; gaps=0 |
| NOT | spot | Binance | NOTUSDT | NOT | USDT | 2 | 2 | 16 | 2026-12-11 09:10:30.000Z | 2026-12-17 03:31:00.000Z | 0 | 0 | 2026-12-08 00:00:00.000Z – 2026-12-17 05:11:57.929Z; gaps=0 |
| NOT | spot | Binance | NOTUSDT | NOT | USDT | 3 | 2 | 47 | 2026-12-11 09:06:55.000Z | 2026-12-17 04:38:28.000Z | 0 | 0 | 2026-12-08 00:00:00.000Z – 2026-12-17 05:11:57.929Z; gaps=0 |
| NOT | spot | Bitget | NOTUSDT | NOT | USDT | 2 | 2 | 4 | 2026-12-17 02:40:12.000Z | 2026-12-17 03:43:27.000Z | 1 | 0 | 2026-12-08 00:00:00.000Z – 2026-12-17 05:11:57.929Z; gaps=0 |
| NOT | spot | Bitget | NOTUSDT | NOT | USDT | 3 | 2 | 0 | — | — | 2 | 0 | 2026-12-08 00:00:00.000Z – 2026-12-17 05:11:57.929Z; gaps=0 |
| NOT | spot | Bybit | NOTUSDT | NOT | USDT | 2 | 2 | 0 | — | — | 2 | 0 | 2026-12-08 00:00:00.000Z – 2026-12-17 05:11:57.929Z; gaps=0 |
| NOT | spot | Bybit | NOTUSDT | NOT | USDT | 3 | 2 | 7 | 2026-12-17 02:30:17.000Z | 2026-12-17 05:11:08.000Z | 1 | 0 | 2026-12-08 00:00:00.000Z – 2026-12-17 05:11:57.929Z; gaps=0 |
| NOT | spot | Crypto.com | NOT_USD | NOT | USD | 2 | 2 | 0 | — | — | 2 | 0 | 2026-12-08 00:00:00.000Z – 2026-12-17 05:11:57.929Z; gaps=0 |
| NOT | spot | Crypto.com | NOT_USD | NOT | USD | 3 | 2 | 0 | — | — | 2 | 0 | 2026-12-08 00:00:00.000Z – 2026-12-17 05:11:57.929Z; gaps=0 |
| NOT | spot | Crypto.com | NOT_USDT | NOT | USDT | 2 | 2 | 0 | — | — | 2 | 0 | 2026-12-08 00:00:00.000Z – 2026-12-17 05:11:57.929Z; gaps=0 |
| NOT | spot | Crypto.com | NOT_USDT | NOT | USDT | 3 | 2 | 0 | — | — | 2 | 0 | 2026-12-08 00:00:00.000Z – 2026-12-17 05:11:57.929Z; gaps=0 |
| NOT | spot | Gate | NOT_USDT | NOT | USDT | 2 | 2 | 1 | 2026-12-17 02:40:12.000Z | 2026-12-17 02:40:12.000Z | 1 | 0 | 2026-12-08 00:00:00.000Z – 2026-12-17 05:11:57.929Z; gaps=0 |
| NOT | spot | Gate | NOT_USDT | NOT | USDT | 3 | 2 | 0 | — | — | 2 | 0 | 2026-12-08 00:00:00.000Z – 2026-12-17 05:11:57.929Z; gaps=0 |
| NOT | spot | Kraken | NOT/USD | NOT | USD | 2 | 2 | 1 | 2026-12-17 02:30:18.000Z | 2026-12-17 02:30:18.000Z | 1 | 0 | 2026-12-08 00:00:00.000Z – 2026-12-17 05:11:57.929Z; gaps=0 |
| NOT | spot | Kraken | NOT/USD | NOT | USD | 3 | 2 | 7 | 2026-12-17 02:52:49.000Z | 2026-12-17 03:54:47.000Z | 1 | 0 | 2026-12-08 00:00:00.000Z – 2026-12-17 05:11:57.929Z; gaps=0 |
| NOT | spot | OKX | NOT-USDT | NOT | USDT | 2 | 2 | 3 | 2026-12-17 02:31:17.000Z | 2026-12-17 03:11:14.000Z | 1 | 0 | 2026-12-08 00:00:00.000Z – 2026-12-17 05:11:57.929Z; gaps=0 |
| NOT | spot | OKX | NOT-USDT | NOT | USDT | 3 | 2 | 3 | 2026-12-17 02:30:42.000Z | 2026-12-17 03:36:37.000Z | 1 | 0 | 2026-12-08 00:00:00.000Z – 2026-12-17 05:11:57.929Z; gaps=0 |
| NOT | spot | Upbit | NOT-KRW | NOT | KRW | 2 | 2 | 0 | — | — | 2 | 0 | 2026-12-08 00:00:00.000Z – 2026-12-17 05:11:57.929Z; gaps=0 |
| NOT | spot | Upbit | NOT-KRW | NOT | KRW | 3 | 2 | 0 | — | — | 2 | 0 | 2026-12-08 00:00:00.000Z – 2026-12-17 05:11:57.929Z; gaps=0 |
| NOT | spot | Upbit | NOT-USDT | NOT | USDT | 2 | 2 | 0 | — | — | 2 | 0 | 2026-12-08 00:00:00.000Z – 2026-12-17 05:11:57.929Z; gaps=0 |
| NOT | spot | Upbit | NOT-USDT | NOT | USDT | 3 | 2 | 0 | — | — | 2 | 0 | 2026-12-08 00:00:00.000Z – 2026-12-17 05:11:57.929Z; gaps=0 |
| POWER | spot | Binance Alpha | POWER_USDC | POWER | USDC | 2 | 2 | 0 | — | — | 2 | 0 | 2026-12-08 00:00:00.000Z – 2026-12-17 05:11:57.929Z; gaps=0 |
| POWER | spot | Binance Alpha | POWER_USDC | POWER | USDC | 3 | 2 | 0 | — | — | 2 | 0 | 2026-12-08 00:00:00.000Z – 2026-12-17 05:11:57.929Z; gaps=0 |
| POWER | spot | Binance Alpha | POWER_USDT | POWER | USDT | 2 | 2 | 0 | — | — | 2 | 0 | 2026-12-08 00:00:00.000Z – 2026-12-17 05:11:57.929Z; gaps=0 |
| POWER | spot | Binance Alpha | POWER_USDT | POWER | USDT | 3 | 2 | 0 | — | — | 2 | 0 | 2026-12-08 00:00:00.000Z – 2026-12-17 05:11:57.929Z; gaps=0 |
| POWER | spot | Bitget | POWERUSDT | POWER | USDT | 2 | 2 | 0 | — | — | 2 | 0 | 2026-12-08 00:00:00.000Z – 2026-12-17 05:11:57.929Z; gaps=0 |
| POWER | spot | Bitget | POWERUSDT | POWER | USDT | 3 | 2 | 11 | 2026-12-09 03:44:12.000Z | 2026-12-17 04:21:58.000Z | 0 | 0 | 2026-12-08 00:00:00.000Z – 2026-12-17 05:11:57.929Z; gaps=0 |
| POWER | spot | Gate | POWER_USDT | POWER | USDT | 2 | 2 | 0 | — | — | 2 | 0 | 2026-12-08 00:00:00.000Z – 2026-12-17 05:11:57.929Z; gaps=0 |
| POWER | spot | Gate | POWER_USDT | POWER | USDT | 3 | 2 | 637 | 2026-12-08 02:28:24.000Z | 2026-12-16 12:49:31.000Z | 0 | 0 | 2026-12-08 00:00:00.000Z – 2026-12-17 05:11:57.929Z; gaps=0 |
| SENT | spot | Binance | SENTUSDT | SENT | USDT | 2 | 2 | 0 | — | — | 2 | 0 | 2026-12-08 00:00:00.000Z – 2026-12-17 05:11:57.929Z; gaps=0 |
| SENT | spot | Binance | SENTUSDT | SENT | USDT | 3 | 8 | 4983 | 2026-12-08 00:11:45.000Z | 2026-12-17 04:18:42.000Z | 0 | 0 | 2026-12-08 00:00:00.000Z – 2026-12-17 05:11:57.929Z; gaps=0 |
| SENT | spot | Bitget | SENTUSDT | SENT | USDT | 2 | 2 | 0 | — | — | 2 | 0 | 2026-12-08 00:00:00.000Z – 2026-12-17 05:11:57.929Z; gaps=0 |
| SENT | spot | Bitget | SENTUSDT | SENT | USDT | 3 | 2 | 81 | 2026-12-08 01:46:27.000Z | 2026-12-17 01:21:32.000Z | 0 | 0 | 2026-12-08 00:00:00.000Z – 2026-12-17 05:11:57.929Z; gaps=0 |
| SENT | spot | Bybit | SENTUSDT | SENT | USDT | 2 | 2 | 0 | — | — | 2 | 0 | 2026-12-08 00:00:00.000Z – 2026-12-17 05:11:57.929Z; gaps=0 |
| SENT | spot | Bybit | SENTUSDT | SENT | USDT | 3 | 2 | 22 | 2026-12-08 05:21:27.000Z | 2026-12-11 23:11:40.000Z | 1 | 0 | 2026-12-08 00:00:00.000Z – 2026-12-17 05:11:57.929Z; gaps=0 |
| SENT | spot | Coinbase | SENT-USD | SENT | USD | 2 | 2 | 0 | — | — | 2 | 0 | 2026-12-08 00:00:00.000Z – 2026-12-17 05:11:57.929Z; gaps=0 |
| SENT | spot | Coinbase | SENT-USD | SENT | USD | 3 | 2 | 0 | — | — | 2 | 0 | 2026-12-08 00:00:00.000Z – 2026-12-17 05:11:57.929Z; gaps=0 |
| SENT | spot | Crypto.com | SENT_USD | SENT | USD | 2 | 2 | 0 | — | — | 2 | 0 | 2026-12-08 00:00:00.000Z – 2026-12-17 05:11:57.929Z; gaps=0 |
| SENT | spot | Crypto.com | SENT_USD | SENT | USD | 3 | 2 | 0 | — | — | 2 | 0 | 2026-12-08 00:00:00.000Z – 2026-12-17 05:11:57.929Z; gaps=0 |
| SENT | spot | Gate | SENT_USDT | SENT | USDT | 2 | 2 | 0 | — | — | 2 | 0 | 2026-12-08 00:00:00.000Z – 2026-12-17 05:11:57.929Z; gaps=0 |
| SENT | spot | Gate | SENT_USDT | SENT | USDT | 3 | 2 | 0 | — | — | 2 | 0 | 2026-12-08 00:00:00.000Z – 2026-12-17 05:11:57.929Z; gaps=0 |
| SENT | spot | Kraken | SENT/USD | SENT | USD | 2 | 2 | 0 | — | — | 2 | 0 | 2026-12-08 00:00:00.000Z – 2026-12-17 05:11:57.929Z; gaps=0 |
| SENT | spot | Kraken | SENT/USD | SENT | USD | 3 | 2 | 0 | — | — | 2 | 0 | 2026-12-08 00:00:00.000Z – 2026-12-17 05:11:57.929Z; gaps=0 |
| SENT | spot | OKX | SENT-USDT | SENT | USDT | 2 | 2 | 0 | — | — | 2 | 0 | 2026-12-08 00:00:00.000Z – 2026-12-17 05:11:57.929Z; gaps=0 |
| SENT | spot | OKX | SENT-USDT | SENT | USDT | 3 | 2 | 0 | — | — | 2 | 0 | 2026-12-08 00:00:00.000Z – 2026-12-17 05:11:57.929Z; gaps=0 |
| SENT | spot | Upbit | SENT-KRW | SENT | KRW | 2 | 2 | 1 | 2026-12-14 02:10:28.000Z | 2026-12-14 02:10:28.000Z | 1 | 0 | 2026-12-08 00:00:00.000Z – 2026-12-17 05:11:57.929Z; gaps=0 |
| SENT | spot | Upbit | SENT-KRW | SENT | KRW | 3 | 2 | 8 | 2026-12-12 06:48:02.000Z | 2026-12-16 05:10:19.000Z | 0 | 0 | 2026-12-08 00:00:00.000Z – 2026-12-17 05:11:57.929Z; gaps=0 |
| SENT | spot | Upbit | SENT-USDT | SENT | USDT | 2 | 2 | 0 | — | — | 2 | 0 | 2026-12-08 00:00:00.000Z – 2026-12-17 05:11:57.929Z; gaps=0 |
| SENT | spot | Upbit | SENT-USDT | SENT | USDT | 3 | 2 | 0 | — | — | 2 | 0 | 2026-12-08 00:00:00.000Z – 2026-12-17 05:11:57.929Z; gaps=0 |

### Current large-limit order snapshot

Endpoint path is `/api/{futures|spot}/orderbook/large-limit-order`. One current snapshot request was made per supported pair; `Records` is the number of orders in its `data` array, and first/last use order `current_time` in UTC.

| Coin | Market | Exchange | Instrument | API base | Quote | Orders | First current time (UTC) | Last current time (UTC) | Empty responses | 429 attempts |
|---|---|---|---|---|---|---:|---|---|---:|---:|
| AEON | futures | Aster | AEONUSDT | AEON | USDT | 0 | — | — | 1 | 0 |
| AEON | futures | Bitget | AEONUSDT_UMCBL | AEON | USDT | 1 | 2026-12-08 11:39:44.000Z | 2026-12-08 11:39:44.000Z | 0 | 0 |
| AEON | futures | Bitunix | AEONUSDT | AEON | USDT | 0 | — | — | 1 | 0 |
| AEON | futures | Bybit | AEONUSDT | AEON | USDT | 0 | — | — | 1 | 0 |
| AEON | futures | Gate | AEON_USDT | AEON | USDT | 0 | — | — | 1 | 0 |
| AEON | futures | Hotcoin | AEONUSDT | AEON | USDT | 0 | — | — | 1 | 0 |
| AEON | futures | KuCoin | AEONUSDTM | AEON | USDT | 0 | — | — | 1 | 0 |
| AEON | futures | LBank | AEONUSDT | AEON | USDT | 6 | 2026-12-17 08:25:37.122Z | 2026-12-17 08:25:37.122Z | 0 | 0 |
| AEON | futures | OKX | AEON-USDT-SWAP | AEON | USDT | 0 | — | — | 1 | 0 |
| AGENC | futures | BingX | AGENC-USDT | AGENC | USDT | 0 | — | — | 1 | 0 |
| AGENC | futures | MEXC | AGENC_USDT | AGENC | USDT | 0 | — | — | 1 | 0 |
| ARK | futures | Aster | ARKUSDT | ARK | USDT | 0 | — | — | 1 | 0 |
| ARK | futures | Binance | ARKUSDT | ARK | USDT | 3 | 2026-12-17 06:35:59.677Z | 2026-12-17 08:22:36.756Z | 0 | 0 |
| ARK | futures | BingX | ARK-USDT | ARK | USDT | 10 | 2026-12-17 08:20:17.090Z | 2026-12-17 08:22:42.029Z | 0 | 0 |
| ARK | futures | Bitget | ARKUSDT_UMCBL | ARK | USDT | 0 | — | — | 1 | 0 |
| ARK | futures | Bitunix | ARKUSDT | ARK | USDT | 0 | — | — | 1 | 0 |
| ARK | futures | Bybit | ARKUSDT | ARK | USDT | 1 | 2026-12-16 19:47:03.000Z | 2026-12-16 19:47:03.000Z | 0 | 0 |
| ARK | futures | Crypto.com | ARKUSD-PERP | ARK | USD | 0 | — | — | 1 | 0 |
| ARK | futures | Gate | ARK_USDT | ARK | USDT | 1 | 2026-12-17 08:24:29.762Z | 2026-12-17 08:24:29.762Z | 0 | 0 |
| ARK | futures | Hotcoin | ARKUSDT | ARK | USDT | 0 | — | — | 1 | 0 |
| ARK | futures | Hyperliquid | ARK-USD | ARK | USD | 0 | — | — | 1 | 0 |
| ARK | futures | KuCoin | ARKUSDTM | ARK | USDT | 0 | — | — | 1 | 0 |
| ARK | futures | LBank | ARKUSDT | ARK | USDT | 4 | 2026-12-17 08:25:36.627Z | 2026-12-17 08:25:36.627Z | 0 | 0 |
| ARK | futures | MEXC | ARK_USDT | ARK | USDT | 2 | 2026-12-17 08:26:05.815Z | 2026-12-17 08:26:05.815Z | 0 | 0 |
| ARK | futures | WhiteBIT | ARK_PERP | ARK | USDT | 0 | — | — | 1 | 0 |
| B2 | futures | Aster | B2USDT | B2 | USDT | 0 | — | — | 1 | 0 |
| B2 | futures | Binance | B2USDT | B2 | USDT | 4 | 2026-12-17 07:17:12.211Z | 2026-12-17 08:22:36.724Z | 0 | 0 |
| B2 | futures | BingX | B2-USDT | B2 | USDT | 23 | 2026-12-17 05:06:35.000Z | 2026-12-17 08:22:38.953Z | 0 | 0 |
| B2 | futures | Bitget | B2USDT_UMCBL | B2 | USDT | 0 | — | — | 1 | 0 |
| B2 | futures | Bitunix | B2USDT | B2 | USDT | 78 | 2026-12-17 08:21:21.043Z | 2026-12-17 08:23:08.864Z | 0 | 0 |
| B2 | futures | Bybit | B2USDT | B2 | USDT | 2 | 2026-12-17 03:44:16.000Z | 2026-12-17 03:45:53.000Z | 0 | 0 |
| B2 | futures | Gate | B2_USDT | B2 | USDT | 0 | — | — | 1 | 0 |
| B2 | futures | Hotcoin | B2USDT | B2 | USDT | 0 | — | — | 1 | 0 |
| B2 | futures | KuCoin | B2USDTM | B2 | USDT | 0 | — | — | 1 | 0 |
| B2 | futures | LBank | B2USDT | B2 | USDT | 0 | — | — | 1 | 0 |
| B2 | futures | MEXC | B2_USDT | B2 | USDT | 1 | 2026-12-17 08:26:05.725Z | 2026-12-17 08:26:05.725Z | 0 | 0 |
| BASED | futures | Aster | BASEDUSDT | BASED | USDT | 0 | — | — | 1 | 0 |
| BASED | futures | Binance | BASEDUSDT | BASED | USDT | 6 | 2026-12-14 17:56:05.000Z | 2026-12-17 08:00:34.903Z | 0 | 0 |
| BASED | futures | BingX | BASED-USDT | BASED | USDT | 2 | 2026-12-17 08:22:40.161Z | 2026-12-17 08:22:40.161Z | 0 | 0 |
| BASED | futures | Bitget | BASEDUSDT_UMCBL | BASED | USDT | 0 | — | — | 1 | 0 |
| BASED | futures | Bitunix | BASEDUSDT | BASED | USDT | 0 | — | — | 1 | 0 |
| BASED | futures | Bybit | BASEDUSDT | BASED | USDT | 0 | — | — | 1 | 0 |
| BASED | futures | Crypto.com | BASEDUSD-PERP | BASED | USD | 0 | — | — | 1 | 0 |
| BASED | futures | Extended | BASED-USD | BASED | USD | 0 | — | — | 1 | 0 |
| BASED | futures | Gate | BASED_USDT | BASED | USDT | 0 | — | — | 1 | 0 |
| BASED | futures | Hotcoin | BASEDUSDT | BASED | USDT | 0 | — | — | 1 | 0 |
| BASED | futures | KuCoin | BASEDUSDTM | BASED | USDT | 0 | — | — | 1 | 0 |
| BASED | futures | LBank | BASEDUSDT | BASED | USDT | 12 | 2026-12-17 08:25:37.217Z | 2026-12-17 08:25:37.217Z | 0 | 0 |
| BASED | futures | MEXC | BASED_USDT | BASED | USDT | 0 | — | — | 1 | 0 |
| BASED | futures | OKX | BASED-USDT-SWAP | BASED | USDT | 0 | — | — | 1 | 0 |
| BASED | futures | WhiteBIT | BASED_PERP | BASED | USDT | 0 | — | — | 1 | 0 |
| BROK | futures | BingX | BROK-USDT | BROK | USDT | 0 | — | — | 1 | 0 |
| BROK | futures | MEXC | BROK_USDT | BROK | USDT | 0 | — | — | 1 | 0 |
| CLO | futures | Aster | CLOUSDT | CLO | USDT | 0 | — | — | 1 | 0 |
| CLO | futures | Binance | CLOUSDT | CLO | USDT | 4 | 2026-12-17 06:40:41.954Z | 2026-12-17 08:22:10.591Z | 0 | 0 |
| CLO | futures | BingX | CLO-USDT | CLO | USDT | 0 | — | — | 1 | 0 |
| CLO | futures | Bitunix | CLOUSDT | CLO | USDT | 14 | 2026-12-17 08:22:43.139Z | 2026-12-17 08:23:09.734Z | 0 | 0 |
| CLO | futures | Bybit | CLOUSDT | CLO | USDT | 0 | — | — | 1 | 0 |
| CLO | futures | Gate | CLO_USDT | CLO | USDT | 0 | — | — | 1 | 0 |
| CLO | futures | KuCoin | CLOUSDTM | CLO | USDT | 0 | — | — | 1 | 0 |
| CLO | futures | MEXC | CLO_USDT | CLO | USDT | 0 | — | — | 1 | 0 |
| EDEN (OPENEDEN) | futures | Aster | EDENUSDT | EDEN | USDT | 0 | — | — | 1 | 0 |
| EDEN (OPENEDEN) | futures | Binance | EDENUSDT | EDEN | USDT | 7 | 2026-12-16 23:47:59.660Z | 2026-12-17 08:22:36.754Z | 0 | 0 |
| EDEN (OPENEDEN) | futures | BingX | EDEN-USDT | OPENEDEN | USDT | 6 | 2026-12-17 07:59:59.000Z | 2026-12-17 08:22:41.018Z | 0 | 0 |
| EDEN (OPENEDEN) | futures | Bitunix | EDENUSDT | EDEN | USDT | 21 | 2026-12-17 08:22:42.724Z | 2026-12-17 08:23:09.301Z | 0 | 0 |
| EDEN (OPENEDEN) | futures | Bybit | EDENUSDT | EDEN | USDT | 6 | 2026-12-17 08:23:29.543Z | 2026-12-17 08:23:29.543Z | 0 | 0 |
| EDEN (OPENEDEN) | futures | Gate | EDEN_USDT | EDEN | USDT | 0 | — | — | 1 | 0 |
| EDEN (OPENEDEN) | futures | Hotcoin | EDENUSDT | EDEN | USDT | 0 | — | — | 1 | 0 |
| EDEN (OPENEDEN) | futures | KuCoin | EDENUSDTM | EDEN | USDT | 0 | — | — | 1 | 0 |
| EDEN (OPENEDEN) | futures | LBank | EDENUSDT | EDEN | USDT | 31 | 2026-12-17 08:24:39.000Z | 2026-12-17 08:25:36.625Z | 0 | 0 |
| EDEN (OPENEDEN) | futures | MEXC | EDEN_USDT | EDEN | USDT | 0 | — | — | 1 | 0 |
| EDEN (OPENEDEN) | futures | OKX | EDEN-USDT-SWAP | EDEN | USDT | 0 | — | — | 1 | 0 |
| EDEN (OPENEDEN) | futures | WhiteBIT | EDEN_PERP | EDEN | USDT | 0 | — | — | 1 | 0 |
| FLOAT | futures | BingX | FLOAT-USDT | FLOAT | USDT | 0 | — | — | 1 | 0 |
| FLOAT | futures | MEXC | FLOAT_USDT | FLOAT | USDT | 0 | — | — | 1 | 0 |
| FRAX | futures | Aster | FRAXUSDT | FRAX | USDT | 0 | — | — | 1 | 0 |
| FRAX | futures | Binance | FRAXUSDT | FRAX | USDT | 4 | 2026-12-17 08:08:21.504Z | 2026-12-17 08:22:37.111Z | 0 | 0 |
| FRAX | futures | BingX | FRAX-USDT | FRAX | USDT | 5 | 2026-12-17 08:14:05.000Z | 2026-12-17 08:22:39.697Z | 0 | 0 |
| FRAX | futures | Bitget | FRAXUSDT_UMCBL | FRAX | USDT | 0 | — | — | 1 | 0 |
| FRAX | futures | Bitunix | FRAXUSDT | FRAX | USDT | 0 | — | — | 1 | 0 |
| FRAX | futures | Crypto.com | FRAXUSD-PERP | FRAX | USD | 0 | — | — | 1 | 1 |
| FRAX | futures | Gate | FRAX_USDT | FRAX | USDT | 0 | — | — | 1 | 0 |
| FRAX | futures | Hotcoin | FRAXUSDT | FRAX | USDT | 0 | — | — | 1 | 0 |
| FRAX | futures | KuCoin | FRAXUSDTM | FRAX | USDT | 0 | — | — | 1 | 0 |
| FRAX | futures | LBank | FRAXUSDT | FRAX | USDT | 1 | 2026-12-17 08:20:23.000Z | 2026-12-17 08:20:23.000Z | 0 | 0 |
| FRAX | futures | MEXC | FRAX_USDT | FRAX | USDT | 0 | — | — | 1 | 0 |
| GATO | futures | BingX | GATO-USDT | GATO | USDT | 0 | — | — | 1 | 0 |
| ICE (ICEBERG) | futures | BingX | ICE-USDT | ICEBERG | USDT | 0 | — | — | 1 | 0 |
| MONTRA | futures | BingX | MONTRA-USDT | MONTRA | USDT | 0 | — | — | 1 | 0 |
| MONTRA | futures | LBank | MONTRAUSDT | MONTRA | USDT | 0 | — | — | 1 | 0 |
| MONTRA | futures | MEXC | MONTRA_USDT | MONTRA | USDT | 0 | — | — | 1 | 0 |
| NAIWA (奶蛙) | futures | BingX | 奶蛙-USDT | NAIWA | USDT | 0 | — | — | 1 | 0 |
| NAIWA (奶蛙) | futures | MEXC | NAIWA_USDT | NAIWA | USDT | 0 | — | — | 1 | 0 |
| NOT | futures | Aster | NOTUSDT | NOT | USDT | 0 | — | — | 1 | 0 |
| NOT | futures | Binance | NOTUSDT | NOT | USDT | 13 | 2026-12-17 04:16:03.670Z | 2026-12-17 05:12:42.722Z | 0 | 0 |
| NOT | futures | BingX | NOT-USDC | NOT | USDC | 0 | — | — | 1 | 0 |
| NOT | futures | BingX | NOT-USDT | NOT | USDT | 3 | 2026-12-17 08:22:41.039Z | 2026-12-17 08:22:41.039Z | 0 | 0 |
| NOT | futures | Bitget | NOTUSDT_UMCBL | NOT | USDT | 0 | — | — | 1 | 0 |
| NOT | futures | Bitunix | NOTUSDT | NOT | USDT | 2 | 2026-12-06 09:03:43.000Z | 2026-12-17 06:12:28.446Z | 0 | 0 |
| NOT | futures | Bybit | NOTPERP | NOT | USDC | 0 | — | — | 1 | 0 |
| NOT | futures | Bybit | NOTUSDT | NOT | USDT | 1 | 2026-12-17 08:23:29.537Z | 2026-12-17 08:23:29.537Z | 0 | 0 |
| NOT | futures | Crypto.com | NOTUSD-PERP | NOT | USD | 0 | — | — | 1 | 0 |
| NOT | futures | Gate | NOT_USDT | NOT | USDT | 2 | 2026-12-17 08:24:59.759Z | 2026-12-17 08:24:59.759Z | 0 | 0 |
| NOT | futures | Hotcoin | NOTUSDT | NOT | USDT | 0 | — | — | 1 | 0 |
| NOT | futures | Hyperliquid | NOT-USD | NOT | USD | 1 | 2026-12-17 08:05:46.041Z | 2026-12-17 08:05:46.041Z | 0 | 0 |
| NOT | futures | Kraken | PF_NOTUSD | NOT | USDT | 0 | — | — | 1 | 0 |
| NOT | futures | KuCoin | NOTUSDTM | NOT | USDT | 0 | — | — | 1 | 0 |
| NOT | futures | LBank | NOTUSDT | NOT | USDT | 0 | — | — | 1 | 0 |
| NOT | futures | MEXC | NOT_USDT | NOT | USDT | 0 | — | — | 1 | 0 |
| NOT | futures | OKX | NOT-USDT-SWAP | NOT | USDT | 0 | — | — | 1 | 0 |
| NOT | futures | WhiteBIT | NOT_PERP | NOT | USDT | 0 | — | — | 1 | 0 |
| POWER | futures | Aster | POWERUSDT | POWER | USDT | 0 | — | — | 1 | 0 |
| POWER | futures | Binance | POWERUSDT | POWER | USDT | 3 | 2026-12-17 08:09:12.617Z | 2026-12-17 08:21:43.058Z | 0 | 0 |
| POWER | futures | BingX | POWER-USDT | POWER | USDT | 9 | 2026-12-17 08:03:51.000Z | 2026-12-17 08:22:41.326Z | 0 | 0 |
| POWER | futures | Bitget | POWERUSDT_UMCBL | POWER | USDT | 0 | — | — | 1 | 0 |
| POWER | futures | Bitunix | POWERUSDT | POWER | USDT | 0 | — | — | 1 | 0 |
| POWER | futures | Bybit | POWERUSDT | POWER | USDT | 3 | 2026-12-17 06:21:32.866Z | 2026-12-17 07:49:35.233Z | 0 | 0 |
| POWER | futures | Gate | POWER_USDT | POWER | USDT | 0 | — | — | 1 | 0 |
| POWER | futures | Hotcoin | POWERUSDT | POWER | USDT | 0 | — | — | 1 | 0 |
| POWER | futures | KuCoin | POWERUSDTM | POWER | USDT | 0 | — | — | 1 | 0 |
| POWER | futures | LBank | POWERUSDT | POWER | USDT | 0 | — | — | 1 | 0 |
| POWER | futures | MEXC | POWER_USDT | POWER | USDT | 0 | — | — | 1 | 0 |
| SENT | futures | Aster | SENTUSDT | SENT | USDT | 0 | — | — | 1 | 0 |
| SENT | futures | Binance | SENTUSDT | SENT | USDT | 1 | 2026-12-17 08:20:45.837Z | 2026-12-17 08:20:45.837Z | 0 | 0 |
| SENT | futures | BingX | SENT-USDT | SENT | USDT | 4 | 2026-12-17 08:10:18.556Z | 2026-12-17 08:22:41.759Z | 0 | 0 |
| SENT | futures | Bitget | SENTUSDT_UMCBL | SENT | USDT | 0 | — | — | 1 | 0 |
| SENT | futures | Bitunix | SENTUSDT | SENT | USDT | 132 | 2026-12-17 02:04:16.000Z | 2026-12-17 08:23:10.337Z | 0 | 0 |
| SENT | futures | Bybit | SENTUSDT | SENT | USDT | 0 | — | — | 1 | 0 |
| SENT | futures | Crypto.com | SENTUSD-PERP | SENT | USD | 0 | — | — | 1 | 0 |
| SENT | futures | Gate | SENT_USDT | SENT | USDT | 0 | — | — | 1 | 0 |
| SENT | futures | Hotcoin | SENTUSDT | SENT | USDT | 0 | — | — | 1 | 0 |
| SENT | futures | KuCoin | SENTUSDTM | SENT | USDT | 0 | — | — | 1 | 0 |
| SENT | futures | LBank | SENTUSDT | SENT | USDT | 13 | 2026-12-17 08:20:57.030Z | 2026-12-17 08:25:37.142Z | 0 | 0 |
| SENT | futures | MEXC | SENT_USDT | SENT | USDT | 0 | — | — | 1 | 0 |
| SENT | futures | OKX | SENT-USDT-SWAP | SENT | USDT | 0 | — | — | 1 | 0 |
| SENT | futures | WhiteBIT | SENT_PERP | SENT | USDT | 1 | 2026-12-17 08:10:54.509Z | 2026-12-17 08:10:54.509Z | 0 | 0 |
| VRAX | futures | BingX | VRAX-USDT | VRAX | USDT | 0 | — | — | 1 | 0 |
| AEON | spot | Binance Alpha | AEON_USDC | AEON | USDC | 0 | — | — | 1 | 0 |
| AEON | spot | Binance Alpha | AEON_USDT | AEON | USDT | 0 | — | — | 1 | 0 |
| AEON | spot | Bitget | AEONUSDT | AEON | USDT | 3 | 2026-12-09 15:26:40.000Z | 2026-12-17 07:40:50.585Z | 0 | 0 |
| AEON | spot | Gate | AEON_USDT | AEON | USDT | 3 | 2026-10-13 07:38:11.000Z | 2026-12-17 07:31:33.000Z | 0 | 0 |
| AEON | spot | OKX | AEON-USDT | AEON | USDT | 0 | — | — | 1 | 0 |
| AEON | spot | Upbit | AEON-USDT | AEON | USDT | 0 | — | — | 1 | 0 |
| ARK | spot | Binance | ARKUSDT | ARK | USDT | 0 | — | — | 1 | 0 |
| ARK | spot | Crypto.com | ARK_USD | ARK | USD | 1 | 2026-12-15 23:03:09.315Z | 2026-12-15 23:03:09.315Z | 0 | 0 |
| ARK | spot | Gate | ARK_USDT | ARK | USDT | 1 | 2026-10-13 07:38:10.000Z | 2026-10-13 07:38:10.000Z | 0 | 0 |
| ARK | spot | Upbit | ARK-KRW | ARK | KRW | 0 | — | — | 1 | 0 |
| B2 | spot | Binance Alpha | B2_USDC | B2 | USDC | 0 | — | — | 1 | 0 |
| B2 | spot | Binance Alpha | B2_USDT | B2 | USDT | 0 | — | — | 1 | 0 |
| B2 | spot | Bitget | B2USDT | B2 | USDT | 0 | — | — | 1 | 0 |
| B2 | spot | Gate | B2_USDT | B2 | USDT | 0 | — | — | 1 | 0 |
| B2 | spot | Kraken | B2/USD | B2 | USD | 0 | — | — | 1 | 0 |
| BASED | spot | Binance Alpha | BASED_USDC | BASED | USDC | 0 | — | — | 1 | 0 |
| BASED | spot | Binance Alpha | BASED_USDT | BASED | USDT | 0 | — | — | 1 | 0 |
| BASED | spot | Bybit | BASEDUSDT | BASED | USDT | 5 | 2026-10-19 16:37:31.000Z | 2026-12-17 00:16:35.973Z | 0 | 0 |
| BASED | spot | Crypto.com | BASED_USD | BASED | USD | 0 | — | — | 1 | 0 |
| BASED | spot | Kraken | BASED/USD | BASED | USD | 0 | — | — | 1 | 0 |
| BASED | spot | OKX | BASED-USDT | BASED | USDT | 1 | 2026-12-16 21:33:41.062Z | 2026-12-16 21:33:41.062Z | 0 | 0 |
| CLO | spot | Binance Alpha | CLO_USDC | CLO | USDC | 0 | — | — | 1 | 0 |
| CLO | spot | Binance Alpha | CLO_USDT | CLO | USDT | 0 | — | — | 1 | 0 |
| EDEN (OPENEDEN) | spot | Binance | EDENUSDT | EDEN | USDT | 6 | 2026-12-16 07:08:49.277Z | 2026-12-17 08:15:55.477Z | 0 | 0 |
| EDEN (OPENEDEN) | spot | Bitget | EDENUSDT | EDEN | USDT | 0 | — | — | 1 | 0 |
| EDEN (OPENEDEN) | spot | Gate | EDEN_USDT | EDEN | USDT | 1 | 2026-12-16 10:36:28.070Z | 2026-12-16 10:36:28.070Z | 0 | 0 |
| EDEN (OPENEDEN) | spot | Upbit | EDEN-USDT | EDEN | USDT | 4 | 2026-10-13 07:46:44.000Z | 2026-12-14 03:37:40.234Z | 0 | 0 |
| FRAX | spot | Binance | FRAXUSDT | FRAX | USDT | 1 | 2026-10-13 07:46:20.000Z | 2026-10-13 07:46:20.000Z | 0 | 0 |
| FRAX | spot | Bybit | FRAXUSDT | FRAX | USDT | 1 | 2026-09-13 20:03:48.000Z | 2026-09-13 20:03:48.000Z | 0 | 0 |
| FRAX | spot | Crypto.com | FRAX_USD | FRAX | USD | 0 | — | — | 1 | 0 |
| FRAX | spot | Gate | FRAX_USDT | FRAX | USDT | 1 | 2026-10-13 07:38:35.000Z | 2026-10-13 07:38:35.000Z | 0 | 0 |
| NOT | spot | Binance | NOTUSDT | NOT | USDT | 21 | 2026-10-13 07:53:49.000Z | 2026-12-17 05:12:50.088Z | 0 | 0 |
| NOT | spot | Bitget | NOTUSDT | NOT | USDT | 0 | — | — | 1 | 0 |
| NOT | spot | Bybit | NOTUSDT | NOT | USDT | 18 | 2026-10-19 16:38:18.000Z | 2026-12-17 08:22:29.031Z | 0 | 0 |
| NOT | spot | Crypto.com | NOT_USD | NOT | USD | 0 | — | — | 1 | 0 |
| NOT | spot | Crypto.com | NOT_USDT | NOT | USDT | 0 | — | — | 1 | 0 |
| NOT | spot | Gate | NOT_USDT | NOT | USDT | 0 | — | — | 1 | 0 |
| NOT | spot | Kraken | NOT/USD | NOT | USD | 6 | 2026-12-17 03:54:53.000Z | 2026-12-17 03:54:53.000Z | 0 | 0 |
| NOT | spot | OKX | NOT-USDT | NOT | USDT | 0 | — | — | 1 | 0 |
| NOT | spot | Upbit | NOT-KRW | NOT | KRW | 0 | — | — | 1 | 0 |
| NOT | spot | Upbit | NOT-USDT | NOT | USDT | 3 | 2026-12-17 07:15:06.193Z | 2026-12-17 08:19:27.042Z | 0 | 0 |
| POWER | spot | Binance Alpha | POWER_USDC | POWER | USDC | 0 | — | — | 1 | 0 |
| POWER | spot | Binance Alpha | POWER_USDT | POWER | USDT | 0 | — | — | 1 | 0 |
| POWER | spot | Bitget | POWERUSDT | POWER | USDT | 6 | 2026-12-06 17:24:14.440Z | 2026-12-17 04:21:58.495Z | 0 | 0 |
| POWER | spot | Gate | POWER_USDT | POWER | USDT | 0 | — | — | 1 | 0 |
| SENT | spot | Binance | SENTUSDT | SENT | USDT | 0 | — | — | 1 | 0 |
| SENT | spot | Bitget | SENTUSDT | SENT | USDT | 1 | 2026-12-13 08:42:21.312Z | 2026-12-13 08:42:21.312Z | 0 | 0 |
| SENT | spot | Bybit | SENTUSDT | SENT | USDT | 0 | — | — | 1 | 0 |
| SENT | spot | Coinbase | SENT-USD | SENT | USD | 0 | — | — | 1 | 0 |
| SENT | spot | Crypto.com | SENT_USD | SENT | USD | 0 | — | — | 1 | 0 |
| SENT | spot | Gate | SENT_USDT | SENT | USDT | 1 | 2026-10-13 07:39:15.000Z | 2026-10-13 07:39:15.000Z | 0 | 0 |
| SENT | spot | Kraken | SENT/USD | SENT | USD | 0 | — | — | 1 | 0 |
| SENT | spot | OKX | SENT-USDT | SENT | USDT | 8 | 2026-10-12 19:31:18.000Z | 2026-10-22 10:04:43.000Z | 0 | 0 |
| SENT | spot | Upbit | SENT-KRW | SENT | KRW | 0 | — | — | 1 | 0 |
| SENT | spot | Upbit | SENT-USDT | SENT | USDT | 0 | — | — | 1 | 0 |

## Raw files and SHA-256 (first 12 hex characters)

| File | Response records | Size (bytes) | SHA-256 (12) |
|---|---:|---:|---|
| `market/ask_bids_history_raw.jsonl.gz` | 768 | 124887714 | `b76fcf97e585` |
| `market/aggregated_ask_bids_history_raw.jsonl.gz` | 772 | 129921547 | `7e4758c2ffff` |
| `market/large_limit_order_history_raw.jsonl.gz` | 4320 | 375859187 | `b980e8fc6b1e` |
| `market/large_limit_order_snapshot_raw.jsonl.gz` | 193 | 243362 | `59d4fa238382` |
| `market/supported_exchange_pairs_raw.jsonl.gz` | 2 | 417928 | `4bd13cf00fab` |

All `.jsonl.gz` files passed gzip integrity validation. The JSONL records preserve request URL/parameters, HTTP status, selected response headers, the raw response body and the normalized series identity; request API-key header values are `[REDACTED]`.
