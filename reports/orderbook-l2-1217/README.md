# Public exchange market-data archives — orderbook-l2-1217

- Branch: https://github.com/ukdarya-netizen/altbullet-scanner/tree/orderbook-l2-1217/reports/orderbook-l2-1217
- Timezone: UTC. For earlier event-date requests, the target date and preceding calendar date are included. For SKYAI, archive dates intersect the exact requested interval.
- Source of exchange/pair scope: saved CoinGlass `supported-exchange-pairs` responses at `reports/leaders-1m-1217/supported_exchange_pairs_raw.jsonl.gz` on branch `leaders-1m-1217`; no new supported-pairs query was made.
- Requested source snapshot timestamp: `2026-12-17T13:52:00Z`.
- Collection scope: 21 coins, 24 requested windows, 10 distinct UTC calendar dates (`2026-12-10` through `2026-12-19`); futures and spot are kept separate.
- Raw archives are kept in the provider's original compressed format. No secrets or credentials are used. Files are tracked with Git LFS.
- SKYAI chart interval: `2026-12-18 16:45–2026-12-19 09:30 UTC+4`, equivalent to `[2026-12-18T12:45:00Z, 2026-12-19T05:30:00Z)`.

## Coin dates

| Coin | Requested UTC dates | Archive dates (requested + previous day) |
|---|---|---|
| DOOD | 2026-12-12 | 2026-12-11, 2026-12-12 |
| VRAX | 2026-12-12 | 2026-12-11, 2026-12-12 |
| NAIWA | 2026-12-12 | 2026-12-11, 2026-12-12 |
| FLOAT | 2026-12-13 | 2026-12-12, 2026-12-13 |
| TAIKO | 2026-12-13, 2026-12-14 | 2026-12-12, 2026-12-13, 2026-12-14 |
| MIRANETWORK | 2026-12-14 | 2026-12-13, 2026-12-14 |
| OPENEDEN | 2026-12-14, 2026-12-15 | 2026-12-13, 2026-12-14, 2026-12-15 |
| BROK | 2026-12-15 | 2026-12-14, 2026-12-15 |
| FRAX | 2026-12-15 | 2026-12-14, 2026-12-15 |
| ARK | 2026-12-15 | 2026-12-14, 2026-12-15 |
| POWER | 2026-12-15 | 2026-12-14, 2026-12-15 |
| BASED | 2026-12-15 | 2026-12-14, 2026-12-15 |
| CLO | 2026-12-16 | 2026-12-15, 2026-12-16 |
| SENT | 2026-12-16 | 2026-12-15, 2026-12-16 |
| AGENC | 2026-12-16 | 2026-12-15, 2026-12-16 |
| B2 | 2026-12-16 | 2026-12-15, 2026-12-16 |
| AEON | 2026-12-16, 2026-12-17 | 2026-12-15, 2026-12-16, 2026-12-17 |
| NOT | 2026-12-17 | 2026-12-16, 2026-12-17 |
| AT | 2026-12-11 | 2026-12-10, 2026-12-11 |
| PHAROS | 2026-12-11 | 2026-12-10, 2026-12-11 |
| SKYAI | 2026-12-18 12:45–2026-12-19 05:30 | 2026-12-18, 2026-12-19 |

## Archive discovery

Only venues with at least one matching coin in the saved supported-pairs response are included. A venue may have different spot and futures availability.

