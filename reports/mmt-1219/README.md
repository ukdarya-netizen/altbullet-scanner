# MMT — 1m CoinGlass и публичные архивы

- Ветка: https://github.com/ukdarya-netizen/altbullet-scanner/tree/mmt-1219/reports/mmt-1219
- CoinGlass, UTC: `2026-12-17T16:00:00Z` – `2026-12-19T12:52:54.668000Z`; interval `1m`.
- Источник биржевых пар: сохранённый ответ `supported-exchange-pairs` из `leaders-1m-1217`, `reports/leaders-1m-1217/supported_exchange_pairs_raw.jsonl.gz`, SHA-256 `89aebe64bcc2` (12 знаков).
- В источнике: 12 фьючерсных пар и 7 спотовых инструментов на 6 биржах.
- Архивы Binance, Bybit, KuCoin и Gate сохранены в исходных ZIP/GZIP-форматах; большие файлы помечены Git LFS.

## CoinGlass: реальные ответы
- Уникальных запросов: 570; записей JSONL со всеми попытками: 611; повторных запросов: 41.
- Итог по последней попытке каждого URL: 484 ответов с данными, 80 пустых, 6 ошибок.
- Строк в непустых `data`-массивах последних ответов: 406,385; первый/последний timestamp в данных: `2026-12-17T16:00:00Z` – `2026-12-19T12:52:00Z`. Минуты разных бирж, рынков и агрегатов остаются отдельными исходными записями.
- В успешных ответах `api-key-max-limit=300`; первичный сбор шёл с частотой 40 запросов/мин. 41 ответ вернул тело `code=429` при HTTP 200; после паузы 60 секунд повторено с частотой 20/мин: 33 повтора содержали данные, 8 были пустыми, итоговых 429 нет.
- `CG-API-KEY` передавался только в заголовке запроса, не сохранялся в JSONL; перед записью тело ответа проверялось на замену значения ключа на `[REDACTED]`.

| Рынок | Область | Набор | Range | State | Пар/инструментов | Запросов | С данными | Пустых | Ошибок | Строк data |
|---|---|---|---:|---:|---:|---:|---:|---:|---|---:|
| futures | per-exchange | `large_limit_order_history` | — | 2 | 12 | 36 | 8 | 28 | 0 | 91 |
| futures | per-exchange | `large_limit_order_history` | — | 3 | 12 | 36 | 26 | 10 | 0 | 16,347 |
| futures | per-exchange | `liquidation_usd` | — | — | 12 | 36 | 36 | 0 | 0 | 32,316 |
| futures | per-exchange | `open_interest_ohlc_usd` | — | — | 12 | 36 | 36 | 0 | 0 | 32,316 |
| futures | per-exchange | `orderbook_ask_bids` | 1 | — | 12 | 36 | 36 | 0 | 0 | 32,316 |
| futures | per-exchange | `orderbook_ask_bids` | 10 | — | 12 | 36 | 36 | 0 | 0 | 32,316 |
| futures | per-exchange | `orderbook_ask_bids` | 2 | — | 12 | 36 | 36 | 0 | 0 | 32,316 |
| futures | per-exchange | `orderbook_ask_bids` | 5 | — | 12 | 36 | 36 | 0 | 0 | 32,316 |
| futures | per-exchange | `price_ohlc` | — | — | 12 | 36 | 36 | 0 | 0 | 32,315 |
| futures | per-exchange | `taker_buy_sell_usd` | — | — | 12 | 36 | 36 | 0 | 0 | 32,316 |
| futures | aggregate | `liquidation_aggregated_usd` | — | — | 1 | 3 | 3 | 0 | 0 | 2,693 |
| futures | aggregate | `open_interest_aggregated_usd` | — | — | 1 | 3 | 3 | 0 | 0 | 2,693 |
| futures | aggregate | `orderbook_aggregated_ask_bids` | 1 | — | 1 | 3 | 3 | 0 | 0 | 2,693 |
| futures | aggregate | `orderbook_aggregated_ask_bids` | 10 | — | 1 | 3 | 3 | 0 | 0 | 2,693 |
| futures | aggregate | `orderbook_aggregated_ask_bids` | 2 | — | 1 | 3 | 3 | 0 | 0 | 2,693 |
| futures | aggregate | `orderbook_aggregated_ask_bids` | 5 | — | 1 | 3 | 3 | 0 | 0 | 2,693 |
| futures | aggregate | `price_ohlc_aggregated_probe` | — | — | 1 | 3 | 0 | 0 | error 400: 3 | 0 |
| futures | aggregate | `taker_buy_sell_aggregated_usd` | — | — | 1 | 3 | 3 | 0 | 0 | 2,693 |
| spot | per-exchange | `large_limit_order_history` | — | 2 | 7 | 21 | 6 | 15 | 0 | 1,477 |
| spot | per-exchange | `large_limit_order_history` | — | 3 | 7 | 21 | 12 | 9 | 0 | 2,101 |
| spot | per-exchange | `orderbook_ask_bids` | 1 | — | 7 | 21 | 18 | 3 | 0 | 16,158 |
| spot | per-exchange | `orderbook_ask_bids` | 10 | — | 7 | 21 | 18 | 3 | 0 | 16,158 |
| spot | per-exchange | `orderbook_ask_bids` | 2 | — | 7 | 21 | 18 | 3 | 0 | 16,158 |
| spot | per-exchange | `orderbook_ask_bids` | 5 | — | 7 | 21 | 18 | 3 | 0 | 16,158 |
| spot | per-exchange | `price_ohlc` | — | — | 7 | 21 | 18 | 3 | 0 | 16,158 |
| spot | per-exchange | `taker_buy_sell_usd` | — | — | 7 | 21 | 18 | 3 | 0 | 14,736 |
| spot | aggregate | `orderbook_aggregated_ask_bids` | 1 | — | 1 | 3 | 3 | 0 | 0 | 2,693 |
| spot | aggregate | `orderbook_aggregated_ask_bids` | 10 | — | 1 | 3 | 3 | 0 | 0 | 2,693 |
| spot | aggregate | `orderbook_aggregated_ask_bids` | 2 | — | 1 | 3 | 3 | 0 | 0 | 2,693 |
| spot | aggregate | `orderbook_aggregated_ask_bids` | 5 | — | 1 | 3 | 3 | 0 | 0 | 2,693 |
| spot | aggregate | `price_ohlc_aggregated_probe` | — | — | 1 | 3 | 0 | 0 | error 400: 3 | 0 |
| spot | aggregate | `taker_buy_sell_aggregated_usd` | — | — | 1 | 3 | 3 | 0 | 0 | 2,693 |

