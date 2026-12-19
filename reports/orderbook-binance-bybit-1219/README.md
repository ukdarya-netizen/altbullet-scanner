# Public exchange archives — orderbook-binance-bybit-1219

All archive dates are UTC (2026). Only public unauthenticated files are included; no production database was read. Coin symbols were used as provided, with no aliases.

- Requested coin-days: 48 across 22 tickers.
- Downloaded files: 79; total bytes: 1,454,463,406.
- Missing/error rows: 68.
- Bybit orderbook selection: `ob500` when listed; otherwise `ob200`; one orderbook archive per coin-day.

## Initial access check

| Source | Exact probe URL | HTTP | Result |
|---|---|---:|---|
| Binance USDT-M futures bookDepth | `https://data.binance.vision/data/futures/um/daily/bookDepth/DOODUSDT/DOODUSDT-bookDepth-2026-12-12.zip` | 200 | Initial HEAD; content-length 553179 bytes. |
| Bybit linear trades | `https://public.bybit.com/trading/DOODUSDT/DOODUSDT2026-12-12.csv.gz` | 200 | Initial HEAD; content-length 7987553 bytes. |
| Bybit linear orderbook ob500 variant | `https://quote-saver.bycsi.com/orderbook/linear/DOODUSDT/2026-12-12_DOODUSDT_ob500.data.zip` | 404 | Initial HEAD; ob500 file absent. |
| Bybit linear orderbook ob200 | `https://quote-saver.bycsi.com/orderbook/linear/DOODUSDT/2026-12-12_DOODUSDT_ob200.data.zip` | 200 | Initial HEAD; content-length 23764438 bytes; this variant will be used when available. |

## Downloaded files

