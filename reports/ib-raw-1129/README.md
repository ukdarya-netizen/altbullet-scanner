# IB raw export — 2026-11-29

Raw export only. No analysis performed. Production was accessed with read-only `SELECT`; no CoinGlass or BingX requests were made. Cache range is 2026-10-20 00:00:00 UTC through the export cutoff **2026-11-29T11:08:32.716872Z** (inclusive). Database cutoff is also **2026-11-29T11:08:32.716872Z**.

## Files and row counts

| File | Data rows (header excluded where applicable) | Gzip bytes |
|---|---:|---:|
| `tracked_signals.jsonl.gz` | 280 | 336930 |
| `pattern_decision_snapshots.jsonl.gz` | 80661 | 18799409 |
| `stealth_hourly_snapshots.jsonl.gz` | 474 | 5115601 |
| `bingx_15m.csv.gz` | 2066198 | 33247222 |
| `coinglass_spot_15m.csv.gz` | 1388515 | 19494587 |
| `coinglass_futures_15m.csv.gz` | 1544591 | 23493124 |

- Unique symbols in the union of signal and decision-snapshot records: **570**.
- `tracked_signals` includes every `impulse_buy` row from the start date regardless of status, including reclassified rows.
- `pattern_decision_snapshots` includes all `fired` and `rejected` decision rows in the requested period, with every column.
- CSV `time` values are Unix milliseconds as stored in the local cache. CoinGlass `volume_usd` is blank where the cache has no such field; no volume was inferred from `buy` and `sell`.
- Cache records are deduplicated by symbol and timestamp. Existing wide 15m files are read first; narrow report-window caches fill timestamps not already present.

## SQL used

Parameterized, paginated read-only production queries; the database export files preserve each selected row as JSONL.

### `tracked_signals.jsonl.gz`

```sql
SELECT * FROM tracked_signals
WHERE sentiment_key = 'impulse_buy'
  AND detected_at >= $1::timestamptz
  AND detected_at <= $2::timestamptz
ORDER BY detected_at, id
LIMIT $3 OFFSET $4;
```
Parameters: `$1 = '2026-11-01T00:00:00Z'`, `$2 = '2026-11-29T11:08:32.716872Z'`, `$3 = page size`, `$4 = page offset`.

### `pattern_decision_snapshots.jsonl.gz`

```sql
SELECT * FROM pattern_decision_snapshots
WHERE pattern_key = 'impulse_buy'
  AND decision_kind IN ('fired', 'rejected')
  AND decision_at >= $1::timestamptz
  AND decision_at < $2::timestamptz
  AND decision_at <= $3::timestamptz
ORDER BY decision_at, id
LIMIT $4 OFFSET $5;
```
Parameters: `$1 = '2026-11-01T00:00:00Z'`, `$2 = '2026-11-30T00:00:00Z'`, `$3 = '2026-11-29T11:08:32.716872Z'`, `$4 = page size`, `$5 = page offset`.

### `stealth_hourly_snapshots.jsonl.gz`

```sql
SELECT h.* FROM stealth_hourly_snapshots h
JOIN tracked_signals s ON s.id = h.tracked_signal_id
WHERE s.sentiment_key = 'impulse_buy'
  AND s.detected_at >= $1::timestamptz
  AND s.detected_at <= $2::timestamptz
  AND h.snapshot_at <= $2::timestamptz
ORDER BY h.id
LIMIT $3 OFFSET $4;
```
Parameters: `$1 = '2026-11-01T00:00:00Z'`, `$2 = '2026-11-29T11:08:32.716872Z'`, `$3 = page size`, `$4 = page offset`.

## Missing cache coverage (no rows in requested window)

- BingX 15m: AGENCY-USDT, CENT-USDT, CLAUS-USDT, DARKSWAP-USDT, JEANPHIL-USDT, ZCAT-USDT
- CoinGlass aggregated spot 15m: 10000NEX-USDT, 4-USDT, AEONBSC-USDT, AGENCY-USDT, AGRIPPA-USDT, AGT-USDT, AMEMECOIN-USDT, ANSEM-USDT, BATON-USDT, BEN-USDT, BIKETYSON-USDT, BITLIGHT-USDT, BNLIFE-USDT, BROCCOLIF3B-USDT, BULLA-USDT, BUN-USDT, CENT-USDT, CHOO-USDT, CITREA-USDT, CLAUDIA-USDT, CLAUS-USDT, CLO-USDT, CYBERLEEK-USDT, DACITY-USDT, DACITYCOIN-USDT, DARKSWAP-USDT, DATANETWORK-USDT, DCTY-USDT, DOPE-USDT, EDGEX-USDT, FIGHTID-USDT, FIONA-USDT, FLOAT-USDT, FTR-USDT, GANG-USDT, GATO-USDT, GENSYN-USDT, GMBSC-USDT, GRAMTON-USDT, GTA6-USDT, HAJIMI-USDT, HOOKED-USDT, HYPERLANE-USDT, JACKET-USDT, JAGENT-USDT, JEANPHIL-USDT, KIMCHI-USDT, KNOTS-USDT, KNTQ-USDT, KOR-USDT, LONGXIA-USDT, LYN-USDT, METEORA-USDT, MIHAO-USDT, MONAD-USDT, MONTRA-USDT, NEARKAT-USDT, NIUBI-USDT, NIULAI-USDT, NOMINA-USDT, NULLMASK-USDT, OPENEDEN-USDT, OPENLEDGER-USDT, PHAROS-USDT, PI-USDT, PLAYSOUT-USDT, PREDICT-USDT, PRIORS-USDT, PUSSY-USDT, REDSTONE-USDT, SPACECOIN-USDT, SPORTFUN-USDT, STAR-USDT, TRUMPSOL-USDT, TRUTH-USDT, VEIL-USDT, VRAX-USDT, WOTAMALAILE-USDT
- CoinGlass aggregated futures 15m: AGENCY-USDT, BATON-USDT, CENT-USDT, CLAUS-USDT, DARKSWAP-USDT, DOPE-USDT, HOOKED-USDT, JEANPHIL-USDT, KNTQ-USDT, KOR-USDT, NIULAI-USDT, PI-USDT

## Snapshot day row counts

- 2026-11-01: 6071
- 2026-11-02: 3409
- 2026-11-03: 907
- 2026-11-04: 248
- 2026-11-05: 811
- 2026-11-06: 1341
- 2026-11-07: 1333
- 2026-11-08: 2110
- 2026-11-09: 2207
- 2026-11-10: 3331
- 2026-11-11: 3266
- 2026-11-12: 3256
- 2026-11-13: 3180
- 2026-11-14: 3215
- 2026-11-15: 3136
- 2026-11-16: 3207
- 2026-11-17: 3278
- 2026-11-18: 3233
- 2026-11-19: 3272
- 2026-11-20: 3272
- 2026-11-21: 3113
- 2026-11-22: 2963
- 2026-11-23: 2986
- 2026-11-24: 3016
- 2026-11-25: 3277
- 2026-11-26: 3281
- 2026-11-27: 3260
- 2026-11-28: 3168
- 2026-11-29: 1514

Total decision snapshot rows in the exported daily pages: **80661**.

## Local cache read errors

None.
