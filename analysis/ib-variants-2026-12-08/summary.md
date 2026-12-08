# IB: 8 вариантов детекции — production-anchored backtest

- Production DB snapshot: 2026-12-08 11:22:59.129+04:00.
- Analysis window: 2026-11-08 11:22:59.129+04:00 — 2026-12-08 11:22:59.129+04:00.
- All report timestamps are displayed in Asia/Dubai (UTC+04:00).
- Current BingX universe after code blocklist: 541 active USDT contracts.
- Market history coverage: 541/541 cached; BingX volume fallback used for 8 symbols on 1H and 8 on 30m; 0 symbols have missing/empty price history in at least one timeframe (details in `data_coverage.csv`).
- Production live IB signals in window: 151; detected_at range 2026-11-08 12:49:12.122+04:00 — 2026-12-08 11:07:10.217+04:00.
- BingX analysis blocklist: `isAnalysisBlockedSymbol` from `artifacts/api-server/src/lib/excluded-signal-symbols.ts`; exact blocked symbols: BTC-USDT, NCSKECHO2USD-USDT, ETH-USDT, SOL-USDT, DOGE-USDT; prefixes: NCSK, NCCO, NCSI, NCFX; USD/USDC quote restrictions are applied.
- Price source: public BingX swap klines, closed 1h and 30m candles; fetched from 7 days before the 30-day window for p7d context. Volume history (CoinGlass, or BingX futures fallback where applicable) includes the 120-bar VSA warm-up and 72-hour cooldown pre-window. BTC candles were collected separately for BTC 24h context and BTC was excluded from candidate signals.
- Volume source: CoinGlass aggregated futures + spot USD; 30m bars are paired 15m bars. Lucy colours are computed with the production `lucyColour` function; a missing CoinGlass futures history is not inferred as zero, and fallback is BingX futures `volume × close` for the fixed no-data bases and confirmed no-data responses.
- CoinGlass throttle: one request at most every 2 seconds, globally; HTTP 429 waits 90 seconds before retry. No API keys are included in output.

## Important data boundary

Historical OI and liquidation histories use the CoinGlass aggregate endpoints; historical funding uses CoinGlass `futures/funding-rate/history` for exchange BingX. Fields stay blank when CoinGlass returned no history. The 5-day paths that have not matured by the production snapshot are marked `open / censored` and are excluded from completed-trade outcome summaries.

Peak time and exit time are recorded at the close boundary of the candle containing the high/exit. Minimum-before-peak uses only candles strictly before the peak candle; its low is excluded because intrabar high/low order is unknown.

The user-specified outcome model is allocation-weighted: stop before +10% = −10%; at +10%, 50% core realizes +5 percentage points on total position; the runner has a break-even stop, arms trailing at +20% peak with a 20-point gap; 5-day timeout closes at the last closed bar. OHLC cannot reveal intrabar order, so an already-active stop takes priority over a target; any break-even/trailing stop raised by a candle becomes active on the next candle. Good = core +10% was reached and runner closed above break-even, by trailing or positive timeout.

## Variant summary

All variants require every candle in the selected 3- or 4-candle sequence to be green and bright (Lucy O/M/W), with the last candle body ≥2%; 30m variants also cap the last body at 5%. The W variants require the last color to be white; the other variants allow O/M/W. Cooldown is 72 hours per symbol and variant. Current baselines are 1h·3·W and 30m·3·W.
Trades with a missing closed price candle before the 5-day horizon are marked `open / data gap` and excluded from mature outcome statistics; their last-close PnL is only a mark, not a realized result.

| Variant | Signals | Unique movements | Mature | Data-gap censored | Good | Good % of mature | Stop −10 | Core + B/E | Core + trailing | Timeout 5d | Total PnL % | Mean PnL % | Min | Q1 | Median | Q3 | Max | Mean lead vs 1h current (min) | Mean lead vs 30m current (min) |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| 30m·3·W (текущий) | 21 | 21 | 18 | 1 | 6 | 33.33 | 8 | 4 | 6 | 0 | 18.38 | 1.02 | -10 | -10 | 5 | 6.07 | 27.36 | 30 | 0 |
| 30m·3·O/M/W | 118 | 118 | 100 | 4 | 32 | 32 | 43 | 23 | 31 | 3 | 192.58 | 1.93 | -10 | -10 | 5 | 6.41 | 76.25 | 44 | 1.43 |
| 30m·4·W | 2 | 2 | 2 | 0 | 0 | 0 | 2 | 0 | 0 | 0 | -20 | -10 | -10 | -10 | -10 | -10 | -10 | null | 0 |
| 30m·4·O/M/W | 39 | 39 | 35 | 0 | 8 | 22.86 | 19 | 8 | 8 | 0 | -23.57 | -0.67 | -10 | -10 | -10 | 5 | 42.8 | -20 | -25.71 |
| 1h·3·W (текущий) | 36 | 36 | 31 | 3 | 11 | 35.48 | 14 | 6 | 10 | 1 | 49.74 | 1.6 | -10 | -10 | 5 | 10.88 | 26.65 | 0 | -30 |
| 1h·3·O/M/W | 137 | 137 | 116 | 9 | 30 | 25.86 | 58 | 27 | 29 | 2 | 153.44 | 1.32 | -10 | -10 | -3.77 | 5.73 | 83.55 | 8.33 | -132.86 |
| 1h·4·W | 7 | 7 | 7 | 0 | 4 | 57.14 | 2 | 1 | 3 | 1 | 26.59 | 3.8 | -10 | -2.5 | 5.25 | 11.08 | 14.18 | -17.14 | null |
| 1h·4·O/M/W | 46 | 46 | 40 | 3 | 12 | 30 | 21 | 7 | 11 | 1 | 72.87 | 1.82 | -10 | -10 | -10 | 6.57 | 76.25 | -40 | -120 |

