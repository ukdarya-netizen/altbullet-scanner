---
name: Rejection reasons for all patterns
description: Owner requires every pattern drop/hold to record a reason in scan_reject_log; what was covered and lessons
---
Every detected-but-not-fired path for the live patterns (Impulse Buy, Neon Support Bounce, Stealth Breakout, Liquidation Cascade) must write an exact reason and decision-time evidence (`_symRej`), including global gates, post-detection drops, volume ratios, waits, claim losses, and missing/unavailable data. Holds are deferred, not rejected.
**Why:** owner can't tell what to fix otherwise; BEAM case had no stored gate values.
**How to apply:** new skip/continue paths in scanner.ts need per-pattern `_symRej` rows; global blockers must be attributed to each affected live pattern, while pattern-specific waits/rejections retain their own key and measured values. LC watcher decisions must retain stage, exact reason, and evidence. Stealth volume gate is CoinGlass aggregated (futures ≥3×, spot ≥2×), not BingX ratio. Auto Range: chase cap removed, hold = 1 closed 30m candle. LC OI30m gate removed by owner.

ABNeon's unqualified detector outcomes must persist the detector's own reason and evidence, not collapse to `qualified_event_missing`. Include active/frozen zone bounds, touch and reclaim comparisons, closed-candle evidence, reaction failure conditions, and pre-touch volume results in the existing decision metrics; classify an armed wait as deferred rather than rejected.
**Why:** a generic null-event reason cannot distinguish an untouched level, missing history, failed reclaim, absent reaction, or a failed volume gate.
**How to apply:** carry every non-qualified `evaluateAbneonSupportBounce` result through `_pdbReject`/`_symRej` into `scan_reject_log` and `pattern_decision_snapshots`; do not add a schema change just to store these diagnostics.
