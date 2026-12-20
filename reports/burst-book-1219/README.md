# Burst book research export

- Branch: `burst-book-1219` (based on published `github/main`; `main` was not changed).
- Branch link: https://github.com/ukdarya-netizen/altbullet-scanner/tree/burst-book-1219
- Coin universe: **112** symbols from `burst-minutes-1219/reports/burst-minutes-1219/minutes/*.csv.gz`.
- Source script: `research/book_minutes.py` from `stealth-burst-1219`; required SHA-256 prefix `1e79c7a26f43` was verified; the script was not edited.
- Public Binance USDT-M archives only; no production database access, schema changes, or tests.
- The source script removes raw Binance ZIPs after processing; this branch contains the script's derived CSV.GZ outputs and request manifest.
- Book output is the script's last snapshot per minute at ±0.2%, 1%, 2%, and 5% bands. Binance `metrics` is a 5-minute series, as defined by the source script.
- Book/metrics requested dates: **2026-09-18 through 2026-12-17 UTC**, inclusive (91 calendar days).
- Reduced CoinGlass large-limit-order history window: **2026-12-05T00:00:00Z through 2026-12-20T00:00:00Z**, end exclusive; states 2=Filled and 3=Revoked.
- CoinGlass supported-pair snapshot: 2026-12-20T00:19:59.104051Z; request headers store `CG-API-KEY: [REDACTED]`.
- Reduced CoinGlass LLO scope: 2026-12-05 through 2026-12-19 UTC inclusive; only the 46 explicitly listed symbols; USDT-quoted futures and spot; Binance, OKX, Bybit, and Bitget; 10-minute per-coin limit, at most three 429 retries, and push after each five coins.
- AEON was reused from its completed local capture and filtered offline to this window and exchange set; no new CoinGlass requests were made for AEON.

## Files

