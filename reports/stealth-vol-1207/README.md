# Stealth volume export — 2026-12-07

## Production query

Executed on the production read replica through `executeSql`:

```sql
SELECT id, symbol, detected_at, entry_price, stop_loss_price,
       decision_metrics->'stealthNeonLevel' AS stealth_neon_level
FROM tracked_signals
WHERE sentiment_key = 'stealth_breakout'
  AND stealth_detection_method LIKE 'neon_level%'
  AND detected_at >= $1::timestamptz
ORDER BY detected_at, id;
```

Bound parameter: `$1 = '2026-12-05T00:00:00Z'`.

The database clock was read with `SELECT now()` and returned `2026-12-07 12:09:46.147621+00`.
The query returned 6 signal rows across 6 symbols. Their breakout candle opens come from `decision_metrics->'stealthNeonLevel'->>'candleOpenAt'`.

## Source calls

For each signal, the exported hourly window is `candleOpenAt - 120 hours` through (but excluding) `candleOpenAt + 4 hours`, using closed 1H bars. UTC timestamp used to exclude the still-open hour: `2026-12-07T12:08:49Z`.

Production CoinGlass volume source (requests made one symbol at a time, with a 1.1-second pause):

```text
GET https://crypto-alt-bullet.replit.app/api/admin/cg-volume-history?symbol=<SYMBOL>&interval=1h&limit=300
Header: X-Admin-Token: [omitted]
```

The response's `futures` and `spot` bar records are retained in `coinglass_1h.csv` as their original compact JSON fields. The request returned 300 rows for each market for every symbol. The CSV includes only the 124 requested hourly bars per signal.

BingX public calls per symbol and venue:

```text
GET https://open-api.bingx.com/openApi/swap/v3/quote/klines?symbol=<SYMBOL>&interval=1h&startTime=<OPEN_MINUS_120H_MS>&endTime=<OPEN_PLUS_4H_MINUS_1_MS>&limit=1000
GET https://open-api.bingx.com/openApi/spot/v2/market/kline?symbol=<SYMBOL>&interval=1h&startTime=<OPEN_MINUS_120H_MS>&endTime=<OPEN_PLUS_4H_MINUS_1_MS>&limit=1000
```

The original BingX candle payload for each included row is retained in `raw_candle_json`. BingX spot returned `100204: symbol is not found` for AVAAI-USDT; no spot candles are present for that symbol. Request URLs, status, row counts, time range, and errors are listed in `source_status.csv`.

Code path used by the live Stealth decision:

```ts
loadStealthHourPair(symbol, breakoutOpen)
// Promise.all([loadClosed1h(symbol, breakoutOpen + 4 * H1, 4), loadIbSeqVolumes(symbol)])
// loadIbSeqVolumes requests LUCY_LONG_BARS + IB_SEQ_BARS + 8 = 131 1H bars:
// getAggFuturesTakerHistory(symbol, bars, { priority: "high", timeoutMs: 20_000, interval: "1h" })
// getAggSpotTakerHistory(symbol, bars, "1h")
```

The collected CoinGlass totals and colors in `coinglass_1h.csv` use those same volume fields: total USD = futures buy + sell + spot buy + sell (spot contributes 0 if absent). Lucy color is calculated with `lucyColour` from `artifacts/api-server/src/lib/abneon-volume-gate.ts` using the current candle and 119 prior hourly totals. Color is populated for the four breakout hours; preceding 120-hour volume rows have blank color.

## Files

Data-row counts exclude the CSV header.

| File | Rows | Time range (UTC) |
|---|---:|---|
| `tracked_signals.csv` | 6 | detected_at: 2026-12-05 16:07:50.548 — 2026-12-07 12:05:52.680 |
| `coinglass_1h.csv` | 744 | 2026-12-01 12:00 — 2026-12-07 11:00 |
| `bingx_1h.csv` | 1,364 | 2026-11-30 12:00 — 2026-12-07 11:00 |
| `source_status.csv` | 18 | source request inventory |

`bingx_1h.csv`: 744 futures candles and 620 spot candles. No database, source code, or schema was changed.
