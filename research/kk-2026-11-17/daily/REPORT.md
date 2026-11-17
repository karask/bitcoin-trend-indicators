# Daily KK Supertrend — 17 November 2026

Source: the two `TradingView-MoneyLine-39-…-2026-11-17.zip` archives in Downloads. **39 daily + 39 weekly charts**, each with 20 crypto, 17 stocks and 2 COMEX futures. All primary Trend/Next Flip numbers were readable; none skipped and no new assets were required. Archive and individual image SHA-256s are in observations.json.

Only **KK Supertrend** is calibrated. **One applied change: BNB daily 100/4 → 30/4.** All weekly presets, other daily presets, the five-close/reset rule, standard SuperTrend, other indicators, provider defaults and production D1 remain unchanged. Older uncommitted overview/component edits were preserved. No commit, push or deployment was requested or performed in this review.

## Time alignment

Captured **16 November 23:36–23:44 UTC**, already 17 November in Athens. Crypto uses completed bars through **15 November**; its 16 November bar was still open. Stocks include the completed **16 November** regular session, not post-market prices as another candle. Gold/silver's 16 November COMEX session had closed; their new 17 November session was forming and is excluded. The strict application futures cutoff was still 13 November before midnight; a separate diagnostic records that policy instead of fitting it away.

## Applied BNB calibration

**ATR length 100 → 30; multiplier remains 4. Weekly stays 10/2.** 30/4 is already used by XMR, so this removes a unique pair rather than creating a new family. It is the best fully consistent half-step candidate in the bounded search, not a claim that these are the private indicator's actual settings.

| Check | Previous 100/4 | Applied 30/4 | Screenshot |
|---|---:|---:|---:|
| Latest bearish trail | 675.0416 (-1.22%) | 681.1699 (-0.33%) | 683.41 |
| Worst state/level error across ten dated batches | 1.22% | 0.60% | research tolerance 1% |
| Available printed flip dates and counters | match | match | latest flip labelled 10 November |

Reducing the ATR length makes volatility memory more responsive. The multiplier/distance scale is unchanged. Here the resulting bearish trail rises from 675.04 to 681.17, closer to 683.41; a shorter ATR does **not** universally raise or lower the line because volatility and the ratchet path matter. The app confirms the reversal on the completed 9 November candle; the screenshot labels the following 10 November candle. All ten recorded states and levels, all recorded pending counts and all available printed flip dates pass. Some early references have no printed date and are not invented.

The calibration notebook now records this BNB change and ten dated readings; older evidence retains its own historical preset. All other daily settings stay as they were.

## Overall result — discrepancies remain

- Latest official states match **35/39**. Wrong-state cases: **BONK, SPCX, MSTR, BOT**. TSLA now agrees in state and current trail, but its historical flip still does not.
- Before the BNB refit, **9/39** latest state/level readings were within 1%; after it, **10/39**. The 27 October batch had 23/39. This batch exposes many new opposite-regime trails rather than simply rechecking long-held bullish levels.
- Across all available observations in ten batches (3, 5, 9, 12, 16, 19, 22, 24, 27 October; 17 November), **6/39** applied presets keep state and trail within 1%. LINK and the metals have nine observations, other assets ten. Only **3/39** also match all scored counters and accepted date alignment (BNB, AMZN, STRC).
- The screenshots show **20 new daily bearish regimes** since 27 October. All are bearish in the app too, but several flipped too early or have incorrect new trails. Correct state alone is not full calibration.

## Newly printed daily bearish regimes

