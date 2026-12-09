# BingX 30m and CoinGlass 15m raw history

Read-only export. No production database writes, schema changes, bot-code changes, or tests.

## Snapshot and request parameters

- Fixed snapshot UTC: 2026-12-09T10:47:32.468Z; finished UTC: 2026-12-09T14:17:17.684Z. Include only candles whose close time is at or before the fixed snapshot. All `time_ms` values are milliseconds.
- Symbol list: copied unchanged from `analysis/history-4h/symbols.csv` at commit `0fd1d41ec309954bf564c072c1f3934bdc738ee8`; 929 unique symbols and the existing `is_analysis_blocked` values are preserved. No live ticker refresh.
- BingX window: `2026-10-15T00:00:00.000Z` through the last closed 30m candle at the snapshot. Request: `GET https://open-api.bingx.com/openApi/swap/v3/quote/klines?symbol=SYMBOL&interval=30m&limit=1000&endTime=...`; page backwards using the oldest returned candle time.
- CoinGlass request per symbol: production `GET https://crypto-alt-bullet.replit.app/api/admin/cg-volume-history?symbol=SYMBOL&interval=15m&limit=4500`, authorized with runtime `X-Admin-Token`. Its value is not recorded or printed. Futures and spot are exported separately.
- Request pacing: at least 1 second between request starts. HTTP 429 waits 90 seconds and retries. BingX code 100410 waits 30 seconds and retries up to 3 times after the initial request.
- Request counts: BingX 30m 2715; CoinGlass 15m 929; total 3644; BingX candle pages 2567; HTTP 429 retries 0; network/HTTP retries 0; code 100410 retries 143; code 100410 still failing after retries 0.
- Data rows: BingX 30m 2251316; CoinGlass 15m 6280905; errors.csv 2482. Empty responses, request errors, partial histories, and detected time gaps are recorded in errors.csv; missing values are not filled with zero.

## BingX 30m

| File | Data rows | First UTC candle | Last UTC candle | Compressed bytes |
|---|---:|---|---|---:|
| bingx_30m_part1.csv.gz | 100000 | 2026-10-15T00:00:00.000Z | 2026-12-09T10:00:00.000Z | 1729042 |
| bingx_30m_part2.csv.gz | 100000 | 2026-10-15T00:00:00.000Z | 2026-12-09T10:00:00.000Z | 1662607 |
| bingx_30m_part3.csv.gz | 100000 | 2026-10-15T00:00:00.000Z | 2026-12-09T10:00:00.000Z | 1759545 |
| bingx_30m_part4.csv.gz | 100000 | 2026-10-15T00:00:00.000Z | 2026-12-09T10:00:00.000Z | 1666245 |
| bingx_30m_part5.csv.gz | 100000 | 2026-10-15T00:00:00.000Z | 2026-12-09T10:00:00.000Z | 1690519 |
| bingx_30m_part6.csv.gz | 100000 | 2026-10-15T00:00:00.000Z | 2026-12-09T10:00:00.000Z | 1665979 |
| bingx_30m_part7.csv.gz | 100000 | 2026-10-15T00:00:00.000Z | 2026-12-09T10:00:00.000Z | 1708580 |
| bingx_30m_part8.csv.gz | 100000 | 2026-10-15T00:00:00.000Z | 2026-12-09T10:00:00.000Z | 1691888 |
| bingx_30m_part9.csv.gz | 100000 | 2026-10-15T00:00:00.000Z | 2026-12-09T10:00:00.000Z | 1786534 |
| bingx_30m_part10.csv.gz | 100000 | 2026-10-15T00:00:00.000Z | 2026-12-09T10:00:00.000Z | 1716577 |
| bingx_30m_part11.csv.gz | 100000 | 2026-10-15T00:00:00.000Z | 2026-12-09T10:00:00.000Z | 1643339 |
| bingx_30m_part12.csv.gz | 100000 | 2026-10-15T00:00:00.000Z | 2026-12-09T10:00:00.000Z | 1636132 |
| bingx_30m_part13.csv.gz | 100000 | 2026-10-15T00:00:00.000Z | 2026-12-09T10:00:00.000Z | 1658725 |
| bingx_30m_part14.csv.gz | 100000 | 2026-10-15T00:00:00.000Z | 2026-12-09T10:00:00.000Z | 1653447 |
| bingx_30m_part15.csv.gz | 100000 | 2026-10-15T00:00:00.000Z | 2026-12-09T10:00:00.000Z | 1583014 |
| bingx_30m_part16.csv.gz | 100000 | 2026-10-15T00:00:00.000Z | 2026-12-09T10:00:00.000Z | 1687680 |
| bingx_30m_part17.csv.gz | 100000 | 2026-10-15T00:00:00.000Z | 2026-12-09T10:00:00.000Z | 1601217 |
| bingx_30m_part18.csv.gz | 100000 | 2026-10-15T00:00:00.000Z | 2026-12-09T10:00:00.000Z | 1712258 |
| bingx_30m_part19.csv.gz | 100000 | 2026-10-15T00:00:00.000Z | 2026-12-09T10:00:00.000Z | 1706074 |
| bingx_30m_part20.csv.gz | 100000 | 2026-10-15T00:00:00.000Z | 2026-12-09T10:00:00.000Z | 1675701 |
| bingx_30m_part21.csv.gz | 100000 | 2026-10-15T00:00:00.000Z | 2026-12-09T10:00:00.000Z | 1725398 |
| bingx_30m_part22.csv.gz | 100000 | 2026-10-15T00:00:00.000Z | 2026-12-09T10:00:00.000Z | 1740733 |
| bingx_30m_part23.csv.gz | 51316 | 2026-10-15T00:00:00.000Z | 2026-12-09T10:00:00.000Z | 880533 |

