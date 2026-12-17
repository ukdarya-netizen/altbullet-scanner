# Leader-coin production and market-data export — 2026-12-17

- **Branch:** `leaders-1217`, based on `cab-sync-fixes` at `4ea326467327023ac2d76055e4affe0f8fcb9f1c`
- **Production DB window:** 2026-12-08 00:00:00 UTC inclusive to 2026-12-17T03:38:19.883Z exclusive
- **Market API cutoff:** 2026-12-17T03:38:19.883Z
- **Data commit:** [`82fa42de5f6b06a926d7711ea04e9861369c4f9d`](https://github.com/ukdarya-netizen/altbullet-scanner/commit/82fa42de5f6b06a926d7711ea04e9861369c4f9d)

Production queries were read-only. Database JSONL rows contain every table column (`t.*`). Exported row counts match the grouped `count(*)` results for every ticker and table. No schema or production data was changed.

## Ticker matches

Database matches were collected from the four requested tables; the current BingX contracts response was checked for active symbols and display names. The Chinese name lookup found BingX display name `奶蛙-USDT`, ticker `NAIWA-USDT`.

| Requested name | Database ticker match(es) | Current BingX contract result |
|---|---|---|
| NOT | `NOT-USDT` | `NOT-USDT` |
| CLO | `CLO-USDT` | `CLO-USDT` |
| AGENC | `AGENC-USDT`, `AGENCY-USDT` | `AGENC-USDT`; `AGENCY-USDT` отсутствует в текущем списке BingX |
| 奶蛙 | `NAIWA-USDT` | `NAIWA-USDT` (displayName `奶蛙-USDT`) |
| AEON | `AEON-USDT`, `AEONBSC-USDT` | `AEON-USDT` отсутствует; `AEONBSC-USDT` (displayName `AEON-USDT`) |
| VRAX | `VRAX-USDT` | `VRAX-USDT` |
| EDEN | `OPENEDEN-USDT` | `OPENEDEN-USDT` (displayName `EDEN-USDT`) |
| B2 | `B2-USDT` | `B2-USDT` |
| MONTRA | `MONTRA-USDT` | `MONTRA-USDT` |
| BASED | `BASED-USDT` | `BASED-USDT` |
| SENT | `SENT-USDT` | `SENT-USDT` |

`AEON-USDT` and `AGENCY-USDT` are historical DB symbol matches but are absent from the current BingX contracts list; their raw kline calls returned BingX code `109418`. They remain in the export because they matched the requested DB names. `AGENC-USDT`, `AEONBSC-USDT`, `NAIWA-USDT`, and `OPENEDEN-USDT` have active contract entries.

## Production DB row counts

| Requested name | Ticker(s) | `signals` | `tracked_signals` | `pattern_decision_snapshots` | `scan_reject_log` |
|---|---|---:|---:|---:|---:|
| NOT | `NOT-USDT` | 1 | 0 | 121 | 158 |
| CLO | `CLO-USDT` | 0 | 0 | 126 | 145 |
| AGENC | `AGENC-USDT`, `AGENCY-USDT` | 0 | 0 | 58 | 399 |
| 奶蛙 | `NAIWA-USDT` | 0 | 0 | 378 | 193 |
| AEON | `AEON-USDT`, `AEONBSC-USDT` | 0 | 0 | 108 | 271 |
| VRAX | `VRAX-USDT` | 0 | 0 | 204 | 189 |
| EDEN | `OPENEDEN-USDT` | 1 | 1 | 235 | 158 |
| B2 | `B2-USDT` | 0 | 0 | 118 | 178 |
| MONTRA | `MONTRA-USDT` | 0 | 0 | 233 | 192 |
| BASED | `BASED-USDT` | 1 | 0 | 154 | 109 |
| SENT | `SENT-USDT` | 0 | 0 | 137 | 155 |
| **Total** | **13 symbols** | **3** | **1** | **1,872** | **2,147** |

### SQL used

`$1` is the 13-symbol list: `ARRAY['NOT-USDT', 'CLO-USDT', 'AGENC-USDT', 'AGENCY-USDT', 'NAIWA-USDT', 'AEON-USDT', 'AEONBSC-USDT', 'VRAX-USDT', 'OPENEDEN-USDT', 'B2-USDT', 'MONTRA-USDT', 'BASED-USDT', 'SENT-USDT']`; `$2` is `2026-12-08 00:00:00 UTC`; `$3` is the cutoff above (exclusive). `signals.detected_at` and `tracked_signals.detected_at` are timestamp-without-time-zone columns interpreted as UTC; the other event times are `timestamptz`.

**Count queries (one per table; the matching export count was checked by ticker):**

```sql
SELECT symbol, count(*) AS row_count
FROM public.signals
WHERE symbol = ANY($1::text[])
  AND detected_at >= $2::timestamp
  AND detected_at < $3::timestamp
GROUP BY symbol
ORDER BY symbol;
```

```sql
SELECT symbol, count(*) AS row_count
FROM public.tracked_signals
WHERE symbol = ANY($1::text[])
  AND detected_at >= $2::timestamp
  AND detected_at < $3::timestamp
GROUP BY symbol
ORDER BY symbol;
```

```sql
SELECT symbol, count(*) AS row_count
FROM public.pattern_decision_snapshots
WHERE symbol = ANY($1::text[])
  AND decision_at >= $2::timestamptz
  AND decision_at < $3::timestamptz
GROUP BY symbol
ORDER BY symbol;
```

```sql
SELECT symbol, count(*) AS row_count
FROM public.scan_reject_log
WHERE symbol = ANY($1::text[])
  AND cycle_at >= $2::timestamptz
  AND cycle_at < $3::timestamptz
GROUP BY symbol
ORDER BY symbol;
```

**All-column export query pattern:** the first three tables were paginated by `id` in batches of 50; `scan_reject_log` was fetched per ticker. The JSON aggregate is encoded as base64 only for transport, then each object was written as one JSONL line.

```sql
SELECT encode(convert_to(coalesce(json_agg(t)::text, '[]'), 'UTF8'), 'base64') AS b64
FROM (
  SELECT t.* FROM public.signals t
  WHERE t.symbol = ANY($1::text[])
    AND t.detected_at >= $2::timestamp AND t.detected_at < $3::timestamp
    AND t.id > $4
  ORDER BY t.id LIMIT 50
) t;
```

```sql
SELECT encode(convert_to(coalesce(json_agg(t)::text, '[]'), 'UTF8'), 'base64') AS b64
FROM (
  SELECT t.* FROM public.tracked_signals t
  WHERE t.symbol = ANY($1::text[])
    AND t.detected_at >= $2::timestamp AND t.detected_at < $3::timestamp
    AND t.id > $4
  ORDER BY t.id LIMIT 50
) t;
```

```sql
SELECT encode(convert_to(coalesce(json_agg(t)::text, '[]'), 'UTF8'), 'base64') AS b64
FROM (
  SELECT t.* FROM public.pattern_decision_snapshots t
  WHERE t.symbol = ANY($1::text[])
    AND t.decision_at >= $2::timestamptz AND t.decision_at < $3::timestamptz
    AND t.id > $4
  ORDER BY t.id LIMIT 50
) t;
```

```sql
SELECT encode(convert_to(coalesce(json_agg(t)::text, '[]'), 'UTF8'), 'base64') AS b64
FROM (
  SELECT t.* FROM public.scan_reject_log t
  WHERE t.symbol = $1
    AND t.cycle_at >= $2::timestamptz AND t.cycle_at < $3::timestamptz
  ORDER BY t.id
) t;
```

## Market collection

Coverage contains 287 ticker/series rows. BingX klines and CoinGlass aggregate histories were requested with `limit=1000`, fixed time windows, and pagination that continues across empty pages. The effective start is the later of the requested start and BingX contract `launchTime`; for exchange-specific funding, CoinGlass pair `onboard_date` is also applied. Thus an early empty page does not stop later history from being queried. Times below are actual first/last returned point timestamps; point counts deduplicate timestamps across pages and retries.

- BingX klines: 1h and 4h from 2026-11-01; 30m and 15m from 2026-12-01.
- CoinGlass taker buy/sell: futures and spot, 15m/30m from 2026-12-01 and 1h/4h from 2026-11-01; exchange lists included 28 futures and 11 spot exchanges.
- CoinGlass aggregated OI: 15m/30m from 2026-12-01 and 1h from 2026-11-01.
- CoinGlass aggregated liquidations: 1h from 2026-11-01.
- CoinGlass funding: hourly history for every supported USDT-settled futures pair found in the exchange-pairs list; rows are per exchange and retain each exchange instrument ID.

### Market series: first/last candle and points

| Requested name | BingX symbol | Provider / metric | Interval | Exchange | First UTC | Last UTC | Points | API pages | Empty pages | Response codes |
|---|---|---|---|---|---|---|---:|---:|---:|---|
| AEON | `AEON-USDT` | BingX klines | 15m | — (no supported pair) | — | — | 0 | 2 | 2 | 109418 |
| AEON | `AEON-USDT` | BingX klines | 1h | — (no supported pair) | — | — | 0 | 2 | 2 | 109418 |
| AEON | `AEON-USDT` | BingX klines | 30m | — (no supported pair) | — | — | 0 | 1 | 1 | 109418 |
| AEON | `AEON-USDT` | BingX klines | 4h | — (no supported pair) | — | — | 0 | 1 | 1 | 109418 |
| AEON | `AEON-USDT` | CG funding | 1h | Aster | 2026-11-01T00:00:00Z | 2026-12-17T03:00:00Z | 1107 | 2 | 0 | 0 |
| AEON | `AEON-USDT` | CG funding | 1h | Bitget | 2026-11-01T00:00:00Z | 2026-12-17T03:00:00Z | 1107 | 2 | 0 | 0 |
| AEON | `AEON-USDT` | CG funding | 1h | Bitunix | 2026-11-01T00:00:00Z | 2026-12-17T03:00:00Z | 1107 | 2 | 0 | 0 |
| AEON | `AEON-USDT` | CG funding | 1h | Bybit | 2026-11-01T00:00:00Z | 2026-12-17T03:00:00Z | 1107 | 2 | 0 | 0 |
| AEON | `AEON-USDT` | CG funding | 1h | Gate | 2026-11-01T00:00:00Z | 2026-12-17T03:00:00Z | 1107 | 2 | 0 | 0 |
| AEON | `AEON-USDT` | CG funding | 1h | Hotcoin | 2026-11-03T03:00:00Z | 2026-12-17T03:00:00Z | 1056 | 2 | 0 | 0 |
| AEON | `AEON-USDT` | CG funding | 1h | KuCoin | 2026-11-01T00:00:00Z | 2026-12-17T03:00:00Z | 1107 | 2 | 0 | 0 |
| AEON | `AEON-USDT` | CG funding | 1h | LBank | 2026-11-11T12:00:00Z | 2026-12-12T14:00:00Z | 747 | 2 | 1 | 0 |
| AEON | `AEON-USDT` | CG funding | 1h | OKX | 2026-11-01T00:00:00Z | 2026-12-17T03:00:00Z | 1107 | 2 | 0 | 0 |
| AEON | `AEON-USDT` | CG futures taker | 15m | — | 2026-12-01T00:00:00Z | 2026-12-17T03:30:00Z | 1550 | 2 | 0 | 0 |
| AEON | `AEON-USDT` | CG futures taker | 1h | — | 2026-11-01T00:00:00Z | 2026-12-17T03:00:00Z | 1107 | 2 | 0 | 0 |
| AEON | `AEON-USDT` | CG futures taker | 30m | — | 2026-12-01T00:00:00Z | 2026-12-17T03:30:00Z | 776 | 1 | 0 | 0 |
| AEON | `AEON-USDT` | CG futures taker | 4h | — | 2026-11-01T00:00:00Z | 2026-12-17T00:00:00Z | 277 | 1 | 0 | 0 |
| AEON | `AEON-USDT` | CG aggregated liquidations | 1h | — | 2026-11-01T00:00:00Z | 2026-12-17T03:00:00Z | 1107 | 2 | 0 | 0 |
| AEON | `AEON-USDT` | CG aggregated OI | 15m | — | 2026-12-01T00:00:00Z | 2026-12-17T03:30:00Z | 1550 | 2 | 0 | 0 |
| AEON | `AEON-USDT` | CG aggregated OI | 1h | — | 2026-11-01T00:00:00Z | 2026-12-17T03:00:00Z | 1107 | 2 | 0 | 0 |
| AEON | `AEON-USDT` | CG aggregated OI | 30m | — | 2026-12-01T00:00:00Z | 2026-12-17T03:30:00Z | 776 | 1 | 0 | 0 |
| AEON | `AEON-USDT` | CG spot taker | 15m | — | 2026-12-01T00:00:00Z | 2026-12-17T03:30:00Z | 1550 | 2 | 0 | 0 |
| AEON | `AEON-USDT` | CG spot taker | 1h | — | 2026-11-01T00:00:00Z | 2026-12-17T03:00:00Z | 1107 | 2 | 0 | 0 |
| AEON | `AEON-USDT` | CG spot taker | 30m | — | 2026-12-01T00:00:00Z | 2026-12-17T03:30:00Z | 776 | 1 | 0 | 0 |
| AEON | `AEON-USDT` | CG spot taker | 4h | — | 2026-11-01T00:00:00Z | 2026-12-17T00:00:00Z | 277 | 1 | 0 | 0 |
| AEON | `AEONBSC-USDT` | BingX klines | 15m | — | 2026-12-01T00:00:00Z | 2026-12-17T03:30:00Z | 1550 | 2 | 0 | 0 |
| AEON | `AEONBSC-USDT` | BingX klines | 1h | — | 2026-11-01T00:00:00Z | 2026-12-17T03:00:00Z | 1107 | 2 | 0 | 0 |
| AEON | `AEONBSC-USDT` | BingX klines | 30m | — | 2026-12-01T00:00:00Z | 2026-12-17T03:30:00Z | 776 | 1 | 0 | 0 |
| AEON | `AEONBSC-USDT` | BingX klines | 4h | — | 2026-11-01T00:00:00Z | 2026-12-17T00:00:00Z | 277 | 1 | 0 | 0 |
| AEON | `AEONBSC-USDT` | CG funding | 1h | BingX | — | — | 0 | 2 | 2 | 0 |
| AEON | `AEONBSC-USDT` | CG futures taker | 15m | — | 2026-12-01T00:00:00Z | 2026-12-17T03:30:00Z | 1550 | 2 | 0 | 0 |
| AEON | `AEONBSC-USDT` | CG futures taker | 1h | — | 2026-11-01T00:00:00Z | 2026-12-17T03:00:00Z | 1107 | 2 | 0 | 0 |
| AEON | `AEONBSC-USDT` | CG futures taker | 30m | — | 2026-12-01T00:00:00Z | 2026-12-17T03:30:00Z | 776 | 1 | 0 | 0 |
| AEON | `AEONBSC-USDT` | CG futures taker | 4h | — | 2026-11-01T00:00:00Z | 2026-12-17T00:00:00Z | 277 | 1 | 0 | 0 |
| AEON | `AEONBSC-USDT` | CG aggregated liquidations | 1h | — (no supported pair) | — | — | 0 | 2 | 2 | 0 |
| AEON | `AEONBSC-USDT` | CG aggregated OI | 15m | — (no supported pair) | — | — | 0 | 2 | 2 | 0 |
| AEON | `AEONBSC-USDT` | CG aggregated OI | 1h | — (no supported pair) | — | — | 0 | 2 | 2 | 0 |
| AEON | `AEONBSC-USDT` | CG aggregated OI | 30m | — (no supported pair) | — | — | 0 | 1 | 1 | 0 |
| AEON | `AEONBSC-USDT` | CG spot taker | 15m | — (no supported pair) | — | — | 0 | 2 | 2 | 0 |
| AEON | `AEONBSC-USDT` | CG spot taker | 1h | — (no supported pair) | — | — | 0 | 2 | 2 | 0 |
| AEON | `AEONBSC-USDT` | CG spot taker | 30m | — (no supported pair) | — | — | 0 | 1 | 1 | 0 |
| AEON | `AEONBSC-USDT` | CG spot taker | 4h | — (no supported pair) | — | — | 0 | 1 | 1 | 0 |
| AGENC | `AGENC-USDT` | BingX klines | 15m | — | 2026-12-14T13:30:00Z | 2026-12-17T03:30:00Z | 249 | 1 | 0 | 0 |
| AGENC | `AGENC-USDT` | BingX klines | 1h | — | 2026-12-14T13:00:00Z | 2026-12-17T03:00:00Z | 63 | 1 | 0 | 0 |
| AGENC | `AGENC-USDT` | BingX klines | 30m | — | 2026-12-14T13:30:00Z | 2026-12-17T03:30:00Z | 125 | 1 | 0 | 0 |
| AGENC | `AGENC-USDT` | BingX klines | 4h | — | 2026-12-14T12:00:00Z | 2026-12-17T00:00:00Z | 16 | 1 | 0 | 0 |
| AGENC | `AGENC-USDT` | CG funding | 1h | BingX | 2026-12-14T13:00:00Z | 2026-12-17T03:00:00Z | 63 | 1 | 0 | 0 |
| AGENC | `AGENC-USDT` | CG funding | 1h | MEXC | 2026-12-16T13:00:00Z | 2026-12-17T03:00:00Z | 15 | 1 | 0 | 0 |
| AGENC | `AGENC-USDT` | CG futures taker | 15m | — | 2026-12-14T13:30:00Z | 2026-12-17T03:30:00Z | 249 | 1 | 0 | 0 |
| AGENC | `AGENC-USDT` | CG futures taker | 1h | — | 2026-12-14T13:00:00Z | 2026-12-17T03:00:00Z | 63 | 1 | 0 | 0 |
| AGENC | `AGENC-USDT` | CG futures taker | 30m | — | 2026-12-14T13:30:00Z | 2026-12-17T03:30:00Z | 125 | 1 | 0 | 0 |
| AGENC | `AGENC-USDT` | CG futures taker | 4h | — | 2026-12-14T12:00:00Z | 2026-12-17T00:00:00Z | 16 | 1 | 0 | 0 |
| AGENC | `AGENC-USDT` | CG aggregated liquidations | 1h | — (no supported pair) | — | — | 0 | 1 | 1 | 0 |
| AGENC | `AGENC-USDT` | CG aggregated OI | 15m | — | 2026-12-14T13:30:00Z | 2026-12-17T03:30:00Z | 249 | 1 | 0 | 0 |
| AGENC | `AGENC-USDT` | CG aggregated OI | 1h | — | 2026-12-14T13:00:00Z | 2026-12-17T03:00:00Z | 63 | 1 | 0 | 0 |
| AGENC | `AGENC-USDT` | CG aggregated OI | 30m | — | 2026-12-14T13:30:00Z | 2026-12-17T03:30:00Z | 125 | 1 | 0 | 0 |
| AGENC | `AGENC-USDT` | CG spot taker | 15m | — (no supported pair) | — | — | 0 | 1 | 1 | 0 |
| AGENC | `AGENC-USDT` | CG spot taker | 1h | — (no supported pair) | — | — | 0 | 1 | 1 | 0 |
| AGENC | `AGENC-USDT` | CG spot taker | 30m | — (no supported pair) | — | — | 0 | 1 | 1 | 0 |
| AGENC | `AGENC-USDT` | CG spot taker | 4h | — (no supported pair) | — | — | 0 | 1 | 1 | 0 |
| AGENC | `AGENCY-USDT` | BingX klines | 15m | — (no supported pair) | — | — | 0 | 2 | 2 | 109418 |
| AGENC | `AGENCY-USDT` | BingX klines | 1h | — (no supported pair) | — | — | 0 | 2 | 2 | 109418 |
| AGENC | `AGENCY-USDT` | BingX klines | 30m | — (no supported pair) | — | — | 0 | 1 | 1 | 109418 |
| AGENC | `AGENCY-USDT` | BingX klines | 4h | — (no supported pair) | — | — | 0 | 1 | 1 | 109418 |
| AGENC | `AGENCY-USDT` | CG funding | 1h | — (no supported pair) | — | — | 0 | 0 | 0 | no request |
| AGENC | `AGENCY-USDT` | CG futures taker | 15m | — (no supported pair) | — | — | 0 | 2 | 2 | 0 |
| AGENC | `AGENCY-USDT` | CG futures taker | 1h | — (no supported pair) | — | — | 0 | 2 | 2 | 0 |
| AGENC | `AGENCY-USDT` | CG futures taker | 30m | — (no supported pair) | — | — | 0 | 1 | 1 | 0 |
| AGENC | `AGENCY-USDT` | CG futures taker | 4h | — (no supported pair) | — | — | 0 | 1 | 1 | 0 |
| AGENC | `AGENCY-USDT` | CG aggregated liquidations | 1h | — (no supported pair) | — | — | 0 | 2 | 2 | 0 |
| AGENC | `AGENCY-USDT` | CG aggregated OI | 15m | — (no supported pair) | — | — | 0 | 2 | 2 | 0 |
| AGENC | `AGENCY-USDT` | CG aggregated OI | 1h | — | 2026-11-01T00:00:00Z | 2026-11-13T08:00:00Z | 297 | 2 | 1 | 0 |
| AGENC | `AGENCY-USDT` | CG aggregated OI | 30m | — (no supported pair) | — | — | 0 | 1 | 1 | 0 |
| AGENC | `AGENCY-USDT` | CG spot taker | 15m | — (no supported pair) | — | — | 0 | 2 | 2 | 0 |
| AGENC | `AGENCY-USDT` | CG spot taker | 1h | — (no supported pair) | — | — | 0 | 2 | 2 | 0 |
| AGENC | `AGENCY-USDT` | CG spot taker | 30m | — (no supported pair) | — | — | 0 | 1 | 1 | 0 |
| AGENC | `AGENCY-USDT` | CG spot taker | 4h | — (no supported pair) | — | — | 0 | 1 | 1 | 0 |
| B2 | `B2-USDT` | BingX klines | 15m | — | 2026-12-01T00:00:00Z | 2026-12-17T03:30:00Z | 1550 | 2 | 0 | 0 |
| B2 | `B2-USDT` | BingX klines | 1h | — | 2026-11-01T00:00:00Z | 2026-12-17T03:00:00Z | 1107 | 2 | 0 | 0 |
| B2 | `B2-USDT` | BingX klines | 30m | — | 2026-12-01T00:00:00Z | 2026-12-17T03:30:00Z | 776 | 1 | 0 | 0 |
| B2 | `B2-USDT` | BingX klines | 4h | — | 2026-11-01T00:00:00Z | 2026-12-17T00:00:00Z | 277 | 2 | 1 | 100410→0 |
| B2 | `B2-USDT` | CG funding | 1h | Aster | 2026-11-01T00:00:00Z | 2026-12-17T03:00:00Z | 1107 | 2 | 0 | 0 |
| B2 | `B2-USDT` | CG funding | 1h | Binance | 2026-11-01T00:00:00Z | 2026-12-17T03:00:00Z | 1107 | 2 | 0 | 0 |
| B2 | `B2-USDT` | CG funding | 1h | BingX | 2026-11-01T00:00:00Z | 2026-12-17T03:00:00Z | 1107 | 2 | 0 | 0 |
| B2 | `B2-USDT` | CG funding | 1h | Bitget | 2026-11-01T00:00:00Z | 2026-12-17T03:00:00Z | 1107 | 2 | 0 | 0 |
| B2 | `B2-USDT` | CG funding | 1h | Bitunix | — | — | 0 | 2 | 2 | 0 |
| B2 | `B2-USDT` | CG funding | 1h | Bybit | 2026-11-01T00:00:00Z | 2026-12-17T03:00:00Z | 1107 | 2 | 0 | 0 |
| B2 | `B2-USDT` | CG funding | 1h | Gate | 2026-11-01T00:00:00Z | 2026-12-17T03:00:00Z | 1107 | 2 | 0 | 0 |
| B2 | `B2-USDT` | CG funding | 1h | Hotcoin | 2026-11-03T03:00:00Z | 2026-12-17T03:00:00Z | 1056 | 2 | 0 | 0 |
| B2 | `B2-USDT` | CG funding | 1h | KuCoin | 2026-11-01T00:00:00Z | 2026-12-17T03:00:00Z | 1107 | 2 | 0 | 0 |
| B2 | `B2-USDT` | CG funding | 1h | LBank | 2026-11-01T00:00:00Z | 2026-12-17T03:00:00Z | 1107 | 2 | 0 | 0 |
| B2 | `B2-USDT` | CG funding | 1h | MEXC | 2026-11-01T00:00:00Z | 2026-12-17T03:00:00Z | 1107 | 2 | 0 | 0 |
| B2 | `B2-USDT` | CG futures taker | 15m | — | 2026-12-01T00:00:00Z | 2026-12-17T03:30:00Z | 1550 | 2 | 0 | 0 |
| B2 | `B2-USDT` | CG futures taker | 1h | — | 2026-11-01T00:00:00Z | 2026-12-17T03:00:00Z | 1107 | 2 | 0 | 0 |
| B2 | `B2-USDT` | CG futures taker | 30m | — | 2026-12-01T00:00:00Z | 2026-12-17T03:30:00Z | 776 | 1 | 0 | 0 |
| B2 | `B2-USDT` | CG futures taker | 4h | — | 2026-11-01T00:00:00Z | 2026-12-17T00:00:00Z | 277 | 1 | 0 | 0 |
| B2 | `B2-USDT` | CG aggregated liquidations | 1h | — | 2026-11-01T00:00:00Z | 2026-12-17T03:00:00Z | 1107 | 2 | 0 | 0 |
| B2 | `B2-USDT` | CG aggregated OI | 15m | — | 2026-12-01T00:00:00Z | 2026-12-17T03:30:00Z | 1550 | 2 | 0 | 0 |
| B2 | `B2-USDT` | CG aggregated OI | 1h | — | 2026-11-01T00:00:00Z | 2026-12-17T03:00:00Z | 1107 | 2 | 0 | 0 |
| B2 | `B2-USDT` | CG aggregated OI | 30m | — | 2026-12-01T00:00:00Z | 2026-12-17T03:30:00Z | 776 | 1 | 0 | 0 |
| B2 | `B2-USDT` | CG spot taker | 15m | — | 2026-12-01T00:00:00Z | 2026-12-17T03:30:00Z | 1550 | 2 | 0 | 0 |
| B2 | `B2-USDT` | CG spot taker | 1h | — | 2026-11-01T00:00:00Z | 2026-12-17T03:00:00Z | 1107 | 2 | 0 | 0 |
| B2 | `B2-USDT` | CG spot taker | 30m | — | 2026-12-01T00:00:00Z | 2026-12-17T03:30:00Z | 776 | 1 | 0 | 0 |
| B2 | `B2-USDT` | CG spot taker | 4h | — | 2026-11-01T00:00:00Z | 2026-12-17T00:00:00Z | 277 | 1 | 0 | 0 |
| BASED | `BASED-USDT` | BingX klines | 15m | — | 2026-12-01T00:00:00Z | 2026-12-17T03:30:00Z | 1550 | 2 | 0 | 0 |
| BASED | `BASED-USDT` | BingX klines | 1h | — | 2026-11-01T00:00:00Z | 2026-12-17T03:00:00Z | 1107 | 2 | 0 | 0 |
| BASED | `BASED-USDT` | BingX klines | 30m | — | 2026-12-01T00:00:00Z | 2026-12-17T03:30:00Z | 776 | 1 | 0 | 0 |
| BASED | `BASED-USDT` | BingX klines | 4h | — | 2026-11-01T00:00:00Z | 2026-12-17T00:00:00Z | 277 | 1 | 0 | 0 |
| BASED | `BASED-USDT` | CG funding | 1h | Aster | 2026-11-01T00:00:00Z | 2026-12-17T03:00:00Z | 1107 | 2 | 0 | 0 |
| BASED | `BASED-USDT` | CG funding | 1h | Binance | 2026-11-01T00:00:00Z | 2026-12-17T03:00:00Z | 1107 | 2 | 0 | 0 |
| BASED | `BASED-USDT` | CG funding | 1h | BingX | 2026-11-01T00:00:00Z | 2026-12-17T03:00:00Z | 1107 | 2 | 0 | 0 |
| BASED | `BASED-USDT` | CG funding | 1h | Bitget | 2026-11-01T00:00:00Z | 2026-12-17T03:00:00Z | 1107 | 2 | 0 | 0 |
| BASED | `BASED-USDT` | CG funding | 1h | Bitunix | 2026-11-01T00:00:00Z | 2026-12-17T03:00:00Z | 1107 | 2 | 0 | 0 |
| BASED | `BASED-USDT` | CG funding | 1h | Bybit | 2026-11-01T00:00:00Z | 2026-12-17T03:00:00Z | 1107 | 2 | 0 | 0 |
| BASED | `BASED-USDT` | CG funding | 1h | Gate | 2026-11-01T00:00:00Z | 2026-12-17T03:00:00Z | 1107 | 2 | 0 | 0 |
| BASED | `BASED-USDT` | CG funding | 1h | Hotcoin | 2026-11-03T03:00:00Z | 2026-12-17T03:00:00Z | 1056 | 2 | 0 | 0 |
| BASED | `BASED-USDT` | CG funding | 1h | KuCoin | 2026-11-01T00:00:00Z | 2026-12-17T03:00:00Z | 1107 | 2 | 0 | 0 |
| BASED | `BASED-USDT` | CG funding | 1h | LBank | 2026-11-10T09:00:00Z | 2026-12-12T14:00:00Z | 774 | 2 | 1 | 0 |
| BASED | `BASED-USDT` | CG funding | 1h | MEXC | 2026-11-01T00:00:00Z | 2026-12-17T03:00:00Z | 1107 | 2 | 0 | 0 |
| BASED | `BASED-USDT` | CG funding | 1h | OKX | 2026-11-01T00:00:00Z | 2026-12-17T03:00:00Z | 1107 | 2 | 0 | 0 |
| BASED | `BASED-USDT` | CG funding | 1h | WhiteBIT | 2026-11-01T00:00:00Z | 2026-12-17T03:00:00Z | 1107 | 2 | 0 | 0 |
| BASED | `BASED-USDT` | CG futures taker | 15m | — | 2026-12-01T00:00:00Z | 2026-12-17T03:30:00Z | 1550 | 2 | 0 | 0 |
| BASED | `BASED-USDT` | CG futures taker | 1h | — | 2026-11-01T00:00:00Z | 2026-12-17T03:00:00Z | 1107 | 2 | 0 | 0 |
| BASED | `BASED-USDT` | CG futures taker | 30m | — | 2026-12-01T00:00:00Z | 2026-12-17T03:30:00Z | 776 | 1 | 0 | 0 |
| BASED | `BASED-USDT` | CG futures taker | 4h | — | 2026-11-01T00:00:00Z | 2026-12-17T00:00:00Z | 277 | 1 | 0 | 0 |
| BASED | `BASED-USDT` | CG aggregated liquidations | 1h | — | 2026-11-01T00:00:00Z | 2026-12-17T03:00:00Z | 1107 | 2 | 0 | 0 |
| BASED | `BASED-USDT` | CG aggregated OI | 15m | — | 2026-12-01T00:00:00Z | 2026-12-17T03:30:00Z | 1550 | 2 | 0 | 0 |
| BASED | `BASED-USDT` | CG aggregated OI | 1h | — | 2026-11-01T00:00:00Z | 2026-12-17T03:00:00Z | 1107 | 2 | 0 | 0 |
| BASED | `BASED-USDT` | CG aggregated OI | 30m | — | 2026-12-01T00:00:00Z | 2026-12-17T03:30:00Z | 776 | 1 | 0 | 0 |
| BASED | `BASED-USDT` | CG spot taker | 15m | — | 2026-12-01T00:00:00Z | 2026-12-17T03:30:00Z | 1550 | 2 | 0 | 0 |
| BASED | `BASED-USDT` | CG spot taker | 1h | — | 2026-11-01T00:00:00Z | 2026-12-17T03:00:00Z | 1107 | 2 | 0 | 0 |
| BASED | `BASED-USDT` | CG spot taker | 30m | — | 2026-12-01T00:00:00Z | 2026-12-17T03:30:00Z | 776 | 1 | 0 | 0 |
| BASED | `BASED-USDT` | CG spot taker | 4h | — | 2026-11-01T00:00:00Z | 2026-12-17T00:00:00Z | 277 | 1 | 0 | 0 |
| CLO | `CLO-USDT` | BingX klines | 15m | — | 2026-12-01T00:00:00Z | 2026-12-17T03:30:00Z | 1550 | 2 | 0 | 0 |
| CLO | `CLO-USDT` | BingX klines | 1h | — | 2026-11-01T00:00:00Z | 2026-12-17T03:00:00Z | 1107 | 2 | 0 | 0 |
| CLO | `CLO-USDT` | BingX klines | 30m | — | 2026-12-01T00:00:00Z | 2026-12-17T03:30:00Z | 776 | 1 | 0 | 0 |
| CLO | `CLO-USDT` | BingX klines | 4h | — | 2026-11-01T00:00:00Z | 2026-12-17T00:00:00Z | 277 | 1 | 0 | 0 |
| CLO | `CLO-USDT` | CG funding | 1h | Aster | 2026-11-01T00:00:00Z | 2026-12-17T03:00:00Z | 1107 | 2 | 0 | 0 |
| CLO | `CLO-USDT` | CG funding | 1h | Binance | 2026-11-01T00:00:00Z | 2026-12-17T03:00:00Z | 1107 | 2 | 0 | 0 |
| CLO | `CLO-USDT` | CG funding | 1h | BingX | 2026-11-01T00:00:00Z | 2026-12-17T03:00:00Z | 1107 | 2 | 0 | 0 |
| CLO | `CLO-USDT` | CG funding | 1h | Bitunix | 2026-11-01T00:00:00Z | 2026-12-17T03:00:00Z | 1107 | 2 | 0 | 0 |
| CLO | `CLO-USDT` | CG funding | 1h | Bybit | 2026-11-01T00:00:00Z | 2026-12-17T03:00:00Z | 1107 | 2 | 0 | 0 |
| CLO | `CLO-USDT` | CG funding | 1h | Gate | 2026-11-01T00:00:00Z | 2026-12-17T03:00:00Z | 1107 | 2 | 0 | 0 |
| CLO | `CLO-USDT` | CG funding | 1h | KuCoin | 2026-11-01T00:00:00Z | 2026-12-17T03:00:00Z | 1107 | 2 | 0 | 0 |
| CLO | `CLO-USDT` | CG funding | 1h | MEXC | 2026-11-01T00:00:00Z | 2026-12-17T03:00:00Z | 1107 | 2 | 0 | 0 |
| CLO | `CLO-USDT` | CG futures taker | 15m | — | 2026-12-01T00:00:00Z | 2026-12-17T03:30:00Z | 1550 | 2 | 0 | 0 |
| CLO | `CLO-USDT` | CG futures taker | 1h | — | 2026-11-01T00:00:00Z | 2026-12-17T03:00:00Z | 1107 | 2 | 0 | 0 |
| CLO | `CLO-USDT` | CG futures taker | 30m | — | 2026-12-01T00:00:00Z | 2026-12-17T03:30:00Z | 776 | 1 | 0 | 0 |
| CLO | `CLO-USDT` | CG futures taker | 4h | — | 2026-11-01T00:00:00Z | 2026-12-17T00:00:00Z | 277 | 1 | 0 | 0 |
| CLO | `CLO-USDT` | CG aggregated liquidations | 1h | — | 2026-11-01T00:00:00Z | 2026-12-17T03:00:00Z | 1107 | 2 | 0 | 0 |
| CLO | `CLO-USDT` | CG aggregated OI | 15m | — | 2026-12-01T00:00:00Z | 2026-12-17T03:30:00Z | 1550 | 2 | 0 | 0 |
| CLO | `CLO-USDT` | CG aggregated OI | 1h | — | 2026-11-01T00:00:00Z | 2026-12-17T03:00:00Z | 1107 | 2 | 0 | 0 |
| CLO | `CLO-USDT` | CG aggregated OI | 30m | — | 2026-12-01T00:00:00Z | 2026-12-17T03:30:00Z | 776 | 1 | 0 | 0 |
| CLO | `CLO-USDT` | CG spot taker | 15m | — (no supported pair) | — | — | 0 | 2 | 2 | 0 |
| CLO | `CLO-USDT` | CG spot taker | 1h | — (no supported pair) | — | — | 0 | 2 | 2 | 0 |
| CLO | `CLO-USDT` | CG spot taker | 30m | — (no supported pair) | — | — | 0 | 1 | 1 | 0 |
| CLO | `CLO-USDT` | CG spot taker | 4h | — (no supported pair) | — | — | 0 | 1 | 1 | 0 |
| EDEN | `OPENEDEN-USDT` | BingX klines | 15m | — | 2026-12-01T00:00:00Z | 2026-12-17T03:30:00Z | 1550 | 2 | 0 | 0 |
| EDEN | `OPENEDEN-USDT` | BingX klines | 1h | — | 2026-11-01T00:00:00Z | 2026-12-17T03:00:00Z | 1107 | 2 | 0 | 0 |
| EDEN | `OPENEDEN-USDT` | BingX klines | 30m | — | 2026-12-01T00:00:00Z | 2026-12-17T03:30:00Z | 776 | 1 | 0 | 0 |
| EDEN | `OPENEDEN-USDT` | BingX klines | 4h | — | 2026-11-01T00:00:00Z | 2026-12-17T00:00:00Z | 277 | 1 | 0 | 0 |
| EDEN | `OPENEDEN-USDT` | CG funding | 1h | BingX | — | — | 0 | 2 | 2 | 0 |
| EDEN | `OPENEDEN-USDT` | CG futures taker | 15m | — | 2026-12-01T00:00:00Z | 2026-12-17T03:30:00Z | 1550 | 2 | 0 | 0 |
| EDEN | `OPENEDEN-USDT` | CG futures taker | 1h | — | 2026-11-01T00:00:00Z | 2026-12-17T03:00:00Z | 1107 | 2 | 0 | 0 |
| EDEN | `OPENEDEN-USDT` | CG futures taker | 30m | — | 2026-12-01T00:00:00Z | 2026-12-17T03:30:00Z | 776 | 1 | 0 | 0 |
| EDEN | `OPENEDEN-USDT` | CG futures taker | 4h | — | 2026-11-01T00:00:00Z | 2026-12-17T00:00:00Z | 277 | 1 | 0 | 0 |
| EDEN | `OPENEDEN-USDT` | CG aggregated liquidations | 1h | — (no supported pair) | — | — | 0 | 2 | 2 | 0 |
| EDEN | `OPENEDEN-USDT` | CG aggregated OI | 15m | — (no supported pair) | — | — | 0 | 2 | 2 | 0 |
| EDEN | `OPENEDEN-USDT` | CG aggregated OI | 1h | — (no supported pair) | — | — | 0 | 2 | 2 | 0 |
| EDEN | `OPENEDEN-USDT` | CG aggregated OI | 30m | — (no supported pair) | — | — | 0 | 1 | 1 | 0 |
| EDEN | `OPENEDEN-USDT` | CG spot taker | 15m | — (no supported pair) | — | — | 0 | 2 | 2 | 0 |
| EDEN | `OPENEDEN-USDT` | CG spot taker | 1h | — (no supported pair) | — | — | 0 | 2 | 2 | 0 |
| EDEN | `OPENEDEN-USDT` | CG spot taker | 30m | — (no supported pair) | — | — | 0 | 1 | 1 | 0 |
| EDEN | `OPENEDEN-USDT` | CG spot taker | 4h | — (no supported pair) | — | — | 0 | 1 | 1 | 0 |
| MONTRA | `MONTRA-USDT` | BingX klines | 15m | — | 2026-12-01T00:00:00Z | 2026-12-17T03:30:00Z | 1550 | 2 | 0 | 0 |
| MONTRA | `MONTRA-USDT` | BingX klines | 1h | — | 2026-11-27T12:00:00Z | 2026-12-17T03:00:00Z | 472 | 1 | 0 | 0 |
| MONTRA | `MONTRA-USDT` | BingX klines | 30m | — | 2026-12-01T00:00:00Z | 2026-12-17T03:30:00Z | 776 | 1 | 0 | 0 |
| MONTRA | `MONTRA-USDT` | BingX klines | 4h | — | 2026-11-27T12:00:00Z | 2026-12-17T00:00:00Z | 118 | 1 | 0 | 0 |
| MONTRA | `MONTRA-USDT` | CG funding | 1h | BingX | 2026-11-27T12:00:00Z | 2026-12-17T03:00:00Z | 472 | 1 | 0 | 0 |
| MONTRA | `MONTRA-USDT` | CG funding | 1h | LBank | — | — | 0 | 1 | 1 | 0 |
| MONTRA | `MONTRA-USDT` | CG funding | 1h | MEXC | 2026-11-27T12:00:00Z | 2026-12-17T03:00:00Z | 472 | 1 | 0 | 0 |
| MONTRA | `MONTRA-USDT` | CG futures taker | 15m | — | 2026-12-01T00:00:00Z | 2026-12-17T03:30:00Z | 1550 | 2 | 0 | 0 |
| MONTRA | `MONTRA-USDT` | CG futures taker | 1h | — | 2026-11-27T12:00:00Z | 2026-12-17T03:00:00Z | 472 | 1 | 0 | 0 |
| MONTRA | `MONTRA-USDT` | CG futures taker | 30m | — | 2026-12-01T00:00:00Z | 2026-12-17T03:30:00Z | 776 | 1 | 0 | 0 |
| MONTRA | `MONTRA-USDT` | CG futures taker | 4h | — | 2026-11-27T12:00:00Z | 2026-12-17T00:00:00Z | 118 | 1 | 0 | 0 |
| MONTRA | `MONTRA-USDT` | CG aggregated liquidations | 1h | — (no supported pair) | — | — | 0 | 1 | 1 | 0 |
| MONTRA | `MONTRA-USDT` | CG aggregated OI | 15m | — | 2026-12-01T00:00:00Z | 2026-12-17T03:30:00Z | 1550 | 2 | 0 | 0 |
| MONTRA | `MONTRA-USDT` | CG aggregated OI | 1h | — | 2026-11-27T12:00:00Z | 2026-12-17T03:00:00Z | 472 | 1 | 0 | 0 |
| MONTRA | `MONTRA-USDT` | CG aggregated OI | 30m | — | 2026-12-01T00:00:00Z | 2026-12-17T03:30:00Z | 776 | 1 | 0 | 0 |
| MONTRA | `MONTRA-USDT` | CG spot taker | 15m | — (no supported pair) | — | — | 0 | 2 | 2 | 0 |
| MONTRA | `MONTRA-USDT` | CG spot taker | 1h | — (no supported pair) | — | — | 0 | 1 | 1 | 0 |
| MONTRA | `MONTRA-USDT` | CG spot taker | 30m | — (no supported pair) | — | — | 0 | 1 | 1 | 0 |
| MONTRA | `MONTRA-USDT` | CG spot taker | 4h | — (no supported pair) | — | — | 0 | 1 | 1 | 0 |
| NOT | `NOT-USDT` | BingX klines | 15m | — | 2026-12-01T00:00:00Z | 2026-12-17T03:30:00Z | 1550 | 2 | 0 | 0 |
| NOT | `NOT-USDT` | BingX klines | 1h | — | 2026-11-01T00:00:00Z | 2026-12-17T03:00:00Z | 1107 | 2 | 0 | 0 |
| NOT | `NOT-USDT` | BingX klines | 30m | — | 2026-12-01T00:00:00Z | 2026-12-17T03:30:00Z | 776 | 1 | 0 | 0 |
| NOT | `NOT-USDT` | BingX klines | 4h | — | 2026-11-01T00:00:00Z | 2026-12-17T00:00:00Z | 277 | 1 | 0 | 0 |
| NOT | `NOT-USDT` | CG funding | 1h | Aster | 2026-11-01T00:00:00Z | 2026-12-17T03:00:00Z | 1107 | 2 | 0 | 0 |
| NOT | `NOT-USDT` | CG funding | 1h | Binance | 2026-11-01T00:00:00Z | 2026-12-17T03:00:00Z | 1107 | 2 | 0 | 0 |
| NOT | `NOT-USDT` | CG funding | 1h | BingX | 2026-11-01T00:00:00Z | 2026-12-17T03:00:00Z | 1107 | 2 | 0 | 0 |
| NOT | `NOT-USDT` | CG funding | 1h | Bitget | 2026-11-01T00:00:00Z | 2026-12-17T03:00:00Z | 1107 | 2 | 0 | 0 |
| NOT | `NOT-USDT` | CG funding | 1h | Bitunix | 2026-11-01T00:00:00Z | 2026-12-17T03:00:00Z | 1107 | 2 | 0 | 0 |
| NOT | `NOT-USDT` | CG funding | 1h | Bybit | 2026-11-01T00:00:00Z | 2026-12-17T03:00:00Z | 1107 | 2 | 0 | 0 |
| NOT | `NOT-USDT` | CG funding | 1h | Gate | 2026-11-01T00:00:00Z | 2026-12-17T03:00:00Z | 1107 | 2 | 0 | 0 |
| NOT | `NOT-USDT` | CG funding | 1h | Hotcoin | 2026-11-03T03:00:00Z | 2026-12-17T03:00:00Z | 1056 | 2 | 0 | 0 |
| NOT | `NOT-USDT` | CG funding | 1h | Kraken | 2026-11-01T00:00:00Z | 2026-12-17T03:00:00Z | 1107 | 2 | 0 | 0 |
| NOT | `NOT-USDT` | CG funding | 1h | KuCoin | 2026-11-01T00:00:00Z | 2026-12-17T03:00:00Z | 1107 | 2 | 0 | 0 |
| NOT | `NOT-USDT` | CG funding | 1h | LBank | 2026-11-01T00:00:00Z | 2026-12-17T03:00:00Z | 1107 | 2 | 0 | 0 |
| NOT | `NOT-USDT` | CG funding | 1h | MEXC | 2026-11-01T00:00:00Z | 2026-12-17T03:00:00Z | 1107 | 2 | 0 | 0 |
| NOT | `NOT-USDT` | CG funding | 1h | OKX | 2026-11-01T00:00:00Z | 2026-12-17T03:00:00Z | 1107 | 2 | 0 | 0 |
| NOT | `NOT-USDT` | CG funding | 1h | WhiteBIT | 2026-11-01T00:00:00Z | 2026-12-17T03:00:00Z | 1107 | 2 | 0 | 0 |
| NOT | `NOT-USDT` | CG futures taker | 15m | — | 2026-12-01T00:00:00Z | 2026-12-17T03:30:00Z | 1550 | 2 | 0 | 0 |
| NOT | `NOT-USDT` | CG futures taker | 1h | — | 2026-11-01T00:00:00Z | 2026-12-17T03:00:00Z | 1107 | 2 | 0 | 0 |
| NOT | `NOT-USDT` | CG futures taker | 30m | — | 2026-12-01T00:00:00Z | 2026-12-17T03:30:00Z | 776 | 1 | 0 | 0 |
| NOT | `NOT-USDT` | CG futures taker | 4h | — | 2026-11-01T00:00:00Z | 2026-12-17T00:00:00Z | 277 | 1 | 0 | 0 |
| NOT | `NOT-USDT` | CG aggregated liquidations | 1h | — | 2026-11-01T00:00:00Z | 2026-12-17T03:00:00Z | 1107 | 2 | 0 | 0 |
| NOT | `NOT-USDT` | CG aggregated OI | 15m | — | 2026-12-01T00:00:00Z | 2026-12-17T03:30:00Z | 1550 | 2 | 0 | 0 |
| NOT | `NOT-USDT` | CG aggregated OI | 1h | — | 2026-11-01T00:00:00Z | 2026-12-17T03:00:00Z | 1107 | 2 | 0 | 0 |
| NOT | `NOT-USDT` | CG aggregated OI | 30m | — | 2026-12-01T00:00:00Z | 2026-12-17T03:30:00Z | 776 | 1 | 0 | 0 |
| NOT | `NOT-USDT` | CG spot taker | 15m | — | 2026-12-01T00:00:00Z | 2026-12-17T03:30:00Z | 1550 | 2 | 0 | 0 |
| NOT | `NOT-USDT` | CG spot taker | 1h | — | 2026-11-01T00:00:00Z | 2026-12-17T03:00:00Z | 1107 | 2 | 0 | 0 |
| NOT | `NOT-USDT` | CG spot taker | 30m | — | 2026-12-01T00:00:00Z | 2026-12-17T03:30:00Z | 776 | 1 | 0 | 0 |
| NOT | `NOT-USDT` | CG spot taker | 4h | — | 2026-11-01T00:00:00Z | 2026-12-17T00:00:00Z | 277 | 1 | 0 | 0 |
| SENT | `SENT-USDT` | BingX klines | 15m | — | 2026-12-01T00:00:00Z | 2026-12-17T03:30:00Z | 1550 | 2 | 0 | 0 |
| SENT | `SENT-USDT` | BingX klines | 1h | — | 2026-11-01T00:00:00Z | 2026-12-17T03:00:00Z | 1107 | 2 | 0 | 0 |
| SENT | `SENT-USDT` | BingX klines | 30m | — | 2026-12-01T00:00:00Z | 2026-12-17T03:30:00Z | 776 | 1 | 0 | 0 |
| SENT | `SENT-USDT` | BingX klines | 4h | — | 2026-11-01T00:00:00Z | 2026-12-17T00:00:00Z | 277 | 1 | 0 | 0 |
| SENT | `SENT-USDT` | CG funding | 1h | Aster | 2026-11-01T00:00:00Z | 2026-12-17T03:00:00Z | 1107 | 2 | 0 | 0 |
| SENT | `SENT-USDT` | CG funding | 1h | Binance | 2026-11-01T00:00:00Z | 2026-12-17T03:00:00Z | 1107 | 2 | 0 | 0 |
| SENT | `SENT-USDT` | CG funding | 1h | BingX | 2026-11-01T00:00:00Z | 2026-12-17T03:00:00Z | 1107 | 2 | 0 | 0 |
| SENT | `SENT-USDT` | CG funding | 1h | Bitget | 2026-11-01T00:00:00Z | 2026-12-17T03:00:00Z | 1107 | 2 | 0 | 0 |
| SENT | `SENT-USDT` | CG funding | 1h | Bitunix | 2026-11-01T00:00:00Z | 2026-12-17T03:00:00Z | 1107 | 2 | 0 | 0 |
| SENT | `SENT-USDT` | CG funding | 1h | Bybit | 2026-11-01T00:00:00Z | 2026-12-17T03:00:00Z | 1107 | 2 | 0 | 0 |
| SENT | `SENT-USDT` | CG funding | 1h | Gate | 2026-11-01T00:00:00Z | 2026-12-17T03:00:00Z | 1107 | 2 | 0 | 0 |
| SENT | `SENT-USDT` | CG funding | 1h | Hotcoin | 2026-11-03T03:00:00Z | 2026-12-17T03:00:00Z | 1056 | 2 | 0 | 0 |
| SENT | `SENT-USDT` | CG funding | 1h | KuCoin | 2026-11-01T00:00:00Z | 2026-12-17T03:00:00Z | 1107 | 2 | 0 | 0 |
| SENT | `SENT-USDT` | CG funding | 1h | LBank | 2026-11-02T07:00:00Z | 2026-12-12T14:00:00Z | 968 | 2 | 1 | 0 |
| SENT | `SENT-USDT` | CG funding | 1h | MEXC | 2026-11-01T00:00:00Z | 2026-12-17T03:00:00Z | 1107 | 2 | 0 | 0 |
| SENT | `SENT-USDT` | CG funding | 1h | OKX | 2026-11-01T00:00:00Z | 2026-12-17T03:00:00Z | 1107 | 2 | 0 | 0 |
| SENT | `SENT-USDT` | CG funding | 1h | WhiteBIT | 2026-11-01T00:00:00Z | 2026-12-17T03:00:00Z | 1107 | 2 | 0 | 0 |
| SENT | `SENT-USDT` | CG futures taker | 15m | — | 2026-12-01T00:00:00Z | 2026-12-17T03:30:00Z | 1550 | 2 | 0 | 0 |
| SENT | `SENT-USDT` | CG futures taker | 1h | — | 2026-11-01T00:00:00Z | 2026-12-17T03:00:00Z | 1107 | 2 | 0 | 0 |
| SENT | `SENT-USDT` | CG futures taker | 30m | — | 2026-12-01T00:00:00Z | 2026-12-17T03:30:00Z | 776 | 1 | 0 | 0 |
| SENT | `SENT-USDT` | CG futures taker | 4h | — | 2026-11-01T00:00:00Z | 2026-12-17T00:00:00Z | 277 | 1 | 0 | 0 |
| SENT | `SENT-USDT` | CG aggregated liquidations | 1h | — | 2026-11-01T00:00:00Z | 2026-12-17T03:00:00Z | 1107 | 2 | 0 | 0 |
| SENT | `SENT-USDT` | CG aggregated OI | 15m | — | 2026-12-01T00:00:00Z | 2026-12-17T03:30:00Z | 1550 | 2 | 0 | 0 |
| SENT | `SENT-USDT` | CG aggregated OI | 1h | — | 2026-11-01T00:00:00Z | 2026-12-17T03:00:00Z | 1107 | 2 | 0 | 0 |
| SENT | `SENT-USDT` | CG aggregated OI | 30m | — | 2026-12-01T00:00:00Z | 2026-12-17T03:30:00Z | 776 | 1 | 0 | 0 |
| SENT | `SENT-USDT` | CG spot taker | 15m | — | 2026-12-01T00:00:00Z | 2026-12-17T03:30:00Z | 1550 | 2 | 0 | 0 |
| SENT | `SENT-USDT` | CG spot taker | 1h | — | 2026-11-01T00:00:00Z | 2026-12-17T03:00:00Z | 1107 | 2 | 0 | 0 |
| SENT | `SENT-USDT` | CG spot taker | 30m | — | 2026-12-01T00:00:00Z | 2026-12-17T03:30:00Z | 776 | 1 | 0 | 0 |
| SENT | `SENT-USDT` | CG spot taker | 4h | — | 2026-11-01T00:00:00Z | 2026-12-17T00:00:00Z | 277 | 1 | 0 | 0 |
| VRAX | `VRAX-USDT` | BingX klines | 15m | — | 2026-12-01T00:00:00Z | 2026-12-17T03:30:00Z | 1550 | 2 | 0 | 0 |
| VRAX | `VRAX-USDT` | BingX klines | 1h | — | 2026-11-01T00:00:00Z | 2026-12-17T03:00:00Z | 1107 | 2 | 0 | 0 |
| VRAX | `VRAX-USDT` | BingX klines | 30m | — | 2026-12-01T00:00:00Z | 2026-12-17T03:30:00Z | 776 | 1 | 0 | 0 |
| VRAX | `VRAX-USDT` | BingX klines | 4h | — | 2026-11-01T00:00:00Z | 2026-12-17T00:00:00Z | 277 | 1 | 0 | 0 |
| VRAX | `VRAX-USDT` | CG funding | 1h | BingX | 2026-11-01T00:00:00Z | 2026-12-17T03:00:00Z | 1107 | 2 | 0 | 0 |
| VRAX | `VRAX-USDT` | CG futures taker | 15m | — | 2026-12-01T00:00:00Z | 2026-12-17T03:30:00Z | 1550 | 2 | 0 | 0 |
| VRAX | `VRAX-USDT` | CG futures taker | 1h | — | 2026-11-01T00:00:00Z | 2026-12-17T03:00:00Z | 1107 | 2 | 0 | 0 |
| VRAX | `VRAX-USDT` | CG futures taker | 30m | — | 2026-12-01T00:00:00Z | 2026-12-17T03:30:00Z | 776 | 1 | 0 | 0 |
| VRAX | `VRAX-USDT` | CG futures taker | 4h | — | 2026-11-01T00:00:00Z | 2026-12-17T00:00:00Z | 277 | 1 | 0 | 0 |
| VRAX | `VRAX-USDT` | CG aggregated liquidations | 1h | — (no supported pair) | — | — | 0 | 2 | 2 | 0 |
| VRAX | `VRAX-USDT` | CG aggregated OI | 15m | — | 2026-12-01T00:00:00Z | 2026-12-17T03:30:00Z | 1550 | 2 | 0 | 0 |
| VRAX | `VRAX-USDT` | CG aggregated OI | 1h | — | 2026-11-01T00:00:00Z | 2026-12-17T03:00:00Z | 1107 | 2 | 0 | 0 |
| VRAX | `VRAX-USDT` | CG aggregated OI | 30m | — | 2026-12-01T00:00:00Z | 2026-12-17T03:30:00Z | 776 | 1 | 0 | 0 |
| VRAX | `VRAX-USDT` | CG spot taker | 15m | — (no supported pair) | — | — | 0 | 2 | 2 | 0 |
| VRAX | `VRAX-USDT` | CG spot taker | 1h | — (no supported pair) | — | — | 0 | 2 | 2 | 0 |
| VRAX | `VRAX-USDT` | CG spot taker | 30m | — (no supported pair) | — | — | 0 | 1 | 1 | 0 |
| VRAX | `VRAX-USDT` | CG spot taker | 4h | — (no supported pair) | — | — | 0 | 1 | 1 | 0 |
| 奶蛙 | `NAIWA-USDT` | BingX klines | 15m | — | 2026-12-03T04:00:00Z | 2026-12-17T03:30:00Z | 1342 | 2 | 0 | 0 |
| 奶蛙 | `NAIWA-USDT` | BingX klines | 1h | — | 2026-12-03T04:00:00Z | 2026-12-17T03:00:00Z | 336 | 1 | 0 | 0 |
| 奶蛙 | `NAIWA-USDT` | BingX klines | 30m | — | 2026-12-03T04:00:00Z | 2026-12-17T03:30:00Z | 672 | 1 | 0 | 0 |
| 奶蛙 | `NAIWA-USDT` | BingX klines | 4h | — | 2026-12-03T04:00:00Z | 2026-12-17T00:00:00Z | 84 | 1 | 0 | 0 |
| 奶蛙 | `NAIWA-USDT` | CG funding | 1h | BingX | — | — | 0 | 1 | 1 | 0 |
| 奶蛙 | `NAIWA-USDT` | CG funding | 1h | MEXC | 2026-12-03T04:00:00Z | 2026-12-17T03:00:00Z | 336 | 1 | 0 | 0 |
| 奶蛙 | `NAIWA-USDT` | CG futures taker | 15m | — | 2026-12-03T04:00:00Z | 2026-12-17T03:30:00Z | 1342 | 2 | 0 | 0 |
| 奶蛙 | `NAIWA-USDT` | CG futures taker | 1h | — | 2026-12-03T04:00:00Z | 2026-12-17T03:00:00Z | 336 | 1 | 0 | 0 |
| 奶蛙 | `NAIWA-USDT` | CG futures taker | 30m | — | 2026-12-03T04:00:00Z | 2026-12-17T03:30:00Z | 672 | 1 | 0 | 0 |
| 奶蛙 | `NAIWA-USDT` | CG futures taker | 4h | — | 2026-12-03T04:00:00Z | 2026-12-17T00:00:00Z | 84 | 1 | 0 | 0 |
| 奶蛙 | `NAIWA-USDT` | CG aggregated liquidations | 1h | — (no supported pair) | — | — | 0 | 1 | 1 | 0 |
| 奶蛙 | `NAIWA-USDT` | CG aggregated OI | 15m | — | 2026-12-03T04:00:00Z | 2026-12-17T03:30:00Z | 1342 | 2 | 0 | 0 |
| 奶蛙 | `NAIWA-USDT` | CG aggregated OI | 1h | — | 2026-12-03T04:00:00Z | 2026-12-17T03:00:00Z | 336 | 1 | 0 | 0 |
| 奶蛙 | `NAIWA-USDT` | CG aggregated OI | 30m | — | 2026-12-03T04:00:00Z | 2026-12-17T03:30:00Z | 672 | 1 | 0 | 0 |
| 奶蛙 | `NAIWA-USDT` | CG spot taker | 15m | — (no supported pair) | — | — | 0 | 2 | 2 | 0 |
| 奶蛙 | `NAIWA-USDT` | CG spot taker | 1h | — (no supported pair) | — | — | 0 | 1 | 1 | 0 |
| 奶蛙 | `NAIWA-USDT` | CG spot taker | 30m | — (no supported pair) | — | — | 0 | 1 | 1 | 0 |
| 奶蛙 | `NAIWA-USDT` | CG spot taker | 4h | — (no supported pair) | — | — | 0 | 1 | 1 | 0 |

### Empty series (65 ticker/series combinations)

The following series returned no points, including successful `code=0` responses with an empty `data` array. `BingX code 109418` means the historical DB ticker was not found in the current contract endpoint. The table above also shows empty pages for series that did return later points.

| Requested name | Symbol | Provider / metric | Interval | Exchange | Empty pages / response codes |
|---|---|---|---|---|---|
| AEON | `AEON-USDT` | BingX klines | 15m | — | 2 / 109418 |
| AEON | `AEON-USDT` | BingX klines | 1h | — | 2 / 109418 |
| AEON | `AEON-USDT` | BingX klines | 30m | — | 1 / 109418 |
| AEON | `AEON-USDT` | BingX klines | 4h | — | 1 / 109418 |
| AEON | `AEONBSC-USDT` | CG funding | 1h | BingX | 2 / 0 |
| AEON | `AEONBSC-USDT` | CG aggregated liquidations | 1h | — | 2 / 0 |
| AEON | `AEONBSC-USDT` | CG aggregated OI | 15m | — | 2 / 0 |
| AEON | `AEONBSC-USDT` | CG aggregated OI | 1h | — | 2 / 0 |
| AEON | `AEONBSC-USDT` | CG aggregated OI | 30m | — | 1 / 0 |
| AEON | `AEONBSC-USDT` | CG spot taker | 15m | — | 2 / 0 |
| AEON | `AEONBSC-USDT` | CG spot taker | 1h | — | 2 / 0 |
| AEON | `AEONBSC-USDT` | CG spot taker | 30m | — | 1 / 0 |
| AEON | `AEONBSC-USDT` | CG spot taker | 4h | — | 1 / 0 |
| AGENC | `AGENC-USDT` | CG aggregated liquidations | 1h | — | 1 / 0 |
| AGENC | `AGENC-USDT` | CG spot taker | 15m | — | 1 / 0 |
| AGENC | `AGENC-USDT` | CG spot taker | 1h | — | 1 / 0 |
| AGENC | `AGENC-USDT` | CG spot taker | 30m | — | 1 / 0 |
| AGENC | `AGENC-USDT` | CG spot taker | 4h | — | 1 / 0 |
| AGENC | `AGENCY-USDT` | BingX klines | 15m | — | 2 / 109418 |
| AGENC | `AGENCY-USDT` | BingX klines | 1h | — | 2 / 109418 |
| AGENC | `AGENCY-USDT` | BingX klines | 30m | — | 1 / 109418 |
| AGENC | `AGENCY-USDT` | BingX klines | 4h | — | 1 / 109418 |
| AGENC | `AGENCY-USDT` | CG funding | 1h | — | 0 / no supported USDT futures pair |
| AGENC | `AGENCY-USDT` | CG futures taker | 15m | — | 2 / 0 |
| AGENC | `AGENCY-USDT` | CG futures taker | 1h | — | 2 / 0 |
| AGENC | `AGENCY-USDT` | CG futures taker | 30m | — | 1 / 0 |
| AGENC | `AGENCY-USDT` | CG futures taker | 4h | — | 1 / 0 |
| AGENC | `AGENCY-USDT` | CG aggregated liquidations | 1h | — | 2 / 0 |
| AGENC | `AGENCY-USDT` | CG aggregated OI | 15m | — | 2 / 0 |
| AGENC | `AGENCY-USDT` | CG aggregated OI | 30m | — | 1 / 0 |
| AGENC | `AGENCY-USDT` | CG spot taker | 15m | — | 2 / 0 |
| AGENC | `AGENCY-USDT` | CG spot taker | 1h | — | 2 / 0 |
| AGENC | `AGENCY-USDT` | CG spot taker | 30m | — | 1 / 0 |
| AGENC | `AGENCY-USDT` | CG spot taker | 4h | — | 1 / 0 |
| B2 | `B2-USDT` | CG funding | 1h | Bitunix | 2 / 0 |
| CLO | `CLO-USDT` | CG spot taker | 15m | — | 2 / 0 |
| CLO | `CLO-USDT` | CG spot taker | 1h | — | 2 / 0 |
| CLO | `CLO-USDT` | CG spot taker | 30m | — | 1 / 0 |
| CLO | `CLO-USDT` | CG spot taker | 4h | — | 1 / 0 |
| EDEN | `OPENEDEN-USDT` | CG funding | 1h | BingX | 2 / 0 |
| EDEN | `OPENEDEN-USDT` | CG aggregated liquidations | 1h | — | 2 / 0 |
| EDEN | `OPENEDEN-USDT` | CG aggregated OI | 15m | — | 2 / 0 |
| EDEN | `OPENEDEN-USDT` | CG aggregated OI | 1h | — | 2 / 0 |
| EDEN | `OPENEDEN-USDT` | CG aggregated OI | 30m | — | 1 / 0 |
| EDEN | `OPENEDEN-USDT` | CG spot taker | 15m | — | 2 / 0 |
| EDEN | `OPENEDEN-USDT` | CG spot taker | 1h | — | 2 / 0 |
| EDEN | `OPENEDEN-USDT` | CG spot taker | 30m | — | 1 / 0 |
| EDEN | `OPENEDEN-USDT` | CG spot taker | 4h | — | 1 / 0 |
| MONTRA | `MONTRA-USDT` | CG funding | 1h | LBank | 1 / 0 |
| MONTRA | `MONTRA-USDT` | CG aggregated liquidations | 1h | — | 1 / 0 |
| MONTRA | `MONTRA-USDT` | CG spot taker | 15m | — | 2 / 0 |
| MONTRA | `MONTRA-USDT` | CG spot taker | 1h | — | 1 / 0 |
| MONTRA | `MONTRA-USDT` | CG spot taker | 30m | — | 1 / 0 |
| MONTRA | `MONTRA-USDT` | CG spot taker | 4h | — | 1 / 0 |
| VRAX | `VRAX-USDT` | CG aggregated liquidations | 1h | — | 2 / 0 |
| VRAX | `VRAX-USDT` | CG spot taker | 15m | — | 2 / 0 |
| VRAX | `VRAX-USDT` | CG spot taker | 1h | — | 2 / 0 |
| VRAX | `VRAX-USDT` | CG spot taker | 30m | — | 1 / 0 |
| VRAX | `VRAX-USDT` | CG spot taker | 4h | — | 1 / 0 |
| 奶蛙 | `NAIWA-USDT` | CG funding | 1h | BingX | 1 / 0 |
| 奶蛙 | `NAIWA-USDT` | CG aggregated liquidations | 1h | — | 1 / 0 |
| 奶蛙 | `NAIWA-USDT` | CG spot taker | 15m | — | 2 / 0 |
| 奶蛙 | `NAIWA-USDT` | CG spot taker | 1h | — | 1 / 0 |
| 奶蛙 | `NAIWA-USDT` | CG spot taker | 30m | — | 1 / 0 |
| 奶蛙 | `NAIWA-USDT` | CG spot taker | 4h | — | 1 / 0 |

## Files and SHA-256

Hashes are the first 12 hexadecimal characters of SHA-256 over each `.jsonl.gz` file. DB record counts are JSONL rows; market record counts are raw API requests.

| File | JSONL rows / requests | SHA-256 (12) |
|---|---:|---|
| `db/pattern_decision_snapshots.jsonl.gz` | 1,872 | `59db1b48df74` |
| `db/scan_reject_log.jsonl.gz` | 2,147 | `7aaa328b5712` |
| `db/signals.jsonl.gz` | 3 | `978768726bcb` |
| `db/tracked_signals.jsonl.gz` | 1 | `3daec243da4d` |
| `market/bingx_15m_raw.jsonl.gz` | 25 | `6dfba5053d91` |
| `market/bingx_1h_raw.jsonl.gz` | 23 | `cc1ad20829a7` |
| `market/bingx_30m_raw.jsonl.gz` | 13 | `e54d48ec9fe8` |
| `market/bingx_4h_raw.jsonl.gz` | 14 | `66c49d46dc91` |
| `market/bingx_contracts_raw.jsonl.gz` | 1 | `a6c76efd5da0` |
| `market/coinglass_exchange_lists_raw.jsonl.gz` | 2 | `7c6911bb3d37` |
| `market/coinglass_funding_raw.jsonl.gz` | 149 | `f5cbf4586c9e` |
| `market/coinglass_liquidations_raw.jsonl.gz` | 23 | `fcd04d4a47f9` |
| `market/coinglass_open_interest_raw.jsonl.gz` | 61 | `d386382f42db` |
| `market/coinglass_volume_takers_raw.jsonl.gz` | 148 | `9267ba61c30d` |

**Totals:** production DB 4,023 rows across four tables; 287 market series; 456 market-history requests plus three discovery requests (BingX contracts and CoinGlass futures/spot exchange lists). The B2-USDT 4h BingX request initially hit rate limit `100410`; retry succeeded with 277 points.

The raw API files preserve request parameters, HTTP status, parsed response, and response body. They do not contain API credentials.
