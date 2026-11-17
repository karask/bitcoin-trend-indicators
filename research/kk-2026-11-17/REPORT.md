# KK Supertrend calibration — 17 November 2026

Source: the two `TradingView-MoneyLine-39-…-2026-11-17.zip` archives in Downloads. **39 daily + 39 weekly charts**, each with 20 crypto, 17 stocks and 2 COMEX futures. All primary Trend/Next Flip numbers were readable; none skipped and no new assets were required. Archive and individual image SHA-256s are in observations.json.

Only **KK Supertrend** is calibrated. **One applied change: BNB daily 100/4 → 30/4.** All weekly presets, other daily presets, the five-close/reset rule, standard SuperTrend, other indicators, provider defaults and production D1 remain unchanged. Older uncommitted overview/component edits were preserved. No commit, push or deployment was requested or performed in this review.

## Applied change

**BNB daily: 100/4 → 30/4.** Latest trail **675.04 → 681.17**, screenshot **683.41**: error improves **−1.22% → −0.33%**. Across ten dated batches, worst state/level error falls to **0.60%**; recorded confirmation counts and available flip dates match. It reuses XMR's pair. BNB weekly remains 10/2. A shorter ATR responds faster to recent volatility; the multiplier remains 4.

## Main findings

- **Weekly:** unchanged compact rule matches 34/39 state/level readings within 1%, or 35/39 with diagnostic Binance RAY. There are 22 new regimes (21 bearish, TSLA bullish); 21/22 fit with a matching feed. This strengthens the weekly family, not a new cap threshold.
- **Daily:** after the BNB change, 10/39 latest state/level readings are within 1%, and 35/39 states agree. Many new bearish trails expose unresolved post-flip behaviour. Do not read this review as full daily calibration.
- **Ambiguities disclosed:** daily MSTR says bullish with bearish 5/5 after the regular close; weekly MSTR/CRCL have lagging embedded Weekly rows inconsistent with their bearish primary fields. No sixth-close or new reset rule is inferred.
- **Metals:** these are B-ADJ COMEX futures, not spot. Gold matches closely on both frames; silver's continuous-contract mismatch is not fitted away with arbitrary multipliers.

[Detailed daily report and all presets](daily/REPORT.md) · [Detailed weekly report and all presets](weekly/REPORT.md)

The observation cutoffs are 15 November for daily crypto, 16 November for completed stock/COMEX daily sessions, and the week starting 9 November for weekly. Forming candles are only counter diagnostics, never official signals or backtest inputs. Captures are dated research, not live 17 November signals.

## Verification

Passed: nine new research regression tests; all 30 TypeScript test files and 15 component tests; TypeScript; lint; Next/Cloudflare Pages build; both rendered-shell/static-asset checks; git diff --check. Tests pin old historical presets when replaying earlier reviews, so BNB's old evidence is not silently rewritten. They also verify that every non-KK BNB indicator is unchanged, partial candles do not repaint KK, weekly presets stay fixed, and next-open execution/costs/annualization remain intact.

The BNB update is local and verified, not committed or deployed. No production database, seed, scheduled refresh Worker, authentication or data-source default was changed.