## CoinGlass 15m

| File | Data rows | First UTC candle | Last UTC candle | Compressed bytes |
|---|---:|---|---|---:|
| coinglass_15m_part1.csv.gz | 100000 | 2026-10-23T14:00:00.000Z | 2026-12-09T10:30:00.000Z | 1497361 |
| coinglass_15m_part2.csv.gz | 100000 | 2026-10-23T14:00:00.000Z | 2026-12-09T10:30:00.000Z | 1482501 |
| coinglass_15m_part3.csv.gz | 100000 | 2026-10-23T14:00:00.000Z | 2026-12-09T10:30:00.000Z | 1495143 |
| coinglass_15m_part4.csv.gz | 100000 | 2026-10-23T14:00:00.000Z | 2026-12-09T10:30:00.000Z | 1492060 |
| coinglass_15m_part5.csv.gz | 100000 | 2026-10-23T14:00:00.000Z | 2026-12-09T10:30:00.000Z | 1508704 |
| coinglass_15m_part6.csv.gz | 100000 | 2026-10-23T14:00:00.000Z | 2026-12-09T10:30:00.000Z | 1518010 |
| coinglass_15m_part7.csv.gz | 100000 | 2026-10-23T14:15:00.000Z | 2026-12-09T10:30:00.000Z | 1448373 |
| coinglass_15m_part8.csv.gz | 100000 | 2026-10-23T14:15:00.000Z | 2026-12-09T10:30:00.000Z | 1521649 |
| coinglass_15m_part9.csv.gz | 100000 | 2026-10-23T14:15:00.000Z | 2026-12-09T10:30:00.000Z | 1487997 |
| coinglass_15m_part10.csv.gz | 100000 | 2026-10-23T14:15:00.000Z | 2026-12-09T10:30:00.000Z | 1551323 |
| coinglass_15m_part11.csv.gz | 100000 | 2026-10-23T14:30:00.000Z | 2026-12-09T10:30:00.000Z | 1433796 |
| coinglass_15m_part12.csv.gz | 100000 | 2026-10-23T14:30:00.000Z | 2026-12-09T10:30:00.000Z | 1426498 |
| coinglass_15m_part13.csv.gz | 100000 | 2026-10-23T14:30:00.000Z | 2026-12-09T10:30:00.000Z | 1471966 |
| coinglass_15m_part14.csv.gz | 100000 | 2026-10-23T14:30:00.000Z | 2026-12-09T10:30:00.000Z | 1379936 |
| coinglass_15m_part15.csv.gz | 100000 | 2026-10-23T14:30:00.000Z | 2026-12-09T10:30:00.000Z | 1484721 |
| coinglass_15m_part16.csv.gz | 100000 | 2026-10-23T14:30:00.000Z | 2026-12-09T10:30:00.000Z | 1574612 |
| coinglass_15m_part17.csv.gz | 100000 | 2026-10-23T14:45:00.000Z | 2026-12-09T10:30:00.000Z | 1444135 |
| coinglass_15m_part18.csv.gz | 100000 | 2026-10-23T14:45:00.000Z | 2026-12-09T10:30:00.000Z | 1377167 |
| coinglass_15m_part19.csv.gz | 100000 | 2026-10-23T14:45:00.000Z | 2026-12-09T10:30:00.000Z | 1414946 |
| coinglass_15m_part20.csv.gz | 100000 | 2026-10-23T14:45:00.000Z | 2026-12-09T10:30:00.000Z | 1411569 |
| coinglass_15m_part21.csv.gz | 100000 | 2026-10-23T14:45:00.000Z | 2026-12-09T10:30:00.000Z | 1475128 |
| coinglass_15m_part22.csv.gz | 100000 | 2026-10-23T15:00:00.000Z | 2026-12-09T10:30:00.000Z | 1502331 |
| coinglass_15m_part23.csv.gz | 100000 | 2026-10-23T15:00:00.000Z | 2026-12-09T10:30:00.000Z | 1489354 |
| coinglass_15m_part24.csv.gz | 100000 | 2026-10-23T15:00:00.000Z | 2026-12-09T10:30:00.000Z | 1472731 |
| coinglass_15m_part25.csv.gz | 100000 | 2026-10-23T15:00:00.000Z | 2026-12-09T10:30:00.000Z | 1522282 |
| coinglass_15m_part26.csv.gz | 100000 | 2026-10-23T15:00:00.000Z | 2026-12-09T10:30:00.000Z | 1498296 |
| coinglass_15m_part27.csv.gz | 100000 | 2026-10-23T15:15:00.000Z | 2026-12-09T10:30:00.000Z | 1443951 |
| coinglass_15m_part28.csv.gz | 100000 | 2026-10-23T15:15:00.000Z | 2026-12-09T10:30:00.000Z | 1408108 |
| coinglass_15m_part29.csv.gz | 100000 | 2026-10-23T15:15:00.000Z | 2026-12-09T10:30:00.000Z | 391213 |
| coinglass_15m_part30.csv.gz | 100000 | 2026-10-23T15:15:00.000Z | 2026-12-09T10:30:00.000Z | 322864 |
| coinglass_15m_part31.csv.gz | 100000 | 2026-10-23T15:15:00.000Z | 2026-12-09T10:30:00.000Z | 321821 |
| coinglass_15m_part32.csv.gz | 100000 | 2026-10-23T15:30:00.000Z | 2026-12-09T10:30:00.000Z | 325736 |
| coinglass_15m_part33.csv.gz | 100000 | 2026-10-23T15:30:00.000Z | 2026-12-09T10:30:00.000Z | 325591 |
| coinglass_15m_part34.csv.gz | 100000 | 2026-10-23T15:30:00.000Z | 2026-12-09T10:30:00.000Z | 324660 |
| coinglass_15m_part35.csv.gz | 100000 | 2026-10-23T15:30:00.000Z | 2026-12-09T10:30:00.000Z | 325870 |
| coinglass_15m_part36.csv.gz | 100000 | 2026-10-23T15:45:00.000Z | 2026-12-09T10:30:00.000Z | 323467 |
| coinglass_15m_part37.csv.gz | 100000 | 2026-10-23T15:45:00.000Z | 2026-12-09T10:30:00.000Z | 326111 |
| coinglass_15m_part38.csv.gz | 100000 | 2026-10-23T16:00:00.000Z | 2026-12-09T10:30:00.000Z | 326208 |
| coinglass_15m_part39.csv.gz | 100000 | 2026-10-23T16:00:00.000Z | 2026-12-09T10:30:00.000Z | 325583 |
| coinglass_15m_part40.csv.gz | 100000 | 2026-10-23T16:00:00.000Z | 2026-12-09T10:30:00.000Z | 326120 |
| coinglass_15m_part41.csv.gz | 100000 | 2026-10-23T16:00:00.000Z | 2026-12-09T10:30:00.000Z | 324563 |
| coinglass_15m_part42.csv.gz | 100000 | 2026-10-23T16:00:00.000Z | 2026-12-09T10:30:00.000Z | 327047 |
| coinglass_15m_part43.csv.gz | 100000 | 2026-10-23T16:15:00.000Z | 2026-12-09T10:30:00.000Z | 326180 |
| coinglass_15m_part44.csv.gz | 100000 | 2026-10-23T16:15:00.000Z | 2026-12-09T10:30:00.000Z | 324000 |
| coinglass_15m_part45.csv.gz | 100000 | 2026-10-23T16:15:00.000Z | 2026-12-09T10:30:00.000Z | 322258 |
| coinglass_15m_part46.csv.gz | 100000 | 2026-10-23T16:30:00.000Z | 2026-12-09T10:30:00.000Z | 1246786 |
| coinglass_15m_part47.csv.gz | 100000 | 2026-10-23T16:30:00.000Z | 2026-12-09T10:30:00.000Z | 1488785 |
| coinglass_15m_part48.csv.gz | 100000 | 2026-10-23T16:30:00.000Z | 2026-12-09T10:30:00.000Z | 1479575 |
| coinglass_15m_part49.csv.gz | 100000 | 2026-10-23T16:30:00.000Z | 2026-12-09T10:30:00.000Z | 1526551 |
| coinglass_15m_part50.csv.gz | 100000 | 2026-10-23T16:30:00.000Z | 2026-12-09T10:30:00.000Z | 1467435 |
| coinglass_15m_part51.csv.gz | 100000 | 2026-10-23T16:45:00.000Z | 2026-12-09T10:30:00.000Z | 1491411 |
| coinglass_15m_part52.csv.gz | 100000 | 2026-10-23T16:45:00.000Z | 2026-12-09T10:30:00.000Z | 1455730 |
| coinglass_15m_part53.csv.gz | 100000 | 2026-10-23T16:45:00.000Z | 2026-12-09T10:30:00.000Z | 1465836 |
| coinglass_15m_part54.csv.gz | 100000 | 2026-10-23T16:45:00.000Z | 2026-12-09T10:30:00.000Z | 1526025 |
| coinglass_15m_part55.csv.gz | 100000 | 2026-10-23T17:00:00.000Z | 2026-12-09T10:30:00.000Z | 1466536 |
| coinglass_15m_part56.csv.gz | 100000 | 2026-10-23T17:00:00.000Z | 2026-12-09T10:30:00.000Z | 1522254 |
| coinglass_15m_part57.csv.gz | 100000 | 2026-10-23T17:00:00.000Z | 2026-12-09T10:30:00.000Z | 1486140 |
| coinglass_15m_part58.csv.gz | 100000 | 2026-10-23T17:00:00.000Z | 2026-12-09T10:30:00.000Z | 1498171 |
| coinglass_15m_part59.csv.gz | 100000 | 2026-10-23T17:00:00.000Z | 2026-12-09T10:30:00.000Z | 1492758 |
| coinglass_15m_part60.csv.gz | 100000 | 2026-10-23T17:15:00.000Z | 2026-12-09T10:30:00.000Z | 1518561 |
| coinglass_15m_part61.csv.gz | 100000 | 2026-10-23T17:15:00.000Z | 2026-12-09T10:30:00.000Z | 1493659 |
| coinglass_15m_part62.csv.gz | 100000 | 2026-10-23T17:15:00.000Z | 2026-12-09T10:30:00.000Z | 1551080 |
| coinglass_15m_part63.csv.gz | 80905 | 2026-10-23T17:15:00.000Z | 2026-12-09T10:30:00.000Z | 1208278 |

## Other files

| File | Data rows | First date UTC | Last date UTC | Bytes |
|---|---:|---|---|---:|
| symbols.csv | 929 | — | — | 17646 |
| errors.csv | 2482 | — | — | 312226 |

Each generated file is checked against the 50,000,000-byte limit.