## Data-derived recommendation

The selection rule is fixed before reading outcomes: an alternative qualifies only if it enters earlier than both current baselines on matched movements, has mean matured PnL at least as high as both baselines, and has a good-trade rate at least as high as both. This is an in-sample 30-day comparison, not a forward validation.
No alternative passed all three criteria above. Keep the current baselines for now; the highest observed mean-PnL variant was **1h·4·W** (7 mature trades, 4 good / 57.14%, mean 3.8%/trade; lead -17.14 min vs 1h current and null min vs 30m current).
Best one-metric good-vs-stop separation with at least 5 observations in each class: **30m·4·O/M/W**, `lastBodyPct ≥ 3.45848`; retained 7/8 good (87.5%), rejected 15/19 stops (78.95%), retained-sample good rate 63.64%, balanced accuracy 83.22%. Best observed cut per variant and counts are in `data_derived_filter_cuts.csv`; this cut is selected in-sample and needs forward validation.

## Live signal matches

`live_signal_matches.csv` lists every production signal against each variant, with the same-symbol/within-12-hours match, entry price, time lead, and replay outcome. Variant movements with no live signal within 12 hours are in `missed_by_live.csv`.

## Pairwise comparisons

Full movement matching and added/removed entries are in `pairwise_vs_current.csv`; candidates are paired with same-symbol signals within 12 hours. `lead_minutes` is positive when the tested variant enters earlier than its baseline.

## Entry metrics: good vs stop

`entry_metrics_good_vs_stops.csv` gives the number, mean, and median for each available metric, separately for good completed trades and −10% stops. Missing CoinGlass history remains blank, not zero.

## $100 per trade equity and maximum drawdown

Each closed trade allocates a fixed $100; dollar returns are added to the $100 starting balance with no compounding. `equity_100_per_trade.csv` contains the per-trade curve; `equity_summary_100_per_trade.csv` reports ending balance and maximum drawdown by variant.

| Variant | Closed trades | Ending balance ($) | Max drawdown ($) | Max drawdown (%) |
|---|---:|---:|---:|---:|
| 30m·3·W (текущий) | 18 | 118.38 | 35 | 35 |
| 30m·3·O/M/W | 100 | 292.58 | 84.83 | 55.76 |
| 30m·4·W | 2 | 80 | 20 | 20 |
| 30m·4·O/M/W | 35 | 76.43 | 66.61 | 66.61 |
| 1h·3·W (текущий) | 31 | 149.74 | 57.85 | 27.87 |
| 1h·3·O/M/W | 116 | 253.44 | 125.84 | 52.93 |
| 1h·4·W | 7 | 126.59 | 10 | 8.73 |
| 1h·4·O/M/W | 40 | 172.87 | 56.24 | 31.28 |

## Evidence: first three raw rows per variant

### 30m·3·W (текущий)