| Asset | Preset | Chart state | Printed entry date | Chart trail | App trail | Error | Date/week matches? |
|---|---|---|---|---:|---:|---:|---|
| BTC | 15/2 | bear | 2026-11-03 | 69653.69 | 69368.5227 | -0.41% | no |
| ETH | 15/4 | bear | 2026-10-29 | 2159.92 | 2203.5264 | +2.02% | yes |
| SOL | 15/4 | bear | 2026-11-03 | 85.032 | 89.8659 | +5.68% | yes |
| DOGE | 15/4 | bear | 2026-10-27 | 0.074092 | 0.07406618 | -0.03% | yes |
| JUP | 15/2.5 | bear | 2026-10-30 | 0.3291 | 0.2871823 | -12.74% | no |
| OP | 50/3.5 | bear | 2026-10-28 | 0.123418 | 0.11422202 | -7.45% | yes |
| ADA | 15/3.5 | bear | 2026-11-03 | 0.2003 | 0.19284578 | -3.72% | no |
| ATOM | 5/3.5 | bear | 2026-11-10 | 1.724 | 1.6226 | -5.88% | yes |
| HYPE | 15/4 | bear | 2026-11-13 | 90.252 | 86.9393 | -3.67% | yes |
| DOT | 50/4.5 | bear | 2026-11-05 | 0.9377 | 1.0211 | +8.89% | yes |
| BNB | 30/4 | bear | 2026-11-10 | 683.41 | 681.1699 | -0.33% | yes |
| RAY | 15/2.5 | bear | 2026-11-01 | 2.017 | 1.7557 | -12.96% | no |
| VVV | 20/3.5 | bear | 2026-11-09 | 26.297 | 25.8646 | -1.64% | no |
| NVDA | 50/5 | bear | 2026-11-06 | 193.83 | 195.8072 | +1.02% | yes |
| MU | 100/5 | bear | 2026-11-11 | 1031.86 | 952.8152 | -7.66% | yes |
| SNDK | 100/5.5 | bear | 2026-11-06 | 1293.4 | 1398.7666 | +8.15% | yes |
| BMNR | 15/4 | bear | 2026-11-12 | 24.55 | 22.5041 | -8.33% | yes |
| MRVL | 30/4 | bear | 2026-11-06 | 206.54 | 209.3173 | +1.34% | no |
| AMD | 20/4 | bear | 2026-11-06 | 566.14 | 560.0915 | -1.07% | yes |
| PLTR | 30/4 | bear | 2026-11-06 | 189.64 | 194.0118 | +2.31% | yes |

Dates are checked against the actual completed confirmation bar and the following bar/session, recorded separately in review.json. In particular BTC's model entry is 27 October while the screenshot says 3 November; a small current level error does not erase that earlier timing discrepancy.

## Pending counts and chart inconsistencies

| Asset | Chart bearish counter | App completed count | App count at capture | Chart/app state |
|---|---:|---:|---:|---|
| XMR | 3/5 | 2/5 | 3/5 | bull/bull |
| BONK | 3/5 | 0/5 | 0/5 | bull/bear |
| MSTR | 5/5 | 0/5 | 0/5 | bull/bear |
| CRCL | 1/5 | 0/5 | 0/5 | bull/bull |
| BOT | 3/5 | 0/5 | 0/5 | bull/bear |

Only XMR's printed counter matches: two completed closes plus the forming 16 November candle = 3/5. BONK's counter cannot match while the app is already bearish. CRCL's app trail is slightly lower (57.336 vs 57.74), so the 57.65 completed close starts a chart counter but not an app counter. BOT remains a wrong-state initialization/history case.

**MSTR is a special unresolved boundary case.** The screenshot still says BULLISH with Bearish 5/5 after the US regular session has closed. Do not explain this as an open crypto candle or invent a sixth-close rule. The app had already flipped on 13 November because its trail path counted earlier closes; replaying only through the preceding 13 November session remains bearish, so merely dropping Monday does not resolve it. A separate previous-session-plus-plotted-bar diagnostic is retained for every stock, but is not adopted as a production rule.

## Candidate decisions and pattern recognition

The production engine replays each candidate against each observation's own dated archive, not today's full history. The coarse grid uses 26 sampled ATR lengths 5–200 and factors 1.5–8 in 0.5 steps (364 combinations/asset). Cases needing review get 44 sampled lengths with factors 1.5–9 in 0.1 steps. This is a bounded search, not proof that no setting or other formula exists. Retained candidates are verified with the authoritative engine and never selected by backtest profitability.

- **BNB 30/4:** the sole applied update. It reuses an existing pair and passes every recorded constraint across both regimes.
- **DOT 15/3.5** fits all levels very closely, and **ETH 90/4**, **ATOM 15/4.6** and **MU 12/5.5** improve levels too. They do not reproduce all earlier printed flip dates (and some require new pairs). Do not represent them as fully recovered configurations or overwrite settings solely for today's level.
- **HYPE 5/4.2, VVV 20/3.6 and XMR 27/3.9** are fully consistent fine-grid hypotheses; they add arbitrary decimal exceptions. They are not applied under the compact-family preference. HYPE's Kraken history is also short and differs from the composite chart's earlier history.
- **SOL, LINK, SUI, JUP, OP, BONK, ADA, AVAX, RAY, QNT, SNDK, BMNR, MSTR, INTC, MRVL, META, PLTR and the IPO cases** still have unresolved level/state/history/date combinations. More multiplier exceptions do not establish the private post-flip/reset mechanism. NVDA (+1.02%) and AMD (−1.07%) are near the arbitrary tolerance boundary, not reasons for micro-adjustments.
- **Metals:** the screenshots visibly enable B-ADJ, so TradingView's back-adjusted continuous GC1!/SI1! series is not guaranteed equivalent to Yahoo GC=F/SI=F. Gold is nevertheless close (−0.12% daily); silver remains +3.14%. Do not tune ATR against a contract-construction mismatch.
- **No new daily market-cap tiers are supported.** Crypto, stocks and commodities remain separate groups. BNB's reuse of XMR's pair is a simplification, not evidence that their very different caps belong to one new tier. Current evidence points to regime/initialization differences as well as feed differences, not a defensible small/mid/large-cap cutoff.