| Coin | Exchange | Type | UTC date | Path | Size (bytes) | SHA-256 (12) | HTTP | ZIP entries |
|---|---|---|---|---|---:|---|---:|---:|
| AT | Binance USDT-M | bookDepth | 2026-12-10 | `archives/binance-bookdepth/ATUSDT/ATUSDT-bookDepth-2026-12-10.zip` | 491,611 | `ac670b597fd0` | 200 | 1 |
| AT | Bybit linear | orderbook ob200 | 2026-12-10 | `archives/bybit-orderbook/ATUSDT/2026-12-10_ATUSDT_ob200.data.zip` | 3,056,724 | `e8b211a51dc0` | 200 | 1 |
| AT | Bybit linear | trades | 2026-12-10 | `archives/bybit-trades/ATUSDT/ATUSDT2026-12-10.csv.gz` | 169,019 | `e0ca24df4136` | 200 | — |
| PHAROS | Binance USDT-M | bookDepth | 2026-12-10 | `archives/binance-bookdepth/PHAROSUSDT/PHAROSUSDT-bookDepth-2026-12-10.zip` | 447,938 | `6bf8eb0791ff` | 200 | 1 |
| PHAROS | Bybit linear | orderbook ob200 | 2026-12-10 | `archives/bybit-orderbook/PHAROSUSDT/2026-12-10_PHAROSUSDT_ob200.data.zip` | 3,418,938 | `a7f1d3fe5748` | 200 | 1 |
| PHAROS | Bybit linear | trades | 2026-12-10 | `archives/bybit-trades/PHAROSUSDT/PHAROSUSDT2026-12-10.csv.gz` | 166,268 | `e466089f186e` | 200 | — |
| AT | Binance USDT-M | bookDepth | 2026-12-11 | `archives/binance-bookdepth/ATUSDT/ATUSDT-bookDepth-2026-12-11.zip` | 517,789 | `f5ac8dae7031` | 200 | 1 |
| AT | Bybit linear | orderbook ob200 | 2026-12-11 | `archives/bybit-orderbook/ATUSDT/2026-12-11_ATUSDT_ob200.data.zip` | 224,033,701 | `9ac94efec803` | 200 | 1 |
| AT | Bybit linear | trades | 2026-12-11 | `archives/bybit-trades/ATUSDT/ATUSDT2026-12-11.csv.gz` | 80,158,175 | `9c5760d8e6fa` | 200 | — |
| DOOD | Binance USDT-M | bookDepth | 2026-12-11 | `archives/binance-bookdepth/DOODUSDT/DOODUSDT-bookDepth-2026-12-11.zip` | 536,473 | `02d5ae1972bb` | 200 | 1 |
| DOOD | Bybit linear | orderbook ob200 | 2026-12-11 | `archives/bybit-orderbook/DOODUSDT/2026-12-11_DOODUSDT_ob200.data.zip` | 2,489,834 | `54781a46df4f` | 200 | 1 |
| DOOD | Bybit linear | trades | 2026-12-11 | `archives/bybit-trades/DOODUSDT/DOODUSDT2026-12-11.csv.gz` | 335,858 | `0513f5e4d748` | 200 | — |
| PHAROS | Binance USDT-M | bookDepth | 2026-12-11 | `archives/binance-bookdepth/PHAROSUSDT/PHAROSUSDT-bookDepth-2026-12-11.zip` | 461,008 | `c0b73f76b977` | 200 | 1 |
| PHAROS | Bybit linear | orderbook ob200 | 2026-12-11 | `archives/bybit-orderbook/PHAROSUSDT/2026-12-11_PHAROSUSDT_ob200.data.zip` | 38,023,243 | `d3bc99047229` | 200 | 1 |
| PHAROS | Bybit linear | trades | 2026-12-11 | `archives/bybit-trades/PHAROSUSDT/PHAROSUSDT2026-12-11.csv.gz` | 10,755,983 | `2f693c138842` | 200 | — |
| DOOD | Binance USDT-M | bookDepth | 2026-12-12 | `archives/binance-bookdepth/DOODUSDT/DOODUSDT-bookDepth-2026-12-12.zip` | 553,179 | `414ad850ac9e` | 200 | 1 |
| DOOD | Bybit linear | orderbook ob200 | 2026-12-12 | `archives/bybit-orderbook/DOODUSDT/2026-12-12_DOODUSDT_ob200.data.zip` | 23,764,438 | `9afb17951fb7` | 200 | 1 |
| DOOD | Bybit linear | trades | 2026-12-12 | `archives/bybit-trades/DOODUSDT/DOODUSDT2026-12-12.csv.gz` | 7,987,553 | `ee4919d7a7f9` | 200 | — |
| TAIKO | Binance USDT-M | bookDepth | 2026-12-12 | `archives/binance-bookdepth/TAIKOUSDT/TAIKOUSDT-bookDepth-2026-12-12.zip` | 480,544 | `190948cb35eb` | 200 | 1 |
| TAIKO | Bybit linear | orderbook ob200 | 2026-12-12 | `archives/bybit-orderbook/TAIKOUSDT/2026-12-12_TAIKOUSDT_ob200.data.zip` | 4,034,993 | `da0f89556050` | 200 | 1 |
| TAIKO | Bybit linear | trades | 2026-12-12 | `archives/bybit-trades/TAIKOUSDT/TAIKOUSDT2026-12-12.csv.gz` | 227,339 | `645e3565fd64` | 200 | — |
| TAIKO | Binance USDT-M | bookDepth | 2026-12-13 | `archives/binance-bookdepth/TAIKOUSDT/TAIKOUSDT-bookDepth-2026-12-13.zip` | 486,371 | `d93c371f8d75` | 200 | 1 |
| TAIKO | Bybit linear | orderbook ob200 | 2026-12-13 | `archives/bybit-orderbook/TAIKOUSDT/2026-12-13_TAIKOUSDT_ob200.data.zip` | 8,819,561 | `69467693929c` | 200 | 1 |
| TAIKO | Bybit linear | trades | 2026-12-13 | `archives/bybit-trades/TAIKOUSDT/TAIKOUSDT2026-12-13.csv.gz` | 1,100,143 | `735601011fdc` | 200 | — |
| ARK | Binance USDT-M | bookDepth | 2026-12-14 | `archives/binance-bookdepth/ARKUSDT/ARKUSDT-bookDepth-2026-12-14.zip` | 476,533 | `34f202d28366` | 200 | 1 |
| ARK | Bybit linear | orderbook ob200 | 2026-12-14 | `archives/bybit-orderbook/ARKUSDT/2026-12-14_ARKUSDT_ob200.data.zip` | 9,215,298 | `dc01a936c41e` | 200 | 1 |
| ARK | Bybit linear | trades | 2026-12-14 | `archives/bybit-trades/ARKUSDT/ARKUSDT2026-12-14.csv.gz` | 1,288,856 | `00bf43fe40e3` | 200 | — |
| BASED | Binance USDT-M | bookDepth | 2026-12-14 | `archives/binance-bookdepth/BASEDUSDT/BASEDUSDT-bookDepth-2026-12-14.zip` | 502,967 | `681847dae15c` | 200 | 1 |
| BASED | Bybit linear | orderbook ob200 | 2026-12-14 | `archives/bybit-orderbook/BASEDUSDT/2026-12-14_BASEDUSDT_ob200.data.zip` | 8,392,886 | `72a829d836be` | 200 | 1 |
| BASED | Bybit linear | trades | 2026-12-14 | `archives/bybit-trades/BASEDUSDT/BASEDUSDT2026-12-14.csv.gz` | 811,154 | `4cc033092873` | 200 | — |
| FRAX | Binance USDT-M | bookDepth | 2026-12-14 | `archives/binance-bookdepth/FRAXUSDT/FRAXUSDT-bookDepth-2026-12-14.zip` | 444,424 | `4d5d59ed32fa` | 200 | 1 |
| POWER | Binance USDT-M | bookDepth | 2026-12-14 | `archives/binance-bookdepth/POWERUSDT/POWERUSDT-bookDepth-2026-12-14.zip` | 506,619 | `f7a606e992f6` | 200 | 1 |
| POWER | Bybit linear | orderbook ob200 | 2026-12-14 | `archives/bybit-orderbook/POWERUSDT/2026-12-14_POWERUSDT_ob200.data.zip` | 62,142,103 | `4742113316d9` | 200 | 1 |
| POWER | Bybit linear | trades | 2026-12-14 | `archives/bybit-trades/POWERUSDT/POWERUSDT2026-12-14.csv.gz` | 13,407,712 | `f3610a3e51ac` | 200 | — |
| TAIKO | Binance USDT-M | bookDepth | 2026-12-14 | `archives/binance-bookdepth/TAIKOUSDT/TAIKOUSDT-bookDepth-2026-12-14.zip` | 522,297 | `a5b999d93df4` | 200 | 1 |
| TAIKO | Bybit linear | orderbook ob200 | 2026-12-14 | `archives/bybit-orderbook/TAIKOUSDT/2026-12-14_TAIKOUSDT_ob200.data.zip` | 181,934,793 | `d3a0ace8a55f` | 200 | 1 |
| TAIKO | Bybit linear | trades | 2026-12-14 | `archives/bybit-trades/TAIKOUSDT/TAIKOUSDT2026-12-14.csv.gz` | 64,678,456 | `8537116ce2c5` | 200 | — |
| AEON | Bybit linear | orderbook ob200 | 2026-12-15 | `archives/bybit-orderbook/AEONUSDT/2026-12-15_AEONUSDT_ob200.data.zip` | 3,681,911 | `4cf068094d87` | 200 | 1 |
| AEON | Bybit linear | trades | 2026-12-15 | `archives/bybit-trades/AEONUSDT/AEONUSDT2026-12-15.csv.gz` | 421,258 | `22d13e3d4f5e` | 200 | — |
| ARK | Binance USDT-M | bookDepth | 2026-12-15 | `archives/binance-bookdepth/ARKUSDT/ARKUSDT-bookDepth-2026-12-15.zip` | 480,548 | `370a71fb870e` | 200 | 1 |
| ARK | Bybit linear | orderbook ob200 | 2026-12-15 | `archives/bybit-orderbook/ARKUSDT/2026-12-15_ARKUSDT_ob200.data.zip` | 49,179,800 | `3be723aeb950` | 200 | 1 |
| ARK | Bybit linear | trades | 2026-12-15 | `archives/bybit-trades/ARKUSDT/ARKUSDT2026-12-15.csv.gz` | 22,535,578 | `05f0f687d2f8` | 200 | — |
| B2 | Binance USDT-M | bookDepth | 2026-12-15 | `archives/binance-bookdepth/B2USDT/B2USDT-bookDepth-2026-12-15.zip` | 438,403 | `931d5c1437da` | 200 | 1 |
| B2 | Bybit linear | orderbook ob200 | 2026-12-15 | `archives/bybit-orderbook/B2USDT/2026-12-15_B2USDT_ob200.data.zip` | 4,133,878 | `e4b28abfd176` | 200 | 1 |
| B2 | Bybit linear | trades | 2026-12-15 | `archives/bybit-trades/B2USDT/B2USDT2026-12-15.csv.gz` | 383,148 | `64c8801647a4` | 200 | — |
| BASED | Binance USDT-M | bookDepth | 2026-12-15 | `archives/binance-bookdepth/BASEDUSDT/BASEDUSDT-bookDepth-2026-12-15.zip` | 501,044 | `1253e60859f9` | 200 | 1 |
| BASED | Bybit linear | orderbook ob200 | 2026-12-15 | `archives/bybit-orderbook/BASEDUSDT/2026-12-15_BASEDUSDT_ob200.data.zip` | 26,522,973 | `3ba4319da112` | 200 | 1 |
| BASED | Bybit linear | trades | 2026-12-15 | `archives/bybit-trades/BASEDUSDT/BASEDUSDT2026-12-15.csv.gz` | 6,201,078 | `09fb374b3bfd` | 200 | — |
| CLO | Binance USDT-M | bookDepth | 2026-12-15 | `archives/binance-bookdepth/CLOUSDT/CLOUSDT-bookDepth-2026-12-15.zip` | 486,855 | `f639e01e8029` | 200 | 1 |
| CLO | Bybit linear | orderbook ob200 | 2026-12-15 | `archives/bybit-orderbook/CLOUSDT/2026-12-15_CLOUSDT_ob200.data.zip` | 4,403,500 | `00c58b7b0492` | 200 | 1 |
| CLO | Bybit linear | trades | 2026-12-15 | `archives/bybit-trades/CLOUSDT/CLOUSDT2026-12-15.csv.gz` | 164,047 | `83ab05f8fb96` | 200 | — |
| FRAX | Binance USDT-M | bookDepth | 2026-12-15 | `archives/binance-bookdepth/FRAXUSDT/FRAXUSDT-bookDepth-2026-12-15.zip` | 470,548 | `51bab5f467d8` | 200 | 1 |
| POWER | Binance USDT-M | bookDepth | 2026-12-15 | `archives/binance-bookdepth/POWERUSDT/POWERUSDT-bookDepth-2026-12-15.zip` | 504,018 | `93d1924b7047` | 200 | 1 |
| POWER | Bybit linear | orderbook ob200 | 2026-12-15 | `archives/bybit-orderbook/POWERUSDT/2026-12-15_POWERUSDT_ob200.data.zip` | 74,696,558 | `dc02023f8fbe` | 200 | 1 |
| POWER | Bybit linear | trades | 2026-12-15 | `archives/bybit-trades/POWERUSDT/POWERUSDT2026-12-15.csv.gz` | 14,269,325 | `6c1399ddd2b9` | 200 | — |
| AEON | Bybit linear | orderbook ob200 | 2026-12-16 | `archives/bybit-orderbook/AEONUSDT/2026-12-16_AEONUSDT_ob200.data.zip` | 3,613,496 | `84d35fed6561` | 200 | 1 |
| AEON | Bybit linear | trades | 2026-12-16 | `archives/bybit-trades/AEONUSDT/AEONUSDT2026-12-16.csv.gz` | 721,371 | `e03e9a3d2b7a` | 200 | — |
| B2 | Binance USDT-M | bookDepth | 2026-12-16 | `archives/binance-bookdepth/B2USDT/B2USDT-bookDepth-2026-12-16.zip` | 443,909 | `0044952e2887` | 200 | 1 |
| B2 | Bybit linear | orderbook ob200 | 2026-12-16 | `archives/bybit-orderbook/B2USDT/2026-12-16_B2USDT_ob200.data.zip` | 9,080,773 | `dc8dca4ddfc3` | 200 | 1 |
| B2 | Bybit linear | trades | 2026-12-16 | `archives/bybit-trades/B2USDT/B2USDT2026-12-16.csv.gz` | 1,129,957 | `b0341876d9d5` | 200 | — |
| BLESS | Binance USDT-M | bookDepth | 2026-12-16 | `archives/binance-bookdepth/BLESSUSDT/BLESSUSDT-bookDepth-2026-12-16.zip` | 546,188 | `36288e3ff39b` | 200 | 1 |
| BLESS | Bybit linear | orderbook ob200 | 2026-12-16 | `archives/bybit-orderbook/BLESSUSDT/2026-12-16_BLESSUSDT_ob200.data.zip` | 26,345,451 | `2cdf4ed8f40c` | 200 | 1 |
| BLESS | Bybit linear | trades | 2026-12-16 | `archives/bybit-trades/BLESSUSDT/BLESSUSDT2026-12-16.csv.gz` | 3,370,541 | `737c6eab2e3f` | 200 | — |
| CLO | Binance USDT-M | bookDepth | 2026-12-16 | `archives/binance-bookdepth/CLOUSDT/CLOUSDT-bookDepth-2026-12-16.zip` | 507,175 | `01d543c829b9` | 200 | 1 |
| CLO | Bybit linear | orderbook ob200 | 2026-12-16 | `archives/bybit-orderbook/CLOUSDT/2026-12-16_CLOUSDT_ob200.data.zip` | 106,373,627 | `5426511828fb` | 200 | 1 |
| CLO | Bybit linear | trades | 2026-12-16 | `archives/bybit-trades/CLOUSDT/CLOUSDT2026-12-16.csv.gz` | 42,386,226 | `953276250501` | 200 | — |
| NOT | Binance USDT-M | bookDepth | 2026-12-16 | `archives/binance-bookdepth/NOTUSDT/NOTUSDT-bookDepth-2026-12-16.zip` | 588,549 | `6e9cdd9d6584` | 200 | 1 |
| NOT | Bybit linear | orderbook ob200 | 2026-12-16 | `archives/bybit-orderbook/NOTUSDT/2026-12-16_NOTUSDT_ob200.data.zip` | 5,345,655 | `8a6730467a23` | 200 | 1 |
| NOT | Bybit linear | trades | 2026-12-16 | `archives/bybit-trades/NOTUSDT/NOTUSDT2026-12-16.csv.gz` | 663,053 | `da8ef314f45d` | 200 | — |
| TAKE | Binance USDT-M | bookDepth | 2026-12-16 | `archives/binance-bookdepth/TAKEUSDT/TAKEUSDT-bookDepth-2026-12-16.zip` | 492,329 | `c82bd7d81482` | 200 | 1 |
| AEON | Bybit linear | orderbook ob200 | 2026-12-17 | `archives/bybit-orderbook/AEONUSDT/2026-12-17_AEONUSDT_ob200.data.zip` | 28,148,930 | `dae2afaeb010` | 200 | 1 |
| AEON | Bybit linear | trades | 2026-12-17 | `archives/bybit-trades/AEONUSDT/AEONUSDT2026-12-17.csv.gz` | 8,780,289 | `ef06f60e7f03` | 200 | — |
| BLESS | Binance USDT-M | bookDepth | 2026-12-17 | `archives/binance-bookdepth/BLESSUSDT/BLESSUSDT-bookDepth-2026-12-17.zip` | 551,635 | `85e1945e7f5c` | 200 | 1 |
| BLESS | Bybit linear | orderbook ob200 | 2026-12-17 | `archives/bybit-orderbook/BLESSUSDT/2026-12-17_BLESSUSDT_ob200.data.zip` | 47,998,357 | `4c6a13d716d0` | 200 | 1 |
| BLESS | Bybit linear | trades | 2026-12-17 | `archives/bybit-trades/BLESSUSDT/BLESSUSDT2026-12-17.csv.gz` | 8,294,238 | `20b478fdefb6` | 200 | — |
| NOT | Binance USDT-M | bookDepth | 2026-12-17 | `archives/binance-bookdepth/NOTUSDT/NOTUSDT-bookDepth-2026-12-17.zip` | 609,667 | `b88718081517` | 200 | 1 |
| NOT | Bybit linear | orderbook ob200 | 2026-12-17 | `archives/bybit-orderbook/NOTUSDT/2026-12-17_NOTUSDT_ob200.data.zip` | 133,191,842 | `0cf5001e721f` | 200 | 1 |
| NOT | Bybit linear | trades | 2026-12-17 | `archives/bybit-trades/NOTUSDT/NOTUSDT2026-12-17.csv.gz` | 58,473,155 | `0d3cd46cd7b8` | 200 | — |
| TAKE | Binance USDT-M | bookDepth | 2026-12-17 | `archives/binance-bookdepth/TAKEUSDT/TAKEUSDT-bookDepth-2026-12-17.zip` | 491,742 | `f686d2cd1f7b` | 200 | 1 |