#### Ошибки CoinGlass
- Запросы `/api/futures/price/history` и `/api/spot/price/history` с `exchange=All` вернули `HTTP 200`, CoinGlass `code=400`: “The requested pair does not exist on the exchange.” Агрегированный OHLC не синтезировался; OHLC по сохранённым биржам есть в JSONL.
- Spot open interest и ликвидации не имеют соответствующих спотовых серий; OI и ликвидации собирались для futures.
| URL | HTTP | CoinGlass code |
|---|---:|---:|
| `https://open-api-v4.coinglass.com/api/futures/price/history?symbol=MMT&exchange=All&interval=1m&limit=1000&start_time=1797523200000&end_time=1797583200000` | 200 | `400` |
| `https://open-api-v4.coinglass.com/api/futures/price/history?symbol=MMT&exchange=All&interval=1m&limit=1000&start_time=1797583200000&end_time=1797643200000` | 200 | `400` |
| `https://open-api-v4.coinglass.com/api/futures/price/history?symbol=MMT&exchange=All&interval=1m&limit=1000&start_time=1797643200000&end_time=1797684774668` | 200 | `400` |
| `https://open-api-v4.coinglass.com/api/spot/price/history?symbol=MMT&exchange=All&interval=1m&limit=1000&start_time=1797523200000&end_time=1797583200000` | 200 | `400` |
| `https://open-api-v4.coinglass.com/api/spot/price/history?symbol=MMT&exchange=All&interval=1m&limit=1000&start_time=1797583200000&end_time=1797643200000` | 200 | `400` |
| `https://open-api-v4.coinglass.com/api/spot/price/history?symbol=MMT&exchange=All&interval=1m&limit=1000&start_time=1797643200000&end_time=1797684774668` | 200 | `400` |
- Large-limit history сохранён по отдельным биржам для состояний 2/3, как в reference-сборе; агрегированные данные по крупным заявкам отдельно не синтезировались.

## CoinGecko: circulating market cap
- CoinGecko id: `momentum-3` (Momentum, symbol `mmt`). Сравнение с Binance Spot `MMTUSDT`: open 1m-свечи ровно в `00:00:00Z` на дату. Порог допуска: 3%.
| Дата UTC | Market cap USD | CoinGecko price USD | Binance Spot price USD | Binance time UTC | Расхождение |
|---|---:|---:|---:|---|---:|
| 2026-12-18 | 27,615,834.54 | 0.135308445413 | 0.13530000 | 2026-12-18T00:00:00Z | 0.006242% |
| 2026-12-19 | 31,055,693.32 | 0.152162614473 | 0.15240000 | 2026-12-19T00:00:00Z | 0.155765% |
Обе цены проходят порог ≤3%; market cap включён.

## Публичные архивы
- Задано 100 URL: 98 вернули HTTP 200 и сохранены; 2 вернули HTTP 404. Другими тикерами не подменялось.
- Размер 98 архивов: 198,798,983 байт. Проверены SHA-256 и целостность ZIP/GZIP всех 98 файлов.
- Binance USDT-M: `aggTrades` и `bookDepth`, `MMTUSDT`, 2026-12-04…2026-12-18.
- Bybit linear: `trades`, `MMTUSDT`, 2026-12-04…2026-12-18; `ob200`, 2026-12-16…2026-12-18.
- KuCoin futures: `MMTUSDTM` individual trades за 2026-12-17 и 2026-12-18; `orderbooklv50` за обе даты вернул 404.
- Gate spot: hourly orderbooks `MMT_USDT`, все 24 часа UTC за 2026-12-17 и 2026-12-18.