| File | Size (bytes) | Rows / JSONL records | First UTC | Last UTC | SHA-256 (12) |
|---|---:|---:|---|---|---|
| `reports/burst-book-1219/book/1000PEPE.csv.gz` | 5213784 | 128084 | 2026-09-18T00:00:00Z | 2026-12-17T23:59:00Z | `de9cc95e3362` |
| `reports/burst-book-1219/book/1000XEC.csv.gz` | 5340672 | 128084 | 2026-09-18T00:00:00Z | 2026-12-17T23:59:00Z | `61d6bd4c301b` |
| `reports/burst-book-1219/book/AKAM.csv.gz` | 3728814 | 101609 | 2026-10-06T09:15:00Z | 2026-12-17T23:59:00Z | `e7fb379b53a0` |
| `reports/burst-book-1219/book/AMC.csv.gz` | 4966276 | 127539 | 2026-09-18T09:05:00Z | 2026-12-17T23:59:00Z | `b186158f4580` |
| `reports/burst-book-1219/book/AMDL.csv.gz` | 1478906 | 35601 | 2026-11-23T06:38:00Z | 2026-12-17T23:59:00Z | `6f9b340d5031` |
| `reports/burst-book-1219/book/ARK.csv.gz` | 5323952 | 128084 | 2026-09-18T00:00:00Z | 2026-12-17T23:59:00Z | `3be9f06a19c3` |
| `reports/burst-book-1219/book/ASTR.csv.gz` | 5346273 | 128084 | 2026-09-18T00:00:00Z | 2026-12-17T23:59:00Z | `21144fbf457b` |
| `reports/burst-book-1219/book/AT.csv.gz` | 5330032 | 128084 | 2026-09-18T00:00:00Z | 2026-12-17T23:59:00Z | `4eceb705d2a4` |
| `reports/burst-book-1219/book/AWE.csv.gz` | 5333389 | 128084 | 2026-09-18T00:00:00Z | 2026-12-17T23:59:00Z | `b795082fcb3e` |
| `reports/burst-book-1219/book/B2.csv.gz` | 5324352 | 128084 | 2026-09-18T00:00:00Z | 2026-12-17T23:59:00Z | `18a81fca77e7` |
| `reports/burst-book-1219/book/BABA.csv.gz` | 5262252 | 128084 | 2026-09-18T00:00:00Z | 2026-12-17T23:59:00Z | `a3782f466a18` |
| `reports/burst-book-1219/book/BAN.csv.gz` | 5318521 | 128084 | 2026-09-18T00:00:00Z | 2026-12-17T23:59:00Z | `6f8ab3553c09` |
| `reports/burst-book-1219/book/BASED.csv.gz` | 5361051 | 128084 | 2026-09-18T00:00:00Z | 2026-12-17T23:59:00Z | `fd7ce4a8e5da` |
| `reports/burst-book-1219/book/BE.csv.gz` | 5308048 | 128084 | 2026-09-18T00:00:00Z | 2026-12-17T23:59:00Z | `b3b7ccc0d060` |
| `reports/burst-book-1219/book/BICO.csv.gz` | 5326180 | 128084 | 2026-09-18T00:00:00Z | 2026-12-17T23:59:00Z | `9af461902bb0` |
| `reports/burst-book-1219/book/BIO.csv.gz` | 5243618 | 128084 | 2026-09-18T00:00:00Z | 2026-12-17T23:59:00Z | `81b5bdadc6ec` |
| `reports/burst-book-1219/book/BLESS.csv.gz` | 5374412 | 128084 | 2026-09-18T00:00:00Z | 2026-12-17T23:59:00Z | `89331dcbdb95` |
| `reports/burst-book-1219/book/BNT.csv.gz` | 5323781 | 128084 | 2026-09-18T00:00:00Z | 2026-12-17T23:59:00Z | `3b44514ac8b1` |
| `reports/burst-book-1219/book/BTW.csv.gz` | 5386966 | 128084 | 2026-09-18T00:00:00Z | 2026-12-17T23:59:00Z | `3592c6e85f78` |
| `reports/burst-book-1219/book/BWET.csv.gz` | 4459710 | 111699 | 2026-09-29T09:05:00Z | 2026-12-17T23:59:00Z | `23643705d2c9` |
| `reports/burst-book-1219/book/BZ.csv.gz` | 5046026 | 128084 | 2026-09-18T00:00:00Z | 2026-12-17T23:59:00Z | `bb3ace19029a` |
| `reports/burst-book-1219/book/C.csv.gz` | 5372051 | 128084 | 2026-09-18T00:00:00Z | 2026-12-17T23:59:00Z | `4f5f7d9c4ef3` |
| `reports/burst-book-1219/book/CHIP.csv.gz` | 5347898 | 128084 | 2026-09-18T00:00:00Z | 2026-12-17T23:59:00Z | `8e93e5b956de` |
| `reports/burst-book-1219/book/CIEN.csv.gz` | 5209177 | 128084 | 2026-09-18T00:00:00Z | 2026-12-17T23:59:00Z | `7abe12f88a92` |
| `reports/burst-book-1219/book/CLO.csv.gz` | 5354791 | 128084 | 2026-09-18T00:00:00Z | 2026-12-17T23:59:00Z | `7ed7ed1e4fe8` |
| `reports/burst-book-1219/book/CSOPSAMSUNG2L.csv.gz` | 5215030 | 128084 | 2026-09-18T00:00:00Z | 2026-12-17T23:59:00Z | `7ecde3f327c8` |
| `reports/burst-book-1219/book/CSOPSKHYNIX2L.csv.gz` | 5308480 | 128084 | 2026-09-18T00:00:00Z | 2026-12-17T23:59:00Z | `5d15a4ad69bb` |
| `reports/burst-book-1219/book/CXMT.csv.gz` | 5292315 | 128084 | 2026-09-18T00:00:00Z | 2026-12-17T23:59:00Z | `5b0c035a17f9` |
| `reports/burst-book-1219/book/DEXE.csv.gz` | 5288899 | 128084 | 2026-09-18T00:00:00Z | 2026-12-17T23:59:00Z | `9a133fca53d0` |
| `reports/burst-book-1219/book/DOOD.csv.gz` | 5350327 | 128084 | 2026-09-18T00:00:00Z | 2026-12-17T23:59:00Z | `15a855e55fa5` |
| `reports/burst-book-1219/book/DYDX.csv.gz` | 5329830 | 128084 | 2026-09-18T00:00:00Z | 2026-12-17T23:59:00Z | `d7ca8bf47388` |
| `reports/burst-book-1219/book/ELSA.csv.gz` | 5377333 | 128084 | 2026-09-18T00:00:00Z | 2026-12-17T23:59:00Z | `ac61d0dbf380` |
| `reports/burst-book-1219/book/EPIC.csv.gz` | 1825558 | 43678 | 2026-09-18T00:00:00Z | 2026-10-20T09:12:00Z | `b3fe407b12fe` |
| `reports/burst-book-1219/book/ETHFI.csv.gz` | 5322306 | 128084 | 2026-09-18T00:00:00Z | 2026-12-17T23:59:00Z | `6f8803e91d63` |
| `reports/burst-book-1219/book/EVAA.csv.gz` | 5378353 | 128084 | 2026-09-18T00:00:00Z | 2026-12-17T23:59:00Z | `cf1474c9fd4e` |
| `reports/burst-book-1219/book/EWZ.csv.gz` | 5132670 | 128084 | 2026-09-18T00:00:00Z | 2026-12-17T23:59:00Z | `c7a7bcce26a9` |
| `reports/burst-book-1219/book/FIDA.csv.gz` | 5337378 | 128084 | 2026-09-18T00:00:00Z | 2026-12-17T23:59:00Z | `7767911ff186` |
| `reports/burst-book-1219/book/FIL.csv.gz` | 5105969 | 128084 | 2026-09-18T00:00:00Z | 2026-12-17T23:59:00Z | `4a35b5c0f774` |
| `reports/burst-book-1219/book/FLUX.csv.gz` | 5332984 | 128084 | 2026-09-18T00:00:00Z | 2026-12-17T23:59:00Z | `5c86df99f571` |
| `reports/burst-book-1219/book/FRAX.csv.gz` | 5270928 | 128084 | 2026-09-18T00:00:00Z | 2026-12-17T23:59:00Z | `526a5b6c1b67` |
| `reports/burst-book-1219/book/GALA.csv.gz` | 5296571 | 128084 | 2026-09-18T00:00:00Z | 2026-12-17T23:59:00Z | `86d54e04c297` |
| `reports/burst-book-1219/book/GPS.csv.gz` | 5347895 | 128084 | 2026-09-18T00:00:00Z | 2026-12-17T23:59:00Z | `21d33ba25f64` |
| `reports/burst-book-1219/book/GUA.csv.gz` | 5283736 | 127185 | 2026-09-18T00:00:00Z | 2026-12-17T09:00:00Z | `18d9c92dc80d` |
| `reports/burst-book-1219/book/HANA.csv.gz` | 5357739 | 128084 | 2026-09-18T00:00:00Z | 2026-12-17T23:59:00Z | `b6f3216aca94` |
| `reports/burst-book-1219/book/ILV.csv.gz` | 5337575 | 128084 | 2026-09-18T00:00:00Z | 2026-12-17T23:59:00Z | `bf42ef259680` |
| `reports/burst-book-1219/book/IREN.csv.gz` | 5320287 | 128084 | 2026-09-18T00:00:00Z | 2026-12-17T23:59:00Z | `e39cae014a3c` |
| `reports/burst-book-1219/book/JELLYJELLY.csv.gz` | 5338802 | 128084 | 2026-09-18T00:00:00Z | 2026-12-17T23:59:00Z | `51d2021ff227` |
| `reports/burst-book-1219/book/JNJ.csv.gz` | 1363832 | 35601 | 2026-11-23T06:38:00Z | 2026-12-17T23:59:00Z | `1aab204dab70` |
| `reports/burst-book-1219/book/KGEN.csv.gz` | 5324489 | 128084 | 2026-09-18T00:00:00Z | 2026-12-17T23:59:00Z | `9b07418a062a` |
| `reports/burst-book-1219/book/KNC.csv.gz` | 5307226 | 128084 | 2026-09-18T00:00:00Z | 2026-12-17T23:59:00Z | `a485274ca18b` |
| `reports/burst-book-1219/book/KUAISHOU.csv.gz` | 4582357 | 128084 | 2026-09-18T00:00:00Z | 2026-12-17T23:59:00Z | `dc26495ef432` |
| `reports/burst-book-1219/book/LINEA.csv.gz` | 5276614 | 128084 | 2026-09-18T00:00:00Z | 2026-12-17T23:59:00Z | `80e1395c3f8a` |
| `reports/burst-book-1219/book/LISTA.csv.gz` | 5362415 | 128084 | 2026-09-18T00:00:00Z | 2026-12-17T23:59:00Z | `940d12ae7395` |
| `reports/burst-book-1219/book/LRCX.csv.gz` | 5329267 | 128084 | 2026-09-18T00:00:00Z | 2026-12-17T23:59:00Z | `ac5fa18863c8` |
| `reports/burst-book-1219/book/LUNA2.csv.gz` | 5277245 | 128084 | 2026-09-18T00:00:00Z | 2026-12-17T23:59:00Z | `e40048e0d879` |
| `reports/burst-book-1219/book/MAVIA.csv.gz` | 5342524 | 128084 | 2026-09-18T00:00:00Z | 2026-12-17T23:59:00Z | `0ade0320e56e` |
| `reports/burst-book-1219/book/MINA.csv.gz` | 5299953 | 128084 | 2026-09-18T00:00:00Z | 2026-12-17T23:59:00Z | `840555178c51` |
| `reports/burst-book-1219/book/MOCA.csv.gz` | 5363511 | 128084 | 2026-09-18T00:00:00Z | 2026-12-17T23:59:00Z | `a9fde2b47729` |
| `reports/burst-book-1219/book/MOODENG.csv.gz` | 5246064 | 128084 | 2026-09-18T00:00:00Z | 2026-12-17T23:59:00Z | `78df7901fd8b` |
| `reports/burst-book-1219/book/MOVE.csv.gz` | 5303871 | 128084 | 2026-09-18T00:00:00Z | 2026-12-17T23:59:00Z | `a99a6236b2bf` |
| `reports/burst-book-1219/book/MTL.csv.gz` | 5304425 | 128084 | 2026-09-18T00:00:00Z | 2026-12-17T23:59:00Z | `b27d64255abf` |
| `reports/burst-book-1219/book/NAVER.csv.gz` | 4572656 | 128084 | 2026-09-18T00:00:00Z | 2026-12-17T23:59:00Z | `78fdb6cff129` |
| `reports/burst-book-1219/book/NOT.csv.gz` | 5340745 | 128084 | 2026-09-18T00:00:00Z | 2026-12-17T23:59:00Z | `c782e160e941` |
| `reports/burst-book-1219/book/ORDI.csv.gz` | 5260408 | 128084 | 2026-09-18T00:00:00Z | 2026-12-17T23:59:00Z | `fc9b55166425` |
| `reports/burst-book-1219/book/PENG.csv.gz` | 5265968 | 128084 | 2026-09-18T00:00:00Z | 2026-12-17T23:59:00Z | `63ce19ea3f5d` |
| `reports/burst-book-1219/book/PHAROS.csv.gz` | 5334924 | 128084 | 2026-09-18T00:00:00Z | 2026-12-17T23:59:00Z | `5d1b1b92add3` |
| `reports/burst-book-1219/book/PLTR.csv.gz` | 5246426 | 128084 | 2026-09-18T00:00:00Z | 2026-12-17T23:59:00Z | `0be0a3c64d2c` |
| `reports/burst-book-1219/book/POPCAT.csv.gz` | 5336587 | 128084 | 2026-09-18T00:00:00Z | 2026-12-17T23:59:00Z | `ef860794ffa9` |
| `reports/burst-book-1219/book/POWER.csv.gz` | 5353852 | 128084 | 2026-09-18T00:00:00Z | 2026-12-17T23:59:00Z | `22f47792fe78` |
| `reports/burst-book-1219/book/PYTH.csv.gz` | 5298481 | 128084 | 2026-09-18T00:00:00Z | 2026-12-17T23:59:00Z | `5ff585240a01` |
| `reports/burst-book-1219/book/QTUM.csv.gz` | 5262837 | 128084 | 2026-09-18T00:00:00Z | 2026-12-17T23:59:00Z | `53580ed04b72` |
| `reports/burst-book-1219/book/RDDT.csv.gz` | 5199125 | 128084 | 2026-09-18T00:00:00Z | 2026-12-17T23:59:00Z | `82b3edadb8a5` |
| `reports/burst-book-1219/book/RDW.csv.gz` | 3452174 | 95924 | 2026-10-12T09:15:00Z | 2026-12-17T23:59:00Z | `c89efdb87644` |
| `reports/burst-book-1219/book/RE.csv.gz` | 5352257 | 128084 | 2026-09-18T00:00:00Z | 2026-12-17T23:59:00Z | `057d3ae2bce6` |
| `reports/burst-book-1219/book/RIF.csv.gz` | 5326214 | 128084 | 2026-09-18T00:00:00Z | 2026-12-17T23:59:00Z | `0eea946c92c1` |
| `reports/burst-book-1219/book/SAMSUNGEM.csv.gz` | 4950031 | 128084 | 2026-09-18T00:00:00Z | 2026-12-17T23:59:00Z | `667b9b170602` |
| `reports/burst-book-1219/book/SENT.csv.gz` | 5376541 | 128084 | 2026-09-18T00:00:00Z | 2026-12-17T23:59:00Z | `e85cda9bc752` |
| `reports/burst-book-1219/book/SIREN.csv.gz` | 5361752 | 128084 | 2026-09-18T00:00:00Z | 2026-12-17T23:59:00Z | `eceab18f3301` |
| `reports/burst-book-1219/book/SKHYNIX.csv.gz` | 5175609 | 128084 | 2026-09-18T00:00:00Z | 2026-12-17T23:59:00Z | `f94319721752` |
| `reports/burst-book-1219/book/SKY.csv.gz` | 5270945 | 128084 | 2026-09-18T00:00:00Z | 2026-12-17T23:59:00Z | `78fb03020d41` |
| `reports/burst-book-1219/book/SKYAI.csv.gz` | 5365295 | 128084 | 2026-09-18T00:00:00Z | 2026-12-17T23:59:00Z | `aac01f69bf1c` |
| `reports/burst-book-1219/book/SLX.csv.gz` | 5342837 | 128084 | 2026-09-18T00:00:00Z | 2026-12-17T23:59:00Z | `706eb9b0ec72` |
| `reports/burst-book-1219/book/SMH.csv.gz` | 5221612 | 128084 | 2026-09-18T00:00:00Z | 2026-12-17T23:59:00Z | `fc6d85832e1b` |
| `reports/burst-book-1219/book/SNX.csv.gz` | 5329737 | 128084 | 2026-09-18T00:00:00Z | 2026-12-17T23:59:00Z | `348b98b91cb2` |
| `reports/burst-book-1219/book/SOMI.csv.gz` | 5293303 | 128084 | 2026-09-18T00:00:00Z | 2026-12-17T23:59:00Z | `9c7a89d42326` |
| `reports/burst-book-1219/book/SPY.csv.gz` | 5055324 | 128084 | 2026-09-18T00:00:00Z | 2026-12-17T23:59:00Z | `fdfe321cdc3d` |
| `reports/burst-book-1219/book/SSV.csv.gz` | 5357783 | 128084 | 2026-09-18T00:00:00Z | 2026-12-17T23:59:00Z | `d3037775be72` |
| `reports/burst-book-1219/book/STAR.csv.gz` | 5364850 | 128084 | 2026-09-18T00:00:00Z | 2026-12-17T23:59:00Z | `6c1273ed5bd3` |
| `reports/burst-book-1219/book/TAIKO.csv.gz` | 5348051 | 128084 | 2026-09-18T00:00:00Z | 2026-12-17T23:59:00Z | `7c3db457d435` |
| `reports/burst-book-1219/book/TAKE.csv.gz` | 5376548 | 128084 | 2026-09-18T00:00:00Z | 2026-12-17T23:59:00Z | `7b0a6cb0249d` |
| `reports/burst-book-1219/book/TENCENT.csv.gz` | 5080054 | 128084 | 2026-09-18T00:00:00Z | 2026-12-17T23:59:00Z | `0db4a9a08211` |
| `reports/burst-book-1219/book/TNSR.csv.gz` | 5328583 | 128084 | 2026-09-18T00:00:00Z | 2026-12-17T23:59:00Z | `17c3b21a95c7` |
| `reports/burst-book-1219/book/TWT.csv.gz` | 5348204 | 128084 | 2026-09-18T00:00:00Z | 2026-12-17T23:59:00Z | `f1ce38820094` |
| `reports/burst-book-1219/book/UMA.csv.gz` | 5316739 | 128084 | 2026-09-18T00:00:00Z | 2026-12-17T23:59:00Z | `8c518b3bd9d1` |
| `reports/burst-book-1219/book/UNI.csv.gz` | 5190193 | 128084 | 2026-09-18T00:00:00Z | 2026-12-17T23:59:00Z | `2a991ad343a8` |
| `reports/burst-book-1219/book/UNITREE.csv.gz` | 5283093 | 128084 | 2026-09-18T00:00:00Z | 2026-12-17T23:59:00Z | `aa8b35b18873` |
| `reports/burst-book-1219/book/US.csv.gz` | 5372939 | 128084 | 2026-09-18T00:00:00Z | 2026-12-17T23:59:00Z | `8d85de7d27ba` |
| `reports/burst-book-1219/book/USDEX.csv.gz` | 3870748 | 101624 | 2026-10-06T09:00:00Z | 2026-12-17T23:59:00Z | `f3d69438ac58` |
| `reports/burst-book-1219/book/VRT.csv.gz` | 5222006 | 128084 | 2026-09-18T00:00:00Z | 2026-12-17T23:59:00Z | `24fa1c1bc4fc` |
| `reports/burst-book-1219/book/W.csv.gz` | 5317577 | 128084 | 2026-09-18T00:00:00Z | 2026-12-17T23:59:00Z | `ab4dd7dd34d6` |
| `reports/burst-book-1219/book/XBI.csv.gz` | 4682418 | 128084 | 2026-09-18T00:00:00Z | 2026-12-17T23:59:00Z | `a8d1fb296d01` |
| `reports/burst-book-1219/book/XNY.csv.gz` | 5361737 | 128084 | 2026-09-18T00:00:00Z | 2026-12-17T23:59:00Z | `fa10f9aa0f79` |
| `reports/burst-book-1219/book/XPD.csv.gz` | 5198301 | 128084 | 2026-09-18T00:00:00Z | 2026-12-17T23:59:00Z | `b1dd135bd1c4` |
| `reports/burst-book-1219/book/YFI.csv.gz` | 5187877 | 128084 | 2026-09-18T00:00:00Z | 2026-12-17T23:59:00Z | `f8bc45d25831` |
| `reports/burst-book-1219/book/YGG.csv.gz` | 5343228 | 128084 | 2026-09-18T00:00:00Z | 2026-12-17T23:59:00Z | `1b6156e16ffe` |
| `reports/burst-book-1219/book/ZEREBRO.csv.gz` | 5345586 | 128084 | 2026-09-18T00:00:00Z | 2026-12-17T23:59:00Z | `d328d0baaa06` |
| `reports/burst-book-1219/book/ZETA.csv.gz` | 5326778 | 128084 | 2026-09-18T00:00:00Z | 2026-12-17T23:59:00Z | `f84a9bd3ce70` |
| `reports/burst-book-1219/book/ZM.csv.gz` | 5159235 | 128084 | 2026-09-18T00:00:00Z | 2026-12-17T23:59:00Z | `cc890afbd614` |
| `reports/burst-book-1219/llo/AEON.jsonl.gz` | 11311 | 14 | 2026-12-13T11:37:32Z | 2026-12-18T15:52:51Z | `88f7519a33fa` |
| `reports/burst-book-1219/llo/AGENC.jsonl.gz` | 838 | 10 | — | — | `3d6bb6b1a04c` |
| `reports/burst-book-1219/llo/ARK.jsonl.gz` | 7558 | 18 | 2026-12-13T09:02:31Z | 2026-12-19T14:56:15Z | `56c321d61cb2` |
| `reports/burst-book-1219/llo/ASTR.jsonl.gz` | 6341 | 22 | 2026-12-13T02:18:24Z | 2026-12-19T20:46:04Z | `c2936a13c0c7` |
| `reports/burst-book-1219/llo/AT.jsonl.gz` | 1257820 | 62 | 2026-12-08T08:00:18Z | 2026-12-19T20:19:14Z | `a49b8d7cd74d` |
| `reports/burst-book-1219/llo/B2.jsonl.gz` | 3334 | 18 | 2026-12-16T16:21:53Z | 2026-12-18T20:37:39Z | `71d893554121` |
| `reports/burst-book-1219/llo/BASED.jsonl.gz` | 8492 | 22 | 2026-12-13T17:22:57Z | 2026-12-19T20:34:48Z | `441cfb2ea787` |
| `reports/burst-book-1219/llo/BLESS.jsonl.gz` | 4767295 | 210 | 2026-12-05T01:28:50Z | 2026-12-19T23:57:41Z | `bf1e7ee09eee` |
| `reports/burst-book-1219/llo/BROK.jsonl.gz` | 835 | 10 | — | — | `edc4b660a00e` |
| `reports/burst-book-1219/llo/C.jsonl.gz` | 2425 | 20 | 2026-12-14T21:06:21Z | 2026-12-16T03:29:00Z | `b17a235828f6` |
| `reports/burst-book-1219/llo/CHIP.jsonl.gz` | 329051 | 39 | 2026-12-06T01:32:59Z | 2026-12-19T22:56:52Z | `8386b8b305cf` |
| `reports/burst-book-1219/llo/CLO.jsonl.gz` | 20070 | 14 | 2026-12-15T10:37:31Z | 2026-12-19T08:58:58Z | `a3d0d9baa121` |
| `reports/burst-book-1219/llo/DOOD.jsonl.gz` | 2482 | 22 | 2026-12-13T16:28:23Z | 2026-12-17T12:15:10Z | `42d55a4bef2c` |
| `reports/burst-book-1219/llo/ELSA.jsonl.gz` | 2165 | 18 | 2026-12-13T08:48:37Z | 2026-12-16T08:07:55Z | `c12b4143e23f` |
| `reports/burst-book-1219/llo/FIDA.jsonl.gz` | 2306 | 20 | 2026-12-13T14:47:27Z | 2026-12-16T22:48:52Z | `8723f164242b` |
| `reports/burst-book-1219/llo/FLOAT.jsonl.gz` | 837 | 10 | — | — | `7a20a3c16e8e` |
| `reports/burst-book-1219/llo/FRAX.jsonl.gz` | 455833 | 34 | 2026-12-07T23:52:15Z | 2026-12-19T23:25:33Z | `db7c5b581b35` |
| `reports/burst-book-1219/llo/GPS.jsonl.gz` | 2945 | 24 | 2026-12-13T12:22:25Z | 2026-12-19T10:46:06Z | `a267fafd8bc3` |
| `reports/burst-book-1219/llo/GUA.jsonl.gz` | 830 | 10 | — | — | `eedb380854ce` |
| `reports/burst-book-1219/llo/ILV.jsonl.gz` | 3037 | 20 | 2026-12-13T05:09:13Z | 2026-12-14T19:58:20Z | `a3d30dff62f4` |
| `reports/burst-book-1219/llo/MIRANETWORK.jsonl.gz` | 852 | 10 | — | — | `c2618ee67a02` |
| `reports/burst-book-1219/llo/MMT.jsonl.gz` | 3245462 | 152 | 2026-12-05T00:00:15Z | 2026-12-19T23:59:47Z | `01da8638f5ec` |
| `reports/burst-book-1219/llo/NAIWA.jsonl.gz` | 837 | 10 | — | — | `003d40eda242` |
| `reports/burst-book-1219/llo/NOT.jsonl.gz` | 301502 | 39 | 2026-12-05T15:35:33Z | 2026-12-19T22:56:11Z | `1ae2014861a8` |
| `reports/burst-book-1219/llo/OPENEDEN.jsonl.gz` | 847 | 10 | — | — | `2ee0972258c3` |
| `reports/burst-book-1219/llo/ORDI.jsonl.gz` | 481491 | 40 | 2026-12-05T12:05:12Z | 2026-12-19T23:21:58Z | `ae3bde9e29c1` |
| `reports/burst-book-1219/llo/PHAROS.jsonl.gz` | 2054 | 14 | 2026-12-17T13:01:35Z | 2026-12-19T03:45:10Z | `cfa1beb62785` |
| `reports/burst-book-1219/llo/POWER.jsonl.gz` | 56154 | 18 | 2026-12-13T01:56:39Z | 2026-12-19T20:15:01Z | `60c5f8544486` |
| `reports/burst-book-1219/llo/QTUM.jsonl.gz` | 34010 | 26 | 2026-12-13T00:01:56Z | 2026-12-19T23:06:14Z | `02a6d10c4b56` |
| `reports/burst-book-1219/llo/RESOLV.jsonl.gz` | 4233 | 24 | 2026-12-13T06:04:27Z | 2026-12-19T23:58:23Z | `3e735d83e2de` |
| `reports/burst-book-1219/llo/RIF.jsonl.gz` | 2673 | 16 | 2026-12-13T15:36:33Z | 2026-12-18T13:51:55Z | `2f7a2c755a6e` |
| `reports/burst-book-1219/llo/SENT.jsonl.gz` | 5493727 | 210 | 2026-12-05T00:00:16Z | 2026-12-19T23:33:37Z | `e69277e05986` |
| `reports/burst-book-1219/llo/SKYAI.jsonl.gz` | 15078 | 16 | 2026-12-13T01:24:36Z | 2026-12-19T23:35:31Z | `eeb86771ccf1` |
| `reports/burst-book-1219/llo/SLX.jsonl.gz` | 3000 | 24 | 2026-12-13T06:26:17Z | 2026-12-18T22:43:24Z | `ba1924d29bf7` |
| `reports/burst-book-1219/llo/SNX.jsonl.gz` | 1553743 | 70 | 2026-12-05T00:03:09Z | 2026-12-19T23:34:48Z | `6ba1c9841427` |
| `reports/burst-book-1219/llo/SOMI.jsonl.gz` | 15074 | 22 | 2026-12-13T00:18:44Z | 2026-12-19T23:28:53Z | `1a7387daca1f` |
| `reports/burst-book-1219/llo/STAR.jsonl.gz` | 3217 | 12 | 2026-12-18T07:16:59Z | 2026-12-19T22:07:45Z | `6efb10c61e7e` |
| `reports/burst-book-1219/llo/STONK.jsonl.gz` | 1593 | 14 | — | — | `7264d1024f1a` |
| `reports/burst-book-1219/llo/TAIKO.jsonl.gz` | 4061 | 20 | 2026-12-13T12:44:37Z | 2026-12-17T16:40:43Z | `e8cd0c028f85` |
| `reports/burst-book-1219/llo/TAKE.jsonl.gz` | 43657 | 12 | 2026-12-13T09:19:13Z | 2026-12-19T23:35:02Z | `a7b1aedf07ac` |
| `reports/burst-book-1219/llo/VRAX.jsonl.gz` | 835 | 10 | — | — | `162e88e56f4a` |
| `reports/burst-book-1219/llo/W.jsonl.gz` | 118684 | 30 | 2026-12-05T12:01:23Z | 2026-12-19T23:58:05Z | `f9cabafa7cfd` |
| `reports/burst-book-1219/llo/XNY.jsonl.gz` | 1559 | 14 | — | — | `07f001d10655` |
| `reports/burst-book-1219/llo/YGG.jsonl.gz` | 2588 | 24 | 2026-12-15T07:17:02Z | 2026-12-17T19:24:47Z | `c04cfa7ac24b` |
| `reports/burst-book-1219/llo/ZEREBRO.jsonl.gz` | 2055 | 16 | 2026-12-13T09:06:13Z | 2026-12-15T23:44:47Z | `53e3a4ab6f83` |
| `reports/burst-book-1219/llo/ZETA.jsonl.gz` | 17970 | 24 | 2026-12-13T00:11:23Z | 2026-12-19T06:41:44Z | `f07eb7b12cb7` |
| `reports/burst-book-1219/manifest_book.csv` | 2945420 | 20384 | 2026-09-18 | 2026-12-17 | `4bdf1ac6dddc` |
| `reports/burst-book-1219/market_caps.csv` | 269597 | 3185 | 2026-09-18 | 2026-12-17 | `6b0548cd4a39` |
| `reports/burst-book-1219/metrics/1000PEPE.csv.gz` | 738213 | 26208 | 2026-09-18T00:00:00Z | 2026-12-17T23:55:00Z | `7fd2c7b1d83a` |
| `reports/burst-book-1219/metrics/1000XEC.csv.gz` | 714616 | 26208 | 2026-09-18T00:00:00Z | 2026-12-17T23:55:00Z | `d4a65abf2625` |
| `reports/burst-book-1219/metrics/AKAM.csv.gz` | 312166 | 14278 | 2026-10-06T09:15:00Z | 2026-12-17T23:50:00Z | `079d81f6f833` |
| `reports/burst-book-1219/metrics/AMC.csv.gz` | 510763 | 21299 | 2026-09-18T09:10:00Z | 2026-12-17T23:55:00Z | `b7f6145b7241` |
| `reports/burst-book-1219/metrics/AMDL.csv.gz` | 201614 | 7665 | 2026-11-20T09:40:00Z | 2026-12-17T23:55:00Z | `88e3dfc57cb9` |
| `reports/burst-book-1219/metrics/ARK.csv.gz` | 721214 | 26208 | 2026-09-18T00:00:00Z | 2026-12-17T23:55:00Z | `a61ca38646ae` |
| `reports/burst-book-1219/metrics/ASTR.csv.gz` | 709807 | 26208 | 2026-09-18T00:00:00Z | 2026-12-17T23:55:00Z | `f2dc5b1bbc8b` |
| `reports/burst-book-1219/metrics/AT.csv.gz` | 743731 | 26208 | 2026-09-18T00:00:00Z | 2026-12-17T23:55:00Z | `f5bc3418364b` |
| `reports/burst-book-1219/metrics/AWE.csv.gz` | 708148 | 26208 | 2026-09-18T00:00:00Z | 2026-12-17T23:55:00Z | `fe8bb4c083d6` |
| `reports/burst-book-1219/metrics/B2.csv.gz` | 700460 | 26208 | 2026-09-18T00:00:00Z | 2026-12-17T23:55:00Z | `f15f99f2dd81` |
| `reports/burst-book-1219/metrics/BABA.csv.gz` | 691579 | 26072 | 2026-09-18T00:00:00Z | 2026-12-17T23:55:00Z | `bf78c1034294` |
| `reports/burst-book-1219/metrics/BAN.csv.gz` | 687754 | 26208 | 2026-09-18T00:00:00Z | 2026-12-17T23:55:00Z | `1b64787fb967` |
| `reports/burst-book-1219/metrics/BASED.csv.gz` | 720962 | 26208 | 2026-09-18T00:00:00Z | 2026-12-17T23:55:00Z | `5d10e01256c1` |
| `reports/burst-book-1219/metrics/BE.csv.gz` | 724550 | 26205 | 2026-09-18T00:00:00Z | 2026-12-17T23:55:00Z | `cca987314d7d` |
| `reports/burst-book-1219/metrics/BICO.csv.gz` | 720619 | 26208 | 2026-09-18T00:00:00Z | 2026-12-17T23:55:00Z | `876facc20369` |
| `reports/burst-book-1219/metrics/BIO.csv.gz` | 726047 | 26208 | 2026-09-18T00:00:00Z | 2026-12-17T23:55:00Z | `c54eb1fe1ae7` |
| `reports/burst-book-1219/metrics/BLESS.csv.gz` | 734215 | 26208 | 2026-09-18T00:00:00Z | 2026-12-17T23:55:00Z | `b1fd7c7b4086` |
| `reports/burst-book-1219/metrics/BNT.csv.gz` | 681422 | 26204 | 2026-09-18T00:00:00Z | 2026-12-17T23:55:00Z | `6332086e085a` |
| `reports/burst-book-1219/metrics/BTW.csv.gz` | 741635 | 26208 | 2026-09-18T00:00:00Z | 2026-12-17T23:55:00Z | `7f46a83744b1` |
| `reports/burst-book-1219/metrics/BWET.csv.gz` | 502980 | 20701 | 2026-09-29T09:10:00Z | 2026-12-17T23:55:00Z | `474209cabfdf` |
| `reports/burst-book-1219/metrics/BZ.csv.gz` | 728214 | 26208 | 2026-09-18T00:00:00Z | 2026-12-17T23:55:00Z | `121434ae5d92` |
| `reports/burst-book-1219/metrics/C.csv.gz` | 715027 | 26208 | 2026-09-18T00:00:00Z | 2026-12-17T23:55:00Z | `3b387508ab1d` |
| `reports/burst-book-1219/metrics/CHIP.csv.gz` | 743943 | 26208 | 2026-09-18T00:00:00Z | 2026-12-17T23:55:00Z | `6b8d9e3b91e3` |
| `reports/burst-book-1219/metrics/CIEN.csv.gz` | 568738 | 23393 | 2026-09-18T00:00:00Z | 2026-12-17T23:55:00Z | `584e746480bc` |
| `reports/burst-book-1219/metrics/CLO.csv.gz` | 731834 | 26208 | 2026-09-18T00:00:00Z | 2026-12-17T23:55:00Z | `99f6e4ed6546` |
| `reports/burst-book-1219/metrics/CSOPSAMSUNG2L.csv.gz` | 673251 | 25115 | 2026-09-18T00:00:00Z | 2026-12-17T23:55:00Z | `accbd594d7d2` |
| `reports/burst-book-1219/metrics/CSOPSKHYNIX2L.csv.gz` | 713580 | 25949 | 2026-09-18T00:00:00Z | 2026-12-17T23:55:00Z | `c62d5a9a2b40` |
| `reports/burst-book-1219/metrics/CXMT.csv.gz` | 713864 | 25864 | 2026-09-18T00:00:00Z | 2026-12-17T23:55:00Z | `936efdb6b03f` |
| `reports/burst-book-1219/metrics/DEXE.csv.gz` | 722403 | 26208 | 2026-09-18T00:00:00Z | 2026-12-17T23:55:00Z | `d95e6d920753` |
| `reports/burst-book-1219/metrics/DOOD.csv.gz` | 718452 | 26208 | 2026-09-18T00:00:00Z | 2026-12-17T23:55:00Z | `204a64363d81` |
| `reports/burst-book-1219/metrics/DYDX.csv.gz` | 724263 | 26208 | 2026-09-18T00:00:00Z | 2026-12-17T23:55:00Z | `cf6d4642cad9` |
| `reports/burst-book-1219/metrics/ELSA.csv.gz` | 719363 | 26208 | 2026-09-18T00:00:00Z | 2026-12-17T23:55:00Z | `840f3f9049d6` |
| `reports/burst-book-1219/metrics/EPIC.csv.gz` | 265919 | 9410 | 2026-09-18T00:00:00Z | 2026-12-17T01:55:00Z | `b252647a3805` |
| `reports/burst-book-1219/metrics/ETHFI.csv.gz` | 728511 | 26208 | 2026-09-18T00:00:00Z | 2026-12-17T23:55:00Z | `61eb9261c232` |
| `reports/burst-book-1219/metrics/EVAA.csv.gz` | 735602 | 26208 | 2026-09-18T00:00:00Z | 2026-12-17T23:55:00Z | `8d88b9b2bc10` |
| `reports/burst-book-1219/metrics/EWZ.csv.gz` | 575402 | 23973 | 2026-09-18T00:00:00Z | 2026-12-17T23:55:00Z | `d91fef634682` |
| `reports/burst-book-1219/metrics/FIDA.csv.gz` | 720999 | 26208 | 2026-09-18T00:00:00Z | 2026-12-17T23:55:00Z | `b421e96a2ad6` |
| `reports/burst-book-1219/metrics/FIL.csv.gz` | 728387 | 26208 | 2026-09-18T00:00:00Z | 2026-12-17T23:55:00Z | `d3779d8e9b0a` |
| `reports/burst-book-1219/metrics/FLUX.csv.gz` | 711584 | 26208 | 2026-09-18T00:00:00Z | 2026-12-17T23:55:00Z | `c1cd9835cf67` |
| `reports/burst-book-1219/metrics/FRAX.csv.gz` | 688304 | 26207 | 2026-09-18T00:00:00Z | 2026-12-17T23:55:00Z | `eced04e1ed60` |
| `reports/burst-book-1219/metrics/GALA.csv.gz` | 735666 | 26208 | 2026-09-18T00:00:00Z | 2026-12-17T23:55:00Z | `1ee066e550b3` |
| `reports/burst-book-1219/metrics/GPS.csv.gz` | 739628 | 26208 | 2026-09-18T00:00:00Z | 2026-12-17T23:55:00Z | `14ba5eedce6b` |
| `reports/burst-book-1219/metrics/GUA.csv.gz` | 701386 | 26000 | 2026-09-18T00:00:00Z | 2026-12-17T09:05:00Z | `cfd6377338e7` |
| `reports/burst-book-1219/metrics/HANA.csv.gz` | 731003 | 26208 | 2026-09-18T00:00:00Z | 2026-12-17T23:55:00Z | `ce92cb40d7cb` |
| `reports/burst-book-1219/metrics/ILV.csv.gz` | 699802 | 26208 | 2026-09-18T00:00:00Z | 2026-12-17T23:55:00Z | `734a8cc378cd` |
| `reports/burst-book-1219/metrics/IREN.csv.gz` | 721659 | 26086 | 2026-09-18T00:00:00Z | 2026-12-17T23:55:00Z | `4936c09bc87c` |
| `reports/burst-book-1219/metrics/JD.csv.gz` | 6664 | 245 | 2026-12-17T02:40:00Z | 2026-12-17T23:55:00Z | `05e8f1c8d2fa` |
| `reports/burst-book-1219/metrics/JELLYJELLY.csv.gz` | 703007 | 26208 | 2026-09-18T00:00:00Z | 2026-12-17T23:55:00Z | `82bff0553123` |
| `reports/burst-book-1219/metrics/JNJ.csv.gz` | 116292 | 5562 | 2026-11-20T09:35:00Z | 2026-12-17T23:55:00Z | `18f026383af4` |
| `reports/burst-book-1219/metrics/KGEN.csv.gz` | 706603 | 26208 | 2026-09-18T00:00:00Z | 2026-12-17T23:55:00Z | `bc96152a488f` |
| `reports/burst-book-1219/metrics/KNC.csv.gz` | 683401 | 26200 | 2026-09-18T00:00:00Z | 2026-12-17T23:55:00Z | `96a9d1bd45aa` |
| `reports/burst-book-1219/metrics/KUAISHOU.csv.gz` | 453604 | 19726 | 2026-09-18T00:00:00Z | 2026-12-17T23:55:00Z | `203e1fdc51f3` |
| `reports/burst-book-1219/metrics/LINEA.csv.gz` | 728981 | 26208 | 2026-09-18T00:00:00Z | 2026-12-17T23:55:00Z | `f9d5b6b3e5a6` |
| `reports/burst-book-1219/metrics/LISTA.csv.gz` | 714371 | 26208 | 2026-09-18T00:00:00Z | 2026-12-17T23:55:00Z | `255a14a5d35f` |
| `reports/burst-book-1219/metrics/LRCX.csv.gz` | 642160 | 25721 | 2026-09-18T00:00:00Z | 2026-12-17T23:55:00Z | `9584771eebe3` |
| `reports/burst-book-1219/metrics/LUNA2.csv.gz` | 716540 | 26208 | 2026-09-18T00:00:00Z | 2026-12-17T23:55:00Z | `aa3c8e172b01` |
| `reports/burst-book-1219/metrics/MAVIA.csv.gz` | 697518 | 26208 | 2026-09-18T00:00:00Z | 2026-12-17T23:55:00Z | `c1dedd2b425a` |
| `reports/burst-book-1219/metrics/MINA.csv.gz` | 725385 | 26208 | 2026-09-18T00:00:00Z | 2026-12-17T23:55:00Z | `b8d46356f8b8` |
| `reports/burst-book-1219/metrics/MOCA.csv.gz` | 702052 | 26208 | 2026-09-18T00:00:00Z | 2026-12-17T23:55:00Z | `9596473f2f2e` |
| `reports/burst-book-1219/metrics/MOODENG.csv.gz` | 715088 | 26208 | 2026-09-18T00:00:00Z | 2026-12-17T23:55:00Z | `23e4802c0ab3` |
| `reports/burst-book-1219/metrics/MOVE.csv.gz` | 721772 | 26208 | 2026-09-18T00:00:00Z | 2026-12-17T23:55:00Z | `5c8fec631a1f` |
| `reports/burst-book-1219/metrics/MTL.csv.gz` | 692691 | 26208 | 2026-09-18T00:00:00Z | 2026-12-17T23:55:00Z | `68cf83728c06` |
| `reports/burst-book-1219/metrics/NAVER.csv.gz` | 354439 | 16510 | 2026-09-18T00:00:00Z | 2026-12-17T23:50:00Z | `c70e1843c446` |
| `reports/burst-book-1219/metrics/NOT.csv.gz` | 718494 | 26208 | 2026-09-18T00:00:00Z | 2026-12-17T23:55:00Z | `befcdb7b3662` |
| `reports/burst-book-1219/metrics/ORDI.csv.gz` | 728762 | 26208 | 2026-09-18T00:00:00Z | 2026-12-17T23:55:00Z | `9f68483e65a4` |
| `reports/burst-book-1219/metrics/PENG.csv.gz` | 653888 | 25405 | 2026-09-18T00:05:00Z | 2026-12-17T23:55:00Z | `ff98e969911d` |
| `reports/burst-book-1219/metrics/PHAROS.csv.gz` | 701745 | 26208 | 2026-09-18T00:00:00Z | 2026-12-17T23:55:00Z | `2206188d7c6f` |
| `reports/burst-book-1219/metrics/PLTR.csv.gz` | 707347 | 26193 | 2026-09-18T00:00:00Z | 2026-12-17T23:55:00Z | `674e1d4d555f` |
| `reports/burst-book-1219/metrics/POPCAT.csv.gz` | 706440 | 26208 | 2026-09-18T00:00:00Z | 2026-12-17T23:55:00Z | `4cba49de4ad4` |
| `reports/burst-book-1219/metrics/POWER.csv.gz` | 720959 | 26208 | 2026-09-18T00:00:00Z | 2026-12-17T23:55:00Z | `d92ec27dfd61` |
| `reports/burst-book-1219/metrics/PYTH.csv.gz` | 740063 | 26208 | 2026-09-18T00:00:00Z | 2026-12-17T23:55:00Z | `51d6dad1f360` |
| `reports/burst-book-1219/metrics/QTUM.csv.gz` | 704233 | 26208 | 2026-09-18T00:00:00Z | 2026-12-17T23:55:00Z | `5f4ef2c0126f` |
| `reports/burst-book-1219/metrics/RDDT.csv.gz` | 555508 | 23399 | 2026-09-18T00:00:00Z | 2026-12-17T23:50:00Z | `ed226214d991` |
| `reports/burst-book-1219/metrics/RDW.csv.gz` | 349140 | 15132 | 2026-10-12T09:15:00Z | 2026-12-17T23:55:00Z | `f05014ddd6ec` |
| `reports/burst-book-1219/metrics/RE.csv.gz` | 728594 | 26208 | 2026-09-18T00:00:00Z | 2026-12-17T23:55:00Z | `fb3cb370793e` |
| `reports/burst-book-1219/metrics/RIF.csv.gz` | 708277 | 26208 | 2026-09-18T00:00:00Z | 2026-12-17T23:55:00Z | `0897f5f66aed` |
| `reports/burst-book-1219/metrics/SAMSUNGEM.csv.gz` | 507871 | 21199 | 2026-09-18T00:00:00Z | 2026-12-17T23:55:00Z | `56c113993647` |
| `reports/burst-book-1219/metrics/SENT.csv.gz` | 742257 | 26208 | 2026-09-18T00:00:00Z | 2026-12-17T23:55:00Z | `ab15c2cadca1` |
| `reports/burst-book-1219/metrics/SIREN.csv.gz` | 734062 | 26208 | 2026-09-18T00:00:00Z | 2026-12-17T23:55:00Z | `2ff3db80db12` |
| `reports/burst-book-1219/metrics/SKHYNIX.csv.gz` | 760934 | 26208 | 2026-09-18T00:00:00Z | 2026-12-17T23:55:00Z | `97ac69d658a3` |
| `reports/burst-book-1219/metrics/SKY.csv.gz` | 728913 | 26208 | 2026-09-18T00:00:00Z | 2026-12-17T23:55:00Z | `f474c902e48c` |
| `reports/burst-book-1219/metrics/SKYAI.csv.gz` | 721845 | 26208 | 2026-09-18T00:00:00Z | 2026-12-17T23:55:00Z | `c31da8c568a7` |
| `reports/burst-book-1219/metrics/SLX.csv.gz` | 716660 | 26208 | 2026-09-18T00:00:00Z | 2026-12-17T23:55:00Z | `dab9970ea528` |
| `reports/burst-book-1219/metrics/SMH.csv.gz` | 583469 | 24629 | 2026-09-18T00:00:00Z | 2026-12-17T23:55:00Z | `fa7cc0e687f2` |
| `reports/burst-book-1219/metrics/SNX.csv.gz` | 708265 | 26208 | 2026-09-18T00:00:00Z | 2026-12-17T23:55:00Z | `60d892cfbe17` |
| `reports/burst-book-1219/metrics/SOMI.csv.gz` | 707841 | 26208 | 2026-09-18T00:00:00Z | 2026-12-17T23:55:00Z | `809ca7283b25` |
| `reports/burst-book-1219/metrics/SPY.csv.gz` | 700711 | 26208 | 2026-09-18T00:00:00Z | 2026-12-17T23:55:00Z | `852e6ef2853d` |
| `reports/burst-book-1219/metrics/SSV.csv.gz` | 725783 | 26208 | 2026-09-18T00:00:00Z | 2026-12-17T23:55:00Z | `4c7ffab892e1` |
| `reports/burst-book-1219/metrics/STAR.csv.gz` | 730020 | 26208 | 2026-09-18T00:00:00Z | 2026-12-17T23:55:00Z | `cec33b9d2572` |
| `reports/burst-book-1219/metrics/TAIKO.csv.gz` | 701569 | 26208 | 2026-09-18T00:00:00Z | 2026-12-17T23:55:00Z | `b86bca66bb61` |
| `reports/burst-book-1219/metrics/TAKE.csv.gz` | 714435 | 26208 | 2026-09-18T00:00:00Z | 2026-12-17T23:55:00Z | `8a53d4c05667` |
| `reports/burst-book-1219/metrics/TENCENT.csv.gz` | 535089 | 22313 | 2026-09-18T00:05:00Z | 2026-12-17T23:55:00Z | `d7487b8c4030` |
| `reports/burst-book-1219/metrics/TNSR.csv.gz` | 717109 | 26208 | 2026-09-18T00:00:00Z | 2026-12-17T23:55:00Z | `db5d53a98de8` |
| `reports/burst-book-1219/metrics/TWT.csv.gz` | 700946 | 26207 | 2026-09-18T00:00:00Z | 2026-12-17T23:55:00Z | `384cdea45082` |
| `reports/burst-book-1219/metrics/UMA.csv.gz` | 700618 | 26207 | 2026-09-18T00:00:00Z | 2026-12-17T23:55:00Z | `9ac2fb0b8086` |
| `reports/burst-book-1219/metrics/UNI.csv.gz` | 727740 | 26208 | 2026-09-18T00:00:00Z | 2026-12-17T23:55:00Z | `b290a8d8c17f` |
| `reports/burst-book-1219/metrics/UNITREE.csv.gz` | 686601 | 25798 | 2026-09-18T00:00:00Z | 2026-12-17T23:55:00Z | `1ccec5360ba4` |
| `reports/burst-book-1219/metrics/US.csv.gz` | 737856 | 26208 | 2026-09-18T00:00:00Z | 2026-12-17T23:55:00Z | `9996a9791c79` |
| `reports/burst-book-1219/metrics/USDEX.csv.gz` | 477492 | 19039 | 2026-10-06T09:00:00Z | 2026-12-17T23:55:00Z | `64a6e46b9df9` |
| `reports/burst-book-1219/metrics/VRT.csv.gz` | 567664 | 23633 | 2026-09-18T00:05:00Z | 2026-12-17T23:55:00Z | `c833e980ae89` |
| `reports/burst-book-1219/metrics/W.csv.gz` | 734637 | 26208 | 2026-09-18T00:00:00Z | 2026-12-17T23:55:00Z | `5887a8573df6` |
| `reports/burst-book-1219/metrics/XBI.csv.gz` | 358887 | 17164 | 2026-09-18T00:00:00Z | 2026-12-17T23:40:00Z | `096f6952ae80` |
| `reports/burst-book-1219/metrics/XNY.csv.gz` | 710495 | 26208 | 2026-09-18T00:00:00Z | 2026-12-17T23:55:00Z | `cddad59fbadf` |
| `reports/burst-book-1219/metrics/XPD.csv.gz` | 684960 | 26045 | 2026-09-18T00:00:00Z | 2026-12-17T23:55:00Z | `59c0a026f5fc` |
| `reports/burst-book-1219/metrics/YFI.csv.gz` | 688383 | 26208 | 2026-09-18T00:00:00Z | 2026-12-17T23:55:00Z | `0cf9e99ec65c` |
| `reports/burst-book-1219/metrics/YGG.csv.gz` | 713595 | 26208 | 2026-09-18T00:00:00Z | 2026-12-17T23:55:00Z | `b76d3806987f` |
| `reports/burst-book-1219/metrics/ZEREBRO.csv.gz` | 709480 | 26208 | 2026-09-18T00:00:00Z | 2026-12-17T23:55:00Z | `eca17a03f3e2` |
| `reports/burst-book-1219/metrics/ZETA.csv.gz` | 711157 | 26208 | 2026-09-18T00:00:00Z | 2026-12-17T23:55:00Z | `ab9f86c3ec5d` |
| `reports/burst-book-1219/metrics/ZM.csv.gz` | 516133 | 22330 | 2026-09-18T00:00:00Z | 2026-12-17T23:55:00Z | `9b32558960d3` |