```csv
variant,current_rule,symbol,entry_time_dubai,timeframe,entry_price,colors,bodies_pct,volumes_usd,volume_source,price24h_pct,price7d_pct,btc24h_pct,futures_taker_last_net_buy_pct,futures_taker_4h_net_buy_pct,futures_buy_last_usd,futures_sell_last_usd,futures_buy_4h_usd,futures_sell_4h_usd,futures_volume_last_usd,futures_volume_4h_usd,spot_taker_last_net_buy_pct,spot_taker_4h_net_buy_pct,spot_buy_last_usd,spot_sell_last_usd,spot_buy_4h_usd,spot_sell_4h_usd,spot_volume_last_usd,spot_volume_4h_usd,outcome,total_pnl_pct,peak_pct,hours_to_peak,min_before_peak_pct,good,mature,exit_time_dubai,exit_price,matched_live_signal_id,lead_minutes_vs_live,oi_change_1h_pct,oi_change_4h_pct,funding_rate_coinglass_bingx,long_liquidations_1h_usd,short_liquidations_1h_usd,long_liquidations_4h_usd,short_liquidations_4h_usd
30m·3·W (текущий),true,ACT-USDT,2026-11-10 10:00:00.000+04:00,30m,0.010778,M/M/W,"[3.89408099688473,3.598200899550208,3.9845634346358016]","[1879764.4156,3094079.1614,8714783.5728]",CoinGlass aggregated futures+spot,17.31,31.36,0.46,-0.05,2.97,3989305,3993362,7665145,7223219,7982667,14888364,0.73,7.41,368740,363377,784132,675944,732117,1460076,stop −10%,-10,2.12,2.5,-5.79,false,true,2026-11-11 05:00:00.000+04:00,0.009700199999999999,,,17.00601531378132,27.777336937705034,0.005,901.14,14722.36,2849.68,32776.46
30m·3·W (текущий),true,CAP-USDT,2026-11-10 18:30:00.000+04:00,30m,0.11193,M/M/W,"[0.9733753220727337,3.383423116907669,2.3219672730596885]","[4120528.1892999997,9113420.716300001,28240255.8782]",CoinGlass aggregated futures+spot,13.19,51.91,-1.31,2.33,3.52,13606235,12987880,23340944,21753490,26594115,45094434,7.35,14.62,883539,762602,1568747,1168446,1646141,2737193,stop −10%,-10,8.31,1,-3.9,false,true,2026-11-10 20:00:00.000+04:00,0.10073700000000001,,,6.629102894252736,13.302977522253245,0.0122,0,48608.89,11.68,49762.479999999996
30m·3·W (текущий),true,TLM-USDT,2026-11-16 00:30:00.000+04:00,30m,0.00099,W/M/W,"[1.436464088397793,3.376906318082784,4.3203371970495175]","[434847.1532,658661.9443999999,15100820.1504]",CoinGlass aggregated futures+spot,9.03,-6.25,-1.18,0.4,0.79,6578547,6525696,7176527,7064211,13104243,14240738,0.42,2.71,1002485,994092,1129826,1070265,1996577,2200091,core + B/E,5,10.3,46.5,-9.49,false,true,2026-11-17 23:30:00.000+04:00,0.00099,,,2.4914262541775534,6.45045389731167,0.01,0,0,11.99,0
```

### 30m·3·O/M/W

```csv
variant,current_rule,symbol,entry_time_dubai,timeframe,entry_price,colors,bodies_pct,volumes_usd,volume_source,price24h_pct,price7d_pct,btc24h_pct,futures_taker_last_net_buy_pct,futures_taker_4h_net_buy_pct,futures_buy_last_usd,futures_sell_last_usd,futures_buy_4h_usd,futures_sell_4h_usd,futures_volume_last_usd,futures_volume_4h_usd,spot_taker_last_net_buy_pct,spot_taker_4h_net_buy_pct,spot_buy_last_usd,spot_sell_last_usd,spot_buy_4h_usd,spot_sell_4h_usd,spot_volume_last_usd,spot_volume_4h_usd,outcome,total_pnl_pct,peak_pct,hours_to_peak,min_before_peak_pct,good,mature,exit_time_dubai,exit_price,matched_live_signal_id,lead_minutes_vs_live,oi_change_1h_pct,oi_change_4h_pct,funding_rate_coinglass_bingx,long_liquidations_1h_usd,short_liquidations_1h_usd,long_liquidations_4h_usd,short_liquidations_4h_usd
30m·3·O/M/W,false,PIEVERSE-USDT,2026-11-08 14:00:00.000+04:00,30m,1.4904,M/O/M,"[1.0091743119265972,1.4462376860197024,2.6446280991735627]","[1231587.5326999999,1362045.7848,1773915.3426]",CoinGlass aggregated futures+spot,6,42.9,-0.16,7.42,12.42,919202,792161,3941963,3070918,1711362,7012881,17.89,0.17,36871,25682,129223,128781,62553,258004,core + trailing,20.53,51.07,33.5,-4.46,true,true,2026-11-10 00:30:00.000+04:00,1.9534200000000002,,,4.1993340155799475,7.976960883465645,0.0198,0,4705.03,171.55,8744.119999999999
30m·3·O/M/W,false,SKYAI-USDT,2026-11-08 15:00:00.000+04:00,30m,0.0365,O/O/O,"[2.2857142857142687,2.6756836224639757,4.524627720503993]","[1274766.1272999998,1494901.8964999998,2097890.4964000005]",CoinGlass aggregated futures+spot,22.94,16.46,-0.13,0.99,-0.78,934155,915922,3309089,3360821,1850077,6669910,-2.64,10.65,120632,127181,331258,267484,247814,598742,core + B/E,5,12.33,1,-0.77,false,true,2026-11-08 17:00:00.000+04:00,0.0365,,,11.57317079943403,23.665105685026155,0.0283,1196.61,421,1425.37,762.47
30m·3·O/M/W,false,JUP-USDT,2026-11-09 20:00:00.000+04:00,30m,0.2509,M/O/M,"[0.45567522783760417,0.7422680412371152,2.7015963978714863]","[2260776.0546999997,2470625.1246,4573896.5997]",CoinGlass aggregated futures+spot,4.72,0.72,-0.71,5.06,-4.82,1868506,1688683,6155559,6779668,3557190,12935227,-25.64,-14.24,377992,638715,925000,1232099,1016707,2157099,open / data gap,5.06,7.41,77,-1,false,false,,0.2636,,,5.265636674830443,9.537392944604473,0.005,0,5694.61,0,6943.5599999999995
```

