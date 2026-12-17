# Ticks export — 8–15 December 2026

- Branch: [`ticks-1217`](https://github.com/ukdarya-netizen/altbullet-scanner/tree/ticks-1217).
- Source base: [`cab-sync-fixes` @ `c09c0a67e2e5`](https://github.com/ukdarya-netizen/altbullet-scanner/commit/c09c0a67e2e52db5ad224374a25103fea46b58b8).
- Data commit: [`128ef3f84bad`](https://github.com/ukdarya-netizen/altbullet-scanner/commit/128ef3f84bad809809a9c7158b60bdd9e121eb00).
- UTC window: 2026-12-08 00:00:00 inclusive through 2026-12-16 00:00:00 exclusive (daily archive dates 2026-12-08 through 2026-12-15).
- This is a read-only export. No code, database schema/data, secrets, or `main` branch were changed; no tests were run and nothing was app-published.

## Summary

- Binance daily archive requests: **1752**; downloaded ZIPs: **1592**; HTTP 404 `NoSuchKey`: **160**.
- ZIP files present: **1592**, total bytes: **1,050,241,027**. File sizes and SHA-256 values were checked against the download manifests; all 1592 matched.
- CSV row counts were rechecked from all 1,592 ZIP members (75,632,854 data rows total). The 80 target manifest counts that omitted the first data row were corrected and the pre-check counts retained.
- Target bases supplied: **18**; bases with archive files: **9**; no matching archive symbol found: **9**.
- Control set: **30** BingX futures symbols; each has eight BingX daily candles and Binance archive files.
- CoinGecko history IDs: **46**; raw response attempts: **63**; current API matched **46** history IDs.

## Source and availability notes

- Binance spot and USD-M futures `exchangeInfo` both returned HTTP 451 from this environment. Therefore the archive evidence below is reported directly; current Binance listing status for target bases without an archive could not be independently confirmed.
- Nine target bases had archive files: NOT, CLO, EDEN (OPENEDEN), B2, BASED, SENT, FRAX, POWER, ARK. For each date below, the remaining target bases had no matching archive symbol/download; current listing status is unverified because exchangeInfo returned HTTP 451:

| Target base | UTC date | Result |
|---|---|---|
| AGENC | 2026-12-08 | No matching Binance archive symbol/download recorded. |
| AGENC | 2026-12-09 | No matching Binance archive symbol/download recorded. |
| AGENC | 2026-12-10 | No matching Binance archive symbol/download recorded. |
| AGENC | 2026-12-11 | No matching Binance archive symbol/download recorded. |
| AGENC | 2026-12-12 | No matching Binance archive symbol/download recorded. |
| AGENC | 2026-12-13 | No matching Binance archive symbol/download recorded. |
| AGENC | 2026-12-14 | No matching Binance archive symbol/download recorded. |
| AGENC | 2026-12-15 | No matching Binance archive symbol/download recorded. |
| NAIWA (奶蛙) | 2026-12-08 | No matching Binance archive symbol/download recorded. |
| NAIWA (奶蛙) | 2026-12-09 | No matching Binance archive symbol/download recorded. |
| NAIWA (奶蛙) | 2026-12-10 | No matching Binance archive symbol/download recorded. |
| NAIWA (奶蛙) | 2026-12-11 | No matching Binance archive symbol/download recorded. |
| NAIWA (奶蛙) | 2026-12-12 | No matching Binance archive symbol/download recorded. |
| NAIWA (奶蛙) | 2026-12-13 | No matching Binance archive symbol/download recorded. |
| NAIWA (奶蛙) | 2026-12-14 | No matching Binance archive symbol/download recorded. |
| NAIWA (奶蛙) | 2026-12-15 | No matching Binance archive symbol/download recorded. |
| AEON | 2026-12-08 | No matching Binance archive symbol/download recorded. |
| AEON | 2026-12-09 | No matching Binance archive symbol/download recorded. |
| AEON | 2026-12-10 | No matching Binance archive symbol/download recorded. |
| AEON | 2026-12-11 | No matching Binance archive symbol/download recorded. |
| AEON | 2026-12-12 | No matching Binance archive symbol/download recorded. |
| AEON | 2026-12-13 | No matching Binance archive symbol/download recorded. |
| AEON | 2026-12-14 | No matching Binance archive symbol/download recorded. |
| AEON | 2026-12-15 | No matching Binance archive symbol/download recorded. |
| VRAX | 2026-12-08 | No matching Binance archive symbol/download recorded. |
| VRAX | 2026-12-09 | No matching Binance archive symbol/download recorded. |
| VRAX | 2026-12-10 | No matching Binance archive symbol/download recorded. |
| VRAX | 2026-12-11 | No matching Binance archive symbol/download recorded. |
| VRAX | 2026-12-12 | No matching Binance archive symbol/download recorded. |
| VRAX | 2026-12-13 | No matching Binance archive symbol/download recorded. |
| VRAX | 2026-12-14 | No matching Binance archive symbol/download recorded. |
| VRAX | 2026-12-15 | No matching Binance archive symbol/download recorded. |
| MONTRA | 2026-12-08 | No matching Binance archive symbol/download recorded. |
| MONTRA | 2026-12-09 | No matching Binance archive symbol/download recorded. |
| MONTRA | 2026-12-10 | No matching Binance archive symbol/download recorded. |
| MONTRA | 2026-12-11 | No matching Binance archive symbol/download recorded. |
| MONTRA | 2026-12-12 | No matching Binance archive symbol/download recorded. |
| MONTRA | 2026-12-13 | No matching Binance archive symbol/download recorded. |
| MONTRA | 2026-12-14 | No matching Binance archive symbol/download recorded. |
| MONTRA | 2026-12-15 | No matching Binance archive symbol/download recorded. |
| BROK | 2026-12-08 | No matching Binance archive symbol/download recorded. |
| BROK | 2026-12-09 | No matching Binance archive symbol/download recorded. |
| BROK | 2026-12-10 | No matching Binance archive symbol/download recorded. |
| BROK | 2026-12-11 | No matching Binance archive symbol/download recorded. |
| BROK | 2026-12-12 | No matching Binance archive symbol/download recorded. |
| BROK | 2026-12-13 | No matching Binance archive symbol/download recorded. |
| BROK | 2026-12-14 | No matching Binance archive symbol/download recorded. |
| BROK | 2026-12-15 | No matching Binance archive symbol/download recorded. |
| GATO | 2026-12-08 | No matching Binance archive symbol/download recorded. |
| GATO | 2026-12-09 | No matching Binance archive symbol/download recorded. |
| GATO | 2026-12-10 | No matching Binance archive symbol/download recorded. |
| GATO | 2026-12-11 | No matching Binance archive symbol/download recorded. |
| GATO | 2026-12-12 | No matching Binance archive symbol/download recorded. |
| GATO | 2026-12-13 | No matching Binance archive symbol/download recorded. |
| GATO | 2026-12-14 | No matching Binance archive symbol/download recorded. |
| GATO | 2026-12-15 | No matching Binance archive symbol/download recorded. |
| FLOAT | 2026-12-08 | No matching Binance archive symbol/download recorded. |
| FLOAT | 2026-12-09 | No matching Binance archive symbol/download recorded. |
| FLOAT | 2026-12-10 | No matching Binance archive symbol/download recorded. |
| FLOAT | 2026-12-11 | No matching Binance archive symbol/download recorded. |
| FLOAT | 2026-12-12 | No matching Binance archive symbol/download recorded. |
| FLOAT | 2026-12-13 | No matching Binance archive symbol/download recorded. |
| FLOAT | 2026-12-14 | No matching Binance archive symbol/download recorded. |
| FLOAT | 2026-12-15 | No matching Binance archive symbol/download recorded. |
| ICE (ICEBERG) | 2026-12-08 | No matching Binance archive symbol/download recorded. |
| ICE (ICEBERG) | 2026-12-09 | No matching Binance archive symbol/download recorded. |
| ICE (ICEBERG) | 2026-12-10 | No matching Binance archive symbol/download recorded. |
| ICE (ICEBERG) | 2026-12-11 | No matching Binance archive symbol/download recorded. |
| ICE (ICEBERG) | 2026-12-12 | No matching Binance archive symbol/download recorded. |
| ICE (ICEBERG) | 2026-12-13 | No matching Binance archive symbol/download recorded. |
| ICE (ICEBERG) | 2026-12-14 | No matching Binance archive symbol/download recorded. |
| ICE (ICEBERG) | 2026-12-15 | No matching Binance archive symbol/download recorded. |

## Control selection

- BingX USD-M daily klines were evaluated on exactly eight UTC candles, 2026-12-08 through 2026-12-15.
- Conservative condition: `(maximum daily high / minimum daily low − 1) × 100 ≤ 20%`. Each selected control also has at least one successful Binance archive file in the window.
- The raw BingX screen contains every API attempt for the final 30 controls. Three business-code 100410 attempts were retained; retries succeeded. All controls had eight candles and passed the threshold.

| BingX symbol | 8 daily candles | Minimum low | Maximum high | Max rise from min | Successful Binance ZIPs |
|---|---:|---:|---:|---:|---:|
| 1000SHIB-USDT | 8 | 0.003072 | 0.00341 | 11.00% | 24 |
| A-USDT | 8 | 0.05149 | 0.05692 | 10.55% | 40 |
| ASTER-USDT | 8 | 0.3689 | 0.406 | 10.06% | 40 |
| AVNT-USDT | 8 | 0.04866 | 0.05378 | 10.52% | 40 |
| BCH-USDT | 8 | 176.94 | 193.26 | 9.22% | 40 |
| C-USDT | 8 | 0.04754 | 0.05186 | 9.09% | 40 |
| CAKE-USDT | 8 | 1.2881 | 1.4365 | 11.52% | 40 |
| ENJ-USDT | 8 | 0.01478 | 0.01632 | 10.42% | 40 |
| GAS-USDT | 8 | 0.784 | 0.872 | 11.22% | 40 |
| HIVE-USDT | 8 | 0.02671 | 0.02948 | 10.37% | 40 |
| ID-USDT | 8 | 0.01683 | 0.01877 | 11.53% | 40 |
| IOST-USDT | 8 | 0.0004796 | 0.0005291 | 10.32% | 40 |
| JST-USDT | 8 | 0.14218 | 0.15839 | 11.40% | 40 |
| KAVA-USDT | 8 | 0.02178 | 0.02371 | 8.86% | 40 |
| KNC-USDT | 8 | 0.077 | 0.0836 | 8.57% | 40 |
| LAYER-USDT | 8 | 0.03212 | 0.03581 | 11.49% | 40 |
| MOVE-USDT | 8 | 0.003418 | 0.00381 | 11.47% | 40 |
| ONT-USDT | 8 | 0.0279 | 0.03083 | 10.50% | 40 |
| PAXG-USDT | 8 | 3625.32 | 3827.2 | 5.57% | 40 |
| PEOPLE-USDT | 8 | 0.0038 | 0.004201 | 10.55% | 40 |
| POLYX-USDT | 8 | 0.0199 | 0.02203 | 10.70% | 40 |
| PUNDIX-USDT | 8 | 0.06116 | 0.06757 | 10.48% | 40 |
| STEEM-USDT | 8 | 0.03456 | 0.03792 | 9.72% | 40 |
| SUN-USDT | 8 | 0.012788 | 0.013265 | 3.73% | 40 |
| TRB-USDT | 8 | 11.387 | 12.561 | 10.31% | 40 |
| TRX-USDT | 8 | 0.26524 | 0.2804 | 5.72% | 40 |
| TURTLE-USDT | 8 | 0.02239 | 0.02403 | 7.32% | 40 |
| XAUT-USDT | 8 | 3626.5 | 3829.6 | 5.60% | 40 |
| XLM-USDT | 8 | 0.11631 | 0.12794 | 10.00% | 40 |
| ZBT-USDT | 8 | 0.04645 | 0.05059 | 8.91% | 40 |

## Daily archive inventory

Each row below is one expected Binance daily object. Downloaded rows include exact archive path, byte size, CSV data-row count, and SHA-256 prefix. Missing rows retain the requested path and HTTP status; no file/hash/row count exists for those responses.

| Scope | Coin | UTC date | Market | Dataset | Symbol | Result | Archive path | CSV member(s) | Bytes | CSV data rows | SHA-256 (12) |
|---|---|---|---|---|---|---|---|---|---:|---:|---|
| Target | ARK | 2026-12-08 | futures/um | aggTrades | ARKUSDT | downloaded | `binance/futures/um/aggTrades/ARKUSDT/ARKUSDT-aggTrades-2026-12-08.zip` | ARKUSDT-aggTrades-2026-12-08.csv | 170,663 | 11,372 | `0b8a0122320a` |
| Target | ARK | 2026-12-08 | futures/um | bookDepth | ARKUSDT | downloaded | `binance/futures/um/bookDepth/ARKUSDT/ARKUSDT-bookDepth-2026-12-08.zip` | ARKUSDT-bookDepth-2026-12-08.csv | 456,713 | 34,560 | `23bc742b2d78` |
| Target | ARK | 2026-12-08 | futures/um | klines/1m | ARKUSDT | downloaded | `binance/futures/um/klines/ARKUSDT/1m/ARKUSDT-1m-2026-12-08.zip` | ARKUSDT-1m-2026-12-08.csv | 39,293 | 1,440 | `beed370c6bb7` |
| Target | ARK | 2026-12-08 | spot | aggTrades | ARKBTC | HTTP 404 (NoSuchKey) | `binance/spot/aggTrades/ARKBTC/ARKBTC-aggTrades-2026-12-08.zip` | — | — | — | — |
| Target | ARK | 2026-12-08 | spot | aggTrades | ARKBUSD | HTTP 404 (NoSuchKey) | `binance/spot/aggTrades/ARKBUSD/ARKBUSD-aggTrades-2026-12-08.zip` | — | — | — | — |
| Target | ARK | 2026-12-08 | spot | aggTrades | ARKETH | HTTP 404 (NoSuchKey) | `binance/spot/aggTrades/ARKETH/ARKETH-aggTrades-2026-12-08.zip` | — | — | — | — |
| Target | ARK | 2026-12-08 | spot | aggTrades | ARKTRY | downloaded | `binance/spot/aggTrades/ARKTRY/ARKTRY-aggTrades-2026-12-08.zip` | ARKTRY-aggTrades-2026-12-08.csv | 12,820 | 769 | `fae56c837977` |
| Target | ARK | 2026-12-08 | spot | aggTrades | ARKUSDT | downloaded | `binance/spot/aggTrades/ARKUSDT/ARKUSDT-aggTrades-2026-12-08.zip` | ARKUSDT-aggTrades-2026-12-08.csv | 42,671 | 2,507 | `7aee5cc52c38` |
| Target | ARK | 2026-12-08 | spot | klines/1m | ARKBTC | HTTP 404 (NoSuchKey) | `binance/spot/klines/ARKBTC/1m/ARKBTC-1m-2026-12-08.zip` | — | — | — | — |
| Target | ARK | 2026-12-08 | spot | klines/1m | ARKBUSD | HTTP 404 (NoSuchKey) | `binance/spot/klines/ARKBUSD/1m/ARKBUSD-1m-2026-12-08.zip` | — | — | — | — |
| Target | ARK | 2026-12-08 | spot | klines/1m | ARKETH | HTTP 404 (NoSuchKey) | `binance/spot/klines/ARKETH/1m/ARKETH-1m-2026-12-08.zip` | — | — | — | — |
| Target | ARK | 2026-12-08 | spot | klines/1m | ARKTRY | downloaded | `binance/spot/klines/ARKTRY/1m/ARKTRY-1m-2026-12-08.zip` | ARKTRY-1m-2026-12-08.csv | 13,247 | 1,440 | `1c33bcfab5ad` |
| Target | ARK | 2026-12-08 | spot | klines/1m | ARKUSDT | downloaded | `binance/spot/klines/ARKUSDT/1m/ARKUSDT-1m-2026-12-08.zip` | ARKUSDT-1m-2026-12-08.csv | 22,385 | 1,440 | `702a5b8fb7f1` |
| Target | B2 | 2026-12-08 | futures/um | aggTrades | B2USDT | downloaded | `binance/futures/um/aggTrades/B2USDT/B2USDT-aggTrades-2026-12-08.zip` | B2USDT-aggTrades-2026-12-08.csv | 729,198 | 53,525 | `75041399564f` |
| Target | B2 | 2026-12-08 | futures/um | bookDepth | B2USDT | downloaded | `binance/futures/um/bookDepth/B2USDT/B2USDT-bookDepth-2026-12-08.zip` | B2USDT-bookDepth-2026-12-08.csv | 460,558 | 34,560 | `7309c1f8b3af` |
| Target | B2 | 2026-12-08 | futures/um | klines/1m | B2USDT | downloaded | `binance/futures/um/klines/B2USDT/1m/B2USDT-1m-2026-12-08.zip` | B2USDT-1m-2026-12-08.csv | 45,127 | 1,440 | `d1c7f0ff1534` |
| Target | BASED | 2026-12-08 | futures/um | aggTrades | BASEDUSDT | downloaded | `binance/futures/um/aggTrades/BASEDUSDT/BASEDUSDT-aggTrades-2026-12-08.zip` | BASEDUSDT-aggTrades-2026-12-08.csv | 361,772 | 24,861 | `e49265fab507` |
| Target | BASED | 2026-12-08 | futures/um | bookDepth | BASEDUSDT | downloaded | `binance/futures/um/bookDepth/BASEDUSDT/BASEDUSDT-bookDepth-2026-12-08.zip` | BASEDUSDT-bookDepth-2026-12-08.csv | 502,966 | 34,560 | `cff9cc03c6b4` |
| Target | BASED | 2026-12-08 | futures/um | klines/1m | BASEDUSDT | downloaded | `binance/futures/um/klines/BASEDUSDT/1m/BASEDUSDT-1m-2026-12-08.zip` | BASEDUSDT-1m-2026-12-08.csv | 47,155 | 1,440 | `4bc0f8e2c97c` |
| Target | CLO | 2026-12-08 | futures/um | aggTrades | CLOUSDT | downloaded | `binance/futures/um/aggTrades/CLOUSDT/CLOUSDT-aggTrades-2026-12-08.zip` | CLOUSDT-aggTrades-2026-12-08.csv | 579,140 | 40,098 | `0edc08524037` |
| Target | CLO | 2026-12-08 | futures/um | bookDepth | CLOUSDT | downloaded | `binance/futures/um/bookDepth/CLOUSDT/CLOUSDT-bookDepth-2026-12-08.zip` | CLOUSDT-bookDepth-2026-12-08.csv | 494,529 | 34,560 | `26f87afe276d` |
| Target | CLO | 2026-12-08 | futures/um | klines/1m | CLOUSDT | downloaded | `binance/futures/um/klines/CLOUSDT/1m/CLOUSDT-1m-2026-12-08.zip` | CLOUSDT-1m-2026-12-08.csv | 48,933 | 1,440 | `e74131400a66` |
| Target | EDEN (OPENEDEN) | 2026-12-08 | futures/um | aggTrades | EDENUSDT | downloaded | `binance/futures/um/aggTrades/EDENUSDT/EDENUSDT-aggTrades-2026-12-08.zip` | EDENUSDT-aggTrades-2026-12-08.csv | 35,178,661 | 2,592,441 | `0a5187f74191` |
| Target | EDEN (OPENEDEN) | 2026-12-08 | futures/um | bookDepth | EDENUSDT | downloaded | `binance/futures/um/bookDepth/EDENUSDT/EDENUSDT-bookDepth-2026-12-08.zip` | EDENUSDT-bookDepth-2026-12-08.csv | 522,925 | 34,560 | `1cb29132bda7` |
| Target | EDEN (OPENEDEN) | 2026-12-08 | futures/um | klines/1m | EDENUSDT | downloaded | `binance/futures/um/klines/EDENUSDT/1m/EDENUSDT-1m-2026-12-08.zip` | EDENUSDT-1m-2026-12-08.csv | 62,205 | 1,440 | `9e7cb7d78f3c` |
| Target | EDEN (OPENEDEN) | 2026-12-08 | spot | aggTrades | EDENBNB | HTTP 404 (NoSuchKey) | `binance/spot/aggTrades/EDENBNB/EDENBNB-aggTrades-2026-12-08.zip` | — | — | — | — |
| Target | EDEN (OPENEDEN) | 2026-12-08 | spot | aggTrades | EDENFDUSD | HTTP 404 (NoSuchKey) | `binance/spot/aggTrades/EDENFDUSD/EDENFDUSD-aggTrades-2026-12-08.zip` | — | — | — | — |
| Target | EDEN (OPENEDEN) | 2026-12-08 | spot | aggTrades | EDENTRY | downloaded | `binance/spot/aggTrades/EDENTRY/EDENTRY-aggTrades-2026-12-08.zip` | EDENTRY-aggTrades-2026-12-08.csv | 1,884,322 | 109,065 | `6b94de95640c` |
| Target | EDEN (OPENEDEN) | 2026-12-08 | spot | aggTrades | EDENUSDC | downloaded | `binance/spot/aggTrades/EDENUSDC/EDENUSDC-aggTrades-2026-12-08.zip` | EDENUSDC-aggTrades-2026-12-08.csv | 217,029 | 12,278 | `ed8bb0f4e4b9` |
| Target | EDEN (OPENEDEN) | 2026-12-08 | spot | aggTrades | EDENUSDT | downloaded | `binance/spot/aggTrades/EDENUSDT/EDENUSDT-aggTrades-2026-12-08.zip` | EDENUSDT-aggTrades-2026-12-08.csv | 5,361,624 | 330,801 | `e831f3ce1a0d` |
| Target | EDEN (OPENEDEN) | 2026-12-08 | spot | klines/1m | EDENBNB | HTTP 404 (NoSuchKey) | `binance/spot/klines/EDENBNB/1m/EDENBNB-1m-2026-12-08.zip` | — | — | — | — |
| Target | EDEN (OPENEDEN) | 2026-12-08 | spot | klines/1m | EDENFDUSD | HTTP 404 (NoSuchKey) | `binance/spot/klines/EDENFDUSD/1m/EDENFDUSD-1m-2026-12-08.zip` | — | — | — | — |
| Target | EDEN (OPENEDEN) | 2026-12-08 | spot | klines/1m | EDENTRY | downloaded | `binance/spot/klines/EDENTRY/1m/EDENTRY-1m-2026-12-08.zip` | EDENTRY-1m-2026-12-08.csv | 58,147 | 1,440 | `7ab923386b14` |
| Target | EDEN (OPENEDEN) | 2026-12-08 | spot | klines/1m | EDENUSDC | downloaded | `binance/spot/klines/EDENUSDC/1m/EDENUSDC-1m-2026-12-08.zip` | EDENUSDC-1m-2026-12-08.csv | 45,307 | 1,440 | `107c25f7d953` |
| Target | EDEN (OPENEDEN) | 2026-12-08 | spot | klines/1m | EDENUSDT | downloaded | `binance/spot/klines/EDENUSDT/1m/EDENUSDT-1m-2026-12-08.zip` | EDENUSDT-1m-2026-12-08.csv | 61,377 | 1,440 | `44b0db32c78d` |
| Target | FRAX | 2026-12-08 | futures/um | aggTrades | FRAXUSDT | downloaded | `binance/futures/um/aggTrades/FRAXUSDT/FRAXUSDT-aggTrades-2026-12-08.zip` | FRAXUSDT-aggTrades-2026-12-08.csv | 82,070 | 5,699 | `3fbbe78a476e` |
| Target | FRAX | 2026-12-08 | futures/um | bookDepth | FRAXUSDT | downloaded | `binance/futures/um/bookDepth/FRAXUSDT/FRAXUSDT-bookDepth-2026-12-08.zip` | FRAXUSDT-bookDepth-2026-12-08.csv | 440,221 | 34,560 | `0b00b81645a8` |
| Target | FRAX | 2026-12-08 | futures/um | klines/1m | FRAXUSDT | downloaded | `binance/futures/um/klines/FRAXUSDT/1m/FRAXUSDT-1m-2026-12-08.zip` | FRAXUSDT-1m-2026-12-08.csv | 31,572 | 1,440 | `b4e5ed12b6c2` |
| Target | FRAX | 2026-12-08 | spot | aggTrades | FRAXUSDT | downloaded | `binance/spot/aggTrades/FRAXUSDT/FRAXUSDT-aggTrades-2026-12-08.zip` | FRAXUSDT-aggTrades-2026-12-08.csv | 16,747 | 1,170 | `1c41b317abd9` |
| Target | FRAX | 2026-12-08 | spot | klines/1m | FRAXUSDT | downloaded | `binance/spot/klines/FRAXUSDT/1m/FRAXUSDT-1m-2026-12-08.zip` | FRAXUSDT-1m-2026-12-08.csv | 13,936 | 1,440 | `69136088183c` |
| Target | NOT | 2026-12-08 | futures/um | aggTrades | NOTUSDT | downloaded | `binance/futures/um/aggTrades/NOTUSDT/NOTUSDT-aggTrades-2026-12-08.zip` | NOTUSDT-aggTrades-2026-12-08.csv | 178,482 | 10,778 | `420c2401a5d0` |
| Target | NOT | 2026-12-08 | futures/um | bookDepth | NOTUSDT | downloaded | `binance/futures/um/bookDepth/NOTUSDT/NOTUSDT-bookDepth-2026-12-08.zip` | NOTUSDT-bookDepth-2026-12-08.csv | 588,617 | 34,560 | `0a518b2bf9d7` |
| Target | NOT | 2026-12-08 | futures/um | klines/1m | NOTUSDT | downloaded | `binance/futures/um/klines/NOTUSDT/1m/NOTUSDT-1m-2026-12-08.zip` | NOTUSDT-1m-2026-12-08.csv | 47,847 | 1,440 | `b1b07f9e6d1c` |
| Target | NOT | 2026-12-08 | spot | aggTrades | NOTBNB | HTTP 404 (NoSuchKey) | `binance/spot/aggTrades/NOTBNB/NOTBNB-aggTrades-2026-12-08.zip` | — | — | — | — |
| Target | NOT | 2026-12-08 | spot | aggTrades | NOTBRL | HTTP 404 (NoSuchKey) | `binance/spot/aggTrades/NOTBRL/NOTBRL-aggTrades-2026-12-08.zip` | — | — | — | — |
| Target | NOT | 2026-12-08 | spot | aggTrades | NOTEUR | HTTP 404 (NoSuchKey) | `binance/spot/aggTrades/NOTEUR/NOTEUR-aggTrades-2026-12-08.zip` | — | — | — | — |
| Target | NOT | 2026-12-08 | spot | aggTrades | NOTFDUSD | HTTP 404 (NoSuchKey) | `binance/spot/aggTrades/NOTFDUSD/NOTFDUSD-aggTrades-2026-12-08.zip` | — | — | — | — |
| Target | NOT | 2026-12-08 | spot | aggTrades | NOTTRY | downloaded | `binance/spot/aggTrades/NOTTRY/NOTTRY-aggTrades-2026-12-08.zip` | NOTTRY-aggTrades-2026-12-08.csv | 2,074 | 105 | `75d6b5907445` |
| Target | NOT | 2026-12-08 | spot | aggTrades | NOTUSDC | downloaded | `binance/spot/aggTrades/NOTUSDC/NOTUSDC-aggTrades-2026-12-08.zip` | NOTUSDC-aggTrades-2026-12-08.csv | 3,223 | 166 | `fdee03997462` |
| Target | NOT | 2026-12-08 | spot | aggTrades | NOTUSDT | downloaded | `binance/spot/aggTrades/NOTUSDT/NOTUSDT-aggTrades-2026-12-08.zip` | NOTUSDT-aggTrades-2026-12-08.csv | 62,506 | 3,809 | `831b9670f1a0` |
| Target | NOT | 2026-12-08 | spot | klines/1m | NOTBNB | HTTP 404 (NoSuchKey) | `binance/spot/klines/NOTBNB/1m/NOTBNB-1m-2026-12-08.zip` | — | — | — | — |
| Target | NOT | 2026-12-08 | spot | klines/1m | NOTBRL | HTTP 404 (NoSuchKey) | `binance/spot/klines/NOTBRL/1m/NOTBRL-1m-2026-12-08.zip` | — | — | — | — |
| Target | NOT | 2026-12-08 | spot | klines/1m | NOTEUR | HTTP 404 (NoSuchKey) | `binance/spot/klines/NOTEUR/1m/NOTEUR-1m-2026-12-08.zip` | — | — | — | — |
| Target | NOT | 2026-12-08 | spot | klines/1m | NOTFDUSD | HTTP 404 (NoSuchKey) | `binance/spot/klines/NOTFDUSD/1m/NOTFDUSD-1m-2026-12-08.zip` | — | — | — | — |
| Target | NOT | 2026-12-08 | spot | klines/1m | NOTTRY | downloaded | `binance/spot/klines/NOTTRY/1m/NOTTRY-1m-2026-12-08.zip` | NOTTRY-1m-2026-12-08.csv | 10,666 | 1,440 | `5c58e418b7db` |
| Target | NOT | 2026-12-08 | spot | klines/1m | NOTUSDC | downloaded | `binance/spot/klines/NOTUSDC/1m/NOTUSDC-1m-2026-12-08.zip` | NOTUSDC-1m-2026-12-08.csv | 11,735 | 1,440 | `594d32a6701d` |
| Target | NOT | 2026-12-08 | spot | klines/1m | NOTUSDT | downloaded | `binance/spot/klines/NOTUSDT/1m/NOTUSDT-1m-2026-12-08.zip` | NOTUSDT-1m-2026-12-08.csv | 25,383 | 1,440 | `9e31edc6263f` |
| Target | POWER | 2026-12-08 | futures/um | aggTrades | POWERUSDT | downloaded | `binance/futures/um/aggTrades/POWERUSDT/POWERUSDT-aggTrades-2026-12-08.zip` | POWERUSDT-aggTrades-2026-12-08.csv | 37,212,438 | 2,971,298 | `8adf1731ecd3` |
| Target | POWER | 2026-12-08 | futures/um | bookDepth | POWERUSDT | downloaded | `binance/futures/um/bookDepth/POWERUSDT/POWERUSDT-bookDepth-2026-12-08.zip` | POWERUSDT-bookDepth-2026-12-08.csv | 507,888 | 34,560 | `a3595b458789` |
| Target | POWER | 2026-12-08 | futures/um | klines/1m | POWERUSDT | downloaded | `binance/futures/um/klines/POWERUSDT/1m/POWERUSDT-1m-2026-12-08.zip` | POWERUSDT-1m-2026-12-08.csv | 61,339 | 1,440 | `3c042304899f` |
| Target | SENT | 2026-12-08 | futures/um | aggTrades | SENTUSDT | downloaded | `binance/futures/um/aggTrades/SENTUSDT/SENTUSDT-aggTrades-2026-12-08.zip` | SENTUSDT-aggTrades-2026-12-08.csv | 458,012 | 29,955 | `7fdfd9502a45` |
| Target | SENT | 2026-12-08 | futures/um | bookDepth | SENTUSDT | downloaded | `binance/futures/um/bookDepth/SENTUSDT/SENTUSDT-bookDepth-2026-12-08.zip` | SENTUSDT-bookDepth-2026-12-08.csv | 521,160 | 34,560 | `8d66b59afd5d` |
| Target | SENT | 2026-12-08 | futures/um | klines/1m | SENTUSDT | downloaded | `binance/futures/um/klines/SENTUSDT/1m/SENTUSDT-1m-2026-12-08.zip` | SENTUSDT-1m-2026-12-08.csv | 49,436 | 1,440 | `d3402fc91e97` |
| Target | SENT | 2026-12-08 | spot | aggTrades | SENTTRY | downloaded | `binance/spot/aggTrades/SENTTRY/SENTTRY-aggTrades-2026-12-08.zip` | SENTTRY-aggTrades-2026-12-08.csv | 196,269 | 13,119 | `ef45836c7f43` |
| Target | SENT | 2026-12-08 | spot | aggTrades | SENTUSDC | downloaded | `binance/spot/aggTrades/SENTUSDC/SENTUSDC-aggTrades-2026-12-08.zip` | SENTUSDC-aggTrades-2026-12-08.csv | 23,705 | 1,448 | `413efc24b0e2` |
| Target | SENT | 2026-12-08 | spot | aggTrades | SENTUSDT | downloaded | `binance/spot/aggTrades/SENTUSDT/SENTUSDT-aggTrades-2026-12-08.zip` | SENTUSDT-aggTrades-2026-12-08.csv | 345,703 | 21,886 | `f5dfb2e57063` |
| Target | SENT | 2026-12-08 | spot | klines/1m | SENTTRY | downloaded | `binance/spot/klines/SENTTRY/1m/SENTTRY-1m-2026-12-08.zip` | SENTTRY-1m-2026-12-08.csv | 37,747 | 1,440 | `463345a2409f` |
| Target | SENT | 2026-12-08 | spot | klines/1m | SENTUSDC | downloaded | `binance/spot/klines/SENTUSDC/1m/SENTUSDC-1m-2026-12-08.zip` | SENTUSDC-1m-2026-12-08.csv | 19,525 | 1,440 | `af4250e408e1` |
| Target | SENT | 2026-12-08 | spot | klines/1m | SENTUSDT | downloaded | `binance/spot/klines/SENTUSDT/1m/SENTUSDT-1m-2026-12-08.zip` | SENTUSDT-1m-2026-12-08.csv | 43,392 | 1,440 | `253cd6899703` |
| Control | 1000SHIB | 2026-12-08 | futures/um | aggTrades | 1000SHIBUSDT | downloaded | `binance/futures/um/aggTrades/1000SHIBUSDT/1000SHIBUSDT-aggTrades-2026-12-08.zip` | 1000SHIBUSDT-aggTrades-2026-12-08.csv | 685,793 | 43,071 | `c4fd3aca157a` |
| Control | 1000SHIB | 2026-12-08 | futures/um | bookDepth | 1000SHIBUSDT | downloaded | `binance/futures/um/bookDepth/1000SHIBUSDT/1000SHIBUSDT-bookDepth-2026-12-08.zip` | 1000SHIBUSDT-bookDepth-2026-12-08.csv | 596,945 | 34,560 | `786f1744e28d` |
| Control | 1000SHIB | 2026-12-08 | futures/um | klines/1m | 1000SHIBUSDT | downloaded | `binance/futures/um/klines/1000SHIBUSDT/1m/1000SHIBUSDT-1m-2026-12-08.zip` | 1000SHIBUSDT-1m-2026-12-08.csv | 52,058 | 1,440 | `b15232d0fcc9` |
| Control | 1000SHIB | 2026-12-08 | spot | aggTrades | 1000SHIBUSDT | HTTP 404 (NoSuchKey) | `binance/spot/aggTrades/1000SHIBUSDT/1000SHIBUSDT-aggTrades-2026-12-08.zip` | — | — | — | — |
| Control | 1000SHIB | 2026-12-08 | spot | klines/1m | 1000SHIBUSDT | HTTP 404 (NoSuchKey) | `binance/spot/klines/1000SHIBUSDT/1m/1000SHIBUSDT-1m-2026-12-08.zip` | — | — | — | — |
| Control | A | 2026-12-08 | futures/um | aggTrades | AUSDT | downloaded | `binance/futures/um/aggTrades/AUSDT/AUSDT-aggTrades-2026-12-08.zip` | AUSDT-aggTrades-2026-12-08.csv | 456,042 | 30,940 | `7c90646b14aa` |
| Control | A | 2026-12-08 | futures/um | bookDepth | AUSDT | downloaded | `binance/futures/um/bookDepth/AUSDT/AUSDT-bookDepth-2026-12-08.zip` | AUSDT-bookDepth-2026-12-08.csv | 515,756 | 34,560 | `0df6a8a6c081` |
| Control | A | 2026-12-08 | futures/um | klines/1m | AUSDT | downloaded | `binance/futures/um/klines/AUSDT/1m/AUSDT-1m-2026-12-08.zip` | AUSDT-1m-2026-12-08.csv | 48,527 | 1,440 | `e4d550805189` |
| Control | A | 2026-12-08 | spot | aggTrades | AUSDT | downloaded | `binance/spot/aggTrades/AUSDT/AUSDT-aggTrades-2026-12-08.zip` | AUSDT-aggTrades-2026-12-08.csv | 65,723 | 4,327 | `cb702ae719e6` |
| Control | A | 2026-12-08 | spot | klines/1m | AUSDT | downloaded | `binance/spot/klines/AUSDT/1m/AUSDT-1m-2026-12-08.zip` | AUSDT-1m-2026-12-08.csv | 24,342 | 1,440 | `d234ce1f33ba` |
| Control | ASTER | 2026-12-08 | futures/um | aggTrades | ASTERUSDT | downloaded | `binance/futures/um/aggTrades/ASTERUSDT/ASTERUSDT-aggTrades-2026-12-08.zip` | ASTERUSDT-aggTrades-2026-12-08.csv | 688,137 | 47,360 | `e38943ed856b` |
| Control | ASTER | 2026-12-08 | futures/um | bookDepth | ASTERUSDT | downloaded | `binance/futures/um/bookDepth/ASTERUSDT/ASTERUSDT-bookDepth-2026-12-08.zip` | ASTERUSDT-bookDepth-2026-12-08.csv | 503,237 | 34,560 | `b88820ca51af` |
| Control | ASTER | 2026-12-08 | futures/um | klines/1m | ASTERUSDT | downloaded | `binance/futures/um/klines/ASTERUSDT/1m/ASTERUSDT-1m-2026-12-08.zip` | ASTERUSDT-1m-2026-12-08.csv | 47,558 | 1,440 | `579be5d5a903` |
| Control | ASTER | 2026-12-08 | spot | aggTrades | ASTERUSDT | downloaded | `binance/spot/aggTrades/ASTERUSDT/ASTERUSDT-aggTrades-2026-12-08.zip` | ASTERUSDT-aggTrades-2026-12-08.csv | 540,115 | 33,810 | `88525dc5dfdf` |
| Control | ASTER | 2026-12-08 | spot | klines/1m | ASTERUSDT | downloaded | `binance/spot/klines/ASTERUSDT/1m/ASTERUSDT-1m-2026-12-08.zip` | ASTERUSDT-1m-2026-12-08.csv | 51,470 | 1,440 | `1aad162a1348` |
| Control | AVNT | 2026-12-08 | futures/um | aggTrades | AVNTUSDT | downloaded | `binance/futures/um/aggTrades/AVNTUSDT/AVNTUSDT-aggTrades-2026-12-08.zip` | AVNTUSDT-aggTrades-2026-12-08.csv | 388,960 | 27,172 | `2acf00c0084f` |
| Control | AVNT | 2026-12-08 | futures/um | bookDepth | AVNTUSDT | downloaded | `binance/futures/um/bookDepth/AVNTUSDT/AVNTUSDT-bookDepth-2026-12-08.zip` | AVNTUSDT-bookDepth-2026-12-08.csv | 501,085 | 34,560 | `c402ff47ac82` |
| Control | AVNT | 2026-12-08 | futures/um | klines/1m | AVNTUSDT | downloaded | `binance/futures/um/klines/AVNTUSDT/1m/AVNTUSDT-1m-2026-12-08.zip` | AVNTUSDT-1m-2026-12-08.csv | 46,996 | 1,440 | `210fdf939e30` |
| Control | AVNT | 2026-12-08 | spot | aggTrades | AVNTUSDT | downloaded | `binance/spot/aggTrades/AVNTUSDT/AVNTUSDT-aggTrades-2026-12-08.zip` | AVNTUSDT-aggTrades-2026-12-08.csv | 19,671 | 1,063 | `7020cae7a1fa` |
| Control | AVNT | 2026-12-08 | spot | klines/1m | AVNTUSDT | downloaded | `binance/spot/klines/AVNTUSDT/1m/AVNTUSDT-1m-2026-12-08.zip` | AVNTUSDT-1m-2026-12-08.csv | 18,249 | 1,440 | `f3ca247d8151` |
| Control | BCH | 2026-12-08 | futures/um | aggTrades | BCHUSDT | downloaded | `binance/futures/um/aggTrades/BCHUSDT/BCHUSDT-aggTrades-2026-12-08.zip` | BCHUSDT-aggTrades-2026-12-08.csv | 2,212,847 | 148,922 | `813faba1e119` |
| Control | BCH | 2026-12-08 | futures/um | bookDepth | BCHUSDT | downloaded | `binance/futures/um/bookDepth/BCHUSDT/BCHUSDT-bookDepth-2026-12-08.zip` | BCHUSDT-bookDepth-2026-12-08.csv | 557,629 | 34,560 | `bdadecc5256d` |
| Control | BCH | 2026-12-08 | futures/um | klines/1m | BCHUSDT | downloaded | `binance/futures/um/klines/BCHUSDT/1m/BCHUSDT-1m-2026-12-08.zip` | BCHUSDT-1m-2026-12-08.csv | 54,290 | 1,440 | `c93716bcd460` |
| Control | BCH | 2026-12-08 | spot | aggTrades | BCHUSDT | downloaded | `binance/spot/aggTrades/BCHUSDT/BCHUSDT-aggTrades-2026-12-08.zip` | BCHUSDT-aggTrades-2026-12-08.csv | 322,308 | 18,275 | `684961b5680a` |
| Control | BCH | 2026-12-08 | spot | klines/1m | BCHUSDT | downloaded | `binance/spot/klines/BCHUSDT/1m/BCHUSDT-1m-2026-12-08.zip` | BCHUSDT-1m-2026-12-08.csv | 45,289 | 1,440 | `a985e0a495e6` |
| Control | C | 2026-12-08 | futures/um | aggTrades | CUSDT | downloaded | `binance/futures/um/aggTrades/CUSDT/CUSDT-aggTrades-2026-12-08.zip` | CUSDT-aggTrades-2026-12-08.csv | 249,439 | 17,580 | `3e8ff5dd0bcf` |
| Control | C | 2026-12-08 | futures/um | bookDepth | CUSDT | downloaded | `binance/futures/um/bookDepth/CUSDT/CUSDT-bookDepth-2026-12-08.zip` | CUSDT-bookDepth-2026-12-08.csv | 488,997 | 34,560 | `db019abffd2f` |
| Control | C | 2026-12-08 | futures/um | klines/1m | CUSDT | downloaded | `binance/futures/um/klines/CUSDT/1m/CUSDT-1m-2026-12-08.zip` | CUSDT-1m-2026-12-08.csv | 43,726 | 1,440 | `a1ac4ff9d6b2` |
| Control | C | 2026-12-08 | spot | aggTrades | CUSDT | downloaded | `binance/spot/aggTrades/CUSDT/CUSDT-aggTrades-2026-12-08.zip` | CUSDT-aggTrades-2026-12-08.csv | 25,002 | 1,403 | `0627e18a00ca` |
| Control | C | 2026-12-08 | spot | klines/1m | CUSDT | downloaded | `binance/spot/klines/CUSDT/1m/CUSDT-1m-2026-12-08.zip` | CUSDT-1m-2026-12-08.csv | 20,975 | 1,440 | `d57055554c29` |
| Control | CAKE | 2026-12-08 | futures/um | aggTrades | CAKEUSDT | downloaded | `binance/futures/um/aggTrades/CAKEUSDT/CAKEUSDT-aggTrades-2026-12-08.zip` | CAKEUSDT-aggTrades-2026-12-08.csv | 585,058 | 42,469 | `3b5e21ad93d3` |
| Control | CAKE | 2026-12-08 | futures/um | bookDepth | CAKEUSDT | downloaded | `binance/futures/um/bookDepth/CAKEUSDT/CAKEUSDT-bookDepth-2026-12-08.zip` | CAKEUSDT-bookDepth-2026-12-08.csv | 482,403 | 34,560 | `164cfed2882c` |
| Control | CAKE | 2026-12-08 | futures/um | klines/1m | CAKEUSDT | downloaded | `binance/futures/um/klines/CAKEUSDT/1m/CAKEUSDT-1m-2026-12-08.zip` | CAKEUSDT-1m-2026-12-08.csv | 45,887 | 1,440 | `6857062cb2cc` |
| Control | CAKE | 2026-12-08 | spot | aggTrades | CAKEUSDT | downloaded | `binance/spot/aggTrades/CAKEUSDT/CAKEUSDT-aggTrades-2026-12-08.zip` | CAKEUSDT-aggTrades-2026-12-08.csv | 195,343 | 11,111 | `82ed15dff72e` |
| Control | CAKE | 2026-12-08 | spot | klines/1m | CAKEUSDT | downloaded | `binance/spot/klines/CAKEUSDT/1m/CAKEUSDT-1m-2026-12-08.zip` | CAKEUSDT-1m-2026-12-08.csv | 44,171 | 1,440 | `b476b74622da` |
| Control | ENJ | 2026-12-08 | futures/um | aggTrades | ENJUSDT | downloaded | `binance/futures/um/aggTrades/ENJUSDT/ENJUSDT-aggTrades-2026-12-08.zip` | ENJUSDT-aggTrades-2026-12-08.csv | 139,009 | 8,952 | `38df80a7a5dc` |
| Control | ENJ | 2026-12-08 | futures/um | bookDepth | ENJUSDT | downloaded | `binance/futures/um/bookDepth/ENJUSDT/ENJUSDT-bookDepth-2026-12-08.zip` | ENJUSDT-bookDepth-2026-12-08.csv | 515,671 | 34,560 | `302d08efb249` |
| Control | ENJ | 2026-12-08 | futures/um | klines/1m | ENJUSDT | downloaded | `binance/futures/um/klines/ENJUSDT/1m/ENJUSDT-1m-2026-12-08.zip` | ENJUSDT-1m-2026-12-08.csv | 38,966 | 1,440 | `5b41604432fe` |
| Control | ENJ | 2026-12-08 | spot | aggTrades | ENJUSDT | downloaded | `binance/spot/aggTrades/ENJUSDT/ENJUSDT-aggTrades-2026-12-08.zip` | ENJUSDT-aggTrades-2026-12-08.csv | 84,389 | 5,249 | `8a78554e1ae4` |
| Control | ENJ | 2026-12-08 | spot | klines/1m | ENJUSDT | downloaded | `binance/spot/klines/ENJUSDT/1m/ENJUSDT-1m-2026-12-08.zip` | ENJUSDT-1m-2026-12-08.csv | 28,250 | 1,440 | `8b244c7d2ffe` |
| Control | GAS | 2026-12-08 | futures/um | aggTrades | GASUSDT | downloaded | `binance/futures/um/aggTrades/GASUSDT/GASUSDT-aggTrades-2026-12-08.zip` | GASUSDT-aggTrades-2026-12-08.csv | 75,532 | 5,025 | `0a6ed43080ce` |
| Control | GAS | 2026-12-08 | futures/um | bookDepth | GASUSDT | downloaded | `binance/futures/um/bookDepth/GASUSDT/GASUSDT-bookDepth-2026-12-08.zip` | GASUSDT-bookDepth-2026-12-08.csv | 463,336 | 34,560 | `e6dad5467cfc` |
| Control | GAS | 2026-12-08 | futures/um | klines/1m | GASUSDT | downloaded | `binance/futures/um/klines/GASUSDT/1m/GASUSDT-1m-2026-12-08.zip` | GASUSDT-1m-2026-12-08.csv | 32,947 | 1,440 | `d33274e2080d` |
| Control | GAS | 2026-12-08 | spot | aggTrades | GASUSDT | downloaded | `binance/spot/aggTrades/GASUSDT/GASUSDT-aggTrades-2026-12-08.zip` | GASUSDT-aggTrades-2026-12-08.csv | 18,052 | 1,061 | `db5f5653a24e` |
| Control | GAS | 2026-12-08 | spot | klines/1m | GASUSDT | downloaded | `binance/spot/klines/GASUSDT/1m/GASUSDT-1m-2026-12-08.zip` | GASUSDT-1m-2026-12-08.csv | 17,460 | 1,440 | `6357c19a9e59` |
| Control | HIVE | 2026-12-08 | futures/um | aggTrades | HIVEUSDT | downloaded | `binance/futures/um/aggTrades/HIVEUSDT/HIVEUSDT-aggTrades-2026-12-08.zip` | HIVEUSDT-aggTrades-2026-12-08.csv | 121,150 | 8,004 | `f0817b4b50b7` |
| Control | HIVE | 2026-12-08 | futures/um | bookDepth | HIVEUSDT | downloaded | `binance/futures/um/bookDepth/HIVEUSDT/HIVEUSDT-bookDepth-2026-12-08.zip` | HIVEUSDT-bookDepth-2026-12-08.csv | 490,558 | 34,560 | `53f952da354a` |
| Control | HIVE | 2026-12-08 | futures/um | klines/1m | HIVEUSDT | downloaded | `binance/futures/um/klines/HIVEUSDT/1m/HIVEUSDT-1m-2026-12-08.zip` | HIVEUSDT-1m-2026-12-08.csv | 39,074 | 1,440 | `567e0c290aec` |
| Control | HIVE | 2026-12-08 | spot | aggTrades | HIVEUSDT | downloaded | `binance/spot/aggTrades/HIVEUSDT/HIVEUSDT-aggTrades-2026-12-08.zip` | HIVEUSDT-aggTrades-2026-12-08.csv | 15,625 | 1,023 | `f7392c0f54b9` |
| Control | HIVE | 2026-12-08 | spot | klines/1m | HIVEUSDT | downloaded | `binance/spot/klines/HIVEUSDT/1m/HIVEUSDT-1m-2026-12-08.zip` | HIVEUSDT-1m-2026-12-08.csv | 14,286 | 1,440 | `dd6b67391387` |
| Control | ID | 2026-12-08 | futures/um | aggTrades | IDUSDT | downloaded | `binance/futures/um/aggTrades/IDUSDT/IDUSDT-aggTrades-2026-12-08.zip` | IDUSDT-aggTrades-2026-12-08.csv | 140,359 | 8,880 | `a5038dbf8ca7` |
| Control | ID | 2026-12-08 | futures/um | bookDepth | IDUSDT | downloaded | `binance/futures/um/bookDepth/IDUSDT/IDUSDT-bookDepth-2026-12-08.zip` | IDUSDT-bookDepth-2026-12-08.csv | 512,743 | 34,560 | `8f1c1460e4d8` |
| Control | ID | 2026-12-08 | futures/um | klines/1m | IDUSDT | downloaded | `binance/futures/um/klines/IDUSDT/1m/IDUSDT-1m-2026-12-08.zip` | IDUSDT-1m-2026-12-08.csv | 40,963 | 1,440 | `d3145cd9b48a` |
| Control | ID | 2026-12-08 | spot | aggTrades | IDUSDT | downloaded | `binance/spot/aggTrades/IDUSDT/IDUSDT-aggTrades-2026-12-08.zip` | IDUSDT-aggTrades-2026-12-08.csv | 34,935 | 2,378 | `9e80d5b73eb0` |
| Control | ID | 2026-12-08 | spot | klines/1m | IDUSDT | downloaded | `binance/spot/klines/IDUSDT/1m/IDUSDT-1m-2026-12-08.zip` | IDUSDT-1m-2026-12-08.csv | 16,898 | 1,440 | `980dcf805e49` |
| Control | IOST | 2026-12-08 | futures/um | aggTrades | IOSTUSDT | downloaded | `binance/futures/um/aggTrades/IOSTUSDT/IOSTUSDT-aggTrades-2026-12-08.zip` | IOSTUSDT-aggTrades-2026-12-08.csv | 420,446 | 25,977 | `778edd0a44ed` |
| Control | IOST | 2026-12-08 | futures/um | bookDepth | IOSTUSDT | downloaded | `binance/futures/um/bookDepth/IOSTUSDT/IOSTUSDT-bookDepth-2026-12-08.zip` | IOSTUSDT-bookDepth-2026-12-08.csv | 583,195 | 34,560 | `c4d6392c1688` |
| Control | IOST | 2026-12-08 | futures/um | klines/1m | IOSTUSDT | downloaded | `binance/futures/um/klines/IOSTUSDT/1m/IOSTUSDT-1m-2026-12-08.zip` | IOSTUSDT-1m-2026-12-08.csv | 54,112 | 1,440 | `d9e5da36b635` |
| Control | IOST | 2026-12-08 | spot | aggTrades | IOSTUSDT | downloaded | `binance/spot/aggTrades/IOSTUSDT/IOSTUSDT-aggTrades-2026-12-08.zip` | IOSTUSDT-aggTrades-2026-12-08.csv | 52,984 | 3,050 | `afa84b62fc3b` |
| Control | IOST | 2026-12-08 | spot | klines/1m | IOSTUSDT | downloaded | `binance/spot/klines/IOSTUSDT/1m/IOSTUSDT-1m-2026-12-08.zip` | IOSTUSDT-1m-2026-12-08.csv | 26,194 | 1,440 | `372bc864804e` |
| Control | JST | 2026-12-08 | futures/um | aggTrades | JSTUSDT | downloaded | `binance/futures/um/aggTrades/JSTUSDT/JSTUSDT-aggTrades-2026-12-08.zip` | JSTUSDT-aggTrades-2026-12-08.csv | 432,489 | 29,967 | `167b5e490e24` |
| Control | JST | 2026-12-08 | futures/um | bookDepth | JSTUSDT | downloaded | `binance/futures/um/bookDepth/JSTUSDT/JSTUSDT-bookDepth-2026-12-08.zip` | JSTUSDT-bookDepth-2026-12-08.csv | 506,241 | 34,560 | `31816df395d7` |
| Control | JST | 2026-12-08 | futures/um | klines/1m | JSTUSDT | downloaded | `binance/futures/um/klines/JSTUSDT/1m/JSTUSDT-1m-2026-12-08.zip` | JSTUSDT-1m-2026-12-08.csv | 48,172 | 1,440 | `349d8e6440fe` |
| Control | JST | 2026-12-08 | spot | aggTrades | JSTUSDT | downloaded | `binance/spot/aggTrades/JSTUSDT/JSTUSDT-aggTrades-2026-12-08.zip` | JSTUSDT-aggTrades-2026-12-08.csv | 596,470 | 39,633 | `bfae7f647c8c` |
| Control | JST | 2026-12-08 | spot | klines/1m | JSTUSDT | downloaded | `binance/spot/klines/JSTUSDT/1m/JSTUSDT-1m-2026-12-08.zip` | JSTUSDT-1m-2026-12-08.csv | 47,700 | 1,440 | `c6230d2f625d` |
| Control | KAVA | 2026-12-08 | futures/um | aggTrades | KAVAUSDT | downloaded | `binance/futures/um/aggTrades/KAVAUSDT/KAVAUSDT-aggTrades-2026-12-08.zip` | KAVAUSDT-aggTrades-2026-12-08.csv | 382,230 | 24,252 | `ab851e659b38` |
| Control | KAVA | 2026-12-08 | futures/um | bookDepth | KAVAUSDT | downloaded | `binance/futures/um/bookDepth/KAVAUSDT/KAVAUSDT-bookDepth-2026-12-08.zip` | KAVAUSDT-bookDepth-2026-12-08.csv | 549,802 | 34,560 | `bd3fef67994a` |
| Control | KAVA | 2026-12-08 | futures/um | klines/1m | KAVAUSDT | downloaded | `binance/futures/um/klines/KAVAUSDT/1m/KAVAUSDT-1m-2026-12-08.zip` | KAVAUSDT-1m-2026-12-08.csv | 49,364 | 1,440 | `2087c874b71f` |
| Control | KAVA | 2026-12-08 | spot | aggTrades | KAVAUSDT | downloaded | `binance/spot/aggTrades/KAVAUSDT/KAVAUSDT-aggTrades-2026-12-08.zip` | KAVAUSDT-aggTrades-2026-12-08.csv | 57,245 | 3,251 | `4b7e79d9a9b5` |
| Control | KAVA | 2026-12-08 | spot | klines/1m | KAVAUSDT | downloaded | `binance/spot/klines/KAVAUSDT/1m/KAVAUSDT-1m-2026-12-08.zip` | KAVAUSDT-1m-2026-12-08.csv | 25,923 | 1,440 | `bff44693436a` |
| Control | KNC | 2026-12-08 | futures/um | aggTrades | KNCUSDT | downloaded | `binance/futures/um/aggTrades/KNCUSDT/KNCUSDT-aggTrades-2026-12-08.zip` | KNCUSDT-aggTrades-2026-12-08.csv | 75,615 | 5,006 | `be9b23fdb412` |
| Control | KNC | 2026-12-08 | futures/um | bookDepth | KNCUSDT | downloaded | `binance/futures/um/bookDepth/KNCUSDT/KNCUSDT-bookDepth-2026-12-08.zip` | KNCUSDT-bookDepth-2026-12-08.csv | 464,851 | 34,560 | `1672102ae9b1` |
| Control | KNC | 2026-12-08 | futures/um | klines/1m | KNCUSDT | downloaded | `binance/futures/um/klines/KNCUSDT/1m/KNCUSDT-1m-2026-12-08.zip` | KNCUSDT-1m-2026-12-08.csv | 31,747 | 1,440 | `fb7b850dccee` |
| Control | KNC | 2026-12-08 | spot | aggTrades | KNCUSDT | downloaded | `binance/spot/aggTrades/KNCUSDT/KNCUSDT-aggTrades-2026-12-08.zip` | KNCUSDT-aggTrades-2026-12-08.csv | 24,480 | 1,418 | `ba57e7faed7b` |
| Control | KNC | 2026-12-08 | spot | klines/1m | KNCUSDT | downloaded | `binance/spot/klines/KNCUSDT/1m/KNCUSDT-1m-2026-12-08.zip` | KNCUSDT-1m-2026-12-08.csv | 18,160 | 1,440 | `864a282b5d81` |
| Control | LAYER | 2026-12-08 | futures/um | aggTrades | LAYERUSDT | downloaded | `binance/futures/um/aggTrades/LAYERUSDT/LAYERUSDT-aggTrades-2026-12-08.zip` | LAYERUSDT-aggTrades-2026-12-08.csv | 243,769 | 16,936 | `b4562fc1750d` |
| Control | LAYER | 2026-12-08 | futures/um | bookDepth | LAYERUSDT | downloaded | `binance/futures/um/bookDepth/LAYERUSDT/LAYERUSDT-bookDepth-2026-12-08.zip` | LAYERUSDT-bookDepth-2026-12-08.csv | 543,774 | 34,560 | `eb941776cb17` |
| Control | LAYER | 2026-12-08 | futures/um | klines/1m | LAYERUSDT | downloaded | `binance/futures/um/klines/LAYERUSDT/1m/LAYERUSDT-1m-2026-12-08.zip` | LAYERUSDT-1m-2026-12-08.csv | 46,225 | 1,440 | `c9839bb40023` |
| Control | LAYER | 2026-12-08 | spot | aggTrades | LAYERUSDT | downloaded | `binance/spot/aggTrades/LAYERUSDT/LAYERUSDT-aggTrades-2026-12-08.zip` | LAYERUSDT-aggTrades-2026-12-08.csv | 44,035 | 2,519 | `cbdcde66d59b` |
| Control | LAYER | 2026-12-08 | spot | klines/1m | LAYERUSDT | downloaded | `binance/spot/klines/LAYERUSDT/1m/LAYERUSDT-1m-2026-12-08.zip` | LAYERUSDT-1m-2026-12-08.csv | 28,631 | 1,440 | `baf95faf8dd3` |
| Control | MOVE | 2026-12-08 | futures/um | aggTrades | MOVEUSDT | downloaded | `binance/futures/um/aggTrades/MOVEUSDT/MOVEUSDT-aggTrades-2026-12-08.zip` | MOVEUSDT-aggTrades-2026-12-08.csv | 367,443 | 23,625 | `5112fa55f2f6` |
| Control | MOVE | 2026-12-08 | futures/um | bookDepth | MOVEUSDT | downloaded | `binance/futures/um/bookDepth/MOVEUSDT/MOVEUSDT-bookDepth-2026-12-08.zip` | MOVEUSDT-bookDepth-2026-12-08.csv | 536,248 | 34,560 | `d677d3602dee` |
| Control | MOVE | 2026-12-08 | futures/um | klines/1m | MOVEUSDT | downloaded | `binance/futures/um/klines/MOVEUSDT/1m/MOVEUSDT-1m-2026-12-08.zip` | MOVEUSDT-1m-2026-12-08.csv | 49,797 | 1,440 | `792bf971efa6` |
| Control | MOVE | 2026-12-08 | spot | aggTrades | MOVEUSDT | downloaded | `binance/spot/aggTrades/MOVEUSDT/MOVEUSDT-aggTrades-2026-12-08.zip` | MOVEUSDT-aggTrades-2026-12-08.csv | 106,068 | 5,822 | `d60e7937aa64` |
| Control | MOVE | 2026-12-08 | spot | klines/1m | MOVEUSDT | downloaded | `binance/spot/klines/MOVEUSDT/1m/MOVEUSDT-1m-2026-12-08.zip` | MOVEUSDT-1m-2026-12-08.csv | 40,604 | 1,440 | `66415403979d` |
| Control | ONT | 2026-12-08 | futures/um | aggTrades | ONTUSDT | downloaded | `binance/futures/um/aggTrades/ONTUSDT/ONTUSDT-aggTrades-2026-12-08.zip` | ONTUSDT-aggTrades-2026-12-08.csv | 167,410 | 10,421 | `657d454d3631` |
| Control | ONT | 2026-12-08 | futures/um | bookDepth | ONTUSDT | downloaded | `binance/futures/um/bookDepth/ONTUSDT/ONTUSDT-bookDepth-2026-12-08.zip` | ONTUSDT-bookDepth-2026-12-08.csv | 546,695 | 34,560 | `06879a248167` |
| Control | ONT | 2026-12-08 | futures/um | klines/1m | ONTUSDT | downloaded | `binance/futures/um/klines/ONTUSDT/1m/ONTUSDT-1m-2026-12-08.zip` | ONTUSDT-1m-2026-12-08.csv | 45,050 | 1,440 | `ad7921c15a8a` |
| Control | ONT | 2026-12-08 | spot | aggTrades | ONTUSDT | downloaded | `binance/spot/aggTrades/ONTUSDT/ONTUSDT-aggTrades-2026-12-08.zip` | ONTUSDT-aggTrades-2026-12-08.csv | 26,580 | 1,510 | `85e8f18e7daf` |
| Control | ONT | 2026-12-08 | spot | klines/1m | ONTUSDT | downloaded | `binance/spot/klines/ONTUSDT/1m/ONTUSDT-1m-2026-12-08.zip` | ONTUSDT-1m-2026-12-08.csv | 21,290 | 1,440 | `c8efde440dea` |
| Control | PAXG | 2026-12-08 | futures/um | aggTrades | PAXGUSDT | downloaded | `binance/futures/um/aggTrades/PAXGUSDT/PAXGUSDT-aggTrades-2026-12-08.zip` | PAXGUSDT-aggTrades-2026-12-08.csv | 801,977 | 57,010 | `42d868e612b5` |
| Control | PAXG | 2026-12-08 | futures/um | bookDepth | PAXGUSDT | downloaded | `binance/futures/um/bookDepth/PAXGUSDT/PAXGUSDT-bookDepth-2026-12-08.zip` | PAXGUSDT-bookDepth-2026-12-08.csv | 529,565 | 34,560 | `b3055c96cd66` |
| Control | PAXG | 2026-12-08 | futures/um | klines/1m | PAXGUSDT | downloaded | `binance/futures/um/klines/PAXGUSDT/1m/PAXGUSDT-1m-2026-12-08.zip` | PAXGUSDT-1m-2026-12-08.csv | 54,465 | 1,440 | `3a388a4a3925` |
| Control | PAXG | 2026-12-08 | spot | aggTrades | PAXGUSDT | downloaded | `binance/spot/aggTrades/PAXGUSDT/PAXGUSDT-aggTrades-2026-12-08.zip` | PAXGUSDT-aggTrades-2026-12-08.csv | 736,841 | 51,104 | `0f42886b967d` |
| Control | PAXG | 2026-12-08 | spot | klines/1m | PAXGUSDT | downloaded | `binance/spot/klines/PAXGUSDT/1m/PAXGUSDT-1m-2026-12-08.zip` | PAXGUSDT-1m-2026-12-08.csv | 52,611 | 1,440 | `c5d0a379ce08` |
| Control | PEOPLE | 2026-12-08 | futures/um | aggTrades | PEOPLEUSDT | downloaded | `binance/futures/um/aggTrades/PEOPLEUSDT/PEOPLEUSDT-aggTrades-2026-12-08.zip` | PEOPLEUSDT-aggTrades-2026-12-08.csv | 352,611 | 22,879 | `ee12bc82ff3f` |
| Control | PEOPLE | 2026-12-08 | futures/um | bookDepth | PEOPLEUSDT | downloaded | `binance/futures/um/bookDepth/PEOPLEUSDT/PEOPLEUSDT-bookDepth-2026-12-08.zip` | PEOPLEUSDT-bookDepth-2026-12-08.csv | 547,806 | 34,560 | `9aa1af156aba` |
| Control | PEOPLE | 2026-12-08 | futures/um | klines/1m | PEOPLEUSDT | downloaded | `binance/futures/um/klines/PEOPLEUSDT/1m/PEOPLEUSDT-1m-2026-12-08.zip` | PEOPLEUSDT-1m-2026-12-08.csv | 49,130 | 1,440 | `20922476fb57` |
| Control | PEOPLE | 2026-12-08 | spot | aggTrades | PEOPLEUSDT | downloaded | `binance/spot/aggTrades/PEOPLEUSDT/PEOPLEUSDT-aggTrades-2026-12-08.zip` | PEOPLEUSDT-aggTrades-2026-12-08.csv | 16,057 | 942 | `5ec775727010` |
| Control | PEOPLE | 2026-12-08 | spot | klines/1m | PEOPLEUSDT | downloaded | `binance/spot/klines/PEOPLEUSDT/1m/PEOPLEUSDT-1m-2026-12-08.zip` | PEOPLEUSDT-1m-2026-12-08.csv | 16,776 | 1,440 | `0cea9c8309a5` |
| Control | POLYX | 2026-12-08 | futures/um | aggTrades | POLYXUSDT | downloaded | `binance/futures/um/aggTrades/POLYXUSDT/POLYXUSDT-aggTrades-2026-12-08.zip` | POLYXUSDT-aggTrades-2026-12-08.csv | 148,763 | 9,943 | `e2b97db381bf` |
| Control | POLYX | 2026-12-08 | futures/um | bookDepth | POLYXUSDT | downloaded | `binance/futures/um/bookDepth/POLYXUSDT/POLYXUSDT-bookDepth-2026-12-08.zip` | POLYXUSDT-bookDepth-2026-12-08.csv | 504,504 | 34,560 | `2115565b0a29` |
| Control | POLYX | 2026-12-08 | futures/um | klines/1m | POLYXUSDT | downloaded | `binance/futures/um/klines/POLYXUSDT/1m/POLYXUSDT-1m-2026-12-08.zip` | POLYXUSDT-1m-2026-12-08.csv | 38,625 | 1,440 | `1e28a80a3e24` |
| Control | POLYX | 2026-12-08 | spot | aggTrades | POLYXUSDT | downloaded | `binance/spot/aggTrades/POLYXUSDT/POLYXUSDT-aggTrades-2026-12-08.zip` | POLYXUSDT-aggTrades-2026-12-08.csv | 30,008 | 1,738 | `88e9ea4a7c3f` |
| Control | POLYX | 2026-12-08 | spot | klines/1m | POLYXUSDT | downloaded | `binance/spot/klines/POLYXUSDT/1m/POLYXUSDT-1m-2026-12-08.zip` | POLYXUSDT-1m-2026-12-08.csv | 19,422 | 1,440 | `46b2b246600d` |
| Control | PUNDIX | 2026-12-08 | futures/um | aggTrades | PUNDIXUSDT | downloaded | `binance/futures/um/aggTrades/PUNDIXUSDT/PUNDIXUSDT-aggTrades-2026-12-08.zip` | PUNDIXUSDT-aggTrades-2026-12-08.csv | 214,690 | 15,708 | `22ca0e7d35bc` |
| Control | PUNDIX | 2026-12-08 | futures/um | bookDepth | PUNDIXUSDT | downloaded | `binance/futures/um/bookDepth/PUNDIXUSDT/PUNDIXUSDT-bookDepth-2026-12-08.zip` | PUNDIXUSDT-bookDepth-2026-12-08.csv | 486,340 | 34,560 | `7ff0923ebcf7` |
| Control | PUNDIX | 2026-12-08 | futures/um | klines/1m | PUNDIXUSDT | downloaded | `binance/futures/um/klines/PUNDIXUSDT/1m/PUNDIXUSDT-1m-2026-12-08.zip` | PUNDIXUSDT-1m-2026-12-08.csv | 41,230 | 1,440 | `8921cccfb33e` |
| Control | PUNDIX | 2026-12-08 | spot | aggTrades | PUNDIXUSDT | downloaded | `binance/spot/aggTrades/PUNDIXUSDT/PUNDIXUSDT-aggTrades-2026-12-08.zip` | PUNDIXUSDT-aggTrades-2026-12-08.csv | 15,757 | 904 | `9262ee51b4d2` |
| Control | PUNDIX | 2026-12-08 | spot | klines/1m | PUNDIXUSDT | downloaded | `binance/spot/klines/PUNDIXUSDT/1m/PUNDIXUSDT-1m-2026-12-08.zip` | PUNDIXUSDT-1m-2026-12-08.csv | 15,726 | 1,440 | `6af42be256a4` |
| Control | STEEM | 2026-12-08 | futures/um | aggTrades | STEEMUSDT | downloaded | `binance/futures/um/aggTrades/STEEMUSDT/STEEMUSDT-aggTrades-2026-12-08.zip` | STEEMUSDT-aggTrades-2026-12-08.csv | 125,802 | 8,407 | `325eeaaf1abd` |
| Control | STEEM | 2026-12-08 | futures/um | bookDepth | STEEMUSDT | downloaded | `binance/futures/um/bookDepth/STEEMUSDT/STEEMUSDT-bookDepth-2026-12-08.zip` | STEEMUSDT-bookDepth-2026-12-08.csv | 484,603 | 34,560 | `ffa1a56db393` |
| Control | STEEM | 2026-12-08 | futures/um | klines/1m | STEEMUSDT | downloaded | `binance/futures/um/klines/STEEMUSDT/1m/STEEMUSDT-1m-2026-12-08.zip` | STEEMUSDT-1m-2026-12-08.csv | 39,138 | 1,440 | `f7c89bd371e0` |
| Control | STEEM | 2026-12-08 | spot | aggTrades | STEEMUSDT | downloaded | `binance/spot/aggTrades/STEEMUSDT/STEEMUSDT-aggTrades-2026-12-08.zip` | STEEMUSDT-aggTrades-2026-12-08.csv | 23,264 | 1,279 | `e5f4ceb5edea` |
| Control | STEEM | 2026-12-08 | spot | klines/1m | STEEMUSDT | downloaded | `binance/spot/klines/STEEMUSDT/1m/STEEMUSDT-1m-2026-12-08.zip` | STEEMUSDT-1m-2026-12-08.csv | 19,960 | 1,440 | `1d7a2d219839` |
| Control | SUN | 2026-12-08 | futures/um | aggTrades | SUNUSDT | downloaded | `binance/futures/um/aggTrades/SUNUSDT/SUNUSDT-aggTrades-2026-12-08.zip` | SUNUSDT-aggTrades-2026-12-08.csv | 123,864 | 8,057 | `983ee0ee85a8` |
| Control | SUN | 2026-12-08 | futures/um | bookDepth | SUNUSDT | downloaded | `binance/futures/um/bookDepth/SUNUSDT/SUNUSDT-bookDepth-2026-12-08.zip` | SUNUSDT-bookDepth-2026-12-08.csv | 518,629 | 34,560 | `b8fefe6622e9` |
| Control | SUN | 2026-12-08 | futures/um | klines/1m | SUNUSDT | downloaded | `binance/futures/um/klines/SUNUSDT/1m/SUNUSDT-1m-2026-12-08.zip` | SUNUSDT-1m-2026-12-08.csv | 38,207 | 1,440 | `8eafbfbf2ff0` |
| Control | SUN | 2026-12-08 | spot | aggTrades | SUNUSDT | downloaded | `binance/spot/aggTrades/SUNUSDT/SUNUSDT-aggTrades-2026-12-08.zip` | SUNUSDT-aggTrades-2026-12-08.csv | 18,180 | 1,043 | `481628475bbb` |
| Control | SUN | 2026-12-08 | spot | klines/1m | SUNUSDT | downloaded | `binance/spot/klines/SUNUSDT/1m/SUNUSDT-1m-2026-12-08.zip` | SUNUSDT-1m-2026-12-08.csv | 16,904 | 1,440 | `fc0afb1cb4d7` |
| Control | TRB | 2026-12-08 | futures/um | aggTrades | TRBUSDT | downloaded | `binance/futures/um/aggTrades/TRBUSDT/TRBUSDT-aggTrades-2026-12-08.zip` | TRBUSDT-aggTrades-2026-12-08.csv | 641,746 | 47,714 | `03d4ab7d0e71` |
| Control | TRB | 2026-12-08 | futures/um | bookDepth | TRBUSDT | downloaded | `binance/futures/um/bookDepth/TRBUSDT/TRBUSDT-bookDepth-2026-12-08.zip` | TRBUSDT-bookDepth-2026-12-08.csv | 463,007 | 34,560 | `a31b13891b1d` |
| Control | TRB | 2026-12-08 | futures/um | klines/1m | TRBUSDT | downloaded | `binance/futures/um/klines/TRBUSDT/1m/TRBUSDT-1m-2026-12-08.zip` | TRBUSDT-1m-2026-12-08.csv | 44,764 | 1,440 | `eb04b7c99f34` |
| Control | TRB | 2026-12-08 | spot | aggTrades | TRBUSDT | downloaded | `binance/spot/aggTrades/TRBUSDT/TRBUSDT-aggTrades-2026-12-08.zip` | TRBUSDT-aggTrades-2026-12-08.csv | 51,912 | 2,922 | `606bb4200439` |
| Control | TRB | 2026-12-08 | spot | klines/1m | TRBUSDT | downloaded | `binance/spot/klines/TRBUSDT/1m/TRBUSDT-1m-2026-12-08.zip` | TRBUSDT-1m-2026-12-08.csv | 25,385 | 1,440 | `789fc307cbd9` |
| Control | TRX | 2026-12-08 | futures/um | aggTrades | TRXUSDT | downloaded | `binance/futures/um/aggTrades/TRXUSDT/TRXUSDT-aggTrades-2026-12-08.zip` | TRXUSDT-aggTrades-2026-12-08.csv | 968,591 | 67,330 | `c718810f9fcb` |
| Control | TRX | 2026-12-08 | futures/um | bookDepth | TRXUSDT | downloaded | `binance/futures/um/bookDepth/TRXUSDT/TRXUSDT-bookDepth-2026-12-08.zip` | TRXUSDT-bookDepth-2026-12-08.csv | 546,936 | 34,560 | `29206fa5612e` |
| Control | TRX | 2026-12-08 | futures/um | klines/1m | TRXUSDT | downloaded | `binance/futures/um/klines/TRXUSDT/1m/TRXUSDT-1m-2026-12-08.zip` | TRXUSDT-1m-2026-12-08.csv | 48,861 | 1,440 | `bf8076df2d91` |
| Control | TRX | 2026-12-08 | spot | aggTrades | TRXUSDT | downloaded | `binance/spot/aggTrades/TRXUSDT/TRXUSDT-aggTrades-2026-12-08.zip` | TRXUSDT-aggTrades-2026-12-08.csv | 966,493 | 56,446 | `925a722e3ec2` |
| Control | TRX | 2026-12-08 | spot | klines/1m | TRXUSDT | downloaded | `binance/spot/klines/TRXUSDT/1m/TRXUSDT-1m-2026-12-08.zip` | TRXUSDT-1m-2026-12-08.csv | 49,024 | 1,440 | `69a17bdae409` |
| Control | TURTLE | 2026-12-08 | futures/um | aggTrades | TURTLEUSDT | downloaded | `binance/futures/um/aggTrades/TURTLEUSDT/TURTLEUSDT-aggTrades-2026-12-08.zip` | TURTLEUSDT-aggTrades-2026-12-08.csv | 166,886 | 10,847 | `aa3427f0addc` |
| Control | TURTLE | 2026-12-08 | futures/um | bookDepth | TURTLEUSDT | downloaded | `binance/futures/um/bookDepth/TURTLEUSDT/TURTLEUSDT-bookDepth-2026-12-08.zip` | TURTLEUSDT-bookDepth-2026-12-08.csv | 487,443 | 34,560 | `d91083b53797` |
| Control | TURTLE | 2026-12-08 | futures/um | klines/1m | TURTLEUSDT | downloaded | `binance/futures/um/klines/TURTLEUSDT/1m/TURTLEUSDT-1m-2026-12-08.zip` | TURTLEUSDT-1m-2026-12-08.csv | 41,792 | 1,440 | `24822a152f2f` |
| Control | TURTLE | 2026-12-08 | spot | aggTrades | TURTLEUSDT | downloaded | `binance/spot/aggTrades/TURTLEUSDT/TURTLEUSDT-aggTrades-2026-12-08.zip` | TURTLEUSDT-aggTrades-2026-12-08.csv | 7,629 | 430 | `657411b39960` |
| Control | TURTLE | 2026-12-08 | spot | klines/1m | TURTLEUSDT | downloaded | `binance/spot/klines/TURTLEUSDT/1m/TURTLEUSDT-1m-2026-12-08.zip` | TURTLEUSDT-1m-2026-12-08.csv | 13,220 | 1,440 | `333bbe38b485` |
| Control | XAUT | 2026-12-08 | futures/um | aggTrades | XAUTUSDT | downloaded | `binance/futures/um/aggTrades/XAUTUSDT/XAUTUSDT-aggTrades-2026-12-08.zip` | XAUTUSDT-aggTrades-2026-12-08.csv | 749,656 | 53,581 | `4ebf0ae88795` |
| Control | XAUT | 2026-12-08 | futures/um | bookDepth | XAUTUSDT | downloaded | `binance/futures/um/bookDepth/XAUTUSDT/XAUTUSDT-bookDepth-2026-12-08.zip` | XAUTUSDT-bookDepth-2026-12-08.csv | 522,576 | 34,560 | `eae6ad69f5b0` |
| Control | XAUT | 2026-12-08 | futures/um | klines/1m | XAUTUSDT | downloaded | `binance/futures/um/klines/XAUTUSDT/1m/XAUTUSDT-1m-2026-12-08.zip` | XAUTUSDT-1m-2026-12-08.csv | 51,509 | 1,440 | `15a163d22683` |
| Control | XAUT | 2026-12-08 | spot | aggTrades | XAUTUSDT | downloaded | `binance/spot/aggTrades/XAUTUSDT/XAUTUSDT-aggTrades-2026-12-08.zip` | XAUTUSDT-aggTrades-2026-12-08.csv | 1,000,448 | 71,180 | `337c8e442925` |
| Control | XAUT | 2026-12-08 | spot | klines/1m | XAUTUSDT | downloaded | `binance/spot/klines/XAUTUSDT/1m/XAUTUSDT-1m-2026-12-08.zip` | XAUTUSDT-1m-2026-12-08.csv | 55,962 | 1,440 | `6754594bd8cd` |
| Control | XLM | 2026-12-08 | futures/um | aggTrades | XLMUSDT | downloaded | `binance/futures/um/aggTrades/XLMUSDT/XLMUSDT-aggTrades-2026-12-08.zip` | XLMUSDT-aggTrades-2026-12-08.csv | 1,471,422 | 96,489 | `65ec48b434a7` |
| Control | XLM | 2026-12-08 | futures/um | bookDepth | XLMUSDT | downloaded | `binance/futures/um/bookDepth/XLMUSDT/XLMUSDT-bookDepth-2026-12-08.zip` | XLMUSDT-bookDepth-2026-12-08.csv | 553,566 | 34,560 | `b7805efd0ffc` |
| Control | XLM | 2026-12-08 | futures/um | klines/1m | XLMUSDT | downloaded | `binance/futures/um/klines/XLMUSDT/1m/XLMUSDT-1m-2026-12-08.zip` | XLMUSDT-1m-2026-12-08.csv | 52,551 | 1,440 | `9e05beb390fe` |
| Control | XLM | 2026-12-08 | spot | aggTrades | XLMUSDT | downloaded | `binance/spot/aggTrades/XLMUSDT/XLMUSDT-aggTrades-2026-12-08.zip` | XLMUSDT-aggTrades-2026-12-08.csv | 221,406 | 12,542 | `3800ca1594b2` |
| Control | XLM | 2026-12-08 | spot | klines/1m | XLMUSDT | downloaded | `binance/spot/klines/XLMUSDT/1m/XLMUSDT-1m-2026-12-08.zip` | XLMUSDT-1m-2026-12-08.csv | 43,243 | 1,440 | `216c5bf74f66` |
| Control | ZBT | 2026-12-08 | futures/um | aggTrades | ZBTUSDT | downloaded | `binance/futures/um/aggTrades/ZBTUSDT/ZBTUSDT-aggTrades-2026-12-08.zip` | ZBTUSDT-aggTrades-2026-12-08.csv | 207,776 | 14,000 | `1f21af805b1a` |
| Control | ZBT | 2026-12-08 | futures/um | bookDepth | ZBTUSDT | downloaded | `binance/futures/um/bookDepth/ZBTUSDT/ZBTUSDT-bookDepth-2026-12-08.zip` | ZBTUSDT-bookDepth-2026-12-08.csv | 514,199 | 34,560 | `41ddd479d7d0` |
| Control | ZBT | 2026-12-08 | futures/um | klines/1m | ZBTUSDT | downloaded | `binance/futures/um/klines/ZBTUSDT/1m/ZBTUSDT-1m-2026-12-08.zip` | ZBTUSDT-1m-2026-12-08.csv | 43,127 | 1,440 | `724868c3d1a3` |
| Control | ZBT | 2026-12-08 | spot | aggTrades | ZBTUSDT | downloaded | `binance/spot/aggTrades/ZBTUSDT/ZBTUSDT-aggTrades-2026-12-08.zip` | ZBTUSDT-aggTrades-2026-12-08.csv | 22,765 | 1,363 | `9a2e303f0b08` |
| Control | ZBT | 2026-12-08 | spot | klines/1m | ZBTUSDT | downloaded | `binance/spot/klines/ZBTUSDT/1m/ZBTUSDT-1m-2026-12-08.zip` | ZBTUSDT-1m-2026-12-08.csv | 18,374 | 1,440 | `4eaffa754c94` |
| Target | ARK | 2026-12-09 | futures/um | aggTrades | ARKUSDT | downloaded | `binance/futures/um/aggTrades/ARKUSDT/ARKUSDT-aggTrades-2026-12-09.zip` | ARKUSDT-aggTrades-2026-12-09.csv | 133,323 | 8,720 | `74a6ccdd4131` |
| Target | ARK | 2026-12-09 | futures/um | bookDepth | ARKUSDT | downloaded | `binance/futures/um/bookDepth/ARKUSDT/ARKUSDT-bookDepth-2026-12-09.zip` | ARKUSDT-bookDepth-2026-12-09.csv | 456,065 | 34,560 | `275fa26c3428` |
| Target | ARK | 2026-12-09 | futures/um | klines/1m | ARKUSDT | downloaded | `binance/futures/um/klines/ARKUSDT/1m/ARKUSDT-1m-2026-12-09.zip` | ARKUSDT-1m-2026-12-09.csv | 37,803 | 1,440 | `c44809f93532` |
| Target | ARK | 2026-12-09 | spot | aggTrades | ARKBTC | HTTP 404 (NoSuchKey) | `binance/spot/aggTrades/ARKBTC/ARKBTC-aggTrades-2026-12-09.zip` | — | — | — | — |
| Target | ARK | 2026-12-09 | spot | aggTrades | ARKBUSD | HTTP 404 (NoSuchKey) | `binance/spot/aggTrades/ARKBUSD/ARKBUSD-aggTrades-2026-12-09.zip` | — | — | — | — |
| Target | ARK | 2026-12-09 | spot | aggTrades | ARKETH | HTTP 404 (NoSuchKey) | `binance/spot/aggTrades/ARKETH/ARKETH-aggTrades-2026-12-09.zip` | — | — | — | — |
| Target | ARK | 2026-12-09 | spot | aggTrades | ARKTRY | downloaded | `binance/spot/aggTrades/ARKTRY/ARKTRY-aggTrades-2026-12-09.zip` | ARKTRY-aggTrades-2026-12-09.csv | 4,216 | 262 | `30994134a942` |
| Target | ARK | 2026-12-09 | spot | aggTrades | ARKUSDT | downloaded | `binance/spot/aggTrades/ARKUSDT/ARKUSDT-aggTrades-2026-12-09.zip` | ARKUSDT-aggTrades-2026-12-09.csv | 17,036 | 1,006 | `1266e8521bf0` |
| Target | ARK | 2026-12-09 | spot | klines/1m | ARKBTC | HTTP 404 (NoSuchKey) | `binance/spot/klines/ARKBTC/1m/ARKBTC-1m-2026-12-09.zip` | — | — | — | — |
| Target | ARK | 2026-12-09 | spot | klines/1m | ARKBUSD | HTTP 404 (NoSuchKey) | `binance/spot/klines/ARKBUSD/1m/ARKBUSD-1m-2026-12-09.zip` | — | — | — | — |
| Target | ARK | 2026-12-09 | spot | klines/1m | ARKETH | HTTP 404 (NoSuchKey) | `binance/spot/klines/ARKETH/1m/ARKETH-1m-2026-12-09.zip` | — | — | — | — |
| Target | ARK | 2026-12-09 | spot | klines/1m | ARKTRY | downloaded | `binance/spot/klines/ARKTRY/1m/ARKTRY-1m-2026-12-09.zip` | ARKTRY-1m-2026-12-09.csv | 11,349 | 1,440 | `c54651436cd1` |
| Target | ARK | 2026-12-09 | spot | klines/1m | ARKUSDT | downloaded | `binance/spot/klines/ARKUSDT/1m/ARKUSDT-1m-2026-12-09.zip` | ARKUSDT-1m-2026-12-09.csv | 16,980 | 1,440 | `acacd8c5d6c8` |
| Target | B2 | 2026-12-09 | futures/um | aggTrades | B2USDT | downloaded | `binance/futures/um/aggTrades/B2USDT/B2USDT-aggTrades-2026-12-09.zip` | B2USDT-aggTrades-2026-12-09.csv | 541,593 | 39,606 | `db61cb43dda2` |
| Target | B2 | 2026-12-09 | futures/um | bookDepth | B2USDT | downloaded | `binance/futures/um/bookDepth/B2USDT/B2USDT-bookDepth-2026-12-09.zip` | B2USDT-bookDepth-2026-12-09.csv | 457,385 | 34,560 | `7a35954a8284` |
| Target | B2 | 2026-12-09 | futures/um | klines/1m | B2USDT | downloaded | `binance/futures/um/klines/B2USDT/1m/B2USDT-1m-2026-12-09.zip` | B2USDT-1m-2026-12-09.csv | 44,580 | 1,440 | `1dcbe66d8543` |
| Target | BASED | 2026-12-09 | futures/um | aggTrades | BASEDUSDT | downloaded | `binance/futures/um/aggTrades/BASEDUSDT/BASEDUSDT-aggTrades-2026-12-09.zip` | BASEDUSDT-aggTrades-2026-12-09.csv | 226,242 | 15,154 | `18d40ed2155f` |
| Target | BASED | 2026-12-09 | futures/um | bookDepth | BASEDUSDT | downloaded | `binance/futures/um/bookDepth/BASEDUSDT/BASEDUSDT-bookDepth-2026-12-09.zip` | BASEDUSDT-bookDepth-2026-12-09.csv | 501,683 | 34,560 | `10d9a229500f` |
| Target | BASED | 2026-12-09 | futures/um | klines/1m | BASEDUSDT | downloaded | `binance/futures/um/klines/BASEDUSDT/1m/BASEDUSDT-1m-2026-12-09.zip` | BASEDUSDT-1m-2026-12-09.csv | 45,326 | 1,440 | `2f8a278dc111` |
| Target | CLO | 2026-12-09 | futures/um | aggTrades | CLOUSDT | downloaded | `binance/futures/um/aggTrades/CLOUSDT/CLOUSDT-aggTrades-2026-12-09.zip` | CLOUSDT-aggTrades-2026-12-09.csv | 232,596 | 15,820 | `2f7a05957b97` |
| Target | CLO | 2026-12-09 | futures/um | bookDepth | CLOUSDT | downloaded | `binance/futures/um/bookDepth/CLOUSDT/CLOUSDT-bookDepth-2026-12-09.zip` | CLOUSDT-bookDepth-2026-12-09.csv | 492,640 | 34,560 | `ee67eceb94b4` |
| Target | CLO | 2026-12-09 | futures/um | klines/1m | CLOUSDT | downloaded | `binance/futures/um/klines/CLOUSDT/1m/CLOUSDT-1m-2026-12-09.zip` | CLOUSDT-1m-2026-12-09.csv | 44,733 | 1,440 | `c75583766fe2` |
| Target | EDEN (OPENEDEN) | 2026-12-09 | futures/um | aggTrades | EDENUSDT | downloaded | `binance/futures/um/aggTrades/EDENUSDT/EDENUSDT-aggTrades-2026-12-09.zip` | EDENUSDT-aggTrades-2026-12-09.csv | 56,340,670 | 4,268,570 | `7b8675b00b2c` |
| Target | EDEN (OPENEDEN) | 2026-12-09 | futures/um | bookDepth | EDENUSDT | downloaded | `binance/futures/um/bookDepth/EDENUSDT/EDENUSDT-bookDepth-2026-12-09.zip` | EDENUSDT-bookDepth-2026-12-09.csv | 526,522 | 34,560 | `7920d20059c1` |
| Target | EDEN (OPENEDEN) | 2026-12-09 | futures/um | klines/1m | EDENUSDT | downloaded | `binance/futures/um/klines/EDENUSDT/1m/EDENUSDT-1m-2026-12-09.zip` | EDENUSDT-1m-2026-12-09.csv | 63,822 | 1,440 | `1daf666be39e` |
| Target | EDEN (OPENEDEN) | 2026-12-09 | spot | aggTrades | EDENBNB | HTTP 404 (NoSuchKey) | `binance/spot/aggTrades/EDENBNB/EDENBNB-aggTrades-2026-12-09.zip` | — | — | — | — |
| Target | EDEN (OPENEDEN) | 2026-12-09 | spot | aggTrades | EDENFDUSD | HTTP 404 (NoSuchKey) | `binance/spot/aggTrades/EDENFDUSD/EDENFDUSD-aggTrades-2026-12-09.zip` | — | — | — | — |
| Target | EDEN (OPENEDEN) | 2026-12-09 | spot | aggTrades | EDENTRY | downloaded | `binance/spot/aggTrades/EDENTRY/EDENTRY-aggTrades-2026-12-09.zip` | EDENTRY-aggTrades-2026-12-09.csv | 2,496,036 | 145,936 | `6a70344d9a9d` |
| Target | EDEN (OPENEDEN) | 2026-12-09 | spot | aggTrades | EDENUSDC | downloaded | `binance/spot/aggTrades/EDENUSDC/EDENUSDC-aggTrades-2026-12-09.zip` | EDENUSDC-aggTrades-2026-12-09.csv | 448,291 | 26,970 | `497a2f91f1d3` |
| Target | EDEN (OPENEDEN) | 2026-12-09 | spot | aggTrades | EDENUSDT | downloaded | `binance/spot/aggTrades/EDENUSDT/EDENUSDT-aggTrades-2026-12-09.zip` | EDENUSDT-aggTrades-2026-12-09.csv | 8,053,049 | 510,376 | `a8394d9565d5` |
| Target | EDEN (OPENEDEN) | 2026-12-09 | spot | klines/1m | EDENBNB | HTTP 404 (NoSuchKey) | `binance/spot/klines/EDENBNB/1m/EDENBNB-1m-2026-12-09.zip` | — | — | — | — |
| Target | EDEN (OPENEDEN) | 2026-12-09 | spot | klines/1m | EDENFDUSD | HTTP 404 (NoSuchKey) | `binance/spot/klines/EDENFDUSD/1m/EDENFDUSD-1m-2026-12-09.zip` | — | — | — | — |
| Target | EDEN (OPENEDEN) | 2026-12-09 | spot | klines/1m | EDENTRY | downloaded | `binance/spot/klines/EDENTRY/1m/EDENTRY-1m-2026-12-09.zip` | EDENTRY-1m-2026-12-09.csv | 61,697 | 1,440 | `2beb7bdd3422` |
| Target | EDEN (OPENEDEN) | 2026-12-09 | spot | klines/1m | EDENUSDC | downloaded | `binance/spot/klines/EDENUSDC/1m/EDENUSDC-1m-2026-12-09.zip` | EDENUSDC-1m-2026-12-09.csv | 50,239 | 1,440 | `40c5ebf774c4` |
| Target | EDEN (OPENEDEN) | 2026-12-09 | spot | klines/1m | EDENUSDT | downloaded | `binance/spot/klines/EDENUSDT/1m/EDENUSDT-1m-2026-12-09.zip` | EDENUSDT-1m-2026-12-09.csv | 64,156 | 1,440 | `ecc2831ea03e` |
| Target | FRAX | 2026-12-09 | futures/um | aggTrades | FRAXUSDT | downloaded | `binance/futures/um/aggTrades/FRAXUSDT/FRAXUSDT-aggTrades-2026-12-09.zip` | FRAXUSDT-aggTrades-2026-12-09.csv | 130,473 | 9,139 | `8ada2ec49911` |
| Target | FRAX | 2026-12-09 | futures/um | bookDepth | FRAXUSDT | downloaded | `binance/futures/um/bookDepth/FRAXUSDT/FRAXUSDT-bookDepth-2026-12-09.zip` | FRAXUSDT-bookDepth-2026-12-09.csv | 450,960 | 34,560 | `fd054bb884c6` |
| Target | FRAX | 2026-12-09 | futures/um | klines/1m | FRAXUSDT | downloaded | `binance/futures/um/klines/FRAXUSDT/1m/FRAXUSDT-1m-2026-12-09.zip` | FRAXUSDT-1m-2026-12-09.csv | 35,834 | 1,440 | `b95ce9f055de` |
| Target | FRAX | 2026-12-09 | spot | aggTrades | FRAXUSDT | downloaded | `binance/spot/aggTrades/FRAXUSDT/FRAXUSDT-aggTrades-2026-12-09.zip` | FRAXUSDT-aggTrades-2026-12-09.csv | 51,514 | 3,549 | `9dd5868a8d07` |
| Target | FRAX | 2026-12-09 | spot | klines/1m | FRAXUSDT | downloaded | `binance/spot/klines/FRAXUSDT/1m/FRAXUSDT-1m-2026-12-09.zip` | FRAXUSDT-1m-2026-12-09.csv | 19,249 | 1,440 | `cd1fa2958c00` |
| Target | NOT | 2026-12-09 | futures/um | aggTrades | NOTUSDT | downloaded | `binance/futures/um/aggTrades/NOTUSDT/NOTUSDT-aggTrades-2026-12-09.zip` | NOTUSDT-aggTrades-2026-12-09.csv | 248,448 | 15,107 | `31a09429a534` |
| Target | NOT | 2026-12-09 | futures/um | bookDepth | NOTUSDT | downloaded | `binance/futures/um/bookDepth/NOTUSDT/NOTUSDT-bookDepth-2026-12-09.zip` | NOTUSDT-bookDepth-2026-12-09.csv | 588,630 | 34,560 | `387376878d1b` |
| Target | NOT | 2026-12-09 | futures/um | klines/1m | NOTUSDT | downloaded | `binance/futures/um/klines/NOTUSDT/1m/NOTUSDT-1m-2026-12-09.zip` | NOTUSDT-1m-2026-12-09.csv | 49,787 | 1,440 | `fb226453cb1c` |
| Target | NOT | 2026-12-09 | spot | aggTrades | NOTBNB | HTTP 404 (NoSuchKey) | `binance/spot/aggTrades/NOTBNB/NOTBNB-aggTrades-2026-12-09.zip` | — | — | — | — |
| Target | NOT | 2026-12-09 | spot | aggTrades | NOTBRL | HTTP 404 (NoSuchKey) | `binance/spot/aggTrades/NOTBRL/NOTBRL-aggTrades-2026-12-09.zip` | — | — | — | — |
| Target | NOT | 2026-12-09 | spot | aggTrades | NOTEUR | HTTP 404 (NoSuchKey) | `binance/spot/aggTrades/NOTEUR/NOTEUR-aggTrades-2026-12-09.zip` | — | — | — | — |
| Target | NOT | 2026-12-09 | spot | aggTrades | NOTFDUSD | HTTP 404 (NoSuchKey) | `binance/spot/aggTrades/NOTFDUSD/NOTFDUSD-aggTrades-2026-12-09.zip` | — | — | — | — |
| Target | NOT | 2026-12-09 | spot | aggTrades | NOTTRY | downloaded | `binance/spot/aggTrades/NOTTRY/NOTTRY-aggTrades-2026-12-09.zip` | NOTTRY-aggTrades-2026-12-09.csv | 2,536 | 126 | `2729afa63a57` |
| Target | NOT | 2026-12-09 | spot | aggTrades | NOTUSDC | downloaded | `binance/spot/aggTrades/NOTUSDC/NOTUSDC-aggTrades-2026-12-09.zip` | NOTUSDC-aggTrades-2026-12-09.csv | 3,133 | 164 | `b8bde54b3ba2` |
| Target | NOT | 2026-12-09 | spot | aggTrades | NOTUSDT | downloaded | `binance/spot/aggTrades/NOTUSDT/NOTUSDT-aggTrades-2026-12-09.zip` | NOTUSDT-aggTrades-2026-12-09.csv | 138,453 | 8,135 | `d0cd34b03dd8` |
| Target | NOT | 2026-12-09 | spot | klines/1m | NOTBNB | HTTP 404 (NoSuchKey) | `binance/spot/klines/NOTBNB/1m/NOTBNB-1m-2026-12-09.zip` | — | — | — | — |
| Target | NOT | 2026-12-09 | spot | klines/1m | NOTBRL | HTTP 404 (NoSuchKey) | `binance/spot/klines/NOTBRL/1m/NOTBRL-1m-2026-12-09.zip` | — | — | — | — |
| Target | NOT | 2026-12-09 | spot | klines/1m | NOTEUR | HTTP 404 (NoSuchKey) | `binance/spot/klines/NOTEUR/1m/NOTEUR-1m-2026-12-09.zip` | — | — | — | — |
| Target | NOT | 2026-12-09 | spot | klines/1m | NOTFDUSD | HTTP 404 (NoSuchKey) | `binance/spot/klines/NOTFDUSD/1m/NOTFDUSD-1m-2026-12-09.zip` | — | — | — | — |
| Target | NOT | 2026-12-09 | spot | klines/1m | NOTTRY | downloaded | `binance/spot/klines/NOTTRY/1m/NOTTRY-1m-2026-12-09.zip` | NOTTRY-1m-2026-12-09.csv | 11,144 | 1,440 | `4d66d8ed2822` |
| Target | NOT | 2026-12-09 | spot | klines/1m | NOTUSDC | downloaded | `binance/spot/klines/NOTUSDC/1m/NOTUSDC-1m-2026-12-09.zip` | NOTUSDC-1m-2026-12-09.csv | 11,517 | 1,440 | `1be2663e4009` |
| Target | NOT | 2026-12-09 | spot | klines/1m | NOTUSDT | downloaded | `binance/spot/klines/NOTUSDT/1m/NOTUSDT-1m-2026-12-09.zip` | NOTUSDT-1m-2026-12-09.csv | 33,189 | 1,440 | `6b48a0e8fdd9` |
| Target | POWER | 2026-12-09 | futures/um | aggTrades | POWERUSDT | downloaded | `binance/futures/um/aggTrades/POWERUSDT/POWERUSDT-aggTrades-2026-12-09.zip` | POWERUSDT-aggTrades-2026-12-09.csv | 17,576,408 | 1,352,598 | `d21d37b59a81` |
| Target | POWER | 2026-12-09 | futures/um | bookDepth | POWERUSDT | downloaded | `binance/futures/um/bookDepth/POWERUSDT/POWERUSDT-bookDepth-2026-12-09.zip` | POWERUSDT-bookDepth-2026-12-09.csv | 507,107 | 34,560 | `932788dc0834` |
| Target | POWER | 2026-12-09 | futures/um | klines/1m | POWERUSDT | downloaded | `binance/futures/um/klines/POWERUSDT/1m/POWERUSDT-1m-2026-12-09.zip` | POWERUSDT-1m-2026-12-09.csv | 59,863 | 1,440 | `fa1f6cbb7636` |
| Target | SENT | 2026-12-09 | futures/um | aggTrades | SENTUSDT | downloaded | `binance/futures/um/aggTrades/SENTUSDT/SENTUSDT-aggTrades-2026-12-09.zip` | SENTUSDT-aggTrades-2026-12-09.csv | 442,949 | 28,930 | `61d094a115da` |
| Target | SENT | 2026-12-09 | futures/um | bookDepth | SENTUSDT | downloaded | `binance/futures/um/bookDepth/SENTUSDT/SENTUSDT-bookDepth-2026-12-09.zip` | SENTUSDT-bookDepth-2026-12-09.csv | 521,329 | 34,560 | `9f427e5cc616` |
| Target | SENT | 2026-12-09 | futures/um | klines/1m | SENTUSDT | downloaded | `binance/futures/um/klines/SENTUSDT/1m/SENTUSDT-1m-2026-12-09.zip` | SENTUSDT-1m-2026-12-09.csv | 49,229 | 1,440 | `4d48b0ff2151` |
| Target | SENT | 2026-12-09 | spot | aggTrades | SENTTRY | downloaded | `binance/spot/aggTrades/SENTTRY/SENTTRY-aggTrades-2026-12-09.zip` | SENTTRY-aggTrades-2026-12-09.csv | 138,688 | 8,950 | `6d301e622016` |
| Target | SENT | 2026-12-09 | spot | aggTrades | SENTUSDC | downloaded | `binance/spot/aggTrades/SENTUSDC/SENTUSDC-aggTrades-2026-12-09.zip` | SENTUSDC-aggTrades-2026-12-09.csv | 31,926 | 1,974 | `8e613bf7e1f9` |
| Target | SENT | 2026-12-09 | spot | aggTrades | SENTUSDT | downloaded | `binance/spot/aggTrades/SENTUSDT/SENTUSDT-aggTrades-2026-12-09.zip` | SENTUSDT-aggTrades-2026-12-09.csv | 377,595 | 23,917 | `168562b2178b` |
| Target | SENT | 2026-12-09 | spot | klines/1m | SENTTRY | downloaded | `binance/spot/klines/SENTTRY/1m/SENTTRY-1m-2026-12-09.zip` | SENTTRY-1m-2026-12-09.csv | 36,181 | 1,440 | `266e5e882231` |
| Target | SENT | 2026-12-09 | spot | klines/1m | SENTUSDC | downloaded | `binance/spot/klines/SENTUSDC/1m/SENTUSDC-1m-2026-12-09.zip` | SENTUSDC-1m-2026-12-09.csv | 21,844 | 1,440 | `d40ced296eaf` |
| Target | SENT | 2026-12-09 | spot | klines/1m | SENTUSDT | downloaded | `binance/spot/klines/SENTUSDT/1m/SENTUSDT-1m-2026-12-09.zip` | SENTUSDT-1m-2026-12-09.csv | 44,150 | 1,440 | `b41f79b78494` |
| Control | 1000SHIB | 2026-12-09 | futures/um | aggTrades | 1000SHIBUSDT | downloaded | `binance/futures/um/aggTrades/1000SHIBUSDT/1000SHIBUSDT-aggTrades-2026-12-09.zip` | 1000SHIBUSDT-aggTrades-2026-12-09.csv | 787,874 | 49,235 | `a2e71526d6de` |
| Control | 1000SHIB | 2026-12-09 | futures/um | bookDepth | 1000SHIBUSDT | downloaded | `binance/futures/um/bookDepth/1000SHIBUSDT/1000SHIBUSDT-bookDepth-2026-12-09.zip` | 1000SHIBUSDT-bookDepth-2026-12-09.csv | 596,853 | 34,560 | `11fa8c691204` |
| Control | 1000SHIB | 2026-12-09 | futures/um | klines/1m | 1000SHIBUSDT | downloaded | `binance/futures/um/klines/1000SHIBUSDT/1m/1000SHIBUSDT-1m-2026-12-09.zip` | 1000SHIBUSDT-1m-2026-12-09.csv | 52,792 | 1,440 | `bd80893deeac` |
| Control | 1000SHIB | 2026-12-09 | spot | aggTrades | 1000SHIBUSDT | HTTP 404 (NoSuchKey) | `binance/spot/aggTrades/1000SHIBUSDT/1000SHIBUSDT-aggTrades-2026-12-09.zip` | — | — | — | — |
| Control | 1000SHIB | 2026-12-09 | spot | klines/1m | 1000SHIBUSDT | HTTP 404 (NoSuchKey) | `binance/spot/klines/1000SHIBUSDT/1m/1000SHIBUSDT-1m-2026-12-09.zip` | — | — | — | — |
| Control | A | 2026-12-09 | futures/um | aggTrades | AUSDT | downloaded | `binance/futures/um/aggTrades/AUSDT/AUSDT-aggTrades-2026-12-09.zip` | AUSDT-aggTrades-2026-12-09.csv | 367,540 | 24,826 | `c4f955d39fee` |
| Control | A | 2026-12-09 | futures/um | bookDepth | AUSDT | downloaded | `binance/futures/um/bookDepth/AUSDT/AUSDT-bookDepth-2026-12-09.zip` | AUSDT-bookDepth-2026-12-09.csv | 514,396 | 34,560 | `2f3053eccd55` |
| Control | A | 2026-12-09 | futures/um | klines/1m | AUSDT | downloaded | `binance/futures/um/klines/AUSDT/1m/AUSDT-1m-2026-12-09.zip` | AUSDT-1m-2026-12-09.csv | 47,137 | 1,440 | `4e83c800fb73` |
| Control | A | 2026-12-09 | spot | aggTrades | AUSDT | downloaded | `binance/spot/aggTrades/AUSDT/AUSDT-aggTrades-2026-12-09.zip` | AUSDT-aggTrades-2026-12-09.csv | 33,826 | 2,208 | `4784d64d4775` |
| Control | A | 2026-12-09 | spot | klines/1m | AUSDT | downloaded | `binance/spot/klines/AUSDT/1m/AUSDT-1m-2026-12-09.zip` | AUSDT-1m-2026-12-09.csv | 19,160 | 1,440 | `6be15379f7d5` |
| Control | ASTER | 2026-12-09 | futures/um | aggTrades | ASTERUSDT | downloaded | `binance/futures/um/aggTrades/ASTERUSDT/ASTERUSDT-aggTrades-2026-12-09.zip` | ASTERUSDT-aggTrades-2026-12-09.csv | 854,677 | 59,044 | `69267855be75` |
| Control | ASTER | 2026-12-09 | futures/um | bookDepth | ASTERUSDT | downloaded | `binance/futures/um/bookDepth/ASTERUSDT/ASTERUSDT-bookDepth-2026-12-09.zip` | ASTERUSDT-bookDepth-2026-12-09.csv | 504,040 | 34,560 | `334500aba8f9` |
| Control | ASTER | 2026-12-09 | futures/um | klines/1m | ASTERUSDT | downloaded | `binance/futures/um/klines/ASTERUSDT/1m/ASTERUSDT-1m-2026-12-09.zip` | ASTERUSDT-1m-2026-12-09.csv | 48,462 | 1,440 | `d3886de9156d` |
| Control | ASTER | 2026-12-09 | spot | aggTrades | ASTERUSDT | downloaded | `binance/spot/aggTrades/ASTERUSDT/ASTERUSDT-aggTrades-2026-12-09.zip` | ASTERUSDT-aggTrades-2026-12-09.csv | 634,549 | 38,930 | `d394e866ca8a` |
| Control | ASTER | 2026-12-09 | spot | klines/1m | ASTERUSDT | downloaded | `binance/spot/klines/ASTERUSDT/1m/ASTERUSDT-1m-2026-12-09.zip` | ASTERUSDT-1m-2026-12-09.csv | 52,748 | 1,440 | `09fd28343162` |
| Control | AVNT | 2026-12-09 | futures/um | aggTrades | AVNTUSDT | downloaded | `binance/futures/um/aggTrades/AVNTUSDT/AVNTUSDT-aggTrades-2026-12-09.zip` | AVNTUSDT-aggTrades-2026-12-09.csv | 423,122 | 30,105 | `81abc18463f9` |
| Control | AVNT | 2026-12-09 | futures/um | bookDepth | AVNTUSDT | downloaded | `binance/futures/um/bookDepth/AVNTUSDT/AVNTUSDT-bookDepth-2026-12-09.zip` | AVNTUSDT-bookDepth-2026-12-09.csv | 499,497 | 34,560 | `d294b05355d6` |
| Control | AVNT | 2026-12-09 | futures/um | klines/1m | AVNTUSDT | downloaded | `binance/futures/um/klines/AVNTUSDT/1m/AVNTUSDT-1m-2026-12-09.zip` | AVNTUSDT-1m-2026-12-09.csv | 46,841 | 1,440 | `eb091880b5da` |
| Control | AVNT | 2026-12-09 | spot | aggTrades | AVNTUSDT | downloaded | `binance/spot/aggTrades/AVNTUSDT/AVNTUSDT-aggTrades-2026-12-09.zip` | AVNTUSDT-aggTrades-2026-12-09.csv | 26,180 | 1,480 | `52bbc63b0096` |
| Control | AVNT | 2026-12-09 | spot | klines/1m | AVNTUSDT | downloaded | `binance/spot/klines/AVNTUSDT/1m/AVNTUSDT-1m-2026-12-09.zip` | AVNTUSDT-1m-2026-12-09.csv | 19,063 | 1,440 | `e91343fa4e5f` |
| Control | BCH | 2026-12-09 | futures/um | aggTrades | BCHUSDT | downloaded | `binance/futures/um/aggTrades/BCHUSDT/BCHUSDT-aggTrades-2026-12-09.zip` | BCHUSDT-aggTrades-2026-12-09.csv | 2,448,278 | 165,153 | `607e366f619b` |
| Control | BCH | 2026-12-09 | futures/um | bookDepth | BCHUSDT | downloaded | `binance/futures/um/bookDepth/BCHUSDT/BCHUSDT-bookDepth-2026-12-09.zip` | BCHUSDT-bookDepth-2026-12-09.csv | 556,973 | 34,560 | `950871c1df7b` |
| Control | BCH | 2026-12-09 | futures/um | klines/1m | BCHUSDT | downloaded | `binance/futures/um/klines/BCHUSDT/1m/BCHUSDT-1m-2026-12-09.zip` | BCHUSDT-1m-2026-12-09.csv | 54,342 | 1,440 | `fac38962ef56` |
| Control | BCH | 2026-12-09 | spot | aggTrades | BCHUSDT | downloaded | `binance/spot/aggTrades/BCHUSDT/BCHUSDT-aggTrades-2026-12-09.zip` | BCHUSDT-aggTrades-2026-12-09.csv | 357,476 | 20,233 | `a8d7f9fc06bd` |
| Control | BCH | 2026-12-09 | spot | klines/1m | BCHUSDT | downloaded | `binance/spot/klines/BCHUSDT/1m/BCHUSDT-1m-2026-12-09.zip` | BCHUSDT-1m-2026-12-09.csv | 45,721 | 1,440 | `05f273f6806a` |
| Control | C | 2026-12-09 | futures/um | aggTrades | CUSDT | downloaded | `binance/futures/um/aggTrades/CUSDT/CUSDT-aggTrades-2026-12-09.zip` | CUSDT-aggTrades-2026-12-09.csv | 200,810 | 13,838 | `bdf803a69dbe` |
| Control | C | 2026-12-09 | futures/um | bookDepth | CUSDT | downloaded | `binance/futures/um/bookDepth/CUSDT/CUSDT-bookDepth-2026-12-09.zip` | CUSDT-bookDepth-2026-12-09.csv | 490,144 | 34,560 | `fe0db243f621` |
| Control | C | 2026-12-09 | futures/um | klines/1m | CUSDT | downloaded | `binance/futures/um/klines/CUSDT/1m/CUSDT-1m-2026-12-09.zip` | CUSDT-1m-2026-12-09.csv | 42,141 | 1,440 | `f756e60091a0` |
| Control | C | 2026-12-09 | spot | aggTrades | CUSDT | downloaded | `binance/spot/aggTrades/CUSDT/CUSDT-aggTrades-2026-12-09.zip` | CUSDT-aggTrades-2026-12-09.csv | 24,838 | 1,472 | `1295cbdca233` |
| Control | C | 2026-12-09 | spot | klines/1m | CUSDT | downloaded | `binance/spot/klines/CUSDT/1m/CUSDT-1m-2026-12-09.zip` | CUSDT-1m-2026-12-09.csv | 19,742 | 1,440 | `d6cfe0887908` |
| Control | CAKE | 2026-12-09 | futures/um | aggTrades | CAKEUSDT | downloaded | `binance/futures/um/aggTrades/CAKEUSDT/CAKEUSDT-aggTrades-2026-12-09.zip` | CAKEUSDT-aggTrades-2026-12-09.csv | 757,695 | 56,399 | `50562479113a` |
| Control | CAKE | 2026-12-09 | futures/um | bookDepth | CAKEUSDT | downloaded | `binance/futures/um/bookDepth/CAKEUSDT/CAKEUSDT-bookDepth-2026-12-09.zip` | CAKEUSDT-bookDepth-2026-12-09.csv | 483,047 | 34,560 | `c1f38c23a26b` |
| Control | CAKE | 2026-12-09 | futures/um | klines/1m | CAKEUSDT | downloaded | `binance/futures/um/klines/CAKEUSDT/1m/CAKEUSDT-1m-2026-12-09.zip` | CAKEUSDT-1m-2026-12-09.csv | 46,362 | 1,440 | `c9c038c28440` |
| Control | CAKE | 2026-12-09 | spot | aggTrades | CAKEUSDT | downloaded | `binance/spot/aggTrades/CAKEUSDT/CAKEUSDT-aggTrades-2026-12-09.zip` | CAKEUSDT-aggTrades-2026-12-09.csv | 227,603 | 12,774 | `ce3a00edcec1` |
| Control | CAKE | 2026-12-09 | spot | klines/1m | CAKEUSDT | downloaded | `binance/spot/klines/CAKEUSDT/1m/CAKEUSDT-1m-2026-12-09.zip` | CAKEUSDT-1m-2026-12-09.csv | 45,337 | 1,440 | `2657e9a89ef1` |
| Control | ENJ | 2026-12-09 | futures/um | aggTrades | ENJUSDT | downloaded | `binance/futures/um/aggTrades/ENJUSDT/ENJUSDT-aggTrades-2026-12-09.zip` | ENJUSDT-aggTrades-2026-12-09.csv | 136,206 | 8,717 | `e45b0b38697b` |
| Control | ENJ | 2026-12-09 | futures/um | bookDepth | ENJUSDT | downloaded | `binance/futures/um/bookDepth/ENJUSDT/ENJUSDT-bookDepth-2026-12-09.zip` | ENJUSDT-bookDepth-2026-12-09.csv | 515,195 | 34,560 | `11c0a6c2fc96` |
| Control | ENJ | 2026-12-09 | futures/um | klines/1m | ENJUSDT | downloaded | `binance/futures/um/klines/ENJUSDT/1m/ENJUSDT-1m-2026-12-09.zip` | ENJUSDT-1m-2026-12-09.csv | 38,551 | 1,440 | `1798a3dc7442` |
| Control | ENJ | 2026-12-09 | spot | aggTrades | ENJUSDT | downloaded | `binance/spot/aggTrades/ENJUSDT/ENJUSDT-aggTrades-2026-12-09.zip` | ENJUSDT-aggTrades-2026-12-09.csv | 45,055 | 2,707 | `48caaaaff19f` |
| Control | ENJ | 2026-12-09 | spot | klines/1m | ENJUSDT | downloaded | `binance/spot/klines/ENJUSDT/1m/ENJUSDT-1m-2026-12-09.zip` | ENJUSDT-1m-2026-12-09.csv | 23,792 | 1,440 | `36256062c342` |
| Control | GAS | 2026-12-09 | futures/um | aggTrades | GASUSDT | downloaded | `binance/futures/um/aggTrades/GASUSDT/GASUSDT-aggTrades-2026-12-09.zip` | GASUSDT-aggTrades-2026-12-09.csv | 95,018 | 6,246 | `bffb93ab2295` |
| Control | GAS | 2026-12-09 | futures/um | bookDepth | GASUSDT | downloaded | `binance/futures/um/bookDepth/GASUSDT/GASUSDT-bookDepth-2026-12-09.zip` | GASUSDT-bookDepth-2026-12-09.csv | 467,572 | 34,560 | `8071d34c7211` |
| Control | GAS | 2026-12-09 | futures/um | klines/1m | GASUSDT | downloaded | `binance/futures/um/klines/GASUSDT/1m/GASUSDT-1m-2026-12-09.zip` | GASUSDT-1m-2026-12-09.csv | 34,790 | 1,440 | `7c3f38516600` |
| Control | GAS | 2026-12-09 | spot | aggTrades | GASUSDT | downloaded | `binance/spot/aggTrades/GASUSDT/GASUSDT-aggTrades-2026-12-09.zip` | GASUSDT-aggTrades-2026-12-09.csv | 17,202 | 1,007 | `19e1d59e6740` |
| Control | GAS | 2026-12-09 | spot | klines/1m | GASUSDT | downloaded | `binance/spot/klines/GASUSDT/1m/GASUSDT-1m-2026-12-09.zip` | GASUSDT-1m-2026-12-09.csv | 16,680 | 1,440 | `f3baa9fe6e0d` |
| Control | HIVE | 2026-12-09 | futures/um | aggTrades | HIVEUSDT | downloaded | `binance/futures/um/aggTrades/HIVEUSDT/HIVEUSDT-aggTrades-2026-12-09.zip` | HIVEUSDT-aggTrades-2026-12-09.csv | 133,167 | 8,743 | `80e5c6b10bbc` |
| Control | HIVE | 2026-12-09 | futures/um | bookDepth | HIVEUSDT | downloaded | `binance/futures/um/bookDepth/HIVEUSDT/HIVEUSDT-bookDepth-2026-12-09.zip` | HIVEUSDT-bookDepth-2026-12-09.csv | 496,334 | 34,560 | `db88f9ec71ce` |
| Control | HIVE | 2026-12-09 | futures/um | klines/1m | HIVEUSDT | downloaded | `binance/futures/um/klines/HIVEUSDT/1m/HIVEUSDT-1m-2026-12-09.zip` | HIVEUSDT-1m-2026-12-09.csv | 39,855 | 1,440 | `e4d1df2e082d` |
| Control | HIVE | 2026-12-09 | spot | aggTrades | HIVEUSDT | downloaded | `binance/spot/aggTrades/HIVEUSDT/HIVEUSDT-aggTrades-2026-12-09.zip` | HIVEUSDT-aggTrades-2026-12-09.csv | 15,058 | 970 | `67f8ca752478` |
| Control | HIVE | 2026-12-09 | spot | klines/1m | HIVEUSDT | downloaded | `binance/spot/klines/HIVEUSDT/1m/HIVEUSDT-1m-2026-12-09.zip` | HIVEUSDT-1m-2026-12-09.csv | 14,190 | 1,440 | `25e841b39e5d` |
| Control | ID | 2026-12-09 | futures/um | aggTrades | IDUSDT | downloaded | `binance/futures/um/aggTrades/IDUSDT/IDUSDT-aggTrades-2026-12-09.zip` | IDUSDT-aggTrades-2026-12-09.csv | 161,698 | 10,248 | `dfb1d7e13f66` |
| Control | ID | 2026-12-09 | futures/um | bookDepth | IDUSDT | downloaded | `binance/futures/um/bookDepth/IDUSDT/IDUSDT-bookDepth-2026-12-09.zip` | IDUSDT-bookDepth-2026-12-09.csv | 511,765 | 34,560 | `3bd979c0780d` |
| Control | ID | 2026-12-09 | futures/um | klines/1m | IDUSDT | downloaded | `binance/futures/um/klines/IDUSDT/1m/IDUSDT-1m-2026-12-09.zip` | IDUSDT-1m-2026-12-09.csv | 41,248 | 1,440 | `9a42dfb684cc` |
| Control | ID | 2026-12-09 | spot | aggTrades | IDUSDT | downloaded | `binance/spot/aggTrades/IDUSDT/IDUSDT-aggTrades-2026-12-09.zip` | IDUSDT-aggTrades-2026-12-09.csv | 28,614 | 1,869 | `c2c8ec020d3f` |
| Control | ID | 2026-12-09 | spot | klines/1m | IDUSDT | downloaded | `binance/spot/klines/IDUSDT/1m/IDUSDT-1m-2026-12-09.zip` | IDUSDT-1m-2026-12-09.csv | 16,685 | 1,440 | `77c6876069c1` |
| Control | IOST | 2026-12-09 | futures/um | aggTrades | IOSTUSDT | downloaded | `binance/futures/um/aggTrades/IOSTUSDT/IOSTUSDT-aggTrades-2026-12-09.zip` | IOSTUSDT-aggTrades-2026-12-09.csv | 737,808 | 46,636 | `bda26f2d23aa` |
| Control | IOST | 2026-12-09 | futures/um | bookDepth | IOSTUSDT | downloaded | `binance/futures/um/bookDepth/IOSTUSDT/IOSTUSDT-bookDepth-2026-12-09.zip` | IOSTUSDT-bookDepth-2026-12-09.csv | 584,163 | 34,560 | `207ffe3eba78` |
| Control | IOST | 2026-12-09 | futures/um | klines/1m | IOSTUSDT | downloaded | `binance/futures/um/klines/IOSTUSDT/1m/IOSTUSDT-1m-2026-12-09.zip` | IOSTUSDT-1m-2026-12-09.csv | 55,080 | 1,440 | `25c102d5f3f2` |
| Control | IOST | 2026-12-09 | spot | aggTrades | IOSTUSDT | downloaded | `binance/spot/aggTrades/IOSTUSDT/IOSTUSDT-aggTrades-2026-12-09.zip` | IOSTUSDT-aggTrades-2026-12-09.csv | 99,287 | 5,674 | `40955a49dc66` |
| Control | IOST | 2026-12-09 | spot | klines/1m | IOSTUSDT | downloaded | `binance/spot/klines/IOSTUSDT/1m/IOSTUSDT-1m-2026-12-09.zip` | IOSTUSDT-1m-2026-12-09.csv | 33,663 | 1,440 | `c16274a66f1b` |
| Control | JST | 2026-12-09 | futures/um | aggTrades | JSTUSDT | downloaded | `binance/futures/um/aggTrades/JSTUSDT/JSTUSDT-aggTrades-2026-12-09.zip` | JSTUSDT-aggTrades-2026-12-09.csv | 368,411 | 25,674 | `cb01650ae9d6` |
| Control | JST | 2026-12-09 | futures/um | bookDepth | JSTUSDT | downloaded | `binance/futures/um/bookDepth/JSTUSDT/JSTUSDT-bookDepth-2026-12-09.zip` | JSTUSDT-bookDepth-2026-12-09.csv | 508,580 | 34,560 | `c37c86b4306f` |
| Control | JST | 2026-12-09 | futures/um | klines/1m | JSTUSDT | downloaded | `binance/futures/um/klines/JSTUSDT/1m/JSTUSDT-1m-2026-12-09.zip` | JSTUSDT-1m-2026-12-09.csv | 46,542 | 1,440 | `6aa5777fab1d` |
| Control | JST | 2026-12-09 | spot | aggTrades | JSTUSDT | downloaded | `binance/spot/aggTrades/JSTUSDT/JSTUSDT-aggTrades-2026-12-09.zip` | JSTUSDT-aggTrades-2026-12-09.csv | 312,760 | 22,466 | `a3e9d19ab9ea` |
| Control | JST | 2026-12-09 | spot | klines/1m | JSTUSDT | downloaded | `binance/spot/klines/JSTUSDT/1m/JSTUSDT-1m-2026-12-09.zip` | JSTUSDT-1m-2026-12-09.csv | 34,144 | 1,440 | `44336adef685` |
| Control | KAVA | 2026-12-09 | futures/um | aggTrades | KAVAUSDT | downloaded | `binance/futures/um/aggTrades/KAVAUSDT/KAVAUSDT-aggTrades-2026-12-09.zip` | KAVAUSDT-aggTrades-2026-12-09.csv | 469,286 | 30,006 | `830441b6a748` |
| Control | KAVA | 2026-12-09 | futures/um | bookDepth | KAVAUSDT | downloaded | `binance/futures/um/bookDepth/KAVAUSDT/KAVAUSDT-bookDepth-2026-12-09.zip` | KAVAUSDT-bookDepth-2026-12-09.csv | 550,293 | 34,560 | `49e1e69b4f5e` |
| Control | KAVA | 2026-12-09 | futures/um | klines/1m | KAVAUSDT | downloaded | `binance/futures/um/klines/KAVAUSDT/1m/KAVAUSDT-1m-2026-12-09.zip` | KAVAUSDT-1m-2026-12-09.csv | 50,677 | 1,440 | `a3e6266015c4` |
| Control | KAVA | 2026-12-09 | spot | aggTrades | KAVAUSDT | downloaded | `binance/spot/aggTrades/KAVAUSDT/KAVAUSDT-aggTrades-2026-12-09.zip` | KAVAUSDT-aggTrades-2026-12-09.csv | 61,385 | 3,497 | `5738d4c2f8dc` |
| Control | KAVA | 2026-12-09 | spot | klines/1m | KAVAUSDT | downloaded | `binance/spot/klines/KAVAUSDT/1m/KAVAUSDT-1m-2026-12-09.zip` | KAVAUSDT-1m-2026-12-09.csv | 27,621 | 1,440 | `e624d21098d7` |
| Control | KNC | 2026-12-09 | futures/um | aggTrades | KNCUSDT | downloaded | `binance/futures/um/aggTrades/KNCUSDT/KNCUSDT-aggTrades-2026-12-09.zip` | KNCUSDT-aggTrades-2026-12-09.csv | 70,182 | 4,573 | `9b10e944f7c2` |
| Control | KNC | 2026-12-09 | futures/um | bookDepth | KNCUSDT | downloaded | `binance/futures/um/bookDepth/KNCUSDT/KNCUSDT-bookDepth-2026-12-09.zip` | KNCUSDT-bookDepth-2026-12-09.csv | 461,815 | 34,560 | `385fa6181e05` |
| Control | KNC | 2026-12-09 | futures/um | klines/1m | KNCUSDT | downloaded | `binance/futures/um/klines/KNCUSDT/1m/KNCUSDT-1m-2026-12-09.zip` | KNCUSDT-1m-2026-12-09.csv | 30,222 | 1,440 | `b9223351762b` |
| Control | KNC | 2026-12-09 | spot | aggTrades | KNCUSDT | downloaded | `binance/spot/aggTrades/KNCUSDT/KNCUSDT-aggTrades-2026-12-09.zip` | KNCUSDT-aggTrades-2026-12-09.csv | 19,388 | 1,217 | `a536f680f58a` |
| Control | KNC | 2026-12-09 | spot | klines/1m | KNCUSDT | downloaded | `binance/spot/klines/KNCUSDT/1m/KNCUSDT-1m-2026-12-09.zip` | KNCUSDT-1m-2026-12-09.csv | 14,894 | 1,440 | `37bd6b5247ca` |
| Control | LAYER | 2026-12-09 | futures/um | aggTrades | LAYERUSDT | downloaded | `binance/futures/um/aggTrades/LAYERUSDT/LAYERUSDT-aggTrades-2026-12-09.zip` | LAYERUSDT-aggTrades-2026-12-09.csv | 397,855 | 25,794 | `ac44644564a2` |
| Control | LAYER | 2026-12-09 | futures/um | bookDepth | LAYERUSDT | downloaded | `binance/futures/um/bookDepth/LAYERUSDT/LAYERUSDT-bookDepth-2026-12-09.zip` | LAYERUSDT-bookDepth-2026-12-09.csv | 547,165 | 34,560 | `071c06448b04` |
| Control | LAYER | 2026-12-09 | futures/um | klines/1m | LAYERUSDT | downloaded | `binance/futures/um/klines/LAYERUSDT/1m/LAYERUSDT-1m-2026-12-09.zip` | LAYERUSDT-1m-2026-12-09.csv | 49,691 | 1,440 | `d9e04d2f962c` |
| Control | LAYER | 2026-12-09 | spot | aggTrades | LAYERUSDT | downloaded | `binance/spot/aggTrades/LAYERUSDT/LAYERUSDT-aggTrades-2026-12-09.zip` | LAYERUSDT-aggTrades-2026-12-09.csv | 116,475 | 7,750 | `2cb3916758a9` |
| Control | LAYER | 2026-12-09 | spot | klines/1m | LAYERUSDT | downloaded | `binance/spot/klines/LAYERUSDT/1m/LAYERUSDT-1m-2026-12-09.zip` | LAYERUSDT-1m-2026-12-09.csv | 29,165 | 1,440 | `9b0909e83a84` |
| Control | MOVE | 2026-12-09 | futures/um | aggTrades | MOVEUSDT | downloaded | `binance/futures/um/aggTrades/MOVEUSDT/MOVEUSDT-aggTrades-2026-12-09.zip` | MOVEUSDT-aggTrades-2026-12-09.csv | 365,701 | 23,328 | `5a0e0373d5bf` |
| Control | MOVE | 2026-12-09 | futures/um | bookDepth | MOVEUSDT | downloaded | `binance/futures/um/bookDepth/MOVEUSDT/MOVEUSDT-bookDepth-2026-12-09.zip` | MOVEUSDT-bookDepth-2026-12-09.csv | 537,500 | 34,560 | `bffd3b0430a6` |
| Control | MOVE | 2026-12-09 | futures/um | klines/1m | MOVEUSDT | downloaded | `binance/futures/um/klines/MOVEUSDT/1m/MOVEUSDT-1m-2026-12-09.zip` | MOVEUSDT-1m-2026-12-09.csv | 50,203 | 1,440 | `c64559068694` |
| Control | MOVE | 2026-12-09 | spot | aggTrades | MOVEUSDT | downloaded | `binance/spot/aggTrades/MOVEUSDT/MOVEUSDT-aggTrades-2026-12-09.zip` | MOVEUSDT-aggTrades-2026-12-09.csv | 110,740 | 6,114 | `30ef59d0e679` |
| Control | MOVE | 2026-12-09 | spot | klines/1m | MOVEUSDT | downloaded | `binance/spot/klines/MOVEUSDT/1m/MOVEUSDT-1m-2026-12-09.zip` | MOVEUSDT-1m-2026-12-09.csv | 42,601 | 1,440 | `8f90483d9919` |
| Control | ONT | 2026-12-09 | futures/um | aggTrades | ONTUSDT | downloaded | `binance/futures/um/aggTrades/ONTUSDT/ONTUSDT-aggTrades-2026-12-09.zip` | ONTUSDT-aggTrades-2026-12-09.csv | 179,451 | 11,475 | `67474f1e4a8f` |
| Control | ONT | 2026-12-09 | futures/um | bookDepth | ONTUSDT | downloaded | `binance/futures/um/bookDepth/ONTUSDT/ONTUSDT-bookDepth-2026-12-09.zip` | ONTUSDT-bookDepth-2026-12-09.csv | 546,658 | 34,560 | `89d1e627c900` |
| Control | ONT | 2026-12-09 | futures/um | klines/1m | ONTUSDT | downloaded | `binance/futures/um/klines/ONTUSDT/1m/ONTUSDT-1m-2026-12-09.zip` | ONTUSDT-1m-2026-12-09.csv | 44,965 | 1,440 | `ff1d9cef8d14` |
| Control | ONT | 2026-12-09 | spot | aggTrades | ONTUSDT | downloaded | `binance/spot/aggTrades/ONTUSDT/ONTUSDT-aggTrades-2026-12-09.zip` | ONTUSDT-aggTrades-2026-12-09.csv | 31,914 | 1,854 | `ff12b850d97f` |
| Control | ONT | 2026-12-09 | spot | klines/1m | ONTUSDT | downloaded | `binance/spot/klines/ONTUSDT/1m/ONTUSDT-1m-2026-12-09.zip` | ONTUSDT-1m-2026-12-09.csv | 20,824 | 1,440 | `19642d182045` |
| Control | PAXG | 2026-12-09 | futures/um | aggTrades | PAXGUSDT | downloaded | `binance/futures/um/aggTrades/PAXGUSDT/PAXGUSDT-aggTrades-2026-12-09.zip` | PAXGUSDT-aggTrades-2026-12-09.csv | 1,743,122 | 128,129 | `5d4bed3bbfac` |
| Control | PAXG | 2026-12-09 | futures/um | bookDepth | PAXGUSDT | downloaded | `binance/futures/um/bookDepth/PAXGUSDT/PAXGUSDT-bookDepth-2026-12-09.zip` | PAXGUSDT-bookDepth-2026-12-09.csv | 528,875 | 34,560 | `03f048932d12` |
| Control | PAXG | 2026-12-09 | futures/um | klines/1m | PAXGUSDT | downloaded | `binance/futures/um/klines/PAXGUSDT/1m/PAXGUSDT-1m-2026-12-09.zip` | PAXGUSDT-1m-2026-12-09.csv | 56,910 | 1,440 | `bd07d6631b05` |
| Control | PAXG | 2026-12-09 | spot | aggTrades | PAXGUSDT | downloaded | `binance/spot/aggTrades/PAXGUSDT/PAXGUSDT-aggTrades-2026-12-09.zip` | PAXGUSDT-aggTrades-2026-12-09.csv | 1,045,848 | 72,042 | `7e3d59f540d8` |
| Control | PAXG | 2026-12-09 | spot | klines/1m | PAXGUSDT | downloaded | `binance/spot/klines/PAXGUSDT/1m/PAXGUSDT-1m-2026-12-09.zip` | PAXGUSDT-1m-2026-12-09.csv | 55,075 | 1,440 | `ff554ecfa637` |
| Control | PEOPLE | 2026-12-09 | futures/um | aggTrades | PEOPLEUSDT | downloaded | `binance/futures/um/aggTrades/PEOPLEUSDT/PEOPLEUSDT-aggTrades-2026-12-09.zip` | PEOPLEUSDT-aggTrades-2026-12-09.csv | 382,945 | 24,819 | `d72b54c1a61e` |
| Control | PEOPLE | 2026-12-09 | futures/um | bookDepth | PEOPLEUSDT | downloaded | `binance/futures/um/bookDepth/PEOPLEUSDT/PEOPLEUSDT-bookDepth-2026-12-09.zip` | PEOPLEUSDT-bookDepth-2026-12-09.csv | 547,018 | 34,560 | `78039fcf603a` |
| Control | PEOPLE | 2026-12-09 | futures/um | klines/1m | PEOPLEUSDT | downloaded | `binance/futures/um/klines/PEOPLEUSDT/1m/PEOPLEUSDT-1m-2026-12-09.zip` | PEOPLEUSDT-1m-2026-12-09.csv | 49,553 | 1,440 | `7ec97034cdfc` |
| Control | PEOPLE | 2026-12-09 | spot | aggTrades | PEOPLEUSDT | downloaded | `binance/spot/aggTrades/PEOPLEUSDT/PEOPLEUSDT-aggTrades-2026-12-09.zip` | PEOPLEUSDT-aggTrades-2026-12-09.csv | 20,287 | 1,184 | `c8e4311fd6bf` |
| Control | PEOPLE | 2026-12-09 | spot | klines/1m | PEOPLEUSDT | downloaded | `binance/spot/klines/PEOPLEUSDT/1m/PEOPLEUSDT-1m-2026-12-09.zip` | PEOPLEUSDT-1m-2026-12-09.csv | 17,484 | 1,440 | `657baa5c99af` |
| Control | POLYX | 2026-12-09 | futures/um | aggTrades | POLYXUSDT | downloaded | `binance/futures/um/aggTrades/POLYXUSDT/POLYXUSDT-aggTrades-2026-12-09.zip` | POLYXUSDT-aggTrades-2026-12-09.csv | 151,982 | 10,179 | `d8eeeed57529` |
| Control | POLYX | 2026-12-09 | futures/um | bookDepth | POLYXUSDT | downloaded | `binance/futures/um/bookDepth/POLYXUSDT/POLYXUSDT-bookDepth-2026-12-09.zip` | POLYXUSDT-bookDepth-2026-12-09.csv | 505,803 | 34,560 | `1fd6213a8f75` |
| Control | POLYX | 2026-12-09 | futures/um | klines/1m | POLYXUSDT | downloaded | `binance/futures/um/klines/POLYXUSDT/1m/POLYXUSDT-1m-2026-12-09.zip` | POLYXUSDT-1m-2026-12-09.csv | 38,900 | 1,440 | `e3cde3f10c9c` |
| Control | POLYX | 2026-12-09 | spot | aggTrades | POLYXUSDT | downloaded | `binance/spot/aggTrades/POLYXUSDT/POLYXUSDT-aggTrades-2026-12-09.zip` | POLYXUSDT-aggTrades-2026-12-09.csv | 38,936 | 2,255 | `0c5fc4bb7a58` |
| Control | POLYX | 2026-12-09 | spot | klines/1m | POLYXUSDT | downloaded | `binance/spot/klines/POLYXUSDT/1m/POLYXUSDT-1m-2026-12-09.zip` | POLYXUSDT-1m-2026-12-09.csv | 21,062 | 1,440 | `a2c0b8667b27` |
| Control | PUNDIX | 2026-12-09 | futures/um | aggTrades | PUNDIXUSDT | downloaded | `binance/futures/um/aggTrades/PUNDIXUSDT/PUNDIXUSDT-aggTrades-2026-12-09.zip` | PUNDIXUSDT-aggTrades-2026-12-09.csv | 182,209 | 13,257 | `82ba11ff54c2` |
| Control | PUNDIX | 2026-12-09 | futures/um | bookDepth | PUNDIXUSDT | downloaded | `binance/futures/um/bookDepth/PUNDIXUSDT/PUNDIXUSDT-bookDepth-2026-12-09.zip` | PUNDIXUSDT-bookDepth-2026-12-09.csv | 486,597 | 34,560 | `0a941979b023` |
| Control | PUNDIX | 2026-12-09 | futures/um | klines/1m | PUNDIXUSDT | downloaded | `binance/futures/um/klines/PUNDIXUSDT/1m/PUNDIXUSDT-1m-2026-12-09.zip` | PUNDIXUSDT-1m-2026-12-09.csv | 40,607 | 1,440 | `09a808b243bd` |
| Control | PUNDIX | 2026-12-09 | spot | aggTrades | PUNDIXUSDT | downloaded | `binance/spot/aggTrades/PUNDIXUSDT/PUNDIXUSDT-aggTrades-2026-12-09.zip` | PUNDIXUSDT-aggTrades-2026-12-09.csv | 14,539 | 836 | `42da50f1dd27` |
| Control | PUNDIX | 2026-12-09 | spot | klines/1m | PUNDIXUSDT | downloaded | `binance/spot/klines/PUNDIXUSDT/1m/PUNDIXUSDT-1m-2026-12-09.zip` | PUNDIXUSDT-1m-2026-12-09.csv | 15,365 | 1,440 | `2a336dceae4b` |
| Control | STEEM | 2026-12-09 | futures/um | aggTrades | STEEMUSDT | downloaded | `binance/futures/um/aggTrades/STEEMUSDT/STEEMUSDT-aggTrades-2026-12-09.zip` | STEEMUSDT-aggTrades-2026-12-09.csv | 148,314 | 10,000 | `65d8e3cf09b1` |
| Control | STEEM | 2026-12-09 | futures/um | bookDepth | STEEMUSDT | downloaded | `binance/futures/um/bookDepth/STEEMUSDT/STEEMUSDT-bookDepth-2026-12-09.zip` | STEEMUSDT-bookDepth-2026-12-09.csv | 482,729 | 34,560 | `324cfebd77d2` |
| Control | STEEM | 2026-12-09 | futures/um | klines/1m | STEEMUSDT | downloaded | `binance/futures/um/klines/STEEMUSDT/1m/STEEMUSDT-1m-2026-12-09.zip` | STEEMUSDT-1m-2026-12-09.csv | 40,201 | 1,440 | `7939583296aa` |
| Control | STEEM | 2026-12-09 | spot | aggTrades | STEEMUSDT | downloaded | `binance/spot/aggTrades/STEEMUSDT/STEEMUSDT-aggTrades-2026-12-09.zip` | STEEMUSDT-aggTrades-2026-12-09.csv | 35,501 | 2,046 | `408b5ceedfc1` |
| Control | STEEM | 2026-12-09 | spot | klines/1m | STEEMUSDT | downloaded | `binance/spot/klines/STEEMUSDT/1m/STEEMUSDT-1m-2026-12-09.zip` | STEEMUSDT-1m-2026-12-09.csv | 22,002 | 1,440 | `e32905cef344` |
| Control | SUN | 2026-12-09 | futures/um | aggTrades | SUNUSDT | downloaded | `binance/futures/um/aggTrades/SUNUSDT/SUNUSDT-aggTrades-2026-12-09.zip` | SUNUSDT-aggTrades-2026-12-09.csv | 138,493 | 8,932 | `d9a47e488dc5` |
| Control | SUN | 2026-12-09 | futures/um | bookDepth | SUNUSDT | downloaded | `binance/futures/um/bookDepth/SUNUSDT/SUNUSDT-bookDepth-2026-12-09.zip` | SUNUSDT-bookDepth-2026-12-09.csv | 519,262 | 34,560 | `cceef3de135f` |
| Control | SUN | 2026-12-09 | futures/um | klines/1m | SUNUSDT | downloaded | `binance/futures/um/klines/SUNUSDT/1m/SUNUSDT-1m-2026-12-09.zip` | SUNUSDT-1m-2026-12-09.csv | 39,408 | 1,440 | `4af9a0861899` |
| Control | SUN | 2026-12-09 | spot | aggTrades | SUNUSDT | downloaded | `binance/spot/aggTrades/SUNUSDT/SUNUSDT-aggTrades-2026-12-09.zip` | SUNUSDT-aggTrades-2026-12-09.csv | 23,545 | 1,394 | `5e6a790c2637` |
| Control | SUN | 2026-12-09 | spot | klines/1m | SUNUSDT | downloaded | `binance/spot/klines/SUNUSDT/1m/SUNUSDT-1m-2026-12-09.zip` | SUNUSDT-1m-2026-12-09.csv | 18,115 | 1,440 | `93730ffa1c51` |
| Control | TRB | 2026-12-09 | futures/um | aggTrades | TRBUSDT | downloaded | `binance/futures/um/aggTrades/TRBUSDT/TRBUSDT-aggTrades-2026-12-09.zip` | TRBUSDT-aggTrades-2026-12-09.csv | 882,166 | 65,815 | `2f4825e06e9d` |
| Control | TRB | 2026-12-09 | futures/um | bookDepth | TRBUSDT | downloaded | `binance/futures/um/bookDepth/TRBUSDT/TRBUSDT-bookDepth-2026-12-09.zip` | TRBUSDT-bookDepth-2026-12-09.csv | 463,365 | 34,560 | `3901f9b290c0` |
| Control | TRB | 2026-12-09 | futures/um | klines/1m | TRBUSDT | downloaded | `binance/futures/um/klines/TRBUSDT/1m/TRBUSDT-1m-2026-12-09.zip` | TRBUSDT-1m-2026-12-09.csv | 46,199 | 1,440 | `cdf66d2546f0` |
| Control | TRB | 2026-12-09 | spot | aggTrades | TRBUSDT | downloaded | `binance/spot/aggTrades/TRBUSDT/TRBUSDT-aggTrades-2026-12-09.zip` | TRBUSDT-aggTrades-2026-12-09.csv | 47,625 | 2,609 | `36c1f4024226` |
| Control | TRB | 2026-12-09 | spot | klines/1m | TRBUSDT | downloaded | `binance/spot/klines/TRBUSDT/1m/TRBUSDT-1m-2026-12-09.zip` | TRBUSDT-1m-2026-12-09.csv | 26,284 | 1,440 | `6498d97d026a` |
| Control | TRX | 2026-12-09 | futures/um | aggTrades | TRXUSDT | downloaded | `binance/futures/um/aggTrades/TRXUSDT/TRXUSDT-aggTrades-2026-12-09.zip` | TRXUSDT-aggTrades-2026-12-09.csv | 1,107,370 | 77,129 | `e388510a023d` |
| Control | TRX | 2026-12-09 | futures/um | bookDepth | TRXUSDT | downloaded | `binance/futures/um/bookDepth/TRXUSDT/TRXUSDT-bookDepth-2026-12-09.zip` | TRXUSDT-bookDepth-2026-12-09.csv | 546,364 | 34,560 | `013e25aab5a1` |
| Control | TRX | 2026-12-09 | futures/um | klines/1m | TRXUSDT | downloaded | `binance/futures/um/klines/TRXUSDT/1m/TRXUSDT-1m-2026-12-09.zip` | TRXUSDT-1m-2026-12-09.csv | 49,845 | 1,440 | `f0f1d230cd1b` |
| Control | TRX | 2026-12-09 | spot | aggTrades | TRXUSDT | downloaded | `binance/spot/aggTrades/TRXUSDT/TRXUSDT-aggTrades-2026-12-09.zip` | TRXUSDT-aggTrades-2026-12-09.csv | 967,313 | 57,673 | `125ff6f31979` |
| Control | TRX | 2026-12-09 | spot | klines/1m | TRXUSDT | downloaded | `binance/spot/klines/TRXUSDT/1m/TRXUSDT-1m-2026-12-09.zip` | TRXUSDT-1m-2026-12-09.csv | 49,691 | 1,440 | `00bc78dbe848` |
| Control | TURTLE | 2026-12-09 | futures/um | aggTrades | TURTLEUSDT | downloaded | `binance/futures/um/aggTrades/TURTLEUSDT/TURTLEUSDT-aggTrades-2026-12-09.zip` | TURTLEUSDT-aggTrades-2026-12-09.csv | 159,505 | 10,258 | `655b5b62ff4a` |
| Control | TURTLE | 2026-12-09 | futures/um | bookDepth | TURTLEUSDT | downloaded | `binance/futures/um/bookDepth/TURTLEUSDT/TURTLEUSDT-bookDepth-2026-12-09.zip` | TURTLEUSDT-bookDepth-2026-12-09.csv | 489,019 | 34,560 | `6293e4285f3d` |
| Control | TURTLE | 2026-12-09 | futures/um | klines/1m | TURTLEUSDT | downloaded | `binance/futures/um/klines/TURTLEUSDT/1m/TURTLEUSDT-1m-2026-12-09.zip` | TURTLEUSDT-1m-2026-12-09.csv | 42,092 | 1,440 | `1308e92f04e2` |
| Control | TURTLE | 2026-12-09 | spot | aggTrades | TURTLEUSDT | downloaded | `binance/spot/aggTrades/TURTLEUSDT/TURTLEUSDT-aggTrades-2026-12-09.zip` | TURTLEUSDT-aggTrades-2026-12-09.csv | 11,680 | 680 | `9dc6ae235952` |
| Control | TURTLE | 2026-12-09 | spot | klines/1m | TURTLEUSDT | downloaded | `binance/spot/klines/TURTLEUSDT/1m/TURTLEUSDT-1m-2026-12-09.zip` | TURTLEUSDT-1m-2026-12-09.csv | 14,144 | 1,440 | `107e7f81df7d` |
| Control | XAUT | 2026-12-09 | futures/um | aggTrades | XAUTUSDT | downloaded | `binance/futures/um/aggTrades/XAUTUSDT/XAUTUSDT-aggTrades-2026-12-09.zip` | XAUTUSDT-aggTrades-2026-12-09.csv | 1,415,471 | 102,825 | `fa19b3159888` |
| Control | XAUT | 2026-12-09 | futures/um | bookDepth | XAUTUSDT | downloaded | `binance/futures/um/bookDepth/XAUTUSDT/XAUTUSDT-bookDepth-2026-12-09.zip` | XAUTUSDT-bookDepth-2026-12-09.csv | 528,355 | 34,560 | `57401c856b8d` |
| Control | XAUT | 2026-12-09 | futures/um | klines/1m | XAUTUSDT | downloaded | `binance/futures/um/klines/XAUTUSDT/1m/XAUTUSDT-1m-2026-12-09.zip` | XAUTUSDT-1m-2026-12-09.csv | 53,392 | 1,440 | `e4ba7a195140` |
| Control | XAUT | 2026-12-09 | spot | aggTrades | XAUTUSDT | downloaded | `binance/spot/aggTrades/XAUTUSDT/XAUTUSDT-aggTrades-2026-12-09.zip` | XAUTUSDT-aggTrades-2026-12-09.csv | 1,090,104 | 73,542 | `388eac695382` |
| Control | XAUT | 2026-12-09 | spot | klines/1m | XAUTUSDT | downloaded | `binance/spot/klines/XAUTUSDT/1m/XAUTUSDT-1m-2026-12-09.zip` | XAUTUSDT-1m-2026-12-09.csv | 57,750 | 1,440 | `8aa9bc216936` |
| Control | XLM | 2026-12-09 | futures/um | aggTrades | XLMUSDT | downloaded | `binance/futures/um/aggTrades/XLMUSDT/XLMUSDT-aggTrades-2026-12-09.zip` | XLMUSDT-aggTrades-2026-12-09.csv | 1,651,996 | 108,727 | `334d3e0d5b00` |
| Control | XLM | 2026-12-09 | futures/um | bookDepth | XLMUSDT | downloaded | `binance/futures/um/bookDepth/XLMUSDT/XLMUSDT-bookDepth-2026-12-09.zip` | XLMUSDT-bookDepth-2026-12-09.csv | 552,693 | 34,560 | `5b9516202535` |
| Control | XLM | 2026-12-09 | futures/um | klines/1m | XLMUSDT | downloaded | `binance/futures/um/klines/XLMUSDT/1m/XLMUSDT-1m-2026-12-09.zip` | XLMUSDT-1m-2026-12-09.csv | 52,397 | 1,440 | `302a3dd66601` |
| Control | XLM | 2026-12-09 | spot | aggTrades | XLMUSDT | downloaded | `binance/spot/aggTrades/XLMUSDT/XLMUSDT-aggTrades-2026-12-09.zip` | XLMUSDT-aggTrades-2026-12-09.csv | 266,917 | 15,395 | `d42e1223d154` |
| Control | XLM | 2026-12-09 | spot | klines/1m | XLMUSDT | downloaded | `binance/spot/klines/XLMUSDT/1m/XLMUSDT-1m-2026-12-09.zip` | XLMUSDT-1m-2026-12-09.csv | 43,138 | 1,440 | `ab045f0a0f0e` |
| Control | ZBT | 2026-12-09 | futures/um | aggTrades | ZBTUSDT | downloaded | `binance/futures/um/aggTrades/ZBTUSDT/ZBTUSDT-aggTrades-2026-12-09.zip` | ZBTUSDT-aggTrades-2026-12-09.csv | 181,884 | 12,057 | `e9b613f21672` |
| Control | ZBT | 2026-12-09 | futures/um | bookDepth | ZBTUSDT | downloaded | `binance/futures/um/bookDepth/ZBTUSDT/ZBTUSDT-bookDepth-2026-12-09.zip` | ZBTUSDT-bookDepth-2026-12-09.csv | 514,063 | 34,560 | `e6395afa823b` |
| Control | ZBT | 2026-12-09 | futures/um | klines/1m | ZBTUSDT | downloaded | `binance/futures/um/klines/ZBTUSDT/1m/ZBTUSDT-1m-2026-12-09.zip` | ZBTUSDT-1m-2026-12-09.csv | 43,252 | 1,440 | `2baefafbd808` |
| Control | ZBT | 2026-12-09 | spot | aggTrades | ZBTUSDT | downloaded | `binance/spot/aggTrades/ZBTUSDT/ZBTUSDT-aggTrades-2026-12-09.zip` | ZBTUSDT-aggTrades-2026-12-09.csv | 17,847 | 976 | `0c804002f3e8` |
| Control | ZBT | 2026-12-09 | spot | klines/1m | ZBTUSDT | downloaded | `binance/spot/klines/ZBTUSDT/1m/ZBTUSDT-1m-2026-12-09.zip` | ZBTUSDT-1m-2026-12-09.csv | 18,625 | 1,440 | `ac8eddcc2b21` |
| Target | ARK | 2026-12-10 | futures/um | aggTrades | ARKUSDT | downloaded | `binance/futures/um/aggTrades/ARKUSDT/ARKUSDT-aggTrades-2026-12-10.zip` | ARKUSDT-aggTrades-2026-12-10.csv | 123,128 | 8,212 | `e656f46494b1` |
| Target | ARK | 2026-12-10 | futures/um | bookDepth | ARKUSDT | downloaded | `binance/futures/um/bookDepth/ARKUSDT/ARKUSDT-bookDepth-2026-12-10.zip` | ARKUSDT-bookDepth-2026-12-10.csv | 454,519 | 34,560 | `fca237f9c6c3` |
| Target | ARK | 2026-12-10 | futures/um | klines/1m | ARKUSDT | downloaded | `binance/futures/um/klines/ARKUSDT/1m/ARKUSDT-1m-2026-12-10.zip` | ARKUSDT-1m-2026-12-10.csv | 36,168 | 1,440 | `b8ccfc1f0e0b` |
| Target | ARK | 2026-12-10 | spot | aggTrades | ARKBTC | HTTP 404 (NoSuchKey) | `binance/spot/aggTrades/ARKBTC/ARKBTC-aggTrades-2026-12-10.zip` | — | — | — | — |
| Target | ARK | 2026-12-10 | spot | aggTrades | ARKBUSD | HTTP 404 (NoSuchKey) | `binance/spot/aggTrades/ARKBUSD/ARKBUSD-aggTrades-2026-12-10.zip` | — | — | — | — |
| Target | ARK | 2026-12-10 | spot | aggTrades | ARKETH | HTTP 404 (NoSuchKey) | `binance/spot/aggTrades/ARKETH/ARKETH-aggTrades-2026-12-10.zip` | — | — | — | — |
| Target | ARK | 2026-12-10 | spot | aggTrades | ARKTRY | downloaded | `binance/spot/aggTrades/ARKTRY/ARKTRY-aggTrades-2026-12-10.zip` | ARKTRY-aggTrades-2026-12-10.csv | 2,429 | 140 | `0b42231dc86b` |
| Target | ARK | 2026-12-10 | spot | aggTrades | ARKUSDT | downloaded | `binance/spot/aggTrades/ARKUSDT/ARKUSDT-aggTrades-2026-12-10.zip` | ARKUSDT-aggTrades-2026-12-10.csv | 12,255 | 706 | `a6840d4881b8` |
| Target | ARK | 2026-12-10 | spot | klines/1m | ARKBTC | HTTP 404 (NoSuchKey) | `binance/spot/klines/ARKBTC/1m/ARKBTC-1m-2026-12-10.zip` | — | — | — | — |
| Target | ARK | 2026-12-10 | spot | klines/1m | ARKBUSD | HTTP 404 (NoSuchKey) | `binance/spot/klines/ARKBUSD/1m/ARKBUSD-1m-2026-12-10.zip` | — | — | — | — |
| Target | ARK | 2026-12-10 | spot | klines/1m | ARKETH | HTTP 404 (NoSuchKey) | `binance/spot/klines/ARKETH/1m/ARKETH-1m-2026-12-10.zip` | — | — | — | — |
| Target | ARK | 2026-12-10 | spot | klines/1m | ARKTRY | downloaded | `binance/spot/klines/ARKTRY/1m/ARKTRY-1m-2026-12-10.zip` | ARKTRY-1m-2026-12-10.csv | 10,800 | 1,440 | `d3acc9d44dec` |
| Target | ARK | 2026-12-10 | spot | klines/1m | ARKUSDT | downloaded | `binance/spot/klines/ARKUSDT/1m/ARKUSDT-1m-2026-12-10.zip` | ARKUSDT-1m-2026-12-10.csv | 15,886 | 1,440 | `3c0decf2e28c` |
| Target | B2 | 2026-12-10 | futures/um | aggTrades | B2USDT | downloaded | `binance/futures/um/aggTrades/B2USDT/B2USDT-aggTrades-2026-12-10.zip` | B2USDT-aggTrades-2026-12-10.csv | 474,261 | 34,919 | `b816e8aed39f` |
| Target | B2 | 2026-12-10 | futures/um | bookDepth | B2USDT | downloaded | `binance/futures/um/bookDepth/B2USDT/B2USDT-bookDepth-2026-12-10.zip` | B2USDT-bookDepth-2026-12-10.csv | 454,125 | 34,560 | `8c2383b9ca4b` |
| Target | B2 | 2026-12-10 | futures/um | klines/1m | B2USDT | downloaded | `binance/futures/um/klines/B2USDT/1m/B2USDT-1m-2026-12-10.zip` | B2USDT-1m-2026-12-10.csv | 41,983 | 1,440 | `cac4a58252da` |
| Target | BASED | 2026-12-10 | futures/um | aggTrades | BASEDUSDT | downloaded | `binance/futures/um/aggTrades/BASEDUSDT/BASEDUSDT-aggTrades-2026-12-10.zip` | BASEDUSDT-aggTrades-2026-12-10.csv | 250,367 | 16,904 | `3c1a3463bd78` |
| Target | BASED | 2026-12-10 | futures/um | bookDepth | BASEDUSDT | downloaded | `binance/futures/um/bookDepth/BASEDUSDT/BASEDUSDT-bookDepth-2026-12-10.zip` | BASEDUSDT-bookDepth-2026-12-10.csv | 502,861 | 34,560 | `729b269cb5ca` |
| Target | BASED | 2026-12-10 | futures/um | klines/1m | BASEDUSDT | downloaded | `binance/futures/um/klines/BASEDUSDT/1m/BASEDUSDT-1m-2026-12-10.zip` | BASEDUSDT-1m-2026-12-10.csv | 44,582 | 1,440 | `6c225f8f6dd7` |
| Target | CLO | 2026-12-10 | futures/um | aggTrades | CLOUSDT | downloaded | `binance/futures/um/aggTrades/CLOUSDT/CLOUSDT-aggTrades-2026-12-10.zip` | CLOUSDT-aggTrades-2026-12-10.csv | 195,407 | 13,084 | `fac340135cc6` |
| Target | CLO | 2026-12-10 | futures/um | bookDepth | CLOUSDT | downloaded | `binance/futures/um/bookDepth/CLOUSDT/CLOUSDT-bookDepth-2026-12-10.zip` | CLOUSDT-bookDepth-2026-12-10.csv | 491,059 | 34,560 | `37295c88cd55` |
| Target | CLO | 2026-12-10 | futures/um | klines/1m | CLOUSDT | downloaded | `binance/futures/um/klines/CLOUSDT/1m/CLOUSDT-1m-2026-12-10.zip` | CLOUSDT-1m-2026-12-10.csv | 42,978 | 1,440 | `0f4ed954413a` |
| Target | EDEN (OPENEDEN) | 2026-12-10 | futures/um | aggTrades | EDENUSDT | downloaded | `binance/futures/um/aggTrades/EDENUSDT/EDENUSDT-aggTrades-2026-12-10.zip` | EDENUSDT-aggTrades-2026-12-10.csv | 52,362,357 | 4,030,530 | `9e16db78a462` |
| Target | EDEN (OPENEDEN) | 2026-12-10 | futures/um | bookDepth | EDENUSDT | downloaded | `binance/futures/um/bookDepth/EDENUSDT/EDENUSDT-bookDepth-2026-12-10.zip` | EDENUSDT-bookDepth-2026-12-10.csv | 525,336 | 34,560 | `c866e387ee1f` |
| Target | EDEN (OPENEDEN) | 2026-12-10 | futures/um | klines/1m | EDENUSDT | downloaded | `binance/futures/um/klines/EDENUSDT/1m/EDENUSDT-1m-2026-12-10.zip` | EDENUSDT-1m-2026-12-10.csv | 62,929 | 1,440 | `9d19c889cf15` |
| Target | EDEN (OPENEDEN) | 2026-12-10 | spot | aggTrades | EDENBNB | HTTP 404 (NoSuchKey) | `binance/spot/aggTrades/EDENBNB/EDENBNB-aggTrades-2026-12-10.zip` | — | — | — | — |
| Target | EDEN (OPENEDEN) | 2026-12-10 | spot | aggTrades | EDENFDUSD | HTTP 404 (NoSuchKey) | `binance/spot/aggTrades/EDENFDUSD/EDENFDUSD-aggTrades-2026-12-10.zip` | — | — | — | — |
| Target | EDEN (OPENEDEN) | 2026-12-10 | spot | aggTrades | EDENTRY | downloaded | `binance/spot/aggTrades/EDENTRY/EDENTRY-aggTrades-2026-12-10.zip` | EDENTRY-aggTrades-2026-12-10.csv | 1,609,567 | 95,216 | `841906d85fa3` |
| Target | EDEN (OPENEDEN) | 2026-12-10 | spot | aggTrades | EDENUSDC | downloaded | `binance/spot/aggTrades/EDENUSDC/EDENUSDC-aggTrades-2026-12-10.zip` | EDENUSDC-aggTrades-2026-12-10.csv | 350,299 | 21,195 | `c0dac0dad063` |
| Target | EDEN (OPENEDEN) | 2026-12-10 | spot | aggTrades | EDENUSDT | downloaded | `binance/spot/aggTrades/EDENUSDT/EDENUSDT-aggTrades-2026-12-10.zip` | EDENUSDT-aggTrades-2026-12-10.csv | 7,943,841 | 507,321 | `79e301fe7aff` |
| Target | EDEN (OPENEDEN) | 2026-12-10 | spot | klines/1m | EDENBNB | HTTP 404 (NoSuchKey) | `binance/spot/klines/EDENBNB/1m/EDENBNB-1m-2026-12-10.zip` | — | — | — | — |
| Target | EDEN (OPENEDEN) | 2026-12-10 | spot | klines/1m | EDENFDUSD | HTTP 404 (NoSuchKey) | `binance/spot/klines/EDENFDUSD/1m/EDENFDUSD-1m-2026-12-10.zip` | — | — | — | — |
| Target | EDEN (OPENEDEN) | 2026-12-10 | spot | klines/1m | EDENTRY | downloaded | `binance/spot/klines/EDENTRY/1m/EDENTRY-1m-2026-12-10.zip` | EDENTRY-1m-2026-12-10.csv | 59,351 | 1,440 | `8462d2e8dd34` |
| Target | EDEN (OPENEDEN) | 2026-12-10 | spot | klines/1m | EDENUSDC | downloaded | `binance/spot/klines/EDENUSDC/1m/EDENUSDC-1m-2026-12-10.zip` | EDENUSDC-1m-2026-12-10.csv | 47,002 | 1,440 | `f87f3442c932` |
| Target | EDEN (OPENEDEN) | 2026-12-10 | spot | klines/1m | EDENUSDT | downloaded | `binance/spot/klines/EDENUSDT/1m/EDENUSDT-1m-2026-12-10.zip` | EDENUSDT-1m-2026-12-10.csv | 63,293 | 1,440 | `0f4001a48d91` |
| Target | FRAX | 2026-12-10 | futures/um | aggTrades | FRAXUSDT | downloaded | `binance/futures/um/aggTrades/FRAXUSDT/FRAXUSDT-aggTrades-2026-12-10.zip` | FRAXUSDT-aggTrades-2026-12-10.csv | 78,660 | 5,472 | `22bed2d2c855` |
| Target | FRAX | 2026-12-10 | futures/um | bookDepth | FRAXUSDT | downloaded | `binance/futures/um/bookDepth/FRAXUSDT/FRAXUSDT-bookDepth-2026-12-10.zip` | FRAXUSDT-bookDepth-2026-12-10.csv | 439,820 | 34,560 | `e98d42829bc6` |
| Target | FRAX | 2026-12-10 | futures/um | klines/1m | FRAXUSDT | downloaded | `binance/futures/um/klines/FRAXUSDT/1m/FRAXUSDT-1m-2026-12-10.zip` | FRAXUSDT-1m-2026-12-10.csv | 32,228 | 1,440 | `188a9644c670` |
| Target | FRAX | 2026-12-10 | spot | aggTrades | FRAXUSDT | downloaded | `binance/spot/aggTrades/FRAXUSDT/FRAXUSDT-aggTrades-2026-12-10.zip` | FRAXUSDT-aggTrades-2026-12-10.csv | 22,442 | 1,513 | `5e9f66e47b07` |
| Target | FRAX | 2026-12-10 | spot | klines/1m | FRAXUSDT | downloaded | `binance/spot/klines/FRAXUSDT/1m/FRAXUSDT-1m-2026-12-10.zip` | FRAXUSDT-1m-2026-12-10.csv | 16,856 | 1,440 | `9418c4a2e8bb` |
| Target | NOT | 2026-12-10 | futures/um | aggTrades | NOTUSDT | downloaded | `binance/futures/um/aggTrades/NOTUSDT/NOTUSDT-aggTrades-2026-12-10.zip` | NOTUSDT-aggTrades-2026-12-10.csv | 257,038 | 15,798 | `7574f050a5c0` |
| Target | NOT | 2026-12-10 | futures/um | bookDepth | NOTUSDT | downloaded | `binance/futures/um/bookDepth/NOTUSDT/NOTUSDT-bookDepth-2026-12-10.zip` | NOTUSDT-bookDepth-2026-12-10.csv | 588,866 | 34,560 | `7eb3e71fac7f` |
| Target | NOT | 2026-12-10 | futures/um | klines/1m | NOTUSDT | downloaded | `binance/futures/um/klines/NOTUSDT/1m/NOTUSDT-1m-2026-12-10.zip` | NOTUSDT-1m-2026-12-10.csv | 48,554 | 1,440 | `f4ba120f923b` |
| Target | NOT | 2026-12-10 | spot | aggTrades | NOTBNB | HTTP 404 (NoSuchKey) | `binance/spot/aggTrades/NOTBNB/NOTBNB-aggTrades-2026-12-10.zip` | — | — | — | — |
| Target | NOT | 2026-12-10 | spot | aggTrades | NOTBRL | HTTP 404 (NoSuchKey) | `binance/spot/aggTrades/NOTBRL/NOTBRL-aggTrades-2026-12-10.zip` | — | — | — | — |
| Target | NOT | 2026-12-10 | spot | aggTrades | NOTEUR | HTTP 404 (NoSuchKey) | `binance/spot/aggTrades/NOTEUR/NOTEUR-aggTrades-2026-12-10.zip` | — | — | — | — |
| Target | NOT | 2026-12-10 | spot | aggTrades | NOTFDUSD | HTTP 404 (NoSuchKey) | `binance/spot/aggTrades/NOTFDUSD/NOTFDUSD-aggTrades-2026-12-10.zip` | — | — | — | — |
| Target | NOT | 2026-12-10 | spot | aggTrades | NOTTRY | downloaded | `binance/spot/aggTrades/NOTTRY/NOTTRY-aggTrades-2026-12-10.zip` | NOTTRY-aggTrades-2026-12-10.csv | 3,547 | 204 | `9904d930ead2` |
| Target | NOT | 2026-12-10 | spot | aggTrades | NOTUSDC | downloaded | `binance/spot/aggTrades/NOTUSDC/NOTUSDC-aggTrades-2026-12-10.zip` | NOTUSDC-aggTrades-2026-12-10.csv | 2,842 | 140 | `ddbfb10ae9a7` |
| Target | NOT | 2026-12-10 | spot | aggTrades | NOTUSDT | downloaded | `binance/spot/aggTrades/NOTUSDT/NOTUSDT-aggTrades-2026-12-10.zip` | NOTUSDT-aggTrades-2026-12-10.csv | 113,313 | 6,560 | `9bc3c21b7a5a` |
| Target | NOT | 2026-12-10 | spot | klines/1m | NOTBNB | HTTP 404 (NoSuchKey) | `binance/spot/klines/NOTBNB/1m/NOTBNB-1m-2026-12-10.zip` | — | — | — | — |
| Target | NOT | 2026-12-10 | spot | klines/1m | NOTBRL | HTTP 404 (NoSuchKey) | `binance/spot/klines/NOTBRL/1m/NOTBRL-1m-2026-12-10.zip` | — | — | — | — |
| Target | NOT | 2026-12-10 | spot | klines/1m | NOTEUR | HTTP 404 (NoSuchKey) | `binance/spot/klines/NOTEUR/1m/NOTEUR-1m-2026-12-10.zip` | — | — | — | — |
| Target | NOT | 2026-12-10 | spot | klines/1m | NOTFDUSD | HTTP 404 (NoSuchKey) | `binance/spot/klines/NOTFDUSD/1m/NOTFDUSD-1m-2026-12-10.zip` | — | — | — | — |
| Target | NOT | 2026-12-10 | spot | klines/1m | NOTTRY | downloaded | `binance/spot/klines/NOTTRY/1m/NOTTRY-1m-2026-12-10.zip` | NOTTRY-1m-2026-12-10.csv | 11,364 | 1,440 | `fc1dac96f857` |
| Target | NOT | 2026-12-10 | spot | klines/1m | NOTUSDC | downloaded | `binance/spot/klines/NOTUSDC/1m/NOTUSDC-1m-2026-12-10.zip` | NOTUSDC-1m-2026-12-10.csv | 11,821 | 1,440 | `d602d0ac6e85` |
| Target | NOT | 2026-12-10 | spot | klines/1m | NOTUSDT | downloaded | `binance/spot/klines/NOTUSDT/1m/NOTUSDT-1m-2026-12-10.zip` | NOTUSDT-1m-2026-12-10.csv | 25,995 | 1,440 | `0218d7d24d78` |
| Target | POWER | 2026-12-10 | futures/um | aggTrades | POWERUSDT | downloaded | `binance/futures/um/aggTrades/POWERUSDT/POWERUSDT-aggTrades-2026-12-10.zip` | POWERUSDT-aggTrades-2026-12-10.csv | 35,400,064 | 2,811,105 | `e6bd1bf1bb67` |
| Target | POWER | 2026-12-10 | futures/um | bookDepth | POWERUSDT | downloaded | `binance/futures/um/bookDepth/POWERUSDT/POWERUSDT-bookDepth-2026-12-10.zip` | POWERUSDT-bookDepth-2026-12-10.csv | 506,759 | 34,560 | `a097689a808f` |
| Target | POWER | 2026-12-10 | futures/um | klines/1m | POWERUSDT | downloaded | `binance/futures/um/klines/POWERUSDT/1m/POWERUSDT-1m-2026-12-10.zip` | POWERUSDT-1m-2026-12-10.csv | 61,164 | 1,440 | `197f373f9da9` |
| Target | SENT | 2026-12-10 | futures/um | aggTrades | SENTUSDT | downloaded | `binance/futures/um/aggTrades/SENTUSDT/SENTUSDT-aggTrades-2026-12-10.zip` | SENTUSDT-aggTrades-2026-12-10.csv | 590,448 | 39,508 | `bcb80a545355` |
| Target | SENT | 2026-12-10 | futures/um | bookDepth | SENTUSDT | downloaded | `binance/futures/um/bookDepth/SENTUSDT/SENTUSDT-bookDepth-2026-12-10.zip` | SENTUSDT-bookDepth-2026-12-10.csv | 520,804 | 34,560 | `9a04624a01d4` |
| Target | SENT | 2026-12-10 | futures/um | klines/1m | SENTUSDT | downloaded | `binance/futures/um/klines/SENTUSDT/1m/SENTUSDT-1m-2026-12-10.zip` | SENTUSDT-1m-2026-12-10.csv | 48,356 | 1,440 | `0621107d8f9e` |
| Target | SENT | 2026-12-10 | spot | aggTrades | SENTTRY | downloaded | `binance/spot/aggTrades/SENTTRY/SENTTRY-aggTrades-2026-12-10.zip` | SENTTRY-aggTrades-2026-12-10.csv | 106,237 | 6,746 | `3e1c7a547669` |
| Target | SENT | 2026-12-10 | spot | aggTrades | SENTUSDC | downloaded | `binance/spot/aggTrades/SENTUSDC/SENTUSDC-aggTrades-2026-12-10.zip` | SENTUSDC-aggTrades-2026-12-10.csv | 18,573 | 1,094 | `c7fd60f015b4` |
| Target | SENT | 2026-12-10 | spot | aggTrades | SENTUSDT | downloaded | `binance/spot/aggTrades/SENTUSDT/SENTUSDT-aggTrades-2026-12-10.zip` | SENTUSDT-aggTrades-2026-12-10.csv | 326,183 | 20,291 | `b41f95be8493` |
| Target | SENT | 2026-12-10 | spot | klines/1m | SENTTRY | downloaded | `binance/spot/klines/SENTTRY/1m/SENTTRY-1m-2026-12-10.zip` | SENTTRY-1m-2026-12-10.csv | 32,336 | 1,440 | `09d421ef7b17` |
| Target | SENT | 2026-12-10 | spot | klines/1m | SENTUSDC | downloaded | `binance/spot/klines/SENTUSDC/1m/SENTUSDC-1m-2026-12-10.zip` | SENTUSDC-1m-2026-12-10.csv | 18,203 | 1,440 | `c757117151d1` |
| Target | SENT | 2026-12-10 | spot | klines/1m | SENTUSDT | downloaded | `binance/spot/klines/SENTUSDT/1m/SENTUSDT-1m-2026-12-10.zip` | SENTUSDT-1m-2026-12-10.csv | 42,562 | 1,440 | `42884ef0aa76` |
| Control | 1000SHIB | 2026-12-10 | futures/um | aggTrades | 1000SHIBUSDT | downloaded | `binance/futures/um/aggTrades/1000SHIBUSDT/1000SHIBUSDT-aggTrades-2026-12-10.zip` | 1000SHIBUSDT-aggTrades-2026-12-10.csv | 646,027 | 41,191 | `d34dd4bd1fd4` |
| Control | 1000SHIB | 2026-12-10 | futures/um | bookDepth | 1000SHIBUSDT | downloaded | `binance/futures/um/bookDepth/1000SHIBUSDT/1000SHIBUSDT-bookDepth-2026-12-10.zip` | 1000SHIBUSDT-bookDepth-2026-12-10.csv | 596,287 | 34,560 | `71ef8742b699` |
| Control | 1000SHIB | 2026-12-10 | futures/um | klines/1m | 1000SHIBUSDT | downloaded | `binance/futures/um/klines/1000SHIBUSDT/1m/1000SHIBUSDT-1m-2026-12-10.zip` | 1000SHIBUSDT-1m-2026-12-10.csv | 51,575 | 1,440 | `63dde28167aa` |
| Control | 1000SHIB | 2026-12-10 | spot | aggTrades | 1000SHIBUSDT | HTTP 404 (NoSuchKey) | `binance/spot/aggTrades/1000SHIBUSDT/1000SHIBUSDT-aggTrades-2026-12-10.zip` | — | — | — | — |
| Control | 1000SHIB | 2026-12-10 | spot | klines/1m | 1000SHIBUSDT | HTTP 404 (NoSuchKey) | `binance/spot/klines/1000SHIBUSDT/1m/1000SHIBUSDT-1m-2026-12-10.zip` | — | — | — | — |
| Control | A | 2026-12-10 | futures/um | aggTrades | AUSDT | downloaded | `binance/futures/um/aggTrades/AUSDT/AUSDT-aggTrades-2026-12-10.zip` | AUSDT-aggTrades-2026-12-10.csv | 310,376 | 21,639 | `7091c48e1cc3` |
| Control | A | 2026-12-10 | futures/um | bookDepth | AUSDT | downloaded | `binance/futures/um/bookDepth/AUSDT/AUSDT-bookDepth-2026-12-10.zip` | AUSDT-bookDepth-2026-12-10.csv | 511,146 | 34,560 | `54501253dd8e` |
| Control | A | 2026-12-10 | futures/um | klines/1m | AUSDT | downloaded | `binance/futures/um/klines/AUSDT/1m/AUSDT-1m-2026-12-10.zip` | AUSDT-1m-2026-12-10.csv | 45,152 | 1,440 | `3f195cbe7590` |
| Control | A | 2026-12-10 | spot | aggTrades | AUSDT | downloaded | `binance/spot/aggTrades/AUSDT/AUSDT-aggTrades-2026-12-10.zip` | AUSDT-aggTrades-2026-12-10.csv | 24,140 | 1,473 | `ff871efb740b` |
| Control | A | 2026-12-10 | spot | klines/1m | AUSDT | downloaded | `binance/spot/klines/AUSDT/1m/AUSDT-1m-2026-12-10.zip` | AUSDT-1m-2026-12-10.csv | 18,688 | 1,440 | `ef5b96735e13` |
| Control | ASTER | 2026-12-10 | futures/um | aggTrades | ASTERUSDT | downloaded | `binance/futures/um/aggTrades/ASTERUSDT/ASTERUSDT-aggTrades-2026-12-10.zip` | ASTERUSDT-aggTrades-2026-12-10.csv | 872,879 | 61,344 | `8ed065aa2d17` |
| Control | ASTER | 2026-12-10 | futures/um | bookDepth | ASTERUSDT | downloaded | `binance/futures/um/bookDepth/ASTERUSDT/ASTERUSDT-bookDepth-2026-12-10.zip` | ASTERUSDT-bookDepth-2026-12-10.csv | 501,922 | 34,560 | `82d49f1f480b` |
| Control | ASTER | 2026-12-10 | futures/um | klines/1m | ASTERUSDT | downloaded | `binance/futures/um/klines/ASTERUSDT/1m/ASTERUSDT-1m-2026-12-10.zip` | ASTERUSDT-1m-2026-12-10.csv | 48,347 | 1,440 | `065a3a7f5558` |
| Control | ASTER | 2026-12-10 | spot | aggTrades | ASTERUSDT | downloaded | `binance/spot/aggTrades/ASTERUSDT/ASTERUSDT-aggTrades-2026-12-10.zip` | ASTERUSDT-aggTrades-2026-12-10.csv | 370,654 | 21,956 | `b358cb817ec0` |
| Control | ASTER | 2026-12-10 | spot | klines/1m | ASTERUSDT | downloaded | `binance/spot/klines/ASTERUSDT/1m/ASTERUSDT-1m-2026-12-10.zip` | ASTERUSDT-1m-2026-12-10.csv | 50,799 | 1,440 | `5c498dca175d` |
| Control | AVNT | 2026-12-10 | futures/um | aggTrades | AVNTUSDT | downloaded | `binance/futures/um/aggTrades/AVNTUSDT/AVNTUSDT-aggTrades-2026-12-10.zip` | AVNTUSDT-aggTrades-2026-12-10.csv | 468,504 | 33,313 | `5d2d00c554ef` |
| Control | AVNT | 2026-12-10 | futures/um | bookDepth | AVNTUSDT | downloaded | `binance/futures/um/bookDepth/AVNTUSDT/AVNTUSDT-bookDepth-2026-12-10.zip` | AVNTUSDT-bookDepth-2026-12-10.csv | 501,166 | 34,560 | `836e51e12d78` |
| Control | AVNT | 2026-12-10 | futures/um | klines/1m | AVNTUSDT | downloaded | `binance/futures/um/klines/AVNTUSDT/1m/AVNTUSDT-1m-2026-12-10.zip` | AVNTUSDT-1m-2026-12-10.csv | 47,203 | 1,440 | `8ee020a4fedf` |
| Control | AVNT | 2026-12-10 | spot | aggTrades | AVNTUSDT | downloaded | `binance/spot/aggTrades/AVNTUSDT/AVNTUSDT-aggTrades-2026-12-10.zip` | AVNTUSDT-aggTrades-2026-12-10.csv | 29,215 | 1,638 | `3550d977bf2e` |
| Control | AVNT | 2026-12-10 | spot | klines/1m | AVNTUSDT | downloaded | `binance/spot/klines/AVNTUSDT/1m/AVNTUSDT-1m-2026-12-10.zip` | AVNTUSDT-1m-2026-12-10.csv | 19,917 | 1,440 | `a6b9e8bb3727` |
| Control | BCH | 2026-12-10 | futures/um | aggTrades | BCHUSDT | downloaded | `binance/futures/um/aggTrades/BCHUSDT/BCHUSDT-aggTrades-2026-12-10.zip` | BCHUSDT-aggTrades-2026-12-10.csv | 1,774,947 | 119,384 | `f896b02a5516` |
| Control | BCH | 2026-12-10 | futures/um | bookDepth | BCHUSDT | downloaded | `binance/futures/um/bookDepth/BCHUSDT/BCHUSDT-bookDepth-2026-12-10.zip` | BCHUSDT-bookDepth-2026-12-10.csv | 558,400 | 34,560 | `6589dba54668` |
| Control | BCH | 2026-12-10 | futures/um | klines/1m | BCHUSDT | downloaded | `binance/futures/um/klines/BCHUSDT/1m/BCHUSDT-1m-2026-12-10.zip` | BCHUSDT-1m-2026-12-10.csv | 53,063 | 1,440 | `7deb0ce05b1e` |
| Control | BCH | 2026-12-10 | spot | aggTrades | BCHUSDT | downloaded | `binance/spot/aggTrades/BCHUSDT/BCHUSDT-aggTrades-2026-12-10.zip` | BCHUSDT-aggTrades-2026-12-10.csv | 217,795 | 12,407 | `a40977c23a00` |
| Control | BCH | 2026-12-10 | spot | klines/1m | BCHUSDT | downloaded | `binance/spot/klines/BCHUSDT/1m/BCHUSDT-1m-2026-12-10.zip` | BCHUSDT-1m-2026-12-10.csv | 42,687 | 1,440 | `cd8822058276` |
| Control | C | 2026-12-10 | futures/um | aggTrades | CUSDT | downloaded | `binance/futures/um/aggTrades/CUSDT/CUSDT-aggTrades-2026-12-10.zip` | CUSDT-aggTrades-2026-12-10.csv | 180,554 | 12,800 | `7cd975694344` |
| Control | C | 2026-12-10 | futures/um | bookDepth | CUSDT | downloaded | `binance/futures/um/bookDepth/CUSDT/CUSDT-bookDepth-2026-12-10.zip` | CUSDT-bookDepth-2026-12-10.csv | 485,788 | 34,560 | `1909d0bc7ee1` |
| Control | C | 2026-12-10 | futures/um | klines/1m | CUSDT | downloaded | `binance/futures/um/klines/CUSDT/1m/CUSDT-1m-2026-12-10.zip` | CUSDT-1m-2026-12-10.csv | 40,801 | 1,440 | `91d8cbff081d` |
| Control | C | 2026-12-10 | spot | aggTrades | CUSDT | downloaded | `binance/spot/aggTrades/CUSDT/CUSDT-aggTrades-2026-12-10.zip` | CUSDT-aggTrades-2026-12-10.csv | 17,177 | 988 | `fa323cc3dde4` |
| Control | C | 2026-12-10 | spot | klines/1m | CUSDT | downloaded | `binance/spot/klines/CUSDT/1m/CUSDT-1m-2026-12-10.zip` | CUSDT-1m-2026-12-10.csv | 17,022 | 1,440 | `8128098310a4` |
| Control | CAKE | 2026-12-10 | futures/um | aggTrades | CAKEUSDT | downloaded | `binance/futures/um/aggTrades/CAKEUSDT/CAKEUSDT-aggTrades-2026-12-10.zip` | CAKEUSDT-aggTrades-2026-12-10.csv | 485,673 | 35,049 | `9472091c0d35` |
| Control | CAKE | 2026-12-10 | futures/um | bookDepth | CAKEUSDT | downloaded | `binance/futures/um/bookDepth/CAKEUSDT/CAKEUSDT-bookDepth-2026-12-10.zip` | CAKEUSDT-bookDepth-2026-12-10.csv | 481,731 | 34,560 | `216332129b8d` |
| Control | CAKE | 2026-12-10 | futures/um | klines/1m | CAKEUSDT | downloaded | `binance/futures/um/klines/CAKEUSDT/1m/CAKEUSDT-1m-2026-12-10.zip` | CAKEUSDT-1m-2026-12-10.csv | 45,230 | 1,440 | `800b4aa71015` |
| Control | CAKE | 2026-12-10 | spot | aggTrades | CAKEUSDT | downloaded | `binance/spot/aggTrades/CAKEUSDT/CAKEUSDT-aggTrades-2026-12-10.zip` | CAKEUSDT-aggTrades-2026-12-10.csv | 197,815 | 11,310 | `1d0c97e6bb89` |
| Control | CAKE | 2026-12-10 | spot | klines/1m | CAKEUSDT | downloaded | `binance/spot/klines/CAKEUSDT/1m/CAKEUSDT-1m-2026-12-10.zip` | CAKEUSDT-1m-2026-12-10.csv | 44,095 | 1,440 | `e6a7d5f10f27` |
| Control | ENJ | 2026-12-10 | futures/um | aggTrades | ENJUSDT | downloaded | `binance/futures/um/aggTrades/ENJUSDT/ENJUSDT-aggTrades-2026-12-10.zip` | ENJUSDT-aggTrades-2026-12-10.csv | 203,160 | 13,712 | `41ff7fe19de7` |
| Control | ENJ | 2026-12-10 | futures/um | bookDepth | ENJUSDT | downloaded | `binance/futures/um/bookDepth/ENJUSDT/ENJUSDT-bookDepth-2026-12-10.zip` | ENJUSDT-bookDepth-2026-12-10.csv | 515,938 | 34,560 | `b1f4ddb460f8` |
| Control | ENJ | 2026-12-10 | futures/um | klines/1m | ENJUSDT | downloaded | `binance/futures/um/klines/ENJUSDT/1m/ENJUSDT-1m-2026-12-10.zip` | ENJUSDT-1m-2026-12-10.csv | 39,768 | 1,440 | `e8e9c3e4fdb5` |
| Control | ENJ | 2026-12-10 | spot | aggTrades | ENJUSDT | downloaded | `binance/spot/aggTrades/ENJUSDT/ENJUSDT-aggTrades-2026-12-10.zip` | ENJUSDT-aggTrades-2026-12-10.csv | 88,341 | 5,382 | `63229c5cc3fa` |
| Control | ENJ | 2026-12-10 | spot | klines/1m | ENJUSDT | downloaded | `binance/spot/klines/ENJUSDT/1m/ENJUSDT-1m-2026-12-10.zip` | ENJUSDT-1m-2026-12-10.csv | 28,967 | 1,440 | `52797e08713a` |
| Control | GAS | 2026-12-10 | futures/um | aggTrades | GASUSDT | downloaded | `binance/futures/um/aggTrades/GASUSDT/GASUSDT-aggTrades-2026-12-10.zip` | GASUSDT-aggTrades-2026-12-10.csv | 86,659 | 5,754 | `d6d7838d1158` |
| Control | GAS | 2026-12-10 | futures/um | bookDepth | GASUSDT | downloaded | `binance/futures/um/bookDepth/GASUSDT/GASUSDT-bookDepth-2026-12-10.zip` | GASUSDT-bookDepth-2026-12-10.csv | 463,604 | 34,560 | `3617197d51d6` |
| Control | GAS | 2026-12-10 | futures/um | klines/1m | GASUSDT | downloaded | `binance/futures/um/klines/GASUSDT/1m/GASUSDT-1m-2026-12-10.zip` | GASUSDT-1m-2026-12-10.csv | 34,027 | 1,440 | `954c24a51d8f` |
| Control | GAS | 2026-12-10 | spot | aggTrades | GASUSDT | downloaded | `binance/spot/aggTrades/GASUSDT/GASUSDT-aggTrades-2026-12-10.zip` | GASUSDT-aggTrades-2026-12-10.csv | 20,532 | 1,209 | `95bff5597a79` |
| Control | GAS | 2026-12-10 | spot | klines/1m | GASUSDT | downloaded | `binance/spot/klines/GASUSDT/1m/GASUSDT-1m-2026-12-10.zip` | GASUSDT-1m-2026-12-10.csv | 17,771 | 1,440 | `1c41f13a766c` |
| Control | HIVE | 2026-12-10 | futures/um | aggTrades | HIVEUSDT | downloaded | `binance/futures/um/aggTrades/HIVEUSDT/HIVEUSDT-aggTrades-2026-12-10.zip` | HIVEUSDT-aggTrades-2026-12-10.csv | 113,700 | 7,399 | `76b86a8f2269` |
| Control | HIVE | 2026-12-10 | futures/um | bookDepth | HIVEUSDT | downloaded | `binance/futures/um/bookDepth/HIVEUSDT/HIVEUSDT-bookDepth-2026-12-10.zip` | HIVEUSDT-bookDepth-2026-12-10.csv | 489,656 | 34,560 | `2f2262ce42b0` |
| Control | HIVE | 2026-12-10 | futures/um | klines/1m | HIVEUSDT | downloaded | `binance/futures/um/klines/HIVEUSDT/1m/HIVEUSDT-1m-2026-12-10.zip` | HIVEUSDT-1m-2026-12-10.csv | 38,345 | 1,440 | `29cd05c6439c` |
| Control | HIVE | 2026-12-10 | spot | aggTrades | HIVEUSDT | downloaded | `binance/spot/aggTrades/HIVEUSDT/HIVEUSDT-aggTrades-2026-12-10.zip` | HIVEUSDT-aggTrades-2026-12-10.csv | 10,946 | 682 | `0a3492699c22` |
| Control | HIVE | 2026-12-10 | spot | klines/1m | HIVEUSDT | downloaded | `binance/spot/klines/HIVEUSDT/1m/HIVEUSDT-1m-2026-12-10.zip` | HIVEUSDT-1m-2026-12-10.csv | 13,351 | 1,440 | `7cc0a10ff768` |
| Control | ID | 2026-12-10 | futures/um | aggTrades | IDUSDT | downloaded | `binance/futures/um/aggTrades/IDUSDT/IDUSDT-aggTrades-2026-12-10.zip` | IDUSDT-aggTrades-2026-12-10.csv | 131,225 | 8,255 | `c4184c660931` |
| Control | ID | 2026-12-10 | futures/um | bookDepth | IDUSDT | downloaded | `binance/futures/um/bookDepth/IDUSDT/IDUSDT-bookDepth-2026-12-10.zip` | IDUSDT-bookDepth-2026-12-10.csv | 509,985 | 34,560 | `f0b9042c11f3` |
| Control | ID | 2026-12-10 | futures/um | klines/1m | IDUSDT | downloaded | `binance/futures/um/klines/IDUSDT/1m/IDUSDT-1m-2026-12-10.zip` | IDUSDT-1m-2026-12-10.csv | 40,647 | 1,440 | `24257267f30f` |
| Control | ID | 2026-12-10 | spot | aggTrades | IDUSDT | downloaded | `binance/spot/aggTrades/IDUSDT/IDUSDT-aggTrades-2026-12-10.zip` | IDUSDT-aggTrades-2026-12-10.csv | 29,419 | 1,988 | `596b9fba2a15` |
| Control | ID | 2026-12-10 | spot | klines/1m | IDUSDT | downloaded | `binance/spot/klines/IDUSDT/1m/IDUSDT-1m-2026-12-10.zip` | IDUSDT-1m-2026-12-10.csv | 16,220 | 1,440 | `8e1582f46f91` |
| Control | IOST | 2026-12-10 | futures/um | aggTrades | IOSTUSDT | downloaded | `binance/futures/um/aggTrades/IOSTUSDT/IOSTUSDT-aggTrades-2026-12-10.zip` | IOSTUSDT-aggTrades-2026-12-10.csv | 349,620 | 21,360 | `9a8e2b6ba972` |
| Control | IOST | 2026-12-10 | futures/um | bookDepth | IOSTUSDT | downloaded | `binance/futures/um/bookDepth/IOSTUSDT/IOSTUSDT-bookDepth-2026-12-10.zip` | IOSTUSDT-bookDepth-2026-12-10.csv | 583,446 | 34,560 | `9289341902cc` |
| Control | IOST | 2026-12-10 | futures/um | klines/1m | IOSTUSDT | downloaded | `binance/futures/um/klines/IOSTUSDT/1m/IOSTUSDT-1m-2026-12-10.zip` | IOSTUSDT-1m-2026-12-10.csv | 53,021 | 1,440 | `476ebbe14866` |
| Control | IOST | 2026-12-10 | spot | aggTrades | IOSTUSDT | downloaded | `binance/spot/aggTrades/IOSTUSDT/IOSTUSDT-aggTrades-2026-12-10.zip` | IOSTUSDT-aggTrades-2026-12-10.csv | 71,037 | 3,949 | `96bc525c37e5` |
| Control | IOST | 2026-12-10 | spot | klines/1m | IOSTUSDT | downloaded | `binance/spot/klines/IOSTUSDT/1m/IOSTUSDT-1m-2026-12-10.zip` | IOSTUSDT-1m-2026-12-10.csv | 31,304 | 1,440 | `683f988edf8a` |
| Control | JST | 2026-12-10 | futures/um | aggTrades | JSTUSDT | downloaded | `binance/futures/um/aggTrades/JSTUSDT/JSTUSDT-aggTrades-2026-12-10.zip` | JSTUSDT-aggTrades-2026-12-10.csv | 273,256 | 18,779 | `9dc1de67ad9f` |
| Control | JST | 2026-12-10 | futures/um | bookDepth | JSTUSDT | downloaded | `binance/futures/um/bookDepth/JSTUSDT/JSTUSDT-bookDepth-2026-12-10.zip` | JSTUSDT-bookDepth-2026-12-10.csv | 508,592 | 34,560 | `33220d3a12f0` |
| Control | JST | 2026-12-10 | futures/um | klines/1m | JSTUSDT | downloaded | `binance/futures/um/klines/JSTUSDT/1m/JSTUSDT-1m-2026-12-10.zip` | JSTUSDT-1m-2026-12-10.csv | 44,730 | 1,440 | `2d254f16fd83` |
| Control | JST | 2026-12-10 | spot | aggTrades | JSTUSDT | downloaded | `binance/spot/aggTrades/JSTUSDT/JSTUSDT-aggTrades-2026-12-10.zip` | JSTUSDT-aggTrades-2026-12-10.csv | 183,664 | 12,670 | `108dc3a78207` |
| Control | JST | 2026-12-10 | spot | klines/1m | JSTUSDT | downloaded | `binance/spot/klines/JSTUSDT/1m/JSTUSDT-1m-2026-12-10.zip` | JSTUSDT-1m-2026-12-10.csv | 29,630 | 1,440 | `b5315908084e` |
| Control | KAVA | 2026-12-10 | futures/um | aggTrades | KAVAUSDT | downloaded | `binance/futures/um/aggTrades/KAVAUSDT/KAVAUSDT-aggTrades-2026-12-10.zip` | KAVAUSDT-aggTrades-2026-12-10.csv | 846,490 | 54,684 | `7a1f8f928a12` |
| Control | KAVA | 2026-12-10 | futures/um | bookDepth | KAVAUSDT | downloaded | `binance/futures/um/bookDepth/KAVAUSDT/KAVAUSDT-bookDepth-2026-12-10.zip` | KAVAUSDT-bookDepth-2026-12-10.csv | 552,194 | 34,560 | `fd6b41fd8089` |
| Control | KAVA | 2026-12-10 | futures/um | klines/1m | KAVAUSDT | downloaded | `binance/futures/um/klines/KAVAUSDT/1m/KAVAUSDT-1m-2026-12-10.zip` | KAVAUSDT-1m-2026-12-10.csv | 52,145 | 1,440 | `59aa4cfa38d6` |
| Control | KAVA | 2026-12-10 | spot | aggTrades | KAVAUSDT | downloaded | `binance/spot/aggTrades/KAVAUSDT/KAVAUSDT-aggTrades-2026-12-10.zip` | KAVAUSDT-aggTrades-2026-12-10.csv | 98,501 | 5,909 | `8ff00b9614f5` |
| Control | KAVA | 2026-12-10 | spot | klines/1m | KAVAUSDT | downloaded | `binance/spot/klines/KAVAUSDT/1m/KAVAUSDT-1m-2026-12-10.zip` | KAVAUSDT-1m-2026-12-10.csv | 31,962 | 1,440 | `e9ff7ddda6ee` |
| Control | KNC | 2026-12-10 | futures/um | aggTrades | KNCUSDT | downloaded | `binance/futures/um/aggTrades/KNCUSDT/KNCUSDT-aggTrades-2026-12-10.zip` | KNCUSDT-aggTrades-2026-12-10.csv | 53,389 | 3,464 | `a1e39891e437` |
| Control | KNC | 2026-12-10 | futures/um | bookDepth | KNCUSDT | downloaded | `binance/futures/um/bookDepth/KNCUSDT/KNCUSDT-bookDepth-2026-12-10.zip` | KNCUSDT-bookDepth-2026-12-10.csv | 457,687 | 34,560 | `a01a0e263040` |
| Control | KNC | 2026-12-10 | futures/um | klines/1m | KNCUSDT | downloaded | `binance/futures/um/klines/KNCUSDT/1m/KNCUSDT-1m-2026-12-10.zip` | KNCUSDT-1m-2026-12-10.csv | 27,919 | 1,440 | `4998ef24e17c` |
| Control | KNC | 2026-12-10 | spot | aggTrades | KNCUSDT | downloaded | `binance/spot/aggTrades/KNCUSDT/KNCUSDT-aggTrades-2026-12-10.zip` | KNCUSDT-aggTrades-2026-12-10.csv | 11,834 | 783 | `9b978c5dd31c` |
| Control | KNC | 2026-12-10 | spot | klines/1m | KNCUSDT | downloaded | `binance/spot/klines/KNCUSDT/1m/KNCUSDT-1m-2026-12-10.zip` | KNCUSDT-1m-2026-12-10.csv | 13,342 | 1,440 | `5148d3d57957` |
| Control | LAYER | 2026-12-10 | futures/um | aggTrades | LAYERUSDT | downloaded | `binance/futures/um/aggTrades/LAYERUSDT/LAYERUSDT-aggTrades-2026-12-10.zip` | LAYERUSDT-aggTrades-2026-12-10.csv | 263,178 | 17,974 | `69e0b8e84375` |
| Control | LAYER | 2026-12-10 | futures/um | bookDepth | LAYERUSDT | downloaded | `binance/futures/um/bookDepth/LAYERUSDT/LAYERUSDT-bookDepth-2026-12-10.zip` | LAYERUSDT-bookDepth-2026-12-10.csv | 546,360 | 34,560 | `6965e245990a` |
| Control | LAYER | 2026-12-10 | futures/um | klines/1m | LAYERUSDT | downloaded | `binance/futures/um/klines/LAYERUSDT/1m/LAYERUSDT-1m-2026-12-10.zip` | LAYERUSDT-1m-2026-12-10.csv | 46,160 | 1,440 | `d62b3d22efa2` |
| Control | LAYER | 2026-12-10 | spot | aggTrades | LAYERUSDT | downloaded | `binance/spot/aggTrades/LAYERUSDT/LAYERUSDT-aggTrades-2026-12-10.zip` | LAYERUSDT-aggTrades-2026-12-10.csv | 21,075 | 1,252 | `a34f5119ebed` |
| Control | LAYER | 2026-12-10 | spot | klines/1m | LAYERUSDT | downloaded | `binance/spot/klines/LAYERUSDT/1m/LAYERUSDT-1m-2026-12-10.zip` | LAYERUSDT-1m-2026-12-10.csv | 17,664 | 1,440 | `6b4a85966b81` |
| Control | MOVE | 2026-12-10 | futures/um | aggTrades | MOVEUSDT | downloaded | `binance/futures/um/aggTrades/MOVEUSDT/MOVEUSDT-aggTrades-2026-12-10.zip` | MOVEUSDT-aggTrades-2026-12-10.csv | 276,665 | 17,650 | `324d5a2fcfa4` |
| Control | MOVE | 2026-12-10 | futures/um | bookDepth | MOVEUSDT | downloaded | `binance/futures/um/bookDepth/MOVEUSDT/MOVEUSDT-bookDepth-2026-12-10.zip` | MOVEUSDT-bookDepth-2026-12-10.csv | 538,941 | 34,560 | `1aced2658114` |
| Control | MOVE | 2026-12-10 | futures/um | klines/1m | MOVEUSDT | downloaded | `binance/futures/um/klines/MOVEUSDT/1m/MOVEUSDT-1m-2026-12-10.zip` | MOVEUSDT-1m-2026-12-10.csv | 48,631 | 1,440 | `857144f7f1c9` |
| Control | MOVE | 2026-12-10 | spot | aggTrades | MOVEUSDT | downloaded | `binance/spot/aggTrades/MOVEUSDT/MOVEUSDT-aggTrades-2026-12-10.zip` | MOVEUSDT-aggTrades-2026-12-10.csv | 73,880 | 4,085 | `f00ecc8ff3c8` |
| Control | MOVE | 2026-12-10 | spot | klines/1m | MOVEUSDT | downloaded | `binance/spot/klines/MOVEUSDT/1m/MOVEUSDT-1m-2026-12-10.zip` | MOVEUSDT-1m-2026-12-10.csv | 35,171 | 1,440 | `e2ff097214ee` |
| Control | ONT | 2026-12-10 | futures/um | aggTrades | ONTUSDT | downloaded | `binance/futures/um/aggTrades/ONTUSDT/ONTUSDT-aggTrades-2026-12-10.zip` | ONTUSDT-aggTrades-2026-12-10.csv | 169,802 | 11,015 | `9fc5a4c798da` |
| Control | ONT | 2026-12-10 | futures/um | bookDepth | ONTUSDT | downloaded | `binance/futures/um/bookDepth/ONTUSDT/ONTUSDT-bookDepth-2026-12-10.zip` | ONTUSDT-bookDepth-2026-12-10.csv | 548,052 | 34,560 | `2ab87cf028c3` |
| Control | ONT | 2026-12-10 | futures/um | klines/1m | ONTUSDT | downloaded | `binance/futures/um/klines/ONTUSDT/1m/ONTUSDT-1m-2026-12-10.zip` | ONTUSDT-1m-2026-12-10.csv | 44,428 | 1,440 | `20b54183fb96` |
| Control | ONT | 2026-12-10 | spot | aggTrades | ONTUSDT | downloaded | `binance/spot/aggTrades/ONTUSDT/ONTUSDT-aggTrades-2026-12-10.zip` | ONTUSDT-aggTrades-2026-12-10.csv | 23,239 | 1,338 | `b435b5430d59` |
| Control | ONT | 2026-12-10 | spot | klines/1m | ONTUSDT | downloaded | `binance/spot/klines/ONTUSDT/1m/ONTUSDT-1m-2026-12-10.zip` | ONTUSDT-1m-2026-12-10.csv | 19,428 | 1,440 | `b0afe74cec61` |
| Control | PAXG | 2026-12-10 | futures/um | aggTrades | PAXGUSDT | downloaded | `binance/futures/um/aggTrades/PAXGUSDT/PAXGUSDT-aggTrades-2026-12-10.zip` | PAXGUSDT-aggTrades-2026-12-10.csv | 2,103,609 | 163,321 | `4beca1749623` |
| Control | PAXG | 2026-12-10 | futures/um | bookDepth | PAXGUSDT | downloaded | `binance/futures/um/bookDepth/PAXGUSDT/PAXGUSDT-bookDepth-2026-12-10.zip` | PAXGUSDT-bookDepth-2026-12-10.csv | 531,345 | 34,560 | `edd4ae588b75` |
| Control | PAXG | 2026-12-10 | futures/um | klines/1m | PAXGUSDT | downloaded | `binance/futures/um/klines/PAXGUSDT/1m/PAXGUSDT-1m-2026-12-10.zip` | PAXGUSDT-1m-2026-12-10.csv | 57,345 | 1,440 | `bf02eb84a139` |
| Control | PAXG | 2026-12-10 | spot | aggTrades | PAXGUSDT | downloaded | `binance/spot/aggTrades/PAXGUSDT/PAXGUSDT-aggTrades-2026-12-10.zip` | PAXGUSDT-aggTrades-2026-12-10.csv | 778,812 | 51,283 | `dac3c78fc11a` |
| Control | PAXG | 2026-12-10 | spot | klines/1m | PAXGUSDT | downloaded | `binance/spot/klines/PAXGUSDT/1m/PAXGUSDT-1m-2026-12-10.zip` | PAXGUSDT-1m-2026-12-10.csv | 55,867 | 1,440 | `cfc58449b184` |
| Control | PEOPLE | 2026-12-10 | futures/um | aggTrades | PEOPLEUSDT | downloaded | `binance/futures/um/aggTrades/PEOPLEUSDT/PEOPLEUSDT-aggTrades-2026-12-10.zip` | PEOPLEUSDT-aggTrades-2026-12-10.csv | 277,088 | 17,562 | `639754650ff5` |
| Control | PEOPLE | 2026-12-10 | futures/um | bookDepth | PEOPLEUSDT | downloaded | `binance/futures/um/bookDepth/PEOPLEUSDT/PEOPLEUSDT-bookDepth-2026-12-10.zip` | PEOPLEUSDT-bookDepth-2026-12-10.csv | 547,915 | 34,560 | `ae2df4bde762` |
| Control | PEOPLE | 2026-12-10 | futures/um | klines/1m | PEOPLEUSDT | downloaded | `binance/futures/um/klines/PEOPLEUSDT/1m/PEOPLEUSDT-1m-2026-12-10.zip` | PEOPLEUSDT-1m-2026-12-10.csv | 48,722 | 1,440 | `6b162a56dcb0` |
| Control | PEOPLE | 2026-12-10 | spot | aggTrades | PEOPLEUSDT | downloaded | `binance/spot/aggTrades/PEOPLEUSDT/PEOPLEUSDT-aggTrades-2026-12-10.zip` | PEOPLEUSDT-aggTrades-2026-12-10.csv | 19,672 | 1,287 | `97ec1c1ed888` |
| Control | PEOPLE | 2026-12-10 | spot | klines/1m | PEOPLEUSDT | downloaded | `binance/spot/klines/PEOPLEUSDT/1m/PEOPLEUSDT-1m-2026-12-10.zip` | PEOPLEUSDT-1m-2026-12-10.csv | 15,321 | 1,440 | `46ab241370cb` |
| Control | POLYX | 2026-12-10 | futures/um | aggTrades | POLYXUSDT | downloaded | `binance/futures/um/aggTrades/POLYXUSDT/POLYXUSDT-aggTrades-2026-12-10.zip` | POLYXUSDT-aggTrades-2026-12-10.csv | 132,482 | 8,636 | `8907fb2b2b7f` |
| Control | POLYX | 2026-12-10 | futures/um | bookDepth | POLYXUSDT | downloaded | `binance/futures/um/bookDepth/POLYXUSDT/POLYXUSDT-bookDepth-2026-12-10.zip` | POLYXUSDT-bookDepth-2026-12-10.csv | 504,029 | 34,560 | `a5ede94f288e` |
| Control | POLYX | 2026-12-10 | futures/um | klines/1m | POLYXUSDT | downloaded | `binance/futures/um/klines/POLYXUSDT/1m/POLYXUSDT-1m-2026-12-10.zip` | POLYXUSDT-1m-2026-12-10.csv | 39,159 | 1,440 | `e9d49f587660` |
| Control | POLYX | 2026-12-10 | spot | aggTrades | POLYXUSDT | downloaded | `binance/spot/aggTrades/POLYXUSDT/POLYXUSDT-aggTrades-2026-12-10.zip` | POLYXUSDT-aggTrades-2026-12-10.csv | 25,228 | 1,483 | `0b327d5a0be3` |
| Control | POLYX | 2026-12-10 | spot | klines/1m | POLYXUSDT | downloaded | `binance/spot/klines/POLYXUSDT/1m/POLYXUSDT-1m-2026-12-10.zip` | POLYXUSDT-1m-2026-12-10.csv | 18,285 | 1,440 | `3bf2598fd5b1` |
| Control | PUNDIX | 2026-12-10 | futures/um | aggTrades | PUNDIXUSDT | downloaded | `binance/futures/um/aggTrades/PUNDIXUSDT/PUNDIXUSDT-aggTrades-2026-12-10.zip` | PUNDIXUSDT-aggTrades-2026-12-10.csv | 142,656 | 10,112 | `56069e91c689` |
| Control | PUNDIX | 2026-12-10 | futures/um | bookDepth | PUNDIXUSDT | downloaded | `binance/futures/um/bookDepth/PUNDIXUSDT/PUNDIXUSDT-bookDepth-2026-12-10.zip` | PUNDIXUSDT-bookDepth-2026-12-10.csv | 483,213 | 34,560 | `f85296cc6419` |
| Control | PUNDIX | 2026-12-10 | futures/um | klines/1m | PUNDIXUSDT | downloaded | `binance/futures/um/klines/PUNDIXUSDT/1m/PUNDIXUSDT-1m-2026-12-10.zip` | PUNDIXUSDT-1m-2026-12-10.csv | 39,682 | 1,440 | `eb59f432b08e` |
| Control | PUNDIX | 2026-12-10 | spot | aggTrades | PUNDIXUSDT | downloaded | `binance/spot/aggTrades/PUNDIXUSDT/PUNDIXUSDT-aggTrades-2026-12-10.zip` | PUNDIXUSDT-aggTrades-2026-12-10.csv | 7,963 | 419 | `4b241c842851` |
| Control | PUNDIX | 2026-12-10 | spot | klines/1m | PUNDIXUSDT | downloaded | `binance/spot/klines/PUNDIXUSDT/1m/PUNDIXUSDT-1m-2026-12-10.zip` | PUNDIXUSDT-1m-2026-12-10.csv | 14,380 | 1,440 | `5298fab20c37` |
| Control | STEEM | 2026-12-10 | futures/um | aggTrades | STEEMUSDT | downloaded | `binance/futures/um/aggTrades/STEEMUSDT/STEEMUSDT-aggTrades-2026-12-10.zip` | STEEMUSDT-aggTrades-2026-12-10.csv | 111,885 | 7,450 | `c842f2f0aea7` |
| Control | STEEM | 2026-12-10 | futures/um | bookDepth | STEEMUSDT | downloaded | `binance/futures/um/bookDepth/STEEMUSDT/STEEMUSDT-bookDepth-2026-12-10.zip` | STEEMUSDT-bookDepth-2026-12-10.csv | 479,180 | 34,560 | `cb191efbd21c` |
| Control | STEEM | 2026-12-10 | futures/um | klines/1m | STEEMUSDT | downloaded | `binance/futures/um/klines/STEEMUSDT/1m/STEEMUSDT-1m-2026-12-10.zip` | STEEMUSDT-1m-2026-12-10.csv | 38,188 | 1,440 | `2d22711aea89` |
| Control | STEEM | 2026-12-10 | spot | aggTrades | STEEMUSDT | downloaded | `binance/spot/aggTrades/STEEMUSDT/STEEMUSDT-aggTrades-2026-12-10.zip` | STEEMUSDT-aggTrades-2026-12-10.csv | 28,593 | 1,656 | `7a006c444877` |
| Control | STEEM | 2026-12-10 | spot | klines/1m | STEEMUSDT | downloaded | `binance/spot/klines/STEEMUSDT/1m/STEEMUSDT-1m-2026-12-10.zip` | STEEMUSDT-1m-2026-12-10.csv | 20,389 | 1,440 | `663b05c49c4c` |
| Control | SUN | 2026-12-10 | futures/um | aggTrades | SUNUSDT | downloaded | `binance/futures/um/aggTrades/SUNUSDT/SUNUSDT-aggTrades-2026-12-10.zip` | SUNUSDT-aggTrades-2026-12-10.csv | 113,415 | 7,346 | `47f3e9a9991f` |
| Control | SUN | 2026-12-10 | futures/um | bookDepth | SUNUSDT | downloaded | `binance/futures/um/bookDepth/SUNUSDT/SUNUSDT-bookDepth-2026-12-10.zip` | SUNUSDT-bookDepth-2026-12-10.csv | 519,237 | 34,560 | `a2e491faa662` |
| Control | SUN | 2026-12-10 | futures/um | klines/1m | SUNUSDT | downloaded | `binance/futures/um/klines/SUNUSDT/1m/SUNUSDT-1m-2026-12-10.zip` | SUNUSDT-1m-2026-12-10.csv | 37,384 | 1,440 | `9b549236df6f` |
| Control | SUN | 2026-12-10 | spot | aggTrades | SUNUSDT | downloaded | `binance/spot/aggTrades/SUNUSDT/SUNUSDT-aggTrades-2026-12-10.zip` | SUNUSDT-aggTrades-2026-12-10.csv | 20,771 | 1,195 | `c1c66941c778` |
| Control | SUN | 2026-12-10 | spot | klines/1m | SUNUSDT | downloaded | `binance/spot/klines/SUNUSDT/1m/SUNUSDT-1m-2026-12-10.zip` | SUNUSDT-1m-2026-12-10.csv | 17,406 | 1,440 | `74190ce80ec8` |
| Control | TRB | 2026-12-10 | futures/um | aggTrades | TRBUSDT | downloaded | `binance/futures/um/aggTrades/TRBUSDT/TRBUSDT-aggTrades-2026-12-10.zip` | TRBUSDT-aggTrades-2026-12-10.csv | 494,894 | 36,784 | `a20d8f0ae9e3` |
| Control | TRB | 2026-12-10 | futures/um | bookDepth | TRBUSDT | downloaded | `binance/futures/um/bookDepth/TRBUSDT/TRBUSDT-bookDepth-2026-12-10.zip` | TRBUSDT-bookDepth-2026-12-10.csv | 461,169 | 34,560 | `35ba4025d57b` |
| Control | TRB | 2026-12-10 | futures/um | klines/1m | TRBUSDT | downloaded | `binance/futures/um/klines/TRBUSDT/1m/TRBUSDT-1m-2026-12-10.zip` | TRBUSDT-1m-2026-12-10.csv | 43,505 | 1,440 | `e17f03b9d855` |
| Control | TRB | 2026-12-10 | spot | aggTrades | TRBUSDT | downloaded | `binance/spot/aggTrades/TRBUSDT/TRBUSDT-aggTrades-2026-12-10.zip` | TRBUSDT-aggTrades-2026-12-10.csv | 36,699 | 2,054 | `2ac57afc3c05` |
| Control | TRB | 2026-12-10 | spot | klines/1m | TRBUSDT | downloaded | `binance/spot/klines/TRBUSDT/1m/TRBUSDT-1m-2026-12-10.zip` | TRBUSDT-1m-2026-12-10.csv | 21,991 | 1,440 | `83ffb83fd8cb` |
| Control | TRX | 2026-12-10 | futures/um | aggTrades | TRXUSDT | downloaded | `binance/futures/um/aggTrades/TRXUSDT/TRXUSDT-aggTrades-2026-12-10.zip` | TRXUSDT-aggTrades-2026-12-10.csv | 1,023,873 | 71,355 | `cc08ac8d9b96` |
| Control | TRX | 2026-12-10 | futures/um | bookDepth | TRXUSDT | downloaded | `binance/futures/um/bookDepth/TRXUSDT/TRXUSDT-bookDepth-2026-12-10.zip` | TRXUSDT-bookDepth-2026-12-10.csv | 546,817 | 34,560 | `bb813794512a` |
| Control | TRX | 2026-12-10 | futures/um | klines/1m | TRXUSDT | downloaded | `binance/futures/um/klines/TRXUSDT/1m/TRXUSDT-1m-2026-12-10.zip` | TRXUSDT-1m-2026-12-10.csv | 49,457 | 1,440 | `3983f9795561` |
| Control | TRX | 2026-12-10 | spot | aggTrades | TRXUSDT | downloaded | `binance/spot/aggTrades/TRXUSDT/TRXUSDT-aggTrades-2026-12-10.zip` | TRXUSDT-aggTrades-2026-12-10.csv | 909,014 | 54,337 | `03114cfd2664` |
| Control | TRX | 2026-12-10 | spot | klines/1m | TRXUSDT | downloaded | `binance/spot/klines/TRXUSDT/1m/TRXUSDT-1m-2026-12-10.zip` | TRXUSDT-1m-2026-12-10.csv | 49,409 | 1,440 | `e523fb7668d5` |
| Control | TURTLE | 2026-12-10 | futures/um | aggTrades | TURTLEUSDT | downloaded | `binance/futures/um/aggTrades/TURTLEUSDT/TURTLEUSDT-aggTrades-2026-12-10.zip` | TURTLEUSDT-aggTrades-2026-12-10.csv | 152,139 | 9,785 | `b2edbea78a56` |
| Control | TURTLE | 2026-12-10 | futures/um | bookDepth | TURTLEUSDT | downloaded | `binance/futures/um/bookDepth/TURTLEUSDT/TURTLEUSDT-bookDepth-2026-12-10.zip` | TURTLEUSDT-bookDepth-2026-12-10.csv | 487,303 | 34,560 | `159605e01bd2` |
| Control | TURTLE | 2026-12-10 | futures/um | klines/1m | TURTLEUSDT | downloaded | `binance/futures/um/klines/TURTLEUSDT/1m/TURTLEUSDT-1m-2026-12-10.zip` | TURTLEUSDT-1m-2026-12-10.csv | 42,101 | 1,440 | `27afc6569b8f` |
| Control | TURTLE | 2026-12-10 | spot | aggTrades | TURTLEUSDT | downloaded | `binance/spot/aggTrades/TURTLEUSDT/TURTLEUSDT-aggTrades-2026-12-10.zip` | TURTLEUSDT-aggTrades-2026-12-10.csv | 9,261 | 513 | `39dd846147a2` |
| Control | TURTLE | 2026-12-10 | spot | klines/1m | TURTLEUSDT | downloaded | `binance/spot/klines/TURTLEUSDT/1m/TURTLEUSDT-1m-2026-12-10.zip` | TURTLEUSDT-1m-2026-12-10.csv | 14,138 | 1,440 | `b494b33b435a` |
| Control | XAUT | 2026-12-10 | futures/um | aggTrades | XAUTUSDT | downloaded | `binance/futures/um/aggTrades/XAUTUSDT/XAUTUSDT-aggTrades-2026-12-10.zip` | XAUTUSDT-aggTrades-2026-12-10.csv | 1,448,818 | 105,569 | `8ee6c7ebb1db` |
| Control | XAUT | 2026-12-10 | futures/um | bookDepth | XAUTUSDT | downloaded | `binance/futures/um/bookDepth/XAUTUSDT/XAUTUSDT-bookDepth-2026-12-10.zip` | XAUTUSDT-bookDepth-2026-12-10.csv | 527,811 | 34,560 | `f54fe4260209` |
| Control | XAUT | 2026-12-10 | futures/um | klines/1m | XAUTUSDT | downloaded | `binance/futures/um/klines/XAUTUSDT/1m/XAUTUSDT-1m-2026-12-10.zip` | XAUTUSDT-1m-2026-12-10.csv | 54,221 | 1,440 | `6f2e07a4a978` |
| Control | XAUT | 2026-12-10 | spot | aggTrades | XAUTUSDT | downloaded | `binance/spot/aggTrades/XAUTUSDT/XAUTUSDT-aggTrades-2026-12-10.zip` | XAUTUSDT-aggTrades-2026-12-10.csv | 1,711,624 | 123,874 | `6d94ed834bad` |
| Control | XAUT | 2026-12-10 | spot | klines/1m | XAUTUSDT | downloaded | `binance/spot/klines/XAUTUSDT/1m/XAUTUSDT-1m-2026-12-10.zip` | XAUTUSDT-1m-2026-12-10.csv | 59,246 | 1,440 | `d008d9e8e54b` |
| Control | XLM | 2026-12-10 | futures/um | aggTrades | XLMUSDT | downloaded | `binance/futures/um/aggTrades/XLMUSDT/XLMUSDT-aggTrades-2026-12-10.zip` | XLMUSDT-aggTrades-2026-12-10.csv | 1,366,569 | 89,926 | `c21aca996668` |
| Control | XLM | 2026-12-10 | futures/um | bookDepth | XLMUSDT | downloaded | `binance/futures/um/bookDepth/XLMUSDT/XLMUSDT-bookDepth-2026-12-10.zip` | XLMUSDT-bookDepth-2026-12-10.csv | 551,785 | 34,560 | `e2ded7e11515` |
| Control | XLM | 2026-12-10 | futures/um | klines/1m | XLMUSDT | downloaded | `binance/futures/um/klines/XLMUSDT/1m/XLMUSDT-1m-2026-12-10.zip` | XLMUSDT-1m-2026-12-10.csv | 51,868 | 1,440 | `7cf36d2b2eb4` |
| Control | XLM | 2026-12-10 | spot | aggTrades | XLMUSDT | downloaded | `binance/spot/aggTrades/XLMUSDT/XLMUSDT-aggTrades-2026-12-10.zip` | XLMUSDT-aggTrades-2026-12-10.csv | 241,207 | 13,758 | `f1e0c427e073` |
| Control | XLM | 2026-12-10 | spot | klines/1m | XLMUSDT | downloaded | `binance/spot/klines/XLMUSDT/1m/XLMUSDT-1m-2026-12-10.zip` | XLMUSDT-1m-2026-12-10.csv | 42,874 | 1,440 | `b4b6c061967f` |
| Control | ZBT | 2026-12-10 | futures/um | aggTrades | ZBTUSDT | downloaded | `binance/futures/um/aggTrades/ZBTUSDT/ZBTUSDT-aggTrades-2026-12-10.zip` | ZBTUSDT-aggTrades-2026-12-10.csv | 141,084 | 9,391 | `94e99a943670` |
| Control | ZBT | 2026-12-10 | futures/um | bookDepth | ZBTUSDT | downloaded | `binance/futures/um/bookDepth/ZBTUSDT/ZBTUSDT-bookDepth-2026-12-10.zip` | ZBTUSDT-bookDepth-2026-12-10.csv | 512,002 | 34,560 | `5ba1b617b25f` |
| Control | ZBT | 2026-12-10 | futures/um | klines/1m | ZBTUSDT | downloaded | `binance/futures/um/klines/ZBTUSDT/1m/ZBTUSDT-1m-2026-12-10.zip` | ZBTUSDT-1m-2026-12-10.csv | 39,851 | 1,440 | `677cc50d13b8` |
| Control | ZBT | 2026-12-10 | spot | aggTrades | ZBTUSDT | downloaded | `binance/spot/aggTrades/ZBTUSDT/ZBTUSDT-aggTrades-2026-12-10.zip` | ZBTUSDT-aggTrades-2026-12-10.csv | 13,807 | 769 | `484993ccdf5d` |
| Control | ZBT | 2026-12-10 | spot | klines/1m | ZBTUSDT | downloaded | `binance/spot/klines/ZBTUSDT/1m/ZBTUSDT-1m-2026-12-10.zip` | ZBTUSDT-1m-2026-12-10.csv | 15,357 | 1,440 | `46563220eab9` |
| Target | ARK | 2026-12-11 | futures/um | aggTrades | ARKUSDT | downloaded | `binance/futures/um/aggTrades/ARKUSDT/ARKUSDT-aggTrades-2026-12-11.zip` | ARKUSDT-aggTrades-2026-12-11.csv | 111,497 | 7,361 | `21488bced019` |
| Target | ARK | 2026-12-11 | futures/um | bookDepth | ARKUSDT | downloaded | `binance/futures/um/bookDepth/ARKUSDT/ARKUSDT-bookDepth-2026-12-11.zip` | ARKUSDT-bookDepth-2026-12-11.csv | 454,805 | 34,560 | `63f2eb6b67f9` |
| Target | ARK | 2026-12-11 | futures/um | klines/1m | ARKUSDT | downloaded | `binance/futures/um/klines/ARKUSDT/1m/ARKUSDT-1m-2026-12-11.zip` | ARKUSDT-1m-2026-12-11.csv | 36,486 | 1,440 | `118976988ef8` |
| Target | ARK | 2026-12-11 | spot | aggTrades | ARKBTC | HTTP 404 (NoSuchKey) | `binance/spot/aggTrades/ARKBTC/ARKBTC-aggTrades-2026-12-11.zip` | — | — | — | — |
| Target | ARK | 2026-12-11 | spot | aggTrades | ARKBUSD | HTTP 404 (NoSuchKey) | `binance/spot/aggTrades/ARKBUSD/ARKBUSD-aggTrades-2026-12-11.zip` | — | — | — | — |
| Target | ARK | 2026-12-11 | spot | aggTrades | ARKETH | HTTP 404 (NoSuchKey) | `binance/spot/aggTrades/ARKETH/ARKETH-aggTrades-2026-12-11.zip` | — | — | — | — |
| Target | ARK | 2026-12-11 | spot | aggTrades | ARKTRY | downloaded | `binance/spot/aggTrades/ARKTRY/ARKTRY-aggTrades-2026-12-11.zip` | ARKTRY-aggTrades-2026-12-11.csv | 2,052 | 116 | `fa400b7020fe` |
| Target | ARK | 2026-12-11 | spot | aggTrades | ARKUSDT | downloaded | `binance/spot/aggTrades/ARKUSDT/ARKUSDT-aggTrades-2026-12-11.zip` | ARKUSDT-aggTrades-2026-12-11.csv | 16,093 | 908 | `6924f2bfce8d` |
| Target | ARK | 2026-12-11 | spot | klines/1m | ARKBTC | HTTP 404 (NoSuchKey) | `binance/spot/klines/ARKBTC/1m/ARKBTC-1m-2026-12-11.zip` | — | — | — | — |
| Target | ARK | 2026-12-11 | spot | klines/1m | ARKBUSD | HTTP 404 (NoSuchKey) | `binance/spot/klines/ARKBUSD/1m/ARKBUSD-1m-2026-12-11.zip` | — | — | — | — |
| Target | ARK | 2026-12-11 | spot | klines/1m | ARKETH | HTTP 404 (NoSuchKey) | `binance/spot/klines/ARKETH/1m/ARKETH-1m-2026-12-11.zip` | — | — | — | — |
| Target | ARK | 2026-12-11 | spot | klines/1m | ARKTRY | downloaded | `binance/spot/klines/ARKTRY/1m/ARKTRY-1m-2026-12-11.zip` | ARKTRY-1m-2026-12-11.csv | 10,656 | 1,440 | `85c653991975` |
| Target | ARK | 2026-12-11 | spot | klines/1m | ARKUSDT | downloaded | `binance/spot/klines/ARKUSDT/1m/ARKUSDT-1m-2026-12-11.zip` | ARKUSDT-1m-2026-12-11.csv | 16,296 | 1,440 | `b349f32f2709` |
| Target | B2 | 2026-12-11 | futures/um | aggTrades | B2USDT | downloaded | `binance/futures/um/aggTrades/B2USDT/B2USDT-aggTrades-2026-12-11.zip` | B2USDT-aggTrades-2026-12-11.csv | 338,440 | 24,532 | `7b38e6e3bc31` |
| Target | B2 | 2026-12-11 | futures/um | bookDepth | B2USDT | downloaded | `binance/futures/um/bookDepth/B2USDT/B2USDT-bookDepth-2026-12-11.zip` | B2USDT-bookDepth-2026-12-11.csv | 452,286 | 34,560 | `33850028a3be` |
| Target | B2 | 2026-12-11 | futures/um | klines/1m | B2USDT | downloaded | `binance/futures/um/klines/B2USDT/1m/B2USDT-1m-2026-12-11.zip` | B2USDT-1m-2026-12-11.csv | 41,207 | 1,440 | `c2245465967a` |
| Target | BASED | 2026-12-11 | futures/um | aggTrades | BASEDUSDT | downloaded | `binance/futures/um/aggTrades/BASEDUSDT/BASEDUSDT-aggTrades-2026-12-11.zip` | BASEDUSDT-aggTrades-2026-12-11.csv | 353,730 | 24,365 | `6c3b4c1f5188` |
| Target | BASED | 2026-12-11 | futures/um | bookDepth | BASEDUSDT | downloaded | `binance/futures/um/bookDepth/BASEDUSDT/BASEDUSDT-bookDepth-2026-12-11.zip` | BASEDUSDT-bookDepth-2026-12-11.csv | 503,302 | 34,560 | `50a15cccbf5b` |
| Target | BASED | 2026-12-11 | futures/um | klines/1m | BASEDUSDT | downloaded | `binance/futures/um/klines/BASEDUSDT/1m/BASEDUSDT-1m-2026-12-11.zip` | BASEDUSDT-1m-2026-12-11.csv | 46,589 | 1,440 | `6a32e8f4b955` |
| Target | CLO | 2026-12-11 | futures/um | aggTrades | CLOUSDT | downloaded | `binance/futures/um/aggTrades/CLOUSDT/CLOUSDT-aggTrades-2026-12-11.zip` | CLOUSDT-aggTrades-2026-12-11.csv | 180,576 | 12,273 | `d27924c21ca4` |
| Target | CLO | 2026-12-11 | futures/um | bookDepth | CLOUSDT | downloaded | `binance/futures/um/bookDepth/CLOUSDT/CLOUSDT-bookDepth-2026-12-11.zip` | CLOUSDT-bookDepth-2026-12-11.csv | 487,290 | 34,560 | `fd363887d32d` |
| Target | CLO | 2026-12-11 | futures/um | klines/1m | CLOUSDT | downloaded | `binance/futures/um/klines/CLOUSDT/1m/CLOUSDT-1m-2026-12-11.zip` | CLOUSDT-1m-2026-12-11.csv | 43,044 | 1,440 | `4232d06c8ba3` |
| Target | EDEN (OPENEDEN) | 2026-12-11 | futures/um | aggTrades | EDENUSDT | downloaded | `binance/futures/um/aggTrades/EDENUSDT/EDENUSDT-aggTrades-2026-12-11.zip` | EDENUSDT-aggTrades-2026-12-11.csv | 36,780,089 | 2,818,944 | `f860558891ef` |
| Target | EDEN (OPENEDEN) | 2026-12-11 | futures/um | bookDepth | EDENUSDT | downloaded | `binance/futures/um/bookDepth/EDENUSDT/EDENUSDT-bookDepth-2026-12-11.zip` | EDENUSDT-bookDepth-2026-12-11.csv | 523,031 | 34,560 | `ad31a492723a` |
| Target | EDEN (OPENEDEN) | 2026-12-11 | futures/um | klines/1m | EDENUSDT | downloaded | `binance/futures/um/klines/EDENUSDT/1m/EDENUSDT-1m-2026-12-11.zip` | EDENUSDT-1m-2026-12-11.csv | 62,316 | 1,440 | `06edef738bdc` |
| Target | EDEN (OPENEDEN) | 2026-12-11 | spot | aggTrades | EDENBNB | HTTP 404 (NoSuchKey) | `binance/spot/aggTrades/EDENBNB/EDENBNB-aggTrades-2026-12-11.zip` | — | — | — | — |
| Target | EDEN (OPENEDEN) | 2026-12-11 | spot | aggTrades | EDENFDUSD | HTTP 404 (NoSuchKey) | `binance/spot/aggTrades/EDENFDUSD/EDENFDUSD-aggTrades-2026-12-11.zip` | — | — | — | — |
| Target | EDEN (OPENEDEN) | 2026-12-11 | spot | aggTrades | EDENTRY | downloaded | `binance/spot/aggTrades/EDENTRY/EDENTRY-aggTrades-2026-12-11.zip` | EDENTRY-aggTrades-2026-12-11.csv | 1,174,259 | 69,090 | `ffc4f5a6578c` |
| Target | EDEN (OPENEDEN) | 2026-12-11 | spot | aggTrades | EDENUSDC | downloaded | `binance/spot/aggTrades/EDENUSDC/EDENUSDC-aggTrades-2026-12-11.zip` | EDENUSDC-aggTrades-2026-12-11.csv | 403,466 | 24,093 | `2963f7d68f80` |
| Target | EDEN (OPENEDEN) | 2026-12-11 | spot | aggTrades | EDENUSDT | downloaded | `binance/spot/aggTrades/EDENUSDT/EDENUSDT-aggTrades-2026-12-11.zip` | EDENUSDT-aggTrades-2026-12-11.csv | 6,078,526 | 384,891 | `9b3478cc7b0b` |
| Target | EDEN (OPENEDEN) | 2026-12-11 | spot | klines/1m | EDENBNB | HTTP 404 (NoSuchKey) | `binance/spot/klines/EDENBNB/1m/EDENBNB-1m-2026-12-11.zip` | — | — | — | — |
| Target | EDEN (OPENEDEN) | 2026-12-11 | spot | klines/1m | EDENFDUSD | HTTP 404 (NoSuchKey) | `binance/spot/klines/EDENFDUSD/1m/EDENFDUSD-1m-2026-12-11.zip` | — | — | — | — |
| Target | EDEN (OPENEDEN) | 2026-12-11 | spot | klines/1m | EDENTRY | downloaded | `binance/spot/klines/EDENTRY/1m/EDENTRY-1m-2026-12-11.zip` | EDENTRY-1m-2026-12-11.csv | 58,561 | 1,440 | `773c8c4401f1` |
| Target | EDEN (OPENEDEN) | 2026-12-11 | spot | klines/1m | EDENUSDC | downloaded | `binance/spot/klines/EDENUSDC/1m/EDENUSDC-1m-2026-12-11.zip` | EDENUSDC-1m-2026-12-11.csv | 47,465 | 1,440 | `4d8f790e1a84` |
| Target | EDEN (OPENEDEN) | 2026-12-11 | spot | klines/1m | EDENUSDT | downloaded | `binance/spot/klines/EDENUSDT/1m/EDENUSDT-1m-2026-12-11.zip` | EDENUSDT-1m-2026-12-11.csv | 62,746 | 1,440 | `19cba2df5fa2` |
| Target | FRAX | 2026-12-11 | futures/um | aggTrades | FRAXUSDT | downloaded | `binance/futures/um/aggTrades/FRAXUSDT/FRAXUSDT-aggTrades-2026-12-11.zip` | FRAXUSDT-aggTrades-2026-12-11.csv | 66,341 | 4,596 | `eefeef12ef53` |
| Target | FRAX | 2026-12-11 | futures/um | bookDepth | FRAXUSDT | downloaded | `binance/futures/um/bookDepth/FRAXUSDT/FRAXUSDT-bookDepth-2026-12-11.zip` | FRAXUSDT-bookDepth-2026-12-11.csv | 438,246 | 34,560 | `bc4fe4adcc69` |
| Target | FRAX | 2026-12-11 | futures/um | klines/1m | FRAXUSDT | downloaded | `binance/futures/um/klines/FRAXUSDT/1m/FRAXUSDT-1m-2026-12-11.zip` | FRAXUSDT-1m-2026-12-11.csv | 30,800 | 1,440 | `1323afff5540` |
| Target | FRAX | 2026-12-11 | spot | aggTrades | FRAXUSDT | downloaded | `binance/spot/aggTrades/FRAXUSDT/FRAXUSDT-aggTrades-2026-12-11.zip` | FRAXUSDT-aggTrades-2026-12-11.csv | 11,505 | 776 | `cbdb9386d406` |
| Target | FRAX | 2026-12-11 | spot | klines/1m | FRAXUSDT | downloaded | `binance/spot/klines/FRAXUSDT/1m/FRAXUSDT-1m-2026-12-11.zip` | FRAXUSDT-1m-2026-12-11.csv | 13,898 | 1,440 | `58150366675b` |
| Target | NOT | 2026-12-11 | futures/um | aggTrades | NOTUSDT | downloaded | `binance/futures/um/aggTrades/NOTUSDT/NOTUSDT-aggTrades-2026-12-11.zip` | NOTUSDT-aggTrades-2026-12-11.csv | 252,983 | 15,221 | `3f77fbed9041` |
| Target | NOT | 2026-12-11 | futures/um | bookDepth | NOTUSDT | downloaded | `binance/futures/um/bookDepth/NOTUSDT/NOTUSDT-bookDepth-2026-12-11.zip` | NOTUSDT-bookDepth-2026-12-11.csv | 588,621 | 34,560 | `df1217b2bcd4` |
| Target | NOT | 2026-12-11 | futures/um | klines/1m | NOTUSDT | downloaded | `binance/futures/um/klines/NOTUSDT/1m/NOTUSDT-1m-2026-12-11.zip` | NOTUSDT-1m-2026-12-11.csv | 50,121 | 1,440 | `54060158a4fd` |
| Target | NOT | 2026-12-11 | spot | aggTrades | NOTBNB | HTTP 404 (NoSuchKey) | `binance/spot/aggTrades/NOTBNB/NOTBNB-aggTrades-2026-12-11.zip` | — | — | — | — |
| Target | NOT | 2026-12-11 | spot | aggTrades | NOTBRL | HTTP 404 (NoSuchKey) | `binance/spot/aggTrades/NOTBRL/NOTBRL-aggTrades-2026-12-11.zip` | — | — | — | — |
| Target | NOT | 2026-12-11 | spot | aggTrades | NOTEUR | HTTP 404 (NoSuchKey) | `binance/spot/aggTrades/NOTEUR/NOTEUR-aggTrades-2026-12-11.zip` | — | — | — | — |
| Target | NOT | 2026-12-11 | spot | aggTrades | NOTFDUSD | HTTP 404 (NoSuchKey) | `binance/spot/aggTrades/NOTFDUSD/NOTFDUSD-aggTrades-2026-12-11.zip` | — | — | — | — |
| Target | NOT | 2026-12-11 | spot | aggTrades | NOTTRY | downloaded | `binance/spot/aggTrades/NOTTRY/NOTTRY-aggTrades-2026-12-11.zip` | NOTTRY-aggTrades-2026-12-11.csv | 3,455 | 180 | `5840d417807d` |
| Target | NOT | 2026-12-11 | spot | aggTrades | NOTUSDC | downloaded | `binance/spot/aggTrades/NOTUSDC/NOTUSDC-aggTrades-2026-12-11.zip` | NOTUSDC-aggTrades-2026-12-11.csv | 3,217 | 170 | `c0f297b0cfb6` |
| Target | NOT | 2026-12-11 | spot | aggTrades | NOTUSDT | downloaded | `binance/spot/aggTrades/NOTUSDT/NOTUSDT-aggTrades-2026-12-11.zip` | NOTUSDT-aggTrades-2026-12-11.csv | 81,716 | 4,880 | `2654ebb4f5eb` |
| Target | NOT | 2026-12-11 | spot | klines/1m | NOTBNB | HTTP 404 (NoSuchKey) | `binance/spot/klines/NOTBNB/1m/NOTBNB-1m-2026-12-11.zip` | — | — | — | — |
| Target | NOT | 2026-12-11 | spot | klines/1m | NOTBRL | HTTP 404 (NoSuchKey) | `binance/spot/klines/NOTBRL/1m/NOTBRL-1m-2026-12-11.zip` | — | — | — | — |
| Target | NOT | 2026-12-11 | spot | klines/1m | NOTEUR | HTTP 404 (NoSuchKey) | `binance/spot/klines/NOTEUR/1m/NOTEUR-1m-2026-12-11.zip` | — | — | — | — |
| Target | NOT | 2026-12-11 | spot | klines/1m | NOTFDUSD | HTTP 404 (NoSuchKey) | `binance/spot/klines/NOTFDUSD/1m/NOTFDUSD-1m-2026-12-11.zip` | — | — | — | — |
| Target | NOT | 2026-12-11 | spot | klines/1m | NOTTRY | downloaded | `binance/spot/klines/NOTTRY/1m/NOTTRY-1m-2026-12-11.zip` | NOTTRY-1m-2026-12-11.csv | 11,809 | 1,440 | `739fff76c0a2` |
| Target | NOT | 2026-12-11 | spot | klines/1m | NOTUSDC | downloaded | `binance/spot/klines/NOTUSDC/1m/NOTUSDC-1m-2026-12-11.zip` | NOTUSDC-1m-2026-12-11.csv | 12,061 | 1,440 | `49dfd2198af3` |
| Target | NOT | 2026-12-11 | spot | klines/1m | NOTUSDT | downloaded | `binance/spot/klines/NOTUSDT/1m/NOTUSDT-1m-2026-12-11.zip` | NOTUSDT-1m-2026-12-11.csv | 29,207 | 1,440 | `1d1e7afd33c0` |
| Target | POWER | 2026-12-11 | futures/um | aggTrades | POWERUSDT | downloaded | `binance/futures/um/aggTrades/POWERUSDT/POWERUSDT-aggTrades-2026-12-11.zip` | POWERUSDT-aggTrades-2026-12-11.csv | 41,725,819 | 3,369,156 | `96bf4f6c8f17` |
| Target | POWER | 2026-12-11 | futures/um | bookDepth | POWERUSDT | downloaded | `binance/futures/um/bookDepth/POWERUSDT/POWERUSDT-bookDepth-2026-12-11.zip` | POWERUSDT-bookDepth-2026-12-11.csv | 508,951 | 34,560 | `7637a05be29d` |
| Target | POWER | 2026-12-11 | futures/um | klines/1m | POWERUSDT | downloaded | `binance/futures/um/klines/POWERUSDT/1m/POWERUSDT-1m-2026-12-11.zip` | POWERUSDT-1m-2026-12-11.csv | 61,426 | 1,440 | `3b046a8817e3` |
| Target | SENT | 2026-12-11 | futures/um | aggTrades | SENTUSDT | downloaded | `binance/futures/um/aggTrades/SENTUSDT/SENTUSDT-aggTrades-2026-12-11.zip` | SENTUSDT-aggTrades-2026-12-11.csv | 885,113 | 59,138 | `8184c4bb4bc5` |
| Target | SENT | 2026-12-11 | futures/um | bookDepth | SENTUSDT | downloaded | `binance/futures/um/bookDepth/SENTUSDT/SENTUSDT-bookDepth-2026-12-11.zip` | SENTUSDT-bookDepth-2026-12-11.csv | 523,931 | 34,560 | `498caaab8ea2` |
| Target | SENT | 2026-12-11 | futures/um | klines/1m | SENTUSDT | downloaded | `binance/futures/um/klines/SENTUSDT/1m/SENTUSDT-1m-2026-12-11.zip` | SENTUSDT-1m-2026-12-11.csv | 51,415 | 1,440 | `ca98edb62ed0` |
| Target | SENT | 2026-12-11 | spot | aggTrades | SENTTRY | downloaded | `binance/spot/aggTrades/SENTTRY/SENTTRY-aggTrades-2026-12-11.zip` | SENTTRY-aggTrades-2026-12-11.csv | 205,266 | 13,587 | `085c76711ad3` |
| Target | SENT | 2026-12-11 | spot | aggTrades | SENTUSDC | downloaded | `binance/spot/aggTrades/SENTUSDC/SENTUSDC-aggTrades-2026-12-11.zip` | SENTUSDC-aggTrades-2026-12-11.csv | 28,868 | 1,751 | `f52e2d399e19` |
| Target | SENT | 2026-12-11 | spot | aggTrades | SENTUSDT | downloaded | `binance/spot/aggTrades/SENTUSDT/SENTUSDT-aggTrades-2026-12-11.zip` | SENTUSDT-aggTrades-2026-12-11.csv | 614,616 | 38,344 | `dd3dee83431b` |
| Target | SENT | 2026-12-11 | spot | klines/1m | SENTTRY | downloaded | `binance/spot/klines/SENTTRY/1m/SENTTRY-1m-2026-12-11.zip` | SENTTRY-1m-2026-12-11.csv | 38,003 | 1,440 | `e528439a8867` |
| Target | SENT | 2026-12-11 | spot | klines/1m | SENTUSDC | downloaded | `binance/spot/klines/SENTUSDC/1m/SENTUSDC-1m-2026-12-11.zip` | SENTUSDC-1m-2026-12-11.csv | 21,007 | 1,440 | `be4125bfd214` |
| Target | SENT | 2026-12-11 | spot | klines/1m | SENTUSDT | downloaded | `binance/spot/klines/SENTUSDT/1m/SENTUSDT-1m-2026-12-11.zip` | SENTUSDT-1m-2026-12-11.csv | 47,903 | 1,440 | `c9a1f1d35a52` |
| Control | 1000SHIB | 2026-12-11 | futures/um | aggTrades | 1000SHIBUSDT | downloaded | `binance/futures/um/aggTrades/1000SHIBUSDT/1000SHIBUSDT-aggTrades-2026-12-11.zip` | 1000SHIBUSDT-aggTrades-2026-12-11.csv | 555,072 | 34,633 | `88522cb6b0d2` |
| Control | 1000SHIB | 2026-12-11 | futures/um | bookDepth | 1000SHIBUSDT | downloaded | `binance/futures/um/bookDepth/1000SHIBUSDT/1000SHIBUSDT-bookDepth-2026-12-11.zip` | 1000SHIBUSDT-bookDepth-2026-12-11.csv | 595,252 | 34,560 | `390030abc3ac` |
| Control | 1000SHIB | 2026-12-11 | futures/um | klines/1m | 1000SHIBUSDT | downloaded | `binance/futures/um/klines/1000SHIBUSDT/1m/1000SHIBUSDT-1m-2026-12-11.zip` | 1000SHIBUSDT-1m-2026-12-11.csv | 51,412 | 1,440 | `d5baabc9c448` |
| Control | 1000SHIB | 2026-12-11 | spot | aggTrades | 1000SHIBUSDT | HTTP 404 (NoSuchKey) | `binance/spot/aggTrades/1000SHIBUSDT/1000SHIBUSDT-aggTrades-2026-12-11.zip` | — | — | — | — |
| Control | 1000SHIB | 2026-12-11 | spot | klines/1m | 1000SHIBUSDT | HTTP 404 (NoSuchKey) | `binance/spot/klines/1000SHIBUSDT/1m/1000SHIBUSDT-1m-2026-12-11.zip` | — | — | — | — |
| Control | A | 2026-12-11 | futures/um | aggTrades | AUSDT | downloaded | `binance/futures/um/aggTrades/AUSDT/AUSDT-aggTrades-2026-12-11.zip` | AUSDT-aggTrades-2026-12-11.csv | 451,127 | 33,032 | `70d670e6326a` |
| Control | A | 2026-12-11 | futures/um | bookDepth | AUSDT | downloaded | `binance/futures/um/bookDepth/AUSDT/AUSDT-bookDepth-2026-12-11.zip` | AUSDT-bookDepth-2026-12-11.csv | 511,014 | 34,560 | `2d59ec5478a8` |
| Control | A | 2026-12-11 | futures/um | klines/1m | AUSDT | downloaded | `binance/futures/um/klines/AUSDT/1m/AUSDT-1m-2026-12-11.zip` | AUSDT-1m-2026-12-11.csv | 46,107 | 1,440 | `3bf77c7d814f` |
| Control | A | 2026-12-11 | spot | aggTrades | AUSDT | downloaded | `binance/spot/aggTrades/AUSDT/AUSDT-aggTrades-2026-12-11.zip` | AUSDT-aggTrades-2026-12-11.csv | 34,947 | 2,302 | `cbc725a359a6` |
| Control | A | 2026-12-11 | spot | klines/1m | AUSDT | downloaded | `binance/spot/klines/AUSDT/1m/AUSDT-1m-2026-12-11.zip` | AUSDT-1m-2026-12-11.csv | 19,137 | 1,440 | `bd54d9d81755` |
| Control | ASTER | 2026-12-11 | futures/um | aggTrades | ASTERUSDT | downloaded | `binance/futures/um/aggTrades/ASTERUSDT/ASTERUSDT-aggTrades-2026-12-11.zip` | ASTERUSDT-aggTrades-2026-12-11.csv | 691,565 | 48,155 | `6a3401ec5c2e` |
| Control | ASTER | 2026-12-11 | futures/um | bookDepth | ASTERUSDT | downloaded | `binance/futures/um/bookDepth/ASTERUSDT/ASTERUSDT-bookDepth-2026-12-11.zip` | ASTERUSDT-bookDepth-2026-12-11.csv | 500,913 | 34,560 | `061e06083a1b` |
| Control | ASTER | 2026-12-11 | futures/um | klines/1m | ASTERUSDT | downloaded | `binance/futures/um/klines/ASTERUSDT/1m/ASTERUSDT-1m-2026-12-11.zip` | ASTERUSDT-1m-2026-12-11.csv | 48,030 | 1,440 | `0d7d5e2d3d96` |
| Control | ASTER | 2026-12-11 | spot | aggTrades | ASTERUSDT | downloaded | `binance/spot/aggTrades/ASTERUSDT/ASTERUSDT-aggTrades-2026-12-11.zip` | ASTERUSDT-aggTrades-2026-12-11.csv | 348,865 | 20,903 | `0f56d2d370ac` |
| Control | ASTER | 2026-12-11 | spot | klines/1m | ASTERUSDT | downloaded | `binance/spot/klines/ASTERUSDT/1m/ASTERUSDT-1m-2026-12-11.zip` | ASTERUSDT-1m-2026-12-11.csv | 49,579 | 1,440 | `72b9a7a41e28` |
| Control | AVNT | 2026-12-11 | futures/um | aggTrades | AVNTUSDT | downloaded | `binance/futures/um/aggTrades/AVNTUSDT/AVNTUSDT-aggTrades-2026-12-11.zip` | AVNTUSDT-aggTrades-2026-12-11.csv | 447,103 | 31,373 | `6ca9c8799517` |
| Control | AVNT | 2026-12-11 | futures/um | bookDepth | AVNTUSDT | downloaded | `binance/futures/um/bookDepth/AVNTUSDT/AVNTUSDT-bookDepth-2026-12-11.zip` | AVNTUSDT-bookDepth-2026-12-11.csv | 501,281 | 34,560 | `0ee1b66acce1` |
| Control | AVNT | 2026-12-11 | futures/um | klines/1m | AVNTUSDT | downloaded | `binance/futures/um/klines/AVNTUSDT/1m/AVNTUSDT-1m-2026-12-11.zip` | AVNTUSDT-1m-2026-12-11.csv | 47,236 | 1,440 | `3f739b2355f5` |
| Control | AVNT | 2026-12-11 | spot | aggTrades | AVNTUSDT | downloaded | `binance/spot/aggTrades/AVNTUSDT/AVNTUSDT-aggTrades-2026-12-11.zip` | AVNTUSDT-aggTrades-2026-12-11.csv | 43,117 | 2,455 | `e3ceccbe0fc6` |
| Control | AVNT | 2026-12-11 | spot | klines/1m | AVNTUSDT | downloaded | `binance/spot/klines/AVNTUSDT/1m/AVNTUSDT-1m-2026-12-11.zip` | AVNTUSDT-1m-2026-12-11.csv | 21,426 | 1,440 | `b4d2704f5851` |
| Control | BCH | 2026-12-11 | futures/um | aggTrades | BCHUSDT | downloaded | `binance/futures/um/aggTrades/BCHUSDT/BCHUSDT-aggTrades-2026-12-11.zip` | BCHUSDT-aggTrades-2026-12-11.csv | 2,351,571 | 159,907 | `b700652cf56f` |
| Control | BCH | 2026-12-11 | futures/um | bookDepth | BCHUSDT | downloaded | `binance/futures/um/bookDepth/BCHUSDT/BCHUSDT-bookDepth-2026-12-11.zip` | BCHUSDT-bookDepth-2026-12-11.csv | 557,648 | 34,560 | `e0deab690aa9` |
| Control | BCH | 2026-12-11 | futures/um | klines/1m | BCHUSDT | downloaded | `binance/futures/um/klines/BCHUSDT/1m/BCHUSDT-1m-2026-12-11.zip` | BCHUSDT-1m-2026-12-11.csv | 54,000 | 1,440 | `4b4c104cd2d6` |
| Control | BCH | 2026-12-11 | spot | aggTrades | BCHUSDT | downloaded | `binance/spot/aggTrades/BCHUSDT/BCHUSDT-aggTrades-2026-12-11.zip` | BCHUSDT-aggTrades-2026-12-11.csv | 443,409 | 27,840 | `b0070d7ed706` |
| Control | BCH | 2026-12-11 | spot | klines/1m | BCHUSDT | downloaded | `binance/spot/klines/BCHUSDT/1m/BCHUSDT-1m-2026-12-11.zip` | BCHUSDT-1m-2026-12-11.csv | 44,789 | 1,440 | `e8d467b1e7ac` |
| Control | C | 2026-12-11 | futures/um | aggTrades | CUSDT | downloaded | `binance/futures/um/aggTrades/CUSDT/CUSDT-aggTrades-2026-12-11.zip` | CUSDT-aggTrades-2026-12-11.csv | 210,577 | 14,941 | `f534ac98981b` |
| Control | C | 2026-12-11 | futures/um | bookDepth | CUSDT | downloaded | `binance/futures/um/bookDepth/CUSDT/CUSDT-bookDepth-2026-12-11.zip` | CUSDT-bookDepth-2026-12-11.csv | 489,468 | 34,560 | `802fd82613bb` |
| Control | C | 2026-12-11 | futures/um | klines/1m | CUSDT | downloaded | `binance/futures/um/klines/CUSDT/1m/CUSDT-1m-2026-12-11.zip` | CUSDT-1m-2026-12-11.csv | 41,885 | 1,440 | `252d4aafd41b` |
| Control | C | 2026-12-11 | spot | aggTrades | CUSDT | downloaded | `binance/spot/aggTrades/CUSDT/CUSDT-aggTrades-2026-12-11.zip` | CUSDT-aggTrades-2026-12-11.csv | 26,561 | 1,543 | `7167731f3449` |
| Control | C | 2026-12-11 | spot | klines/1m | CUSDT | downloaded | `binance/spot/klines/CUSDT/1m/CUSDT-1m-2026-12-11.zip` | CUSDT-1m-2026-12-11.csv | 20,627 | 1,440 | `8cfd487788d3` |
| Control | CAKE | 2026-12-11 | futures/um | aggTrades | CAKEUSDT | downloaded | `binance/futures/um/aggTrades/CAKEUSDT/CAKEUSDT-aggTrades-2026-12-11.zip` | CAKEUSDT-aggTrades-2026-12-11.csv | 601,862 | 43,899 | `e160833f8784` |
| Control | CAKE | 2026-12-11 | futures/um | bookDepth | CAKEUSDT | downloaded | `binance/futures/um/bookDepth/CAKEUSDT/CAKEUSDT-bookDepth-2026-12-11.zip` | CAKEUSDT-bookDepth-2026-12-11.csv | 480,992 | 34,560 | `f98c62ba69f6` |
| Control | CAKE | 2026-12-11 | futures/um | klines/1m | CAKEUSDT | downloaded | `binance/futures/um/klines/CAKEUSDT/1m/CAKEUSDT-1m-2026-12-11.zip` | CAKEUSDT-1m-2026-12-11.csv | 45,799 | 1,440 | `119cc7a98017` |
| Control | CAKE | 2026-12-11 | spot | aggTrades | CAKEUSDT | downloaded | `binance/spot/aggTrades/CAKEUSDT/CAKEUSDT-aggTrades-2026-12-11.zip` | CAKEUSDT-aggTrades-2026-12-11.csv | 197,227 | 11,222 | `83bf47526964` |
| Control | CAKE | 2026-12-11 | spot | klines/1m | CAKEUSDT | downloaded | `binance/spot/klines/CAKEUSDT/1m/CAKEUSDT-1m-2026-12-11.zip` | CAKEUSDT-1m-2026-12-11.csv | 44,152 | 1,440 | `b67d570bee83` |
| Control | ENJ | 2026-12-11 | futures/um | aggTrades | ENJUSDT | downloaded | `binance/futures/um/aggTrades/ENJUSDT/ENJUSDT-aggTrades-2026-12-11.zip` | ENJUSDT-aggTrades-2026-12-11.csv | 97,321 | 6,154 | `f6a651b85af1` |
| Control | ENJ | 2026-12-11 | futures/um | bookDepth | ENJUSDT | downloaded | `binance/futures/um/bookDepth/ENJUSDT/ENJUSDT-bookDepth-2026-12-11.zip` | ENJUSDT-bookDepth-2026-12-11.csv | 511,833 | 34,560 | `9ee0f0a1b8d5` |
| Control | ENJ | 2026-12-11 | futures/um | klines/1m | ENJUSDT | downloaded | `binance/futures/um/klines/ENJUSDT/1m/ENJUSDT-1m-2026-12-11.zip` | ENJUSDT-1m-2026-12-11.csv | 36,060 | 1,440 | `f125d611b38c` |
| Control | ENJ | 2026-12-11 | spot | aggTrades | ENJUSDT | downloaded | `binance/spot/aggTrades/ENJUSDT/ENJUSDT-aggTrades-2026-12-11.zip` | ENJUSDT-aggTrades-2026-12-11.csv | 38,140 | 2,313 | `a7b08ad410c0` |
| Control | ENJ | 2026-12-11 | spot | klines/1m | ENJUSDT | downloaded | `binance/spot/klines/ENJUSDT/1m/ENJUSDT-1m-2026-12-11.zip` | ENJUSDT-1m-2026-12-11.csv | 22,510 | 1,440 | `d831417fcc9d` |
| Control | GAS | 2026-12-11 | futures/um | aggTrades | GASUSDT | downloaded | `binance/futures/um/aggTrades/GASUSDT/GASUSDT-aggTrades-2026-12-11.zip` | GASUSDT-aggTrades-2026-12-11.csv | 81,513 | 5,460 | `235d70908ab4` |
| Control | GAS | 2026-12-11 | futures/um | bookDepth | GASUSDT | downloaded | `binance/futures/um/bookDepth/GASUSDT/GASUSDT-bookDepth-2026-12-11.zip` | GASUSDT-bookDepth-2026-12-11.csv | 462,997 | 34,560 | `5e3d4b8a0830` |
| Control | GAS | 2026-12-11 | futures/um | klines/1m | GASUSDT | downloaded | `binance/futures/um/klines/GASUSDT/1m/GASUSDT-1m-2026-12-11.zip` | GASUSDT-1m-2026-12-11.csv | 32,943 | 1,440 | `ad957fea68e8` |
| Control | GAS | 2026-12-11 | spot | aggTrades | GASUSDT | downloaded | `binance/spot/aggTrades/GASUSDT/GASUSDT-aggTrades-2026-12-11.zip` | GASUSDT-aggTrades-2026-12-11.csv | 17,466 | 1,096 | `8a7f9b0c1b2a` |
| Control | GAS | 2026-12-11 | spot | klines/1m | GASUSDT | downloaded | `binance/spot/klines/GASUSDT/1m/GASUSDT-1m-2026-12-11.zip` | GASUSDT-1m-2026-12-11.csv | 16,246 | 1,440 | `77b75981b841` |
| Control | HIVE | 2026-12-11 | futures/um | aggTrades | HIVEUSDT | downloaded | `binance/futures/um/aggTrades/HIVEUSDT/HIVEUSDT-aggTrades-2026-12-11.zip` | HIVEUSDT-aggTrades-2026-12-11.csv | 133,486 | 8,777 | `e809608a1209` |
| Control | HIVE | 2026-12-11 | futures/um | bookDepth | HIVEUSDT | downloaded | `binance/futures/um/bookDepth/HIVEUSDT/HIVEUSDT-bookDepth-2026-12-11.zip` | HIVEUSDT-bookDepth-2026-12-11.csv | 491,706 | 34,560 | `6021c7a0df19` |
| Control | HIVE | 2026-12-11 | futures/um | klines/1m | HIVEUSDT | downloaded | `binance/futures/um/klines/HIVEUSDT/1m/HIVEUSDT-1m-2026-12-11.zip` | HIVEUSDT-1m-2026-12-11.csv | 40,031 | 1,440 | `981161795f21` |
| Control | HIVE | 2026-12-11 | spot | aggTrades | HIVEUSDT | downloaded | `binance/spot/aggTrades/HIVEUSDT/HIVEUSDT-aggTrades-2026-12-11.zip` | HIVEUSDT-aggTrades-2026-12-11.csv | 18,007 | 1,205 | `68978ac08a1b` |
| Control | HIVE | 2026-12-11 | spot | klines/1m | HIVEUSDT | downloaded | `binance/spot/klines/HIVEUSDT/1m/HIVEUSDT-1m-2026-12-11.zip` | HIVEUSDT-1m-2026-12-11.csv | 13,973 | 1,440 | `0318da68bd02` |
| Control | ID | 2026-12-11 | futures/um | aggTrades | IDUSDT | downloaded | `binance/futures/um/aggTrades/IDUSDT/IDUSDT-aggTrades-2026-12-11.zip` | IDUSDT-aggTrades-2026-12-11.csv | 119,933 | 7,559 | `14114515d074` |
| Control | ID | 2026-12-11 | futures/um | bookDepth | IDUSDT | downloaded | `binance/futures/um/bookDepth/IDUSDT/IDUSDT-bookDepth-2026-12-11.zip` | IDUSDT-bookDepth-2026-12-11.csv | 508,295 | 34,560 | `36eeeaf3f037` |
| Control | ID | 2026-12-11 | futures/um | klines/1m | IDUSDT | downloaded | `binance/futures/um/klines/IDUSDT/1m/IDUSDT-1m-2026-12-11.zip` | IDUSDT-1m-2026-12-11.csv | 40,123 | 1,440 | `190314702d3c` |
| Control | ID | 2026-12-11 | spot | aggTrades | IDUSDT | downloaded | `binance/spot/aggTrades/IDUSDT/IDUSDT-aggTrades-2026-12-11.zip` | IDUSDT-aggTrades-2026-12-11.csv | 21,705 | 1,535 | `f02bd04ec4e6` |
| Control | ID | 2026-12-11 | spot | klines/1m | IDUSDT | downloaded | `binance/spot/klines/IDUSDT/1m/IDUSDT-1m-2026-12-11.zip` | IDUSDT-1m-2026-12-11.csv | 13,968 | 1,440 | `158b12c3f23f` |
| Control | IOST | 2026-12-11 | futures/um | aggTrades | IOSTUSDT | downloaded | `binance/futures/um/aggTrades/IOSTUSDT/IOSTUSDT-aggTrades-2026-12-11.zip` | IOSTUSDT-aggTrades-2026-12-11.csv | 471,275 | 29,534 | `b1f852038f24` |
| Control | IOST | 2026-12-11 | futures/um | bookDepth | IOSTUSDT | downloaded | `binance/futures/um/bookDepth/IOSTUSDT/IOSTUSDT-bookDepth-2026-12-11.zip` | IOSTUSDT-bookDepth-2026-12-11.csv | 582,458 | 34,560 | `17d2efda8bf9` |
| Control | IOST | 2026-12-11 | futures/um | klines/1m | IOSTUSDT | downloaded | `binance/futures/um/klines/IOSTUSDT/1m/IOSTUSDT-1m-2026-12-11.zip` | IOSTUSDT-1m-2026-12-11.csv | 54,005 | 1,440 | `c37105bf50d9` |
| Control | IOST | 2026-12-11 | spot | aggTrades | IOSTUSDT | downloaded | `binance/spot/aggTrades/IOSTUSDT/IOSTUSDT-aggTrades-2026-12-11.zip` | IOSTUSDT-aggTrades-2026-12-11.csv | 51,899 | 2,996 | `601297a1ec60` |
| Control | IOST | 2026-12-11 | spot | klines/1m | IOSTUSDT | downloaded | `binance/spot/klines/IOSTUSDT/1m/IOSTUSDT-1m-2026-12-11.zip` | IOSTUSDT-1m-2026-12-11.csv | 26,409 | 1,440 | `bbfdf2614ac7` |
| Control | JST | 2026-12-11 | futures/um | aggTrades | JSTUSDT | downloaded | `binance/futures/um/aggTrades/JSTUSDT/JSTUSDT-aggTrades-2026-12-11.zip` | JSTUSDT-aggTrades-2026-12-11.csv | 433,174 | 30,464 | `20bbefe5cd91` |
| Control | JST | 2026-12-11 | futures/um | bookDepth | JSTUSDT | downloaded | `binance/futures/um/bookDepth/JSTUSDT/JSTUSDT-bookDepth-2026-12-11.zip` | JSTUSDT-bookDepth-2026-12-11.csv | 508,202 | 34,560 | `d56856d711a8` |
| Control | JST | 2026-12-11 | futures/um | klines/1m | JSTUSDT | downloaded | `binance/futures/um/klines/JSTUSDT/1m/JSTUSDT-1m-2026-12-11.zip` | JSTUSDT-1m-2026-12-11.csv | 48,101 | 1,440 | `017d3d881c3c` |
| Control | JST | 2026-12-11 | spot | aggTrades | JSTUSDT | downloaded | `binance/spot/aggTrades/JSTUSDT/JSTUSDT-aggTrades-2026-12-11.zip` | JSTUSDT-aggTrades-2026-12-11.csv | 574,219 | 39,872 | `297ee7b86863` |
| Control | JST | 2026-12-11 | spot | klines/1m | JSTUSDT | downloaded | `binance/spot/klines/JSTUSDT/1m/JSTUSDT-1m-2026-12-11.zip` | JSTUSDT-1m-2026-12-11.csv | 40,248 | 1,440 | `fc5b34a41173` |
| Control | KAVA | 2026-12-11 | futures/um | aggTrades | KAVAUSDT | downloaded | `binance/futures/um/aggTrades/KAVAUSDT/KAVAUSDT-aggTrades-2026-12-11.zip` | KAVAUSDT-aggTrades-2026-12-11.csv | 797,002 | 52,401 | `b008c67ffa1d` |
| Control | KAVA | 2026-12-11 | futures/um | bookDepth | KAVAUSDT | downloaded | `binance/futures/um/bookDepth/KAVAUSDT/KAVAUSDT-bookDepth-2026-12-11.zip` | KAVAUSDT-bookDepth-2026-12-11.csv | 550,768 | 34,560 | `dfa56adb37a3` |
| Control | KAVA | 2026-12-11 | futures/um | klines/1m | KAVAUSDT | downloaded | `binance/futures/um/klines/KAVAUSDT/1m/KAVAUSDT-1m-2026-12-11.zip` | KAVAUSDT-1m-2026-12-11.csv | 51,625 | 1,440 | `930f1d0f3a19` |
| Control | KAVA | 2026-12-11 | spot | aggTrades | KAVAUSDT | downloaded | `binance/spot/aggTrades/KAVAUSDT/KAVAUSDT-aggTrades-2026-12-11.zip` | KAVAUSDT-aggTrades-2026-12-11.csv | 109,152 | 6,354 | `287a9cd9d08f` |
| Control | KAVA | 2026-12-11 | spot | klines/1m | KAVAUSDT | downloaded | `binance/spot/klines/KAVAUSDT/1m/KAVAUSDT-1m-2026-12-11.zip` | KAVAUSDT-1m-2026-12-11.csv | 31,420 | 1,440 | `8ee500f733b8` |
| Control | KNC | 2026-12-11 | futures/um | aggTrades | KNCUSDT | downloaded | `binance/futures/um/aggTrades/KNCUSDT/KNCUSDT-aggTrades-2026-12-11.zip` | KNCUSDT-aggTrades-2026-12-11.csv | 84,997 | 5,854 | `d36d112d0c85` |
| Control | KNC | 2026-12-11 | futures/um | bookDepth | KNCUSDT | downloaded | `binance/futures/um/bookDepth/KNCUSDT/KNCUSDT-bookDepth-2026-12-11.zip` | KNCUSDT-bookDepth-2026-12-11.csv | 457,508 | 34,560 | `cf6bf1bcb1c9` |
| Control | KNC | 2026-12-11 | futures/um | klines/1m | KNCUSDT | downloaded | `binance/futures/um/klines/KNCUSDT/1m/KNCUSDT-1m-2026-12-11.zip` | KNCUSDT-1m-2026-12-11.csv | 29,736 | 1,440 | `3d387a4d3f68` |
| Control | KNC | 2026-12-11 | spot | aggTrades | KNCUSDT | downloaded | `binance/spot/aggTrades/KNCUSDT/KNCUSDT-aggTrades-2026-12-11.zip` | KNCUSDT-aggTrades-2026-12-11.csv | 17,351 | 1,086 | `69d7b8192ff4` |
| Control | KNC | 2026-12-11 | spot | klines/1m | KNCUSDT | downloaded | `binance/spot/klines/KNCUSDT/1m/KNCUSDT-1m-2026-12-11.zip` | KNCUSDT-1m-2026-12-11.csv | 14,940 | 1,440 | `8d118bd528bf` |
| Control | LAYER | 2026-12-11 | futures/um | aggTrades | LAYERUSDT | downloaded | `binance/futures/um/aggTrades/LAYERUSDT/LAYERUSDT-aggTrades-2026-12-11.zip` | LAYERUSDT-aggTrades-2026-12-11.csv | 170,496 | 10,856 | `81d400557f60` |
| Control | LAYER | 2026-12-11 | futures/um | bookDepth | LAYERUSDT | downloaded | `binance/futures/um/bookDepth/LAYERUSDT/LAYERUSDT-bookDepth-2026-12-11.zip` | LAYERUSDT-bookDepth-2026-12-11.csv | 543,474 | 34,560 | `1dc2d2a80814` |
| Control | LAYER | 2026-12-11 | futures/um | klines/1m | LAYERUSDT | downloaded | `binance/futures/um/klines/LAYERUSDT/1m/LAYERUSDT-1m-2026-12-11.zip` | LAYERUSDT-1m-2026-12-11.csv | 45,063 | 1,440 | `8263e4039d94` |
| Control | LAYER | 2026-12-11 | spot | aggTrades | LAYERUSDT | downloaded | `binance/spot/aggTrades/LAYERUSDT/LAYERUSDT-aggTrades-2026-12-11.zip` | LAYERUSDT-aggTrades-2026-12-11.csv | 21,259 | 1,191 | `f86c92754d53` |
| Control | LAYER | 2026-12-11 | spot | klines/1m | LAYERUSDT | downloaded | `binance/spot/klines/LAYERUSDT/1m/LAYERUSDT-1m-2026-12-11.zip` | LAYERUSDT-1m-2026-12-11.csv | 18,707 | 1,440 | `78ed5cedda9a` |
| Control | MOVE | 2026-12-11 | futures/um | aggTrades | MOVEUSDT | downloaded | `binance/futures/um/aggTrades/MOVEUSDT/MOVEUSDT-aggTrades-2026-12-11.zip` | MOVEUSDT-aggTrades-2026-12-11.csv | 500,033 | 32,377 | `deeed05c3a26` |
| Control | MOVE | 2026-12-11 | futures/um | bookDepth | MOVEUSDT | downloaded | `binance/futures/um/bookDepth/MOVEUSDT/MOVEUSDT-bookDepth-2026-12-11.zip` | MOVEUSDT-bookDepth-2026-12-11.csv | 537,750 | 34,560 | `d3452a182daa` |
| Control | MOVE | 2026-12-11 | futures/um | klines/1m | MOVEUSDT | downloaded | `binance/futures/um/klines/MOVEUSDT/1m/MOVEUSDT-1m-2026-12-11.zip` | MOVEUSDT-1m-2026-12-11.csv | 50,912 | 1,440 | `40b09fa52167` |
| Control | MOVE | 2026-12-11 | spot | aggTrades | MOVEUSDT | downloaded | `binance/spot/aggTrades/MOVEUSDT/MOVEUSDT-aggTrades-2026-12-11.zip` | MOVEUSDT-aggTrades-2026-12-11.csv | 169,861 | 10,082 | `a5709cc141e0` |
| Control | MOVE | 2026-12-11 | spot | klines/1m | MOVEUSDT | downloaded | `binance/spot/klines/MOVEUSDT/1m/MOVEUSDT-1m-2026-12-11.zip` | MOVEUSDT-1m-2026-12-11.csv | 32,376 | 1,440 | `5de22bb2600a` |
| Control | ONT | 2026-12-11 | futures/um | aggTrades | ONTUSDT | downloaded | `binance/futures/um/aggTrades/ONTUSDT/ONTUSDT-aggTrades-2026-12-11.zip` | ONTUSDT-aggTrades-2026-12-11.csv | 136,210 | 8,534 | `86404b578e7e` |
| Control | ONT | 2026-12-11 | futures/um | bookDepth | ONTUSDT | downloaded | `binance/futures/um/bookDepth/ONTUSDT/ONTUSDT-bookDepth-2026-12-11.zip` | ONTUSDT-bookDepth-2026-12-11.csv | 546,850 | 34,560 | `1d758e2265dd` |
| Control | ONT | 2026-12-11 | futures/um | klines/1m | ONTUSDT | downloaded | `binance/futures/um/klines/ONTUSDT/1m/ONTUSDT-1m-2026-12-11.zip` | ONTUSDT-1m-2026-12-11.csv | 43,096 | 1,440 | `8ddf75ff7f23` |
| Control | ONT | 2026-12-11 | spot | aggTrades | ONTUSDT | downloaded | `binance/spot/aggTrades/ONTUSDT/ONTUSDT-aggTrades-2026-12-11.zip` | ONTUSDT-aggTrades-2026-12-11.csv | 16,647 | 926 | `f71a4979fd97` |
| Control | ONT | 2026-12-11 | spot | klines/1m | ONTUSDT | downloaded | `binance/spot/klines/ONTUSDT/1m/ONTUSDT-1m-2026-12-11.zip` | ONTUSDT-1m-2026-12-11.csv | 18,048 | 1,440 | `7df89f184f73` |
| Control | PAXG | 2026-12-11 | futures/um | aggTrades | PAXGUSDT | downloaded | `binance/futures/um/aggTrades/PAXGUSDT/PAXGUSDT-aggTrades-2026-12-11.zip` | PAXGUSDT-aggTrades-2026-12-11.csv | 1,519,597 | 115,464 | `e80b42b3986d` |
| Control | PAXG | 2026-12-11 | futures/um | bookDepth | PAXGUSDT | downloaded | `binance/futures/um/bookDepth/PAXGUSDT/PAXGUSDT-bookDepth-2026-12-11.zip` | PAXGUSDT-bookDepth-2026-12-11.csv | 530,461 | 34,560 | `e68d8d5a17ab` |
| Control | PAXG | 2026-12-11 | futures/um | klines/1m | PAXGUSDT | downloaded | `binance/futures/um/klines/PAXGUSDT/1m/PAXGUSDT-1m-2026-12-11.zip` | PAXGUSDT-1m-2026-12-11.csv | 55,902 | 1,440 | `2ac772b0f1fc` |
| Control | PAXG | 2026-12-11 | spot | aggTrades | PAXGUSDT | downloaded | `binance/spot/aggTrades/PAXGUSDT/PAXGUSDT-aggTrades-2026-12-11.zip` | PAXGUSDT-aggTrades-2026-12-11.csv | 498,105 | 31,857 | `992fb9d3e442` |
| Control | PAXG | 2026-12-11 | spot | klines/1m | PAXGUSDT | downloaded | `binance/spot/klines/PAXGUSDT/1m/PAXGUSDT-1m-2026-12-11.zip` | PAXGUSDT-1m-2026-12-11.csv | 53,080 | 1,440 | `6df7219b3eab` |
| Control | PEOPLE | 2026-12-11 | futures/um | aggTrades | PEOPLEUSDT | downloaded | `binance/futures/um/aggTrades/PEOPLEUSDT/PEOPLEUSDT-aggTrades-2026-12-11.zip` | PEOPLEUSDT-aggTrades-2026-12-11.csv | 344,575 | 21,703 | `4f69d0169cc4` |
| Control | PEOPLE | 2026-12-11 | futures/um | bookDepth | PEOPLEUSDT | downloaded | `binance/futures/um/bookDepth/PEOPLEUSDT/PEOPLEUSDT-bookDepth-2026-12-11.zip` | PEOPLEUSDT-bookDepth-2026-12-11.csv | 546,509 | 34,560 | `216de86567c0` |
| Control | PEOPLE | 2026-12-11 | futures/um | klines/1m | PEOPLEUSDT | downloaded | `binance/futures/um/klines/PEOPLEUSDT/1m/PEOPLEUSDT-1m-2026-12-11.zip` | PEOPLEUSDT-1m-2026-12-11.csv | 50,270 | 1,440 | `e33f6bdce38e` |
| Control | PEOPLE | 2026-12-11 | spot | aggTrades | PEOPLEUSDT | downloaded | `binance/spot/aggTrades/PEOPLEUSDT/PEOPLEUSDT-aggTrades-2026-12-11.zip` | PEOPLEUSDT-aggTrades-2026-12-11.csv | 15,046 | 828 | `a6961be1cf17` |
| Control | PEOPLE | 2026-12-11 | spot | klines/1m | PEOPLEUSDT | downloaded | `binance/spot/klines/PEOPLEUSDT/1m/PEOPLEUSDT-1m-2026-12-11.zip` | PEOPLEUSDT-1m-2026-12-11.csv | 17,405 | 1,440 | `3bf45ca64173` |
| Control | POLYX | 2026-12-11 | futures/um | aggTrades | POLYXUSDT | downloaded | `binance/futures/um/aggTrades/POLYXUSDT/POLYXUSDT-aggTrades-2026-12-11.zip` | POLYXUSDT-aggTrades-2026-12-11.csv | 119,397 | 7,578 | `3799a1c140f5` |
| Control | POLYX | 2026-12-11 | futures/um | bookDepth | POLYXUSDT | downloaded | `binance/futures/um/bookDepth/POLYXUSDT/POLYXUSDT-bookDepth-2026-12-11.zip` | POLYXUSDT-bookDepth-2026-12-11.csv | 503,295 | 34,560 | `e2816e109e94` |
| Control | POLYX | 2026-12-11 | futures/um | klines/1m | POLYXUSDT | downloaded | `binance/futures/um/klines/POLYXUSDT/1m/POLYXUSDT-1m-2026-12-11.zip` | POLYXUSDT-1m-2026-12-11.csv | 39,924 | 1,440 | `37f0c3b62e60` |
| Control | POLYX | 2026-12-11 | spot | aggTrades | POLYXUSDT | downloaded | `binance/spot/aggTrades/POLYXUSDT/POLYXUSDT-aggTrades-2026-12-11.zip` | POLYXUSDT-aggTrades-2026-12-11.csv | 23,512 | 1,314 | `ef4eb4b353c0` |
| Control | POLYX | 2026-12-11 | spot | klines/1m | POLYXUSDT | downloaded | `binance/spot/klines/POLYXUSDT/1m/POLYXUSDT-1m-2026-12-11.zip` | POLYXUSDT-1m-2026-12-11.csv | 20,146 | 1,440 | `f2db50e5c8c1` |
| Control | PUNDIX | 2026-12-11 | futures/um | aggTrades | PUNDIXUSDT | downloaded | `binance/futures/um/aggTrades/PUNDIXUSDT/PUNDIXUSDT-aggTrades-2026-12-11.zip` | PUNDIXUSDT-aggTrades-2026-12-11.csv | 151,957 | 10,704 | `58471ff22b74` |
| Control | PUNDIX | 2026-12-11 | futures/um | bookDepth | PUNDIXUSDT | downloaded | `binance/futures/um/bookDepth/PUNDIXUSDT/PUNDIXUSDT-bookDepth-2026-12-11.zip` | PUNDIXUSDT-bookDepth-2026-12-11.csv | 483,938 | 34,560 | `a588844334ce` |
| Control | PUNDIX | 2026-12-11 | futures/um | klines/1m | PUNDIXUSDT | downloaded | `binance/futures/um/klines/PUNDIXUSDT/1m/PUNDIXUSDT-1m-2026-12-11.zip` | PUNDIXUSDT-1m-2026-12-11.csv | 40,414 | 1,440 | `fc25a63864e9` |
| Control | PUNDIX | 2026-12-11 | spot | aggTrades | PUNDIXUSDT | downloaded | `binance/spot/aggTrades/PUNDIXUSDT/PUNDIXUSDT-aggTrades-2026-12-11.zip` | PUNDIXUSDT-aggTrades-2026-12-11.csv | 13,953 | 789 | `66b37b0e8c4b` |
| Control | PUNDIX | 2026-12-11 | spot | klines/1m | PUNDIXUSDT | downloaded | `binance/spot/klines/PUNDIXUSDT/1m/PUNDIXUSDT-1m-2026-12-11.zip` | PUNDIXUSDT-1m-2026-12-11.csv | 15,446 | 1,440 | `d046be3ca29b` |
| Control | STEEM | 2026-12-11 | futures/um | aggTrades | STEEMUSDT | downloaded | `binance/futures/um/aggTrades/STEEMUSDT/STEEMUSDT-aggTrades-2026-12-11.zip` | STEEMUSDT-aggTrades-2026-12-11.csv | 129,847 | 8,648 | `85365ffc25c4` |
| Control | STEEM | 2026-12-11 | futures/um | bookDepth | STEEMUSDT | downloaded | `binance/futures/um/bookDepth/STEEMUSDT/STEEMUSDT-bookDepth-2026-12-11.zip` | STEEMUSDT-bookDepth-2026-12-11.csv | 485,053 | 34,560 | `fcd2afbb89b8` |
| Control | STEEM | 2026-12-11 | futures/um | klines/1m | STEEMUSDT | downloaded | `binance/futures/um/klines/STEEMUSDT/1m/STEEMUSDT-1m-2026-12-11.zip` | STEEMUSDT-1m-2026-12-11.csv | 39,623 | 1,440 | `87dcc856dc9a` |
| Control | STEEM | 2026-12-11 | spot | aggTrades | STEEMUSDT | downloaded | `binance/spot/aggTrades/STEEMUSDT/STEEMUSDT-aggTrades-2026-12-11.zip` | STEEMUSDT-aggTrades-2026-12-11.csv | 27,796 | 1,565 | `2be17bb863c5` |
| Control | STEEM | 2026-12-11 | spot | klines/1m | STEEMUSDT | downloaded | `binance/spot/klines/STEEMUSDT/1m/STEEMUSDT-1m-2026-12-11.zip` | STEEMUSDT-1m-2026-12-11.csv | 21,872 | 1,440 | `892ac5c17f89` |
| Control | SUN | 2026-12-11 | futures/um | aggTrades | SUNUSDT | downloaded | `binance/futures/um/aggTrades/SUNUSDT/SUNUSDT-aggTrades-2026-12-11.zip` | SUNUSDT-aggTrades-2026-12-11.csv | 96,764 | 6,156 | `517045def50e` |
| Control | SUN | 2026-12-11 | futures/um | bookDepth | SUNUSDT | downloaded | `binance/futures/um/bookDepth/SUNUSDT/SUNUSDT-bookDepth-2026-12-11.zip` | SUNUSDT-bookDepth-2026-12-11.csv | 518,231 | 34,560 | `f02453288b2d` |
| Control | SUN | 2026-12-11 | futures/um | klines/1m | SUNUSDT | downloaded | `binance/futures/um/klines/SUNUSDT/1m/SUNUSDT-1m-2026-12-11.zip` | SUNUSDT-1m-2026-12-11.csv | 36,860 | 1,440 | `fd5ca0831801` |
| Control | SUN | 2026-12-11 | spot | aggTrades | SUNUSDT | downloaded | `binance/spot/aggTrades/SUNUSDT/SUNUSDT-aggTrades-2026-12-11.zip` | SUNUSDT-aggTrades-2026-12-11.csv | 12,834 | 731 | `d834417fa013` |
| Control | SUN | 2026-12-11 | spot | klines/1m | SUNUSDT | downloaded | `binance/spot/klines/SUNUSDT/1m/SUNUSDT-1m-2026-12-11.zip` | SUNUSDT-1m-2026-12-11.csv | 15,417 | 1,440 | `c779f1e6eb54` |
| Control | TRB | 2026-12-11 | futures/um | aggTrades | TRBUSDT | downloaded | `binance/futures/um/aggTrades/TRBUSDT/TRBUSDT-aggTrades-2026-12-11.zip` | TRBUSDT-aggTrades-2026-12-11.csv | 467,008 | 34,219 | `4fdce8ff696c` |
| Control | TRB | 2026-12-11 | futures/um | bookDepth | TRBUSDT | downloaded | `binance/futures/um/bookDepth/TRBUSDT/TRBUSDT-bookDepth-2026-12-11.zip` | TRBUSDT-bookDepth-2026-12-11.csv | 462,573 | 34,560 | `23c93e00ecb8` |
| Control | TRB | 2026-12-11 | futures/um | klines/1m | TRBUSDT | downloaded | `binance/futures/um/klines/TRBUSDT/1m/TRBUSDT-1m-2026-12-11.zip` | TRBUSDT-1m-2026-12-11.csv | 43,532 | 1,440 | `a39223b2af0a` |
| Control | TRB | 2026-12-11 | spot | aggTrades | TRBUSDT | downloaded | `binance/spot/aggTrades/TRBUSDT/TRBUSDT-aggTrades-2026-12-11.zip` | TRBUSDT-aggTrades-2026-12-11.csv | 49,101 | 2,781 | `1a12d9c79b11` |
| Control | TRB | 2026-12-11 | spot | klines/1m | TRBUSDT | downloaded | `binance/spot/klines/TRBUSDT/1m/TRBUSDT-1m-2026-12-11.zip` | TRBUSDT-1m-2026-12-11.csv | 25,317 | 1,440 | `212b36f9a328` |
| Control | TRX | 2026-12-11 | futures/um | aggTrades | TRXUSDT | downloaded | `binance/futures/um/aggTrades/TRXUSDT/TRXUSDT-aggTrades-2026-12-11.zip` | TRXUSDT-aggTrades-2026-12-11.csv | 984,603 | 68,539 | `1b9e46898db8` |
| Control | TRX | 2026-12-11 | futures/um | bookDepth | TRXUSDT | downloaded | `binance/futures/um/bookDepth/TRXUSDT/TRXUSDT-bookDepth-2026-12-11.zip` | TRXUSDT-bookDepth-2026-12-11.csv | 546,267 | 34,560 | `f2d767d523d8` |
| Control | TRX | 2026-12-11 | futures/um | klines/1m | TRXUSDT | downloaded | `binance/futures/um/klines/TRXUSDT/1m/TRXUSDT-1m-2026-12-11.zip` | TRXUSDT-1m-2026-12-11.csv | 49,495 | 1,440 | `244f10a3449d` |
| Control | TRX | 2026-12-11 | spot | aggTrades | TRXUSDT | downloaded | `binance/spot/aggTrades/TRXUSDT/TRXUSDT-aggTrades-2026-12-11.zip` | TRXUSDT-aggTrades-2026-12-11.csv | 942,133 | 55,728 | `9e70958896e4` |
| Control | TRX | 2026-12-11 | spot | klines/1m | TRXUSDT | downloaded | `binance/spot/klines/TRXUSDT/1m/TRXUSDT-1m-2026-12-11.zip` | TRXUSDT-1m-2026-12-11.csv | 50,330 | 1,440 | `1673c77ca4d7` |
| Control | TURTLE | 2026-12-11 | futures/um | aggTrades | TURTLEUSDT | downloaded | `binance/futures/um/aggTrades/TURTLEUSDT/TURTLEUSDT-aggTrades-2026-12-11.zip` | TURTLEUSDT-aggTrades-2026-12-11.csv | 152,076 | 9,808 | `bd93a7de49f3` |
| Control | TURTLE | 2026-12-11 | futures/um | bookDepth | TURTLEUSDT | downloaded | `binance/futures/um/bookDepth/TURTLEUSDT/TURTLEUSDT-bookDepth-2026-12-11.zip` | TURTLEUSDT-bookDepth-2026-12-11.csv | 483,258 | 34,560 | `3633dc2461d8` |
| Control | TURTLE | 2026-12-11 | futures/um | klines/1m | TURTLEUSDT | downloaded | `binance/futures/um/klines/TURTLEUSDT/1m/TURTLEUSDT-1m-2026-12-11.zip` | TURTLEUSDT-1m-2026-12-11.csv | 41,747 | 1,440 | `dbe7a089ec10` |
| Control | TURTLE | 2026-12-11 | spot | aggTrades | TURTLEUSDT | downloaded | `binance/spot/aggTrades/TURTLEUSDT/TURTLEUSDT-aggTrades-2026-12-11.zip` | TURTLEUSDT-aggTrades-2026-12-11.csv | 9,239 | 503 | `6ded27ba9bae` |
| Control | TURTLE | 2026-12-11 | spot | klines/1m | TURTLEUSDT | downloaded | `binance/spot/klines/TURTLEUSDT/1m/TURTLEUSDT-1m-2026-12-11.zip` | TURTLEUSDT-1m-2026-12-11.csv | 15,073 | 1,440 | `e276c3d866d0` |
| Control | XAUT | 2026-12-11 | futures/um | aggTrades | XAUTUSDT | downloaded | `binance/futures/um/aggTrades/XAUTUSDT/XAUTUSDT-aggTrades-2026-12-11.zip` | XAUTUSDT-aggTrades-2026-12-11.csv | 951,088 | 68,612 | `54c62629ddd7` |
| Control | XAUT | 2026-12-11 | futures/um | bookDepth | XAUTUSDT | downloaded | `binance/futures/um/bookDepth/XAUTUSDT/XAUTUSDT-bookDepth-2026-12-11.zip` | XAUTUSDT-bookDepth-2026-12-11.csv | 524,917 | 34,560 | `8015f20366ac` |
| Control | XAUT | 2026-12-11 | futures/um | klines/1m | XAUTUSDT | downloaded | `binance/futures/um/klines/XAUTUSDT/1m/XAUTUSDT-1m-2026-12-11.zip` | XAUTUSDT-1m-2026-12-11.csv | 52,542 | 1,440 | `b488c5d9e69d` |
| Control | XAUT | 2026-12-11 | spot | aggTrades | XAUTUSDT | downloaded | `binance/spot/aggTrades/XAUTUSDT/XAUTUSDT-aggTrades-2026-12-11.zip` | XAUTUSDT-aggTrades-2026-12-11.csv | 577,447 | 37,717 | `86b378e15ae8` |
| Control | XAUT | 2026-12-11 | spot | klines/1m | XAUTUSDT | downloaded | `binance/spot/klines/XAUTUSDT/1m/XAUTUSDT-1m-2026-12-11.zip` | XAUTUSDT-1m-2026-12-11.csv | 54,692 | 1,440 | `557b387ad169` |
| Control | XLM | 2026-12-11 | futures/um | aggTrades | XLMUSDT | downloaded | `binance/futures/um/aggTrades/XLMUSDT/XLMUSDT-aggTrades-2026-12-11.zip` | XLMUSDT-aggTrades-2026-12-11.csv | 2,574,475 | 171,765 | `e5f8d210e0ca` |
| Control | XLM | 2026-12-11 | futures/um | bookDepth | XLMUSDT | downloaded | `binance/futures/um/bookDepth/XLMUSDT/XLMUSDT-bookDepth-2026-12-11.zip` | XLMUSDT-bookDepth-2026-12-11.csv | 553,920 | 34,560 | `b22f20529411` |
| Control | XLM | 2026-12-11 | futures/um | klines/1m | XLMUSDT | downloaded | `binance/futures/um/klines/XLMUSDT/1m/XLMUSDT-1m-2026-12-11.zip` | XLMUSDT-1m-2026-12-11.csv | 54,395 | 1,440 | `1dcf3928aae3` |
| Control | XLM | 2026-12-11 | spot | aggTrades | XLMUSDT | downloaded | `binance/spot/aggTrades/XLMUSDT/XLMUSDT-aggTrades-2026-12-11.zip` | XLMUSDT-aggTrades-2026-12-11.csv | 563,171 | 34,200 | `99df08d00e0b` |
| Control | XLM | 2026-12-11 | spot | klines/1m | XLMUSDT | downloaded | `binance/spot/klines/XLMUSDT/1m/XLMUSDT-1m-2026-12-11.zip` | XLMUSDT-1m-2026-12-11.csv | 46,962 | 1,440 | `945138429590` |
| Control | ZBT | 2026-12-11 | futures/um | aggTrades | ZBTUSDT | downloaded | `binance/futures/um/aggTrades/ZBTUSDT/ZBTUSDT-aggTrades-2026-12-11.zip` | ZBTUSDT-aggTrades-2026-12-11.csv | 348,318 | 23,654 | `eb49d72d2425` |
| Control | ZBT | 2026-12-11 | futures/um | bookDepth | ZBTUSDT | downloaded | `binance/futures/um/bookDepth/ZBTUSDT/ZBTUSDT-bookDepth-2026-12-11.zip` | ZBTUSDT-bookDepth-2026-12-11.csv | 516,076 | 34,560 | `d419a15c280d` |
| Control | ZBT | 2026-12-11 | futures/um | klines/1m | ZBTUSDT | downloaded | `binance/futures/um/klines/ZBTUSDT/1m/ZBTUSDT-1m-2026-12-11.zip` | ZBTUSDT-1m-2026-12-11.csv | 45,534 | 1,440 | `f386a67a7c52` |
| Control | ZBT | 2026-12-11 | spot | aggTrades | ZBTUSDT | downloaded | `binance/spot/aggTrades/ZBTUSDT/ZBTUSDT-aggTrades-2026-12-11.zip` | ZBTUSDT-aggTrades-2026-12-11.csv | 78,489 | 4,985 | `73645cc3aa7f` |
| Control | ZBT | 2026-12-11 | spot | klines/1m | ZBTUSDT | downloaded | `binance/spot/klines/ZBTUSDT/1m/ZBTUSDT-1m-2026-12-11.zip` | ZBTUSDT-1m-2026-12-11.csv | 21,833 | 1,440 | `37c4ebd9760b` |
| Target | ARK | 2026-12-12 | futures/um | aggTrades | ARKUSDT | downloaded | `binance/futures/um/aggTrades/ARKUSDT/ARKUSDT-aggTrades-2026-12-12.zip` | ARKUSDT-aggTrades-2026-12-12.csv | 108,738 | 7,291 | `6685e9460502` |
| Target | ARK | 2026-12-12 | futures/um | bookDepth | ARKUSDT | downloaded | `binance/futures/um/bookDepth/ARKUSDT/ARKUSDT-bookDepth-2026-12-12.zip` | ARKUSDT-bookDepth-2026-12-12.csv | 453,499 | 34,560 | `0faf7039986f` |
| Target | ARK | 2026-12-12 | futures/um | klines/1m | ARKUSDT | downloaded | `binance/futures/um/klines/ARKUSDT/1m/ARKUSDT-1m-2026-12-12.zip` | ARKUSDT-1m-2026-12-12.csv | 34,719 | 1,440 | `f2c02a1dc02e` |
| Target | ARK | 2026-12-12 | spot | aggTrades | ARKBTC | HTTP 404 (NoSuchKey) | `binance/spot/aggTrades/ARKBTC/ARKBTC-aggTrades-2026-12-12.zip` | — | — | — | — |
| Target | ARK | 2026-12-12 | spot | aggTrades | ARKBUSD | HTTP 404 (NoSuchKey) | `binance/spot/aggTrades/ARKBUSD/ARKBUSD-aggTrades-2026-12-12.zip` | — | — | — | — |
| Target | ARK | 2026-12-12 | spot | aggTrades | ARKETH | HTTP 404 (NoSuchKey) | `binance/spot/aggTrades/ARKETH/ARKETH-aggTrades-2026-12-12.zip` | — | — | — | — |
| Target | ARK | 2026-12-12 | spot | aggTrades | ARKTRY | downloaded | `binance/spot/aggTrades/ARKTRY/ARKTRY-aggTrades-2026-12-12.zip` | ARKTRY-aggTrades-2026-12-12.csv | 2,045 | 110 | `ed7fdb14bc46` |
| Target | ARK | 2026-12-12 | spot | aggTrades | ARKUSDT | downloaded | `binance/spot/aggTrades/ARKUSDT/ARKUSDT-aggTrades-2026-12-12.zip` | ARKUSDT-aggTrades-2026-12-12.csv | 20,108 | 1,271 | `d95d950cef3e` |
| Target | ARK | 2026-12-12 | spot | klines/1m | ARKBTC | HTTP 404 (NoSuchKey) | `binance/spot/klines/ARKBTC/1m/ARKBTC-1m-2026-12-12.zip` | — | — | — | — |
| Target | ARK | 2026-12-12 | spot | klines/1m | ARKBUSD | HTTP 404 (NoSuchKey) | `binance/spot/klines/ARKBUSD/1m/ARKBUSD-1m-2026-12-12.zip` | — | — | — | — |
| Target | ARK | 2026-12-12 | spot | klines/1m | ARKETH | HTTP 404 (NoSuchKey) | `binance/spot/klines/ARKETH/1m/ARKETH-1m-2026-12-12.zip` | — | — | — | — |
| Target | ARK | 2026-12-12 | spot | klines/1m | ARKTRY | downloaded | `binance/spot/klines/ARKTRY/1m/ARKTRY-1m-2026-12-12.zip` | ARKTRY-1m-2026-12-12.csv | 10,675 | 1,440 | `ae70f59bb0ee` |
| Target | ARK | 2026-12-12 | spot | klines/1m | ARKUSDT | downloaded | `binance/spot/klines/ARKUSDT/1m/ARKUSDT-1m-2026-12-12.zip` | ARKUSDT-1m-2026-12-12.csv | 15,573 | 1,440 | `c8a06b994a4e` |
| Target | B2 | 2026-12-12 | futures/um | aggTrades | B2USDT | downloaded | `binance/futures/um/aggTrades/B2USDT/B2USDT-aggTrades-2026-12-12.zip` | B2USDT-aggTrades-2026-12-12.csv | 229,200 | 16,618 | `63006cb6c3db` |
| Target | B2 | 2026-12-12 | futures/um | bookDepth | B2USDT | downloaded | `binance/futures/um/bookDepth/B2USDT/B2USDT-bookDepth-2026-12-12.zip` | B2USDT-bookDepth-2026-12-12.csv | 447,078 | 34,560 | `f50876ea2382` |
| Target | B2 | 2026-12-12 | futures/um | klines/1m | B2USDT | downloaded | `binance/futures/um/klines/B2USDT/1m/B2USDT-1m-2026-12-12.zip` | B2USDT-1m-2026-12-12.csv | 38,380 | 1,440 | `3cfbf67c6395` |
| Target | BASED | 2026-12-12 | futures/um | aggTrades | BASEDUSDT | downloaded | `binance/futures/um/aggTrades/BASEDUSDT/BASEDUSDT-aggTrades-2026-12-12.zip` | BASEDUSDT-aggTrades-2026-12-12.csv | 194,513 | 13,171 | `37fce7bb5863` |
| Target | BASED | 2026-12-12 | futures/um | bookDepth | BASEDUSDT | downloaded | `binance/futures/um/bookDepth/BASEDUSDT/BASEDUSDT-bookDepth-2026-12-12.zip` | BASEDUSDT-bookDepth-2026-12-12.csv | 499,790 | 34,560 | `a18cb5dd62a4` |
| Target | BASED | 2026-12-12 | futures/um | klines/1m | BASEDUSDT | downloaded | `binance/futures/um/klines/BASEDUSDT/1m/BASEDUSDT-1m-2026-12-12.zip` | BASEDUSDT-1m-2026-12-12.csv | 42,401 | 1,440 | `30f5dff3b2ed` |
| Target | CLO | 2026-12-12 | futures/um | aggTrades | CLOUSDT | downloaded | `binance/futures/um/aggTrades/CLOUSDT/CLOUSDT-aggTrades-2026-12-12.zip` | CLOUSDT-aggTrades-2026-12-12.csv | 1,531,513 | 108,016 | `cdd9fae87613` |
| Target | CLO | 2026-12-12 | futures/um | bookDepth | CLOUSDT | downloaded | `binance/futures/um/bookDepth/CLOUSDT/CLOUSDT-bookDepth-2026-12-12.zip` | CLOUSDT-bookDepth-2026-12-12.csv | 498,046 | 34,560 | `703e804efb1b` |
| Target | CLO | 2026-12-12 | futures/um | klines/1m | CLOUSDT | downloaded | `binance/futures/um/klines/CLOUSDT/1m/CLOUSDT-1m-2026-12-12.zip` | CLOUSDT-1m-2026-12-12.csv | 50,848 | 1,440 | `34110ae4205a` |
| Target | EDEN (OPENEDEN) | 2026-12-12 | futures/um | aggTrades | EDENUSDT | downloaded | `binance/futures/um/aggTrades/EDENUSDT/EDENUSDT-aggTrades-2026-12-12.zip` | EDENUSDT-aggTrades-2026-12-12.csv | 31,144,196 | 2,382,523 | `97567c1bff66` |
| Target | EDEN (OPENEDEN) | 2026-12-12 | futures/um | bookDepth | EDENUSDT | downloaded | `binance/futures/um/bookDepth/EDENUSDT/EDENUSDT-bookDepth-2026-12-12.zip` | EDENUSDT-bookDepth-2026-12-12.csv | 524,628 | 34,560 | `9723f4ee47fe` |
| Target | EDEN (OPENEDEN) | 2026-12-12 | futures/um | klines/1m | EDENUSDT | downloaded | `binance/futures/um/klines/EDENUSDT/1m/EDENUSDT-1m-2026-12-12.zip` | EDENUSDT-1m-2026-12-12.csv | 61,093 | 1,440 | `bbf647c2363d` |
| Target | EDEN (OPENEDEN) | 2026-12-12 | spot | aggTrades | EDENBNB | HTTP 404 (NoSuchKey) | `binance/spot/aggTrades/EDENBNB/EDENBNB-aggTrades-2026-12-12.zip` | — | — | — | — |
| Target | EDEN (OPENEDEN) | 2026-12-12 | spot | aggTrades | EDENFDUSD | HTTP 404 (NoSuchKey) | `binance/spot/aggTrades/EDENFDUSD/EDENFDUSD-aggTrades-2026-12-12.zip` | — | — | — | — |
| Target | EDEN (OPENEDEN) | 2026-12-12 | spot | aggTrades | EDENTRY | downloaded | `binance/spot/aggTrades/EDENTRY/EDENTRY-aggTrades-2026-12-12.zip` | EDENTRY-aggTrades-2026-12-12.csv | 1,414,578 | 84,296 | `8f4f1ae33098` |
| Target | EDEN (OPENEDEN) | 2026-12-12 | spot | aggTrades | EDENUSDC | downloaded | `binance/spot/aggTrades/EDENUSDC/EDENUSDC-aggTrades-2026-12-12.zip` | EDENUSDC-aggTrades-2026-12-12.csv | 404,912 | 24,117 | `fbea96269d27` |
| Target | EDEN (OPENEDEN) | 2026-12-12 | spot | aggTrades | EDENUSDT | downloaded | `binance/spot/aggTrades/EDENUSDT/EDENUSDT-aggTrades-2026-12-12.zip` | EDENUSDT-aggTrades-2026-12-12.csv | 5,673,604 | 356,624 | `d7cb15a1c44b` |
| Target | EDEN (OPENEDEN) | 2026-12-12 | spot | klines/1m | EDENBNB | HTTP 404 (NoSuchKey) | `binance/spot/klines/EDENBNB/1m/EDENBNB-1m-2026-12-12.zip` | — | — | — | — |
| Target | EDEN (OPENEDEN) | 2026-12-12 | spot | klines/1m | EDENFDUSD | HTTP 404 (NoSuchKey) | `binance/spot/klines/EDENFDUSD/1m/EDENFDUSD-1m-2026-12-12.zip` | — | — | — | — |
| Target | EDEN (OPENEDEN) | 2026-12-12 | spot | klines/1m | EDENTRY | downloaded | `binance/spot/klines/EDENTRY/1m/EDENTRY-1m-2026-12-12.zip` | EDENTRY-1m-2026-12-12.csv | 56,719 | 1,440 | `60779479a68c` |
| Target | EDEN (OPENEDEN) | 2026-12-12 | spot | klines/1m | EDENUSDC | downloaded | `binance/spot/klines/EDENUSDC/1m/EDENUSDC-1m-2026-12-12.zip` | EDENUSDC-1m-2026-12-12.csv | 42,749 | 1,440 | `5fc5b8f75dcd` |
| Target | EDEN (OPENEDEN) | 2026-12-12 | spot | klines/1m | EDENUSDT | downloaded | `binance/spot/klines/EDENUSDT/1m/EDENUSDT-1m-2026-12-12.zip` | EDENUSDT-1m-2026-12-12.csv | 61,326 | 1,440 | `f94d3c3a5470` |
| Target | FRAX | 2026-12-12 | futures/um | aggTrades | FRAXUSDT | downloaded | `binance/futures/um/aggTrades/FRAXUSDT/FRAXUSDT-aggTrades-2026-12-12.zip` | FRAXUSDT-aggTrades-2026-12-12.csv | 73,778 | 5,127 | `a85f9ad38f06` |
| Target | FRAX | 2026-12-12 | futures/um | bookDepth | FRAXUSDT | downloaded | `binance/futures/um/bookDepth/FRAXUSDT/FRAXUSDT-bookDepth-2026-12-12.zip` | FRAXUSDT-bookDepth-2026-12-12.csv | 436,889 | 34,560 | `842dcb8fd44d` |
| Target | FRAX | 2026-12-12 | futures/um | klines/1m | FRAXUSDT | downloaded | `binance/futures/um/klines/FRAXUSDT/1m/FRAXUSDT-1m-2026-12-12.zip` | FRAXUSDT-1m-2026-12-12.csv | 31,216 | 1,440 | `9caa7d4cfd56` |
| Target | FRAX | 2026-12-12 | spot | aggTrades | FRAXUSDT | downloaded | `binance/spot/aggTrades/FRAXUSDT/FRAXUSDT-aggTrades-2026-12-12.zip` | FRAXUSDT-aggTrades-2026-12-12.csv | 11,051 | 725 | `ab7f6b2ead32` |
| Target | FRAX | 2026-12-12 | spot | klines/1m | FRAXUSDT | downloaded | `binance/spot/klines/FRAXUSDT/1m/FRAXUSDT-1m-2026-12-12.zip` | FRAXUSDT-1m-2026-12-12.csv | 13,709 | 1,440 | `89feb95b5056` |
| Target | NOT | 2026-12-12 | futures/um | aggTrades | NOTUSDT | downloaded | `binance/futures/um/aggTrades/NOTUSDT/NOTUSDT-aggTrades-2026-12-12.zip` | NOTUSDT-aggTrades-2026-12-12.csv | 143,391 | 8,758 | `90a953d2e11b` |
| Target | NOT | 2026-12-12 | futures/um | bookDepth | NOTUSDT | downloaded | `binance/futures/um/bookDepth/NOTUSDT/NOTUSDT-bookDepth-2026-12-12.zip` | NOTUSDT-bookDepth-2026-12-12.csv | 583,963 | 34,560 | `65ecc346f302` |
| Target | NOT | 2026-12-12 | futures/um | klines/1m | NOTUSDT | downloaded | `binance/futures/um/klines/NOTUSDT/1m/NOTUSDT-1m-2026-12-12.zip` | NOTUSDT-1m-2026-12-12.csv | 43,740 | 1,440 | `7988c45a8104` |
| Target | NOT | 2026-12-12 | spot | aggTrades | NOTBNB | HTTP 404 (NoSuchKey) | `binance/spot/aggTrades/NOTBNB/NOTBNB-aggTrades-2026-12-12.zip` | — | — | — | — |
| Target | NOT | 2026-12-12 | spot | aggTrades | NOTBRL | HTTP 404 (NoSuchKey) | `binance/spot/aggTrades/NOTBRL/NOTBRL-aggTrades-2026-12-12.zip` | — | — | — | — |
| Target | NOT | 2026-12-12 | spot | aggTrades | NOTEUR | HTTP 404 (NoSuchKey) | `binance/spot/aggTrades/NOTEUR/NOTEUR-aggTrades-2026-12-12.zip` | — | — | — | — |
| Target | NOT | 2026-12-12 | spot | aggTrades | NOTFDUSD | HTTP 404 (NoSuchKey) | `binance/spot/aggTrades/NOTFDUSD/NOTFDUSD-aggTrades-2026-12-12.zip` | — | — | — | — |
| Target | NOT | 2026-12-12 | spot | aggTrades | NOTTRY | downloaded | `binance/spot/aggTrades/NOTTRY/NOTTRY-aggTrades-2026-12-12.zip` | NOTTRY-aggTrades-2026-12-12.csv | 1,669 | 80 | `348743ed9d43` |
| Target | NOT | 2026-12-12 | spot | aggTrades | NOTUSDC | downloaded | `binance/spot/aggTrades/NOTUSDC/NOTUSDC-aggTrades-2026-12-12.zip` | NOTUSDC-aggTrades-2026-12-12.csv | 2,025 | 99 | `12a6ff724653` |
| Target | NOT | 2026-12-12 | spot | aggTrades | NOTUSDT | downloaded | `binance/spot/aggTrades/NOTUSDT/NOTUSDT-aggTrades-2026-12-12.zip` | NOTUSDT-aggTrades-2026-12-12.csv | 40,217 | 2,393 | `60c98a0f4410` |
| Target | NOT | 2026-12-12 | spot | klines/1m | NOTBNB | HTTP 404 (NoSuchKey) | `binance/spot/klines/NOTBNB/1m/NOTBNB-1m-2026-12-12.zip` | — | — | — | — |
| Target | NOT | 2026-12-12 | spot | klines/1m | NOTBRL | HTTP 404 (NoSuchKey) | `binance/spot/klines/NOTBRL/1m/NOTBRL-1m-2026-12-12.zip` | — | — | — | — |
| Target | NOT | 2026-12-12 | spot | klines/1m | NOTEUR | HTTP 404 (NoSuchKey) | `binance/spot/klines/NOTEUR/1m/NOTEUR-1m-2026-12-12.zip` | — | — | — | — |
| Target | NOT | 2026-12-12 | spot | klines/1m | NOTFDUSD | HTTP 404 (NoSuchKey) | `binance/spot/klines/NOTFDUSD/1m/NOTFDUSD-1m-2026-12-12.zip` | — | — | — | — |
| Target | NOT | 2026-12-12 | spot | klines/1m | NOTTRY | downloaded | `binance/spot/klines/NOTTRY/1m/NOTTRY-1m-2026-12-12.zip` | NOTTRY-1m-2026-12-12.csv | 10,398 | 1,440 | `d0dd2197a968` |
| Target | NOT | 2026-12-12 | spot | klines/1m | NOTUSDC | downloaded | `binance/spot/klines/NOTUSDC/1m/NOTUSDC-1m-2026-12-12.zip` | NOTUSDC-1m-2026-12-12.csv | 10,952 | 1,440 | `4741ea69484c` |
| Target | NOT | 2026-12-12 | spot | klines/1m | NOTUSDT | downloaded | `binance/spot/klines/NOTUSDT/1m/NOTUSDT-1m-2026-12-12.zip` | NOTUSDT-1m-2026-12-12.csv | 20,349 | 1,440 | `a67ab5f5225b` |
| Target | POWER | 2026-12-12 | futures/um | aggTrades | POWERUSDT | downloaded | `binance/futures/um/aggTrades/POWERUSDT/POWERUSDT-aggTrades-2026-12-12.zip` | POWERUSDT-aggTrades-2026-12-12.csv | 16,169,601 | 1,239,237 | `b50f1403ac20` |
| Target | POWER | 2026-12-12 | futures/um | bookDepth | POWERUSDT | downloaded | `binance/futures/um/bookDepth/POWERUSDT/POWERUSDT-bookDepth-2026-12-12.zip` | POWERUSDT-bookDepth-2026-12-12.csv | 509,831 | 34,560 | `c31f860a305f` |
| Target | POWER | 2026-12-12 | futures/um | klines/1m | POWERUSDT | downloaded | `binance/futures/um/klines/POWERUSDT/1m/POWERUSDT-1m-2026-12-12.zip` | POWERUSDT-1m-2026-12-12.csv | 59,384 | 1,440 | `b56ae77e68bf` |
| Target | SENT | 2026-12-12 | futures/um | aggTrades | SENTUSDT | downloaded | `binance/futures/um/aggTrades/SENTUSDT/SENTUSDT-aggTrades-2026-12-12.zip` | SENTUSDT-aggTrades-2026-12-12.csv | 521,297 | 34,550 | `6160d20b2528` |
| Target | SENT | 2026-12-12 | futures/um | bookDepth | SENTUSDT | downloaded | `binance/futures/um/bookDepth/SENTUSDT/SENTUSDT-bookDepth-2026-12-12.zip` | SENTUSDT-bookDepth-2026-12-12.csv | 522,812 | 34,560 | `80177847a08c` |
| Target | SENT | 2026-12-12 | futures/um | klines/1m | SENTUSDT | downloaded | `binance/futures/um/klines/SENTUSDT/1m/SENTUSDT-1m-2026-12-12.zip` | SENTUSDT-1m-2026-12-12.csv | 49,920 | 1,440 | `8f0bf50dc949` |
| Target | SENT | 2026-12-12 | spot | aggTrades | SENTTRY | downloaded | `binance/spot/aggTrades/SENTTRY/SENTTRY-aggTrades-2026-12-12.zip` | SENTTRY-aggTrades-2026-12-12.csv | 92,396 | 5,950 | `4ddd93582447` |
| Target | SENT | 2026-12-12 | spot | aggTrades | SENTUSDC | downloaded | `binance/spot/aggTrades/SENTUSDC/SENTUSDC-aggTrades-2026-12-12.zip` | SENTUSDC-aggTrades-2026-12-12.csv | 14,130 | 840 | `cd03d7844f2f` |
| Target | SENT | 2026-12-12 | spot | aggTrades | SENTUSDT | downloaded | `binance/spot/aggTrades/SENTUSDT/SENTUSDT-aggTrades-2026-12-12.zip` | SENTUSDT-aggTrades-2026-12-12.csv | 353,479 | 21,700 | `5cbc6422bc7d` |
| Target | SENT | 2026-12-12 | spot | klines/1m | SENTTRY | downloaded | `binance/spot/klines/SENTTRY/1m/SENTTRY-1m-2026-12-12.zip` | SENTTRY-1m-2026-12-12.csv | 30,733 | 1,440 | `4fc98b1637f5` |
| Target | SENT | 2026-12-12 | spot | klines/1m | SENTUSDC | downloaded | `binance/spot/klines/SENTUSDC/1m/SENTUSDC-1m-2026-12-12.zip` | SENTUSDC-1m-2026-12-12.csv | 16,845 | 1,440 | `0f161adc2ecb` |
| Target | SENT | 2026-12-12 | spot | klines/1m | SENTUSDT | downloaded | `binance/spot/klines/SENTUSDT/1m/SENTUSDT-1m-2026-12-12.zip` | SENTUSDT-1m-2026-12-12.csv | 45,347 | 1,440 | `3da2eccbc6e6` |
| Control | 1000SHIB | 2026-12-12 | futures/um | aggTrades | 1000SHIBUSDT | downloaded | `binance/futures/um/aggTrades/1000SHIBUSDT/1000SHIBUSDT-aggTrades-2026-12-12.zip` | 1000SHIBUSDT-aggTrades-2026-12-12.csv | 472,640 | 30,392 | `c218561cfdcb` |
| Control | 1000SHIB | 2026-12-12 | futures/um | bookDepth | 1000SHIBUSDT | downloaded | `binance/futures/um/bookDepth/1000SHIBUSDT/1000SHIBUSDT-bookDepth-2026-12-12.zip` | 1000SHIBUSDT-bookDepth-2026-12-12.csv | 592,423 | 34,560 | `30d23d276bf4` |
| Control | 1000SHIB | 2026-12-12 | futures/um | klines/1m | 1000SHIBUSDT | downloaded | `binance/futures/um/klines/1000SHIBUSDT/1m/1000SHIBUSDT-1m-2026-12-12.zip` | 1000SHIBUSDT-1m-2026-12-12.csv | 49,172 | 1,440 | `8d4eb2bb2215` |
| Control | 1000SHIB | 2026-12-12 | spot | aggTrades | 1000SHIBUSDT | HTTP 404 (NoSuchKey) | `binance/spot/aggTrades/1000SHIBUSDT/1000SHIBUSDT-aggTrades-2026-12-12.zip` | — | — | — | — |
| Control | 1000SHIB | 2026-12-12 | spot | klines/1m | 1000SHIBUSDT | HTTP 404 (NoSuchKey) | `binance/spot/klines/1000SHIBUSDT/1m/1000SHIBUSDT-1m-2026-12-12.zip` | — | — | — | — |
| Control | A | 2026-12-12 | futures/um | aggTrades | AUSDT | downloaded | `binance/futures/um/aggTrades/AUSDT/AUSDT-aggTrades-2026-12-12.zip` | AUSDT-aggTrades-2026-12-12.csv | 171,925 | 11,621 | `f445c57b4458` |
| Control | A | 2026-12-12 | futures/um | bookDepth | AUSDT | downloaded | `binance/futures/um/bookDepth/AUSDT/AUSDT-bookDepth-2026-12-12.zip` | AUSDT-bookDepth-2026-12-12.csv | 509,385 | 34,560 | `8a4a10ec5f48` |
| Control | A | 2026-12-12 | futures/um | klines/1m | AUSDT | downloaded | `binance/futures/um/klines/AUSDT/1m/AUSDT-1m-2026-12-12.zip` | AUSDT-1m-2026-12-12.csv | 41,304 | 1,440 | `a0cd11e06414` |
| Control | A | 2026-12-12 | spot | aggTrades | AUSDT | downloaded | `binance/spot/aggTrades/AUSDT/AUSDT-aggTrades-2026-12-12.zip` | AUSDT-aggTrades-2026-12-12.csv | 31,462 | 2,217 | `a264262a2f72` |
| Control | A | 2026-12-12 | spot | klines/1m | AUSDT | downloaded | `binance/spot/klines/AUSDT/1m/AUSDT-1m-2026-12-12.zip` | AUSDT-1m-2026-12-12.csv | 16,483 | 1,440 | `b7443492a6a4` |
| Control | ASTER | 2026-12-12 | futures/um | aggTrades | ASTERUSDT | downloaded | `binance/futures/um/aggTrades/ASTERUSDT/ASTERUSDT-aggTrades-2026-12-12.zip` | ASTERUSDT-aggTrades-2026-12-12.csv | 618,262 | 43,559 | `95028d1228e2` |
| Control | ASTER | 2026-12-12 | futures/um | bookDepth | ASTERUSDT | downloaded | `binance/futures/um/bookDepth/ASTERUSDT/ASTERUSDT-bookDepth-2026-12-12.zip` | ASTERUSDT-bookDepth-2026-12-12.csv | 501,330 | 34,560 | `52b3df19c253` |
| Control | ASTER | 2026-12-12 | futures/um | klines/1m | ASTERUSDT | downloaded | `binance/futures/um/klines/ASTERUSDT/1m/ASTERUSDT-1m-2026-12-12.zip` | ASTERUSDT-1m-2026-12-12.csv | 46,570 | 1,440 | `383f63873627` |
| Control | ASTER | 2026-12-12 | spot | aggTrades | ASTERUSDT | downloaded | `binance/spot/aggTrades/ASTERUSDT/ASTERUSDT-aggTrades-2026-12-12.zip` | ASTERUSDT-aggTrades-2026-12-12.csv | 280,535 | 16,993 | `d7485db37b95` |
| Control | ASTER | 2026-12-12 | spot | klines/1m | ASTERUSDT | downloaded | `binance/spot/klines/ASTERUSDT/1m/ASTERUSDT-1m-2026-12-12.zip` | ASTERUSDT-1m-2026-12-12.csv | 47,066 | 1,440 | `6ee391734013` |
| Control | AVNT | 2026-12-12 | futures/um | aggTrades | AVNTUSDT | downloaded | `binance/futures/um/aggTrades/AVNTUSDT/AVNTUSDT-aggTrades-2026-12-12.zip` | AVNTUSDT-aggTrades-2026-12-12.csv | 240,831 | 17,048 | `f88d237adb55` |
| Control | AVNT | 2026-12-12 | futures/um | bookDepth | AVNTUSDT | downloaded | `binance/futures/um/bookDepth/AVNTUSDT/AVNTUSDT-bookDepth-2026-12-12.zip` | AVNTUSDT-bookDepth-2026-12-12.csv | 498,329 | 34,560 | `046ab2b270b3` |
| Control | AVNT | 2026-12-12 | futures/um | klines/1m | AVNTUSDT | downloaded | `binance/futures/um/klines/AVNTUSDT/1m/AVNTUSDT-1m-2026-12-12.zip` | AVNTUSDT-1m-2026-12-12.csv | 42,648 | 1,440 | `dbb8423d3684` |
| Control | AVNT | 2026-12-12 | spot | aggTrades | AVNTUSDT | downloaded | `binance/spot/aggTrades/AVNTUSDT/AVNTUSDT-aggTrades-2026-12-12.zip` | AVNTUSDT-aggTrades-2026-12-12.csv | 14,448 | 845 | `9bfdbd1c6360` |
| Control | AVNT | 2026-12-12 | spot | klines/1m | AVNTUSDT | downloaded | `binance/spot/klines/AVNTUSDT/1m/AVNTUSDT-1m-2026-12-12.zip` | AVNTUSDT-1m-2026-12-12.csv | 15,435 | 1,440 | `bfa0803eedce` |
| Control | BCH | 2026-12-12 | futures/um | aggTrades | BCHUSDT | downloaded | `binance/futures/um/aggTrades/BCHUSDT/BCHUSDT-aggTrades-2026-12-12.zip` | BCHUSDT-aggTrades-2026-12-12.csv | 1,196,665 | 80,497 | `b1170668befa` |
| Control | BCH | 2026-12-12 | futures/um | bookDepth | BCHUSDT | downloaded | `binance/futures/um/bookDepth/BCHUSDT/BCHUSDT-bookDepth-2026-12-12.zip` | BCHUSDT-bookDepth-2026-12-12.csv | 555,433 | 34,560 | `13be8a134d32` |
| Control | BCH | 2026-12-12 | futures/um | klines/1m | BCHUSDT | downloaded | `binance/futures/um/klines/BCHUSDT/1m/BCHUSDT-1m-2026-12-12.zip` | BCHUSDT-1m-2026-12-12.csv | 52,053 | 1,440 | `967b5876557a` |
| Control | BCH | 2026-12-12 | spot | aggTrades | BCHUSDT | downloaded | `binance/spot/aggTrades/BCHUSDT/BCHUSDT-aggTrades-2026-12-12.zip` | BCHUSDT-aggTrades-2026-12-12.csv | 127,360 | 7,228 | `5c364de7b632` |
| Control | BCH | 2026-12-12 | spot | klines/1m | BCHUSDT | downloaded | `binance/spot/klines/BCHUSDT/1m/BCHUSDT-1m-2026-12-12.zip` | BCHUSDT-1m-2026-12-12.csv | 37,964 | 1,440 | `ddaa989400e5` |
| Control | C | 2026-12-12 | futures/um | aggTrades | CUSDT | downloaded | `binance/futures/um/aggTrades/CUSDT/CUSDT-aggTrades-2026-12-12.zip` | CUSDT-aggTrades-2026-12-12.csv | 147,789 | 10,103 | `7c3e4a4ded92` |
| Control | C | 2026-12-12 | futures/um | bookDepth | CUSDT | downloaded | `binance/futures/um/bookDepth/CUSDT/CUSDT-bookDepth-2026-12-12.zip` | CUSDT-bookDepth-2026-12-12.csv | 488,946 | 34,560 | `29621188ce61` |
| Control | C | 2026-12-12 | futures/um | klines/1m | CUSDT | downloaded | `binance/futures/um/klines/CUSDT/1m/CUSDT-1m-2026-12-12.zip` | CUSDT-1m-2026-12-12.csv | 39,564 | 1,440 | `d617a43fb462` |
| Control | C | 2026-12-12 | spot | aggTrades | CUSDT | downloaded | `binance/spot/aggTrades/CUSDT/CUSDT-aggTrades-2026-12-12.zip` | CUSDT-aggTrades-2026-12-12.csv | 24,394 | 1,604 | `b33e0ccc1a94` |
| Control | C | 2026-12-12 | spot | klines/1m | CUSDT | downloaded | `binance/spot/klines/CUSDT/1m/CUSDT-1m-2026-12-12.zip` | CUSDT-1m-2026-12-12.csv | 16,150 | 1,440 | `c97e7a30874c` |
| Control | CAKE | 2026-12-12 | futures/um | aggTrades | CAKEUSDT | downloaded | `binance/futures/um/aggTrades/CAKEUSDT/CAKEUSDT-aggTrades-2026-12-12.zip` | CAKEUSDT-aggTrades-2026-12-12.csv | 436,283 | 32,579 | `dfb811b40726` |
| Control | CAKE | 2026-12-12 | futures/um | bookDepth | CAKEUSDT | downloaded | `binance/futures/um/bookDepth/CAKEUSDT/CAKEUSDT-bookDepth-2026-12-12.zip` | CAKEUSDT-bookDepth-2026-12-12.csv | 478,399 | 34,560 | `0819e8073130` |
| Control | CAKE | 2026-12-12 | futures/um | klines/1m | CAKEUSDT | downloaded | `binance/futures/um/klines/CAKEUSDT/1m/CAKEUSDT-1m-2026-12-12.zip` | CAKEUSDT-1m-2026-12-12.csv | 43,415 | 1,440 | `0157d2424d6b` |
| Control | CAKE | 2026-12-12 | spot | aggTrades | CAKEUSDT | downloaded | `binance/spot/aggTrades/CAKEUSDT/CAKEUSDT-aggTrades-2026-12-12.zip` | CAKEUSDT-aggTrades-2026-12-12.csv | 145,119 | 8,591 | `87dd3c738992` |
| Control | CAKE | 2026-12-12 | spot | klines/1m | CAKEUSDT | downloaded | `binance/spot/klines/CAKEUSDT/1m/CAKEUSDT-1m-2026-12-12.zip` | CAKEUSDT-1m-2026-12-12.csv | 40,169 | 1,440 | `0d0bf70c053b` |
| Control | ENJ | 2026-12-12 | futures/um | aggTrades | ENJUSDT | downloaded | `binance/futures/um/aggTrades/ENJUSDT/ENJUSDT-aggTrades-2026-12-12.zip` | ENJUSDT-aggTrades-2026-12-12.csv | 110,300 | 7,129 | `80e710bd2bec` |
| Control | ENJ | 2026-12-12 | futures/um | bookDepth | ENJUSDT | downloaded | `binance/futures/um/bookDepth/ENJUSDT/ENJUSDT-bookDepth-2026-12-12.zip` | ENJUSDT-bookDepth-2026-12-12.csv | 511,215 | 34,560 | `d5804d5dfc36` |
| Control | ENJ | 2026-12-12 | futures/um | klines/1m | ENJUSDT | downloaded | `binance/futures/um/klines/ENJUSDT/1m/ENJUSDT-1m-2026-12-12.zip` | ENJUSDT-1m-2026-12-12.csv | 37,171 | 1,440 | `82ea1962662a` |
| Control | ENJ | 2026-12-12 | spot | aggTrades | ENJUSDT | downloaded | `binance/spot/aggTrades/ENJUSDT/ENJUSDT-aggTrades-2026-12-12.zip` | ENJUSDT-aggTrades-2026-12-12.csv | 74,419 | 4,237 | `c558e6539bee` |
| Control | ENJ | 2026-12-12 | spot | klines/1m | ENJUSDT | downloaded | `binance/spot/klines/ENJUSDT/1m/ENJUSDT-1m-2026-12-12.zip` | ENJUSDT-1m-2026-12-12.csv | 33,806 | 1,440 | `957f460fb039` |
| Control | GAS | 2026-12-12 | futures/um | aggTrades | GASUSDT | downloaded | `binance/futures/um/aggTrades/GASUSDT/GASUSDT-aggTrades-2026-12-12.zip` | GASUSDT-aggTrades-2026-12-12.csv | 69,541 | 4,698 | `cd8263246529` |
| Control | GAS | 2026-12-12 | futures/um | bookDepth | GASUSDT | downloaded | `binance/futures/um/bookDepth/GASUSDT/GASUSDT-bookDepth-2026-12-12.zip` | GASUSDT-bookDepth-2026-12-12.csv | 455,042 | 34,560 | `d8d9f91841ef` |
| Control | GAS | 2026-12-12 | futures/um | klines/1m | GASUSDT | downloaded | `binance/futures/um/klines/GASUSDT/1m/GASUSDT-1m-2026-12-12.zip` | GASUSDT-1m-2026-12-12.csv | 30,088 | 1,440 | `26dcde7a06a1` |
| Control | GAS | 2026-12-12 | spot | aggTrades | GASUSDT | downloaded | `binance/spot/aggTrades/GASUSDT/GASUSDT-aggTrades-2026-12-12.zip` | GASUSDT-aggTrades-2026-12-12.csv | 34,576 | 2,330 | `47cdf1705702` |
| Control | GAS | 2026-12-12 | spot | klines/1m | GASUSDT | downloaded | `binance/spot/klines/GASUSDT/1m/GASUSDT-1m-2026-12-12.zip` | GASUSDT-1m-2026-12-12.csv | 15,586 | 1,440 | `648196ca9e11` |
| Control | HIVE | 2026-12-12 | futures/um | aggTrades | HIVEUSDT | downloaded | `binance/futures/um/aggTrades/HIVEUSDT/HIVEUSDT-aggTrades-2026-12-12.zip` | HIVEUSDT-aggTrades-2026-12-12.csv | 329,768 | 22,393 | `282af006846d` |
| Control | HIVE | 2026-12-12 | futures/um | bookDepth | HIVEUSDT | downloaded | `binance/futures/um/bookDepth/HIVEUSDT/HIVEUSDT-bookDepth-2026-12-12.zip` | HIVEUSDT-bookDepth-2026-12-12.csv | 500,325 | 34,560 | `7771bfcd833b` |
| Control | HIVE | 2026-12-12 | futures/um | klines/1m | HIVEUSDT | downloaded | `binance/futures/um/klines/HIVEUSDT/1m/HIVEUSDT-1m-2026-12-12.zip` | HIVEUSDT-1m-2026-12-12.csv | 43,893 | 1,440 | `5f237751e552` |
| Control | HIVE | 2026-12-12 | spot | aggTrades | HIVEUSDT | downloaded | `binance/spot/aggTrades/HIVEUSDT/HIVEUSDT-aggTrades-2026-12-12.zip` | HIVEUSDT-aggTrades-2026-12-12.csv | 56,710 | 3,675 | `ee138f4cc94a` |
| Control | HIVE | 2026-12-12 | spot | klines/1m | HIVEUSDT | downloaded | `binance/spot/klines/HIVEUSDT/1m/HIVEUSDT-1m-2026-12-12.zip` | HIVEUSDT-1m-2026-12-12.csv | 18,356 | 1,440 | `fe1041b8055b` |
| Control | ID | 2026-12-12 | futures/um | aggTrades | IDUSDT | downloaded | `binance/futures/um/aggTrades/IDUSDT/IDUSDT-aggTrades-2026-12-12.zip` | IDUSDT-aggTrades-2026-12-12.csv | 97,030 | 6,186 | `178edfe2d494` |
| Control | ID | 2026-12-12 | futures/um | bookDepth | IDUSDT | downloaded | `binance/futures/um/bookDepth/IDUSDT/IDUSDT-bookDepth-2026-12-12.zip` | IDUSDT-bookDepth-2026-12-12.csv | 503,178 | 34,560 | `3f08ceb91d33` |
| Control | ID | 2026-12-12 | futures/um | klines/1m | IDUSDT | downloaded | `binance/futures/um/klines/IDUSDT/1m/IDUSDT-1m-2026-12-12.zip` | IDUSDT-1m-2026-12-12.csv | 36,858 | 1,440 | `871233bb4fb9` |
| Control | ID | 2026-12-12 | spot | aggTrades | IDUSDT | downloaded | `binance/spot/aggTrades/IDUSDT/IDUSDT-aggTrades-2026-12-12.zip` | IDUSDT-aggTrades-2026-12-12.csv | 19,906 | 1,319 | `7e86e6060ec1` |
| Control | ID | 2026-12-12 | spot | klines/1m | IDUSDT | downloaded | `binance/spot/klines/IDUSDT/1m/IDUSDT-1m-2026-12-12.zip` | IDUSDT-1m-2026-12-12.csv | 14,124 | 1,440 | `6dc4f9202f06` |
| Control | IOST | 2026-12-12 | futures/um | aggTrades | IOSTUSDT | downloaded | `binance/futures/um/aggTrades/IOSTUSDT/IOSTUSDT-aggTrades-2026-12-12.zip` | IOSTUSDT-aggTrades-2026-12-12.csv | 267,894 | 16,519 | `5ed4e4a432f8` |
| Control | IOST | 2026-12-12 | futures/um | bookDepth | IOSTUSDT | downloaded | `binance/futures/um/bookDepth/IOSTUSDT/IOSTUSDT-bookDepth-2026-12-12.zip` | IOSTUSDT-bookDepth-2026-12-12.csv | 580,221 | 34,560 | `7be9436ab1d2` |
| Control | IOST | 2026-12-12 | futures/um | klines/1m | IOSTUSDT | downloaded | `binance/futures/um/klines/IOSTUSDT/1m/IOSTUSDT-1m-2026-12-12.zip` | IOSTUSDT-1m-2026-12-12.csv | 51,062 | 1,440 | `411515235a71` |
| Control | IOST | 2026-12-12 | spot | aggTrades | IOSTUSDT | downloaded | `binance/spot/aggTrades/IOSTUSDT/IOSTUSDT-aggTrades-2026-12-12.zip` | IOSTUSDT-aggTrades-2026-12-12.csv | 23,396 | 1,396 | `55f6ebed2ec7` |
| Control | IOST | 2026-12-12 | spot | klines/1m | IOSTUSDT | downloaded | `binance/spot/klines/IOSTUSDT/1m/IOSTUSDT-1m-2026-12-12.zip` | IOSTUSDT-1m-2026-12-12.csv | 18,789 | 1,440 | `d001bed7ce1a` |
| Control | JST | 2026-12-12 | futures/um | aggTrades | JSTUSDT | downloaded | `binance/futures/um/aggTrades/JSTUSDT/JSTUSDT-aggTrades-2026-12-12.zip` | JSTUSDT-aggTrades-2026-12-12.csv | 570,482 | 42,016 | `08ee3bf553c1` |
| Control | JST | 2026-12-12 | futures/um | bookDepth | JSTUSDT | downloaded | `binance/futures/um/bookDepth/JSTUSDT/JSTUSDT-bookDepth-2026-12-12.zip` | JSTUSDT-bookDepth-2026-12-12.csv | 511,498 | 34,560 | `7f272fe8c61d` |
| Control | JST | 2026-12-12 | futures/um | klines/1m | JSTUSDT | downloaded | `binance/futures/um/klines/JSTUSDT/1m/JSTUSDT-1m-2026-12-12.zip` | JSTUSDT-1m-2026-12-12.csv | 48,558 | 1,440 | `55012d24981a` |
| Control | JST | 2026-12-12 | spot | aggTrades | JSTUSDT | downloaded | `binance/spot/aggTrades/JSTUSDT/JSTUSDT-aggTrades-2026-12-12.zip` | JSTUSDT-aggTrades-2026-12-12.csv | 545,382 | 33,725 | `1393cdfb41fa` |
| Control | JST | 2026-12-12 | spot | klines/1m | JSTUSDT | downloaded | `binance/spot/klines/JSTUSDT/1m/JSTUSDT-1m-2026-12-12.zip` | JSTUSDT-1m-2026-12-12.csv | 48,060 | 1,440 | `65f4e9785f9d` |
| Control | KAVA | 2026-12-12 | futures/um | aggTrades | KAVAUSDT | downloaded | `binance/futures/um/aggTrades/KAVAUSDT/KAVAUSDT-aggTrades-2026-12-12.zip` | KAVAUSDT-aggTrades-2026-12-12.csv | 545,754 | 35,295 | `76e18a8cd31b` |
| Control | KAVA | 2026-12-12 | futures/um | bookDepth | KAVAUSDT | downloaded | `binance/futures/um/bookDepth/KAVAUSDT/KAVAUSDT-bookDepth-2026-12-12.zip` | KAVAUSDT-bookDepth-2026-12-12.csv | 551,019 | 34,560 | `0be18491f1db` |
| Control | KAVA | 2026-12-12 | futures/um | klines/1m | KAVAUSDT | downloaded | `binance/futures/um/klines/KAVAUSDT/1m/KAVAUSDT-1m-2026-12-12.zip` | KAVAUSDT-1m-2026-12-12.csv | 50,474 | 1,440 | `b1718d944296` |
| Control | KAVA | 2026-12-12 | spot | aggTrades | KAVAUSDT | downloaded | `binance/spot/aggTrades/KAVAUSDT/KAVAUSDT-aggTrades-2026-12-12.zip` | KAVAUSDT-aggTrades-2026-12-12.csv | 154,979 | 9,985 | `31ccaed82171` |
| Control | KAVA | 2026-12-12 | spot | klines/1m | KAVAUSDT | downloaded | `binance/spot/klines/KAVAUSDT/1m/KAVAUSDT-1m-2026-12-12.zip` | KAVAUSDT-1m-2026-12-12.csv | 30,446 | 1,440 | `ae433624f943` |
| Control | KNC | 2026-12-12 | futures/um | aggTrades | KNCUSDT | downloaded | `binance/futures/um/aggTrades/KNCUSDT/KNCUSDT-aggTrades-2026-12-12.zip` | KNCUSDT-aggTrades-2026-12-12.csv | 80,091 | 5,587 | `94c471768289` |
| Control | KNC | 2026-12-12 | futures/um | bookDepth | KNCUSDT | downloaded | `binance/futures/um/bookDepth/KNCUSDT/KNCUSDT-bookDepth-2026-12-12.zip` | KNCUSDT-bookDepth-2026-12-12.csv | 452,217 | 34,560 | `eb89a84c00aa` |
| Control | KNC | 2026-12-12 | futures/um | klines/1m | KNCUSDT | downloaded | `binance/futures/um/klines/KNCUSDT/1m/KNCUSDT-1m-2026-12-12.zip` | KNCUSDT-1m-2026-12-12.csv | 28,293 | 1,440 | `defd3a510aed` |
| Control | KNC | 2026-12-12 | spot | aggTrades | KNCUSDT | downloaded | `binance/spot/aggTrades/KNCUSDT/KNCUSDT-aggTrades-2026-12-12.zip` | KNCUSDT-aggTrades-2026-12-12.csv | 10,419 | 694 | `ec2f107eed76` |
| Control | KNC | 2026-12-12 | spot | klines/1m | KNCUSDT | downloaded | `binance/spot/klines/KNCUSDT/1m/KNCUSDT-1m-2026-12-12.zip` | KNCUSDT-1m-2026-12-12.csv | 12,284 | 1,440 | `839365e3ca5e` |
| Control | LAYER | 2026-12-12 | futures/um | aggTrades | LAYERUSDT | downloaded | `binance/futures/um/aggTrades/LAYERUSDT/LAYERUSDT-aggTrades-2026-12-12.zip` | LAYERUSDT-aggTrades-2026-12-12.csv | 103,798 | 6,623 | `e02256d14f5e` |
| Control | LAYER | 2026-12-12 | futures/um | bookDepth | LAYERUSDT | downloaded | `binance/futures/um/bookDepth/LAYERUSDT/LAYERUSDT-bookDepth-2026-12-12.zip` | LAYERUSDT-bookDepth-2026-12-12.csv | 535,760 | 34,560 | `331fe10cbb9e` |
| Control | LAYER | 2026-12-12 | futures/um | klines/1m | LAYERUSDT | downloaded | `binance/futures/um/klines/LAYERUSDT/1m/LAYERUSDT-1m-2026-12-12.zip` | LAYERUSDT-1m-2026-12-12.csv | 39,050 | 1,440 | `9e651156c36b` |
| Control | LAYER | 2026-12-12 | spot | aggTrades | LAYERUSDT | downloaded | `binance/spot/aggTrades/LAYERUSDT/LAYERUSDT-aggTrades-2026-12-12.zip` | LAYERUSDT-aggTrades-2026-12-12.csv | 12,144 | 760 | `c4a1fec82c70` |
| Control | LAYER | 2026-12-12 | spot | klines/1m | LAYERUSDT | downloaded | `binance/spot/klines/LAYERUSDT/1m/LAYERUSDT-1m-2026-12-12.zip` | LAYERUSDT-1m-2026-12-12.csv | 14,328 | 1,440 | `e4e192d4f03f` |
| Control | MOVE | 2026-12-12 | futures/um | aggTrades | MOVEUSDT | downloaded | `binance/futures/um/aggTrades/MOVEUSDT/MOVEUSDT-aggTrades-2026-12-12.zip` | MOVEUSDT-aggTrades-2026-12-12.csv | 234,507 | 15,147 | `4d29917d8571` |
| Control | MOVE | 2026-12-12 | futures/um | bookDepth | MOVEUSDT | downloaded | `binance/futures/um/bookDepth/MOVEUSDT/MOVEUSDT-bookDepth-2026-12-12.zip` | MOVEUSDT-bookDepth-2026-12-12.csv | 535,025 | 34,560 | `c7761546c7bd` |
| Control | MOVE | 2026-12-12 | futures/um | klines/1m | MOVEUSDT | downloaded | `binance/futures/um/klines/MOVEUSDT/1m/MOVEUSDT-1m-2026-12-12.zip` | MOVEUSDT-1m-2026-12-12.csv | 45,941 | 1,440 | `5f3a07d1e0a4` |
| Control | MOVE | 2026-12-12 | spot | aggTrades | MOVEUSDT | downloaded | `binance/spot/aggTrades/MOVEUSDT/MOVEUSDT-aggTrades-2026-12-12.zip` | MOVEUSDT-aggTrades-2026-12-12.csv | 23,583 | 1,308 | `399cbfb4dc73` |
| Control | MOVE | 2026-12-12 | spot | klines/1m | MOVEUSDT | downloaded | `binance/spot/klines/MOVEUSDT/1m/MOVEUSDT-1m-2026-12-12.zip` | MOVEUSDT-1m-2026-12-12.csv | 19,135 | 1,440 | `4d8ae1e17d41` |
| Control | ONT | 2026-12-12 | futures/um | aggTrades | ONTUSDT | downloaded | `binance/futures/um/aggTrades/ONTUSDT/ONTUSDT-aggTrades-2026-12-12.zip` | ONTUSDT-aggTrades-2026-12-12.csv | 116,712 | 7,346 | `1841e568d8bb` |
| Control | ONT | 2026-12-12 | futures/um | bookDepth | ONTUSDT | downloaded | `binance/futures/um/bookDepth/ONTUSDT/ONTUSDT-bookDepth-2026-12-12.zip` | ONTUSDT-bookDepth-2026-12-12.csv | 542,119 | 34,560 | `7cf0ffd5ee40` |
| Control | ONT | 2026-12-12 | futures/um | klines/1m | ONTUSDT | downloaded | `binance/futures/um/klines/ONTUSDT/1m/ONTUSDT-1m-2026-12-12.zip` | ONTUSDT-1m-2026-12-12.csv | 39,837 | 1,440 | `25206154534d` |
| Control | ONT | 2026-12-12 | spot | aggTrades | ONTUSDT | downloaded | `binance/spot/aggTrades/ONTUSDT/ONTUSDT-aggTrades-2026-12-12.zip` | ONTUSDT-aggTrades-2026-12-12.csv | 23,054 | 1,350 | `4500c4e2c488` |
| Control | ONT | 2026-12-12 | spot | klines/1m | ONTUSDT | downloaded | `binance/spot/klines/ONTUSDT/1m/ONTUSDT-1m-2026-12-12.zip` | ONTUSDT-1m-2026-12-12.csv | 18,641 | 1,440 | `658d13399174` |
| Control | PAXG | 2026-12-12 | futures/um | aggTrades | PAXGUSDT | downloaded | `binance/futures/um/aggTrades/PAXGUSDT/PAXGUSDT-aggTrades-2026-12-12.zip` | PAXGUSDT-aggTrades-2026-12-12.csv | 287,915 | 22,028 | `13374d04f616` |
| Control | PAXG | 2026-12-12 | futures/um | bookDepth | PAXGUSDT | downloaded | `binance/futures/um/bookDepth/PAXGUSDT/PAXGUSDT-bookDepth-2026-12-12.zip` | PAXGUSDT-bookDepth-2026-12-12.csv | 509,420 | 34,560 | `7ed668379d41` |
| Control | PAXG | 2026-12-12 | futures/um | klines/1m | PAXGUSDT | downloaded | `binance/futures/um/klines/PAXGUSDT/1m/PAXGUSDT-1m-2026-12-12.zip` | PAXGUSDT-1m-2026-12-12.csv | 39,335 | 1,440 | `4bb42da49649` |
| Control | PAXG | 2026-12-12 | spot | aggTrades | PAXGUSDT | downloaded | `binance/spot/aggTrades/PAXGUSDT/PAXGUSDT-aggTrades-2026-12-12.zip` | PAXGUSDT-aggTrades-2026-12-12.csv | 109,400 | 7,078 | `45eb878afd33` |
| Control | PAXG | 2026-12-12 | spot | klines/1m | PAXGUSDT | downloaded | `binance/spot/klines/PAXGUSDT/1m/PAXGUSDT-1m-2026-12-12.zip` | PAXGUSDT-1m-2026-12-12.csv | 34,317 | 1,440 | `756c12d0b426` |
| Control | PEOPLE | 2026-12-12 | futures/um | aggTrades | PEOPLEUSDT | downloaded | `binance/futures/um/aggTrades/PEOPLEUSDT/PEOPLEUSDT-aggTrades-2026-12-12.zip` | PEOPLEUSDT-aggTrades-2026-12-12.csv | 222,823 | 14,235 | `a443835e3ea5` |
| Control | PEOPLE | 2026-12-12 | futures/um | bookDepth | PEOPLEUSDT | downloaded | `binance/futures/um/bookDepth/PEOPLEUSDT/PEOPLEUSDT-bookDepth-2026-12-12.zip` | PEOPLEUSDT-bookDepth-2026-12-12.csv | 545,606 | 34,560 | `2247cb5b8a1e` |
| Control | PEOPLE | 2026-12-12 | futures/um | klines/1m | PEOPLEUSDT | downloaded | `binance/futures/um/klines/PEOPLEUSDT/1m/PEOPLEUSDT-1m-2026-12-12.zip` | PEOPLEUSDT-1m-2026-12-12.csv | 46,258 | 1,440 | `51c34b88f076` |
| Control | PEOPLE | 2026-12-12 | spot | aggTrades | PEOPLEUSDT | downloaded | `binance/spot/aggTrades/PEOPLEUSDT/PEOPLEUSDT-aggTrades-2026-12-12.zip` | PEOPLEUSDT-aggTrades-2026-12-12.csv | 13,361 | 838 | `e58a89faaf9b` |
| Control | PEOPLE | 2026-12-12 | spot | klines/1m | PEOPLEUSDT | downloaded | `binance/spot/klines/PEOPLEUSDT/1m/PEOPLEUSDT-1m-2026-12-12.zip` | PEOPLEUSDT-1m-2026-12-12.csv | 14,654 | 1,440 | `2cfe044906e8` |
| Control | POLYX | 2026-12-12 | futures/um | aggTrades | POLYXUSDT | downloaded | `binance/futures/um/aggTrades/POLYXUSDT/POLYXUSDT-aggTrades-2026-12-12.zip` | POLYXUSDT-aggTrades-2026-12-12.csv | 97,388 | 6,237 | `09d33637e45b` |
| Control | POLYX | 2026-12-12 | futures/um | bookDepth | POLYXUSDT | downloaded | `binance/futures/um/bookDepth/POLYXUSDT/POLYXUSDT-bookDepth-2026-12-12.zip` | POLYXUSDT-bookDepth-2026-12-12.csv | 498,394 | 34,560 | `a3b10344540b` |
| Control | POLYX | 2026-12-12 | futures/um | klines/1m | POLYXUSDT | downloaded | `binance/futures/um/klines/POLYXUSDT/1m/POLYXUSDT-1m-2026-12-12.zip` | POLYXUSDT-1m-2026-12-12.csv | 36,061 | 1,440 | `74b9d20b439e` |
| Control | POLYX | 2026-12-12 | spot | aggTrades | POLYXUSDT | downloaded | `binance/spot/aggTrades/POLYXUSDT/POLYXUSDT-aggTrades-2026-12-12.zip` | POLYXUSDT-aggTrades-2026-12-12.csv | 30,350 | 1,913 | `e419dee14f3b` |
| Control | POLYX | 2026-12-12 | spot | klines/1m | POLYXUSDT | downloaded | `binance/spot/klines/POLYXUSDT/1m/POLYXUSDT-1m-2026-12-12.zip` | POLYXUSDT-1m-2026-12-12.csv | 16,961 | 1,440 | `34a00e9e0962` |
| Control | PUNDIX | 2026-12-12 | futures/um | aggTrades | PUNDIXUSDT | downloaded | `binance/futures/um/aggTrades/PUNDIXUSDT/PUNDIXUSDT-aggTrades-2026-12-12.zip` | PUNDIXUSDT-aggTrades-2026-12-12.csv | 117,685 | 8,210 | `0a209474b3a8` |
| Control | PUNDIX | 2026-12-12 | futures/um | bookDepth | PUNDIXUSDT | downloaded | `binance/futures/um/bookDepth/PUNDIXUSDT/PUNDIXUSDT-bookDepth-2026-12-12.zip` | PUNDIXUSDT-bookDepth-2026-12-12.csv | 478,378 | 34,560 | `73a786c75290` |
| Control | PUNDIX | 2026-12-12 | futures/um | klines/1m | PUNDIXUSDT | downloaded | `binance/futures/um/klines/PUNDIXUSDT/1m/PUNDIXUSDT-1m-2026-12-12.zip` | PUNDIXUSDT-1m-2026-12-12.csv | 36,757 | 1,440 | `f92a000953f3` |
| Control | PUNDIX | 2026-12-12 | spot | aggTrades | PUNDIXUSDT | downloaded | `binance/spot/aggTrades/PUNDIXUSDT/PUNDIXUSDT-aggTrades-2026-12-12.zip` | PUNDIXUSDT-aggTrades-2026-12-12.csv | 5,259 | 279 | `a949ef439115` |
| Control | PUNDIX | 2026-12-12 | spot | klines/1m | PUNDIXUSDT | downloaded | `binance/spot/klines/PUNDIXUSDT/1m/PUNDIXUSDT-1m-2026-12-12.zip` | PUNDIXUSDT-1m-2026-12-12.csv | 12,465 | 1,440 | `e5afe1c84951` |
| Control | STEEM | 2026-12-12 | futures/um | aggTrades | STEEMUSDT | downloaded | `binance/futures/um/aggTrades/STEEMUSDT/STEEMUSDT-aggTrades-2026-12-12.zip` | STEEMUSDT-aggTrades-2026-12-12.csv | 210,700 | 14,553 | `8e7181eede6c` |
| Control | STEEM | 2026-12-12 | futures/um | bookDepth | STEEMUSDT | downloaded | `binance/futures/um/bookDepth/STEEMUSDT/STEEMUSDT-bookDepth-2026-12-12.zip` | STEEMUSDT-bookDepth-2026-12-12.csv | 483,554 | 34,560 | `1e3b3f686119` |
| Control | STEEM | 2026-12-12 | futures/um | klines/1m | STEEMUSDT | downloaded | `binance/futures/um/klines/STEEMUSDT/1m/STEEMUSDT-1m-2026-12-12.zip` | STEEMUSDT-1m-2026-12-12.csv | 39,838 | 1,440 | `cebe5af991d4` |
| Control | STEEM | 2026-12-12 | spot | aggTrades | STEEMUSDT | downloaded | `binance/spot/aggTrades/STEEMUSDT/STEEMUSDT-aggTrades-2026-12-12.zip` | STEEMUSDT-aggTrades-2026-12-12.csv | 63,190 | 3,811 | `ba45212e4294` |
| Control | STEEM | 2026-12-12 | spot | klines/1m | STEEMUSDT | downloaded | `binance/spot/klines/STEEMUSDT/1m/STEEMUSDT-1m-2026-12-12.zip` | STEEMUSDT-1m-2026-12-12.csv | 21,278 | 1,440 | `5878370ab113` |
| Control | SUN | 2026-12-12 | futures/um | aggTrades | SUNUSDT | downloaded | `binance/futures/um/aggTrades/SUNUSDT/SUNUSDT-aggTrades-2026-12-12.zip` | SUNUSDT-aggTrades-2026-12-12.csv | 121,348 | 7,863 | `86abee06e1bc` |
| Control | SUN | 2026-12-12 | futures/um | bookDepth | SUNUSDT | downloaded | `binance/futures/um/bookDepth/SUNUSDT/SUNUSDT-bookDepth-2026-12-12.zip` | SUNUSDT-bookDepth-2026-12-12.csv | 514,882 | 34,560 | `c340c9764cef` |
| Control | SUN | 2026-12-12 | futures/um | klines/1m | SUNUSDT | downloaded | `binance/futures/um/klines/SUNUSDT/1m/SUNUSDT-1m-2026-12-12.zip` | SUNUSDT-1m-2026-12-12.csv | 38,263 | 1,440 | `b4420d3d9fca` |
| Control | SUN | 2026-12-12 | spot | aggTrades | SUNUSDT | downloaded | `binance/spot/aggTrades/SUNUSDT/SUNUSDT-aggTrades-2026-12-12.zip` | SUNUSDT-aggTrades-2026-12-12.csv | 20,055 | 1,194 | `770f87c5a9ea` |
| Control | SUN | 2026-12-12 | spot | klines/1m | SUNUSDT | downloaded | `binance/spot/klines/SUNUSDT/1m/SUNUSDT-1m-2026-12-12.zip` | SUNUSDT-1m-2026-12-12.csv | 16,589 | 1,440 | `8e73608bf5af` |
| Control | TRB | 2026-12-12 | futures/um | aggTrades | TRBUSDT | downloaded | `binance/futures/um/aggTrades/TRBUSDT/TRBUSDT-aggTrades-2026-12-12.zip` | TRBUSDT-aggTrades-2026-12-12.csv | 327,073 | 24,309 | `9345b315b23a` |
| Control | TRB | 2026-12-12 | futures/um | bookDepth | TRBUSDT | downloaded | `binance/futures/um/bookDepth/TRBUSDT/TRBUSDT-bookDepth-2026-12-12.zip` | TRBUSDT-bookDepth-2026-12-12.csv | 461,188 | 34,560 | `d5e75ad8a688` |
| Control | TRB | 2026-12-12 | futures/um | klines/1m | TRBUSDT | downloaded | `binance/futures/um/klines/TRBUSDT/1m/TRBUSDT-1m-2026-12-12.zip` | TRBUSDT-1m-2026-12-12.csv | 40,397 | 1,440 | `4f43f30168b3` |
| Control | TRB | 2026-12-12 | spot | aggTrades | TRBUSDT | downloaded | `binance/spot/aggTrades/TRBUSDT/TRBUSDT-aggTrades-2026-12-12.zip` | TRBUSDT-aggTrades-2026-12-12.csv | 23,221 | 1,336 | `21e192c1fd87` |
| Control | TRB | 2026-12-12 | spot | klines/1m | TRBUSDT | downloaded | `binance/spot/klines/TRBUSDT/1m/TRBUSDT-1m-2026-12-12.zip` | TRBUSDT-1m-2026-12-12.csv | 18,464 | 1,440 | `3a4a8de513d3` |
| Control | TRX | 2026-12-12 | futures/um | aggTrades | TRXUSDT | downloaded | `binance/futures/um/aggTrades/TRXUSDT/TRXUSDT-aggTrades-2026-12-12.zip` | TRXUSDT-aggTrades-2026-12-12.csv | 869,432 | 61,223 | `cd6614fdf00f` |
| Control | TRX | 2026-12-12 | futures/um | bookDepth | TRXUSDT | downloaded | `binance/futures/um/bookDepth/TRXUSDT/TRXUSDT-bookDepth-2026-12-12.zip` | TRXUSDT-bookDepth-2026-12-12.csv | 544,978 | 34,560 | `d7ae86fd30ea` |
| Control | TRX | 2026-12-12 | futures/um | klines/1m | TRXUSDT | downloaded | `binance/futures/um/klines/TRXUSDT/1m/TRXUSDT-1m-2026-12-12.zip` | TRXUSDT-1m-2026-12-12.csv | 47,227 | 1,440 | `6fd286f24d9f` |
| Control | TRX | 2026-12-12 | spot | aggTrades | TRXUSDT | downloaded | `binance/spot/aggTrades/TRXUSDT/TRXUSDT-aggTrades-2026-12-12.zip` | TRXUSDT-aggTrades-2026-12-12.csv | 788,627 | 46,258 | `cbda15d2063b` |
| Control | TRX | 2026-12-12 | spot | klines/1m | TRXUSDT | downloaded | `binance/spot/klines/TRXUSDT/1m/TRXUSDT-1m-2026-12-12.zip` | TRXUSDT-1m-2026-12-12.csv | 47,986 | 1,440 | `ed43fde24dc7` |
| Control | TURTLE | 2026-12-12 | futures/um | aggTrades | TURTLEUSDT | downloaded | `binance/futures/um/aggTrades/TURTLEUSDT/TURTLEUSDT-aggTrades-2026-12-12.zip` | TURTLEUSDT-aggTrades-2026-12-12.csv | 120,222 | 7,978 | `0b9d55393b13` |
| Control | TURTLE | 2026-12-12 | futures/um | bookDepth | TURTLEUSDT | downloaded | `binance/futures/um/bookDepth/TURTLEUSDT/TURTLEUSDT-bookDepth-2026-12-12.zip` | TURTLEUSDT-bookDepth-2026-12-12.csv | 475,497 | 34,560 | `1eaa0fc1deab` |
| Control | TURTLE | 2026-12-12 | futures/um | klines/1m | TURTLEUSDT | downloaded | `binance/futures/um/klines/TURTLEUSDT/1m/TURTLEUSDT-1m-2026-12-12.zip` | TURTLEUSDT-1m-2026-12-12.csv | 38,581 | 1,440 | `0394486dde01` |
| Control | TURTLE | 2026-12-12 | spot | aggTrades | TURTLEUSDT | downloaded | `binance/spot/aggTrades/TURTLEUSDT/TURTLEUSDT-aggTrades-2026-12-12.zip` | TURTLEUSDT-aggTrades-2026-12-12.csv | 5,601 | 302 | `b999f68794db` |
| Control | TURTLE | 2026-12-12 | spot | klines/1m | TURTLEUSDT | downloaded | `binance/spot/klines/TURTLEUSDT/1m/TURTLEUSDT-1m-2026-12-12.zip` | TURTLEUSDT-1m-2026-12-12.csv | 12,805 | 1,440 | `3b6ff1d912da` |
| Control | XAUT | 2026-12-12 | futures/um | aggTrades | XAUTUSDT | downloaded | `binance/futures/um/aggTrades/XAUTUSDT/XAUTUSDT-aggTrades-2026-12-12.zip` | XAUTUSDT-aggTrades-2026-12-12.csv | 342,006 | 26,183 | `92a0e562333d` |
| Control | XAUT | 2026-12-12 | futures/um | bookDepth | XAUTUSDT | downloaded | `binance/futures/um/bookDepth/XAUTUSDT/XAUTUSDT-bookDepth-2026-12-12.zip` | XAUTUSDT-bookDepth-2026-12-12.csv | 499,839 | 34,560 | `206b81b7a489` |
| Control | XAUT | 2026-12-12 | futures/um | klines/1m | XAUTUSDT | downloaded | `binance/futures/um/klines/XAUTUSDT/1m/XAUTUSDT-1m-2026-12-12.zip` | XAUTUSDT-1m-2026-12-12.csv | 38,869 | 1,440 | `b2b9a738329f` |
| Control | XAUT | 2026-12-12 | spot | aggTrades | XAUTUSDT | downloaded | `binance/spot/aggTrades/XAUTUSDT/XAUTUSDT-aggTrades-2026-12-12.zip` | XAUTUSDT-aggTrades-2026-12-12.csv | 214,435 | 15,056 | `c6202f0cfd16` |
| Control | XAUT | 2026-12-12 | spot | klines/1m | XAUTUSDT | downloaded | `binance/spot/klines/XAUTUSDT/1m/XAUTUSDT-1m-2026-12-12.zip` | XAUTUSDT-1m-2026-12-12.csv | 34,194 | 1,440 | `c807a015bbff` |
| Control | XLM | 2026-12-12 | futures/um | aggTrades | XLMUSDT | downloaded | `binance/futures/um/aggTrades/XLMUSDT/XLMUSDT-aggTrades-2026-12-12.zip` | XLMUSDT-aggTrades-2026-12-12.csv | 1,243,879 | 83,865 | `8b330afc7fdd` |
| Control | XLM | 2026-12-12 | futures/um | bookDepth | XLMUSDT | downloaded | `binance/futures/um/bookDepth/XLMUSDT/XLMUSDT-bookDepth-2026-12-12.zip` | XLMUSDT-bookDepth-2026-12-12.csv | 552,146 | 34,560 | `397d77bddcdd` |
| Control | XLM | 2026-12-12 | futures/um | klines/1m | XLMUSDT | downloaded | `binance/futures/um/klines/XLMUSDT/1m/XLMUSDT-1m-2026-12-12.zip` | XLMUSDT-1m-2026-12-12.csv | 50,878 | 1,440 | `fe6fd04e26f5` |
| Control | XLM | 2026-12-12 | spot | aggTrades | XLMUSDT | downloaded | `binance/spot/aggTrades/XLMUSDT/XLMUSDT-aggTrades-2026-12-12.zip` | XLMUSDT-aggTrades-2026-12-12.csv | 179,185 | 10,413 | `15e22aa27a59` |
| Control | XLM | 2026-12-12 | spot | klines/1m | XLMUSDT | downloaded | `binance/spot/klines/XLMUSDT/1m/XLMUSDT-1m-2026-12-12.zip` | XLMUSDT-1m-2026-12-12.csv | 40,021 | 1,440 | `8490e55580f1` |
| Control | ZBT | 2026-12-12 | futures/um | aggTrades | ZBTUSDT | downloaded | `binance/futures/um/aggTrades/ZBTUSDT/ZBTUSDT-aggTrades-2026-12-12.zip` | ZBTUSDT-aggTrades-2026-12-12.csv | 144,534 | 9,824 | `5f0eb0a82df2` |
| Control | ZBT | 2026-12-12 | futures/um | bookDepth | ZBTUSDT | downloaded | `binance/futures/um/bookDepth/ZBTUSDT/ZBTUSDT-bookDepth-2026-12-12.zip` | ZBTUSDT-bookDepth-2026-12-12.csv | 509,306 | 34,560 | `45eb699379a8` |
| Control | ZBT | 2026-12-12 | futures/um | klines/1m | ZBTUSDT | downloaded | `binance/futures/um/klines/ZBTUSDT/1m/ZBTUSDT-1m-2026-12-12.zip` | ZBTUSDT-1m-2026-12-12.csv | 40,431 | 1,440 | `54a79d14db74` |
| Control | ZBT | 2026-12-12 | spot | aggTrades | ZBTUSDT | downloaded | `binance/spot/aggTrades/ZBTUSDT/ZBTUSDT-aggTrades-2026-12-12.zip` | ZBTUSDT-aggTrades-2026-12-12.csv | 10,437 | 639 | `2c9303edcd9b` |
| Control | ZBT | 2026-12-12 | spot | klines/1m | ZBTUSDT | downloaded | `binance/spot/klines/ZBTUSDT/1m/ZBTUSDT-1m-2026-12-12.zip` | ZBTUSDT-1m-2026-12-12.csv | 13,914 | 1,440 | `4111e100f91b` |
| Target | ARK | 2026-12-13 | futures/um | aggTrades | ARKUSDT | downloaded | `binance/futures/um/aggTrades/ARKUSDT/ARKUSDT-aggTrades-2026-12-13.zip` | ARKUSDT-aggTrades-2026-12-13.csv | 1,255,174 | 87,337 | `7d8db8e60b5c` |
| Target | ARK | 2026-12-13 | futures/um | bookDepth | ARKUSDT | downloaded | `binance/futures/um/bookDepth/ARKUSDT/ARKUSDT-bookDepth-2026-12-13.zip` | ARKUSDT-bookDepth-2026-12-13.csv | 473,429 | 34,560 | `baa056d6dfa7` |
| Target | ARK | 2026-12-13 | futures/um | klines/1m | ARKUSDT | downloaded | `binance/futures/um/klines/ARKUSDT/1m/ARKUSDT-1m-2026-12-13.zip` | ARKUSDT-1m-2026-12-13.csv | 45,028 | 1,440 | `00b974d89bf3` |
| Target | ARK | 2026-12-13 | spot | aggTrades | ARKBTC | HTTP 404 (NoSuchKey) | `binance/spot/aggTrades/ARKBTC/ARKBTC-aggTrades-2026-12-13.zip` | — | — | — | — |
| Target | ARK | 2026-12-13 | spot | aggTrades | ARKBUSD | HTTP 404 (NoSuchKey) | `binance/spot/aggTrades/ARKBUSD/ARKBUSD-aggTrades-2026-12-13.zip` | — | — | — | — |
| Target | ARK | 2026-12-13 | spot | aggTrades | ARKETH | HTTP 404 (NoSuchKey) | `binance/spot/aggTrades/ARKETH/ARKETH-aggTrades-2026-12-13.zip` | — | — | — | — |
| Target | ARK | 2026-12-13 | spot | aggTrades | ARKTRY | downloaded | `binance/spot/aggTrades/ARKTRY/ARKTRY-aggTrades-2026-12-13.zip` | ARKTRY-aggTrades-2026-12-13.csv | 223,225 | 14,017 | `16a6156a6c06` |
| Target | ARK | 2026-12-13 | spot | aggTrades | ARKUSDT | downloaded | `binance/spot/aggTrades/ARKUSDT/ARKUSDT-aggTrades-2026-12-13.zip` | ARKUSDT-aggTrades-2026-12-13.csv | 662,655 | 43,569 | `30457faeab4a` |
| Target | ARK | 2026-12-13 | spot | klines/1m | ARKBTC | HTTP 404 (NoSuchKey) | `binance/spot/klines/ARKBTC/1m/ARKBTC-1m-2026-12-13.zip` | — | — | — | — |
| Target | ARK | 2026-12-13 | spot | klines/1m | ARKBUSD | HTTP 404 (NoSuchKey) | `binance/spot/klines/ARKBUSD/1m/ARKBUSD-1m-2026-12-13.zip` | — | — | — | — |
| Target | ARK | 2026-12-13 | spot | klines/1m | ARKETH | HTTP 404 (NoSuchKey) | `binance/spot/klines/ARKETH/1m/ARKETH-1m-2026-12-13.zip` | — | — | — | — |
| Target | ARK | 2026-12-13 | spot | klines/1m | ARKTRY | downloaded | `binance/spot/klines/ARKTRY/1m/ARKTRY-1m-2026-12-13.zip` | ARKTRY-1m-2026-12-13.csv | 27,506 | 1,440 | `4544a92b5500` |
| Target | ARK | 2026-12-13 | spot | klines/1m | ARKUSDT | downloaded | `binance/spot/klines/ARKUSDT/1m/ARKUSDT-1m-2026-12-13.zip` | ARKUSDT-1m-2026-12-13.csv | 34,599 | 1,440 | `d4c18b38b328` |
| Target | B2 | 2026-12-13 | futures/um | aggTrades | B2USDT | downloaded | `binance/futures/um/aggTrades/B2USDT/B2USDT-aggTrades-2026-12-13.zip` | B2USDT-aggTrades-2026-12-13.csv | 151,242 | 10,829 | `b88790a2faec` |
| Target | B2 | 2026-12-13 | futures/um | bookDepth | B2USDT | downloaded | `binance/futures/um/bookDepth/B2USDT/B2USDT-bookDepth-2026-12-13.zip` | B2USDT-bookDepth-2026-12-13.csv | 440,715 | 34,560 | `a7b91eb5fc9b` |
| Target | B2 | 2026-12-13 | futures/um | klines/1m | B2USDT | downloaded | `binance/futures/um/klines/B2USDT/1m/B2USDT-1m-2026-12-13.zip` | B2USDT-1m-2026-12-13.csv | 35,966 | 1,440 | `d11f22394407` |
| Target | BASED | 2026-12-13 | futures/um | aggTrades | BASEDUSDT | downloaded | `binance/futures/um/aggTrades/BASEDUSDT/BASEDUSDT-aggTrades-2026-12-13.zip` | BASEDUSDT-aggTrades-2026-12-13.csv | 206,175 | 14,131 | `a2d27f04aabb` |
| Target | BASED | 2026-12-13 | futures/um | bookDepth | BASEDUSDT | downloaded | `binance/futures/um/bookDepth/BASEDUSDT/BASEDUSDT-bookDepth-2026-12-13.zip` | BASEDUSDT-bookDepth-2026-12-13.csv | 498,092 | 34,560 | `710c38b391dc` |
| Target | BASED | 2026-12-13 | futures/um | klines/1m | BASEDUSDT | downloaded | `binance/futures/um/klines/BASEDUSDT/1m/BASEDUSDT-1m-2026-12-13.zip` | BASEDUSDT-1m-2026-12-13.csv | 42,700 | 1,440 | `c82daf0482de` |
| Target | CLO | 2026-12-13 | futures/um | aggTrades | CLOUSDT | downloaded | `binance/futures/um/aggTrades/CLOUSDT/CLOUSDT-aggTrades-2026-12-13.zip` | CLOUSDT-aggTrades-2026-12-13.csv | 294,191 | 20,494 | `cce1dba6b869` |
| Target | CLO | 2026-12-13 | futures/um | bookDepth | CLOUSDT | downloaded | `binance/futures/um/bookDepth/CLOUSDT/CLOUSDT-bookDepth-2026-12-13.zip` | CLOUSDT-bookDepth-2026-12-13.csv | 489,845 | 34,560 | `7c3099c5c256` |
| Target | CLO | 2026-12-13 | futures/um | klines/1m | CLOUSDT | downloaded | `binance/futures/um/klines/CLOUSDT/1m/CLOUSDT-1m-2026-12-13.zip` | CLOUSDT-1m-2026-12-13.csv | 45,438 | 1,440 | `0ceb7d649077` |
| Target | EDEN (OPENEDEN) | 2026-12-13 | futures/um | aggTrades | EDENUSDT | downloaded | `binance/futures/um/aggTrades/EDENUSDT/EDENUSDT-aggTrades-2026-12-13.zip` | EDENUSDT-aggTrades-2026-12-13.csv | 35,597,245 | 2,698,647 | `a2fc5aae8142` |
| Target | EDEN (OPENEDEN) | 2026-12-13 | futures/um | bookDepth | EDENUSDT | downloaded | `binance/futures/um/bookDepth/EDENUSDT/EDENUSDT-bookDepth-2026-12-13.zip` | EDENUSDT-bookDepth-2026-12-13.csv | 525,715 | 34,560 | `137e914aeffa` |
| Target | EDEN (OPENEDEN) | 2026-12-13 | futures/um | klines/1m | EDENUSDT | downloaded | `binance/futures/um/klines/EDENUSDT/1m/EDENUSDT-1m-2026-12-13.zip` | EDENUSDT-1m-2026-12-13.csv | 62,541 | 1,440 | `d7faf93aea9e` |
| Target | EDEN (OPENEDEN) | 2026-12-13 | spot | aggTrades | EDENBNB | HTTP 404 (NoSuchKey) | `binance/spot/aggTrades/EDENBNB/EDENBNB-aggTrades-2026-12-13.zip` | — | — | — | — |
| Target | EDEN (OPENEDEN) | 2026-12-13 | spot | aggTrades | EDENFDUSD | HTTP 404 (NoSuchKey) | `binance/spot/aggTrades/EDENFDUSD/EDENFDUSD-aggTrades-2026-12-13.zip` | — | — | — | — |
| Target | EDEN (OPENEDEN) | 2026-12-13 | spot | aggTrades | EDENTRY | downloaded | `binance/spot/aggTrades/EDENTRY/EDENTRY-aggTrades-2026-12-13.zip` | EDENTRY-aggTrades-2026-12-13.csv | 1,902,749 | 113,823 | `c96254da7f0e` |
| Target | EDEN (OPENEDEN) | 2026-12-13 | spot | aggTrades | EDENUSDC | downloaded | `binance/spot/aggTrades/EDENUSDC/EDENUSDC-aggTrades-2026-12-13.zip` | EDENUSDC-aggTrades-2026-12-13.csv | 426,048 | 25,071 | `b658897567a0` |
| Target | EDEN (OPENEDEN) | 2026-12-13 | spot | aggTrades | EDENUSDT | downloaded | `binance/spot/aggTrades/EDENUSDT/EDENUSDT-aggTrades-2026-12-13.zip` | EDENUSDT-aggTrades-2026-12-13.csv | 6,755,883 | 424,713 | `a56d538f406e` |
| Target | EDEN (OPENEDEN) | 2026-12-13 | spot | klines/1m | EDENBNB | HTTP 404 (NoSuchKey) | `binance/spot/klines/EDENBNB/1m/EDENBNB-1m-2026-12-13.zip` | — | — | — | — |
| Target | EDEN (OPENEDEN) | 2026-12-13 | spot | klines/1m | EDENFDUSD | HTTP 404 (NoSuchKey) | `binance/spot/klines/EDENFDUSD/1m/EDENFDUSD-1m-2026-12-13.zip` | — | — | — | — |
| Target | EDEN (OPENEDEN) | 2026-12-13 | spot | klines/1m | EDENTRY | downloaded | `binance/spot/klines/EDENTRY/1m/EDENTRY-1m-2026-12-13.zip` | EDENTRY-1m-2026-12-13.csv | 59,964 | 1,440 | `69dfd25b8812` |
| Target | EDEN (OPENEDEN) | 2026-12-13 | spot | klines/1m | EDENUSDC | downloaded | `binance/spot/klines/EDENUSDC/1m/EDENUSDC-1m-2026-12-13.zip` | EDENUSDC-1m-2026-12-13.csv | 48,742 | 1,440 | `d2c6c82ccd3e` |
| Target | EDEN (OPENEDEN) | 2026-12-13 | spot | klines/1m | EDENUSDT | downloaded | `binance/spot/klines/EDENUSDT/1m/EDENUSDT-1m-2026-12-13.zip` | EDENUSDT-1m-2026-12-13.csv | 63,358 | 1,440 | `5593f1a09561` |
| Target | FRAX | 2026-12-13 | futures/um | aggTrades | FRAXUSDT | downloaded | `binance/futures/um/aggTrades/FRAXUSDT/FRAXUSDT-aggTrades-2026-12-13.zip` | FRAXUSDT-aggTrades-2026-12-13.csv | 63,235 | 4,399 | `52c079583981` |
| Target | FRAX | 2026-12-13 | futures/um | bookDepth | FRAXUSDT | downloaded | `binance/futures/um/bookDepth/FRAXUSDT/FRAXUSDT-bookDepth-2026-12-13.zip` | FRAXUSDT-bookDepth-2026-12-13.csv | 432,341 | 34,560 | `0b1f2794f1f2` |
| Target | FRAX | 2026-12-13 | futures/um | klines/1m | FRAXUSDT | downloaded | `binance/futures/um/klines/FRAXUSDT/1m/FRAXUSDT-1m-2026-12-13.zip` | FRAXUSDT-1m-2026-12-13.csv | 29,532 | 1,440 | `5d0827a976b2` |
| Target | FRAX | 2026-12-13 | spot | aggTrades | FRAXUSDT | downloaded | `binance/spot/aggTrades/FRAXUSDT/FRAXUSDT-aggTrades-2026-12-13.zip` | FRAXUSDT-aggTrades-2026-12-13.csv | 8,775 | 594 | `54b03284922f` |
| Target | FRAX | 2026-12-13 | spot | klines/1m | FRAXUSDT | downloaded | `binance/spot/klines/FRAXUSDT/1m/FRAXUSDT-1m-2026-12-13.zip` | FRAXUSDT-1m-2026-12-13.csv | 12,295 | 1,440 | `fc8994e800f8` |
| Target | NOT | 2026-12-13 | futures/um | aggTrades | NOTUSDT | downloaded | `binance/futures/um/aggTrades/NOTUSDT/NOTUSDT-aggTrades-2026-12-13.zip` | NOTUSDT-aggTrades-2026-12-13.csv | 169,991 | 10,608 | `626c2ae0e303` |
| Target | NOT | 2026-12-13 | futures/um | bookDepth | NOTUSDT | downloaded | `binance/futures/um/bookDepth/NOTUSDT/NOTUSDT-bookDepth-2026-12-13.zip` | NOTUSDT-bookDepth-2026-12-13.csv | 584,679 | 34,560 | `1a3139e6ccdb` |
| Target | NOT | 2026-12-13 | futures/um | klines/1m | NOTUSDT | downloaded | `binance/futures/um/klines/NOTUSDT/1m/NOTUSDT-1m-2026-12-13.zip` | NOTUSDT-1m-2026-12-13.csv | 44,486 | 1,440 | `5af54435aa40` |
| Target | NOT | 2026-12-13 | spot | aggTrades | NOTBNB | HTTP 404 (NoSuchKey) | `binance/spot/aggTrades/NOTBNB/NOTBNB-aggTrades-2026-12-13.zip` | — | — | — | — |
| Target | NOT | 2026-12-13 | spot | aggTrades | NOTBRL | HTTP 404 (NoSuchKey) | `binance/spot/aggTrades/NOTBRL/NOTBRL-aggTrades-2026-12-13.zip` | — | — | — | — |
| Target | NOT | 2026-12-13 | spot | aggTrades | NOTEUR | HTTP 404 (NoSuchKey) | `binance/spot/aggTrades/NOTEUR/NOTEUR-aggTrades-2026-12-13.zip` | — | — | — | — |
| Target | NOT | 2026-12-13 | spot | aggTrades | NOTFDUSD | HTTP 404 (NoSuchKey) | `binance/spot/aggTrades/NOTFDUSD/NOTFDUSD-aggTrades-2026-12-13.zip` | — | — | — | — |
| Target | NOT | 2026-12-13 | spot | aggTrades | NOTTRY | downloaded | `binance/spot/aggTrades/NOTTRY/NOTTRY-aggTrades-2026-12-13.zip` | NOTTRY-aggTrades-2026-12-13.csv | 1,527 | 76 | `c6fe849d09c8` |
| Target | NOT | 2026-12-13 | spot | aggTrades | NOTUSDC | downloaded | `binance/spot/aggTrades/NOTUSDC/NOTUSDC-aggTrades-2026-12-13.zip` | NOTUSDC-aggTrades-2026-12-13.csv | 1,725 | 88 | `f68a439b22e3` |
| Target | NOT | 2026-12-13 | spot | aggTrades | NOTUSDT | downloaded | `binance/spot/aggTrades/NOTUSDT/NOTUSDT-aggTrades-2026-12-13.zip` | NOTUSDT-aggTrades-2026-12-13.csv | 75,240 | 4,421 | `be0aaf2f6d96` |
| Target | NOT | 2026-12-13 | spot | klines/1m | NOTBNB | HTTP 404 (NoSuchKey) | `binance/spot/klines/NOTBNB/1m/NOTBNB-1m-2026-12-13.zip` | — | — | — | — |
| Target | NOT | 2026-12-13 | spot | klines/1m | NOTBRL | HTTP 404 (NoSuchKey) | `binance/spot/klines/NOTBRL/1m/NOTBRL-1m-2026-12-13.zip` | — | — | — | — |
| Target | NOT | 2026-12-13 | spot | klines/1m | NOTEUR | HTTP 404 (NoSuchKey) | `binance/spot/klines/NOTEUR/1m/NOTEUR-1m-2026-12-13.zip` | — | — | — | — |
| Target | NOT | 2026-12-13 | spot | klines/1m | NOTFDUSD | HTTP 404 (NoSuchKey) | `binance/spot/klines/NOTFDUSD/1m/NOTFDUSD-1m-2026-12-13.zip` | — | — | — | — |
| Target | NOT | 2026-12-13 | spot | klines/1m | NOTTRY | downloaded | `binance/spot/klines/NOTTRY/1m/NOTTRY-1m-2026-12-13.zip` | NOTTRY-1m-2026-12-13.csv | 10,133 | 1,440 | `4e6ccba43491` |
| Target | NOT | 2026-12-13 | spot | klines/1m | NOTUSDC | downloaded | `binance/spot/klines/NOTUSDC/1m/NOTUSDC-1m-2026-12-13.zip` | NOTUSDC-1m-2026-12-13.csv | 10,626 | 1,440 | `c72b2c5fdd22` |
| Target | NOT | 2026-12-13 | spot | klines/1m | NOTUSDT | downloaded | `binance/spot/klines/NOTUSDT/1m/NOTUSDT-1m-2026-12-13.zip` | NOTUSDT-1m-2026-12-13.csv | 26,063 | 1,440 | `4a44471d5c46` |
| Target | POWER | 2026-12-13 | futures/um | aggTrades | POWERUSDT | downloaded | `binance/futures/um/aggTrades/POWERUSDT/POWERUSDT-aggTrades-2026-12-13.zip` | POWERUSDT-aggTrades-2026-12-13.csv | 34,788,342 | 2,725,659 | `8888b8f65146` |
| Target | POWER | 2026-12-13 | futures/um | bookDepth | POWERUSDT | downloaded | `binance/futures/um/bookDepth/POWERUSDT/POWERUSDT-bookDepth-2026-12-13.zip` | POWERUSDT-bookDepth-2026-12-13.csv | 515,380 | 34,560 | `72c9ecea7d15` |
| Target | POWER | 2026-12-13 | futures/um | klines/1m | POWERUSDT | downloaded | `binance/futures/um/klines/POWERUSDT/1m/POWERUSDT-1m-2026-12-13.zip` | POWERUSDT-1m-2026-12-13.csv | 61,229 | 1,440 | `1290574df371` |
| Target | SENT | 2026-12-13 | futures/um | aggTrades | SENTUSDT | downloaded | `binance/futures/um/aggTrades/SENTUSDT/SENTUSDT-aggTrades-2026-12-13.zip` | SENTUSDT-aggTrades-2026-12-13.csv | 462,847 | 30,785 | `0122a623e2e2` |
| Target | SENT | 2026-12-13 | futures/um | bookDepth | SENTUSDT | downloaded | `binance/futures/um/bookDepth/SENTUSDT/SENTUSDT-bookDepth-2026-12-13.zip` | SENTUSDT-bookDepth-2026-12-13.csv | 521,148 | 34,560 | `3d051e4a3796` |
| Target | SENT | 2026-12-13 | futures/um | klines/1m | SENTUSDT | downloaded | `binance/futures/um/klines/SENTUSDT/1m/SENTUSDT-1m-2026-12-13.zip` | SENTUSDT-1m-2026-12-13.csv | 48,260 | 1,440 | `08c254dbd4c1` |
| Target | SENT | 2026-12-13 | spot | aggTrades | SENTTRY | downloaded | `binance/spot/aggTrades/SENTTRY/SENTTRY-aggTrades-2026-12-13.zip` | SENTTRY-aggTrades-2026-12-13.csv | 79,003 | 5,169 | `d07633d12f4c` |
| Target | SENT | 2026-12-13 | spot | aggTrades | SENTUSDC | downloaded | `binance/spot/aggTrades/SENTUSDC/SENTUSDC-aggTrades-2026-12-13.zip` | SENTUSDC-aggTrades-2026-12-13.csv | 9,903 | 576 | `e2051412e978` |
| Target | SENT | 2026-12-13 | spot | aggTrades | SENTUSDT | downloaded | `binance/spot/aggTrades/SENTUSDT/SENTUSDT-aggTrades-2026-12-13.zip` | SENTUSDT-aggTrades-2026-12-13.csv | 275,503 | 16,720 | `6f1160e194ed` |
| Target | SENT | 2026-12-13 | spot | klines/1m | SENTTRY | downloaded | `binance/spot/klines/SENTTRY/1m/SENTTRY-1m-2026-12-13.zip` | SENTTRY-1m-2026-12-13.csv | 28,124 | 1,440 | `5839fcb443f2` |
| Target | SENT | 2026-12-13 | spot | klines/1m | SENTUSDC | downloaded | `binance/spot/klines/SENTUSDC/1m/SENTUSDC-1m-2026-12-13.zip` | SENTUSDC-1m-2026-12-13.csv | 15,505 | 1,440 | `164b71c921d2` |
| Target | SENT | 2026-12-13 | spot | klines/1m | SENTUSDT | downloaded | `binance/spot/klines/SENTUSDT/1m/SENTUSDT-1m-2026-12-13.zip` | SENTUSDT-1m-2026-12-13.csv | 43,060 | 1,440 | `dc93fa84e3df` |
| Control | 1000SHIB | 2026-12-13 | futures/um | aggTrades | 1000SHIBUSDT | downloaded | `binance/futures/um/aggTrades/1000SHIBUSDT/1000SHIBUSDT-aggTrades-2026-12-13.zip` | 1000SHIBUSDT-aggTrades-2026-12-13.csv | 435,783 | 27,818 | `0997ee84a513` |
| Control | 1000SHIB | 2026-12-13 | futures/um | bookDepth | 1000SHIBUSDT | downloaded | `binance/futures/um/bookDepth/1000SHIBUSDT/1000SHIBUSDT-bookDepth-2026-12-13.zip` | 1000SHIBUSDT-bookDepth-2026-12-13.csv | 592,782 | 34,560 | `33c1b2d23938` |
| Control | 1000SHIB | 2026-12-13 | futures/um | klines/1m | 1000SHIBUSDT | downloaded | `binance/futures/um/klines/1000SHIBUSDT/1m/1000SHIBUSDT-1m-2026-12-13.zip` | 1000SHIBUSDT-1m-2026-12-13.csv | 49,234 | 1,440 | `2d2501e13aa0` |
| Control | 1000SHIB | 2026-12-13 | spot | aggTrades | 1000SHIBUSDT | HTTP 404 (NoSuchKey) | `binance/spot/aggTrades/1000SHIBUSDT/1000SHIBUSDT-aggTrades-2026-12-13.zip` | — | — | — | — |
| Control | 1000SHIB | 2026-12-13 | spot | klines/1m | 1000SHIBUSDT | HTTP 404 (NoSuchKey) | `binance/spot/klines/1000SHIBUSDT/1m/1000SHIBUSDT-1m-2026-12-13.zip` | — | — | — | — |
| Control | A | 2026-12-13 | futures/um | aggTrades | AUSDT | downloaded | `binance/futures/um/aggTrades/AUSDT/AUSDT-aggTrades-2026-12-13.zip` | AUSDT-aggTrades-2026-12-13.csv | 156,666 | 10,635 | `49c57b53d578` |
| Control | A | 2026-12-13 | futures/um | bookDepth | AUSDT | downloaded | `binance/futures/um/bookDepth/AUSDT/AUSDT-bookDepth-2026-12-13.zip` | AUSDT-bookDepth-2026-12-13.csv | 507,674 | 34,560 | `cac619ed7363` |
| Control | A | 2026-12-13 | futures/um | klines/1m | AUSDT | downloaded | `binance/futures/um/klines/AUSDT/1m/AUSDT-1m-2026-12-13.zip` | AUSDT-1m-2026-12-13.csv | 40,338 | 1,440 | `c6483053791b` |
| Control | A | 2026-12-13 | spot | aggTrades | AUSDT | downloaded | `binance/spot/aggTrades/AUSDT/AUSDT-aggTrades-2026-12-13.zip` | AUSDT-aggTrades-2026-12-13.csv | 23,343 | 1,538 | `81f880a89958` |
| Control | A | 2026-12-13 | spot | klines/1m | AUSDT | downloaded | `binance/spot/klines/AUSDT/1m/AUSDT-1m-2026-12-13.zip` | AUSDT-1m-2026-12-13.csv | 16,690 | 1,440 | `dc8b7984325f` |
| Control | ASTER | 2026-12-13 | futures/um | aggTrades | ASTERUSDT | downloaded | `binance/futures/um/aggTrades/ASTERUSDT/ASTERUSDT-aggTrades-2026-12-13.zip` | ASTERUSDT-aggTrades-2026-12-13.csv | 648,298 | 45,563 | `0e58fc9ccc1c` |
| Control | ASTER | 2026-12-13 | futures/um | bookDepth | ASTERUSDT | downloaded | `binance/futures/um/bookDepth/ASTERUSDT/ASTERUSDT-bookDepth-2026-12-13.zip` | ASTERUSDT-bookDepth-2026-12-13.csv | 500,935 | 34,560 | `27fd89ffec41` |
| Control | ASTER | 2026-12-13 | futures/um | klines/1m | ASTERUSDT | downloaded | `binance/futures/um/klines/ASTERUSDT/1m/ASTERUSDT-1m-2026-12-13.zip` | ASTERUSDT-1m-2026-12-13.csv | 46,204 | 1,440 | `e018aba064ec` |
| Control | ASTER | 2026-12-13 | spot | aggTrades | ASTERUSDT | downloaded | `binance/spot/aggTrades/ASTERUSDT/ASTERUSDT-aggTrades-2026-12-13.zip` | ASTERUSDT-aggTrades-2026-12-13.csv | 362,725 | 23,008 | `4f31dedbbe35` |
| Control | ASTER | 2026-12-13 | spot | klines/1m | ASTERUSDT | downloaded | `binance/spot/klines/ASTERUSDT/1m/ASTERUSDT-1m-2026-12-13.zip` | ASTERUSDT-1m-2026-12-13.csv | 46,401 | 1,440 | `8133c5301439` |
| Control | AVNT | 2026-12-13 | futures/um | aggTrades | AVNTUSDT | downloaded | `binance/futures/um/aggTrades/AVNTUSDT/AVNTUSDT-aggTrades-2026-12-13.zip` | AVNTUSDT-aggTrades-2026-12-13.csv | 257,828 | 18,199 | `617403e494f9` |
| Control | AVNT | 2026-12-13 | futures/um | bookDepth | AVNTUSDT | downloaded | `binance/futures/um/bookDepth/AVNTUSDT/AVNTUSDT-bookDepth-2026-12-13.zip` | AVNTUSDT-bookDepth-2026-12-13.csv | 497,909 | 34,560 | `10f7ace91506` |
| Control | AVNT | 2026-12-13 | futures/um | klines/1m | AVNTUSDT | downloaded | `binance/futures/um/klines/AVNTUSDT/1m/AVNTUSDT-1m-2026-12-13.zip` | AVNTUSDT-1m-2026-12-13.csv | 42,870 | 1,440 | `1508188f6dad` |
| Control | AVNT | 2026-12-13 | spot | aggTrades | AVNTUSDT | downloaded | `binance/spot/aggTrades/AVNTUSDT/AVNTUSDT-aggTrades-2026-12-13.zip` | AVNTUSDT-aggTrades-2026-12-13.csv | 10,845 | 594 | `64133234f915` |
| Control | AVNT | 2026-12-13 | spot | klines/1m | AVNTUSDT | downloaded | `binance/spot/klines/AVNTUSDT/1m/AVNTUSDT-1m-2026-12-13.zip` | AVNTUSDT-1m-2026-12-13.csv | 14,659 | 1,440 | `68088902ab2f` |
| Control | BCH | 2026-12-13 | futures/um | aggTrades | BCHUSDT | downloaded | `binance/futures/um/aggTrades/BCHUSDT/BCHUSDT-aggTrades-2026-12-13.zip` | BCHUSDT-aggTrades-2026-12-13.csv | 920,426 | 61,065 | `295d7338fa8b` |
| Control | BCH | 2026-12-13 | futures/um | bookDepth | BCHUSDT | downloaded | `binance/futures/um/bookDepth/BCHUSDT/BCHUSDT-bookDepth-2026-12-13.zip` | BCHUSDT-bookDepth-2026-12-13.csv | 554,566 | 34,560 | `035989a799f7` |
| Control | BCH | 2026-12-13 | futures/um | klines/1m | BCHUSDT | downloaded | `binance/futures/um/klines/BCHUSDT/1m/BCHUSDT-1m-2026-12-13.zip` | BCHUSDT-1m-2026-12-13.csv | 51,224 | 1,440 | `cbb8c1948028` |
| Control | BCH | 2026-12-13 | spot | aggTrades | BCHUSDT | downloaded | `binance/spot/aggTrades/BCHUSDT/BCHUSDT-aggTrades-2026-12-13.zip` | BCHUSDT-aggTrades-2026-12-13.csv | 111,792 | 6,226 | `b0a3da5df964` |
| Control | BCH | 2026-12-13 | spot | klines/1m | BCHUSDT | downloaded | `binance/spot/klines/BCHUSDT/1m/BCHUSDT-1m-2026-12-13.zip` | BCHUSDT-1m-2026-12-13.csv | 37,227 | 1,440 | `ebf94ada5627` |
| Control | C | 2026-12-13 | futures/um | aggTrades | CUSDT | downloaded | `binance/futures/um/aggTrades/CUSDT/CUSDT-aggTrades-2026-12-13.zip` | CUSDT-aggTrades-2026-12-13.csv | 145,148 | 10,275 | `cc4fb6dc29d1` |
| Control | C | 2026-12-13 | futures/um | bookDepth | CUSDT | downloaded | `binance/futures/um/bookDepth/CUSDT/CUSDT-bookDepth-2026-12-13.zip` | CUSDT-bookDepth-2026-12-13.csv | 486,145 | 34,560 | `ca1f0b03f6a3` |
| Control | C | 2026-12-13 | futures/um | klines/1m | CUSDT | downloaded | `binance/futures/um/klines/CUSDT/1m/CUSDT-1m-2026-12-13.zip` | CUSDT-1m-2026-12-13.csv | 38,626 | 1,440 | `dbfa4273f627` |
| Control | C | 2026-12-13 | spot | aggTrades | CUSDT | downloaded | `binance/spot/aggTrades/CUSDT/CUSDT-aggTrades-2026-12-13.zip` | CUSDT-aggTrades-2026-12-13.csv | 10,825 | 629 | `fd4129b25239` |
| Control | C | 2026-12-13 | spot | klines/1m | CUSDT | downloaded | `binance/spot/klines/CUSDT/1m/CUSDT-1m-2026-12-13.zip` | CUSDT-1m-2026-12-13.csv | 14,128 | 1,440 | `a291875347c4` |
| Control | CAKE | 2026-12-13 | futures/um | aggTrades | CAKEUSDT | downloaded | `binance/futures/um/aggTrades/CAKEUSDT/CAKEUSDT-aggTrades-2026-12-13.zip` | CAKEUSDT-aggTrades-2026-12-13.csv | 691,456 | 52,556 | `cbda15f8ef13` |
| Control | CAKE | 2026-12-13 | futures/um | bookDepth | CAKEUSDT | downloaded | `binance/futures/um/bookDepth/CAKEUSDT/CAKEUSDT-bookDepth-2026-12-13.zip` | CAKEUSDT-bookDepth-2026-12-13.csv | 479,970 | 34,560 | `7bbecf987d0f` |
| Control | CAKE | 2026-12-13 | futures/um | klines/1m | CAKEUSDT | downloaded | `binance/futures/um/klines/CAKEUSDT/1m/CAKEUSDT-1m-2026-12-13.zip` | CAKEUSDT-1m-2026-12-13.csv | 45,611 | 1,440 | `6788e848f5bf` |
| Control | CAKE | 2026-12-13 | spot | aggTrades | CAKEUSDT | downloaded | `binance/spot/aggTrades/CAKEUSDT/CAKEUSDT-aggTrades-2026-12-13.zip` | CAKEUSDT-aggTrades-2026-12-13.csv | 189,792 | 11,414 | `6c126ce4d8d2` |
| Control | CAKE | 2026-12-13 | spot | klines/1m | CAKEUSDT | downloaded | `binance/spot/klines/CAKEUSDT/1m/CAKEUSDT-1m-2026-12-13.zip` | CAKEUSDT-1m-2026-12-13.csv | 39,114 | 1,440 | `c76485a8bd67` |
| Control | ENJ | 2026-12-13 | futures/um | aggTrades | ENJUSDT | downloaded | `binance/futures/um/aggTrades/ENJUSDT/ENJUSDT-aggTrades-2026-12-13.zip` | ENJUSDT-aggTrades-2026-12-13.csv | 118,909 | 7,815 | `60da6aba47d9` |
| Control | ENJ | 2026-12-13 | futures/um | bookDepth | ENJUSDT | downloaded | `binance/futures/um/bookDepth/ENJUSDT/ENJUSDT-bookDepth-2026-12-13.zip` | ENJUSDT-bookDepth-2026-12-13.csv | 511,033 | 34,560 | `c2a079d2c593` |
| Control | ENJ | 2026-12-13 | futures/um | klines/1m | ENJUSDT | downloaded | `binance/futures/um/klines/ENJUSDT/1m/ENJUSDT-1m-2026-12-13.zip` | ENJUSDT-1m-2026-12-13.csv | 36,677 | 1,440 | `1260a39c2adc` |
| Control | ENJ | 2026-12-13 | spot | aggTrades | ENJUSDT | downloaded | `binance/spot/aggTrades/ENJUSDT/ENJUSDT-aggTrades-2026-12-13.zip` | ENJUSDT-aggTrades-2026-12-13.csv | 65,766 | 3,831 | `50f84203815d` |
| Control | ENJ | 2026-12-13 | spot | klines/1m | ENJUSDT | downloaded | `binance/spot/klines/ENJUSDT/1m/ENJUSDT-1m-2026-12-13.zip` | ENJUSDT-1m-2026-12-13.csv | 30,160 | 1,440 | `3baaf38f9ae5` |
| Control | GAS | 2026-12-13 | futures/um | aggTrades | GASUSDT | downloaded | `binance/futures/um/aggTrades/GASUSDT/GASUSDT-aggTrades-2026-12-13.zip` | GASUSDT-aggTrades-2026-12-13.csv | 99,482 | 7,194 | `5d900103e711` |
| Control | GAS | 2026-12-13 | futures/um | bookDepth | GASUSDT | downloaded | `binance/futures/um/bookDepth/GASUSDT/GASUSDT-bookDepth-2026-12-13.zip` | GASUSDT-bookDepth-2026-12-13.csv | 454,608 | 34,560 | `4eaa8f31d2f2` |
| Control | GAS | 2026-12-13 | futures/um | klines/1m | GASUSDT | downloaded | `binance/futures/um/klines/GASUSDT/1m/GASUSDT-1m-2026-12-13.zip` | GASUSDT-1m-2026-12-13.csv | 30,970 | 1,440 | `702db31ca61f` |
| Control | GAS | 2026-12-13 | spot | aggTrades | GASUSDT | downloaded | `binance/spot/aggTrades/GASUSDT/GASUSDT-aggTrades-2026-12-13.zip` | GASUSDT-aggTrades-2026-12-13.csv | 14,166 | 857 | `090058ec10b5` |
| Control | GAS | 2026-12-13 | spot | klines/1m | GASUSDT | downloaded | `binance/spot/klines/GASUSDT/1m/GASUSDT-1m-2026-12-13.zip` | GASUSDT-1m-2026-12-13.csv | 15,571 | 1,440 | `30520575f23b` |
| Control | HIVE | 2026-12-13 | futures/um | aggTrades | HIVEUSDT | downloaded | `binance/futures/um/aggTrades/HIVEUSDT/HIVEUSDT-aggTrades-2026-12-13.zip` | HIVEUSDT-aggTrades-2026-12-13.csv | 172,621 | 11,519 | `6eb48408b97d` |
| Control | HIVE | 2026-12-13 | futures/um | bookDepth | HIVEUSDT | downloaded | `binance/futures/um/bookDepth/HIVEUSDT/HIVEUSDT-bookDepth-2026-12-13.zip` | HIVEUSDT-bookDepth-2026-12-13.csv | 499,283 | 34,560 | `337758a4f493` |
| Control | HIVE | 2026-12-13 | futures/um | klines/1m | HIVEUSDT | downloaded | `binance/futures/um/klines/HIVEUSDT/1m/HIVEUSDT-1m-2026-12-13.zip` | HIVEUSDT-1m-2026-12-13.csv | 39,503 | 1,440 | `f718aa95535b` |
| Control | HIVE | 2026-12-13 | spot | aggTrades | HIVEUSDT | downloaded | `binance/spot/aggTrades/HIVEUSDT/HIVEUSDT-aggTrades-2026-12-13.zip` | HIVEUSDT-aggTrades-2026-12-13.csv | 26,864 | 1,811 | `10a4dcfb32a3` |
| Control | HIVE | 2026-12-13 | spot | klines/1m | HIVEUSDT | downloaded | `binance/spot/klines/HIVEUSDT/1m/HIVEUSDT-1m-2026-12-13.zip` | HIVEUSDT-1m-2026-12-13.csv | 15,011 | 1,440 | `3709407ac662` |
| Control | ID | 2026-12-13 | futures/um | aggTrades | IDUSDT | downloaded | `binance/futures/um/aggTrades/IDUSDT/IDUSDT-aggTrades-2026-12-13.zip` | IDUSDT-aggTrades-2026-12-13.csv | 79,702 | 5,034 | `f897433ac318` |
| Control | ID | 2026-12-13 | futures/um | bookDepth | IDUSDT | downloaded | `binance/futures/um/bookDepth/IDUSDT/IDUSDT-bookDepth-2026-12-13.zip` | IDUSDT-bookDepth-2026-12-13.csv | 500,754 | 34,560 | `7b85e7887f07` |
| Control | ID | 2026-12-13 | futures/um | klines/1m | IDUSDT | downloaded | `binance/futures/um/klines/IDUSDT/1m/IDUSDT-1m-2026-12-13.zip` | IDUSDT-1m-2026-12-13.csv | 35,689 | 1,440 | `0d19f1b3403c` |
| Control | ID | 2026-12-13 | spot | aggTrades | IDUSDT | downloaded | `binance/spot/aggTrades/IDUSDT/IDUSDT-aggTrades-2026-12-13.zip` | IDUSDT-aggTrades-2026-12-13.csv | 11,839 | 836 | `f8017e49bf6a` |
| Control | ID | 2026-12-13 | spot | klines/1m | IDUSDT | downloaded | `binance/spot/klines/IDUSDT/1m/IDUSDT-1m-2026-12-13.zip` | IDUSDT-1m-2026-12-13.csv | 12,128 | 1,440 | `cc425df00a46` |
| Control | IOST | 2026-12-13 | futures/um | aggTrades | IOSTUSDT | downloaded | `binance/futures/um/aggTrades/IOSTUSDT/IOSTUSDT-aggTrades-2026-12-13.zip` | IOSTUSDT-aggTrades-2026-12-13.csv | 406,307 | 26,998 | `8924233ce08e` |
| Control | IOST | 2026-12-13 | futures/um | bookDepth | IOSTUSDT | downloaded | `binance/futures/um/bookDepth/IOSTUSDT/IOSTUSDT-bookDepth-2026-12-13.zip` | IOSTUSDT-bookDepth-2026-12-13.csv | 579,425 | 34,560 | `4176476d2d1d` |
| Control | IOST | 2026-12-13 | futures/um | klines/1m | IOSTUSDT | downloaded | `binance/futures/um/klines/IOSTUSDT/1m/IOSTUSDT-1m-2026-12-13.zip` | IOSTUSDT-1m-2026-12-13.csv | 49,919 | 1,440 | `116870ebc8d7` |
| Control | IOST | 2026-12-13 | spot | aggTrades | IOSTUSDT | downloaded | `binance/spot/aggTrades/IOSTUSDT/IOSTUSDT-aggTrades-2026-12-13.zip` | IOSTUSDT-aggTrades-2026-12-13.csv | 15,621 | 910 | `094a794656b7` |
| Control | IOST | 2026-12-13 | spot | klines/1m | IOSTUSDT | downloaded | `binance/spot/klines/IOSTUSDT/1m/IOSTUSDT-1m-2026-12-13.zip` | IOSTUSDT-1m-2026-12-13.csv | 17,326 | 1,440 | `6dcaef87bdd2` |
| Control | JST | 2026-12-13 | futures/um | aggTrades | JSTUSDT | downloaded | `binance/futures/um/aggTrades/JSTUSDT/JSTUSDT-aggTrades-2026-12-13.zip` | JSTUSDT-aggTrades-2026-12-13.csv | 502,709 | 36,752 | `d174eb87b7c2` |
| Control | JST | 2026-12-13 | futures/um | bookDepth | JSTUSDT | downloaded | `binance/futures/um/bookDepth/JSTUSDT/JSTUSDT-bookDepth-2026-12-13.zip` | JSTUSDT-bookDepth-2026-12-13.csv | 509,263 | 34,560 | `620713ff4d0b` |
| Control | JST | 2026-12-13 | futures/um | klines/1m | JSTUSDT | downloaded | `binance/futures/um/klines/JSTUSDT/1m/JSTUSDT-1m-2026-12-13.zip` | JSTUSDT-1m-2026-12-13.csv | 47,995 | 1,440 | `b9878a3c329f` |
| Control | JST | 2026-12-13 | spot | aggTrades | JSTUSDT | downloaded | `binance/spot/aggTrades/JSTUSDT/JSTUSDT-aggTrades-2026-12-13.zip` | JSTUSDT-aggTrades-2026-12-13.csv | 403,091 | 23,684 | `308242a6a0bd` |
| Control | JST | 2026-12-13 | spot | klines/1m | JSTUSDT | downloaded | `binance/spot/klines/JSTUSDT/1m/JSTUSDT-1m-2026-12-13.zip` | JSTUSDT-1m-2026-12-13.csv | 47,249 | 1,440 | `c08bca105728` |
| Control | KAVA | 2026-12-13 | futures/um | aggTrades | KAVAUSDT | downloaded | `binance/futures/um/aggTrades/KAVAUSDT/KAVAUSDT-aggTrades-2026-12-13.zip` | KAVAUSDT-aggTrades-2026-12-13.csv | 342,252 | 22,163 | `3d048621120d` |
| Control | KAVA | 2026-12-13 | futures/um | bookDepth | KAVAUSDT | downloaded | `binance/futures/um/bookDepth/KAVAUSDT/KAVAUSDT-bookDepth-2026-12-13.zip` | KAVAUSDT-bookDepth-2026-12-13.csv | 548,211 | 34,560 | `05de670d3aa8` |
| Control | KAVA | 2026-12-13 | futures/um | klines/1m | KAVAUSDT | downloaded | `binance/futures/um/klines/KAVAUSDT/1m/KAVAUSDT-1m-2026-12-13.zip` | KAVAUSDT-1m-2026-12-13.csv | 47,364 | 1,440 | `91dd3588fb44` |
| Control | KAVA | 2026-12-13 | spot | aggTrades | KAVAUSDT | downloaded | `binance/spot/aggTrades/KAVAUSDT/KAVAUSDT-aggTrades-2026-12-13.zip` | KAVAUSDT-aggTrades-2026-12-13.csv | 63,172 | 3,766 | `2b59b4789327` |
| Control | KAVA | 2026-12-13 | spot | klines/1m | KAVAUSDT | downloaded | `binance/spot/klines/KAVAUSDT/1m/KAVAUSDT-1m-2026-12-13.zip` | KAVAUSDT-1m-2026-12-13.csv | 24,237 | 1,440 | `57015974c873` |
| Control | KNC | 2026-12-13 | futures/um | aggTrades | KNCUSDT | downloaded | `binance/futures/um/aggTrades/KNCUSDT/KNCUSDT-aggTrades-2026-12-13.zip` | KNCUSDT-aggTrades-2026-12-13.csv | 43,492 | 2,941 | `2a90a48d7450` |
| Control | KNC | 2026-12-13 | futures/um | bookDepth | KNCUSDT | downloaded | `binance/futures/um/bookDepth/KNCUSDT/KNCUSDT-bookDepth-2026-12-13.zip` | KNCUSDT-bookDepth-2026-12-13.csv | 439,683 | 34,560 | `fa12407e3cce` |
| Control | KNC | 2026-12-13 | futures/um | klines/1m | KNCUSDT | downloaded | `binance/futures/um/klines/KNCUSDT/1m/KNCUSDT-1m-2026-12-13.zip` | KNCUSDT-1m-2026-12-13.csv | 24,064 | 1,440 | `85aa49405cd0` |
| Control | KNC | 2026-12-13 | spot | aggTrades | KNCUSDT | downloaded | `binance/spot/aggTrades/KNCUSDT/KNCUSDT-aggTrades-2026-12-13.zip` | KNCUSDT-aggTrades-2026-12-13.csv | 13,919 | 881 | `a444d62d38ae` |
| Control | KNC | 2026-12-13 | spot | klines/1m | KNCUSDT | downloaded | `binance/spot/klines/KNCUSDT/1m/KNCUSDT-1m-2026-12-13.zip` | KNCUSDT-1m-2026-12-13.csv | 12,760 | 1,440 | `9bd35381357f` |
| Control | LAYER | 2026-12-13 | futures/um | aggTrades | LAYERUSDT | downloaded | `binance/futures/um/aggTrades/LAYERUSDT/LAYERUSDT-aggTrades-2026-12-13.zip` | LAYERUSDT-aggTrades-2026-12-13.csv | 100,057 | 6,358 | `fc14db2b463c` |
| Control | LAYER | 2026-12-13 | futures/um | bookDepth | LAYERUSDT | downloaded | `binance/futures/um/bookDepth/LAYERUSDT/LAYERUSDT-bookDepth-2026-12-13.zip` | LAYERUSDT-bookDepth-2026-12-13.csv | 536,184 | 34,560 | `c4ad39bb753f` |
| Control | LAYER | 2026-12-13 | futures/um | klines/1m | LAYERUSDT | downloaded | `binance/futures/um/klines/LAYERUSDT/1m/LAYERUSDT-1m-2026-12-13.zip` | LAYERUSDT-1m-2026-12-13.csv | 39,198 | 1,440 | `dfe0648df8b3` |
| Control | LAYER | 2026-12-13 | spot | aggTrades | LAYERUSDT | downloaded | `binance/spot/aggTrades/LAYERUSDT/LAYERUSDT-aggTrades-2026-12-13.zip` | LAYERUSDT-aggTrades-2026-12-13.csv | 7,845 | 437 | `07c39ad75924` |
| Control | LAYER | 2026-12-13 | spot | klines/1m | LAYERUSDT | downloaded | `binance/spot/klines/LAYERUSDT/1m/LAYERUSDT-1m-2026-12-13.zip` | LAYERUSDT-1m-2026-12-13.csv | 13,611 | 1,440 | `2345008869c5` |
| Control | MOVE | 2026-12-13 | futures/um | aggTrades | MOVEUSDT | downloaded | `binance/futures/um/aggTrades/MOVEUSDT/MOVEUSDT-aggTrades-2026-12-13.zip` | MOVEUSDT-aggTrades-2026-12-13.csv | 193,312 | 12,435 | `d6228c55bfdd` |
| Control | MOVE | 2026-12-13 | futures/um | bookDepth | MOVEUSDT | downloaded | `binance/futures/um/bookDepth/MOVEUSDT/MOVEUSDT-bookDepth-2026-12-13.zip` | MOVEUSDT-bookDepth-2026-12-13.csv | 533,751 | 34,560 | `0a7558276984` |
| Control | MOVE | 2026-12-13 | futures/um | klines/1m | MOVEUSDT | downloaded | `binance/futures/um/klines/MOVEUSDT/1m/MOVEUSDT-1m-2026-12-13.zip` | MOVEUSDT-1m-2026-12-13.csv | 44,707 | 1,440 | `6f86bc605d07` |
| Control | MOVE | 2026-12-13 | spot | aggTrades | MOVEUSDT | downloaded | `binance/spot/aggTrades/MOVEUSDT/MOVEUSDT-aggTrades-2026-12-13.zip` | MOVEUSDT-aggTrades-2026-12-13.csv | 17,809 | 988 | `a072351d2b75` |
| Control | MOVE | 2026-12-13 | spot | klines/1m | MOVEUSDT | downloaded | `binance/spot/klines/MOVEUSDT/1m/MOVEUSDT-1m-2026-12-13.zip` | MOVEUSDT-1m-2026-12-13.csv | 17,110 | 1,440 | `14a73bedfa71` |
| Control | ONT | 2026-12-13 | futures/um | aggTrades | ONTUSDT | downloaded | `binance/futures/um/aggTrades/ONTUSDT/ONTUSDT-aggTrades-2026-12-13.zip` | ONTUSDT-aggTrades-2026-12-13.csv | 88,586 | 5,665 | `36dced7aac5b` |
| Control | ONT | 2026-12-13 | futures/um | bookDepth | ONTUSDT | downloaded | `binance/futures/um/bookDepth/ONTUSDT/ONTUSDT-bookDepth-2026-12-13.zip` | ONTUSDT-bookDepth-2026-12-13.csv | 539,617 | 34,560 | `b79ab688e60f` |
| Control | ONT | 2026-12-13 | futures/um | klines/1m | ONTUSDT | downloaded | `binance/futures/um/klines/ONTUSDT/1m/ONTUSDT-1m-2026-12-13.zip` | ONTUSDT-1m-2026-12-13.csv | 37,121 | 1,440 | `161666cf7f76` |
| Control | ONT | 2026-12-13 | spot | aggTrades | ONTUSDT | downloaded | `binance/spot/aggTrades/ONTUSDT/ONTUSDT-aggTrades-2026-12-13.zip` | ONTUSDT-aggTrades-2026-12-13.csv | 14,489 | 829 | `5aeb0dd88715` |
| Control | ONT | 2026-12-13 | spot | klines/1m | ONTUSDT | downloaded | `binance/spot/klines/ONTUSDT/1m/ONTUSDT-1m-2026-12-13.zip` | ONTUSDT-1m-2026-12-13.csv | 17,217 | 1,440 | `f2c68661d70b` |
| Control | PAXG | 2026-12-13 | futures/um | aggTrades | PAXGUSDT | downloaded | `binance/futures/um/aggTrades/PAXGUSDT/PAXGUSDT-aggTrades-2026-12-13.zip` | PAXGUSDT-aggTrades-2026-12-13.csv | 333,943 | 25,873 | `0573e7585543` |
| Control | PAXG | 2026-12-13 | futures/um | bookDepth | PAXGUSDT | downloaded | `binance/futures/um/bookDepth/PAXGUSDT/PAXGUSDT-bookDepth-2026-12-13.zip` | PAXGUSDT-bookDepth-2026-12-13.csv | 515,003 | 34,560 | `315ea4401360` |
| Control | PAXG | 2026-12-13 | futures/um | klines/1m | PAXGUSDT | downloaded | `binance/futures/um/klines/PAXGUSDT/1m/PAXGUSDT-1m-2026-12-13.zip` | PAXGUSDT-1m-2026-12-13.csv | 39,665 | 1,440 | `8bcaf8ba91f6` |
| Control | PAXG | 2026-12-13 | spot | aggTrades | PAXGUSDT | downloaded | `binance/spot/aggTrades/PAXGUSDT/PAXGUSDT-aggTrades-2026-12-13.zip` | PAXGUSDT-aggTrades-2026-12-13.csv | 366,269 | 26,606 | `7923dc093dd7` |
| Control | PAXG | 2026-12-13 | spot | klines/1m | PAXGUSDT | downloaded | `binance/spot/klines/PAXGUSDT/1m/PAXGUSDT-1m-2026-12-13.zip` | PAXGUSDT-1m-2026-12-13.csv | 36,035 | 1,440 | `65a0284cea07` |
| Control | PEOPLE | 2026-12-13 | futures/um | aggTrades | PEOPLEUSDT | downloaded | `binance/futures/um/aggTrades/PEOPLEUSDT/PEOPLEUSDT-aggTrades-2026-12-13.zip` | PEOPLEUSDT-aggTrades-2026-12-13.csv | 179,604 | 11,365 | `19b32cf50398` |
| Control | PEOPLE | 2026-12-13 | futures/um | bookDepth | PEOPLEUSDT | downloaded | `binance/futures/um/bookDepth/PEOPLEUSDT/PEOPLEUSDT-bookDepth-2026-12-13.zip` | PEOPLEUSDT-bookDepth-2026-12-13.csv | 544,857 | 34,560 | `cbec15b9f077` |
| Control | PEOPLE | 2026-12-13 | futures/um | klines/1m | PEOPLEUSDT | downloaded | `binance/futures/um/klines/PEOPLEUSDT/1m/PEOPLEUSDT-1m-2026-12-13.zip` | PEOPLEUSDT-1m-2026-12-13.csv | 45,163 | 1,440 | `c3fe24852790` |
| Control | PEOPLE | 2026-12-13 | spot | aggTrades | PEOPLEUSDT | downloaded | `binance/spot/aggTrades/PEOPLEUSDT/PEOPLEUSDT-aggTrades-2026-12-13.zip` | PEOPLEUSDT-aggTrades-2026-12-13.csv | 11,953 | 730 | `302a4028d73e` |
| Control | PEOPLE | 2026-12-13 | spot | klines/1m | PEOPLEUSDT | downloaded | `binance/spot/klines/PEOPLEUSDT/1m/PEOPLEUSDT-1m-2026-12-13.zip` | PEOPLEUSDT-1m-2026-12-13.csv | 14,454 | 1,440 | `de347fe984ff` |
| Control | POLYX | 2026-12-13 | futures/um | aggTrades | POLYXUSDT | downloaded | `binance/futures/um/aggTrades/POLYXUSDT/POLYXUSDT-aggTrades-2026-12-13.zip` | POLYXUSDT-aggTrades-2026-12-13.csv | 110,742 | 7,164 | `b977da254733` |
| Control | POLYX | 2026-12-13 | futures/um | bookDepth | POLYXUSDT | downloaded | `binance/futures/um/bookDepth/POLYXUSDT/POLYXUSDT-bookDepth-2026-12-13.zip` | POLYXUSDT-bookDepth-2026-12-13.csv | 497,040 | 34,560 | `b960929c703f` |
| Control | POLYX | 2026-12-13 | futures/um | klines/1m | POLYXUSDT | downloaded | `binance/futures/um/klines/POLYXUSDT/1m/POLYXUSDT-1m-2026-12-13.zip` | POLYXUSDT-1m-2026-12-13.csv | 36,611 | 1,440 | `a8dc0f845705` |
| Control | POLYX | 2026-12-13 | spot | aggTrades | POLYXUSDT | downloaded | `binance/spot/aggTrades/POLYXUSDT/POLYXUSDT-aggTrades-2026-12-13.zip` | POLYXUSDT-aggTrades-2026-12-13.csv | 35,441 | 2,287 | `ba2304260a1e` |
| Control | POLYX | 2026-12-13 | spot | klines/1m | POLYXUSDT | downloaded | `binance/spot/klines/POLYXUSDT/1m/POLYXUSDT-1m-2026-12-13.zip` | POLYXUSDT-1m-2026-12-13.csv | 18,138 | 1,440 | `ea517fc23fd0` |
| Control | PUNDIX | 2026-12-13 | futures/um | aggTrades | PUNDIXUSDT | downloaded | `binance/futures/um/aggTrades/PUNDIXUSDT/PUNDIXUSDT-aggTrades-2026-12-13.zip` | PUNDIXUSDT-aggTrades-2026-12-13.csv | 133,324 | 9,628 | `c2af6603cfee` |
| Control | PUNDIX | 2026-12-13 | futures/um | bookDepth | PUNDIXUSDT | downloaded | `binance/futures/um/bookDepth/PUNDIXUSDT/PUNDIXUSDT-bookDepth-2026-12-13.zip` | PUNDIXUSDT-bookDepth-2026-12-13.csv | 474,461 | 34,560 | `825b02159995` |
| Control | PUNDIX | 2026-12-13 | futures/um | klines/1m | PUNDIXUSDT | downloaded | `binance/futures/um/klines/PUNDIXUSDT/1m/PUNDIXUSDT-1m-2026-12-13.zip` | PUNDIXUSDT-1m-2026-12-13.csv | 36,052 | 1,440 | `0d96e56a5284` |
| Control | PUNDIX | 2026-12-13 | spot | aggTrades | PUNDIXUSDT | downloaded | `binance/spot/aggTrades/PUNDIXUSDT/PUNDIXUSDT-aggTrades-2026-12-13.zip` | PUNDIXUSDT-aggTrades-2026-12-13.csv | 8,649 | 473 | `167cdce8ecab` |
| Control | PUNDIX | 2026-12-13 | spot | klines/1m | PUNDIXUSDT | downloaded | `binance/spot/klines/PUNDIXUSDT/1m/PUNDIXUSDT-1m-2026-12-13.zip` | PUNDIXUSDT-1m-2026-12-13.csv | 13,168 | 1,440 | `a499f254aa7d` |
| Control | STEEM | 2026-12-13 | futures/um | aggTrades | STEEMUSDT | downloaded | `binance/futures/um/aggTrades/STEEMUSDT/STEEMUSDT-aggTrades-2026-12-13.zip` | STEEMUSDT-aggTrades-2026-12-13.csv | 137,781 | 9,244 | `fa3da5faf389` |
| Control | STEEM | 2026-12-13 | futures/um | bookDepth | STEEMUSDT | downloaded | `binance/futures/um/bookDepth/STEEMUSDT/STEEMUSDT-bookDepth-2026-12-13.zip` | STEEMUSDT-bookDepth-2026-12-13.csv | 480,266 | 34,560 | `95aa8fbcd486` |
| Control | STEEM | 2026-12-13 | futures/um | klines/1m | STEEMUSDT | downloaded | `binance/futures/um/klines/STEEMUSDT/1m/STEEMUSDT-1m-2026-12-13.zip` | STEEMUSDT-1m-2026-12-13.csv | 38,037 | 1,440 | `bae8b80bd915` |
| Control | STEEM | 2026-12-13 | spot | aggTrades | STEEMUSDT | downloaded | `binance/spot/aggTrades/STEEMUSDT/STEEMUSDT-aggTrades-2026-12-13.zip` | STEEMUSDT-aggTrades-2026-12-13.csv | 33,433 | 2,013 | `fc2a065ecede` |
| Control | STEEM | 2026-12-13 | spot | klines/1m | STEEMUSDT | downloaded | `binance/spot/klines/STEEMUSDT/1m/STEEMUSDT-1m-2026-12-13.zip` | STEEMUSDT-1m-2026-12-13.csv | 20,023 | 1,440 | `cc48de394b86` |
| Control | SUN | 2026-12-13 | futures/um | aggTrades | SUNUSDT | downloaded | `binance/futures/um/aggTrades/SUNUSDT/SUNUSDT-aggTrades-2026-12-13.zip` | SUNUSDT-aggTrades-2026-12-13.csv | 101,873 | 6,496 | `42cd8e641ddf` |
| Control | SUN | 2026-12-13 | futures/um | bookDepth | SUNUSDT | downloaded | `binance/futures/um/bookDepth/SUNUSDT/SUNUSDT-bookDepth-2026-12-13.zip` | SUNUSDT-bookDepth-2026-12-13.csv | 511,275 | 34,560 | `a7e7df80c4d1` |
| Control | SUN | 2026-12-13 | futures/um | klines/1m | SUNUSDT | downloaded | `binance/futures/um/klines/SUNUSDT/1m/SUNUSDT-1m-2026-12-13.zip` | SUNUSDT-1m-2026-12-13.csv | 36,718 | 1,440 | `bb43dfa92cdb` |
| Control | SUN | 2026-12-13 | spot | aggTrades | SUNUSDT | downloaded | `binance/spot/aggTrades/SUNUSDT/SUNUSDT-aggTrades-2026-12-13.zip` | SUNUSDT-aggTrades-2026-12-13.csv | 15,149 | 910 | `b524f7189696` |
| Control | SUN | 2026-12-13 | spot | klines/1m | SUNUSDT | downloaded | `binance/spot/klines/SUNUSDT/1m/SUNUSDT-1m-2026-12-13.zip` | SUNUSDT-1m-2026-12-13.csv | 15,237 | 1,440 | `faec103cd75c` |
| Control | TRB | 2026-12-13 | futures/um | aggTrades | TRBUSDT | downloaded | `binance/futures/um/aggTrades/TRBUSDT/TRBUSDT-aggTrades-2026-12-13.zip` | TRBUSDT-aggTrades-2026-12-13.csv | 265,457 | 19,699 | `da75635d993a` |
| Control | TRB | 2026-12-13 | futures/um | bookDepth | TRBUSDT | downloaded | `binance/futures/um/bookDepth/TRBUSDT/TRBUSDT-bookDepth-2026-12-13.zip` | TRBUSDT-bookDepth-2026-12-13.csv | 460,328 | 34,560 | `69639432c2ea` |
| Control | TRB | 2026-12-13 | futures/um | klines/1m | TRBUSDT | downloaded | `binance/futures/um/klines/TRBUSDT/1m/TRBUSDT-1m-2026-12-13.zip` | TRBUSDT-1m-2026-12-13.csv | 39,063 | 1,440 | `8bdb1c75628f` |
| Control | TRB | 2026-12-13 | spot | aggTrades | TRBUSDT | downloaded | `binance/spot/aggTrades/TRBUSDT/TRBUSDT-aggTrades-2026-12-13.zip` | TRBUSDT-aggTrades-2026-12-13.csv | 21,013 | 1,233 | `8de23e8aec89` |
| Control | TRB | 2026-12-13 | spot | klines/1m | TRBUSDT | downloaded | `binance/spot/klines/TRBUSDT/1m/TRBUSDT-1m-2026-12-13.zip` | TRBUSDT-1m-2026-12-13.csv | 16,698 | 1,440 | `4c018ac0ae65` |
| Control | TRX | 2026-12-13 | futures/um | aggTrades | TRXUSDT | downloaded | `binance/futures/um/aggTrades/TRXUSDT/TRXUSDT-aggTrades-2026-12-13.zip` | TRXUSDT-aggTrades-2026-12-13.csv | 780,103 | 54,409 | `e073fd80d4bc` |
| Control | TRX | 2026-12-13 | futures/um | bookDepth | TRXUSDT | downloaded | `binance/futures/um/bookDepth/TRXUSDT/TRXUSDT-bookDepth-2026-12-13.zip` | TRXUSDT-bookDepth-2026-12-13.csv | 542,874 | 34,560 | `5cc48304b8a8` |
| Control | TRX | 2026-12-13 | futures/um | klines/1m | TRXUSDT | downloaded | `binance/futures/um/klines/TRXUSDT/1m/TRXUSDT-1m-2026-12-13.zip` | TRXUSDT-1m-2026-12-13.csv | 47,329 | 1,440 | `938adc49952b` |
| Control | TRX | 2026-12-13 | spot | aggTrades | TRXUSDT | downloaded | `binance/spot/aggTrades/TRXUSDT/TRXUSDT-aggTrades-2026-12-13.zip` | TRXUSDT-aggTrades-2026-12-13.csv | 718,595 | 41,515 | `92eeb80c65fe` |
| Control | TRX | 2026-12-13 | spot | klines/1m | TRXUSDT | downloaded | `binance/spot/klines/TRXUSDT/1m/TRXUSDT-1m-2026-12-13.zip` | TRXUSDT-1m-2026-12-13.csv | 47,929 | 1,440 | `2e2fb462c4e6` |
| Control | TURTLE | 2026-12-13 | futures/um | aggTrades | TURTLEUSDT | downloaded | `binance/futures/um/aggTrades/TURTLEUSDT/TURTLEUSDT-aggTrades-2026-12-13.zip` | TURTLEUSDT-aggTrades-2026-12-13.csv | 101,794 | 6,595 | `34fbd51989f1` |
| Control | TURTLE | 2026-12-13 | futures/um | bookDepth | TURTLEUSDT | downloaded | `binance/futures/um/bookDepth/TURTLEUSDT/TURTLEUSDT-bookDepth-2026-12-13.zip` | TURTLEUSDT-bookDepth-2026-12-13.csv | 464,218 | 34,560 | `48c38344ad03` |
| Control | TURTLE | 2026-12-13 | futures/um | klines/1m | TURTLEUSDT | downloaded | `binance/futures/um/klines/TURTLEUSDT/1m/TURTLEUSDT-1m-2026-12-13.zip` | TURTLEUSDT-1m-2026-12-13.csv | 37,337 | 1,440 | `7fb789b9a094` |
| Control | TURTLE | 2026-12-13 | spot | aggTrades | TURTLEUSDT | downloaded | `binance/spot/aggTrades/TURTLEUSDT/TURTLEUSDT-aggTrades-2026-12-13.zip` | TURTLEUSDT-aggTrades-2026-12-13.csv | 5,883 | 321 | `b1c24d9c2508` |
| Control | TURTLE | 2026-12-13 | spot | klines/1m | TURTLEUSDT | downloaded | `binance/spot/klines/TURTLEUSDT/1m/TURTLEUSDT-1m-2026-12-13.zip` | TURTLEUSDT-1m-2026-12-13.csv | 12,537 | 1,440 | `99da3b158000` |
| Control | XAUT | 2026-12-13 | futures/um | aggTrades | XAUTUSDT | downloaded | `binance/futures/um/aggTrades/XAUTUSDT/XAUTUSDT-aggTrades-2026-12-13.zip` | XAUTUSDT-aggTrades-2026-12-13.csv | 380,208 | 29,115 | `b45e0a886280` |
| Control | XAUT | 2026-12-13 | futures/um | bookDepth | XAUTUSDT | downloaded | `binance/futures/um/bookDepth/XAUTUSDT/XAUTUSDT-bookDepth-2026-12-13.zip` | XAUTUSDT-bookDepth-2026-12-13.csv | 503,473 | 34,560 | `f6c16fdf97bd` |
| Control | XAUT | 2026-12-13 | futures/um | klines/1m | XAUTUSDT | downloaded | `binance/futures/um/klines/XAUTUSDT/1m/XAUTUSDT-1m-2026-12-13.zip` | XAUTUSDT-1m-2026-12-13.csv | 38,968 | 1,440 | `54974344a04b` |
| Control | XAUT | 2026-12-13 | spot | aggTrades | XAUTUSDT | downloaded | `binance/spot/aggTrades/XAUTUSDT/XAUTUSDT-aggTrades-2026-12-13.zip` | XAUTUSDT-aggTrades-2026-12-13.csv | 341,373 | 24,102 | `d69b8cf7fcdd` |
| Control | XAUT | 2026-12-13 | spot | klines/1m | XAUTUSDT | downloaded | `binance/spot/klines/XAUTUSDT/1m/XAUTUSDT-1m-2026-12-13.zip` | XAUTUSDT-1m-2026-12-13.csv | 37,937 | 1,440 | `322574770ef9` |
| Control | XLM | 2026-12-13 | futures/um | aggTrades | XLMUSDT | downloaded | `binance/futures/um/aggTrades/XLMUSDT/XLMUSDT-aggTrades-2026-12-13.zip` | XLMUSDT-aggTrades-2026-12-13.csv | 1,114,024 | 74,185 | `b2483ccddf31` |
| Control | XLM | 2026-12-13 | futures/um | bookDepth | XLMUSDT | downloaded | `binance/futures/um/bookDepth/XLMUSDT/XLMUSDT-bookDepth-2026-12-13.zip` | XLMUSDT-bookDepth-2026-12-13.csv | 551,256 | 34,560 | `00008290b25d` |
| Control | XLM | 2026-12-13 | futures/um | klines/1m | XLMUSDT | downloaded | `binance/futures/um/klines/XLMUSDT/1m/XLMUSDT-1m-2026-12-13.zip` | XLMUSDT-1m-2026-12-13.csv | 50,826 | 1,440 | `8b7dd75bfcae` |
| Control | XLM | 2026-12-13 | spot | aggTrades | XLMUSDT | downloaded | `binance/spot/aggTrades/XLMUSDT/XLMUSDT-aggTrades-2026-12-13.zip` | XLMUSDT-aggTrades-2026-12-13.csv | 203,123 | 12,289 | `33487c6578a8` |
| Control | XLM | 2026-12-13 | spot | klines/1m | XLMUSDT | downloaded | `binance/spot/klines/XLMUSDT/1m/XLMUSDT-1m-2026-12-13.zip` | XLMUSDT-1m-2026-12-13.csv | 39,051 | 1,440 | `9356a5f5401c` |
| Control | ZBT | 2026-12-13 | futures/um | aggTrades | ZBTUSDT | downloaded | `binance/futures/um/aggTrades/ZBTUSDT/ZBTUSDT-aggTrades-2026-12-13.zip` | ZBTUSDT-aggTrades-2026-12-13.csv | 109,566 | 7,491 | `4612867e5ff0` |
| Control | ZBT | 2026-12-13 | futures/um | bookDepth | ZBTUSDT | downloaded | `binance/futures/um/bookDepth/ZBTUSDT/ZBTUSDT-bookDepth-2026-12-13.zip` | ZBTUSDT-bookDepth-2026-12-13.csv | 503,607 | 34,560 | `7d45c209c8ac` |
| Control | ZBT | 2026-12-13 | futures/um | klines/1m | ZBTUSDT | downloaded | `binance/futures/um/klines/ZBTUSDT/1m/ZBTUSDT-1m-2026-12-13.zip` | ZBTUSDT-1m-2026-12-13.csv | 35,904 | 1,440 | `e2945ff8e036` |
| Control | ZBT | 2026-12-13 | spot | aggTrades | ZBTUSDT | downloaded | `binance/spot/aggTrades/ZBTUSDT/ZBTUSDT-aggTrades-2026-12-13.zip` | ZBTUSDT-aggTrades-2026-12-13.csv | 6,116 | 347 | `ad54e8a93c77` |
| Control | ZBT | 2026-12-13 | spot | klines/1m | ZBTUSDT | downloaded | `binance/spot/klines/ZBTUSDT/1m/ZBTUSDT-1m-2026-12-13.zip` | ZBTUSDT-1m-2026-12-13.csv | 12,660 | 1,440 | `7eb81117f458` |
| Target | ARK | 2026-12-14 | futures/um | aggTrades | ARKUSDT | downloaded | `binance/futures/um/aggTrades/ARKUSDT/ARKUSDT-aggTrades-2026-12-14.zip` | ARKUSDT-aggTrades-2026-12-14.csv | 551,927 | 38,659 | `8f837bd25600` |
| Target | ARK | 2026-12-14 | futures/um | bookDepth | ARKUSDT | downloaded | `binance/futures/um/bookDepth/ARKUSDT/ARKUSDT-bookDepth-2026-12-14.zip` | ARKUSDT-bookDepth-2026-12-14.csv | 476,533 | 34,560 | `34f202d28366` |
| Target | ARK | 2026-12-14 | futures/um | klines/1m | ARKUSDT | downloaded | `binance/futures/um/klines/ARKUSDT/1m/ARKUSDT-1m-2026-12-14.zip` | ARKUSDT-1m-2026-12-14.csv | 43,880 | 1,440 | `ab294ba5d50d` |
| Target | ARK | 2026-12-14 | spot | aggTrades | ARKBTC | HTTP 404 (NoSuchKey) | `binance/spot/aggTrades/ARKBTC/ARKBTC-aggTrades-2026-12-14.zip` | — | — | — | — |
| Target | ARK | 2026-12-14 | spot | aggTrades | ARKBUSD | HTTP 404 (NoSuchKey) | `binance/spot/aggTrades/ARKBUSD/ARKBUSD-aggTrades-2026-12-14.zip` | — | — | — | — |
| Target | ARK | 2026-12-14 | spot | aggTrades | ARKETH | HTTP 404 (NoSuchKey) | `binance/spot/aggTrades/ARKETH/ARKETH-aggTrades-2026-12-14.zip` | — | — | — | — |
| Target | ARK | 2026-12-14 | spot | aggTrades | ARKTRY | downloaded | `binance/spot/aggTrades/ARKTRY/ARKTRY-aggTrades-2026-12-14.zip` | ARKTRY-aggTrades-2026-12-14.csv | 49,329 | 2,971 | `9985a645c732` |
| Target | ARK | 2026-12-14 | spot | aggTrades | ARKUSDT | downloaded | `binance/spot/aggTrades/ARKUSDT/ARKUSDT-aggTrades-2026-12-14.zip` | ARKUSDT-aggTrades-2026-12-14.csv | 137,399 | 8,515 | `9c9110950d45` |
| Target | ARK | 2026-12-14 | spot | klines/1m | ARKBTC | HTTP 404 (NoSuchKey) | `binance/spot/klines/ARKBTC/1m/ARKBTC-1m-2026-12-14.zip` | — | — | — | — |
| Target | ARK | 2026-12-14 | spot | klines/1m | ARKBUSD | HTTP 404 (NoSuchKey) | `binance/spot/klines/ARKBUSD/1m/ARKBUSD-1m-2026-12-14.zip` | — | — | — | — |
| Target | ARK | 2026-12-14 | spot | klines/1m | ARKETH | HTTP 404 (NoSuchKey) | `binance/spot/klines/ARKETH/1m/ARKETH-1m-2026-12-14.zip` | — | — | — | — |
| Target | ARK | 2026-12-14 | spot | klines/1m | ARKTRY | downloaded | `binance/spot/klines/ARKTRY/1m/ARKTRY-1m-2026-12-14.zip` | ARKTRY-1m-2026-12-14.csv | 20,425 | 1,440 | `41dab4edf913` |
| Target | ARK | 2026-12-14 | spot | klines/1m | ARKUSDT | downloaded | `binance/spot/klines/ARKUSDT/1m/ARKUSDT-1m-2026-12-14.zip` | ARKUSDT-1m-2026-12-14.csv | 28,000 | 1,440 | `8c1b858cab5b` |
| Target | B2 | 2026-12-14 | futures/um | aggTrades | B2USDT | downloaded | `binance/futures/um/aggTrades/B2USDT/B2USDT-aggTrades-2026-12-14.zip` | B2USDT-aggTrades-2026-12-14.csv | 233,563 | 16,852 | `db73b9f4ae67` |
| Target | B2 | 2026-12-14 | futures/um | bookDepth | B2USDT | downloaded | `binance/futures/um/bookDepth/B2USDT/B2USDT-bookDepth-2026-12-14.zip` | B2USDT-bookDepth-2026-12-14.csv | 440,154 | 34,560 | `8daef3a67272` |
| Target | B2 | 2026-12-14 | futures/um | klines/1m | B2USDT | downloaded | `binance/futures/um/klines/B2USDT/1m/B2USDT-1m-2026-12-14.zip` | B2USDT-1m-2026-12-14.csv | 38,616 | 1,440 | `ed26d3a11001` |
| Target | BASED | 2026-12-14 | futures/um | aggTrades | BASEDUSDT | downloaded | `binance/futures/um/aggTrades/BASEDUSDT/BASEDUSDT-aggTrades-2026-12-14.zip` | BASEDUSDT-aggTrades-2026-12-14.csv | 684,896 | 48,618 | `8ce5c6edaab8` |
| Target | BASED | 2026-12-14 | futures/um | bookDepth | BASEDUSDT | downloaded | `binance/futures/um/bookDepth/BASEDUSDT/BASEDUSDT-bookDepth-2026-12-14.zip` | BASEDUSDT-bookDepth-2026-12-14.csv | 502,967 | 34,560 | `681847dae15c` |
| Target | BASED | 2026-12-14 | futures/um | klines/1m | BASEDUSDT | downloaded | `binance/futures/um/klines/BASEDUSDT/1m/BASEDUSDT-1m-2026-12-14.zip` | BASEDUSDT-1m-2026-12-14.csv | 49,816 | 1,440 | `20d344a2a096` |
| Target | CLO | 2026-12-14 | futures/um | aggTrades | CLOUSDT | downloaded | `binance/futures/um/aggTrades/CLOUSDT/CLOUSDT-aggTrades-2026-12-14.zip` | CLOUSDT-aggTrades-2026-12-14.csv | 194,558 | 13,352 | `ad3133a6264a` |
| Target | CLO | 2026-12-14 | futures/um | bookDepth | CLOUSDT | downloaded | `binance/futures/um/bookDepth/CLOUSDT/CLOUSDT-bookDepth-2026-12-14.zip` | CLOUSDT-bookDepth-2026-12-14.csv | 486,937 | 34,560 | `73795d2365a5` |
| Target | CLO | 2026-12-14 | futures/um | klines/1m | CLOUSDT | downloaded | `binance/futures/um/klines/CLOUSDT/1m/CLOUSDT-1m-2026-12-14.zip` | CLOUSDT-1m-2026-12-14.csv | 43,141 | 1,440 | `3f745b87dae3` |
| Target | EDEN (OPENEDEN) | 2026-12-14 | futures/um | aggTrades | EDENUSDT | downloaded | `binance/futures/um/aggTrades/EDENUSDT/EDENUSDT-aggTrades-2026-12-14.zip` | EDENUSDT-aggTrades-2026-12-14.csv | 56,594,468 | 4,324,925 | `05cea3471f81` |
| Target | EDEN (OPENEDEN) | 2026-12-14 | futures/um | bookDepth | EDENUSDT | downloaded | `binance/futures/um/bookDepth/EDENUSDT/EDENUSDT-bookDepth-2026-12-14.zip` | EDENUSDT-bookDepth-2026-12-14.csv | 528,311 | 34,560 | `6662677a01e6` |
| Target | EDEN (OPENEDEN) | 2026-12-14 | futures/um | klines/1m | EDENUSDT | downloaded | `binance/futures/um/klines/EDENUSDT/1m/EDENUSDT-1m-2026-12-14.zip` | EDENUSDT-1m-2026-12-14.csv | 63,906 | 1,440 | `392e0d4b2410` |
| Target | EDEN (OPENEDEN) | 2026-12-14 | spot | aggTrades | EDENBNB | HTTP 404 (NoSuchKey) | `binance/spot/aggTrades/EDENBNB/EDENBNB-aggTrades-2026-12-14.zip` | — | — | — | — |
| Target | EDEN (OPENEDEN) | 2026-12-14 | spot | aggTrades | EDENFDUSD | HTTP 404 (NoSuchKey) | `binance/spot/aggTrades/EDENFDUSD/EDENFDUSD-aggTrades-2026-12-14.zip` | — | — | — | — |
| Target | EDEN (OPENEDEN) | 2026-12-14 | spot | aggTrades | EDENTRY | downloaded | `binance/spot/aggTrades/EDENTRY/EDENTRY-aggTrades-2026-12-14.zip` | EDENTRY-aggTrades-2026-12-14.csv | 2,208,255 | 130,936 | `a378ecac0b2e` |
| Target | EDEN (OPENEDEN) | 2026-12-14 | spot | aggTrades | EDENUSDC | downloaded | `binance/spot/aggTrades/EDENUSDC/EDENUSDC-aggTrades-2026-12-14.zip` | EDENUSDC-aggTrades-2026-12-14.csv | 410,819 | 24,377 | `eccad4e15b3b` |
| Target | EDEN (OPENEDEN) | 2026-12-14 | spot | aggTrades | EDENUSDT | downloaded | `binance/spot/aggTrades/EDENUSDT/EDENUSDT-aggTrades-2026-12-14.zip` | EDENUSDT-aggTrades-2026-12-14.csv | 7,988,753 | 503,774 | `22517b3649f3` |
| Target | EDEN (OPENEDEN) | 2026-12-14 | spot | klines/1m | EDENBNB | HTTP 404 (NoSuchKey) | `binance/spot/klines/EDENBNB/1m/EDENBNB-1m-2026-12-14.zip` | — | — | — | — |
| Target | EDEN (OPENEDEN) | 2026-12-14 | spot | klines/1m | EDENFDUSD | HTTP 404 (NoSuchKey) | `binance/spot/klines/EDENFDUSD/1m/EDENFDUSD-1m-2026-12-14.zip` | — | — | — | — |
| Target | EDEN (OPENEDEN) | 2026-12-14 | spot | klines/1m | EDENTRY | downloaded | `binance/spot/klines/EDENTRY/1m/EDENTRY-1m-2026-12-14.zip` | EDENTRY-1m-2026-12-14.csv | 61,341 | 1,440 | `792476fb4539` |
| Target | EDEN (OPENEDEN) | 2026-12-14 | spot | klines/1m | EDENUSDC | downloaded | `binance/spot/klines/EDENUSDC/1m/EDENUSDC-1m-2026-12-14.zip` | EDENUSDC-1m-2026-12-14.csv | 51,352 | 1,440 | `269b155d5b63` |
| Target | EDEN (OPENEDEN) | 2026-12-14 | spot | klines/1m | EDENUSDT | downloaded | `binance/spot/klines/EDENUSDT/1m/EDENUSDT-1m-2026-12-14.zip` | EDENUSDT-1m-2026-12-14.csv | 64,557 | 1,440 | `9596b880fc9f` |
| Target | FRAX | 2026-12-14 | futures/um | aggTrades | FRAXUSDT | downloaded | `binance/futures/um/aggTrades/FRAXUSDT/FRAXUSDT-aggTrades-2026-12-14.zip` | FRAXUSDT-aggTrades-2026-12-14.csv | 118,650 | 8,308 | `fdc3ce0a240f` |
| Target | FRAX | 2026-12-14 | futures/um | bookDepth | FRAXUSDT | downloaded | `binance/futures/um/bookDepth/FRAXUSDT/FRAXUSDT-bookDepth-2026-12-14.zip` | FRAXUSDT-bookDepth-2026-12-14.csv | 444,424 | 34,560 | `4d5d59ed32fa` |
| Target | FRAX | 2026-12-14 | futures/um | klines/1m | FRAXUSDT | downloaded | `binance/futures/um/klines/FRAXUSDT/1m/FRAXUSDT-1m-2026-12-14.zip` | FRAXUSDT-1m-2026-12-14.csv | 34,151 | 1,440 | `7a7b62c93b91` |
| Target | FRAX | 2026-12-14 | spot | aggTrades | FRAXUSDT | downloaded | `binance/spot/aggTrades/FRAXUSDT/FRAXUSDT-aggTrades-2026-12-14.zip` | FRAXUSDT-aggTrades-2026-12-14.csv | 28,479 | 1,962 | `86708704c625` |
| Target | FRAX | 2026-12-14 | spot | klines/1m | FRAXUSDT | downloaded | `binance/spot/klines/FRAXUSDT/1m/FRAXUSDT-1m-2026-12-14.zip` | FRAXUSDT-1m-2026-12-14.csv | 17,096 | 1,440 | `378e590cfa45` |
| Target | NOT | 2026-12-14 | futures/um | aggTrades | NOTUSDT | downloaded | `binance/futures/um/aggTrades/NOTUSDT/NOTUSDT-aggTrades-2026-12-14.zip` | NOTUSDT-aggTrades-2026-12-14.csv | 240,884 | 14,739 | `10b6de4877f0` |
| Target | NOT | 2026-12-14 | futures/um | bookDepth | NOTUSDT | downloaded | `binance/futures/um/bookDepth/NOTUSDT/NOTUSDT-bookDepth-2026-12-14.zip` | NOTUSDT-bookDepth-2026-12-14.csv | 586,785 | 34,560 | `4ac3c6c432cd` |
| Target | NOT | 2026-12-14 | futures/um | klines/1m | NOTUSDT | downloaded | `binance/futures/um/klines/NOTUSDT/1m/NOTUSDT-1m-2026-12-14.zip` | NOTUSDT-1m-2026-12-14.csv | 48,043 | 1,440 | `edd436567ee2` |
| Target | NOT | 2026-12-14 | spot | aggTrades | NOTBNB | HTTP 404 (NoSuchKey) | `binance/spot/aggTrades/NOTBNB/NOTBNB-aggTrades-2026-12-14.zip` | — | — | — | — |
| Target | NOT | 2026-12-14 | spot | aggTrades | NOTBRL | HTTP 404 (NoSuchKey) | `binance/spot/aggTrades/NOTBRL/NOTBRL-aggTrades-2026-12-14.zip` | — | — | — | — |
| Target | NOT | 2026-12-14 | spot | aggTrades | NOTEUR | HTTP 404 (NoSuchKey) | `binance/spot/aggTrades/NOTEUR/NOTEUR-aggTrades-2026-12-14.zip` | — | — | — | — |
| Target | NOT | 2026-12-14 | spot | aggTrades | NOTFDUSD | HTTP 404 (NoSuchKey) | `binance/spot/aggTrades/NOTFDUSD/NOTFDUSD-aggTrades-2026-12-14.zip` | — | — | — | — |
| Target | NOT | 2026-12-14 | spot | aggTrades | NOTTRY | downloaded | `binance/spot/aggTrades/NOTTRY/NOTTRY-aggTrades-2026-12-14.zip` | NOTTRY-aggTrades-2026-12-14.csv | 2,513 | 129 | `b00d00dabd27` |
| Target | NOT | 2026-12-14 | spot | aggTrades | NOTUSDC | downloaded | `binance/spot/aggTrades/NOTUSDC/NOTUSDC-aggTrades-2026-12-14.zip` | NOTUSDC-aggTrades-2026-12-14.csv | 3,933 | 211 | `e49e210abea3` |
| Target | NOT | 2026-12-14 | spot | aggTrades | NOTUSDT | downloaded | `binance/spot/aggTrades/NOTUSDT/NOTUSDT-aggTrades-2026-12-14.zip` | NOTUSDT-aggTrades-2026-12-14.csv | 120,005 | 6,926 | `33e9b28be62b` |
| Target | NOT | 2026-12-14 | spot | klines/1m | NOTBNB | HTTP 404 (NoSuchKey) | `binance/spot/klines/NOTBNB/1m/NOTBNB-1m-2026-12-14.zip` | — | — | — | — |
| Target | NOT | 2026-12-14 | spot | klines/1m | NOTBRL | HTTP 404 (NoSuchKey) | `binance/spot/klines/NOTBRL/1m/NOTBRL-1m-2026-12-14.zip` | — | — | — | — |
| Target | NOT | 2026-12-14 | spot | klines/1m | NOTEUR | HTTP 404 (NoSuchKey) | `binance/spot/klines/NOTEUR/1m/NOTEUR-1m-2026-12-14.zip` | — | — | — | — |
| Target | NOT | 2026-12-14 | spot | klines/1m | NOTFDUSD | HTTP 404 (NoSuchKey) | `binance/spot/klines/NOTFDUSD/1m/NOTFDUSD-1m-2026-12-14.zip` | — | — | — | — |
| Target | NOT | 2026-12-14 | spot | klines/1m | NOTTRY | downloaded | `binance/spot/klines/NOTTRY/1m/NOTTRY-1m-2026-12-14.zip` | NOTTRY-1m-2026-12-14.csv | 10,834 | 1,440 | `7d322995c191` |
| Target | NOT | 2026-12-14 | spot | klines/1m | NOTUSDC | downloaded | `binance/spot/klines/NOTUSDC/1m/NOTUSDC-1m-2026-12-14.zip` | NOTUSDC-1m-2026-12-14.csv | 11,881 | 1,440 | `e3026fce27bc` |
| Target | NOT | 2026-12-14 | spot | klines/1m | NOTUSDT | downloaded | `binance/spot/klines/NOTUSDT/1m/NOTUSDT-1m-2026-12-14.zip` | NOTUSDT-1m-2026-12-14.csv | 26,983 | 1,440 | `8de15da8f984` |
| Target | POWER | 2026-12-14 | futures/um | aggTrades | POWERUSDT | downloaded | `binance/futures/um/aggTrades/POWERUSDT/POWERUSDT-aggTrades-2026-12-14.zip` | POWERUSDT-aggTrades-2026-12-14.csv | 10,683,475 | 816,465 | `75a46c73360a` |
| Target | POWER | 2026-12-14 | futures/um | bookDepth | POWERUSDT | downloaded | `binance/futures/um/bookDepth/POWERUSDT/POWERUSDT-bookDepth-2026-12-14.zip` | POWERUSDT-bookDepth-2026-12-14.csv | 506,619 | 34,560 | `f7a606e992f6` |
| Target | POWER | 2026-12-14 | futures/um | klines/1m | POWERUSDT | downloaded | `binance/futures/um/klines/POWERUSDT/1m/POWERUSDT-1m-2026-12-14.zip` | POWERUSDT-1m-2026-12-14.csv | 58,999 | 1,440 | `de42d043374d` |
| Target | SENT | 2026-12-14 | futures/um | aggTrades | SENTUSDT | downloaded | `binance/futures/um/aggTrades/SENTUSDT/SENTUSDT-aggTrades-2026-12-14.zip` | SENTUSDT-aggTrades-2026-12-14.csv | 1,270,938 | 84,791 | `b5de9f046f9f` |
| Target | SENT | 2026-12-14 | futures/um | bookDepth | SENTUSDT | downloaded | `binance/futures/um/bookDepth/SENTUSDT/SENTUSDT-bookDepth-2026-12-14.zip` | SENTUSDT-bookDepth-2026-12-14.csv | 527,831 | 34,560 | `f3e7566a4be7` |
| Target | SENT | 2026-12-14 | futures/um | klines/1m | SENTUSDT | downloaded | `binance/futures/um/klines/SENTUSDT/1m/SENTUSDT-1m-2026-12-14.zip` | SENTUSDT-1m-2026-12-14.csv | 53,254 | 1,440 | `99c943a63c57` |
| Target | SENT | 2026-12-14 | spot | aggTrades | SENTTRY | downloaded | `binance/spot/aggTrades/SENTTRY/SENTTRY-aggTrades-2026-12-14.zip` | SENTTRY-aggTrades-2026-12-14.csv | 154,265 | 9,700 | `a50c038bd2ce` |
| Target | SENT | 2026-12-14 | spot | aggTrades | SENTUSDC | downloaded | `binance/spot/aggTrades/SENTUSDC/SENTUSDC-aggTrades-2026-12-14.zip` | SENTUSDC-aggTrades-2026-12-14.csv | 27,612 | 1,650 | `a2da6975cb3b` |
| Target | SENT | 2026-12-14 | spot | aggTrades | SENTUSDT | downloaded | `binance/spot/aggTrades/SENTUSDT/SENTUSDT-aggTrades-2026-12-14.zip` | SENTUSDT-aggTrades-2026-12-14.csv | 730,343 | 44,952 | `4f4c1ca59dce` |
| Target | SENT | 2026-12-14 | spot | klines/1m | SENTTRY | downloaded | `binance/spot/klines/SENTTRY/1m/SENTTRY-1m-2026-12-14.zip` | SENTTRY-1m-2026-12-14.csv | 38,383 | 1,440 | `4ad4be8b0749` |
| Target | SENT | 2026-12-14 | spot | klines/1m | SENTUSDC | downloaded | `binance/spot/klines/SENTUSDC/1m/SENTUSDC-1m-2026-12-14.zip` | SENTUSDC-1m-2026-12-14.csv | 21,067 | 1,440 | `7d3e92409e67` |
| Target | SENT | 2026-12-14 | spot | klines/1m | SENTUSDT | downloaded | `binance/spot/klines/SENTUSDT/1m/SENTUSDT-1m-2026-12-14.zip` | SENTUSDT-1m-2026-12-14.csv | 51,266 | 1,440 | `2850aa9a9e51` |
| Control | 1000SHIB | 2026-12-14 | futures/um | aggTrades | 1000SHIBUSDT | downloaded | `binance/futures/um/aggTrades/1000SHIBUSDT/1000SHIBUSDT-aggTrades-2026-12-14.zip` | 1000SHIBUSDT-aggTrades-2026-12-14.csv | 606,944 | 38,163 | `d18e6309afa7` |
| Control | 1000SHIB | 2026-12-14 | futures/um | bookDepth | 1000SHIBUSDT | downloaded | `binance/futures/um/bookDepth/1000SHIBUSDT/1000SHIBUSDT-bookDepth-2026-12-14.zip` | 1000SHIBUSDT-bookDepth-2026-12-14.csv | 594,746 | 34,560 | `59d36e3e7fb2` |
| Control | 1000SHIB | 2026-12-14 | futures/um | klines/1m | 1000SHIBUSDT | downloaded | `binance/futures/um/klines/1000SHIBUSDT/1m/1000SHIBUSDT-1m-2026-12-14.zip` | 1000SHIBUSDT-1m-2026-12-14.csv | 51,484 | 1,440 | `c3cd9a56862f` |
| Control | 1000SHIB | 2026-12-14 | spot | aggTrades | 1000SHIBUSDT | HTTP 404 (NoSuchKey) | `binance/spot/aggTrades/1000SHIBUSDT/1000SHIBUSDT-aggTrades-2026-12-14.zip` | — | — | — | — |
| Control | 1000SHIB | 2026-12-14 | spot | klines/1m | 1000SHIBUSDT | HTTP 404 (NoSuchKey) | `binance/spot/klines/1000SHIBUSDT/1m/1000SHIBUSDT-1m-2026-12-14.zip` | — | — | — | — |
| Control | A | 2026-12-14 | futures/um | aggTrades | AUSDT | downloaded | `binance/futures/um/aggTrades/AUSDT/AUSDT-aggTrades-2026-12-14.zip` | AUSDT-aggTrades-2026-12-14.csv | 511,649 | 35,923 | `89543a998443` |
| Control | A | 2026-12-14 | futures/um | bookDepth | AUSDT | downloaded | `binance/futures/um/bookDepth/AUSDT/AUSDT-bookDepth-2026-12-14.zip` | AUSDT-bookDepth-2026-12-14.csv | 515,714 | 34,560 | `2f1a3cc2db45` |
| Control | A | 2026-12-14 | futures/um | klines/1m | AUSDT | downloaded | `binance/futures/um/klines/AUSDT/1m/AUSDT-1m-2026-12-14.zip` | AUSDT-1m-2026-12-14.csv | 48,277 | 1,440 | `02fbc440bdff` |
| Control | A | 2026-12-14 | spot | aggTrades | AUSDT | downloaded | `binance/spot/aggTrades/AUSDT/AUSDT-aggTrades-2026-12-14.zip` | AUSDT-aggTrades-2026-12-14.csv | 109,187 | 6,750 | `ab2940e69245` |
| Control | A | 2026-12-14 | spot | klines/1m | AUSDT | downloaded | `binance/spot/klines/AUSDT/1m/AUSDT-1m-2026-12-14.zip` | AUSDT-1m-2026-12-14.csv | 27,958 | 1,440 | `41bf6896912f` |
| Control | ASTER | 2026-12-14 | futures/um | aggTrades | ASTERUSDT | downloaded | `binance/futures/um/aggTrades/ASTERUSDT/ASTERUSDT-aggTrades-2026-12-14.zip` | ASTERUSDT-aggTrades-2026-12-14.csv | 763,320 | 53,185 | `dd9694a29cb0` |
| Control | ASTER | 2026-12-14 | futures/um | bookDepth | ASTERUSDT | downloaded | `binance/futures/um/bookDepth/ASTERUSDT/ASTERUSDT-bookDepth-2026-12-14.zip` | ASTERUSDT-bookDepth-2026-12-14.csv | 502,414 | 34,560 | `03e1c7869d29` |
| Control | ASTER | 2026-12-14 | futures/um | klines/1m | ASTERUSDT | downloaded | `binance/futures/um/klines/ASTERUSDT/1m/ASTERUSDT-1m-2026-12-14.zip` | ASTERUSDT-1m-2026-12-14.csv | 47,858 | 1,440 | `7f10dd4db675` |
| Control | ASTER | 2026-12-14 | spot | aggTrades | ASTERUSDT | downloaded | `binance/spot/aggTrades/ASTERUSDT/ASTERUSDT-aggTrades-2026-12-14.zip` | ASTERUSDT-aggTrades-2026-12-14.csv | 1,228,897 | 86,489 | `d9bd7fe5df6f` |
| Control | ASTER | 2026-12-14 | spot | klines/1m | ASTERUSDT | downloaded | `binance/spot/klines/ASTERUSDT/1m/ASTERUSDT-1m-2026-12-14.zip` | ASTERUSDT-1m-2026-12-14.csv | 50,802 | 1,440 | `a9bda0dfea2d` |
| Control | AVNT | 2026-12-14 | futures/um | aggTrades | AVNTUSDT | downloaded | `binance/futures/um/aggTrades/AVNTUSDT/AVNTUSDT-aggTrades-2026-12-14.zip` | AVNTUSDT-aggTrades-2026-12-14.csv | 526,043 | 38,287 | `e10c1afcc3c1` |
| Control | AVNT | 2026-12-14 | futures/um | bookDepth | AVNTUSDT | downloaded | `binance/futures/um/bookDepth/AVNTUSDT/AVNTUSDT-bookDepth-2026-12-14.zip` | AVNTUSDT-bookDepth-2026-12-14.csv | 500,691 | 34,560 | `65c16ed0a0aa` |
| Control | AVNT | 2026-12-14 | futures/um | klines/1m | AVNTUSDT | downloaded | `binance/futures/um/klines/AVNTUSDT/1m/AVNTUSDT-1m-2026-12-14.zip` | AVNTUSDT-1m-2026-12-14.csv | 46,742 | 1,440 | `93b144bde64d` |
| Control | AVNT | 2026-12-14 | spot | aggTrades | AVNTUSDT | downloaded | `binance/spot/aggTrades/AVNTUSDT/AVNTUSDT-aggTrades-2026-12-14.zip` | AVNTUSDT-aggTrades-2026-12-14.csv | 33,580 | 1,893 | `03b11b624b49` |
| Control | AVNT | 2026-12-14 | spot | klines/1m | AVNTUSDT | downloaded | `binance/spot/klines/AVNTUSDT/1m/AVNTUSDT-1m-2026-12-14.zip` | AVNTUSDT-1m-2026-12-14.csv | 20,616 | 1,440 | `d432c2432c6e` |
| Control | BCH | 2026-12-14 | futures/um | aggTrades | BCHUSDT | downloaded | `binance/futures/um/aggTrades/BCHUSDT/BCHUSDT-aggTrades-2026-12-14.zip` | BCHUSDT-aggTrades-2026-12-14.csv | 1,395,892 | 93,936 | `6d0209a11ef5` |
| Control | BCH | 2026-12-14 | futures/um | bookDepth | BCHUSDT | downloaded | `binance/futures/um/bookDepth/BCHUSDT/BCHUSDT-bookDepth-2026-12-14.zip` | BCHUSDT-bookDepth-2026-12-14.csv | 555,396 | 34,560 | `8c72114f2b12` |
| Control | BCH | 2026-12-14 | futures/um | klines/1m | BCHUSDT | downloaded | `binance/futures/um/klines/BCHUSDT/1m/BCHUSDT-1m-2026-12-14.zip` | BCHUSDT-1m-2026-12-14.csv | 52,186 | 1,440 | `a490d3fd1b14` |
| Control | BCH | 2026-12-14 | spot | aggTrades | BCHUSDT | downloaded | `binance/spot/aggTrades/BCHUSDT/BCHUSDT-aggTrades-2026-12-14.zip` | BCHUSDT-aggTrades-2026-12-14.csv | 243,693 | 14,346 | `e0e839df8a49` |
| Control | BCH | 2026-12-14 | spot | klines/1m | BCHUSDT | downloaded | `binance/spot/klines/BCHUSDT/1m/BCHUSDT-1m-2026-12-14.zip` | BCHUSDT-1m-2026-12-14.csv | 41,774 | 1,440 | `77e5d572618d` |
| Control | C | 2026-12-14 | futures/um | aggTrades | CUSDT | downloaded | `binance/futures/um/aggTrades/CUSDT/CUSDT-aggTrades-2026-12-14.zip` | CUSDT-aggTrades-2026-12-14.csv | 309,786 | 22,247 | `7a1c97162959` |
| Control | C | 2026-12-14 | futures/um | bookDepth | CUSDT | downloaded | `binance/futures/um/bookDepth/CUSDT/CUSDT-bookDepth-2026-12-14.zip` | CUSDT-bookDepth-2026-12-14.csv | 485,943 | 34,560 | `89340e05bd66` |
| Control | C | 2026-12-14 | futures/um | klines/1m | CUSDT | downloaded | `binance/futures/um/klines/CUSDT/1m/CUSDT-1m-2026-12-14.zip` | CUSDT-1m-2026-12-14.csv | 43,980 | 1,440 | `b22a59c58df9` |
| Control | C | 2026-12-14 | spot | aggTrades | CUSDT | downloaded | `binance/spot/aggTrades/CUSDT/CUSDT-aggTrades-2026-12-14.zip` | CUSDT-aggTrades-2026-12-14.csv | 52,503 | 3,395 | `16f7899ae69e` |
| Control | C | 2026-12-14 | spot | klines/1m | CUSDT | downloaded | `binance/spot/klines/CUSDT/1m/CUSDT-1m-2026-12-14.zip` | CUSDT-1m-2026-12-14.csv | 19,876 | 1,440 | `6280ddf4a337` |
| Control | CAKE | 2026-12-14 | futures/um | aggTrades | CAKEUSDT | downloaded | `binance/futures/um/aggTrades/CAKEUSDT/CAKEUSDT-aggTrades-2026-12-14.zip` | CAKEUSDT-aggTrades-2026-12-14.csv | 596,305 | 43,475 | `2a5c30534eed` |
| Control | CAKE | 2026-12-14 | futures/um | bookDepth | CAKEUSDT | downloaded | `binance/futures/um/bookDepth/CAKEUSDT/CAKEUSDT-bookDepth-2026-12-14.zip` | CAKEUSDT-bookDepth-2026-12-14.csv | 480,842 | 34,560 | `6debad10e265` |
| Control | CAKE | 2026-12-14 | futures/um | klines/1m | CAKEUSDT | downloaded | `binance/futures/um/klines/CAKEUSDT/1m/CAKEUSDT-1m-2026-12-14.zip` | CAKEUSDT-1m-2026-12-14.csv | 46,054 | 1,440 | `21d0f0b39ad4` |
| Control | CAKE | 2026-12-14 | spot | aggTrades | CAKEUSDT | downloaded | `binance/spot/aggTrades/CAKEUSDT/CAKEUSDT-aggTrades-2026-12-14.zip` | CAKEUSDT-aggTrades-2026-12-14.csv | 191,705 | 11,167 | `66266b7bf5bb` |
| Control | CAKE | 2026-12-14 | spot | klines/1m | CAKEUSDT | downloaded | `binance/spot/klines/CAKEUSDT/1m/CAKEUSDT-1m-2026-12-14.zip` | CAKEUSDT-1m-2026-12-14.csv | 40,550 | 1,440 | `c035798dda2d` |
| Control | ENJ | 2026-12-14 | futures/um | aggTrades | ENJUSDT | downloaded | `binance/futures/um/aggTrades/ENJUSDT/ENJUSDT-aggTrades-2026-12-14.zip` | ENJUSDT-aggTrades-2026-12-14.csv | 99,107 | 6,190 | `ee4900f76e96` |
| Control | ENJ | 2026-12-14 | futures/um | bookDepth | ENJUSDT | downloaded | `binance/futures/um/bookDepth/ENJUSDT/ENJUSDT-bookDepth-2026-12-14.zip` | ENJUSDT-bookDepth-2026-12-14.csv | 512,620 | 34,560 | `9b34174fa45c` |
| Control | ENJ | 2026-12-14 | futures/um | klines/1m | ENJUSDT | downloaded | `binance/futures/um/klines/ENJUSDT/1m/ENJUSDT-1m-2026-12-14.zip` | ENJUSDT-1m-2026-12-14.csv | 36,271 | 1,440 | `4a9fbe98abd8` |
| Control | ENJ | 2026-12-14 | spot | aggTrades | ENJUSDT | downloaded | `binance/spot/aggTrades/ENJUSDT/ENJUSDT-aggTrades-2026-12-14.zip` | ENJUSDT-aggTrades-2026-12-14.csv | 33,062 | 1,967 | `cce71ac43485` |
| Control | ENJ | 2026-12-14 | spot | klines/1m | ENJUSDT | downloaded | `binance/spot/klines/ENJUSDT/1m/ENJUSDT-1m-2026-12-14.zip` | ENJUSDT-1m-2026-12-14.csv | 21,350 | 1,440 | `d3d5b568c97d` |
| Control | GAS | 2026-12-14 | futures/um | aggTrades | GASUSDT | downloaded | `binance/futures/um/aggTrades/GASUSDT/GASUSDT-aggTrades-2026-12-14.zip` | GASUSDT-aggTrades-2026-12-14.csv | 84,243 | 5,623 | `a66c676c047d` |
| Control | GAS | 2026-12-14 | futures/um | bookDepth | GASUSDT | downloaded | `binance/futures/um/bookDepth/GASUSDT/GASUSDT-bookDepth-2026-12-14.zip` | GASUSDT-bookDepth-2026-12-14.csv | 458,918 | 34,560 | `7f77acd79397` |
| Control | GAS | 2026-12-14 | futures/um | klines/1m | GASUSDT | downloaded | `binance/futures/um/klines/GASUSDT/1m/GASUSDT-1m-2026-12-14.zip` | GASUSDT-1m-2026-12-14.csv | 33,194 | 1,440 | `303db08b39de` |
| Control | GAS | 2026-12-14 | spot | aggTrades | GASUSDT | downloaded | `binance/spot/aggTrades/GASUSDT/GASUSDT-aggTrades-2026-12-14.zip` | GASUSDT-aggTrades-2026-12-14.csv | 15,304 | 897 | `ef043660166f` |
| Control | GAS | 2026-12-14 | spot | klines/1m | GASUSDT | downloaded | `binance/spot/klines/GASUSDT/1m/GASUSDT-1m-2026-12-14.zip` | GASUSDT-1m-2026-12-14.csv | 16,053 | 1,440 | `b2a00b35b136` |
| Control | HIVE | 2026-12-14 | futures/um | aggTrades | HIVEUSDT | downloaded | `binance/futures/um/aggTrades/HIVEUSDT/HIVEUSDT-aggTrades-2026-12-14.zip` | HIVEUSDT-aggTrades-2026-12-14.csv | 191,775 | 12,667 | `116a141036d0` |
| Control | HIVE | 2026-12-14 | futures/um | bookDepth | HIVEUSDT | downloaded | `binance/futures/um/bookDepth/HIVEUSDT/HIVEUSDT-bookDepth-2026-12-14.zip` | HIVEUSDT-bookDepth-2026-12-14.csv | 500,590 | 34,560 | `799cd6ffab23` |
| Control | HIVE | 2026-12-14 | futures/um | klines/1m | HIVEUSDT | downloaded | `binance/futures/um/klines/HIVEUSDT/1m/HIVEUSDT-1m-2026-12-14.zip` | HIVEUSDT-1m-2026-12-14.csv | 41,425 | 1,440 | `dcecb3bddc29` |
| Control | HIVE | 2026-12-14 | spot | aggTrades | HIVEUSDT | downloaded | `binance/spot/aggTrades/HIVEUSDT/HIVEUSDT-aggTrades-2026-12-14.zip` | HIVEUSDT-aggTrades-2026-12-14.csv | 24,922 | 1,562 | `b9bb84a93916` |
| Control | HIVE | 2026-12-14 | spot | klines/1m | HIVEUSDT | downloaded | `binance/spot/klines/HIVEUSDT/1m/HIVEUSDT-1m-2026-12-14.zip` | HIVEUSDT-1m-2026-12-14.csv | 16,762 | 1,440 | `5904a94dab5c` |
| Control | ID | 2026-12-14 | futures/um | aggTrades | IDUSDT | downloaded | `binance/futures/um/aggTrades/IDUSDT/IDUSDT-aggTrades-2026-12-14.zip` | IDUSDT-aggTrades-2026-12-14.csv | 283,781 | 18,527 | `c839be2650b4` |
| Control | ID | 2026-12-14 | futures/um | bookDepth | IDUSDT | downloaded | `binance/futures/um/bookDepth/IDUSDT/IDUSDT-bookDepth-2026-12-14.zip` | IDUSDT-bookDepth-2026-12-14.csv | 512,726 | 34,560 | `cf98fb77dba6` |
| Control | ID | 2026-12-14 | futures/um | klines/1m | IDUSDT | downloaded | `binance/futures/um/klines/IDUSDT/1m/IDUSDT-1m-2026-12-14.zip` | IDUSDT-1m-2026-12-14.csv | 44,164 | 1,440 | `2c8c824bc86a` |
| Control | ID | 2026-12-14 | spot | aggTrades | IDUSDT | downloaded | `binance/spot/aggTrades/IDUSDT/IDUSDT-aggTrades-2026-12-14.zip` | IDUSDT-aggTrades-2026-12-14.csv | 127,274 | 9,113 | `30317741b3eb` |
| Control | ID | 2026-12-14 | spot | klines/1m | IDUSDT | downloaded | `binance/spot/klines/IDUSDT/1m/IDUSDT-1m-2026-12-14.zip` | IDUSDT-1m-2026-12-14.csv | 16,652 | 1,440 | `a148a40a34cb` |
| Control | IOST | 2026-12-14 | futures/um | aggTrades | IOSTUSDT | downloaded | `binance/futures/um/aggTrades/IOSTUSDT/IOSTUSDT-aggTrades-2026-12-14.zip` | IOSTUSDT-aggTrades-2026-12-14.csv | 556,506 | 36,522 | `dfe932bc4198` |
| Control | IOST | 2026-12-14 | futures/um | bookDepth | IOSTUSDT | downloaded | `binance/futures/um/bookDepth/IOSTUSDT/IOSTUSDT-bookDepth-2026-12-14.zip` | IOSTUSDT-bookDepth-2026-12-14.csv | 581,353 | 34,560 | `6abcb2f5fbac` |
| Control | IOST | 2026-12-14 | futures/um | klines/1m | IOSTUSDT | downloaded | `binance/futures/um/klines/IOSTUSDT/1m/IOSTUSDT-1m-2026-12-14.zip` | IOSTUSDT-1m-2026-12-14.csv | 53,040 | 1,440 | `30c1319caf1e` |
| Control | IOST | 2026-12-14 | spot | aggTrades | IOSTUSDT | downloaded | `binance/spot/aggTrades/IOSTUSDT/IOSTUSDT-aggTrades-2026-12-14.zip` | IOSTUSDT-aggTrades-2026-12-14.csv | 45,731 | 2,855 | `5194f5369370` |
| Control | IOST | 2026-12-14 | spot | klines/1m | IOSTUSDT | downloaded | `binance/spot/klines/IOSTUSDT/1m/IOSTUSDT-1m-2026-12-14.zip` | IOSTUSDT-1m-2026-12-14.csv | 23,219 | 1,440 | `b4c5070c5a22` |
| Control | JST | 2026-12-14 | futures/um | aggTrades | JSTUSDT | downloaded | `binance/futures/um/aggTrades/JSTUSDT/JSTUSDT-aggTrades-2026-12-14.zip` | JSTUSDT-aggTrades-2026-12-14.csv | 595,851 | 42,913 | `14fe2d2d7bab` |
| Control | JST | 2026-12-14 | futures/um | bookDepth | JSTUSDT | downloaded | `binance/futures/um/bookDepth/JSTUSDT/JSTUSDT-bookDepth-2026-12-14.zip` | JSTUSDT-bookDepth-2026-12-14.csv | 510,143 | 34,560 | `a47eb1b1f327` |
| Control | JST | 2026-12-14 | futures/um | klines/1m | JSTUSDT | downloaded | `binance/futures/um/klines/JSTUSDT/1m/JSTUSDT-1m-2026-12-14.zip` | JSTUSDT-1m-2026-12-14.csv | 49,609 | 1,440 | `ac574805b660` |
| Control | JST | 2026-12-14 | spot | aggTrades | JSTUSDT | downloaded | `binance/spot/aggTrades/JSTUSDT/JSTUSDT-aggTrades-2026-12-14.zip` | JSTUSDT-aggTrades-2026-12-14.csv | 483,350 | 28,852 | `063c70496433` |
| Control | JST | 2026-12-14 | spot | klines/1m | JSTUSDT | downloaded | `binance/spot/klines/JSTUSDT/1m/JSTUSDT-1m-2026-12-14.zip` | JSTUSDT-1m-2026-12-14.csv | 49,725 | 1,440 | `4b47716832a5` |
| Control | KAVA | 2026-12-14 | futures/um | aggTrades | KAVAUSDT | downloaded | `binance/futures/um/aggTrades/KAVAUSDT/KAVAUSDT-aggTrades-2026-12-14.zip` | KAVAUSDT-aggTrades-2026-12-14.csv | 370,378 | 23,534 | `0f7a6c8560a9` |
| Control | KAVA | 2026-12-14 | futures/um | bookDepth | KAVAUSDT | downloaded | `binance/futures/um/bookDepth/KAVAUSDT/KAVAUSDT-bookDepth-2026-12-14.zip` | KAVAUSDT-bookDepth-2026-12-14.csv | 550,388 | 34,560 | `f6783f8b20a1` |
| Control | KAVA | 2026-12-14 | futures/um | klines/1m | KAVAUSDT | downloaded | `binance/futures/um/klines/KAVAUSDT/1m/KAVAUSDT-1m-2026-12-14.zip` | KAVAUSDT-1m-2026-12-14.csv | 49,219 | 1,440 | `f7f70d3f24d6` |
| Control | KAVA | 2026-12-14 | spot | aggTrades | KAVAUSDT | downloaded | `binance/spot/aggTrades/KAVAUSDT/KAVAUSDT-aggTrades-2026-12-14.zip` | KAVAUSDT-aggTrades-2026-12-14.csv | 69,785 | 4,183 | `c866d95d9805` |
| Control | KAVA | 2026-12-14 | spot | klines/1m | KAVAUSDT | downloaded | `binance/spot/klines/KAVAUSDT/1m/KAVAUSDT-1m-2026-12-14.zip` | KAVAUSDT-1m-2026-12-14.csv | 27,147 | 1,440 | `630deace50a8` |
| Control | KNC | 2026-12-14 | futures/um | aggTrades | KNCUSDT | downloaded | `binance/futures/um/aggTrades/KNCUSDT/KNCUSDT-aggTrades-2026-12-14.zip` | KNCUSDT-aggTrades-2026-12-14.csv | 55,538 | 3,676 | `1f87f5243090` |
| Control | KNC | 2026-12-14 | futures/um | bookDepth | KNCUSDT | downloaded | `binance/futures/um/bookDepth/KNCUSDT/KNCUSDT-bookDepth-2026-12-14.zip` | KNCUSDT-bookDepth-2026-12-14.csv | 446,837 | 34,560 | `0a8d58418326` |
| Control | KNC | 2026-12-14 | futures/um | klines/1m | KNCUSDT | downloaded | `binance/futures/um/klines/KNCUSDT/1m/KNCUSDT-1m-2026-12-14.zip` | KNCUSDT-1m-2026-12-14.csv | 27,116 | 1,440 | `e049281fc781` |
| Control | KNC | 2026-12-14 | spot | aggTrades | KNCUSDT | downloaded | `binance/spot/aggTrades/KNCUSDT/KNCUSDT-aggTrades-2026-12-14.zip` | KNCUSDT-aggTrades-2026-12-14.csv | 23,622 | 1,577 | `130eb3fcb6a4` |
| Control | KNC | 2026-12-14 | spot | klines/1m | KNCUSDT | downloaded | `binance/spot/klines/KNCUSDT/1m/KNCUSDT-1m-2026-12-14.zip` | KNCUSDT-1m-2026-12-14.csv | 15,020 | 1,440 | `fb2395abee8a` |
| Control | LAYER | 2026-12-14 | futures/um | aggTrades | LAYERUSDT | downloaded | `binance/futures/um/aggTrades/LAYERUSDT/LAYERUSDT-aggTrades-2026-12-14.zip` | LAYERUSDT-aggTrades-2026-12-14.csv | 142,092 | 9,063 | `afed56040908` |
| Control | LAYER | 2026-12-14 | futures/um | bookDepth | LAYERUSDT | downloaded | `binance/futures/um/bookDepth/LAYERUSDT/LAYERUSDT-bookDepth-2026-12-14.zip` | LAYERUSDT-bookDepth-2026-12-14.csv | 539,929 | 34,560 | `b2c953250c97` |
| Control | LAYER | 2026-12-14 | futures/um | klines/1m | LAYERUSDT | downloaded | `binance/futures/um/klines/LAYERUSDT/1m/LAYERUSDT-1m-2026-12-14.zip` | LAYERUSDT-1m-2026-12-14.csv | 42,897 | 1,440 | `e5e0e96375ea` |
| Control | LAYER | 2026-12-14 | spot | aggTrades | LAYERUSDT | downloaded | `binance/spot/aggTrades/LAYERUSDT/LAYERUSDT-aggTrades-2026-12-14.zip` | LAYERUSDT-aggTrades-2026-12-14.csv | 17,918 | 1,079 | `709a42df74f2` |
| Control | LAYER | 2026-12-14 | spot | klines/1m | LAYERUSDT | downloaded | `binance/spot/klines/LAYERUSDT/1m/LAYERUSDT-1m-2026-12-14.zip` | LAYERUSDT-1m-2026-12-14.csv | 15,502 | 1,440 | `d2f5d778913f` |
| Control | MOVE | 2026-12-14 | futures/um | aggTrades | MOVEUSDT | downloaded | `binance/futures/um/aggTrades/MOVEUSDT/MOVEUSDT-aggTrades-2026-12-14.zip` | MOVEUSDT-aggTrades-2026-12-14.csv | 298,768 | 19,033 | `b44eb58d5e8a` |
| Control | MOVE | 2026-12-14 | futures/um | bookDepth | MOVEUSDT | downloaded | `binance/futures/um/bookDepth/MOVEUSDT/MOVEUSDT-bookDepth-2026-12-14.zip` | MOVEUSDT-bookDepth-2026-12-14.csv | 535,239 | 34,560 | `8e3e5ae51982` |
| Control | MOVE | 2026-12-14 | futures/um | klines/1m | MOVEUSDT | downloaded | `binance/futures/um/klines/MOVEUSDT/1m/MOVEUSDT-1m-2026-12-14.zip` | MOVEUSDT-1m-2026-12-14.csv | 48,549 | 1,440 | `e02d60658c89` |
| Control | MOVE | 2026-12-14 | spot | aggTrades | MOVEUSDT | downloaded | `binance/spot/aggTrades/MOVEUSDT/MOVEUSDT-aggTrades-2026-12-14.zip` | MOVEUSDT-aggTrades-2026-12-14.csv | 32,859 | 1,791 | `5e3871e1b63c` |
| Control | MOVE | 2026-12-14 | spot | klines/1m | MOVEUSDT | downloaded | `binance/spot/klines/MOVEUSDT/1m/MOVEUSDT-1m-2026-12-14.zip` | MOVEUSDT-1m-2026-12-14.csv | 22,610 | 1,440 | `1f8dc0b08a04` |
| Control | ONT | 2026-12-14 | futures/um | aggTrades | ONTUSDT | downloaded | `binance/futures/um/aggTrades/ONTUSDT/ONTUSDT-aggTrades-2026-12-14.zip` | ONTUSDT-aggTrades-2026-12-14.csv | 166,306 | 10,573 | `1b6b82d9d6db` |
| Control | ONT | 2026-12-14 | futures/um | bookDepth | ONTUSDT | downloaded | `binance/futures/um/bookDepth/ONTUSDT/ONTUSDT-bookDepth-2026-12-14.zip` | ONTUSDT-bookDepth-2026-12-14.csv | 544,824 | 34,560 | `3b6c4279375e` |
| Control | ONT | 2026-12-14 | futures/um | klines/1m | ONTUSDT | downloaded | `binance/futures/um/klines/ONTUSDT/1m/ONTUSDT-1m-2026-12-14.zip` | ONTUSDT-1m-2026-12-14.csv | 43,759 | 1,440 | `94b821ae8e02` |
| Control | ONT | 2026-12-14 | spot | aggTrades | ONTUSDT | downloaded | `binance/spot/aggTrades/ONTUSDT/ONTUSDT-aggTrades-2026-12-14.zip` | ONTUSDT-aggTrades-2026-12-14.csv | 23,859 | 1,375 | `eff3f7f24f31` |
| Control | ONT | 2026-12-14 | spot | klines/1m | ONTUSDT | downloaded | `binance/spot/klines/ONTUSDT/1m/ONTUSDT-1m-2026-12-14.zip` | ONTUSDT-1m-2026-12-14.csv | 19,766 | 1,440 | `8c3641f6da31` |
| Control | PAXG | 2026-12-14 | futures/um | aggTrades | PAXGUSDT | downloaded | `binance/futures/um/aggTrades/PAXGUSDT/PAXGUSDT-aggTrades-2026-12-14.zip` | PAXGUSDT-aggTrades-2026-12-14.csv | 1,489,630 | 116,635 | `9e1001bc4d40` |
| Control | PAXG | 2026-12-14 | futures/um | bookDepth | PAXGUSDT | downloaded | `binance/futures/um/bookDepth/PAXGUSDT/PAXGUSDT-bookDepth-2026-12-14.zip` | PAXGUSDT-bookDepth-2026-12-14.csv | 531,321 | 34,560 | `2da0e7583f48` |
| Control | PAXG | 2026-12-14 | futures/um | klines/1m | PAXGUSDT | downloaded | `binance/futures/um/klines/PAXGUSDT/1m/PAXGUSDT-1m-2026-12-14.zip` | PAXGUSDT-1m-2026-12-14.csv | 55,742 | 1,440 | `34c883720be4` |
| Control | PAXG | 2026-12-14 | spot | aggTrades | PAXGUSDT | downloaded | `binance/spot/aggTrades/PAXGUSDT/PAXGUSDT-aggTrades-2026-12-14.zip` | PAXGUSDT-aggTrades-2026-12-14.csv | 1,593,988 | 115,722 | `a9ae0e6961fa` |
| Control | PAXG | 2026-12-14 | spot | klines/1m | PAXGUSDT | downloaded | `binance/spot/klines/PAXGUSDT/1m/PAXGUSDT-1m-2026-12-14.zip` | PAXGUSDT-1m-2026-12-14.csv | 54,583 | 1,440 | `51fc4f56c58d` |
| Control | PEOPLE | 2026-12-14 | futures/um | aggTrades | PEOPLEUSDT | downloaded | `binance/futures/um/aggTrades/PEOPLEUSDT/PEOPLEUSDT-aggTrades-2026-12-14.zip` | PEOPLEUSDT-aggTrades-2026-12-14.csv | 272,033 | 17,120 | `32bec64d9036` |
| Control | PEOPLE | 2026-12-14 | futures/um | bookDepth | PEOPLEUSDT | downloaded | `binance/futures/um/bookDepth/PEOPLEUSDT/PEOPLEUSDT-bookDepth-2026-12-14.zip` | PEOPLEUSDT-bookDepth-2026-12-14.csv | 546,847 | 34,560 | `2297ed2b39c3` |
| Control | PEOPLE | 2026-12-14 | futures/um | klines/1m | PEOPLEUSDT | downloaded | `binance/futures/um/klines/PEOPLEUSDT/1m/PEOPLEUSDT-1m-2026-12-14.zip` | PEOPLEUSDT-1m-2026-12-14.csv | 47,891 | 1,440 | `a88b28226e2f` |
| Control | PEOPLE | 2026-12-14 | spot | aggTrades | PEOPLEUSDT | downloaded | `binance/spot/aggTrades/PEOPLEUSDT/PEOPLEUSDT-aggTrades-2026-12-14.zip` | PEOPLEUSDT-aggTrades-2026-12-14.csv | 44,328 | 2,606 | `97877acf9fac` |
| Control | PEOPLE | 2026-12-14 | spot | klines/1m | PEOPLEUSDT | downloaded | `binance/spot/klines/PEOPLEUSDT/1m/PEOPLEUSDT-1m-2026-12-14.zip` | PEOPLEUSDT-1m-2026-12-14.csv | 18,147 | 1,440 | `fba5c85be4bc` |
| Control | POLYX | 2026-12-14 | futures/um | aggTrades | POLYXUSDT | downloaded | `binance/futures/um/aggTrades/POLYXUSDT/POLYXUSDT-aggTrades-2026-12-14.zip` | POLYXUSDT-aggTrades-2026-12-14.csv | 133,109 | 8,659 | `003687b8a3d5` |
| Control | POLYX | 2026-12-14 | futures/um | bookDepth | POLYXUSDT | downloaded | `binance/futures/um/bookDepth/POLYXUSDT/POLYXUSDT-bookDepth-2026-12-14.zip` | POLYXUSDT-bookDepth-2026-12-14.csv | 498,776 | 34,560 | `5a72210753c7` |
| Control | POLYX | 2026-12-14 | futures/um | klines/1m | POLYXUSDT | downloaded | `binance/futures/um/klines/POLYXUSDT/1m/POLYXUSDT-1m-2026-12-14.zip` | POLYXUSDT-1m-2026-12-14.csv | 39,385 | 1,440 | `4f4523c70d47` |
| Control | POLYX | 2026-12-14 | spot | aggTrades | POLYXUSDT | downloaded | `binance/spot/aggTrades/POLYXUSDT/POLYXUSDT-aggTrades-2026-12-14.zip` | POLYXUSDT-aggTrades-2026-12-14.csv | 39,687 | 2,351 | `1d87810d3b3b` |
| Control | POLYX | 2026-12-14 | spot | klines/1m | POLYXUSDT | downloaded | `binance/spot/klines/POLYXUSDT/1m/POLYXUSDT-1m-2026-12-14.zip` | POLYXUSDT-1m-2026-12-14.csv | 20,992 | 1,440 | `c08dea22994e` |
| Control | PUNDIX | 2026-12-14 | futures/um | aggTrades | PUNDIXUSDT | downloaded | `binance/futures/um/aggTrades/PUNDIXUSDT/PUNDIXUSDT-aggTrades-2026-12-14.zip` | PUNDIXUSDT-aggTrades-2026-12-14.csv | 123,712 | 8,773 | `91aff23767d2` |
| Control | PUNDIX | 2026-12-14 | futures/um | bookDepth | PUNDIXUSDT | downloaded | `binance/futures/um/bookDepth/PUNDIXUSDT/PUNDIXUSDT-bookDepth-2026-12-14.zip` | PUNDIXUSDT-bookDepth-2026-12-14.csv | 480,759 | 34,560 | `f884ff1a9236` |
| Control | PUNDIX | 2026-12-14 | futures/um | klines/1m | PUNDIXUSDT | downloaded | `binance/futures/um/klines/PUNDIXUSDT/1m/PUNDIXUSDT-1m-2026-12-14.zip` | PUNDIXUSDT-1m-2026-12-14.csv | 36,731 | 1,440 | `a8545fbb783e` |
| Control | PUNDIX | 2026-12-14 | spot | aggTrades | PUNDIXUSDT | downloaded | `binance/spot/aggTrades/PUNDIXUSDT/PUNDIXUSDT-aggTrades-2026-12-14.zip` | PUNDIXUSDT-aggTrades-2026-12-14.csv | 12,235 | 738 | `66100b8fa947` |
| Control | PUNDIX | 2026-12-14 | spot | klines/1m | PUNDIXUSDT | downloaded | `binance/spot/klines/PUNDIXUSDT/1m/PUNDIXUSDT-1m-2026-12-14.zip` | PUNDIXUSDT-1m-2026-12-14.csv | 14,049 | 1,440 | `8f226bec0f81` |
| Control | STEEM | 2026-12-14 | futures/um | aggTrades | STEEMUSDT | downloaded | `binance/futures/um/aggTrades/STEEMUSDT/STEEMUSDT-aggTrades-2026-12-14.zip` | STEEMUSDT-aggTrades-2026-12-14.csv | 135,408 | 9,061 | `99a864b99c20` |
| Control | STEEM | 2026-12-14 | futures/um | bookDepth | STEEMUSDT | downloaded | `binance/futures/um/bookDepth/STEEMUSDT/STEEMUSDT-bookDepth-2026-12-14.zip` | STEEMUSDT-bookDepth-2026-12-14.csv | 482,556 | 34,560 | `f68d5b0bcea1` |
| Control | STEEM | 2026-12-14 | futures/um | klines/1m | STEEMUSDT | downloaded | `binance/futures/um/klines/STEEMUSDT/1m/STEEMUSDT-1m-2026-12-14.zip` | STEEMUSDT-1m-2026-12-14.csv | 38,857 | 1,440 | `775f443ecda0` |
| Control | STEEM | 2026-12-14 | spot | aggTrades | STEEMUSDT | downloaded | `binance/spot/aggTrades/STEEMUSDT/STEEMUSDT-aggTrades-2026-12-14.zip` | STEEMUSDT-aggTrades-2026-12-14.csv | 39,781 | 2,392 | `2020bb0d9467` |
| Control | STEEM | 2026-12-14 | spot | klines/1m | STEEMUSDT | downloaded | `binance/spot/klines/STEEMUSDT/1m/STEEMUSDT-1m-2026-12-14.zip` | STEEMUSDT-1m-2026-12-14.csv | 21,366 | 1,440 | `c8d25940fb26` |
| Control | SUN | 2026-12-14 | futures/um | aggTrades | SUNUSDT | downloaded | `binance/futures/um/aggTrades/SUNUSDT/SUNUSDT-aggTrades-2026-12-14.zip` | SUNUSDT-aggTrades-2026-12-14.csv | 124,476 | 8,052 | `74213fb26fcb` |
| Control | SUN | 2026-12-14 | futures/um | bookDepth | SUNUSDT | downloaded | `binance/futures/um/bookDepth/SUNUSDT/SUNUSDT-bookDepth-2026-12-14.zip` | SUNUSDT-bookDepth-2026-12-14.csv | 515,184 | 34,560 | `bbad1392dd31` |
| Control | SUN | 2026-12-14 | futures/um | klines/1m | SUNUSDT | downloaded | `binance/futures/um/klines/SUNUSDT/1m/SUNUSDT-1m-2026-12-14.zip` | SUNUSDT-1m-2026-12-14.csv | 37,709 | 1,440 | `06b99de0dd87` |
| Control | SUN | 2026-12-14 | spot | aggTrades | SUNUSDT | downloaded | `binance/spot/aggTrades/SUNUSDT/SUNUSDT-aggTrades-2026-12-14.zip` | SUNUSDT-aggTrades-2026-12-14.csv | 27,478 | 1,612 | `7054aec2be22` |
| Control | SUN | 2026-12-14 | spot | klines/1m | SUNUSDT | downloaded | `binance/spot/klines/SUNUSDT/1m/SUNUSDT-1m-2026-12-14.zip` | SUNUSDT-1m-2026-12-14.csv | 18,152 | 1,440 | `3ab509797876` |
| Control | TRB | 2026-12-14 | futures/um | aggTrades | TRBUSDT | downloaded | `binance/futures/um/aggTrades/TRBUSDT/TRBUSDT-aggTrades-2026-12-14.zip` | TRBUSDT-aggTrades-2026-12-14.csv | 536,979 | 40,345 | `86975bec46bf` |
| Control | TRB | 2026-12-14 | futures/um | bookDepth | TRBUSDT | downloaded | `binance/futures/um/bookDepth/TRBUSDT/TRBUSDT-bookDepth-2026-12-14.zip` | TRBUSDT-bookDepth-2026-12-14.csv | 461,685 | 34,560 | `a62ae404514a` |
| Control | TRB | 2026-12-14 | futures/um | klines/1m | TRBUSDT | downloaded | `binance/futures/um/klines/TRBUSDT/1m/TRBUSDT-1m-2026-12-14.zip` | TRBUSDT-1m-2026-12-14.csv | 43,342 | 1,440 | `f122bf448c81` |
| Control | TRB | 2026-12-14 | spot | aggTrades | TRBUSDT | downloaded | `binance/spot/aggTrades/TRBUSDT/TRBUSDT-aggTrades-2026-12-14.zip` | TRBUSDT-aggTrades-2026-12-14.csv | 110,215 | 7,282 | `eb0c591e7788` |
| Control | TRB | 2026-12-14 | spot | klines/1m | TRBUSDT | downloaded | `binance/spot/klines/TRBUSDT/1m/TRBUSDT-1m-2026-12-14.zip` | TRBUSDT-1m-2026-12-14.csv | 23,538 | 1,440 | `03b93924e177` |
| Control | TRX | 2026-12-14 | futures/um | aggTrades | TRXUSDT | downloaded | `binance/futures/um/aggTrades/TRXUSDT/TRXUSDT-aggTrades-2026-12-14.zip` | TRXUSDT-aggTrades-2026-12-14.csv | 936,267 | 65,423 | `f251b57fc2c9` |
| Control | TRX | 2026-12-14 | futures/um | bookDepth | TRXUSDT | downloaded | `binance/futures/um/bookDepth/TRXUSDT/TRXUSDT-bookDepth-2026-12-14.zip` | TRXUSDT-bookDepth-2026-12-14.csv | 545,245 | 34,560 | `be3da376e70c` |
| Control | TRX | 2026-12-14 | futures/um | klines/1m | TRXUSDT | downloaded | `binance/futures/um/klines/TRXUSDT/1m/TRXUSDT-1m-2026-12-14.zip` | TRXUSDT-1m-2026-12-14.csv | 48,790 | 1,440 | `c2b50b21de8f` |
| Control | TRX | 2026-12-14 | spot | aggTrades | TRXUSDT | downloaded | `binance/spot/aggTrades/TRXUSDT/TRXUSDT-aggTrades-2026-12-14.zip` | TRXUSDT-aggTrades-2026-12-14.csv | 948,664 | 57,092 | `e7e48bde99f2` |
| Control | TRX | 2026-12-14 | spot | klines/1m | TRXUSDT | downloaded | `binance/spot/klines/TRXUSDT/1m/TRXUSDT-1m-2026-12-14.zip` | TRXUSDT-1m-2026-12-14.csv | 48,765 | 1,440 | `3b7c604f9ede` |
| Control | TURTLE | 2026-12-14 | futures/um | aggTrades | TURTLEUSDT | downloaded | `binance/futures/um/aggTrades/TURTLEUSDT/TURTLEUSDT-aggTrades-2026-12-14.zip` | TURTLEUSDT-aggTrades-2026-12-14.csv | 170,019 | 11,057 | `1064a388d99b` |
| Control | TURTLE | 2026-12-14 | futures/um | bookDepth | TURTLEUSDT | downloaded | `binance/futures/um/bookDepth/TURTLEUSDT/TURTLEUSDT-bookDepth-2026-12-14.zip` | TURTLEUSDT-bookDepth-2026-12-14.csv | 478,485 | 34,560 | `f6ca312cccdf` |
| Control | TURTLE | 2026-12-14 | futures/um | klines/1m | TURTLEUSDT | downloaded | `binance/futures/um/klines/TURTLEUSDT/1m/TURTLEUSDT-1m-2026-12-14.zip` | TURTLEUSDT-1m-2026-12-14.csv | 42,075 | 1,440 | `7a0f3c3c2221` |
| Control | TURTLE | 2026-12-14 | spot | aggTrades | TURTLEUSDT | downloaded | `binance/spot/aggTrades/TURTLEUSDT/TURTLEUSDT-aggTrades-2026-12-14.zip` | TURTLEUSDT-aggTrades-2026-12-14.csv | 16,056 | 896 | `54689951600a` |
| Control | TURTLE | 2026-12-14 | spot | klines/1m | TURTLEUSDT | downloaded | `binance/spot/klines/TURTLEUSDT/1m/TURTLEUSDT-1m-2026-12-14.zip` | TURTLEUSDT-1m-2026-12-14.csv | 16,079 | 1,440 | `067a06eb7f0d` |
| Control | XAUT | 2026-12-14 | futures/um | aggTrades | XAUTUSDT | downloaded | `binance/futures/um/aggTrades/XAUTUSDT/XAUTUSDT-aggTrades-2026-12-14.zip` | XAUTUSDT-aggTrades-2026-12-14.csv | 909,540 | 65,741 | `a17320b49999` |
| Control | XAUT | 2026-12-14 | futures/um | bookDepth | XAUTUSDT | downloaded | `binance/futures/um/bookDepth/XAUTUSDT/XAUTUSDT-bookDepth-2026-12-14.zip` | XAUTUSDT-bookDepth-2026-12-14.csv | 524,741 | 34,560 | `4bad58cbd94a` |
| Control | XAUT | 2026-12-14 | futures/um | klines/1m | XAUTUSDT | downloaded | `binance/futures/um/klines/XAUTUSDT/1m/XAUTUSDT-1m-2026-12-14.zip` | XAUTUSDT-1m-2026-12-14.csv | 52,501 | 1,440 | `6ec6bddc73f8` |
| Control | XAUT | 2026-12-14 | spot | aggTrades | XAUTUSDT | downloaded | `binance/spot/aggTrades/XAUTUSDT/XAUTUSDT-aggTrades-2026-12-14.zip` | XAUTUSDT-aggTrades-2026-12-14.csv | 740,171 | 50,169 | `8e662f499ebf` |
| Control | XAUT | 2026-12-14 | spot | klines/1m | XAUTUSDT | downloaded | `binance/spot/klines/XAUTUSDT/1m/XAUTUSDT-1m-2026-12-14.zip` | XAUTUSDT-1m-2026-12-14.csv | 54,030 | 1,440 | `23e6a2fe21dc` |
| Control | XLM | 2026-12-14 | futures/um | aggTrades | XLMUSDT | downloaded | `binance/futures/um/aggTrades/XLMUSDT/XLMUSDT-aggTrades-2026-12-14.zip` | XLMUSDT-aggTrades-2026-12-14.csv | 1,119,815 | 74,196 | `9ff92340d00d` |
| Control | XLM | 2026-12-14 | futures/um | bookDepth | XLMUSDT | downloaded | `binance/futures/um/bookDepth/XLMUSDT/XLMUSDT-bookDepth-2026-12-14.zip` | XLMUSDT-bookDepth-2026-12-14.csv | 551,067 | 34,560 | `98e4b466c0ec` |
| Control | XLM | 2026-12-14 | futures/um | klines/1m | XLMUSDT | downloaded | `binance/futures/um/klines/XLMUSDT/1m/XLMUSDT-1m-2026-12-14.zip` | XLMUSDT-1m-2026-12-14.csv | 50,859 | 1,440 | `4887ecde1aa1` |
| Control | XLM | 2026-12-14 | spot | aggTrades | XLMUSDT | downloaded | `binance/spot/aggTrades/XLMUSDT/XLMUSDT-aggTrades-2026-12-14.zip` | XLMUSDT-aggTrades-2026-12-14.csv | 239,232 | 14,112 | `1c03b3ffe814` |
| Control | XLM | 2026-12-14 | spot | klines/1m | XLMUSDT | downloaded | `binance/spot/klines/XLMUSDT/1m/XLMUSDT-1m-2026-12-14.zip` | XLMUSDT-1m-2026-12-14.csv | 40,594 | 1,440 | `380812cef7c7` |
| Control | ZBT | 2026-12-14 | futures/um | aggTrades | ZBTUSDT | downloaded | `binance/futures/um/aggTrades/ZBTUSDT/ZBTUSDT-aggTrades-2026-12-14.zip` | ZBTUSDT-aggTrades-2026-12-14.csv | 265,103 | 18,031 | `bd7e8835fdfe` |
| Control | ZBT | 2026-12-14 | futures/um | bookDepth | ZBTUSDT | downloaded | `binance/futures/um/bookDepth/ZBTUSDT/ZBTUSDT-bookDepth-2026-12-14.zip` | ZBTUSDT-bookDepth-2026-12-14.csv | 513,519 | 34,560 | `444989c31dd8` |
| Control | ZBT | 2026-12-14 | futures/um | klines/1m | ZBTUSDT | downloaded | `binance/futures/um/klines/ZBTUSDT/1m/ZBTUSDT-1m-2026-12-14.zip` | ZBTUSDT-1m-2026-12-14.csv | 44,856 | 1,440 | `b2056d4c59c4` |
| Control | ZBT | 2026-12-14 | spot | aggTrades | ZBTUSDT | downloaded | `binance/spot/aggTrades/ZBTUSDT/ZBTUSDT-aggTrades-2026-12-14.zip` | ZBTUSDT-aggTrades-2026-12-14.csv | 33,517 | 1,943 | `15a9621adda7` |
| Control | ZBT | 2026-12-14 | spot | klines/1m | ZBTUSDT | downloaded | `binance/spot/klines/ZBTUSDT/1m/ZBTUSDT-1m-2026-12-14.zip` | ZBTUSDT-1m-2026-12-14.csv | 20,967 | 1,440 | `7b0e53c3e6ae` |
| Target | ARK | 2026-12-15 | futures/um | aggTrades | ARKUSDT | downloaded | `binance/futures/um/aggTrades/ARKUSDT/ARKUSDT-aggTrades-2026-12-15.zip` | ARKUSDT-aggTrades-2026-12-15.csv | 5,140,467 | 361,134 | `0c02950ab3c8` |
| Target | ARK | 2026-12-15 | futures/um | bookDepth | ARKUSDT | downloaded | `binance/futures/um/bookDepth/ARKUSDT/ARKUSDT-bookDepth-2026-12-15.zip` | ARKUSDT-bookDepth-2026-12-15.csv | 480,548 | 34,524 | `370a71fb870e` |
| Target | ARK | 2026-12-15 | futures/um | klines/1m | ARKUSDT | downloaded | `binance/futures/um/klines/ARKUSDT/1m/ARKUSDT-1m-2026-12-15.zip` | ARKUSDT-1m-2026-12-15.csv | 48,917 | 1,440 | `aaec77024a6f` |
| Target | ARK | 2026-12-15 | spot | aggTrades | ARKBTC | HTTP 404 (NoSuchKey) | `binance/spot/aggTrades/ARKBTC/ARKBTC-aggTrades-2026-12-15.zip` | — | — | — | — |
| Target | ARK | 2026-12-15 | spot | aggTrades | ARKBUSD | HTTP 404 (NoSuchKey) | `binance/spot/aggTrades/ARKBUSD/ARKBUSD-aggTrades-2026-12-15.zip` | — | — | — | — |
| Target | ARK | 2026-12-15 | spot | aggTrades | ARKETH | HTTP 404 (NoSuchKey) | `binance/spot/aggTrades/ARKETH/ARKETH-aggTrades-2026-12-15.zip` | — | — | — | — |
| Target | ARK | 2026-12-15 | spot | aggTrades | ARKTRY | downloaded | `binance/spot/aggTrades/ARKTRY/ARKTRY-aggTrades-2026-12-15.zip` | ARKTRY-aggTrades-2026-12-15.csv | 1,338,655 | 82,878 | `6d8b3ba66095` |
| Target | ARK | 2026-12-15 | spot | aggTrades | ARKUSDT | downloaded | `binance/spot/aggTrades/ARKUSDT/ARKUSDT-aggTrades-2026-12-15.zip` | ARKUSDT-aggTrades-2026-12-15.csv | 2,602,812 | 185,196 | `3a8c9a09c9b0` |
| Target | ARK | 2026-12-15 | spot | klines/1m | ARKBTC | HTTP 404 (NoSuchKey) | `binance/spot/klines/ARKBTC/1m/ARKBTC-1m-2026-12-15.zip` | — | — | — | — |
| Target | ARK | 2026-12-15 | spot | klines/1m | ARKBUSD | HTTP 404 (NoSuchKey) | `binance/spot/klines/ARKBUSD/1m/ARKBUSD-1m-2026-12-15.zip` | — | — | — | — |
| Target | ARK | 2026-12-15 | spot | klines/1m | ARKETH | HTTP 404 (NoSuchKey) | `binance/spot/klines/ARKETH/1m/ARKETH-1m-2026-12-15.zip` | — | — | — | — |
| Target | ARK | 2026-12-15 | spot | klines/1m | ARKTRY | downloaded | `binance/spot/klines/ARKTRY/1m/ARKTRY-1m-2026-12-15.zip` | ARKTRY-1m-2026-12-15.csv | 35,305 | 1,440 | `c2449efb5f0f` |
| Target | ARK | 2026-12-15 | spot | klines/1m | ARKUSDT | downloaded | `binance/spot/klines/ARKUSDT/1m/ARKUSDT-1m-2026-12-15.zip` | ARKUSDT-1m-2026-12-15.csv | 37,446 | 1,440 | `98ac8ccd715a` |
| Target | B2 | 2026-12-15 | futures/um | aggTrades | B2USDT | downloaded | `binance/futures/um/aggTrades/B2USDT/B2USDT-aggTrades-2026-12-15.zip` | B2USDT-aggTrades-2026-12-15.csv | 219,048 | 15,871 | `e735213dfe71` |
| Target | B2 | 2026-12-15 | futures/um | bookDepth | B2USDT | downloaded | `binance/futures/um/bookDepth/B2USDT/B2USDT-bookDepth-2026-12-15.zip` | B2USDT-bookDepth-2026-12-15.csv | 438,403 | 34,524 | `931d5c1437da` |
| Target | B2 | 2026-12-15 | futures/um | klines/1m | B2USDT | downloaded | `binance/futures/um/klines/B2USDT/1m/B2USDT-1m-2026-12-15.zip` | B2USDT-1m-2026-12-15.csv | 39,057 | 1,440 | `b72881eeff8a` |
| Target | BASED | 2026-12-15 | futures/um | aggTrades | BASEDUSDT | downloaded | `binance/futures/um/aggTrades/BASEDUSDT/BASEDUSDT-aggTrades-2026-12-15.zip` | BASEDUSDT-aggTrades-2026-12-15.csv | 2,081,813 | 150,018 | `958a75f60287` |
| Target | BASED | 2026-12-15 | futures/um | bookDepth | BASEDUSDT | downloaded | `binance/futures/um/bookDepth/BASEDUSDT/BASEDUSDT-bookDepth-2026-12-15.zip` | BASEDUSDT-bookDepth-2026-12-15.csv | 501,044 | 34,524 | `1253e60859f9` |
| Target | BASED | 2026-12-15 | futures/um | klines/1m | BASEDUSDT | downloaded | `binance/futures/um/klines/BASEDUSDT/1m/BASEDUSDT-1m-2026-12-15.zip` | BASEDUSDT-1m-2026-12-15.csv | 52,564 | 1,440 | `045868cfd3a1` |
| Target | CLO | 2026-12-15 | futures/um | aggTrades | CLOUSDT | downloaded | `binance/futures/um/aggTrades/CLOUSDT/CLOUSDT-aggTrades-2026-12-15.zip` | CLOUSDT-aggTrades-2026-12-15.csv | 217,045 | 14,780 | `192dc7710619` |
| Target | CLO | 2026-12-15 | futures/um | bookDepth | CLOUSDT | downloaded | `binance/futures/um/bookDepth/CLOUSDT/CLOUSDT-bookDepth-2026-12-15.zip` | CLOUSDT-bookDepth-2026-12-15.csv | 486,855 | 34,524 | `f639e01e8029` |
| Target | CLO | 2026-12-15 | futures/um | klines/1m | CLOUSDT | downloaded | `binance/futures/um/klines/CLOUSDT/1m/CLOUSDT-1m-2026-12-15.zip` | CLOUSDT-1m-2026-12-15.csv | 44,265 | 1,440 | `061e51cc16cd` |
| Target | EDEN (OPENEDEN) | 2026-12-15 | futures/um | aggTrades | EDENUSDT | downloaded | `binance/futures/um/aggTrades/EDENUSDT/EDENUSDT-aggTrades-2026-12-15.zip` | EDENUSDT-aggTrades-2026-12-15.csv | 77,698,894 | 6,027,468 | `e45e8b515aa9` |
| Target | EDEN (OPENEDEN) | 2026-12-15 | futures/um | bookDepth | EDENUSDT | downloaded | `binance/futures/um/bookDepth/EDENUSDT/EDENUSDT-bookDepth-2026-12-15.zip` | EDENUSDT-bookDepth-2026-12-15.csv | 525,277 | 34,524 | `304303e1b334` |
| Target | EDEN (OPENEDEN) | 2026-12-15 | futures/um | klines/1m | EDENUSDT | downloaded | `binance/futures/um/klines/EDENUSDT/1m/EDENUSDT-1m-2026-12-15.zip` | EDENUSDT-1m-2026-12-15.csv | 64,442 | 1,440 | `5288c21bd7c4` |
| Target | EDEN (OPENEDEN) | 2026-12-15 | spot | aggTrades | EDENBNB | HTTP 404 (NoSuchKey) | `binance/spot/aggTrades/EDENBNB/EDENBNB-aggTrades-2026-12-15.zip` | — | — | — | — |
| Target | EDEN (OPENEDEN) | 2026-12-15 | spot | aggTrades | EDENFDUSD | HTTP 404 (NoSuchKey) | `binance/spot/aggTrades/EDENFDUSD/EDENFDUSD-aggTrades-2026-12-15.zip` | — | — | — | — |
| Target | EDEN (OPENEDEN) | 2026-12-15 | spot | aggTrades | EDENTRY | downloaded | `binance/spot/aggTrades/EDENTRY/EDENTRY-aggTrades-2026-12-15.zip` | EDENTRY-aggTrades-2026-12-15.csv | 3,259,179 | 201,270 | `dfebe383c403` |
| Target | EDEN (OPENEDEN) | 2026-12-15 | spot | aggTrades | EDENUSDC | downloaded | `binance/spot/aggTrades/EDENUSDC/EDENUSDC-aggTrades-2026-12-15.zip` | EDENUSDC-aggTrades-2026-12-15.csv | 426,397 | 26,543 | `669ca964dcb2` |
| Target | EDEN (OPENEDEN) | 2026-12-15 | spot | aggTrades | EDENUSDT | downloaded | `binance/spot/aggTrades/EDENUSDT/EDENUSDT-aggTrades-2026-12-15.zip` | EDENUSDT-aggTrades-2026-12-15.csv | 11,859,016 | 786,249 | `bfa50e863e9d` |
| Target | EDEN (OPENEDEN) | 2026-12-15 | spot | klines/1m | EDENBNB | HTTP 404 (NoSuchKey) | `binance/spot/klines/EDENBNB/1m/EDENBNB-1m-2026-12-15.zip` | — | — | — | — |
| Target | EDEN (OPENEDEN) | 2026-12-15 | spot | klines/1m | EDENFDUSD | HTTP 404 (NoSuchKey) | `binance/spot/klines/EDENFDUSD/1m/EDENFDUSD-1m-2026-12-15.zip` | — | — | — | — |
| Target | EDEN (OPENEDEN) | 2026-12-15 | spot | klines/1m | EDENTRY | downloaded | `binance/spot/klines/EDENTRY/1m/EDENTRY-1m-2026-12-15.zip` | EDENTRY-1m-2026-12-15.csv | 61,956 | 1,440 | `122ef35bdf8f` |
| Target | EDEN (OPENEDEN) | 2026-12-15 | spot | klines/1m | EDENUSDC | downloaded | `binance/spot/klines/EDENUSDC/1m/EDENUSDC-1m-2026-12-15.zip` | EDENUSDC-1m-2026-12-15.csv | 50,587 | 1,440 | `e869a4f41ad0` |
| Target | EDEN (OPENEDEN) | 2026-12-15 | spot | klines/1m | EDENUSDT | downloaded | `binance/spot/klines/EDENUSDT/1m/EDENUSDT-1m-2026-12-15.zip` | EDENUSDT-1m-2026-12-15.csv | 65,389 | 1,440 | `45d8fcfb0baf` |
| Target | FRAX | 2026-12-15 | futures/um | aggTrades | FRAXUSDT | downloaded | `binance/futures/um/aggTrades/FRAXUSDT/FRAXUSDT-aggTrades-2026-12-15.zip` | FRAXUSDT-aggTrades-2026-12-15.csv | 8,972,728 | 663,129 | `1e3ae66f020b` |
| Target | FRAX | 2026-12-15 | futures/um | bookDepth | FRAXUSDT | downloaded | `binance/futures/um/bookDepth/FRAXUSDT/FRAXUSDT-bookDepth-2026-12-15.zip` | FRAXUSDT-bookDepth-2026-12-15.csv | 470,548 | 34,524 | `51bab5f467d8` |
| Target | FRAX | 2026-12-15 | futures/um | klines/1m | FRAXUSDT | downloaded | `binance/futures/um/klines/FRAXUSDT/1m/FRAXUSDT-1m-2026-12-15.zip` | FRAXUSDT-1m-2026-12-15.csv | 49,515 | 1,440 | `f2abf134474c` |
| Target | FRAX | 2026-12-15 | spot | aggTrades | FRAXUSDT | downloaded | `binance/spot/aggTrades/FRAXUSDT/FRAXUSDT-aggTrades-2026-12-15.zip` | FRAXUSDT-aggTrades-2026-12-15.csv | 1,978,167 | 130,360 | `a481a9fafe0a` |
| Target | FRAX | 2026-12-15 | spot | klines/1m | FRAXUSDT | downloaded | `binance/spot/klines/FRAXUSDT/1m/FRAXUSDT-1m-2026-12-15.zip` | FRAXUSDT-1m-2026-12-15.csv | 43,568 | 1,440 | `f59f4cd7924f` |
| Target | NOT | 2026-12-15 | futures/um | aggTrades | NOTUSDT | downloaded | `binance/futures/um/aggTrades/NOTUSDT/NOTUSDT-aggTrades-2026-12-15.zip` | NOTUSDT-aggTrades-2026-12-15.csv | 236,907 | 14,205 | `bd72e7f07c7b` |
| Target | NOT | 2026-12-15 | futures/um | bookDepth | NOTUSDT | downloaded | `binance/futures/um/bookDepth/NOTUSDT/NOTUSDT-bookDepth-2026-12-15.zip` | NOTUSDT-bookDepth-2026-12-15.csv | 589,194 | 34,524 | `9ddd0e03c58d` |
| Target | NOT | 2026-12-15 | futures/um | klines/1m | NOTUSDT | downloaded | `binance/futures/um/klines/NOTUSDT/1m/NOTUSDT-1m-2026-12-15.zip` | NOTUSDT-1m-2026-12-15.csv | 49,304 | 1,440 | `21d58011a23e` |
| Target | NOT | 2026-12-15 | spot | aggTrades | NOTBNB | HTTP 404 (NoSuchKey) | `binance/spot/aggTrades/NOTBNB/NOTBNB-aggTrades-2026-12-15.zip` | — | — | — | — |
| Target | NOT | 2026-12-15 | spot | aggTrades | NOTBRL | HTTP 404 (NoSuchKey) | `binance/spot/aggTrades/NOTBRL/NOTBRL-aggTrades-2026-12-15.zip` | — | — | — | — |
| Target | NOT | 2026-12-15 | spot | aggTrades | NOTEUR | HTTP 404 (NoSuchKey) | `binance/spot/aggTrades/NOTEUR/NOTEUR-aggTrades-2026-12-15.zip` | — | — | — | — |
| Target | NOT | 2026-12-15 | spot | aggTrades | NOTFDUSD | HTTP 404 (NoSuchKey) | `binance/spot/aggTrades/NOTFDUSD/NOTFDUSD-aggTrades-2026-12-15.zip` | — | — | — | — |
| Target | NOT | 2026-12-15 | spot | aggTrades | NOTTRY | downloaded | `binance/spot/aggTrades/NOTTRY/NOTTRY-aggTrades-2026-12-15.zip` | NOTTRY-aggTrades-2026-12-15.csv | 2,763 | 141 | `292c10e99194` |
| Target | NOT | 2026-12-15 | spot | aggTrades | NOTUSDC | downloaded | `binance/spot/aggTrades/NOTUSDC/NOTUSDC-aggTrades-2026-12-15.zip` | NOTUSDC-aggTrades-2026-12-15.csv | 3,813 | 200 | `28111391604b` |
| Target | NOT | 2026-12-15 | spot | aggTrades | NOTUSDT | downloaded | `binance/spot/aggTrades/NOTUSDT/NOTUSDT-aggTrades-2026-12-15.zip` | NOTUSDT-aggTrades-2026-12-15.csv | 75,307 | 4,753 | `1a991ef25abb` |
| Target | NOT | 2026-12-15 | spot | klines/1m | NOTBNB | HTTP 404 (NoSuchKey) | `binance/spot/klines/NOTBNB/1m/NOTBNB-1m-2026-12-15.zip` | — | — | — | — |
| Target | NOT | 2026-12-15 | spot | klines/1m | NOTBRL | HTTP 404 (NoSuchKey) | `binance/spot/klines/NOTBRL/1m/NOTBRL-1m-2026-12-15.zip` | — | — | — | — |
| Target | NOT | 2026-12-15 | spot | klines/1m | NOTEUR | HTTP 404 (NoSuchKey) | `binance/spot/klines/NOTEUR/1m/NOTEUR-1m-2026-12-15.zip` | — | — | — | — |
| Target | NOT | 2026-12-15 | spot | klines/1m | NOTFDUSD | HTTP 404 (NoSuchKey) | `binance/spot/klines/NOTFDUSD/1m/NOTFDUSD-1m-2026-12-15.zip` | — | — | — | — |
| Target | NOT | 2026-12-15 | spot | klines/1m | NOTTRY | downloaded | `binance/spot/klines/NOTTRY/1m/NOTTRY-1m-2026-12-15.zip` | NOTTRY-1m-2026-12-15.csv | 11,459 | 1,440 | `df13581b3ead` |
| Target | NOT | 2026-12-15 | spot | klines/1m | NOTUSDC | downloaded | `binance/spot/klines/NOTUSDC/1m/NOTUSDC-1m-2026-12-15.zip` | NOTUSDC-1m-2026-12-15.csv | 12,122 | 1,440 | `3829c6f17fec` |
| Target | NOT | 2026-12-15 | spot | klines/1m | NOTUSDT | downloaded | `binance/spot/klines/NOTUSDT/1m/NOTUSDT-1m-2026-12-15.zip` | NOTUSDT-1m-2026-12-15.csv | 23,749 | 1,440 | `b246dd65f8b4` |
| Target | POWER | 2026-12-15 | futures/um | aggTrades | POWERUSDT | downloaded | `binance/futures/um/aggTrades/POWERUSDT/POWERUSDT-aggTrades-2026-12-15.zip` | POWERUSDT-aggTrades-2026-12-15.csv | 12,066,593 | 937,752 | `dd6ee634fcb1` |
| Target | POWER | 2026-12-15 | futures/um | bookDepth | POWERUSDT | downloaded | `binance/futures/um/bookDepth/POWERUSDT/POWERUSDT-bookDepth-2026-12-15.zip` | POWERUSDT-bookDepth-2026-12-15.csv | 504,018 | 34,524 | `93d1924b7047` |
| Target | POWER | 2026-12-15 | futures/um | klines/1m | POWERUSDT | downloaded | `binance/futures/um/klines/POWERUSDT/1m/POWERUSDT-1m-2026-12-15.zip` | POWERUSDT-1m-2026-12-15.csv | 58,914 | 1,440 | `f63916a6ee30` |
| Target | SENT | 2026-12-15 | futures/um | aggTrades | SENTUSDT | downloaded | `binance/futures/um/aggTrades/SENTUSDT/SENTUSDT-aggTrades-2026-12-15.zip` | SENTUSDT-aggTrades-2026-12-15.csv | 833,575 | 55,167 | `8c5e06022421` |
| Target | SENT | 2026-12-15 | futures/um | bookDepth | SENTUSDT | downloaded | `binance/futures/um/bookDepth/SENTUSDT/SENTUSDT-bookDepth-2026-12-15.zip` | SENTUSDT-bookDepth-2026-12-15.csv | 524,757 | 34,524 | `267e6ac41b1d` |
| Target | SENT | 2026-12-15 | futures/um | klines/1m | SENTUSDT | downloaded | `binance/futures/um/klines/SENTUSDT/1m/SENTUSDT-1m-2026-12-15.zip` | SENTUSDT-1m-2026-12-15.csv | 51,464 | 1,440 | `0da9199c1583` |
| Target | SENT | 2026-12-15 | spot | aggTrades | SENTTRY | downloaded | `binance/spot/aggTrades/SENTTRY/SENTTRY-aggTrades-2026-12-15.zip` | SENTTRY-aggTrades-2026-12-15.csv | 110,478 | 6,780 | `1d94c008e184` |
| Target | SENT | 2026-12-15 | spot | aggTrades | SENTUSDC | downloaded | `binance/spot/aggTrades/SENTUSDC/SENTUSDC-aggTrades-2026-12-15.zip` | SENTUSDC-aggTrades-2026-12-15.csv | 17,258 | 1,025 | `f6b7f4145da0` |
| Target | SENT | 2026-12-15 | spot | aggTrades | SENTUSDT | downloaded | `binance/spot/aggTrades/SENTUSDT/SENTUSDT-aggTrades-2026-12-15.zip` | SENTUSDT-aggTrades-2026-12-15.csv | 742,375 | 48,483 | `cb32c0f206b7` |
| Target | SENT | 2026-12-15 | spot | klines/1m | SENTTRY | downloaded | `binance/spot/klines/SENTTRY/1m/SENTTRY-1m-2026-12-15.zip` | SENTTRY-1m-2026-12-15.csv | 37,684 | 1,440 | `3118770fd3d9` |
| Target | SENT | 2026-12-15 | spot | klines/1m | SENTUSDC | downloaded | `binance/spot/klines/SENTUSDC/1m/SENTUSDC-1m-2026-12-15.zip` | SENTUSDC-1m-2026-12-15.csv | 18,607 | 1,440 | `c94b8e868bf7` |
| Target | SENT | 2026-12-15 | spot | klines/1m | SENTUSDT | downloaded | `binance/spot/klines/SENTUSDT/1m/SENTUSDT-1m-2026-12-15.zip` | SENTUSDT-1m-2026-12-15.csv | 49,344 | 1,440 | `e00a5905b738` |
| Control | 1000SHIB | 2026-12-15 | futures/um | aggTrades | 1000SHIBUSDT | downloaded | `binance/futures/um/aggTrades/1000SHIBUSDT/1000SHIBUSDT-aggTrades-2026-12-15.zip` | 1000SHIBUSDT-aggTrades-2026-12-15.csv | 818,195 | 51,562 | `4e6c9310a12f` |
| Control | 1000SHIB | 2026-12-15 | futures/um | bookDepth | 1000SHIBUSDT | downloaded | `binance/futures/um/bookDepth/1000SHIBUSDT/1000SHIBUSDT-bookDepth-2026-12-15.zip` | 1000SHIBUSDT-bookDepth-2026-12-15.csv | 594,342 | 34,524 | `33660e09ce98` |
| Control | 1000SHIB | 2026-12-15 | futures/um | klines/1m | 1000SHIBUSDT | downloaded | `binance/futures/um/klines/1000SHIBUSDT/1m/1000SHIBUSDT-1m-2026-12-15.zip` | 1000SHIBUSDT-1m-2026-12-15.csv | 52,703 | 1,440 | `6f2c15148165` |
| Control | 1000SHIB | 2026-12-15 | spot | aggTrades | 1000SHIBUSDT | HTTP 404 (NoSuchKey) | `binance/spot/aggTrades/1000SHIBUSDT/1000SHIBUSDT-aggTrades-2026-12-15.zip` | — | — | — | — |
| Control | 1000SHIB | 2026-12-15 | spot | klines/1m | 1000SHIBUSDT | HTTP 404 (NoSuchKey) | `binance/spot/klines/1000SHIBUSDT/1m/1000SHIBUSDT-1m-2026-12-15.zip` | — | — | — | — |
| Control | A | 2026-12-15 | futures/um | aggTrades | AUSDT | downloaded | `binance/futures/um/aggTrades/AUSDT/AUSDT-aggTrades-2026-12-15.zip` | AUSDT-aggTrades-2026-12-15.csv | 363,040 | 25,171 | `17039fc4c7db` |
| Control | A | 2026-12-15 | futures/um | bookDepth | AUSDT | downloaded | `binance/futures/um/bookDepth/AUSDT/AUSDT-bookDepth-2026-12-15.zip` | AUSDT-bookDepth-2026-12-15.csv | 513,160 | 34,524 | `1ce66387c71f` |
| Control | A | 2026-12-15 | futures/um | klines/1m | AUSDT | downloaded | `binance/futures/um/klines/AUSDT/1m/AUSDT-1m-2026-12-15.zip` | AUSDT-1m-2026-12-15.csv | 46,650 | 1,440 | `137d354e0504` |
| Control | A | 2026-12-15 | spot | aggTrades | AUSDT | downloaded | `binance/spot/aggTrades/AUSDT/AUSDT-aggTrades-2026-12-15.zip` | AUSDT-aggTrades-2026-12-15.csv | 73,923 | 4,482 | `711cd6435ab8` |
| Control | A | 2026-12-15 | spot | klines/1m | AUSDT | downloaded | `binance/spot/klines/AUSDT/1m/AUSDT-1m-2026-12-15.zip` | AUSDT-1m-2026-12-15.csv | 25,699 | 1,440 | `4ce2e23cd71f` |
| Control | ASTER | 2026-12-15 | futures/um | aggTrades | ASTERUSDT | downloaded | `binance/futures/um/aggTrades/ASTERUSDT/ASTERUSDT-aggTrades-2026-12-15.zip` | ASTERUSDT-aggTrades-2026-12-15.csv | 1,482,298 | 106,269 | `fda554334264` |
| Control | ASTER | 2026-12-15 | futures/um | bookDepth | ASTERUSDT | downloaded | `binance/futures/um/bookDepth/ASTERUSDT/ASTERUSDT-bookDepth-2026-12-15.zip` | ASTERUSDT-bookDepth-2026-12-15.csv | 507,147 | 34,524 | `47814463b9b1` |
| Control | ASTER | 2026-12-15 | futures/um | klines/1m | ASTERUSDT | downloaded | `binance/futures/um/klines/ASTERUSDT/1m/ASTERUSDT-1m-2026-12-15.zip` | ASTERUSDT-1m-2026-12-15.csv | 50,325 | 1,440 | `83589ae78e3f` |
| Control | ASTER | 2026-12-15 | spot | aggTrades | ASTERUSDT | downloaded | `binance/spot/aggTrades/ASTERUSDT/ASTERUSDT-aggTrades-2026-12-15.zip` | ASTERUSDT-aggTrades-2026-12-15.csv | 1,985,311 | 132,794 | `de716e1fbc67` |
| Control | ASTER | 2026-12-15 | spot | klines/1m | ASTERUSDT | downloaded | `binance/spot/klines/ASTERUSDT/1m/ASTERUSDT-1m-2026-12-15.zip` | ASTERUSDT-1m-2026-12-15.csv | 56,488 | 1,440 | `c83eb97330b0` |
| Control | AVNT | 2026-12-15 | futures/um | aggTrades | AVNTUSDT | downloaded | `binance/futures/um/aggTrades/AVNTUSDT/AVNTUSDT-aggTrades-2026-12-15.zip` | AVNTUSDT-aggTrades-2026-12-15.csv | 761,807 | 56,292 | `35707bad07b2` |
| Control | AVNT | 2026-12-15 | futures/um | bookDepth | AVNTUSDT | downloaded | `binance/futures/um/bookDepth/AVNTUSDT/AVNTUSDT-bookDepth-2026-12-15.zip` | AVNTUSDT-bookDepth-2026-12-15.csv | 502,950 | 34,524 | `1ce4f921ff7a` |
| Control | AVNT | 2026-12-15 | futures/um | klines/1m | AVNTUSDT | downloaded | `binance/futures/um/klines/AVNTUSDT/1m/AVNTUSDT-1m-2026-12-15.zip` | AVNTUSDT-1m-2026-12-15.csv | 49,105 | 1,440 | `06d52541d4f7` |
| Control | AVNT | 2026-12-15 | spot | aggTrades | AVNTUSDT | downloaded | `binance/spot/aggTrades/AVNTUSDT/AVNTUSDT-aggTrades-2026-12-15.zip` | AVNTUSDT-aggTrades-2026-12-15.csv | 81,672 | 5,079 | `6592a86d07a9` |
| Control | AVNT | 2026-12-15 | spot | klines/1m | AVNTUSDT | downloaded | `binance/spot/klines/AVNTUSDT/1m/AVNTUSDT-1m-2026-12-15.zip` | AVNTUSDT-1m-2026-12-15.csv | 23,713 | 1,440 | `28dbfae1d50b` |
| Control | BCH | 2026-12-15 | futures/um | aggTrades | BCHUSDT | downloaded | `binance/futures/um/aggTrades/BCHUSDT/BCHUSDT-aggTrades-2026-12-15.zip` | BCHUSDT-aggTrades-2026-12-15.csv | 1,748,924 | 116,881 | `f76ed8cec9d3` |
| Control | BCH | 2026-12-15 | futures/um | bookDepth | BCHUSDT | downloaded | `binance/futures/um/bookDepth/BCHUSDT/BCHUSDT-bookDepth-2026-12-15.zip` | BCHUSDT-bookDepth-2026-12-15.csv | 557,442 | 34,524 | `253b051538d9` |
| Control | BCH | 2026-12-15 | futures/um | klines/1m | BCHUSDT | downloaded | `binance/futures/um/klines/BCHUSDT/1m/BCHUSDT-1m-2026-12-15.zip` | BCHUSDT-1m-2026-12-15.csv | 53,109 | 1,440 | `bb45bb452517` |
| Control | BCH | 2026-12-15 | spot | aggTrades | BCHUSDT | downloaded | `binance/spot/aggTrades/BCHUSDT/BCHUSDT-aggTrades-2026-12-15.zip` | BCHUSDT-aggTrades-2026-12-15.csv | 293,285 | 16,880 | `17184bd8eefb` |
| Control | BCH | 2026-12-15 | spot | klines/1m | BCHUSDT | downloaded | `binance/spot/klines/BCHUSDT/1m/BCHUSDT-1m-2026-12-15.zip` | BCHUSDT-1m-2026-12-15.csv | 44,412 | 1,440 | `37f4b7dcf4f0` |
| Control | C | 2026-12-15 | futures/um | aggTrades | CUSDT | downloaded | `binance/futures/um/aggTrades/CUSDT/CUSDT-aggTrades-2026-12-15.zip` | CUSDT-aggTrades-2026-12-15.csv | 437,865 | 31,252 | `7c490fab7130` |
| Control | C | 2026-12-15 | futures/um | bookDepth | CUSDT | downloaded | `binance/futures/um/bookDepth/CUSDT/CUSDT-bookDepth-2026-12-15.zip` | CUSDT-bookDepth-2026-12-15.csv | 488,733 | 34,524 | `1e5623feb8a3` |
| Control | C | 2026-12-15 | futures/um | klines/1m | CUSDT | downloaded | `binance/futures/um/klines/CUSDT/1m/CUSDT-1m-2026-12-15.zip` | CUSDT-1m-2026-12-15.csv | 45,258 | 1,440 | `cd42bda4e152` |
| Control | C | 2026-12-15 | spot | aggTrades | CUSDT | downloaded | `binance/spot/aggTrades/CUSDT/CUSDT-aggTrades-2026-12-15.zip` | CUSDT-aggTrades-2026-12-15.csv | 264,269 | 17,169 | `1af1ef4cff74` |
| Control | C | 2026-12-15 | spot | klines/1m | CUSDT | downloaded | `binance/spot/klines/CUSDT/1m/CUSDT-1m-2026-12-15.zip` | CUSDT-1m-2026-12-15.csv | 26,160 | 1,440 | `a017b5e8cfca` |
| Control | CAKE | 2026-12-15 | futures/um | aggTrades | CAKEUSDT | downloaded | `binance/futures/um/aggTrades/CAKEUSDT/CAKEUSDT-aggTrades-2026-12-15.zip` | CAKEUSDT-aggTrades-2026-12-15.csv | 678,065 | 49,516 | `47922408575c` |
| Control | CAKE | 2026-12-15 | futures/um | bookDepth | CAKEUSDT | downloaded | `binance/futures/um/bookDepth/CAKEUSDT/CAKEUSDT-bookDepth-2026-12-15.zip` | CAKEUSDT-bookDepth-2026-12-15.csv | 480,877 | 34,524 | `f2c3db0bf159` |
| Control | CAKE | 2026-12-15 | futures/um | klines/1m | CAKEUSDT | downloaded | `binance/futures/um/klines/CAKEUSDT/1m/CAKEUSDT-1m-2026-12-15.zip` | CAKEUSDT-1m-2026-12-15.csv | 46,615 | 1,440 | `42aa3c39e00f` |
| Control | CAKE | 2026-12-15 | spot | aggTrades | CAKEUSDT | downloaded | `binance/spot/aggTrades/CAKEUSDT/CAKEUSDT-aggTrades-2026-12-15.zip` | CAKEUSDT-aggTrades-2026-12-15.csv | 225,511 | 12,726 | `f2608ff26bb5` |
| Control | CAKE | 2026-12-15 | spot | klines/1m | CAKEUSDT | downloaded | `binance/spot/klines/CAKEUSDT/1m/CAKEUSDT-1m-2026-12-15.zip` | CAKEUSDT-1m-2026-12-15.csv | 45,729 | 1,440 | `d055262e3756` |
| Control | ENJ | 2026-12-15 | futures/um | aggTrades | ENJUSDT | downloaded | `binance/futures/um/aggTrades/ENJUSDT/ENJUSDT-aggTrades-2026-12-15.zip` | ENJUSDT-aggTrades-2026-12-15.csv | 174,913 | 11,288 | `6c051e67f238` |
| Control | ENJ | 2026-12-15 | futures/um | bookDepth | ENJUSDT | downloaded | `binance/futures/um/bookDepth/ENJUSDT/ENJUSDT-bookDepth-2026-12-15.zip` | ENJUSDT-bookDepth-2026-12-15.csv | 515,106 | 34,524 | `ed51c21dec44` |
| Control | ENJ | 2026-12-15 | futures/um | klines/1m | ENJUSDT | downloaded | `binance/futures/um/klines/ENJUSDT/1m/ENJUSDT-1m-2026-12-15.zip` | ENJUSDT-1m-2026-12-15.csv | 40,151 | 1,440 | `2838306282f4` |
| Control | ENJ | 2026-12-15 | spot | aggTrades | ENJUSDT | downloaded | `binance/spot/aggTrades/ENJUSDT/ENJUSDT-aggTrades-2026-12-15.zip` | ENJUSDT-aggTrades-2026-12-15.csv | 147,407 | 9,566 | `d321e47377df` |
| Control | ENJ | 2026-12-15 | spot | klines/1m | ENJUSDT | downloaded | `binance/spot/klines/ENJUSDT/1m/ENJUSDT-1m-2026-12-15.zip` | ENJUSDT-1m-2026-12-15.csv | 27,687 | 1,440 | `60ca041abee8` |
| Control | GAS | 2026-12-15 | futures/um | aggTrades | GASUSDT | downloaded | `binance/futures/um/aggTrades/GASUSDT/GASUSDT-aggTrades-2026-12-15.zip` | GASUSDT-aggTrades-2026-12-15.csv | 152,223 | 10,315 | `945e057e9363` |
| Control | GAS | 2026-12-15 | futures/um | bookDepth | GASUSDT | downloaded | `binance/futures/um/bookDepth/GASUSDT/GASUSDT-bookDepth-2026-12-15.zip` | GASUSDT-bookDepth-2026-12-15.csv | 469,743 | 34,524 | `35c1566e1be1` |
| Control | GAS | 2026-12-15 | futures/um | klines/1m | GASUSDT | downloaded | `binance/futures/um/klines/GASUSDT/1m/GASUSDT-1m-2026-12-15.zip` | GASUSDT-1m-2026-12-15.csv | 37,639 | 1,440 | `81ee726d9a33` |
| Control | GAS | 2026-12-15 | spot | aggTrades | GASUSDT | downloaded | `binance/spot/aggTrades/GASUSDT/GASUSDT-aggTrades-2026-12-15.zip` | GASUSDT-aggTrades-2026-12-15.csv | 89,938 | 5,705 | `9597aff3bc87` |
| Control | GAS | 2026-12-15 | spot | klines/1m | GASUSDT | downloaded | `binance/spot/klines/GASUSDT/1m/GASUSDT-1m-2026-12-15.zip` | GASUSDT-1m-2026-12-15.csv | 21,616 | 1,440 | `34fc2534b6d8` |
| Control | HIVE | 2026-12-15 | futures/um | aggTrades | HIVEUSDT | downloaded | `binance/futures/um/aggTrades/HIVEUSDT/HIVEUSDT-aggTrades-2026-12-15.zip` | HIVEUSDT-aggTrades-2026-12-15.csv | 161,335 | 10,562 | `f1ea05b7e2fc` |
| Control | HIVE | 2026-12-15 | futures/um | bookDepth | HIVEUSDT | downloaded | `binance/futures/um/bookDepth/HIVEUSDT/HIVEUSDT-bookDepth-2026-12-15.zip` | HIVEUSDT-bookDepth-2026-12-15.csv | 501,472 | 34,524 | `2382556b57b6` |
| Control | HIVE | 2026-12-15 | futures/um | klines/1m | HIVEUSDT | downloaded | `binance/futures/um/klines/HIVEUSDT/1m/HIVEUSDT-1m-2026-12-15.zip` | HIVEUSDT-1m-2026-12-15.csv | 41,395 | 1,440 | `7759dc154494` |
| Control | HIVE | 2026-12-15 | spot | aggTrades | HIVEUSDT | downloaded | `binance/spot/aggTrades/HIVEUSDT/HIVEUSDT-aggTrades-2026-12-15.zip` | HIVEUSDT-aggTrades-2026-12-15.csv | 26,324 | 1,631 | `3fc1853e28e3` |
| Control | HIVE | 2026-12-15 | spot | klines/1m | HIVEUSDT | downloaded | `binance/spot/klines/HIVEUSDT/1m/HIVEUSDT-1m-2026-12-15.zip` | HIVEUSDT-1m-2026-12-15.csv | 16,346 | 1,440 | `3dfec490cff8` |
| Control | ID | 2026-12-15 | futures/um | aggTrades | IDUSDT | downloaded | `binance/futures/um/aggTrades/IDUSDT/IDUSDT-aggTrades-2026-12-15.zip` | IDUSDT-aggTrades-2026-12-15.csv | 190,579 | 12,164 | `5846452dd577` |
| Control | ID | 2026-12-15 | futures/um | bookDepth | IDUSDT | downloaded | `binance/futures/um/bookDepth/IDUSDT/IDUSDT-bookDepth-2026-12-15.zip` | IDUSDT-bookDepth-2026-12-15.csv | 511,397 | 34,524 | `5df8cc534a07` |
| Control | ID | 2026-12-15 | futures/um | klines/1m | IDUSDT | downloaded | `binance/futures/um/klines/IDUSDT/1m/IDUSDT-1m-2026-12-15.zip` | IDUSDT-1m-2026-12-15.csv | 43,454 | 1,440 | `01405e6d205d` |
| Control | ID | 2026-12-15 | spot | aggTrades | IDUSDT | downloaded | `binance/spot/aggTrades/IDUSDT/IDUSDT-aggTrades-2026-12-15.zip` | IDUSDT-aggTrades-2026-12-15.csv | 41,396 | 2,614 | `e6752fb8bb9f` |
| Control | ID | 2026-12-15 | spot | klines/1m | IDUSDT | downloaded | `binance/spot/klines/IDUSDT/1m/IDUSDT-1m-2026-12-15.zip` | IDUSDT-1m-2026-12-15.csv | 16,844 | 1,440 | `1f72adb0ff93` |
| Control | IOST | 2026-12-15 | futures/um | aggTrades | IOSTUSDT | downloaded | `binance/futures/um/aggTrades/IOSTUSDT/IOSTUSDT-aggTrades-2026-12-15.zip` | IOSTUSDT-aggTrades-2026-12-15.csv | 500,929 | 31,137 | `92e43634c73d` |
| Control | IOST | 2026-12-15 | futures/um | bookDepth | IOSTUSDT | downloaded | `binance/futures/um/bookDepth/IOSTUSDT/IOSTUSDT-bookDepth-2026-12-15.zip` | IOSTUSDT-bookDepth-2026-12-15.csv | 580,982 | 34,524 | `118e8b295316` |
| Control | IOST | 2026-12-15 | futures/um | klines/1m | IOSTUSDT | downloaded | `binance/futures/um/klines/IOSTUSDT/1m/IOSTUSDT-1m-2026-12-15.zip` | IOSTUSDT-1m-2026-12-15.csv | 54,500 | 1,440 | `a574459ba513` |
| Control | IOST | 2026-12-15 | spot | aggTrades | IOSTUSDT | downloaded | `binance/spot/aggTrades/IOSTUSDT/IOSTUSDT-aggTrades-2026-12-15.zip` | IOSTUSDT-aggTrades-2026-12-15.csv | 53,630 | 3,338 | `6293283c3a3c` |
| Control | IOST | 2026-12-15 | spot | klines/1m | IOSTUSDT | downloaded | `binance/spot/klines/IOSTUSDT/1m/IOSTUSDT-1m-2026-12-15.zip` | IOSTUSDT-1m-2026-12-15.csv | 25,287 | 1,440 | `082e82efaa02` |
| Control | JST | 2026-12-15 | futures/um | aggTrades | JSTUSDT | downloaded | `binance/futures/um/aggTrades/JSTUSDT/JSTUSDT-aggTrades-2026-12-15.zip` | JSTUSDT-aggTrades-2026-12-15.csv | 755,326 | 54,976 | `0b3c4132a3dc` |
| Control | JST | 2026-12-15 | futures/um | bookDepth | JSTUSDT | downloaded | `binance/futures/um/bookDepth/JSTUSDT/JSTUSDT-bookDepth-2026-12-15.zip` | JSTUSDT-bookDepth-2026-12-15.csv | 509,959 | 34,524 | `0e6a2b420afe` |
| Control | JST | 2026-12-15 | futures/um | klines/1m | JSTUSDT | downloaded | `binance/futures/um/klines/JSTUSDT/1m/JSTUSDT-1m-2026-12-15.zip` | JSTUSDT-1m-2026-12-15.csv | 50,319 | 1,440 | `fb4e7e8a4fe0` |
| Control | JST | 2026-12-15 | spot | aggTrades | JSTUSDT | downloaded | `binance/spot/aggTrades/JSTUSDT/JSTUSDT-aggTrades-2026-12-15.zip` | JSTUSDT-aggTrades-2026-12-15.csv | 585,355 | 35,231 | `b27b32483fe7` |
| Control | JST | 2026-12-15 | spot | klines/1m | JSTUSDT | downloaded | `binance/spot/klines/JSTUSDT/1m/JSTUSDT-1m-2026-12-15.zip` | JSTUSDT-1m-2026-12-15.csv | 50,149 | 1,440 | `b07e528d8ff1` |
| Control | KAVA | 2026-12-15 | futures/um | aggTrades | KAVAUSDT | downloaded | `binance/futures/um/aggTrades/KAVAUSDT/KAVAUSDT-aggTrades-2026-12-15.zip` | KAVAUSDT-aggTrades-2026-12-15.csv | 388,282 | 25,099 | `b272fc613a9c` |
| Control | KAVA | 2026-12-15 | futures/um | bookDepth | KAVAUSDT | downloaded | `binance/futures/um/bookDepth/KAVAUSDT/KAVAUSDT-bookDepth-2026-12-15.zip` | KAVAUSDT-bookDepth-2026-12-15.csv | 549,376 | 34,524 | `b45eeea9100e` |
| Control | KAVA | 2026-12-15 | futures/um | klines/1m | KAVAUSDT | downloaded | `binance/futures/um/klines/KAVAUSDT/1m/KAVAUSDT-1m-2026-12-15.zip` | KAVAUSDT-1m-2026-12-15.csv | 49,067 | 1,440 | `d2f30c0f3df1` |
| Control | KAVA | 2026-12-15 | spot | aggTrades | KAVAUSDT | downloaded | `binance/spot/aggTrades/KAVAUSDT/KAVAUSDT-aggTrades-2026-12-15.zip` | KAVAUSDT-aggTrades-2026-12-15.csv | 68,691 | 4,158 | `83f21c7a96ef` |
| Control | KAVA | 2026-12-15 | spot | klines/1m | KAVAUSDT | downloaded | `binance/spot/klines/KAVAUSDT/1m/KAVAUSDT-1m-2026-12-15.zip` | KAVAUSDT-1m-2026-12-15.csv | 25,340 | 1,440 | `64d53ed3a65e` |
| Control | KNC | 2026-12-15 | futures/um | aggTrades | KNCUSDT | downloaded | `binance/futures/um/aggTrades/KNCUSDT/KNCUSDT-aggTrades-2026-12-15.zip` | KNCUSDT-aggTrades-2026-12-15.csv | 107,578 | 7,406 | `15e2ea72eab9` |
| Control | KNC | 2026-12-15 | futures/um | bookDepth | KNCUSDT | downloaded | `binance/futures/um/bookDepth/KNCUSDT/KNCUSDT-bookDepth-2026-12-15.zip` | KNCUSDT-bookDepth-2026-12-15.csv | 459,312 | 34,524 | `75c937f5ff7c` |
| Control | KNC | 2026-12-15 | futures/um | klines/1m | KNCUSDT | downloaded | `binance/futures/um/klines/KNCUSDT/1m/KNCUSDT-1m-2026-12-15.zip` | KNCUSDT-1m-2026-12-15.csv | 30,350 | 1,440 | `a38347e6a833` |
| Control | KNC | 2026-12-15 | spot | aggTrades | KNCUSDT | downloaded | `binance/spot/aggTrades/KNCUSDT/KNCUSDT-aggTrades-2026-12-15.zip` | KNCUSDT-aggTrades-2026-12-15.csv | 86,557 | 5,656 | `9a43a2dcf3ed` |
| Control | KNC | 2026-12-15 | spot | klines/1m | KNCUSDT | downloaded | `binance/spot/klines/KNCUSDT/1m/KNCUSDT-1m-2026-12-15.zip` | KNCUSDT-1m-2026-12-15.csv | 17,542 | 1,440 | `3f9170e77306` |
| Control | LAYER | 2026-12-15 | futures/um | aggTrades | LAYERUSDT | downloaded | `binance/futures/um/aggTrades/LAYERUSDT/LAYERUSDT-aggTrades-2026-12-15.zip` | LAYERUSDT-aggTrades-2026-12-15.csv | 181,136 | 11,397 | `6d1f54ad247a` |
| Control | LAYER | 2026-12-15 | futures/um | bookDepth | LAYERUSDT | downloaded | `binance/futures/um/bookDepth/LAYERUSDT/LAYERUSDT-bookDepth-2026-12-15.zip` | LAYERUSDT-bookDepth-2026-12-15.csv | 540,354 | 34,524 | `da3f5570c467` |
| Control | LAYER | 2026-12-15 | futures/um | klines/1m | LAYERUSDT | downloaded | `binance/futures/um/klines/LAYERUSDT/1m/LAYERUSDT-1m-2026-12-15.zip` | LAYERUSDT-1m-2026-12-15.csv | 45,995 | 1,440 | `072615c6566c` |
| Control | LAYER | 2026-12-15 | spot | aggTrades | LAYERUSDT | downloaded | `binance/spot/aggTrades/LAYERUSDT/LAYERUSDT-aggTrades-2026-12-15.zip` | LAYERUSDT-aggTrades-2026-12-15.csv | 14,910 | 772 | `05e014596e01` |
| Control | LAYER | 2026-12-15 | spot | klines/1m | LAYERUSDT | downloaded | `binance/spot/klines/LAYERUSDT/1m/LAYERUSDT-1m-2026-12-15.zip` | LAYERUSDT-1m-2026-12-15.csv | 17,007 | 1,440 | `ec50caf4385a` |
| Control | MOVE | 2026-12-15 | futures/um | aggTrades | MOVEUSDT | downloaded | `binance/futures/um/aggTrades/MOVEUSDT/MOVEUSDT-aggTrades-2026-12-15.zip` | MOVEUSDT-aggTrades-2026-12-15.csv | 277,474 | 17,529 | `6327dae4becc` |
| Control | MOVE | 2026-12-15 | futures/um | bookDepth | MOVEUSDT | downloaded | `binance/futures/um/bookDepth/MOVEUSDT/MOVEUSDT-bookDepth-2026-12-15.zip` | MOVEUSDT-bookDepth-2026-12-15.csv | 535,103 | 34,524 | `c36262d336c9` |
| Control | MOVE | 2026-12-15 | futures/um | klines/1m | MOVEUSDT | downloaded | `binance/futures/um/klines/MOVEUSDT/1m/MOVEUSDT-1m-2026-12-15.zip` | MOVEUSDT-1m-2026-12-15.csv | 48,462 | 1,440 | `c38d846bbdb7` |
| Control | MOVE | 2026-12-15 | spot | aggTrades | MOVEUSDT | downloaded | `binance/spot/aggTrades/MOVEUSDT/MOVEUSDT-aggTrades-2026-12-15.zip` | MOVEUSDT-aggTrades-2026-12-15.csv | 26,976 | 1,504 | `4a42a3f932ae` |
| Control | MOVE | 2026-12-15 | spot | klines/1m | MOVEUSDT | downloaded | `binance/spot/klines/MOVEUSDT/1m/MOVEUSDT-1m-2026-12-15.zip` | MOVEUSDT-1m-2026-12-15.csv | 20,572 | 1,440 | `575b72af9f6c` |
| Control | ONT | 2026-12-15 | futures/um | aggTrades | ONTUSDT | downloaded | `binance/futures/um/aggTrades/ONTUSDT/ONTUSDT-aggTrades-2026-12-15.zip` | ONTUSDT-aggTrades-2026-12-15.csv | 211,864 | 13,394 | `7296b7608f1b` |
| Control | ONT | 2026-12-15 | futures/um | bookDepth | ONTUSDT | downloaded | `binance/futures/um/bookDepth/ONTUSDT/ONTUSDT-bookDepth-2026-12-15.zip` | ONTUSDT-bookDepth-2026-12-15.csv | 542,281 | 34,524 | `81cf75bd67fb` |
| Control | ONT | 2026-12-15 | futures/um | klines/1m | ONTUSDT | downloaded | `binance/futures/um/klines/ONTUSDT/1m/ONTUSDT-1m-2026-12-15.zip` | ONTUSDT-1m-2026-12-15.csv | 46,608 | 1,440 | `8fa14c8c69a3` |
| Control | ONT | 2026-12-15 | spot | aggTrades | ONTUSDT | downloaded | `binance/spot/aggTrades/ONTUSDT/ONTUSDT-aggTrades-2026-12-15.zip` | ONTUSDT-aggTrades-2026-12-15.csv | 64,906 | 3,973 | `a5c85b931f90` |
| Control | ONT | 2026-12-15 | spot | klines/1m | ONTUSDT | downloaded | `binance/spot/klines/ONTUSDT/1m/ONTUSDT-1m-2026-12-15.zip` | ONTUSDT-1m-2026-12-15.csv | 24,897 | 1,440 | `0534bf35e264` |
| Control | PAXG | 2026-12-15 | futures/um | aggTrades | PAXGUSDT | downloaded | `binance/futures/um/aggTrades/PAXGUSDT/PAXGUSDT-aggTrades-2026-12-15.zip` | PAXGUSDT-aggTrades-2026-12-15.csv | 1,430,708 | 114,367 | `77a9c3012fd3` |
| Control | PAXG | 2026-12-15 | futures/um | bookDepth | PAXGUSDT | downloaded | `binance/futures/um/bookDepth/PAXGUSDT/PAXGUSDT-bookDepth-2026-12-15.zip` | PAXGUSDT-bookDepth-2026-12-15.csv | 529,627 | 34,524 | `dadffe478084` |
| Control | PAXG | 2026-12-15 | futures/um | klines/1m | PAXGUSDT | downloaded | `binance/futures/um/klines/PAXGUSDT/1m/PAXGUSDT-1m-2026-12-15.zip` | PAXGUSDT-1m-2026-12-15.csv | 55,368 | 1,440 | `78fcf377dd78` |
| Control | PAXG | 2026-12-15 | spot | aggTrades | PAXGUSDT | downloaded | `binance/spot/aggTrades/PAXGUSDT/PAXGUSDT-aggTrades-2026-12-15.zip` | PAXGUSDT-aggTrades-2026-12-15.csv | 771,562 | 51,518 | `bc89af6e3b78` |
| Control | PAXG | 2026-12-15 | spot | klines/1m | PAXGUSDT | downloaded | `binance/spot/klines/PAXGUSDT/1m/PAXGUSDT-1m-2026-12-15.zip` | PAXGUSDT-1m-2026-12-15.csv | 53,502 | 1,440 | `58c0e036e6f9` |
| Control | PEOPLE | 2026-12-15 | futures/um | aggTrades | PEOPLEUSDT | downloaded | `binance/futures/um/aggTrades/PEOPLEUSDT/PEOPLEUSDT-aggTrades-2026-12-15.zip` | PEOPLEUSDT-aggTrades-2026-12-15.csv | 374,512 | 23,581 | `3205713322eb` |
| Control | PEOPLE | 2026-12-15 | futures/um | bookDepth | PEOPLEUSDT | downloaded | `binance/futures/um/bookDepth/PEOPLEUSDT/PEOPLEUSDT-bookDepth-2026-12-15.zip` | PEOPLEUSDT-bookDepth-2026-12-15.csv | 545,980 | 34,524 | `697c6d55f65d` |
| Control | PEOPLE | 2026-12-15 | futures/um | klines/1m | PEOPLEUSDT | downloaded | `binance/futures/um/klines/PEOPLEUSDT/1m/PEOPLEUSDT-1m-2026-12-15.zip` | PEOPLEUSDT-1m-2026-12-15.csv | 50,086 | 1,440 | `f193dc243a61` |
| Control | PEOPLE | 2026-12-15 | spot | aggTrades | PEOPLEUSDT | downloaded | `binance/spot/aggTrades/PEOPLEUSDT/PEOPLEUSDT-aggTrades-2026-12-15.zip` | PEOPLEUSDT-aggTrades-2026-12-15.csv | 35,678 | 2,000 | `93a1c45994ca` |
| Control | PEOPLE | 2026-12-15 | spot | klines/1m | PEOPLEUSDT | downloaded | `binance/spot/klines/PEOPLEUSDT/1m/PEOPLEUSDT-1m-2026-12-15.zip` | PEOPLEUSDT-1m-2026-12-15.csv | 22,556 | 1,440 | `9e0d9d69b7b3` |
| Control | POLYX | 2026-12-15 | futures/um | aggTrades | POLYXUSDT | downloaded | `binance/futures/um/aggTrades/POLYXUSDT/POLYXUSDT-aggTrades-2026-12-15.zip` | POLYXUSDT-aggTrades-2026-12-15.csv | 163,645 | 10,451 | `18064f26bf7b` |
| Control | POLYX | 2026-12-15 | futures/um | bookDepth | POLYXUSDT | downloaded | `binance/futures/um/bookDepth/POLYXUSDT/POLYXUSDT-bookDepth-2026-12-15.zip` | POLYXUSDT-bookDepth-2026-12-15.csv | 500,766 | 34,524 | `e999f445a28e` |
| Control | POLYX | 2026-12-15 | futures/um | klines/1m | POLYXUSDT | downloaded | `binance/futures/um/klines/POLYXUSDT/1m/POLYXUSDT-1m-2026-12-15.zip` | POLYXUSDT-1m-2026-12-15.csv | 42,272 | 1,440 | `fbc8f887f9a1` |
| Control | POLYX | 2026-12-15 | spot | aggTrades | POLYXUSDT | downloaded | `binance/spot/aggTrades/POLYXUSDT/POLYXUSDT-aggTrades-2026-12-15.zip` | POLYXUSDT-aggTrades-2026-12-15.csv | 46,693 | 2,849 | `fe89fdf60e11` |
| Control | POLYX | 2026-12-15 | spot | klines/1m | POLYXUSDT | downloaded | `binance/spot/klines/POLYXUSDT/1m/POLYXUSDT-1m-2026-12-15.zip` | POLYXUSDT-1m-2026-12-15.csv | 21,724 | 1,440 | `0f07250cfa90` |
| Control | PUNDIX | 2026-12-15 | futures/um | aggTrades | PUNDIXUSDT | downloaded | `binance/futures/um/aggTrades/PUNDIXUSDT/PUNDIXUSDT-aggTrades-2026-12-15.zip` | PUNDIXUSDT-aggTrades-2026-12-15.csv | 201,032 | 14,219 | `432158dd1f3b` |
| Control | PUNDIX | 2026-12-15 | futures/um | bookDepth | PUNDIXUSDT | downloaded | `binance/futures/um/bookDepth/PUNDIXUSDT/PUNDIXUSDT-bookDepth-2026-12-15.zip` | PUNDIXUSDT-bookDepth-2026-12-15.csv | 481,773 | 34,524 | `e08bfa4b93a2` |
| Control | PUNDIX | 2026-12-15 | futures/um | klines/1m | PUNDIXUSDT | downloaded | `binance/futures/um/klines/PUNDIXUSDT/1m/PUNDIXUSDT-1m-2026-12-15.zip` | PUNDIXUSDT-1m-2026-12-15.csv | 42,132 | 1,440 | `144d032d175b` |
| Control | PUNDIX | 2026-12-15 | spot | aggTrades | PUNDIXUSDT | downloaded | `binance/spot/aggTrades/PUNDIXUSDT/PUNDIXUSDT-aggTrades-2026-12-15.zip` | PUNDIXUSDT-aggTrades-2026-12-15.csv | 27,775 | 1,671 | `8f935fdcee1b` |
| Control | PUNDIX | 2026-12-15 | spot | klines/1m | PUNDIXUSDT | downloaded | `binance/spot/klines/PUNDIXUSDT/1m/PUNDIXUSDT-1m-2026-12-15.zip` | PUNDIXUSDT-1m-2026-12-15.csv | 18,195 | 1,440 | `36e784bf8210` |
| Control | STEEM | 2026-12-15 | futures/um | aggTrades | STEEMUSDT | downloaded | `binance/futures/um/aggTrades/STEEMUSDT/STEEMUSDT-aggTrades-2026-12-15.zip` | STEEMUSDT-aggTrades-2026-12-15.csv | 358,740 | 24,803 | `346b64c100e6` |
| Control | STEEM | 2026-12-15 | futures/um | bookDepth | STEEMUSDT | downloaded | `binance/futures/um/bookDepth/STEEMUSDT/STEEMUSDT-bookDepth-2026-12-15.zip` | STEEMUSDT-bookDepth-2026-12-15.csv | 487,156 | 34,524 | `29df168e773a` |
| Control | STEEM | 2026-12-15 | futures/um | klines/1m | STEEMUSDT | downloaded | `binance/futures/um/klines/STEEMUSDT/1m/STEEMUSDT-1m-2026-12-15.zip` | STEEMUSDT-1m-2026-12-15.csv | 44,043 | 1,440 | `eb80affbcd7f` |
| Control | STEEM | 2026-12-15 | spot | aggTrades | STEEMUSDT | downloaded | `binance/spot/aggTrades/STEEMUSDT/STEEMUSDT-aggTrades-2026-12-15.zip` | STEEMUSDT-aggTrades-2026-12-15.csv | 166,747 | 10,721 | `2311921e3e3a` |
| Control | STEEM | 2026-12-15 | spot | klines/1m | STEEMUSDT | downloaded | `binance/spot/klines/STEEMUSDT/1m/STEEMUSDT-1m-2026-12-15.zip` | STEEMUSDT-1m-2026-12-15.csv | 27,765 | 1,440 | `90ead57241fd` |
| Control | SUN | 2026-12-15 | futures/um | aggTrades | SUNUSDT | downloaded | `binance/futures/um/aggTrades/SUNUSDT/SUNUSDT-aggTrades-2026-12-15.zip` | SUNUSDT-aggTrades-2026-12-15.csv | 150,666 | 9,716 | `84cb79bd92c0` |
| Control | SUN | 2026-12-15 | futures/um | bookDepth | SUNUSDT | downloaded | `binance/futures/um/bookDepth/SUNUSDT/SUNUSDT-bookDepth-2026-12-15.zip` | SUNUSDT-bookDepth-2026-12-15.csv | 520,982 | 34,524 | `a067af396ad0` |
| Control | SUN | 2026-12-15 | futures/um | klines/1m | SUNUSDT | downloaded | `binance/futures/um/klines/SUNUSDT/1m/SUNUSDT-1m-2026-12-15.zip` | SUNUSDT-1m-2026-12-15.csv | 40,292 | 1,440 | `21061be5e4ae` |
| Control | SUN | 2026-12-15 | spot | aggTrades | SUNUSDT | downloaded | `binance/spot/aggTrades/SUNUSDT/SUNUSDT-aggTrades-2026-12-15.zip` | SUNUSDT-aggTrades-2026-12-15.csv | 31,153 | 1,801 | `37a796406200` |
| Control | SUN | 2026-12-15 | spot | klines/1m | SUNUSDT | downloaded | `binance/spot/klines/SUNUSDT/1m/SUNUSDT-1m-2026-12-15.zip` | SUNUSDT-1m-2026-12-15.csv | 19,600 | 1,440 | `b14062fbbd1f` |
| Control | TRB | 2026-12-15 | futures/um | aggTrades | TRBUSDT | downloaded | `binance/futures/um/aggTrades/TRBUSDT/TRBUSDT-aggTrades-2026-12-15.zip` | TRBUSDT-aggTrades-2026-12-15.csv | 517,973 | 38,694 | `af33f4d1a376` |
| Control | TRB | 2026-12-15 | futures/um | bookDepth | TRBUSDT | downloaded | `binance/futures/um/bookDepth/TRBUSDT/TRBUSDT-bookDepth-2026-12-15.zip` | TRBUSDT-bookDepth-2026-12-15.csv | 461,415 | 34,524 | `f34919561708` |
| Control | TRB | 2026-12-15 | futures/um | klines/1m | TRBUSDT | downloaded | `binance/futures/um/klines/TRBUSDT/1m/TRBUSDT-1m-2026-12-15.zip` | TRBUSDT-1m-2026-12-15.csv | 43,564 | 1,440 | `5177cd3ceb81` |
| Control | TRB | 2026-12-15 | spot | aggTrades | TRBUSDT | downloaded | `binance/spot/aggTrades/TRBUSDT/TRBUSDT-aggTrades-2026-12-15.zip` | TRBUSDT-aggTrades-2026-12-15.csv | 57,695 | 3,314 | `da7940a7519f` |
| Control | TRB | 2026-12-15 | spot | klines/1m | TRBUSDT | downloaded | `binance/spot/klines/TRBUSDT/1m/TRBUSDT-1m-2026-12-15.zip` | TRBUSDT-1m-2026-12-15.csv | 26,124 | 1,440 | `3b9f5dc524f8` |
| Control | TRX | 2026-12-15 | futures/um | aggTrades | TRXUSDT | downloaded | `binance/futures/um/aggTrades/TRXUSDT/TRXUSDT-aggTrades-2026-12-15.zip` | TRXUSDT-aggTrades-2026-12-15.csv | 1,039,879 | 71,503 | `fe825a8b813a` |
| Control | TRX | 2026-12-15 | futures/um | bookDepth | TRXUSDT | downloaded | `binance/futures/um/bookDepth/TRXUSDT/TRXUSDT-bookDepth-2026-12-15.zip` | TRXUSDT-bookDepth-2026-12-15.csv | 545,202 | 34,524 | `49491a5abc15` |
| Control | TRX | 2026-12-15 | futures/um | klines/1m | TRXUSDT | downloaded | `binance/futures/um/klines/TRXUSDT/1m/TRXUSDT-1m-2026-12-15.zip` | TRXUSDT-1m-2026-12-15.csv | 50,206 | 1,440 | `e2b2d26314ce` |
| Control | TRX | 2026-12-15 | spot | aggTrades | TRXUSDT | downloaded | `binance/spot/aggTrades/TRXUSDT/TRXUSDT-aggTrades-2026-12-15.zip` | TRXUSDT-aggTrades-2026-12-15.csv | 1,116,947 | 68,393 | `e9c66cf8c565` |
| Control | TRX | 2026-12-15 | spot | klines/1m | TRXUSDT | downloaded | `binance/spot/klines/TRXUSDT/1m/TRXUSDT-1m-2026-12-15.zip` | TRXUSDT-1m-2026-12-15.csv | 49,918 | 1,440 | `b473bb7cef81` |
| Control | TURTLE | 2026-12-15 | futures/um | aggTrades | TURTLEUSDT | downloaded | `binance/futures/um/aggTrades/TURTLEUSDT/TURTLEUSDT-aggTrades-2026-12-15.zip` | TURTLEUSDT-aggTrades-2026-12-15.csv | 182,999 | 11,972 | `52160b4efa33` |
| Control | TURTLE | 2026-12-15 | futures/um | bookDepth | TURTLEUSDT | downloaded | `binance/futures/um/bookDepth/TURTLEUSDT/TURTLEUSDT-bookDepth-2026-12-15.zip` | TURTLEUSDT-bookDepth-2026-12-15.csv | 483,654 | 34,524 | `54e51340bdc7` |
| Control | TURTLE | 2026-12-15 | futures/um | klines/1m | TURTLEUSDT | downloaded | `binance/futures/um/klines/TURTLEUSDT/1m/TURTLEUSDT-1m-2026-12-15.zip` | TURTLEUSDT-1m-2026-12-15.csv | 42,881 | 1,440 | `efa9d84b8318` |
| Control | TURTLE | 2026-12-15 | spot | aggTrades | TURTLEUSDT | downloaded | `binance/spot/aggTrades/TURTLEUSDT/TURTLEUSDT-aggTrades-2026-12-15.zip` | TURTLEUSDT-aggTrades-2026-12-15.csv | 49,339 | 3,161 | `a5b652899998` |
| Control | TURTLE | 2026-12-15 | spot | klines/1m | TURTLEUSDT | downloaded | `binance/spot/klines/TURTLEUSDT/1m/TURTLEUSDT-1m-2026-12-15.zip` | TURTLEUSDT-1m-2026-12-15.csv | 18,681 | 1,440 | `387f9802bf62` |
| Control | XAUT | 2026-12-15 | futures/um | aggTrades | XAUTUSDT | downloaded | `binance/futures/um/aggTrades/XAUTUSDT/XAUTUSDT-aggTrades-2026-12-15.zip` | XAUTUSDT-aggTrades-2026-12-15.csv | 852,698 | 61,133 | `7daae5605adc` |
| Control | XAUT | 2026-12-15 | futures/um | bookDepth | XAUTUSDT | downloaded | `binance/futures/um/bookDepth/XAUTUSDT/XAUTUSDT-bookDepth-2026-12-15.zip` | XAUTUSDT-bookDepth-2026-12-15.csv | 526,249 | 34,524 | `7a497ca6061e` |
| Control | XAUT | 2026-12-15 | futures/um | klines/1m | XAUTUSDT | downloaded | `binance/futures/um/klines/XAUTUSDT/1m/XAUTUSDT-1m-2026-12-15.zip` | XAUTUSDT-1m-2026-12-15.csv | 52,098 | 1,440 | `1344309d3880` |
| Control | XAUT | 2026-12-15 | spot | aggTrades | XAUTUSDT | downloaded | `binance/spot/aggTrades/XAUTUSDT/XAUTUSDT-aggTrades-2026-12-15.zip` | XAUTUSDT-aggTrades-2026-12-15.csv | 864,670 | 55,141 | `ad0c97c2abfb` |
| Control | XAUT | 2026-12-15 | spot | klines/1m | XAUTUSDT | downloaded | `binance/spot/klines/XAUTUSDT/1m/XAUTUSDT-1m-2026-12-15.zip` | XAUTUSDT-1m-2026-12-15.csv | 55,794 | 1,440 | `50d7801277b9` |
| Control | XLM | 2026-12-15 | futures/um | aggTrades | XLMUSDT | downloaded | `binance/futures/um/aggTrades/XLMUSDT/XLMUSDT-aggTrades-2026-12-15.zip` | XLMUSDT-aggTrades-2026-12-15.csv | 1,261,370 | 83,244 | `21383e4085f0` |
| Control | XLM | 2026-12-15 | futures/um | bookDepth | XLMUSDT | downloaded | `binance/futures/um/bookDepth/XLMUSDT/XLMUSDT-bookDepth-2026-12-15.zip` | XLMUSDT-bookDepth-2026-12-15.csv | 550,388 | 34,524 | `3918b246d8ec` |
| Control | XLM | 2026-12-15 | futures/um | klines/1m | XLMUSDT | downloaded | `binance/futures/um/klines/XLMUSDT/1m/XLMUSDT-1m-2026-12-15.zip` | XLMUSDT-1m-2026-12-15.csv | 51,435 | 1,440 | `28e0448ab391` |
| Control | XLM | 2026-12-15 | spot | aggTrades | XLMUSDT | downloaded | `binance/spot/aggTrades/XLMUSDT/XLMUSDT-aggTrades-2026-12-15.zip` | XLMUSDT-aggTrades-2026-12-15.csv | 274,265 | 16,580 | `c77d0addf34b` |
| Control | XLM | 2026-12-15 | spot | klines/1m | XLMUSDT | downloaded | `binance/spot/klines/XLMUSDT/1m/XLMUSDT-1m-2026-12-15.zip` | XLMUSDT-1m-2026-12-15.csv | 42,349 | 1,440 | `4ef0c4e610b0` |
| Control | ZBT | 2026-12-15 | futures/um | aggTrades | ZBTUSDT | downloaded | `binance/futures/um/aggTrades/ZBTUSDT/ZBTUSDT-aggTrades-2026-12-15.zip` | ZBTUSDT-aggTrades-2026-12-15.csv | 323,068 | 22,033 | `2baf3376370f` |
| Control | ZBT | 2026-12-15 | futures/um | bookDepth | ZBTUSDT | downloaded | `binance/futures/um/bookDepth/ZBTUSDT/ZBTUSDT-bookDepth-2026-12-15.zip` | ZBTUSDT-bookDepth-2026-12-15.csv | 512,682 | 34,524 | `cc6b73d39f9d` |
| Control | ZBT | 2026-12-15 | futures/um | klines/1m | ZBTUSDT | downloaded | `binance/futures/um/klines/ZBTUSDT/1m/ZBTUSDT-1m-2026-12-15.zip` | ZBTUSDT-1m-2026-12-15.csv | 45,949 | 1,440 | `401d0ea779b0` |
| Control | ZBT | 2026-12-15 | spot | aggTrades | ZBTUSDT | downloaded | `binance/spot/aggTrades/ZBTUSDT/ZBTUSDT-aggTrades-2026-12-15.zip` | ZBTUSDT-aggTrades-2026-12-15.csv | 88,211 | 5,520 | `4bc6b6199c7b` |
| Control | ZBT | 2026-12-15 | spot | klines/1m | ZBTUSDT | downloaded | `binance/spot/klines/ZBTUSDT/1m/ZBTUSDT-1m-2026-12-15.zip` | ZBTUSDT-1m-2026-12-15.csv | 24,208 | 1,440 | `b4d5b5df658d` |

## CoinGecko current supply and market capitalization

- Current values come from the latest successful raw `/api/v3/coins/markets?vs_currency=usd&ids=…` response in the export. Values below preserve the API number precision; `last_updated` is the API timestamp.

| Asset | CoinGecko ID | CoinGecko name | Circulating supply | Market cap USD | Last updated UTC |
|---|---|---|---:|---:|---|
| NOT | `notcoin` | Notcoin | 99429355866.90741 | 33887814 | 2026-12-17T10:25:57.000Z |
| CLO | `yei-finance` | Clovis Network | 398944443.9995725 | 22284100 | 2026-12-17T10:25:57.000Z |
| AGENC | `agenc` | AgenC | 999091395.041236 | 3921852 | 2026-12-17T10:25:57.000Z |
| NAIWA | `naiwa` | 奶蛙 | 981054646.356921 | 14888.43 | 2026-12-17T10:25:57.000Z |
| AEON | `aeon-3` | AEON | 250946959.30134678 | 3843915 | 2026-12-17T10:25:57.000Z |
| VRAX | `commander-vrax-2` | Commander Vrax | 918367347.0 | 2725560 | 2026-12-17T10:25:57.000Z |
| EDEN | `openeden` | OpenEden | 401442613.56165504 | 23366340 | 2026-12-17T10:25:57.000Z |
| B2 | `bsquared-network` | BSquared Network | 41545875.0 | 18777886 | 2026-12-17T10:25:57.000Z |
| MONTRA | `montra` | Montra | 865712037.9624738 | 14059988 | 2026-12-17T10:25:57.000Z |
| BASED | `based-one` | Based | 235000000.0 | 12958166 | 2026-12-17T10:25:57.000Z |
| SENT | `sentient` | Sentient | 7237882055.0 | 195813579 | 2026-12-17T10:25:57.000Z |
| BROK | — | No exact CoinGecko ID found | — | — | — |
| FRAX | `frax` | Legacy Frax Dollar | 219048299.17131275 | 217789498 | 2026-12-17T10:25:57.000Z |
| POWER | `power-protocol` | Power Protocol | 210000000.0 | 31423242 | 2026-12-17T10:25:57.000Z |
| GATO | `el-gato-5` | El Gato | 971477128.1011 | 14479.36 | 2026-12-17T10:25:57.000Z |
| FLOAT | `float` | FLOAT | 822740031.32965 | 1064359 | 2026-12-17T10:25:57.000Z |
| ICE (ICEBERG) | — | No exact CoinGecko ID found | — | — | — |
| ARK | `ark` | ARK | 201124654.00000003 | 27681317 | 2026-12-17T10:25:57.000Z |
| 1000SHIB | `shiba-inu` | Shiba Inu | 589237765457190.4 | 1869746977 | 2026-12-17T10:25:57.000Z |
| A | `vaulta` | Vaulta | 1686521918.6372 | 97252232 | 2026-12-17T10:25:57.000Z |
| ASTER | `aster-2` | Aster | 2530177866.796115 | 1003589353 | 2026-12-17T10:25:57.000Z |
| AVNT | `avantis` | Veranta | 399799004.749138 | 21943444 | 2026-12-17T10:25:57.000Z |
| BCH | `bitcoin-cash` | Bitcoin Cash | 20131528.02165076 | 3695760832 | 2026-12-17T10:25:57.000Z |
| C | `chainbase` | Chainbase | 160000000.0 | 7800432 | 2026-12-17T10:25:57.000Z |
| CAKE | `pancakeswap-token` | PancakeSwap | 335812894.8826785 | 468790993 | 2026-12-17T10:25:57.000Z |
| ENJ | `enjincoin` | Enjin Coin | 2025787670.820941 | 32256894 | 2026-12-17T10:25:57.000Z |
| GAS | `gas` | Gas | 65093580.54427269 | 54916087 | 2026-12-17T10:25:57.000Z |
| HIVE | `hive` | Hive | 550140465.0 | 16056281 | 2026-12-17T10:25:57.000Z |
| ID | `space-id` | SPACE ID | 1557133439.849969 | 28394326 | 2026-12-17T10:25:57.000Z |
| IOST | `iostoken` | IOST | 36692290672.0 | 19292089 | 2026-12-17T10:25:57.000Z |
| JST | `just` | JUST | 8018019872.441736 | 1293778425 | 2026-12-17T10:25:57.000Z |
| KAVA | `kava` | Kava | 1082846736.0 | 25682773 | 2026-12-17T10:25:57.000Z |
| KNC | `kyber-network-crystal` | Kyber Network Crystal | 209336469.70340782 | 16616361 | 2026-12-17T10:25:57.000Z |
| LAYER | `solayer` | Solayer | 210000000.0 | 7299873 | 2026-12-17T10:25:57.000Z |
| MOVE | `movement` | Movement | 4989583333.0 | 18095817 | 2026-12-17T10:25:57.000Z |
| ONT | `ontology` | Ontology | 1000000000.0 | 30124566 | 2026-12-17T10:25:57.000Z |
| PAXG | `pax-gold` | PAX Gold | 436093.571117 | 1597758342 | 2026-12-17T10:25:57.000Z |
| PEOPLE | `constitutiondao` | ConstitutionDAO | 5066482515.314004 | 20488968 | 2026-12-17T10:25:57.000Z |
| POLYX | `polymesh` | Polymesh | 1350456796.576152 | 28849061 | 2026-12-17T10:25:57.000Z |
| PUNDIX | `pundi-x-2` | Pundi X | 258386541.09992442 | 16536079 | 2026-12-17T10:25:57.000Z |
| STEEM | `steem` | Steem | 565768134.541 | 21758310 | 2026-12-17T10:25:57.000Z |
| SUN | `sun-token` | Sun Token | 19214949011.205658 | 250633951 | 2026-12-17T10:25:57.000Z |
| TRB | `tellor` | Tellor Tributes | 2840898.9560751407 | 33360080 | 2026-12-17T10:25:57.000Z |
| TRX | `tron` | TRON | 95090596214.43106 | 26487102219 | 2026-12-17T10:25:57.000Z |
| TURTLE | `turtle-4` | Turtle | 154700000.0 | 3715973 | 2026-12-17T10:25:57.000Z |
| XAUT | `tether-gold` | Tether Gold | 808994.63 | 2966174980 | 2026-12-17T10:25:57.000Z |
| XLM | `stellar` | Stellar | 35631361221.858795 | 4190833111 | 2026-12-17T10:25:57.000Z |
| ZBT | `zerobase` | ZEROBASE | 331236660.0 | 16800515 | 2026-12-17T10:25:57.000Z |
| BROK | — | CoinGecko ID not confirmed | — | — | — |
| ICE (ICEBERG) | — | CoinGecko ID not confirmed | — | — | — |

**Mapping notes:** CoinGecko search/list evidence had no exact `BROK` symbol and no `ICEBERG` name, so those bases have no CoinGecko values. The `CLO` symbol has two CoinGecko candidates (`cloudland` / Cloudland and `yei-finance` / Clovis Network); history/current tables use `yei-finance` (symbol `CLO`). The Cloudland BingX ticker lookup returned zero tickers, while the Clovis lookup was rate-limited, so that mapping remains ambiguous.

## CoinGecko market-cap history

- Endpoint: `/api/v3/coins/{id}/market_chart/range?vs_currency=usd&from=1796688000&to=1797379200` (requested sample window 2026-12-08 through 2026-12-15 UTC). CoinGecko treats `to` as inclusive: if a raw response contains the exact 2026-12-16 00:00 UTC boundary point, the in-window count and last-point summary below exclude it; the full raw response remains unchanged in JSONL.GZ.

| Asset | CoinGecko ID | Attempts | HTTP 429 | Final HTTP | Points in window | First point UTC | First market cap USD | Last point UTC | Last market cap USD |
|---|---|---:|---:|---:|---:|---|---:|---|---:|
| AEON | `aeon-3` | 1 | 0 | 200 | 192 | 2026-12-08 00:00:00 UTC | 3063147.0781903127 | 2026-12-15 23:00:00 UTC | 2950036.2533474793 |
| AGENC | `agenc` | 1 | 0 | 200 | 192 | 2026-12-08 00:00:00 UTC | 1113780.600488357 | 2026-12-15 23:00:00 UTC | 2687450.031866652 |
| ARK | `ark` | 2 | 1 | 200 | 192 | 2026-12-08 00:00:00 UTC | 20472441.82782659 | 2026-12-15 23:00:00 UTC | 30422096.380560867 |
| ASTER | `aster-2` | 1 | 0 | 200 | 192 | 2026-12-08 00:00:00 UTC | 1002018698.4647553 | 2026-12-15 23:00:00 UTC | 1006600405.592516 |
| AVNT | `avantis` | 1 | 0 | 200 | 192 | 2026-12-08 00:00:00 UTC | 19459992.5471949 | 2026-12-15 23:00:00 UTC | 20517884.434268378 |
| BASED | `based-one` | 2 | 1 | 200 | 192 | 2026-12-08 00:00:00 UTC | 8055109.802940494 | 2026-12-15 23:00:00 UTC | 11724221.708685063 |
| BCH | `bitcoin-cash` | 1 | 0 | 200 | 192 | 2026-12-08 00:00:00 UTC | 3735158078.6509743 | 2026-12-15 23:00:00 UTC | 3640463073.9406385 |
| B2 | `bsquared-network` | 2 | 1 | 200 | 192 | 2026-12-08 00:00:00 UTC | 15888938.73478963 | 2026-12-15 23:00:00 UTC | 15391049.3662752 |
| C | `chainbase` | 1 | 0 | 200 | 192 | 2026-12-08 00:00:00 UTC | 7752186.060696065 | 2026-12-15 23:00:00 UTC | 7846344.863860274 |
| VRAX | `commander-vrax-2` | 1 | 0 | 200 | 192 | 2026-12-08 00:00:00 UTC | 1580126.8042843891 | 2026-12-15 23:00:00 UTC | 2013680.5332413993 |
| PEOPLE | `constitutiondao` | 2 | 1 | 200 | 192 | 2026-12-08 00:00:00 UTC | 20185550.79350846 | 2026-12-15 23:00:00 UTC | 19849063.984176617 |
| GATO | `el-gato-5` | 1 | 0 | 200 | 192 | 2026-12-08 00:00:00 UTC | 16235.756773951907 | 2026-12-15 23:00:00 UTC | 16664.267247227053 |
| ENJ | `enjincoin` | 1 | 0 | 200 | 192 | 2026-12-08 00:00:00 UTC | 31596081.9516508 | 2026-12-15 23:00:00 UTC | 31011788.67651192 |
| FLOAT | `float` | 1 | 0 | 200 | 192 | 2026-12-08 00:00:00 UTC | 1009408.5819972501 | 2026-12-15 23:00:00 UTC | 1216095.410458818 |
| FRAX | `frax` | 2 | 1 | 200 | 192 | 2026-12-08 00:00:00 UTC | 217691413.38893405 | 2026-12-15 23:00:00 UTC | 217432923.20689768 |
| GAS | `gas` | 1 | 0 | 200 | 192 | 2026-12-08 00:00:00 UTC | 55591086.64764188 | 2026-12-15 23:00:00 UTC | 53250149.97094098 |
| HIVE | `hive` | 2 | 1 | 200 | 192 | 2026-12-08 00:00:00 UTC | 15272829.229417238 | 2026-12-15 23:00:00 UTC | 15480576.42734157 |
| IOST | `iostoken` | 1 | 0 | 200 | 192 | 2026-12-08 00:00:00 UTC | 18343545.833252925 | 2026-12-15 23:00:00 UTC | 18402821.75563327 |
| JST | `just` | 1 | 0 | 200 | 192 | 2026-12-08 00:00:00 UTC | 1156785527.6073685 | 2026-12-15 23:00:00 UTC | 1263820500.4211044 |
| KAVA | `kava` | 2 | 1 | 200 | 192 | 2026-12-08 00:00:00 UTC | 24126729.695745874 | 2026-12-15 23:00:00 UTC | 24844374.136154007 |
| KNC | `kyber-network-crystal` | 1 | 0 | 200 | 192 | 2026-12-08 00:00:00 UTC | 16537882.874227203 | 2026-12-15 23:00:00 UTC | 16564875.845033035 |
| MONTRA | `montra` | 2 | 1 | 200 | 192 | 2026-12-08 00:00:00 UTC | 15979138.00346412 | 2026-12-15 23:00:00 UTC | 10711877.488026895 |
| MOVE | `movement` | 1 | 0 | 200 | 192 | 2026-12-08 00:00:00 UTC | 18101505.96689995 | 2026-12-15 23:00:00 UTC | 17710868.26492803 |
| NAIWA | `naiwa` | 1 | 0 | 200 | 190 | 2026-12-08 00:00:00 UTC | 26087.985366791465 | 2026-12-15 23:00:00 UTC | 14480.891702013365 |
| NOT | `notcoin` | 2 | 1 | 200 | 192 | 2026-12-08 00:00:00 UTC | 23131174.214081395 | 2026-12-15 23:00:00 UTC | 22064350.52830704 |
| ONT | `ontology` | 1 | 0 | 200 | 192 | 2026-12-08 00:00:00 UTC | 29224187.726167 | 2026-12-15 23:00:00 UTC | 29149159.34129111 |
| EDEN | `openeden` | 2 | 1 | 200 | 192 | 2026-12-08 00:00:00 UTC | 15817474.632445153 | 2026-12-15 23:00:00 UTC | 23776599.07729094 |
| CAKE | `pancakeswap-token` | 1 | 0 | 200 | 192 | 2026-12-08 00:00:00 UTC | 418375224.1500395 | 2026-12-15 23:00:00 UTC | 440498056.2311095 |
| PAXG | `pax-gold` | 1 | 0 | 200 | 192 | 2026-12-08 00:00:00 UTC | 1680063425.3972116 | 2026-12-15 23:00:00 UTC | 1611637816.0327613 |
| POLYX | `polymesh` | 2 | 1 | 200 | 192 | 2026-12-08 00:00:00 UTC | 29049754.314233664 | 2026-12-15 23:00:00 UTC | 28342899.09148702 |
| POWER | `power-protocol` | 1 | 0 | 200 | 192 | 2026-12-08 00:00:00 UTC | 31271797.489533786 | 2026-12-15 23:00:00 UTC | 28437960.76351239 |
| PUNDIX | `pundi-x-2` | 2 | 1 | 200 | 192 | 2026-12-08 00:00:00 UTC | 16687699.355356209 | 2026-12-15 23:00:00 UTC | 16206917.749210402 |
| SENT | `sentient` | 1 | 0 | 200 | 192 | 2026-12-08 00:00:00 UTC | 161448254.40600938 | 2026-12-15 23:00:00 UTC | 165098887.86802492 |
| 1000SHIB | `shiba-inu` | 1 | 0 | 200 | 192 | 2026-12-08 00:00:00 UTC | 1934922582.2768004 | 2026-12-15 23:00:00 UTC | 1845300082.3801882 |
| LAYER | `solayer` | 2 | 1 | 200 | 192 | 2026-12-08 00:00:00 UTC | 6850431.021812448 | 2026-12-15 23:00:00 UTC | 7062312.051034381 |
| ID | `space-id` | 1 | 0 | 200 | 192 | 2026-12-08 00:00:00 UTC | 27348711.20316192 | 2026-12-15 23:00:00 UTC | 26726319.882833354 |
| STEEM | `steem` | 2 | 1 | 200 | 192 | 2026-12-08 00:00:00 UTC | 20405155.10035139 | 2026-12-15 23:00:00 UTC | 20875907.439343467 |
| XLM | `stellar` | 1 | 0 | 200 | 192 | 2026-12-08 00:00:00 UTC | 4388952654.134074 | 2026-12-15 23:00:00 UTC | 4215380216.956501 |
| SUN | `sun-token` | 1 | 0 | 200 | 192 | 2026-12-08 00:00:00 UTC | 246473483.58519867 | 2026-12-15 23:00:00 UTC | 251861385.2170814 |
| TRB | `tellor` | 2 | 1 | 200 | 192 | 2026-12-08 00:00:00 UTC | 32436432.428900365 | 2026-12-15 23:00:00 UTC | 33373689.921352662 |
| XAUT | `tether-gold` | 1 | 0 | 200 | 192 | 2026-12-08 00:00:00 UTC | 3035787436.325181 | 2026-12-15 23:00:00 UTC | 2983039791.108064 |
| TRX | `tron` | 2 | 1 | 200 | 192 | 2026-12-08 00:00:00 UTC | 25277087271.064373 | 2026-12-15 23:00:00 UTC | 26622398609.511387 |
| TURTLE | `turtle-4` | 1 | 0 | 200 | 192 | 2026-12-08 00:00:00 UTC | 3561126.9042671914 | 2026-12-15 23:00:00 UTC | 3596650.198509731 |
| A | `vaulta` | 1 | 0 | 200 | 192 | 2026-12-08 00:00:00 UTC | 93298781.87982105 | 2026-12-15 23:00:00 UTC | 89027000.75163302 |
| CLO | `yei-finance` | 2 | 1 | 200 | 192 | 2026-12-08 00:00:00 UTC | 6950691.01828595 | 2026-12-15 23:00:00 UTC | 12521823.435107691 |
| ZBT | `zerobase` | 1 | 0 | 200 | 192 | 2026-12-08 00:00:00 UTC | 15597698.109048516 | 2026-12-15 23:00:00 UTC | 16321463.373234546 |
| BROK | — | — | — | No exact CoinGecko ID | 0 | — | — | — | — |
| ICE (ICEBERG) | — | — | — | No exact CoinGecko ID | 0 | — | — | — | — |

## Raw API JSONL.GZ files

Hashes below are SHA-256 over the compressed file bytes. API-response JSONL files preserve request URLs, status, response headers, and raw bodies. Binance archive manifests record requests/status and file metadata; original archive bodies are the ZIPs under `binance/`.

| File | JSONL records | Bytes | SHA-256 (12) |
|---|---:|---:|---|
| `market/binance_archive_listing_raw.jsonl.gz` | 6 | 51,232 | `b242bedc9426` |
| `market/binance_control_downloads_raw.jsonl.gz` | 1,200 | 206,192 | `fab5eaa3ab72` |
| `market/binance_target_downloads_raw.jsonl.gz` | 80 | 17,175 | `bdc8de7bb0fb` |
| `market/binance_target_extra_downloads_raw.jsonl.gz` | 472 | 81,434 | `4dd9345aecf1` |
| `market/coingecko_current_raw.jsonl.gz` | 4 | 77,366 | `53481cbc7a48` |
| `market/coingecko_id_resolution_raw.jsonl.gz` | 76 | 19,716 | `d879914730eb` |
| `market/coingecko_market_cap_history_raw.jsonl.gz` | 63 | 1,207,944 | `9791fc853c36` |
| `market/coingecko_naiwa_chinese_search_raw.jsonl.gz` | 1 | 1,802 | `ee03e91e939b` |
| `market/control_binance_um_1d_screen_raw.jsonl.gz` | 1,496 | 531,987 | `03bba0c2a1c0` |
| `market/control_bingx_screen_raw.jsonl.gz` | 33 | 25,216 | `51df428ee4ea` |
| `market/discovery_raw.jsonl.gz` | 4 | 1,157,149 | `e0c00f46ff0a` |

## Recorded source/API results

- Binance archive listing responses are in `market/binance_archive_listing_raw.jsonl.gz`; Binance `exchangeInfo` responses (HTTP 451), BingX contract listing, and CoinGecko coin-list discovery are in `market/discovery_raw.jsonl.gz`.
- Binance USD-M screen for candidate control symbols is in `market/control_binance_um_1d_screen_raw.jsonl.gz` (1,496 request records: 1,488 HTTP 200 and 8 HTTP 404).
- BingX selected-control screen is in `market/control_bingx_screen_raw.jsonl.gz`; it records the 30 selected symbols, all retry attempts, raw bodies, and the exact 8-day window.
- CoinGecko ID search/ticker lookups are in `market/coingecko_id_resolution_raw.jsonl.gz`; the NAIWA Chinese-name search is in `market/coingecko_naiwa_chinese_search_raw.jsonl.gz`.
- All CoinGecko current-query attempts are retained in `market/coingecko_current_raw.jsonl.gz`, including the latest successful refresh and any rate-limit responses.

## Commit

- Export data commit: [128ef3f84bad809809a9c7158b60bdd9e121eb00](https://github.com/ukdarya-netizen/altbullet-scanner/commit/128ef3f84bad809809a9c7158b60bdd9e121eb00).
- Source commit: [`cab-sync-fixes` c09c0a67e2e52db5ad224374a25103fea46b58b8](https://github.com/ukdarya-netizen/altbullet-scanner/commit/c09c0a67e2e52db5ad224374a25103fea46b58b8).