## Missing or unavailable files

Every missing URL and observed HTTP response is listed. `—` means there was no HTTP response. No ticker substitutions were made.

| Coin | Exchange | Type | UTC date | Exact URL | HTTP | Reason |
|---|---|---|---|---|---:|---|
| NAIWA | Binance USDT-M | bookDepth | 2026-12-11 | `https://data.binance.vision/data/futures/um/daily/bookDepth/NAIWAUSDT/NAIWAUSDT-bookDepth-2026-12-11.zip` | 404 | https://data.binance.vision/data/futures/um/daily/bookDepth/NAIWAUSDT/NAIWAUSDT-bookDepth-2026-12-11.zip |
| NAIWA | Bybit linear | orderbook directory | 2026-12-11 | `https://quote-saver.bycsi.com/orderbook/linear/NAIWAUSDT/` | 404 | directory unavailable; no archive requested |
| NAIWA | Bybit linear | trades | 2026-12-11 | `https://public.bybit.com/trading/NAIWAUSDT/NAIWAUSDT2026-12-11.csv.gz` | 404 | https://public.bybit.com/trading/NAIWAUSDT/NAIWAUSDT2026-12-11.csv.gz |
| VRAX | Binance USDT-M | bookDepth | 2026-12-11 | `https://data.binance.vision/data/futures/um/daily/bookDepth/VRAXUSDT/VRAXUSDT-bookDepth-2026-12-11.zip` | 404 | https://data.binance.vision/data/futures/um/daily/bookDepth/VRAXUSDT/VRAXUSDT-bookDepth-2026-12-11.zip |
| VRAX | Bybit linear | orderbook directory | 2026-12-11 | `https://quote-saver.bycsi.com/orderbook/linear/VRAXUSDT/` | 404 | directory unavailable; no archive requested |
| VRAX | Bybit linear | trades | 2026-12-11 | `https://public.bybit.com/trading/VRAXUSDT/VRAXUSDT2026-12-11.csv.gz` | 404 | https://public.bybit.com/trading/VRAXUSDT/VRAXUSDT2026-12-11.csv.gz |
| DOOD | Bybit linear | orderbook ob500 variant probe | 2026-12-12 | `https://quote-saver.bycsi.com/orderbook/linear/DOODUSDT/2026-12-12_DOODUSDT_ob500.data.zip` | 404 | Alternate ob200 archive was available and downloaded. |
| FLOAT | Binance USDT-M | bookDepth | 2026-12-12 | `https://data.binance.vision/data/futures/um/daily/bookDepth/FLOATUSDT/FLOATUSDT-bookDepth-2026-12-12.zip` | 404 | https://data.binance.vision/data/futures/um/daily/bookDepth/FLOATUSDT/FLOATUSDT-bookDepth-2026-12-12.zip |
| FLOAT | Bybit linear | orderbook directory | 2026-12-12 | `https://quote-saver.bycsi.com/orderbook/linear/FLOATUSDT/` | 404 | directory unavailable; no archive requested |
| FLOAT | Bybit linear | trades | 2026-12-12 | `https://public.bybit.com/trading/FLOATUSDT/FLOATUSDT2026-12-12.csv.gz` | 404 | https://public.bybit.com/trading/FLOATUSDT/FLOATUSDT2026-12-12.csv.gz |
| NAIWA | Binance USDT-M | bookDepth | 2026-12-12 | `https://data.binance.vision/data/futures/um/daily/bookDepth/NAIWAUSDT/NAIWAUSDT-bookDepth-2026-12-12.zip` | 404 | https://data.binance.vision/data/futures/um/daily/bookDepth/NAIWAUSDT/NAIWAUSDT-bookDepth-2026-12-12.zip |
| NAIWA | Bybit linear | orderbook directory | 2026-12-12 | `https://quote-saver.bycsi.com/orderbook/linear/NAIWAUSDT/` | 404 | directory unavailable; no archive requested |
| NAIWA | Bybit linear | trades | 2026-12-12 | `https://public.bybit.com/trading/NAIWAUSDT/NAIWAUSDT2026-12-12.csv.gz` | 404 | https://public.bybit.com/trading/NAIWAUSDT/NAIWAUSDT2026-12-12.csv.gz |
| VRAX | Binance USDT-M | bookDepth | 2026-12-12 | `https://data.binance.vision/data/futures/um/daily/bookDepth/VRAXUSDT/VRAXUSDT-bookDepth-2026-12-12.zip` | 404 | https://data.binance.vision/data/futures/um/daily/bookDepth/VRAXUSDT/VRAXUSDT-bookDepth-2026-12-12.zip |
| VRAX | Bybit linear | orderbook directory | 2026-12-12 | `https://quote-saver.bycsi.com/orderbook/linear/VRAXUSDT/` | 404 | directory unavailable; no archive requested |
| VRAX | Bybit linear | trades | 2026-12-12 | `https://public.bybit.com/trading/VRAXUSDT/VRAXUSDT2026-12-12.csv.gz` | 404 | https://public.bybit.com/trading/VRAXUSDT/VRAXUSDT2026-12-12.csv.gz |
| FLOAT | Binance USDT-M | bookDepth | 2026-12-13 | `https://data.binance.vision/data/futures/um/daily/bookDepth/FLOATUSDT/FLOATUSDT-bookDepth-2026-12-13.zip` | 404 | https://data.binance.vision/data/futures/um/daily/bookDepth/FLOATUSDT/FLOATUSDT-bookDepth-2026-12-13.zip |
| FLOAT | Bybit linear | orderbook directory | 2026-12-13 | `https://quote-saver.bycsi.com/orderbook/linear/FLOATUSDT/` | 404 | directory unavailable; no archive requested |
| FLOAT | Bybit linear | trades | 2026-12-13 | `https://public.bybit.com/trading/FLOATUSDT/FLOATUSDT2026-12-13.csv.gz` | 404 | https://public.bybit.com/trading/FLOATUSDT/FLOATUSDT2026-12-13.csv.gz |
| MIRANETWORK | Binance USDT-M | bookDepth | 2026-12-13 | `https://data.binance.vision/data/futures/um/daily/bookDepth/MIRANETWORKUSDT/MIRANETWORKUSDT-bookDepth-2026-12-13.zip` | 404 | https://data.binance.vision/data/futures/um/daily/bookDepth/MIRANETWORKUSDT/MIRANETWORKUSDT-bookDepth-2026-12-13.zip |
| MIRANETWORK | Bybit linear | orderbook directory | 2026-12-13 | `https://quote-saver.bycsi.com/orderbook/linear/MIRANETWORKUSDT/` | 404 | directory unavailable; no archive requested |
| MIRANETWORK | Bybit linear | trades | 2026-12-13 | `https://public.bybit.com/trading/MIRANETWORKUSDT/MIRANETWORKUSDT2026-12-13.csv.gz` | 404 | https://public.bybit.com/trading/MIRANETWORKUSDT/MIRANETWORKUSDT2026-12-13.csv.gz |
| OPENEDEN | Binance USDT-M | bookDepth | 2026-12-13 | `https://data.binance.vision/data/futures/um/daily/bookDepth/OPENEDENUSDT/OPENEDENUSDT-bookDepth-2026-12-13.zip` | 404 | https://data.binance.vision/data/futures/um/daily/bookDepth/OPENEDENUSDT/OPENEDENUSDT-bookDepth-2026-12-13.zip |
| OPENEDEN | Bybit linear | orderbook directory | 2026-12-13 | `https://quote-saver.bycsi.com/orderbook/linear/OPENEDENUSDT/` | 404 | directory unavailable; no archive requested |
| OPENEDEN | Bybit linear | trades | 2026-12-13 | `https://public.bybit.com/trading/OPENEDENUSDT/OPENEDENUSDT2026-12-13.csv.gz` | 404 | https://public.bybit.com/trading/OPENEDENUSDT/OPENEDENUSDT2026-12-13.csv.gz |
| BROK | Binance USDT-M | bookDepth | 2026-12-14 | `https://data.binance.vision/data/futures/um/daily/bookDepth/BROKUSDT/BROKUSDT-bookDepth-2026-12-14.zip` | 404 | https://data.binance.vision/data/futures/um/daily/bookDepth/BROKUSDT/BROKUSDT-bookDepth-2026-12-14.zip |
| BROK | Bybit linear | orderbook directory | 2026-12-14 | `https://quote-saver.bycsi.com/orderbook/linear/BROKUSDT/` | 404 | directory unavailable; no archive requested |
| BROK | Bybit linear | trades | 2026-12-14 | `https://public.bybit.com/trading/BROKUSDT/BROKUSDT2026-12-14.csv.gz` | 404 | https://public.bybit.com/trading/BROKUSDT/BROKUSDT2026-12-14.csv.gz |
| FRAX | Bybit linear | orderbook directory | 2026-12-14 | `https://quote-saver.bycsi.com/orderbook/linear/FRAXUSDT/` | 404 | directory unavailable; no archive requested |
| FRAX | Bybit linear | trades | 2026-12-14 | `https://public.bybit.com/trading/FRAXUSDT/FRAXUSDT2026-12-14.csv.gz` | 404 | https://public.bybit.com/trading/FRAXUSDT/FRAXUSDT2026-12-14.csv.gz |
| MIRANETWORK | Binance USDT-M | bookDepth | 2026-12-14 | `https://data.binance.vision/data/futures/um/daily/bookDepth/MIRANETWORKUSDT/MIRANETWORKUSDT-bookDepth-2026-12-14.zip` | 404 | https://data.binance.vision/data/futures/um/daily/bookDepth/MIRANETWORKUSDT/MIRANETWORKUSDT-bookDepth-2026-12-14.zip |
| MIRANETWORK | Bybit linear | orderbook directory | 2026-12-14 | `https://quote-saver.bycsi.com/orderbook/linear/MIRANETWORKUSDT/` | 404 | directory unavailable; no archive requested |
| MIRANETWORK | Bybit linear | trades | 2026-12-14 | `https://public.bybit.com/trading/MIRANETWORKUSDT/MIRANETWORKUSDT2026-12-14.csv.gz` | 404 | https://public.bybit.com/trading/MIRANETWORKUSDT/MIRANETWORKUSDT2026-12-14.csv.gz |
| OPENEDEN | Binance USDT-M | bookDepth | 2026-12-14 | `https://data.binance.vision/data/futures/um/daily/bookDepth/OPENEDENUSDT/OPENEDENUSDT-bookDepth-2026-12-14.zip` | 404 | https://data.binance.vision/data/futures/um/daily/bookDepth/OPENEDENUSDT/OPENEDENUSDT-bookDepth-2026-12-14.zip |
| OPENEDEN | Bybit linear | orderbook directory | 2026-12-14 | `https://quote-saver.bycsi.com/orderbook/linear/OPENEDENUSDT/` | 404 | directory unavailable; no archive requested |
| OPENEDEN | Bybit linear | trades | 2026-12-14 | `https://public.bybit.com/trading/OPENEDENUSDT/OPENEDENUSDT2026-12-14.csv.gz` | 404 | https://public.bybit.com/trading/OPENEDENUSDT/OPENEDENUSDT2026-12-14.csv.gz |
| AEON | Binance USDT-M | bookDepth | 2026-12-15 | `https://data.binance.vision/data/futures/um/daily/bookDepth/AEONUSDT/AEONUSDT-bookDepth-2026-12-15.zip` | 404 | https://data.binance.vision/data/futures/um/daily/bookDepth/AEONUSDT/AEONUSDT-bookDepth-2026-12-15.zip |
| AGENC | Binance USDT-M | bookDepth | 2026-12-15 | `https://data.binance.vision/data/futures/um/daily/bookDepth/AGENCUSDT/AGENCUSDT-bookDepth-2026-12-15.zip` | 404 | https://data.binance.vision/data/futures/um/daily/bookDepth/AGENCUSDT/AGENCUSDT-bookDepth-2026-12-15.zip |
| AGENC | Bybit linear | orderbook directory | 2026-12-15 | `https://quote-saver.bycsi.com/orderbook/linear/AGENCUSDT/` | 404 | directory unavailable; no archive requested |
| AGENC | Bybit linear | trades | 2026-12-15 | `https://public.bybit.com/trading/AGENCUSDT/AGENCUSDT2026-12-15.csv.gz` | 404 | https://public.bybit.com/trading/AGENCUSDT/AGENCUSDT2026-12-15.csv.gz |
| BROK | Binance USDT-M | bookDepth | 2026-12-15 | `https://data.binance.vision/data/futures/um/daily/bookDepth/BROKUSDT/BROKUSDT-bookDepth-2026-12-15.zip` | 404 | https://data.binance.vision/data/futures/um/daily/bookDepth/BROKUSDT/BROKUSDT-bookDepth-2026-12-15.zip |
| BROK | Bybit linear | orderbook directory | 2026-12-15 | `https://quote-saver.bycsi.com/orderbook/linear/BROKUSDT/` | 404 | directory unavailable; no archive requested |
| BROK | Bybit linear | trades | 2026-12-15 | `https://public.bybit.com/trading/BROKUSDT/BROKUSDT2026-12-15.csv.gz` | 404 | https://public.bybit.com/trading/BROKUSDT/BROKUSDT2026-12-15.csv.gz |
| FRAX | Bybit linear | orderbook directory | 2026-12-15 | `https://quote-saver.bycsi.com/orderbook/linear/FRAXUSDT/` | 404 | directory unavailable; no archive requested |
| FRAX | Bybit linear | trades | 2026-12-15 | `https://public.bybit.com/trading/FRAXUSDT/FRAXUSDT2026-12-15.csv.gz` | 404 | https://public.bybit.com/trading/FRAXUSDT/FRAXUSDT2026-12-15.csv.gz |
| OPENEDEN | Binance USDT-M | bookDepth | 2026-12-15 | `https://data.binance.vision/data/futures/um/daily/bookDepth/OPENEDENUSDT/OPENEDENUSDT-bookDepth-2026-12-15.zip` | 404 | https://data.binance.vision/data/futures/um/daily/bookDepth/OPENEDENUSDT/OPENEDENUSDT-bookDepth-2026-12-15.zip |
| OPENEDEN | Bybit linear | orderbook directory | 2026-12-15 | `https://quote-saver.bycsi.com/orderbook/linear/OPENEDENUSDT/` | 404 | directory unavailable; no archive requested |
| OPENEDEN | Bybit linear | trades | 2026-12-15 | `https://public.bybit.com/trading/OPENEDENUSDT/OPENEDENUSDT2026-12-15.csv.gz` | 404 | https://public.bybit.com/trading/OPENEDENUSDT/OPENEDENUSDT2026-12-15.csv.gz |
| AEON | Binance USDT-M | bookDepth | 2026-12-16 | `https://data.binance.vision/data/futures/um/daily/bookDepth/AEONUSDT/AEONUSDT-bookDepth-2026-12-16.zip` | 404 | https://data.binance.vision/data/futures/um/daily/bookDepth/AEONUSDT/AEONUSDT-bookDepth-2026-12-16.zip |
| AGENC | Binance USDT-M | bookDepth | 2026-12-16 | `https://data.binance.vision/data/futures/um/daily/bookDepth/AGENCUSDT/AGENCUSDT-bookDepth-2026-12-16.zip` | 404 | https://data.binance.vision/data/futures/um/daily/bookDepth/AGENCUSDT/AGENCUSDT-bookDepth-2026-12-16.zip |
| AGENC | Bybit linear | orderbook directory | 2026-12-16 | `https://quote-saver.bycsi.com/orderbook/linear/AGENCUSDT/` | 404 | directory unavailable; no archive requested |
| AGENC | Bybit linear | trades | 2026-12-16 | `https://public.bybit.com/trading/AGENCUSDT/AGENCUSDT2026-12-16.csv.gz` | 404 | https://public.bybit.com/trading/AGENCUSDT/AGENCUSDT2026-12-16.csv.gz |
| TAKE | Bybit linear | orderbook directory | 2026-12-16 | `https://quote-saver.bycsi.com/orderbook/linear/TAKEUSDT/` | 404 | directory unavailable; no archive requested |
| TAKE | Bybit linear | trades | 2026-12-16 | `https://public.bybit.com/trading/TAKEUSDT/TAKEUSDT2026-12-16.csv.gz` | 404 | https://public.bybit.com/trading/TAKEUSDT/TAKEUSDT2026-12-16.csv.gz |
| AEON | Binance USDT-M | bookDepth | 2026-12-17 | `https://data.binance.vision/data/futures/um/daily/bookDepth/AEONUSDT/AEONUSDT-bookDepth-2026-12-17.zip` | 404 | https://data.binance.vision/data/futures/um/daily/bookDepth/AEONUSDT/AEONUSDT-bookDepth-2026-12-17.zip |
| TAKE | Bybit linear | orderbook directory | 2026-12-17 | `https://quote-saver.bycsi.com/orderbook/linear/TAKEUSDT/` | 404 | directory unavailable; no archive requested |
| TAKE | Bybit linear | trades | 2026-12-17 | `https://public.bybit.com/trading/TAKEUSDT/TAKEUSDT2026-12-17.csv.gz` | 404 | https://public.bybit.com/trading/TAKEUSDT/TAKEUSDT2026-12-17.csv.gz |
| SKYAI | Binance USDT-M | bookDepth | 2026-12-18 | `https://data.binance.vision/data/futures/um/daily/bookDepth/SKYAIUSDT/SKYAIUSDT-bookDepth-2026-12-18.zip` | 404 | https://data.binance.vision/data/futures/um/daily/bookDepth/SKYAIUSDT/SKYAIUSDT-bookDepth-2026-12-18.zip |
| SKYAI | Bybit linear | orderbook ob200 | 2026-12-18 | `https://quote-saver.bycsi.com/orderbook/linear/SKYAIUSDT/2026-12-18_SKYAIUSDT_ob200.data.zip` | 404 | daily file not found |
| SKYAI | Bybit linear | orderbook ob500 | 2026-12-18 | `https://quote-saver.bycsi.com/orderbook/linear/SKYAIUSDT/2026-12-18_SKYAIUSDT_ob500.data.zip` | 404 | daily file not found |
| SKYAI | Bybit linear | trades | 2026-12-18 | `https://public.bybit.com/trading/SKYAIUSDT/SKYAIUSDT2026-12-18.csv.gz` | 404 | https://public.bybit.com/trading/SKYAIUSDT/SKYAIUSDT2026-12-18.csv.gz |
| TAKE | Binance USDT-M | bookDepth | 2026-12-18 | `https://data.binance.vision/data/futures/um/daily/bookDepth/TAKEUSDT/TAKEUSDT-bookDepth-2026-12-18.zip` | 404 | https://data.binance.vision/data/futures/um/daily/bookDepth/TAKEUSDT/TAKEUSDT-bookDepth-2026-12-18.zip |
| TAKE | Bybit linear | orderbook directory | 2026-12-18 | `https://quote-saver.bycsi.com/orderbook/linear/TAKEUSDT/` | 404 | directory unavailable; no archive requested |
| TAKE | Bybit linear | trades | 2026-12-18 | `https://public.bybit.com/trading/TAKEUSDT/TAKEUSDT2026-12-18.csv.gz` | 404 | https://public.bybit.com/trading/TAKEUSDT/TAKEUSDT2026-12-18.csv.gz |
| SKYAI | Binance USDT-M | bookDepth | 2026-12-19 | `https://data.binance.vision/data/futures/um/daily/bookDepth/SKYAIUSDT/SKYAIUSDT-bookDepth-2026-12-19.zip` | 404 | https://data.binance.vision/data/futures/um/daily/bookDepth/SKYAIUSDT/SKYAIUSDT-bookDepth-2026-12-19.zip |
| SKYAI | Bybit linear | orderbook ob200 | 2026-12-19 | `https://quote-saver.bycsi.com/orderbook/linear/SKYAIUSDT/2026-12-19_SKYAIUSDT_ob200.data.zip` | 404 | daily file not found |
| SKYAI | Bybit linear | orderbook ob500 | 2026-12-19 | `https://quote-saver.bycsi.com/orderbook/linear/SKYAIUSDT/2026-12-19_SKYAIUSDT_ob500.data.zip` | 404 | daily file not found |
| SKYAI | Bybit linear | trades | 2026-12-19 | `https://public.bybit.com/trading/SKYAIUSDT/SKYAIUSDT2026-12-19.csv.gz` | 404 | https://public.bybit.com/trading/SKYAIUSDT/SKYAIUSDT2026-12-19.csv.gz |