### 30m·4·W

```csv
variant,current_rule,symbol,entry_time_dubai,timeframe,entry_price,colors,bodies_pct,volumes_usd,volume_source,price24h_pct,price7d_pct,btc24h_pct,futures_taker_last_net_buy_pct,futures_taker_4h_net_buy_pct,futures_buy_last_usd,futures_sell_last_usd,futures_buy_4h_usd,futures_sell_4h_usd,futures_volume_last_usd,futures_volume_4h_usd,spot_taker_last_net_buy_pct,spot_taker_4h_net_buy_pct,spot_buy_last_usd,spot_sell_last_usd,spot_buy_4h_usd,spot_sell_4h_usd,spot_volume_last_usd,spot_volume_4h_usd,outcome,total_pnl_pct,peak_pct,hours_to_peak,min_before_peak_pct,good,mature,exit_time_dubai,exit_price,matched_live_signal_id,lead_minutes_vs_live,oi_change_1h_pct,oi_change_4h_pct,funding_rate_coinglass_bingx,long_liquidations_1h_usd,short_liquidations_1h_usd,long_liquidations_4h_usd,short_liquidations_4h_usd
30m·4·W,false,CAP-USDT,2026-11-10 18:30:00.000+04:00,30m,0.11193,M/M/M/W,"[2.6950215601724725,0.9733753220727337,3.383423116907669,2.3219672730596885]","[2383821.4337,4120528.1892999997,9113420.716300001,28240255.8782]",CoinGlass aggregated futures+spot,13.19,51.91,-1.31,2.33,3.52,13606235,12987880,23340944,21753490,26594115,45094434,7.35,14.62,883539,762602,1568747,1168446,1646141,2737193,stop −10%,-10,8.31,1,-3.9,false,true,2026-11-10 20:00:00.000+04:00,0.10073700000000001,,,6.629102894252736,13.302977522253245,0.0122,0,48608.89,11.68,49762.479999999996
30m·4·W,false,WOTAMALAILE-USDT,2026-11-17 11:00:00.000+04:00,30m,0.007786,M/O/M/W,"[2.4511234315728103,0.32754201082312306,8.034066713981547,2.299303639469197]","[2897.7479999999996,2634.799,3275.557,16291.382]",CoinGlass aggregated futures+spot,15.57,-0.47,-0.25,-1.21,0.48,8047,8244,16775,16614,16291,33389,,,,,,,0,0,stop −10%,-10,0,0,0,false,true,2026-11-17 13:30:00.000+04:00,0.0070074000000000004,,,0.38742450489255287,-0.9881902035256185,,,,,
```

### 30m·4·O/M/W