Useful next evidence is the MoneyLine Inputs/settings and version for one problematic asset (SOL, OP, QNT or MSTR), including any separate bull/bear factor, smoothing, warm-up and post-flip reset controls. We do not infer an algorithm change from screenshots alone.

## All 39 applied daily presets

| Asset | Before → applied | Chart/app state | Chart trail | App trail | Error | Chart entry / model entry |
|---|---|---|---:|---:|---:|---|
| BTC | 15/2 → 15/2 | bear/bear | 69653.69 | 69368.5227 | -0.41% | 2026-11-03 / 2026-10-27 |
| ETH | 15/4 → 15/4 | bear/bear | 2159.92 | 2203.5264 | +2.02% | 2026-10-29 / 2026-10-29 |
| SOL | 15/4 → 15/4 | bear/bear | 85.032 | 89.8659 | +5.68% | 2026-11-03 / 2026-11-03 |
| DOGE | 15/4 → 15/4 | bear/bear | 0.074092 | 0.07406618 | -0.03% | 2026-10-27 / 2026-10-27 |
| LINK | 60/4.5 → 60/4.5 | bear/bear | 11.9491 | 11.9077 | -0.35% | 2026-10-21 / 2026-10-21 |
| XMR | 30/4 → 30/4 | bull/bull | 508.98 | 505.2565 | -0.73% | 2026-08-20 / 2026-08-20 |
| SUI | 10/2 → 10/2 | bear/bear | 0.97697 | 0.83290266 | -14.75% | 2026-10-19 / 2026-10-19 |
| JUP | 15/2.5 → 15/2.5 | bear/bear | 0.3291 | 0.2871823 | -12.74% | 2026-10-30 / 2026-10-29 |
| OP | 50/3.5 → 50/3.5 | bear/bear | 0.123418 | 0.11422202 | -7.45% | 2026-10-28 / 2026-10-28 |
| BONK | 15/2.5 → 15/2.5 | bull/bear | 0.0000024636000 | 0.0000029014078 | +17.77% | 2026-09-26 / 2026-10-19 |
| ADA | 15/3.5 → 15/3.5 | bear/bear | 0.2003 | 0.19284578 | -3.72% | 2026-11-03 / 2026-10-27 |
| ATOM | 5/3.5 → 5/3.5 | bear/bear | 1.724 | 1.6226 | -5.88% | 2026-11-10 / 2026-11-10 |
| HYPE | 15/4 → 15/4 | bear/bear | 90.252 | 86.9393 | -3.67% | 2026-11-13 / 2026-11-13 |
| DOT | 50/4.5 → 50/4.5 | bear/bear | 0.9377 | 1.0211 | +8.89% | 2026-11-05 / 2026-11-05 |
| BNB | 100/4 → 30/4 | bear/bear | 683.41 | 681.1699 | -0.33% | 2026-11-10 / 2026-11-10 |
| ZEC | 40/4 → 40/4 | bear/bear | 1289.61 | 1311.3966 | +1.69% | 2026-10-17 / 2026-10-17 |
| AVAX | 100/3 → 100/3 | bear/bear | 10.0068 | 8.7046 | -13.01% | 2026-10-22 / 2026-10-22 |
| RAY | 15/2.5 → 15/2.5 | bear/bear | 2.017 | 1.7557 | -12.96% | 2026-11-01 / 2026-10-30 |
| VVV | 20/3.5 → 20/3.5 | bear/bear | 26.297 | 25.8646 | -1.64% | 2026-11-09 / 2026-11-07 |
| QNT | 27/3 → 27/3 | bear/bear | 218.96 | 206.3236 | -5.77% | 2026-10-17 / 2026-10-17 |
| TSLA | 100/4.5 → 100/4.5 | bull/bull | 340.85 | 339.602 | -0.37% | 2026-09-08 / 2026-11-02 |
| GOOGL | 15/5 → 15/5 | bear/bear | 311.34 | 328.2712 | +5.44% | 2026-06-08 / 2026-06-29 |
| NVDA | 50/5 → 50/5 | bear/bear | 193.83 | 195.8072 | +1.02% | 2026-11-06 / 2026-11-06 |
| SPCX | 15/4 → 15/4 | bull/bear | 137.34 | 158.1755 | +15.17% | 2026-09-11 / 2026-11-05 |
| MU | 100/5 → 100/5 | bear/bear | 1031.86 | 952.8152 | -7.66% | 2026-11-11 / 2026-11-11 |
| SNDK | 100/5.5 → 100/5.5 | bear/bear | 1293.4 | 1398.7666 | +8.15% | 2026-11-06 / 2026-11-06 |
| BMNR | 15/4 → 15/4 | bear/bear | 24.55 | 22.5041 | -8.33% | 2026-11-12 / 2026-11-12 |
| MSTR | 10/4.5 → 10/4.5 | bull/bear | 125.3 | 143.2072 | +14.29% | 2026-08-28 / 2026-11-16 |
| CRCL | 10/6 → 10/6 | bull/bull | 57.74 | 57.336 | -0.70% | 2026-09-11 / 2026-09-11 |
| INTC | 15/4 → 15/4 | bear/bear | 76.89 | 78.7606 | +2.43% | 2026-10-21 / 2026-10-21 |
| MRVL | 30/4 → 30/4 | bear/bear | 206.54 | 209.3173 | +1.34% | 2026-11-06 / 2026-11-05 |
| AMD | 20/4 → 20/4 | bear/bear | 566.14 | 560.0915 | -1.07% | 2026-11-06 / 2026-11-06 |
| AMZN | 50/6 → 50/6 | bull/bull | 233.26 | 235.2731 | +0.86% | 2026-08-07 / 2026-08-07 |
| META | 30/2 → 30/2 | bear/bear | 682.09 | 657.2795 | -3.64% | 2026-10-23 / 2026-10-23 |
| BOT | 10/3 → 10/3 | bull/bear | 19.96 | 24.4686 | +22.59% | 2026-06-10 / not available |
| STRC | 20/4 → 20/4 | bull/bull | 97.43 | 97.3832 | -0.05% | 2026-07-07 / 2026-07-08 |
| PLTR | 30/4 → 30/4 | bear/bear | 189.64 | 194.0118 | +2.31% | 2026-11-06 / 2026-11-09 |
| GOLD | 40/4.5 → 40/4.5 | bear/bear | 4299.4 | 4294.2872 | -0.12% | 2026-10-04 / 2026-10-03 |
| SILVER | 120/5.5 → 120/5.5 | bear/bear | 57.62 | 59.4302 | +3.14% | 2026-02-05 / 2026-02-06 |