## Bybit orderbook directory listings

| Pair directory | HTTP | Filenames listed | Attempts |
|---|---:|---:|---:|
| `https://quote-saver.bycsi.com/orderbook/linear/AEONUSDT/` | 200 | 128 | 1 |
| `https://quote-saver.bycsi.com/orderbook/linear/AGENCUSDT/` | 404 | — | 1 |
| `https://quote-saver.bycsi.com/orderbook/linear/ARKUSDT/` | 200 | 1236 | 1 |
| `https://quote-saver.bycsi.com/orderbook/linear/ATUSDT/` | 200 | 416 | 1 |
| `https://quote-saver.bycsi.com/orderbook/linear/B2USDT/` | 200 | 558 | 1 |
| `https://quote-saver.bycsi.com/orderbook/linear/BASEDUSDT/` | 200 | 264 | 1 |
| `https://quote-saver.bycsi.com/orderbook/linear/BLESSUSDT/` | 200 | 451 | 1 |
| `https://quote-saver.bycsi.com/orderbook/linear/BROKUSDT/` | 404 | — | 1 |
| `https://quote-saver.bycsi.com/orderbook/linear/CLOUSDT/` | 200 | 428 | 1 |
| `https://quote-saver.bycsi.com/orderbook/linear/DOODUSDT/` | 200 | 589 | 1 |
| `https://quote-saver.bycsi.com/orderbook/linear/FLOATUSDT/` | 404 | — | 1 |
| `https://quote-saver.bycsi.com/orderbook/linear/FRAXUSDT/` | 404 | — | 1 |
| `https://quote-saver.bycsi.com/orderbook/linear/MIRANETWORKUSDT/` | 404 | — | 1 |
| `https://quote-saver.bycsi.com/orderbook/linear/NAIWAUSDT/` | 404 | — | 1 |
| `https://quote-saver.bycsi.com/orderbook/linear/NOTUSDT/` | 200 | 947 | 1 |
| `https://quote-saver.bycsi.com/orderbook/linear/OPENEDENUSDT/` | 404 | — | 1 |
| `https://quote-saver.bycsi.com/orderbook/linear/PHAROSUSDT/` | 200 | 219 | 1 |
| `https://quote-saver.bycsi.com/orderbook/linear/POWERUSDT/` | 200 | 355 | 1 |
| `https://quote-saver.bycsi.com/orderbook/linear/SKYAIUSDT/` | 200 | 298 | 1 |
| `https://quote-saver.bycsi.com/orderbook/linear/TAIKOUSDT/` | 200 | 927 | 1 |
| `https://quote-saver.bycsi.com/orderbook/linear/TAKEUSDT/` | 404 | — | 1 |
| `https://quote-saver.bycsi.com/orderbook/linear/VRAXUSDT/` | 404 | — | 1 |
