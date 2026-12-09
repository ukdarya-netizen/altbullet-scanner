# BingX 4h/1h and CoinGlass 4h raw history

Read-only export. No production database writes, schema changes, bot-code changes, or tests.

## Capture and request parameters

- Snapshot UTC: 2026-12-09T04:47:11.772Z; finished UTC: 2026-12-09T10:25:56.459Z. Only candles closed by the fixed snapshot timestamp are included. Timestamps are milliseconds.
- Ticker universe: GET https://open-api.bingx.com/openApi/swap/v2/quote/ticker (same public endpoint as getFutureTickers), all symbols ending in -USDT plus BTC-USDT; unique symbols: 929.
- Block-list column: symbols.csv is evaluated with the rules of isAnalysisBlockedSymbol in artifacts/api-server/src/lib/excluded-signal-symbols.ts.
- BingX candles: GET https://open-api.bingx.com/openApi/swap/v3/quote/klines?symbol=SYMBOL&interval=4h|1h&limit=1440[&endTime=...]. BingX returned at most 1,000 rows despite limit=1,440. Historical 4h and 1h pages were walked backwards from the latest candle by the oldest returned timestamp, deduplicating page boundaries; the 1h output is filtered to time_ms >= 2025-01-01T00:00:00.000Z.
- CoinGlass: production GET https://crypto-alt-bullet.replit.app/api/admin/cg-volume-history?symbol=SYMBOL&interval=4h&limit=4500; X-Admin-Token was read from runtime environment for authorization only; its value is not printed or stored. The route makes low-priority aggregate futures and spot history requests.
- Rate policy: at least 1 second between request starts across BingX and production CoinGlass endpoint; after HTTP 429, wait 90 seconds and retry.
- Empty/null source responses and source errors are recorded in errors.csv; missing values are not fabricated as zero.
- Request totals: BingX ticker+klines 9163; production CoinGlass endpoint 929; BingX 4h pages 2718; BingX 1h pages 6444; HTTP 429 retries 0.
- Data rows: BingX 4h 2180408; BingX 1h 5933278; CoinGlass 4h 2974437; errors.csv 1130.

## BingX 4h

| File | Data rows | First UTC candle | Last UTC candle | Compressed bytes |
|---|---:|---|---|---:|
| bingx_4h_part1.csv.gz | 100000 | 2022-10-31T08:00:00.000Z | 2026-12-09T00:00:00.000Z | 1960637 |
| bingx_4h_part2.csv.gz | 100000 | 2022-10-31T08:00:00.000Z | 2026-12-09T00:00:00.000Z | 1863571 |
| bingx_4h_part3.csv.gz | 100000 | 2022-10-31T08:00:00.000Z | 2026-12-09T00:00:00.000Z | 1914982 |
| bingx_4h_part4.csv.gz | 100000 | 2022-10-31T08:00:00.000Z | 2026-12-09T00:00:00.000Z | 1973118 |
| bingx_4h_part5.csv.gz | 100000 | 2022-10-31T08:00:00.000Z | 2026-12-09T00:00:00.000Z | 1877680 |
| bingx_4h_part6.csv.gz | 100000 | 2022-10-31T08:00:00.000Z | 2026-12-09T00:00:00.000Z | 1903135 |
| bingx_4h_part7.csv.gz | 100000 | 2022-10-31T08:00:00.000Z | 2026-12-09T00:00:00.000Z | 1972379 |
| bingx_4h_part8.csv.gz | 100000 | 2022-10-31T08:00:00.000Z | 2026-12-09T00:00:00.000Z | 1976528 |
| bingx_4h_part9.csv.gz | 100000 | 2022-10-31T08:00:00.000Z | 2026-12-09T00:00:00.000Z | 1915700 |
| bingx_4h_part10.csv.gz | 100000 | 2022-10-31T08:00:00.000Z | 2026-12-09T00:00:00.000Z | 1873078 |
| bingx_4h_part11.csv.gz | 100000 | 2022-10-31T08:00:00.000Z | 2026-12-09T00:00:00.000Z | 1972793 |
| bingx_4h_part12.csv.gz | 100000 | 2023-12-07T04:00:00.000Z | 2026-12-09T00:00:00.000Z | 2067082 |
| bingx_4h_part13.csv.gz | 100000 | 2025-11-03T04:00:00.000Z | 2026-12-09T00:00:00.000Z | 1917285 |
| bingx_4h_part14.csv.gz | 100000 | 2025-11-03T08:00:00.000Z | 2026-12-09T00:00:00.000Z | 1920444 |
| bingx_4h_part15.csv.gz | 100000 | 2023-09-04T08:00:00.000Z | 2026-12-09T00:00:00.000Z | 1912373 |
| bingx_4h_part16.csv.gz | 100000 | 2022-10-31T12:00:00.000Z | 2026-12-09T00:00:00.000Z | 2000914 |
| bingx_4h_part17.csv.gz | 100000 | 2023-04-16T04:00:00.000Z | 2026-12-09T00:00:00.000Z | 1910080 |
| bingx_4h_part18.csv.gz | 100000 | 2022-10-31T12:00:00.000Z | 2026-12-09T00:00:00.000Z | 1877914 |
| bingx_4h_part19.csv.gz | 100000 | 2022-10-31T12:00:00.000Z | 2026-12-09T00:00:00.000Z | 1929397 |
| bingx_4h_part20.csv.gz | 100000 | 2022-10-31T12:00:00.000Z | 2026-12-09T00:00:00.000Z | 1988523 |
| bingx_4h_part21.csv.gz | 100000 | 2022-10-31T12:00:00.000Z | 2026-12-09T00:00:00.000Z | 1923675 |
| bingx_4h_part22.csv.gz | 80408 | 2022-10-31T12:00:00.000Z | 2026-12-09T00:00:00.000Z | 1547969 |