**Files:** 265; **total size:** 646068410 bytes. SHA values for Git LFS files are the LFS content SHA-256.
The README is excluded from its own file table.

## Book and metrics request outcomes

| Series | HTTP 200 | HTTP 404 | Other errors |
|---|---:|---:|---:|
| book | 9462 | 730 | 0 |
| metrics | 9632 | 560 | 0 |

Manifest rows: 20384 total attempts / 20384 unique coin-date-series requests. `manifest_book.csv` records each request URL, response status, row count, and source-archive SHA-256 prefix.

## CoinGecko market-cap validation

An identity qualifies only when CoinGecko USD price is within 3% of the last available `px` minute of the UTC day on at least **73/91** days (80%). `market_caps.csv` contains only qualifying IDs; rows retain daily cap, CoinGecko price, local price, and difference.
- CoinGecko collection was **intentionally stopped** while processing `BWET` (last completed status: `BTW`) at 2026-12-20T07:10:40Z; 53 saved statuses (35 accepted, 18 no_data). `market_caps.csv` was preserved unchanged with 3185 data rows.
- Exact no_data API bodies were retained for 6 of 18 statuses. Older statuses without saved bodies were not re-requested after the stop.
- Summary: 35 IDs passed validation; 18 coins have no cap rows; 59 coins are not processed yet; 3185 daily rows written.