## Futures availability and reproducibility

| Asset | Closed 16 Nov trail | Strict app cutoff | Strict app trail |
|---|---:|---|---:|
| GOLD | 4294.2872 | 2026-11-13 | 4326.5997 |
| SILVER | 59.4302 | 2026-11-13 | 61.2849 |

The downloaded fixtures extend the 27 October archives with only overlapping missing tails. Requests are sequential and paced; no D1, schema, seed or refresh-worker write occurs. All 40 fixtures passed the existing OHLC/session-quality checks; fetch-failures.json is empty. Both frames share these daily downloads. Four alternate-feed tails are fetched separately for known venue checks, not 39 full histories per timeframe.

Backtests for the old and applied BNB settings retain next-session-open execution, 5/15/30-bps costs, matched buy-and-hold windows, 365 daily periods/year for crypto and 252 for stocks/futures, plus rolling four-year tests where history permits. Neither the forming capture candle nor future execution prices enter them. The refit is based on screenshot consistency, not profitability.

Reproduce: extract the ZIPs to sibling `daily` and `weekly` folders; run `scripts/fetch-kk-november17.ts --fetch`; `scripts/archive-kk-november17.ts --images-root=<parent>`; `scripts/research-kk-november17-daily.ts --search` with `node --experimental-strip-types`; then `node scripts/report-kk-november17.mjs`. The pre-review baseline is pinned even after the BNB change, and older reports/fixtures are not rewritten.
