# Контрольная группа — leaders-1m-24h-1217

- Branch: https://github.com/ukdarya-netizen/altbullet-scanner/tree/leaders-1m-24h-1217/reports/leaders-1m-24h-1217/control
- Captured at UTC: 2026-12-17T18:58:51.458Z
- Read-only. No production database query was required; schema/data, application code, and main were not changed. Tests were not run.
- CoinGlass API key is stored only in the request environment and redacted as [REDACTED] in each raw request record.
- Saved global supported-exchange-pairs SHA-256 (12): `89aebe64bcc2`; all matching instruments are included independently.
- Selection source archive: `selection-source.jsonl.gz`, 0.40 MiB, SHA-256 (12) `ffba7dc630b5`. It contains raw BingX ticker/contracts and 1h kline responses, CoinGecko market pages, the failed page-6 response, and the recorded selection metadata.
- BingX scanner universe: 544 symbols after the scanner's blocked-symbol and USDT-crypto filters. CoinGecko pages 1–5 supplied 305 unique cap-qualified symbols in the 1–100 million USD range; the page-6 request was rate-limited (HTTP 429), so the candidate pool is explicitly limited to captured pages.
- Tested 26 randomized candidates; 20 had all 120 hourly candles and maximum rolling four-hour gain below 15%. Six tested candidates failed the threshold. The 20 selected coins are disjoint from the leader set.
- Random windows: CSPRNG uniform sampling without replacement from UTC start hours 2026-12-12 00:00 through 2026-12-16 16:00; only starts whose full 26-hour window ended by request time were eligible.
- One data window per coin is `[start, start + 26h)` UTC. OHLC, OI, liquidations, takers, and orderbook ranges use `interval=1m`, `limit=1000`, split into contiguous pages. Large-limit history starts with the full 26-hour range for each market/pair and states 2/3. If a response reaches 1,000 records, it is recursively split into six-hour, one-hour, then 15-minute ranges. Raw parent responses remain archived; summary counts use leaf ranges, and a leaf still at 1,000 is marked as capped.
- `Points` counts unique timestamps in the requested window. For large-limit order history, `Points` is the number of returned order records; first/last are derived from order end/current/start time.
- Every response attempt is preserved. If an identical final query was sent more than once during resume, the README reports the extra responses and counts each request window once.

## Selection code

The scanner universe is the current BingX futures ticker response filtered the same way as `scanner.ts`: owner-blocked symbols removed, USDT suffix required, and non-crypto/index contracts excluded. Market cap is the current CoinGecko USD circulating market-cap field; each selected row records its CoinGecko ID.

```js
const universe = new Set(bingxTickers.data
  .filter(({symbol}) => symbol.endsWith('-USDT') && !isAnalysisBlockedSymbol(symbol) && isCryptoFuture(symbol))
  .map(({symbol}) => symbol.split('-')[0].toUpperCase()));
const capMatches = coinGeckoMarkets.filter(row =>
  universe.has(row.symbol.toUpperCase()) && row.market_cap >= 1_000_000 && row.market_cap <= 100_000_000);
for (const candidate of randomShuffle(uniqueCoinGeckoSymbols(capMatches))) {
  const bars = await bingxKlines(candidate.symbol, '1h', '2026-12-12T00:00Z', '2026-12-17T00:00Z');
  if (bars.length !== 120 || hasHourlyGaps(bars)) continue;
  const max4hPct = max_i(max(high[i+1..i+4]) / close[i] - 1) * 100;
  if (max4hPct < 15) selected.push(candidate);
  if (selected.length === 20) break;
}
```

Four-hour exclusion uses the maximum next-four-hour hourly high relative to the prior hourly close, a conservative test that rejects an intrawindow spike as well as a close-to-close rise.

## Selected coins

| Coin | BingX contract | CoinGecko name | CoinGecko ID | Market cap USD | Max 4h gain | Window start UTC | Window end UTC (exclusive) | Futures pairs | Spot pairs | Raw records | Size | File | SHA-256 (12) |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| XNY | XNY-USDT | XnY | codatta | $13,796,226 | 8.01% | 2026-12-15T13:00:00.000Z | 2026-12-16T15:00:00.000Z | 8 | 4 | 290 | 2.25 MiB | `xny.jsonl.gz` | `6223494216d4` |
| STAR | STAR-USDT | Starpower | starpower | $12,754,362 | 9.88% | 2026-12-16T02:00:00.000Z | 2026-12-17T04:00:00.000Z | 7 | 2 | 156 | 1.22 MiB | `star.jsonl.gz` | `54cc05b716cb` |
| GPS | GPS-USDT | GoPlus Security | goplus-security | $41,940,859 | 9.18% | 2026-12-12T02:00:00.000Z | 2026-12-13T04:00:00.000Z | 14 | 4 | 337 | 3.65 MiB | `gps.jsonl.gz` | `9f0c51cb7c59` |
| SNX | SNX-USDT | Synthetix | havven | $67,205,988 | 3.88% | 2026-12-14T17:00:00.000Z | 2026-12-15T19:00:00.000Z | 16 | 9 | 448 | 4.61 MiB | `snx.jsonl.gz` | `74d7c9f9b382` |
| STONK | STONK-USDT | STONK | stonk-3 | $45,401,569 | 11.38% | 2026-12-14T16:00:00.000Z | 2026-12-15T18:00:00.000Z | 9 | 2 | 198 | 1.57 MiB | `stonk.jsonl.gz` | `ccd001c4a267` |
| ZETA | ZETA-USDT | ZetaChain | zetachain | $39,542,753 | 8.04% | 2026-12-13T03:00:00.000Z | 2026-12-14T05:00:00.000Z | 14 | 11 | 596 | 8.35 MiB | `zeta.jsonl.gz` | `1e3d6c8941c6` |
| ILV | ILV-USDT | Illuvium | illuvium | $16,576,011 | 4.15% | 2026-12-12T17:00:00.000Z | 2026-12-13T19:00:00.000Z | pending | pending | pending | pending | pending | pending |
| YGG | YGG-USDT | Yield Guild Games | yield-guild-games | $17,004,819 | 3.55% | 2026-12-15T03:00:00.000Z | 2026-12-16T05:00:00.000Z | pending | pending | pending | pending | pending | pending |
| ORDI | ORDI-USDT | ORDI | ordinals | $47,737,135 | 3.46% | 2026-12-13T07:00:00.000Z | 2026-12-14T09:00:00.000Z | pending | pending | pending | pending | pending | pending |
| ELSA | ELSA-USDT | HeyElsa | elsa | $35,155,644 | 9.18% | 2026-12-12T19:00:00.000Z | 2026-12-13T21:00:00.000Z | pending | pending | pending | pending | pending | pending |
| FIDA | FIDA-USDT | Bonfida | bonfida | $10,940,930 | 5.28% | 2026-12-15T04:00:00.000Z | 2026-12-16T06:00:00.000Z | pending | pending | pending | pending | pending | pending |
| SLX | SLX-USDT | Solstice | solstice | $11,801,502 | 5.33% | 2026-12-12T11:00:00.000Z | 2026-12-13T13:00:00.000Z | pending | pending | pending | pending | pending | pending |
| CHIP | CHIP-USDT | USD.AI | chip-2 | $35,164,039 | 6.36% | 2026-12-15T02:00:00.000Z | 2026-12-16T04:00:00.000Z | pending | pending | pending | pending | pending | pending |
| W | W-USDT | Wormhole | wormhole | $48,612,583 | 4.00% | 2026-12-14T19:00:00.000Z | 2026-12-15T21:00:00.000Z | pending | pending | pending | pending | pending | pending |
| C | C-USDT | Chainbase | chainbase | $7,987,860 | 5.42% | 2026-12-14T14:00:00.000Z | 2026-12-15T16:00:00.000Z | pending | pending | pending | pending | pending | pending |
| SOMI | SOMI-USDT | Somnia | somnia | $25,199,075 | 7.83% | 2026-12-15T22:00:00.000Z | 2026-12-17T00:00:00.000Z | pending | pending | pending | pending | pending | pending |
| ASTR | ASTR-USDT | Astar | astar | $31,332,724 | 3.49% | 2026-12-14T02:00:00.000Z | 2026-12-15T04:00:00.000Z | pending | pending | pending | pending | pending | pending |
| QTUM | QTUM-USDT | Qtum | qtum | $60,346,720 | 2.95% | 2026-12-16T12:00:00.000Z | 2026-12-17T14:00:00.000Z | pending | pending | pending | pending | pending | pending |
| ZEREBRO | ZEREBRO-USDT | Zerebro | zerebro | $24,609,134 | 9.21% | 2026-12-15T15:00:00.000Z | 2026-12-16T17:00:00.000Z | pending | pending | pending | pending | pending | pending |
| RIF | RIF-USDT | Rootstock Infrastructure Framework | rif-token | $37,893,173 | 12.10% | 2026-12-16T00:00:00.000Z | 2026-12-17T02:00:00.000Z | pending | pending | pending | pending | pending | pending |

Pending in random selection order: ILV, YGG, ORDI, ELSA, FIDA, SLX, CHIP, W, C, SOMI, ASTR, QTUM, ZEREBRO, RIF.

## Per-series results