| Coin | Status | CoinGecko ID | Price matches / observed | Cap rows | Missing cap dates | Reason if excluded |
|---|---|---|---:|---:|---:|---|
| 1000PEPE | no_data | — | —/— | — | 0 | CoinGecko returned no exact-symbol candidate |
| 1000XEC | no_data | — | —/— | — | 0 | CoinGecko returned no exact-symbol candidate |
| AEON | accepted | aeon-3 | 86/91 | 91 | 0 | — |
| AKAM | no_data | — | —/— | — | 0 | CoinGecko returned no exact-symbol candidate |
| AMC | accepted | amc-entertainment-holdings-inc-robinhood-token | 91/91 | 91 | 0 | — |
| AMDL | no_data | — | —/— | — | 0 | CoinGecko returned no exact-symbol candidate |
| ARK | accepted | ark | 87/91 | 91 | 0 | — |
| ASTR | accepted | astar | 91/91 | 91 | 0 | — |
| AT | no_data | — | —/— | — | 0 | CoinGecko returned no exact-symbol candidate |
| AWE | accepted | stp-network | 91/91 | 91 | 0 | — |
| B2 | accepted | bsquared-network | 91/91 | 91 | 0 | — |
| BABA | accepted | alibaba-robinhood-tokenized-stock | 91/91 | 91 | 0 | — |
| BAN | accepted | comedian | 90/91 | 91 | 0 | — |
| BASED | accepted | based-one | 89/91 | 91 | 0 | — |
| BE | no_data | — | —/— | — | 0 | CoinGecko returned no exact-symbol candidate |
| BICO | accepted | biconomy | 89/91 | 91 | 0 | — |
| BIO | accepted | bio-protocol | 91/91 | 91 | 0 | — |
| BLESS | accepted | bless-2 | 87/91 | 91 | 0 | — |
| BNT | accepted | bancor | 91/91 | 91 | 0 | — |
| BTW | accepted | bitway | 79/91 | 91 | 0 | — |
| BWET | no_data | — | —/— | — | 0 | CoinGecko returned no exact-symbol candidate |
| BZ | no_data | — | —/— | — | 0 | CoinGecko returned no exact-symbol candidate |
| C | no_data | — | —/— | — | 0 | CoinGecko returned no exact-symbol candidate |
| CHIP | accepted | chip-2 | 89/91 | 91 | 0 | — |
| CIEN | no_data | — | —/— | — | 0 | best exact-symbol candidate ciena-corporation-robinhood-token matched 17/91 days within 3%; required 73 |
| CLO | accepted | yei-finance | 90/91 | 91 | 0 | — |
| CSOPSAMSUNG2L | no_data | — | —/— | — | 0 | CoinGecko returned no exact-symbol candidate |
| CSOPSKHYNIX2L | no_data | — | —/— | — | 0 | CoinGecko returned no exact-symbol candidate |
| CXMT | no_data | — | —/— | — | 0 | CoinGecko returned no exact-symbol candidate |
| DEXE | accepted | dexe | 91/91 | 91 | 0 | — |
| DOOD | accepted | doodles | 89/91 | 91 | 0 | — |
| DYDX | accepted | dydx-chain | 91/91 | 91 | 0 | — |
| ELSA | accepted | elsa | 85/91 | 91 | 0 | — |
| EPIC | no_data | — | —/— | — | 0 | best exact-symbol candidate epic-chain matched 37/91 days within 3%; required 73 |
| ETHFI | accepted | ether-fi | 91/91 | 91 | 0 | — |
| EVAA | accepted | evaa-protocol | 83/91 | 91 | 0 | — |
| EWZ | no_data | — | —/— | — | 0 | CoinGecko returned no exact-symbol candidate |
| FIDA | accepted | bonfida | 90/91 | 91 | 0 | — |
| FIL | accepted | filecoin | 91/91 | 91 | 0 | — |
| FLUX | accepted | zelcash | 91/91 | 91 | 0 | — |
| FRAX | accepted | frax-share | 89/91 | 91 | 0 | — |
| GALA | accepted | gala | 91/91 | 91 | 0 | — |
| GPS | accepted | goplus-security | 89/91 | 91 | 0 | — |
| GUA | accepted | superfortune | 85/91 | 91 | 0 | — |
| HANA | accepted | hana-network | 88/91 | 91 | 0 | — |
| ILV | accepted | illuvium | 91/91 | 91 | 0 | — |
| IREN | no_data | — | —/— | — | 0 | best exact-symbol candidate iren-limited-robinhood-tokenized-stock matched 69/91 days within 3%; required 73 |
| JD | no_data | — | —/— | — | 0 | best exact-symbol candidate jd-com-dinari-tokenized-stock matched 4/91 days within 3%; required 73 |
| JELLYJELLY | accepted | jelly-my-jelly | 91/91 | 91 | 0 | — |
| JNJ | accepted | johnson-johnson-robinhood-token | 91/91 | 91 | 0 | — |
| KGEN | accepted | kgen | 87/91 | 91 | 0 | — |
| KNC | accepted | kyber-network-crystal | 90/91 | 91 | 0 | — |
| KUAISHOU | no_data | — | —/— | — | 0 | CoinGecko returned no exact-symbol candidate |
| LINEA | pending | — | —/— | — | 0 | CoinGecko collection has not reached this coin yet |
| LISTA | pending | — | —/— | — | 0 | CoinGecko collection has not reached this coin yet |
| LRCX | pending | — | —/— | — | 0 | CoinGecko collection has not reached this coin yet |
| LUNA2 | pending | — | —/— | — | 0 | CoinGecko collection has not reached this coin yet |
| MAVIA | pending | — | —/— | — | 0 | CoinGecko collection has not reached this coin yet |
| MINA | pending | — | —/— | — | 0 | CoinGecko collection has not reached this coin yet |
| MOCA | pending | — | —/— | — | 0 | CoinGecko collection has not reached this coin yet |
| MOODENG | pending | — | —/— | — | 0 | CoinGecko collection has not reached this coin yet |
| MOVE | pending | — | —/— | — | 0 | CoinGecko collection has not reached this coin yet |
| MTL | pending | — | —/— | — | 0 | CoinGecko collection has not reached this coin yet |
| NAVER | pending | — | —/— | — | 0 | CoinGecko collection has not reached this coin yet |
| NOT | pending | — | —/— | — | 0 | CoinGecko collection has not reached this coin yet |
| ORDI | pending | — | —/— | — | 0 | CoinGecko collection has not reached this coin yet |
| PENG | pending | — | —/— | — | 0 | CoinGecko collection has not reached this coin yet |
| PHAROS | pending | — | —/— | — | 0 | CoinGecko collection has not reached this coin yet |
| PLTR | pending | — | —/— | — | 0 | CoinGecko collection has not reached this coin yet |
| POPCAT | pending | — | —/— | — | 0 | CoinGecko collection has not reached this coin yet |
| POWER | pending | — | —/— | — | 0 | CoinGecko collection has not reached this coin yet |
| PYTH | pending | — | —/— | — | 0 | CoinGecko collection has not reached this coin yet |
| QTUM | pending | — | —/— | — | 0 | CoinGecko collection has not reached this coin yet |
| RDDT | pending | — | —/— | — | 0 | CoinGecko collection has not reached this coin yet |
| RDW | pending | — | —/— | — | 0 | CoinGecko collection has not reached this coin yet |
| RE | pending | — | —/— | — | 0 | CoinGecko collection has not reached this coin yet |
| RIF | pending | — | —/— | — | 0 | CoinGecko collection has not reached this coin yet |
| SAMSUNGEM | pending | — | —/— | — | 0 | CoinGecko collection has not reached this coin yet |
| SENT | pending | — | —/— | — | 0 | CoinGecko collection has not reached this coin yet |
| SIREN | pending | — | —/— | — | 0 | CoinGecko collection has not reached this coin yet |
| SKHYNIX | pending | — | —/— | — | 0 | CoinGecko collection has not reached this coin yet |
| SKY | pending | — | —/— | — | 0 | CoinGecko collection has not reached this coin yet |
| SKYAI | pending | — | —/— | — | 0 | CoinGecko collection has not reached this coin yet |
| SLX | pending | — | —/— | — | 0 | CoinGecko collection has not reached this coin yet |
| SMH | pending | — | —/— | — | 0 | CoinGecko collection has not reached this coin yet |
| SNT | pending | — | —/— | — | 0 | CoinGecko collection has not reached this coin yet |
| SNX | pending | — | —/— | — | 0 | CoinGecko collection has not reached this coin yet |
| SOMI | pending | — | —/— | — | 0 | CoinGecko collection has not reached this coin yet |
| SPY | pending | — | —/— | — | 0 | CoinGecko collection has not reached this coin yet |
| SSV | pending | — | —/— | — | 0 | CoinGecko collection has not reached this coin yet |
| STAR | pending | — | —/— | — | 0 | CoinGecko collection has not reached this coin yet |
| STONK | pending | — | —/— | — | 0 | CoinGecko collection has not reached this coin yet |
| TAIKO | pending | — | —/— | — | 0 | CoinGecko collection has not reached this coin yet |
| TAKE | pending | — | —/— | — | 0 | CoinGecko collection has not reached this coin yet |
| TENCENT | pending | — | —/— | — | 0 | CoinGecko collection has not reached this coin yet |
| TNSR | pending | — | —/— | — | 0 | CoinGecko collection has not reached this coin yet |
| TWT | pending | — | —/— | — | 0 | CoinGecko collection has not reached this coin yet |
| UMA | pending | — | —/— | — | 0 | CoinGecko collection has not reached this coin yet |
| UNI | pending | — | —/— | — | 0 | CoinGecko collection has not reached this coin yet |
| UNITREE | pending | — | —/— | — | 0 | CoinGecko collection has not reached this coin yet |
| US | pending | — | —/— | — | 0 | CoinGecko collection has not reached this coin yet |
| USDEX | pending | — | —/— | — | 0 | CoinGecko collection has not reached this coin yet |
| VRT | pending | — | —/— | — | 0 | CoinGecko collection has not reached this coin yet |
| W | pending | — | —/— | — | 0 | CoinGecko collection has not reached this coin yet |
| XBI | pending | — | —/— | — | 0 | CoinGecko collection has not reached this coin yet |
| XNY | pending | — | —/— | — | 0 | CoinGecko collection has not reached this coin yet |
| XPD | pending | — | —/— | — | 0 | CoinGecko collection has not reached this coin yet |
| YFI | pending | — | —/— | — | 0 | CoinGecko collection has not reached this coin yet |
| YGG | pending | — | —/— | — | 0 | CoinGecko collection has not reached this coin yet |
| ZEREBRO | pending | — | —/— | — | 0 | CoinGecko collection has not reached this coin yet |
| ZETA | pending | — | —/— | — | 0 | CoinGecko collection has not reached this coin yet |
| ZM | pending | — | —/— | — | 0 | CoinGecko collection has not reached this coin yet |

### CoinGecko no_data: точные ответы API

Для каждого исключённого токена ниже приведены URL и сохранённое тело ответа CoinGecko; если запрос не выполнялся, это указано явно.

#### `1000PEPE`
- Причина: CoinGecko returned no exact-symbol candidate
- Endpoint: `—`; HTTP 200; ответ сохранён ниже.

#### `1000XEC`
- Причина: CoinGecko returned no exact-symbol candidate
- Endpoint: `—`; HTTP 200; ответ сохранён ниже.

#### `AKAM`
- Причина: CoinGecko returned no exact-symbol candidate
- Endpoint: `—`; HTTP 200; ответ сохранён ниже.

#### `AMDL`
- Причина: CoinGecko returned no exact-symbol candidate
- Endpoint: `—`; HTTP 200; ответ сохранён ниже.

#### `AT`
- Причина: CoinGecko returned no exact-symbol candidate
- Endpoint: `—`; HTTP 200; ответ сохранён ниже.

#### `BE`
- Причина: CoinGecko returned no exact-symbol candidate
- Endpoint: `—`; HTTP 200; ответ сохранён ниже.

#### `BWET`
- Причина: CoinGecko returned no exact-symbol candidate
- Точное тело ответа отсутствует в сохранённом статусе предыдущего запуска; после намеренной остановки повторный запрос не выполнялся.

#### `BZ`
- Причина: CoinGecko returned no exact-symbol candidate
- Точное тело ответа отсутствует в сохранённом статусе предыдущего запуска; после намеренной остановки повторный запрос не выполнялся.

#### `C`
- Причина: CoinGecko returned no exact-symbol candidate
- Точное тело ответа отсутствует в сохранённом статусе предыдущего запуска; после намеренной остановки повторный запрос не выполнялся.

#### `CIEN`
- Причина: best exact-symbol candidate ciena-corporation-robinhood-token matched 17/91 days within 3%; required 73
- Точное тело ответа отсутствует в сохранённом статусе предыдущего запуска; после намеренной остановки повторный запрос не выполнялся.

#### `CSOPSAMSUNG2L`
- Причина: CoinGecko returned no exact-symbol candidate
- Точное тело ответа отсутствует в сохранённом статусе предыдущего запуска; после намеренной остановки повторный запрос не выполнялся.

#### `CSOPSKHYNIX2L`
- Причина: CoinGecko returned no exact-symbol candidate
- Точное тело ответа отсутствует в сохранённом статусе предыдущего запуска; после намеренной остановки повторный запрос не выполнялся.

#### `CXMT`
- Причина: CoinGecko returned no exact-symbol candidate
- Точное тело ответа отсутствует в сохранённом статусе предыдущего запуска; после намеренной остановки повторный запрос не выполнялся.

#### `EPIC`
- Причина: best exact-symbol candidate epic-chain matched 37/91 days within 3%; required 73
- Точное тело ответа отсутствует в сохранённом статусе предыдущего запуска; после намеренной остановки повторный запрос не выполнялся.

#### `EWZ`
- Причина: CoinGecko returned no exact-symbol candidate
- Точное тело ответа отсутствует в сохранённом статусе предыдущего запуска; после намеренной остановки повторный запрос не выполнялся.

#### `IREN`
- Причина: best exact-symbol candidate iren-limited-robinhood-tokenized-stock matched 69/91 days within 3%; required 73
- Точное тело ответа отсутствует в сохранённом статусе предыдущего запуска; после намеренной остановки повторный запрос не выполнялся.

#### `JD`
- Причина: best exact-symbol candidate jd-com-dinari-tokenized-stock matched 4/91 days within 3%; required 73
- Точное тело ответа отсутствует в сохранённом статусе предыдущего запуска; после намеренной остановки повторный запрос не выполнялся.

#### `KUAISHOU`
- Причина: CoinGecko returned no exact-symbol candidate
- Точное тело ответа отсутствует в сохранённом статусе предыдущего запуска; после намеренной остановки повторный запрос не выполнялся.

## CoinGlass large-limit-order history

Order counts are unique IDs per coin/market/exchange. Only the 46 explicitly requested symbols are in the current LLO sequence. New narrowed-scope files are marked complete or incomplete; HTTP/API errors, empty replies, and retries are shown per exchange.
- Reduced-scope files finalized: 46/46 ordered LLO coins.
- Coin order: the explicit priority list followed by the explicit control list; no other `minutes/` symbols are included.
- Explicit priority/control coins absent from `minutes/` but still retained in the LLO order: MIRANETWORK, OPENEDEN, FLOAT, AGENC, BROK, VRAX, NAIWA, MMT, RESOLV.
- LLO processing sequence: AEON, ARK, AT, B2, BASED, BLESS, CLO, DOOD, FRAX, NOT, PHAROS, POWER, TAIKO, TAKE, SKYAI, SENT, MIRANETWORK, OPENEDEN, FLOAT, AGENC, BROK, VRAX, NAIWA, ZETA, GUA, MMT, RESOLV, ASTR, C, CHIP, ELSA, FIDA, GPS, ILV, ORDI, QTUM, RIF, SLX, SNX, SOMI, STAR, STONK, W, XNY, YGG, ZEREBRO.
- Summary: 46 coin files; 364 coin/market/exchange groups; 225797 exchange-level order IDs; 1034 final query pages; 233 empty replies; 4 rate-limit retries; 0 error response records; 0 unresolved 1-minute limits.

