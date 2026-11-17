# Weekly KK Supertrend — 17 November 2026

Source: the two `TradingView-MoneyLine-39-…-2026-11-17.zip` archives in Downloads. **39 daily + 39 weekly charts**, each with 20 crypto, 17 stocks and 2 COMEX futures. All primary Trend/Next Flip numbers were readable; none skipped and no new assets were required. Archive and individual image SHA-256s are in observations.json.

Only **KK Supertrend** is calibrated. **One applied change: BNB daily 100/4 → 30/4.** All weekly presets, other daily presets, the five-close/reset rule, standard SuperTrend, other indicators, provider defaults and production D1 remain unchanged. Older uncommitted overview/component edits were preserved. No commit, push or deployment was requested or performed in this review.

## Time alignment

Captured from **16 November 23:44 UTC to 17 November 00:05 UTC**. The last completed Monday-based week starts **9 November**: crypto through Sunday 15 November and stocks/COMEX through Friday 13 November. The week starting 16 November is incomplete on both sides of midnight and is excluded. Full archived history warms up ATR, not only the visible two years.

## Result: keep the compact weekly rule

**No weekly changes:** BTC 10/3; ETH/SOL/BNB 10/2; other crypto, every stock and both futures 15/2. The large-cap grouping uses the existing registry's approximately $50B boundary; it was not remeasured or proved universal by this batch.

- App-feed state and level within 1%: **34/39** (previous batch 33/39). With the diagnostic Binance RAY feed: **35/39**.
- Correct state: **37/39**. SPCX and BOT remain the wrong-state short-IPO cases.
- Flip entry-week matches: **34/39**, or 35/39 with Binance RAY.
- There are **22 new official regimes** since the 27 October charts: **21 bearish flips and TSLA bullish**. Unchanged parameters match both state and new trail within 1% for **20/22** on app feeds, or **21/22** with Binance RAY. BMNR is the remaining new-flip mismatch due to its limited history.

This is stronger weekly evidence than repeated unchanged trails: the same compact rule survives many opposite-regime band initializations. It still is not a recovery of every private implementation detail or IPO seed rule.

## All newly printed weekly regimes

| Asset | Preset | Chart state | Printed entry date | Chart trail | App trail | Error | Date/week matches? |
|---|---|---|---|---:|---:|---:|---|
| BTC | 10/3 | bear | 2026-11-16 | 89014.87 | 89134.6604 | +0.13% | yes |
| ETH | 10/2 | bear | 2026-11-09 | 2475.48 | 2482.7602 | +0.29% | yes |
| SOL | 10/2 | bear | 2026-11-02 | 103.904 | 104.1708 | +0.26% | yes |
| LINK | 15/2 | bear | 2026-11-09 | 13.1957 | 13.2145 | +0.14% | yes |
| SUI | 15/2 | bear | 2026-11-16 | 1.155 | 1.1551 | +0.01% | yes |
| JUP | 15/2 | bear | 2026-11-09 | 0.3618 | 0.36179226 | -0.00% | yes |
| ADA | 15/2 | bear | 2026-11-16 | 0.24577 | 0.24558612 | -0.07% | yes |
| HYPE | 15/2 | bear | 2026-11-16 | 91.921 | 91.8911 | -0.03% | yes |
| DOT | 15/2 | bear | 2026-11-16 | 1.2013 | 1.2002 | -0.09% | yes |
| BNB | 10/2 | bear | 2026-11-16 | 761.26 | 762.4097 | +0.15% | yes |
| AVAX | 15/2 | bear | 2026-11-09 | 11.0277 | 11.0387 | +0.10% | yes |
| RAY | 15/2 | bear | 2026-11-02 | 2.2739 | 2.2991 | +1.11% | no |
| TSLA | 15/2 | bull | 2026-11-02 | 331.82 | 331.8155 | -0.00% | yes |
| NVDA | 15/2 | bear | 2026-11-02 | 200.3 | 200.2989 | -0.00% | yes |
| BMNR | 15/2 | bear | 2026-11-02 | 25.45 | 25.7748 | +1.28% | no |
| MSTR | 15/2 | bear | 2026-11-16 | 162.71 | 162.712 | +0.00% | yes |
| CRCL | 15/2 | bear | 2026-11-16 | 94.02 | 93.998 | -0.02% | yes |
| MRVL | 15/2 | bear | 2026-11-02 | 232.76 | 232.7646 | +0.00% | yes |
| AMD | 15/2 | bear | 2026-11-02 | 588.49 | 588.4943 | +0.00% | yes |
| AMZN | 15/2 | bear | 2026-11-02 | 274.95 | 274.9495 | -0.00% | yes |
| META | 15/2 | bear | 2026-11-02 | 725.58 | 725.7546 | +0.02% | yes |
| PLTR | 15/2 | bear | 2026-11-09 | 206.45 | 206.4494 | -0.00% | yes |