### Пропуски публичных архивов
| Биржа | Набор | Дата UTC | Точный URL | HTTP |
|---|---|---|---|---:|
| KuCoin | `orderbooklv50` | 2026-12-17 | `https://historical-data.kucoin.com/data/futures/daily/depth/MMTUSDTM/MMTUSDTM-orderbooklv50-2026-12-17.zip` | 404 |
| KuCoin | `orderbooklv50` | 2026-12-18 | `https://historical-data.kucoin.com/data/futures/daily/depth/MMTUSDTM/MMTUSDTM-orderbooklv50-2026-12-18.zip` | 404 |

### Файлы данных: размер и SHA-256
SHA-256 указан первыми 12 hex-символами. README исключён из таблицы, потому что файл не может содержать собственный стабильный хэш.
| Биржа / источник | Рынок | Набор | Инструмент | Дата/окно UTC | Путь | Размер, байт | SHA-256 (12) |
|---|---|---|---|---|---|---:|---|
| Binance | futures | `aggTrades` | `MMTUSDT` | 2026-12-04 | `reports/mmt-1219/archives/binance/futures/aggTrades/MMTUSDT/2026-12-04/MMTUSDT-aggTrades-2026-12-04.zip` | 1,898,745 | `5d540b12d17e` |
| Binance | futures | `aggTrades` | `MMTUSDT` | 2026-12-05 | `reports/mmt-1219/archives/binance/futures/aggTrades/MMTUSDT/2026-12-05/MMTUSDT-aggTrades-2026-12-05.zip` | 1,047,061 | `f7498750001f` |
| Binance | futures | `aggTrades` | `MMTUSDT` | 2026-12-06 | `reports/mmt-1219/archives/binance/futures/aggTrades/MMTUSDT/2026-12-06/MMTUSDT-aggTrades-2026-12-06.zip` | 579,006 | `3fc5d804c6b1` |
| Binance | futures | `aggTrades` | `MMTUSDT` | 2026-12-07 | `reports/mmt-1219/archives/binance/futures/aggTrades/MMTUSDT/2026-12-07/MMTUSDT-aggTrades-2026-12-07.zip` | 554,857 | `400b8b9743fa` |
| Binance | futures | `aggTrades` | `MMTUSDT` | 2026-12-08 | `reports/mmt-1219/archives/binance/futures/aggTrades/MMTUSDT/2026-12-08/MMTUSDT-aggTrades-2026-12-08.zip` | 582,167 | `07f0237f12dd` |
| Binance | futures | `aggTrades` | `MMTUSDT` | 2026-12-09 | `reports/mmt-1219/archives/binance/futures/aggTrades/MMTUSDT/2026-12-09/MMTUSDT-aggTrades-2026-12-09.zip` | 535,300 | `0850cb108876` |
| Binance | futures | `aggTrades` | `MMTUSDT` | 2026-12-10 | `reports/mmt-1219/archives/binance/futures/aggTrades/MMTUSDT/2026-12-10/MMTUSDT-aggTrades-2026-12-10.zip` | 512,810 | `5a5f3adffdc6` |
| Binance | futures | `aggTrades` | `MMTUSDT` | 2026-12-11 | `reports/mmt-1219/archives/binance/futures/aggTrades/MMTUSDT/2026-12-11/MMTUSDT-aggTrades-2026-12-11.zip` | 1,090,636 | `ea092cfcb09d` |
| Binance | futures | `aggTrades` | `MMTUSDT` | 2026-12-12 | `reports/mmt-1219/archives/binance/futures/aggTrades/MMTUSDT/2026-12-12/MMTUSDT-aggTrades-2026-12-12.zip` | 575,809 | `480c446d8eff` |
| Binance | futures | `aggTrades` | `MMTUSDT` | 2026-12-13 | `reports/mmt-1219/archives/binance/futures/aggTrades/MMTUSDT/2026-12-13/MMTUSDT-aggTrades-2026-12-13.zip` | 456,746 | `e5674dae1cd3` |
| Binance | futures | `aggTrades` | `MMTUSDT` | 2026-12-14 | `reports/mmt-1219/archives/binance/futures/aggTrades/MMTUSDT/2026-12-14/MMTUSDT-aggTrades-2026-12-14.zip` | 505,517 | `103169734a8f` |
| Binance | futures | `aggTrades` | `MMTUSDT` | 2026-12-15 | `reports/mmt-1219/archives/binance/futures/aggTrades/MMTUSDT/2026-12-15/MMTUSDT-aggTrades-2026-12-15.zip` | 538,811 | `e105e045a9ba` |
| Binance | futures | `aggTrades` | `MMTUSDT` | 2026-12-16 | `reports/mmt-1219/archives/binance/futures/aggTrades/MMTUSDT/2026-12-16/MMTUSDT-aggTrades-2026-12-16.zip` | 551,061 | `6116dc1f05e3` |
| Binance | futures | `aggTrades` | `MMTUSDT` | 2026-12-17 | `reports/mmt-1219/archives/binance/futures/aggTrades/MMTUSDT/2026-12-17/MMTUSDT-aggTrades-2026-12-17.zip` | 1,171,243 | `a749aef1bcda` |
| Binance | futures | `aggTrades` | `MMTUSDT` | 2026-12-18 | `reports/mmt-1219/archives/binance/futures/aggTrades/MMTUSDT/2026-12-18/MMTUSDT-aggTrades-2026-12-18.zip` | 5,014,329 | `2fa126872f34` |
| Binance | futures | `bookDepth` | `MMTUSDT` | 2026-12-04 | `reports/mmt-1219/archives/binance/futures/bookDepth/MMTUSDT/2026-12-04/MMTUSDT-bookDepth-2026-12-04.zip` | 497,712 | `1e55d46f7ebc` |
| Binance | futures | `bookDepth` | `MMTUSDT` | 2026-12-05 | `reports/mmt-1219/archives/binance/futures/bookDepth/MMTUSDT/2026-12-05/MMTUSDT-bookDepth-2026-12-05.zip` | 496,061 | `df19d52ebfb5` |
| Binance | futures | `bookDepth` | `MMTUSDT` | 2026-12-06 | `reports/mmt-1219/archives/binance/futures/bookDepth/MMTUSDT/2026-12-06/MMTUSDT-bookDepth-2026-12-06.zip` | 489,930 | `5f86bfd03438` |
| Binance | futures | `bookDepth` | `MMTUSDT` | 2026-12-07 | `reports/mmt-1219/archives/binance/futures/bookDepth/MMTUSDT/2026-12-07/MMTUSDT-bookDepth-2026-12-07.zip` | 492,802 | `4ac8e4102207` |
| Binance | futures | `bookDepth` | `MMTUSDT` | 2026-12-08 | `reports/mmt-1219/archives/binance/futures/bookDepth/MMTUSDT/2026-12-08/MMTUSDT-bookDepth-2026-12-08.zip` | 489,565 | `01fc40d1ea1a` |
| Binance | futures | `bookDepth` | `MMTUSDT` | 2026-12-09 | `reports/mmt-1219/archives/binance/futures/bookDepth/MMTUSDT/2026-12-09/MMTUSDT-bookDepth-2026-12-09.zip` | 490,874 | `c9721cdf82e5` |
| Binance | futures | `bookDepth` | `MMTUSDT` | 2026-12-10 | `reports/mmt-1219/archives/binance/futures/bookDepth/MMTUSDT/2026-12-10/MMTUSDT-bookDepth-2026-12-10.zip` | 488,606 | `7360e00d3263` |
| Binance | futures | `bookDepth` | `MMTUSDT` | 2026-12-11 | `reports/mmt-1219/archives/binance/futures/bookDepth/MMTUSDT/2026-12-11/MMTUSDT-bookDepth-2026-12-11.zip` | 492,329 | `3f1f6e28c91a` |
| Binance | futures | `bookDepth` | `MMTUSDT` | 2026-12-12 | `reports/mmt-1219/archives/binance/futures/bookDepth/MMTUSDT/2026-12-12/MMTUSDT-bookDepth-2026-12-12.zip` | 492,105 | `ef203249bdbe` |
| Binance | futures | `bookDepth` | `MMTUSDT` | 2026-12-13 | `reports/mmt-1219/archives/binance/futures/bookDepth/MMTUSDT/2026-12-13/MMTUSDT-bookDepth-2026-12-13.zip` | 486,428 | `73bbaccae7d7` |
| Binance | futures | `bookDepth` | `MMTUSDT` | 2026-12-14 | `reports/mmt-1219/archives/binance/futures/bookDepth/MMTUSDT/2026-12-14/MMTUSDT-bookDepth-2026-12-14.zip` | 489,332 | `fbb90a788488` |
| Binance | futures | `bookDepth` | `MMTUSDT` | 2026-12-15 | `reports/mmt-1219/archives/binance/futures/bookDepth/MMTUSDT/2026-12-15/MMTUSDT-bookDepth-2026-12-15.zip` | 486,384 | `54df7d6c8c60` |
| Binance | futures | `bookDepth` | `MMTUSDT` | 2026-12-16 | `reports/mmt-1219/archives/binance/futures/bookDepth/MMTUSDT/2026-12-16/MMTUSDT-bookDepth-2026-12-16.zip` | 488,884 | `b263c8bc9885` |
| Binance | futures | `bookDepth` | `MMTUSDT` | 2026-12-17 | `reports/mmt-1219/archives/binance/futures/bookDepth/MMTUSDT/2026-12-17/MMTUSDT-bookDepth-2026-12-17.zip` | 490,168 | `f7377e80f8a4` |
| Binance | futures | `bookDepth` | `MMTUSDT` | 2026-12-18 | `reports/mmt-1219/archives/binance/futures/bookDepth/MMTUSDT/2026-12-18/MMTUSDT-bookDepth-2026-12-18.zip` | 497,929 | `2a3b01721787` |
| Bybit | linear futures | `ob200` | `MMTUSDT` | 2026-12-16 | `reports/mmt-1219/archives/bybit/linear/ob200/MMTUSDT/2026-12-16/2026-12-16_MMTUSDT_ob200.data.zip` | 8,087,638 | `cce126d4a58e` |
| Bybit | linear futures | `ob200` | `MMTUSDT` | 2026-12-17 | `reports/mmt-1219/archives/bybit/linear/ob200/MMTUSDT/2026-12-17/2026-12-17_MMTUSDT_ob200.data.zip` | 14,087,388 | `309f7d4ad040` |
| Bybit | linear futures | `ob200` | `MMTUSDT` | 2026-12-18 | `reports/mmt-1219/archives/bybit/linear/ob200/MMTUSDT/2026-12-18/2026-12-18_MMTUSDT_ob200.data.zip` | 46,657,746 | `7dc44c4e437d` |
| Bybit | linear futures | `trades` | `MMTUSDT` | 2026-12-04 | `reports/mmt-1219/archives/bybit/linear/trades/MMTUSDT/2026-12-04/MMTUSDT2026-12-04.csv.gz` | 5,977,311 | `49a03ccecb63` |
| Bybit | linear futures | `trades` | `MMTUSDT` | 2026-12-05 | `reports/mmt-1219/archives/bybit/linear/trades/MMTUSDT/2026-12-05/MMTUSDT2026-12-05.csv.gz` | 2,287,846 | `760bdae6d062` |
| Bybit | linear futures | `trades` | `MMTUSDT` | 2026-12-06 | `reports/mmt-1219/archives/bybit/linear/trades/MMTUSDT/2026-12-06/MMTUSDT2026-12-06.csv.gz` | 1,128,253 | `5a14764413e1` |
| Bybit | linear futures | `trades` | `MMTUSDT` | 2026-12-07 | `reports/mmt-1219/archives/bybit/linear/trades/MMTUSDT/2026-12-07/MMTUSDT2026-12-07.csv.gz` | 1,053,300 | `a350f3b484c3` |
| Bybit | linear futures | `trades` | `MMTUSDT` | 2026-12-08 | `reports/mmt-1219/archives/bybit/linear/trades/MMTUSDT/2026-12-08/MMTUSDT2026-12-08.csv.gz` | 865,411 | `7d1e4f93aeb5` |
| Bybit | linear futures | `trades` | `MMTUSDT` | 2026-12-09 | `reports/mmt-1219/archives/bybit/linear/trades/MMTUSDT/2026-12-09/MMTUSDT2026-12-09.csv.gz` | 710,007 | `fe4989c736a6` |
| Bybit | linear futures | `trades` | `MMTUSDT` | 2026-12-10 | `reports/mmt-1219/archives/bybit/linear/trades/MMTUSDT/2026-12-10/MMTUSDT2026-12-10.csv.gz` | 604,126 | `f5261f9c258d` |
| Bybit | linear futures | `trades` | `MMTUSDT` | 2026-12-11 | `reports/mmt-1219/archives/bybit/linear/trades/MMTUSDT/2026-12-11/MMTUSDT2026-12-11.csv.gz` | 2,715,087 | `49e135555ad2` |
| Bybit | linear futures | `trades` | `MMTUSDT` | 2026-12-12 | `reports/mmt-1219/archives/bybit/linear/trades/MMTUSDT/2026-12-12/MMTUSDT2026-12-12.csv.gz` | 690,216 | `bcaba809638b` |
| Bybit | linear futures | `trades` | `MMTUSDT` | 2026-12-13 | `reports/mmt-1219/archives/bybit/linear/trades/MMTUSDT/2026-12-13/MMTUSDT2026-12-13.csv.gz` | 501,855 | `fd1c3df0213c` |
| Bybit | linear futures | `trades` | `MMTUSDT` | 2026-12-14 | `reports/mmt-1219/archives/bybit/linear/trades/MMTUSDT/2026-12-14/MMTUSDT2026-12-14.csv.gz` | 657,797 | `2f36f97fa4e6` |
| Bybit | linear futures | `trades` | `MMTUSDT` | 2026-12-15 | `reports/mmt-1219/archives/bybit/linear/trades/MMTUSDT/2026-12-15/MMTUSDT2026-12-15.csv.gz` | 814,765 | `7fa894acdaba` |
| Bybit | linear futures | `trades` | `MMTUSDT` | 2026-12-16 | `reports/mmt-1219/archives/bybit/linear/trades/MMTUSDT/2026-12-16/MMTUSDT2026-12-16.csv.gz` | 1,017,539 | `86d898b159d6` |
| Bybit | linear futures | `trades` | `MMTUSDT` | 2026-12-17 | `reports/mmt-1219/archives/bybit/linear/trades/MMTUSDT/2026-12-17/MMTUSDT2026-12-17.csv.gz` | 2,447,479 | `ded0d0c23874` |
| Bybit | linear futures | `trades` | `MMTUSDT` | 2026-12-18 | `reports/mmt-1219/archives/bybit/linear/trades/MMTUSDT/2026-12-18/MMTUSDT2026-12-18.csv.gz` | 17,206,533 | `9ae174e0590c` |
| CoinGlass | futures + spot | `raw JSONL` | `MMT` | 2026-12-17T16:00:00Z – 2026-12-19T12:52:54.668000Z | `reports/mmt-1219/mmt.jsonl.gz` | 8,694,242 | `66f3736b2494` |
| Gate | spot | `hourly_orderbook` | `MMT_USDT` | 2026-12-17T00 | `reports/mmt-1219/archives/gate/spot/orderbooks/MMT/2026-12-17/MMT_USDT-2026121700.csv.gz` | 98,579 | `cd7eb8e1e9f9` |
| Gate | spot | `hourly_orderbook` | `MMT_USDT` | 2026-12-17T01 | `reports/mmt-1219/archives/gate/spot/orderbooks/MMT/2026-12-17/MMT_USDT-2026121701.csv.gz` | 82,815 | `e6a830393cea` |
| Gate | spot | `hourly_orderbook` | `MMT_USDT` | 2026-12-17T02 | `reports/mmt-1219/archives/gate/spot/orderbooks/MMT/2026-12-17/MMT_USDT-2026121702.csv.gz` | 101,237 | `7bab6adeab58` |
| Gate | spot | `hourly_orderbook` | `MMT_USDT` | 2026-12-17T03 | `reports/mmt-1219/archives/gate/spot/orderbooks/MMT/2026-12-17/MMT_USDT-2026121703.csv.gz` | 72,998 | `c97914a49489` |
| Gate | spot | `hourly_orderbook` | `MMT_USDT` | 2026-12-17T04 | `reports/mmt-1219/archives/gate/spot/orderbooks/MMT/2026-12-17/MMT_USDT-2026121704.csv.gz` | 91,955 | `61bb879c91cd` |
| Gate | spot | `hourly_orderbook` | `MMT_USDT` | 2026-12-17T05 | `reports/mmt-1219/archives/gate/spot/orderbooks/MMT/2026-12-17/MMT_USDT-2026121705.csv.gz` | 104,180 | `d491de677a42` |
| Gate | spot | `hourly_orderbook` | `MMT_USDT` | 2026-12-17T06 | `reports/mmt-1219/archives/gate/spot/orderbooks/MMT/2026-12-17/MMT_USDT-2026121706.csv.gz` | 286,935 | `7b3112eb5a93` |
| Gate | spot | `hourly_orderbook` | `MMT_USDT` | 2026-12-17T07 | `reports/mmt-1219/archives/gate/spot/orderbooks/MMT/2026-12-17/MMT_USDT-2026121707.csv.gz` | 547,699 | `48d51c4af18f` |
| Gate | spot | `hourly_orderbook` | `MMT_USDT` | 2026-12-17T08 | `reports/mmt-1219/archives/gate/spot/orderbooks/MMT/2026-12-17/MMT_USDT-2026121708.csv.gz` | 555,415 | `7ac65c64a6a2` |
| Gate | spot | `hourly_orderbook` | `MMT_USDT` | 2026-12-17T09 | `reports/mmt-1219/archives/gate/spot/orderbooks/MMT/2026-12-17/MMT_USDT-2026121709.csv.gz` | 579,017 | `b82a005ef5f3` |
| Gate | spot | `hourly_orderbook` | `MMT_USDT` | 2026-12-17T10 | `reports/mmt-1219/archives/gate/spot/orderbooks/MMT/2026-12-17/MMT_USDT-2026121710.csv.gz` | 320,312 | `9fe21b493da3` |
| Gate | spot | `hourly_orderbook` | `MMT_USDT` | 2026-12-17T11 | `reports/mmt-1219/archives/gate/spot/orderbooks/MMT/2026-12-17/MMT_USDT-2026121711.csv.gz` | 288,121 | `a200e8c46e20` |
| Gate | spot | `hourly_orderbook` | `MMT_USDT` | 2026-12-17T12 | `reports/mmt-1219/archives/gate/spot/orderbooks/MMT/2026-12-17/MMT_USDT-2026121712.csv.gz` | 218,985 | `a6e85a5bfa73` |
| Gate | spot | `hourly_orderbook` | `MMT_USDT` | 2026-12-17T13 | `reports/mmt-1219/archives/gate/spot/orderbooks/MMT/2026-12-17/MMT_USDT-2026121713.csv.gz` | 290,074 | `4e298a5ea3b5` |
| Gate | spot | `hourly_orderbook` | `MMT_USDT` | 2026-12-17T14 | `reports/mmt-1219/archives/gate/spot/orderbooks/MMT/2026-12-17/MMT_USDT-2026121714.csv.gz` | 219,054 | `5030505061fb` |
| Gate | spot | `hourly_orderbook` | `MMT_USDT` | 2026-12-17T15 | `reports/mmt-1219/archives/gate/spot/orderbooks/MMT/2026-12-17/MMT_USDT-2026121715.csv.gz` | 208,986 | `ff316ba4cf0f` |
| Gate | spot | `hourly_orderbook` | `MMT_USDT` | 2026-12-17T16 | `reports/mmt-1219/archives/gate/spot/orderbooks/MMT/2026-12-17/MMT_USDT-2026121716.csv.gz` | 351,689 | `580ddb68881b` |
| Gate | spot | `hourly_orderbook` | `MMT_USDT` | 2026-12-17T17 | `reports/mmt-1219/archives/gate/spot/orderbooks/MMT/2026-12-17/MMT_USDT-2026121717.csv.gz` | 339,845 | `d0770ec15bfe` |
| Gate | spot | `hourly_orderbook` | `MMT_USDT` | 2026-12-17T18 | `reports/mmt-1219/archives/gate/spot/orderbooks/MMT/2026-12-17/MMT_USDT-2026121718.csv.gz` | 474,421 | `221d10900f95` |
| Gate | spot | `hourly_orderbook` | `MMT_USDT` | 2026-12-17T19 | `reports/mmt-1219/archives/gate/spot/orderbooks/MMT/2026-12-17/MMT_USDT-2026121719.csv.gz` | 363,190 | `bb026fe5cf99` |
| Gate | spot | `hourly_orderbook` | `MMT_USDT` | 2026-12-17T20 | `reports/mmt-1219/archives/gate/spot/orderbooks/MMT/2026-12-17/MMT_USDT-2026121720.csv.gz` | 343,835 | `2ecb1d919932` |
| Gate | spot | `hourly_orderbook` | `MMT_USDT` | 2026-12-17T21 | `reports/mmt-1219/archives/gate/spot/orderbooks/MMT/2026-12-17/MMT_USDT-2026121721.csv.gz` | 425,361 | `4bffb267bbde` |
| Gate | spot | `hourly_orderbook` | `MMT_USDT` | 2026-12-17T22 | `reports/mmt-1219/archives/gate/spot/orderbooks/MMT/2026-12-17/MMT_USDT-2026121722.csv.gz` | 323,713 | `daf41a919f28` |
| Gate | spot | `hourly_orderbook` | `MMT_USDT` | 2026-12-17T23 | `reports/mmt-1219/archives/gate/spot/orderbooks/MMT/2026-12-17/MMT_USDT-2026121723.csv.gz` | 548,919 | `9709c6a7bb6b` |
| Gate | spot | `hourly_orderbook` | `MMT_USDT` | 2026-12-18T00 | `reports/mmt-1219/archives/gate/spot/orderbooks/MMT/2026-12-18/MMT_USDT-2026121800.csv.gz` | 652,108 | `a9d782ad0134` |
| Gate | spot | `hourly_orderbook` | `MMT_USDT` | 2026-12-18T01 | `reports/mmt-1219/archives/gate/spot/orderbooks/MMT/2026-12-18/MMT_USDT-2026121801.csv.gz` | 689,147 | `fee4916edc3c` |
| Gate | spot | `hourly_orderbook` | `MMT_USDT` | 2026-12-18T02 | `reports/mmt-1219/archives/gate/spot/orderbooks/MMT/2026-12-18/MMT_USDT-2026121802.csv.gz` | 675,562 | `b9706d7de4c3` |
| Gate | spot | `hourly_orderbook` | `MMT_USDT` | 2026-12-18T03 | `reports/mmt-1219/archives/gate/spot/orderbooks/MMT/2026-12-18/MMT_USDT-2026121803.csv.gz` | 907,875 | `45a6db24e70a` |
| Gate | spot | `hourly_orderbook` | `MMT_USDT` | 2026-12-18T04 | `reports/mmt-1219/archives/gate/spot/orderbooks/MMT/2026-12-18/MMT_USDT-2026121804.csv.gz` | 885,388 | `bab48d33a50a` |
| Gate | spot | `hourly_orderbook` | `MMT_USDT` | 2026-12-18T05 | `reports/mmt-1219/archives/gate/spot/orderbooks/MMT/2026-12-18/MMT_USDT-2026121805.csv.gz` | 629,013 | `249b3f30c72e` |
| Gate | spot | `hourly_orderbook` | `MMT_USDT` | 2026-12-18T06 | `reports/mmt-1219/archives/gate/spot/orderbooks/MMT/2026-12-18/MMT_USDT-2026121806.csv.gz` | 1,714,553 | `12212b8e0981` |
| Gate | spot | `hourly_orderbook` | `MMT_USDT` | 2026-12-18T07 | `reports/mmt-1219/archives/gate/spot/orderbooks/MMT/2026-12-18/MMT_USDT-2026121807.csv.gz` | 707,521 | `3300e70c9916` |
| Gate | spot | `hourly_orderbook` | `MMT_USDT` | 2026-12-18T08 | `reports/mmt-1219/archives/gate/spot/orderbooks/MMT/2026-12-18/MMT_USDT-2026121808.csv.gz` | 543,310 | `614b21d173a0` |
| Gate | spot | `hourly_orderbook` | `MMT_USDT` | 2026-12-18T09 | `reports/mmt-1219/archives/gate/spot/orderbooks/MMT/2026-12-18/MMT_USDT-2026121809.csv.gz` | 2,526 | `2367dda11afe` |
| Gate | spot | `hourly_orderbook` | `MMT_USDT` | 2026-12-18T10 | `reports/mmt-1219/archives/gate/spot/orderbooks/MMT/2026-12-18/MMT_USDT-2026121810.csv.gz` | 536,658 | `cdbba5470b72` |
| Gate | spot | `hourly_orderbook` | `MMT_USDT` | 2026-12-18T11 | `reports/mmt-1219/archives/gate/spot/orderbooks/MMT/2026-12-18/MMT_USDT-2026121811.csv.gz` | 621,083 | `188637596c36` |
| Gate | spot | `hourly_orderbook` | `MMT_USDT` | 2026-12-18T12 | `reports/mmt-1219/archives/gate/spot/orderbooks/MMT/2026-12-18/MMT_USDT-2026121812.csv.gz` | 522,745 | `73c8bdcb11a4` |
| Gate | spot | `hourly_orderbook` | `MMT_USDT` | 2026-12-18T13 | `reports/mmt-1219/archives/gate/spot/orderbooks/MMT/2026-12-18/MMT_USDT-2026121813.csv.gz` | 466,472 | `13acef61af85` |
| Gate | spot | `hourly_orderbook` | `MMT_USDT` | 2026-12-18T14 | `reports/mmt-1219/archives/gate/spot/orderbooks/MMT/2026-12-18/MMT_USDT-2026121814.csv.gz` | 2,496,656 | `7aecb37b0694` |
| Gate | spot | `hourly_orderbook` | `MMT_USDT` | 2026-12-18T15 | `reports/mmt-1219/archives/gate/spot/orderbooks/MMT/2026-12-18/MMT_USDT-2026121815.csv.gz` | 816,085 | `02ffa396e3a5` |
| Gate | spot | `hourly_orderbook` | `MMT_USDT` | 2026-12-18T16 | `reports/mmt-1219/archives/gate/spot/orderbooks/MMT/2026-12-18/MMT_USDT-2026121816.csv.gz` | 1,597,730 | `67a697b57c60` |
| Gate | spot | `hourly_orderbook` | `MMT_USDT` | 2026-12-18T17 | `reports/mmt-1219/archives/gate/spot/orderbooks/MMT/2026-12-18/MMT_USDT-2026121817.csv.gz` | 2,940,902 | `e230653987d5` |
| Gate | spot | `hourly_orderbook` | `MMT_USDT` | 2026-12-18T18 | `reports/mmt-1219/archives/gate/spot/orderbooks/MMT/2026-12-18/MMT_USDT-2026121818.csv.gz` | 10,583,607 | `1d544e060a7f` |
| Gate | spot | `hourly_orderbook` | `MMT_USDT` | 2026-12-18T19 | `reports/mmt-1219/archives/gate/spot/orderbooks/MMT/2026-12-18/MMT_USDT-2026121819.csv.gz` | 13,696,915 | `9c4c0808ba2e` |
| Gate | spot | `hourly_orderbook` | `MMT_USDT` | 2026-12-18T20 | `reports/mmt-1219/archives/gate/spot/orderbooks/MMT/2026-12-18/MMT_USDT-2026121820.csv.gz` | 8,894,217 | `2a17477988bd` |
| Gate | spot | `hourly_orderbook` | `MMT_USDT` | 2026-12-18T21 | `reports/mmt-1219/archives/gate/spot/orderbooks/MMT/2026-12-18/MMT_USDT-2026121821.csv.gz` | 5,389,522 | `612b5db40e6d` |
| Gate | spot | `hourly_orderbook` | `MMT_USDT` | 2026-12-18T22 | `reports/mmt-1219/archives/gate/spot/orderbooks/MMT/2026-12-18/MMT_USDT-2026121822.csv.gz` | 2,616,458 | `e0155755aa3a` |
| Gate | spot | `hourly_orderbook` | `MMT_USDT` | 2026-12-18T23 | `reports/mmt-1219/archives/gate/spot/orderbooks/MMT/2026-12-18/MMT_USDT-2026121823.csv.gz` | 2,305,957 | `9b58d0b07038` |
| KuCoin | futures | `trades` | `MMTUSDTM` | 2026-12-17 | `reports/mmt-1219/archives/kucoin/futures/trades/MMTUSDTM/2026-12-17/MMTUSDTM-trades-2026-12-17.zip` | 61,042 | `0f0dfc746882` |
| KuCoin | futures | `trades` | `MMTUSDTM` | 2026-12-18 | `reports/mmt-1219/archives/kucoin/futures/trades/MMTUSDTM/2026-12-18/MMTUSDTM-trades-2026-12-18.zip` | 115,092 | `3870320d8a3a` |

**Итого:** 99 файлов данных (98 публичных архивов + один CoinGlass JSONL), 207,493,225 байт.

## Биржи и пары CoinGlass
- Futures: Aster: MMTUSDT; Binance: MMTUSDT; BingX: MMT-USDT; Bitget: MMTUSDT_UMCBL; Bitunix: MMTUSDT; Bybit: MMTUSDT; Gate: MMT_USDT; KuCoin: MMTUSDTM; LBank: MMTUSDT; MEXC: MMT_USDT; OKX: MMT-USDT-SWAP; WhiteBIT: MMT_PERP.
- Spot: Binance: MMTUSDT; Bitget: MMTUSDT; Bybit: MMTUSDT; Gate: MMT_USDT; OKX: MMT-USDT; Upbit: MMT-USDT; Upbit: MMT-KRW.