| Coin | Market | Exchange | Pairs | First order UTC | Last order UTC | Orders | Coverage | Coverage through UTC | Empty replies | 429 retries | Rate-limit codes | Max-limit header | Range splits | Limit splits | Unresolved limits | Out-of-window rows | HTTP/API errors |
|---|---|---|---|---|---|---:|---|---|---:|---:|---|---|---:|---:|---:|---:|---|
| AEON | futures | Bitget | AEONUSDT_UMCBL | — | — | 0 | complete | 2026-12-20T00:00:00Z | 2 | 0 | — | 300 | 0 | 0 | 0 | 0 | — |
| AEON | futures | OKX | AEON-USDT-SWAP | — | — | 0 | complete | 2026-12-20T00:00:00Z | 2 | 0 | — | 300 | 0 | 0 | 0 | 0 | — |
| AEON | spot | Bitget | AEONUSDT | 2026-12-15T19:27:09Z | 2026-12-18T15:52:51Z | 3 | complete | 2026-12-20T00:00:00Z | 1 | 0 | — | 300 | 0 | 0 | 0 | 0 | — |
| AEON | spot | OKX | AEON-USDT | 2026-12-13T11:37:32Z | 2026-12-16T21:53:15Z | 482 | complete | 2026-12-20T00:00:00Z | 1 | 0 | — | 300 | 0 | 0 | 0 | 0 | — |
| AGENC | futures | Binance | — | — | — | 0 | no_supported_USDT_pair | — | 0 | 0 | — | — | 0 | 0 | 0 | 0 | — |
| AGENC | futures | Bitget | — | — | — | 0 | no_supported_USDT_pair | — | 0 | 0 | — | — | 0 | 0 | 0 | 0 | — |
| AGENC | futures | Bybit | — | — | — | 0 | no_supported_USDT_pair | — | 0 | 0 | — | — | 0 | 0 | 0 | 0 | — |
| AGENC | futures | OKX | — | — | — | 0 | no_supported_USDT_pair | — | 0 | 0 | — | — | 0 | 0 | 0 | 0 | — |
| AGENC | spot | Binance | — | — | — | 0 | no_supported_USDT_pair | — | 0 | 0 | — | — | 0 | 0 | 0 | 0 | — |
| AGENC | spot | Bitget | — | — | — | 0 | no_supported_USDT_pair | — | 0 | 0 | — | — | 0 | 0 | 0 | 0 | — |
| AGENC | spot | Bybit | — | — | — | 0 | no_supported_USDT_pair | — | 0 | 0 | — | — | 0 | 0 | 0 | 0 | — |
| AGENC | spot | OKX | — | — | — | 0 | no_supported_USDT_pair | — | 0 | 0 | — | — | 0 | 0 | 0 | 0 | — |
| ARK | futures | Binance | ARKUSDT | 2026-12-13T09:02:31Z | 2026-12-19T14:56:15Z | 87 | complete | 2026-12-20T00:00:00Z | 0 | 0 | — | 300 | 0 | 0 | 0 | 0 | — |
| ARK | futures | Bitget | ARKUSDT_UMCBL | — | — | 0 | complete | 2026-12-20T00:00:00Z | 2 | 0 | — | 300 | 0 | 0 | 0 | 0 | — |
| ARK | futures | Bybit | ARKUSDT | 2026-12-15T14:19:35Z | 2026-12-19T14:11:19Z | 7 | complete | 2026-12-20T00:00:00Z | 1 | 0 | — | 300 | 0 | 0 | 0 | 0 | — |
| ARK | futures | OKX | — | — | — | 0 | no_supported_USDT_pair | — | 0 | 0 | — | — | 0 | 0 | 0 | 0 | — |
| ARK | spot | Binance | ARKUSDT | 2026-12-14T00:11:05Z | 2026-12-16T21:55:09Z | 12 | complete | 2026-12-20T00:00:00Z | 1 | 0 | — | 300 | 0 | 0 | 0 | 0 | — |
| ARK | spot | Bitget | — | — | — | 0 | no_supported_USDT_pair | — | 0 | 0 | — | — | 0 | 0 | 0 | 0 | — |
| ARK | spot | Bybit | — | — | — | 0 | no_supported_USDT_pair | — | 0 | 0 | — | — | 0 | 0 | 0 | 0 | — |
| ARK | spot | OKX | — | — | — | 0 | no_supported_USDT_pair | — | 0 | 0 | — | — | 0 | 0 | 0 | 0 | — |
| ASTR | futures | Binance | ASTRUSDT | 2026-12-13T02:18:24Z | 2026-12-19T20:46:04Z | 82 | complete | 2026-12-20T00:00:00Z | 1 | 0 | — | 300 | 0 | 0 | 0 | 0 | — |
| ASTR | futures | Bitget | ASTRUSDT_UMCBL | — | — | 0 | complete | 2026-12-20T00:00:00Z | 2 | 0 | — | 300 | 0 | 0 | 0 | 0 | — |
| ASTR | futures | Bybit | ASTRUSDT | — | — | 0 | complete | 2026-12-20T00:00:00Z | 2 | 0 | — | 300 | 0 | 0 | 0 | 0 | — |
| ASTR | futures | OKX | — | — | — | 0 | no_supported_USDT_pair | — | 0 | 0 | — | — | 0 | 0 | 0 | 0 | — |
| ASTR | spot | Binance | ASTRUSDT | — | — | 0 | complete | 2026-12-20T00:00:00Z | 2 | 0 | — | 300 | 0 | 0 | 0 | 0 | — |
| ASTR | spot | Bitget | ASTRUSDT | 2026-12-15T06:57:25Z | 2026-12-19T09:36:03Z | 2 | complete | 2026-12-20T00:00:00Z | 1 | 0 | — | 300 | 0 | 0 | 0 | 0 | — |
| ASTR | spot | Bybit | — | — | — | 0 | no_supported_USDT_pair | — | 0 | 0 | — | — | 0 | 0 | 0 | 0 | — |
| ASTR | spot | OKX | ASTR-USDT | — | — | 0 | complete | 2026-12-20T00:00:00Z | 2 | 0 | — | 300 | 0 | 0 | 0 | 0 | — |
| AT | futures | Binance | ATUSDT | 2026-12-08T08:00:18Z | 2026-12-19T20:19:14Z | 12028 | complete | 2026-12-20T00:00:00Z | 2 | 0 | — | 300 | 0 | 21 | 0 | 0 | — |
| AT | futures | Bitget | ATUSDT_UMCBL | 2026-12-13T09:14:28Z | 2026-12-18T23:56:15Z | 5 | complete | 2026-12-20T00:00:00Z | 1 | 0 | — | 300 | 0 | 0 | 0 | 0 | — |
| AT | futures | Bybit | ATUSDT | 2026-12-13T02:28:07Z | 2026-12-18T13:55:16Z | 20 | complete | 2026-12-20T00:00:00Z | 0 | 0 | — | 300 | 0 | 0 | 0 | 0 | — |
| AT | futures | OKX | AT-USDT-SWAP | — | — | 0 | complete | 2026-12-20T00:00:00Z | 2 | 0 | — | 300 | 0 | 0 | 0 | 0 | — |
| AT | spot | Binance | ATUSDT | 2026-12-13T08:06:11Z | 2026-12-17T07:28:21Z | 17 | complete | 2026-12-20T00:00:00Z | 0 | 0 | — | 300 | 0 | 0 | 0 | 0 | — |
| AT | spot | Bitget | — | — | — | 0 | no_supported_USDT_pair | — | 0 | 0 | — | — | 0 | 0 | 0 | 0 | — |
| AT | spot | Bybit | — | — | — | 0 | no_supported_USDT_pair | — | 0 | 0 | — | — | 0 | 0 | 0 | 0 | — |
| AT | spot | OKX | — | — | — | 0 | no_supported_USDT_pair | — | 0 | 0 | — | — | 0 | 0 | 0 | 0 | — |
| B2 | futures | Binance | B2USDT | 2026-12-16T16:21:53Z | 2026-12-18T20:37:39Z | 20 | complete | 2026-12-20T00:00:00Z | 0 | 0 | — | 300 | 0 | 0 | 0 | 0 | — |
| B2 | futures | Bitget | B2USDT_UMCBL | — | — | 0 | complete | 2026-12-20T00:00:00Z | 2 | 0 | — | 300 | 0 | 0 | 0 | 0 | — |
| B2 | futures | Bybit | B2USDT | 2026-12-17T18:46:33Z | 2026-12-18T07:25:44Z | 4 | complete | 2026-12-20T00:00:00Z | 1 | 0 | — | 300 | 0 | 0 | 0 | 0 | — |
| B2 | futures | OKX | — | — | — | 0 | no_supported_USDT_pair | — | 0 | 0 | — | — | 0 | 0 | 0 | 0 | — |
| B2 | spot | Binance | — | — | — | 0 | no_supported_USDT_pair | — | 0 | 0 | — | — | 0 | 0 | 0 | 0 | — |
| B2 | spot | Bitget | B2USDT | — | — | 0 | complete | 2026-12-20T00:00:00Z | 2 | 0 | — | 300 | 0 | 0 | 0 | 0 | — |
| B2 | spot | Bybit | — | — | — | 0 | no_supported_USDT_pair | — | 0 | 0 | — | — | 0 | 0 | 0 | 0 | — |
| B2 | spot | OKX | — | — | — | 0 | no_supported_USDT_pair | — | 0 | 0 | — | — | 0 | 0 | 0 | 0 | — |
| BASED | futures | Binance | BASEDUSDT | 2026-12-14T15:17:35Z | 2026-12-19T19:17:57Z | 28 | complete | 2026-12-20T00:00:00Z | 0 | 0 | — | 300 | 0 | 0 | 0 | 0 | — |
| BASED | futures | Bitget | BASEDUSDT_UMCBL | — | — | 0 | complete | 2026-12-20T00:00:00Z | 2 | 0 | — | 300 | 0 | 0 | 0 | 0 | — |
| BASED | futures | Bybit | BASEDUSDT | 2026-12-14T07:31:47Z | 2026-12-17T07:47:52Z | 6 | complete | 2026-12-20T00:00:00Z | 1 | 0 | — | 300 | 0 | 0 | 0 | 0 | — |
| BASED | futures | OKX | BASED-USDT-SWAP | 2026-12-13T17:22:57Z | 2026-12-16T23:40:33Z | 37 | complete | 2026-12-20T00:00:00Z | 0 | 0 | — | 300 | 0 | 0 | 0 | 0 | — |
| BASED | spot | Binance | — | — | — | 0 | no_supported_USDT_pair | — | 0 | 0 | — | — | 0 | 0 | 0 | 0 | — |
| BASED | spot | Bitget | — | — | — | 0 | no_supported_USDT_pair | — | 0 | 0 | — | — | 0 | 0 | 0 | 0 | — |
| BASED | spot | Bybit | BASEDUSDT | 2026-12-15T07:43:30Z | 2026-12-15T07:43:30Z | 1 | complete | 2026-12-20T00:00:00Z | 1 | 0 | — | 300 | 0 | 0 | 0 | 0 | — |
| BASED | spot | OKX | BASED-USDT | 2026-12-16T11:19:23Z | 2026-12-19T20:34:48Z | 170 | complete | 2026-12-20T00:00:00Z | 1 | 0 | — | 300 | 0 | 0 | 0 | 0 | — |
| BLESS | futures | Binance | BLESSUSDT | 2026-12-05T01:28:50Z | 2026-12-19T23:43:30Z | 6775 | complete | 2026-12-20T00:00:00Z | 0 | 0 | — | 300 | 0 | 12 | 0 | 0 | — |
| BLESS | futures | Bitget | BLESSUSDT_UMCBL | 2026-12-19T09:57:15Z | 2026-12-19T09:57:15Z | 1 | complete | 2026-12-20T00:00:00Z | 1 | 0 | — | 300 | 0 | 0 | 0 | 0 | — |
| BLESS | futures | Bybit | BLESSUSDT | 2026-12-05T07:31:34Z | 2026-12-19T23:57:41Z | 59710 | incomplete | 2026-12-19T01:30:00Z | 0 | 0 | — | 300 | 0 | 86 | 0 | 0 | — |
| BLESS | futures | OKX | — | — | — | 0 | no_supported_USDT_pair | — | 0 | 0 | — | — | 0 | 0 | 0 | 0 | — |
| BLESS | spot | Binance | — | — | — | 0 | no_supported_USDT_pair | — | 0 | 0 | — | — | 0 | 0 | 0 | 0 | — |
| BLESS | spot | Bitget | BLESSUSDT | — | — | 0 | not_started_time_limit | — | 0 | 0 | — | — | 0 | 0 | 0 | 0 | — |
| BLESS | spot | Bybit | — | — | — | 0 | no_supported_USDT_pair | — | 0 | 0 | — | — | 0 | 0 | 0 | 0 | — |
| BLESS | spot | OKX | — | — | — | 0 | no_supported_USDT_pair | — | 0 | 0 | — | — | 0 | 0 | 0 | 0 | — |
| BROK | futures | Binance | — | — | — | 0 | no_supported_USDT_pair | — | 0 | 0 | — | — | 0 | 0 | 0 | 0 | — |
| BROK | futures | Bitget | — | — | — | 0 | no_supported_USDT_pair | — | 0 | 0 | — | — | 0 | 0 | 0 | 0 | — |
| BROK | futures | Bybit | — | — | — | 0 | no_supported_USDT_pair | — | 0 | 0 | — | — | 0 | 0 | 0 | 0 | — |
| BROK | futures | OKX | — | — | — | 0 | no_supported_USDT_pair | — | 0 | 0 | — | — | 0 | 0 | 0 | 0 | — |
| BROK | spot | Binance | — | — | — | 0 | no_supported_USDT_pair | — | 0 | 0 | — | — | 0 | 0 | 0 | 0 | — |
| BROK | spot | Bitget | — | — | — | 0 | no_supported_USDT_pair | — | 0 | 0 | — | — | 0 | 0 | 0 | 0 | — |
| BROK | spot | Bybit | — | — | — | 0 | no_supported_USDT_pair | — | 0 | 0 | — | — | 0 | 0 | 0 | 0 | — |
| BROK | spot | OKX | — | — | — | 0 | no_supported_USDT_pair | — | 0 | 0 | — | — | 0 | 0 | 0 | 0 | — |
| C | futures | Binance | CUSDT | — | — | 0 | complete | 2026-12-20T00:00:00Z | 2 | 0 | — | 300 | 0 | 0 | 0 | 0 | — |
| C | futures | Bitget | CUSDT_UMCBL | — | — | 0 | complete | 2026-12-20T00:00:00Z | 2 | 0 | — | 300 | 0 | 0 | 0 | 0 | — |
| C | futures | Bybit | CUSDT | — | — | 0 | complete | 2026-12-20T00:00:00Z | 2 | 0 | — | 300 | 0 | 0 | 0 | 0 | — |
| C | futures | OKX | — | — | — | 0 | no_supported_USDT_pair | — | 0 | 0 | — | — | 0 | 0 | 0 | 0 | — |
| C | spot | Binance | CUSDT | 2026-12-14T21:06:21Z | 2026-12-16T03:29:00Z | 7 | complete | 2026-12-20T00:00:00Z | 1 | 0 | — | 300 | 0 | 0 | 0 | 0 | — |
| C | spot | Bitget | CUSDT | — | — | 0 | complete | 2026-12-20T00:00:00Z | 2 | 0 | — | 300 | 0 | 0 | 0 | 0 | — |
| C | spot | Bybit | — | — | — | 0 | no_supported_USDT_pair | — | 0 | 0 | — | — | 0 | 0 | 0 | 0 | — |
| C | spot | OKX | — | — | — | 0 | no_supported_USDT_pair | — | 0 | 0 | — | — | 0 | 0 | 0 | 0 | — |
| CHIP | futures | Binance | CHIPUSDT | 2026-12-06T01:32:59Z | 2026-12-19T22:56:52Z | 1094 | complete | 2026-12-20T00:00:00Z | 1 | 0 | — | 300 | 0 | 2 | 0 | 0 | — |
| CHIP | futures | Bitget | CHIPUSDT_UMCBL | — | — | 0 | complete | 2026-12-20T00:00:00Z | 2 | 0 | — | 300 | 0 | 0 | 0 | 0 | — |
| CHIP | futures | Bybit | CHIPUSDT | 2026-12-13T20:39:59Z | 2026-12-19T07:43:39Z | 4 | complete | 2026-12-20T00:00:00Z | 1 | 0 | — | 300 | 0 | 0 | 0 | 0 | — |
| CHIP | futures | OKX | CHIP-USDT-SWAP | 2026-12-18T12:58:53Z | 2026-12-19T06:26:06Z | 3 | complete | 2026-12-20T00:00:00Z | 0 | 0 | — | 300 | 0 | 0 | 0 | 0 | — |
| CHIP | spot | Binance | CHIPUSDT | 2026-12-14T01:31:25Z | 2026-12-19T11:59:44Z | 6 | complete | 2026-12-20T00:00:00Z | 0 | 0 | — | 300 | 0 | 0 | 0 | 0 | — |
| CHIP | spot | Bitget | — | — | — | 0 | no_supported_USDT_pair | — | 0 | 0 | — | — | 0 | 0 | 0 | 0 | — |
| CHIP | spot | Bybit | CHIPUSDT | 2026-12-16T12:32:07Z | 2026-12-18T15:22:02Z | 2727 | complete | 2026-12-20T00:00:00Z | 3 | 1 | API 429 ×1 | 300 | 0 | 5 | 0 | 0 | — |
| CHIP | spot | OKX | CHIP-USDT | — | — | 0 | complete | 2026-12-20T00:00:00Z | 2 | 0 | — | 300 | 0 | 0 | 0 | 0 | — |
| CLO | futures | Binance | CLOUSDT | 2026-12-15T10:37:31Z | 2026-12-19T08:58:58Z | 406 | complete | 2026-12-20T00:00:00Z | 0 | 0 | — | 300 | 0 | 0 | 0 | 0 | — |
| CLO | futures | Bitget | — | — | — | 0 | no_supported_USDT_pair | — | 0 | 0 | — | — | 0 | 0 | 0 | 0 | — |
| CLO | futures | Bybit | CLOUSDT | 2026-12-16T13:29:48Z | 2026-12-18T08:05:40Z | 7 | complete | 2026-12-20T00:00:00Z | 1 | 0 | — | 300 | 0 | 0 | 0 | 0 | — |
| CLO | futures | OKX | — | — | — | 0 | no_supported_USDT_pair | — | 0 | 0 | — | — | 0 | 0 | 0 | 0 | — |
| CLO | spot | Binance | — | — | — | 0 | no_supported_USDT_pair | — | 0 | 0 | — | — | 0 | 0 | 0 | 0 | — |
| CLO | spot | Bitget | — | — | — | 0 | no_supported_USDT_pair | — | 0 | 0 | — | — | 0 | 0 | 0 | 0 | — |
| CLO | spot | Bybit | — | — | — | 0 | no_supported_USDT_pair | — | 0 | 0 | — | — | 0 | 0 | 0 | 0 | — |
| CLO | spot | OKX | — | — | — | 0 | no_supported_USDT_pair | — | 0 | 0 | — | — | 0 | 0 | 0 | 0 | — |
| DOOD | futures | Binance | DOODUSDT | 2026-12-13T16:28:23Z | 2026-12-17T12:15:10Z | 2 | complete | 2026-12-20T00:00:00Z | 1 | 0 | — | 300 | 0 | 0 | 0 | 0 | — |
| DOOD | futures | Bitget | DOODUSDT_UMCBL | — | — | 0 | complete | 2026-12-20T00:00:00Z | 2 | 0 | — | 300 | 0 | 0 | 0 | 0 | — |
| DOOD | futures | Bybit | DOODUSDT | 2026-12-15T18:04:49Z | 2026-12-15T18:04:49Z | 1 | complete | 2026-12-20T00:00:00Z | 1 | 0 | — | 300 | 0 | 0 | 0 | 0 | — |
| DOOD | futures | OKX | DOOD-USDT-SWAP | — | — | 0 | complete | 2026-12-20T00:00:00Z | 2 | 0 | — | 300 | 0 | 0 | 0 | 0 | — |
| DOOD | spot | Binance | — | — | — | 0 | no_supported_USDT_pair | — | 0 | 0 | — | — | 0 | 0 | 0 | 0 | — |
| DOOD | spot | Bitget | — | — | — | 0 | no_supported_USDT_pair | — | 0 | 0 | — | — | 0 | 0 | 0 | 0 | — |
| DOOD | spot | Bybit | DOODUSDT | 2026-12-16T12:16:24Z | 2026-12-16T12:16:24Z | 1 | complete | 2026-12-20T00:00:00Z | 1 | 0 | — | 300 | 0 | 0 | 0 | 0 | — |
| DOOD | spot | OKX | DOOD-USDT | — | — | 0 | complete | 2026-12-20T00:00:00Z | 2 | 0 | — | 300 | 0 | 0 | 0 | 0 | — |
| ELSA | futures | Binance | ELSAUSDT | 2026-12-13T08:48:37Z | 2026-12-16T08:07:55Z | 4 | complete | 2026-12-20T00:00:00Z | 1 | 0 | — | 300 | 0 | 0 | 0 | 0 | — |
| ELSA | futures | Bitget | ELSAUSDT_UMCBL | — | — | 0 | complete | 2026-12-20T00:00:00Z | 2 | 0 | — | 300 | 0 | 0 | 0 | 0 | — |
| ELSA | futures | Bybit | ELSAUSDT | — | — | 0 | complete | 2026-12-20T00:00:00Z | 2 | 0 | — | 300 | 0 | 0 | 0 | 0 | — |
| ELSA | futures | OKX | — | — | — | 0 | no_supported_USDT_pair | — | 0 | 0 | — | — | 0 | 0 | 0 | 0 | — |
| ELSA | spot | Binance | — | — | — | 0 | no_supported_USDT_pair | — | 0 | 0 | — | — | 0 | 0 | 0 | 0 | — |
| ELSA | spot | Bitget | — | — | — | 0 | no_supported_USDT_pair | — | 0 | 0 | — | — | 0 | 0 | 0 | 0 | — |
| ELSA | spot | Bybit | ELSAUSDT | — | — | 0 | complete | 2026-12-20T00:00:00Z | 2 | 0 | — | 300 | 0 | 0 | 0 | 0 | — |
| ELSA | spot | OKX | — | — | — | 0 | no_supported_USDT_pair | — | 0 | 0 | — | — | 0 | 0 | 0 | 0 | — |
| FIDA | futures | Binance | FIDAUSDT | 2026-12-13T14:47:27Z | 2026-12-16T22:48:52Z | 3 | complete | 2026-12-20T00:00:00Z | 1 | 0 | — | 300 | 0 | 0 | 0 | 0 | — |
| FIDA | futures | Bitget | FIDAUSDT_UMCBL | — | — | 0 | complete | 2026-12-20T00:00:00Z | 2 | 0 | — | 300 | 0 | 0 | 0 | 0 | — |
| FIDA | futures | Bybit | FIDAUSDT | — | — | 0 | complete | 2026-12-20T00:00:00Z | 2 | 0 | — | 300 | 0 | 0 | 0 | 0 | — |
| FIDA | futures | OKX | — | — | — | 0 | no_supported_USDT_pair | — | 0 | 0 | — | — | 0 | 0 | 0 | 0 | — |
| FIDA | spot | Binance | FIDAUSDT | 2026-12-15T17:27:14Z | 2026-12-15T17:27:14Z | 1 | complete | 2026-12-20T00:00:00Z | 1 | 0 | — | 300 | 0 | 0 | 0 | 0 | — |
| FIDA | spot | Bitget | — | — | — | 0 | no_supported_USDT_pair | — | 0 | 0 | — | — | 0 | 0 | 0 | 0 | — |
| FIDA | spot | Bybit | FIDAUSDT | — | — | 0 | complete | 2026-12-20T00:00:00Z | 2 | 0 | — | 300 | 0 | 0 | 0 | 0 | — |
| FIDA | spot | OKX | — | — | — | 0 | no_supported_USDT_pair | — | 0 | 0 | — | — | 0 | 0 | 0 | 0 | — |
| FLOAT | futures | Binance | — | — | — | 0 | no_supported_USDT_pair | — | 0 | 0 | — | — | 0 | 0 | 0 | 0 | — |
| FLOAT | futures | Bitget | — | — | — | 0 | no_supported_USDT_pair | — | 0 | 0 | — | — | 0 | 0 | 0 | 0 | — |
| FLOAT | futures | Bybit | — | — | — | 0 | no_supported_USDT_pair | — | 0 | 0 | — | — | 0 | 0 | 0 | 0 | — |
| FLOAT | futures | OKX | — | — | — | 0 | no_supported_USDT_pair | — | 0 | 0 | — | — | 0 | 0 | 0 | 0 | — |
| FLOAT | spot | Binance | — | — | — | 0 | no_supported_USDT_pair | — | 0 | 0 | — | — | 0 | 0 | 0 | 0 | — |
| FLOAT | spot | Bitget | — | — | — | 0 | no_supported_USDT_pair | — | 0 | 0 | — | — | 0 | 0 | 0 | 0 | — |
| FLOAT | spot | Bybit | — | — | — | 0 | no_supported_USDT_pair | — | 0 | 0 | — | — | 0 | 0 | 0 | 0 | — |
| FLOAT | spot | OKX | — | — | — | 0 | no_supported_USDT_pair | — | 0 | 0 | — | — | 0 | 0 | 0 | 0 | — |
| FRAX | futures | Binance | FRAXUSDT | 2026-12-07T23:52:15Z | 2026-12-19T23:25:33Z | 3348 | complete | 2026-12-20T00:00:00Z | 0 | 0 | — | 300 | 0 | 8 | 0 | 0 | — |
| FRAX | futures | Bitget | FRAXUSDT_UMCBL | 2026-12-16T00:41:38Z | 2026-12-17T06:28:06Z | 4 | complete | 2026-12-20T00:00:00Z | 1 | 0 | — | 300 | 0 | 0 | 0 | 0 | — |
| FRAX | futures | Bybit | — | — | — | 0 | no_supported_USDT_pair | — | 0 | 0 | — | — | 0 | 0 | 0 | 0 | — |
| FRAX | futures | OKX | — | — | — | 0 | no_supported_USDT_pair | — | 0 | 0 | — | — | 0 | 0 | 0 | 0 | — |
| FRAX | spot | Binance | FRAXUSDT | 2026-12-15T13:33:45Z | 2026-12-19T12:08:47Z | 51 | complete | 2026-12-20T00:00:00Z | 0 | 0 | — | 300 | 0 | 0 | 0 | 0 | — |
| FRAX | spot | Bitget | — | — | — | 0 | no_supported_USDT_pair | — | 0 | 0 | — | — | 0 | 0 | 0 | 0 | — |
| FRAX | spot | Bybit | FRAXUSDT | — | — | 0 | complete | 2026-12-20T00:00:00Z | 2 | 0 | — | 300 | 0 | 0 | 0 | 0 | — |
| FRAX | spot | OKX | — | — | — | 0 | no_supported_USDT_pair | — | 0 | 0 | — | — | 0 | 0 | 0 | 0 | — |
| GPS | futures | Binance | GPSUSDT | 2026-12-19T10:43:32Z | 2026-12-19T10:46:06Z | 5 | complete | 2026-12-20T00:00:00Z | 1 | 0 | — | 300 | 0 | 0 | 0 | 0 | — |
| GPS | futures | Bitget | GPSUSDT_UMCBL | — | — | 0 | complete | 2026-12-20T00:00:00Z | 2 | 0 | — | 300 | 0 | 0 | 0 | 0 | — |
| GPS | futures | Bybit | GPSUSDT | — | — | 0 | complete | 2026-12-20T00:00:00Z | 2 | 0 | — | 300 | 0 | 0 | 0 | 0 | — |
| GPS | futures | OKX | GPS-USDT-SWAP | — | — | 0 | complete | 2026-12-20T00:00:00Z | 2 | 0 | — | 300 | 0 | 0 | 0 | 0 | — |
| GPS | spot | Binance | GPSUSDT | 2026-12-13T14:25:02Z | 2026-12-16T01:58:44Z | 3 | complete | 2026-12-20T00:00:00Z | 0 | 0 | — | 300 | 0 | 0 | 0 | 0 | — |
| GPS | spot | Bitget | GPSUSDT | 2026-12-13T12:22:25Z | 2026-12-15T04:08:13Z | 3 | complete | 2026-12-20T00:00:00Z | 1 | 0 | — | 300 | 0 | 0 | 0 | 0 | — |
| GPS | spot | Bybit | GPSUSDT | — | — | 0 | complete | 2026-12-20T00:00:00Z | 2 | 0 | — | 300 | 0 | 0 | 0 | 0 | — |
| GPS | spot | OKX | — | — | — | 0 | no_supported_USDT_pair | — | 0 | 0 | — | — | 0 | 0 | 0 | 0 | — |
| GUA | futures | Binance | — | — | — | 0 | no_supported_USDT_pair | — | 0 | 0 | — | — | 0 | 0 | 0 | 0 | — |
| GUA | futures | Bitget | — | — | — | 0 | no_supported_USDT_pair | — | 0 | 0 | — | — | 0 | 0 | 0 | 0 | — |
| GUA | futures | Bybit | — | — | — | 0 | no_supported_USDT_pair | — | 0 | 0 | — | — | 0 | 0 | 0 | 0 | — |
| GUA | futures | OKX | — | — | — | 0 | no_supported_USDT_pair | — | 0 | 0 | — | — | 0 | 0 | 0 | 0 | — |
| GUA | spot | Binance | — | — | — | 0 | no_supported_USDT_pair | — | 0 | 0 | — | — | 0 | 0 | 0 | 0 | — |
| GUA | spot | Bitget | — | — | — | 0 | no_supported_USDT_pair | — | 0 | 0 | — | — | 0 | 0 | 0 | 0 | — |
| GUA | spot | Bybit | — | — | — | 0 | no_supported_USDT_pair | — | 0 | 0 | — | — | 0 | 0 | 0 | 0 | — |
| GUA | spot | OKX | — | — | — | 0 | no_supported_USDT_pair | — | 0 | 0 | — | — | 0 | 0 | 0 | 0 | — |
| ILV | futures | Binance | ILVUSDT | 2026-12-13T05:09:13Z | 2026-12-14T19:58:20Z | 14 | complete | 2026-12-20T00:00:00Z | 1 | 0 | — | 300 | 0 | 0 | 0 | 0 | — |
| ILV | futures | Bitget | ILVUSDT_UMCBL | — | — | 0 | complete | 2026-12-20T00:00:00Z | 2 | 0 | — | 300 | 0 | 0 | 0 | 0 | — |
| ILV | futures | Bybit | ILVUSDT | — | — | 0 | complete | 2026-12-20T00:00:00Z | 2 | 0 | — | 300 | 0 | 0 | 0 | 0 | — |
| ILV | futures | OKX | — | — | — | 0 | no_supported_USDT_pair | — | 0 | 0 | — | — | 0 | 0 | 0 | 0 | — |
| ILV | spot | Binance | ILVUSDT | 2026-12-13T17:52:09Z | 2026-12-13T18:46:11Z | 4 | complete | 2026-12-20T00:00:00Z | 0 | 0 | — | 300 | 0 | 0 | 0 | 0 | — |
| ILV | spot | Bitget | — | — | — | 0 | no_supported_USDT_pair | — | 0 | 0 | — | — | 0 | 0 | 0 | 0 | — |
| ILV | spot | Bybit | — | — | — | 0 | no_supported_USDT_pair | — | 0 | 0 | — | — | 0 | 0 | 0 | 0 | — |
| ILV | spot | OKX | ILV-USDT | — | — | 0 | complete | 2026-12-20T00:00:00Z | 2 | 0 | — | 300 | 0 | 0 | 0 | 0 | — |
| MIRANETWORK | futures | Binance | — | — | — | 0 | no_supported_USDT_pair | — | 0 | 0 | — | — | 0 | 0 | 0 | 0 | — |
| MIRANETWORK | futures | Bitget | — | — | — | 0 | no_supported_USDT_pair | — | 0 | 0 | — | — | 0 | 0 | 0 | 0 | — |
| MIRANETWORK | futures | Bybit | — | — | — | 0 | no_supported_USDT_pair | — | 0 | 0 | — | — | 0 | 0 | 0 | 0 | — |
| MIRANETWORK | futures | OKX | — | — | — | 0 | no_supported_USDT_pair | — | 0 | 0 | — | — | 0 | 0 | 0 | 0 | — |
| MIRANETWORK | spot | Binance | — | — | — | 0 | no_supported_USDT_pair | — | 0 | 0 | — | — | 0 | 0 | 0 | 0 | — |
| MIRANETWORK | spot | Bitget | — | — | — | 0 | no_supported_USDT_pair | — | 0 | 0 | — | — | 0 | 0 | 0 | 0 | — |
| MIRANETWORK | spot | Bybit | — | — | — | 0 | no_supported_USDT_pair | — | 0 | 0 | — | — | 0 | 0 | 0 | 0 | — |
| MIRANETWORK | spot | OKX | — | — | — | 0 | no_supported_USDT_pair | — | 0 | 0 | — | — | 0 | 0 | 0 | 0 | — |
| MMT | futures | Binance | MMTUSDT | 2026-12-05T00:00:15Z | 2026-12-19T23:59:46Z | 42866 | complete | 2026-12-20T00:00:00Z | 0 | 0 | — | 300 | 0 | 63 | 0 | 0 | — |
| MMT | futures | Bitget | MMTUSDT_UMCBL | 2026-12-19T13:28:28Z | 2026-12-19T23:40:23Z | 8 | complete | 2026-12-20T00:00:00Z | 1 | 0 | — | 300 | 0 | 0 | 0 | 0 | — |
| MMT | futures | Bybit | MMTUSDT | 2026-12-15T14:21:49Z | 2026-12-19T23:59:47Z | 322 | complete | 2026-12-20T00:00:00Z | 0 | 0 | — | 300 | 0 | 0 | 0 | 0 | — |
| MMT | futures | OKX | MMT-USDT-SWAP | 2026-12-18T18:31:35Z | 2026-12-19T23:29:39Z | 65 | complete | 2026-12-20T00:00:00Z | 0 | 0 | — | 300 | 0 | 0 | 0 | 0 | — |
| MMT | spot | Binance | MMTUSDT | 2026-12-13T05:37:26Z | 2026-12-19T21:17:14Z | 45 | complete | 2026-12-20T00:00:00Z | 0 | 0 | — | 300 | 0 | 0 | 0 | 0 | — |
| MMT | spot | Bitget | MMTUSDT | 2026-12-18T14:44:05Z | 2026-12-19T13:27:19Z | 8 | complete | 2026-12-20T00:00:00Z | 1 | 0 | — | 300 | 0 | 0 | 0 | 0 | — |
| MMT | spot | Bybit | MMTUSDT | 2026-12-14T15:30:12Z | 2026-12-18T18:17:11Z | 7 | complete | 2026-12-20T00:00:00Z | 1 | 0 | — | 300 | 0 | 0 | 0 | 0 | — |
| MMT | spot | OKX | MMT-USDT | 2026-12-13T10:16:24Z | 2026-12-17T17:20:42Z | 223 | complete | 2026-12-20T00:00:00Z | 1 | 0 | — | 300 | 0 | 0 | 0 | 0 | — |
| NAIWA | futures | Binance | — | — | — | 0 | no_supported_USDT_pair | — | 0 | 0 | — | — | 0 | 0 | 0 | 0 | — |
| NAIWA | futures | Bitget | — | — | — | 0 | no_supported_USDT_pair | — | 0 | 0 | — | — | 0 | 0 | 0 | 0 | — |
| NAIWA | futures | Bybit | — | — | — | 0 | no_supported_USDT_pair | — | 0 | 0 | — | — | 0 | 0 | 0 | 0 | — |
| NAIWA | futures | OKX | — | — | — | 0 | no_supported_USDT_pair | — | 0 | 0 | — | — | 0 | 0 | 0 | 0 | — |
| NAIWA | spot | Binance | — | — | — | 0 | no_supported_USDT_pair | — | 0 | 0 | — | — | 0 | 0 | 0 | 0 | — |
| NAIWA | spot | Bitget | — | — | — | 0 | no_supported_USDT_pair | — | 0 | 0 | — | — | 0 | 0 | 0 | 0 | — |
| NAIWA | spot | Bybit | — | — | — | 0 | no_supported_USDT_pair | — | 0 | 0 | — | — | 0 | 0 | 0 | 0 | — |
| NAIWA | spot | OKX | — | — | — | 0 | no_supported_USDT_pair | — | 0 | 0 | — | — | 0 | 0 | 0 | 0 | — |
| NOT | futures | Binance | NOTUSDT | 2026-12-05T15:35:33Z | 2026-12-19T22:56:11Z | 1826 | complete | 2026-12-20T00:00:00Z | 0 | 0 | — | 300 | 0 | 5 | 0 | 0 | — |
| NOT | futures | Bitget | NOTUSDT_UMCBL | — | — | 0 | complete | 2026-12-20T00:00:00Z | 2 | 0 | — | 300 | 0 | 0 | 0 | 0 | — |
| NOT | futures | Bybit | NOTUSDT | 2026-12-13T17:33:29Z | 2026-12-19T10:40:23Z | 74 | complete | 2026-12-20T00:00:00Z | 0 | 0 | — | 300 | 0 | 0 | 0 | 0 | — |
| NOT | futures | OKX | NOT-USDT-SWAP | 2026-12-17T02:31:48Z | 2026-12-18T03:11:08Z | 25 | complete | 2026-12-20T00:00:00Z | 0 | 1 | API 429 ×1 | 300 | 0 | 0 | 0 | 0 | — |
| NOT | spot | Binance | NOTUSDT | 2026-12-17T02:30:18Z | 2026-12-18T03:00:43Z | 77 | complete | 2026-12-20T00:00:00Z | 0 | 0 | — | 300 | 0 | 0 | 0 | 0 | — |
| NOT | spot | Bitget | NOTUSDT | 2026-12-17T02:40:12Z | 2026-12-17T03:43:27Z | 4 | complete | 2026-12-20T00:00:00Z | 1 | 1 | API 429 ×1 | 300 | 0 | 0 | 0 | 0 | — |
| NOT | spot | Bybit | NOTUSDT | 2026-12-17T02:30:17Z | 2026-12-17T05:30:28Z | 9 | complete | 2026-12-20T00:00:00Z | 1 | 1 | API 429 ×1 | 300 | 0 | 0 | 0 | 0 | — |
| NOT | spot | OKX | NOT-USDT | 2026-12-17T02:30:42Z | 2026-12-17T06:05:36Z | 7 | complete | 2026-12-20T00:00:00Z | 0 | 0 | — | 300 | 0 | 0 | 0 | 0 | — |
| OPENEDEN | futures | Binance | — | — | — | 0 | no_supported_USDT_pair | — | 0 | 0 | — | — | 0 | 0 | 0 | 0 | — |
| OPENEDEN | futures | Bitget | — | — | — | 0 | no_supported_USDT_pair | — | 0 | 0 | — | — | 0 | 0 | 0 | 0 | — |
| OPENEDEN | futures | Bybit | — | — | — | 0 | no_supported_USDT_pair | — | 0 | 0 | — | — | 0 | 0 | 0 | 0 | — |
| OPENEDEN | futures | OKX | — | — | — | 0 | no_supported_USDT_pair | — | 0 | 0 | — | — | 0 | 0 | 0 | 0 | — |
| OPENEDEN | spot | Binance | — | — | — | 0 | no_supported_USDT_pair | — | 0 | 0 | — | — | 0 | 0 | 0 | 0 | — |
| OPENEDEN | spot | Bitget | — | — | — | 0 | no_supported_USDT_pair | — | 0 | 0 | — | — | 0 | 0 | 0 | 0 | — |
| OPENEDEN | spot | Bybit | — | — | — | 0 | no_supported_USDT_pair | — | 0 | 0 | — | — | 0 | 0 | 0 | 0 | — |
| OPENEDEN | spot | OKX | — | — | — | 0 | no_supported_USDT_pair | — | 0 | 0 | — | — | 0 | 0 | 0 | 0 | — |
| ORDI | futures | Binance | ORDIUSDT | 2026-12-05T12:05:12Z | 2026-12-19T23:21:58Z | 6030 | complete | 2026-12-20T00:00:00Z | 0 | 0 | — | 300 | 0 | 7 | 0 | 0 | — |
| ORDI | futures | Bitget | ORDIUSDT_UMCBL | 2026-12-14T09:24:57Z | 2026-12-19T17:28:44Z | 16 | complete | 2026-12-20T00:00:00Z | 0 | 0 | — | 300 | 0 | 0 | 0 | 0 | — |
| ORDI | futures | Bybit | ORDIUSDT | 2026-12-18T20:17:54Z | 2026-12-18T20:17:54Z | 1 | complete | 2026-12-20T00:00:00Z | 1 | 0 | — | 300 | 0 | 0 | 0 | 0 | — |
| ORDI | futures | OKX | ORDI-USDT-SWAP | 2026-12-13T11:11:41Z | 2026-12-19T20:37:31Z | 19 | complete | 2026-12-20T00:00:00Z | 0 | 0 | — | 300 | 0 | 0 | 0 | 0 | — |
| ORDI | spot | Binance | ORDIUSDT | 2026-12-13T00:07:42Z | 2026-12-18T16:07:59Z | 12 | complete | 2026-12-20T00:00:00Z | 0 | 0 | — | 300 | 0 | 0 | 0 | 0 | — |
| ORDI | spot | Bitget | ORDIUSDT | — | — | 0 | complete | 2026-12-20T00:00:00Z | 2 | 0 | — | 300 | 0 | 0 | 0 | 0 | — |
| ORDI | spot | Bybit | ORDIUSDT | — | — | 0 | complete | 2026-12-20T00:00:00Z | 2 | 0 | — | 300 | 0 | 0 | 0 | 0 | — |
| ORDI | spot | OKX | ORDI-USDT | 2026-12-14T06:15:21Z | 2026-12-19T02:12:37Z | 11 | complete | 2026-12-20T00:00:00Z | 0 | 0 | — | 300 | 0 | 0 | 0 | 0 | — |
| PHAROS | futures | Binance | PHAROSUSDT | 2026-12-17T13:01:35Z | 2026-12-19T03:45:10Z | 7 | complete | 2026-12-20T00:00:00Z | 1 | 0 | — | 300 | 0 | 0 | 0 | 0 | — |
| PHAROS | futures | Bitget | — | — | — | 0 | no_supported_USDT_pair | — | 0 | 0 | — | — | 0 | 0 | 0 | 0 | — |
| PHAROS | futures | Bybit | PHAROSUSDT | — | — | 0 | complete | 2026-12-20T00:00:00Z | 2 | 0 | — | 300 | 0 | 0 | 0 | 0 | — |
| PHAROS | futures | OKX | — | — | — | 0 | no_supported_USDT_pair | — | 0 | 0 | — | — | 0 | 0 | 0 | 0 | — |
| PHAROS | spot | Binance | — | — | — | 0 | no_supported_USDT_pair | — | 0 | 0 | — | — | 0 | 0 | 0 | 0 | — |
| PHAROS | spot | Bitget | — | — | — | 0 | no_supported_USDT_pair | — | 0 | 0 | — | — | 0 | 0 | 0 | 0 | — |
| PHAROS | spot | Bybit | — | — | — | 0 | no_supported_USDT_pair | — | 0 | 0 | — | — | 0 | 0 | 0 | 0 | — |
| PHAROS | spot | OKX | — | — | — | 0 | no_supported_USDT_pair | — | 0 | 0 | — | — | 0 | 0 | 0 | 0 | — |
| POWER | futures | Binance | POWERUSDT | 2026-12-13T01:56:39Z | 2026-12-19T20:15:01Z | 423 | complete | 2026-12-20T00:00:00Z | 0 | 0 | — | 300 | 0 | 0 | 0 | 0 | — |
| POWER | futures | Bitget | POWERUSDT_UMCBL | 2026-12-13T04:40:28Z | 2026-12-13T04:40:28Z | 1 | complete | 2026-12-20T00:00:00Z | 1 | 0 | — | 300 | 0 | 0 | 0 | 0 | — |
| POWER | futures | Bybit | POWERUSDT | 2026-12-13T02:18:59Z | 2026-12-19T20:13:47Z | 802 | complete | 2026-12-20T00:00:00Z | 0 | 0 | — | 300 | 0 | 0 | 0 | 0 | — |
| POWER | futures | OKX | — | — | — | 0 | no_supported_USDT_pair | — | 0 | 0 | — | — | 0 | 0 | 0 | 0 | — |
| POWER | spot | Binance | — | — | — | 0 | no_supported_USDT_pair | — | 0 | 0 | — | — | 0 | 0 | 0 | 0 | — |
| POWER | spot | Bitget | POWERUSDT | 2026-12-13T04:13:45Z | 2026-12-19T20:03:53Z | 13 | complete | 2026-12-20T00:00:00Z | 1 | 0 | — | 300 | 0 | 0 | 0 | 0 | — |
| POWER | spot | Bybit | — | — | — | 0 | no_supported_USDT_pair | — | 0 | 0 | — | — | 0 | 0 | 0 | 0 | — |
| POWER | spot | OKX | — | — | — | 0 | no_supported_USDT_pair | — | 0 | 0 | — | — | 0 | 0 | 0 | 0 | — |
| QTUM | futures | Binance | QTUMUSDT | 2026-12-13T00:01:56Z | 2026-12-19T23:06:14Z | 820 | complete | 2026-12-20T00:00:00Z | 1 | 0 | — | 300 | 0 | 0 | 0 | 0 | — |
| QTUM | futures | Bitget | QTUMUSDT_UMCBL | — | — | 0 | complete | 2026-12-20T00:00:00Z | 2 | 0 | — | 300 | 0 | 0 | 0 | 0 | — |
| QTUM | futures | Bybit | QTUMUSDT | — | — | 0 | complete | 2026-12-20T00:00:00Z | 2 | 0 | — | 300 | 0 | 0 | 0 | 0 | — |
| QTUM | futures | OKX | QTUM-USDT-SWAP | — | — | 0 | complete | 2026-12-20T00:00:00Z | 2 | 0 | — | 300 | 0 | 0 | 0 | 0 | — |
| QTUM | spot | Binance | QTUMUSDT | — | — | 0 | complete | 2026-12-20T00:00:00Z | 2 | 0 | — | 300 | 0 | 0 | 0 | 0 | — |
| QTUM | spot | Bitget | QTUMUSDT | — | — | 0 | complete | 2026-12-20T00:00:00Z | 2 | 0 | — | 300 | 0 | 0 | 0 | 0 | — |
| QTUM | spot | Bybit | QTUMUSDT | 2026-12-17T06:05:29Z | 2026-12-17T06:05:29Z | 1 | complete | 2026-12-20T00:00:00Z | 1 | 0 | — | 300 | 0 | 0 | 0 | 0 | — |
| QTUM | spot | OKX | QTUM-USDT | — | — | 0 | complete | 2026-12-20T00:00:00Z | 2 | 0 | — | 300 | 0 | 0 | 0 | 0 | — |
| RESOLV | futures | Binance | RESOLVUSDT | 2026-12-19T14:55:42Z | 2026-12-19T23:58:23Z | 29 | complete | 2026-12-20T00:00:00Z | 0 | 0 | — | 300 | 0 | 0 | 0 | 0 | — |
| RESOLV | futures | Bitget | RESOLVUSDT_UMCBL | — | — | 0 | complete | 2026-12-20T00:00:00Z | 2 | 0 | — | 300 | 0 | 0 | 0 | 0 | — |
| RESOLV | futures | Bybit | — | — | — | 0 | no_supported_USDT_pair | — | 0 | 0 | — | — | 0 | 0 | 0 | 0 | — |
| RESOLV | futures | OKX | RESOLV-USDT-SWAP | — | — | 0 | complete | 2026-12-20T00:00:00Z | 2 | 0 | — | 300 | 0 | 0 | 0 | 0 | — |
| RESOLV | spot | Binance | RESOLVUSDT | 2026-12-13T06:04:27Z | 2026-12-13T06:04:27Z | 1 | complete | 2026-12-20T00:00:00Z | 1 | 0 | — | 300 | 0 | 0 | 0 | 0 | — |
| RESOLV | spot | Bitget | RESOLVUSDT | — | — | 0 | complete | 2026-12-20T00:00:00Z | 2 | 0 | — | 300 | 0 | 0 | 0 | 0 | — |
| RESOLV | spot | Bybit | RESOLVUSDT | — | — | 0 | complete | 2026-12-20T00:00:00Z | 2 | 0 | — | 300 | 0 | 0 | 0 | 0 | — |
| RESOLV | spot | OKX | RESOLV-USDT | — | — | 0 | complete | 2026-12-20T00:00:00Z | 2 | 0 | — | 300 | 0 | 0 | 0 | 0 | — |
| RIF | futures | Binance | RIFUSDT | 2026-12-13T15:36:33Z | 2026-12-18T13:51:55Z | 6 | complete | 2026-12-20T00:00:00Z | 1 | 0 | — | 300 | 0 | 0 | 0 | 0 | — |
| RIF | futures | Bitget | — | — | — | 0 | no_supported_USDT_pair | — | 0 | 0 | — | — | 0 | 0 | 0 | 0 | — |
| RIF | futures | Bybit | — | — | — | 0 | no_supported_USDT_pair | — | 0 | 0 | — | — | 0 | 0 | 0 | 0 | — |
| RIF | futures | OKX | — | — | — | 0 | no_supported_USDT_pair | — | 0 | 0 | — | — | 0 | 0 | 0 | 0 | — |
| RIF | spot | Binance | RIFUSDT | — | — | 0 | complete | 2026-12-20T00:00:00Z | 2 | 0 | — | 300 | 0 | 0 | 0 | 0 | — |
| RIF | spot | Bitget | RIFUSDT | 2026-12-14T03:27:03Z | 2026-12-17T14:58:18Z | 12 | complete | 2026-12-20T00:00:00Z | 1 | 0 | — | 300 | 0 | 0 | 0 | 0 | — |
| RIF | spot | Bybit | — | — | — | 0 | no_supported_USDT_pair | — | 0 | 0 | — | — | 0 | 0 | 0 | 0 | — |
| RIF | spot | OKX | — | — | — | 0 | no_supported_USDT_pair | — | 0 | 0 | — | — | 0 | 0 | 0 | 0 | — |
| SENT | futures | Binance | SENTUSDT | 2026-12-13T01:11:40Z | 2026-12-19T23:33:37Z | 650 | complete | 2026-12-20T00:00:00Z | 0 | 0 | — | 300 | 0 | 0 | 0 | 0 | — |
| SENT | futures | Bitget | SENTUSDT_UMCBL | — | — | 0 | complete | 2026-12-20T00:00:00Z | 2 | 0 | — | 300 | 0 | 0 | 0 | 0 | — |
| SENT | futures | Bybit | SENTUSDT | 2026-12-05T00:00:16Z | 2026-12-19T21:48:14Z | 60892 | complete | 2026-12-20T00:00:00Z | 0 | 0 | — | 300 | 0 | 93 | 0 | 0 | — |
| SENT | futures | OKX | SENT-USDT-SWAP | 2026-12-14T09:09:59Z | 2026-12-16T11:10:56Z | 42 | complete | 2026-12-20T00:00:00Z | 1 | 0 | — | 300 | 0 | 0 | 0 | 0 | — |
| SENT | spot | Binance | SENTUSDT | 2026-12-13T00:00:05Z | 2026-12-18T16:37:53Z | 611 | complete | 2026-12-20T00:00:00Z | 1 | 0 | — | 300 | 0 | 0 | 0 | 0 | — |
| SENT | spot | Bitget | SENTUSDT | 2026-12-13T01:59:45Z | 2026-12-19T19:20:51Z | 105 | complete | 2026-12-20T00:00:00Z | 1 | 0 | — | 300 | 0 | 0 | 0 | 0 | — |
| SENT | spot | Bybit | SENTUSDT | — | — | 0 | complete | 2026-12-20T00:00:00Z | 2 | 0 | — | 300 | 0 | 0 | 0 | 0 | — |
| SENT | spot | OKX | SENT-USDT | — | — | 0 | incomplete | — | 0 | 0 | — | — | 0 | 0 | 0 | 0 | — |
| SKYAI | futures | Binance | SKYAIUSDT | 2026-12-13T01:24:36Z | 2026-12-19T23:35:31Z | 275 | complete | 2026-12-20T00:00:00Z | 0 | 0 | — | 300 | 0 | 0 | 0 | 0 | — |
| SKYAI | futures | Bitget | SKYAIUSDT_UMCBL | — | — | 0 | complete | 2026-12-20T00:00:00Z | 2 | 0 | — | 300 | 0 | 0 | 0 | 0 | — |
| SKYAI | futures | Bybit | — | — | — | 0 | no_supported_USDT_pair | — | 0 | 0 | — | — | 0 | 0 | 0 | 0 | — |
| SKYAI | futures | OKX | — | — | — | 0 | no_supported_USDT_pair | — | 0 | 0 | — | — | 0 | 0 | 0 | 0 | — |
| SKYAI | spot | Binance | — | — | — | 0 | no_supported_USDT_pair | — | 0 | 0 | — | — | 0 | 0 | 0 | 0 | — |
| SKYAI | spot | Bitget | SKYAIUSDT | 2026-12-14T21:56:08Z | 2026-12-19T18:05:14Z | 5 | complete | 2026-12-20T00:00:00Z | 1 | 0 | — | 300 | 0 | 0 | 0 | 0 | — |
| SKYAI | spot | Bybit | — | — | — | 0 | no_supported_USDT_pair | — | 0 | 0 | — | — | 0 | 0 | 0 | 0 | — |
| SKYAI | spot | OKX | — | — | — | 0 | no_supported_USDT_pair | — | 0 | 0 | — | — | 0 | 0 | 0 | 0 | — |
| SLX | futures | Binance | SLXUSDT | — | — | 0 | complete | 2026-12-20T00:00:00Z | 2 | 0 | — | 300 | 0 | 0 | 0 | 0 | — |
| SLX | futures | Bitget | SLXUSDT_UMCBL | — | — | 0 | complete | 2026-12-20T00:00:00Z | 2 | 0 | — | 300 | 0 | 0 | 0 | 0 | — |
| SLX | futures | Bybit | SLXUSDT | — | — | 0 | complete | 2026-12-20T00:00:00Z | 2 | 0 | — | 300 | 0 | 0 | 0 | 0 | — |
| SLX | futures | OKX | SLX-USDT-SWAP | 2026-12-13T06:26:17Z | 2026-12-13T06:26:17Z | 1 | complete | 2026-12-20T00:00:00Z | 1 | 0 | — | 300 | 0 | 0 | 0 | 0 | — |
| SLX | spot | Binance | — | — | — | 0 | no_supported_USDT_pair | — | 0 | 0 | — | — | 0 | 0 | 0 | 0 | — |
| SLX | spot | Bitget | SLXUSDT | 2026-12-14T08:08:58Z | 2026-12-15T10:40:53Z | 2 | complete | 2026-12-20T00:00:00Z | 1 | 0 | — | 300 | 0 | 0 | 0 | 0 | — |
| SLX | spot | Bybit | SLXUSDT | — | — | 0 | complete | 2026-12-20T00:00:00Z | 2 | 0 | — | 300 | 0 | 0 | 0 | 0 | — |
| SLX | spot | OKX | SLX-USDT | 2026-12-14T22:57:01Z | 2026-12-18T22:43:24Z | 19 | complete | 2026-12-20T00:00:00Z | 1 | 0 | — | 300 | 0 | 0 | 0 | 0 | — |
| SNX | futures | Binance | SNXUSDT | 2026-12-05T00:03:09Z | 2026-12-19T23:34:48Z | 17279 | complete | 2026-12-20T00:00:00Z | 1 | 0 | — | 300 | 0 | 22 | 0 | 0 | — |
| SNX | futures | Bitget | SNXUSDT_UMCBL | — | — | 0 | complete | 2026-12-20T00:00:00Z | 2 | 0 | — | 300 | 0 | 0 | 0 | 0 | — |
| SNX | futures | Bybit | SNXUSDT | — | — | 0 | complete | 2026-12-20T00:00:00Z | 2 | 0 | — | 300 | 0 | 0 | 0 | 0 | — |
| SNX | futures | OKX | SNX-USDT-SWAP | 2026-12-17T03:44:15Z | 2026-12-17T10:55:05Z | 11 | complete | 2026-12-20T00:00:00Z | 1 | 0 | — | 300 | 0 | 0 | 0 | 0 | — |
| SNX | spot | Binance | SNXUSDT | — | — | 0 | complete | 2026-12-20T00:00:00Z | 2 | 0 | — | 300 | 0 | 0 | 0 | 0 | — |
| SNX | spot | Bitget | SNXUSDT | — | — | 0 | complete | 2026-12-20T00:00:00Z | 2 | 0 | — | 300 | 0 | 0 | 0 | 0 | — |
| SNX | spot | Bybit | SNXUSDT | — | — | 0 | complete | 2026-12-20T00:00:00Z | 2 | 0 | — | 300 | 0 | 0 | 0 | 0 | — |
| SNX | spot | OKX | SNX-USDT | — | — | 0 | complete | 2026-12-20T00:00:00Z | 2 | 0 | — | 300 | 0 | 0 | 0 | 0 | — |
| SOMI | futures | Binance | SOMIUSDT | 2026-12-14T05:32:14Z | 2026-12-18T06:01:11Z | 9 | complete | 2026-12-20T00:00:00Z | 0 | 0 | — | 300 | 0 | 0 | 0 | 0 | — |
| SOMI | futures | Bitget | SOMIUSDT_UMCBL | — | — | 0 | complete | 2026-12-20T00:00:00Z | 2 | 0 | — | 300 | 0 | 0 | 0 | 0 | — |
| SOMI | futures | Bybit | SOMIUSDT | — | — | 0 | complete | 2026-12-20T00:00:00Z | 2 | 0 | — | 300 | 0 | 0 | 0 | 0 | — |
| SOMI | futures | OKX | — | — | — | 0 | no_supported_USDT_pair | — | 0 | 0 | — | — | 0 | 0 | 0 | 0 | — |
| SOMI | spot | Binance | SOMIUSDT | 2026-12-13T00:18:44Z | 2026-12-19T23:28:53Z | 207 | complete | 2026-12-20T00:00:00Z | 0 | 0 | — | 300 | 0 | 0 | 0 | 0 | — |
| SOMI | spot | Bitget | SOMIUSDT | 2026-12-13T00:59:44Z | 2026-12-19T14:33:48Z | 65 | complete | 2026-12-20T00:00:00Z | 1 | 0 | — | 300 | 0 | 0 | 0 | 0 | — |
| SOMI | spot | Bybit | SOMIUSDT | 2026-12-15T07:39:01Z | 2026-12-15T07:39:01Z | 1 | complete | 2026-12-20T00:00:00Z | 1 | 0 | — | 300 | 0 | 0 | 0 | 0 | — |
| SOMI | spot | OKX | — | — | — | 0 | no_supported_USDT_pair | — | 0 | 0 | — | — | 0 | 0 | 0 | 0 | — |
| STAR | futures | Binance | STARUSDT | 2026-12-18T07:16:59Z | 2026-12-19T22:07:45Z | 33 | complete | 2026-12-20T00:00:00Z | 0 | 0 | — | 300 | 0 | 0 | 0 | 0 | — |
| STAR | futures | Bitget | — | — | — | 0 | no_supported_USDT_pair | — | 0 | 0 | — | — | 0 | 0 | 0 | 0 | — |
| STAR | futures | Bybit | — | — | — | 0 | no_supported_USDT_pair | — | 0 | 0 | — | — | 0 | 0 | 0 | 0 | — |
| STAR | futures | OKX | — | — | — | 0 | no_supported_USDT_pair | — | 0 | 0 | — | — | 0 | 0 | 0 | 0 | — |
| STAR | spot | Binance | — | — | — | 0 | no_supported_USDT_pair | — | 0 | 0 | — | — | 0 | 0 | 0 | 0 | — |
| STAR | spot | Bitget | — | — | — | 0 | no_supported_USDT_pair | — | 0 | 0 | — | — | 0 | 0 | 0 | 0 | — |
| STAR | spot | Bybit | — | — | — | 0 | no_supported_USDT_pair | — | 0 | 0 | — | — | 0 | 0 | 0 | 0 | — |
| STAR | spot | OKX | — | — | — | 0 | no_supported_USDT_pair | — | 0 | 0 | — | — | 0 | 0 | 0 | 0 | — |
| STONK | futures | Binance | — | — | — | 0 | no_supported_USDT_pair | — | 0 | 0 | — | — | 0 | 0 | 0 | 0 | — |
| STONK | futures | Bitget | STONKUSDT_UMCBL | — | — | 0 | complete | 2026-12-20T00:00:00Z | 2 | 0 | — | 300 | 0 | 0 | 0 | 0 | — |
| STONK | futures | Bybit | STONKUSDT | — | — | 0 | complete | 2026-12-20T00:00:00Z | 2 | 0 | — | 300 | 0 | 0 | 0 | 0 | — |
| STONK | futures | OKX | — | — | — | 0 | no_supported_USDT_pair | — | 0 | 0 | — | — | 0 | 0 | 0 | 0 | — |
| STONK | spot | Binance | — | — | — | 0 | no_supported_USDT_pair | — | 0 | 0 | — | — | 0 | 0 | 0 | 0 | — |
| STONK | spot | Bitget | — | — | — | 0 | no_supported_USDT_pair | — | 0 | 0 | — | — | 0 | 0 | 0 | 0 | — |
| STONK | spot | Bybit | — | — | — | 0 | no_supported_USDT_pair | — | 0 | 0 | — | — | 0 | 0 | 0 | 0 | — |
| STONK | spot | OKX | — | — | — | 0 | no_supported_USDT_pair | — | 0 | 0 | — | — | 0 | 0 | 0 | 0 | — |
| TAIKO | futures | Binance | TAIKOUSDT | 2026-12-13T12:44:37Z | 2026-12-17T16:40:43Z | 27 | complete | 2026-12-20T00:00:00Z | 0 | 0 | — | 300 | 0 | 0 | 0 | 0 | — |
| TAIKO | futures | Bitget | TAIKOUSDT_UMCBL | — | — | 0 | complete | 2026-12-20T00:00:00Z | 2 | 0 | — | 300 | 0 | 0 | 0 | 0 | — |
| TAIKO | futures | Bybit | TAIKOUSDT | 2026-12-14T01:41:22Z | 2026-12-17T08:03:47Z | 8 | complete | 2026-12-20T00:00:00Z | 1 | 0 | — | 300 | 0 | 0 | 0 | 0 | — |
| TAIKO | futures | OKX | — | — | — | 0 | no_supported_USDT_pair | — | 0 | 0 | — | — | 0 | 0 | 0 | 0 | — |
| TAIKO | spot | Binance | — | — | — | 0 | no_supported_USDT_pair | — | 0 | 0 | — | — | 0 | 0 | 0 | 0 | — |
| TAIKO | spot | Bitget | TAIKOUSDT | — | — | 0 | complete | 2026-12-20T00:00:00Z | 2 | 0 | — | 300 | 0 | 0 | 0 | 0 | — |
| TAIKO | spot | Bybit | TAIKOUSDT | 2026-12-14T00:49:30Z | 2026-12-14T07:18:09Z | 2 | complete | 2026-12-20T00:00:00Z | 1 | 0 | — | 300 | 0 | 0 | 0 | 0 | — |
| TAIKO | spot | OKX | — | — | — | 0 | no_supported_USDT_pair | — | 0 | 0 | — | — | 0 | 0 | 0 | 0 | — |
| TAKE | futures | Binance | TAKEUSDT | 2026-12-13T09:19:13Z | 2026-12-19T23:35:02Z | 1024 | complete | 2026-12-20T00:00:00Z | 0 | 0 | — | 300 | 0 | 0 | 0 | 0 | — |
| TAKE | futures | Bitget | — | — | — | 0 | no_supported_USDT_pair | — | 0 | 0 | — | — | 0 | 0 | 0 | 0 | — |
| TAKE | futures | Bybit | — | — | — | 0 | no_supported_USDT_pair | — | 0 | 0 | — | — | 0 | 0 | 0 | 0 | — |
| TAKE | futures | OKX | — | — | — | 0 | no_supported_USDT_pair | — | 0 | 0 | — | — | 0 | 0 | 0 | 0 | — |
| TAKE | spot | Binance | — | — | — | 0 | no_supported_USDT_pair | — | 0 | 0 | — | — | 0 | 0 | 0 | 0 | — |
| TAKE | spot | Bitget | — | — | — | 0 | no_supported_USDT_pair | — | 0 | 0 | — | — | 0 | 0 | 0 | 0 | — |
| TAKE | spot | Bybit | — | — | — | 0 | no_supported_USDT_pair | — | 0 | 0 | — | — | 0 | 0 | 0 | 0 | — |
| TAKE | spot | OKX | — | — | — | 0 | no_supported_USDT_pair | — | 0 | 0 | — | — | 0 | 0 | 0 | 0 | — |
| VRAX | futures | Binance | — | — | — | 0 | no_supported_USDT_pair | — | 0 | 0 | — | — | 0 | 0 | 0 | 0 | — |
| VRAX | futures | Bitget | — | — | — | 0 | no_supported_USDT_pair | — | 0 | 0 | — | — | 0 | 0 | 0 | 0 | — |
| VRAX | futures | Bybit | — | — | — | 0 | no_supported_USDT_pair | — | 0 | 0 | — | — | 0 | 0 | 0 | 0 | — |
| VRAX | futures | OKX | — | — | — | 0 | no_supported_USDT_pair | — | 0 | 0 | — | — | 0 | 0 | 0 | 0 | — |
| VRAX | spot | Binance | — | — | — | 0 | no_supported_USDT_pair | — | 0 | 0 | — | — | 0 | 0 | 0 | 0 | — |
| VRAX | spot | Bitget | — | — | — | 0 | no_supported_USDT_pair | — | 0 | 0 | — | — | 0 | 0 | 0 | 0 | — |
| VRAX | spot | Bybit | — | — | — | 0 | no_supported_USDT_pair | — | 0 | 0 | — | — | 0 | 0 | 0 | 0 | — |
| VRAX | spot | OKX | — | — | — | 0 | no_supported_USDT_pair | — | 0 | 0 | — | — | 0 | 0 | 0 | 0 | — |
| W | futures | Binance | WUSDT | 2026-12-13T02:14:04Z | 2026-12-19T14:10:48Z | 53 | complete | 2026-12-20T00:00:00Z | 1 | 0 | — | 300 | 0 | 0 | 0 | 0 | — |
| W | futures | Bitget | WUSDT_UMCBL | 2026-12-14T20:06:49Z | 2026-12-14T20:06:49Z | 1 | complete | 2026-12-20T00:00:00Z | 1 | 0 | — | 300 | 0 | 0 | 0 | 0 | — |
| W | futures | Bybit | WUSDT | 2026-12-13T00:00:20Z | 2026-12-14T13:56:11Z | 991 | complete | 2026-12-20T00:00:00Z | 1 | 0 | — | 300 | 0 | 0 | 0 | 0 | — |
| W | futures | OKX | W-USDT-SWAP | 2026-12-15T16:17:55Z | 2026-12-15T16:17:55Z | 1 | complete | 2026-12-20T00:00:00Z | 1 | 0 | — | 300 | 0 | 0 | 0 | 0 | — |
| W | spot | Binance | WUSDT | 2026-12-16T11:27:28Z | 2026-12-19T06:46:53Z | 7 | complete | 2026-12-20T00:00:00Z | 0 | 0 | — | 300 | 0 | 0 | 0 | 0 | — |
| W | spot | Bitget | WUSDT | 2026-12-05T12:01:23Z | 2026-12-19T23:58:05Z | 2148 | complete | 2026-12-20T00:00:00Z | 1 | 0 | — | 300 | 0 | 2 | 0 | 0 | — |
| W | spot | Bybit | WUSDT | 2026-12-15T17:59:13Z | 2026-12-19T17:25:15Z | 4 | complete | 2026-12-20T00:00:00Z | 1 | 0 | — | 300 | 0 | 0 | 0 | 0 | — |
| W | spot | OKX | W-USDT | — | — | 0 | complete | 2026-12-20T00:00:00Z | 2 | 0 | — | 300 | 0 | 0 | 0 | 0 | — |
| XNY | futures | Binance | XNYUSDT | — | — | 0 | complete | 2026-12-20T00:00:00Z | 2 | 0 | — | 300 | 0 | 0 | 0 | 0 | — |
| XNY | futures | Bitget | — | — | — | 0 | no_supported_USDT_pair | — | 0 | 0 | — | — | 0 | 0 | 0 | 0 | — |
| XNY | futures | Bybit | XNYUSDT | — | — | 0 | complete | 2026-12-20T00:00:00Z | 2 | 0 | — | 300 | 0 | 0 | 0 | 0 | — |
| XNY | futures | OKX | — | — | — | 0 | no_supported_USDT_pair | — | 0 | 0 | — | — | 0 | 0 | 0 | 0 | — |
| XNY | spot | Binance | — | — | — | 0 | no_supported_USDT_pair | — | 0 | 0 | — | — | 0 | 0 | 0 | 0 | — |
| XNY | spot | Bitget | — | — | — | 0 | no_supported_USDT_pair | — | 0 | 0 | — | — | 0 | 0 | 0 | 0 | — |
| XNY | spot | Bybit | — | — | — | 0 | no_supported_USDT_pair | — | 0 | 0 | — | — | 0 | 0 | 0 | 0 | — |
| XNY | spot | OKX | — | — | — | 0 | no_supported_USDT_pair | — | 0 | 0 | — | — | 0 | 0 | 0 | 0 | — |
| YGG | futures | Binance | YGGUSDT | 2026-12-15T07:17:02Z | 2026-12-17T00:23:31Z | 3 | complete | 2026-12-20T00:00:00Z | 1 | 0 | — | 300 | 0 | 0 | 0 | 0 | — |
| YGG | futures | Bitget | YGGUSDT_UMCBL | — | — | 0 | complete | 2026-12-20T00:00:00Z | 2 | 0 | — | 300 | 0 | 0 | 0 | 0 | — |
| YGG | futures | Bybit | YGGUSDT | — | — | 0 | complete | 2026-12-20T00:00:00Z | 2 | 0 | — | 300 | 0 | 0 | 0 | 0 | — |
| YGG | futures | OKX | YGG-USDT-SWAP | — | — | 0 | complete | 2026-12-20T00:00:00Z | 2 | 0 | — | 300 | 0 | 0 | 0 | 0 | — |
| YGG | spot | Binance | YGGUSDT | — | — | 0 | complete | 2026-12-20T00:00:00Z | 2 | 0 | — | 300 | 0 | 0 | 0 | 0 | — |
| YGG | spot | Bitget | YGGUSDT | 2026-12-17T10:25:17Z | 2026-12-17T19:24:47Z | 2 | complete | 2026-12-20T00:00:00Z | 1 | 0 | — | 300 | 0 | 0 | 0 | 0 | — |
| YGG | spot | Bybit | — | — | — | 0 | no_supported_USDT_pair | — | 0 | 0 | — | — | 0 | 0 | 0 | 0 | — |
| YGG | spot | OKX | YGG-USDT | — | — | 0 | complete | 2026-12-20T00:00:00Z | 2 | 0 | — | 300 | 0 | 0 | 0 | 0 | — |
| ZEREBRO | futures | Binance | ZEREBROUSDT | 2026-12-13T09:06:13Z | 2026-12-13T09:06:13Z | 1 | complete | 2026-12-20T00:00:00Z | 1 | 0 | — | 300 | 0 | 0 | 0 | 0 | — |
| ZEREBRO | futures | Bitget | — | — | — | 0 | no_supported_USDT_pair | — | 0 | 0 | — | — | 0 | 0 | 0 | 0 | — |
| ZEREBRO | futures | Bybit | ZEREBROUSDT | — | — | 0 | complete | 2026-12-20T00:00:00Z | 2 | 0 | — | 300 | 0 | 0 | 0 | 0 | — |
| ZEREBRO | futures | OKX | — | — | — | 0 | no_supported_USDT_pair | — | 0 | 0 | — | — | 0 | 0 | 0 | 0 | — |
| ZEREBRO | spot | Binance | — | — | — | 0 | no_supported_USDT_pair | — | 0 | 0 | — | — | 0 | 0 | 0 | 0 | — |
| ZEREBRO | spot | Bitget | — | — | — | 0 | no_supported_USDT_pair | — | 0 | 0 | — | — | 0 | 0 | 0 | 0 | — |
| ZEREBRO | spot | Bybit | ZEREBROUSDT | 2026-12-15T23:41:39Z | 2026-12-15T23:44:47Z | 2 | complete | 2026-12-20T00:00:00Z | 1 | 0 | — | 300 | 0 | 0 | 0 | 0 | — |
| ZEREBRO | spot | OKX | — | — | — | 0 | no_supported_USDT_pair | — | 0 | 0 | — | — | 0 | 0 | 0 | 0 | — |
| ZETA | futures | Binance | ZETAUSDT | 2026-12-13T00:11:23Z | 2026-12-19T06:41:44Z | 336 | complete | 2026-12-20T00:00:00Z | 0 | 0 | — | 300 | 0 | 0 | 0 | 0 | — |
| ZETA | futures | Bitget | ZETAUSDT_UMCBL | — | — | 0 | complete | 2026-12-20T00:00:00Z | 2 | 0 | — | 300 | 0 | 0 | 0 | 0 | — |
| ZETA | futures | Bybit | ZETAUSDT | 2026-12-13T12:40:24Z | 2026-12-18T09:51:10Z | 12 | complete | 2026-12-20T00:00:00Z | 0 | 0 | — | 300 | 0 | 0 | 0 | 0 | — |
| ZETA | futures | OKX | ZETA-USDT-SWAP | — | — | 0 | complete | 2026-12-20T00:00:00Z | 2 | 0 | — | 300 | 0 | 0 | 0 | 0 | — |
| ZETA | spot | Binance | — | — | — | 0 | no_supported_USDT_pair | — | 0 | 0 | — | — | 0 | 0 | 0 | 0 | — |
| ZETA | spot | Bitget | ZETAUSDT | 2026-12-16T22:56:50Z | 2026-12-16T22:56:50Z | 1 | complete | 2026-12-20T00:00:00Z | 1 | 0 | — | 300 | 0 | 0 | 0 | 0 | — |
| ZETA | spot | Bybit | ZETAUSDT | 2026-12-13T18:44:52Z | 2026-12-14T06:39:26Z | 2 | complete | 2026-12-20T00:00:00Z | 1 | 0 | — | 300 | 0 | 0 | 0 | 0 | — |
| ZETA | spot | OKX | ZETA-USDT | — | — | 0 | complete | 2026-12-20T00:00:00Z | 2 | 0 | — | 300 | 0 | 0 | 0 | 0 | — |

## CoinGlass supported-pair source snapshot

This cached source snapshot is broader than the collection. LLO requests are filtered to Binance, OKX, Bybit, and Bitget, with `quote_asset=USDT` only.
- futures: 28 exchanges, 13553 pairs; `api-key-max-limit=300`.
- spot: 11 exchanges, 9838 pairs; `api-key-max-limit=300`.