```csv
variant,current_rule,symbol,entry_time_dubai,timeframe,entry_price,colors,bodies_pct,volumes_usd,volume_source,price24h_pct,price7d_pct,btc24h_pct,futures_taker_last_net_buy_pct,futures_taker_4h_net_buy_pct,futures_buy_last_usd,futures_sell_last_usd,futures_buy_4h_usd,futures_sell_4h_usd,futures_volume_last_usd,futures_volume_4h_usd,spot_taker_last_net_buy_pct,spot_taker_4h_net_buy_pct,spot_buy_last_usd,spot_sell_last_usd,spot_buy_4h_usd,spot_sell_4h_usd,spot_volume_last_usd,spot_volume_4h_usd,outcome,total_pnl_pct,peak_pct,hours_to_peak,min_before_peak_pct,good,mature,exit_time_dubai,exit_price,matched_live_signal_id,lead_minutes_vs_live,oi_change_1h_pct,oi_change_4h_pct,funding_rate_coinglass_bingx,long_liquidations_1h_usd,short_liquidations_1h_usd,long_liquidations_4h_usd,short_liquidations_4h_usd
30m·4·O/M/W,false,MERL-USDT,2026-11-09 20:00:00.000+04:00,30m,0.0352,O/M/M/M,"[2.3227005264787826,2.784503631961255,1.08951707891638,2.534226623944069]","[2091446.9929999998,4527866.1477,5904669.8853,7942680.020599999]",CoinGlass aggregated futures+spot,19.89,21.3,-0.71,-4.7,-1.23,3638837,3997873,12442214,12751301,7636710,25193516,-3,7.1,148396,157574,476227,413102,305970,889329,stop −10%,-10,2.87,1,-2.3,false,true,2026-11-10 07:30:00.000+04:00,0.03168,,,13.203199813874011,30.81093243224249,0.005,12354.55,32880.01,14525.49,71758.35
30m·4·O/M/W,false,EDGEX-USDT,2026-11-09 20:30:00.000+04:00,30m,0.4263,O/O/O/O,"[0.8008266597778313,5.663762173244491,1.2854717438758323,2.083333333333326]","[91441.0885,110851.8674,114616.0376,198442.85249999998]",CoinGlass aggregated futures+spot,28.52,30.21,-0.71,-2.16,-2.07,97074,101369,343476,358002,198443,701478,,,,,,,0,0,stop −10%,-10,4.2,0.5,0,false,true,2026-11-10 14:00:00.000+04:00,0.38367,,,17.932677986297296,25.532233621036184,0.0199,,,,
30m·4·O/M/W,false,PIEVERSE-USDT,2026-11-09 20:30:00.000+04:00,30m,2.068,M/O/O/M,"[1.0670314637482914,5.760693015701146,3.670523190334807,2.1184139054861495]","[23093149.7244,25702270.738500003,26654940.643,54969998.745900005]",CoinGlass aggregated futures+spot,37.29,97.18,-0.71,0.89,3.4,26905130,26428889,87479255,81732653,53334019,169211908,2.88,7.66,841583,794396,2705934,2320883,1635980,5026817,stop −10%,-10,8.87,3,-3.65,false,true,2026-11-10 21:00:00.000+04:00,1.8612000000000002,,,13.664955699594694,24.392531803341555,0.0313,2309.79,126357.83,42520.86000000001,253348.68
```

### 1h·3·W (текущий)

```csv
variant,current_rule,symbol,entry_time_dubai,timeframe,entry_price,colors,bodies_pct,volumes_usd,volume_source,price24h_pct,price7d_pct,btc24h_pct,futures_taker_last_net_buy_pct,futures_taker_4h_net_buy_pct,futures_buy_last_usd,futures_sell_last_usd,futures_buy_4h_usd,futures_sell_4h_usd,futures_volume_last_usd,futures_volume_4h_usd,spot_taker_last_net_buy_pct,spot_taker_4h_net_buy_pct,spot_buy_last_usd,spot_sell_last_usd,spot_buy_4h_usd,spot_sell_4h_usd,spot_volume_last_usd,spot_volume_4h_usd,outcome,total_pnl_pct,peak_pct,hours_to_peak,min_before_peak_pct,good,mature,exit_time_dubai,exit_price,matched_live_signal_id,lead_minutes_vs_live,oi_change_1h_pct,oi_change_4h_pct,funding_rate_coinglass_bingx,long_liquidations_1h_usd,short_liquidations_1h_usd,long_liquidations_4h_usd,short_liquidations_4h_usd
1h·3·W (текущий),true,SKYAI-USDT,2026-11-08 16:00:00.000+04:00,1h,0.03868,O/M/W,"[2.4089129780186624,7.321376065862983,5.972602739726041]","[1689192.6254000003,3592792.3929000003,18122222.802]",CoinGlass aggregated futures+spot,26.24,24.13,0,-4.3,-3.73,8116818,8845468,10984675,11836661,16962286,22821336,10.73,10.76,642197,517740,956832,770874,1159937,1727706,stop −10%,-10,0,0,0,false,true,2026-11-08 17:00:00.000+04:00,0.034812,,,15.011051306108335,37.20720544945269,0.0283,42805.26,21709.74,44230.630000000005,22366.84
1h·3·W (текущий),true,DUSK-USDT,2026-11-08 20:00:00.000+04:00,1h,0.07339,M/O/W,"[1.6995144244501548,0.2668164583625954,2.7871148459383654]","[245885.04330000002,269729.6971,947171.0565]",CoinGlass aggregated futures+spot,2.72,-15.7,0.41,9.36,9.36,433216,359058,752830,623951,792273,1376781,7.08,10.43,82933,71965,131499,106662,154898,238161,stop −10%,-10,0.34,1,0,false,true,2026-11-13 08:00:00.000+04:00,0.066051,,,2.937843877874924,4.473306509153008,0.005,0,740.93,204.83,740.93
1h·3·W (текущий),true,TAC-USDT,2026-11-13 20:00:00.000+04:00,1h,0.001122,M/W/W,"[5.296610169491545,6.036217303822933,6.451612903225801]","[892024.6843,2636811.3334,6466045.859300001]",CoinGlass aggregated futures+spot,23.84,10.54,-3.92,-4.1,-4.81,3059747,3321476,4818278,5304902,6381224,10123179,34.29,33.38,56953,27869,92312,46109,84822,138421,core + B/E,5,10.7,7,-3.3,false,true,2026-11-14 05:00:00.000+04:00,0.001122,,,21.097325002228963,54.811184322546524,0.0294,5991.63,4967.39,7891.22,5292.47
```