| Coin | Window start UTC | Window end UTC | Market | Exchange | Instrument | Dataset | Range/state | First point UTC | Last point UTC | Points | Empty replies | Errors | Duplicate final responses | Capped leaf responses | Retries |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| XNY | 2026-12-15T13:00:00.000Z | 2026-12-16T15:00:00.000Z | futures | Aster | XNYUSDT | price_ohlc | — | 2026-12-15T13:12:00Z | 2026-12-16T14:59:00Z | 1286 | 0 | 0 | 0 | 0 | 0 |
| XNY | 2026-12-15T13:00:00.000Z | 2026-12-16T15:00:00.000Z | futures | Aster | XNYUSDT | open_interest_ohlc_usd | — | 2026-12-15T13:00:00Z | 2026-12-16T14:59:00Z | 1560 | 0 | 0 | 0 | 0 | 0 |
| XNY | 2026-12-15T13:00:00.000Z | 2026-12-16T15:00:00.000Z | futures | Aster | XNYUSDT | liquidation_usd | — | 2026-12-15T13:00:00Z | 2026-12-16T14:59:00Z | 1560 | 0 | 0 | 0 | 0 | 1 |
| XNY | 2026-12-15T13:00:00.000Z | 2026-12-16T15:00:00.000Z | futures | Aster | XNYUSDT | taker_buy_sell_usd | — | 2026-12-15T13:00:00Z | 2026-12-16T14:59:00Z | 1560 | 0 | 0 | 0 | 0 | 0 |
| XNY | 2026-12-15T13:00:00.000Z | 2026-12-16T15:00:00.000Z | futures | Aster | XNYUSDT | orderbook_ask_bids | range=1 | 2026-12-15T13:02:00Z | 2026-12-16T14:59:00Z | 1550 | 0 | 0 | 0 | 0 | 0 |
| XNY | 2026-12-15T13:00:00.000Z | 2026-12-16T15:00:00.000Z | futures | Aster | XNYUSDT | orderbook_ask_bids | range=2 | 2026-12-15T13:02:00Z | 2026-12-16T14:59:00Z | 1550 | 0 | 0 | 0 | 0 | 0 |
| XNY | 2026-12-15T13:00:00.000Z | 2026-12-16T15:00:00.000Z | futures | Aster | XNYUSDT | orderbook_ask_bids | range=5 | 2026-12-15T13:02:00Z | 2026-12-16T14:59:00Z | 1550 | 0 | 0 | 0 | 0 | 0 |
| XNY | 2026-12-15T13:00:00.000Z | 2026-12-16T15:00:00.000Z | futures | Aster | XNYUSDT | orderbook_ask_bids | range=10 | 2026-12-15T13:02:00Z | 2026-12-16T14:59:00Z | 1550 | 0 | 0 | 0 | 0 | 1 |
| XNY | 2026-12-15T13:00:00.000Z | 2026-12-16T15:00:00.000Z | futures | Aster | XNYUSDT | large_limit_order_history | state=2 | — | — | 0 | 6 | 0 | 0 | 0 | 0 |
| XNY | 2026-12-15T13:00:00.000Z | 2026-12-16T15:00:00.000Z | futures | Aster | XNYUSDT | large_limit_order_history | state=3 | — | — | 0 | 6 | 0 | 0 | 0 | 0 |
| XNY | 2026-12-15T13:00:00.000Z | 2026-12-16T15:00:00.000Z | futures | Binance | XNYUSDT | price_ohlc | — | 2026-12-15T13:00:00Z | 2026-12-16T14:59:00Z | 1560 | 0 | 0 | 0 | 0 | 0 |
| XNY | 2026-12-15T13:00:00.000Z | 2026-12-16T15:00:00.000Z | futures | Binance | XNYUSDT | open_interest_ohlc_usd | — | 2026-12-15T13:00:00Z | 2026-12-16T14:59:00Z | 1560 | 0 | 0 | 0 | 0 | 0 |
| XNY | 2026-12-15T13:00:00.000Z | 2026-12-16T15:00:00.000Z | futures | Binance | XNYUSDT | liquidation_usd | — | 2026-12-15T13:00:00Z | 2026-12-16T14:59:00Z | 1560 | 0 | 0 | 0 | 0 | 0 |
| XNY | 2026-12-15T13:00:00.000Z | 2026-12-16T15:00:00.000Z | futures | Binance | XNYUSDT | taker_buy_sell_usd | — | 2026-12-15T13:00:00Z | 2026-12-16T14:59:00Z | 1560 | 0 | 0 | 0 | 0 | 0 |
| XNY | 2026-12-15T13:00:00.000Z | 2026-12-16T15:00:00.000Z | futures | Binance | XNYUSDT | orderbook_ask_bids | range=1 | 2026-12-15T13:00:00Z | 2026-12-16T14:59:00Z | 1560 | 0 | 0 | 0 | 0 | 0 |
| XNY | 2026-12-15T13:00:00.000Z | 2026-12-16T15:00:00.000Z | futures | Binance | XNYUSDT | orderbook_ask_bids | range=2 | 2026-12-15T13:00:00Z | 2026-12-16T14:59:00Z | 1560 | 0 | 0 | 0 | 0 | 0 |
| XNY | 2026-12-15T13:00:00.000Z | 2026-12-16T15:00:00.000Z | futures | Binance | XNYUSDT | orderbook_ask_bids | range=5 | 2026-12-15T13:00:00Z | 2026-12-16T14:59:00Z | 1560 | 0 | 0 | 0 | 0 | 0 |
| XNY | 2026-12-15T13:00:00.000Z | 2026-12-16T15:00:00.000Z | futures | Binance | XNYUSDT | orderbook_ask_bids | range=10 | 2026-12-15T13:00:00Z | 2026-12-16T14:59:00Z | 1560 | 0 | 0 | 0 | 0 | 0 |
| XNY | 2026-12-15T13:00:00.000Z | 2026-12-16T15:00:00.000Z | futures | Binance | XNYUSDT | large_limit_order_history | state=2 | — | — | 0 | 6 | 0 | 0 | 0 | 0 |
| XNY | 2026-12-15T13:00:00.000Z | 2026-12-16T15:00:00.000Z | futures | Binance | XNYUSDT | large_limit_order_history | state=3 | — | — | 0 | 6 | 0 | 0 | 0 | 0 |
| XNY | 2026-12-15T13:00:00.000Z | 2026-12-16T15:00:00.000Z | futures | BingX | XNY-USDT | price_ohlc | — | 2026-12-15T13:00:00Z | 2026-12-16T14:59:00Z | 1560 | 0 | 0 | 0 | 0 | 0 |
| XNY | 2026-12-15T13:00:00.000Z | 2026-12-16T15:00:00.000Z | futures | BingX | XNY-USDT | open_interest_ohlc_usd | — | 2026-12-15T13:00:00Z | 2026-12-16T14:59:00Z | 1560 | 0 | 0 | 0 | 0 | 0 |
| XNY | 2026-12-15T13:00:00.000Z | 2026-12-16T15:00:00.000Z | futures | BingX | XNY-USDT | liquidation_usd | — | 2026-12-15T13:00:00Z | 2026-12-16T14:59:00Z | 1560 | 0 | 0 | 0 | 0 | 0 |
| XNY | 2026-12-15T13:00:00.000Z | 2026-12-16T15:00:00.000Z | futures | BingX | XNY-USDT | taker_buy_sell_usd | — | 2026-12-15T13:00:00Z | 2026-12-16T14:59:00Z | 1560 | 0 | 0 | 0 | 0 | 0 |
| XNY | 2026-12-15T13:00:00.000Z | 2026-12-16T15:00:00.000Z | futures | BingX | XNY-USDT | orderbook_ask_bids | range=1 | 2026-12-15T13:00:00Z | 2026-12-16T14:59:00Z | 1560 | 0 | 0 | 0 | 0 | 0 |
| XNY | 2026-12-15T13:00:00.000Z | 2026-12-16T15:00:00.000Z | futures | BingX | XNY-USDT | orderbook_ask_bids | range=2 | 2026-12-15T13:00:00Z | 2026-12-16T14:59:00Z | 1560 | 0 | 0 | 0 | 0 | 0 |
| XNY | 2026-12-15T13:00:00.000Z | 2026-12-16T15:00:00.000Z | futures | BingX | XNY-USDT | orderbook_ask_bids | range=5 | 2026-12-15T13:00:00Z | 2026-12-16T14:59:00Z | 1560 | 0 | 0 | 0 | 0 | 0 |
| XNY | 2026-12-15T13:00:00.000Z | 2026-12-16T15:00:00.000Z | futures | BingX | XNY-USDT | orderbook_ask_bids | range=10 | 2026-12-15T13:00:00Z | 2026-12-16T14:59:00Z | 1560 | 0 | 0 | 0 | 0 | 0 |
| XNY | 2026-12-15T13:00:00.000Z | 2026-12-16T15:00:00.000Z | futures | BingX | XNY-USDT | large_limit_order_history | state=2 | — | — | 0 | 6 | 0 | 0 | 0 | 0 |
| XNY | 2026-12-15T13:00:00.000Z | 2026-12-16T15:00:00.000Z | futures | BingX | XNY-USDT | large_limit_order_history | state=3 | 2026-12-15T13:05:59Z | 2026-12-16T14:34:13Z | 156 | 2 | 0 | 0 | 0 | 0 |
| XNY | 2026-12-15T13:00:00.000Z | 2026-12-16T15:00:00.000Z | futures | Bitunix | XNYUSDT | price_ohlc | — | 2026-12-15T13:00:00Z | 2026-12-16T14:59:00Z | 1560 | 0 | 0 | 0 | 0 | 0 |
| XNY | 2026-12-15T13:00:00.000Z | 2026-12-16T15:00:00.000Z | futures | Bitunix | XNYUSDT | open_interest_ohlc_usd | — | 2026-12-15T13:00:00Z | 2026-12-16T14:59:00Z | 1560 | 0 | 0 | 0 | 0 | 0 |
| XNY | 2026-12-15T13:00:00.000Z | 2026-12-16T15:00:00.000Z | futures | Bitunix | XNYUSDT | liquidation_usd | — | 2026-12-15T13:00:00Z | 2026-12-16T14:59:00Z | 1560 | 0 | 0 | 0 | 0 | 0 |
| XNY | 2026-12-15T13:00:00.000Z | 2026-12-16T15:00:00.000Z | futures | Bitunix | XNYUSDT | taker_buy_sell_usd | — | 2026-12-15T13:00:00Z | 2026-12-16T14:59:00Z | 1560 | 0 | 0 | 0 | 0 | 0 |
| XNY | 2026-12-15T13:00:00.000Z | 2026-12-16T15:00:00.000Z | futures | Bitunix | XNYUSDT | orderbook_ask_bids | range=1 | 2026-12-15T13:00:00Z | 2026-12-16T14:59:00Z | 1560 | 0 | 0 | 0 | 0 | 0 |
| XNY | 2026-12-15T13:00:00.000Z | 2026-12-16T15:00:00.000Z | futures | Bitunix | XNYUSDT | orderbook_ask_bids | range=2 | 2026-12-15T13:00:00Z | 2026-12-16T14:59:00Z | 1560 | 0 | 0 | 0 | 0 | 0 |
| XNY | 2026-12-15T13:00:00.000Z | 2026-12-16T15:00:00.000Z | futures | Bitunix | XNYUSDT | orderbook_ask_bids | range=5 | 2026-12-15T13:00:00Z | 2026-12-16T14:59:00Z | 1560 | 0 | 0 | 0 | 0 | 0 |
| XNY | 2026-12-15T13:00:00.000Z | 2026-12-16T15:00:00.000Z | futures | Bitunix | XNYUSDT | orderbook_ask_bids | range=10 | 2026-12-15T13:00:00Z | 2026-12-16T14:59:00Z | 1560 | 0 | 0 | 0 | 0 | 0 |
| XNY | 2026-12-15T13:00:00.000Z | 2026-12-16T15:00:00.000Z | futures | Bitunix | XNYUSDT | large_limit_order_history | state=2 | — | — | 0 | 1 | 0 | 0 | 0 | 0 |
| XNY | 2026-12-15T13:00:00.000Z | 2026-12-16T15:00:00.000Z | futures | Bitunix | XNYUSDT | large_limit_order_history | state=3 | — | — | 0 | 1 | 0 | 0 | 0 | 0 |
| XNY | 2026-12-15T13:00:00.000Z | 2026-12-16T15:00:00.000Z | futures | Bybit | XNYUSDT | price_ohlc | — | 2026-12-15T13:00:00Z | 2026-12-16T14:59:00Z | 1539 | 0 | 0 | 0 | 0 | 0 |
| XNY | 2026-12-15T13:00:00.000Z | 2026-12-16T15:00:00.000Z | futures | Bybit | XNYUSDT | open_interest_ohlc_usd | — | 2026-12-15T13:00:00Z | 2026-12-16T14:59:00Z | 1560 | 0 | 0 | 0 | 0 | 0 |
| XNY | 2026-12-15T13:00:00.000Z | 2026-12-16T15:00:00.000Z | futures | Bybit | XNYUSDT | liquidation_usd | — | 2026-12-15T13:00:00Z | 2026-12-16T14:59:00Z | 1560 | 0 | 0 | 0 | 0 | 0 |
| XNY | 2026-12-15T13:00:00.000Z | 2026-12-16T15:00:00.000Z | futures | Bybit | XNYUSDT | taker_buy_sell_usd | — | 2026-12-15T13:00:00Z | 2026-12-16T14:59:00Z | 1560 | 0 | 0 | 0 | 0 | 0 |
| XNY | 2026-12-15T13:00:00.000Z | 2026-12-16T15:00:00.000Z | futures | Bybit | XNYUSDT | orderbook_ask_bids | range=1 | 2026-12-15T13:00:00Z | 2026-12-16T14:59:00Z | 1560 | 0 | 0 | 0 | 0 | 0 |
| XNY | 2026-12-15T13:00:00.000Z | 2026-12-16T15:00:00.000Z | futures | Bybit | XNYUSDT | orderbook_ask_bids | range=2 | 2026-12-15T13:00:00Z | 2026-12-16T14:59:00Z | 1560 | 0 | 0 | 0 | 0 | 0 |
| XNY | 2026-12-15T13:00:00.000Z | 2026-12-16T15:00:00.000Z | futures | Bybit | XNYUSDT | orderbook_ask_bids | range=5 | 2026-12-15T13:00:00Z | 2026-12-16T14:59:00Z | 1560 | 0 | 0 | 1 | 0 | 0 |
| XNY | 2026-12-15T13:00:00.000Z | 2026-12-16T15:00:00.000Z | futures | Bybit | XNYUSDT | orderbook_ask_bids | range=10 | 2026-12-15T13:00:00Z | 2026-12-16T14:59:00Z | 1560 | 0 | 0 | 2 | 0 | 0 |
| XNY | 2026-12-15T13:00:00.000Z | 2026-12-16T15:00:00.000Z | futures | Bybit | XNYUSDT | large_limit_order_history | state=2 | — | — | 0 | 1 | 0 | 1 | 0 | 0 |
| XNY | 2026-12-15T13:00:00.000Z | 2026-12-16T15:00:00.000Z | futures | Bybit | XNYUSDT | large_limit_order_history | state=3 | — | — | 0 | 1 | 0 | 1 | 0 | 0 |
| XNY | 2026-12-15T13:00:00.000Z | 2026-12-16T15:00:00.000Z | futures | KuCoin | XNYUSDTM | price_ohlc | — | 2026-12-15T13:00:00Z | 2026-12-16T14:59:00Z | 1464 | 0 | 0 | 2 | 0 | 0 |
| XNY | 2026-12-15T13:00:00.000Z | 2026-12-16T15:00:00.000Z | futures | KuCoin | XNYUSDTM | open_interest_ohlc_usd | — | 2026-12-15T13:00:00Z | 2026-12-16T14:59:00Z | 1560 | 0 | 0 | 2 | 0 | 0 |
| XNY | 2026-12-15T13:00:00.000Z | 2026-12-16T15:00:00.000Z | futures | KuCoin | XNYUSDTM | liquidation_usd | — | 2026-12-15T13:00:00Z | 2026-12-16T14:59:00Z | 1560 | 0 | 0 | 2 | 0 | 0 |
| XNY | 2026-12-15T13:00:00.000Z | 2026-12-16T15:00:00.000Z | futures | KuCoin | XNYUSDTM | taker_buy_sell_usd | — | 2026-12-15T13:00:00Z | 2026-12-16T14:59:00Z | 1560 | 0 | 0 | 2 | 0 | 0 |
| XNY | 2026-12-15T13:00:00.000Z | 2026-12-16T15:00:00.000Z | futures | KuCoin | XNYUSDTM | orderbook_ask_bids | range=1 | 2026-12-15T22:28:00Z | 2026-12-16T05:39:00Z | 432 | 1 | 0 | 2 | 0 | 0 |
| XNY | 2026-12-15T13:00:00.000Z | 2026-12-16T15:00:00.000Z | futures | KuCoin | XNYUSDTM | orderbook_ask_bids | range=2 | 2026-12-15T22:28:00Z | 2026-12-16T05:39:00Z | 432 | 1 | 0 | 2 | 0 | 0 |
| XNY | 2026-12-15T13:00:00.000Z | 2026-12-16T15:00:00.000Z | futures | KuCoin | XNYUSDTM | orderbook_ask_bids | range=5 | 2026-12-15T22:28:00Z | 2026-12-16T05:39:00Z | 432 | 1 | 0 | 2 | 0 | 0 |
| XNY | 2026-12-15T13:00:00.000Z | 2026-12-16T15:00:00.000Z | futures | KuCoin | XNYUSDTM | orderbook_ask_bids | range=10 | 2026-12-15T22:28:00Z | 2026-12-16T05:39:00Z | 432 | 1 | 0 | 2 | 0 | 0 |
| XNY | 2026-12-15T13:00:00.000Z | 2026-12-16T15:00:00.000Z | futures | KuCoin | XNYUSDTM | large_limit_order_history | state=2 | — | — | 0 | 1 | 0 | 1 | 0 | 0 |
| XNY | 2026-12-15T13:00:00.000Z | 2026-12-16T15:00:00.000Z | futures | KuCoin | XNYUSDTM | large_limit_order_history | state=3 | — | — | 0 | 1 | 0 | 1 | 0 | 0 |
| XNY | 2026-12-15T13:00:00.000Z | 2026-12-16T15:00:00.000Z | futures | LBank | XNYUSDT | price_ohlc | — | — | — | 0 | 2 | 0 | 2 | 0 | 0 |
| XNY | 2026-12-15T13:00:00.000Z | 2026-12-16T15:00:00.000Z | futures | LBank | XNYUSDT | open_interest_ohlc_usd | — | — | — | 0 | 2 | 0 | 2 | 0 | 0 |
| XNY | 2026-12-15T13:00:00.000Z | 2026-12-16T15:00:00.000Z | futures | LBank | XNYUSDT | liquidation_usd | — | 2026-12-15T13:00:00Z | 2026-12-16T14:59:00Z | 1560 | 0 | 0 | 2 | 0 | 0 |
| XNY | 2026-12-15T13:00:00.000Z | 2026-12-16T15:00:00.000Z | futures | LBank | XNYUSDT | taker_buy_sell_usd | — | 2026-12-15T13:00:00Z | 2026-12-16T14:59:00Z | 1560 | 0 | 0 | 2 | 0 | 0 |
| XNY | 2026-12-15T13:00:00.000Z | 2026-12-16T15:00:00.000Z | futures | LBank | XNYUSDT | orderbook_ask_bids | range=1 | 2026-12-15T13:00:00Z | 2026-12-16T14:59:00Z | 1560 | 0 | 0 | 2 | 0 | 0 |
| XNY | 2026-12-15T13:00:00.000Z | 2026-12-16T15:00:00.000Z | futures | LBank | XNYUSDT | orderbook_ask_bids | range=2 | 2026-12-15T13:00:00Z | 2026-12-16T14:59:00Z | 1560 | 0 | 0 | 2 | 0 | 0 |
| XNY | 2026-12-15T13:00:00.000Z | 2026-12-16T15:00:00.000Z | futures | LBank | XNYUSDT | orderbook_ask_bids | range=5 | 2026-12-15T13:00:00Z | 2026-12-16T14:59:00Z | 1560 | 0 | 0 | 2 | 0 | 0 |
| XNY | 2026-12-15T13:00:00.000Z | 2026-12-16T15:00:00.000Z | futures | LBank | XNYUSDT | orderbook_ask_bids | range=10 | 2026-12-15T13:00:00Z | 2026-12-16T14:59:00Z | 1560 | 0 | 0 | 2 | 0 | 0 |
| XNY | 2026-12-15T13:00:00.000Z | 2026-12-16T15:00:00.000Z | futures | LBank | XNYUSDT | large_limit_order_history | state=2 | — | — | 0 | 1 | 0 | 1 | 0 | 0 |
| XNY | 2026-12-15T13:00:00.000Z | 2026-12-16T15:00:00.000Z | futures | LBank | XNYUSDT | large_limit_order_history | state=3 | 2026-12-15T13:03:28Z | 2026-12-16T14:05:27Z | 393 | 0 | 0 | 1 | 0 | 0 |
| XNY | 2026-12-15T13:00:00.000Z | 2026-12-16T15:00:00.000Z | futures | MEXC | XNY_USDT | price_ohlc | — | 2026-12-15T13:00:00Z | 2026-12-16T14:59:00Z | 1560 | 0 | 0 | 2 | 0 | 0 |
| XNY | 2026-12-15T13:00:00.000Z | 2026-12-16T15:00:00.000Z | futures | MEXC | XNY_USDT | open_interest_ohlc_usd | — | 2026-12-15T13:00:00Z | 2026-12-16T14:59:00Z | 1560 | 0 | 0 | 2 | 0 | 0 |
| XNY | 2026-12-15T13:00:00.000Z | 2026-12-16T15:00:00.000Z | futures | MEXC | XNY_USDT | liquidation_usd | — | 2026-12-15T13:00:00Z | 2026-12-16T14:59:00Z | 1560 | 0 | 0 | 2 | 0 | 0 |
| XNY | 2026-12-15T13:00:00.000Z | 2026-12-16T15:00:00.000Z | futures | MEXC | XNY_USDT | taker_buy_sell_usd | — | 2026-12-15T13:00:00Z | 2026-12-16T14:59:00Z | 1560 | 0 | 0 | 2 | 0 | 0 |
| XNY | 2026-12-15T13:00:00.000Z | 2026-12-16T15:00:00.000Z | futures | MEXC | XNY_USDT | orderbook_ask_bids | range=1 | 2026-12-15T13:00:00Z | 2026-12-16T14:59:00Z | 1560 | 0 | 0 | 2 | 0 | 0 |
| XNY | 2026-12-15T13:00:00.000Z | 2026-12-16T15:00:00.000Z | futures | MEXC | XNY_USDT | orderbook_ask_bids | range=2 | 2026-12-15T13:00:00Z | 2026-12-16T14:59:00Z | 1560 | 0 | 0 | 2 | 0 | 0 |
| XNY | 2026-12-15T13:00:00.000Z | 2026-12-16T15:00:00.000Z | futures | MEXC | XNY_USDT | orderbook_ask_bids | range=5 | 2026-12-15T13:00:00Z | 2026-12-16T14:59:00Z | 1560 | 0 | 0 | 2 | 0 | 0 |
| XNY | 2026-12-15T13:00:00.000Z | 2026-12-16T15:00:00.000Z | futures | MEXC | XNY_USDT | orderbook_ask_bids | range=10 | 2026-12-15T13:00:00Z | 2026-12-16T14:59:00Z | 1560 | 0 | 0 | 2 | 0 | 0 |
| XNY | 2026-12-15T13:00:00.000Z | 2026-12-16T15:00:00.000Z | futures | MEXC | XNY_USDT | large_limit_order_history | state=2 | — | — | 0 | 1 | 0 | 1 | 0 | 0 |
| XNY | 2026-12-15T13:00:00.000Z | 2026-12-16T15:00:00.000Z | futures | MEXC | XNY_USDT | large_limit_order_history | state=3 | 2026-12-16T11:57:11Z | 2026-12-16T12:27:41Z | 2 | 0 | 0 | 0 | 0 | 0 |
| XNY | 2026-12-15T13:00:00.000Z | 2026-12-16T15:00:00.000Z | spot | Binance Alpha | XNY_USDC | price_ohlc | — | 2026-12-15T13:12:00Z | 2026-12-16T14:59:00Z | 1351 | 0 | 0 | 0 | 0 | 0 |
| XNY | 2026-12-15T13:00:00.000Z | 2026-12-16T15:00:00.000Z | spot | Binance Alpha | XNY_USDC | taker_buy_sell_usd | — | 2026-12-15T13:12:00Z | 2026-12-16T14:49:00Z | 13 | 0 | 0 | 0 | 0 | 0 |
| XNY | 2026-12-15T13:00:00.000Z | 2026-12-16T15:00:00.000Z | spot | Binance Alpha | XNY_USDC | orderbook_ask_bids | range=1 | — | — | 0 | 2 | 0 | 0 | 0 | 0 |
| XNY | 2026-12-15T13:00:00.000Z | 2026-12-16T15:00:00.000Z | spot | Binance Alpha | XNY_USDC | orderbook_ask_bids | range=2 | — | — | 0 | 2 | 0 | 0 | 0 | 0 |
| XNY | 2026-12-15T13:00:00.000Z | 2026-12-16T15:00:00.000Z | spot | Binance Alpha | XNY_USDC | orderbook_ask_bids | range=5 | — | — | 0 | 2 | 0 | 0 | 0 | 0 |
| XNY | 2026-12-15T13:00:00.000Z | 2026-12-16T15:00:00.000Z | spot | Binance Alpha | XNY_USDC | orderbook_ask_bids | range=10 | — | — | 0 | 2 | 0 | 0 | 0 | 0 |
| XNY | 2026-12-15T13:00:00.000Z | 2026-12-16T15:00:00.000Z | spot | Binance Alpha | XNY_USDC | large_limit_order_history | state=2 | — | — | 0 | 1 | 0 | 0 | 0 | 0 |
| XNY | 2026-12-15T13:00:00.000Z | 2026-12-16T15:00:00.000Z | spot | Binance Alpha | XNY_USDC | large_limit_order_history | state=3 | — | — | 0 | 1 | 0 | 0 | 0 | 0 |
| XNY | 2026-12-15T13:00:00.000Z | 2026-12-16T15:00:00.000Z | spot | Binance Alpha | XNY_USDT | price_ohlc | — | 2026-12-15T13:12:00Z | 2026-12-16T14:59:00Z | 1548 | 0 | 0 | 0 | 0 | 0 |
| XNY | 2026-12-15T13:00:00.000Z | 2026-12-16T15:00:00.000Z | spot | Binance Alpha | XNY_USDT | taker_buy_sell_usd | — | 2026-12-15T13:12:00Z | 2026-12-16T14:58:00Z | 135 | 0 | 0 | 0 | 0 | 0 |
| XNY | 2026-12-15T13:00:00.000Z | 2026-12-16T15:00:00.000Z | spot | Binance Alpha | XNY_USDT | orderbook_ask_bids | range=1 | — | — | 0 | 2 | 0 | 0 | 0 | 0 |
| XNY | 2026-12-15T13:00:00.000Z | 2026-12-16T15:00:00.000Z | spot | Binance Alpha | XNY_USDT | orderbook_ask_bids | range=2 | — | — | 0 | 2 | 0 | 0 | 0 | 0 |
| XNY | 2026-12-15T13:00:00.000Z | 2026-12-16T15:00:00.000Z | spot | Binance Alpha | XNY_USDT | orderbook_ask_bids | range=5 | — | — | 0 | 2 | 0 | 0 | 0 | 0 |
| XNY | 2026-12-15T13:00:00.000Z | 2026-12-16T15:00:00.000Z | spot | Binance Alpha | XNY_USDT | orderbook_ask_bids | range=10 | — | — | 0 | 2 | 0 | 0 | 0 | 0 |
| XNY | 2026-12-15T13:00:00.000Z | 2026-12-16T15:00:00.000Z | spot | Binance Alpha | XNY_USDT | large_limit_order_history | state=2 | — | — | 0 | 1 | 0 | 0 | 0 | 0 |
| XNY | 2026-12-15T13:00:00.000Z | 2026-12-16T15:00:00.000Z | spot | Binance Alpha | XNY_USDT | large_limit_order_history | state=3 | — | — | 0 | 1 | 0 | 0 | 0 | 0 |
| XNY | 2026-12-15T13:00:00.000Z | 2026-12-16T15:00:00.000Z | spot | Gate | XNY_USDT | price_ohlc | — | 2026-12-15T13:00:00Z | 2026-12-16T14:59:00Z | 1560 | 0 | 0 | 0 | 0 | 0 |
| XNY | 2026-12-15T13:00:00.000Z | 2026-12-16T15:00:00.000Z | spot | Gate | XNY_USDT | taker_buy_sell_usd | — | 2026-12-15T13:00:00Z | 2026-12-16T14:59:00Z | 935 | 0 | 0 | 0 | 0 | 0 |
| XNY | 2026-12-15T13:00:00.000Z | 2026-12-16T15:00:00.000Z | spot | Gate | XNY_USDT | orderbook_ask_bids | range=1 | 2026-12-15T13:00:00Z | 2026-12-16T14:59:00Z | 1560 | 0 | 0 | 0 | 0 | 0 |
| XNY | 2026-12-15T13:00:00.000Z | 2026-12-16T15:00:00.000Z | spot | Gate | XNY_USDT | orderbook_ask_bids | range=2 | 2026-12-15T13:00:00Z | 2026-12-16T14:59:00Z | 1560 | 0 | 0 | 0 | 0 | 0 |
| XNY | 2026-12-15T13:00:00.000Z | 2026-12-16T15:00:00.000Z | spot | Gate | XNY_USDT | orderbook_ask_bids | range=5 | 2026-12-15T13:00:00Z | 2026-12-16T14:59:00Z | 1560 | 0 | 0 | 0 | 0 | 0 |
| XNY | 2026-12-15T13:00:00.000Z | 2026-12-16T15:00:00.000Z | spot | Gate | XNY_USDT | orderbook_ask_bids | range=10 | 2026-12-15T13:00:00Z | 2026-12-16T14:59:00Z | 1560 | 0 | 0 | 0 | 0 | 0 |
| XNY | 2026-12-15T13:00:00.000Z | 2026-12-16T15:00:00.000Z | spot | Gate | XNY_USDT | large_limit_order_history | state=2 | — | — | 0 | 1 | 0 | 0 | 0 | 0 |
| XNY | 2026-12-15T13:00:00.000Z | 2026-12-16T15:00:00.000Z | spot | Gate | XNY_USDT | large_limit_order_history | state=3 | 2026-12-15T13:31:40Z | 2026-12-16T14:45:35Z | 191 | 0 | 0 | 0 | 0 | 0 |
| XNY | 2026-12-15T13:00:00.000Z | 2026-12-16T15:00:00.000Z | spot | Kraken | XNY/USD | price_ohlc | — | 2026-12-15T13:00:00Z | 2026-12-16T14:59:00Z | 1560 | 0 | 0 | 0 | 0 | 0 |
| XNY | 2026-12-15T13:00:00.000Z | 2026-12-16T15:00:00.000Z | spot | Kraken | XNY/USD | taker_buy_sell_usd | — | 2026-12-15T13:02:00Z | 2026-12-16T14:49:00Z | 629 | 0 | 0 | 0 | 0 | 0 |
| XNY | 2026-12-15T13:00:00.000Z | 2026-12-16T15:00:00.000Z | spot | Kraken | XNY/USD | orderbook_ask_bids | range=1 | 2026-12-15T13:00:00Z | 2026-12-16T14:59:00Z | 1560 | 0 | 0 | 0 | 0 | 0 |
| XNY | 2026-12-15T13:00:00.000Z | 2026-12-16T15:00:00.000Z | spot | Kraken | XNY/USD | orderbook_ask_bids | range=2 | 2026-12-15T13:00:00Z | 2026-12-16T14:59:00Z | 1560 | 0 | 0 | 0 | 0 | 0 |
| XNY | 2026-12-15T13:00:00.000Z | 2026-12-16T15:00:00.000Z | spot | Kraken | XNY/USD | orderbook_ask_bids | range=5 | 2026-12-15T13:00:00Z | 2026-12-16T14:59:00Z | 1560 | 0 | 0 | 0 | 0 | 0 |
| XNY | 2026-12-15T13:00:00.000Z | 2026-12-16T15:00:00.000Z | spot | Kraken | XNY/USD | orderbook_ask_bids | range=10 | 2026-12-15T13:00:00Z | 2026-12-16T14:59:00Z | 1560 | 0 | 0 | 0 | 0 | 0 |
| XNY | 2026-12-15T13:00:00.000Z | 2026-12-16T15:00:00.000Z | spot | Kraken | XNY/USD | large_limit_order_history | state=2 | — | — | 0 | 1 | 0 | 0 | 0 | 0 |
| XNY | 2026-12-15T13:00:00.000Z | 2026-12-16T15:00:00.000Z | spot | Kraken | XNY/USD | large_limit_order_history | state=3 | — | — | 0 | 1 | 0 | 0 | 0 | 0 |
| STAR | 2026-12-16T02:00:00.000Z | 2026-12-17T04:00:00.000Z | futures | Aster | STARUSDT | price_ohlc | — | — | — | 0 | 2 | 0 | 0 | 0 | 0 |
| STAR | 2026-12-16T02:00:00.000Z | 2026-12-17T04:00:00.000Z | futures | Aster | STARUSDT | open_interest_ohlc_usd | — | 2026-12-16T02:00:00Z | 2026-12-17T03:59:00Z | 1560 | 0 | 0 | 0 | 0 | 0 |
| STAR | 2026-12-16T02:00:00.000Z | 2026-12-17T04:00:00.000Z | futures | Aster | STARUSDT | liquidation_usd | — | 2026-12-16T02:00:00Z | 2026-12-17T03:59:00Z | 1560 | 0 | 0 | 0 | 0 | 0 |
| STAR | 2026-12-16T02:00:00.000Z | 2026-12-17T04:00:00.000Z | futures | Aster | STARUSDT | taker_buy_sell_usd | — | 2026-12-16T02:00:00Z | 2026-12-17T03:59:00Z | 1560 | 0 | 0 | 0 | 0 | 0 |
| STAR | 2026-12-16T02:00:00.000Z | 2026-12-17T04:00:00.000Z | futures | Aster | STARUSDT | orderbook_ask_bids | range=1 | 2026-12-16T02:00:00Z | 2026-12-17T03:59:00Z | 1560 | 0 | 0 | 0 | 0 | 0 |
| STAR | 2026-12-16T02:00:00.000Z | 2026-12-17T04:00:00.000Z | futures | Aster | STARUSDT | orderbook_ask_bids | range=2 | 2026-12-16T02:00:00Z | 2026-12-17T03:59:00Z | 1560 | 0 | 0 | 0 | 0 | 0 |
| STAR | 2026-12-16T02:00:00.000Z | 2026-12-17T04:00:00.000Z | futures | Aster | STARUSDT | orderbook_ask_bids | range=5 | 2026-12-16T02:00:00Z | 2026-12-17T03:59:00Z | 1560 | 0 | 0 | 0 | 0 | 0 |
| STAR | 2026-12-16T02:00:00.000Z | 2026-12-17T04:00:00.000Z | futures | Aster | STARUSDT | orderbook_ask_bids | range=10 | 2026-12-16T02:00:00Z | 2026-12-17T03:59:00Z | 1560 | 0 | 0 | 0 | 0 | 0 |
| STAR | 2026-12-16T02:00:00.000Z | 2026-12-17T04:00:00.000Z | futures | Aster | STARUSDT | large_limit_order_history | state=2 | — | — | 0 | 1 | 0 | 0 | 0 | 0 |
| STAR | 2026-12-16T02:00:00.000Z | 2026-12-17T04:00:00.000Z | futures | Aster | STARUSDT | large_limit_order_history | state=3 | — | — | 0 | 1 | 0 | 0 | 0 | 0 |
| STAR | 2026-12-16T02:00:00.000Z | 2026-12-17T04:00:00.000Z | futures | Binance | STARUSDT | price_ohlc | — | 2026-12-16T02:00:00Z | 2026-12-17T03:59:00Z | 1560 | 0 | 0 | 0 | 0 | 0 |
| STAR | 2026-12-16T02:00:00.000Z | 2026-12-17T04:00:00.000Z | futures | Binance | STARUSDT | open_interest_ohlc_usd | — | 2026-12-16T02:00:00Z | 2026-12-17T03:59:00Z | 1560 | 0 | 0 | 0 | 0 | 0 |
| STAR | 2026-12-16T02:00:00.000Z | 2026-12-17T04:00:00.000Z | futures | Binance | STARUSDT | liquidation_usd | — | 2026-12-16T02:00:00Z | 2026-12-17T03:59:00Z | 1560 | 0 | 0 | 0 | 0 | 0 |
| STAR | 2026-12-16T02:00:00.000Z | 2026-12-17T04:00:00.000Z | futures | Binance | STARUSDT | taker_buy_sell_usd | — | 2026-12-16T02:00:00Z | 2026-12-17T03:59:00Z | 1560 | 0 | 0 | 0 | 0 | 0 |
| STAR | 2026-12-16T02:00:00.000Z | 2026-12-17T04:00:00.000Z | futures | Binance | STARUSDT | orderbook_ask_bids | range=1 | 2026-12-16T02:00:00Z | 2026-12-17T03:59:00Z | 1560 | 0 | 0 | 0 | 0 | 0 |
| STAR | 2026-12-16T02:00:00.000Z | 2026-12-17T04:00:00.000Z | futures | Binance | STARUSDT | orderbook_ask_bids | range=2 | 2026-12-16T02:00:00Z | 2026-12-17T03:59:00Z | 1560 | 0 | 0 | 0 | 0 | 0 |
| STAR | 2026-12-16T02:00:00.000Z | 2026-12-17T04:00:00.000Z | futures | Binance | STARUSDT | orderbook_ask_bids | range=5 | 2026-12-16T02:00:00Z | 2026-12-17T03:59:00Z | 1560 | 0 | 0 | 0 | 0 | 0 |
| STAR | 2026-12-16T02:00:00.000Z | 2026-12-17T04:00:00.000Z | futures | Binance | STARUSDT | orderbook_ask_bids | range=10 | 2026-12-16T02:00:00Z | 2026-12-17T03:59:00Z | 1560 | 0 | 0 | 0 | 0 | 0 |
| STAR | 2026-12-16T02:00:00.000Z | 2026-12-17T04:00:00.000Z | futures | Binance | STARUSDT | large_limit_order_history | state=2 | — | — | 0 | 1 | 0 | 0 | 0 | 0 |
| STAR | 2026-12-16T02:00:00.000Z | 2026-12-17T04:00:00.000Z | futures | Binance | STARUSDT | large_limit_order_history | state=3 | — | — | 0 | 1 | 0 | 0 | 0 | 0 |
| STAR | 2026-12-16T02:00:00.000Z | 2026-12-17T04:00:00.000Z | futures | BingX | STAR-USDT | price_ohlc | — | 2026-12-16T02:00:00Z | 2026-12-17T03:59:00Z | 1560 | 0 | 0 | 0 | 0 | 0 |
| STAR | 2026-12-16T02:00:00.000Z | 2026-12-17T04:00:00.000Z | futures | BingX | STAR-USDT | open_interest_ohlc_usd | — | 2026-12-16T02:00:00Z | 2026-12-17T03:59:00Z | 1560 | 0 | 0 | 0 | 0 | 0 |
| STAR | 2026-12-16T02:00:00.000Z | 2026-12-17T04:00:00.000Z | futures | BingX | STAR-USDT | liquidation_usd | — | 2026-12-16T02:00:00Z | 2026-12-17T03:59:00Z | 1560 | 0 | 0 | 0 | 0 | 0 |
| STAR | 2026-12-16T02:00:00.000Z | 2026-12-17T04:00:00.000Z | futures | BingX | STAR-USDT | taker_buy_sell_usd | — | 2026-12-16T02:00:00Z | 2026-12-17T03:59:00Z | 1560 | 0 | 0 | 0 | 0 | 0 |
| STAR | 2026-12-16T02:00:00.000Z | 2026-12-17T04:00:00.000Z | futures | BingX | STAR-USDT | orderbook_ask_bids | range=1 | 2026-12-16T02:00:00Z | 2026-12-17T03:59:00Z | 1560 | 0 | 0 | 0 | 0 | 0 |
| STAR | 2026-12-16T02:00:00.000Z | 2026-12-17T04:00:00.000Z | futures | BingX | STAR-USDT | orderbook_ask_bids | range=2 | 2026-12-16T02:00:00Z | 2026-12-17T03:59:00Z | 1560 | 0 | 0 | 0 | 0 | 0 |
| STAR | 2026-12-16T02:00:00.000Z | 2026-12-17T04:00:00.000Z | futures | BingX | STAR-USDT | orderbook_ask_bids | range=5 | 2026-12-16T02:00:00Z | 2026-12-17T03:59:00Z | 1560 | 0 | 0 | 0 | 0 | 0 |
| STAR | 2026-12-16T02:00:00.000Z | 2026-12-17T04:00:00.000Z | futures | BingX | STAR-USDT | orderbook_ask_bids | range=10 | 2026-12-16T02:00:00Z | 2026-12-17T03:59:00Z | 1560 | 0 | 0 | 0 | 0 | 1 |
| STAR | 2026-12-16T02:00:00.000Z | 2026-12-17T04:00:00.000Z | futures | BingX | STAR-USDT | large_limit_order_history | state=2 | — | — | 0 | 1 | 0 | 0 | 0 | 0 |
| STAR | 2026-12-16T02:00:00.000Z | 2026-12-17T04:00:00.000Z | futures | BingX | STAR-USDT | large_limit_order_history | state=3 | 2026-12-16T03:14:03Z | 2026-12-16T03:14:03Z | 1 | 0 | 0 | 0 | 0 | 0 |
| STAR | 2026-12-16T02:00:00.000Z | 2026-12-17T04:00:00.000Z | futures | Hotcoin | STARUSDT | price_ohlc | — | 2026-12-16T02:00:00Z | 2026-12-17T03:59:00Z | 1560 | 0 | 0 | 0 | 0 | 0 |
| STAR | 2026-12-16T02:00:00.000Z | 2026-12-17T04:00:00.000Z | futures | Hotcoin | STARUSDT | open_interest_ohlc_usd | — | 2026-12-16T02:00:00Z | 2026-12-17T03:59:00Z | 1560 | 0 | 0 | 0 | 0 | 0 |
| STAR | 2026-12-16T02:00:00.000Z | 2026-12-17T04:00:00.000Z | futures | Hotcoin | STARUSDT | liquidation_usd | — | 2026-12-16T02:00:00Z | 2026-12-17T03:59:00Z | 1560 | 0 | 0 | 0 | 0 | 0 |
| STAR | 2026-12-16T02:00:00.000Z | 2026-12-17T04:00:00.000Z | futures | Hotcoin | STARUSDT | taker_buy_sell_usd | — | 2026-12-16T02:00:00Z | 2026-12-17T03:59:00Z | 1560 | 0 | 0 | 0 | 0 | 0 |
| STAR | 2026-12-16T02:00:00.000Z | 2026-12-17T04:00:00.000Z | futures | Hotcoin | STARUSDT | orderbook_ask_bids | range=1 | — | — | 0 | 2 | 0 | 0 | 0 | 0 |
| STAR | 2026-12-16T02:00:00.000Z | 2026-12-17T04:00:00.000Z | futures | Hotcoin | STARUSDT | orderbook_ask_bids | range=2 | — | — | 0 | 2 | 0 | 0 | 0 | 0 |
| STAR | 2026-12-16T02:00:00.000Z | 2026-12-17T04:00:00.000Z | futures | Hotcoin | STARUSDT | orderbook_ask_bids | range=5 | — | — | 0 | 2 | 0 | 0 | 0 | 0 |
| STAR | 2026-12-16T02:00:00.000Z | 2026-12-17T04:00:00.000Z | futures | Hotcoin | STARUSDT | orderbook_ask_bids | range=10 | — | — | 0 | 2 | 0 | 0 | 0 | 0 |
| STAR | 2026-12-16T02:00:00.000Z | 2026-12-17T04:00:00.000Z | futures | Hotcoin | STARUSDT | large_limit_order_history | state=2 | — | — | 0 | 1 | 0 | 0 | 0 | 0 |
| STAR | 2026-12-16T02:00:00.000Z | 2026-12-17T04:00:00.000Z | futures | Hotcoin | STARUSDT | large_limit_order_history | state=3 | — | — | 0 | 1 | 0 | 0 | 0 | 0 |
| STAR | 2026-12-16T02:00:00.000Z | 2026-12-17T04:00:00.000Z | futures | KuCoin | STARUSDTM | price_ohlc | — | 2026-12-16T02:00:00Z | 2026-12-17T03:59:00Z | 1560 | 0 | 0 | 0 | 0 | 0 |
| STAR | 2026-12-16T02:00:00.000Z | 2026-12-17T04:00:00.000Z | futures | KuCoin | STARUSDTM | open_interest_ohlc_usd | — | 2026-12-16T02:00:00Z | 2026-12-17T03:59:00Z | 1560 | 0 | 0 | 0 | 0 | 0 |
| STAR | 2026-12-16T02:00:00.000Z | 2026-12-17T04:00:00.000Z | futures | KuCoin | STARUSDTM | liquidation_usd | — | 2026-12-16T02:00:00Z | 2026-12-17T03:59:00Z | 1560 | 0 | 0 | 0 | 0 | 0 |
| STAR | 2026-12-16T02:00:00.000Z | 2026-12-17T04:00:00.000Z | futures | KuCoin | STARUSDTM | taker_buy_sell_usd | — | 2026-12-16T02:00:00Z | 2026-12-17T03:59:00Z | 1560 | 0 | 0 | 0 | 0 | 0 |
| STAR | 2026-12-16T02:00:00.000Z | 2026-12-17T04:00:00.000Z | futures | KuCoin | STARUSDTM | orderbook_ask_bids | range=1 | 2026-12-16T02:00:00Z | 2026-12-17T03:59:00Z | 1560 | 0 | 0 | 0 | 0 | 0 |
| STAR | 2026-12-16T02:00:00.000Z | 2026-12-17T04:00:00.000Z | futures | KuCoin | STARUSDTM | orderbook_ask_bids | range=2 | 2026-12-16T02:00:00Z | 2026-12-17T03:59:00Z | 1560 | 0 | 0 | 0 | 0 | 0 |
| STAR | 2026-12-16T02:00:00.000Z | 2026-12-17T04:00:00.000Z | futures | KuCoin | STARUSDTM | orderbook_ask_bids | range=5 | 2026-12-16T02:00:00Z | 2026-12-17T03:59:00Z | 1560 | 0 | 0 | 0 | 0 | 0 |
| STAR | 2026-12-16T02:00:00.000Z | 2026-12-17T04:00:00.000Z | futures | KuCoin | STARUSDTM | orderbook_ask_bids | range=10 | 2026-12-16T02:00:00Z | 2026-12-17T03:59:00Z | 1560 | 0 | 0 | 0 | 0 | 0 |
| STAR | 2026-12-16T02:00:00.000Z | 2026-12-17T04:00:00.000Z | futures | KuCoin | STARUSDTM | large_limit_order_history | state=2 | — | — | 0 | 1 | 0 | 0 | 0 | 0 |
| STAR | 2026-12-16T02:00:00.000Z | 2026-12-17T04:00:00.000Z | futures | KuCoin | STARUSDTM | large_limit_order_history | state=3 | — | — | 0 | 1 | 0 | 0 | 0 | 0 |
| STAR | 2026-12-16T02:00:00.000Z | 2026-12-17T04:00:00.000Z | futures | LBank | STARUSDT | price_ohlc | — | — | — | 0 | 2 | 0 | 0 | 0 | 0 |
| STAR | 2026-12-16T02:00:00.000Z | 2026-12-17T04:00:00.000Z | futures | LBank | STARUSDT | open_interest_ohlc_usd | — | — | — | 0 | 2 | 0 | 0 | 0 | 0 |
| STAR | 2026-12-16T02:00:00.000Z | 2026-12-17T04:00:00.000Z | futures | LBank | STARUSDT | liquidation_usd | — | 2026-12-16T02:00:00Z | 2026-12-17T03:59:00Z | 1560 | 0 | 0 | 0 | 0 | 0 |
| STAR | 2026-12-16T02:00:00.000Z | 2026-12-17T04:00:00.000Z | futures | LBank | STARUSDT | taker_buy_sell_usd | — | 2026-12-16T02:00:00Z | 2026-12-17T03:59:00Z | 1560 | 0 | 0 | 0 | 0 | 1 |
| STAR | 2026-12-16T02:00:00.000Z | 2026-12-17T04:00:00.000Z | futures | LBank | STARUSDT | orderbook_ask_bids | range=1 | 2026-12-16T02:00:00Z | 2026-12-17T03:59:00Z | 1560 | 0 | 0 | 0 | 0 | 0 |
| STAR | 2026-12-16T02:00:00.000Z | 2026-12-17T04:00:00.000Z | futures | LBank | STARUSDT | orderbook_ask_bids | range=2 | 2026-12-16T02:00:00Z | 2026-12-17T03:59:00Z | 1560 | 0 | 0 | 0 | 0 | 0 |
| STAR | 2026-12-16T02:00:00.000Z | 2026-12-17T04:00:00.000Z | futures | LBank | STARUSDT | orderbook_ask_bids | range=5 | 2026-12-16T02:00:00Z | 2026-12-17T03:59:00Z | 1560 | 0 | 0 | 0 | 0 | 0 |
| STAR | 2026-12-16T02:00:00.000Z | 2026-12-17T04:00:00.000Z | futures | LBank | STARUSDT | orderbook_ask_bids | range=10 | 2026-12-16T02:00:00Z | 2026-12-17T03:59:00Z | 1560 | 0 | 0 | 0 | 0 | 0 |
| STAR | 2026-12-16T02:00:00.000Z | 2026-12-17T04:00:00.000Z | futures | LBank | STARUSDT | large_limit_order_history | state=2 | — | — | 0 | 1 | 0 | 0 | 0 | 0 |
| STAR | 2026-12-16T02:00:00.000Z | 2026-12-17T04:00:00.000Z | futures | LBank | STARUSDT | large_limit_order_history | state=3 | — | — | 0 | 1 | 0 | 0 | 0 | 0 |
| STAR | 2026-12-16T02:00:00.000Z | 2026-12-17T04:00:00.000Z | futures | MEXC | STAR_USDT | price_ohlc | — | 2026-12-16T02:00:00Z | 2026-12-17T03:59:00Z | 1560 | 0 | 0 | 0 | 0 | 0 |
| STAR | 2026-12-16T02:00:00.000Z | 2026-12-17T04:00:00.000Z | futures | MEXC | STAR_USDT | open_interest_ohlc_usd | — | 2026-12-16T02:00:00Z | 2026-12-17T03:59:00Z | 1560 | 0 | 0 | 0 | 0 | 0 |
| STAR | 2026-12-16T02:00:00.000Z | 2026-12-17T04:00:00.000Z | futures | MEXC | STAR_USDT | liquidation_usd | — | 2026-12-16T02:00:00Z | 2026-12-17T03:59:00Z | 1560 | 0 | 0 | 0 | 0 | 0 |
| STAR | 2026-12-16T02:00:00.000Z | 2026-12-17T04:00:00.000Z | futures | MEXC | STAR_USDT | taker_buy_sell_usd | — | 2026-12-16T02:00:00Z | 2026-12-17T03:59:00Z | 1560 | 0 | 0 | 0 | 0 | 0 |
| STAR | 2026-12-16T02:00:00.000Z | 2026-12-17T04:00:00.000Z | futures | MEXC | STAR_USDT | orderbook_ask_bids | range=1 | 2026-12-16T02:00:00Z | 2026-12-17T03:59:00Z | 1560 | 0 | 0 | 0 | 0 | 0 |
| STAR | 2026-12-16T02:00:00.000Z | 2026-12-17T04:00:00.000Z | futures | MEXC | STAR_USDT | orderbook_ask_bids | range=2 | 2026-12-16T02:00:00Z | 2026-12-17T03:59:00Z | 1560 | 0 | 0 | 0 | 0 | 0 |
| STAR | 2026-12-16T02:00:00.000Z | 2026-12-17T04:00:00.000Z | futures | MEXC | STAR_USDT | orderbook_ask_bids | range=5 | 2026-12-16T02:00:00Z | 2026-12-17T03:59:00Z | 1560 | 0 | 0 | 0 | 0 | 0 |
| STAR | 2026-12-16T02:00:00.000Z | 2026-12-17T04:00:00.000Z | futures | MEXC | STAR_USDT | orderbook_ask_bids | range=10 | 2026-12-16T02:00:00Z | 2026-12-17T03:59:00Z | 1560 | 0 | 0 | 0 | 0 | 0 |
| STAR | 2026-12-16T02:00:00.000Z | 2026-12-17T04:00:00.000Z | futures | MEXC | STAR_USDT | large_limit_order_history | state=2 | — | — | 0 | 1 | 0 | 0 | 0 | 0 |
| STAR | 2026-12-16T02:00:00.000Z | 2026-12-17T04:00:00.000Z | futures | MEXC | STAR_USDT | large_limit_order_history | state=3 | — | — | 0 | 1 | 0 | 0 | 0 | 0 |
| STAR | 2026-12-16T02:00:00.000Z | 2026-12-17T04:00:00.000Z | spot | Binance Alpha | STAR_USDC | price_ohlc | — | 2026-12-16T03:24:00Z | 2026-12-17T03:59:00Z | 1476 | 0 | 0 | 0 | 0 | 0 |
| STAR | 2026-12-16T02:00:00.000Z | 2026-12-17T04:00:00.000Z | spot | Binance Alpha | STAR_USDC | taker_buy_sell_usd | — | 2026-12-16T03:24:00Z | 2026-12-16T14:03:00Z | 8 | 1 | 0 | 0 | 0 | 0 |
| STAR | 2026-12-16T02:00:00.000Z | 2026-12-17T04:00:00.000Z | spot | Binance Alpha | STAR_USDC | orderbook_ask_bids | range=1 | — | — | 0 | 2 | 0 | 0 | 0 | 0 |
| STAR | 2026-12-16T02:00:00.000Z | 2026-12-17T04:00:00.000Z | spot | Binance Alpha | STAR_USDC | orderbook_ask_bids | range=2 | — | — | 0 | 2 | 0 | 0 | 0 | 0 |
| STAR | 2026-12-16T02:00:00.000Z | 2026-12-17T04:00:00.000Z | spot | Binance Alpha | STAR_USDC | orderbook_ask_bids | range=5 | — | — | 0 | 2 | 0 | 0 | 0 | 0 |
| STAR | 2026-12-16T02:00:00.000Z | 2026-12-17T04:00:00.000Z | spot | Binance Alpha | STAR_USDC | orderbook_ask_bids | range=10 | — | — | 0 | 2 | 0 | 0 | 0 | 0 |
| STAR | 2026-12-16T02:00:00.000Z | 2026-12-17T04:00:00.000Z | spot | Binance Alpha | STAR_USDC | large_limit_order_history | state=2 | — | — | 0 | 1 | 0 | 0 | 0 | 0 |
| STAR | 2026-12-16T02:00:00.000Z | 2026-12-17T04:00:00.000Z | spot | Binance Alpha | STAR_USDC | large_limit_order_history | state=3 | — | — | 0 | 1 | 0 | 0 | 0 | 0 |
| STAR | 2026-12-16T02:00:00.000Z | 2026-12-17T04:00:00.000Z | spot | Binance Alpha | STAR_USDT | price_ohlc | — | 2026-12-16T02:00:00Z | 2026-12-17T03:59:00Z | 1560 | 0 | 0 | 0 | 0 | 0 |
| STAR | 2026-12-16T02:00:00.000Z | 2026-12-17T04:00:00.000Z | spot | Binance Alpha | STAR_USDT | taker_buy_sell_usd | — | 2026-12-16T02:01:00Z | 2026-12-17T03:57:00Z | 240 | 0 | 0 | 0 | 0 | 0 |
| STAR | 2026-12-16T02:00:00.000Z | 2026-12-17T04:00:00.000Z | spot | Binance Alpha | STAR_USDT | orderbook_ask_bids | range=1 | — | — | 0 | 2 | 0 | 0 | 0 | 0 |
| STAR | 2026-12-16T02:00:00.000Z | 2026-12-17T04:00:00.000Z | spot | Binance Alpha | STAR_USDT | orderbook_ask_bids | range=2 | — | — | 0 | 2 | 0 | 0 | 0 | 0 |
| STAR | 2026-12-16T02:00:00.000Z | 2026-12-17T04:00:00.000Z | spot | Binance Alpha | STAR_USDT | orderbook_ask_bids | range=5 | — | — | 0 | 2 | 0 | 0 | 0 | 0 |
| STAR | 2026-12-16T02:00:00.000Z | 2026-12-17T04:00:00.000Z | spot | Binance Alpha | STAR_USDT | orderbook_ask_bids | range=10 | — | — | 0 | 2 | 0 | 0 | 0 | 0 |
| STAR | 2026-12-16T02:00:00.000Z | 2026-12-17T04:00:00.000Z | spot | Binance Alpha | STAR_USDT | large_limit_order_history | state=2 | — | — | 0 | 1 | 0 | 0 | 0 | 0 |
| STAR | 2026-12-16T02:00:00.000Z | 2026-12-17T04:00:00.000Z | spot | Binance Alpha | STAR_USDT | large_limit_order_history | state=3 | — | — | 0 | 1 | 0 | 0 | 0 | 0 |
| GPS | 2026-12-12T02:00:00.000Z | 2026-12-13T04:00:00.000Z | futures | Aster | GPSUSDT | price_ohlc | — | 2026-12-12T02:32:00Z | 2026-12-13T03:59:00Z | 1422 | 0 | 0 | 0 | 0 | 0 |
| GPS | 2026-12-12T02:00:00.000Z | 2026-12-13T04:00:00.000Z | futures | Aster | GPSUSDT | open_interest_ohlc_usd | — | 2026-12-12T02:00:00Z | 2026-12-13T03:59:00Z | 1560 | 0 | 0 | 0 | 0 | 0 |
| GPS | 2026-12-12T02:00:00.000Z | 2026-12-13T04:00:00.000Z | futures | Aster | GPSUSDT | liquidation_usd | — | 2026-12-12T02:00:00Z | 2026-12-13T03:59:00Z | 1560 | 0 | 0 | 0 | 0 | 0 |
| GPS | 2026-12-12T02:00:00.000Z | 2026-12-13T04:00:00.000Z | futures | Aster | GPSUSDT | taker_buy_sell_usd | — | 2026-12-12T02:00:00Z | 2026-12-13T03:59:00Z | 1560 | 0 | 0 | 0 | 0 | 0 |
| GPS | 2026-12-12T02:00:00.000Z | 2026-12-13T04:00:00.000Z | futures | Aster | GPSUSDT | orderbook_ask_bids | range=1 | 2026-12-12T02:00:00Z | 2026-12-13T03:59:00Z | 1560 | 0 | 0 | 0 | 0 | 0 |
| GPS | 2026-12-12T02:00:00.000Z | 2026-12-13T04:00:00.000Z | futures | Aster | GPSUSDT | orderbook_ask_bids | range=2 | 2026-12-12T02:00:00Z | 2026-12-13T03:59:00Z | 1560 | 0 | 0 | 0 | 0 | 0 |
| GPS | 2026-12-12T02:00:00.000Z | 2026-12-13T04:00:00.000Z | futures | Aster | GPSUSDT | orderbook_ask_bids | range=5 | 2026-12-12T02:00:00Z | 2026-12-13T03:59:00Z | 1560 | 0 | 0 | 0 | 0 | 0 |
| GPS | 2026-12-12T02:00:00.000Z | 2026-12-13T04:00:00.000Z | futures | Aster | GPSUSDT | orderbook_ask_bids | range=10 | 2026-12-12T02:00:00Z | 2026-12-13T03:59:00Z | 1560 | 0 | 0 | 0 | 0 | 0 |
| GPS | 2026-12-12T02:00:00.000Z | 2026-12-13T04:00:00.000Z | futures | Aster | GPSUSDT | large_limit_order_history | state=2 | — | — | 0 | 1 | 0 | 0 | 0 | 0 |
| GPS | 2026-12-12T02:00:00.000Z | 2026-12-13T04:00:00.000Z | futures | Aster | GPSUSDT | large_limit_order_history | state=3 | — | — | 0 | 1 | 0 | 0 | 0 | 0 |
| GPS | 2026-12-12T02:00:00.000Z | 2026-12-13T04:00:00.000Z | futures | Binance | GPSUSDT | price_ohlc | — | 2026-12-12T02:00:00Z | 2026-12-13T03:59:00Z | 1560 | 0 | 0 | 0 | 0 | 0 |
| GPS | 2026-12-12T02:00:00.000Z | 2026-12-13T04:00:00.000Z | futures | Binance | GPSUSDT | open_interest_ohlc_usd | — | 2026-12-12T02:00:00Z | 2026-12-13T03:59:00Z | 1560 | 0 | 0 | 0 | 0 | 0 |
| GPS | 2026-12-12T02:00:00.000Z | 2026-12-13T04:00:00.000Z | futures | Binance | GPSUSDT | liquidation_usd | — | 2026-12-12T02:00:00Z | 2026-12-13T03:59:00Z | 1560 | 0 | 0 | 0 | 0 | 0 |
| GPS | 2026-12-12T02:00:00.000Z | 2026-12-13T04:00:00.000Z | futures | Binance | GPSUSDT | taker_buy_sell_usd | — | 2026-12-12T02:00:00Z | 2026-12-13T03:59:00Z | 1560 | 0 | 0 | 0 | 0 | 0 |
| GPS | 2026-12-12T02:00:00.000Z | 2026-12-13T04:00:00.000Z | futures | Binance | GPSUSDT | orderbook_ask_bids | range=1 | 2026-12-12T02:00:00Z | 2026-12-13T03:59:00Z | 1560 | 0 | 0 | 0 | 0 | 0 |
| GPS | 2026-12-12T02:00:00.000Z | 2026-12-13T04:00:00.000Z | futures | Binance | GPSUSDT | orderbook_ask_bids | range=2 | 2026-12-12T02:00:00Z | 2026-12-13T03:59:00Z | 1560 | 0 | 0 | 0 | 0 | 0 |
| GPS | 2026-12-12T02:00:00.000Z | 2026-12-13T04:00:00.000Z | futures | Binance | GPSUSDT | orderbook_ask_bids | range=5 | 2026-12-12T02:00:00Z | 2026-12-13T03:59:00Z | 1560 | 0 | 0 | 0 | 0 | 0 |
| GPS | 2026-12-12T02:00:00.000Z | 2026-12-13T04:00:00.000Z | futures | Binance | GPSUSDT | orderbook_ask_bids | range=10 | 2026-12-12T02:00:00Z | 2026-12-13T03:59:00Z | 1560 | 0 | 0 | 0 | 0 | 0 |
| GPS | 2026-12-12T02:00:00.000Z | 2026-12-13T04:00:00.000Z | futures | Binance | GPSUSDT | large_limit_order_history | state=2 | — | — | 0 | 1 | 0 | 0 | 0 | 0 |
| GPS | 2026-12-12T02:00:00.000Z | 2026-12-13T04:00:00.000Z | futures | Binance | GPSUSDT | large_limit_order_history | state=3 | — | — | 0 | 1 | 0 | 0 | 0 | 0 |
| GPS | 2026-12-12T02:00:00.000Z | 2026-12-13T04:00:00.000Z | futures | BingX | GPS-USDT | price_ohlc | — | 2026-12-12T02:00:00Z | 2026-12-13T03:59:00Z | 1560 | 0 | 0 | 0 | 0 | 0 |
| GPS | 2026-12-12T02:00:00.000Z | 2026-12-13T04:00:00.000Z | futures | BingX | GPS-USDT | open_interest_ohlc_usd | — | 2026-12-12T02:00:00Z | 2026-12-13T03:59:00Z | 1560 | 0 | 0 | 0 | 0 | 0 |
| GPS | 2026-12-12T02:00:00.000Z | 2026-12-13T04:00:00.000Z | futures | BingX | GPS-USDT | liquidation_usd | — | 2026-12-12T02:00:00Z | 2026-12-13T03:59:00Z | 1560 | 0 | 0 | 0 | 0 | 0 |
| GPS | 2026-12-12T02:00:00.000Z | 2026-12-13T04:00:00.000Z | futures | BingX | GPS-USDT | taker_buy_sell_usd | — | 2026-12-12T02:00:00Z | 2026-12-13T03:59:00Z | 1560 | 0 | 0 | 0 | 0 | 0 |
| GPS | 2026-12-12T02:00:00.000Z | 2026-12-13T04:00:00.000Z | futures | BingX | GPS-USDT | orderbook_ask_bids | range=1 | 2026-12-12T02:00:00Z | 2026-12-13T03:59:00Z | 1560 | 0 | 0 | 0 | 0 | 0 |
| GPS | 2026-12-12T02:00:00.000Z | 2026-12-13T04:00:00.000Z | futures | BingX | GPS-USDT | orderbook_ask_bids | range=2 | 2026-12-12T02:00:00Z | 2026-12-13T03:59:00Z | 1560 | 0 | 0 | 0 | 0 | 0 |
| GPS | 2026-12-12T02:00:00.000Z | 2026-12-13T04:00:00.000Z | futures | BingX | GPS-USDT | orderbook_ask_bids | range=5 | 2026-12-12T02:00:00Z | 2026-12-13T03:59:00Z | 1560 | 0 | 0 | 0 | 0 | 0 |
| GPS | 2026-12-12T02:00:00.000Z | 2026-12-13T04:00:00.000Z | futures | BingX | GPS-USDT | orderbook_ask_bids | range=10 | 2026-12-12T02:00:00Z | 2026-12-13T03:59:00Z | 1560 | 0 | 0 | 0 | 0 | 0 |
| GPS | 2026-12-12T02:00:00.000Z | 2026-12-13T04:00:00.000Z | futures | BingX | GPS-USDT | large_limit_order_history | state=2 | — | — | 0 | 1 | 0 | 0 | 0 | 0 |
| GPS | 2026-12-12T02:00:00.000Z | 2026-12-13T04:00:00.000Z | futures | BingX | GPS-USDT | large_limit_order_history | state=3 | 2026-12-12T02:00:14Z | 2026-12-13T03:59:32Z | 6735 | 0 | 0 | 0 | 0 | 0 |
| GPS | 2026-12-12T02:00:00.000Z | 2026-12-13T04:00:00.000Z | futures | Bitget | GPSUSDT_UMCBL | price_ohlc | — | 2026-12-12T02:00:00Z | 2026-12-13T03:59:00Z | 1551 | 0 | 0 | 0 | 0 | 0 |
| GPS | 2026-12-12T02:00:00.000Z | 2026-12-13T04:00:00.000Z | futures | Bitget | GPSUSDT_UMCBL | open_interest_ohlc_usd | — | 2026-12-12T02:00:00Z | 2026-12-13T03:59:00Z | 1560 | 0 | 0 | 0 | 0 | 0 |
| GPS | 2026-12-12T02:00:00.000Z | 2026-12-13T04:00:00.000Z | futures | Bitget | GPSUSDT_UMCBL | liquidation_usd | — | 2026-12-12T02:00:00Z | 2026-12-13T03:59:00Z | 1560 | 0 | 0 | 0 | 0 | 0 |
| GPS | 2026-12-12T02:00:00.000Z | 2026-12-13T04:00:00.000Z | futures | Bitget | GPSUSDT_UMCBL | taker_buy_sell_usd | — | 2026-12-12T02:00:00Z | 2026-12-13T03:59:00Z | 1560 | 0 | 0 | 0 | 0 | 0 |
| GPS | 2026-12-12T02:00:00.000Z | 2026-12-13T04:00:00.000Z | futures | Bitget | GPSUSDT_UMCBL | orderbook_ask_bids | range=1 | 2026-12-12T02:00:00Z | 2026-12-13T03:59:00Z | 1560 | 0 | 0 | 0 | 0 | 0 |
| GPS | 2026-12-12T02:00:00.000Z | 2026-12-13T04:00:00.000Z | futures | Bitget | GPSUSDT_UMCBL | orderbook_ask_bids | range=2 | 2026-12-12T02:00:00Z | 2026-12-13T03:59:00Z | 1560 | 0 | 0 | 0 | 0 | 0 |
| GPS | 2026-12-12T02:00:00.000Z | 2026-12-13T04:00:00.000Z | futures | Bitget | GPSUSDT_UMCBL | orderbook_ask_bids | range=5 | 2026-12-12T02:00:00Z | 2026-12-13T03:59:00Z | 1560 | 0 | 0 | 0 | 0 | 0 |
| GPS | 2026-12-12T02:00:00.000Z | 2026-12-13T04:00:00.000Z | futures | Bitget | GPSUSDT_UMCBL | orderbook_ask_bids | range=10 | 2026-12-12T02:00:00Z | 2026-12-13T03:59:00Z | 1560 | 0 | 0 | 0 | 0 | 0 |
| GPS | 2026-12-12T02:00:00.000Z | 2026-12-13T04:00:00.000Z | futures | Bitget | GPSUSDT_UMCBL | large_limit_order_history | state=2 | — | — | 0 | 1 | 0 | 0 | 0 | 0 |
| GPS | 2026-12-12T02:00:00.000Z | 2026-12-13T04:00:00.000Z | futures | Bitget | GPSUSDT_UMCBL | large_limit_order_history | state=3 | — | — | 0 | 1 | 0 | 0 | 0 | 0 |
| GPS | 2026-12-12T02:00:00.000Z | 2026-12-13T04:00:00.000Z | futures | Bitunix | GPSUSDT | price_ohlc | — | 2026-12-12T02:00:00Z | 2026-12-13T03:59:00Z | 1560 | 0 | 0 | 0 | 0 | 0 |
| GPS | 2026-12-12T02:00:00.000Z | 2026-12-13T04:00:00.000Z | futures | Bitunix | GPSUSDT | open_interest_ohlc_usd | — | 2026-12-12T02:00:00Z | 2026-12-13T03:59:00Z | 1560 | 0 | 0 | 0 | 0 | 0 |
| GPS | 2026-12-12T02:00:00.000Z | 2026-12-13T04:00:00.000Z | futures | Bitunix | GPSUSDT | liquidation_usd | — | 2026-12-12T02:00:00Z | 2026-12-13T03:59:00Z | 1560 | 0 | 0 | 0 | 0 | 0 |
| GPS | 2026-12-12T02:00:00.000Z | 2026-12-13T04:00:00.000Z | futures | Bitunix | GPSUSDT | taker_buy_sell_usd | — | 2026-12-12T02:00:00Z | 2026-12-13T03:59:00Z | 1560 | 0 | 0 | 0 | 0 | 0 |
| GPS | 2026-12-12T02:00:00.000Z | 2026-12-13T04:00:00.000Z | futures | Bitunix | GPSUSDT | orderbook_ask_bids | range=1 | 2026-12-12T02:00:00Z | 2026-12-13T03:59:00Z | 1560 | 0 | 0 | 0 | 0 | 0 |
| GPS | 2026-12-12T02:00:00.000Z | 2026-12-13T04:00:00.000Z | futures | Bitunix | GPSUSDT | orderbook_ask_bids | range=2 | 2026-12-12T02:00:00Z | 2026-12-13T03:59:00Z | 1560 | 0 | 0 | 0 | 0 | 0 |
| GPS | 2026-12-12T02:00:00.000Z | 2026-12-13T04:00:00.000Z | futures | Bitunix | GPSUSDT | orderbook_ask_bids | range=5 | 2026-12-12T02:00:00Z | 2026-12-13T03:59:00Z | 1560 | 0 | 0 | 0 | 0 | 0 |
| GPS | 2026-12-12T02:00:00.000Z | 2026-12-13T04:00:00.000Z | futures | Bitunix | GPSUSDT | orderbook_ask_bids | range=10 | 2026-12-12T02:00:00Z | 2026-12-13T03:59:00Z | 1560 | 0 | 0 | 0 | 0 | 0 |
| GPS | 2026-12-12T02:00:00.000Z | 2026-12-13T04:00:00.000Z | futures | Bitunix | GPSUSDT | large_limit_order_history | state=2 | — | — | 0 | 1 | 0 | 0 | 0 | 0 |
| GPS | 2026-12-12T02:00:00.000Z | 2026-12-13T04:00:00.000Z | futures | Bitunix | GPSUSDT | large_limit_order_history | state=3 | — | — | 0 | 1 | 0 | 0 | 0 | 0 |
| GPS | 2026-12-12T02:00:00.000Z | 2026-12-13T04:00:00.000Z | futures | Bybit | GPSUSDT | price_ohlc | — | 2026-12-12T02:00:00Z | 2026-12-13T03:59:00Z | 1559 | 0 | 0 | 0 | 0 | 0 |
| GPS | 2026-12-12T02:00:00.000Z | 2026-12-13T04:00:00.000Z | futures | Bybit | GPSUSDT | open_interest_ohlc_usd | — | 2026-12-12T02:00:00Z | 2026-12-13T03:59:00Z | 1560 | 0 | 0 | 0 | 0 | 0 |
| GPS | 2026-12-12T02:00:00.000Z | 2026-12-13T04:00:00.000Z | futures | Bybit | GPSUSDT | liquidation_usd | — | 2026-12-12T02:00:00Z | 2026-12-13T03:59:00Z | 1560 | 0 | 0 | 0 | 0 | 0 |
| GPS | 2026-12-12T02:00:00.000Z | 2026-12-13T04:00:00.000Z | futures | Bybit | GPSUSDT | taker_buy_sell_usd | — | 2026-12-12T02:00:00Z | 2026-12-13T03:59:00Z | 1560 | 0 | 0 | 0 | 0 | 0 |
| GPS | 2026-12-12T02:00:00.000Z | 2026-12-13T04:00:00.000Z | futures | Bybit | GPSUSDT | orderbook_ask_bids | range=1 | 2026-12-12T02:00:00Z | 2026-12-13T03:59:00Z | 1560 | 0 | 0 | 0 | 0 | 0 |
| GPS | 2026-12-12T02:00:00.000Z | 2026-12-13T04:00:00.000Z | futures | Bybit | GPSUSDT | orderbook_ask_bids | range=2 | 2026-12-12T02:00:00Z | 2026-12-13T03:59:00Z | 1560 | 0 | 0 | 0 | 0 | 0 |
| GPS | 2026-12-12T02:00:00.000Z | 2026-12-13T04:00:00.000Z | futures | Bybit | GPSUSDT | orderbook_ask_bids | range=5 | 2026-12-12T02:00:00Z | 2026-12-13T03:59:00Z | 1560 | 0 | 0 | 0 | 0 | 0 |
| GPS | 2026-12-12T02:00:00.000Z | 2026-12-13T04:00:00.000Z | futures | Bybit | GPSUSDT | orderbook_ask_bids | range=10 | 2026-12-12T02:00:00Z | 2026-12-13T03:59:00Z | 1560 | 0 | 0 | 0 | 0 | 0 |
| GPS | 2026-12-12T02:00:00.000Z | 2026-12-13T04:00:00.000Z | futures | Bybit | GPSUSDT | large_limit_order_history | state=2 | — | — | 0 | 1 | 0 | 0 | 0 | 0 |
| GPS | 2026-12-12T02:00:00.000Z | 2026-12-13T04:00:00.000Z | futures | Bybit | GPSUSDT | large_limit_order_history | state=3 | 2026-12-12T13:21:33Z | 2026-12-12T13:21:33Z | 1 | 0 | 0 | 0 | 0 | 0 |
| GPS | 2026-12-12T02:00:00.000Z | 2026-12-13T04:00:00.000Z | futures | Extended | GPS-USD | price_ohlc | — | — | — | 0 | 2 | 0 | 0 | 0 | 0 |
| GPS | 2026-12-12T02:00:00.000Z | 2026-12-13T04:00:00.000Z | futures | Extended | GPS-USD | open_interest_ohlc_usd | — | 2026-12-12T02:00:00Z | 2026-12-13T03:59:00Z | 1560 | 0 | 0 | 0 | 0 | 0 |
| GPS | 2026-12-12T02:00:00.000Z | 2026-12-13T04:00:00.000Z | futures | Extended | GPS-USD | liquidation_usd | — | 2026-12-12T02:00:00Z | 2026-12-13T03:59:00Z | 1560 | 0 | 0 | 0 | 0 | 0 |
| GPS | 2026-12-12T02:00:00.000Z | 2026-12-13T04:00:00.000Z | futures | Extended | GPS-USD | taker_buy_sell_usd | — | 2026-12-12T02:00:00Z | 2026-12-13T03:59:00Z | 1560 | 0 | 0 | 0 | 0 | 0 |
| GPS | 2026-12-12T02:00:00.000Z | 2026-12-13T04:00:00.000Z | futures | Extended | GPS-USD | orderbook_ask_bids | range=1 | — | — | 0 | 2 | 0 | 0 | 0 | 0 |
| GPS | 2026-12-12T02:00:00.000Z | 2026-12-13T04:00:00.000Z | futures | Extended | GPS-USD | orderbook_ask_bids | range=2 | — | — | 0 | 2 | 0 | 0 | 0 | 0 |
| GPS | 2026-12-12T02:00:00.000Z | 2026-12-13T04:00:00.000Z | futures | Extended | GPS-USD | orderbook_ask_bids | range=5 | — | — | 0 | 2 | 0 | 0 | 0 | 0 |
| GPS | 2026-12-12T02:00:00.000Z | 2026-12-13T04:00:00.000Z | futures | Extended | GPS-USD | orderbook_ask_bids | range=10 | — | — | 0 | 2 | 0 | 0 | 0 | 0 |
| GPS | 2026-12-12T02:00:00.000Z | 2026-12-13T04:00:00.000Z | futures | Extended | GPS-USD | large_limit_order_history | state=2 | — | — | 0 | 1 | 0 | 0 | 0 | 0 |
| GPS | 2026-12-12T02:00:00.000Z | 2026-12-13T04:00:00.000Z | futures | Extended | GPS-USD | large_limit_order_history | state=3 | — | — | 0 | 1 | 0 | 0 | 0 | 0 |
| GPS | 2026-12-12T02:00:00.000Z | 2026-12-13T04:00:00.000Z | futures | Gate | GPS_USDT | price_ohlc | — | 2026-12-12T02:07:00Z | 2026-12-13T03:59:00Z | 1548 | 0 | 0 | 0 | 0 | 0 |
| GPS | 2026-12-12T02:00:00.000Z | 2026-12-13T04:00:00.000Z | futures | Gate | GPS_USDT | open_interest_ohlc_usd | — | 2026-12-12T02:00:00Z | 2026-12-13T03:59:00Z | 1560 | 0 | 0 | 0 | 0 | 0 |
| GPS | 2026-12-12T02:00:00.000Z | 2026-12-13T04:00:00.000Z | futures | Gate | GPS_USDT | liquidation_usd | — | 2026-12-12T02:00:00Z | 2026-12-13T03:59:00Z | 1560 | 0 | 0 | 0 | 0 | 0 |
| GPS | 2026-12-12T02:00:00.000Z | 2026-12-13T04:00:00.000Z | futures | Gate | GPS_USDT | taker_buy_sell_usd | — | 2026-12-12T02:00:00Z | 2026-12-13T03:59:00Z | 1560 | 0 | 0 | 0 | 0 | 0 |
| GPS | 2026-12-12T02:00:00.000Z | 2026-12-13T04:00:00.000Z | futures | Gate | GPS_USDT | orderbook_ask_bids | range=1 | 2026-12-12T02:00:00Z | 2026-12-13T03:59:00Z | 1560 | 0 | 0 | 0 | 0 | 0 |
| GPS | 2026-12-12T02:00:00.000Z | 2026-12-13T04:00:00.000Z | futures | Gate | GPS_USDT | orderbook_ask_bids | range=2 | 2026-12-12T02:00:00Z | 2026-12-13T03:59:00Z | 1560 | 0 | 0 | 0 | 0 | 0 |
| GPS | 2026-12-12T02:00:00.000Z | 2026-12-13T04:00:00.000Z | futures | Gate | GPS_USDT | orderbook_ask_bids | range=5 | 2026-12-12T02:00:00Z | 2026-12-13T03:59:00Z | 1560 | 0 | 0 | 0 | 0 | 0 |
| GPS | 2026-12-12T02:00:00.000Z | 2026-12-13T04:00:00.000Z | futures | Gate | GPS_USDT | orderbook_ask_bids | range=10 | 2026-12-12T02:00:00Z | 2026-12-13T03:59:00Z | 1560 | 0 | 0 | 0 | 0 | 0 |
| GPS | 2026-12-12T02:00:00.000Z | 2026-12-13T04:00:00.000Z | futures | Gate | GPS_USDT | large_limit_order_history | state=2 | — | — | 0 | 1 | 0 | 0 | 0 | 0 |
| GPS | 2026-12-12T02:00:00.000Z | 2026-12-13T04:00:00.000Z | futures | Gate | GPS_USDT | large_limit_order_history | state=3 | — | — | 0 | 1 | 0 | 0 | 0 | 0 |
| GPS | 2026-12-12T02:00:00.000Z | 2026-12-13T04:00:00.000Z | futures | Kraken | PF_GPSUSD | price_ohlc | — | 2026-12-12T04:22:00Z | 2026-12-13T03:59:00Z | 1270 | 0 | 0 | 0 | 0 | 0 |
| GPS | 2026-12-12T02:00:00.000Z | 2026-12-13T04:00:00.000Z | futures | Kraken | PF_GPSUSD | open_interest_ohlc_usd | — | 2026-12-12T02:00:00Z | 2026-12-13T03:59:00Z | 1560 | 0 | 0 | 0 | 0 | 0 |
| GPS | 2026-12-12T02:00:00.000Z | 2026-12-13T04:00:00.000Z | futures | Kraken | PF_GPSUSD | liquidation_usd | — | 2026-12-12T02:00:00Z | 2026-12-13T03:59:00Z | 1560 | 0 | 0 | 0 | 0 | 0 |
| GPS | 2026-12-12T02:00:00.000Z | 2026-12-13T04:00:00.000Z | futures | Kraken | PF_GPSUSD | taker_buy_sell_usd | — | 2026-12-12T02:00:00Z | 2026-12-13T03:59:00Z | 1560 | 0 | 0 | 0 | 0 | 0 |
| GPS | 2026-12-12T02:00:00.000Z | 2026-12-13T04:00:00.000Z | futures | Kraken | PF_GPSUSD | orderbook_ask_bids | range=1 | — | — | 0 | 2 | 0 | 0 | 0 | 0 |
| GPS | 2026-12-12T02:00:00.000Z | 2026-12-13T04:00:00.000Z | futures | Kraken | PF_GPSUSD | orderbook_ask_bids | range=2 | — | — | 0 | 2 | 0 | 0 | 0 | 0 |
| GPS | 2026-12-12T02:00:00.000Z | 2026-12-13T04:00:00.000Z | futures | Kraken | PF_GPSUSD | orderbook_ask_bids | range=5 | — | — | 0 | 2 | 0 | 0 | 0 | 0 |
| GPS | 2026-12-12T02:00:00.000Z | 2026-12-13T04:00:00.000Z | futures | Kraken | PF_GPSUSD | orderbook_ask_bids | range=10 | — | — | 0 | 2 | 0 | 0 | 0 | 0 |
| GPS | 2026-12-12T02:00:00.000Z | 2026-12-13T04:00:00.000Z | futures | Kraken | PF_GPSUSD | large_limit_order_history | state=2 | — | — | 0 | 1 | 0 | 0 | 0 | 0 |
| GPS | 2026-12-12T02:00:00.000Z | 2026-12-13T04:00:00.000Z | futures | Kraken | PF_GPSUSD | large_limit_order_history | state=3 | — | — | 0 | 1 | 0 | 0 | 0 | 0 |
| GPS | 2026-12-12T02:00:00.000Z | 2026-12-13T04:00:00.000Z | futures | KuCoin | GPSUSDTM | price_ohlc | — | 2026-12-12T02:00:00Z | 2026-12-13T03:59:00Z | 1560 | 0 | 0 | 0 | 0 | 0 |
| GPS | 2026-12-12T02:00:00.000Z | 2026-12-13T04:00:00.000Z | futures | KuCoin | GPSUSDTM | open_interest_ohlc_usd | — | 2026-12-12T02:00:00Z | 2026-12-13T03:59:00Z | 1560 | 0 | 0 | 0 | 0 | 0 |
| GPS | 2026-12-12T02:00:00.000Z | 2026-12-13T04:00:00.000Z | futures | KuCoin | GPSUSDTM | liquidation_usd | — | 2026-12-12T02:00:00Z | 2026-12-13T03:59:00Z | 1560 | 0 | 0 | 0 | 0 | 0 |
| GPS | 2026-12-12T02:00:00.000Z | 2026-12-13T04:00:00.000Z | futures | KuCoin | GPSUSDTM | taker_buy_sell_usd | — | 2026-12-12T02:00:00Z | 2026-12-13T03:59:00Z | 1560 | 0 | 0 | 0 | 0 | 0 |
| GPS | 2026-12-12T02:00:00.000Z | 2026-12-13T04:00:00.000Z | futures | KuCoin | GPSUSDTM | orderbook_ask_bids | range=1 | 2026-12-12T02:00:00Z | 2026-12-13T03:59:00Z | 1560 | 0 | 0 | 0 | 0 | 0 |
| GPS | 2026-12-12T02:00:00.000Z | 2026-12-13T04:00:00.000Z | futures | KuCoin | GPSUSDTM | orderbook_ask_bids | range=2 | 2026-12-12T02:00:00Z | 2026-12-13T03:59:00Z | 1560 | 0 | 0 | 0 | 0 | 0 |
| GPS | 2026-12-12T02:00:00.000Z | 2026-12-13T04:00:00.000Z | futures | KuCoin | GPSUSDTM | orderbook_ask_bids | range=5 | 2026-12-12T02:00:00Z | 2026-12-13T03:59:00Z | 1560 | 0 | 0 | 0 | 0 | 0 |
| GPS | 2026-12-12T02:00:00.000Z | 2026-12-13T04:00:00.000Z | futures | KuCoin | GPSUSDTM | orderbook_ask_bids | range=10 | 2026-12-12T02:00:00Z | 2026-12-13T03:59:00Z | 1560 | 0 | 0 | 0 | 0 | 0 |
| GPS | 2026-12-12T02:00:00.000Z | 2026-12-13T04:00:00.000Z | futures | KuCoin | GPSUSDTM | large_limit_order_history | state=2 | — | — | 0 | 1 | 0 | 0 | 0 | 0 |
| GPS | 2026-12-12T02:00:00.000Z | 2026-12-13T04:00:00.000Z | futures | KuCoin | GPSUSDTM | large_limit_order_history | state=3 | — | — | 0 | 1 | 0 | 0 | 0 | 0 |
| GPS | 2026-12-12T02:00:00.000Z | 2026-12-13T04:00:00.000Z | futures | LBank | GPSUSDT | price_ohlc | — | 2026-12-12T02:00:00Z | 2026-12-13T03:59:00Z | 1560 | 0 | 0 | 0 | 0 | 0 |
| GPS | 2026-12-12T02:00:00.000Z | 2026-12-13T04:00:00.000Z | futures | LBank | GPSUSDT | open_interest_ohlc_usd | — | 2026-12-12T02:00:00Z | 2026-12-13T03:59:00Z | 1560 | 0 | 0 | 0 | 0 | 0 |
| GPS | 2026-12-12T02:00:00.000Z | 2026-12-13T04:00:00.000Z | futures | LBank | GPSUSDT | liquidation_usd | — | 2026-12-12T02:00:00Z | 2026-12-13T03:59:00Z | 1560 | 0 | 0 | 0 | 0 | 0 |
| GPS | 2026-12-12T02:00:00.000Z | 2026-12-13T04:00:00.000Z | futures | LBank | GPSUSDT | taker_buy_sell_usd | — | 2026-12-12T02:00:00Z | 2026-12-13T03:59:00Z | 1560 | 0 | 0 | 0 | 0 | 0 |
| GPS | 2026-12-12T02:00:00.000Z | 2026-12-13T04:00:00.000Z | futures | LBank | GPSUSDT | orderbook_ask_bids | range=1 | 2026-12-12T02:00:00Z | 2026-12-13T03:59:00Z | 1560 | 0 | 0 | 0 | 0 | 0 |
| GPS | 2026-12-12T02:00:00.000Z | 2026-12-13T04:00:00.000Z | futures | LBank | GPSUSDT | orderbook_ask_bids | range=2 | 2026-12-12T02:00:00Z | 2026-12-13T03:59:00Z | 1560 | 0 | 0 | 0 | 0 | 0 |
| GPS | 2026-12-12T02:00:00.000Z | 2026-12-13T04:00:00.000Z | futures | LBank | GPSUSDT | orderbook_ask_bids | range=5 | 2026-12-12T02:00:00Z | 2026-12-13T03:59:00Z | 1560 | 0 | 0 | 0 | 0 | 0 |
| GPS | 2026-12-12T02:00:00.000Z | 2026-12-13T04:00:00.000Z | futures | LBank | GPSUSDT | orderbook_ask_bids | range=10 | 2026-12-12T02:00:00Z | 2026-12-13T03:59:00Z | 1560 | 0 | 0 | 0 | 0 | 0 |
| GPS | 2026-12-12T02:00:00.000Z | 2026-12-13T04:00:00.000Z | futures | LBank | GPSUSDT | large_limit_order_history | state=2 | — | — | 0 | 1 | 0 | 0 | 0 | 0 |
| GPS | 2026-12-12T02:00:00.000Z | 2026-12-13T04:00:00.000Z | futures | LBank | GPSUSDT | large_limit_order_history | state=3 | — | — | 0 | 1 | 0 | 0 | 0 | 0 |
| GPS | 2026-12-12T02:00:00.000Z | 2026-12-13T04:00:00.000Z | futures | MEXC | GPS_USDT | price_ohlc | — | 2026-12-12T02:00:00Z | 2026-12-13T03:59:00Z | 1560 | 0 | 0 | 0 | 0 | 0 |
| GPS | 2026-12-12T02:00:00.000Z | 2026-12-13T04:00:00.000Z | futures | MEXC | GPS_USDT | open_interest_ohlc_usd | — | 2026-12-12T02:00:00Z | 2026-12-13T03:59:00Z | 1560 | 0 | 0 | 0 | 0 | 0 |
| GPS | 2026-12-12T02:00:00.000Z | 2026-12-13T04:00:00.000Z | futures | MEXC | GPS_USDT | liquidation_usd | — | 2026-12-12T02:00:00Z | 2026-12-13T03:59:00Z | 1560 | 0 | 0 | 0 | 0 | 0 |
| GPS | 2026-12-12T02:00:00.000Z | 2026-12-13T04:00:00.000Z | futures | MEXC | GPS_USDT | taker_buy_sell_usd | — | 2026-12-12T02:00:00Z | 2026-12-13T03:59:00Z | 1560 | 0 | 0 | 0 | 0 | 0 |
| GPS | 2026-12-12T02:00:00.000Z | 2026-12-13T04:00:00.000Z | futures | MEXC | GPS_USDT | orderbook_ask_bids | range=1 | 2026-12-12T02:00:00Z | 2026-12-13T03:59:00Z | 1560 | 0 | 0 | 0 | 0 | 0 |
| GPS | 2026-12-12T02:00:00.000Z | 2026-12-13T04:00:00.000Z | futures | MEXC | GPS_USDT | orderbook_ask_bids | range=2 | 2026-12-12T02:00:00Z | 2026-12-13T03:59:00Z | 1560 | 0 | 0 | 0 | 0 | 0 |
| GPS | 2026-12-12T02:00:00.000Z | 2026-12-13T04:00:00.000Z | futures | MEXC | GPS_USDT | orderbook_ask_bids | range=5 | 2026-12-12T02:00:00Z | 2026-12-13T03:59:00Z | 1560 | 0 | 0 | 0 | 0 | 0 |
| GPS | 2026-12-12T02:00:00.000Z | 2026-12-13T04:00:00.000Z | futures | MEXC | GPS_USDT | orderbook_ask_bids | range=10 | 2026-12-12T02:00:00Z | 2026-12-13T03:59:00Z | 1560 | 0 | 0 | 0 | 0 | 0 |
| GPS | 2026-12-12T02:00:00.000Z | 2026-12-13T04:00:00.000Z | futures | MEXC | GPS_USDT | large_limit_order_history | state=2 | — | — | 0 | 1 | 0 | 0 | 0 | 0 |
| GPS | 2026-12-12T02:00:00.000Z | 2026-12-13T04:00:00.000Z | futures | MEXC | GPS_USDT | large_limit_order_history | state=3 | 2026-12-12T05:04:51Z | 2026-12-12T05:04:51Z | 2 | 0 | 0 | 0 | 0 | 0 |
| GPS | 2026-12-12T02:00:00.000Z | 2026-12-13T04:00:00.000Z | futures | OKX | GPS-USDT-SWAP | price_ohlc | — | 2026-12-12T02:00:00Z | 2026-12-13T03:59:00Z | 1560 | 0 | 0 | 0 | 0 | 0 |
| GPS | 2026-12-12T02:00:00.000Z | 2026-12-13T04:00:00.000Z | futures | OKX | GPS-USDT-SWAP | open_interest_ohlc_usd | — | 2026-12-12T02:00:00Z | 2026-12-13T03:59:00Z | 1560 | 0 | 0 | 0 | 0 | 0 |
| GPS | 2026-12-12T02:00:00.000Z | 2026-12-13T04:00:00.000Z | futures | OKX | GPS-USDT-SWAP | liquidation_usd | — | 2026-12-12T02:00:00Z | 2026-12-13T03:59:00Z | 1560 | 0 | 0 | 0 | 0 | 0 |
| GPS | 2026-12-12T02:00:00.000Z | 2026-12-13T04:00:00.000Z | futures | OKX | GPS-USDT-SWAP | taker_buy_sell_usd | — | 2026-12-12T02:00:00Z | 2026-12-13T03:59:00Z | 1560 | 0 | 0 | 0 | 0 | 0 |
| GPS | 2026-12-12T02:00:00.000Z | 2026-12-13T04:00:00.000Z | futures | OKX | GPS-USDT-SWAP | orderbook_ask_bids | range=1 | 2026-12-12T02:00:00Z | 2026-12-13T03:59:00Z | 1560 | 0 | 0 | 0 | 0 | 0 |
| GPS | 2026-12-12T02:00:00.000Z | 2026-12-13T04:00:00.000Z | futures | OKX | GPS-USDT-SWAP | orderbook_ask_bids | range=2 | 2026-12-12T02:00:00Z | 2026-12-13T03:59:00Z | 1560 | 0 | 0 | 0 | 0 | 0 |
| GPS | 2026-12-12T02:00:00.000Z | 2026-12-13T04:00:00.000Z | futures | OKX | GPS-USDT-SWAP | orderbook_ask_bids | range=5 | 2026-12-12T02:00:00Z | 2026-12-13T03:59:00Z | 1560 | 0 | 0 | 0 | 0 | 0 |
| GPS | 2026-12-12T02:00:00.000Z | 2026-12-13T04:00:00.000Z | futures | OKX | GPS-USDT-SWAP | orderbook_ask_bids | range=10 | 2026-12-12T02:00:00Z | 2026-12-13T03:59:00Z | 1560 | 0 | 0 | 0 | 0 | 0 |
| GPS | 2026-12-12T02:00:00.000Z | 2026-12-13T04:00:00.000Z | futures | OKX | GPS-USDT-SWAP | large_limit_order_history | state=2 | — | — | 0 | 1 | 0 | 0 | 0 | 0 |
| GPS | 2026-12-12T02:00:00.000Z | 2026-12-13T04:00:00.000Z | futures | OKX | GPS-USDT-SWAP | large_limit_order_history | state=3 | — | — | 0 | 1 | 0 | 0 | 0 | 0 |
| GPS | 2026-12-12T02:00:00.000Z | 2026-12-13T04:00:00.000Z | futures | WhiteBIT | GPS_PERP | price_ohlc | — | 2026-12-12T02:00:00Z | 2026-12-13T03:59:00Z | 1560 | 0 | 0 | 0 | 0 | 0 |
| GPS | 2026-12-12T02:00:00.000Z | 2026-12-13T04:00:00.000Z | futures | WhiteBIT | GPS_PERP | open_interest_ohlc_usd | — | 2026-12-12T02:00:00Z | 2026-12-13T03:59:00Z | 1560 | 0 | 0 | 0 | 0 | 0 |
| GPS | 2026-12-12T02:00:00.000Z | 2026-12-13T04:00:00.000Z | futures | WhiteBIT | GPS_PERP | liquidation_usd | — | 2026-12-12T02:00:00Z | 2026-12-13T03:59:00Z | 1560 | 0 | 0 | 0 | 0 | 0 |
| GPS | 2026-12-12T02:00:00.000Z | 2026-12-13T04:00:00.000Z | futures | WhiteBIT | GPS_PERP | taker_buy_sell_usd | — | 2026-12-12T02:00:00Z | 2026-12-13T03:59:00Z | 1560 | 0 | 0 | 0 | 0 | 0 |
| GPS | 2026-12-12T02:00:00.000Z | 2026-12-13T04:00:00.000Z | futures | WhiteBIT | GPS_PERP | orderbook_ask_bids | range=1 | 2026-12-12T02:00:00Z | 2026-12-13T03:59:00Z | 1560 | 0 | 0 | 0 | 0 | 0 |
| GPS | 2026-12-12T02:00:00.000Z | 2026-12-13T04:00:00.000Z | futures | WhiteBIT | GPS_PERP | orderbook_ask_bids | range=2 | 2026-12-12T02:00:00Z | 2026-12-13T03:59:00Z | 1560 | 0 | 0 | 0 | 0 | 0 |
| GPS | 2026-12-12T02:00:00.000Z | 2026-12-13T04:00:00.000Z | futures | WhiteBIT | GPS_PERP | orderbook_ask_bids | range=5 | 2026-12-12T02:00:00Z | 2026-12-13T03:59:00Z | 1560 | 0 | 0 | 0 | 0 | 0 |
| GPS | 2026-12-12T02:00:00.000Z | 2026-12-13T04:00:00.000Z | futures | WhiteBIT | GPS_PERP | orderbook_ask_bids | range=10 | 2026-12-12T02:00:00Z | 2026-12-13T03:59:00Z | 1560 | 0 | 0 | 0 | 0 | 0 |
| GPS | 2026-12-12T02:00:00.000Z | 2026-12-13T04:00:00.000Z | futures | WhiteBIT | GPS_PERP | large_limit_order_history | state=2 | — | — | 0 | 1 | 0 | 0 | 0 | 0 |
| GPS | 2026-12-12T02:00:00.000Z | 2026-12-13T04:00:00.000Z | futures | WhiteBIT | GPS_PERP | large_limit_order_history | state=3 | — | — | 0 | 1 | 0 | 0 | 0 | 0 |
| GPS | 2026-12-12T02:00:00.000Z | 2026-12-13T04:00:00.000Z | spot | Binance | GPSUSDT | price_ohlc | — | 2026-12-12T02:01:00Z | 2026-12-13T03:59:00Z | 1559 | 0 | 0 | 0 | 0 | 0 |
| GPS | 2026-12-12T02:00:00.000Z | 2026-12-13T04:00:00.000Z | spot | Binance | GPSUSDT | taker_buy_sell_usd | — | 2026-12-12T02:01:00Z | 2026-12-13T03:59:00Z | 430 | 0 | 0 | 0 | 0 | 0 |
| GPS | 2026-12-12T02:00:00.000Z | 2026-12-13T04:00:00.000Z | spot | Binance | GPSUSDT | orderbook_ask_bids | range=1 | 2026-12-12T02:00:00Z | 2026-12-13T03:59:00Z | 1560 | 0 | 0 | 0 | 0 | 0 |
| GPS | 2026-12-12T02:00:00.000Z | 2026-12-13T04:00:00.000Z | spot | Binance | GPSUSDT | orderbook_ask_bids | range=2 | 2026-12-12T02:00:00Z | 2026-12-13T03:59:00Z | 1560 | 0 | 0 | 0 | 0 | 0 |
| GPS | 2026-12-12T02:00:00.000Z | 2026-12-13T04:00:00.000Z | spot | Binance | GPSUSDT | orderbook_ask_bids | range=5 | 2026-12-12T02:00:00Z | 2026-12-13T03:59:00Z | 1560 | 0 | 0 | 0 | 0 | 0 |
| GPS | 2026-12-12T02:00:00.000Z | 2026-12-13T04:00:00.000Z | spot | Binance | GPSUSDT | orderbook_ask_bids | range=10 | 2026-12-12T02:00:00Z | 2026-12-13T03:59:00Z | 1560 | 0 | 0 | 0 | 0 | 0 |
| GPS | 2026-12-12T02:00:00.000Z | 2026-12-13T04:00:00.000Z | spot | Binance | GPSUSDT | large_limit_order_history | state=2 | — | — | 0 | 1 | 0 | 0 | 0 | 0 |
| GPS | 2026-12-12T02:00:00.000Z | 2026-12-13T04:00:00.000Z | spot | Binance | GPSUSDT | large_limit_order_history | state=3 | 2026-12-12T22:46:07Z | 2026-12-12T22:46:07Z | 1 | 0 | 0 | 0 | 0 | 0 |
| GPS | 2026-12-12T02:00:00.000Z | 2026-12-13T04:00:00.000Z | spot | Bitget | GPSUSDT | price_ohlc | — | 2026-12-12T02:03:00Z | 2026-12-13T03:59:00Z | 1557 | 0 | 0 | 0 | 0 | 0 |
| GPS | 2026-12-12T02:00:00.000Z | 2026-12-13T04:00:00.000Z | spot | Bitget | GPSUSDT | taker_buy_sell_usd | — | 2026-12-12T02:03:00Z | 2026-12-13T03:54:00Z | 114 | 0 | 0 | 0 | 0 | 0 |
| GPS | 2026-12-12T02:00:00.000Z | 2026-12-13T04:00:00.000Z | spot | Bitget | GPSUSDT | orderbook_ask_bids | range=1 | 2026-12-12T02:00:00Z | 2026-12-13T03:59:00Z | 1560 | 0 | 0 | 0 | 0 | 0 |
| GPS | 2026-12-12T02:00:00.000Z | 2026-12-13T04:00:00.000Z | spot | Bitget | GPSUSDT | orderbook_ask_bids | range=2 | 2026-12-12T02:00:00Z | 2026-12-13T03:59:00Z | 1560 | 0 | 0 | 0 | 0 | 0 |
| GPS | 2026-12-12T02:00:00.000Z | 2026-12-13T04:00:00.000Z | spot | Bitget | GPSUSDT | orderbook_ask_bids | range=5 | 2026-12-12T02:00:00Z | 2026-12-13T03:59:00Z | 1560 | 0 | 0 | 0 | 0 | 0 |
| GPS | 2026-12-12T02:00:00.000Z | 2026-12-13T04:00:00.000Z | spot | Bitget | GPSUSDT | orderbook_ask_bids | range=10 | 2026-12-12T02:00:00Z | 2026-12-13T03:59:00Z | 1560 | 0 | 0 | 0 | 0 | 0 |
| GPS | 2026-12-12T02:00:00.000Z | 2026-12-13T04:00:00.000Z | spot | Bitget | GPSUSDT | large_limit_order_history | state=2 | — | — | 0 | 1 | 0 | 0 | 0 | 0 |
| GPS | 2026-12-12T02:00:00.000Z | 2026-12-13T04:00:00.000Z | spot | Bitget | GPSUSDT | large_limit_order_history | state=3 | 2026-12-12T14:24:28Z | 2026-12-12T14:24:28Z | 1 | 0 | 0 | 0 | 0 | 0 |
| GPS | 2026-12-12T02:00:00.000Z | 2026-12-13T04:00:00.000Z | spot | Bybit | GPSUSDT | price_ohlc | — | 2026-12-12T02:00:00Z | 2026-12-13T03:59:00Z | 1560 | 0 | 0 | 0 | 0 | 0 |
| GPS | 2026-12-12T02:00:00.000Z | 2026-12-13T04:00:00.000Z | spot | Bybit | GPSUSDT | taker_buy_sell_usd | — | 2026-12-12T02:01:00Z | 2026-12-13T03:59:00Z | 779 | 0 | 0 | 0 | 0 | 0 |
| GPS | 2026-12-12T02:00:00.000Z | 2026-12-13T04:00:00.000Z | spot | Bybit | GPSUSDT | orderbook_ask_bids | range=1 | 2026-12-12T02:00:00Z | 2026-12-13T03:59:00Z | 1560 | 0 | 0 | 0 | 0 | 0 |
| GPS | 2026-12-12T02:00:00.000Z | 2026-12-13T04:00:00.000Z | spot | Bybit | GPSUSDT | orderbook_ask_bids | range=2 | 2026-12-12T02:00:00Z | 2026-12-13T03:59:00Z | 1560 | 0 | 0 | 0 | 0 | 0 |
| GPS | 2026-12-12T02:00:00.000Z | 2026-12-13T04:00:00.000Z | spot | Bybit | GPSUSDT | orderbook_ask_bids | range=5 | 2026-12-12T02:00:00Z | 2026-12-13T03:59:00Z | 1560 | 0 | 0 | 0 | 0 | 0 |
| GPS | 2026-12-12T02:00:00.000Z | 2026-12-13T04:00:00.000Z | spot | Bybit | GPSUSDT | orderbook_ask_bids | range=10 | 2026-12-12T02:00:00Z | 2026-12-13T03:59:00Z | 1560 | 0 | 0 | 0 | 0 | 0 |
| GPS | 2026-12-12T02:00:00.000Z | 2026-12-13T04:00:00.000Z | spot | Bybit | GPSUSDT | large_limit_order_history | state=2 | — | — | 0 | 1 | 0 | 0 | 0 | 0 |
| GPS | 2026-12-12T02:00:00.000Z | 2026-12-13T04:00:00.000Z | spot | Bybit | GPSUSDT | large_limit_order_history | state=3 | — | — | 0 | 1 | 0 | 0 | 0 | 0 |
| GPS | 2026-12-12T02:00:00.000Z | 2026-12-13T04:00:00.000Z | spot | Gate | GPS_USDT | price_ohlc | — | 2026-12-12T02:00:00Z | 2026-12-13T03:59:00Z | 1560 | 0 | 0 | 0 | 0 | 0 |
| GPS | 2026-12-12T02:00:00.000Z | 2026-12-13T04:00:00.000Z | spot | Gate | GPS_USDT | taker_buy_sell_usd | — | 2026-12-12T02:01:00Z | 2026-12-13T03:59:00Z | 277 | 0 | 0 | 0 | 0 | 0 |
| GPS | 2026-12-12T02:00:00.000Z | 2026-12-13T04:00:00.000Z | spot | Gate | GPS_USDT | orderbook_ask_bids | range=1 | 2026-12-12T02:00:00Z | 2026-12-13T03:59:00Z | 1560 | 0 | 0 | 0 | 0 | 0 |
| GPS | 2026-12-12T02:00:00.000Z | 2026-12-13T04:00:00.000Z | spot | Gate | GPS_USDT | orderbook_ask_bids | range=2 | 2026-12-12T02:00:00Z | 2026-12-13T03:59:00Z | 1560 | 0 | 0 | 0 | 0 | 0 |
| GPS | 2026-12-12T02:00:00.000Z | 2026-12-13T04:00:00.000Z | spot | Gate | GPS_USDT | orderbook_ask_bids | range=5 | 2026-12-12T02:00:00Z | 2026-12-13T03:59:00Z | 1560 | 0 | 0 | 0 | 0 | 0 |
| GPS | 2026-12-12T02:00:00.000Z | 2026-12-13T04:00:00.000Z | spot | Gate | GPS_USDT | orderbook_ask_bids | range=10 | 2026-12-12T02:00:00Z | 2026-12-13T03:59:00Z | 1560 | 0 | 0 | 0 | 0 | 0 |
| GPS | 2026-12-12T02:00:00.000Z | 2026-12-13T04:00:00.000Z | spot | Gate | GPS_USDT | large_limit_order_history | state=2 | — | — | 0 | 1 | 0 | 0 | 0 | 0 |
| GPS | 2026-12-12T02:00:00.000Z | 2026-12-13T04:00:00.000Z | spot | Gate | GPS_USDT | large_limit_order_history | state=3 | — | — | 0 | 1 | 0 | 0 | 0 | 0 |
| SNX | 2026-12-14T17:00:00.000Z | 2026-12-15T19:00:00.000Z | futures | Aster | SNXUSDT | price_ohlc | — | 2026-12-14T21:07:00Z | 2026-12-15T18:59:00Z | 1287 | 0 | 0 | 0 | 0 | 0 |
| SNX | 2026-12-14T17:00:00.000Z | 2026-12-15T19:00:00.000Z | futures | Aster | SNXUSDT | open_interest_ohlc_usd | — | 2026-12-14T17:00:00Z | 2026-12-15T18:59:00Z | 1560 | 0 | 0 | 0 | 0 | 0 |
| SNX | 2026-12-14T17:00:00.000Z | 2026-12-15T19:00:00.000Z | futures | Aster | SNXUSDT | liquidation_usd | — | 2026-12-14T17:00:00Z | 2026-12-15T18:59:00Z | 1560 | 0 | 0 | 0 | 0 | 0 |
| SNX | 2026-12-14T17:00:00.000Z | 2026-12-15T19:00:00.000Z | futures | Aster | SNXUSDT | taker_buy_sell_usd | — | 2026-12-14T17:00:00Z | 2026-12-15T18:59:00Z | 1560 | 0 | 0 | 0 | 0 | 0 |
| SNX | 2026-12-14T17:00:00.000Z | 2026-12-15T19:00:00.000Z | futures | Aster | SNXUSDT | orderbook_ask_bids | range=1 | 2026-12-14T17:04:00Z | 2026-12-15T18:59:00Z | 1553 | 0 | 0 | 0 | 0 | 0 |
| SNX | 2026-12-14T17:00:00.000Z | 2026-12-15T19:00:00.000Z | futures | Aster | SNXUSDT | orderbook_ask_bids | range=2 | 2026-12-14T17:04:00Z | 2026-12-15T18:59:00Z | 1553 | 0 | 0 | 0 | 0 | 0 |
| SNX | 2026-12-14T17:00:00.000Z | 2026-12-15T19:00:00.000Z | futures | Aster | SNXUSDT | orderbook_ask_bids | range=5 | 2026-12-14T17:04:00Z | 2026-12-15T18:59:00Z | 1553 | 0 | 0 | 0 | 0 | 0 |
| SNX | 2026-12-14T17:00:00.000Z | 2026-12-15T19:00:00.000Z | futures | Aster | SNXUSDT | orderbook_ask_bids | range=10 | 2026-12-14T17:04:00Z | 2026-12-15T18:59:00Z | 1553 | 0 | 0 | 0 | 0 | 0 |
| SNX | 2026-12-14T17:00:00.000Z | 2026-12-15T19:00:00.000Z | futures | Aster | SNXUSDT | large_limit_order_history | state=2 | — | — | 0 | 1 | 0 | 0 | 0 | 0 |
| SNX | 2026-12-14T17:00:00.000Z | 2026-12-15T19:00:00.000Z | futures | Aster | SNXUSDT | large_limit_order_history | state=3 | — | — | 0 | 1 | 0 | 0 | 0 | 0 |
| SNX | 2026-12-14T17:00:00.000Z | 2026-12-15T19:00:00.000Z | futures | Binance | SNXUSDT | price_ohlc | — | 2026-12-14T17:00:00Z | 2026-12-15T18:59:00Z | 1560 | 0 | 0 | 0 | 0 | 0 |
| SNX | 2026-12-14T17:00:00.000Z | 2026-12-15T19:00:00.000Z | futures | Binance | SNXUSDT | open_interest_ohlc_usd | — | 2026-12-14T17:00:00Z | 2026-12-15T18:59:00Z | 1560 | 0 | 0 | 0 | 0 | 0 |
| SNX | 2026-12-14T17:00:00.000Z | 2026-12-15T19:00:00.000Z | futures | Binance | SNXUSDT | liquidation_usd | — | 2026-12-14T17:00:00Z | 2026-12-15T18:59:00Z | 1560 | 0 | 0 | 0 | 0 | 0 |
| SNX | 2026-12-14T17:00:00.000Z | 2026-12-15T19:00:00.000Z | futures | Binance | SNXUSDT | taker_buy_sell_usd | — | 2026-12-14T17:00:00Z | 2026-12-15T18:59:00Z | 1560 | 0 | 0 | 0 | 0 | 0 |
| SNX | 2026-12-14T17:00:00.000Z | 2026-12-15T19:00:00.000Z | futures | Binance | SNXUSDT | orderbook_ask_bids | range=1 | 2026-12-14T17:00:00Z | 2026-12-15T18:59:00Z | 1560 | 0 | 0 | 0 | 0 | 0 |
| SNX | 2026-12-14T17:00:00.000Z | 2026-12-15T19:00:00.000Z | futures | Binance | SNXUSDT | orderbook_ask_bids | range=2 | 2026-12-14T17:00:00Z | 2026-12-15T18:59:00Z | 1560 | 0 | 0 | 0 | 0 | 0 |
| SNX | 2026-12-14T17:00:00.000Z | 2026-12-15T19:00:00.000Z | futures | Binance | SNXUSDT | orderbook_ask_bids | range=5 | 2026-12-14T17:00:00Z | 2026-12-15T18:59:00Z | 1560 | 0 | 0 | 0 | 0 | 0 |
| SNX | 2026-12-14T17:00:00.000Z | 2026-12-15T19:00:00.000Z | futures | Binance | SNXUSDT | orderbook_ask_bids | range=10 | 2026-12-14T17:00:00Z | 2026-12-15T18:59:00Z | 1560 | 0 | 0 | 0 | 0 | 0 |
| SNX | 2026-12-14T17:00:00.000Z | 2026-12-15T19:00:00.000Z | futures | Binance | SNXUSDT | large_limit_order_history | state=2 | — | — | 0 | 1 | 0 | 0 | 0 | 0 |
| SNX | 2026-12-14T17:00:00.000Z | 2026-12-15T19:00:00.000Z | futures | Binance | SNXUSDT | large_limit_order_history | state=3 | 2026-12-14T17:05:20Z | 2026-12-15T18:41:06Z | 930 | 0 | 0 | 0 | 0 | 0 |
| SNX | 2026-12-14T17:00:00.000Z | 2026-12-15T19:00:00.000Z | futures | BingX | SNX-USDT | price_ohlc | — | 2026-12-14T17:00:00Z | 2026-12-15T18:59:00Z | 1560 | 0 | 0 | 0 | 0 | 0 |
| SNX | 2026-12-14T17:00:00.000Z | 2026-12-15T19:00:00.000Z | futures | BingX | SNX-USDT | open_interest_ohlc_usd | — | 2026-12-14T17:00:00Z | 2026-12-15T18:59:00Z | 1560 | 0 | 0 | 0 | 0 | 0 |
| SNX | 2026-12-14T17:00:00.000Z | 2026-12-15T19:00:00.000Z | futures | BingX | SNX-USDT | liquidation_usd | — | 2026-12-14T17:00:00Z | 2026-12-15T18:59:00Z | 1560 | 0 | 0 | 0 | 0 | 0 |
| SNX | 2026-12-14T17:00:00.000Z | 2026-12-15T19:00:00.000Z | futures | BingX | SNX-USDT | taker_buy_sell_usd | — | 2026-12-14T17:00:00Z | 2026-12-15T18:59:00Z | 1560 | 0 | 0 | 0 | 0 | 0 |
| SNX | 2026-12-14T17:00:00.000Z | 2026-12-15T19:00:00.000Z | futures | BingX | SNX-USDT | orderbook_ask_bids | range=1 | 2026-12-14T17:00:00Z | 2026-12-15T18:59:00Z | 1560 | 0 | 0 | 0 | 0 | 0 |
| SNX | 2026-12-14T17:00:00.000Z | 2026-12-15T19:00:00.000Z | futures | BingX | SNX-USDT | orderbook_ask_bids | range=2 | 2026-12-14T17:00:00Z | 2026-12-15T18:59:00Z | 1560 | 0 | 0 | 0 | 0 | 0 |
| SNX | 2026-12-14T17:00:00.000Z | 2026-12-15T19:00:00.000Z | futures | BingX | SNX-USDT | orderbook_ask_bids | range=5 | 2026-12-14T17:00:00Z | 2026-12-15T18:59:00Z | 1560 | 0 | 0 | 0 | 0 | 0 |
| SNX | 2026-12-14T17:00:00.000Z | 2026-12-15T19:00:00.000Z | futures | BingX | SNX-USDT | orderbook_ask_bids | range=10 | 2026-12-14T17:00:00Z | 2026-12-15T18:59:00Z | 1560 | 0 | 0 | 0 | 0 | 0 |
| SNX | 2026-12-14T17:00:00.000Z | 2026-12-15T19:00:00.000Z | futures | BingX | SNX-USDT | large_limit_order_history | state=2 | — | — | 0 | 1 | 0 | 0 | 0 | 0 |
| SNX | 2026-12-14T17:00:00.000Z | 2026-12-15T19:00:00.000Z | futures | BingX | SNX-USDT | large_limit_order_history | state=3 | 2026-12-14T17:00:10Z | 2026-12-15T18:59:31Z | 8067 | 0 | 0 | 0 | 0 | 0 |
| SNX | 2026-12-14T17:00:00.000Z | 2026-12-15T19:00:00.000Z | futures | Bitget | SNXUSDT_UMCBL | price_ohlc | — | 2026-12-14T17:01:00Z | 2026-12-15T18:59:00Z | 1551 | 0 | 0 | 0 | 0 | 0 |
| SNX | 2026-12-14T17:00:00.000Z | 2026-12-15T19:00:00.000Z | futures | Bitget | SNXUSDT_UMCBL | open_interest_ohlc_usd | — | 2026-12-14T17:00:00Z | 2026-12-15T18:59:00Z | 1560 | 0 | 0 | 0 | 0 | 0 |
| SNX | 2026-12-14T17:00:00.000Z | 2026-12-15T19:00:00.000Z | futures | Bitget | SNXUSDT_UMCBL | liquidation_usd | — | 2026-12-14T17:00:00Z | 2026-12-15T18:59:00Z | 1560 | 0 | 0 | 0 | 0 | 0 |
| SNX | 2026-12-14T17:00:00.000Z | 2026-12-15T19:00:00.000Z | futures | Bitget | SNXUSDT_UMCBL | taker_buy_sell_usd | — | 2026-12-14T17:00:00Z | 2026-12-15T18:59:00Z | 1560 | 0 | 0 | 0 | 0 | 0 |
| SNX | 2026-12-14T17:00:00.000Z | 2026-12-15T19:00:00.000Z | futures | Bitget | SNXUSDT_UMCBL | orderbook_ask_bids | range=1 | 2026-12-14T17:00:00Z | 2026-12-15T18:59:00Z | 1560 | 0 | 0 | 0 | 0 | 0 |
| SNX | 2026-12-14T17:00:00.000Z | 2026-12-15T19:00:00.000Z | futures | Bitget | SNXUSDT_UMCBL | orderbook_ask_bids | range=2 | 2026-12-14T17:00:00Z | 2026-12-15T18:59:00Z | 1560 | 0 | 0 | 0 | 0 | 0 |
| SNX | 2026-12-14T17:00:00.000Z | 2026-12-15T19:00:00.000Z | futures | Bitget | SNXUSDT_UMCBL | orderbook_ask_bids | range=5 | 2026-12-14T17:00:00Z | 2026-12-15T18:59:00Z | 1560 | 0 | 0 | 0 | 0 | 0 |
| SNX | 2026-12-14T17:00:00.000Z | 2026-12-15T19:00:00.000Z | futures | Bitget | SNXUSDT_UMCBL | orderbook_ask_bids | range=10 | 2026-12-14T17:00:00Z | 2026-12-15T18:59:00Z | 1560 | 0 | 0 | 0 | 0 | 0 |
| SNX | 2026-12-14T17:00:00.000Z | 2026-12-15T19:00:00.000Z | futures | Bitget | SNXUSDT_UMCBL | large_limit_order_history | state=2 | — | — | 0 | 1 | 0 | 0 | 0 | 0 |
| SNX | 2026-12-14T17:00:00.000Z | 2026-12-15T19:00:00.000Z | futures | Bitget | SNXUSDT_UMCBL | large_limit_order_history | state=3 | — | — | 0 | 1 | 0 | 0 | 0 | 0 |
| SNX | 2026-12-14T17:00:00.000Z | 2026-12-15T19:00:00.000Z | futures | Bitunix | SNXUSDT | price_ohlc | — | 2026-12-14T17:00:00Z | 2026-12-15T18:59:00Z | 1560 | 0 | 0 | 0 | 0 | 0 |
| SNX | 2026-12-14T17:00:00.000Z | 2026-12-15T19:00:00.000Z | futures | Bitunix | SNXUSDT | open_interest_ohlc_usd | — | 2026-12-14T17:00:00Z | 2026-12-15T18:59:00Z | 1560 | 0 | 0 | 0 | 0 | 0 |
| SNX | 2026-12-14T17:00:00.000Z | 2026-12-15T19:00:00.000Z | futures | Bitunix | SNXUSDT | liquidation_usd | — | 2026-12-14T17:00:00Z | 2026-12-15T18:59:00Z | 1560 | 0 | 0 | 0 | 0 | 0 |
| SNX | 2026-12-14T17:00:00.000Z | 2026-12-15T19:00:00.000Z | futures | Bitunix | SNXUSDT | taker_buy_sell_usd | — | 2026-12-14T17:00:00Z | 2026-12-15T18:59:00Z | 1560 | 0 | 0 | 0 | 0 | 0 |
| SNX | 2026-12-14T17:00:00.000Z | 2026-12-15T19:00:00.000Z | futures | Bitunix | SNXUSDT | orderbook_ask_bids | range=1 | 2026-12-14T17:00:00Z | 2026-12-15T18:59:00Z | 1560 | 0 | 0 | 0 | 0 | 0 |
| SNX | 2026-12-14T17:00:00.000Z | 2026-12-15T19:00:00.000Z | futures | Bitunix | SNXUSDT | orderbook_ask_bids | range=2 | 2026-12-14T17:00:00Z | 2026-12-15T18:59:00Z | 1560 | 0 | 0 | 0 | 0 | 0 |
| SNX | 2026-12-14T17:00:00.000Z | 2026-12-15T19:00:00.000Z | futures | Bitunix | SNXUSDT | orderbook_ask_bids | range=5 | 2026-12-14T17:00:00Z | 2026-12-15T18:59:00Z | 1560 | 0 | 0 | 0 | 0 | 0 |
| SNX | 2026-12-14T17:00:00.000Z | 2026-12-15T19:00:00.000Z | futures | Bitunix | SNXUSDT | orderbook_ask_bids | range=10 | 2026-12-14T17:00:00Z | 2026-12-15T18:59:00Z | 1560 | 0 | 0 | 0 | 0 | 0 |
| SNX | 2026-12-14T17:00:00.000Z | 2026-12-15T19:00:00.000Z | futures | Bitunix | SNXUSDT | large_limit_order_history | state=2 | — | — | 0 | 1 | 0 | 0 | 0 | 0 |
| SNX | 2026-12-14T17:00:00.000Z | 2026-12-15T19:00:00.000Z | futures | Bitunix | SNXUSDT | large_limit_order_history | state=3 | 2026-12-14T17:21:44Z | 2026-12-15T14:13:54Z | 70 | 0 | 0 | 0 | 0 | 0 |
| SNX | 2026-12-14T17:00:00.000Z | 2026-12-15T19:00:00.000Z | futures | Bybit | SNXUSDT | price_ohlc | — | 2026-12-14T17:00:00Z | 2026-12-15T18:59:00Z | 1560 | 0 | 0 | 0 | 0 | 0 |
| SNX | 2026-12-14T17:00:00.000Z | 2026-12-15T19:00:00.000Z | futures | Bybit | SNXUSDT | open_interest_ohlc_usd | — | 2026-12-14T17:00:00Z | 2026-12-15T18:59:00Z | 1560 | 0 | 0 | 0 | 0 | 0 |
| SNX | 2026-12-14T17:00:00.000Z | 2026-12-15T19:00:00.000Z | futures | Bybit | SNXUSDT | liquidation_usd | — | 2026-12-14T17:00:00Z | 2026-12-15T18:59:00Z | 1560 | 0 | 0 | 0 | 0 | 0 |
| SNX | 2026-12-14T17:00:00.000Z | 2026-12-15T19:00:00.000Z | futures | Bybit | SNXUSDT | taker_buy_sell_usd | — | 2026-12-14T17:00:00Z | 2026-12-15T18:59:00Z | 1560 | 0 | 0 | 0 | 0 | 0 |
| SNX | 2026-12-14T17:00:00.000Z | 2026-12-15T19:00:00.000Z | futures | Bybit | SNXUSDT | orderbook_ask_bids | range=1 | 2026-12-14T17:00:00Z | 2026-12-15T18:59:00Z | 1560 | 0 | 0 | 0 | 0 | 0 |
| SNX | 2026-12-14T17:00:00.000Z | 2026-12-15T19:00:00.000Z | futures | Bybit | SNXUSDT | orderbook_ask_bids | range=2 | 2026-12-14T17:00:00Z | 2026-12-15T18:59:00Z | 1560 | 0 | 0 | 0 | 0 | 0 |
| SNX | 2026-12-14T17:00:00.000Z | 2026-12-15T19:00:00.000Z | futures | Bybit | SNXUSDT | orderbook_ask_bids | range=5 | 2026-12-14T17:00:00Z | 2026-12-15T18:59:00Z | 1560 | 0 | 0 | 0 | 0 | 0 |
| SNX | 2026-12-14T17:00:00.000Z | 2026-12-15T19:00:00.000Z | futures | Bybit | SNXUSDT | orderbook_ask_bids | range=10 | 2026-12-14T17:00:00Z | 2026-12-15T18:59:00Z | 1560 | 0 | 0 | 0 | 0 | 0 |
| SNX | 2026-12-14T17:00:00.000Z | 2026-12-15T19:00:00.000Z | futures | Bybit | SNXUSDT | large_limit_order_history | state=2 | — | — | 0 | 1 | 0 | 0 | 0 | 0 |
| SNX | 2026-12-14T17:00:00.000Z | 2026-12-15T19:00:00.000Z | futures | Bybit | SNXUSDT | large_limit_order_history | state=3 | — | — | 0 | 1 | 0 | 0 | 0 | 0 |
| SNX | 2026-12-14T17:00:00.000Z | 2026-12-15T19:00:00.000Z | futures | Crypto.com | SNXUSD-PERP | price_ohlc | — | 2026-12-15T00:13:00Z | 2026-12-15T09:39:00Z | 567 | 1 | 0 | 0 | 0 | 0 |
| SNX | 2026-12-14T17:00:00.000Z | 2026-12-15T19:00:00.000Z | futures | Crypto.com | SNXUSD-PERP | open_interest_ohlc_usd | — | 2026-12-14T17:00:00Z | 2026-12-15T18:59:00Z | 1560 | 0 | 0 | 0 | 0 | 0 |
| SNX | 2026-12-14T17:00:00.000Z | 2026-12-15T19:00:00.000Z | futures | Crypto.com | SNXUSD-PERP | liquidation_usd | — | 2026-12-14T17:00:00Z | 2026-12-15T18:59:00Z | 1560 | 0 | 0 | 0 | 0 | 0 |
| SNX | 2026-12-14T17:00:00.000Z | 2026-12-15T19:00:00.000Z | futures | Crypto.com | SNXUSD-PERP | taker_buy_sell_usd | — | 2026-12-14T17:00:00Z | 2026-12-15T18:59:00Z | 1560 | 0 | 0 | 0 | 0 | 0 |
| SNX | 2026-12-14T17:00:00.000Z | 2026-12-15T19:00:00.000Z | futures | Crypto.com | SNXUSD-PERP | orderbook_ask_bids | range=1 | — | — | 0 | 2 | 0 | 0 | 0 | 0 |
| SNX | 2026-12-14T17:00:00.000Z | 2026-12-15T19:00:00.000Z | futures | Crypto.com | SNXUSD-PERP | orderbook_ask_bids | range=2 | — | — | 0 | 2 | 0 | 0 | 0 | 0 |
| SNX | 2026-12-14T17:00:00.000Z | 2026-12-15T19:00:00.000Z | futures | Crypto.com | SNXUSD-PERP | orderbook_ask_bids | range=5 | — | — | 0 | 2 | 0 | 0 | 0 | 0 |
| SNX | 2026-12-14T17:00:00.000Z | 2026-12-15T19:00:00.000Z | futures | Crypto.com | SNXUSD-PERP | orderbook_ask_bids | range=10 | — | — | 0 | 2 | 0 | 0 | 0 | 0 |
| SNX | 2026-12-14T17:00:00.000Z | 2026-12-15T19:00:00.000Z | futures | Crypto.com | SNXUSD-PERP | large_limit_order_history | state=2 | — | — | 0 | 1 | 0 | 0 | 0 | 0 |
| SNX | 2026-12-14T17:00:00.000Z | 2026-12-15T19:00:00.000Z | futures | Crypto.com | SNXUSD-PERP | large_limit_order_history | state=3 | — | — | 0 | 1 | 0 | 0 | 0 | 0 |
| SNX | 2026-12-14T17:00:00.000Z | 2026-12-15T19:00:00.000Z | futures | Gate | SNX_USDT | price_ohlc | — | 2026-12-14T19:03:00Z | 2026-12-15T18:59:00Z | 1264 | 0 | 0 | 0 | 0 | 0 |
| SNX | 2026-12-14T17:00:00.000Z | 2026-12-15T19:00:00.000Z | futures | Gate | SNX_USDT | open_interest_ohlc_usd | — | 2026-12-14T17:00:00Z | 2026-12-15T18:59:00Z | 1560 | 0 | 0 | 0 | 0 | 0 |
| SNX | 2026-12-14T17:00:00.000Z | 2026-12-15T19:00:00.000Z | futures | Gate | SNX_USDT | liquidation_usd | — | 2026-12-14T17:00:00Z | 2026-12-15T18:59:00Z | 1560 | 0 | 0 | 0 | 0 | 0 |
| SNX | 2026-12-14T17:00:00.000Z | 2026-12-15T19:00:00.000Z | futures | Gate | SNX_USDT | taker_buy_sell_usd | — | 2026-12-14T17:00:00Z | 2026-12-15T18:59:00Z | 1560 | 0 | 0 | 0 | 0 | 0 |
| SNX | 2026-12-14T17:00:00.000Z | 2026-12-15T19:00:00.000Z | futures | Gate | SNX_USDT | orderbook_ask_bids | range=1 | 2026-12-14T17:04:00Z | 2026-12-15T18:59:00Z | 1556 | 0 | 0 | 0 | 0 | 0 |
| SNX | 2026-12-14T17:00:00.000Z | 2026-12-15T19:00:00.000Z | futures | Gate | SNX_USDT | orderbook_ask_bids | range=2 | 2026-12-14T17:04:00Z | 2026-12-15T18:59:00Z | 1556 | 0 | 0 | 0 | 0 | 0 |
| SNX | 2026-12-14T17:00:00.000Z | 2026-12-15T19:00:00.000Z | futures | Gate | SNX_USDT | orderbook_ask_bids | range=5 | 2026-12-14T17:04:00Z | 2026-12-15T18:59:00Z | 1556 | 0 | 0 | 0 | 0 | 0 |
| SNX | 2026-12-14T17:00:00.000Z | 2026-12-15T19:00:00.000Z | futures | Gate | SNX_USDT | orderbook_ask_bids | range=10 | 2026-12-14T17:04:00Z | 2026-12-15T18:59:00Z | 1556 | 0 | 0 | 0 | 0 | 0 |
| SNX | 2026-12-14T17:00:00.000Z | 2026-12-15T19:00:00.000Z | futures | Gate | SNX_USDT | large_limit_order_history | state=2 | — | — | 0 | 1 | 0 | 0 | 0 | 0 |
| SNX | 2026-12-14T17:00:00.000Z | 2026-12-15T19:00:00.000Z | futures | Gate | SNX_USDT | large_limit_order_history | state=3 | — | — | 0 | 1 | 0 | 0 | 0 | 0 |
| SNX | 2026-12-14T17:00:00.000Z | 2026-12-15T19:00:00.000Z | futures | Hotcoin | SNXUSDT | price_ohlc | — | 2026-12-14T17:00:00Z | 2026-12-15T18:59:00Z | 1560 | 0 | 0 | 0 | 0 | 0 |
| SNX | 2026-12-14T17:00:00.000Z | 2026-12-15T19:00:00.000Z | futures | Hotcoin | SNXUSDT | open_interest_ohlc_usd | — | 2026-12-14T17:00:00Z | 2026-12-15T18:59:00Z | 1560 | 0 | 0 | 0 | 0 | 0 |
| SNX | 2026-12-14T17:00:00.000Z | 2026-12-15T19:00:00.000Z | futures | Hotcoin | SNXUSDT | liquidation_usd | — | 2026-12-14T17:00:00Z | 2026-12-15T18:59:00Z | 1560 | 0 | 0 | 0 | 0 | 0 |
| SNX | 2026-12-14T17:00:00.000Z | 2026-12-15T19:00:00.000Z | futures | Hotcoin | SNXUSDT | taker_buy_sell_usd | — | 2026-12-14T17:00:00Z | 2026-12-15T18:59:00Z | 1560 | 0 | 0 | 0 | 0 | 0 |
| SNX | 2026-12-14T17:00:00.000Z | 2026-12-15T19:00:00.000Z | futures | Hotcoin | SNXUSDT | orderbook_ask_bids | range=1 | — | — | 0 | 2 | 0 | 0 | 0 | 0 |
| SNX | 2026-12-14T17:00:00.000Z | 2026-12-15T19:00:00.000Z | futures | Hotcoin | SNXUSDT | orderbook_ask_bids | range=2 | — | — | 0 | 2 | 0 | 0 | 0 | 0 |
| SNX | 2026-12-14T17:00:00.000Z | 2026-12-15T19:00:00.000Z | futures | Hotcoin | SNXUSDT | orderbook_ask_bids | range=5 | — | — | 0 | 2 | 0 | 0 | 0 | 0 |
| SNX | 2026-12-14T17:00:00.000Z | 2026-12-15T19:00:00.000Z | futures | Hotcoin | SNXUSDT | orderbook_ask_bids | range=10 | — | — | 0 | 2 | 0 | 0 | 0 | 0 |
| SNX | 2026-12-14T17:00:00.000Z | 2026-12-15T19:00:00.000Z | futures | Hotcoin | SNXUSDT | large_limit_order_history | state=2 | — | — | 0 | 1 | 0 | 0 | 0 | 0 |
| SNX | 2026-12-14T17:00:00.000Z | 2026-12-15T19:00:00.000Z | futures | Hotcoin | SNXUSDT | large_limit_order_history | state=3 | — | — | 0 | 1 | 0 | 0 | 0 | 0 |
| SNX | 2026-12-14T17:00:00.000Z | 2026-12-15T19:00:00.000Z | futures | Hyperliquid | SNX-USD | price_ohlc | — | 2026-12-14T17:00:00Z | 2026-12-15T18:59:00Z | 1558 | 0 | 0 | 0 | 0 | 0 |
| SNX | 2026-12-14T17:00:00.000Z | 2026-12-15T19:00:00.000Z | futures | Hyperliquid | SNX-USD | open_interest_ohlc_usd | — | 2026-12-14T17:00:00Z | 2026-12-15T18:59:00Z | 1560 | 0 | 0 | 0 | 0 | 0 |
| SNX | 2026-12-14T17:00:00.000Z | 2026-12-15T19:00:00.000Z | futures | Hyperliquid | SNX-USD | liquidation_usd | — | 2026-12-14T17:00:00Z | 2026-12-15T18:59:00Z | 1560 | 0 | 0 | 0 | 0 | 0 |
| SNX | 2026-12-14T17:00:00.000Z | 2026-12-15T19:00:00.000Z | futures | Hyperliquid | SNX-USD | taker_buy_sell_usd | — | 2026-12-14T17:00:00Z | 2026-12-15T18:59:00Z | 1560 | 0 | 0 | 0 | 0 | 0 |
| SNX | 2026-12-14T17:00:00.000Z | 2026-12-15T19:00:00.000Z | futures | Hyperliquid | SNX-USD | orderbook_ask_bids | range=1 | 2026-12-14T17:00:00Z | 2026-12-15T18:59:00Z | 1560 | 0 | 0 | 0 | 0 | 0 |
| SNX | 2026-12-14T17:00:00.000Z | 2026-12-15T19:00:00.000Z | futures | Hyperliquid | SNX-USD | orderbook_ask_bids | range=2 | 2026-12-14T17:00:00Z | 2026-12-15T18:59:00Z | 1560 | 0 | 0 | 0 | 0 | 0 |
| SNX | 2026-12-14T17:00:00.000Z | 2026-12-15T19:00:00.000Z | futures | Hyperliquid | SNX-USD | orderbook_ask_bids | range=5 | 2026-12-14T17:00:00Z | 2026-12-15T18:59:00Z | 1560 | 0 | 0 | 0 | 0 | 0 |
| SNX | 2026-12-14T17:00:00.000Z | 2026-12-15T19:00:00.000Z | futures | Hyperliquid | SNX-USD | orderbook_ask_bids | range=10 | 2026-12-14T17:00:00Z | 2026-12-15T18:59:00Z | 1560 | 0 | 0 | 0 | 0 | 0 |
| SNX | 2026-12-14T17:00:00.000Z | 2026-12-15T19:00:00.000Z | futures | Hyperliquid | SNX-USD | large_limit_order_history | state=2 | — | — | 0 | 1 | 0 | 0 | 0 | 0 |
| SNX | 2026-12-14T17:00:00.000Z | 2026-12-15T19:00:00.000Z | futures | Hyperliquid | SNX-USD | large_limit_order_history | state=3 | — | — | 0 | 1 | 0 | 0 | 0 | 0 |
| SNX | 2026-12-14T17:00:00.000Z | 2026-12-15T19:00:00.000Z | futures | Kraken | PF_SNXUSD | price_ohlc | — | 2026-12-14T22:33:00Z | 2026-12-15T18:59:00Z | 1054 | 0 | 0 | 0 | 0 | 0 |
| SNX | 2026-12-14T17:00:00.000Z | 2026-12-15T19:00:00.000Z | futures | Kraken | PF_SNXUSD | open_interest_ohlc_usd | — | 2026-12-14T17:00:00Z | 2026-12-15T18:59:00Z | 1560 | 0 | 0 | 0 | 0 | 0 |
| SNX | 2026-12-14T17:00:00.000Z | 2026-12-15T19:00:00.000Z | futures | Kraken | PF_SNXUSD | liquidation_usd | — | 2026-12-14T17:00:00Z | 2026-12-15T18:59:00Z | 1560 | 0 | 0 | 0 | 0 | 0 |
| SNX | 2026-12-14T17:00:00.000Z | 2026-12-15T19:00:00.000Z | futures | Kraken | PF_SNXUSD | taker_buy_sell_usd | — | 2026-12-14T17:00:00Z | 2026-12-15T18:59:00Z | 1560 | 0 | 0 | 0 | 0 | 0 |
| SNX | 2026-12-14T17:00:00.000Z | 2026-12-15T19:00:00.000Z | futures | Kraken | PF_SNXUSD | orderbook_ask_bids | range=1 | — | — | 0 | 2 | 0 | 0 | 0 | 0 |
| SNX | 2026-12-14T17:00:00.000Z | 2026-12-15T19:00:00.000Z | futures | Kraken | PF_SNXUSD | orderbook_ask_bids | range=2 | — | — | 0 | 2 | 0 | 0 | 0 | 0 |
| SNX | 2026-12-14T17:00:00.000Z | 2026-12-15T19:00:00.000Z | futures | Kraken | PF_SNXUSD | orderbook_ask_bids | range=5 | — | — | 0 | 2 | 0 | 0 | 0 | 0 |
| SNX | 2026-12-14T17:00:00.000Z | 2026-12-15T19:00:00.000Z | futures | Kraken | PF_SNXUSD | orderbook_ask_bids | range=10 | — | — | 0 | 2 | 0 | 0 | 0 | 0 |
| SNX | 2026-12-14T17:00:00.000Z | 2026-12-15T19:00:00.000Z | futures | Kraken | PF_SNXUSD | large_limit_order_history | state=2 | — | — | 0 | 1 | 0 | 0 | 0 | 0 |
| SNX | 2026-12-14T17:00:00.000Z | 2026-12-15T19:00:00.000Z | futures | Kraken | PF_SNXUSD | large_limit_order_history | state=3 | — | — | 0 | 1 | 0 | 0 | 0 | 0 |
| SNX | 2026-12-14T17:00:00.000Z | 2026-12-15T19:00:00.000Z | futures | KuCoin | SNXUSDTM | price_ohlc | — | 2026-12-14T17:00:00Z | 2026-12-15T18:59:00Z | 1560 | 0 | 0 | 0 | 0 | 0 |
| SNX | 2026-12-14T17:00:00.000Z | 2026-12-15T19:00:00.000Z | futures | KuCoin | SNXUSDTM | open_interest_ohlc_usd | — | 2026-12-14T17:00:00Z | 2026-12-15T18:59:00Z | 1560 | 0 | 0 | 0 | 0 | 0 |
| SNX | 2026-12-14T17:00:00.000Z | 2026-12-15T19:00:00.000Z | futures | KuCoin | SNXUSDTM | liquidation_usd | — | 2026-12-14T17:00:00Z | 2026-12-15T18:59:00Z | 1560 | 0 | 0 | 0 | 0 | 0 |
| SNX | 2026-12-14T17:00:00.000Z | 2026-12-15T19:00:00.000Z | futures | KuCoin | SNXUSDTM | taker_buy_sell_usd | — | 2026-12-14T17:00:00Z | 2026-12-15T18:59:00Z | 1560 | 0 | 0 | 0 | 0 | 0 |
| SNX | 2026-12-14T17:00:00.000Z | 2026-12-15T19:00:00.000Z | futures | KuCoin | SNXUSDTM | orderbook_ask_bids | range=1 | 2026-12-14T17:00:00Z | 2026-12-15T18:59:00Z | 1560 | 0 | 0 | 0 | 0 | 0 |
| SNX | 2026-12-14T17:00:00.000Z | 2026-12-15T19:00:00.000Z | futures | KuCoin | SNXUSDTM | orderbook_ask_bids | range=2 | 2026-12-14T17:00:00Z | 2026-12-15T18:59:00Z | 1560 | 0 | 0 | 0 | 0 | 0 |
| SNX | 2026-12-14T17:00:00.000Z | 2026-12-15T19:00:00.000Z | futures | KuCoin | SNXUSDTM | orderbook_ask_bids | range=5 | 2026-12-14T17:00:00Z | 2026-12-15T18:59:00Z | 1560 | 0 | 0 | 0 | 0 | 0 |
| SNX | 2026-12-14T17:00:00.000Z | 2026-12-15T19:00:00.000Z | futures | KuCoin | SNXUSDTM | orderbook_ask_bids | range=10 | 2026-12-14T17:00:00Z | 2026-12-15T18:59:00Z | 1560 | 0 | 0 | 0 | 0 | 0 |
| SNX | 2026-12-14T17:00:00.000Z | 2026-12-15T19:00:00.000Z | futures | KuCoin | SNXUSDTM | large_limit_order_history | state=2 | — | — | 0 | 1 | 0 | 0 | 0 | 0 |
| SNX | 2026-12-14T17:00:00.000Z | 2026-12-15T19:00:00.000Z | futures | KuCoin | SNXUSDTM | large_limit_order_history | state=3 | — | — | 0 | 1 | 0 | 0 | 0 | 0 |
| SNX | 2026-12-14T17:00:00.000Z | 2026-12-15T19:00:00.000Z | futures | LBank | SNXUSDT | price_ohlc | — | 2026-12-14T17:00:00Z | 2026-12-15T18:59:00Z | 1560 | 0 | 0 | 0 | 0 | 0 |
| SNX | 2026-12-14T17:00:00.000Z | 2026-12-15T19:00:00.000Z | futures | LBank | SNXUSDT | open_interest_ohlc_usd | — | 2026-12-14T17:00:00Z | 2026-12-15T18:59:00Z | 1560 | 0 | 0 | 0 | 0 | 0 |
| SNX | 2026-12-14T17:00:00.000Z | 2026-12-15T19:00:00.000Z | futures | LBank | SNXUSDT | liquidation_usd | — | 2026-12-14T17:00:00Z | 2026-12-15T18:59:00Z | 1560 | 0 | 0 | 0 | 0 | 0 |
| SNX | 2026-12-14T17:00:00.000Z | 2026-12-15T19:00:00.000Z | futures | LBank | SNXUSDT | taker_buy_sell_usd | — | 2026-12-14T17:00:00Z | 2026-12-15T18:59:00Z | 1560 | 0 | 0 | 0 | 0 | 0 |
| SNX | 2026-12-14T17:00:00.000Z | 2026-12-15T19:00:00.000Z | futures | LBank | SNXUSDT | orderbook_ask_bids | range=1 | 2026-12-14T17:00:00Z | 2026-12-15T18:59:00Z | 1560 | 0 | 0 | 0 | 0 | 0 |
| SNX | 2026-12-14T17:00:00.000Z | 2026-12-15T19:00:00.000Z | futures | LBank | SNXUSDT | orderbook_ask_bids | range=2 | 2026-12-14T17:00:00Z | 2026-12-15T18:59:00Z | 1560 | 0 | 0 | 0 | 0 | 0 |
| SNX | 2026-12-14T17:00:00.000Z | 2026-12-15T19:00:00.000Z | futures | LBank | SNXUSDT | orderbook_ask_bids | range=5 | 2026-12-14T17:00:00Z | 2026-12-15T18:59:00Z | 1560 | 0 | 0 | 0 | 0 | 0 |
| SNX | 2026-12-14T17:00:00.000Z | 2026-12-15T19:00:00.000Z | futures | LBank | SNXUSDT | orderbook_ask_bids | range=10 | 2026-12-14T17:00:00Z | 2026-12-15T18:59:00Z | 1560 | 0 | 0 | 0 | 0 | 0 |
| SNX | 2026-12-14T17:00:00.000Z | 2026-12-15T19:00:00.000Z | futures | LBank | SNXUSDT | large_limit_order_history | state=2 | — | — | 0 | 1 | 0 | 0 | 0 | 0 |
| SNX | 2026-12-14T17:00:00.000Z | 2026-12-15T19:00:00.000Z | futures | LBank | SNXUSDT | large_limit_order_history | state=3 | 2026-12-14T17:00:19Z | 2026-12-15T18:59:04Z | 2004 | 0 | 0 | 0 | 0 | 0 |
| SNX | 2026-12-14T17:00:00.000Z | 2026-12-15T19:00:00.000Z | futures | MEXC | SNX_USDT | price_ohlc | — | 2026-12-14T17:00:00Z | 2026-12-15T18:59:00Z | 1560 | 0 | 0 | 0 | 0 | 0 |
| SNX | 2026-12-14T17:00:00.000Z | 2026-12-15T19:00:00.000Z | futures | MEXC | SNX_USDT | open_interest_ohlc_usd | — | 2026-12-14T17:00:00Z | 2026-12-15T18:59:00Z | 1560 | 0 | 0 | 0 | 0 | 0 |
| SNX | 2026-12-14T17:00:00.000Z | 2026-12-15T19:00:00.000Z | futures | MEXC | SNX_USDT | liquidation_usd | — | 2026-12-14T17:00:00Z | 2026-12-15T18:59:00Z | 1560 | 0 | 0 | 0 | 0 | 0 |
| SNX | 2026-12-14T17:00:00.000Z | 2026-12-15T19:00:00.000Z | futures | MEXC | SNX_USDT | taker_buy_sell_usd | — | 2026-12-14T17:00:00Z | 2026-12-15T18:59:00Z | 1560 | 0 | 0 | 0 | 0 | 0 |
| SNX | 2026-12-14T17:00:00.000Z | 2026-12-15T19:00:00.000Z | futures | MEXC | SNX_USDT | orderbook_ask_bids | range=1 | 2026-12-14T17:00:00Z | 2026-12-15T18:59:00Z | 1560 | 0 | 0 | 0 | 0 | 0 |
| SNX | 2026-12-14T17:00:00.000Z | 2026-12-15T19:00:00.000Z | futures | MEXC | SNX_USDT | orderbook_ask_bids | range=2 | 2026-12-14T17:00:00Z | 2026-12-15T18:59:00Z | 1560 | 0 | 0 | 0 | 0 | 0 |
| SNX | 2026-12-14T17:00:00.000Z | 2026-12-15T19:00:00.000Z | futures | MEXC | SNX_USDT | orderbook_ask_bids | range=5 | 2026-12-14T17:00:00Z | 2026-12-15T18:59:00Z | 1560 | 0 | 0 | 0 | 0 | 0 |
| SNX | 2026-12-14T17:00:00.000Z | 2026-12-15T19:00:00.000Z | futures | MEXC | SNX_USDT | orderbook_ask_bids | range=10 | 2026-12-14T17:00:00Z | 2026-12-15T18:59:00Z | 1560 | 0 | 0 | 0 | 0 | 0 |
| SNX | 2026-12-14T17:00:00.000Z | 2026-12-15T19:00:00.000Z | futures | MEXC | SNX_USDT | large_limit_order_history | state=2 | — | — | 0 | 1 | 0 | 0 | 0 | 0 |
| SNX | 2026-12-14T17:00:00.000Z | 2026-12-15T19:00:00.000Z | futures | MEXC | SNX_USDT | large_limit_order_history | state=3 | 2026-12-14T17:07:39Z | 2026-12-15T18:59:36Z | 246 | 0 | 0 | 0 | 0 | 0 |
| SNX | 2026-12-14T17:00:00.000Z | 2026-12-15T19:00:00.000Z | futures | OKX | SNX-USDT-SWAP | price_ohlc | — | 2026-12-14T17:00:00Z | 2026-12-15T18:59:00Z | 1560 | 0 | 0 | 0 | 0 | 0 |
| SNX | 2026-12-14T17:00:00.000Z | 2026-12-15T19:00:00.000Z | futures | OKX | SNX-USDT-SWAP | open_interest_ohlc_usd | — | 2026-12-14T17:00:00Z | 2026-12-15T18:59:00Z | 1560 | 0 | 0 | 0 | 0 | 0 |
| SNX | 2026-12-14T17:00:00.000Z | 2026-12-15T19:00:00.000Z | futures | OKX | SNX-USDT-SWAP | liquidation_usd | — | 2026-12-14T17:00:00Z | 2026-12-15T18:59:00Z | 1560 | 0 | 0 | 0 | 0 | 0 |
| SNX | 2026-12-14T17:00:00.000Z | 2026-12-15T19:00:00.000Z | futures | OKX | SNX-USDT-SWAP | taker_buy_sell_usd | — | 2026-12-14T17:00:00Z | 2026-12-15T18:59:00Z | 1560 | 0 | 0 | 0 | 0 | 0 |
| SNX | 2026-12-14T17:00:00.000Z | 2026-12-15T19:00:00.000Z | futures | OKX | SNX-USDT-SWAP | orderbook_ask_bids | range=1 | 2026-12-14T17:00:00Z | 2026-12-15T18:59:00Z | 1560 | 0 | 0 | 0 | 0 | 0 |
| SNX | 2026-12-14T17:00:00.000Z | 2026-12-15T19:00:00.000Z | futures | OKX | SNX-USDT-SWAP | orderbook_ask_bids | range=2 | 2026-12-14T17:00:00Z | 2026-12-15T18:59:00Z | 1560 | 0 | 0 | 0 | 0 | 0 |
| SNX | 2026-12-14T17:00:00.000Z | 2026-12-15T19:00:00.000Z | futures | OKX | SNX-USDT-SWAP | orderbook_ask_bids | range=5 | 2026-12-14T17:00:00Z | 2026-12-15T18:59:00Z | 1560 | 0 | 0 | 0 | 0 | 0 |
| SNX | 2026-12-14T17:00:00.000Z | 2026-12-15T19:00:00.000Z | futures | OKX | SNX-USDT-SWAP | orderbook_ask_bids | range=10 | 2026-12-14T17:00:00Z | 2026-12-15T18:59:00Z | 1560 | 0 | 0 | 0 | 0 | 0 |
| SNX | 2026-12-14T17:00:00.000Z | 2026-12-15T19:00:00.000Z | futures | OKX | SNX-USDT-SWAP | large_limit_order_history | state=2 | — | — | 0 | 1 | 0 | 0 | 0 | 0 |
| SNX | 2026-12-14T17:00:00.000Z | 2026-12-15T19:00:00.000Z | futures | OKX | SNX-USDT-SWAP | large_limit_order_history | state=3 | — | — | 0 | 1 | 0 | 0 | 0 | 0 |
| SNX | 2026-12-14T17:00:00.000Z | 2026-12-15T19:00:00.000Z | futures | WhiteBIT | SNX_PERP | price_ohlc | — | 2026-12-14T17:00:00Z | 2026-12-15T18:59:00Z | 1558 | 0 | 0 | 0 | 0 | 0 |
| SNX | 2026-12-14T17:00:00.000Z | 2026-12-15T19:00:00.000Z | futures | WhiteBIT | SNX_PERP | open_interest_ohlc_usd | — | 2026-12-14T17:00:00Z | 2026-12-15T18:59:00Z | 1560 | 0 | 0 | 0 | 0 | 0 |
| SNX | 2026-12-14T17:00:00.000Z | 2026-12-15T19:00:00.000Z | futures | WhiteBIT | SNX_PERP | liquidation_usd | — | 2026-12-14T17:00:00Z | 2026-12-15T18:59:00Z | 1560 | 0 | 0 | 0 | 0 | 0 |
| SNX | 2026-12-14T17:00:00.000Z | 2026-12-15T19:00:00.000Z | futures | WhiteBIT | SNX_PERP | taker_buy_sell_usd | — | 2026-12-14T17:00:00Z | 2026-12-15T18:59:00Z | 1560 | 0 | 0 | 0 | 0 | 0 |
| SNX | 2026-12-14T17:00:00.000Z | 2026-12-15T19:00:00.000Z | futures | WhiteBIT | SNX_PERP | orderbook_ask_bids | range=1 | 2026-12-14T17:00:00Z | 2026-12-15T18:59:00Z | 1560 | 0 | 0 | 0 | 0 | 0 |
| SNX | 2026-12-14T17:00:00.000Z | 2026-12-15T19:00:00.000Z | futures | WhiteBIT | SNX_PERP | orderbook_ask_bids | range=2 | 2026-12-14T17:00:00Z | 2026-12-15T18:59:00Z | 1560 | 0 | 0 | 0 | 0 | 0 |
| SNX | 2026-12-14T17:00:00.000Z | 2026-12-15T19:00:00.000Z | futures | WhiteBIT | SNX_PERP | orderbook_ask_bids | range=5 | 2026-12-14T17:00:00Z | 2026-12-15T18:59:00Z | 1560 | 0 | 0 | 0 | 0 | 0 |
| SNX | 2026-12-14T17:00:00.000Z | 2026-12-15T19:00:00.000Z | futures | WhiteBIT | SNX_PERP | orderbook_ask_bids | range=10 | 2026-12-14T17:00:00Z | 2026-12-15T18:59:00Z | 1560 | 0 | 0 | 0 | 0 | 0 |
| SNX | 2026-12-14T17:00:00.000Z | 2026-12-15T19:00:00.000Z | futures | WhiteBIT | SNX_PERP | large_limit_order_history | state=2 | — | — | 0 | 1 | 0 | 0 | 0 | 0 |
| SNX | 2026-12-14T17:00:00.000Z | 2026-12-15T19:00:00.000Z | futures | WhiteBIT | SNX_PERP | large_limit_order_history | state=3 | 2026-12-14T17:08:11Z | 2026-12-15T12:40:13Z | 40 | 0 | 0 | 0 | 0 | 0 |
| SNX | 2026-12-14T17:00:00.000Z | 2026-12-15T19:00:00.000Z | spot | Binance | SNXUSDT | price_ohlc | — | 2026-12-14T17:00:00Z | 2026-12-15T18:59:00Z | 1560 | 0 | 0 | 0 | 0 | 0 |
| SNX | 2026-12-14T17:00:00.000Z | 2026-12-15T19:00:00.000Z | spot | Binance | SNXUSDT | taker_buy_sell_usd | — | 2026-12-14T17:10:00Z | 2026-12-15T18:58:00Z | 706 | 0 | 0 | 0 | 0 | 0 |
| SNX | 2026-12-14T17:00:00.000Z | 2026-12-15T19:00:00.000Z | spot | Binance | SNXUSDT | orderbook_ask_bids | range=1 | 2026-12-14T17:00:00Z | 2026-12-15T18:59:00Z | 1560 | 0 | 0 | 0 | 0 | 0 |
| SNX | 2026-12-14T17:00:00.000Z | 2026-12-15T19:00:00.000Z | spot | Binance | SNXUSDT | orderbook_ask_bids | range=2 | 2026-12-14T17:00:00Z | 2026-12-15T18:59:00Z | 1560 | 0 | 0 | 0 | 0 | 0 |
| SNX | 2026-12-14T17:00:00.000Z | 2026-12-15T19:00:00.000Z | spot | Binance | SNXUSDT | orderbook_ask_bids | range=5 | 2026-12-14T17:00:00Z | 2026-12-15T18:59:00Z | 1560 | 0 | 0 | 0 | 0 | 0 |
| SNX | 2026-12-14T17:00:00.000Z | 2026-12-15T19:00:00.000Z | spot | Binance | SNXUSDT | orderbook_ask_bids | range=10 | 2026-12-14T17:00:00Z | 2026-12-15T18:59:00Z | 1560 | 0 | 0 | 0 | 0 | 0 |
| SNX | 2026-12-14T17:00:00.000Z | 2026-12-15T19:00:00.000Z | spot | Binance | SNXUSDT | large_limit_order_history | state=2 | — | — | 0 | 1 | 0 | 0 | 0 | 0 |
| SNX | 2026-12-14T17:00:00.000Z | 2026-12-15T19:00:00.000Z | spot | Binance | SNXUSDT | large_limit_order_history | state=3 | — | — | 0 | 1 | 0 | 0 | 0 | 0 |
| SNX | 2026-12-14T17:00:00.000Z | 2026-12-15T19:00:00.000Z | spot | Bitget | SNXUSDT | price_ohlc | — | 2026-12-14T17:00:00Z | 2026-12-15T18:59:00Z | 1333 | 0 | 0 | 0 | 0 | 0 |
| SNX | 2026-12-14T17:00:00.000Z | 2026-12-15T19:00:00.000Z | spot | Bitget | SNXUSDT | taker_buy_sell_usd | — | 2026-12-14T17:30:00Z | 2026-12-15T18:40:00Z | 45 | 0 | 0 | 0 | 0 | 0 |
| SNX | 2026-12-14T17:00:00.000Z | 2026-12-15T19:00:00.000Z | spot | Bitget | SNXUSDT | orderbook_ask_bids | range=1 | 2026-12-14T17:00:00Z | 2026-12-15T18:59:00Z | 1560 | 0 | 0 | 0 | 0 | 0 |
| SNX | 2026-12-14T17:00:00.000Z | 2026-12-15T19:00:00.000Z | spot | Bitget | SNXUSDT | orderbook_ask_bids | range=2 | 2026-12-14T17:00:00Z | 2026-12-15T18:59:00Z | 1560 | 0 | 0 | 0 | 0 | 0 |
| SNX | 2026-12-14T17:00:00.000Z | 2026-12-15T19:00:00.000Z | spot | Bitget | SNXUSDT | orderbook_ask_bids | range=5 | 2026-12-14T17:00:00Z | 2026-12-15T18:59:00Z | 1560 | 0 | 0 | 0 | 0 | 0 |
| SNX | 2026-12-14T17:00:00.000Z | 2026-12-15T19:00:00.000Z | spot | Bitget | SNXUSDT | orderbook_ask_bids | range=10 | 2026-12-14T17:00:00Z | 2026-12-15T18:59:00Z | 1560 | 0 | 0 | 0 | 0 | 0 |
| SNX | 2026-12-14T17:00:00.000Z | 2026-12-15T19:00:00.000Z | spot | Bitget | SNXUSDT | large_limit_order_history | state=2 | — | — | 0 | 1 | 0 | 0 | 0 | 0 |
| SNX | 2026-12-14T17:00:00.000Z | 2026-12-15T19:00:00.000Z | spot | Bitget | SNXUSDT | large_limit_order_history | state=3 | — | — | 0 | 1 | 0 | 0 | 0 | 0 |
| SNX | 2026-12-14T17:00:00.000Z | 2026-12-15T19:00:00.000Z | spot | Bybit | SNXUSDT | price_ohlc | — | 2026-12-14T17:00:00Z | 2026-12-15T18:59:00Z | 1560 | 0 | 0 | 0 | 0 | 0 |
| SNX | 2026-12-14T17:00:00.000Z | 2026-12-15T19:00:00.000Z | spot | Bybit | SNXUSDT | taker_buy_sell_usd | — | 2026-12-14T17:06:00Z | 2026-12-15T18:52:00Z | 450 | 0 | 0 | 0 | 0 | 0 |
| SNX | 2026-12-14T17:00:00.000Z | 2026-12-15T19:00:00.000Z | spot | Bybit | SNXUSDT | orderbook_ask_bids | range=1 | 2026-12-14T17:00:00Z | 2026-12-15T18:59:00Z | 1560 | 0 | 0 | 0 | 0 | 0 |
| SNX | 2026-12-14T17:00:00.000Z | 2026-12-15T19:00:00.000Z | spot | Bybit | SNXUSDT | orderbook_ask_bids | range=2 | 2026-12-14T17:00:00Z | 2026-12-15T18:59:00Z | 1560 | 0 | 0 | 0 | 0 | 0 |
| SNX | 2026-12-14T17:00:00.000Z | 2026-12-15T19:00:00.000Z | spot | Bybit | SNXUSDT | orderbook_ask_bids | range=5 | 2026-12-14T17:00:00Z | 2026-12-15T18:59:00Z | 1560 | 0 | 0 | 0 | 0 | 0 |
| SNX | 2026-12-14T17:00:00.000Z | 2026-12-15T19:00:00.000Z | spot | Bybit | SNXUSDT | orderbook_ask_bids | range=10 | 2026-12-14T17:00:00Z | 2026-12-15T18:59:00Z | 1560 | 0 | 0 | 0 | 0 | 0 |
| SNX | 2026-12-14T17:00:00.000Z | 2026-12-15T19:00:00.000Z | spot | Bybit | SNXUSDT | large_limit_order_history | state=2 | — | — | 0 | 1 | 0 | 0 | 0 | 0 |
| SNX | 2026-12-14T17:00:00.000Z | 2026-12-15T19:00:00.000Z | spot | Bybit | SNXUSDT | large_limit_order_history | state=3 | — | — | 0 | 1 | 0 | 0 | 0 | 0 |
| SNX | 2026-12-14T17:00:00.000Z | 2026-12-15T19:00:00.000Z | spot | Coinbase | SNX-USD | price_ohlc | — | 2026-12-14T17:00:00Z | 2026-12-15T18:59:00Z | 1560 | 0 | 0 | 0 | 0 | 0 |
| SNX | 2026-12-14T17:00:00.000Z | 2026-12-15T19:00:00.000Z | spot | Coinbase | SNX-USD | taker_buy_sell_usd | — | 2026-12-14T17:21:00Z | 2026-12-15T18:52:00Z | 166 | 0 | 0 | 0 | 0 | 0 |
| SNX | 2026-12-14T17:00:00.000Z | 2026-12-15T19:00:00.000Z | spot | Coinbase | SNX-USD | orderbook_ask_bids | range=1 | 2026-12-14T17:00:00Z | 2026-12-15T18:59:00Z | 1560 | 0 | 0 | 0 | 0 | 0 |
| SNX | 2026-12-14T17:00:00.000Z | 2026-12-15T19:00:00.000Z | spot | Coinbase | SNX-USD | orderbook_ask_bids | range=2 | 2026-12-14T17:00:00Z | 2026-12-15T18:59:00Z | 1560 | 0 | 0 | 0 | 0 | 0 |
| SNX | 2026-12-14T17:00:00.000Z | 2026-12-15T19:00:00.000Z | spot | Coinbase | SNX-USD | orderbook_ask_bids | range=5 | 2026-12-14T17:00:00Z | 2026-12-15T18:59:00Z | 1560 | 0 | 0 | 0 | 0 | 0 |
| SNX | 2026-12-14T17:00:00.000Z | 2026-12-15T19:00:00.000Z | spot | Coinbase | SNX-USD | orderbook_ask_bids | range=10 | 2026-12-14T17:00:00Z | 2026-12-15T18:59:00Z | 1560 | 0 | 0 | 0 | 0 | 0 |
| SNX | 2026-12-14T17:00:00.000Z | 2026-12-15T19:00:00.000Z | spot | Coinbase | SNX-USD | large_limit_order_history | state=2 | — | — | 0 | 1 | 0 | 0 | 0 | 0 |
| SNX | 2026-12-14T17:00:00.000Z | 2026-12-15T19:00:00.000Z | spot | Coinbase | SNX-USD | large_limit_order_history | state=3 | — | — | 0 | 1 | 0 | 0 | 0 | 0 |
| SNX | 2026-12-14T17:00:00.000Z | 2026-12-15T19:00:00.000Z | spot | Crypto.com | SNX_USD | price_ohlc | — | — | — | 0 | 2 | 0 | 0 | 0 | 0 |
| SNX | 2026-12-14T17:00:00.000Z | 2026-12-15T19:00:00.000Z | spot | Crypto.com | SNX_USD | taker_buy_sell_usd | — | — | — | 0 | 2 | 0 | 0 | 0 | 0 |
| SNX | 2026-12-14T17:00:00.000Z | 2026-12-15T19:00:00.000Z | spot | Crypto.com | SNX_USD | orderbook_ask_bids | range=1 | 2026-12-14T17:00:00Z | 2026-12-15T18:59:00Z | 1560 | 0 | 0 | 0 | 0 | 0 |
| SNX | 2026-12-14T17:00:00.000Z | 2026-12-15T19:00:00.000Z | spot | Crypto.com | SNX_USD | orderbook_ask_bids | range=2 | 2026-12-14T17:00:00Z | 2026-12-15T18:59:00Z | 1560 | 0 | 0 | 0 | 0 | 0 |
| SNX | 2026-12-14T17:00:00.000Z | 2026-12-15T19:00:00.000Z | spot | Crypto.com | SNX_USD | orderbook_ask_bids | range=5 | 2026-12-14T17:00:00Z | 2026-12-15T18:59:00Z | 1560 | 0 | 0 | 0 | 0 | 0 |
| SNX | 2026-12-14T17:00:00.000Z | 2026-12-15T19:00:00.000Z | spot | Crypto.com | SNX_USD | orderbook_ask_bids | range=10 | 2026-12-14T17:00:00Z | 2026-12-15T18:59:00Z | 1560 | 0 | 0 | 0 | 0 | 0 |
| SNX | 2026-12-14T17:00:00.000Z | 2026-12-15T19:00:00.000Z | spot | Crypto.com | SNX_USD | large_limit_order_history | state=2 | — | — | 0 | 1 | 0 | 0 | 0 | 0 |
| SNX | 2026-12-14T17:00:00.000Z | 2026-12-15T19:00:00.000Z | spot | Crypto.com | SNX_USD | large_limit_order_history | state=3 | — | — | 0 | 1 | 0 | 0 | 0 | 0 |
| SNX | 2026-12-14T17:00:00.000Z | 2026-12-15T19:00:00.000Z | spot | Crypto.com | SNX_USDT | price_ohlc | — | — | — | 0 | 2 | 0 | 0 | 0 | 0 |
| SNX | 2026-12-14T17:00:00.000Z | 2026-12-15T19:00:00.000Z | spot | Crypto.com | SNX_USDT | taker_buy_sell_usd | — | — | — | 0 | 2 | 0 | 0 | 0 | 0 |
| SNX | 2026-12-14T17:00:00.000Z | 2026-12-15T19:00:00.000Z | spot | Crypto.com | SNX_USDT | orderbook_ask_bids | range=1 | 2026-12-14T17:00:00Z | 2026-12-15T18:59:00Z | 1560 | 0 | 0 | 0 | 0 | 0 |
| SNX | 2026-12-14T17:00:00.000Z | 2026-12-15T19:00:00.000Z | spot | Crypto.com | SNX_USDT | orderbook_ask_bids | range=2 | 2026-12-14T17:00:00Z | 2026-12-15T18:59:00Z | 1560 | 0 | 0 | 0 | 0 | 0 |
| SNX | 2026-12-14T17:00:00.000Z | 2026-12-15T19:00:00.000Z | spot | Crypto.com | SNX_USDT | orderbook_ask_bids | range=5 | 2026-12-14T17:00:00Z | 2026-12-15T18:59:00Z | 1560 | 0 | 0 | 0 | 0 | 0 |
| SNX | 2026-12-14T17:00:00.000Z | 2026-12-15T19:00:00.000Z | spot | Crypto.com | SNX_USDT | orderbook_ask_bids | range=10 | 2026-12-14T17:00:00Z | 2026-12-15T18:59:00Z | 1560 | 0 | 0 | 0 | 0 | 0 |
| SNX | 2026-12-14T17:00:00.000Z | 2026-12-15T19:00:00.000Z | spot | Crypto.com | SNX_USDT | large_limit_order_history | state=2 | — | — | 0 | 1 | 0 | 0 | 0 | 0 |
| SNX | 2026-12-14T17:00:00.000Z | 2026-12-15T19:00:00.000Z | spot | Crypto.com | SNX_USDT | large_limit_order_history | state=3 | — | — | 0 | 1 | 0 | 0 | 0 | 0 |
| SNX | 2026-12-14T17:00:00.000Z | 2026-12-15T19:00:00.000Z | spot | Gate | SNX_USDT | price_ohlc | — | 2026-12-14T17:00:00Z | 2026-12-15T18:59:00Z | 1560 | 0 | 0 | 0 | 0 | 0 |
| SNX | 2026-12-14T17:00:00.000Z | 2026-12-15T19:00:00.000Z | spot | Gate | SNX_USDT | taker_buy_sell_usd | — | 2026-12-14T17:15:00Z | 2026-12-15T18:48:00Z | 49 | 0 | 0 | 0 | 0 | 0 |
| SNX | 2026-12-14T17:00:00.000Z | 2026-12-15T19:00:00.000Z | spot | Gate | SNX_USDT | orderbook_ask_bids | range=1 | 2026-12-14T17:00:00Z | 2026-12-15T18:59:00Z | 1560 | 0 | 0 | 0 | 0 | 0 |
| SNX | 2026-12-14T17:00:00.000Z | 2026-12-15T19:00:00.000Z | spot | Gate | SNX_USDT | orderbook_ask_bids | range=2 | 2026-12-14T17:00:00Z | 2026-12-15T18:59:00Z | 1560 | 0 | 0 | 0 | 0 | 0 |
| SNX | 2026-12-14T17:00:00.000Z | 2026-12-15T19:00:00.000Z | spot | Gate | SNX_USDT | orderbook_ask_bids | range=5 | 2026-12-14T17:00:00Z | 2026-12-15T18:59:00Z | 1560 | 0 | 0 | 0 | 0 | 0 |
| SNX | 2026-12-14T17:00:00.000Z | 2026-12-15T19:00:00.000Z | spot | Gate | SNX_USDT | orderbook_ask_bids | range=10 | 2026-12-14T17:00:00Z | 2026-12-15T18:59:00Z | 1560 | 0 | 0 | 0 | 0 | 0 |
| SNX | 2026-12-14T17:00:00.000Z | 2026-12-15T19:00:00.000Z | spot | Gate | SNX_USDT | large_limit_order_history | state=2 | — | — | 0 | 1 | 0 | 0 | 0 | 0 |
| SNX | 2026-12-14T17:00:00.000Z | 2026-12-15T19:00:00.000Z | spot | Gate | SNX_USDT | large_limit_order_history | state=3 | — | — | 0 | 1 | 0 | 0 | 0 | 0 |
| SNX | 2026-12-14T17:00:00.000Z | 2026-12-15T19:00:00.000Z | spot | Kraken | SNX/USD | price_ohlc | — | 2026-12-14T17:00:00Z | 2026-12-15T18:59:00Z | 1560 | 0 | 0 | 0 | 0 | 0 |
| SNX | 2026-12-14T17:00:00.000Z | 2026-12-15T19:00:00.000Z | spot | Kraken | SNX/USD | taker_buy_sell_usd | — | 2026-12-14T17:43:00Z | 2026-12-15T18:27:00Z | 51 | 0 | 0 | 0 | 0 | 0 |
| SNX | 2026-12-14T17:00:00.000Z | 2026-12-15T19:00:00.000Z | spot | Kraken | SNX/USD | orderbook_ask_bids | range=1 | 2026-12-14T17:00:00Z | 2026-12-15T18:59:00Z | 1560 | 0 | 0 | 0 | 0 | 0 |
| SNX | 2026-12-14T17:00:00.000Z | 2026-12-15T19:00:00.000Z | spot | Kraken | SNX/USD | orderbook_ask_bids | range=2 | 2026-12-14T17:00:00Z | 2026-12-15T18:59:00Z | 1560 | 0 | 0 | 0 | 0 | 0 |
| SNX | 2026-12-14T17:00:00.000Z | 2026-12-15T19:00:00.000Z | spot | Kraken | SNX/USD | orderbook_ask_bids | range=5 | 2026-12-14T17:00:00Z | 2026-12-15T18:59:00Z | 1560 | 0 | 0 | 0 | 0 | 0 |
| SNX | 2026-12-14T17:00:00.000Z | 2026-12-15T19:00:00.000Z | spot | Kraken | SNX/USD | orderbook_ask_bids | range=10 | 2026-12-14T17:00:00Z | 2026-12-15T18:59:00Z | 1560 | 0 | 0 | 0 | 0 | 0 |
| SNX | 2026-12-14T17:00:00.000Z | 2026-12-15T19:00:00.000Z | spot | Kraken | SNX/USD | large_limit_order_history | state=2 | — | — | 0 | 1 | 0 | 0 | 0 | 0 |
| SNX | 2026-12-14T17:00:00.000Z | 2026-12-15T19:00:00.000Z | spot | Kraken | SNX/USD | large_limit_order_history | state=3 | — | — | 0 | 1 | 0 | 0 | 0 | 0 |
| SNX | 2026-12-14T17:00:00.000Z | 2026-12-15T19:00:00.000Z | spot | OKX | SNX-USDT | price_ohlc | — | 2026-12-14T17:00:00Z | 2026-12-15T18:59:00Z | 1560 | 0 | 0 | 0 | 0 | 0 |
| SNX | 2026-12-14T17:00:00.000Z | 2026-12-15T19:00:00.000Z | spot | OKX | SNX-USDT | taker_buy_sell_usd | — | 2026-12-14T17:01:00Z | 2026-12-15T18:58:00Z | 339 | 0 | 0 | 0 | 0 | 0 |
| SNX | 2026-12-14T17:00:00.000Z | 2026-12-15T19:00:00.000Z | spot | OKX | SNX-USDT | orderbook_ask_bids | range=1 | 2026-12-14T17:00:00Z | 2026-12-15T18:59:00Z | 1560 | 0 | 0 | 0 | 0 | 0 |
| SNX | 2026-12-14T17:00:00.000Z | 2026-12-15T19:00:00.000Z | spot | OKX | SNX-USDT | orderbook_ask_bids | range=2 | 2026-12-14T17:00:00Z | 2026-12-15T18:59:00Z | 1560 | 0 | 0 | 0 | 0 | 0 |
| SNX | 2026-12-14T17:00:00.000Z | 2026-12-15T19:00:00.000Z | spot | OKX | SNX-USDT | orderbook_ask_bids | range=5 | 2026-12-14T17:00:00Z | 2026-12-15T18:59:00Z | 1560 | 0 | 0 | 0 | 0 | 0 |
| SNX | 2026-12-14T17:00:00.000Z | 2026-12-15T19:00:00.000Z | spot | OKX | SNX-USDT | orderbook_ask_bids | range=10 | 2026-12-14T17:00:00Z | 2026-12-15T18:59:00Z | 1560 | 0 | 0 | 0 | 0 | 0 |
| SNX | 2026-12-14T17:00:00.000Z | 2026-12-15T19:00:00.000Z | spot | OKX | SNX-USDT | large_limit_order_history | state=2 | — | — | 0 | 1 | 0 | 0 | 0 | 0 |
| SNX | 2026-12-14T17:00:00.000Z | 2026-12-15T19:00:00.000Z | spot | OKX | SNX-USDT | large_limit_order_history | state=3 | — | — | 0 | 1 | 0 | 0 | 0 | 0 |
| STONK | 2026-12-14T16:00:00.000Z | 2026-12-15T18:00:00.000Z | futures | Aster | STONKUSDT | price_ohlc | — | — | — | 0 | 2 | 0 | 0 | 0 | 0 |
| STONK | 2026-12-14T16:00:00.000Z | 2026-12-15T18:00:00.000Z | futures | Aster | STONKUSDT | open_interest_ohlc_usd | — | 2026-12-14T16:00:00Z | 2026-12-15T17:59:00Z | 1560 | 0 | 0 | 0 | 0 | 0 |
| STONK | 2026-12-14T16:00:00.000Z | 2026-12-15T18:00:00.000Z | futures | Aster | STONKUSDT | liquidation_usd | — | 2026-12-14T16:00:00Z | 2026-12-15T17:59:00Z | 1560 | 0 | 0 | 0 | 0 | 0 |
| STONK | 2026-12-14T16:00:00.000Z | 2026-12-15T18:00:00.000Z | futures | Aster | STONKUSDT | taker_buy_sell_usd | — | 2026-12-14T16:00:00Z | 2026-12-15T17:59:00Z | 1560 | 0 | 0 | 0 | 0 | 0 |
| STONK | 2026-12-14T16:00:00.000Z | 2026-12-15T18:00:00.000Z | futures | Aster | STONKUSDT | orderbook_ask_bids | range=1 | 2026-12-14T16:35:00Z | 2026-12-15T17:59:00Z | 1412 | 0 | 0 | 0 | 0 | 0 |
| STONK | 2026-12-14T16:00:00.000Z | 2026-12-15T18:00:00.000Z | futures | Aster | STONKUSDT | orderbook_ask_bids | range=2 | 2026-12-14T16:35:00Z | 2026-12-15T17:59:00Z | 1412 | 0 | 0 | 0 | 0 | 0 |
| STONK | 2026-12-14T16:00:00.000Z | 2026-12-15T18:00:00.000Z | futures | Aster | STONKUSDT | orderbook_ask_bids | range=5 | 2026-12-14T16:35:00Z | 2026-12-15T17:59:00Z | 1412 | 0 | 0 | 0 | 0 | 0 |
| STONK | 2026-12-14T16:00:00.000Z | 2026-12-15T18:00:00.000Z | futures | Aster | STONKUSDT | orderbook_ask_bids | range=10 | 2026-12-14T16:35:00Z | 2026-12-15T17:59:00Z | 1412 | 0 | 0 | 0 | 0 | 0 |
| STONK | 2026-12-14T16:00:00.000Z | 2026-12-15T18:00:00.000Z | futures | Aster | STONKUSDT | large_limit_order_history | state=2 | — | — | 0 | 1 | 0 | 0 | 0 | 0 |
| STONK | 2026-12-14T16:00:00.000Z | 2026-12-15T18:00:00.000Z | futures | Aster | STONKUSDT | large_limit_order_history | state=3 | — | — | 0 | 1 | 0 | 0 | 0 | 0 |
| STONK | 2026-12-14T16:00:00.000Z | 2026-12-15T18:00:00.000Z | futures | BingX | STONK-USDT | price_ohlc | — | 2026-12-14T16:00:00Z | 2026-12-15T17:59:00Z | 1560 | 0 | 0 | 0 | 0 | 0 |
| STONK | 2026-12-14T16:00:00.000Z | 2026-12-15T18:00:00.000Z | futures | BingX | STONK-USDT | open_interest_ohlc_usd | — | 2026-12-14T16:00:00Z | 2026-12-15T17:59:00Z | 1560 | 0 | 0 | 0 | 0 | 0 |
| STONK | 2026-12-14T16:00:00.000Z | 2026-12-15T18:00:00.000Z | futures | BingX | STONK-USDT | liquidation_usd | — | 2026-12-14T16:00:00Z | 2026-12-15T17:59:00Z | 1560 | 0 | 0 | 0 | 0 | 0 |
| STONK | 2026-12-14T16:00:00.000Z | 2026-12-15T18:00:00.000Z | futures | BingX | STONK-USDT | taker_buy_sell_usd | — | 2026-12-14T16:00:00Z | 2026-12-15T17:59:00Z | 1560 | 0 | 0 | 0 | 0 | 0 |
| STONK | 2026-12-14T16:00:00.000Z | 2026-12-15T18:00:00.000Z | futures | BingX | STONK-USDT | orderbook_ask_bids | range=1 | 2026-12-14T16:00:00Z | 2026-12-15T17:59:00Z | 1560 | 0 | 0 | 0 | 0 | 0 |
| STONK | 2026-12-14T16:00:00.000Z | 2026-12-15T18:00:00.000Z | futures | BingX | STONK-USDT | orderbook_ask_bids | range=2 | 2026-12-14T16:00:00Z | 2026-12-15T17:59:00Z | 1560 | 0 | 0 | 0 | 0 | 0 |
| STONK | 2026-12-14T16:00:00.000Z | 2026-12-15T18:00:00.000Z | futures | BingX | STONK-USDT | orderbook_ask_bids | range=5 | 2026-12-14T16:00:00Z | 2026-12-15T17:59:00Z | 1560 | 0 | 0 | 0 | 0 | 0 |
| STONK | 2026-12-14T16:00:00.000Z | 2026-12-15T18:00:00.000Z | futures | BingX | STONK-USDT | orderbook_ask_bids | range=10 | 2026-12-14T16:00:00Z | 2026-12-15T17:59:00Z | 1560 | 0 | 0 | 0 | 0 | 0 |
| STONK | 2026-12-14T16:00:00.000Z | 2026-12-15T18:00:00.000Z | futures | BingX | STONK-USDT | large_limit_order_history | state=2 | — | — | 0 | 1 | 0 | 0 | 0 | 0 |
| STONK | 2026-12-14T16:00:00.000Z | 2026-12-15T18:00:00.000Z | futures | BingX | STONK-USDT | large_limit_order_history | state=3 | 2026-12-14T16:02:37Z | 2026-12-15T17:59:46Z | 1327 | 0 | 0 | 0 | 0 | 0 |
| STONK | 2026-12-14T16:00:00.000Z | 2026-12-15T18:00:00.000Z | futures | Bitget | STONKUSDT_UMCBL | price_ohlc | — | 2026-12-14T16:00:00Z | 2026-12-15T17:59:00Z | 1560 | 0 | 0 | 0 | 0 | 0 |
| STONK | 2026-12-14T16:00:00.000Z | 2026-12-15T18:00:00.000Z | futures | Bitget | STONKUSDT_UMCBL | open_interest_ohlc_usd | — | 2026-12-14T16:00:00Z | 2026-12-15T17:59:00Z | 1560 | 0 | 0 | 0 | 0 | 0 |
| STONK | 2026-12-14T16:00:00.000Z | 2026-12-15T18:00:00.000Z | futures | Bitget | STONKUSDT_UMCBL | liquidation_usd | — | 2026-12-14T16:00:00Z | 2026-12-15T17:59:00Z | 1560 | 0 | 0 | 0 | 0 | 0 |
| STONK | 2026-12-14T16:00:00.000Z | 2026-12-15T18:00:00.000Z | futures | Bitget | STONKUSDT_UMCBL | taker_buy_sell_usd | — | 2026-12-14T16:00:00Z | 2026-12-15T17:59:00Z | 1560 | 0 | 0 | 0 | 0 | 0 |
| STONK | 2026-12-14T16:00:00.000Z | 2026-12-15T18:00:00.000Z | futures | Bitget | STONKUSDT_UMCBL | orderbook_ask_bids | range=1 | 2026-12-14T16:00:00Z | 2026-12-15T17:59:00Z | 1560 | 0 | 0 | 0 | 0 | 0 |
| STONK | 2026-12-14T16:00:00.000Z | 2026-12-15T18:00:00.000Z | futures | Bitget | STONKUSDT_UMCBL | orderbook_ask_bids | range=2 | 2026-12-14T16:00:00Z | 2026-12-15T17:59:00Z | 1560 | 0 | 0 | 0 | 0 | 0 |
| STONK | 2026-12-14T16:00:00.000Z | 2026-12-15T18:00:00.000Z | futures | Bitget | STONKUSDT_UMCBL | orderbook_ask_bids | range=5 | 2026-12-14T16:00:00Z | 2026-12-15T17:59:00Z | 1560 | 0 | 0 | 0 | 0 | 0 |
| STONK | 2026-12-14T16:00:00.000Z | 2026-12-15T18:00:00.000Z | futures | Bitget | STONKUSDT_UMCBL | orderbook_ask_bids | range=10 | 2026-12-14T16:00:00Z | 2026-12-15T17:59:00Z | 1560 | 0 | 0 | 0 | 0 | 0 |
| STONK | 2026-12-14T16:00:00.000Z | 2026-12-15T18:00:00.000Z | futures | Bitget | STONKUSDT_UMCBL | large_limit_order_history | state=2 | — | — | 0 | 1 | 0 | 0 | 0 | 0 |
| STONK | 2026-12-14T16:00:00.000Z | 2026-12-15T18:00:00.000Z | futures | Bitget | STONKUSDT_UMCBL | large_limit_order_history | state=3 | — | — | 0 | 1 | 0 | 0 | 0 | 0 |
| STONK | 2026-12-14T16:00:00.000Z | 2026-12-15T18:00:00.000Z | futures | Bybit | STONKUSDT | price_ohlc | — | 2026-12-14T16:00:00Z | 2026-12-15T17:59:00Z | 1560 | 0 | 0 | 0 | 0 | 0 |
| STONK | 2026-12-14T16:00:00.000Z | 2026-12-15T18:00:00.000Z | futures | Bybit | STONKUSDT | open_interest_ohlc_usd | — | 2026-12-14T16:00:00Z | 2026-12-15T17:59:00Z | 1560 | 0 | 0 | 0 | 0 | 0 |
| STONK | 2026-12-14T16:00:00.000Z | 2026-12-15T18:00:00.000Z | futures | Bybit | STONKUSDT | liquidation_usd | — | 2026-12-14T16:00:00Z | 2026-12-15T17:59:00Z | 1560 | 0 | 0 | 0 | 0 | 0 |
| STONK | 2026-12-14T16:00:00.000Z | 2026-12-15T18:00:00.000Z | futures | Bybit | STONKUSDT | taker_buy_sell_usd | — | 2026-12-14T16:00:00Z | 2026-12-15T17:59:00Z | 1560 | 0 | 0 | 0 | 0 | 0 |
| STONK | 2026-12-14T16:00:00.000Z | 2026-12-15T18:00:00.000Z | futures | Bybit | STONKUSDT | orderbook_ask_bids | range=1 | 2026-12-14T16:00:00Z | 2026-12-15T17:59:00Z | 1560 | 0 | 0 | 0 | 0 | 0 |
| STONK | 2026-12-14T16:00:00.000Z | 2026-12-15T18:00:00.000Z | futures | Bybit | STONKUSDT | orderbook_ask_bids | range=2 | 2026-12-14T16:00:00Z | 2026-12-15T17:59:00Z | 1560 | 0 | 0 | 0 | 0 | 0 |
| STONK | 2026-12-14T16:00:00.000Z | 2026-12-15T18:00:00.000Z | futures | Bybit | STONKUSDT | orderbook_ask_bids | range=5 | 2026-12-14T16:00:00Z | 2026-12-15T17:59:00Z | 1560 | 0 | 0 | 0 | 0 | 0 |
| STONK | 2026-12-14T16:00:00.000Z | 2026-12-15T18:00:00.000Z | futures | Bybit | STONKUSDT | orderbook_ask_bids | range=10 | 2026-12-14T16:00:00Z | 2026-12-15T17:59:00Z | 1560 | 0 | 0 | 0 | 0 | 0 |
| STONK | 2026-12-14T16:00:00.000Z | 2026-12-15T18:00:00.000Z | futures | Bybit | STONKUSDT | large_limit_order_history | state=2 | — | — | 0 | 1 | 0 | 0 | 0 | 0 |
| STONK | 2026-12-14T16:00:00.000Z | 2026-12-15T18:00:00.000Z | futures | Bybit | STONKUSDT | large_limit_order_history | state=3 | — | — | 0 | 1 | 0 | 0 | 0 | 0 |
| STONK | 2026-12-14T16:00:00.000Z | 2026-12-15T18:00:00.000Z | futures | Gate | STONK_USDT | price_ohlc | — | 2026-12-14T16:05:00Z | 2026-12-15T17:59:00Z | 1553 | 0 | 0 | 0 | 0 | 0 |
| STONK | 2026-12-14T16:00:00.000Z | 2026-12-15T18:00:00.000Z | futures | Gate | STONK_USDT | open_interest_ohlc_usd | — | 2026-12-14T16:00:00Z | 2026-12-15T17:59:00Z | 1560 | 0 | 0 | 0 | 0 | 0 |
| STONK | 2026-12-14T16:00:00.000Z | 2026-12-15T18:00:00.000Z | futures | Gate | STONK_USDT | liquidation_usd | — | 2026-12-14T16:00:00Z | 2026-12-15T17:59:00Z | 1560 | 0 | 0 | 0 | 0 | 0 |
| STONK | 2026-12-14T16:00:00.000Z | 2026-12-15T18:00:00.000Z | futures | Gate | STONK_USDT | taker_buy_sell_usd | — | 2026-12-14T16:00:00Z | 2026-12-15T17:59:00Z | 1560 | 0 | 0 | 0 | 0 | 0 |
| STONK | 2026-12-14T16:00:00.000Z | 2026-12-15T18:00:00.000Z | futures | Gate | STONK_USDT | orderbook_ask_bids | range=1 | 2026-12-14T16:00:00Z | 2026-12-15T17:59:00Z | 1560 | 0 | 0 | 0 | 0 | 0 |
| STONK | 2026-12-14T16:00:00.000Z | 2026-12-15T18:00:00.000Z | futures | Gate | STONK_USDT | orderbook_ask_bids | range=2 | 2026-12-14T16:00:00Z | 2026-12-15T17:59:00Z | 1560 | 0 | 0 | 0 | 0 | 0 |
| STONK | 2026-12-14T16:00:00.000Z | 2026-12-15T18:00:00.000Z | futures | Gate | STONK_USDT | orderbook_ask_bids | range=5 | 2026-12-14T16:00:00Z | 2026-12-15T17:59:00Z | 1560 | 0 | 0 | 0 | 0 | 0 |
| STONK | 2026-12-14T16:00:00.000Z | 2026-12-15T18:00:00.000Z | futures | Gate | STONK_USDT | orderbook_ask_bids | range=10 | 2026-12-14T16:00:00Z | 2026-12-15T17:59:00Z | 1560 | 0 | 0 | 0 | 0 | 0 |
| STONK | 2026-12-14T16:00:00.000Z | 2026-12-15T18:00:00.000Z | futures | Gate | STONK_USDT | large_limit_order_history | state=2 | — | — | 0 | 1 | 0 | 0 | 0 | 0 |
| STONK | 2026-12-14T16:00:00.000Z | 2026-12-15T18:00:00.000Z | futures | Gate | STONK_USDT | large_limit_order_history | state=3 | — | — | 0 | 1 | 0 | 0 | 0 | 0 |
| STONK | 2026-12-14T16:00:00.000Z | 2026-12-15T18:00:00.000Z | futures | Hotcoin | STONKUSDT | price_ohlc | — | 2026-12-14T16:00:00Z | 2026-12-15T17:59:00Z | 1560 | 0 | 0 | 0 | 0 | 0 |
| STONK | 2026-12-14T16:00:00.000Z | 2026-12-15T18:00:00.000Z | futures | Hotcoin | STONKUSDT | open_interest_ohlc_usd | — | 2026-12-14T16:00:00Z | 2026-12-15T17:59:00Z | 1560 | 0 | 0 | 0 | 0 | 0 |
| STONK | 2026-12-14T16:00:00.000Z | 2026-12-15T18:00:00.000Z | futures | Hotcoin | STONKUSDT | liquidation_usd | — | 2026-12-14T16:00:00Z | 2026-12-15T17:59:00Z | 1560 | 0 | 0 | 0 | 0 | 0 |
| STONK | 2026-12-14T16:00:00.000Z | 2026-12-15T18:00:00.000Z | futures | Hotcoin | STONKUSDT | taker_buy_sell_usd | — | 2026-12-14T16:00:00Z | 2026-12-15T17:59:00Z | 1560 | 0 | 0 | 0 | 0 | 0 |
| STONK | 2026-12-14T16:00:00.000Z | 2026-12-15T18:00:00.000Z | futures | Hotcoin | STONKUSDT | orderbook_ask_bids | range=1 | — | — | 0 | 2 | 0 | 0 | 0 | 0 |
| STONK | 2026-12-14T16:00:00.000Z | 2026-12-15T18:00:00.000Z | futures | Hotcoin | STONKUSDT | orderbook_ask_bids | range=2 | — | — | 0 | 2 | 0 | 0 | 0 | 0 |
| STONK | 2026-12-14T16:00:00.000Z | 2026-12-15T18:00:00.000Z | futures | Hotcoin | STONKUSDT | orderbook_ask_bids | range=5 | — | — | 0 | 2 | 0 | 0 | 0 | 0 |
| STONK | 2026-12-14T16:00:00.000Z | 2026-12-15T18:00:00.000Z | futures | Hotcoin | STONKUSDT | orderbook_ask_bids | range=10 | — | — | 0 | 2 | 0 | 0 | 0 | 0 |
| STONK | 2026-12-14T16:00:00.000Z | 2026-12-15T18:00:00.000Z | futures | Hotcoin | STONKUSDT | large_limit_order_history | state=2 | — | — | 0 | 1 | 0 | 0 | 0 | 0 |
| STONK | 2026-12-14T16:00:00.000Z | 2026-12-15T18:00:00.000Z | futures | Hotcoin | STONKUSDT | large_limit_order_history | state=3 | — | — | 0 | 1 | 0 | 0 | 0 | 0 |
| STONK | 2026-12-14T16:00:00.000Z | 2026-12-15T18:00:00.000Z | futures | LBank | STONKUSDT | price_ohlc | — | 2026-12-15T05:01:00Z | 2026-12-15T17:59:00Z | 779 | 0 | 0 | 0 | 0 | 0 |
| STONK | 2026-12-14T16:00:00.000Z | 2026-12-15T18:00:00.000Z | futures | LBank | STONKUSDT | open_interest_ohlc_usd | — | 2026-12-14T16:00:00Z | 2026-12-15T17:59:00Z | 1560 | 0 | 0 | 0 | 0 | 0 |
| STONK | 2026-12-14T16:00:00.000Z | 2026-12-15T18:00:00.000Z | futures | LBank | STONKUSDT | liquidation_usd | — | 2026-12-14T16:00:00Z | 2026-12-15T17:59:00Z | 1560 | 0 | 0 | 0 | 0 | 0 |
| STONK | 2026-12-14T16:00:00.000Z | 2026-12-15T18:00:00.000Z | futures | LBank | STONKUSDT | taker_buy_sell_usd | — | 2026-12-14T16:00:00Z | 2026-12-15T17:59:00Z | 1560 | 0 | 0 | 0 | 0 | 0 |
| STONK | 2026-12-14T16:00:00.000Z | 2026-12-15T18:00:00.000Z | futures | LBank | STONKUSDT | orderbook_ask_bids | range=1 | 2026-12-14T18:27:00Z | 2026-12-15T17:59:00Z | 1205 | 0 | 0 | 0 | 0 | 0 |
| STONK | 2026-12-14T16:00:00.000Z | 2026-12-15T18:00:00.000Z | futures | LBank | STONKUSDT | orderbook_ask_bids | range=2 | 2026-12-14T18:27:00Z | 2026-12-15T17:59:00Z | 1205 | 0 | 0 | 0 | 0 | 0 |
| STONK | 2026-12-14T16:00:00.000Z | 2026-12-15T18:00:00.000Z | futures | LBank | STONKUSDT | orderbook_ask_bids | range=5 | 2026-12-14T18:27:00Z | 2026-12-15T17:59:00Z | 1205 | 0 | 0 | 0 | 0 | 0 |
| STONK | 2026-12-14T16:00:00.000Z | 2026-12-15T18:00:00.000Z | futures | LBank | STONKUSDT | orderbook_ask_bids | range=10 | 2026-12-14T18:27:00Z | 2026-12-15T17:59:00Z | 1205 | 0 | 0 | 0 | 0 | 0 |
| STONK | 2026-12-14T16:00:00.000Z | 2026-12-15T18:00:00.000Z | futures | LBank | STONKUSDT | large_limit_order_history | state=2 | — | — | 0 | 1 | 0 | 0 | 0 | 0 |
| STONK | 2026-12-14T16:00:00.000Z | 2026-12-15T18:00:00.000Z | futures | LBank | STONKUSDT | large_limit_order_history | state=3 | — | — | 0 | 1 | 0 | 0 | 0 | 0 |
| STONK | 2026-12-14T16:00:00.000Z | 2026-12-15T18:00:00.000Z | futures | Lighter | STONK-USDC | price_ohlc | — | 2026-12-14T16:00:00Z | 2026-12-15T17:59:00Z | 1560 | 0 | 0 | 0 | 0 | 0 |
| STONK | 2026-12-14T16:00:00.000Z | 2026-12-15T18:00:00.000Z | futures | Lighter | STONK-USDC | open_interest_ohlc_usd | — | 2026-12-14T16:00:00Z | 2026-12-15T17:59:00Z | 1560 | 0 | 0 | 0 | 0 | 0 |
| STONK | 2026-12-14T16:00:00.000Z | 2026-12-15T18:00:00.000Z | futures | Lighter | STONK-USDC | liquidation_usd | — | 2026-12-14T16:00:00Z | 2026-12-15T17:59:00Z | 1560 | 0 | 0 | 0 | 0 | 0 |
| STONK | 2026-12-14T16:00:00.000Z | 2026-12-15T18:00:00.000Z | futures | Lighter | STONK-USDC | taker_buy_sell_usd | — | 2026-12-14T16:00:00Z | 2026-12-15T17:59:00Z | 1560 | 0 | 0 | 0 | 0 | 0 |
| STONK | 2026-12-14T16:00:00.000Z | 2026-12-15T18:00:00.000Z | futures | Lighter | STONK-USDC | orderbook_ask_bids | range=1 | — | — | 0 | 2 | 0 | 0 | 0 | 0 |
| STONK | 2026-12-14T16:00:00.000Z | 2026-12-15T18:00:00.000Z | futures | Lighter | STONK-USDC | orderbook_ask_bids | range=2 | — | — | 0 | 2 | 0 | 0 | 0 | 0 |
| STONK | 2026-12-14T16:00:00.000Z | 2026-12-15T18:00:00.000Z | futures | Lighter | STONK-USDC | orderbook_ask_bids | range=5 | — | — | 0 | 2 | 0 | 0 | 0 | 0 |
| STONK | 2026-12-14T16:00:00.000Z | 2026-12-15T18:00:00.000Z | futures | Lighter | STONK-USDC | orderbook_ask_bids | range=10 | — | — | 0 | 2 | 0 | 0 | 0 | 0 |
| STONK | 2026-12-14T16:00:00.000Z | 2026-12-15T18:00:00.000Z | futures | Lighter | STONK-USDC | large_limit_order_history | state=2 | — | — | 0 | 1 | 0 | 0 | 0 | 0 |
| STONK | 2026-12-14T16:00:00.000Z | 2026-12-15T18:00:00.000Z | futures | Lighter | STONK-USDC | large_limit_order_history | state=3 | — | — | 0 | 1 | 0 | 0 | 0 | 1 |
| STONK | 2026-12-14T16:00:00.000Z | 2026-12-15T18:00:00.000Z | futures | MEXC | STONK_USDT | price_ohlc | — | 2026-12-14T16:00:00Z | 2026-12-15T17:59:00Z | 1560 | 0 | 0 | 0 | 0 | 0 |
| STONK | 2026-12-14T16:00:00.000Z | 2026-12-15T18:00:00.000Z | futures | MEXC | STONK_USDT | open_interest_ohlc_usd | — | 2026-12-14T16:00:00Z | 2026-12-15T17:59:00Z | 1560 | 0 | 0 | 0 | 0 | 0 |
| STONK | 2026-12-14T16:00:00.000Z | 2026-12-15T18:00:00.000Z | futures | MEXC | STONK_USDT | liquidation_usd | — | 2026-12-14T16:00:00Z | 2026-12-15T17:59:00Z | 1560 | 0 | 0 | 0 | 0 | 0 |
| STONK | 2026-12-14T16:00:00.000Z | 2026-12-15T18:00:00.000Z | futures | MEXC | STONK_USDT | taker_buy_sell_usd | — | 2026-12-14T16:00:00Z | 2026-12-15T17:59:00Z | 1560 | 0 | 0 | 0 | 0 | 1 |
| STONK | 2026-12-14T16:00:00.000Z | 2026-12-15T18:00:00.000Z | futures | MEXC | STONK_USDT | orderbook_ask_bids | range=1 | 2026-12-14T16:00:00Z | 2026-12-15T17:59:00Z | 1560 | 0 | 0 | 0 | 0 | 0 |
| STONK | 2026-12-14T16:00:00.000Z | 2026-12-15T18:00:00.000Z | futures | MEXC | STONK_USDT | orderbook_ask_bids | range=2 | 2026-12-14T16:00:00Z | 2026-12-15T17:59:00Z | 1560 | 0 | 0 | 0 | 0 | 0 |
| STONK | 2026-12-14T16:00:00.000Z | 2026-12-15T18:00:00.000Z | futures | MEXC | STONK_USDT | orderbook_ask_bids | range=5 | 2026-12-14T16:00:00Z | 2026-12-15T17:59:00Z | 1560 | 0 | 0 | 0 | 0 | 1 |
| STONK | 2026-12-14T16:00:00.000Z | 2026-12-15T18:00:00.000Z | futures | MEXC | STONK_USDT | orderbook_ask_bids | range=10 | 2026-12-14T16:00:00Z | 2026-12-15T17:59:00Z | 1560 | 0 | 0 | 0 | 0 | 0 |
| STONK | 2026-12-14T16:00:00.000Z | 2026-12-15T18:00:00.000Z | futures | MEXC | STONK_USDT | large_limit_order_history | state=2 | — | — | 0 | 1 | 0 | 0 | 0 | 0 |
| STONK | 2026-12-14T16:00:00.000Z | 2026-12-15T18:00:00.000Z | futures | MEXC | STONK_USDT | large_limit_order_history | state=3 | — | — | 0 | 1 | 0 | 0 | 0 | 0 |
| STONK | 2026-12-14T16:00:00.000Z | 2026-12-15T18:00:00.000Z | spot | Crypto.com | STONK_USD | price_ohlc | — | — | — | 0 | 2 | 0 | 0 | 0 | 0 |
| STONK | 2026-12-14T16:00:00.000Z | 2026-12-15T18:00:00.000Z | spot | Crypto.com | STONK_USD | taker_buy_sell_usd | — | — | — | 0 | 2 | 0 | 0 | 0 | 0 |
| STONK | 2026-12-14T16:00:00.000Z | 2026-12-15T18:00:00.000Z | spot | Crypto.com | STONK_USD | orderbook_ask_bids | range=1 | 2026-12-14T16:00:00Z | 2026-12-15T17:59:00Z | 1560 | 0 | 0 | 0 | 0 | 0 |
| STONK | 2026-12-14T16:00:00.000Z | 2026-12-15T18:00:00.000Z | spot | Crypto.com | STONK_USD | orderbook_ask_bids | range=2 | 2026-12-14T16:00:00Z | 2026-12-15T17:59:00Z | 1560 | 0 | 0 | 0 | 0 | 0 |
| STONK | 2026-12-14T16:00:00.000Z | 2026-12-15T18:00:00.000Z | spot | Crypto.com | STONK_USD | orderbook_ask_bids | range=5 | 2026-12-14T16:00:00Z | 2026-12-15T17:59:00Z | 1560 | 0 | 0 | 0 | 0 | 0 |
| STONK | 2026-12-14T16:00:00.000Z | 2026-12-15T18:00:00.000Z | spot | Crypto.com | STONK_USD | orderbook_ask_bids | range=10 | 2026-12-14T16:00:00Z | 2026-12-15T17:59:00Z | 1560 | 0 | 0 | 0 | 0 | 0 |
| STONK | 2026-12-14T16:00:00.000Z | 2026-12-15T18:00:00.000Z | spot | Crypto.com | STONK_USD | large_limit_order_history | state=2 | — | — | 0 | 1 | 0 | 0 | 0 | 0 |
| STONK | 2026-12-14T16:00:00.000Z | 2026-12-15T18:00:00.000Z | spot | Crypto.com | STONK_USD | large_limit_order_history | state=3 | — | — | 0 | 1 | 0 | 0 | 0 | 0 |
| STONK | 2026-12-14T16:00:00.000Z | 2026-12-15T18:00:00.000Z | spot | Gate | STONK_USDT | price_ohlc | — | 2026-12-14T16:00:00Z | 2026-12-15T17:59:00Z | 1560 | 0 | 0 | 0 | 0 | 0 |
| STONK | 2026-12-14T16:00:00.000Z | 2026-12-15T18:00:00.000Z | spot | Gate | STONK_USDT | taker_buy_sell_usd | — | 2026-12-14T16:00:00Z | 2026-12-15T17:57:00Z | 663 | 0 | 0 | 0 | 0 | 0 |
| STONK | 2026-12-14T16:00:00.000Z | 2026-12-15T18:00:00.000Z | spot | Gate | STONK_USDT | orderbook_ask_bids | range=1 | 2026-12-14T16:00:00Z | 2026-12-15T17:59:00Z | 1560 | 0 | 0 | 0 | 0 | 0 |
| STONK | 2026-12-14T16:00:00.000Z | 2026-12-15T18:00:00.000Z | spot | Gate | STONK_USDT | orderbook_ask_bids | range=2 | 2026-12-14T16:00:00Z | 2026-12-15T17:59:00Z | 1560 | 0 | 0 | 0 | 0 | 0 |
| STONK | 2026-12-14T16:00:00.000Z | 2026-12-15T18:00:00.000Z | spot | Gate | STONK_USDT | orderbook_ask_bids | range=5 | 2026-12-14T16:00:00Z | 2026-12-15T17:59:00Z | 1560 | 0 | 0 | 0 | 0 | 0 |
| STONK | 2026-12-14T16:00:00.000Z | 2026-12-15T18:00:00.000Z | spot | Gate | STONK_USDT | orderbook_ask_bids | range=10 | 2026-12-14T16:00:00Z | 2026-12-15T17:59:00Z | 1560 | 0 | 0 | 0 | 0 | 0 |
| STONK | 2026-12-14T16:00:00.000Z | 2026-12-15T18:00:00.000Z | spot | Gate | STONK_USDT | large_limit_order_history | state=2 | — | — | 0 | 1 | 0 | 0 | 0 | 0 |
| STONK | 2026-12-14T16:00:00.000Z | 2026-12-15T18:00:00.000Z | spot | Gate | STONK_USDT | large_limit_order_history | state=3 | — | — | 0 | 1 | 0 | 0 | 0 | 0 |
| ZETA | 2026-12-13T03:00:00.000Z | 2026-12-14T05:00:00.000Z | futures | Binance | ZETAUSDT | price_ohlc | — | 2026-12-13T03:00:00Z | 2026-12-14T04:59:00Z | 1560 | 0 | 0 | 0 | 0 | 0 |
| ZETA | 2026-12-13T03:00:00.000Z | 2026-12-14T05:00:00.000Z | futures | Binance | ZETAUSDT | open_interest_ohlc_usd | — | 2026-12-13T03:00:00Z | 2026-12-14T04:59:00Z | 1560 | 0 | 0 | 0 | 0 | 0 |
| ZETA | 2026-12-13T03:00:00.000Z | 2026-12-14T05:00:00.000Z | futures | Binance | ZETAUSDT | liquidation_usd | — | 2026-12-13T03:00:00Z | 2026-12-14T04:59:00Z | 1560 | 0 | 0 | 0 | 0 | 1 |
| ZETA | 2026-12-13T03:00:00.000Z | 2026-12-14T05:00:00.000Z | futures | Binance | ZETAUSDT | taker_buy_sell_usd | — | 2026-12-13T03:00:00Z | 2026-12-14T04:59:00Z | 1560 | 0 | 0 | 0 | 0 | 0 |
| ZETA | 2026-12-13T03:00:00.000Z | 2026-12-14T05:00:00.000Z | futures | Binance | ZETAUSDT | orderbook_ask_bids | range=1 | 2026-12-13T03:00:00Z | 2026-12-14T04:59:00Z | 1560 | 0 | 0 | 0 | 0 | 0 |
| ZETA | 2026-12-13T03:00:00.000Z | 2026-12-14T05:00:00.000Z | futures | Binance | ZETAUSDT | orderbook_ask_bids | range=2 | 2026-12-13T03:00:00Z | 2026-12-14T04:59:00Z | 1560 | 0 | 0 | 0 | 0 | 0 |
| ZETA | 2026-12-13T03:00:00.000Z | 2026-12-14T05:00:00.000Z | futures | Binance | ZETAUSDT | orderbook_ask_bids | range=5 | 2026-12-13T03:00:00Z | 2026-12-14T04:59:00Z | 1560 | 0 | 0 | 0 | 0 | 0 |
| ZETA | 2026-12-13T03:00:00.000Z | 2026-12-14T05:00:00.000Z | futures | Binance | ZETAUSDT | orderbook_ask_bids | range=10 | 2026-12-13T03:00:00Z | 2026-12-14T04:59:00Z | 1560 | 0 | 0 | 0 | 0 | 0 |
| ZETA | 2026-12-13T03:00:00.000Z | 2026-12-14T05:00:00.000Z | futures | Binance | ZETAUSDT | large_limit_order_history | state=2 | 2026-12-13T03:07:16Z | 2026-12-14T01:58:51Z | 3 | 0 | 0 | 0 | 0 | 0 |
| ZETA | 2026-12-13T03:00:00.000Z | 2026-12-14T05:00:00.000Z | futures | Binance | ZETAUSDT | large_limit_order_history | state=3 | 2026-12-13T03:04:27Z | 2026-12-14T04:51:07Z | 90 | 0 | 0 | 0 | 0 | 0 |
| ZETA | 2026-12-13T03:00:00.000Z | 2026-12-14T05:00:00.000Z | futures | BingX | ZETA-USDT | price_ohlc | — | 2026-12-13T03:00:00Z | 2026-12-14T04:59:00Z | 1560 | 0 | 0 | 0 | 0 | 0 |
| ZETA | 2026-12-13T03:00:00.000Z | 2026-12-14T05:00:00.000Z | futures | BingX | ZETA-USDT | open_interest_ohlc_usd | — | 2026-12-13T03:00:00Z | 2026-12-14T04:59:00Z | 1560 | 0 | 0 | 0 | 0 | 0 |
| ZETA | 2026-12-13T03:00:00.000Z | 2026-12-14T05:00:00.000Z | futures | BingX | ZETA-USDT | liquidation_usd | — | 2026-12-13T03:00:00Z | 2026-12-14T04:59:00Z | 1560 | 0 | 0 | 0 | 0 | 0 |
| ZETA | 2026-12-13T03:00:00.000Z | 2026-12-14T05:00:00.000Z | futures | BingX | ZETA-USDT | taker_buy_sell_usd | — | 2026-12-13T03:00:00Z | 2026-12-14T04:59:00Z | 1560 | 0 | 0 | 0 | 0 | 0 |
| ZETA | 2026-12-13T03:00:00.000Z | 2026-12-14T05:00:00.000Z | futures | BingX | ZETA-USDT | orderbook_ask_bids | range=1 | 2026-12-13T03:00:00Z | 2026-12-14T04:59:00Z | 1560 | 0 | 0 | 0 | 0 | 0 |
| ZETA | 2026-12-13T03:00:00.000Z | 2026-12-14T05:00:00.000Z | futures | BingX | ZETA-USDT | orderbook_ask_bids | range=2 | 2026-12-13T03:00:00Z | 2026-12-14T04:59:00Z | 1560 | 0 | 0 | 0 | 0 | 0 |
| ZETA | 2026-12-13T03:00:00.000Z | 2026-12-14T05:00:00.000Z | futures | BingX | ZETA-USDT | orderbook_ask_bids | range=5 | 2026-12-13T03:00:00Z | 2026-12-14T04:59:00Z | 1560 | 0 | 0 | 0 | 0 | 0 |
| ZETA | 2026-12-13T03:00:00.000Z | 2026-12-14T05:00:00.000Z | futures | BingX | ZETA-USDT | orderbook_ask_bids | range=10 | 2026-12-13T03:00:00Z | 2026-12-14T04:59:00Z | 1560 | 0 | 0 | 0 | 0 | 0 |
| ZETA | 2026-12-13T03:00:00.000Z | 2026-12-14T05:00:00.000Z | futures | BingX | ZETA-USDT | large_limit_order_history | state=2 | — | — | 0 | 1 | 0 | 0 | 0 | 0 |
| ZETA | 2026-12-13T03:00:00.000Z | 2026-12-14T05:00:00.000Z | futures | BingX | ZETA-USDT | large_limit_order_history | state=3 | 2026-12-13T03:00:55Z | 2026-12-14T04:59:47Z | 6601 | 0 | 0 | 0 | 0 | 0 |
| ZETA | 2026-12-13T03:00:00.000Z | 2026-12-14T05:00:00.000Z | futures | Bitget | ZETAUSDT_UMCBL | price_ohlc | — | 2026-12-13T03:00:00Z | 2026-12-14T04:59:00Z | 1560 | 0 | 0 | 0 | 0 | 0 |
| ZETA | 2026-12-13T03:00:00.000Z | 2026-12-14T05:00:00.000Z | futures | Bitget | ZETAUSDT_UMCBL | open_interest_ohlc_usd | — | 2026-12-13T03:00:00Z | 2026-12-14T04:59:00Z | 1560 | 0 | 0 | 0 | 0 | 0 |
| ZETA | 2026-12-13T03:00:00.000Z | 2026-12-14T05:00:00.000Z | futures | Bitget | ZETAUSDT_UMCBL | liquidation_usd | — | 2026-12-13T03:00:00Z | 2026-12-14T04:59:00Z | 1560 | 0 | 0 | 0 | 0 | 0 |
| ZETA | 2026-12-13T03:00:00.000Z | 2026-12-14T05:00:00.000Z | futures | Bitget | ZETAUSDT_UMCBL | taker_buy_sell_usd | — | 2026-12-13T03:00:00Z | 2026-12-14T04:59:00Z | 1560 | 0 | 0 | 0 | 0 | 0 |
| ZETA | 2026-12-13T03:00:00.000Z | 2026-12-14T05:00:00.000Z | futures | Bitget | ZETAUSDT_UMCBL | orderbook_ask_bids | range=1 | 2026-12-13T03:00:00Z | 2026-12-14T04:59:00Z | 1560 | 0 | 0 | 0 | 0 | 0 |
| ZETA | 2026-12-13T03:00:00.000Z | 2026-12-14T05:00:00.000Z | futures | Bitget | ZETAUSDT_UMCBL | orderbook_ask_bids | range=2 | 2026-12-13T03:00:00Z | 2026-12-14T04:59:00Z | 1560 | 0 | 0 | 0 | 0 | 0 |
| ZETA | 2026-12-13T03:00:00.000Z | 2026-12-14T05:00:00.000Z | futures | Bitget | ZETAUSDT_UMCBL | orderbook_ask_bids | range=5 | 2026-12-13T03:00:00Z | 2026-12-14T04:59:00Z | 1560 | 0 | 0 | 0 | 0 | 0 |
| ZETA | 2026-12-13T03:00:00.000Z | 2026-12-14T05:00:00.000Z | futures | Bitget | ZETAUSDT_UMCBL | orderbook_ask_bids | range=10 | 2026-12-13T03:00:00Z | 2026-12-14T04:59:00Z | 1560 | 0 | 0 | 0 | 0 | 0 |
| ZETA | 2026-12-13T03:00:00.000Z | 2026-12-14T05:00:00.000Z | futures | Bitget | ZETAUSDT_UMCBL | large_limit_order_history | state=2 | — | — | 0 | 1 | 0 | 0 | 0 | 0 |
| ZETA | 2026-12-13T03:00:00.000Z | 2026-12-14T05:00:00.000Z | futures | Bitget | ZETAUSDT_UMCBL | large_limit_order_history | state=3 | — | — | 0 | 1 | 0 | 0 | 0 | 0 |
| ZETA | 2026-12-13T03:00:00.000Z | 2026-12-14T05:00:00.000Z | futures | Bitunix | ZETAUSDT | price_ohlc | — | 2026-12-13T03:00:00Z | 2026-12-14T04:59:00Z | 1560 | 0 | 0 | 0 | 0 | 0 |
| ZETA | 2026-12-13T03:00:00.000Z | 2026-12-14T05:00:00.000Z | futures | Bitunix | ZETAUSDT | open_interest_ohlc_usd | — | 2026-12-13T03:00:00Z | 2026-12-14T04:59:00Z | 1560 | 0 | 0 | 0 | 0 | 0 |
| ZETA | 2026-12-13T03:00:00.000Z | 2026-12-14T05:00:00.000Z | futures | Bitunix | ZETAUSDT | liquidation_usd | — | 2026-12-13T03:00:00Z | 2026-12-14T04:59:00Z | 1560 | 0 | 0 | 0 | 0 | 0 |
| ZETA | 2026-12-13T03:00:00.000Z | 2026-12-14T05:00:00.000Z | futures | Bitunix | ZETAUSDT | taker_buy_sell_usd | — | 2026-12-13T03:00:00Z | 2026-12-14T04:59:00Z | 1560 | 0 | 0 | 0 | 0 | 0 |
| ZETA | 2026-12-13T03:00:00.000Z | 2026-12-14T05:00:00.000Z | futures | Bitunix | ZETAUSDT | orderbook_ask_bids | range=1 | 2026-12-13T03:00:00Z | 2026-12-14T04:59:00Z | 1560 | 0 | 0 | 0 | 0 | 0 |
| ZETA | 2026-12-13T03:00:00.000Z | 2026-12-14T05:00:00.000Z | futures | Bitunix | ZETAUSDT | orderbook_ask_bids | range=2 | 2026-12-13T03:00:00Z | 2026-12-14T04:59:00Z | 1560 | 0 | 0 | 0 | 0 | 0 |
| ZETA | 2026-12-13T03:00:00.000Z | 2026-12-14T05:00:00.000Z | futures | Bitunix | ZETAUSDT | orderbook_ask_bids | range=5 | 2026-12-13T03:00:00Z | 2026-12-14T04:59:00Z | 1560 | 0 | 0 | 0 | 0 | 0 |
| ZETA | 2026-12-13T03:00:00.000Z | 2026-12-14T05:00:00.000Z | futures | Bitunix | ZETAUSDT | orderbook_ask_bids | range=10 | 2026-12-13T03:00:00Z | 2026-12-14T04:59:00Z | 1560 | 0 | 0 | 0 | 0 | 0 |
| ZETA | 2026-12-13T03:00:00.000Z | 2026-12-14T05:00:00.000Z | futures | Bitunix | ZETAUSDT | large_limit_order_history | state=2 | — | — | 0 | 1 | 0 | 0 | 0 | 0 |
| ZETA | 2026-12-13T03:00:00.000Z | 2026-12-14T05:00:00.000Z | futures | Bitunix | ZETAUSDT | large_limit_order_history | state=3 | 2026-12-13T03:00:16Z | 2026-12-14T02:06:23Z | 46702 | 1 | 0 | 0 | 9 | 0 |
| ZETA | 2026-12-13T03:00:00.000Z | 2026-12-14T05:00:00.000Z | futures | Bybit | ZETAUSDT | price_ohlc | — | 2026-12-13T03:00:00Z | 2026-12-14T04:59:00Z | 1560 | 0 | 0 | 0 | 0 | 0 |
| ZETA | 2026-12-13T03:00:00.000Z | 2026-12-14T05:00:00.000Z | futures | Bybit | ZETAUSDT | open_interest_ohlc_usd | — | 2026-12-13T03:00:00Z | 2026-12-14T04:59:00Z | 1560 | 0 | 0 | 0 | 0 | 0 |
| ZETA | 2026-12-13T03:00:00.000Z | 2026-12-14T05:00:00.000Z | futures | Bybit | ZETAUSDT | liquidation_usd | — | 2026-12-13T03:00:00Z | 2026-12-14T04:59:00Z | 1560 | 0 | 0 | 0 | 0 | 0 |
| ZETA | 2026-12-13T03:00:00.000Z | 2026-12-14T05:00:00.000Z | futures | Bybit | ZETAUSDT | taker_buy_sell_usd | — | 2026-12-13T03:00:00Z | 2026-12-14T04:59:00Z | 1560 | 0 | 0 | 0 | 0 | 0 |
| ZETA | 2026-12-13T03:00:00.000Z | 2026-12-14T05:00:00.000Z | futures | Bybit | ZETAUSDT | orderbook_ask_bids | range=1 | 2026-12-13T03:00:00Z | 2026-12-14T04:59:00Z | 1560 | 0 | 0 | 0 | 0 | 0 |
| ZETA | 2026-12-13T03:00:00.000Z | 2026-12-14T05:00:00.000Z | futures | Bybit | ZETAUSDT | orderbook_ask_bids | range=2 | 2026-12-13T03:00:00Z | 2026-12-14T04:59:00Z | 1560 | 0 | 0 | 0 | 0 | 0 |
| ZETA | 2026-12-13T03:00:00.000Z | 2026-12-14T05:00:00.000Z | futures | Bybit | ZETAUSDT | orderbook_ask_bids | range=5 | 2026-12-13T03:00:00Z | 2026-12-14T04:59:00Z | 1560 | 0 | 0 | 0 | 0 | 0 |
| ZETA | 2026-12-13T03:00:00.000Z | 2026-12-14T05:00:00.000Z | futures | Bybit | ZETAUSDT | orderbook_ask_bids | range=10 | 2026-12-13T03:00:00Z | 2026-12-14T04:59:00Z | 1560 | 0 | 0 | 0 | 0 | 0 |
| ZETA | 2026-12-13T03:00:00.000Z | 2026-12-14T05:00:00.000Z | futures | Bybit | ZETAUSDT | large_limit_order_history | state=2 | 2026-12-13T12:40:24Z | 2026-12-13T12:44:38Z | 3 | 0 | 0 | 0 | 0 | 0 |
| ZETA | 2026-12-13T03:00:00.000Z | 2026-12-14T05:00:00.000Z | futures | Bybit | ZETAUSDT | large_limit_order_history | state=3 | 2026-12-13T12:42:56Z | 2026-12-13T12:45:11Z | 4 | 0 | 0 | 0 | 0 | 0 |
| ZETA | 2026-12-13T03:00:00.000Z | 2026-12-14T05:00:00.000Z | futures | Crypto.com | ZETAUSD-PERP | price_ohlc | — | — | — | 0 | 2 | 0 | 0 | 0 | 0 |
| ZETA | 2026-12-13T03:00:00.000Z | 2026-12-14T05:00:00.000Z | futures | Crypto.com | ZETAUSD-PERP | open_interest_ohlc_usd | — | 2026-12-13T03:00:00Z | 2026-12-14T04:59:00Z | 1560 | 0 | 0 | 0 | 0 | 0 |
| ZETA | 2026-12-13T03:00:00.000Z | 2026-12-14T05:00:00.000Z | futures | Crypto.com | ZETAUSD-PERP | liquidation_usd | — | 2026-12-13T03:00:00Z | 2026-12-14T04:59:00Z | 1560 | 0 | 0 | 0 | 0 | 0 |
| ZETA | 2026-12-13T03:00:00.000Z | 2026-12-14T05:00:00.000Z | futures | Crypto.com | ZETAUSD-PERP | taker_buy_sell_usd | — | 2026-12-13T03:00:00Z | 2026-12-14T04:59:00Z | 1560 | 0 | 0 | 0 | 0 | 0 |
| ZETA | 2026-12-13T03:00:00.000Z | 2026-12-14T05:00:00.000Z | futures | Crypto.com | ZETAUSD-PERP | orderbook_ask_bids | range=1 | — | — | 0 | 2 | 0 | 0 | 0 | 0 |
| ZETA | 2026-12-13T03:00:00.000Z | 2026-12-14T05:00:00.000Z | futures | Crypto.com | ZETAUSD-PERP | orderbook_ask_bids | range=2 | — | — | 0 | 2 | 0 | 0 | 0 | 0 |
| ZETA | 2026-12-13T03:00:00.000Z | 2026-12-14T05:00:00.000Z | futures | Crypto.com | ZETAUSD-PERP | orderbook_ask_bids | range=5 | — | — | 0 | 2 | 0 | 0 | 0 | 0 |
| ZETA | 2026-12-13T03:00:00.000Z | 2026-12-14T05:00:00.000Z | futures | Crypto.com | ZETAUSD-PERP | orderbook_ask_bids | range=10 | — | — | 0 | 2 | 0 | 0 | 0 | 0 |
| ZETA | 2026-12-13T03:00:00.000Z | 2026-12-14T05:00:00.000Z | futures | Crypto.com | ZETAUSD-PERP | large_limit_order_history | state=2 | — | — | 0 | 1 | 0 | 0 | 0 | 0 |
| ZETA | 2026-12-13T03:00:00.000Z | 2026-12-14T05:00:00.000Z | futures | Crypto.com | ZETAUSD-PERP | large_limit_order_history | state=3 | — | — | 0 | 1 | 0 | 0 | 0 | 0 |
| ZETA | 2026-12-13T03:00:00.000Z | 2026-12-14T05:00:00.000Z | futures | Gate | ZETA_USDT | price_ohlc | — | 2026-12-13T03:00:00Z | 2026-12-14T04:59:00Z | 1560 | 0 | 0 | 0 | 0 | 0 |
| ZETA | 2026-12-13T03:00:00.000Z | 2026-12-14T05:00:00.000Z | futures | Gate | ZETA_USDT | open_interest_ohlc_usd | — | 2026-12-13T03:00:00Z | 2026-12-14T04:59:00Z | 1560 | 0 | 0 | 0 | 0 | 0 |
| ZETA | 2026-12-13T03:00:00.000Z | 2026-12-14T05:00:00.000Z | futures | Gate | ZETA_USDT | liquidation_usd | — | 2026-12-13T03:00:00Z | 2026-12-14T04:59:00Z | 1560 | 0 | 0 | 0 | 0 | 0 |
| ZETA | 2026-12-13T03:00:00.000Z | 2026-12-14T05:00:00.000Z | futures | Gate | ZETA_USDT | taker_buy_sell_usd | — | 2026-12-13T03:00:00Z | 2026-12-14T04:59:00Z | 1560 | 0 | 0 | 0 | 0 | 0 |
| ZETA | 2026-12-13T03:00:00.000Z | 2026-12-14T05:00:00.000Z | futures | Gate | ZETA_USDT | orderbook_ask_bids | range=1 | 2026-12-13T03:00:00Z | 2026-12-14T04:59:00Z | 1560 | 0 | 0 | 0 | 0 | 0 |
| ZETA | 2026-12-13T03:00:00.000Z | 2026-12-14T05:00:00.000Z | futures | Gate | ZETA_USDT | orderbook_ask_bids | range=2 | 2026-12-13T03:00:00Z | 2026-12-14T04:59:00Z | 1560 | 0 | 0 | 0 | 0 | 0 |
| ZETA | 2026-12-13T03:00:00.000Z | 2026-12-14T05:00:00.000Z | futures | Gate | ZETA_USDT | orderbook_ask_bids | range=5 | 2026-12-13T03:00:00Z | 2026-12-14T04:59:00Z | 1560 | 0 | 0 | 0 | 0 | 0 |
| ZETA | 2026-12-13T03:00:00.000Z | 2026-12-14T05:00:00.000Z | futures | Gate | ZETA_USDT | orderbook_ask_bids | range=10 | 2026-12-13T03:00:00Z | 2026-12-14T04:59:00Z | 1560 | 0 | 0 | 0 | 0 | 0 |
| ZETA | 2026-12-13T03:00:00.000Z | 2026-12-14T05:00:00.000Z | futures | Gate | ZETA_USDT | large_limit_order_history | state=2 | — | — | 0 | 1 | 0 | 0 | 0 | 0 |
| ZETA | 2026-12-13T03:00:00.000Z | 2026-12-14T05:00:00.000Z | futures | Gate | ZETA_USDT | large_limit_order_history | state=3 | — | — | 0 | 1 | 0 | 0 | 0 | 0 |
| ZETA | 2026-12-13T03:00:00.000Z | 2026-12-14T05:00:00.000Z | futures | Hotcoin | ZETAUSDT | price_ohlc | — | 2026-12-13T03:00:00Z | 2026-12-14T04:59:00Z | 1560 | 0 | 0 | 0 | 0 | 0 |
| ZETA | 2026-12-13T03:00:00.000Z | 2026-12-14T05:00:00.000Z | futures | Hotcoin | ZETAUSDT | open_interest_ohlc_usd | — | 2026-12-13T03:00:00Z | 2026-12-14T04:59:00Z | 1560 | 0 | 0 | 0 | 0 | 0 |
| ZETA | 2026-12-13T03:00:00.000Z | 2026-12-14T05:00:00.000Z | futures | Hotcoin | ZETAUSDT | liquidation_usd | — | 2026-12-13T03:00:00Z | 2026-12-14T04:59:00Z | 1560 | 0 | 0 | 0 | 0 | 0 |
| ZETA | 2026-12-13T03:00:00.000Z | 2026-12-14T05:00:00.000Z | futures | Hotcoin | ZETAUSDT | taker_buy_sell_usd | — | 2026-12-13T03:00:00Z | 2026-12-14T04:59:00Z | 1560 | 0 | 0 | 0 | 0 | 0 |
| ZETA | 2026-12-13T03:00:00.000Z | 2026-12-14T05:00:00.000Z | futures | Hotcoin | ZETAUSDT | orderbook_ask_bids | range=1 | — | — | 0 | 2 | 0 | 0 | 0 | 0 |
| ZETA | 2026-12-13T03:00:00.000Z | 2026-12-14T05:00:00.000Z | futures | Hotcoin | ZETAUSDT | orderbook_ask_bids | range=2 | — | — | 0 | 2 | 0 | 0 | 0 | 0 |
| ZETA | 2026-12-13T03:00:00.000Z | 2026-12-14T05:00:00.000Z | futures | Hotcoin | ZETAUSDT | orderbook_ask_bids | range=5 | — | — | 0 | 2 | 0 | 0 | 0 | 0 |
| ZETA | 2026-12-13T03:00:00.000Z | 2026-12-14T05:00:00.000Z | futures | Hotcoin | ZETAUSDT | orderbook_ask_bids | range=10 | — | — | 0 | 2 | 0 | 0 | 0 | 0 |
| ZETA | 2026-12-13T03:00:00.000Z | 2026-12-14T05:00:00.000Z | futures | Hotcoin | ZETAUSDT | large_limit_order_history | state=2 | — | — | 0 | 1 | 0 | 0 | 0 | 0 |
| ZETA | 2026-12-13T03:00:00.000Z | 2026-12-14T05:00:00.000Z | futures | Hotcoin | ZETAUSDT | large_limit_order_history | state=3 | — | — | 0 | 1 | 0 | 0 | 0 | 0 |
| ZETA | 2026-12-13T03:00:00.000Z | 2026-12-14T05:00:00.000Z | futures | Hyperliquid | ZETA-USD | price_ohlc | — | 2026-12-13T03:00:00Z | 2026-12-14T04:59:00Z | 1559 | 0 | 0 | 0 | 0 | 0 |
| ZETA | 2026-12-13T03:00:00.000Z | 2026-12-14T05:00:00.000Z | futures | Hyperliquid | ZETA-USD | open_interest_ohlc_usd | — | 2026-12-13T03:00:00Z | 2026-12-14T04:59:00Z | 1560 | 0 | 0 | 0 | 0 | 0 |
| ZETA | 2026-12-13T03:00:00.000Z | 2026-12-14T05:00:00.000Z | futures | Hyperliquid | ZETA-USD | liquidation_usd | — | 2026-12-13T03:00:00Z | 2026-12-14T04:59:00Z | 1560 | 0 | 0 | 0 | 0 | 0 |
| ZETA | 2026-12-13T03:00:00.000Z | 2026-12-14T05:00:00.000Z | futures | Hyperliquid | ZETA-USD | taker_buy_sell_usd | — | 2026-12-13T03:00:00Z | 2026-12-14T04:59:00Z | 1560 | 0 | 0 | 0 | 0 | 0 |
| ZETA | 2026-12-13T03:00:00.000Z | 2026-12-14T05:00:00.000Z | futures | Hyperliquid | ZETA-USD | orderbook_ask_bids | range=1 | 2026-12-13T03:00:00Z | 2026-12-14T04:59:00Z | 1560 | 0 | 0 | 0 | 0 | 0 |
| ZETA | 2026-12-13T03:00:00.000Z | 2026-12-14T05:00:00.000Z | futures | Hyperliquid | ZETA-USD | orderbook_ask_bids | range=2 | 2026-12-13T03:00:00Z | 2026-12-14T04:59:00Z | 1560 | 0 | 0 | 0 | 0 | 0 |
| ZETA | 2026-12-13T03:00:00.000Z | 2026-12-14T05:00:00.000Z | futures | Hyperliquid | ZETA-USD | orderbook_ask_bids | range=5 | 2026-12-13T03:00:00Z | 2026-12-14T04:59:00Z | 1560 | 0 | 0 | 0 | 0 | 0 |
| ZETA | 2026-12-13T03:00:00.000Z | 2026-12-14T05:00:00.000Z | futures | Hyperliquid | ZETA-USD | orderbook_ask_bids | range=10 | 2026-12-13T03:00:00Z | 2026-12-14T04:59:00Z | 1560 | 0 | 0 | 0 | 0 | 0 |
| ZETA | 2026-12-13T03:00:00.000Z | 2026-12-14T05:00:00.000Z | futures | Hyperliquid | ZETA-USD | large_limit_order_history | state=2 | — | — | 0 | 1 | 0 | 0 | 0 | 0 |
| ZETA | 2026-12-13T03:00:00.000Z | 2026-12-14T05:00:00.000Z | futures | Hyperliquid | ZETA-USD | large_limit_order_history | state=3 | 2026-12-13T08:16:59Z | 2026-12-14T04:58:13Z | 1308 | 0 | 0 | 0 | 0 | 0 |
| ZETA | 2026-12-13T03:00:00.000Z | 2026-12-14T05:00:00.000Z | futures | KuCoin | ZETAUSDTM | price_ohlc | — | 2026-12-13T03:00:00Z | 2026-12-14T04:59:00Z | 1560 | 0 | 0 | 0 | 0 | 0 |
| ZETA | 2026-12-13T03:00:00.000Z | 2026-12-14T05:00:00.000Z | futures | KuCoin | ZETAUSDTM | open_interest_ohlc_usd | — | 2026-12-13T03:00:00Z | 2026-12-14T04:59:00Z | 1560 | 0 | 0 | 0 | 0 | 0 |
| ZETA | 2026-12-13T03:00:00.000Z | 2026-12-14T05:00:00.000Z | futures | KuCoin | ZETAUSDTM | liquidation_usd | — | 2026-12-13T03:00:00Z | 2026-12-14T04:59:00Z | 1560 | 0 | 0 | 0 | 0 | 0 |
| ZETA | 2026-12-13T03:00:00.000Z | 2026-12-14T05:00:00.000Z | futures | KuCoin | ZETAUSDTM | taker_buy_sell_usd | — | 2026-12-13T03:00:00Z | 2026-12-14T04:59:00Z | 1560 | 0 | 0 | 0 | 0 | 0 |
| ZETA | 2026-12-13T03:00:00.000Z | 2026-12-14T05:00:00.000Z | futures | KuCoin | ZETAUSDTM | orderbook_ask_bids | range=1 | 2026-12-13T03:00:00Z | 2026-12-14T04:59:00Z | 1560 | 0 | 0 | 0 | 0 | 0 |
| ZETA | 2026-12-13T03:00:00.000Z | 2026-12-14T05:00:00.000Z | futures | KuCoin | ZETAUSDTM | orderbook_ask_bids | range=2 | 2026-12-13T03:00:00Z | 2026-12-14T04:59:00Z | 1560 | 0 | 0 | 0 | 0 | 0 |
| ZETA | 2026-12-13T03:00:00.000Z | 2026-12-14T05:00:00.000Z | futures | KuCoin | ZETAUSDTM | orderbook_ask_bids | range=5 | 2026-12-13T03:00:00Z | 2026-12-14T04:59:00Z | 1560 | 0 | 0 | 0 | 0 | 0 |
| ZETA | 2026-12-13T03:00:00.000Z | 2026-12-14T05:00:00.000Z | futures | KuCoin | ZETAUSDTM | orderbook_ask_bids | range=10 | 2026-12-13T03:00:00Z | 2026-12-14T04:59:00Z | 1560 | 0 | 0 | 0 | 0 | 0 |
| ZETA | 2026-12-13T03:00:00.000Z | 2026-12-14T05:00:00.000Z | futures | KuCoin | ZETAUSDTM | large_limit_order_history | state=2 | — | — | 0 | 1 | 0 | 0 | 0 | 0 |
| ZETA | 2026-12-13T03:00:00.000Z | 2026-12-14T05:00:00.000Z | futures | KuCoin | ZETAUSDTM | large_limit_order_history | state=3 | — | — | 0 | 1 | 0 | 0 | 0 | 0 |
| ZETA | 2026-12-13T03:00:00.000Z | 2026-12-14T05:00:00.000Z | futures | LBank | ZETAUSDT | price_ohlc | — | 2026-12-13T03:00:00Z | 2026-12-14T04:59:00Z | 1560 | 0 | 0 | 0 | 0 | 0 |
| ZETA | 2026-12-13T03:00:00.000Z | 2026-12-14T05:00:00.000Z | futures | LBank | ZETAUSDT | open_interest_ohlc_usd | — | 2026-12-13T03:00:00Z | 2026-12-14T04:59:00Z | 1560 | 0 | 0 | 0 | 0 | 0 |
| ZETA | 2026-12-13T03:00:00.000Z | 2026-12-14T05:00:00.000Z | futures | LBank | ZETAUSDT | liquidation_usd | — | 2026-12-13T03:00:00Z | 2026-12-14T04:59:00Z | 1560 | 0 | 0 | 0 | 0 | 0 |
| ZETA | 2026-12-13T03:00:00.000Z | 2026-12-14T05:00:00.000Z | futures | LBank | ZETAUSDT | taker_buy_sell_usd | — | 2026-12-13T03:00:00Z | 2026-12-14T04:59:00Z | 1560 | 0 | 0 | 0 | 0 | 0 |
| ZETA | 2026-12-13T03:00:00.000Z | 2026-12-14T05:00:00.000Z | futures | LBank | ZETAUSDT | orderbook_ask_bids | range=1 | 2026-12-13T03:00:00Z | 2026-12-14T04:59:00Z | 1560 | 0 | 0 | 0 | 0 | 0 |
| ZETA | 2026-12-13T03:00:00.000Z | 2026-12-14T05:00:00.000Z | futures | LBank | ZETAUSDT | orderbook_ask_bids | range=2 | 2026-12-13T03:00:00Z | 2026-12-14T04:59:00Z | 1560 | 0 | 0 | 0 | 0 | 0 |
| ZETA | 2026-12-13T03:00:00.000Z | 2026-12-14T05:00:00.000Z | futures | LBank | ZETAUSDT | orderbook_ask_bids | range=5 | 2026-12-13T03:00:00Z | 2026-12-14T04:59:00Z | 1560 | 0 | 0 | 0 | 0 | 0 |
| ZETA | 2026-12-13T03:00:00.000Z | 2026-12-14T05:00:00.000Z | futures | LBank | ZETAUSDT | orderbook_ask_bids | range=10 | 2026-12-13T03:00:00Z | 2026-12-14T04:59:00Z | 1560 | 0 | 0 | 0 | 0 | 0 |
| ZETA | 2026-12-13T03:00:00.000Z | 2026-12-14T05:00:00.000Z | futures | LBank | ZETAUSDT | large_limit_order_history | state=2 | — | — | 0 | 1 | 0 | 0 | 0 | 0 |
| ZETA | 2026-12-13T03:00:00.000Z | 2026-12-14T05:00:00.000Z | futures | LBank | ZETAUSDT | large_limit_order_history | state=3 | 2026-12-13T03:00:18Z | 2026-12-14T04:59:53Z | 11943 | 0 | 0 | 0 | 0 | 0 |
| ZETA | 2026-12-13T03:00:00.000Z | 2026-12-14T05:00:00.000Z | futures | MEXC | ZETA_USDT | price_ohlc | — | 2026-12-13T03:00:00Z | 2026-12-14T04:59:00Z | 1560 | 0 | 0 | 0 | 0 | 0 |
| ZETA | 2026-12-13T03:00:00.000Z | 2026-12-14T05:00:00.000Z | futures | MEXC | ZETA_USDT | open_interest_ohlc_usd | — | 2026-12-13T03:00:00Z | 2026-12-14T04:59:00Z | 1560 | 0 | 0 | 0 | 0 | 0 |
| ZETA | 2026-12-13T03:00:00.000Z | 2026-12-14T05:00:00.000Z | futures | MEXC | ZETA_USDT | liquidation_usd | — | 2026-12-13T03:00:00Z | 2026-12-14T04:59:00Z | 1560 | 0 | 0 | 0 | 0 | 0 |
| ZETA | 2026-12-13T03:00:00.000Z | 2026-12-14T05:00:00.000Z | futures | MEXC | ZETA_USDT | taker_buy_sell_usd | — | 2026-12-13T03:00:00Z | 2026-12-14T04:59:00Z | 1560 | 0 | 0 | 0 | 0 | 0 |
| ZETA | 2026-12-13T03:00:00.000Z | 2026-12-14T05:00:00.000Z | futures | MEXC | ZETA_USDT | orderbook_ask_bids | range=1 | 2026-12-13T03:00:00Z | 2026-12-14T04:59:00Z | 1560 | 0 | 0 | 0 | 0 | 0 |
| ZETA | 2026-12-13T03:00:00.000Z | 2026-12-14T05:00:00.000Z | futures | MEXC | ZETA_USDT | orderbook_ask_bids | range=2 | 2026-12-13T03:00:00Z | 2026-12-14T04:59:00Z | 1560 | 0 | 0 | 0 | 0 | 0 |
| ZETA | 2026-12-13T03:00:00.000Z | 2026-12-14T05:00:00.000Z | futures | MEXC | ZETA_USDT | orderbook_ask_bids | range=5 | 2026-12-13T03:00:00Z | 2026-12-14T04:59:00Z | 1560 | 0 | 0 | 0 | 0 | 0 |
| ZETA | 2026-12-13T03:00:00.000Z | 2026-12-14T05:00:00.000Z | futures | MEXC | ZETA_USDT | orderbook_ask_bids | range=10 | 2026-12-13T03:00:00Z | 2026-12-14T04:59:00Z | 1560 | 0 | 0 | 0 | 0 | 0 |
| ZETA | 2026-12-13T03:00:00.000Z | 2026-12-14T05:00:00.000Z | futures | MEXC | ZETA_USDT | large_limit_order_history | state=2 | — | — | 0 | 1 | 0 | 0 | 0 | 0 |
| ZETA | 2026-12-13T03:00:00.000Z | 2026-12-14T05:00:00.000Z | futures | MEXC | ZETA_USDT | large_limit_order_history | state=3 | 2026-12-13T03:00:17Z | 2026-12-14T04:59:51Z | 13543 | 0 | 0 | 0 | 0 | 0 |
| ZETA | 2026-12-13T03:00:00.000Z | 2026-12-14T05:00:00.000Z | futures | OKX | ZETA-USDT-SWAP | price_ohlc | — | 2026-12-13T03:00:00Z | 2026-12-14T04:59:00Z | 1560 | 0 | 0 | 0 | 0 | 0 |
| ZETA | 2026-12-13T03:00:00.000Z | 2026-12-14T05:00:00.000Z | futures | OKX | ZETA-USDT-SWAP | open_interest_ohlc_usd | — | 2026-12-13T03:00:00Z | 2026-12-14T04:59:00Z | 1560 | 0 | 0 | 0 | 0 | 0 |
| ZETA | 2026-12-13T03:00:00.000Z | 2026-12-14T05:00:00.000Z | futures | OKX | ZETA-USDT-SWAP | liquidation_usd | — | 2026-12-13T03:00:00Z | 2026-12-14T04:59:00Z | 1560 | 0 | 0 | 0 | 0 | 0 |
| ZETA | 2026-12-13T03:00:00.000Z | 2026-12-14T05:00:00.000Z | futures | OKX | ZETA-USDT-SWAP | taker_buy_sell_usd | — | 2026-12-13T03:00:00Z | 2026-12-14T04:59:00Z | 1560 | 0 | 0 | 0 | 0 | 0 |
| ZETA | 2026-12-13T03:00:00.000Z | 2026-12-14T05:00:00.000Z | futures | OKX | ZETA-USDT-SWAP | orderbook_ask_bids | range=1 | 2026-12-13T03:00:00Z | 2026-12-14T04:59:00Z | 1560 | 0 | 0 | 0 | 0 | 0 |
| ZETA | 2026-12-13T03:00:00.000Z | 2026-12-14T05:00:00.000Z | futures | OKX | ZETA-USDT-SWAP | orderbook_ask_bids | range=2 | 2026-12-13T03:00:00Z | 2026-12-14T04:59:00Z | 1560 | 0 | 0 | 0 | 0 | 0 |
| ZETA | 2026-12-13T03:00:00.000Z | 2026-12-14T05:00:00.000Z | futures | OKX | ZETA-USDT-SWAP | orderbook_ask_bids | range=5 | 2026-12-13T03:00:00Z | 2026-12-14T04:59:00Z | 1560 | 0 | 0 | 0 | 0 | 0 |
| ZETA | 2026-12-13T03:00:00.000Z | 2026-12-14T05:00:00.000Z | futures | OKX | ZETA-USDT-SWAP | orderbook_ask_bids | range=10 | 2026-12-13T03:00:00Z | 2026-12-14T04:59:00Z | 1560 | 0 | 0 | 0 | 0 | 0 |
| ZETA | 2026-12-13T03:00:00.000Z | 2026-12-14T05:00:00.000Z | futures | OKX | ZETA-USDT-SWAP | large_limit_order_history | state=2 | — | — | 0 | 1 | 0 | 0 | 0 | 0 |
| ZETA | 2026-12-13T03:00:00.000Z | 2026-12-14T05:00:00.000Z | futures | OKX | ZETA-USDT-SWAP | large_limit_order_history | state=3 | — | — | 0 | 1 | 0 | 0 | 0 | 0 |
| ZETA | 2026-12-13T03:00:00.000Z | 2026-12-14T05:00:00.000Z | futures | WhiteBIT | ZETA_PERP | price_ohlc | — | 2026-12-13T03:00:00Z | 2026-12-14T04:59:00Z | 1560 | 0 | 0 | 0 | 0 | 0 |
| ZETA | 2026-12-13T03:00:00.000Z | 2026-12-14T05:00:00.000Z | futures | WhiteBIT | ZETA_PERP | open_interest_ohlc_usd | — | 2026-12-13T03:00:00Z | 2026-12-14T04:59:00Z | 1560 | 0 | 0 | 0 | 0 | 0 |
| ZETA | 2026-12-13T03:00:00.000Z | 2026-12-14T05:00:00.000Z | futures | WhiteBIT | ZETA_PERP | liquidation_usd | — | 2026-12-13T03:00:00Z | 2026-12-14T04:59:00Z | 1560 | 0 | 0 | 0 | 0 | 0 |
| ZETA | 2026-12-13T03:00:00.000Z | 2026-12-14T05:00:00.000Z | futures | WhiteBIT | ZETA_PERP | taker_buy_sell_usd | — | 2026-12-13T03:00:00Z | 2026-12-14T04:59:00Z | 1560 | 0 | 0 | 0 | 0 | 0 |
| ZETA | 2026-12-13T03:00:00.000Z | 2026-12-14T05:00:00.000Z | futures | WhiteBIT | ZETA_PERP | orderbook_ask_bids | range=1 | 2026-12-13T03:00:00Z | 2026-12-14T04:59:00Z | 1560 | 0 | 0 | 0 | 0 | 0 |
| ZETA | 2026-12-13T03:00:00.000Z | 2026-12-14T05:00:00.000Z | futures | WhiteBIT | ZETA_PERP | orderbook_ask_bids | range=2 | 2026-12-13T03:00:00Z | 2026-12-14T04:59:00Z | 1560 | 0 | 0 | 0 | 0 | 0 |
| ZETA | 2026-12-13T03:00:00.000Z | 2026-12-14T05:00:00.000Z | futures | WhiteBIT | ZETA_PERP | orderbook_ask_bids | range=5 | 2026-12-13T03:00:00Z | 2026-12-14T04:59:00Z | 1560 | 0 | 0 | 0 | 0 | 0 |
| ZETA | 2026-12-13T03:00:00.000Z | 2026-12-14T05:00:00.000Z | futures | WhiteBIT | ZETA_PERP | orderbook_ask_bids | range=10 | 2026-12-13T03:00:00Z | 2026-12-14T04:59:00Z | 1560 | 0 | 0 | 0 | 0 | 0 |
| ZETA | 2026-12-13T03:00:00.000Z | 2026-12-14T05:00:00.000Z | futures | WhiteBIT | ZETA_PERP | large_limit_order_history | state=2 | — | — | 0 | 1 | 0 | 0 | 0 | 0 |
| ZETA | 2026-12-13T03:00:00.000Z | 2026-12-14T05:00:00.000Z | futures | WhiteBIT | ZETA_PERP | large_limit_order_history | state=3 | 2026-12-13T12:41:26Z | 2026-12-14T00:28:43Z | 3 | 0 | 0 | 0 | 0 | 0 |
| ZETA | 2026-12-13T03:00:00.000Z | 2026-12-14T05:00:00.000Z | spot | Binance Alpha | ZETA_USDC | price_ohlc | — | 2026-12-13T17:46:00Z | 2026-12-14T04:59:00Z | 526 | 0 | 0 | 0 | 0 | 0 |
| ZETA | 2026-12-13T03:00:00.000Z | 2026-12-14T05:00:00.000Z | spot | Binance Alpha | ZETA_USDC | taker_buy_sell_usd | — | 2026-12-13T17:46:00Z | 2026-12-14T01:33:00Z | 6 | 0 | 0 | 0 | 0 | 0 |
| ZETA | 2026-12-13T03:00:00.000Z | 2026-12-14T05:00:00.000Z | spot | Binance Alpha | ZETA_USDC | orderbook_ask_bids | range=1 | — | — | 0 | 2 | 0 | 0 | 0 | 0 |
| ZETA | 2026-12-13T03:00:00.000Z | 2026-12-14T05:00:00.000Z | spot | Binance Alpha | ZETA_USDC | orderbook_ask_bids | range=2 | — | — | 0 | 2 | 0 | 0 | 0 | 0 |
| ZETA | 2026-12-13T03:00:00.000Z | 2026-12-14T05:00:00.000Z | spot | Binance Alpha | ZETA_USDC | orderbook_ask_bids | range=5 | — | — | 0 | 2 | 0 | 0 | 0 | 0 |
| ZETA | 2026-12-13T03:00:00.000Z | 2026-12-14T05:00:00.000Z | spot | Binance Alpha | ZETA_USDC | orderbook_ask_bids | range=10 | — | — | 0 | 2 | 0 | 0 | 0 | 0 |
| ZETA | 2026-12-13T03:00:00.000Z | 2026-12-14T05:00:00.000Z | spot | Binance Alpha | ZETA_USDC | large_limit_order_history | state=2 | — | — | 0 | 1 | 0 | 0 | 0 | 0 |
| ZETA | 2026-12-13T03:00:00.000Z | 2026-12-14T05:00:00.000Z | spot | Binance Alpha | ZETA_USDC | large_limit_order_history | state=3 | — | — | 0 | 1 | 0 | 0 | 0 | 0 |
| ZETA | 2026-12-13T03:00:00.000Z | 2026-12-14T05:00:00.000Z | spot | Binance Alpha | ZETA_USDT | price_ohlc | — | 2026-12-13T03:36:00Z | 2026-12-14T04:59:00Z | 1491 | 0 | 0 | 0 | 0 | 0 |
| ZETA | 2026-12-13T03:00:00.000Z | 2026-12-14T05:00:00.000Z | spot | Binance Alpha | ZETA_USDT | taker_buy_sell_usd | — | 2026-12-13T03:36:00Z | 2026-12-14T04:32:00Z | 89 | 0 | 0 | 0 | 0 | 0 |
| ZETA | 2026-12-13T03:00:00.000Z | 2026-12-14T05:00:00.000Z | spot | Binance Alpha | ZETA_USDT | orderbook_ask_bids | range=1 | — | — | 0 | 2 | 0 | 0 | 0 | 0 |
| ZETA | 2026-12-13T03:00:00.000Z | 2026-12-14T05:00:00.000Z | spot | Binance Alpha | ZETA_USDT | orderbook_ask_bids | range=2 | — | — | 0 | 2 | 0 | 0 | 0 | 0 |
| ZETA | 2026-12-13T03:00:00.000Z | 2026-12-14T05:00:00.000Z | spot | Binance Alpha | ZETA_USDT | orderbook_ask_bids | range=5 | — | — | 0 | 2 | 0 | 0 | 0 | 0 |
| ZETA | 2026-12-13T03:00:00.000Z | 2026-12-14T05:00:00.000Z | spot | Binance Alpha | ZETA_USDT | orderbook_ask_bids | range=10 | — | — | 0 | 2 | 0 | 0 | 0 | 0 |
| ZETA | 2026-12-13T03:00:00.000Z | 2026-12-14T05:00:00.000Z | spot | Binance Alpha | ZETA_USDT | large_limit_order_history | state=2 | — | — | 0 | 1 | 0 | 0 | 0 | 0 |
| ZETA | 2026-12-13T03:00:00.000Z | 2026-12-14T05:00:00.000Z | spot | Binance Alpha | ZETA_USDT | large_limit_order_history | state=3 | — | — | 0 | 1 | 0 | 0 | 0 | 0 |
| ZETA | 2026-12-13T03:00:00.000Z | 2026-12-14T05:00:00.000Z | spot | Bitget | ZETAUSDT | price_ohlc | — | 2026-12-13T03:00:00Z | 2026-12-14T04:59:00Z | 1560 | 0 | 0 | 0 | 0 | 0 |
| ZETA | 2026-12-13T03:00:00.000Z | 2026-12-14T05:00:00.000Z | spot | Bitget | ZETAUSDT | taker_buy_sell_usd | — | 2026-12-13T03:00:00Z | 2026-12-14T04:59:00Z | 901 | 0 | 0 | 0 | 0 | 0 |
| ZETA | 2026-12-13T03:00:00.000Z | 2026-12-14T05:00:00.000Z | spot | Bitget | ZETAUSDT | orderbook_ask_bids | range=1 | 2026-12-13T03:00:00Z | 2026-12-14T04:59:00Z | 1560 | 0 | 0 | 0 | 0 | 0 |
| ZETA | 2026-12-13T03:00:00.000Z | 2026-12-14T05:00:00.000Z | spot | Bitget | ZETAUSDT | orderbook_ask_bids | range=2 | 2026-12-13T03:00:00Z | 2026-12-14T04:59:00Z | 1560 | 0 | 0 | 0 | 0 | 0 |
| ZETA | 2026-12-13T03:00:00.000Z | 2026-12-14T05:00:00.000Z | spot | Bitget | ZETAUSDT | orderbook_ask_bids | range=5 | 2026-12-13T03:00:00Z | 2026-12-14T04:59:00Z | 1560 | 0 | 0 | 0 | 0 | 0 |
| ZETA | 2026-12-13T03:00:00.000Z | 2026-12-14T05:00:00.000Z | spot | Bitget | ZETAUSDT | orderbook_ask_bids | range=10 | 2026-12-13T03:00:00Z | 2026-12-14T04:59:00Z | 1560 | 0 | 0 | 0 | 0 | 0 |
| ZETA | 2026-12-13T03:00:00.000Z | 2026-12-14T05:00:00.000Z | spot | Bitget | ZETAUSDT | large_limit_order_history | state=2 | — | — | 0 | 1 | 0 | 0 | 0 | 0 |
| ZETA | 2026-12-13T03:00:00.000Z | 2026-12-14T05:00:00.000Z | spot | Bitget | ZETAUSDT | large_limit_order_history | state=3 | — | — | 0 | 1 | 0 | 0 | 0 | 0 |
| ZETA | 2026-12-13T03:00:00.000Z | 2026-12-14T05:00:00.000Z | spot | Bybit | ZETAUSDT | price_ohlc | — | 2026-12-13T03:00:00Z | 2026-12-14T04:59:00Z | 1560 | 0 | 0 | 0 | 0 | 0 |
| ZETA | 2026-12-13T03:00:00.000Z | 2026-12-14T05:00:00.000Z | spot | Bybit | ZETAUSDT | taker_buy_sell_usd | — | 2026-12-13T03:00:00Z | 2026-12-14T04:59:00Z | 1013 | 0 | 0 | 0 | 0 | 0 |
| ZETA | 2026-12-13T03:00:00.000Z | 2026-12-14T05:00:00.000Z | spot | Bybit | ZETAUSDT | orderbook_ask_bids | range=1 | 2026-12-13T03:00:00Z | 2026-12-14T04:59:00Z | 1560 | 0 | 0 | 0 | 0 | 0 |
| ZETA | 2026-12-13T03:00:00.000Z | 2026-12-14T05:00:00.000Z | spot | Bybit | ZETAUSDT | orderbook_ask_bids | range=2 | 2026-12-13T03:00:00Z | 2026-12-14T04:59:00Z | 1560 | 0 | 0 | 0 | 0 | 0 |
| ZETA | 2026-12-13T03:00:00.000Z | 2026-12-14T05:00:00.000Z | spot | Bybit | ZETAUSDT | orderbook_ask_bids | range=5 | 2026-12-13T03:00:00Z | 2026-12-14T04:59:00Z | 1560 | 0 | 0 | 0 | 0 | 0 |
| ZETA | 2026-12-13T03:00:00.000Z | 2026-12-14T05:00:00.000Z | spot | Bybit | ZETAUSDT | orderbook_ask_bids | range=10 | 2026-12-13T03:00:00Z | 2026-12-14T04:59:00Z | 1560 | 0 | 0 | 0 | 0 | 0 |
| ZETA | 2026-12-13T03:00:00.000Z | 2026-12-14T05:00:00.000Z | spot | Bybit | ZETAUSDT | large_limit_order_history | state=2 | — | — | 0 | 1 | 0 | 0 | 0 | 0 |
| ZETA | 2026-12-13T03:00:00.000Z | 2026-12-14T05:00:00.000Z | spot | Bybit | ZETAUSDT | large_limit_order_history | state=3 | 2026-12-13T18:44:52Z | 2026-12-13T18:44:52Z | 1 | 0 | 0 | 0 | 0 | 0 |
| ZETA | 2026-12-13T03:00:00.000Z | 2026-12-14T05:00:00.000Z | spot | Coinbase | ZETA-USD | price_ohlc | — | 2026-12-13T03:00:00Z | 2026-12-14T04:59:00Z | 1560 | 0 | 0 | 0 | 0 | 0 |
| ZETA | 2026-12-13T03:00:00.000Z | 2026-12-14T05:00:00.000Z | spot | Coinbase | ZETA-USD | taker_buy_sell_usd | — | 2026-12-13T03:00:00Z | 2026-12-14T04:57:00Z | 469 | 0 | 0 | 0 | 0 | 0 |
| ZETA | 2026-12-13T03:00:00.000Z | 2026-12-14T05:00:00.000Z | spot | Coinbase | ZETA-USD | orderbook_ask_bids | range=1 | 2026-12-13T03:00:00Z | 2026-12-14T04:59:00Z | 1560 | 0 | 0 | 0 | 0 | 0 |
| ZETA | 2026-12-13T03:00:00.000Z | 2026-12-14T05:00:00.000Z | spot | Coinbase | ZETA-USD | orderbook_ask_bids | range=2 | 2026-12-13T03:00:00Z | 2026-12-14T04:59:00Z | 1560 | 0 | 0 | 0 | 0 | 0 |
| ZETA | 2026-12-13T03:00:00.000Z | 2026-12-14T05:00:00.000Z | spot | Coinbase | ZETA-USD | orderbook_ask_bids | range=5 | 2026-12-13T03:00:00Z | 2026-12-14T04:59:00Z | 1560 | 0 | 0 | 0 | 0 | 0 |
| ZETA | 2026-12-13T03:00:00.000Z | 2026-12-14T05:00:00.000Z | spot | Coinbase | ZETA-USD | orderbook_ask_bids | range=10 | 2026-12-13T03:00:00Z | 2026-12-14T04:59:00Z | 1560 | 0 | 0 | 0 | 0 | 0 |
| ZETA | 2026-12-13T03:00:00.000Z | 2026-12-14T05:00:00.000Z | spot | Coinbase | ZETA-USD | large_limit_order_history | state=2 | — | — | 0 | 1 | 0 | 0 | 0 | 0 |
| ZETA | 2026-12-13T03:00:00.000Z | 2026-12-14T05:00:00.000Z | spot | Coinbase | ZETA-USD | large_limit_order_history | state=3 | — | — | 0 | 1 | 0 | 0 | 0 | 0 |
| ZETA | 2026-12-13T03:00:00.000Z | 2026-12-14T05:00:00.000Z | spot | Crypto.com | ZETA_USD | price_ohlc | — | 2026-12-13T10:15:00Z | 2026-12-13T19:39:00Z | 565 | 1 | 0 | 0 | 0 | 0 |
| ZETA | 2026-12-13T03:00:00.000Z | 2026-12-14T05:00:00.000Z | spot | Crypto.com | ZETA_USD | taker_buy_sell_usd | — | 2026-12-13T10:15:00Z | 2026-12-13T12:40:00Z | 2 | 1 | 0 | 0 | 0 | 0 |
| ZETA | 2026-12-13T03:00:00.000Z | 2026-12-14T05:00:00.000Z | spot | Crypto.com | ZETA_USD | orderbook_ask_bids | range=1 | 2026-12-13T10:14:00Z | 2026-12-13T19:39:00Z | 566 | 1 | 0 | 0 | 0 | 0 |
| ZETA | 2026-12-13T03:00:00.000Z | 2026-12-14T05:00:00.000Z | spot | Crypto.com | ZETA_USD | orderbook_ask_bids | range=2 | 2026-12-13T10:14:00Z | 2026-12-13T19:39:00Z | 566 | 1 | 0 | 0 | 0 | 0 |
| ZETA | 2026-12-13T03:00:00.000Z | 2026-12-14T05:00:00.000Z | spot | Crypto.com | ZETA_USD | orderbook_ask_bids | range=5 | 2026-12-13T10:14:00Z | 2026-12-13T19:39:00Z | 566 | 1 | 0 | 0 | 0 | 0 |
| ZETA | 2026-12-13T03:00:00.000Z | 2026-12-14T05:00:00.000Z | spot | Crypto.com | ZETA_USD | orderbook_ask_bids | range=10 | 2026-12-13T10:14:00Z | 2026-12-13T19:39:00Z | 566 | 1 | 0 | 0 | 0 | 0 |
| ZETA | 2026-12-13T03:00:00.000Z | 2026-12-14T05:00:00.000Z | spot | Crypto.com | ZETA_USD | large_limit_order_history | state=2 | — | — | 0 | 1 | 0 | 0 | 0 | 0 |
| ZETA | 2026-12-13T03:00:00.000Z | 2026-12-14T05:00:00.000Z | spot | Crypto.com | ZETA_USD | large_limit_order_history | state=3 | — | — | 0 | 1 | 0 | 0 | 0 | 0 |
| ZETA | 2026-12-13T03:00:00.000Z | 2026-12-14T05:00:00.000Z | spot | Gate | ZETA_USDT | price_ohlc | — | 2026-12-13T03:00:00Z | 2026-12-14T04:59:00Z | 1560 | 0 | 0 | 0 | 0 | 0 |
| ZETA | 2026-12-13T03:00:00.000Z | 2026-12-14T05:00:00.000Z | spot | Gate | ZETA_USDT | taker_buy_sell_usd | — | 2026-12-13T03:00:00Z | 2026-12-14T04:54:00Z | 814 | 0 | 0 | 0 | 0 | 0 |
| ZETA | 2026-12-13T03:00:00.000Z | 2026-12-14T05:00:00.000Z | spot | Gate | ZETA_USDT | orderbook_ask_bids | range=1 | 2026-12-13T03:00:00Z | 2026-12-14T04:59:00Z | 1560 | 0 | 0 | 0 | 0 | 0 |
| ZETA | 2026-12-13T03:00:00.000Z | 2026-12-14T05:00:00.000Z | spot | Gate | ZETA_USDT | orderbook_ask_bids | range=2 | 2026-12-13T03:00:00Z | 2026-12-14T04:59:00Z | 1560 | 0 | 0 | 0 | 0 | 0 |
| ZETA | 2026-12-13T03:00:00.000Z | 2026-12-14T05:00:00.000Z | spot | Gate | ZETA_USDT | orderbook_ask_bids | range=5 | 2026-12-13T03:00:00Z | 2026-12-14T04:59:00Z | 1560 | 0 | 0 | 0 | 0 | 0 |
| ZETA | 2026-12-13T03:00:00.000Z | 2026-12-14T05:00:00.000Z | spot | Gate | ZETA_USDT | orderbook_ask_bids | range=10 | 2026-12-13T03:00:00Z | 2026-12-14T04:59:00Z | 1560 | 0 | 0 | 0 | 0 | 0 |
| ZETA | 2026-12-13T03:00:00.000Z | 2026-12-14T05:00:00.000Z | spot | Gate | ZETA_USDT | large_limit_order_history | state=2 | — | — | 0 | 1 | 0 | 0 | 0 | 0 |
| ZETA | 2026-12-13T03:00:00.000Z | 2026-12-14T05:00:00.000Z | spot | Gate | ZETA_USDT | large_limit_order_history | state=3 | — | — | 0 | 1 | 0 | 0 | 0 | 0 |
| ZETA | 2026-12-13T03:00:00.000Z | 2026-12-14T05:00:00.000Z | spot | Kraken | ZETA/USD | price_ohlc | — | 2026-12-13T03:03:00Z | 2026-12-14T04:59:00Z | 1521 | 0 | 0 | 0 | 0 | 0 |
| ZETA | 2026-12-13T03:00:00.000Z | 2026-12-14T05:00:00.000Z | spot | Kraken | ZETA/USD | taker_buy_sell_usd | — | 2026-12-13T03:03:00Z | 2026-12-14T04:40:00Z | 148 | 0 | 0 | 0 | 0 | 0 |
| ZETA | 2026-12-13T03:00:00.000Z | 2026-12-14T05:00:00.000Z | spot | Kraken | ZETA/USD | orderbook_ask_bids | range=1 | 2026-12-13T03:00:00Z | 2026-12-14T04:59:00Z | 1560 | 0 | 0 | 0 | 0 | 0 |
| ZETA | 2026-12-13T03:00:00.000Z | 2026-12-14T05:00:00.000Z | spot | Kraken | ZETA/USD | orderbook_ask_bids | range=2 | 2026-12-13T03:00:00Z | 2026-12-14T04:59:00Z | 1560 | 0 | 0 | 0 | 0 | 0 |
| ZETA | 2026-12-13T03:00:00.000Z | 2026-12-14T05:00:00.000Z | spot | Kraken | ZETA/USD | orderbook_ask_bids | range=5 | 2026-12-13T03:00:00Z | 2026-12-14T04:59:00Z | 1560 | 0 | 0 | 0 | 0 | 0 |
| ZETA | 2026-12-13T03:00:00.000Z | 2026-12-14T05:00:00.000Z | spot | Kraken | ZETA/USD | orderbook_ask_bids | range=10 | 2026-12-13T03:00:00Z | 2026-12-14T04:59:00Z | 1560 | 0 | 0 | 0 | 0 | 0 |
| ZETA | 2026-12-13T03:00:00.000Z | 2026-12-14T05:00:00.000Z | spot | Kraken | ZETA/USD | large_limit_order_history | state=2 | — | — | 0 | 1 | 0 | 0 | 0 | 0 |
| ZETA | 2026-12-13T03:00:00.000Z | 2026-12-14T05:00:00.000Z | spot | Kraken | ZETA/USD | large_limit_order_history | state=3 | — | — | 0 | 1 | 0 | 0 | 0 | 0 |
| ZETA | 2026-12-13T03:00:00.000Z | 2026-12-14T05:00:00.000Z | spot | OKX | ZETA-USDT | price_ohlc | — | — | — | 0 | 2 | 0 | 0 | 0 | 0 |
| ZETA | 2026-12-13T03:00:00.000Z | 2026-12-14T05:00:00.000Z | spot | OKX | ZETA-USDT | taker_buy_sell_usd | — | — | — | 0 | 2 | 0 | 0 | 0 | 0 |
| ZETA | 2026-12-13T03:00:00.000Z | 2026-12-14T05:00:00.000Z | spot | OKX | ZETA-USDT | orderbook_ask_bids | range=1 | 2026-12-13T03:00:00Z | 2026-12-14T04:59:00Z | 1560 | 0 | 0 | 0 | 0 | 0 |
| ZETA | 2026-12-13T03:00:00.000Z | 2026-12-14T05:00:00.000Z | spot | OKX | ZETA-USDT | orderbook_ask_bids | range=2 | 2026-12-13T03:00:00Z | 2026-12-14T04:59:00Z | 1560 | 0 | 0 | 0 | 0 | 0 |
| ZETA | 2026-12-13T03:00:00.000Z | 2026-12-14T05:00:00.000Z | spot | OKX | ZETA-USDT | orderbook_ask_bids | range=5 | 2026-12-13T03:00:00Z | 2026-12-14T04:59:00Z | 1560 | 0 | 0 | 0 | 0 | 0 |
| ZETA | 2026-12-13T03:00:00.000Z | 2026-12-14T05:00:00.000Z | spot | OKX | ZETA-USDT | orderbook_ask_bids | range=10 | 2026-12-13T03:00:00Z | 2026-12-14T04:59:00Z | 1560 | 0 | 0 | 0 | 0 | 0 |
| ZETA | 2026-12-13T03:00:00.000Z | 2026-12-14T05:00:00.000Z | spot | OKX | ZETA-USDT | large_limit_order_history | state=2 | — | — | 0 | 1 | 0 | 0 | 0 | 0 |
| ZETA | 2026-12-13T03:00:00.000Z | 2026-12-14T05:00:00.000Z | spot | OKX | ZETA-USDT | large_limit_order_history | state=3 | — | — | 0 | 1 | 0 | 0 | 0 | 0 |
| ZETA | 2026-12-13T03:00:00.000Z | 2026-12-14T05:00:00.000Z | spot | Upbit | ZETA-KRW | price_ohlc | — | 2026-12-13T03:00:00Z | 2026-12-14T04:59:00Z | 1560 | 0 | 0 | 0 | 0 | 0 |
| ZETA | 2026-12-13T03:00:00.000Z | 2026-12-14T05:00:00.000Z | spot | Upbit | ZETA-KRW | taker_buy_sell_usd | — | 2026-12-13T03:00:00Z | 2026-12-14T04:57:00Z | 1099 | 0 | 0 | 0 | 0 | 0 |
| ZETA | 2026-12-13T03:00:00.000Z | 2026-12-14T05:00:00.000Z | spot | Upbit | ZETA-KRW | orderbook_ask_bids | range=1 | 2026-12-13T03:00:00Z | 2026-12-14T04:59:00Z | 1560 | 0 | 0 | 0 | 0 | 0 |
| ZETA | 2026-12-13T03:00:00.000Z | 2026-12-14T05:00:00.000Z | spot | Upbit | ZETA-KRW | orderbook_ask_bids | range=2 | 2026-12-13T03:00:00Z | 2026-12-14T04:59:00Z | 1560 | 0 | 0 | 0 | 0 | 0 |
| ZETA | 2026-12-13T03:00:00.000Z | 2026-12-14T05:00:00.000Z | spot | Upbit | ZETA-KRW | orderbook_ask_bids | range=5 | 2026-12-13T03:00:00Z | 2026-12-14T04:59:00Z | 1560 | 0 | 0 | 0 | 0 | 0 |
| ZETA | 2026-12-13T03:00:00.000Z | 2026-12-14T05:00:00.000Z | spot | Upbit | ZETA-KRW | orderbook_ask_bids | range=10 | 2026-12-13T03:00:00Z | 2026-12-14T04:59:00Z | 1560 | 0 | 0 | 0 | 0 | 0 |
| ZETA | 2026-12-13T03:00:00.000Z | 2026-12-14T05:00:00.000Z | spot | Upbit | ZETA-KRW | large_limit_order_history | state=2 | — | — | 0 | 1 | 0 | 0 | 0 | 0 |
| ZETA | 2026-12-13T03:00:00.000Z | 2026-12-14T05:00:00.000Z | spot | Upbit | ZETA-KRW | large_limit_order_history | state=3 | 2026-12-13T04:18:29Z | 2026-12-14T04:41:39Z | 12 | 0 | 0 | 0 | 0 | 0 |
| ZETA | 2026-12-13T03:00:00.000Z | 2026-12-14T05:00:00.000Z | spot | Upbit | ZETA-USDT | price_ohlc | — | — | — | 0 | 2 | 0 | 0 | 0 | 0 |
| ZETA | 2026-12-13T03:00:00.000Z | 2026-12-14T05:00:00.000Z | spot | Upbit | ZETA-USDT | taker_buy_sell_usd | — | — | — | 0 | 2 | 0 | 0 | 0 | 0 |
| ZETA | 2026-12-13T03:00:00.000Z | 2026-12-14T05:00:00.000Z | spot | Upbit | ZETA-USDT | orderbook_ask_bids | range=1 | — | — | 0 | 2 | 0 | 0 | 0 | 0 |
| ZETA | 2026-12-13T03:00:00.000Z | 2026-12-14T05:00:00.000Z | spot | Upbit | ZETA-USDT | orderbook_ask_bids | range=2 | — | — | 0 | 2 | 0 | 0 | 0 | 0 |
| ZETA | 2026-12-13T03:00:00.000Z | 2026-12-14T05:00:00.000Z | spot | Upbit | ZETA-USDT | orderbook_ask_bids | range=5 | — | — | 0 | 2 | 0 | 0 | 0 | 0 |
| ZETA | 2026-12-13T03:00:00.000Z | 2026-12-14T05:00:00.000Z | spot | Upbit | ZETA-USDT | orderbook_ask_bids | range=10 | — | — | 0 | 2 | 0 | 0 | 0 | 0 |
| ZETA | 2026-12-13T03:00:00.000Z | 2026-12-14T05:00:00.000Z | spot | Upbit | ZETA-USDT | large_limit_order_history | state=2 | — | — | 0 | 1 | 0 | 0 | 0 | 0 |
| ZETA | 2026-12-13T03:00:00.000Z | 2026-12-14T05:00:00.000Z | spot | Upbit | ZETA-USDT | large_limit_order_history | state=3 | — | — | 0 | 1 | 0 | 0 | 0 | 0 |