## BingX 1h

| File | Data rows | First UTC candle | Last UTC candle | Compressed bytes |
|---|---:|---|---|---:|
| bingx_1h_part1.csv.gz | 100000 | 2025-01-01T00:00:00.000Z | 2026-12-09T03:00:00.000Z | 1762820 |
| bingx_1h_part2.csv.gz | 100000 | 2025-01-01T00:00:00.000Z | 2026-12-09T03:00:00.000Z | 1841917 |
| bingx_1h_part3.csv.gz | 100000 | 2025-01-01T00:00:00.000Z | 2026-12-09T03:00:00.000Z | 1826985 |
| bingx_1h_part4.csv.gz | 100000 | 2025-01-01T00:00:00.000Z | 2026-12-09T03:00:00.000Z | 1732148 |
| bingx_1h_part5.csv.gz | 100000 | 2025-01-01T00:00:00.000Z | 2026-12-09T03:00:00.000Z | 1713523 |
| bingx_1h_part6.csv.gz | 100000 | 2025-01-01T00:00:00.000Z | 2026-12-09T03:00:00.000Z | 1768140 |
| bingx_1h_part7.csv.gz | 100000 | 2025-01-01T00:00:00.000Z | 2026-12-09T03:00:00.000Z | 1718172 |
| bingx_1h_part8.csv.gz | 100000 | 2025-01-01T00:00:00.000Z | 2026-12-09T03:00:00.000Z | 1786137 |
| bingx_1h_part9.csv.gz | 100000 | 2025-01-01T00:00:00.000Z | 2026-12-09T03:00:00.000Z | 1821444 |
| bingx_1h_part10.csv.gz | 100000 | 2025-01-01T00:00:00.000Z | 2026-12-09T03:00:00.000Z | 1806562 |
| bingx_1h_part11.csv.gz | 100000 | 2025-01-01T00:00:00.000Z | 2026-12-09T03:00:00.000Z | 1772903 |
| bingx_1h_part12.csv.gz | 100000 | 2025-01-01T00:00:00.000Z | 2026-12-09T03:00:00.000Z | 1713172 |
| bingx_1h_part13.csv.gz | 100000 | 2025-01-01T00:00:00.000Z | 2026-12-09T03:00:00.000Z | 1732561 |
| bingx_1h_part14.csv.gz | 100000 | 2025-01-01T00:00:00.000Z | 2026-12-09T03:00:00.000Z | 1735551 |
| bingx_1h_part15.csv.gz | 100000 | 2025-01-01T00:00:00.000Z | 2026-12-09T03:00:00.000Z | 1709280 |
| bingx_1h_part16.csv.gz | 100000 | 2025-01-01T00:00:00.000Z | 2026-12-09T03:00:00.000Z | 1846019 |
| bingx_1h_part17.csv.gz | 100000 | 2025-01-01T00:00:00.000Z | 2026-12-09T03:00:00.000Z | 1836651 |
| bingx_1h_part18.csv.gz | 100000 | 2025-01-01T00:00:00.000Z | 2026-12-09T03:00:00.000Z | 1732675 |
| bingx_1h_part19.csv.gz | 100000 | 2025-01-02T11:00:00.000Z | 2026-12-09T03:00:00.000Z | 1796932 |
| bingx_1h_part20.csv.gz | 100000 | 2025-01-01T00:00:00.000Z | 2026-12-09T03:00:00.000Z | 1866200 |
| bingx_1h_part21.csv.gz | 100000 | 2025-01-01T00:00:00.000Z | 2026-12-09T03:00:00.000Z | 1759775 |
| bingx_1h_part22.csv.gz | 100000 | 2025-01-01T00:00:00.000Z | 2026-12-09T03:00:00.000Z | 1754449 |
| bingx_1h_part23.csv.gz | 100000 | 2025-01-01T00:00:00.000Z | 2026-12-09T03:00:00.000Z | 1811786 |
| bingx_1h_part24.csv.gz | 100000 | 2025-01-01T00:00:00.000Z | 2026-12-09T03:00:00.000Z | 1759660 |
| bingx_1h_part25.csv.gz | 100000 | 2025-01-01T00:00:00.000Z | 2026-12-09T03:00:00.000Z | 1696696 |
| bingx_1h_part26.csv.gz | 100000 | 2025-01-01T00:00:00.000Z | 2026-12-09T03:00:00.000Z | 1791262 |
| bingx_1h_part27.csv.gz | 100000 | 2025-01-01T00:00:00.000Z | 2026-12-09T03:00:00.000Z | 1792907 |
| bingx_1h_part28.csv.gz | 100000 | 2025-01-01T00:00:00.000Z | 2026-12-09T03:00:00.000Z | 1797926 |
| bingx_1h_part29.csv.gz | 100000 | 2025-08-18T07:00:00.000Z | 2026-12-09T03:00:00.000Z | 1919181 |
| bingx_1h_part30.csv.gz | 100000 | 2025-12-26T09:00:00.000Z | 2026-12-09T03:00:00.000Z | 1906496 |
| bingx_1h_part31.csv.gz | 100000 | 2026-01-08T10:00:00.000Z | 2026-12-09T03:00:00.000Z | 1810394 |
| bingx_1h_part32.csv.gz | 100000 | 2026-01-16T13:00:00.000Z | 2026-12-09T03:00:00.000Z | 1750617 |
| bingx_1h_part33.csv.gz | 100000 | 2026-03-16T13:00:00.000Z | 2026-12-09T03:00:00.000Z | 1735735 |
| bingx_1h_part34.csv.gz | 100000 | 2026-01-16T13:00:00.000Z | 2026-12-09T03:00:00.000Z | 1731991 |
| bingx_1h_part35.csv.gz | 100000 | 2026-01-16T13:00:00.000Z | 2026-12-09T03:00:00.000Z | 1758608 |
| bingx_1h_part36.csv.gz | 100000 | 2026-01-16T13:00:00.000Z | 2026-12-09T03:00:00.000Z | 1745340 |
| bingx_1h_part37.csv.gz | 100000 | 2026-01-16T13:00:00.000Z | 2026-12-09T03:00:00.000Z | 1721435 |
| bingx_1h_part38.csv.gz | 100000 | 2026-04-09T10:00:00.000Z | 2026-12-09T03:00:00.000Z | 1784199 |
| bingx_1h_part39.csv.gz | 100000 | 2026-02-02T09:00:00.000Z | 2026-12-09T03:00:00.000Z | 1746057 |
| bingx_1h_part40.csv.gz | 100000 | 2025-01-01T00:00:00.000Z | 2026-12-09T03:00:00.000Z | 1697650 |
| bingx_1h_part41.csv.gz | 100000 | 2025-01-01T00:00:00.000Z | 2026-12-09T03:00:00.000Z | 1736443 |
| bingx_1h_part42.csv.gz | 100000 | 2025-01-01T00:00:00.000Z | 2026-12-09T03:00:00.000Z | 1746343 |
| bingx_1h_part43.csv.gz | 100000 | 2025-01-01T00:00:00.000Z | 2026-12-09T03:00:00.000Z | 1845242 |
| bingx_1h_part44.csv.gz | 100000 | 2025-01-01T00:00:00.000Z | 2026-12-09T03:00:00.000Z | 1887025 |
| bingx_1h_part45.csv.gz | 100000 | 2025-01-01T00:00:00.000Z | 2026-12-09T03:00:00.000Z | 1740195 |
| bingx_1h_part46.csv.gz | 100000 | 2025-01-01T00:00:00.000Z | 2026-12-09T03:00:00.000Z | 1751543 |
| bingx_1h_part47.csv.gz | 100000 | 2025-01-01T00:00:00.000Z | 2026-12-09T03:00:00.000Z | 1750796 |
| bingx_1h_part48.csv.gz | 100000 | 2025-01-01T00:00:00.000Z | 2026-12-09T03:00:00.000Z | 1771545 |
| bingx_1h_part49.csv.gz | 100000 | 2025-01-01T00:00:00.000Z | 2026-12-09T03:00:00.000Z | 1771415 |
| bingx_1h_part50.csv.gz | 100000 | 2025-01-01T00:00:00.000Z | 2026-12-09T03:00:00.000Z | 1754248 |
| bingx_1h_part51.csv.gz | 100000 | 2025-01-01T00:00:00.000Z | 2026-12-09T03:00:00.000Z | 1804367 |
| bingx_1h_part52.csv.gz | 100000 | 2025-01-01T00:00:00.000Z | 2026-12-09T03:00:00.000Z | 1715180 |
| bingx_1h_part53.csv.gz | 100000 | 2025-01-01T00:00:00.000Z | 2026-12-09T03:00:00.000Z | 1810271 |
| bingx_1h_part54.csv.gz | 100000 | 2025-01-01T00:00:00.000Z | 2026-12-09T03:00:00.000Z | 1825328 |
| bingx_1h_part55.csv.gz | 100000 | 2025-01-01T00:00:00.000Z | 2026-12-09T03:00:00.000Z | 1781957 |
| bingx_1h_part56.csv.gz | 100000 | 2025-01-01T00:00:00.000Z | 2026-12-09T03:00:00.000Z | 1756042 |
| bingx_1h_part57.csv.gz | 100000 | 2025-01-01T00:00:00.000Z | 2026-12-09T03:00:00.000Z | 1830911 |
| bingx_1h_part58.csv.gz | 100000 | 2025-01-01T00:00:00.000Z | 2026-12-09T03:00:00.000Z | 1840532 |
| bingx_1h_part59.csv.gz | 100000 | 2025-01-01T00:00:00.000Z | 2026-12-09T03:00:00.000Z | 1800040 |
| bingx_1h_part60.csv.gz | 33278 | 2025-01-01T00:00:00.000Z | 2026-12-09T03:00:00.000Z | 573848 |