### 1h·3·O/M/W

```csv
variant,current_rule,symbol,entry_time_dubai,timeframe,entry_price,colors,bodies_pct,volumes_usd,volume_source,price24h_pct,price7d_pct,btc24h_pct,futures_taker_last_net_buy_pct,futures_taker_4h_net_buy_pct,futures_buy_last_usd,futures_sell_last_usd,futures_buy_4h_usd,futures_sell_4h_usd,futures_volume_last_usd,futures_volume_4h_usd,spot_taker_last_net_buy_pct,spot_taker_4h_net_buy_pct,spot_buy_last_usd,spot_sell_last_usd,spot_buy_4h_usd,spot_sell_4h_usd,spot_volume_last_usd,spot_volume_4h_usd,outcome,total_pnl_pct,peak_pct,hours_to_peak,min_before_peak_pct,good,mature,exit_time_dubai,exit_price,matched_live_signal_id,lead_minutes_vs_live,oi_change_1h_pct,oi_change_4h_pct,funding_rate_coinglass_bingx,long_liquidations_1h_usd,short_liquidations_1h_usd,long_liquidations_4h_usd,short_liquidations_4h_usd
1h·3·O/M/W,false,JCT-USDT,2026-11-08 14:00:00.000+04:00,1h,0.004707,O/O/M,"[7.987763426240657,11.803588290840406,32.51689189189191]","[30797691.4164,31272572.1533,73115546.3232]",CoinGlass aggregated futures+spot,62.2,-7.56,-0.16,1.37,-0.14,36319062,35336162,73225193,73436508,71655224,146661701,22.02,9.09,890907,569415,1845860,1538202,1460322,3384062,core + trailing,70.03,150.05,2,-1.1,true,true,2026-11-08 17:00:00.000+04:00,0.010828599999999999,,,30.629710014098176,63.44445045623404,0.0083,89775.02,389762.36,152250.63,549708.22
1h·3·O/M/W,false,SKYAI-USDT,2026-11-08 16:00:00.000+04:00,1h,0.03868,O/M/W,"[2.4089129780186624,7.321376065862983,5.972602739726041]","[1689192.6254000003,3592792.3929000003,18122222.802]",CoinGlass aggregated futures+spot,26.24,24.13,0,-4.3,-3.73,8116818,8845468,10984675,11836661,16962286,22821336,10.73,10.76,642197,517740,956832,770874,1159937,1727706,stop −10%,-10,0,0,0,false,true,2026-11-08 17:00:00.000+04:00,0.034812,,,15.011051306108335,37.20720544945269,0.0283,42805.26,21709.74,44230.630000000005,22366.84
1h·3·O/M/W,false,DUSK-USDT,2026-11-08 20:00:00.000+04:00,1h,0.07339,M/O/W,"[1.6995144244501548,0.2668164583625954,2.7871148459383654]","[245885.04330000002,269729.6971,947171.0565]",CoinGlass aggregated futures+spot,2.72,-15.7,0.41,9.36,9.36,433216,359058,752830,623951,792273,1376781,7.08,10.43,82933,71965,131499,106662,154898,238161,stop −10%,-10,0.34,1,0,false,true,2026-11-13 08:00:00.000+04:00,0.066051,,,2.937843877874924,4.473306509153008,0.005,0,740.93,204.83,740.93
```

### 1h·4·W

