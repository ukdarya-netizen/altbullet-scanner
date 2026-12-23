# TOWNS recovery export

- Period: `2026-12-22T20:00:00.000Z` to `2026-12-23T00:00:00.000Z` (UTC; input times were Dubai, UTC+4).
- Each JSONL file contains one JSON record per line. `summary.json` is preserved verbatim from the recovery tool; its physical line count is shown below.

| File | Lines | SHA-256 |
|---|---:|---|
| `binance_book_fut.jsonl` | 240 | `fe387e462a4f1467ca0233a8f439ab05d25270e60b325e2f843b50452acdd106` |
| `binance_book_spot.jsonl` | 240 | `00bf00af584bcc14016934b88f29a427c11c013a260573af1b14210baebeab73` |
| `bybit_bands_fut.jsonl` | 0 | `e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855` |
| `bybit_book_spot_2026-12-22.jsonl` | 240 | `c4dbf755a4bdf3628ac9af518b189332ba25d8d6e9d3b5e5ca6ff937f423567e` |
| `bybit_trades_fut_2026-12-22.jsonl` | 0 | `e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855` |
| `bybit_trades_spot_2026-12-22.jsonl` | 2172 | `33da49de33cef8b214488061f95a7160a53abb0855853acd74b066e0fbabb75e` |
| `cg_fut_taker_1m.jsonl` | 240 | `4de26c73bc46ab6e02e083f00271c140c2af85c0e4b84250dda18c01ac44db91` |
| `cg_liq_1m.jsonl` | 240 | `276d246ca08974547f1313172a70cf33e65d3208fb6987c8c7f8d8318e60fd08` |
| `cg_oi_1m.jsonl` | 240 | `6457b3c5b2d55a21d2b88da5a11391fd07dcd439172bd1cf3ea720a4d9ce6b64` |
| `cg_spot_taker_1m.jsonl` | 240 | `b5333c05857fc2d87dc4cf9dd4c24c6aed25795f7856e573ff8c4eb1d090cf43` |
| `klines_bingx_fut.jsonl` | 240 | `bccaa35f3b6571bd472b1ed2e952834578bde5ba46efb929766e640acbba9461` |
| `klines_bingx_spot.jsonl` | 240 | `4ff94e55244d59bc27fea4b82ecf0ba47b57a892b3d4cf31c9aad748033c0ec7` |
| `klines_bitget_fut.jsonl` | 240 | `8756b33f4d50f3188ff2854124781fd3667c173ae2947e94ae682bfe9440ee7b` |
| `klines_bitget_spot.jsonl` | 240 | `330b69c2e935b9122e97aceb892e1f6b68d38c9a3c0806d2d5a55d59bb07cdc1` |
| `klines_coinbase_spot.jsonl` | 170 | `48f40a7437bc0d06abb185d1573b56c8ee821985a778b467db5462ac7f6aaec2` |
| `klines_gate_fut.jsonl` | 240 | `56365bdf8f14b1bb97b47dc6b815f1b656a2185cf3a4ad89803dac2c9031ece3` |
| `klines_gate_spot.jsonl` | 240 | `d40679eb3e31c16e9ace9c952ab64a80973ccd3defe35a61ca9ed22e60f03cab` |
| `klines_kucoin_fut.jsonl` | 57 | `7e754443932f47b036a88f3c754165332a7f9e0a0123732340c70e216ce3cdc4` |
| `klines_kucoin_spot.jsonl` | 240 | `cb0af6c934813b83587913dde5251f634ac49d8ce304a6734e09cfb849216e5e` |
| `klines_mexc_fut.jsonl` | 240 | `691153c80dd2961b9ab9670fe7096c5dd212a624fdba8e176717cdabacbb8ee4` |
| `klines_mexc_spot.jsonl` | 133 | `e4223c5707f6cc4657c30253beae765517d08eba80f7012a244cb4f0c6b63525` |
| `llo.jsonl` | 4 | `1c5839bcafda196eee3a30140035e044ea4cba3b18ad6a767248dec7664bad4a` |
| `summary.json` | 32 | `f3c6c09a5684576551629c5b99467a299cfd1b6b202928fa52ec782ed28031fa` |

## Tool summary.json (verbatim)

```json
{
  "coin": "TOWNS",
  "fromUtc": "2026-12-22T20:00:00.000Z",
  "toUtc": "2026-12-23T00:00:00.000Z",
  "files": {
    "cg_fut_taker_1m": 240,
    "cg_spot_taker_1m": 240,
    "cg_liq_1m": 240,
    "cg_oi_1m": 240,
    "binance_book_fut": 240,
    "binance_book_spot": 240,
    "bybit_bands_fut": 0,
    "llo": 4,
    "klines_bingx_fut": 240,
    "klines_bingx_spot": 240,
    "klines_bitget_fut": 240,
    "klines_bitget_spot": 240,
    "klines_gate_fut": 240,
    "klines_gate_spot": 240,
    "klines_mexc_fut": 240,
    "klines_mexc_spot": 133,
    "klines_kucoin_fut": 57,
    "klines_kucoin_spot": 240,
    "klines_coinbase_spot": 170,
    "bybit_trades_fut_2026-12-22": 0,
    "bybit_trades_spot_2026-12-22": 2172,
    "bybit_book_spot_2026-12-22": 240
  },
  "failed": [
    "bybit trades fut 2026-12-22: not published",
    "bybit book fut 2026-12-22: not published"
  ]
}
```