## CoinGlass 4h

| File | Data rows | First UTC candle | Last UTC candle | Compressed bytes |
|---|---:|---|---|---:|
| coinglass_4h_part1.csv.gz | 100000 | 2025-12-14T08:00:00.000Z | 2026-12-09T00:00:00.000Z | 1664557 |
| coinglass_4h_part2.csv.gz | 100000 | 2025-12-14T08:00:00.000Z | 2026-12-09T00:00:00.000Z | 1671596 |
| coinglass_4h_part3.csv.gz | 100000 | 2025-12-14T08:00:00.000Z | 2026-12-09T00:00:00.000Z | 1602354 |
| coinglass_4h_part4.csv.gz | 100000 | 2025-12-14T08:00:00.000Z | 2026-12-09T00:00:00.000Z | 1632633 |
| coinglass_4h_part5.csv.gz | 100000 | 2025-12-14T08:00:00.000Z | 2026-12-09T00:00:00.000Z | 1603655 |
| coinglass_4h_part6.csv.gz | 100000 | 2025-12-14T08:00:00.000Z | 2026-12-09T00:00:00.000Z | 1475689 |
| coinglass_4h_part7.csv.gz | 100000 | 2025-12-14T08:00:00.000Z | 2026-12-09T00:00:00.000Z | 1453752 |
| coinglass_4h_part8.csv.gz | 100000 | 2025-12-14T08:00:00.000Z | 2026-12-09T00:00:00.000Z | 1690799 |
| coinglass_4h_part9.csv.gz | 100000 | 2025-12-14T08:00:00.000Z | 2026-12-09T00:00:00.000Z | 1481246 |
| coinglass_4h_part10.csv.gz | 100000 | 2025-12-14T08:00:00.000Z | 2026-12-09T00:00:00.000Z | 1642905 |
| coinglass_4h_part11.csv.gz | 100000 | 2025-12-14T08:00:00.000Z | 2026-12-09T00:00:00.000Z | 1614479 |
| coinglass_4h_part12.csv.gz | 100000 | 2025-12-14T08:00:00.000Z | 2026-12-09T00:00:00.000Z | 1663801 |
| coinglass_4h_part13.csv.gz | 100000 | 2025-12-14T08:00:00.000Z | 2026-12-09T00:00:00.000Z | 1568366 |
| coinglass_4h_part14.csv.gz | 100000 | 2025-12-14T08:00:00.000Z | 2026-12-09T00:00:00.000Z | 621824 |
| coinglass_4h_part15.csv.gz | 100000 | 2025-12-14T08:00:00.000Z | 2026-12-09T00:00:00.000Z | 548342 |
| coinglass_4h_part16.csv.gz | 100000 | 2025-12-14T08:00:00.000Z | 2026-12-09T00:00:00.000Z | 401302 |
| coinglass_4h_part17.csv.gz | 100000 | 2025-12-14T12:00:00.000Z | 2026-12-09T00:00:00.000Z | 391596 |
| coinglass_4h_part18.csv.gz | 100000 | 2025-12-14T12:00:00.000Z | 2026-12-09T00:00:00.000Z | 392139 |
| coinglass_4h_part19.csv.gz | 100000 | 2025-12-14T12:00:00.000Z | 2026-12-09T00:00:00.000Z | 407761 |
| coinglass_4h_part20.csv.gz | 100000 | 2025-12-14T12:00:00.000Z | 2026-12-09T00:00:00.000Z | 389322 |
| coinglass_4h_part21.csv.gz | 100000 | 2025-12-14T12:00:00.000Z | 2026-12-09T00:00:00.000Z | 374431 |
| coinglass_4h_part22.csv.gz | 100000 | 2025-12-14T12:00:00.000Z | 2026-12-09T00:00:00.000Z | 1169444 |
| coinglass_4h_part23.csv.gz | 100000 | 2025-12-14T12:00:00.000Z | 2026-12-09T00:00:00.000Z | 1629978 |
| coinglass_4h_part24.csv.gz | 100000 | 2025-12-14T12:00:00.000Z | 2026-12-09T00:00:00.000Z | 1580976 |
| coinglass_4h_part25.csv.gz | 100000 | 2025-12-14T12:00:00.000Z | 2026-12-09T00:00:00.000Z | 1670969 |
| coinglass_4h_part26.csv.gz | 100000 | 2025-12-14T12:00:00.000Z | 2026-12-09T00:00:00.000Z | 1641097 |
| coinglass_4h_part27.csv.gz | 100000 | 2025-12-14T12:00:00.000Z | 2026-12-09T00:00:00.000Z | 1654553 |
| coinglass_4h_part28.csv.gz | 100000 | 2025-12-14T12:00:00.000Z | 2026-12-09T00:00:00.000Z | 1665955 |
| coinglass_4h_part29.csv.gz | 100000 | 2025-12-14T12:00:00.000Z | 2026-12-09T00:00:00.000Z | 1667556 |
| coinglass_4h_part30.csv.gz | 74437 | 2025-12-14T12:00:00.000Z | 2026-12-09T00:00:00.000Z | 1235683 |

## Other files

| File | Data rows | First date | Last date | Bytes |
|---|---:|---|---|---:|
| symbols.csv | 929 | — | — | 17646 |
| errors.csv | 1130 | — | — | 61531 |

Every generated data file is checked against the 50,000,000-byte limit; all generated files are under 50 MB.