| Venue | Relevant market | Public archive finding | Source |
|---|---|---|---|
| Aster | Futures | No public historical L2, depth, or trade archive found; developer docs describe live API endpoints. | [Aster API docs](https://docs.asterdex.com/for-developers/aster-api/api-documentation) |
| Binance | Spot, futures | Binance Public Data publishes daily trade archives. The tested daily `bookTicker` path returned 404; no historical full L2 archive was identified. | [Binance Public Data](https://data.binance.vision/), [market-data-only docs](https://developers.binance.com/en/docs/products/spot/faqs/market_data_only) |
| Binance Alpha | Spot | API provides recent aggregated trades and current depth, not a bulk historical archive. | [Alpha REST docs](https://developers.binance.com/en/docs/catalog/advanced-trading-alpha-trading/api/rest-api) |
| BingX | Spot, futures | Public APIs expose current/recent market data; no downloadable historical L2 archive found. | [BingX API docs](https://developers.bingx.com/) |
| Bitget | Spot, futures | Historical depth and trade downloads are advertised, but the official download center requires account login; skipped. | [Bitget Data Download Center](https://www.bitget.com/docs/uta/data-download-center) |
| Bitunix | Futures | No public downloadable historical L2, depth, or trade archive found; API docs describe live/recent endpoints. | [Bitunix API docs](https://www.bitunix.com/api-docs/) |
| Bybit | Spot, futures | Historical OrderBook and Trading History downloads are advertised, but the page did not expose a direct anonymous file path or confirm access without login; no files downloaded. | [Bybit Historical Data](https://www.bybit.com/derivatives/en/history-data) |
| Coinbase | Spot | Historical data redistribution is offered through authorized partners/Data Marketplace, not a verified anonymous archive; skipped. | [Coinbase market data](https://www.coinbase.com/institutional/market-data) |
| Crypto.com | Spot, futures | Public API provides recent trades/current market data; no free downloadable historical L2 archive found. | [Crypto.com Exchange API](https://exchange-developer.crypto.com/exchange/v1/docs/api/rest/public-get-trades) |
| Extended | Futures | Developer docs describe current order-book endpoints; no public bulk archive found. | [Extended API docs](https://api.docs.extended.exchange/) |
| Gate | Spot, futures | Direct hourly compressed `orderbooks` archives are available for spot. The tested spot `orderbooks_slice` and December monthly trade-file paths returned 404. Tested futures archive paths also returned 404. | [Gate Historical Quotation Data](https://www.gate.com/developer/historical_quotes) |
| Hotcoin | Futures | No public downloadable historical L2, depth, or trade archive found; available documentation describes API and account exports. | [Hotcoin API docs](https://www.hotcoin.com/en_US/docs) |
| Hyperliquid | Futures | Public API supports current order book and time-bounded queries; no public historical L2 archive found. | [Hyperliquid historical data](https://hyperliquid.gitbook.io/hyperliquid-docs/historical-data) |
| Kraken | Spot, futures | Public downloadable time-and-sales files currently end at `2026-09-30`; requested December dates are not in that archive. Historical order-book snapshots are not downloadable. | [Kraken historical data](https://docs.kraken.com/exchange/guides/general/historical-data), [time-and-sales downloads](https://support.kraken.com/articles/360047543791-downloadable-historical-market-data-time-and-sales-) |
| KuCoin | Futures | Public daily `orderbooklv50` and individual-trade ZIP archives are available for futures. Exact December 10–17 files returned HTTP 200. No matching KuCoin spot pair exists in the saved supported-pairs response. | [KuCoin history data](https://historical-data.kucoin.com/) |
| LBank | Futures | Public API provides current depth; no public downloadable historical L2 archive found. | [LBank API docs](https://www.lbank.com/apidocs/) |
| MEXC | Futures | Historical spot trading data is advertised; no public historical futures L2 archive or direct files were verified. | [MEXC data download](https://www.mexc.com/market-data-download) |
| OKX | Spot, futures | Official page advertises tick trades and high-resolution L2 history from 2023, but no direct anonymous file path was exposed in the three discovery requests; no files downloaded. | [OKX Historical Market Data](https://www.okx.com/historical-data) |
| Upbit | Spot | Historical candle and tick-trade downloads are advertised; orderbook/depth archives are not listed. Direct anonymous file links were not exposed in the discovery requests. | [Upbit Historical Market Data](https://www.upbit.com/historical_data) |
| WhiteBIT | Futures | Public 10-minute orderbook snapshots and trade history are advertised; the discovery pages did not expose direct downloadable files or exact coverage dates. | [WhiteBIT historical orderbook](https://whitebit.com/trading-data/history/orderbook), [trade history](https://whitebit.com/trading-data/history/deals-history) |

## Downloaded files

Files are listed individually. `SHA-256 (12)` is the first 12 hexadecimal characters of the file's SHA-256 digest. Missing rows use a concrete reason; a 404 is not treated as proof that a venue never had the data.

| Coin | Venue | Market | Instrument | Data type | UTC date | File | Size (bytes) | SHA-256 (12) | Missing reason |
|---|---|---|---|---|---|---:|---|---|

| DOOD | Binance | futures | `DOODUSDT` | individual trades | 2026-12-11 | `reports/orderbook-l2-1217/archives/binance/futures/trades/DOODUSDT/2026-12-11/DOODUSDT-trades-2026-12-11.zip` | 340033 | `2bb2fda91073` | — |
| DOOD | Binance | futures | `DOODUSDT` | individual trades | 2026-12-12 | `reports/orderbook-l2-1217/archives/binance/futures/trades/DOODUSDT/2026-12-12/DOODUSDT-trades-2026-12-12.zip` | 6497227 | `efb23f4f2492` | — |
| DOOD | Gate | spot | `DOOD_USDT` | hourly full-L2 orderbook | 2026-12-11 | `reports/orderbook-l2-1217/archives/gate/spot/orderbooks/DOOD/2026-12-11/DOOD_USDT-2026121100.csv.gz` | 58465 | `2f99dad47a83` | — |
| DOOD | Gate | spot | `DOOD_USDT` | hourly full-L2 orderbook | 2026-12-11 | `reports/orderbook-l2-1217/archives/gate/spot/orderbooks/DOOD/2026-12-11/DOOD_USDT-2026121101.csv.gz` | 51980 | `65939c803310` | — |
| DOOD | Gate | spot | `DOOD_USDT` | hourly full-L2 orderbook | 2026-12-11 | `reports/orderbook-l2-1217/archives/gate/spot/orderbooks/DOOD/2026-12-11/DOOD_USDT-2026121102.csv.gz` | 76325 | `e5672e379ffc` | — |
| DOOD | Gate | spot | `DOOD_USDT` | hourly full-L2 orderbook | 2026-12-11 | `reports/orderbook-l2-1217/archives/gate/spot/orderbooks/DOOD/2026-12-11/DOOD_USDT-2026121103.csv.gz` | 93144 | `aae43cf638be` | — |
| DOOD | Gate | spot | `DOOD_USDT` | hourly full-L2 orderbook | 2026-12-11 | `reports/orderbook-l2-1217/archives/gate/spot/orderbooks/DOOD/2026-12-11/DOOD_USDT-2026121104.csv.gz` | 76165 | `d3ba62c05cb5` | — |
| DOOD | Gate | spot | `DOOD_USDT` | hourly full-L2 orderbook | 2026-12-11 | `reports/orderbook-l2-1217/archives/gate/spot/orderbooks/DOOD/2026-12-11/DOOD_USDT-2026121105.csv.gz` | 60043 | `62d02278b32f` | — |
| DOOD | Gate | spot | `DOOD_USDT` | hourly full-L2 orderbook | 2026-12-11 | `reports/orderbook-l2-1217/archives/gate/spot/orderbooks/DOOD/2026-12-11/DOOD_USDT-2026121106.csv.gz` | 62669 | `448cbf012fb7` | — |
| DOOD | Gate | spot | `DOOD_USDT` | hourly full-L2 orderbook | 2026-12-11 | `reports/orderbook-l2-1217/archives/gate/spot/orderbooks/DOOD/2026-12-11/DOOD_USDT-2026121107.csv.gz` | 69293 | `b4f0aec5327e` | — |
| DOOD | Gate | spot | `DOOD_USDT` | hourly full-L2 orderbook | 2026-12-11 | `reports/orderbook-l2-1217/archives/gate/spot/orderbooks/DOOD/2026-12-11/DOOD_USDT-2026121108.csv.gz` | 75853 | `bdcb994234e7` | — |
| DOOD | Gate | spot | `DOOD_USDT` | hourly full-L2 orderbook | 2026-12-11 | `reports/orderbook-l2-1217/archives/gate/spot/orderbooks/DOOD/2026-12-11/DOOD_USDT-2026121109.csv.gz` | 81170 | `8b6dd01018a0` | — |
| DOOD | Gate | spot | `DOOD_USDT` | hourly full-L2 orderbook | 2026-12-11 | `reports/orderbook-l2-1217/archives/gate/spot/orderbooks/DOOD/2026-12-11/DOOD_USDT-2026121110.csv.gz` | 74351 | `4f344e223b0b` | — |
| DOOD | Gate | spot | `DOOD_USDT` | hourly full-L2 orderbook | 2026-12-11 | `reports/orderbook-l2-1217/archives/gate/spot/orderbooks/DOOD/2026-12-11/DOOD_USDT-2026121111.csv.gz` | 45717 | `314e3042ba89` | — |
| DOOD | Gate | spot | `DOOD_USDT` | hourly full-L2 orderbook | 2026-12-11 | `reports/orderbook-l2-1217/archives/gate/spot/orderbooks/DOOD/2026-12-11/DOOD_USDT-2026121112.csv.gz` | 44932 | `86fdef7f3811` | — |
| DOOD | Gate | spot | `DOOD_USDT` | hourly full-L2 orderbook | 2026-12-11 | `reports/orderbook-l2-1217/archives/gate/spot/orderbooks/DOOD/2026-12-11/DOOD_USDT-2026121113.csv.gz` | 46061 | `a2036aa8cb7b` | — |
| DOOD | Gate | spot | `DOOD_USDT` | hourly full-L2 orderbook | 2026-12-11 | `reports/orderbook-l2-1217/archives/gate/spot/orderbooks/DOOD/2026-12-11/DOOD_USDT-2026121114.csv.gz` | 77238 | `d7e15d85458b` | — |
| DOOD | Gate | spot | `DOOD_USDT` | hourly full-L2 orderbook | 2026-12-11 | `reports/orderbook-l2-1217/archives/gate/spot/orderbooks/DOOD/2026-12-11/DOOD_USDT-2026121115.csv.gz` | 85087 | `931f56b7b6fe` | — |
| DOOD | Gate | spot | `DOOD_USDT` | hourly full-L2 orderbook | 2026-12-11 | `reports/orderbook-l2-1217/archives/gate/spot/orderbooks/DOOD/2026-12-11/DOOD_USDT-2026121116.csv.gz` | 74212 | `353ecdb9bebd` | — |
| DOOD | Gate | spot | `DOOD_USDT` | hourly full-L2 orderbook | 2026-12-11 | `reports/orderbook-l2-1217/archives/gate/spot/orderbooks/DOOD/2026-12-11/DOOD_USDT-2026121117.csv.gz` | 79749 | `34ee72718b20` | — |
| DOOD | Gate | spot | `DOOD_USDT` | hourly full-L2 orderbook | 2026-12-11 | `reports/orderbook-l2-1217/archives/gate/spot/orderbooks/DOOD/2026-12-11/DOOD_USDT-2026121118.csv.gz` | 59116 | `bfca9b65367d` | — |
| DOOD | Gate | spot | `DOOD_USDT` | hourly full-L2 orderbook | 2026-12-11 | `reports/orderbook-l2-1217/archives/gate/spot/orderbooks/DOOD/2026-12-11/DOOD_USDT-2026121119.csv.gz` | 50337 | `026761d99e2d` | — |
| DOOD | Gate | spot | `DOOD_USDT` | hourly full-L2 orderbook | 2026-12-11 | `reports/orderbook-l2-1217/archives/gate/spot/orderbooks/DOOD/2026-12-11/DOOD_USDT-2026121120.csv.gz` | 54583 | `ff642bfdfa9e` | — |
| DOOD | Gate | spot | `DOOD_USDT` | hourly full-L2 orderbook | 2026-12-11 | `reports/orderbook-l2-1217/archives/gate/spot/orderbooks/DOOD/2026-12-11/DOOD_USDT-2026121121.csv.gz` | 45414 | `ad739c1dbc60` | — |
| DOOD | Gate | spot | `DOOD_USDT` | hourly full-L2 orderbook | 2026-12-11 | `reports/orderbook-l2-1217/archives/gate/spot/orderbooks/DOOD/2026-12-11/DOOD_USDT-2026121122.csv.gz` | 36335 | `fd3c3bd0aed9` | — |
| DOOD | Gate | spot | `DOOD_USDT` | hourly full-L2 orderbook | 2026-12-11 | `reports/orderbook-l2-1217/archives/gate/spot/orderbooks/DOOD/2026-12-11/DOOD_USDT-2026121123.csv.gz` | 43318 | `e39fe3878b3f` | — |
| DOOD | Gate | spot | `DOOD_USDT` | hourly full-L2 orderbook | 2026-12-12 | `reports/orderbook-l2-1217/archives/gate/spot/orderbooks/DOOD/2026-12-12/DOOD_USDT-2026121200.csv.gz` | 83787 | `41ce4cdfb756` | — |
| DOOD | Gate | spot | `DOOD_USDT` | hourly full-L2 orderbook | 2026-12-12 | `reports/orderbook-l2-1217/archives/gate/spot/orderbooks/DOOD/2026-12-12/DOOD_USDT-2026121201.csv.gz` | 87110 | `46ac4bd801e6` | — |
| DOOD | Gate | spot | `DOOD_USDT` | hourly full-L2 orderbook | 2026-12-12 | `reports/orderbook-l2-1217/archives/gate/spot/orderbooks/DOOD/2026-12-12/DOOD_USDT-2026121202.csv.gz` | 59144 | `e370c1f65586` | — |
| DOOD | Gate | spot | `DOOD_USDT` | hourly full-L2 orderbook | 2026-12-12 | `reports/orderbook-l2-1217/archives/gate/spot/orderbooks/DOOD/2026-12-12/DOOD_USDT-2026121203.csv.gz` | 59733 | `6632a2c4ce79` | — |
| DOOD | Gate | spot | `DOOD_USDT` | hourly full-L2 orderbook | 2026-12-12 | `reports/orderbook-l2-1217/archives/gate/spot/orderbooks/DOOD/2026-12-12/DOOD_USDT-2026121204.csv.gz` | 55497 | `9ba58f8048d5` | — |
| DOOD | Gate | spot | `DOOD_USDT` | hourly full-L2 orderbook | 2026-12-12 | `reports/orderbook-l2-1217/archives/gate/spot/orderbooks/DOOD/2026-12-12/DOOD_USDT-2026121205.csv.gz` | 910970 | `4b6517df7ca3` | — |
| DOOD | Gate | spot | `DOOD_USDT` | hourly full-L2 orderbook | 2026-12-12 | `reports/orderbook-l2-1217/archives/gate/spot/orderbooks/DOOD/2026-12-12/DOOD_USDT-2026121206.csv.gz` | 1326035 | `b69dc5fc3a3b` | — |
| DOOD | Gate | spot | `DOOD_USDT` | hourly full-L2 orderbook | 2026-12-12 | `reports/orderbook-l2-1217/archives/gate/spot/orderbooks/DOOD/2026-12-12/DOOD_USDT-2026121207.csv.gz` | 958496 | `a166cec27769` | — |
| DOOD | Gate | spot | `DOOD_USDT` | hourly full-L2 orderbook | 2026-12-12 | `reports/orderbook-l2-1217/archives/gate/spot/orderbooks/DOOD/2026-12-12/DOOD_USDT-2026121208.csv.gz` | 565338 | `d76ffa88322b` | — |
| DOOD | Gate | spot | `DOOD_USDT` | hourly full-L2 orderbook | 2026-12-12 | `reports/orderbook-l2-1217/archives/gate/spot/orderbooks/DOOD/2026-12-12/DOOD_USDT-2026121209.csv.gz` | 1145545 | `ba40432e5bbe` | — |
| DOOD | Gate | spot | `DOOD_USDT` | hourly full-L2 orderbook | 2026-12-12 | `reports/orderbook-l2-1217/archives/gate/spot/orderbooks/DOOD/2026-12-12/DOOD_USDT-2026121210.csv.gz` | 1474073 | `fbee81e971e3` | — |
| DOOD | Gate | spot | `DOOD_USDT` | hourly full-L2 orderbook | 2026-12-12 | `reports/orderbook-l2-1217/archives/gate/spot/orderbooks/DOOD/2026-12-12/DOOD_USDT-2026121211.csv.gz` | 733229 | `530c122237ce` | — |
| DOOD | Gate | spot | `DOOD_USDT` | hourly full-L2 orderbook | 2026-12-12 | `reports/orderbook-l2-1217/archives/gate/spot/orderbooks/DOOD/2026-12-12/DOOD_USDT-2026121212.csv.gz` | 822841 | `9ac02c9bf416` | — |
| DOOD | Gate | spot | `DOOD_USDT` | hourly full-L2 orderbook | 2026-12-12 | `reports/orderbook-l2-1217/archives/gate/spot/orderbooks/DOOD/2026-12-12/DOOD_USDT-2026121213.csv.gz` | 424244 | `335699b897b5` | — |
| DOOD | Gate | spot | `DOOD_USDT` | hourly full-L2 orderbook | 2026-12-12 | `reports/orderbook-l2-1217/archives/gate/spot/orderbooks/DOOD/2026-12-12/DOOD_USDT-2026121214.csv.gz` | 252449 | `151f445d113b` | — |
| DOOD | Gate | spot | `DOOD_USDT` | hourly full-L2 orderbook | 2026-12-12 | `reports/orderbook-l2-1217/archives/gate/spot/orderbooks/DOOD/2026-12-12/DOOD_USDT-2026121215.csv.gz` | 206938 | `c9143445fbc4` | — |
| DOOD | Gate | spot | `DOOD_USDT` | hourly full-L2 orderbook | 2026-12-12 | `reports/orderbook-l2-1217/archives/gate/spot/orderbooks/DOOD/2026-12-12/DOOD_USDT-2026121216.csv.gz` | 362621 | `87d50f682dc2` | — |
| DOOD | Gate | spot | `DOOD_USDT` | hourly full-L2 orderbook | 2026-12-12 | `reports/orderbook-l2-1217/archives/gate/spot/orderbooks/DOOD/2026-12-12/DOOD_USDT-2026121217.csv.gz` | 332289 | `12950dd42f84` | — |
| DOOD | Gate | spot | `DOOD_USDT` | hourly full-L2 orderbook | 2026-12-12 | `reports/orderbook-l2-1217/archives/gate/spot/orderbooks/DOOD/2026-12-12/DOOD_USDT-2026121218.csv.gz` | 288086 | `e3a21cea18b4` | — |
| DOOD | Gate | spot | `DOOD_USDT` | hourly full-L2 orderbook | 2026-12-12 | `reports/orderbook-l2-1217/archives/gate/spot/orderbooks/DOOD/2026-12-12/DOOD_USDT-2026121219.csv.gz` | 253268 | `19c4d71028a4` | — |
| DOOD | Gate | spot | `DOOD_USDT` | hourly full-L2 orderbook | 2026-12-12 | `reports/orderbook-l2-1217/archives/gate/spot/orderbooks/DOOD/2026-12-12/DOOD_USDT-2026121220.csv.gz` | 168767 | `7a374b5f85fb` | — |
| DOOD | Gate | spot | `DOOD_USDT` | hourly full-L2 orderbook | 2026-12-12 | `reports/orderbook-l2-1217/archives/gate/spot/orderbooks/DOOD/2026-12-12/DOOD_USDT-2026121221.csv.gz` | 169330 | `6f4be63c6a20` | — |
| DOOD | Gate | spot | `DOOD_USDT` | hourly full-L2 orderbook | 2026-12-12 | `reports/orderbook-l2-1217/archives/gate/spot/orderbooks/DOOD/2026-12-12/DOOD_USDT-2026121222.csv.gz` | 139546 | `4868d6e5f15f` | — |
| DOOD | Gate | spot | `DOOD_USDT` | hourly full-L2 orderbook | 2026-12-12 | `reports/orderbook-l2-1217/archives/gate/spot/orderbooks/DOOD/2026-12-12/DOOD_USDT-2026121223.csv.gz` | 122079 | `c41bd452e201` | — |
| DOOD | KuCoin | futures | `DOODUSDTM` | 50-level depth snapshot | 2026-12-11 | `reports/orderbook-l2-1217/archives/kucoin/futures/orderbooklv50/DOODUSDTM/2026-12-11/DOODUSDTM-orderbooklv50-2026-12-11.zip` | 5527795 | `18bcff14ff95` | — |
| DOOD | KuCoin | futures | `DOODUSDTM` | individual trades | 2026-12-11 | `reports/orderbook-l2-1217/archives/kucoin/futures/trades/DOODUSDTM/2026-12-11/DOODUSDTM-trades-2026-12-11.zip` | 16457 | `b5020bc1b6c5` | — |
| DOOD | KuCoin | futures | `DOODUSDTM` | 50-level depth snapshot | 2026-12-12 | `reports/orderbook-l2-1217/archives/kucoin/futures/orderbooklv50/DOODUSDTM/2026-12-12/DOODUSDTM-orderbooklv50-2026-12-12.zip` | 8265113 | `16b4a49a275c` | — |
| DOOD | KuCoin | futures | `DOODUSDTM` | individual trades | 2026-12-12 | `reports/orderbook-l2-1217/archives/kucoin/futures/trades/DOODUSDTM/2026-12-12/DOODUSDTM-trades-2026-12-12.zip` | 43704 | `c1777d90e34f` | — |
| DOOD | Gate | spot | `DOOD_USDT` | depth summary | 2026-12-11 | — | — | — | HTTP 404; requested archive key unavailable |
| DOOD | Gate | spot | `DOOD_USDT` | individual trades | 2026-12-11 | — | — | — | HTTP 404; requested archive key unavailable |
| DOOD | Gate | spot | `DOOD_USDT` | depth summary | 2026-12-12 | — | — | — | HTTP 404; requested archive key unavailable |
| DOOD | Gate | spot | `DOOD_USDT` | individual trades | 2026-12-12 | — | — | — | HTTP 404; requested archive key unavailable |
| DOOD | Binance | futures | `DOODUSDT` | full L2 orderbook | 2026-12-11 | — | — | — | No historical book archive file found in Binance Public Data |
| DOOD | Binance | futures | `DOODUSDT` | depth summary | 2026-12-11 | — | — | — | No historical book archive file found in Binance Public Data |
| DOOD | Binance | futures | `DOODUSDT` | full L2 orderbook | 2026-12-12 | — | — | — | No historical book archive file found in Binance Public Data |
| DOOD | Binance | futures | `DOODUSDT` | depth summary | 2026-12-12 | — | — | — | No historical book archive file found in Binance Public Data |
| TAIKO | Binance | futures | `TAIKOUSDT` | individual trades | 2026-12-12 | `reports/orderbook-l2-1217/archives/binance/futures/trades/TAIKOUSDT/2026-12-12/TAIKOUSDT-trades-2026-12-12.zip` | 284604 | `aba98dc686cd` | — |
| TAIKO | Binance | futures | `TAIKOUSDT` | individual trades | 2026-12-13 | `reports/orderbook-l2-1217/archives/binance/futures/trades/TAIKOUSDT/2026-12-13/TAIKOUSDT-trades-2026-12-13.zip` | 839861 | `c8127c8a6829` | — |
| TAIKO | Binance | futures | `TAIKOUSDT` | individual trades | 2026-12-14 | `reports/orderbook-l2-1217/archives/binance/futures/trades/TAIKOUSDT/2026-12-14/TAIKOUSDT-trades-2026-12-14.zip` | 39146240 | `42f63ef56c11` | — |
| TAIKO | Gate | spot | `TAIKO_USDT` | hourly full-L2 orderbook | 2026-12-12 | `reports/orderbook-l2-1217/archives/gate/spot/orderbooks/TAIKO/2026-12-12/TAIKO_USDT-2026121200.csv.gz` | 264635 | `f3c20f326a36` | — |
| TAIKO | Gate | spot | `TAIKO_USDT` | hourly full-L2 orderbook | 2026-12-12 | `reports/orderbook-l2-1217/archives/gate/spot/orderbooks/TAIKO/2026-12-12/TAIKO_USDT-2026121201.csv.gz` | 317310 | `30a30c2af2e5` | — |
| TAIKO | Gate | spot | `TAIKO_USDT` | hourly full-L2 orderbook | 2026-12-12 | `reports/orderbook-l2-1217/archives/gate/spot/orderbooks/TAIKO/2026-12-12/TAIKO_USDT-2026121202.csv.gz` | 133776 | `76387f479986` | — |
| TAIKO | Gate | spot | `TAIKO_USDT` | hourly full-L2 orderbook | 2026-12-12 | `reports/orderbook-l2-1217/archives/gate/spot/orderbooks/TAIKO/2026-12-12/TAIKO_USDT-2026121203.csv.gz` | 212316 | `3a0bd42d0285` | — |
| TAIKO | Gate | spot | `TAIKO_USDT` | hourly full-L2 orderbook | 2026-12-12 | `reports/orderbook-l2-1217/archives/gate/spot/orderbooks/TAIKO/2026-12-12/TAIKO_USDT-2026121204.csv.gz` | 141682 | `ac74a40be4f2` | — |
| TAIKO | Gate | spot | `TAIKO_USDT` | hourly full-L2 orderbook | 2026-12-12 | `reports/orderbook-l2-1217/archives/gate/spot/orderbooks/TAIKO/2026-12-12/TAIKO_USDT-2026121205.csv.gz` | 129073 | `8671457d553b` | — |
| TAIKO | Gate | spot | `TAIKO_USDT` | hourly full-L2 orderbook | 2026-12-12 | `reports/orderbook-l2-1217/archives/gate/spot/orderbooks/TAIKO/2026-12-12/TAIKO_USDT-2026121206.csv.gz` | 144906 | `bcf7e862405e` | — |
| TAIKO | Gate | spot | `TAIKO_USDT` | hourly full-L2 orderbook | 2026-12-12 | `reports/orderbook-l2-1217/archives/gate/spot/orderbooks/TAIKO/2026-12-12/TAIKO_USDT-2026121207.csv.gz` | 158034 | `6d88849f31dd` | — |
| TAIKO | Gate | spot | `TAIKO_USDT` | hourly full-L2 orderbook | 2026-12-12 | `reports/orderbook-l2-1217/archives/gate/spot/orderbooks/TAIKO/2026-12-12/TAIKO_USDT-2026121208.csv.gz` | 186249 | `c749260b4f23` | — |
| TAIKO | Gate | spot | `TAIKO_USDT` | hourly full-L2 orderbook | 2026-12-12 | `reports/orderbook-l2-1217/archives/gate/spot/orderbooks/TAIKO/2026-12-12/TAIKO_USDT-2026121209.csv.gz` | 157358 | `3d6104994c25` | — |
| TAIKO | Gate | spot | `TAIKO_USDT` | hourly full-L2 orderbook | 2026-12-12 | `reports/orderbook-l2-1217/archives/gate/spot/orderbooks/TAIKO/2026-12-12/TAIKO_USDT-2026121210.csv.gz` | 127118 | `72f92ff66d65` | — |
| TAIKO | Gate | spot | `TAIKO_USDT` | hourly full-L2 orderbook | 2026-12-12 | `reports/orderbook-l2-1217/archives/gate/spot/orderbooks/TAIKO/2026-12-12/TAIKO_USDT-2026121211.csv.gz` | 155498 | `e69997a29761` | — |
| TAIKO | Gate | spot | `TAIKO_USDT` | hourly full-L2 orderbook | 2026-12-12 | `reports/orderbook-l2-1217/archives/gate/spot/orderbooks/TAIKO/2026-12-12/TAIKO_USDT-2026121212.csv.gz` | 98921 | `efe34bb1d668` | — |
| TAIKO | Gate | spot | `TAIKO_USDT` | hourly full-L2 orderbook | 2026-12-12 | `reports/orderbook-l2-1217/archives/gate/spot/orderbooks/TAIKO/2026-12-12/TAIKO_USDT-2026121213.csv.gz` | 159809 | `c7941a6403b9` | — |
| TAIKO | Gate | spot | `TAIKO_USDT` | hourly full-L2 orderbook | 2026-12-12 | `reports/orderbook-l2-1217/archives/gate/spot/orderbooks/TAIKO/2026-12-12/TAIKO_USDT-2026121214.csv.gz` | 138806 | `56086fdeeda0` | — |
| TAIKO | Gate | spot | `TAIKO_USDT` | hourly full-L2 orderbook | 2026-12-12 | `reports/orderbook-l2-1217/archives/gate/spot/orderbooks/TAIKO/2026-12-12/TAIKO_USDT-2026121215.csv.gz` | 112307 | `f43847158702` | — |
| TAIKO | Gate | spot | `TAIKO_USDT` | hourly full-L2 orderbook | 2026-12-12 | `reports/orderbook-l2-1217/archives/gate/spot/orderbooks/TAIKO/2026-12-12/TAIKO_USDT-2026121216.csv.gz` | 95347 | `6435e46c1593` | — |
| TAIKO | Gate | spot | `TAIKO_USDT` | hourly full-L2 orderbook | 2026-12-12 | `reports/orderbook-l2-1217/archives/gate/spot/orderbooks/TAIKO/2026-12-12/TAIKO_USDT-2026121217.csv.gz` | 188819 | `ca4363d7f1d4` | — |
| TAIKO | Gate | spot | `TAIKO_USDT` | hourly full-L2 orderbook | 2026-12-12 | `reports/orderbook-l2-1217/archives/gate/spot/orderbooks/TAIKO/2026-12-12/TAIKO_USDT-2026121218.csv.gz` | 119067 | `421f8386a6da` | — |
| TAIKO | Gate | spot | `TAIKO_USDT` | hourly full-L2 orderbook | 2026-12-12 | `reports/orderbook-l2-1217/archives/gate/spot/orderbooks/TAIKO/2026-12-12/TAIKO_USDT-2026121219.csv.gz` | 74846 | `b5850e2a88a9` | — |
| TAIKO | Gate | spot | `TAIKO_USDT` | hourly full-L2 orderbook | 2026-12-12 | `reports/orderbook-l2-1217/archives/gate/spot/orderbooks/TAIKO/2026-12-12/TAIKO_USDT-2026121220.csv.gz` | 148339 | `2d5f7dc3728f` | — |
| TAIKO | Gate | spot | `TAIKO_USDT` | hourly full-L2 orderbook | 2026-12-12 | `reports/orderbook-l2-1217/archives/gate/spot/orderbooks/TAIKO/2026-12-12/TAIKO_USDT-2026121221.csv.gz` | 79818 | `5b32c42b4e7c` | — |
| TAIKO | Gate | spot | `TAIKO_USDT` | hourly full-L2 orderbook | 2026-12-12 | `reports/orderbook-l2-1217/archives/gate/spot/orderbooks/TAIKO/2026-12-12/TAIKO_USDT-2026121222.csv.gz` | 89536 | `850d10db3de7` | — |
| TAIKO | Gate | spot | `TAIKO_USDT` | hourly full-L2 orderbook | 2026-12-12 | `reports/orderbook-l2-1217/archives/gate/spot/orderbooks/TAIKO/2026-12-12/TAIKO_USDT-2026121223.csv.gz` | 120726 | `10e0a18bae0d` | — |
| TAIKO | Gate | spot | `TAIKO_USDT` | depth summary | 2026-12-12 | — | — | — | HTTP 404; exact December archive key unavailable |
| TAIKO | Gate | spot | `TAIKO_USDT` | individual trades | 2026-12-12 | — | — | — | HTTP 404; exact December archive key unavailable |
| TAIKO | Gate | spot | `TAIKO_USDT` | hourly full-L2 orderbook | 2026-12-13 | `reports/orderbook-l2-1217/archives/gate/spot/orderbooks/TAIKO/2026-12-13/TAIKO_USDT-2026121300.csv.gz` | 93309 | `9bc59f06d948` | — |
| TAIKO | Gate | spot | `TAIKO_USDT` | hourly full-L2 orderbook | 2026-12-13 | `reports/orderbook-l2-1217/archives/gate/spot/orderbooks/TAIKO/2026-12-13/TAIKO_USDT-2026121301.csv.gz` | 158321 | `cde67bcc83e7` | — |
| TAIKO | Gate | spot | `TAIKO_USDT` | hourly full-L2 orderbook | 2026-12-13 | `reports/orderbook-l2-1217/archives/gate/spot/orderbooks/TAIKO/2026-12-13/TAIKO_USDT-2026121302.csv.gz` | 106073 | `0ebc4977b987` | — |
| TAIKO | Gate | spot | `TAIKO_USDT` | hourly full-L2 orderbook | 2026-12-13 | `reports/orderbook-l2-1217/archives/gate/spot/orderbooks/TAIKO/2026-12-13/TAIKO_USDT-2026121303.csv.gz` | 132019 | `ea051b34cafe` | — |
| TAIKO | Gate | spot | `TAIKO_USDT` | hourly full-L2 orderbook | 2026-12-13 | `reports/orderbook-l2-1217/archives/gate/spot/orderbooks/TAIKO/2026-12-13/TAIKO_USDT-2026121304.csv.gz` | 837981 | `a5af9e398dcc` | — |
| TAIKO | Gate | spot | `TAIKO_USDT` | hourly full-L2 orderbook | 2026-12-13 | `reports/orderbook-l2-1217/archives/gate/spot/orderbooks/TAIKO/2026-12-13/TAIKO_USDT-2026121305.csv.gz` | 950540 | `55fcfd0c1f94` | — |
| TAIKO | Gate | spot | `TAIKO_USDT` | hourly full-L2 orderbook | 2026-12-13 | `reports/orderbook-l2-1217/archives/gate/spot/orderbooks/TAIKO/2026-12-13/TAIKO_USDT-2026121306.csv.gz` | 570055 | `c3be18a181e5` | — |
| TAIKO | Gate | spot | `TAIKO_USDT` | hourly full-L2 orderbook | 2026-12-13 | `reports/orderbook-l2-1217/archives/gate/spot/orderbooks/TAIKO/2026-12-13/TAIKO_USDT-2026121307.csv.gz` | 512094 | `edfd86d5fef8` | — |
| TAIKO | Gate | spot | `TAIKO_USDT` | hourly full-L2 orderbook | 2026-12-13 | `reports/orderbook-l2-1217/archives/gate/spot/orderbooks/TAIKO/2026-12-13/TAIKO_USDT-2026121308.csv.gz` | 524080 | `69bc77083cd9` | — |
| TAIKO | Gate | spot | `TAIKO_USDT` | hourly full-L2 orderbook | 2026-12-13 | `reports/orderbook-l2-1217/archives/gate/spot/orderbooks/TAIKO/2026-12-13/TAIKO_USDT-2026121309.csv.gz` | 521784 | `538ff1b58178` | — |
| TAIKO | Gate | spot | `TAIKO_USDT` | hourly full-L2 orderbook | 2026-12-13 | `reports/orderbook-l2-1217/archives/gate/spot/orderbooks/TAIKO/2026-12-13/TAIKO_USDT-2026121310.csv.gz` | 532182 | `3f9eab21a201` | — |
| TAIKO | Gate | spot | `TAIKO_USDT` | hourly full-L2 orderbook | 2026-12-13 | `reports/orderbook-l2-1217/archives/gate/spot/orderbooks/TAIKO/2026-12-13/TAIKO_USDT-2026121311.csv.gz` | 584608 | `1edd60a0f968` | — |
| TAIKO | Gate | spot | `TAIKO_USDT` | hourly full-L2 orderbook | 2026-12-13 | `reports/orderbook-l2-1217/archives/gate/spot/orderbooks/TAIKO/2026-12-13/TAIKO_USDT-2026121312.csv.gz` | 468119 | `eb99576841e8` | — |
| TAIKO | Gate | spot | `TAIKO_USDT` | hourly full-L2 orderbook | 2026-12-13 | `reports/orderbook-l2-1217/archives/gate/spot/orderbooks/TAIKO/2026-12-13/TAIKO_USDT-2026121313.csv.gz` | 427486 | `d99a61912371` | — |
| TAIKO | Gate | spot | `TAIKO_USDT` | hourly full-L2 orderbook | 2026-12-13 | `reports/orderbook-l2-1217/archives/gate/spot/orderbooks/TAIKO/2026-12-13/TAIKO_USDT-2026121314.csv.gz` | 350460 | `8ea489c6b490` | — |
| TAIKO | Gate | spot | `TAIKO_USDT` | hourly full-L2 orderbook | 2026-12-13 | `reports/orderbook-l2-1217/archives/gate/spot/orderbooks/TAIKO/2026-12-13/TAIKO_USDT-2026121315.csv.gz` | 362715 | `2925bc7fef4b` | — |
| TAIKO | Gate | spot | `TAIKO_USDT` | hourly full-L2 orderbook | 2026-12-13 | `reports/orderbook-l2-1217/archives/gate/spot/orderbooks/TAIKO/2026-12-13/TAIKO_USDT-2026121316.csv.gz` | 498281 | `84749960249e` | — |
| TAIKO | Gate | spot | `TAIKO_USDT` | hourly full-L2 orderbook | 2026-12-13 | `reports/orderbook-l2-1217/archives/gate/spot/orderbooks/TAIKO/2026-12-13/TAIKO_USDT-2026121317.csv.gz` | 248293 | `d6990c95d0ad` | — |
| TAIKO | Gate | spot | `TAIKO_USDT` | hourly full-L2 orderbook | 2026-12-13 | `reports/orderbook-l2-1217/archives/gate/spot/orderbooks/TAIKO/2026-12-13/TAIKO_USDT-2026121318.csv.gz` | 127379 | `acd5b76f6348` | — |
| TAIKO | Gate | spot | `TAIKO_USDT` | hourly full-L2 orderbook | 2026-12-13 | `reports/orderbook-l2-1217/archives/gate/spot/orderbooks/TAIKO/2026-12-13/TAIKO_USDT-2026121319.csv.gz` | 67776 | `97bb116457b1` | — |
| TAIKO | Gate | spot | `TAIKO_USDT` | hourly full-L2 orderbook | 2026-12-13 | `reports/orderbook-l2-1217/archives/gate/spot/orderbooks/TAIKO/2026-12-13/TAIKO_USDT-2026121320.csv.gz` | 66313 | `dce8f67cfdcc` | — |
| TAIKO | Gate | spot | `TAIKO_USDT` | hourly full-L2 orderbook | 2026-12-13 | `reports/orderbook-l2-1217/archives/gate/spot/orderbooks/TAIKO/2026-12-13/TAIKO_USDT-2026121321.csv.gz` | 99725 | `a881b6985b46` | — |
| TAIKO | Gate | spot | `TAIKO_USDT` | hourly full-L2 orderbook | 2026-12-13 | `reports/orderbook-l2-1217/archives/gate/spot/orderbooks/TAIKO/2026-12-13/TAIKO_USDT-2026121322.csv.gz` | 333517 | `54a81cd99bf0` | — |
| TAIKO | Gate | spot | `TAIKO_USDT` | hourly full-L2 orderbook | 2026-12-13 | `reports/orderbook-l2-1217/archives/gate/spot/orderbooks/TAIKO/2026-12-13/TAIKO_USDT-2026121323.csv.gz` | 281987 | `83fad1bf7572` | — |
| TAIKO | Gate | spot | `TAIKO_USDT` | depth summary | 2026-12-13 | — | — | — | HTTP 404; exact December archive key unavailable |
| TAIKO | Gate | spot | `TAIKO_USDT` | individual trades | 2026-12-13 | — | — | — | HTTP 404; exact December archive key unavailable |
| TAIKO | Gate | spot | `TAIKO_USDT` | hourly full-L2 orderbook | 2026-12-14 | `reports/orderbook-l2-1217/archives/gate/spot/orderbooks/TAIKO/2026-12-14/TAIKO_USDT-2026121400.csv.gz` | 9846478 | `88be753423c8` | — |
| TAIKO | Gate | spot | `TAIKO_USDT` | hourly full-L2 orderbook | 2026-12-14 | `reports/orderbook-l2-1217/archives/gate/spot/orderbooks/TAIKO/2026-12-14/TAIKO_USDT-2026121401.csv.gz` | 7555896 | `80ece0e4b983` | — |
| TAIKO | Gate | spot | `TAIKO_USDT` | hourly full-L2 orderbook | 2026-12-14 | `reports/orderbook-l2-1217/archives/gate/spot/orderbooks/TAIKO/2026-12-14/TAIKO_USDT-2026121402.csv.gz` | 8100539 | `4faeb57878de` | — |
| TAIKO | Gate | spot | `TAIKO_USDT` | hourly full-L2 orderbook | 2026-12-14 | `reports/orderbook-l2-1217/archives/gate/spot/orderbooks/TAIKO/2026-12-14/TAIKO_USDT-2026121403.csv.gz` | 5262670 | `983e8e312bdd` | — |
| TAIKO | Gate | spot | `TAIKO_USDT` | hourly full-L2 orderbook | 2026-12-14 | `reports/orderbook-l2-1217/archives/gate/spot/orderbooks/TAIKO/2026-12-14/TAIKO_USDT-2026121404.csv.gz` | 3051676 | `eda28db895f8` | — |
| TAIKO | Gate | spot | `TAIKO_USDT` | hourly full-L2 orderbook | 2026-12-14 | `reports/orderbook-l2-1217/archives/gate/spot/orderbooks/TAIKO/2026-12-14/TAIKO_USDT-2026121405.csv.gz` | 2291226 | `8045560c884c` | — |
| TAIKO | Gate | spot | `TAIKO_USDT` | hourly full-L2 orderbook | 2026-12-14 | `reports/orderbook-l2-1217/archives/gate/spot/orderbooks/TAIKO/2026-12-14/TAIKO_USDT-2026121406.csv.gz` | 4297407 | `1ac790714df6` | — |
| TAIKO | Gate | spot | `TAIKO_USDT` | hourly full-L2 orderbook | 2026-12-14 | `reports/orderbook-l2-1217/archives/gate/spot/orderbooks/TAIKO/2026-12-14/TAIKO_USDT-2026121407.csv.gz` | 4154630 | `f6f4f612295f` | — |
| TAIKO | Gate | spot | `TAIKO_USDT` | hourly full-L2 orderbook | 2026-12-14 | `reports/orderbook-l2-1217/archives/gate/spot/orderbooks/TAIKO/2026-12-14/TAIKO_USDT-2026121408.csv.gz` | 2061306 | `294dec39d350` | — |
| TAIKO | Gate | spot | `TAIKO_USDT` | hourly full-L2 orderbook | 2026-12-14 | `reports/orderbook-l2-1217/archives/gate/spot/orderbooks/TAIKO/2026-12-14/TAIKO_USDT-2026121409.csv.gz` | 13896 | `83b56bcccc1f` | — |
| TAIKO | Gate | spot | `TAIKO_USDT` | hourly full-L2 orderbook | 2026-12-14 | `reports/orderbook-l2-1217/archives/gate/spot/orderbooks/TAIKO/2026-12-14/TAIKO_USDT-2026121410.csv.gz` | 2384151 | `022cef37fe77` | — |
| TAIKO | Gate | spot | `TAIKO_USDT` | hourly full-L2 orderbook | 2026-12-14 | `reports/orderbook-l2-1217/archives/gate/spot/orderbooks/TAIKO/2026-12-14/TAIKO_USDT-2026121411.csv.gz` | 2816400 | `f89eeaf4f47c` | — |
| TAIKO | Gate | spot | `TAIKO_USDT` | hourly full-L2 orderbook | 2026-12-14 | `reports/orderbook-l2-1217/archives/gate/spot/orderbooks/TAIKO/2026-12-14/TAIKO_USDT-2026121412.csv.gz` | 2585714 | `4137aefbc4f9` | — |
| TAIKO | Gate | spot | `TAIKO_USDT` | hourly full-L2 orderbook | 2026-12-14 | `reports/orderbook-l2-1217/archives/gate/spot/orderbooks/TAIKO/2026-12-14/TAIKO_USDT-2026121413.csv.gz` | 2228966 | `98e77af725fd` | — |
| TAIKO | Gate | spot | `TAIKO_USDT` | hourly full-L2 orderbook | 2026-12-14 | `reports/orderbook-l2-1217/archives/gate/spot/orderbooks/TAIKO/2026-12-14/TAIKO_USDT-2026121414.csv.gz` | 2881889 | `1754f84db19f` | — |
| TAIKO | Gate | spot | `TAIKO_USDT` | hourly full-L2 orderbook | 2026-12-14 | `reports/orderbook-l2-1217/archives/gate/spot/orderbooks/TAIKO/2026-12-14/TAIKO_USDT-2026121415.csv.gz` | 2145925 | `e8733615b801` | — |
| TAIKO | Gate | spot | `TAIKO_USDT` | hourly full-L2 orderbook | 2026-12-14 | `reports/orderbook-l2-1217/archives/gate/spot/orderbooks/TAIKO/2026-12-14/TAIKO_USDT-2026121416.csv.gz` | 2479480 | `5adc2762cca9` | — |
| TAIKO | Gate | spot | `TAIKO_USDT` | hourly full-L2 orderbook | 2026-12-14 | `reports/orderbook-l2-1217/archives/gate/spot/orderbooks/TAIKO/2026-12-14/TAIKO_USDT-2026121417.csv.gz` | 1023343 | `3e824fcee1f3` | — |
| TAIKO | Gate | spot | `TAIKO_USDT` | hourly full-L2 orderbook | 2026-12-14 | `reports/orderbook-l2-1217/archives/gate/spot/orderbooks/TAIKO/2026-12-14/TAIKO_USDT-2026121418.csv.gz` | 1352537 | `f0b235b88e4b` | — |
| TAIKO | Gate | spot | `TAIKO_USDT` | hourly full-L2 orderbook | 2026-12-14 | `reports/orderbook-l2-1217/archives/gate/spot/orderbooks/TAIKO/2026-12-14/TAIKO_USDT-2026121419.csv.gz` | 1722442 | `110d2e80aada` | — |
| TAIKO | Gate | spot | `TAIKO_USDT` | hourly full-L2 orderbook | 2026-12-14 | `reports/orderbook-l2-1217/archives/gate/spot/orderbooks/TAIKO/2026-12-14/TAIKO_USDT-2026121420.csv.gz` | 938064 | `1aa1a8b574a8` | — |
| TAIKO | Gate | spot | `TAIKO_USDT` | hourly full-L2 orderbook | 2026-12-14 | `reports/orderbook-l2-1217/archives/gate/spot/orderbooks/TAIKO/2026-12-14/TAIKO_USDT-2026121421.csv.gz` | 1551529 | `e736560fa812` | — |
| TAIKO | Gate | spot | `TAIKO_USDT` | hourly full-L2 orderbook | 2026-12-14 | `reports/orderbook-l2-1217/archives/gate/spot/orderbooks/TAIKO/2026-12-14/TAIKO_USDT-2026121422.csv.gz` | 1957004 | `b110d8586cc3` | — |
| TAIKO | Gate | spot | `TAIKO_USDT` | hourly full-L2 orderbook | 2026-12-14 | `reports/orderbook-l2-1217/archives/gate/spot/orderbooks/TAIKO/2026-12-14/TAIKO_USDT-2026121423.csv.gz` | 1103816 | `f44eab06eb70` | — |
| TAIKO | Gate | spot | `TAIKO_USDT` | depth summary | 2026-12-14 | — | — | — | HTTP 404; exact December archive key unavailable |
| TAIKO | Gate | spot | `TAIKO_USDT` | individual trades | 2026-12-14 | — | — | — | HTTP 404; exact December archive key unavailable |
| TAIKO | KuCoin | futures | `TAIKOUSDTM` | 50-level depth snapshot | 2026-12-12 | `reports/orderbook-l2-1217/archives/kucoin/futures/orderbooklv50/TAIKOUSDTM/2026-12-12/TAIKOUSDTM-orderbooklv50-2026-12-12.zip` | 4639538 | `1551b0604bd3` | — |
| TAIKO | KuCoin | futures | `TAIKOUSDTM` | individual trades | 2026-12-12 | `reports/orderbook-l2-1217/archives/kucoin/futures/trades/TAIKOUSDTM/2026-12-12/TAIKOUSDTM-trades-2026-12-12.zip` | 6371 | `b0f6ec2ef998` | — |
| TAIKO | KuCoin | futures | `TAIKOUSDTM` | 50-level depth snapshot | 2026-12-13 | `reports/orderbook-l2-1217/archives/kucoin/futures/orderbooklv50/TAIKOUSDTM/2026-12-13/TAIKOUSDTM-orderbooklv50-2026-12-13.zip` | 5356144 | `caed2cd0b684` | — |
| TAIKO | KuCoin | futures | `TAIKOUSDTM` | individual trades | 2026-12-13 | `reports/orderbook-l2-1217/archives/kucoin/futures/trades/TAIKOUSDTM/2026-12-13/TAIKOUSDTM-trades-2026-12-13.zip` | 12222 | `43dd8179fdf0` | — |
| TAIKO | KuCoin | futures | `TAIKOUSDTM` | 50-level depth snapshot | 2026-12-14 | `reports/orderbook-l2-1217/archives/kucoin/futures/orderbooklv50/TAIKOUSDTM/2026-12-14/TAIKOUSDTM-orderbooklv50-2026-12-14.zip` | 12885299 | `ba82e57f5eda` | — |
| TAIKO | KuCoin | futures | `TAIKOUSDTM` | individual trades | 2026-12-14 | `reports/orderbook-l2-1217/archives/kucoin/futures/trades/TAIKOUSDTM/2026-12-14/TAIKOUSDTM-trades-2026-12-14.zip` | 193590 | `ad884fddecef` | — |
| TAIKO | Binance | futures | `TAIKOUSDT` | full L2 orderbook | 2026-12-12 | — | — | — | No dated historical book archive found in Binance Public Data |
| TAIKO | Binance | futures | `TAIKOUSDT` | depth summary | 2026-12-12 | — | — | — | No dated historical book archive found in Binance Public Data |
| TAIKO | Binance | futures | `TAIKOUSDT` | full L2 orderbook | 2026-12-13 | — | — | — | No dated historical book archive found in Binance Public Data |
| TAIKO | Binance | futures | `TAIKOUSDT` | depth summary | 2026-12-13 | — | — | — | No dated historical book archive found in Binance Public Data |
| TAIKO | Binance | futures | `TAIKOUSDT` | full L2 orderbook | 2026-12-14 | — | — | — | No dated historical book archive found in Binance Public Data |
| TAIKO | Binance | futures | `TAIKOUSDT` | depth summary | 2026-12-14 | — | — | — | No dated historical book archive found in Binance Public Data |
| FRAX | Binance | futures | `FRAXUSDT` | individual trades | 2026-12-14 | `reports/orderbook-l2-1217/archives/binance/futures/trades/FRAXUSDT/2026-12-14/FRAXUSDT-trades-2026-12-14.zip` | 173076 | `0b8b0f603870` | — |
| FRAX | Binance | futures | `FRAXUSDT` | individual trades | 2026-12-15 | `reports/orderbook-l2-1217/archives/binance/futures/trades/FRAXUSDT/2026-12-15/FRAXUSDT-trades-2026-12-15.zip` | 20969903 | `481831699a5c` | — |
| FRAX | Binance | spot | `FRAXUSDT` | individual trades | 2026-12-14 | `reports/orderbook-l2-1217/archives/binance/spot/trades/FRAXUSDT/2026-12-14/FRAXUSDT-trades-2026-12-14.zip` | 37322 | `9eff4bfde6d8` | — |
| FRAX | Binance | spot | `FRAXUSDT` | individual trades | 2026-12-15 | `reports/orderbook-l2-1217/archives/binance/spot/trades/FRAXUSDT/2026-12-15/FRAXUSDT-trades-2026-12-15.zip` | 2927992 | `acaeece256ec` | — |
| FRAX | Gate | spot | `FRAX_USDT` | hourly full-L2 orderbook | 2026-12-14 | `reports/orderbook-l2-1217/archives/gate/spot/orderbooks/FRAX/2026-12-14/FRAX_USDT-2026121400.csv.gz` | 10860 | `f5d42c44b41d` | — |
| FRAX | Gate | spot | `FRAX_USDT` | hourly full-L2 orderbook | 2026-12-14 | `reports/orderbook-l2-1217/archives/gate/spot/orderbooks/FRAX/2026-12-14/FRAX_USDT-2026121401.csv.gz` | 8286 | `e0bf31aea75a` | — |
| FRAX | Gate | spot | `FRAX_USDT` | hourly full-L2 orderbook | 2026-12-14 | `reports/orderbook-l2-1217/archives/gate/spot/orderbooks/FRAX/2026-12-14/FRAX_USDT-2026121402.csv.gz` | 17108 | `ff0266b61840` | — |
| FRAX | Gate | spot | `FRAX_USDT` | hourly full-L2 orderbook | 2026-12-14 | `reports/orderbook-l2-1217/archives/gate/spot/orderbooks/FRAX/2026-12-14/FRAX_USDT-2026121403.csv.gz` | 16492 | `5fdc5270b262` | — |
| FRAX | Gate | spot | `FRAX_USDT` | hourly full-L2 orderbook | 2026-12-14 | `reports/orderbook-l2-1217/archives/gate/spot/orderbooks/FRAX/2026-12-14/FRAX_USDT-2026121404.csv.gz` | 12959 | `bb4f1a1607dc` | — |
| FRAX | Gate | spot | `FRAX_USDT` | hourly full-L2 orderbook | 2026-12-14 | `reports/orderbook-l2-1217/archives/gate/spot/orderbooks/FRAX/2026-12-14/FRAX_USDT-2026121405.csv.gz` | 6275 | `2c388b70f390` | — |
| FRAX | Gate | spot | `FRAX_USDT` | hourly full-L2 orderbook | 2026-12-14 | `reports/orderbook-l2-1217/archives/gate/spot/orderbooks/FRAX/2026-12-14/FRAX_USDT-2026121406.csv.gz` | 6190 | `212aef9b0626` | — |
| FRAX | Gate | spot | `FRAX_USDT` | hourly full-L2 orderbook | 2026-12-14 | `reports/orderbook-l2-1217/archives/gate/spot/orderbooks/FRAX/2026-12-14/FRAX_USDT-2026121407.csv.gz` | 8873 | `1d06fcc044f8` | — |
| FRAX | Gate | spot | `FRAX_USDT` | hourly full-L2 orderbook | 2026-12-14 | `reports/orderbook-l2-1217/archives/gate/spot/orderbooks/FRAX/2026-12-14/FRAX_USDT-2026121408.csv.gz` | 14880 | `86dbaf52ed65` | — |
| FRAX | Gate | spot | `FRAX_USDT` | hourly full-L2 orderbook | 2026-12-14 | `reports/orderbook-l2-1217/archives/gate/spot/orderbooks/FRAX/2026-12-14/FRAX_USDT-2026121409.csv.gz` | 1732 | `c4b61b2de48e` | — |
| FRAX | Gate | spot | `FRAX_USDT` | hourly full-L2 orderbook | 2026-12-14 | `reports/orderbook-l2-1217/archives/gate/spot/orderbooks/FRAX/2026-12-14/FRAX_USDT-2026121410.csv.gz` | 25520 | `1250ac822c18` | — |
| FRAX | Gate | spot | `FRAX_USDT` | hourly full-L2 orderbook | 2026-12-14 | `reports/orderbook-l2-1217/archives/gate/spot/orderbooks/FRAX/2026-12-14/FRAX_USDT-2026121411.csv.gz` | 15651 | `7eed8236dfa6` | — |
| FRAX | Gate | spot | `FRAX_USDT` | hourly full-L2 orderbook | 2026-12-14 | `reports/orderbook-l2-1217/archives/gate/spot/orderbooks/FRAX/2026-12-14/FRAX_USDT-2026121412.csv.gz` | 18115 | `e707a7aab2ab` | — |
| FRAX | Gate | spot | `FRAX_USDT` | hourly full-L2 orderbook | 2026-12-14 | `reports/orderbook-l2-1217/archives/gate/spot/orderbooks/FRAX/2026-12-14/FRAX_USDT-2026121413.csv.gz` | 27802 | `4d296ef247a9` | — |
| FRAX | Gate | spot | `FRAX_USDT` | hourly full-L2 orderbook | 2026-12-14 | `reports/orderbook-l2-1217/archives/gate/spot/orderbooks/FRAX/2026-12-14/FRAX_USDT-2026121414.csv.gz` | 14365 | `ee930dd4928e` | — |
| FRAX | Gate | spot | `FRAX_USDT` | hourly full-L2 orderbook | 2026-12-14 | `reports/orderbook-l2-1217/archives/gate/spot/orderbooks/FRAX/2026-12-14/FRAX_USDT-2026121415.csv.gz` | 12333 | `adfa758cdbb2` | — |
| FRAX | Gate | spot | `FRAX_USDT` | hourly full-L2 orderbook | 2026-12-14 | `reports/orderbook-l2-1217/archives/gate/spot/orderbooks/FRAX/2026-12-14/FRAX_USDT-2026121416.csv.gz` | 15187 | `b11cdd0dbd28` | — |
| FRAX | Gate | spot | `FRAX_USDT` | hourly full-L2 orderbook | 2026-12-14 | `reports/orderbook-l2-1217/archives/gate/spot/orderbooks/FRAX/2026-12-14/FRAX_USDT-2026121417.csv.gz` | 12433 | `47e3c8ef5a54` | — |
| FRAX | Gate | spot | `FRAX_USDT` | hourly full-L2 orderbook | 2026-12-14 | `reports/orderbook-l2-1217/archives/gate/spot/orderbooks/FRAX/2026-12-14/FRAX_USDT-2026121418.csv.gz` | 10877 | `7eb6494f7ec8` | — |
| FRAX | Gate | spot | `FRAX_USDT` | hourly full-L2 orderbook | 2026-12-14 | `reports/orderbook-l2-1217/archives/gate/spot/orderbooks/FRAX/2026-12-14/FRAX_USDT-2026121419.csv.gz` | 12521 | `a0b9bdd57f11` | — |
| FRAX | Gate | spot | `FRAX_USDT` | hourly full-L2 orderbook | 2026-12-14 | `reports/orderbook-l2-1217/archives/gate/spot/orderbooks/FRAX/2026-12-14/FRAX_USDT-2026121420.csv.gz` | 15631 | `87150407f04b` | — |
| FRAX | Gate | spot | `FRAX_USDT` | hourly full-L2 orderbook | 2026-12-14 | `reports/orderbook-l2-1217/archives/gate/spot/orderbooks/FRAX/2026-12-14/FRAX_USDT-2026121421.csv.gz` | 20250 | `65ff0c94628f` | — |
| FRAX | Gate | spot | `FRAX_USDT` | hourly full-L2 orderbook | 2026-12-14 | `reports/orderbook-l2-1217/archives/gate/spot/orderbooks/FRAX/2026-12-14/FRAX_USDT-2026121422.csv.gz` | 58419 | `b759de508b25` | — |
| FRAX | Gate | spot | `FRAX_USDT` | hourly full-L2 orderbook | 2026-12-14 | `reports/orderbook-l2-1217/archives/gate/spot/orderbooks/FRAX/2026-12-14/FRAX_USDT-2026121423.csv.gz` | 31909 | `70b4e1b27605` | — |
| FRAX | Gate | spot | `FRAX_USDT` | depth summary | 2026-12-14 | — | — | — | HTTP 404; exact December archive key unavailable |
| FRAX | Gate | spot | `FRAX_USDT` | individual trades | 2026-12-14 | — | — | — | HTTP 404; exact December archive key unavailable |
| FRAX | Gate | spot | `FRAX_USDT` | hourly full-L2 orderbook | 2026-12-15 | `reports/orderbook-l2-1217/archives/gate/spot/orderbooks/FRAX/2026-12-15/FRAX_USDT-2026121500.csv.gz` | 11385 | `d1d593ce16d5` | — |
| FRAX | Gate | spot | `FRAX_USDT` | hourly full-L2 orderbook | 2026-12-15 | `reports/orderbook-l2-1217/archives/gate/spot/orderbooks/FRAX/2026-12-15/FRAX_USDT-2026121501.csv.gz` | 9160 | `1a74fb0268b7` | — |
| FRAX | Gate | spot | `FRAX_USDT` | hourly full-L2 orderbook | 2026-12-15 | `reports/orderbook-l2-1217/archives/gate/spot/orderbooks/FRAX/2026-12-15/FRAX_USDT-2026121502.csv.gz` | 6227 | `f654143f3619` | — |
| FRAX | Gate | spot | `FRAX_USDT` | hourly full-L2 orderbook | 2026-12-15 | `reports/orderbook-l2-1217/archives/gate/spot/orderbooks/FRAX/2026-12-15/FRAX_USDT-2026121503.csv.gz` | 9653 | `d23f29ca5700` | — |
| FRAX | Gate | spot | `FRAX_USDT` | hourly full-L2 orderbook | 2026-12-15 | `reports/orderbook-l2-1217/archives/gate/spot/orderbooks/FRAX/2026-12-15/FRAX_USDT-2026121504.csv.gz` | 13223 | `f5c00f443132` | — |
| FRAX | Gate | spot | `FRAX_USDT` | hourly full-L2 orderbook | 2026-12-15 | `reports/orderbook-l2-1217/archives/gate/spot/orderbooks/FRAX/2026-12-15/FRAX_USDT-2026121505.csv.gz` | 8052 | `ea8136e4ca7e` | — |
| FRAX | Gate | spot | `FRAX_USDT` | hourly full-L2 orderbook | 2026-12-15 | `reports/orderbook-l2-1217/archives/gate/spot/orderbooks/FRAX/2026-12-15/FRAX_USDT-2026121506.csv.gz` | 20123 | `9489a65f6ea1` | — |
| FRAX | Gate | spot | `FRAX_USDT` | hourly full-L2 orderbook | 2026-12-15 | `reports/orderbook-l2-1217/archives/gate/spot/orderbooks/FRAX/2026-12-15/FRAX_USDT-2026121507.csv.gz` | 27579 | `c18c8e7e195d` | — |
| FRAX | Gate | spot | `FRAX_USDT` | hourly full-L2 orderbook | 2026-12-15 | `reports/orderbook-l2-1217/archives/gate/spot/orderbooks/FRAX/2026-12-15/FRAX_USDT-2026121508.csv.gz` | 16659 | `253e4841c6a3` | — |
| FRAX | Gate | spot | `FRAX_USDT` | hourly full-L2 orderbook | 2026-12-15 | `reports/orderbook-l2-1217/archives/gate/spot/orderbooks/FRAX/2026-12-15/FRAX_USDT-2026121509.csv.gz` | 103493 | `6d0fad789419` | — |
| FRAX | Gate | spot | `FRAX_USDT` | hourly full-L2 orderbook | 2026-12-15 | `reports/orderbook-l2-1217/archives/gate/spot/orderbooks/FRAX/2026-12-15/FRAX_USDT-2026121510.csv.gz` | 158956 | `f120d5b32194` | — |
| FRAX | Gate | spot | `FRAX_USDT` | hourly full-L2 orderbook | 2026-12-15 | `reports/orderbook-l2-1217/archives/gate/spot/orderbooks/FRAX/2026-12-15/FRAX_USDT-2026121511.csv.gz` | 133069 | `97f85ec138af` | — |
| FRAX | Gate | spot | `FRAX_USDT` | hourly full-L2 orderbook | 2026-12-15 | `reports/orderbook-l2-1217/archives/gate/spot/orderbooks/FRAX/2026-12-15/FRAX_USDT-2026121512.csv.gz` | 142584 | `e776d7f6a720` | — |
| FRAX | Gate | spot | `FRAX_USDT` | hourly full-L2 orderbook | 2026-12-15 | `reports/orderbook-l2-1217/archives/gate/spot/orderbooks/FRAX/2026-12-15/FRAX_USDT-2026121513.csv.gz` | 348370 | `77a3465bf050` | — |
| FRAX | Gate | spot | `FRAX_USDT` | hourly full-L2 orderbook | 2026-12-15 | `reports/orderbook-l2-1217/archives/gate/spot/orderbooks/FRAX/2026-12-15/FRAX_USDT-2026121514.csv.gz` | 278048 | `dd130953f1c7` | — |
| FRAX | Gate | spot | `FRAX_USDT` | hourly full-L2 orderbook | 2026-12-15 | `reports/orderbook-l2-1217/archives/gate/spot/orderbooks/FRAX/2026-12-15/FRAX_USDT-2026121515.csv.gz` | 181906 | `074281c473b6` | — |
| FRAX | Gate | spot | `FRAX_USDT` | hourly full-L2 orderbook | 2026-12-15 | `reports/orderbook-l2-1217/archives/gate/spot/orderbooks/FRAX/2026-12-15/FRAX_USDT-2026121516.csv.gz` | 157886 | `faf6d0881a34` | — |
| FRAX | Gate | spot | `FRAX_USDT` | hourly full-L2 orderbook | 2026-12-15 | `reports/orderbook-l2-1217/archives/gate/spot/orderbooks/FRAX/2026-12-15/FRAX_USDT-2026121517.csv.gz` | 140579 | `eca0b1331047` | — |
| FRAX | Gate | spot | `FRAX_USDT` | hourly full-L2 orderbook | 2026-12-15 | `reports/orderbook-l2-1217/archives/gate/spot/orderbooks/FRAX/2026-12-15/FRAX_USDT-2026121518.csv.gz` | 161061 | `dff7e2652c13` | — |
| FRAX | Gate | spot | `FRAX_USDT` | hourly full-L2 orderbook | 2026-12-15 | `reports/orderbook-l2-1217/archives/gate/spot/orderbooks/FRAX/2026-12-15/FRAX_USDT-2026121519.csv.gz` | 147574 | `896b219587cd` | — |
| FRAX | Gate | spot | `FRAX_USDT` | hourly full-L2 orderbook | 2026-12-15 | `reports/orderbook-l2-1217/archives/gate/spot/orderbooks/FRAX/2026-12-15/FRAX_USDT-2026121520.csv.gz` | 285415 | `0ce606a17ac0` | — |
| FRAX | Gate | spot | `FRAX_USDT` | hourly full-L2 orderbook | 2026-12-15 | `reports/orderbook-l2-1217/archives/gate/spot/orderbooks/FRAX/2026-12-15/FRAX_USDT-2026121521.csv.gz` | 254028 | `a19eec4cd3a0` | — |
| FRAX | Gate | spot | `FRAX_USDT` | hourly full-L2 orderbook | 2026-12-15 | `reports/orderbook-l2-1217/archives/gate/spot/orderbooks/FRAX/2026-12-15/FRAX_USDT-2026121522.csv.gz` | 206793 | `4128d564f8b8` | — |
| FRAX | Gate | spot | `FRAX_USDT` | hourly full-L2 orderbook | 2026-12-15 | `reports/orderbook-l2-1217/archives/gate/spot/orderbooks/FRAX/2026-12-15/FRAX_USDT-2026121523.csv.gz` | 455841 | `d497b18a90f9` | — |
| FRAX | Gate | spot | `FRAX_USDT` | depth summary | 2026-12-15 | — | — | — | HTTP 404; exact December archive key unavailable |
| FRAX | Gate | spot | `FRAX_USDT` | individual trades | 2026-12-15 | — | — | — | HTTP 404; exact December archive key unavailable |
| FRAX | KuCoin | futures | `FRAXUSDTM` | 50-level depth snapshot | 2026-12-14 | `reports/orderbook-l2-1217/archives/kucoin/futures/orderbooklv50/FRAXUSDTM/2026-12-14/FRAXUSDTM-orderbooklv50-2026-12-14.zip` | 4555990 | `20eeaf1c4281` | — |
| FRAX | KuCoin | futures | `FRAXUSDTM` | individual trades | 2026-12-14 | `reports/orderbook-l2-1217/archives/kucoin/futures/trades/FRAXUSDTM/2026-12-14/FRAXUSDTM-trades-2026-12-14.zip` | 5378 | `d11254f0c511` | — |
| FRAX | KuCoin | futures | `FRAXUSDTM` | 50-level depth snapshot | 2026-12-15 | `reports/orderbook-l2-1217/archives/kucoin/futures/orderbooklv50/FRAXUSDTM/2026-12-15/FRAXUSDTM-orderbooklv50-2026-12-15.zip` | 9907875 | `e60826bf8055` | — |
| FRAX | KuCoin | futures | `FRAXUSDTM` | individual trades | 2026-12-15 | `reports/orderbook-l2-1217/archives/kucoin/futures/trades/FRAXUSDTM/2026-12-15/FRAXUSDTM-trades-2026-12-15.zip` | 149017 | `12f80b99dec4` | — |
| FRAX | Binance | futures | `FRAXUSDT` | full L2 orderbook | 2026-12-14 | — | — | — | No dated historical book archive found in Binance Public Data |
| FRAX | Binance | futures | `FRAXUSDT` | depth summary | 2026-12-14 | — | — | — | No dated historical book archive found in Binance Public Data |
| FRAX | Binance | futures | `FRAXUSDT` | full L2 orderbook | 2026-12-15 | — | — | — | No dated historical book archive found in Binance Public Data |
| FRAX | Binance | futures | `FRAXUSDT` | depth summary | 2026-12-15 | — | — | — | No dated historical book archive found in Binance Public Data |
| FRAX | Binance | spot | `FRAXUSDT` | full L2 orderbook | 2026-12-14 | — | — | — | No dated historical book archive found in Binance Public Data |
| FRAX | Binance | spot | `FRAXUSDT` | depth summary | 2026-12-14 | — | — | — | No dated historical book archive found in Binance Public Data |
| FRAX | Binance | spot | `FRAXUSDT` | full L2 orderbook | 2026-12-15 | — | — | — | No dated historical book archive found in Binance Public Data |
| FRAX | Binance | spot | `FRAXUSDT` | depth summary | 2026-12-15 | — | — | — | No dated historical book archive found in Binance Public Data |
| ARK | Binance | futures | `ARKUSDT` | individual trades | 2026-12-14 | `reports/orderbook-l2-1217/archives/binance/futures/trades/ARKUSDT/2026-12-14/ARKUSDT-trades-2026-12-14.zip` | 1187847 | `75cd74e02275` | — |
| ARK | Binance | futures | `ARKUSDT` | individual trades | 2026-12-15 | `reports/orderbook-l2-1217/archives/binance/futures/trades/ARKUSDT/2026-12-15/ARKUSDT-trades-2026-12-15.zip` | 14380789 | `eb74ede29fd1` | — |
| ARK | Binance | spot | `ARKUSDT` | individual trades | 2026-12-14 | `reports/orderbook-l2-1217/archives/binance/spot/trades/ARKUSDT/2026-12-14/ARKUSDT-trades-2026-12-14.zip` | 174286 | `ddf2741cde80` | — |
| ARK | Binance | spot | `ARKUSDT` | individual trades | 2026-12-15 | `reports/orderbook-l2-1217/archives/binance/spot/trades/ARKUSDT/2026-12-15/ARKUSDT-trades-2026-12-15.zip` | 3284298 | `89978a26cd8d` | — |
| ARK | Gate | spot | `ARK_USDT` | hourly full-L2 orderbook | 2026-12-14 | `reports/orderbook-l2-1217/archives/gate/spot/orderbooks/ARK/2026-12-14/ARK_USDT-2026121400.csv.gz` | 161919 | `0d99b550e49e` | — |
| ARK | Gate | spot | `ARK_USDT` | hourly full-L2 orderbook | 2026-12-14 | `reports/orderbook-l2-1217/archives/gate/spot/orderbooks/ARK/2026-12-14/ARK_USDT-2026121401.csv.gz` | 72349 | `972da1a71205` | — |
| ARK | Gate | spot | `ARK_USDT` | hourly full-L2 orderbook | 2026-12-14 | `reports/orderbook-l2-1217/archives/gate/spot/orderbooks/ARK/2026-12-14/ARK_USDT-2026121402.csv.gz` | 88635 | `ba81710012e9` | — |
| ARK | Gate | spot | `ARK_USDT` | hourly full-L2 orderbook | 2026-12-14 | `reports/orderbook-l2-1217/archives/gate/spot/orderbooks/ARK/2026-12-14/ARK_USDT-2026121403.csv.gz` | 91944 | `92152280e8dc` | — |
| ARK | Gate | spot | `ARK_USDT` | hourly full-L2 orderbook | 2026-12-14 | `reports/orderbook-l2-1217/archives/gate/spot/orderbooks/ARK/2026-12-14/ARK_USDT-2026121404.csv.gz` | 73698 | `0e15e7a22f1b` | — |
| ARK | Gate | spot | `ARK_USDT` | hourly full-L2 orderbook | 2026-12-14 | `reports/orderbook-l2-1217/archives/gate/spot/orderbooks/ARK/2026-12-14/ARK_USDT-2026121405.csv.gz` | 57383 | `06b4003c1173` | — |
| ARK | Gate | spot | `ARK_USDT` | hourly full-L2 orderbook | 2026-12-14 | `reports/orderbook-l2-1217/archives/gate/spot/orderbooks/ARK/2026-12-14/ARK_USDT-2026121406.csv.gz` | 34880 | `c059ea2286d8` | — |
| ARK | Gate | spot | `ARK_USDT` | hourly full-L2 orderbook | 2026-12-14 | `reports/orderbook-l2-1217/archives/gate/spot/orderbooks/ARK/2026-12-14/ARK_USDT-2026121407.csv.gz` | 53486 | `228c953ea4bb` | — |
| ARK | Gate | spot | `ARK_USDT` | hourly full-L2 orderbook | 2026-12-14 | `reports/orderbook-l2-1217/archives/gate/spot/orderbooks/ARK/2026-12-14/ARK_USDT-2026121408.csv.gz` | 52729 | `3e268c3c08f5` | — |
| ARK | Gate | spot | `ARK_USDT` | hourly full-L2 orderbook | 2026-12-14 | `reports/orderbook-l2-1217/archives/gate/spot/orderbooks/ARK/2026-12-14/ARK_USDT-2026121409.csv.gz` | 2195 | `6054ccafbfa3` | — |
| ARK | Gate | spot | `ARK_USDT` | hourly full-L2 orderbook | 2026-12-14 | `reports/orderbook-l2-1217/archives/gate/spot/orderbooks/ARK/2026-12-14/ARK_USDT-2026121410.csv.gz` | 31316 | `efc4494e8b6f` | — |
| ARK | Gate | spot | `ARK_USDT` | hourly full-L2 orderbook | 2026-12-14 | `reports/orderbook-l2-1217/archives/gate/spot/orderbooks/ARK/2026-12-14/ARK_USDT-2026121411.csv.gz` | 32892 | `1baa31564067` | — |
| ARK | Gate | spot | `ARK_USDT` | hourly full-L2 orderbook | 2026-12-14 | `reports/orderbook-l2-1217/archives/gate/spot/orderbooks/ARK/2026-12-14/ARK_USDT-2026121412.csv.gz` | 23454 | `b5c409e85fa9` | — |
| ARK | Gate | spot | `ARK_USDT` | hourly full-L2 orderbook | 2026-12-14 | `reports/orderbook-l2-1217/archives/gate/spot/orderbooks/ARK/2026-12-14/ARK_USDT-2026121413.csv.gz` | 22668 | `8af1cffcb99f` | — |
| ARK | Gate | spot | `ARK_USDT` | hourly full-L2 orderbook | 2026-12-14 | `reports/orderbook-l2-1217/archives/gate/spot/orderbooks/ARK/2026-12-14/ARK_USDT-2026121414.csv.gz` | 32949 | `5c62a2648352` | — |
| ARK | Gate | spot | `ARK_USDT` | hourly full-L2 orderbook | 2026-12-14 | `reports/orderbook-l2-1217/archives/gate/spot/orderbooks/ARK/2026-12-14/ARK_USDT-2026121415.csv.gz` | 25974 | `7df9ee226283` | — |
| ARK | Gate | spot | `ARK_USDT` | hourly full-L2 orderbook | 2026-12-14 | `reports/orderbook-l2-1217/archives/gate/spot/orderbooks/ARK/2026-12-14/ARK_USDT-2026121416.csv.gz` | 21463 | `d02a6a0b0230` | — |
| ARK | Gate | spot | `ARK_USDT` | hourly full-L2 orderbook | 2026-12-14 | `reports/orderbook-l2-1217/archives/gate/spot/orderbooks/ARK/2026-12-14/ARK_USDT-2026121417.csv.gz` | 22313 | `be9060b8aee9` | — |
| ARK | Gate | spot | `ARK_USDT` | hourly full-L2 orderbook | 2026-12-14 | `reports/orderbook-l2-1217/archives/gate/spot/orderbooks/ARK/2026-12-14/ARK_USDT-2026121418.csv.gz` | 14114 | `3584992297ea` | — |
| ARK | Gate | spot | `ARK_USDT` | hourly full-L2 orderbook | 2026-12-14 | `reports/orderbook-l2-1217/archives/gate/spot/orderbooks/ARK/2026-12-14/ARK_USDT-2026121419.csv.gz` | 13373 | `f9481df7278f` | — |
| ARK | Gate | spot | `ARK_USDT` | hourly full-L2 orderbook | 2026-12-14 | `reports/orderbook-l2-1217/archives/gate/spot/orderbooks/ARK/2026-12-14/ARK_USDT-2026121420.csv.gz` | 23436 | `9f452deda20e` | — |
| ARK | Gate | spot | `ARK_USDT` | hourly full-L2 orderbook | 2026-12-14 | `reports/orderbook-l2-1217/archives/gate/spot/orderbooks/ARK/2026-12-14/ARK_USDT-2026121421.csv.gz` | 27589 | `6f104b121957` | — |
| ARK | Gate | spot | `ARK_USDT` | hourly full-L2 orderbook | 2026-12-14 | `reports/orderbook-l2-1217/archives/gate/spot/orderbooks/ARK/2026-12-14/ARK_USDT-2026121422.csv.gz` | 59342 | `d50a0973e4f5` | — |
| ARK | Gate | spot | `ARK_USDT` | hourly full-L2 orderbook | 2026-12-14 | `reports/orderbook-l2-1217/archives/gate/spot/orderbooks/ARK/2026-12-14/ARK_USDT-2026121423.csv.gz` | 63503 | `68ba09cf8ef7` | — |
| ARK | Gate | spot | `ARK_USDT` | depth summary | 2026-12-14 | — | — | — | HTTP 404; exact December archive key unavailable |
| ARK | Gate | spot | `ARK_USDT` | individual trades | 2026-12-14 | — | — | — | HTTP 404; exact December archive key unavailable |
| ARK | Gate | spot | `ARK_USDT` | hourly full-L2 orderbook | 2026-12-15 | `reports/orderbook-l2-1217/archives/gate/spot/orderbooks/ARK/2026-12-15/ARK_USDT-2026121500.csv.gz` | 66261 | `319a8cacdeb9` | — |
| ARK | Gate | spot | `ARK_USDT` | hourly full-L2 orderbook | 2026-12-15 | `reports/orderbook-l2-1217/archives/gate/spot/orderbooks/ARK/2026-12-15/ARK_USDT-2026121501.csv.gz` | 27747 | `16db49cb7af9` | — |
| ARK | Gate | spot | `ARK_USDT` | hourly full-L2 orderbook | 2026-12-15 | `reports/orderbook-l2-1217/archives/gate/spot/orderbooks/ARK/2026-12-15/ARK_USDT-2026121502.csv.gz` | 22655 | `01f45bd51d73` | — |
| ARK | Gate | spot | `ARK_USDT` | hourly full-L2 orderbook | 2026-12-15 | `reports/orderbook-l2-1217/archives/gate/spot/orderbooks/ARK/2026-12-15/ARK_USDT-2026121503.csv.gz` | 30461 | `4ab2d23e893d` | — |
| ARK | Gate | spot | `ARK_USDT` | hourly full-L2 orderbook | 2026-12-15 | `reports/orderbook-l2-1217/archives/gate/spot/orderbooks/ARK/2026-12-15/ARK_USDT-2026121504.csv.gz` | 75558 | `0f52da801455` | — |
| ARK | Gate | spot | `ARK_USDT` | hourly full-L2 orderbook | 2026-12-15 | `reports/orderbook-l2-1217/archives/gate/spot/orderbooks/ARK/2026-12-15/ARK_USDT-2026121505.csv.gz` | 21073 | `9aebbaeab3b7` | — |
| ARK | Gate | spot | `ARK_USDT` | hourly full-L2 orderbook | 2026-12-15 | `reports/orderbook-l2-1217/archives/gate/spot/orderbooks/ARK/2026-12-15/ARK_USDT-2026121506.csv.gz` | 29140 | `3cac0b06c977` | — |
| ARK | Gate | spot | `ARK_USDT` | hourly full-L2 orderbook | 2026-12-15 | `reports/orderbook-l2-1217/archives/gate/spot/orderbooks/ARK/2026-12-15/ARK_USDT-2026121507.csv.gz` | 25436 | `1b513bfb26f3` | — |
| ARK | Gate | spot | `ARK_USDT` | hourly full-L2 orderbook | 2026-12-15 | `reports/orderbook-l2-1217/archives/gate/spot/orderbooks/ARK/2026-12-15/ARK_USDT-2026121508.csv.gz` | 34137 | `eb2ca62292d8` | — |
| ARK | Gate | spot | `ARK_USDT` | hourly full-L2 orderbook | 2026-12-15 | `reports/orderbook-l2-1217/archives/gate/spot/orderbooks/ARK/2026-12-15/ARK_USDT-2026121509.csv.gz` | 24171 | `0ee7744b9ef1` | — |
| ARK | Gate | spot | `ARK_USDT` | hourly full-L2 orderbook | 2026-12-15 | `reports/orderbook-l2-1217/archives/gate/spot/orderbooks/ARK/2026-12-15/ARK_USDT-2026121510.csv.gz` | 21221 | `2076dd5b3b7e` | — |
| ARK | Gate | spot | `ARK_USDT` | hourly full-L2 orderbook | 2026-12-15 | `reports/orderbook-l2-1217/archives/gate/spot/orderbooks/ARK/2026-12-15/ARK_USDT-2026121511.csv.gz` | 148860 | `c2d71c355159` | — |
| ARK | Gate | spot | `ARK_USDT` | hourly full-L2 orderbook | 2026-12-15 | `reports/orderbook-l2-1217/archives/gate/spot/orderbooks/ARK/2026-12-15/ARK_USDT-2026121512.csv.gz` | 92341 | `02e19ad358de` | — |
| ARK | Gate | spot | `ARK_USDT` | hourly full-L2 orderbook | 2026-12-15 | `reports/orderbook-l2-1217/archives/gate/spot/orderbooks/ARK/2026-12-15/ARK_USDT-2026121513.csv.gz` | 124607 | `442fd42c6df9` | — |
| ARK | Gate | spot | `ARK_USDT` | hourly full-L2 orderbook | 2026-12-15 | `reports/orderbook-l2-1217/archives/gate/spot/orderbooks/ARK/2026-12-15/ARK_USDT-2026121514.csv.gz` | 3174029 | `39758009aa25` | — |
| ARK | Gate | spot | `ARK_USDT` | hourly full-L2 orderbook | 2026-12-15 | `reports/orderbook-l2-1217/archives/gate/spot/orderbooks/ARK/2026-12-15/ARK_USDT-2026121515.csv.gz` | 2954230 | `3624bc8ef467` | — |
| ARK | Gate | spot | `ARK_USDT` | hourly full-L2 orderbook | 2026-12-15 | `reports/orderbook-l2-1217/archives/gate/spot/orderbooks/ARK/2026-12-15/ARK_USDT-2026121516.csv.gz` | 4143292 | `9a02ebcb461a` | — |
| ARK | Gate | spot | `ARK_USDT` | hourly full-L2 orderbook | 2026-12-15 | `reports/orderbook-l2-1217/archives/gate/spot/orderbooks/ARK/2026-12-15/ARK_USDT-2026121517.csv.gz` | 1657387 | `2757d5cf719c` | — |
| ARK | Gate | spot | `ARK_USDT` | hourly full-L2 orderbook | 2026-12-15 | `reports/orderbook-l2-1217/archives/gate/spot/orderbooks/ARK/2026-12-15/ARK_USDT-2026121518.csv.gz` | 956922 | `4124918ee6f1` | — |
| ARK | Gate | spot | `ARK_USDT` | hourly full-L2 orderbook | 2026-12-15 | `reports/orderbook-l2-1217/archives/gate/spot/orderbooks/ARK/2026-12-15/ARK_USDT-2026121519.csv.gz` | 994706 | `bc6022d4dac8` | — |
| ARK | Gate | spot | `ARK_USDT` | hourly full-L2 orderbook | 2026-12-15 | `reports/orderbook-l2-1217/archives/gate/spot/orderbooks/ARK/2026-12-15/ARK_USDT-2026121520.csv.gz` | 667663 | `caf3d4aafcd8` | — |
| ARK | Gate | spot | `ARK_USDT` | hourly full-L2 orderbook | 2026-12-15 | `reports/orderbook-l2-1217/archives/gate/spot/orderbooks/ARK/2026-12-15/ARK_USDT-2026121521.csv.gz` | 343190 | `65cfda8dd7c1` | — |
| ARK | Gate | spot | `ARK_USDT` | hourly full-L2 orderbook | 2026-12-15 | `reports/orderbook-l2-1217/archives/gate/spot/orderbooks/ARK/2026-12-15/ARK_USDT-2026121522.csv.gz` | 2682203 | `472c2bb8ffeb` | — |
| ARK | Gate | spot | `ARK_USDT` | hourly full-L2 orderbook | 2026-12-15 | `reports/orderbook-l2-1217/archives/gate/spot/orderbooks/ARK/2026-12-15/ARK_USDT-2026121523.csv.gz` | 2860426 | `f4a45b3f4327` | — |
| ARK | Gate | spot | `ARK_USDT` | depth summary | 2026-12-15 | — | — | — | HTTP 404; exact December archive key unavailable |
| ARK | Gate | spot | `ARK_USDT` | individual trades | 2026-12-15 | — | — | — | HTTP 404; exact December archive key unavailable |
| ARK | KuCoin | futures | `ARKUSDTM` | 50-level depth snapshot | 2026-12-14 | `reports/orderbook-l2-1217/archives/kucoin/futures/orderbooklv50/ARKUSDTM/2026-12-14/ARKUSDTM-orderbooklv50-2026-12-14.zip` | 6274338 | `f88e0fba547c` | — |
| ARK | KuCoin | futures | `ARKUSDTM` | individual trades | 2026-12-14 | `reports/orderbook-l2-1217/archives/kucoin/futures/trades/ARKUSDTM/2026-12-14/ARKUSDTM-trades-2026-12-14.zip` | 21795 | `ba59ee02c169` | — |
| ARK | KuCoin | futures | `ARKUSDTM` | 50-level depth snapshot | 2026-12-15 | `reports/orderbook-l2-1217/archives/kucoin/futures/orderbooklv50/ARKUSDTM/2026-12-15/ARKUSDTM-orderbooklv50-2026-12-15.zip` | 9711828 | `7eb11aea4905` | — |
| ARK | KuCoin | futures | `ARKUSDTM` | individual trades | 2026-12-15 | `reports/orderbook-l2-1217/archives/kucoin/futures/trades/ARKUSDTM/2026-12-15/ARKUSDTM-trades-2026-12-15.zip` | 135288 | `e268d6dad200` | — |
| ARK | Binance | futures | `ARKUSDT` | full L2 orderbook | 2026-12-14 | — | — | — | No dated historical book archive found in Binance Public Data |
| ARK | Binance | futures | `ARKUSDT` | depth summary | 2026-12-14 | — | — | — | No dated historical book archive found in Binance Public Data |
| ARK | Binance | futures | `ARKUSDT` | full L2 orderbook | 2026-12-15 | — | — | — | No dated historical book archive found in Binance Public Data |
| ARK | Binance | futures | `ARKUSDT` | depth summary | 2026-12-15 | — | — | — | No dated historical book archive found in Binance Public Data |
| ARK | Binance | spot | `ARKUSDT` | full L2 orderbook | 2026-12-14 | — | — | — | No dated historical book archive found in Binance Public Data |
| ARK | Binance | spot | `ARKUSDT` | depth summary | 2026-12-14 | — | — | — | No dated historical book archive found in Binance Public Data |
| ARK | Binance | spot | `ARKUSDT` | full L2 orderbook | 2026-12-15 | — | — | — | No dated historical book archive found in Binance Public Data |
| ARK | Binance | spot | `ARKUSDT` | depth summary | 2026-12-15 | — | — | — | No dated historical book archive found in Binance Public Data |
| POWER | Binance | futures | `POWERUSDT` | individual trades | 2026-12-14 | `reports/orderbook-l2-1217/archives/binance/futures/trades/POWERUSDT/2026-12-14/POWERUSDT-trades-2026-12-14.zip` | 16872030 | `bc5205b87f16` | — |
| POWER | Binance | futures | `POWERUSDT` | individual trades | 2026-12-15 | `reports/orderbook-l2-1217/archives/binance/futures/trades/POWERUSDT/2026-12-15/POWERUSDT-trades-2026-12-15.zip` | 19139669 | `6d6e345bba2f` | — |
| POWER | Gate | spot | `POWER_USDT` | hourly full-L2 orderbook | 2026-12-14 | `reports/orderbook-l2-1217/archives/gate/spot/orderbooks/POWER/2026-12-14/POWER_USDT-2026121400.csv.gz` | 669629 | `8a24a347e0bb` | — |
| POWER | Gate | spot | `POWER_USDT` | hourly full-L2 orderbook | 2026-12-14 | `reports/orderbook-l2-1217/archives/gate/spot/orderbooks/POWER/2026-12-14/POWER_USDT-2026121401.csv.gz` | 605476 | `660c6507d502` | — |
| POWER | Gate | spot | `POWER_USDT` | hourly full-L2 orderbook | 2026-12-14 | `reports/orderbook-l2-1217/archives/gate/spot/orderbooks/POWER/2026-12-14/POWER_USDT-2026121402.csv.gz` | 924742 | `1af4c65a389e` | — |
| POWER | Gate | spot | `POWER_USDT` | hourly full-L2 orderbook | 2026-12-14 | `reports/orderbook-l2-1217/archives/gate/spot/orderbooks/POWER/2026-12-14/POWER_USDT-2026121403.csv.gz` | 1176261 | `9fef0d087c6e` | — |
| POWER | Gate | spot | `POWER_USDT` | hourly full-L2 orderbook | 2026-12-14 | `reports/orderbook-l2-1217/archives/gate/spot/orderbooks/POWER/2026-12-14/POWER_USDT-2026121404.csv.gz` | 1088673 | `d6af20bb7711` | — |
| POWER | Gate | spot | `POWER_USDT` | hourly full-L2 orderbook | 2026-12-14 | `reports/orderbook-l2-1217/archives/gate/spot/orderbooks/POWER/2026-12-14/POWER_USDT-2026121405.csv.gz` | 875735 | `b5abd5e0436e` | — |
| POWER | Gate | spot | `POWER_USDT` | hourly full-L2 orderbook | 2026-12-14 | `reports/orderbook-l2-1217/archives/gate/spot/orderbooks/POWER/2026-12-14/POWER_USDT-2026121406.csv.gz` | 1039667 | `704ff5fbda67` | — |
| POWER | Gate | spot | `POWER_USDT` | hourly full-L2 orderbook | 2026-12-14 | `reports/orderbook-l2-1217/archives/gate/spot/orderbooks/POWER/2026-12-14/POWER_USDT-2026121407.csv.gz` | 1896540 | `e58529ab1e91` | — |
| POWER | Gate | spot | `POWER_USDT` | hourly full-L2 orderbook | 2026-12-14 | `reports/orderbook-l2-1217/archives/gate/spot/orderbooks/POWER/2026-12-14/POWER_USDT-2026121408.csv.gz` | 2675259 | `82a1b458e898` | — |
| POWER | Gate | spot | `POWER_USDT` | hourly full-L2 orderbook | 2026-12-14 | `reports/orderbook-l2-1217/archives/gate/spot/orderbooks/POWER/2026-12-14/POWER_USDT-2026121409.csv.gz` | 17030 | `384e97e8c318` | — |
| POWER | Gate | spot | `POWER_USDT` | hourly full-L2 orderbook | 2026-12-14 | `reports/orderbook-l2-1217/archives/gate/spot/orderbooks/POWER/2026-12-14/POWER_USDT-2026121410.csv.gz` | 2172597 | `1f10bc34433c` | — |
| POWER | Gate | spot | `POWER_USDT` | hourly full-L2 orderbook | 2026-12-14 | `reports/orderbook-l2-1217/archives/gate/spot/orderbooks/POWER/2026-12-14/POWER_USDT-2026121411.csv.gz` | 3747809 | `1d4ed9e4a552` | — |
| POWER | Gate | spot | `POWER_USDT` | hourly full-L2 orderbook | 2026-12-14 | `reports/orderbook-l2-1217/archives/gate/spot/orderbooks/POWER/2026-12-14/POWER_USDT-2026121412.csv.gz` | 2842826 | `61910425d001` | — |
| POWER | Gate | spot | `POWER_USDT` | hourly full-L2 orderbook | 2026-12-14 | `reports/orderbook-l2-1217/archives/gate/spot/orderbooks/POWER/2026-12-14/POWER_USDT-2026121413.csv.gz` | 2452350 | `c7aa012c1b7b` | — |
| POWER | Gate | spot | `POWER_USDT` | hourly full-L2 orderbook | 2026-12-14 | `reports/orderbook-l2-1217/archives/gate/spot/orderbooks/POWER/2026-12-14/POWER_USDT-2026121414.csv.gz` | 2144321 | `7ebc242da44e` | — |
| POWER | Gate | spot | `POWER_USDT` | hourly full-L2 orderbook | 2026-12-14 | `reports/orderbook-l2-1217/archives/gate/spot/orderbooks/POWER/2026-12-14/POWER_USDT-2026121415.csv.gz` | 2465247 | `d8a559e0eac0` | — |
| POWER | Gate | spot | `POWER_USDT` | hourly full-L2 orderbook | 2026-12-14 | `reports/orderbook-l2-1217/archives/gate/spot/orderbooks/POWER/2026-12-14/POWER_USDT-2026121416.csv.gz` | 1976715 | `541b79e4b4d7` | — |
| POWER | Gate | spot | `POWER_USDT` | hourly full-L2 orderbook | 2026-12-14 | `reports/orderbook-l2-1217/archives/gate/spot/orderbooks/POWER/2026-12-14/POWER_USDT-2026121417.csv.gz` | 2600267 | `64aeae51f2f6` | — |
| POWER | Gate | spot | `POWER_USDT` | hourly full-L2 orderbook | 2026-12-14 | `reports/orderbook-l2-1217/archives/gate/spot/orderbooks/POWER/2026-12-14/POWER_USDT-2026121418.csv.gz` | 2347745 | `32067feb25e6` | — |
| POWER | Gate | spot | `POWER_USDT` | hourly full-L2 orderbook | 2026-12-14 | `reports/orderbook-l2-1217/archives/gate/spot/orderbooks/POWER/2026-12-14/POWER_USDT-2026121419.csv.gz` | 1926270 | `5ffaf1a5ef3a` | — |
| POWER | Gate | spot | `POWER_USDT` | hourly full-L2 orderbook | 2026-12-14 | `reports/orderbook-l2-1217/archives/gate/spot/orderbooks/POWER/2026-12-14/POWER_USDT-2026121420.csv.gz` | 1435990 | `f6644fa65141` | — |
| POWER | Gate | spot | `POWER_USDT` | hourly full-L2 orderbook | 2026-12-14 | `reports/orderbook-l2-1217/archives/gate/spot/orderbooks/POWER/2026-12-14/POWER_USDT-2026121421.csv.gz` | 1409215 | `168d4bfad93d` | — |
| POWER | Gate | spot | `POWER_USDT` | hourly full-L2 orderbook | 2026-12-14 | `reports/orderbook-l2-1217/archives/gate/spot/orderbooks/POWER/2026-12-14/POWER_USDT-2026121422.csv.gz` | 2782352 | `d39bc9096d64` | — |
| POWER | Gate | spot | `POWER_USDT` | hourly full-L2 orderbook | 2026-12-14 | `reports/orderbook-l2-1217/archives/gate/spot/orderbooks/POWER/2026-12-14/POWER_USDT-2026121423.csv.gz` | 1028258 | `20b9828d32ca` | — |
| POWER | Gate | spot | `POWER_USDT` | depth summary | 2026-12-14 | — | — | — | HTTP 404; exact December archive key unavailable |
| POWER | Gate | spot | `POWER_USDT` | individual trades | 2026-12-14 | — | — | — | HTTP 404; exact December archive key unavailable |
| POWER | Gate | spot | `POWER_USDT` | hourly full-L2 orderbook | 2026-12-15 | `reports/orderbook-l2-1217/archives/gate/spot/orderbooks/POWER/2026-12-15/POWER_USDT-2026121500.csv.gz` | 1592734 | `69cea9f5cdfa` | — |
| POWER | Gate | spot | `POWER_USDT` | hourly full-L2 orderbook | 2026-12-15 | `reports/orderbook-l2-1217/archives/gate/spot/orderbooks/POWER/2026-12-15/POWER_USDT-2026121501.csv.gz` | 1368160 | `d326bafb3c19` | — |
| POWER | Gate | spot | `POWER_USDT` | hourly full-L2 orderbook | 2026-12-15 | `reports/orderbook-l2-1217/archives/gate/spot/orderbooks/POWER/2026-12-15/POWER_USDT-2026121502.csv.gz` | 3175383 | `b09e98c3a4cb` | — |
| POWER | Gate | spot | `POWER_USDT` | hourly full-L2 orderbook | 2026-12-15 | `reports/orderbook-l2-1217/archives/gate/spot/orderbooks/POWER/2026-12-15/POWER_USDT-2026121503.csv.gz` | 2699629 | `f9375cd13ea1` | — |
| POWER | Gate | spot | `POWER_USDT` | hourly full-L2 orderbook | 2026-12-15 | `reports/orderbook-l2-1217/archives/gate/spot/orderbooks/POWER/2026-12-15/POWER_USDT-2026121504.csv.gz` | 1996134 | `96e047dc2f04` | — |
| POWER | Gate | spot | `POWER_USDT` | hourly full-L2 orderbook | 2026-12-15 | `reports/orderbook-l2-1217/archives/gate/spot/orderbooks/POWER/2026-12-15/POWER_USDT-2026121505.csv.gz` | 2619609 | `aa80434bb805` | — |
| POWER | Gate | spot | `POWER_USDT` | hourly full-L2 orderbook | 2026-12-15 | `reports/orderbook-l2-1217/archives/gate/spot/orderbooks/POWER/2026-12-15/POWER_USDT-2026121506.csv.gz` | 3021072 | `2cb0b1b0550d` | — |
| POWER | Gate | spot | `POWER_USDT` | hourly full-L2 orderbook | 2026-12-15 | `reports/orderbook-l2-1217/archives/gate/spot/orderbooks/POWER/2026-12-15/POWER_USDT-2026121507.csv.gz` | 2416055 | `8103053b514f` | — |
| POWER | Gate | spot | `POWER_USDT` | hourly full-L2 orderbook | 2026-12-15 | `reports/orderbook-l2-1217/archives/gate/spot/orderbooks/POWER/2026-12-15/POWER_USDT-2026121508.csv.gz` | 2002757 | `6fc6ca40ea9e` | — |
| POWER | Gate | spot | `POWER_USDT` | hourly full-L2 orderbook | 2026-12-15 | `reports/orderbook-l2-1217/archives/gate/spot/orderbooks/POWER/2026-12-15/POWER_USDT-2026121509.csv.gz` | 1743363 | `540ff8afaada` | — |
| POWER | Gate | spot | `POWER_USDT` | hourly full-L2 orderbook | 2026-12-15 | `reports/orderbook-l2-1217/archives/gate/spot/orderbooks/POWER/2026-12-15/POWER_USDT-2026121510.csv.gz` | 1808955 | `ee6061b3b269` | — |
| POWER | Gate | spot | `POWER_USDT` | hourly full-L2 orderbook | 2026-12-15 | `reports/orderbook-l2-1217/archives/gate/spot/orderbooks/POWER/2026-12-15/POWER_USDT-2026121511.csv.gz` | 1623522 | `05414e46d3c1` | — |
| POWER | Gate | spot | `POWER_USDT` | hourly full-L2 orderbook | 2026-12-15 | `reports/orderbook-l2-1217/archives/gate/spot/orderbooks/POWER/2026-12-15/POWER_USDT-2026121512.csv.gz` | 1860199 | `8ac7fef29bb7` | — |
| POWER | Gate | spot | `POWER_USDT` | hourly full-L2 orderbook | 2026-12-15 | `reports/orderbook-l2-1217/archives/gate/spot/orderbooks/POWER/2026-12-15/POWER_USDT-2026121513.csv.gz` | 1409245 | `4ec82e68ae2e` | — |
| POWER | Gate | spot | `POWER_USDT` | hourly full-L2 orderbook | 2026-12-15 | `reports/orderbook-l2-1217/archives/gate/spot/orderbooks/POWER/2026-12-15/POWER_USDT-2026121514.csv.gz` | 3966420 | `bd8ed595e99a` | — |
| POWER | Gate | spot | `POWER_USDT` | hourly full-L2 orderbook | 2026-12-15 | `reports/orderbook-l2-1217/archives/gate/spot/orderbooks/POWER/2026-12-15/POWER_USDT-2026121515.csv.gz` | 5351878 | `9f25a652d82a` | — |
| POWER | Gate | spot | `POWER_USDT` | hourly full-L2 orderbook | 2026-12-15 | `reports/orderbook-l2-1217/archives/gate/spot/orderbooks/POWER/2026-12-15/POWER_USDT-2026121516.csv.gz` | 4036061 | `40667e422460` | — |
| POWER | Gate | spot | `POWER_USDT` | hourly full-L2 orderbook | 2026-12-15 | `reports/orderbook-l2-1217/archives/gate/spot/orderbooks/POWER/2026-12-15/POWER_USDT-2026121517.csv.gz` | 3134264 | `ff0c3fbc3ac8` | — |
| POWER | Gate | spot | `POWER_USDT` | hourly full-L2 orderbook | 2026-12-15 | `reports/orderbook-l2-1217/archives/gate/spot/orderbooks/POWER/2026-12-15/POWER_USDT-2026121518.csv.gz` | 2236009 | `96ea4b33b76e` | — |
| POWER | Gate | spot | `POWER_USDT` | hourly full-L2 orderbook | 2026-12-15 | `reports/orderbook-l2-1217/archives/gate/spot/orderbooks/POWER/2026-12-15/POWER_USDT-2026121519.csv.gz` | 2222844 | `41b99cf1e942` | — |
| POWER | Gate | spot | `POWER_USDT` | hourly full-L2 orderbook | 2026-12-15 | `reports/orderbook-l2-1217/archives/gate/spot/orderbooks/POWER/2026-12-15/POWER_USDT-2026121520.csv.gz` | 1093763 | `e834b2adf319` | — |
| POWER | Gate | spot | `POWER_USDT` | hourly full-L2 orderbook | 2026-12-15 | `reports/orderbook-l2-1217/archives/gate/spot/orderbooks/POWER/2026-12-15/POWER_USDT-2026121521.csv.gz` | 1669448 | `7abe375cd3b6` | — |
| POWER | Gate | spot | `POWER_USDT` | hourly full-L2 orderbook | 2026-12-15 | `reports/orderbook-l2-1217/archives/gate/spot/orderbooks/POWER/2026-12-15/POWER_USDT-2026121522.csv.gz` | 1689261 | `ef6cbc2094e9` | — |
| POWER | Gate | spot | `POWER_USDT` | hourly full-L2 orderbook | 2026-12-15 | `reports/orderbook-l2-1217/archives/gate/spot/orderbooks/POWER/2026-12-15/POWER_USDT-2026121523.csv.gz` | 1369951 | `ef3ce87dd24a` | — |
| POWER | Gate | spot | `POWER_USDT` | depth summary | 2026-12-15 | — | — | — | HTTP 404; exact December archive key unavailable |
| POWER | Gate | spot | `POWER_USDT` | individual trades | 2026-12-15 | — | — | — | HTTP 404; exact December archive key unavailable |
| POWER | KuCoin | futures | `POWERUSDTM` | 50-level depth snapshot | 2026-12-14 | `reports/orderbook-l2-1217/archives/kucoin/futures/orderbooklv50/POWERUSDTM/2026-12-14/POWERUSDTM-orderbooklv50-2026-12-14.zip` | 11265534 | `62e103de4d36` | — |
| POWER | KuCoin | futures | `POWERUSDTM` | individual trades | 2026-12-14 | `reports/orderbook-l2-1217/archives/kucoin/futures/trades/POWERUSDTM/2026-12-14/POWERUSDTM-trades-2026-12-14.zip` | 339875 | `f1246d4e7f13` | — |
| POWER | KuCoin | futures | `POWERUSDTM` | 50-level depth snapshot | 2026-12-15 | `reports/orderbook-l2-1217/archives/kucoin/futures/orderbooklv50/POWERUSDTM/2026-12-15/POWERUSDTM-orderbooklv50-2026-12-15.zip` | 12030548 | `ae75b202a4d4` | — |
| POWER | KuCoin | futures | `POWERUSDTM` | individual trades | 2026-12-15 | `reports/orderbook-l2-1217/archives/kucoin/futures/trades/POWERUSDTM/2026-12-15/POWERUSDTM-trades-2026-12-15.zip` | 309957 | `4c9317f33d94` | — |
| POWER | Binance | futures | `POWERUSDT` | full L2 orderbook | 2026-12-14 | — | — | — | No dated historical book archive found in Binance Public Data |
| POWER | Binance | futures | `POWERUSDT` | depth summary | 2026-12-14 | — | — | — | No dated historical book archive found in Binance Public Data |
| POWER | Binance | futures | `POWERUSDT` | full L2 orderbook | 2026-12-15 | — | — | — | No dated historical book archive found in Binance Public Data |
| POWER | Binance | futures | `POWERUSDT` | depth summary | 2026-12-15 | — | — | — | No dated historical book archive found in Binance Public Data |
| BASED | Binance | futures | `BASEDUSDT` | individual trades | 2026-12-14 | `reports/orderbook-l2-1217/archives/binance/futures/trades/BASEDUSDT/2026-12-14/BASEDUSDT-trades-2026-12-14.zip` | 990287 | `4ab31ddca36d` | — |
| BASED | Binance | futures | `BASEDUSDT` | individual trades | 2026-12-15 | `reports/orderbook-l2-1217/archives/binance/futures/trades/BASEDUSDT/2026-12-15/BASEDUSDT-trades-2026-12-15.zip` | 3628597 | `01b4e72b566a` | — |
| BASED | KuCoin | futures | `BASEDUSDTM` | 50-level depth snapshot | 2026-12-14 | `reports/orderbook-l2-1217/archives/kucoin/futures/orderbooklv50/BASEDUSDTM/2026-12-14/BASEDUSDTM-orderbooklv50-2026-12-14.zip` | 8507646 | `5925f7a9012c` | — |
| BASED | KuCoin | futures | `BASEDUSDTM` | individual trades | 2026-12-14 | `reports/orderbook-l2-1217/archives/kucoin/futures/trades/BASEDUSDTM/2026-12-14/BASEDUSDTM-trades-2026-12-14.zip` | 233192 | `fe5b6537dc4d` | — |
| BASED | KuCoin | futures | `BASEDUSDTM` | 50-level depth snapshot | 2026-12-15 | `reports/orderbook-l2-1217/archives/kucoin/futures/orderbooklv50/BASEDUSDTM/2026-12-15/BASEDUSDTM-orderbooklv50-2026-12-15.zip` | 10719268 | `50d1db376c77` | — |
| BASED | KuCoin | futures | `BASEDUSDTM` | individual trades | 2026-12-15 | `reports/orderbook-l2-1217/archives/kucoin/futures/trades/BASEDUSDTM/2026-12-15/BASEDUSDTM-trades-2026-12-15.zip` | 273748 | `a1eae2d1e76d` | — |
| BASED | Binance | futures | `BASEDUSDT` | full L2 orderbook | 2026-12-14 | — | — | — | No dated historical book archive found in Binance Public Data |
| BASED | Binance | futures | `BASEDUSDT` | depth summary | 2026-12-14 | — | — | — | No dated historical book archive found in Binance Public Data |
| BASED | Binance | futures | `BASEDUSDT` | full L2 orderbook | 2026-12-15 | — | — | — | No dated historical book archive found in Binance Public Data |
| BASED | Binance | futures | `BASEDUSDT` | depth summary | 2026-12-15 | — | — | — | No dated historical book archive found in Binance Public Data |
| CLO | Binance | futures | `CLOUSDT` | individual trades | 2026-12-15 | `reports/orderbook-l2-1217/archives/binance/futures/trades/CLOUSDT/2026-12-15/CLOUSDT-trades-2026-12-15.zip` | 298089 | `29d69e8f3220` | — |
| CLO | Binance | futures | `CLOUSDT` | individual trades | 2026-12-16 | `reports/orderbook-l2-1217/archives/binance/futures/trades/CLOUSDT/2026-12-16/CLOUSDT-trades-2026-12-16.zip` | 33429363 | `16150e36a592` | — |
| CLO | KuCoin | futures | `CLOUSDTM` | 50-level depth snapshot | 2026-12-15 | `reports/orderbook-l2-1217/archives/kucoin/futures/orderbooklv50/CLOUSDTM/2026-12-15/CLOUSDTM-orderbooklv50-2026-12-15.zip` | 8007779 | `d2ebd0162706` | — |
| CLO | KuCoin | futures | `CLOUSDTM` | individual trades | 2026-12-15 | `reports/orderbook-l2-1217/archives/kucoin/futures/trades/CLOUSDTM/2026-12-15/CLOUSDTM-trades-2026-12-15.zip` | 70696 | `da960777b3b2` | — |
| CLO | KuCoin | futures | `CLOUSDTM` | 50-level depth snapshot | 2026-12-16 | `reports/orderbook-l2-1217/archives/kucoin/futures/orderbooklv50/CLOUSDTM/2026-12-16/CLOUSDTM-orderbooklv50-2026-12-16.zip` | 14780659 | `9781cda34a7e` | — |
| CLO | KuCoin | futures | `CLOUSDTM` | individual trades | 2026-12-16 | `reports/orderbook-l2-1217/archives/kucoin/futures/trades/CLOUSDTM/2026-12-16/CLOUSDTM-trades-2026-12-16.zip` | 297894 | `2295bcdad9f7` | — |
| CLO | Binance | futures | `CLOUSDT` | full L2 orderbook | 2026-12-15 | — | — | — | No dated historical book archive found in Binance Public Data |
| CLO | Binance | futures | `CLOUSDT` | depth summary | 2026-12-15 | — | — | — | No dated historical book archive found in Binance Public Data |
| CLO | Binance | futures | `CLOUSDT` | full L2 orderbook | 2026-12-16 | — | — | — | No dated historical book archive found in Binance Public Data |
| CLO | Binance | futures | `CLOUSDT` | depth summary | 2026-12-16 | — | — | — | No dated historical book archive found in Binance Public Data |
| SENT | Binance | futures | `SENTUSDT` | individual trades | 2026-12-15 | `reports/orderbook-l2-1217/archives/binance/futures/trades/SENTUSDT/2026-12-15/SENTUSDT-trades-2026-12-15.zip` | 2350669 | `81e3a758169c` | — |
| SENT | Binance | futures | `SENTUSDT` | individual trades | 2026-12-16 | `reports/orderbook-l2-1217/archives/binance/futures/trades/SENTUSDT/2026-12-16/SENTUSDT-trades-2026-12-16.zip` | 3080893 | `6ee83e9c8986` | — |
| SENT | Binance | spot | `SENTUSDT` | individual trades | 2026-12-15 | `reports/orderbook-l2-1217/archives/binance/spot/trades/SENTUSDT/2026-12-15/SENTUSDT-trades-2026-12-15.zip` | 828725 | `081153cb2530` | — |
| SENT | Binance | spot | `SENTUSDT` | individual trades | 2026-12-16 | `reports/orderbook-l2-1217/archives/binance/spot/trades/SENTUSDT/2026-12-16/SENTUSDT-trades-2026-12-16.zip` | 1220273 | `11a3dcd99397` | — |
| SENT | Gate | spot | `SENT_USDT` | hourly full-L2 orderbook | 2026-12-15 | `reports/orderbook-l2-1217/archives/gate/spot/orderbooks/SENT/2026-12-15/SENT_USDT-2026121500.csv.gz` | 419046 | `9c51df99b4d0` | — |
| SENT | Gate | spot | `SENT_USDT` | hourly full-L2 orderbook | 2026-12-15 | `reports/orderbook-l2-1217/archives/gate/spot/orderbooks/SENT/2026-12-15/SENT_USDT-2026121501.csv.gz` | 471103 | `11fe938e022d` | — |
| SENT | Gate | spot | `SENT_USDT` | hourly full-L2 orderbook | 2026-12-15 | `reports/orderbook-l2-1217/archives/gate/spot/orderbooks/SENT/2026-12-15/SENT_USDT-2026121502.csv.gz` | 233533 | `5204c70a9075` | — |
| SENT | Gate | spot | `SENT_USDT` | hourly full-L2 orderbook | 2026-12-15 | `reports/orderbook-l2-1217/archives/gate/spot/orderbooks/SENT/2026-12-15/SENT_USDT-2026121503.csv.gz` | 350380 | `99903c918666` | — |
| SENT | Gate | spot | `SENT_USDT` | hourly full-L2 orderbook | 2026-12-15 | `reports/orderbook-l2-1217/archives/gate/spot/orderbooks/SENT/2026-12-15/SENT_USDT-2026121504.csv.gz` | 339850 | `16aa18097ae4` | — |
| SENT | Gate | spot | `SENT_USDT` | hourly full-L2 orderbook | 2026-12-15 | `reports/orderbook-l2-1217/archives/gate/spot/orderbooks/SENT/2026-12-15/SENT_USDT-2026121505.csv.gz` | 276494 | `706dfeac64b4` | — |
| SENT | Gate | spot | `SENT_USDT` | hourly full-L2 orderbook | 2026-12-15 | `reports/orderbook-l2-1217/archives/gate/spot/orderbooks/SENT/2026-12-15/SENT_USDT-2026121506.csv.gz` | 264122 | `3fd5022b5739` | — |
| SENT | Gate | spot | `SENT_USDT` | hourly full-L2 orderbook | 2026-12-15 | `reports/orderbook-l2-1217/archives/gate/spot/orderbooks/SENT/2026-12-15/SENT_USDT-2026121507.csv.gz` | 301361 | `7459f7f713d6` | — |
| SENT | Gate | spot | `SENT_USDT` | hourly full-L2 orderbook | 2026-12-15 | `reports/orderbook-l2-1217/archives/gate/spot/orderbooks/SENT/2026-12-15/SENT_USDT-2026121508.csv.gz` | 245422 | `e25037783330` | — |
| SENT | Gate | spot | `SENT_USDT` | hourly full-L2 orderbook | 2026-12-15 | `reports/orderbook-l2-1217/archives/gate/spot/orderbooks/SENT/2026-12-15/SENT_USDT-2026121509.csv.gz` | 214268 | `439a7af1f6ee` | — |
| SENT | Gate | spot | `SENT_USDT` | hourly full-L2 orderbook | 2026-12-15 | `reports/orderbook-l2-1217/archives/gate/spot/orderbooks/SENT/2026-12-15/SENT_USDT-2026121510.csv.gz` | 219106 | `c523e9735bb4` | — |
| SENT | Gate | spot | `SENT_USDT` | hourly full-L2 orderbook | 2026-12-15 | `reports/orderbook-l2-1217/archives/gate/spot/orderbooks/SENT/2026-12-15/SENT_USDT-2026121511.csv.gz` | 285083 | `d6f886ac11f0` | — |
| SENT | Gate | spot | `SENT_USDT` | hourly full-L2 orderbook | 2026-12-15 | `reports/orderbook-l2-1217/archives/gate/spot/orderbooks/SENT/2026-12-15/SENT_USDT-2026121512.csv.gz` | 258742 | `83adf18ef788` | — |
| SENT | Gate | spot | `SENT_USDT` | hourly full-L2 orderbook | 2026-12-15 | `reports/orderbook-l2-1217/archives/gate/spot/orderbooks/SENT/2026-12-15/SENT_USDT-2026121513.csv.gz` | 197340 | `50687587aaab` | — |
| SENT | Gate | spot | `SENT_USDT` | hourly full-L2 orderbook | 2026-12-15 | `reports/orderbook-l2-1217/archives/gate/spot/orderbooks/SENT/2026-12-15/SENT_USDT-2026121514.csv.gz` | 247965 | `7c4bd8d4fb5f` | — |
| SENT | Gate | spot | `SENT_USDT` | hourly full-L2 orderbook | 2026-12-15 | `reports/orderbook-l2-1217/archives/gate/spot/orderbooks/SENT/2026-12-15/SENT_USDT-2026121515.csv.gz` | 251805 | `cbc777ece680` | — |
| SENT | Gate | spot | `SENT_USDT` | hourly full-L2 orderbook | 2026-12-15 | `reports/orderbook-l2-1217/archives/gate/spot/orderbooks/SENT/2026-12-15/SENT_USDT-2026121516.csv.gz` | 168008 | `f0572a728b8b` | — |
| SENT | Gate | spot | `SENT_USDT` | hourly full-L2 orderbook | 2026-12-15 | `reports/orderbook-l2-1217/archives/gate/spot/orderbooks/SENT/2026-12-15/SENT_USDT-2026121517.csv.gz` | 114254 | `60d5d1b12a9e` | — |
| SENT | Gate | spot | `SENT_USDT` | hourly full-L2 orderbook | 2026-12-15 | `reports/orderbook-l2-1217/archives/gate/spot/orderbooks/SENT/2026-12-15/SENT_USDT-2026121518.csv.gz` | 176602 | `76ad98abc4ad` | — |
| SENT | Gate | spot | `SENT_USDT` | hourly full-L2 orderbook | 2026-12-15 | `reports/orderbook-l2-1217/archives/gate/spot/orderbooks/SENT/2026-12-15/SENT_USDT-2026121519.csv.gz` | 146093 | `3d6b0aca8cb8` | — |
| SENT | Gate | spot | `SENT_USDT` | hourly full-L2 orderbook | 2026-12-15 | `reports/orderbook-l2-1217/archives/gate/spot/orderbooks/SENT/2026-12-15/SENT_USDT-2026121520.csv.gz` | 119114 | `6d4229b3a9f7` | — |
| SENT | Gate | spot | `SENT_USDT` | hourly full-L2 orderbook | 2026-12-15 | `reports/orderbook-l2-1217/archives/gate/spot/orderbooks/SENT/2026-12-15/SENT_USDT-2026121521.csv.gz` | 104920 | `3dccb823b601` | — |
| SENT | Gate | spot | `SENT_USDT` | hourly full-L2 orderbook | 2026-12-15 | `reports/orderbook-l2-1217/archives/gate/spot/orderbooks/SENT/2026-12-15/SENT_USDT-2026121522.csv.gz` | 77608 | `2661c18fbc48` | — |
| SENT | Gate | spot | `SENT_USDT` | hourly full-L2 orderbook | 2026-12-15 | `reports/orderbook-l2-1217/archives/gate/spot/orderbooks/SENT/2026-12-15/SENT_USDT-2026121523.csv.gz` | 92556 | `1980962095e8` | — |
| SENT | Gate | spot | `SENT_USDT` | depth summary | 2026-12-15 | — | — | — | HTTP 404; exact December archive key unavailable |
| SENT | Gate | spot | `SENT_USDT` | individual trades | 2026-12-15 | — | — | — | HTTP 404; exact December archive key unavailable |
| SENT | Gate | spot | `SENT_USDT` | hourly full-L2 orderbook | 2026-12-16 | `reports/orderbook-l2-1217/archives/gate/spot/orderbooks/SENT/2026-12-16/SENT_USDT-2026121600.csv.gz` | 119935 | `cf62960b945b` | — |
| SENT | Gate | spot | `SENT_USDT` | hourly full-L2 orderbook | 2026-12-16 | `reports/orderbook-l2-1217/archives/gate/spot/orderbooks/SENT/2026-12-16/SENT_USDT-2026121601.csv.gz` | 94910 | `8abb93f5d7f0` | — |
| SENT | Gate | spot | `SENT_USDT` | hourly full-L2 orderbook | 2026-12-16 | `reports/orderbook-l2-1217/archives/gate/spot/orderbooks/SENT/2026-12-16/SENT_USDT-2026121602.csv.gz` | 120567 | `497ed20f44f4` | — |
| SENT | Gate | spot | `SENT_USDT` | hourly full-L2 orderbook | 2026-12-16 | `reports/orderbook-l2-1217/archives/gate/spot/orderbooks/SENT/2026-12-16/SENT_USDT-2026121603.csv.gz` | 134510 | `ea0f77b9c6a8` | — |
| SENT | Gate | spot | `SENT_USDT` | hourly full-L2 orderbook | 2026-12-16 | `reports/orderbook-l2-1217/archives/gate/spot/orderbooks/SENT/2026-12-16/SENT_USDT-2026121604.csv.gz` | 128902 | `c250d300f3a6` | — |
| SENT | Gate | spot | `SENT_USDT` | hourly full-L2 orderbook | 2026-12-16 | `reports/orderbook-l2-1217/archives/gate/spot/orderbooks/SENT/2026-12-16/SENT_USDT-2026121605.csv.gz` | 184020 | `e337c2883a04` | — |
| SENT | Gate | spot | `SENT_USDT` | hourly full-L2 orderbook | 2026-12-16 | `reports/orderbook-l2-1217/archives/gate/spot/orderbooks/SENT/2026-12-16/SENT_USDT-2026121606.csv.gz` | 221788 | `9f3c03fe52a4` | — |
| SENT | Gate | spot | `SENT_USDT` | hourly full-L2 orderbook | 2026-12-16 | `reports/orderbook-l2-1217/archives/gate/spot/orderbooks/SENT/2026-12-16/SENT_USDT-2026121607.csv.gz` | 152549 | `a117fb09ed9b` | — |
| SENT | Gate | spot | `SENT_USDT` | hourly full-L2 orderbook | 2026-12-16 | `reports/orderbook-l2-1217/archives/gate/spot/orderbooks/SENT/2026-12-16/SENT_USDT-2026121608.csv.gz` | 113637 | `5ae3c9cf2850` | — |
| SENT | Gate | spot | `SENT_USDT` | hourly full-L2 orderbook | 2026-12-16 | `reports/orderbook-l2-1217/archives/gate/spot/orderbooks/SENT/2026-12-16/SENT_USDT-2026121609.csv.gz` | 1323 | `8b3143db8323` | — |
| SENT | Gate | spot | `SENT_USDT` | hourly full-L2 orderbook | 2026-12-16 | `reports/orderbook-l2-1217/archives/gate/spot/orderbooks/SENT/2026-12-16/SENT_USDT-2026121610.csv.gz` | 257274 | `8a72109b1ebd` | — |
| SENT | Gate | spot | `SENT_USDT` | hourly full-L2 orderbook | 2026-12-16 | `reports/orderbook-l2-1217/archives/gate/spot/orderbooks/SENT/2026-12-16/SENT_USDT-2026121611.csv.gz` | 192110 | `a6769a97aed2` | — |
| SENT | Gate | spot | `SENT_USDT` | hourly full-L2 orderbook | 2026-12-16 | `reports/orderbook-l2-1217/archives/gate/spot/orderbooks/SENT/2026-12-16/SENT_USDT-2026121612.csv.gz` | 107333 | `0475e086d33d` | — |
| SENT | Gate | spot | `SENT_USDT` | hourly full-L2 orderbook | 2026-12-16 | `reports/orderbook-l2-1217/archives/gate/spot/orderbooks/SENT/2026-12-16/SENT_USDT-2026121613.csv.gz` | 262625 | `88e7e6470f1f` | — |
| SENT | Gate | spot | `SENT_USDT` | hourly full-L2 orderbook | 2026-12-16 | `reports/orderbook-l2-1217/archives/gate/spot/orderbooks/SENT/2026-12-16/SENT_USDT-2026121614.csv.gz` | 365704 | `85ef8d9ec35b` | — |
| SENT | Gate | spot | `SENT_USDT` | hourly full-L2 orderbook | 2026-12-16 | `reports/orderbook-l2-1217/archives/gate/spot/orderbooks/SENT/2026-12-16/SENT_USDT-2026121615.csv.gz` | 297118 | `220c9fa11744` | — |
| SENT | Gate | spot | `SENT_USDT` | hourly full-L2 orderbook | 2026-12-16 | `reports/orderbook-l2-1217/archives/gate/spot/orderbooks/SENT/2026-12-16/SENT_USDT-2026121616.csv.gz` | 240471 | `4c572c76b067` | — |
| SENT | Gate | spot | `SENT_USDT` | hourly full-L2 orderbook | 2026-12-16 | `reports/orderbook-l2-1217/archives/gate/spot/orderbooks/SENT/2026-12-16/SENT_USDT-2026121617.csv.gz` | 145986 | `c962636b9aab` | — |
| SENT | Gate | spot | `SENT_USDT` | hourly full-L2 orderbook | 2026-12-16 | `reports/orderbook-l2-1217/archives/gate/spot/orderbooks/SENT/2026-12-16/SENT_USDT-2026121618.csv.gz` | 178437 | `64d8fd3314c9` | — |
| SENT | Gate | spot | `SENT_USDT` | hourly full-L2 orderbook | 2026-12-16 | `reports/orderbook-l2-1217/archives/gate/spot/orderbooks/SENT/2026-12-16/SENT_USDT-2026121619.csv.gz` | 237286 | `83c8b56a070b` | — |
| SENT | Gate | spot | `SENT_USDT` | hourly full-L2 orderbook | 2026-12-16 | `reports/orderbook-l2-1217/archives/gate/spot/orderbooks/SENT/2026-12-16/SENT_USDT-2026121620.csv.gz` | 316707 | `b4621a00c674` | — |
| SENT | Gate | spot | `SENT_USDT` | hourly full-L2 orderbook | 2026-12-16 | `reports/orderbook-l2-1217/archives/gate/spot/orderbooks/SENT/2026-12-16/SENT_USDT-2026121621.csv.gz` | 306957 | `16e4d1c31bbd` | — |
| SENT | Gate | spot | `SENT_USDT` | hourly full-L2 orderbook | 2026-12-16 | `reports/orderbook-l2-1217/archives/gate/spot/orderbooks/SENT/2026-12-16/SENT_USDT-2026121622.csv.gz` | 575631 | `4489a89dc0ef` | — |
| SENT | Gate | spot | `SENT_USDT` | hourly full-L2 orderbook | 2026-12-16 | `reports/orderbook-l2-1217/archives/gate/spot/orderbooks/SENT/2026-12-16/SENT_USDT-2026121623.csv.gz` | 338324 | `fd388fe9fffd` | — |
| SENT | Gate | spot | `SENT_USDT` | depth summary | 2026-12-16 | — | — | — | HTTP 404; exact December archive key unavailable |
| SENT | Gate | spot | `SENT_USDT` | individual trades | 2026-12-16 | — | — | — | HTTP 404; exact December archive key unavailable |
| SENT | KuCoin | futures | `SENTUSDTM` | 50-level depth snapshot | 2026-12-15 | `reports/orderbook-l2-1217/archives/kucoin/futures/orderbooklv50/SENTUSDTM/2026-12-15/SENTUSDTM-orderbooklv50-2026-12-15.zip` | 9634307 | `b85800c5c0c2` | — |
| SENT | KuCoin | futures | `SENTUSDTM` | individual trades | 2026-12-15 | `reports/orderbook-l2-1217/archives/kucoin/futures/trades/SENTUSDTM/2026-12-15/SENTUSDTM-trades-2026-12-15.zip` | 17925 | `2f6de2fd9eac` | — |
| SENT | KuCoin | futures | `SENTUSDTM` | 50-level depth snapshot | 2026-12-16 | `reports/orderbook-l2-1217/archives/kucoin/futures/orderbooklv50/SENTUSDTM/2026-12-16/SENTUSDTM-orderbooklv50-2026-12-16.zip` | 9410508 | `79ef41ced0c9` | — |
| SENT | KuCoin | futures | `SENTUSDTM` | individual trades | 2026-12-16 | `reports/orderbook-l2-1217/archives/kucoin/futures/trades/SENTUSDTM/2026-12-16/SENTUSDTM-trades-2026-12-16.zip` | 31669 | `d0cc757146af` | — |
| SENT | Binance | futures | `SENTUSDT` | full L2 orderbook | 2026-12-15 | — | — | — | No dated historical book archive found in Binance Public Data |
| SENT | Binance | futures | `SENTUSDT` | depth summary | 2026-12-15 | — | — | — | No dated historical book archive found in Binance Public Data |
| SENT | Binance | futures | `SENTUSDT` | full L2 orderbook | 2026-12-16 | — | — | — | No dated historical book archive found in Binance Public Data |
| SENT | Binance | futures | `SENTUSDT` | depth summary | 2026-12-16 | — | — | — | No dated historical book archive found in Binance Public Data |
| SENT | Binance | spot | `SENTUSDT` | full L2 orderbook | 2026-12-15 | — | — | — | No dated historical book archive found in Binance Public Data |
| SENT | Binance | spot | `SENTUSDT` | depth summary | 2026-12-15 | — | — | — | No dated historical book archive found in Binance Public Data |
| SENT | Binance | spot | `SENTUSDT` | full L2 orderbook | 2026-12-16 | — | — | — | No dated historical book archive found in Binance Public Data |
| SENT | Binance | spot | `SENTUSDT` | depth summary | 2026-12-16 | — | — | — | No dated historical book archive found in Binance Public Data |
| B2 | Binance | futures | `B2USDT` | individual trades | 2026-12-15 | `reports/orderbook-l2-1217/archives/binance/futures/trades/B2USDT/2026-12-15/B2USDT-trades-2026-12-15.zip` | 287518 | `25ddd7ab2d0f` | — |
| B2 | Binance | futures | `B2USDT` | individual trades | 2026-12-16 | `reports/orderbook-l2-1217/archives/binance/futures/trades/B2USDT/2026-12-16/B2USDT-trades-2026-12-16.zip` | 1219457 | `0635006b9e13` | — |
| B2 | Gate | spot | `B2_USDT` | hourly full-L2 orderbook | 2026-12-15 | `reports/orderbook-l2-1217/archives/gate/spot/orderbooks/B2/2026-12-15/B2_USDT-2026121500.csv.gz` | 57576 | `54f842e0e76a` | — |
| B2 | Gate | spot | `B2_USDT` | hourly full-L2 orderbook | 2026-12-15 | `reports/orderbook-l2-1217/archives/gate/spot/orderbooks/B2/2026-12-15/B2_USDT-2026121501.csv.gz` | 58630 | `00e480103146` | — |
| B2 | Gate | spot | `B2_USDT` | hourly full-L2 orderbook | 2026-12-15 | `reports/orderbook-l2-1217/archives/gate/spot/orderbooks/B2/2026-12-15/B2_USDT-2026121502.csv.gz` | 43023 | `b81dc2c716d8` | — |
| B2 | Gate | spot | `B2_USDT` | hourly full-L2 orderbook | 2026-12-15 | `reports/orderbook-l2-1217/archives/gate/spot/orderbooks/B2/2026-12-15/B2_USDT-2026121503.csv.gz` | 45211 | `28e1bcb35c44` | — |
| B2 | Gate | spot | `B2_USDT` | hourly full-L2 orderbook | 2026-12-15 | `reports/orderbook-l2-1217/archives/gate/spot/orderbooks/B2/2026-12-15/B2_USDT-2026121504.csv.gz` | 95128 | `7a2075b9f9e8` | — |
| B2 | Gate | spot | `B2_USDT` | hourly full-L2 orderbook | 2026-12-15 | `reports/orderbook-l2-1217/archives/gate/spot/orderbooks/B2/2026-12-15/B2_USDT-2026121505.csv.gz` | 57655 | `a07b04e8aff8` | — |
| B2 | Gate | spot | `B2_USDT` | hourly full-L2 orderbook | 2026-12-15 | `reports/orderbook-l2-1217/archives/gate/spot/orderbooks/B2/2026-12-15/B2_USDT-2026121506.csv.gz` | 86790 | `e64cc96114d3` | — |
| B2 | Gate | spot | `B2_USDT` | hourly full-L2 orderbook | 2026-12-15 | `reports/orderbook-l2-1217/archives/gate/spot/orderbooks/B2/2026-12-15/B2_USDT-2026121507.csv.gz` | 126467 | `fb37652227c1` | — |
| B2 | Gate | spot | `B2_USDT` | hourly full-L2 orderbook | 2026-12-15 | `reports/orderbook-l2-1217/archives/gate/spot/orderbooks/B2/2026-12-15/B2_USDT-2026121508.csv.gz` | 91377 | `adef38f5821c` | — |
| B2 | Gate | spot | `B2_USDT` | hourly full-L2 orderbook | 2026-12-15 | `reports/orderbook-l2-1217/archives/gate/spot/orderbooks/B2/2026-12-15/B2_USDT-2026121509.csv.gz` | 119228 | `93f7c7deefb4` | — |
| B2 | Gate | spot | `B2_USDT` | hourly full-L2 orderbook | 2026-12-15 | `reports/orderbook-l2-1217/archives/gate/spot/orderbooks/B2/2026-12-15/B2_USDT-2026121510.csv.gz` | 122120 | `3548d3363e8d` | — |
| B2 | Gate | spot | `B2_USDT` | hourly full-L2 orderbook | 2026-12-15 | `reports/orderbook-l2-1217/archives/gate/spot/orderbooks/B2/2026-12-15/B2_USDT-2026121511.csv.gz` | 84862 | `442ea62c6d98` | — |
| B2 | Gate | spot | `B2_USDT` | hourly full-L2 orderbook | 2026-12-15 | `reports/orderbook-l2-1217/archives/gate/spot/orderbooks/B2/2026-12-15/B2_USDT-2026121512.csv.gz` | 120272 | `722306ffc0d3` | — |
| B2 | Gate | spot | `B2_USDT` | hourly full-L2 orderbook | 2026-12-15 | `reports/orderbook-l2-1217/archives/gate/spot/orderbooks/B2/2026-12-15/B2_USDT-2026121513.csv.gz` | 58411 | `29183a7f7644` | — |
| B2 | Gate | spot | `B2_USDT` | hourly full-L2 orderbook | 2026-12-15 | `reports/orderbook-l2-1217/archives/gate/spot/orderbooks/B2/2026-12-15/B2_USDT-2026121514.csv.gz` | 155997 | `4a153bf5204e` | — |
| B2 | Gate | spot | `B2_USDT` | hourly full-L2 orderbook | 2026-12-15 | `reports/orderbook-l2-1217/archives/gate/spot/orderbooks/B2/2026-12-15/B2_USDT-2026121515.csv.gz` | 176518 | `ff089ab3d9e4` | — |
| B2 | Gate | spot | `B2_USDT` | hourly full-L2 orderbook | 2026-12-15 | `reports/orderbook-l2-1217/archives/gate/spot/orderbooks/B2/2026-12-15/B2_USDT-2026121516.csv.gz` | 66885 | `d33a2a82bb0c` | — |
| B2 | Gate | spot | `B2_USDT` | hourly full-L2 orderbook | 2026-12-15 | `reports/orderbook-l2-1217/archives/gate/spot/orderbooks/B2/2026-12-15/B2_USDT-2026121517.csv.gz` | 41197 | `a7d06bf43a21` | — |
| B2 | Gate | spot | `B2_USDT` | hourly full-L2 orderbook | 2026-12-15 | `reports/orderbook-l2-1217/archives/gate/spot/orderbooks/B2/2026-12-15/B2_USDT-2026121518.csv.gz` | 56908 | `bbb13e26422f` | — |
| B2 | Gate | spot | `B2_USDT` | hourly full-L2 orderbook | 2026-12-15 | `reports/orderbook-l2-1217/archives/gate/spot/orderbooks/B2/2026-12-15/B2_USDT-2026121519.csv.gz` | 102255 | `c34647b1349d` | — |
| B2 | Gate | spot | `B2_USDT` | hourly full-L2 orderbook | 2026-12-15 | `reports/orderbook-l2-1217/archives/gate/spot/orderbooks/B2/2026-12-15/B2_USDT-2026121520.csv.gz` | 33132 | `353dc576f237` | — |
| B2 | Gate | spot | `B2_USDT` | hourly full-L2 orderbook | 2026-12-15 | `reports/orderbook-l2-1217/archives/gate/spot/orderbooks/B2/2026-12-15/B2_USDT-2026121521.csv.gz` | 44946 | `41e5c0c0eeb5` | — |
| B2 | Gate | spot | `B2_USDT` | hourly full-L2 orderbook | 2026-12-15 | `reports/orderbook-l2-1217/archives/gate/spot/orderbooks/B2/2026-12-15/B2_USDT-2026121522.csv.gz` | 49597 | `945505a37e47` | — |
| B2 | Gate | spot | `B2_USDT` | hourly full-L2 orderbook | 2026-12-15 | `reports/orderbook-l2-1217/archives/gate/spot/orderbooks/B2/2026-12-15/B2_USDT-2026121523.csv.gz` | 46421 | `cb240b20c4d6` | — |
| B2 | Gate | spot | `B2_USDT` | depth summary | 2026-12-15 | — | — | — | HTTP 404; exact December archive key unavailable |
| B2 | Gate | spot | `B2_USDT` | individual trades | 2026-12-15 | — | — | — | HTTP 404; exact December archive key unavailable |
| B2 | Gate | spot | `B2_USDT` | hourly full-L2 orderbook | 2026-12-16 | `reports/orderbook-l2-1217/archives/gate/spot/orderbooks/B2/2026-12-16/B2_USDT-2026121600.csv.gz` | 53228 | `99535e98892a` | — |
| B2 | Gate | spot | `B2_USDT` | hourly full-L2 orderbook | 2026-12-16 | `reports/orderbook-l2-1217/archives/gate/spot/orderbooks/B2/2026-12-16/B2_USDT-2026121601.csv.gz` | 34454 | `867d5d0fc0db` | — |
| B2 | Gate | spot | `B2_USDT` | hourly full-L2 orderbook | 2026-12-16 | `reports/orderbook-l2-1217/archives/gate/spot/orderbooks/B2/2026-12-16/B2_USDT-2026121602.csv.gz` | 39055 | `41b7fa4ccd5b` | — |
| B2 | Gate | spot | `B2_USDT` | hourly full-L2 orderbook | 2026-12-16 | `reports/orderbook-l2-1217/archives/gate/spot/orderbooks/B2/2026-12-16/B2_USDT-2026121603.csv.gz` | 54753 | `65e618df3d9b` | — |
| B2 | Gate | spot | `B2_USDT` | hourly full-L2 orderbook | 2026-12-16 | `reports/orderbook-l2-1217/archives/gate/spot/orderbooks/B2/2026-12-16/B2_USDT-2026121604.csv.gz` | 40608 | `97dfcb2f13f9` | — |
| B2 | Gate | spot | `B2_USDT` | hourly full-L2 orderbook | 2026-12-16 | `reports/orderbook-l2-1217/archives/gate/spot/orderbooks/B2/2026-12-16/B2_USDT-2026121605.csv.gz` | 45727 | `9415c76afa69` | — |
| B2 | Gate | spot | `B2_USDT` | hourly full-L2 orderbook | 2026-12-16 | `reports/orderbook-l2-1217/archives/gate/spot/orderbooks/B2/2026-12-16/B2_USDT-2026121606.csv.gz` | 40821 | `2add01dde461` | — |
| B2 | Gate | spot | `B2_USDT` | hourly full-L2 orderbook | 2026-12-16 | `reports/orderbook-l2-1217/archives/gate/spot/orderbooks/B2/2026-12-16/B2_USDT-2026121607.csv.gz` | 64728 | `412a5b139a4d` | — |
| B2 | Gate | spot | `B2_USDT` | hourly full-L2 orderbook | 2026-12-16 | `reports/orderbook-l2-1217/archives/gate/spot/orderbooks/B2/2026-12-16/B2_USDT-2026121608.csv.gz` | 42979 | `a9293629576e` | — |
| B2 | Gate | spot | `B2_USDT` | hourly full-L2 orderbook | 2026-12-16 | `reports/orderbook-l2-1217/archives/gate/spot/orderbooks/B2/2026-12-16/B2_USDT-2026121609.csv.gz` | 2589 | `71f837f86066` | — |
| B2 | Gate | spot | `B2_USDT` | hourly full-L2 orderbook | 2026-12-16 | `reports/orderbook-l2-1217/archives/gate/spot/orderbooks/B2/2026-12-16/B2_USDT-2026121610.csv.gz` | 64069 | `b842da36aedf` | — |
| B2 | Gate | spot | `B2_USDT` | hourly full-L2 orderbook | 2026-12-16 | `reports/orderbook-l2-1217/archives/gate/spot/orderbooks/B2/2026-12-16/B2_USDT-2026121611.csv.gz` | 102076 | `ead5e03999e4` | — |
| B2 | Gate | spot | `B2_USDT` | hourly full-L2 orderbook | 2026-12-16 | `reports/orderbook-l2-1217/archives/gate/spot/orderbooks/B2/2026-12-16/B2_USDT-2026121612.csv.gz` | 55866 | `aab6ee7b6029` | — |
| B2 | Gate | spot | `B2_USDT` | hourly full-L2 orderbook | 2026-12-16 | `reports/orderbook-l2-1217/archives/gate/spot/orderbooks/B2/2026-12-16/B2_USDT-2026121613.csv.gz` | 60295 | `99a7ed4d83ca` | — |
| B2 | Gate | spot | `B2_USDT` | hourly full-L2 orderbook | 2026-12-16 | `reports/orderbook-l2-1217/archives/gate/spot/orderbooks/B2/2026-12-16/B2_USDT-2026121614.csv.gz` | 130123 | `e80a53d3b08a` | — |
| B2 | Gate | spot | `B2_USDT` | hourly full-L2 orderbook | 2026-12-16 | `reports/orderbook-l2-1217/archives/gate/spot/orderbooks/B2/2026-12-16/B2_USDT-2026121615.csv.gz` | 838866 | `5585442bf028` | — |
| B2 | Gate | spot | `B2_USDT` | hourly full-L2 orderbook | 2026-12-16 | `reports/orderbook-l2-1217/archives/gate/spot/orderbooks/B2/2026-12-16/B2_USDT-2026121616.csv.gz` | 665240 | `3be2da467819` | — |
| B2 | Gate | spot | `B2_USDT` | hourly full-L2 orderbook | 2026-12-16 | `reports/orderbook-l2-1217/archives/gate/spot/orderbooks/B2/2026-12-16/B2_USDT-2026121617.csv.gz` | 470773 | `fb815cd5cbe4` | — |
| B2 | Gate | spot | `B2_USDT` | hourly full-L2 orderbook | 2026-12-16 | `reports/orderbook-l2-1217/archives/gate/spot/orderbooks/B2/2026-12-16/B2_USDT-2026121618.csv.gz` | 1014608 | `2f12ed0cc989` | — |
| B2 | Gate | spot | `B2_USDT` | hourly full-L2 orderbook | 2026-12-16 | `reports/orderbook-l2-1217/archives/gate/spot/orderbooks/B2/2026-12-16/B2_USDT-2026121619.csv.gz` | 448599 | `457c06583a90` | — |
| B2 | Gate | spot | `B2_USDT` | hourly full-L2 orderbook | 2026-12-16 | `reports/orderbook-l2-1217/archives/gate/spot/orderbooks/B2/2026-12-16/B2_USDT-2026121620.csv.gz` | 180628 | `1e97b3c27c41` | — |
| B2 | Gate | spot | `B2_USDT` | hourly full-L2 orderbook | 2026-12-16 | `reports/orderbook-l2-1217/archives/gate/spot/orderbooks/B2/2026-12-16/B2_USDT-2026121621.csv.gz` | 173557 | `b892edb13965` | — |
| B2 | Gate | spot | `B2_USDT` | hourly full-L2 orderbook | 2026-12-16 | `reports/orderbook-l2-1217/archives/gate/spot/orderbooks/B2/2026-12-16/B2_USDT-2026121622.csv.gz` | 100906 | `c926bda134f0` | — |
| B2 | Gate | spot | `B2_USDT` | hourly full-L2 orderbook | 2026-12-16 | `reports/orderbook-l2-1217/archives/gate/spot/orderbooks/B2/2026-12-16/B2_USDT-2026121623.csv.gz` | 87209 | `ec207c6147a3` | — |
| B2 | Gate | spot | `B2_USDT` | depth summary | 2026-12-16 | — | — | — | HTTP 404; exact December archive key unavailable |
| B2 | Gate | spot | `B2_USDT` | individual trades | 2026-12-16 | — | — | — | HTTP 404; exact December archive key unavailable |
| B2 | KuCoin | futures | `B2USDTM` | 50-level depth snapshot | 2026-12-15 | `reports/orderbook-l2-1217/archives/kucoin/futures/orderbooklv50/B2USDTM/2026-12-15/B2USDTM-orderbooklv50-2026-12-15.zip` | 6133958 | `0f491d7eb881` | — |
| B2 | KuCoin | futures | `B2USDTM` | individual trades | 2026-12-15 | `reports/orderbook-l2-1217/archives/kucoin/futures/trades/B2USDTM/2026-12-15/B2USDTM-trades-2026-12-15.zip` | 3988 | `f358b8517e4d` | — |
| B2 | KuCoin | futures | `B2USDTM` | 50-level depth snapshot | 2026-12-16 | `reports/orderbook-l2-1217/archives/kucoin/futures/orderbooklv50/B2USDTM/2026-12-16/B2USDTM-orderbooklv50-2026-12-16.zip` | 6549748 | `15d4b93e9899` | — |
| B2 | KuCoin | futures | `B2USDTM` | individual trades | 2026-12-16 | `reports/orderbook-l2-1217/archives/kucoin/futures/trades/B2USDTM/2026-12-16/B2USDTM-trades-2026-12-16.zip` | 9331 | `f75aff0f2f77` | — |
| B2 | Binance | futures | `B2USDT` | full L2 orderbook | 2026-12-15 | — | — | — | No dated historical book archive found in Binance Public Data |
| B2 | Binance | futures | `B2USDT` | depth summary | 2026-12-15 | — | — | — | No dated historical book archive found in Binance Public Data |
| B2 | Binance | futures | `B2USDT` | full L2 orderbook | 2026-12-16 | — | — | — | No dated historical book archive found in Binance Public Data |
| B2 | Binance | futures | `B2USDT` | depth summary | 2026-12-16 | — | — | — | No dated historical book archive found in Binance Public Data |
| AEON | Gate | spot | `AEON_USDT` | hourly full-L2 orderbook | 2026-12-15 | `reports/orderbook-l2-1217/archives/gate/spot/orderbooks/AEON/2026-12-15/AEON_USDT-2026121500.csv.gz` | 23292 | `be583824c3e5` | — |
| AEON | Gate | spot | `AEON_USDT` | hourly full-L2 orderbook | 2026-12-15 | `reports/orderbook-l2-1217/archives/gate/spot/orderbooks/AEON/2026-12-15/AEON_USDT-2026121501.csv.gz` | 39353 | `6e30bb477cf5` | — |
| AEON | Gate | spot | `AEON_USDT` | hourly full-L2 orderbook | 2026-12-15 | `reports/orderbook-l2-1217/archives/gate/spot/orderbooks/AEON/2026-12-15/AEON_USDT-2026121502.csv.gz` | 57762 | `18c68c5a9763` | — |
| AEON | Gate | spot | `AEON_USDT` | hourly full-L2 orderbook | 2026-12-15 | `reports/orderbook-l2-1217/archives/gate/spot/orderbooks/AEON/2026-12-15/AEON_USDT-2026121503.csv.gz` | 32503 | `6048f47436e5` | — |
| AEON | Gate | spot | `AEON_USDT` | hourly full-L2 orderbook | 2026-12-15 | `reports/orderbook-l2-1217/archives/gate/spot/orderbooks/AEON/2026-12-15/AEON_USDT-2026121504.csv.gz` | 53064 | `39d3246dd4b2` | — |
| AEON | Gate | spot | `AEON_USDT` | hourly full-L2 orderbook | 2026-12-15 | `reports/orderbook-l2-1217/archives/gate/spot/orderbooks/AEON/2026-12-15/AEON_USDT-2026121505.csv.gz` | 26877 | `45efea3c233b` | — |
| AEON | Gate | spot | `AEON_USDT` | hourly full-L2 orderbook | 2026-12-15 | `reports/orderbook-l2-1217/archives/gate/spot/orderbooks/AEON/2026-12-15/AEON_USDT-2026121506.csv.gz` | 48035 | `ddc589623a78` | — |
| AEON | Gate | spot | `AEON_USDT` | hourly full-L2 orderbook | 2026-12-15 | `reports/orderbook-l2-1217/archives/gate/spot/orderbooks/AEON/2026-12-15/AEON_USDT-2026121507.csv.gz` | 49275 | `dba3f608c71f` | — |
| AEON | Gate | spot | `AEON_USDT` | hourly full-L2 orderbook | 2026-12-15 | `reports/orderbook-l2-1217/archives/gate/spot/orderbooks/AEON/2026-12-15/AEON_USDT-2026121508.csv.gz` | 58225 | `3355c3c9f9f6` | — |
| AEON | Gate | spot | `AEON_USDT` | hourly full-L2 orderbook | 2026-12-15 | `reports/orderbook-l2-1217/archives/gate/spot/orderbooks/AEON/2026-12-15/AEON_USDT-2026121509.csv.gz` | 64028 | `191f301f238a` | — |
| AEON | Gate | spot | `AEON_USDT` | hourly full-L2 orderbook | 2026-12-15 | `reports/orderbook-l2-1217/archives/gate/spot/orderbooks/AEON/2026-12-15/AEON_USDT-2026121510.csv.gz` | 83555 | `c0368257a85b` | — |
| AEON | Gate | spot | `AEON_USDT` | hourly full-L2 orderbook | 2026-12-15 | `reports/orderbook-l2-1217/archives/gate/spot/orderbooks/AEON/2026-12-15/AEON_USDT-2026121511.csv.gz` | 41523 | `531b264affa9` | — |
| AEON | Gate | spot | `AEON_USDT` | hourly full-L2 orderbook | 2026-12-15 | `reports/orderbook-l2-1217/archives/gate/spot/orderbooks/AEON/2026-12-15/AEON_USDT-2026121512.csv.gz` | 50194 | `5c76d29cd4d2` | — |
| AEON | Gate | spot | `AEON_USDT` | hourly full-L2 orderbook | 2026-12-15 | `reports/orderbook-l2-1217/archives/gate/spot/orderbooks/AEON/2026-12-15/AEON_USDT-2026121513.csv.gz` | 25609 | `a1286059647f` | — |
| AEON | Gate | spot | `AEON_USDT` | hourly full-L2 orderbook | 2026-12-15 | `reports/orderbook-l2-1217/archives/gate/spot/orderbooks/AEON/2026-12-15/AEON_USDT-2026121514.csv.gz` | 43399 | `a23af2528de3` | — |
| AEON | Gate | spot | `AEON_USDT` | hourly full-L2 orderbook | 2026-12-15 | `reports/orderbook-l2-1217/archives/gate/spot/orderbooks/AEON/2026-12-15/AEON_USDT-2026121515.csv.gz` | 106393 | `6f41d48b525d` | — |
| AEON | Gate | spot | `AEON_USDT` | hourly full-L2 orderbook | 2026-12-15 | `reports/orderbook-l2-1217/archives/gate/spot/orderbooks/AEON/2026-12-15/AEON_USDT-2026121516.csv.gz` | 92983 | `17835bf32623` | — |
| AEON | Gate | spot | `AEON_USDT` | hourly full-L2 orderbook | 2026-12-15 | `reports/orderbook-l2-1217/archives/gate/spot/orderbooks/AEON/2026-12-15/AEON_USDT-2026121517.csv.gz` | 61344 | `b4d3c01e9197` | — |
| AEON | Gate | spot | `AEON_USDT` | hourly full-L2 orderbook | 2026-12-15 | `reports/orderbook-l2-1217/archives/gate/spot/orderbooks/AEON/2026-12-15/AEON_USDT-2026121518.csv.gz` | 66098 | `34de344d530a` | — |
| AEON | Gate | spot | `AEON_USDT` | hourly full-L2 orderbook | 2026-12-15 | `reports/orderbook-l2-1217/archives/gate/spot/orderbooks/AEON/2026-12-15/AEON_USDT-2026121519.csv.gz` | 49350 | `efb7178fe302` | — |
| AEON | Gate | spot | `AEON_USDT` | hourly full-L2 orderbook | 2026-12-15 | `reports/orderbook-l2-1217/archives/gate/spot/orderbooks/AEON/2026-12-15/AEON_USDT-2026121520.csv.gz` | 59826 | `365c5e57cc83` | — |
| AEON | Gate | spot | `AEON_USDT` | hourly full-L2 orderbook | 2026-12-15 | `reports/orderbook-l2-1217/archives/gate/spot/orderbooks/AEON/2026-12-15/AEON_USDT-2026121521.csv.gz` | 43761 | `f3f53c57b25e` | — |
| AEON | Gate | spot | `AEON_USDT` | hourly full-L2 orderbook | 2026-12-15 | `reports/orderbook-l2-1217/archives/gate/spot/orderbooks/AEON/2026-12-15/AEON_USDT-2026121522.csv.gz` | 41908 | `b89a2a48add2` | — |
| AEON | Gate | spot | `AEON_USDT` | hourly full-L2 orderbook | 2026-12-15 | `reports/orderbook-l2-1217/archives/gate/spot/orderbooks/AEON/2026-12-15/AEON_USDT-2026121523.csv.gz` | 47465 | `a7c214b1b0f7` | — |
| AEON | Gate | spot | `AEON_USDT` | depth summary | 2026-12-15 | — | — | — | HTTP 404; exact December archive key unavailable |
| AEON | Gate | spot | `AEON_USDT` | individual trades | 2026-12-15 | — | — | — | HTTP 404; exact December archive key unavailable |
| AEON | Gate | spot | `AEON_USDT` | hourly full-L2 orderbook | 2026-12-16 | `reports/orderbook-l2-1217/archives/gate/spot/orderbooks/AEON/2026-12-16/AEON_USDT-2026121600.csv.gz` | 45595 | `8149fe7b5520` | — |
| AEON | Gate | spot | `AEON_USDT` | hourly full-L2 orderbook | 2026-12-16 | `reports/orderbook-l2-1217/archives/gate/spot/orderbooks/AEON/2026-12-16/AEON_USDT-2026121601.csv.gz` | 41361 | `464a8a126896` | — |
| AEON | Gate | spot | `AEON_USDT` | hourly full-L2 orderbook | 2026-12-16 | `reports/orderbook-l2-1217/archives/gate/spot/orderbooks/AEON/2026-12-16/AEON_USDT-2026121602.csv.gz` | 46272 | `a755ec9b756c` | — |
| AEON | Gate | spot | `AEON_USDT` | hourly full-L2 orderbook | 2026-12-16 | `reports/orderbook-l2-1217/archives/gate/spot/orderbooks/AEON/2026-12-16/AEON_USDT-2026121603.csv.gz` | 35321 | `bf2710f7c91d` | — |
| AEON | Gate | spot | `AEON_USDT` | hourly full-L2 orderbook | 2026-12-16 | `reports/orderbook-l2-1217/archives/gate/spot/orderbooks/AEON/2026-12-16/AEON_USDT-2026121604.csv.gz` | 37526 | `1b3b03105404` | — |
| AEON | Gate | spot | `AEON_USDT` | hourly full-L2 orderbook | 2026-12-16 | `reports/orderbook-l2-1217/archives/gate/spot/orderbooks/AEON/2026-12-16/AEON_USDT-2026121605.csv.gz` | 56326 | `fb7938a96d1b` | — |
| AEON | Gate | spot | `AEON_USDT` | hourly full-L2 orderbook | 2026-12-16 | `reports/orderbook-l2-1217/archives/gate/spot/orderbooks/AEON/2026-12-16/AEON_USDT-2026121606.csv.gz` | 68581 | `4a748c6251c9` | — |
| AEON | Gate | spot | `AEON_USDT` | hourly full-L2 orderbook | 2026-12-16 | `reports/orderbook-l2-1217/archives/gate/spot/orderbooks/AEON/2026-12-16/AEON_USDT-2026121607.csv.gz` | 61389 | `c5c82c598dbd` | — |
| AEON | Gate | spot | `AEON_USDT` | hourly full-L2 orderbook | 2026-12-16 | `reports/orderbook-l2-1217/archives/gate/spot/orderbooks/AEON/2026-12-16/AEON_USDT-2026121608.csv.gz` | 57786 | `0d2561aa78a1` | — |
| AEON | Gate | spot | `AEON_USDT` | hourly full-L2 orderbook | 2026-12-16 | `reports/orderbook-l2-1217/archives/gate/spot/orderbooks/AEON/2026-12-16/AEON_USDT-2026121609.csv.gz` | 1307 | `6752981c6500` | — |
| AEON | Gate | spot | `AEON_USDT` | hourly full-L2 orderbook | 2026-12-16 | `reports/orderbook-l2-1217/archives/gate/spot/orderbooks/AEON/2026-12-16/AEON_USDT-2026121610.csv.gz` | 29346 | `7861d9b833a6` | — |
| AEON | Gate | spot | `AEON_USDT` | hourly full-L2 orderbook | 2026-12-16 | `reports/orderbook-l2-1217/archives/gate/spot/orderbooks/AEON/2026-12-16/AEON_USDT-2026121611.csv.gz` | 104618 | `0090ee456a70` | — |
| AEON | Gate | spot | `AEON_USDT` | hourly full-L2 orderbook | 2026-12-16 | `reports/orderbook-l2-1217/archives/gate/spot/orderbooks/AEON/2026-12-16/AEON_USDT-2026121612.csv.gz` | 79107 | `c9ec15ecf528` | — |
| AEON | Gate | spot | `AEON_USDT` | hourly full-L2 orderbook | 2026-12-16 | `reports/orderbook-l2-1217/archives/gate/spot/orderbooks/AEON/2026-12-16/AEON_USDT-2026121613.csv.gz` | 71568 | `2c348a25b55b` | — |
| AEON | Gate | spot | `AEON_USDT` | hourly full-L2 orderbook | 2026-12-16 | `reports/orderbook-l2-1217/archives/gate/spot/orderbooks/AEON/2026-12-16/AEON_USDT-2026121614.csv.gz` | 62318 | `f87406e586b8` | — |
| AEON | Gate | spot | `AEON_USDT` | hourly full-L2 orderbook | 2026-12-16 | `reports/orderbook-l2-1217/archives/gate/spot/orderbooks/AEON/2026-12-16/AEON_USDT-2026121615.csv.gz` | 76585 | `7fcff16709fa` | — |
| AEON | Gate | spot | `AEON_USDT` | hourly full-L2 orderbook | 2026-12-16 | `reports/orderbook-l2-1217/archives/gate/spot/orderbooks/AEON/2026-12-16/AEON_USDT-2026121616.csv.gz` | 70546 | `e2e3f7754381` | — |
| AEON | Gate | spot | `AEON_USDT` | hourly full-L2 orderbook | 2026-12-16 | `reports/orderbook-l2-1217/archives/gate/spot/orderbooks/AEON/2026-12-16/AEON_USDT-2026121617.csv.gz` | 63685 | `0a52652704b6` | — |
| AEON | Gate | spot | `AEON_USDT` | hourly full-L2 orderbook | 2026-12-16 | `reports/orderbook-l2-1217/archives/gate/spot/orderbooks/AEON/2026-12-16/AEON_USDT-2026121618.csv.gz` | 54986 | `dc468fe69807` | — |
| AEON | Gate | spot | `AEON_USDT` | hourly full-L2 orderbook | 2026-12-16 | `reports/orderbook-l2-1217/archives/gate/spot/orderbooks/AEON/2026-12-16/AEON_USDT-2026121619.csv.gz` | 52804 | `53800857b02c` | — |
| AEON | Gate | spot | `AEON_USDT` | hourly full-L2 orderbook | 2026-12-16 | `reports/orderbook-l2-1217/archives/gate/spot/orderbooks/AEON/2026-12-16/AEON_USDT-2026121620.csv.gz` | 61617 | `3fcc85a13336` | — |
| AEON | Gate | spot | `AEON_USDT` | hourly full-L2 orderbook | 2026-12-16 | `reports/orderbook-l2-1217/archives/gate/spot/orderbooks/AEON/2026-12-16/AEON_USDT-2026121621.csv.gz` | 141038 | `6a350e8b6d7a` | — |
| AEON | Gate | spot | `AEON_USDT` | hourly full-L2 orderbook | 2026-12-16 | `reports/orderbook-l2-1217/archives/gate/spot/orderbooks/AEON/2026-12-16/AEON_USDT-2026121622.csv.gz` | 216515 | `f3eb9ad9827f` | — |
| AEON | Gate | spot | `AEON_USDT` | hourly full-L2 orderbook | 2026-12-16 | `reports/orderbook-l2-1217/archives/gate/spot/orderbooks/AEON/2026-12-16/AEON_USDT-2026121623.csv.gz` | 61532 | `d124f14b2c97` | — |
| AEON | Gate | spot | `AEON_USDT` | depth summary | 2026-12-16 | — | — | — | HTTP 404; exact December archive key unavailable |
| AEON | Gate | spot | `AEON_USDT` | individual trades | 2026-12-16 | — | — | — | HTTP 404; exact December archive key unavailable |
| AEON | Gate | spot | `AEON_USDT` | hourly full-L2 orderbook | 2026-12-17 | `reports/orderbook-l2-1217/archives/gate/spot/orderbooks/AEON/2026-12-17/AEON_USDT-2026121700.csv.gz` | 71715 | `a0b66b4432eb` | — |
| AEON | Gate | spot | `AEON_USDT` | hourly full-L2 orderbook | 2026-12-17 | `reports/orderbook-l2-1217/archives/gate/spot/orderbooks/AEON/2026-12-17/AEON_USDT-2026121701.csv.gz` | 65861 | `a321c5517001` | — |
| AEON | Gate | spot | `AEON_USDT` | hourly full-L2 orderbook | 2026-12-17 | `reports/orderbook-l2-1217/archives/gate/spot/orderbooks/AEON/2026-12-17/AEON_USDT-2026121702.csv.gz` | 400477 | `0940742ff0c2` | — |
| AEON | Gate | spot | `AEON_USDT` | hourly full-L2 orderbook | 2026-12-17 | `reports/orderbook-l2-1217/archives/gate/spot/orderbooks/AEON/2026-12-17/AEON_USDT-2026121703.csv.gz` | 602361 | `74885ee491af` | — |
| AEON | Gate | spot | `AEON_USDT` | hourly full-L2 orderbook | 2026-12-17 | `reports/orderbook-l2-1217/archives/gate/spot/orderbooks/AEON/2026-12-17/AEON_USDT-2026121704.csv.gz` | 1519866 | `c77a146c84bd` | — |
| AEON | Gate | spot | `AEON_USDT` | hourly full-L2 orderbook | 2026-12-17 | `reports/orderbook-l2-1217/archives/gate/spot/orderbooks/AEON/2026-12-17/AEON_USDT-2026121705.csv.gz` | 793357 | `9d44abdfd4d9` | — |
| AEON | Gate | spot | `AEON_USDT` | hourly full-L2 orderbook | 2026-12-17 | `reports/orderbook-l2-1217/archives/gate/spot/orderbooks/AEON/2026-12-17/AEON_USDT-2026121706.csv.gz` | 679884 | `be34c29bdf54` | — |
| AEON | Gate | spot | `AEON_USDT` | hourly full-L2 orderbook | 2026-12-17 | `reports/orderbook-l2-1217/archives/gate/spot/orderbooks/AEON/2026-12-17/AEON_USDT-2026121707.csv.gz` | 1037001 | `93e2860c9ba2` | — |
| AEON | Gate | spot | `AEON_USDT` | hourly full-L2 orderbook | 2026-12-17 | `reports/orderbook-l2-1217/archives/gate/spot/orderbooks/AEON/2026-12-17/AEON_USDT-2026121708.csv.gz` | 565540 | `2f5acd6160c2` | — |
| AEON | Gate | spot | `AEON_USDT` | hourly full-L2 orderbook | 2026-12-17 | `reports/orderbook-l2-1217/archives/gate/spot/orderbooks/AEON/2026-12-17/AEON_USDT-2026121709.csv.gz` | 496333 | `fd1fbfe660a8` | — |
| AEON | Gate | spot | `AEON_USDT` | hourly full-L2 orderbook | 2026-12-17 | `reports/orderbook-l2-1217/archives/gate/spot/orderbooks/AEON/2026-12-17/AEON_USDT-2026121710.csv.gz` | 519701 | `794c6f76160b` | — |
| AEON | Gate | spot | `AEON_USDT` | hourly full-L2 orderbook | 2026-12-17 | `reports/orderbook-l2-1217/archives/gate/spot/orderbooks/AEON/2026-12-17/AEON_USDT-2026121711.csv.gz` | 2010746 | `4532adad4187` | — |
| AEON | Gate | spot | `AEON_USDT` | hourly full-L2 orderbook | 2026-12-17 | `reports/orderbook-l2-1217/archives/gate/spot/orderbooks/AEON/2026-12-17/AEON_USDT-2026121712.csv.gz` | 1607032 | `428016e97d2c` | — |
| AEON | Gate | spot | `AEON_USDT` | hourly full-L2 orderbook | 2026-12-17 | `reports/orderbook-l2-1217/archives/gate/spot/orderbooks/AEON/2026-12-17/AEON_USDT-2026121713.csv.gz` | 607595 | `bff66b48d72f` | — |
| AEON | Gate | spot | `AEON_USDT` | hourly full-L2 orderbook | 2026-12-17 | `reports/orderbook-l2-1217/archives/gate/spot/orderbooks/AEON/2026-12-17/AEON_USDT-2026121714.csv.gz` | 922375 | `4de7e47b9117` | — |
| AEON | Gate | spot | `AEON_USDT` | hourly full-L2 orderbook | 2026-12-17 | `reports/orderbook-l2-1217/archives/gate/spot/orderbooks/AEON/2026-12-17/AEON_USDT-2026121715.csv.gz` | 480184 | `d469ab72ea27` | — |
| AEON | Gate | spot | `AEON_USDT` | hourly full-L2 orderbook | 2026-12-17 | `reports/orderbook-l2-1217/archives/gate/spot/orderbooks/AEON/2026-12-17/AEON_USDT-2026121716.csv.gz` | 844491 | `1074fce5e483` | — |
| AEON | Gate | spot | `AEON_USDT` | hourly full-L2 orderbook | 2026-12-17 | `reports/orderbook-l2-1217/archives/gate/spot/orderbooks/AEON/2026-12-17/AEON_USDT-2026121717.csv.gz` | 372111 | `b29d071ced02` | — |
| AEON | Gate | spot | `AEON_USDT` | hourly full-L2 orderbook | 2026-12-17 | `reports/orderbook-l2-1217/archives/gate/spot/orderbooks/AEON/2026-12-17/AEON_USDT-2026121718.csv.gz` | 336979 | `8322c924988a` | — |
| AEON | Gate | spot | `AEON_USDT` | hourly full-L2 orderbook | 2026-12-17 | `reports/orderbook-l2-1217/archives/gate/spot/orderbooks/AEON/2026-12-17/AEON_USDT-2026121719.csv.gz` | 423963 | `c6ff03dd955d` | — |
| AEON | Gate | spot | `AEON_USDT` | hourly full-L2 orderbook | 2026-12-17 | `reports/orderbook-l2-1217/archives/gate/spot/orderbooks/AEON/2026-12-17/AEON_USDT-2026121720.csv.gz` | 288574 | `8da15206db2f` | — |
| AEON | Gate | spot | `AEON_USDT` | hourly full-L2 orderbook | 2026-12-17 | `reports/orderbook-l2-1217/archives/gate/spot/orderbooks/AEON/2026-12-17/AEON_USDT-2026121721.csv.gz` | 262163 | `4403660ab0e3` | — |
| AEON | Gate | spot | `AEON_USDT` | hourly full-L2 orderbook | 2026-12-17 | `reports/orderbook-l2-1217/archives/gate/spot/orderbooks/AEON/2026-12-17/AEON_USDT-2026121722.csv.gz` | 329555 | `3c0c903fdb3c` | — |
| AEON | Gate | spot | `AEON_USDT` | hourly full-L2 orderbook | 2026-12-17 | `reports/orderbook-l2-1217/archives/gate/spot/orderbooks/AEON/2026-12-17/AEON_USDT-2026121723.csv.gz` | 309633 | `95e9d383db34` | — |
| AEON | Gate | spot | `AEON_USDT` | depth summary | 2026-12-17 | — | — | — | HTTP 404; exact December archive key unavailable |
| AEON | Gate | spot | `AEON_USDT` | individual trades | 2026-12-17 | — | — | — | HTTP 404; exact December archive key unavailable |
| AEON | KuCoin | futures | `AEONUSDTM` | 50-level depth snapshot | 2026-12-15 | `reports/orderbook-l2-1217/archives/kucoin/futures/orderbooklv50/AEONUSDTM/2026-12-15/AEONUSDTM-orderbooklv50-2026-12-15.zip` | 7844241 | `d2d54c747656` | — |
| AEON | KuCoin | futures | `AEONUSDTM` | individual trades | 2026-12-15 | `reports/orderbook-l2-1217/archives/kucoin/futures/trades/AEONUSDTM/2026-12-15/AEONUSDTM-trades-2026-12-15.zip` | 224138 | `35bf2c58680e` | — |
| AEON | KuCoin | futures | `AEONUSDTM` | 50-level depth snapshot | 2026-12-16 | `reports/orderbook-l2-1217/archives/kucoin/futures/orderbooklv50/AEONUSDTM/2026-12-16/AEONUSDTM-orderbooklv50-2026-12-16.zip` | 7455150 | `3e55f9967044` | — |
| AEON | KuCoin | futures | `AEONUSDTM` | individual trades | 2026-12-16 | `reports/orderbook-l2-1217/archives/kucoin/futures/trades/AEONUSDTM/2026-12-16/AEONUSDTM-trades-2026-12-16.zip` | 215064 | `9af6339c3e8f` | — |
| AEON | KuCoin | futures | `AEONUSDTM` | 50-level depth snapshot | 2026-12-17 | `reports/orderbook-l2-1217/archives/kucoin/futures/orderbooklv50/AEONUSDTM/2026-12-17/AEONUSDTM-orderbooklv50-2026-12-17.zip` | 11594857 | `25ded373b330` | — |
| AEON | KuCoin | futures | `AEONUSDTM` | individual trades | 2026-12-17 | `reports/orderbook-l2-1217/archives/kucoin/futures/trades/AEONUSDTM/2026-12-17/AEONUSDTM-trades-2026-12-17.zip` | 253667 | `656dc95c1beb` | — |
| NOT | Binance | futures | `NOTUSDT` | individual trades | 2026-12-16 | `reports/orderbook-l2-1217/archives/binance/futures/trades/NOTUSDT/2026-12-16/NOTUSDT-trades-2026-12-16.zip` | 434786 | `841da3126280` | — |
| NOT | Binance | futures | `NOTUSDT` | individual trades | 2026-12-17 | — | — | — | HTTP 404; exact archive unavailable |
| NOT | Binance | spot | `NOTUSDT` | individual trades | 2026-12-16 | `reports/orderbook-l2-1217/archives/binance/spot/trades/NOTUSDT/2026-12-16/NOTUSDT-trades-2026-12-16.zip` | 84074 | `525dc66d3898` | — |
| NOT | Binance | spot | `NOTUSDT` | individual trades | 2026-12-17 | `reports/orderbook-l2-1217/archives/binance/spot/trades/NOTUSDT/2026-12-17/NOTUSDT-trades-2026-12-17.zip` | 2772691 | `d4a066e2048b` | — |
| NOT | Gate | spot | `NOT_USDT` | hourly full-L2 orderbook | 2026-12-16 | `reports/orderbook-l2-1217/archives/gate/spot/orderbooks/NOT/2026-12-16/NOT_USDT-2026121600.csv.gz` | 67310 | `653ae11da192` | — |
| NOT | Gate | spot | `NOT_USDT` | hourly full-L2 orderbook | 2026-12-16 | `reports/orderbook-l2-1217/archives/gate/spot/orderbooks/NOT/2026-12-16/NOT_USDT-2026121601.csv.gz` | 64593 | `ca4727426210` | — |
| NOT | Gate | spot | `NOT_USDT` | hourly full-L2 orderbook | 2026-12-16 | `reports/orderbook-l2-1217/archives/gate/spot/orderbooks/NOT/2026-12-16/NOT_USDT-2026121602.csv.gz` | 62720 | `ea51f65dbb91` | — |
| NOT | Gate | spot | `NOT_USDT` | hourly full-L2 orderbook | 2026-12-16 | `reports/orderbook-l2-1217/archives/gate/spot/orderbooks/NOT/2026-12-16/NOT_USDT-2026121603.csv.gz` | 50988 | `d0c95cd892a8` | — |
| NOT | Gate | spot | `NOT_USDT` | hourly full-L2 orderbook | 2026-12-16 | `reports/orderbook-l2-1217/archives/gate/spot/orderbooks/NOT/2026-12-16/NOT_USDT-2026121604.csv.gz` | 88885 | `bf162e4ad9e3` | — |
| NOT | Gate | spot | `NOT_USDT` | hourly full-L2 orderbook | 2026-12-16 | `reports/orderbook-l2-1217/archives/gate/spot/orderbooks/NOT/2026-12-16/NOT_USDT-2026121605.csv.gz` | 82064 | `ae4a7e9fe38f` | — |
| NOT | Gate | spot | `NOT_USDT` | hourly full-L2 orderbook | 2026-12-16 | `reports/orderbook-l2-1217/archives/gate/spot/orderbooks/NOT/2026-12-16/NOT_USDT-2026121606.csv.gz` | 51805 | `fcbf1109ae12` | — |
| NOT | Gate | spot | `NOT_USDT` | hourly full-L2 orderbook | 2026-12-16 | `reports/orderbook-l2-1217/archives/gate/spot/orderbooks/NOT/2026-12-16/NOT_USDT-2026121607.csv.gz` | 70929 | `10d0255f6146` | — |
| NOT | Gate | spot | `NOT_USDT` | hourly full-L2 orderbook | 2026-12-16 | `reports/orderbook-l2-1217/archives/gate/spot/orderbooks/NOT/2026-12-16/NOT_USDT-2026121608.csv.gz` | 59984 | `b62da63ac32e` | — |
| NOT | Gate | spot | `NOT_USDT` | hourly full-L2 orderbook | 2026-12-16 | `reports/orderbook-l2-1217/archives/gate/spot/orderbooks/NOT/2026-12-16/NOT_USDT-2026121609.csv.gz` | 12336 | `b4caf1fbf7e8` | — |
| NOT | Gate | spot | `NOT_USDT` | hourly full-L2 orderbook | 2026-12-16 | `reports/orderbook-l2-1217/archives/gate/spot/orderbooks/NOT/2026-12-16/NOT_USDT-2026121610.csv.gz` | 70971 | `fe4007835e6c` | — |
| NOT | Gate | spot | `NOT_USDT` | hourly full-L2 orderbook | 2026-12-16 | `reports/orderbook-l2-1217/archives/gate/spot/orderbooks/NOT/2026-12-16/NOT_USDT-2026121611.csv.gz` | 58458 | `b9a7dcd6bddb` | — |
| NOT | Gate | spot | `NOT_USDT` | hourly full-L2 orderbook | 2026-12-16 | `reports/orderbook-l2-1217/archives/gate/spot/orderbooks/NOT/2026-12-16/NOT_USDT-2026121612.csv.gz` | 63094 | `9f8cc7c877d1` | — |
| NOT | Gate | spot | `NOT_USDT` | hourly full-L2 orderbook | 2026-12-16 | `reports/orderbook-l2-1217/archives/gate/spot/orderbooks/NOT/2026-12-16/NOT_USDT-2026121613.csv.gz` | 45358 | `e835e548b82a` | — |
| NOT | Gate | spot | `NOT_USDT` | hourly full-L2 orderbook | 2026-12-16 | `reports/orderbook-l2-1217/archives/gate/spot/orderbooks/NOT/2026-12-16/NOT_USDT-2026121614.csv.gz` | 85955 | `74d55ac3f118` | — |
| NOT | Gate | spot | `NOT_USDT` | hourly full-L2 orderbook | 2026-12-16 | `reports/orderbook-l2-1217/archives/gate/spot/orderbooks/NOT/2026-12-16/NOT_USDT-2026121615.csv.gz` | 105487 | `635bf36172a2` | — |
| NOT | Gate | spot | `NOT_USDT` | hourly full-L2 orderbook | 2026-12-16 | `reports/orderbook-l2-1217/archives/gate/spot/orderbooks/NOT/2026-12-16/NOT_USDT-2026121616.csv.gz` | 101729 | `cb22952e5053` | — |
| NOT | Gate | spot | `NOT_USDT` | hourly full-L2 orderbook | 2026-12-16 | `reports/orderbook-l2-1217/archives/gate/spot/orderbooks/NOT/2026-12-16/NOT_USDT-2026121617.csv.gz` | 73852 | `78c4d3c08831` | — |
| NOT | Gate | spot | `NOT_USDT` | hourly full-L2 orderbook | 2026-12-16 | `reports/orderbook-l2-1217/archives/gate/spot/orderbooks/NOT/2026-12-16/NOT_USDT-2026121618.csv.gz` | 83462 | `eb1e7a368091` | — |
| NOT | Gate | spot | `NOT_USDT` | hourly full-L2 orderbook | 2026-12-16 | `reports/orderbook-l2-1217/archives/gate/spot/orderbooks/NOT/2026-12-16/NOT_USDT-2026121619.csv.gz` | 77480 | `d58c5dcd4c92` | — |
| NOT | Gate | spot | `NOT_USDT` | hourly full-L2 orderbook | 2026-12-16 | `reports/orderbook-l2-1217/archives/gate/spot/orderbooks/NOT/2026-12-16/NOT_USDT-2026121620.csv.gz` | 71873 | `040d2b109139` | — |
| NOT | Gate | spot | `NOT_USDT` | hourly full-L2 orderbook | 2026-12-16 | `reports/orderbook-l2-1217/archives/gate/spot/orderbooks/NOT/2026-12-16/NOT_USDT-2026121621.csv.gz` | 53517 | `bbf1a80c4ad5` | — |
| NOT | Gate | spot | `NOT_USDT` | hourly full-L2 orderbook | 2026-12-16 | `reports/orderbook-l2-1217/archives/gate/spot/orderbooks/NOT/2026-12-16/NOT_USDT-2026121622.csv.gz` | 58372 | `2fab51ff5e6f` | — |
| NOT | Gate | spot | `NOT_USDT` | hourly full-L2 orderbook | 2026-12-16 | `reports/orderbook-l2-1217/archives/gate/spot/orderbooks/NOT/2026-12-16/NOT_USDT-2026121623.csv.gz` | 37970 | `2b690814d3db` | — |
| NOT | Gate | spot | `NOT_USDT` | depth summary | 2026-12-16 | — | — | — | HTTP 404; exact December archive key unavailable |
| NOT | Gate | spot | `NOT_USDT` | individual trades | 2026-12-16 | — | — | — | HTTP 404; exact December archive key unavailable |
| NOT | Gate | spot | `NOT_USDT` | hourly full-L2 orderbook | 2026-12-17 | `reports/orderbook-l2-1217/archives/gate/spot/orderbooks/NOT/2026-12-17/NOT_USDT-2026121700.csv.gz` | 60442 | `4dfafbb83f83` | — |
| NOT | Gate | spot | `NOT_USDT` | hourly full-L2 orderbook | 2026-12-17 | `reports/orderbook-l2-1217/archives/gate/spot/orderbooks/NOT/2026-12-17/NOT_USDT-2026121701.csv.gz` | 59139 | `ba90b2409e97` | — |
| NOT | Gate | spot | `NOT_USDT` | hourly full-L2 orderbook | 2026-12-17 | `reports/orderbook-l2-1217/archives/gate/spot/orderbooks/NOT/2026-12-17/NOT_USDT-2026121702.csv.gz` | 1661277 | `89d022e07d8c` | — |
| NOT | Gate | spot | `NOT_USDT` | hourly full-L2 orderbook | 2026-12-17 | `reports/orderbook-l2-1217/archives/gate/spot/orderbooks/NOT/2026-12-17/NOT_USDT-2026121703.csv.gz` | 4474834 | `06601c9b8f3d` | — |
| NOT | Gate | spot | `NOT_USDT` | hourly full-L2 orderbook | 2026-12-17 | `reports/orderbook-l2-1217/archives/gate/spot/orderbooks/NOT/2026-12-17/NOT_USDT-2026121704.csv.gz` | 7173868 | `732ef6a03bf9` | — |
| NOT | Gate | spot | `NOT_USDT` | hourly full-L2 orderbook | 2026-12-17 | `reports/orderbook-l2-1217/archives/gate/spot/orderbooks/NOT/2026-12-17/NOT_USDT-2026121705.csv.gz` | 5020897 | `89272f88f54a` | — |
| NOT | Gate | spot | `NOT_USDT` | hourly full-L2 orderbook | 2026-12-17 | `reports/orderbook-l2-1217/archives/gate/spot/orderbooks/NOT/2026-12-17/NOT_USDT-2026121706.csv.gz` | 8282931 | `4049e3351dfe` | — |
| NOT | Gate | spot | `NOT_USDT` | hourly full-L2 orderbook | 2026-12-17 | `reports/orderbook-l2-1217/archives/gate/spot/orderbooks/NOT/2026-12-17/NOT_USDT-2026121707.csv.gz` | 5931655 | `161e45f5bb4f` | — |
| NOT | Gate | spot | `NOT_USDT` | hourly full-L2 orderbook | 2026-12-17 | `reports/orderbook-l2-1217/archives/gate/spot/orderbooks/NOT/2026-12-17/NOT_USDT-2026121708.csv.gz` | 4964741 | `f8d79c7c48dd` | — |
| NOT | Gate | spot | `NOT_USDT` | hourly full-L2 orderbook | 2026-12-17 | `reports/orderbook-l2-1217/archives/gate/spot/orderbooks/NOT/2026-12-17/NOT_USDT-2026121709.csv.gz` | 3688584 | `d9b22232395e` | — |
| NOT | Gate | spot | `NOT_USDT` | hourly full-L2 orderbook | 2026-12-17 | `reports/orderbook-l2-1217/archives/gate/spot/orderbooks/NOT/2026-12-17/NOT_USDT-2026121710.csv.gz` | 2184662 | `affa2bed9d66` | — |
| NOT | Gate | spot | `NOT_USDT` | hourly full-L2 orderbook | 2026-12-17 | `reports/orderbook-l2-1217/archives/gate/spot/orderbooks/NOT/2026-12-17/NOT_USDT-2026121711.csv.gz` | 2784582 | `f71edb1fbf02` | — |
| NOT | Gate | spot | `NOT_USDT` | hourly full-L2 orderbook | 2026-12-17 | `reports/orderbook-l2-1217/archives/gate/spot/orderbooks/NOT/2026-12-17/NOT_USDT-2026121712.csv.gz` | 2637135 | `66605e2c7658` | — |
| NOT | Gate | spot | `NOT_USDT` | hourly full-L2 orderbook | 2026-12-17 | `reports/orderbook-l2-1217/archives/gate/spot/orderbooks/NOT/2026-12-17/NOT_USDT-2026121713.csv.gz` | 1995961 | `3a22fb6b671b` | — |
| NOT | Gate | spot | `NOT_USDT` | hourly full-L2 orderbook | 2026-12-17 | `reports/orderbook-l2-1217/archives/gate/spot/orderbooks/NOT/2026-12-17/NOT_USDT-2026121714.csv.gz` | 2150647 | `4cf1097dee7d` | — |
| NOT | Gate | spot | `NOT_USDT` | hourly full-L2 orderbook | 2026-12-17 | `reports/orderbook-l2-1217/archives/gate/spot/orderbooks/NOT/2026-12-17/NOT_USDT-2026121715.csv.gz` | 1394736 | `14369444a31e` | — |
| NOT | Gate | spot | `NOT_USDT` | hourly full-L2 orderbook | 2026-12-17 | `reports/orderbook-l2-1217/archives/gate/spot/orderbooks/NOT/2026-12-17/NOT_USDT-2026121716.csv.gz` | 1160707 | `6e25acde33e7` | — |
| NOT | Gate | spot | `NOT_USDT` | hourly full-L2 orderbook | 2026-12-17 | `reports/orderbook-l2-1217/archives/gate/spot/orderbooks/NOT/2026-12-17/NOT_USDT-2026121717.csv.gz` | 1065881 | `9229b0a5bae7` | — |
| NOT | Gate | spot | `NOT_USDT` | hourly full-L2 orderbook | 2026-12-17 | `reports/orderbook-l2-1217/archives/gate/spot/orderbooks/NOT/2026-12-17/NOT_USDT-2026121718.csv.gz` | 1273153 | `64fd1eaf90c6` | — |
| NOT | Gate | spot | `NOT_USDT` | hourly full-L2 orderbook | 2026-12-17 | `reports/orderbook-l2-1217/archives/gate/spot/orderbooks/NOT/2026-12-17/NOT_USDT-2026121719.csv.gz` | 916521 | `99d7d0b50027` | — |
| NOT | Gate | spot | `NOT_USDT` | hourly full-L2 orderbook | 2026-12-17 | `reports/orderbook-l2-1217/archives/gate/spot/orderbooks/NOT/2026-12-17/NOT_USDT-2026121720.csv.gz` | 817234 | `0a0b0ad00404` | — |
| NOT | Gate | spot | `NOT_USDT` | hourly full-L2 orderbook | 2026-12-17 | `reports/orderbook-l2-1217/archives/gate/spot/orderbooks/NOT/2026-12-17/NOT_USDT-2026121721.csv.gz` | 735856 | `2d346213c166` | — |
| NOT | Gate | spot | `NOT_USDT` | hourly full-L2 orderbook | 2026-12-17 | `reports/orderbook-l2-1217/archives/gate/spot/orderbooks/NOT/2026-12-17/NOT_USDT-2026121722.csv.gz` | 899244 | `0e60bb63f680` | — |
| NOT | Gate | spot | `NOT_USDT` | hourly full-L2 orderbook | 2026-12-17 | `reports/orderbook-l2-1217/archives/gate/spot/orderbooks/NOT/2026-12-17/NOT_USDT-2026121723.csv.gz` | 1171049 | `093ebdb70012` | — |
| NOT | Gate | spot | `NOT_USDT` | depth summary | 2026-12-17 | — | — | — | HTTP 404; exact December archive key unavailable |
| NOT | Gate | spot | `NOT_USDT` | individual trades | 2026-12-17 | — | — | — | HTTP 404; exact December archive key unavailable |
| NOT | KuCoin | futures | `NOTUSDTM` | 50-level depth snapshot | 2026-12-16 | `reports/orderbook-l2-1217/archives/kucoin/futures/orderbooklv50/NOTUSDTM/2026-12-16/NOTUSDTM-orderbooklv50-2026-12-16.zip` | 8841679 | `84076a835db9` | — |
| NOT | KuCoin | futures | `NOTUSDTM` | individual trades | 2026-12-16 | `reports/orderbook-l2-1217/archives/kucoin/futures/trades/NOTUSDTM/2026-12-16/NOTUSDTM-trades-2026-12-16.zip` | 4551 | `19fa5bed9c68` | — |
| NOT | KuCoin | futures | `NOTUSDTM` | 50-level depth snapshot | 2026-12-17 | `reports/orderbook-l2-1217/archives/kucoin/futures/orderbooklv50/NOTUSDTM/2026-12-17/NOTUSDTM-orderbooklv50-2026-12-17.zip` | 20305697 | `71f2a4983514` | — |
| NOT | KuCoin | futures | `NOTUSDTM` | individual trades | 2026-12-17 | `reports/orderbook-l2-1217/archives/kucoin/futures/trades/NOTUSDTM/2026-12-17/NOTUSDTM-trades-2026-12-17.zip` | 366310 | `b9aaf764c79a` | — |
| NOT | Binance | futures | `NOTUSDT` | full L2 orderbook | 2026-12-16 | — | — | — | No dated historical book archive found in Binance Public Data |
| NOT | Binance | futures | `NOTUSDT` | depth summary | 2026-12-16 | — | — | — | No dated historical book archive found in Binance Public Data |
| NOT | Binance | futures | `NOTUSDT` | full L2 orderbook | 2026-12-17 | — | — | — | No dated historical book archive found in Binance Public Data |
| NOT | Binance | futures | `NOTUSDT` | depth summary | 2026-12-17 | — | — | — | No dated historical book archive found in Binance Public Data |
| NOT | Binance | spot | `NOTUSDT` | full L2 orderbook | 2026-12-16 | — | — | — | No dated historical book archive found in Binance Public Data |
| NOT | Binance | spot | `NOTUSDT` | depth summary | 2026-12-16 | — | — | — | No dated historical book archive found in Binance Public Data |
| NOT | Binance | spot | `NOTUSDT` | full L2 orderbook | 2026-12-17 | — | — | — | No dated historical book archive found in Binance Public Data |
| NOT | Binance | spot | `NOTUSDT` | depth summary | 2026-12-17 | — | — | — | No dated historical book archive found in Binance Public Data |
| AT | Binance | futures | `ATUSDT` | individual trades | 2026-12-10 | `reports/orderbook-l2-1217/archives/binance/futures/trades/ATUSDT/2026-12-10/ATUSDT-trades-2026-12-10.zip` | 461477 | `c66441e142d6` | — |
| AT | Binance | futures | `ATUSDT` | individual trades | 2026-12-11 | `reports/orderbook-l2-1217/archives/binance/futures/trades/ATUSDT/2026-12-11/ATUSDT-trades-2026-12-11.zip` | 94524732 | `a7b1908dd0de` | — |
| AT | Binance | spot | `ATUSDT` | individual trades | 2026-12-10 | `reports/orderbook-l2-1217/archives/binance/spot/trades/ATUSDT/2026-12-10/ATUSDT-trades-2026-12-10.zip` | 43822 | `a5aad68741ab` | — |
| AT | Binance | spot | `ATUSDT` | individual trades | 2026-12-11 | `reports/orderbook-l2-1217/archives/binance/spot/trades/ATUSDT/2026-12-11/ATUSDT-trades-2026-12-11.zip` | 8195387 | `415168551ac1` | — |
| AT | Gate | spot | `AT_USDT` | hourly full-L2 orderbook | 2026-12-10 | `reports/orderbook-l2-1217/archives/gate/spot/orderbooks/AT/2026-12-10/AT_USDT-2026121000.csv.gz` | 30564 | `fad21ae8a0d1` | — |
| AT | Gate | spot | `AT_USDT` | hourly full-L2 orderbook | 2026-12-10 | `reports/orderbook-l2-1217/archives/gate/spot/orderbooks/AT/2026-12-10/AT_USDT-2026121001.csv.gz` | 32154 | `3f837560942f` | — |
| AT | Gate | spot | `AT_USDT` | hourly full-L2 orderbook | 2026-12-10 | `reports/orderbook-l2-1217/archives/gate/spot/orderbooks/AT/2026-12-10/AT_USDT-2026121002.csv.gz` | 16302 | `c64c20a97a84` | — |
| AT | Gate | spot | `AT_USDT` | hourly full-L2 orderbook | 2026-12-10 | `reports/orderbook-l2-1217/archives/gate/spot/orderbooks/AT/2026-12-10/AT_USDT-2026121003.csv.gz` | 35781 | `a73511d57b58` | — |
| AT | Gate | spot | `AT_USDT` | hourly full-L2 orderbook | 2026-12-10 | `reports/orderbook-l2-1217/archives/gate/spot/orderbooks/AT/2026-12-10/AT_USDT-2026121004.csv.gz` | 18374 | `c5c749999f33` | — |
| AT | Gate | spot | `AT_USDT` | hourly full-L2 orderbook | 2026-12-10 | `reports/orderbook-l2-1217/archives/gate/spot/orderbooks/AT/2026-12-10/AT_USDT-2026121005.csv.gz` | 26299 | `165e94c33d1c` | — |
| AT | Gate | spot | `AT_USDT` | hourly full-L2 orderbook | 2026-12-10 | `reports/orderbook-l2-1217/archives/gate/spot/orderbooks/AT/2026-12-10/AT_USDT-2026121006.csv.gz` | 15305 | `f8d0ec9e52b6` | — |
| AT | Gate | spot | `AT_USDT` | hourly full-L2 orderbook | 2026-12-10 | `reports/orderbook-l2-1217/archives/gate/spot/orderbooks/AT/2026-12-10/AT_USDT-2026121007.csv.gz` | 33703 | `8780235a7532` | — |
| AT | Gate | spot | `AT_USDT` | hourly full-L2 orderbook | 2026-12-10 | `reports/orderbook-l2-1217/archives/gate/spot/orderbooks/AT/2026-12-10/AT_USDT-2026121008.csv.gz` | 29897 | `b495b9319be1` | — |
| AT | Gate | spot | `AT_USDT` | hourly full-L2 orderbook | 2026-12-10 | `reports/orderbook-l2-1217/archives/gate/spot/orderbooks/AT/2026-12-10/AT_USDT-2026121009.csv.gz` | 36578 | `ddab0beb045b` | — |
| AT | Gate | spot | `AT_USDT` | hourly full-L2 orderbook | 2026-12-10 | `reports/orderbook-l2-1217/archives/gate/spot/orderbooks/AT/2026-12-10/AT_USDT-2026121010.csv.gz` | 54651 | `a8599a6a8465` | — |
| AT | Gate | spot | `AT_USDT` | hourly full-L2 orderbook | 2026-12-10 | `reports/orderbook-l2-1217/archives/gate/spot/orderbooks/AT/2026-12-10/AT_USDT-2026121011.csv.gz` | 33246 | `f39edb878d2e` | — |
| AT | Gate | spot | `AT_USDT` | hourly full-L2 orderbook | 2026-12-10 | `reports/orderbook-l2-1217/archives/gate/spot/orderbooks/AT/2026-12-10/AT_USDT-2026121012.csv.gz` | 21541 | `b4166f1c1991` | — |
| AT | Gate | spot | `AT_USDT` | hourly full-L2 orderbook | 2026-12-10 | `reports/orderbook-l2-1217/archives/gate/spot/orderbooks/AT/2026-12-10/AT_USDT-2026121013.csv.gz` | 26781 | `733e041d0286` | — |
| AT | Gate | spot | `AT_USDT` | hourly full-L2 orderbook | 2026-12-10 | `reports/orderbook-l2-1217/archives/gate/spot/orderbooks/AT/2026-12-10/AT_USDT-2026121014.csv.gz` | 25308 | `9b23c680bc1f` | — |
| AT | Gate | spot | `AT_USDT` | hourly full-L2 orderbook | 2026-12-10 | `reports/orderbook-l2-1217/archives/gate/spot/orderbooks/AT/2026-12-10/AT_USDT-2026121015.csv.gz` | 33642 | `9067c092d11b` | — |
| AT | Gate | spot | `AT_USDT` | hourly full-L2 orderbook | 2026-12-10 | `reports/orderbook-l2-1217/archives/gate/spot/orderbooks/AT/2026-12-10/AT_USDT-2026121016.csv.gz` | 18456 | `7e73fe83f8c1` | — |
| AT | Gate | spot | `AT_USDT` | hourly full-L2 orderbook | 2026-12-10 | `reports/orderbook-l2-1217/archives/gate/spot/orderbooks/AT/2026-12-10/AT_USDT-2026121017.csv.gz` | 15934 | `82b947a4b1cb` | — |
| AT | Gate | spot | `AT_USDT` | hourly full-L2 orderbook | 2026-12-10 | `reports/orderbook-l2-1217/archives/gate/spot/orderbooks/AT/2026-12-10/AT_USDT-2026121018.csv.gz` | 20086 | `b8520c8c5ccc` | — |
| AT | Gate | spot | `AT_USDT` | hourly full-L2 orderbook | 2026-12-10 | `reports/orderbook-l2-1217/archives/gate/spot/orderbooks/AT/2026-12-10/AT_USDT-2026121019.csv.gz` | 19772 | `c4db7b11e079` | — |
| AT | Gate | spot | `AT_USDT` | hourly full-L2 orderbook | 2026-12-10 | `reports/orderbook-l2-1217/archives/gate/spot/orderbooks/AT/2026-12-10/AT_USDT-2026121020.csv.gz` | 15712 | `8c3c72407deb` | — |
| AT | Gate | spot | `AT_USDT` | hourly full-L2 orderbook | 2026-12-10 | `reports/orderbook-l2-1217/archives/gate/spot/orderbooks/AT/2026-12-10/AT_USDT-2026121021.csv.gz` | 20637 | `b2b4f38ce7ff` | — |
| AT | Gate | spot | `AT_USDT` | hourly full-L2 orderbook | 2026-12-10 | `reports/orderbook-l2-1217/archives/gate/spot/orderbooks/AT/2026-12-10/AT_USDT-2026121022.csv.gz` | 15615 | `a1b5f6834c27` | — |
| AT | Gate | spot | `AT_USDT` | hourly full-L2 orderbook | 2026-12-10 | `reports/orderbook-l2-1217/archives/gate/spot/orderbooks/AT/2026-12-10/AT_USDT-2026121023.csv.gz` | 20092 | `b54767947abf` | — |
| AT | Gate | spot | `AT_USDT` | depth summary | 2026-12-10 | — | — | — | HTTP 404; exact December archive key unavailable |
| AT | Gate | spot | `AT_USDT` | individual trades | 2026-12-10 | — | — | — | HTTP 404; exact December archive key unavailable |
| AT | Gate | spot | `AT_USDT` | hourly full-L2 orderbook | 2026-12-11 | `reports/orderbook-l2-1217/archives/gate/spot/orderbooks/AT/2026-12-11/AT_USDT-2026121100.csv.gz` | 29396 | `844eb00326cd` | — |
| AT | Gate | spot | `AT_USDT` | hourly full-L2 orderbook | 2026-12-11 | `reports/orderbook-l2-1217/archives/gate/spot/orderbooks/AT/2026-12-11/AT_USDT-2026121101.csv.gz` | 45721 | `66ee894b8d58` | — |
| AT | Gate | spot | `AT_USDT` | hourly full-L2 orderbook | 2026-12-11 | `reports/orderbook-l2-1217/archives/gate/spot/orderbooks/AT/2026-12-11/AT_USDT-2026121102.csv.gz` | 30525 | `7bcd21dc3b33` | — |
| AT | Gate | spot | `AT_USDT` | hourly full-L2 orderbook | 2026-12-11 | `reports/orderbook-l2-1217/archives/gate/spot/orderbooks/AT/2026-12-11/AT_USDT-2026121103.csv.gz` | 23044 | `94b5b3a17f96` | — |
| AT | Gate | spot | `AT_USDT` | hourly full-L2 orderbook | 2026-12-11 | `reports/orderbook-l2-1217/archives/gate/spot/orderbooks/AT/2026-12-11/AT_USDT-2026121104.csv.gz` | 24682 | `62d7345b9387` | — |
| AT | Gate | spot | `AT_USDT` | hourly full-L2 orderbook | 2026-12-11 | `reports/orderbook-l2-1217/archives/gate/spot/orderbooks/AT/2026-12-11/AT_USDT-2026121105.csv.gz` | 338177 | `969df15cdd47` | — |
| AT | Gate | spot | `AT_USDT` | hourly full-L2 orderbook | 2026-12-11 | `reports/orderbook-l2-1217/archives/gate/spot/orderbooks/AT/2026-12-11/AT_USDT-2026121106.csv.gz` | 864681 | `89a90bebaa3e` | — |
| AT | Gate | spot | `AT_USDT` | hourly full-L2 orderbook | 2026-12-11 | `reports/orderbook-l2-1217/archives/gate/spot/orderbooks/AT/2026-12-11/AT_USDT-2026121107.csv.gz` | 2734330 | `c877afa45e7e` | — |
| AT | Gate | spot | `AT_USDT` | hourly full-L2 orderbook | 2026-12-11 | `reports/orderbook-l2-1217/archives/gate/spot/orderbooks/AT/2026-12-11/AT_USDT-2026121108.csv.gz` | 4332197 | `a29aef0480d1` | — |
| AT | Gate | spot | `AT_USDT` | hourly full-L2 orderbook | 2026-12-11 | `reports/orderbook-l2-1217/archives/gate/spot/orderbooks/AT/2026-12-11/AT_USDT-2026121109.csv.gz` | 4707052 | `97e4590d484c` | — |
| AT | Gate | spot | `AT_USDT` | hourly full-L2 orderbook | 2026-12-11 | `reports/orderbook-l2-1217/archives/gate/spot/orderbooks/AT/2026-12-11/AT_USDT-2026121110.csv.gz` | 3329649 | `26011daf459e` | — |
| AT | Gate | spot | `AT_USDT` | hourly full-L2 orderbook | 2026-12-11 | `reports/orderbook-l2-1217/archives/gate/spot/orderbooks/AT/2026-12-11/AT_USDT-2026121111.csv.gz` | 2673641 | `2d4738c7afc9` | — |
| AT | Gate | spot | `AT_USDT` | hourly full-L2 orderbook | 2026-12-11 | `reports/orderbook-l2-1217/archives/gate/spot/orderbooks/AT/2026-12-11/AT_USDT-2026121112.csv.gz` | 5361061 | `b4c1c7a24ace` | — |
| AT | Gate | spot | `AT_USDT` | hourly full-L2 orderbook | 2026-12-11 | `reports/orderbook-l2-1217/archives/gate/spot/orderbooks/AT/2026-12-11/AT_USDT-2026121113.csv.gz` | 7287743 | `484ba3137c98` | — |
| AT | Gate | spot | `AT_USDT` | hourly full-L2 orderbook | 2026-12-11 | `reports/orderbook-l2-1217/archives/gate/spot/orderbooks/AT/2026-12-11/AT_USDT-2026121114.csv.gz` | 4544505 | `7e146a217efe` | — |
| AT | Gate | spot | `AT_USDT` | hourly full-L2 orderbook | 2026-12-11 | `reports/orderbook-l2-1217/archives/gate/spot/orderbooks/AT/2026-12-11/AT_USDT-2026121115.csv.gz` | 4512140 | `51e4a2d96fd6` | — |
| AT | Gate | spot | `AT_USDT` | hourly full-L2 orderbook | 2026-12-11 | `reports/orderbook-l2-1217/archives/gate/spot/orderbooks/AT/2026-12-11/AT_USDT-2026121116.csv.gz` | 3537136 | `4074315edcb1` | — |
| AT | Gate | spot | `AT_USDT` | hourly full-L2 orderbook | 2026-12-11 | `reports/orderbook-l2-1217/archives/gate/spot/orderbooks/AT/2026-12-11/AT_USDT-2026121117.csv.gz` | 2035104 | `59143c52718e` | — |
| AT | Gate | spot | `AT_USDT` | hourly full-L2 orderbook | 2026-12-11 | `reports/orderbook-l2-1217/archives/gate/spot/orderbooks/AT/2026-12-11/AT_USDT-2026121118.csv.gz` | 2066184 | `5dfe5bb5db45` | — |
| AT | Gate | spot | `AT_USDT` | hourly full-L2 orderbook | 2026-12-11 | `reports/orderbook-l2-1217/archives/gate/spot/orderbooks/AT/2026-12-11/AT_USDT-2026121119.csv.gz` | 1775539 | `aaa513c85203` | — |
| AT | Gate | spot | `AT_USDT` | hourly full-L2 orderbook | 2026-12-11 | `reports/orderbook-l2-1217/archives/gate/spot/orderbooks/AT/2026-12-11/AT_USDT-2026121120.csv.gz` | 2463677 | `a6fcffcc7dab` | — |
| AT | Gate | spot | `AT_USDT` | hourly full-L2 orderbook | 2026-12-11 | `reports/orderbook-l2-1217/archives/gate/spot/orderbooks/AT/2026-12-11/AT_USDT-2026121121.csv.gz` | 2163884 | `e5be03a227a6` | — |
| AT | Gate | spot | `AT_USDT` | hourly full-L2 orderbook | 2026-12-11 | `reports/orderbook-l2-1217/archives/gate/spot/orderbooks/AT/2026-12-11/AT_USDT-2026121122.csv.gz` | 2846657 | `c73ef63a123f` | — |
| AT | Gate | spot | `AT_USDT` | hourly full-L2 orderbook | 2026-12-11 | `reports/orderbook-l2-1217/archives/gate/spot/orderbooks/AT/2026-12-11/AT_USDT-2026121123.csv.gz` | 5596856 | `a62aed265749` | — |
| AT | Gate | spot | `AT_USDT` | depth summary | 2026-12-11 | — | — | — | HTTP 404; exact December archive key unavailable |
| AT | Gate | spot | `AT_USDT` | individual trades | 2026-12-11 | — | — | — | HTTP 404; exact December archive key unavailable |
| AT | KuCoin | futures | `ATUSDTM` | 50-level depth snapshot | 2026-12-10 | `reports/orderbook-l2-1217/archives/kucoin/futures/orderbooklv50/ATUSDTM/2026-12-10/ATUSDTM-orderbooklv50-2026-12-10.zip` | 4831640 | `1a0b278178dc` | — |
| AT | KuCoin | futures | `ATUSDTM` | individual trades | 2026-12-10 | `reports/orderbook-l2-1217/archives/kucoin/futures/trades/ATUSDTM/2026-12-10/ATUSDTM-trades-2026-12-10.zip` | 15542 | `a03d9c1a8e96` | — |
| AT | KuCoin | futures | `ATUSDTM` | 50-level depth snapshot | 2026-12-11 | `reports/orderbook-l2-1217/archives/kucoin/futures/orderbooklv50/ATUSDTM/2026-12-11/ATUSDTM-orderbooklv50-2026-12-11.zip` | 14574806 | `9e4c8c17b8ee` | — |
| AT | KuCoin | futures | `ATUSDTM` | individual trades | 2026-12-11 | `reports/orderbook-l2-1217/archives/kucoin/futures/trades/ATUSDTM/2026-12-11/ATUSDTM-trades-2026-12-11.zip` | 527321 | `fc5083ea678f` | — |
| AT | Binance | futures | `ATUSDT` | full L2 orderbook | 2026-12-10 | — | — | — | No dated historical book archive found in Binance Public Data |
| AT | Binance | futures | `ATUSDT` | depth summary | 2026-12-10 | — | — | — | No dated historical book archive found in Binance Public Data |
| AT | Binance | futures | `ATUSDT` | full L2 orderbook | 2026-12-11 | — | — | — | No dated historical book archive found in Binance Public Data |
| AT | Binance | futures | `ATUSDT` | depth summary | 2026-12-11 | — | — | — | No dated historical book archive found in Binance Public Data |
| AT | Binance | spot | `ATUSDT` | full L2 orderbook | 2026-12-10 | — | — | — | No dated historical book archive found in Binance Public Data |
| AT | Binance | spot | `ATUSDT` | depth summary | 2026-12-10 | — | — | — | No dated historical book archive found in Binance Public Data |
| AT | Binance | spot | `ATUSDT` | full L2 orderbook | 2026-12-11 | — | — | — | No dated historical book archive found in Binance Public Data |
| AT | Binance | spot | `ATUSDT` | depth summary | 2026-12-11 | — | — | — | No dated historical book archive found in Binance Public Data |
| PHAROS | Binance | futures | `PHAROSUSDT` | individual trades | 2026-12-10 | `reports/orderbook-l2-1217/archives/binance/futures/trades/PHAROSUSDT/2026-12-10/PHAROSUSDT-trades-2026-12-10.zip` | 553226 | `602d8452bca9` | — |
| PHAROS | Binance | futures | `PHAROSUSDT` | individual trades | 2026-12-11 | `reports/orderbook-l2-1217/archives/binance/futures/trades/PHAROSUSDT/2026-12-11/PHAROSUSDT-trades-2026-12-11.zip` | 10159584 | `a8b8b5a5f50e` | — |
| PHAROS | Binance | futures | `PHAROSUSDT` | full L2 orderbook | 2026-12-10 | — | — | — | No dated historical book archive found in Binance Public Data |
| PHAROS | Binance | futures | `PHAROSUSDT` | depth summary | 2026-12-10 | — | — | — | No dated historical book archive found in Binance Public Data |
| PHAROS | Binance | futures | `PHAROSUSDT` | full L2 orderbook | 2026-12-11 | — | — | — | No dated historical book archive found in Binance Public Data |
| PHAROS | Binance | futures | `PHAROSUSDT` | depth summary | 2026-12-11 | — | — | — | No dated historical book archive found in Binance Public Data |
| SKYAI | Gate | spot | `SKYAI_USDT` | hourly full-L2 orderbook | 2026-12-18 | `reports/orderbook-l2-1217/archives/gate/spot/orderbooks/SKYAI/2026-12-18/SKYAI_USDT-2026121812.csv.gz` | 289802 | `dfc98ee465a9` | — |
| SKYAI | Gate | spot | `SKYAI_USDT` | hourly full-L2 orderbook | 2026-12-18 | `reports/orderbook-l2-1217/archives/gate/spot/orderbooks/SKYAI/2026-12-18/SKYAI_USDT-2026121813.csv.gz` | 375189 | `3cf946fa913a` | — |
| SKYAI | Gate | spot | `SKYAI_USDT` | hourly full-L2 orderbook | 2026-12-18 | `reports/orderbook-l2-1217/archives/gate/spot/orderbooks/SKYAI/2026-12-18/SKYAI_USDT-2026121814.csv.gz` | 710329 | `0f78414e7d85` | — |
| SKYAI | Gate | spot | `SKYAI_USDT` | hourly full-L2 orderbook | 2026-12-18 | `reports/orderbook-l2-1217/archives/gate/spot/orderbooks/SKYAI/2026-12-18/SKYAI_USDT-2026121815.csv.gz` | 3551193 | `bfaed5a7fc68` | — |
| SKYAI | Gate | spot | `SKYAI_USDT` | hourly full-L2 orderbook | 2026-12-18 | `reports/orderbook-l2-1217/archives/gate/spot/orderbooks/SKYAI/2026-12-18/SKYAI_USDT-2026121816.csv.gz` | 2858823 | `864d8d85dc09` | — |
| SKYAI | Gate | spot | `SKYAI_USDT` | hourly full-L2 orderbook | 2026-12-18 | `reports/orderbook-l2-1217/archives/gate/spot/orderbooks/SKYAI/2026-12-18/SKYAI_USDT-2026121817.csv.gz` | 1371062 | `dd07e71f6f00` | — |
| SKYAI | Gate | spot | `SKYAI_USDT` | hourly full-L2 orderbook | 2026-12-18 | `reports/orderbook-l2-1217/archives/gate/spot/orderbooks/SKYAI/2026-12-18/SKYAI_USDT-2026121818.csv.gz` | 652503 | `f25ab328863f` | — |
| SKYAI | Gate | spot | `SKYAI_USDT` | hourly full-L2 orderbook | 2026-12-18 | `reports/orderbook-l2-1217/archives/gate/spot/orderbooks/SKYAI/2026-12-18/SKYAI_USDT-2026121819.csv.gz` | 407908 | `15ce5c99bc4c` | — |
| SKYAI | Gate | spot | `SKYAI_USDT` | hourly full-L2 orderbook | 2026-12-18 | `reports/orderbook-l2-1217/archives/gate/spot/orderbooks/SKYAI/2026-12-18/SKYAI_USDT-2026121820.csv.gz` | 314526 | `1b231c653125` | — |
| SKYAI | Gate | spot | `SKYAI_USDT` | hourly full-L2 orderbook | 2026-12-18 | `reports/orderbook-l2-1217/archives/gate/spot/orderbooks/SKYAI/2026-12-18/SKYAI_USDT-2026121821.csv.gz` | 362758 | `9e8da3c610a5` | — |
| SKYAI | Gate | spot | `SKYAI_USDT` | hourly full-L2 orderbook | 2026-12-18 | `reports/orderbook-l2-1217/archives/gate/spot/orderbooks/SKYAI/2026-12-18/SKYAI_USDT-2026121822.csv.gz` | 301849 | `7eb60dc782dc` | — |
| SKYAI | Gate | spot | `SKYAI_USDT` | hourly full-L2 orderbook | 2026-12-18 | `reports/orderbook-l2-1217/archives/gate/spot/orderbooks/SKYAI/2026-12-18/SKYAI_USDT-2026121823.csv.gz` | 263882 | `d6dd9f21d84a` | — |
| SKYAI | Gate | spot | `SKYAI_USDT` | hourly full-L2 orderbook | 2026-12-19 | `reports/orderbook-l2-1217/archives/gate/spot/orderbooks/SKYAI/2026-12-19/SKYAI_USDT-2026121900.csv.gz` | 339561 | `a5297f514cf3` | — |
| SKYAI | Gate | spot | `SKYAI_USDT` | hourly full-L2 orderbook | 2026-12-19 | `reports/orderbook-l2-1217/archives/gate/spot/orderbooks/SKYAI/2026-12-19/SKYAI_USDT-2026121901.csv.gz` | 364900 | `29ffeb3af1a5` | — |
| SKYAI | Gate | spot | `SKYAI_USDT` | hourly full-L2 orderbook | 2026-12-19 | `reports/orderbook-l2-1217/archives/gate/spot/orderbooks/SKYAI/2026-12-19/SKYAI_USDT-2026121902.csv.gz` | 458368 | `9608c0fa6f08` | — |
| SKYAI | Gate | spot | `SKYAI_USDT` | hourly full-L2 orderbook | 2026-12-19 | `reports/orderbook-l2-1217/archives/gate/spot/orderbooks/SKYAI/2026-12-19/SKYAI_USDT-2026121903.csv.gz` | 4125689 | `815ac8b7eb2a` | — |
| SKYAI | Gate | spot | `SKYAI_USDT` | hourly full-L2 orderbook | 2026-12-19 | `reports/orderbook-l2-1217/archives/gate/spot/orderbooks/SKYAI/2026-12-19/SKYAI_USDT-2026121904.csv.gz` | 6191422 | `40f834c6eedc` | — |
| SKYAI | Gate | spot | `SKYAI_USDT` | hourly full-L2 orderbook | 2026-12-19 | — | — | — | HTTP 404; exact archive unavailable |
| SKYAI | Gate | spot | `SKYAI_USDT` | depth summary | 2026-12-18 | — | — | — | HTTP 404; exact archive unavailable |
| SKYAI | Gate | spot | `SKYAI_USDT` | depth summary | 2026-12-19 | — | — | — | HTTP 404; exact archive unavailable |
| SKYAI | Gate | spot | `SKYAI_USDT` | individual trades | 2026-12 | — | — | — | HTTP 404; exact archive unavailable |
| SKYAI | KuCoin | futures | `SKYAIUSDTM` | 50-level depth snapshot | 2026-12-18 | `reports/orderbook-l2-1217/archives/kucoin/futures/orderbooklv50/SKYAIUSDTM/2026-12-18/SKYAIUSDTM-orderbooklv50-2026-12-18.zip` | 9959396 | `d42002c3a333` | — |
| SKYAI | KuCoin | futures | `SKYAIUSDTM` | individual trades | 2026-12-18 | `reports/orderbook-l2-1217/archives/kucoin/futures/trades/SKYAIUSDTM/2026-12-18/SKYAIUSDTM-trades-2026-12-18.zip` | 156465 | `5b3c5aab89cf` | — |
| SKYAI | KuCoin | futures | `SKYAIUSDTM` | 50-level depth snapshot | 2026-12-19 | — | — | — | HTTP 404; exact archive unavailable |
| SKYAI | KuCoin | futures | `SKYAIUSDTM` | individual trades | 2026-12-19 | — | — | — | HTTP 404; exact archive unavailable |
| SKYAI | Binance | futures | `SKYAIUSDT` | individual trades | 2026-12-18 | — | — | — | HTTP 404; exact archive unavailable |
| SKYAI | Binance | futures | `SKYAIUSDT` | full L2 orderbook | 2026-12-18 | — | — | — | No dated historical book archive found in Binance Public Data |
| SKYAI | Binance | futures | `SKYAIUSDT` | depth summary | 2026-12-18 | — | — | — | No dated historical book archive found in Binance Public Data |
| SKYAI | Binance | futures | `SKYAIUSDT` | individual trades | 2026-12-19 | — | — | — | HTTP 404; exact archive unavailable |
| SKYAI | Binance | futures | `SKYAIUSDT` | full L2 orderbook | 2026-12-19 | — | — | — | No dated historical book archive found in Binance Public Data |
| SKYAI | Binance | futures | `SKYAIUSDT` | depth summary | 2026-12-19 | — | — | — | No dated historical book archive found in Binance Public Data |
| SKYAI | Gate | futures | `SKYAI_USDT` | full L2 orderbook | 2026-12-18 | — | — | — | No public downloadable Gate futures archive path verified |
| SKYAI | Gate | futures | `SKYAI_USDT` | full L2 orderbook | 2026-12-19 | — | — | — | No public downloadable Gate futures archive path verified |
<!-- FILE_ROWS -->

## Per-coin venue coverage

The table records every matching venue/market combination from the saved supported-pairs responses. Earlier requests include each event date plus the preceding UTC date; SKYAI covers the UTC dates intersecting its exact chart interval.

| Coin | Venue | Market | Coverage dates (UTC) | Archive result |
|---|---|---|---|---|
| DOOD | Aster | futures | 2026-12-11, 2026-12-12 | No public downloadable archive found in developer docs. |
| DOOD | Binance | futures | 2026-12-11, 2026-12-12 | individual trades 2026-12-11: 1 file(s); individual trades 2026-12-12: 1 file(s) |
| DOOD | BingX | futures | 2026-12-11, 2026-12-12 | No downloadable historical L2/depth/trade archive found. |
| DOOD | Bitget | futures | 2026-12-11, 2026-12-12 | Download center requires login; skipped. |
| DOOD | Bitunix | futures | 2026-12-11, 2026-12-12 | No public downloadable archive found. |
| DOOD | Bybit | futures | 2026-12-11, 2026-12-12 | Historical download is advertised, but no direct anonymous file path verified; skipped. |
| DOOD | Crypto.com | futures | 2026-12-11, 2026-12-12 | No public downloadable historical archive found. |
| DOOD | Gate | futures | 2026-12-11, 2026-12-12 | Spot hourly full-L2 files checked individually; futures archive keys tested returned 404. |
| DOOD | Hyperliquid | futures | 2026-12-11, 2026-12-12 | No public historical L2 archive found. |
| DOOD | KuCoin | futures | 2026-12-11, 2026-12-12 | 50-level depth snapshot 2026-12-11: 1 file(s); 50-level depth snapshot 2026-12-12: 1 file(s); individual trades 2026-12-11: 1 file(s); individual trades 2026-12-12: 1 file(s) |
| DOOD | LBank | futures | 2026-12-11, 2026-12-12 | No public downloadable archive found. |
| DOOD | MEXC | futures | 2026-12-11, 2026-12-12 | Historical spot data advertised, but no direct public file path verified; no futures archive verified. |
| DOOD | OKX | futures | 2026-12-11, 2026-12-12 | Historical L2/trade archives advertised, but no direct anonymous file path verified; skipped. |
| DOOD | WhiteBIT | futures | 2026-12-11, 2026-12-12 | 10-minute snapshot/trade pages advertised; no direct download file path verified. |
| DOOD | Binance Alpha | spot | 2026-12-11, 2026-12-12 | No bulk archive; API endpoints only. |
| DOOD | Binance Alpha | spot | 2026-12-11, 2026-12-12 | No bulk archive; API endpoints only. |
| DOOD | Bybit | spot | 2026-12-11, 2026-12-12 | Historical download is advertised, but no direct anonymous file path verified; skipped. |
| DOOD | Coinbase | spot | 2026-12-11, 2026-12-12 | No downloadable archive found. |
| DOOD | Crypto.com | spot | 2026-12-11, 2026-12-12 | No public downloadable historical archive found. |
| DOOD | Gate | spot | 2026-12-11, 2026-12-12 | hourly full-L2 orderbook 2026-12-11: 24 file(s); hourly full-L2 orderbook 2026-12-12: 24 file(s) |
| DOOD | OKX | spot | 2026-12-11, 2026-12-12 | Historical L2/trade archives advertised, but no direct anonymous file path verified; skipped. |
| DOOD | Upbit | spot | 2026-12-11, 2026-12-12 | Historical trades advertised; no direct file path verified and no orderbook archive listed. |
| DOOD | Upbit | spot | 2026-12-11, 2026-12-12 | Historical trades advertised; no direct file path verified and no orderbook archive listed. |
| VRAX | BingX | futures | 2026-12-11, 2026-12-12 | No downloadable historical L2/depth/trade archive found. |
| NAIWA | BingX | futures | 2026-12-11, 2026-12-12 | No downloadable historical L2/depth/trade archive found. |
| NAIWA | MEXC | futures | 2026-12-11, 2026-12-12 | Historical spot data advertised, but no direct public file path verified; no futures archive verified. |
| FLOAT | BingX | futures | 2026-12-12, 2026-12-13 | No downloadable historical L2/depth/trade archive found. |
| FLOAT | MEXC | futures | 2026-12-12, 2026-12-13 | Historical spot data advertised, but no direct public file path verified; no futures archive verified. |
| TAIKO | Aster | futures | 2026-12-12, 2026-12-13, 2026-12-14 | No public downloadable archive found in developer docs. |
| TAIKO | Binance | futures | 2026-12-12, 2026-12-13, 2026-12-14 | individual trades 2026-12-12: 1 file(s); individual trades 2026-12-13: 1 file(s); individual trades 2026-12-14: 1 file(s); no L2/depth archive found |
| TAIKO | BingX | futures | 2026-12-12, 2026-12-13, 2026-12-14 | No downloadable historical L2/depth/trade archive found. |
| TAIKO | Bitget | futures | 2026-12-12, 2026-12-13, 2026-12-14 | Download center requires login; skipped. |
| TAIKO | Bitunix | futures | 2026-12-12, 2026-12-13, 2026-12-14 | No public downloadable archive found. |
| TAIKO | Bybit | futures | 2026-12-12, 2026-12-13, 2026-12-14 | Historical download is advertised, but no direct anonymous file path verified; skipped. |
| TAIKO | Gate | futures | 2026-12-12, 2026-12-13, 2026-12-14 | futures archive keys tested returned 404 |
| TAIKO | KuCoin | futures | 2026-12-12, 2026-12-13, 2026-12-14 | 50-level depth snapshot 2026-12-12: 1 file(s); 50-level depth snapshot 2026-12-13: 1 file(s); 50-level depth snapshot 2026-12-14: 1 file(s); individual trades 2026-12-12: 1 file(s); individual trades 2026-12-13: 1 file(s); individual trades 2026-12-14: 1 file(s); no raw incremental L2 archive found |
| TAIKO | LBank | futures | 2026-12-12, 2026-12-13, 2026-12-14 | No public downloadable archive found. |
| TAIKO | MEXC | futures | 2026-12-12, 2026-12-13, 2026-12-14 | Historical spot data advertised, but no direct public file path verified; no futures archive verified. |
| TAIKO | Binance Alpha | spot | 2026-12-12, 2026-12-13, 2026-12-14 | No bulk archive; API endpoints only. |
| TAIKO | Binance Alpha | spot | 2026-12-12, 2026-12-13, 2026-12-14 | No bulk archive; API endpoints only. |
| TAIKO | Bitget | spot | 2026-12-12, 2026-12-13, 2026-12-14 | Download center requires login; skipped. |
| TAIKO | Bybit | spot | 2026-12-12, 2026-12-13, 2026-12-14 | Historical download is advertised, but no direct anonymous file path verified; skipped. |
| TAIKO | Gate | spot | 2026-12-12, 2026-12-13, 2026-12-14 | hourly full-L2 orderbook 2026-12-12: 24 file(s); hourly full-L2 orderbook 2026-12-13: 24 file(s); hourly full-L2 orderbook 2026-12-14: 24 file(s); spot hourly orderbooks checked per UTC hour; no summary/trade December keys |
| TAIKO | Upbit | spot | 2026-12-12, 2026-12-13, 2026-12-14 | Historical trades advertised; no direct file path verified and no orderbook archive listed. |
| TAIKO | Upbit | spot | 2026-12-12, 2026-12-13, 2026-12-14 | Historical trades advertised; no direct file path verified and no orderbook archive listed. |
| MIRANETWORK | BingX | futures | 2026-12-13, 2026-12-14 | No downloadable historical L2/depth/trade archive found. |
| OPENEDEN | BingX | futures | 2026-12-13, 2026-12-14, 2026-12-15 | No downloadable historical L2/depth/trade archive found. |
| BROK | BingX | futures | 2026-12-14, 2026-12-15 | No downloadable historical L2/depth/trade archive found. |
| BROK | MEXC | futures | 2026-12-14, 2026-12-15 | Historical spot data advertised, but no direct public file path verified; no futures archive verified. |
| FRAX | Aster | futures | 2026-12-14, 2026-12-15 | No public downloadable archive found in developer docs. |
| FRAX | Binance | futures | 2026-12-14, 2026-12-15 | individual trades 2026-12-14: 1 file(s); individual trades 2026-12-15: 1 file(s); no L2/depth archive found |
| FRAX | BingX | futures | 2026-12-14, 2026-12-15 | No downloadable historical L2/depth/trade archive found. |
| FRAX | Bitget | futures | 2026-12-14, 2026-12-15 | Download center requires login; skipped. |
| FRAX | Bitunix | futures | 2026-12-14, 2026-12-15 | No public downloadable archive found. |
| FRAX | Crypto.com | futures | 2026-12-14, 2026-12-15 | No public downloadable historical archive found. |
| FRAX | Gate | futures | 2026-12-14, 2026-12-15 | futures archive keys tested returned 404 |
| FRAX | Hotcoin | futures | 2026-12-14, 2026-12-15 | No public downloadable archive found. |
| FRAX | KuCoin | futures | 2026-12-14, 2026-12-15 | 50-level depth snapshot 2026-12-14: 1 file(s); 50-level depth snapshot 2026-12-15: 1 file(s); individual trades 2026-12-14: 1 file(s); individual trades 2026-12-15: 1 file(s); no raw incremental L2 archive found |
| FRAX | LBank | futures | 2026-12-14, 2026-12-15 | No public downloadable archive found. |
| FRAX | MEXC | futures | 2026-12-14, 2026-12-15 | Historical spot data advertised, but no direct public file path verified; no futures archive verified. |
| FRAX | Binance | spot | 2026-12-14, 2026-12-15 | individual trades 2026-12-14: 1 file(s); individual trades 2026-12-15: 1 file(s); no L2/depth archive found |
| FRAX | Bybit | spot | 2026-12-14, 2026-12-15 | Historical download is advertised, but no direct anonymous file path verified; skipped. |
| FRAX | Crypto.com | spot | 2026-12-14, 2026-12-15 | No public downloadable historical archive found. |
| FRAX | Gate | spot | 2026-12-14, 2026-12-15 | hourly full-L2 orderbook 2026-12-14: 24 file(s); hourly full-L2 orderbook 2026-12-15: 24 file(s); spot hourly orderbooks checked per UTC hour; no summary/trade December keys |
| ARK | Aster | futures | 2026-12-14, 2026-12-15 | No public downloadable archive found in developer docs. |
| ARK | Binance | futures | 2026-12-14, 2026-12-15 | individual trades 2026-12-14: 1 file(s); individual trades 2026-12-15: 1 file(s); no L2/depth archive found |
| ARK | BingX | futures | 2026-12-14, 2026-12-15 | No downloadable historical L2/depth/trade archive found. |
| ARK | Bitget | futures | 2026-12-14, 2026-12-15 | Download center requires login; skipped. |
| ARK | Bitunix | futures | 2026-12-14, 2026-12-15 | No public downloadable archive found. |
| ARK | Bybit | futures | 2026-12-14, 2026-12-15 | Historical download is advertised, but no direct anonymous file path verified; skipped. |
| ARK | Crypto.com | futures | 2026-12-14, 2026-12-15 | No public downloadable historical archive found. |
| ARK | Gate | futures | 2026-12-14, 2026-12-15 | futures archive keys tested returned 404 |
| ARK | Hotcoin | futures | 2026-12-14, 2026-12-15 | No public downloadable archive found. |
| ARK | Hyperliquid | futures | 2026-12-14, 2026-12-15 | No public historical L2 archive found. |
| ARK | KuCoin | futures | 2026-12-14, 2026-12-15 | 50-level depth snapshot 2026-12-14: 1 file(s); 50-level depth snapshot 2026-12-15: 1 file(s); individual trades 2026-12-14: 1 file(s); individual trades 2026-12-15: 1 file(s); no raw incremental L2 archive found |
| ARK | LBank | futures | 2026-12-14, 2026-12-15 | No public downloadable archive found. |
| ARK | MEXC | futures | 2026-12-14, 2026-12-15 | Historical spot data advertised, but no direct public file path verified; no futures archive verified. |
| ARK | WhiteBIT | futures | 2026-12-14, 2026-12-15 | 10-minute snapshot/trade pages advertised; no direct download file path verified. |
| ARK | Binance | spot | 2026-12-14, 2026-12-15 | individual trades 2026-12-14: 1 file(s); individual trades 2026-12-15: 1 file(s); no L2/depth archive found |
| ARK | Crypto.com | spot | 2026-12-14, 2026-12-15 | No public downloadable historical archive found. |
| ARK | Gate | spot | 2026-12-14, 2026-12-15 | hourly full-L2 orderbook 2026-12-14: 24 file(s); hourly full-L2 orderbook 2026-12-15: 24 file(s); spot hourly orderbooks checked per UTC hour; no summary/trade December keys |
| ARK | Upbit | spot | 2026-12-14, 2026-12-15 | Historical trades advertised; no direct file path verified and no orderbook archive listed. |
| POWER | Aster | futures | 2026-12-14, 2026-12-15 | No public downloadable archive found in developer docs. |
| POWER | Binance | futures | 2026-12-14, 2026-12-15 | individual trades 2026-12-14: 1 file(s); individual trades 2026-12-15: 1 file(s); no L2/depth archive found |
| POWER | BingX | futures | 2026-12-14, 2026-12-15 | No downloadable historical L2/depth/trade archive found. |
| POWER | Bitget | futures | 2026-12-14, 2026-12-15 | Download center requires login; skipped. |
| POWER | Bitunix | futures | 2026-12-14, 2026-12-15 | No public downloadable archive found. |
| POWER | Bybit | futures | 2026-12-14, 2026-12-15 | Historical download is advertised, but no direct anonymous file path verified; skipped. |
| POWER | Gate | futures | 2026-12-14, 2026-12-15 | futures archive keys tested returned 404 |
| POWER | Hotcoin | futures | 2026-12-14, 2026-12-15 | No public downloadable archive found. |
| POWER | KuCoin | futures | 2026-12-14, 2026-12-15 | 50-level depth snapshot 2026-12-14: 1 file(s); 50-level depth snapshot 2026-12-15: 1 file(s); individual trades 2026-12-14: 1 file(s); individual trades 2026-12-15: 1 file(s); no raw incremental L2 archive found |
| POWER | LBank | futures | 2026-12-14, 2026-12-15 | No public downloadable archive found. |
| POWER | MEXC | futures | 2026-12-14, 2026-12-15 | Historical spot data advertised, but no direct public file path verified; no futures archive verified. |
| POWER | Binance Alpha | spot | 2026-12-14, 2026-12-15 | No bulk archive; API endpoints only. |
| POWER | Binance Alpha | spot | 2026-12-14, 2026-12-15 | No bulk archive; API endpoints only. |
| POWER | Bitget | spot | 2026-12-14, 2026-12-15 | Download center requires login; skipped. |
| POWER | Gate | spot | 2026-12-14, 2026-12-15 | hourly full-L2 orderbook 2026-12-14: 24 file(s); hourly full-L2 orderbook 2026-12-15: 24 file(s); spot hourly orderbooks checked per UTC hour; no summary/trade December keys |
| BASED | Aster | futures | 2026-12-14, 2026-12-15 | No public downloadable archive found in developer docs. |
| BASED | Binance | futures | 2026-12-14, 2026-12-15 | individual trades 2026-12-14: 1 file(s); individual trades 2026-12-15: 1 file(s); no L2/depth archive found |
| BASED | BingX | futures | 2026-12-14, 2026-12-15 | No downloadable historical L2/depth/trade archive found. |
| BASED | Bitget | futures | 2026-12-14, 2026-12-15 | Download center requires login; skipped. |
| BASED | Bitunix | futures | 2026-12-14, 2026-12-15 | No public downloadable archive found. |
| BASED | Bybit | futures | 2026-12-14, 2026-12-15 | Historical download is advertised, but no direct anonymous file path verified; skipped. |
| BASED | Crypto.com | futures | 2026-12-14, 2026-12-15 | No public downloadable historical archive found. |
| BASED | Extended | futures | 2026-12-14, 2026-12-15 | No public downloadable archive found. |
| BASED | Gate | futures | 2026-12-14, 2026-12-15 | futures archive keys tested returned 404 |
| BASED | Hotcoin | futures | 2026-12-14, 2026-12-15 | No public downloadable archive found. |
| BASED | KuCoin | futures | 2026-12-14, 2026-12-15 | 50-level depth snapshot 2026-12-14: 1 file(s); 50-level depth snapshot 2026-12-15: 1 file(s); individual trades 2026-12-14: 1 file(s); individual trades 2026-12-15: 1 file(s); no raw incremental L2 archive found |
| BASED | LBank | futures | 2026-12-14, 2026-12-15 | No public downloadable archive found. |
| BASED | MEXC | futures | 2026-12-14, 2026-12-15 | Historical spot data advertised, but no direct public file path verified; no futures archive verified. |
| BASED | OKX | futures | 2026-12-14, 2026-12-15 | Historical L2/trade archives advertised, but no direct anonymous file path verified; skipped. |
| BASED | WhiteBIT | futures | 2026-12-14, 2026-12-15 | 10-minute snapshot/trade pages advertised; no direct download file path verified. |
| BASED | Binance Alpha | spot | 2026-12-14, 2026-12-15 | No bulk archive; API endpoints only. |
| BASED | Binance Alpha | spot | 2026-12-14, 2026-12-15 | No bulk archive; API endpoints only. |
| BASED | Bybit | spot | 2026-12-14, 2026-12-15 | Historical download is advertised, but no direct anonymous file path verified; skipped. |
| BASED | Crypto.com | spot | 2026-12-14, 2026-12-15 | No public downloadable historical archive found. |
| BASED | Kraken | spot | 2026-12-14, 2026-12-15 | Trade archive cutoff 2026-09-30; requested dates are not covered; no historical book files. |
| BASED | OKX | spot | 2026-12-14, 2026-12-15 | Historical L2/trade archives advertised, but no direct anonymous file path verified; skipped. |
| CLO | Aster | futures | 2026-12-15, 2026-12-16 | No public downloadable archive found in developer docs. |
| CLO | Binance | futures | 2026-12-15, 2026-12-16 | individual trades 2026-12-15: 1 file(s); individual trades 2026-12-16: 1 file(s); no L2/depth archive found |
| CLO | BingX | futures | 2026-12-15, 2026-12-16 | No downloadable historical L2/depth/trade archive found. |
| CLO | Bitunix | futures | 2026-12-15, 2026-12-16 | No public downloadable archive found. |
| CLO | Bybit | futures | 2026-12-15, 2026-12-16 | Historical download is advertised, but no direct anonymous file path verified; skipped. |
| CLO | Gate | futures | 2026-12-15, 2026-12-16 | futures archive keys tested returned 404 |
| CLO | Hotcoin | futures | 2026-12-15, 2026-12-16 | No public downloadable archive found. |
| CLO | KuCoin | futures | 2026-12-15, 2026-12-16 | 50-level depth snapshot 2026-12-15: 1 file(s); 50-level depth snapshot 2026-12-16: 1 file(s); individual trades 2026-12-15: 1 file(s); individual trades 2026-12-16: 1 file(s); no raw incremental L2 archive found |
| CLO | MEXC | futures | 2026-12-15, 2026-12-16 | Historical spot data advertised, but no direct public file path verified; no futures archive verified. |
| CLO | Binance Alpha | spot | 2026-12-15, 2026-12-16 | No bulk archive; API endpoints only. |
| CLO | Binance Alpha | spot | 2026-12-15, 2026-12-16 | No bulk archive; API endpoints only. |
| SENT | Aster | futures | 2026-12-15, 2026-12-16 | No public downloadable archive found in developer docs. |
| SENT | Binance | futures | 2026-12-15, 2026-12-16 | individual trades 2026-12-15: 1 file(s); individual trades 2026-12-16: 1 file(s); no L2/depth archive found |
| SENT | BingX | futures | 2026-12-15, 2026-12-16 | No downloadable historical L2/depth/trade archive found. |
| SENT | Bitget | futures | 2026-12-15, 2026-12-16 | Download center requires login; skipped. |
| SENT | Bitunix | futures | 2026-12-15, 2026-12-16 | No public downloadable archive found. |
| SENT | Bybit | futures | 2026-12-15, 2026-12-16 | Historical download is advertised, but no direct anonymous file path verified; skipped. |
| SENT | Crypto.com | futures | 2026-12-15, 2026-12-16 | No public downloadable historical archive found. |
| SENT | Gate | futures | 2026-12-15, 2026-12-16 | futures archive keys tested returned 404 |
| SENT | Hotcoin | futures | 2026-12-15, 2026-12-16 | No public downloadable archive found. |
| SENT | KuCoin | futures | 2026-12-15, 2026-12-16 | 50-level depth snapshot 2026-12-15: 1 file(s); 50-level depth snapshot 2026-12-16: 1 file(s); individual trades 2026-12-15: 1 file(s); individual trades 2026-12-16: 1 file(s); no raw incremental L2 archive found |
| SENT | LBank | futures | 2026-12-15, 2026-12-16 | No public downloadable archive found. |
| SENT | MEXC | futures | 2026-12-15, 2026-12-16 | Historical spot data advertised, but no direct public file path verified; no futures archive verified. |
| SENT | OKX | futures | 2026-12-15, 2026-12-16 | Historical L2/trade archives advertised, but no direct anonymous file path verified; skipped. |
| SENT | WhiteBIT | futures | 2026-12-15, 2026-12-16 | 10-minute snapshot/trade pages advertised; no direct download file path verified. |
| SENT | Binance | spot | 2026-12-15, 2026-12-16 | individual trades 2026-12-15: 1 file(s); individual trades 2026-12-16: 1 file(s); no L2/depth archive found |
| SENT | Bitget | spot | 2026-12-15, 2026-12-16 | Download center requires login; skipped. |
| SENT | Bybit | spot | 2026-12-15, 2026-12-16 | Historical download is advertised, but no direct anonymous file path verified; skipped. |
| SENT | Coinbase | spot | 2026-12-15, 2026-12-16 | No public downloadable archive found. |
| SENT | Crypto.com | spot | 2026-12-15, 2026-12-16 | No public downloadable historical archive found. |
| SENT | Gate | spot | 2026-12-15, 2026-12-16 | hourly full-L2 orderbook 2026-12-15: 24 file(s); hourly full-L2 orderbook 2026-12-16: 24 file(s); spot hourly orderbooks checked per UTC hour; no summary/trade December keys |
| SENT | Kraken | spot | 2026-12-15, 2026-12-16 | Trade archive cutoff 2026-09-30; requested dates are not covered; no historical book files. |
| SENT | OKX | spot | 2026-12-15, 2026-12-16 | Historical L2/trade archives advertised, but no direct anonymous file path verified; skipped. |
| SENT | Upbit | spot | 2026-12-15, 2026-12-16 | Historical trades advertised; no direct file path verified and no orderbook archive listed. |
| SENT | Upbit | spot | 2026-12-15, 2026-12-16 | Historical trades advertised; no direct file path verified and no orderbook archive listed. |
| AGENC | BingX | futures | 2026-12-15, 2026-12-16 | No downloadable historical L2/depth/trade archive found. |
| AGENC | MEXC | futures | 2026-12-15, 2026-12-16 | Historical spot data advertised, but no direct public file path verified; no futures archive verified. |
| B2 | Aster | futures | 2026-12-15, 2026-12-16 | No public downloadable archive found in developer docs. |
| B2 | Binance | futures | 2026-12-15, 2026-12-16 | individual trades 2026-12-15: 1 file(s); individual trades 2026-12-16: 1 file(s); no L2/depth archive found |
| B2 | BingX | futures | 2026-12-15, 2026-12-16 | No downloadable historical L2/depth/trade archive found. |
| B2 | Bitget | futures | 2026-12-15, 2026-12-16 | Download center requires login; skipped. |
| B2 | Bitunix | futures | 2026-12-15, 2026-12-16 | No public downloadable archive found. |
| B2 | Bybit | futures | 2026-12-15, 2026-12-16 | Historical download is advertised, but no direct anonymous file path verified; skipped. |
| B2 | Gate | futures | 2026-12-15, 2026-12-16 | futures archive keys tested returned 404 |
| B2 | Hotcoin | futures | 2026-12-15, 2026-12-16 | No public downloadable archive found. |
| B2 | KuCoin | futures | 2026-12-15, 2026-12-16 | 50-level depth snapshot 2026-12-15: 1 file(s); 50-level depth snapshot 2026-12-16: 1 file(s); individual trades 2026-12-15: 1 file(s); individual trades 2026-12-16: 1 file(s); no raw incremental L2 archive found |
| B2 | LBank | futures | 2026-12-15, 2026-12-16 | No public downloadable archive found. |
| B2 | MEXC | futures | 2026-12-15, 2026-12-16 | Historical spot data advertised, but no direct public file path verified; no futures archive verified. |
| B2 | Binance Alpha | spot | 2026-12-15, 2026-12-16 | No bulk archive; API endpoints only. |
| B2 | Binance Alpha | spot | 2026-12-15, 2026-12-16 | No bulk archive; API endpoints only. |
| B2 | Bitget | spot | 2026-12-15, 2026-12-16 | Download center requires login; skipped. |
| B2 | Gate | spot | 2026-12-15, 2026-12-16 | hourly full-L2 orderbook 2026-12-15: 24 file(s); hourly full-L2 orderbook 2026-12-16: 24 file(s); spot hourly orderbooks checked per UTC hour; no summary/trade December keys |
| B2 | Kraken | spot | 2026-12-15, 2026-12-16 | Trade archive cutoff 2026-09-30; requested dates are not covered; no historical book files. |
| AEON | Aster | futures | 2026-12-15, 2026-12-16, 2026-12-17 | No public downloadable archive found in developer docs. |
| AEON | Bitget | futures | 2026-12-15, 2026-12-16, 2026-12-17 | Download center requires login; skipped. |
| AEON | Bitunix | futures | 2026-12-15, 2026-12-16, 2026-12-17 | No public downloadable archive found. |
| AEON | Bybit | futures | 2026-12-15, 2026-12-16, 2026-12-17 | Historical download is advertised, but no direct anonymous file path verified; skipped. |
| AEON | Gate | futures | 2026-12-15, 2026-12-16, 2026-12-17 | futures archive keys tested returned 404 |
| AEON | Hotcoin | futures | 2026-12-15, 2026-12-16, 2026-12-17 | No public downloadable archive found. |
| AEON | KuCoin | futures | 2026-12-15, 2026-12-16, 2026-12-17 | 50-level depth snapshot 2026-12-15: 1 file(s); 50-level depth snapshot 2026-12-16: 1 file(s); 50-level depth snapshot 2026-12-17: 1 file(s); individual trades 2026-12-15: 1 file(s); individual trades 2026-12-16: 1 file(s); individual trades 2026-12-17: 1 file(s); no raw incremental L2 archive found |
| AEON | LBank | futures | 2026-12-15, 2026-12-16, 2026-12-17 | No public downloadable archive found. |
| AEON | OKX | futures | 2026-12-15, 2026-12-16, 2026-12-17 | Historical L2/trade archives advertised, but no direct anonymous file path verified; skipped. |
| AEON | Binance Alpha | spot | 2026-12-15, 2026-12-16, 2026-12-17 | No bulk archive; API endpoints only. |
| AEON | Binance Alpha | spot | 2026-12-15, 2026-12-16, 2026-12-17 | No bulk archive; API endpoints only. |
| AEON | Bitget | spot | 2026-12-15, 2026-12-16, 2026-12-17 | Download center requires login; skipped. |
| AEON | Gate | spot | 2026-12-15, 2026-12-16, 2026-12-17 | hourly full-L2 orderbook 2026-12-15: 24 file(s); hourly full-L2 orderbook 2026-12-16: 24 file(s); hourly full-L2 orderbook 2026-12-17: 24 file(s); spot hourly orderbooks checked per UTC hour; no summary/trade December keys |
| AEON | OKX | spot | 2026-12-15, 2026-12-16, 2026-12-17 | Historical L2/trade archives advertised, but no direct anonymous file path verified; skipped. |
| AEON | Upbit | spot | 2026-12-15, 2026-12-16, 2026-12-17 | Historical trades advertised; no direct file path verified and no orderbook archive listed. |
| NOT | Aster | futures | 2026-12-16, 2026-12-17 | No public downloadable archive found in developer docs. |
| NOT | Binance | futures | 2026-12-16, 2026-12-17 | individual trades 2026-12-16: 1 file(s); no L2/depth archive found |
| NOT | BingX | futures | 2026-12-16, 2026-12-17 | No downloadable historical L2/depth/trade archive found. |
| NOT | BingX | futures | 2026-12-16, 2026-12-17 | No downloadable historical L2/depth/trade archive found. |
| NOT | Bitget | futures | 2026-12-16, 2026-12-17 | Download center requires login; skipped. |
| NOT | Bitunix | futures | 2026-12-16, 2026-12-17 | No public downloadable archive found. |
| NOT | Bybit | futures | 2026-12-16, 2026-12-17 | Historical download is advertised, but no direct anonymous file path verified; skipped. |
| NOT | Bybit | futures | 2026-12-16, 2026-12-17 | Historical download is advertised, but no direct anonymous file path verified; skipped. |
| NOT | Crypto.com | futures | 2026-12-16, 2026-12-17 | No public downloadable historical archive found. |
| NOT | Gate | futures | 2026-12-16, 2026-12-17 | futures archive keys tested returned 404 |
| NOT | Hotcoin | futures | 2026-12-16, 2026-12-17 | No public downloadable archive found. |
| NOT | Hyperliquid | futures | 2026-12-16, 2026-12-17 | No public historical L2 archive found. |
| NOT | Kraken | futures | 2026-12-16, 2026-12-17 | Trade archive cutoff 2026-09-30; requested dates are not covered; no historical book files. |
| NOT | KuCoin | futures | 2026-12-16, 2026-12-17 | 50-level depth snapshot 2026-12-16: 1 file(s); 50-level depth snapshot 2026-12-17: 1 file(s); individual trades 2026-12-16: 1 file(s); individual trades 2026-12-17: 1 file(s); no raw incremental L2 archive found |
| NOT | LBank | futures | 2026-12-16, 2026-12-17 | No public downloadable archive found. |
| NOT | MEXC | futures | 2026-12-16, 2026-12-17 | Historical spot data advertised, but no direct public file path verified; no futures archive verified. |
| NOT | OKX | futures | 2026-12-16, 2026-12-17 | Historical L2/trade archives advertised, but no direct anonymous file path verified; skipped. |
| NOT | WhiteBIT | futures | 2026-12-16, 2026-12-17 | 10-minute snapshot/trade pages advertised; no direct download file path verified. |
| NOT | Binance | spot | 2026-12-16, 2026-12-17 | individual trades 2026-12-16: 1 file(s); individual trades 2026-12-17: 1 file(s); no L2/depth archive found |
| NOT | Bitget | spot | 2026-12-16, 2026-12-17 | Download center requires login; skipped. |
| NOT | Bybit | spot | 2026-12-16, 2026-12-17 | Historical download is advertised, but no direct anonymous file path verified; skipped. |
| NOT | Crypto.com | spot | 2026-12-16, 2026-12-17 | No public downloadable historical archive found. |
| NOT | Crypto.com | spot | 2026-12-16, 2026-12-17 | No public downloadable historical archive found. |
| NOT | Gate | spot | 2026-12-16, 2026-12-17 | hourly full-L2 orderbook 2026-12-16: 24 file(s); hourly full-L2 orderbook 2026-12-17: 24 file(s); spot hourly orderbooks checked per UTC hour; no summary/trade December keys |
| NOT | Kraken | spot | 2026-12-16, 2026-12-17 | Trade archive cutoff 2026-09-30; requested dates are not covered; no historical book files. |
| NOT | OKX | spot | 2026-12-16, 2026-12-17 | Historical L2/trade archives advertised, but no direct anonymous file path verified; skipped. |
| NOT | Upbit | spot | 2026-12-16, 2026-12-17 | Historical trades advertised; no direct file path verified and no orderbook archive listed. |
| NOT | Upbit | spot | 2026-12-16, 2026-12-17 | Historical trades advertised; no direct file path verified and no orderbook archive listed. |
| AT | Aster | futures | 2026-12-10, 2026-12-11 | No public downloadable archive found in developer docs. |
| AT | Binance | futures | 2026-12-10, 2026-12-11 | individual trades 2026-12-10: 1 file(s); individual trades 2026-12-11: 1 file(s); no L2/depth archive found |
| AT | BingX | futures | 2026-12-10, 2026-12-11 | No downloadable historical L2/depth/trade archive found. |
| AT | Bitget | futures | 2026-12-10, 2026-12-11 | Download center requires login; skipped. |
| AT | Bitunix | futures | 2026-12-10, 2026-12-11 | No public downloadable archive found. |
| AT | Bybit | futures | 2026-12-10, 2026-12-11 | Historical download is advertised, but no direct anonymous file path verified; skipped. |
| AT | Gate | futures | 2026-12-10, 2026-12-11 | futures archive keys tested returned 404 |
| AT | KuCoin | futures | 2026-12-10, 2026-12-11 | 50-level depth snapshot 2026-12-10: 1 file(s); 50-level depth snapshot 2026-12-11: 1 file(s); individual trades 2026-12-10: 1 file(s); individual trades 2026-12-11: 1 file(s); no raw incremental L2 archive found |
| AT | MEXC | futures | 2026-12-10, 2026-12-11 | Historical spot data advertised, but no direct public file path verified; no futures archive verified. |
| AT | OKX | futures | 2026-12-10, 2026-12-11 | Historical L2/trade archives advertised, but no direct anonymous file path verified; skipped. |
| AT | Binance | spot | 2026-12-10, 2026-12-11 | individual trades 2026-12-10: 1 file(s); individual trades 2026-12-11: 1 file(s); no L2/depth archive found |
| AT | Gate | spot | 2026-12-10, 2026-12-11 | hourly full-L2 orderbook 2026-12-10: 24 file(s); hourly full-L2 orderbook 2026-12-11: 24 file(s); spot hourly orderbooks checked per UTC hour; no summary/trade December keys |
| PHAROS | Binance | futures | 2026-12-10, 2026-12-11 | individual trades 2026-12-10: 1 file(s); individual trades 2026-12-11: 1 file(s); no L2/depth archive found |
| PHAROS | BingX | futures | 2026-12-10, 2026-12-11 | No downloadable historical L2/depth/trade archive found. |
| PHAROS | Bitunix | futures | 2026-12-10, 2026-12-11 | No public downloadable archive found. |
| PHAROS | Bybit | futures | 2026-12-10, 2026-12-11 | Historical download is advertised, but no direct anonymous file path verified; skipped. |
| PHAROS | MEXC | futures | 2026-12-10, 2026-12-11 | Historical spot data advertised, but no direct public file path verified; no futures archive verified. |
| PHAROS | WhiteBIT | futures | 2026-12-10, 2026-12-11 | 10-minute snapshot/trade pages advertised; no direct download file path verified. |
| PHAROS | Binance Alpha | spot | 2026-12-10, 2026-12-11 | No bulk archive; API endpoints only. |
| SKYAI | Aster | futures | 2026-12-18, 2026-12-19 | No public historical L2/depth/trade archive found in developer docs. |
| SKYAI | Binance | futures | 2026-12-18, 2026-12-19 | daily futures trades downloaded where available; Binance Public Data had no historical L2/depth archive |
| SKYAI | BingX | futures | 2026-12-18, 2026-12-19 | No downloadable historical L2/depth/trade archive found. |
| SKYAI | Bitget | futures | 2026-12-18, 2026-12-19 | Historical downloads require account login; not anonymously accessible. |
| SKYAI | Bitunix | futures | 2026-12-18, 2026-12-19 | No public downloadable historical archive found. |
| SKYAI | Gate | futures | 2026-12-18, 2026-12-19 | no verified public downloadable futures orderbook archive |
| SKYAI | HTX | futures | 2026-12-18, 2026-12-19 | No direct public historical archive verified. |
| SKYAI | Hotcoin | futures | 2026-12-18, 2026-12-19 | No public downloadable historical archive found. |
| SKYAI | KuCoin | futures | 2026-12-18, 2026-12-19 | 50-level depth snapshot 2026-12-18: 1 file(s); individual trades 2026-12-18: 1 file(s); only 50-level depth snapshots, no raw incremental L2 |
| SKYAI | LBank | futures | 2026-12-18, 2026-12-19 | No public downloadable historical archive found. |
| SKYAI | MEXC | futures | 2026-12-18, 2026-12-19 | No public historical futures archive or direct file verified. |
| SKYAI | Binance Alpha | spot | 2026-12-18, 2026-12-19 | No bulk archive; only recent/current API data. |
| SKYAI | Bitget | spot | 2026-12-18, 2026-12-19 | Historical downloads require account login; not anonymously accessible. |
| SKYAI | Gate | spot | 2026-12-18, 2026-12-19 | 2026-12-18: 12 file(s); 2026-12-19: 5 file(s); 2026-12-19 missing hours 05; depth summary keys returned unavailable; monthly trade archive unavailable |
<!-- VENUE_ROWS -->