```csv
variant,current_rule,symbol,entry_time_dubai,timeframe,entry_price,colors,bodies_pct,volumes_usd,volume_source,price24h_pct,price7d_pct,btc24h_pct,futures_taker_last_net_buy_pct,futures_taker_4h_net_buy_pct,futures_buy_last_usd,futures_sell_last_usd,futures_buy_4h_usd,futures_sell_4h_usd,futures_volume_last_usd,futures_volume_4h_usd,spot_taker_last_net_buy_pct,spot_taker_4h_net_buy_pct,spot_buy_last_usd,spot_sell_last_usd,spot_buy_4h_usd,spot_sell_4h_usd,spot_volume_last_usd,spot_volume_4h_usd,outcome,total_pnl_pct,peak_pct,hours_to_peak,min_before_peak_pct,good,mature,exit_time_dubai,exit_price,matched_live_signal_id,lead_minutes_vs_live,oi_change_1h_pct,oi_change_4h_pct,funding_rate_coinglass_bingx,long_liquidations_1h_usd,short_liquidations_1h_usd,long_liquidations_4h_usd,short_liquidations_4h_usd
1h·4·W,false,BLUR-USDT,2026-11-17 20:00:00.000+04:00,1h,0.006691,M/O/M/W,"[0.41507024265645676,0.17488076311606982,1.0950642755118256,5.039246467817904]","[614200.0216999999,588333.1658,1214166.3609,20744622.8566]",CoinGlass aggregated futures+spot,10.67,-0.15,-0.55,1.22,0.48,8852832,8639410,9813272,9720472,17492242,19533744,-7.78,-6.78,1499708,1752673,1690845,1936733,3252381,3627578,timeout 5d,9.61,16.34,75,-8.98,true,true,2026-11-22 20:00:00.000+04:00,0.007308,,,27.455336094865235,32.36260786507865,0.01,6687.09,1611.69,6687.09,1670.43
1h·4·W,false,YB-USDT,2026-11-19 19:00:00.000+04:00,1h,0.05991,O/M/W/W,"[1.4399312271652587,1.1228813559322148,4.9654305468259,19.58083832335329]","[268233.5767,389702.62340000004,1209216.8986,5931364.6797]",CoinGlass aggregated futures+spot,28.78,26.63,-0.19,3.47,4.87,2284254,2131177,3042445,2760132,4415430,5802577,-7.72,-4.8,699481,816453,950066,1045875,1515934,1995941,core + B/E,5,14.87,1,0,false,true,2026-11-19 21:00:00.000+04:00,0.05991,,,33.263731282484784,53.12798593673289,0.005,838.29,10883.6,838.29,11198.630000000001
1h·4·W,false,O-USDT,2026-11-28 19:00:00.000+04:00,1h,1.1237,M/M/W/W,"[10.25793062555589,10.231244958322128,19.404805464080987,14.780388151174662]","[4947400.3754,9857768.5231,41263319.210899994,120041725.4986]",CoinGlass aggregated futures+spot,66.55,91.11,0.19,-0.59,0.44,58502431,59201448,86312424,85552620,117703879,171865044,35.35,34.78,1582166,755681,2860821,1384349,2337847,4245170,stop −10%,-10,9.35,1,0,false,true,2026-11-28 22:00:00.000+04:00,1.01133,,,37.91471391135861,146.14690778019823,0.005,76741.86,348084.84,81612.8,440613.84
```

### 1h·4·O/M/W

```csv
variant,current_rule,symbol,entry_time_dubai,timeframe,entry_price,colors,bodies_pct,volumes_usd,volume_source,price24h_pct,price7d_pct,btc24h_pct,futures_taker_last_net_buy_pct,futures_taker_4h_net_buy_pct,futures_buy_last_usd,futures_sell_last_usd,futures_buy_4h_usd,futures_sell_4h_usd,futures_volume_last_usd,futures_volume_4h_usd,spot_taker_last_net_buy_pct,spot_taker_4h_net_buy_pct,spot_buy_last_usd,spot_sell_last_usd,spot_buy_4h_usd,spot_sell_4h_usd,spot_volume_last_usd,spot_volume_4h_usd,outcome,total_pnl_pct,peak_pct,hours_to_peak,min_before_peak_pct,good,mature,exit_time_dubai,exit_price,matched_live_signal_id,lead_minutes_vs_live,oi_change_1h_pct,oi_change_4h_pct,funding_rate_coinglass_bingx,long_liquidations_1h_usd,short_liquidations_1h_usd,long_liquidations_4h_usd,short_liquidations_4h_usd
1h·4·O/M/W,false,JCT-USDT,2026-11-08 15:00:00.000+04:00,1h,0.006989,O/O/M/M,"[7.987763426240657,11.803588290840406,32.51689189189191,48.480985765880604]","[30797691.4164,31272572.1533,73115546.3232,158041445.8114]",CoinGlass aggregated futures+spot,140.42,36.64,-0.13,6.01,3.12,82592756,73229576,148443221,139461159,155822332,287904379,14.29,12.94,1268057,951057,3005760,2317116,2219114,5322876,core + trailing,29.2,68.41,1,0,true,true,2026-11-08 17:00:00.000+04:00,0.0103722,,,61.69766421084779,144.94658631587026,0.0083,136404.05,1152168.57,285579.31,1682405.85
1h·4·O/M/W,false,ON-USDT,2026-11-09 17:00:00.000+04:00,1h,0.3042,O/O/O/M,"[14.848197343453528,10.698058653448994,1.6417910447761086,11.674008810572701]","[20467215.0301,29834757.1551,28120951.3584,48353907.253400005]",CoinGlass aggregated futures+spot,85.15,82.92,-1.39,5.08,3.5,25138257,22709177,65074728,60671591,47847434,125746318,25.77,24.2,318497,187977,639972,390540,506473,1030513,stop −10%,-10,0,0,0,false,true,2026-11-09 18:00:00.000+04:00,0.27378,,,17.635270169380068,76.5521923368376,0.0389,88960.14,153967.62,225137.31,379840.43
1h·4·O/M/W,false,EDGEX-USDT,2026-11-09 20:00:00.000+04:00,1h,0.4176,O/W/W/M,"[3.2892887264548643,4.354926510615131,1.773604590505995,7.022039979497707]","[22679.9987,77576.8095,186659.8213,225467.905]",CoinGlass aggregated futures+spot,25.93,26.7,-0.71,-6.16,-1.72,105789,119679,251776,260609,225468,512385,,,,,,,0,0,stop −10%,-10,6.37,1,0,false,true,2026-11-11 09:00:00.000+04:00,0.37584,,,17.932677986297296,25.532233621036184,0.0199,,,,
```