For crypto and stocks, chart Last Flip Date is the entry week after the completed signal week; COMEX uses a Sunday label normalized to the following Monday. BTC's new entry label is 16 November, confirmed on the completed 9 November week—not on the still-open 16 November week.

## Remaining discrepancies

- **RAY:** Kraken +1.11% and a different flip week; Binance +0.56% and the correct 2 November entry week. No parameter or production-source change needed.
- **SPCX/BOT:** new listings still lack the private chart's warm-up/initial regime behaviour. Standard 15/2 remains bearish while the screenshots are bullish. Reusing the earlier IPO seed hypothesis is not silently promoted into production.
- **BMNR:** now bearish on both, but model 25.7748 vs chart 25.45 (+1.28%) and a different entry week. Yahoo starts at the June 2025 uplisting and omits earlier OTC history; altering its multiplier would confound seed history with settings.
- **Silver:** Yahoo 61.8860 vs chart 64.070 (−3.41%) and the old flip date remain different. The screenshot's B-ADJ back-adjusted SI1! and Yahoo SI=F are not the same guaranteed roll construction. Gold remains close: 4426.0994 vs 4423.5 (+0.06%).
- XMR is within 0.89% on Kraken and 0.53% on KuCoin with the same 15/2. ADA and HYPE's new bearish flip weeks now agree on app feeds; that does not retroactively remove their earlier bullish flip-history mismatches.

**Internal screenshot inconsistency:** MSTR and CRCL's primary Trend/Next Flip/Last Flip Date say bearish from 16 November, while their embedded Weekly rows still say bullish. This review scores the primary fields and records the lagging embedded rows; it does not invent confirmation rules to make contradictory fields identical.

## Class-wide parameter search

A shared grid tests nine ATR lengths (5, 10, 12, 14, 15, 16, 20, 25, 30) and nine factors (1–5 by 0.5): 81 common settings. Each match must pass state, level within 1%, and entry week in all four scored weekly batches (16, 19, 27 October; 17 November). This stricter historical score is not the latest level-only coverage above.

| Group | Best tested shared pair | Assets passing all four batches | Next pair | Assets |
|---|---|---:|---|---:|
| Crypto in 15/2 tier (16) | 15/2 | 12 | 16/2 | 5 |
| Stocks (17) | 15/2 | 14 | 16/2 | 12 |
| Metals (2) | 10/2 | 1 | 12/2 | 1 |

The 15/2 shared family remains strongest for other crypto and stocks; many futures settings tie on gold and none resolves silver. There is no new defensible mid/small-cap split, and two metals do not define a market-cap pattern. Daily remains an independent exercise.

## All 39 weekly readings

