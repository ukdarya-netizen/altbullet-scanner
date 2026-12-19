# Public exchange market-data archives — orderbook-l2-1217

- Branch: https://github.com/ukdarya-netizen/altbullet-scanner/tree/orderbook-l2-1217/reports/orderbook-l2-1217
- Timezone: UTC. For each requested date, the target date and the preceding calendar date are included.
- Source of exchange/pair scope: saved CoinGlass `supported-exchange-pairs` responses at `reports/leaders-1m-1217/supported_exchange_pairs_raw.jsonl.gz` on branch `leaders-1m-1217`; no new supported-pairs query was made.
- Requested source snapshot timestamp: `2026-12-17T13:52:00Z`.
- Collection scope: 20 coins, 23 event dates, 8 distinct UTC calendar dates (`2026-12-10` through `2026-12-17`); futures and spot are kept separate.
- Raw archives are kept in the provider's original compressed format. No secrets or credentials are used. Files are tracked with Git LFS.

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
<!-- FILE_ROWS -->

## Per-coin venue coverage

The table records every matching venue/market combination from the saved supported-pairs responses. Dates are the requested event dates plus the preceding UTC date.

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
<!-- VENUE_ROWS -->