## Reproduction and source code

- Analysis script: `scripts/analysis/ib_variants_2026_12_08.ts`.
- Production detector source snapshot: commit `141c331257c0311129c854139fda508011c52086`.
- Frozen helper source SHA-256: `abneon-volume-gate.ts` `2b2cf52e6c1818a17020294edebb29a6e0b80f0076348e86388b170333a15913`; `cg-symbol-alias.ts` `5d0038cbc8f88edcc173f2e051fc0fd7434c4caf621786008a5488ec5c626e69`; `excluded-signal-symbols.ts` `04fd1c9cf5d88050c6e9e6cd93aa635ab22bb8484ae51104137571f64edf7d3d`; `bingx-volume-fallback.ts` `4da103a6f1f986e6996bcb381e8f47c7c7982215623f45ccd6d5840bdf172e01`; `ib-vsa-seq.ts` `edcc30b3a7b00cced6c6b69e27f8f9328ef5268d268d9838ab852233158a3e98`; `coinglass_taker.ts` `749353f919a125f46c313727f615215dab1d2ca9f8849e5ac9f0b4ad97d23205`; `coinglass_spot_taker.ts` `fb1d12d4d8f841090666e19864869d2b2c1da31c8b82ad7e39bd5332300be458`.

### Production SQL

The production snapshot is shown as `2026-12-08 11:22:59.129352+04:00`; the tracked-signal payload was fetched in `id` pages of 20 for this fixed 30-day cohort. `live_ib_signals.csv` retains the 78 schema `entry_*` columns, including blanks, plus the nested entry and IB decision JSON.

```sql
SELECT now();
SELECT count(*) AS ib_rows, min(detected_at) AS min_detected_at, max(detected_at) AS max_detected_at, max(id) AS max_id
FROM tracked_signals
WHERE sentiment_key='impulse_buy'
  AND detected_at >= TIMESTAMPTZ '2026-11-08 11:22:59.129352+04:00'
  AND detected_at <= TIMESTAMPTZ '2026-12-08 11:22:59.129352+04:00';
SELECT column_name FROM information_schema.columns
WHERE table_schema='public' AND table_name='tracked_signals'
  AND column_name LIKE 'entry\_%' ESCAPE '\'
ORDER BY ordinal_position;
```

- CoinGlass volume calls mirror the bot endpoints `futures/aggregated-taker-buy-sell-volume/history` and `spot/aggregated-taker-buy-sell-volume/history`, `exchange_list` from supported-exchange lists, aliased base symbol, `interval=1h` or `15m`, and limits sized to include 72 hours before the analysis window plus the 120-bar VSA warm-up. Entry metrics use `futures/open-interest/aggregated-history?interval=1h&limit=840`, `futures/liquidation/aggregated-history?interval=1h&limit=840`, and `futures/funding-rate/history&exchange=BingX&interval=8h&limit=100`.
- Bot code paths/functions: `loadIbSeqVolumes` in `artifacts/api-server/src/lib/ib-vsa-seq.ts`; `lucyColour` in `artifacts/api-server/src/lib/abneon-volume-gate.ts`; `getAggFuturesTakerHistory` / `getAggSpotTakerHistory` in `coinglass_taker.ts` / `coinglass_spot_taker.ts`; `isAnalysisBlockedSymbol` in `excluded-signal-symbols.ts`; fallback list in `bingx-volume-fallback.ts`.
- Detector logic and helper functions are copied into the script from the pinned source commit. Volume aggregation mirrors `loadIbSeqVolumes`: CoinGlass futures are required, missing spot contributes zero, and a 30m bar requires both paired 15m futures bars. Request parameters and fallback policy were checked against the pinned files.
- Output files: `trades_all_variants.csv`, `live_ib_signals.csv`, `live_signal_matches.csv`, `missed_by_live.csv`, `data_coverage.csv`, `pairwise_vs_current.csv`, `entry_metrics_good_vs_stops.csv`, `data_derived_filter_cuts.csv`, `equity_100_per_trade.csv`, `equity_summary_100_per_trade.csv`, `collection_errors.json`.