| Asset | ATR/factor | Chart/app state | Chart trail | App trail | Error | Entry-week matches? |
|---|---|---|---:|---:|---:|---|
| BTC | 10/3 | bear/bear | 89014.87 | 89134.6604 | +0.13% | yes |
| ETH | 10/2 | bear/bear | 2475.48 | 2482.7602 | +0.29% | yes |
| SOL | 10/2 | bear/bear | 103.904 | 104.1708 | +0.26% | yes |
| DOGE | 15/2 | bear/bear | 0.089443 | 0.089637 | +0.22% | yes |
| LINK | 15/2 | bear/bear | 13.1957 | 13.2145 | +0.14% | yes |
| XMR | 15/2 | bull/bull | 484.82 | 480.527 | -0.89% | yes |
| SUI | 15/2 | bear/bear | 1.155 | 1.1551 | +0.01% | yes |
| JUP | 15/2 | bear/bear | 0.3618 | 0.36179226 | -0.00% | yes |
| OP | 15/2 | bear/bear | 0.152866 | 0.15371086 | +0.55% | yes |
| BONK | 15/2 | bear/bear | 0.0000045239000 | 0.0000045181492 | -0.13% | yes |
| ADA | 15/2 | bear/bear | 0.24577 | 0.24558612 | -0.07% | yes |
| ATOM | 15/2 | bull/bull | 1.2943 | 1.2895 | -0.37% | yes |
| HYPE | 15/2 | bear/bear | 91.921 | 91.8911 | -0.03% | yes |
| DOT | 15/2 | bear/bear | 1.2013 | 1.2002 | -0.09% | yes |
| BNB | 10/2 | bear/bear | 761.26 | 762.4097 | +0.15% | yes |
| ZEC | 15/2 | bear/bear | 1481.85 | 1488.1409 | +0.42% | yes |
| AVAX | 15/2 | bear/bear | 11.0277 | 11.0387 | +0.10% | yes |
| RAY | 15/2 | bear/bear | 2.2739 | 2.2991 | +1.11% | no |
| VVV | 15/2 | bear/bear | 28.737 | 28.9276 | +0.66% | yes |
| QNT | 15/2 | bear/bear | 249.65 | 250.9896 | +0.54% | yes |
| TSLA | 15/2 | bull/bull | 331.82 | 331.8155 | -0.00% | yes |
| GOOGL | 15/2 | bear/bear | 334.05 | 334.0515 | +0.00% | yes |
| NVDA | 15/2 | bear/bear | 200.3 | 200.2989 | -0.00% | yes |
| SPCX | 15/2 | bull/bear | 124.71 | 173.6318 | +39.23% | no |
| MU | 15/2 | bear/bear | 1011.67 | 1011.6643 | -0.00% | yes |
| SNDK | 15/2 | bear/bear | 1448.48 | 1448.4798 | -0.00% | yes |
| BMNR | 15/2 | bear/bear | 25.45 | 25.7748 | +1.28% | no |
| MSTR | 15/2 | bear/bear | 162.71 | 162.712 | +0.00% | yes |
| CRCL | 15/2 | bear/bear | 94.02 | 93.998 | -0.02% | yes |
| INTC | 15/2 | bear/bear | 89.84 | 89.8373 | -0.00% | yes |
| MRVL | 15/2 | bear/bear | 232.76 | 232.7646 | +0.00% | yes |
| AMD | 15/2 | bear/bear | 588.49 | 588.4943 | +0.00% | yes |
| AMZN | 15/2 | bear/bear | 274.95 | 274.9495 | -0.00% | yes |
| META | 15/2 | bear/bear | 725.58 | 725.7546 | +0.02% | yes |
| BOT | 15/2 | bull/bear | 12.75 | 36.017 | +182.49% | no |
| STRC | 15/2 | bull/bull | 94.35 | 94.3654 | +0.02% | yes |
| PLTR | 15/2 | bear/bear | 206.45 | 206.4494 | -0.00% | yes |
| GOLD | 15/2 | bear/bear | 4423.5 | 4426.0994 | +0.06% | yes |
| SILVER | 15/2 | bear/bear | 64.07 | 61.886 | -3.41% | no |

## Alternate-feed diagnostics

| Asset | Alternate source | Trail | Error | Entry week matches? |
|---|---|---:|---:|---|
| XMR | kucoin USDT | 482.2695 | -0.53% | yes |
| ADA | binance USDT | 0.24656642 | +0.32% | yes |
| HYPE | kucoin USDT | 92.0879 | +0.18% | yes |
| RAY | binance USDT | 2.2866 | +0.56% | yes |

Alternate USDT venues are diagnostic proxies, not assumed identical to TradingView composite USD. Neither app provider defaults nor D1 are changed. Reproduce after the daily archive with `node --experimental-strip-types scripts/fetch-kk-november17-alternates.ts --fetch`, then `scripts/research-kk-november17-weekly.ts --search`. Weekly backtests use 52 periods/year, next-open execution, 5/15/30-bps costs, matched buy-and-hold and rolling four-year windows where available. No incomplete week enters the backtest or selects a parameter.
