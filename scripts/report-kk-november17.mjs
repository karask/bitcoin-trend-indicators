import fs from "node:fs";
const root = "research/kk-2026-11-17";
const read = file => JSON.parse(fs.readFileSync(file, "utf8"));
const daily = read(`${root}/daily/review.json`), weekly = read(`${root}/weekly/review.json`);
const previous = Object.fromEntries(["daily", "weekly"].map(frame => [frame, read(`research/kk-2026-10-27/${frame}/observations.json`).charts]));
const last = r => (r.applied?.checks ?? r.checks).at(-1);
const oldLast = r => r.current.checks.at(-1);
const fits = c => c.state === c.targetState && Math.abs(c.errorPct) < 1;
const num = n => n < .0001 ? n.toPrecision(8) : n < 1 ? n.toFixed(8).replace(/0+$/, "") : n.toFixed(4).replace(/0+$/, "").replace(/\.$/, "");
const pct = n => `${n >= 0 ? "+" : ""}${n.toFixed(2)}%`;
const pair = p => `${p.atrLength}/${p.factor}`;
const dChanges = daily.filter(r => previous.daily.find(p => p.asset === r.asset).targetState !== r.targetState);
const wChanges = weekly.rows.filter(r => previous.weekly.find(p => p.asset === r.asset).targetState !== r.targetState);
const bestWeekly = weekly.rows.filter(r => fits(last(r)) || r.alternateFeeds.some(a => fits(a.check))).length;
const bnb = daily.find(r => r.asset === "bnb");
const bnbAfter = bnb.applied;
const info = [
  "Source: the two `TradingView-MoneyLine-39-…-2026-11-17.zip` archives in Downloads. **39 daily + 39 weekly charts**, each with 20 crypto, 17 stocks and 2 COMEX futures. All primary Trend/Next Flip numbers were readable; none skipped and no new assets were required. Archive and individual image SHA-256s are in observations.json.", "",
  "Only **KK Supertrend** is calibrated. **One applied change: BNB daily 100/4 → 30/4.** All weekly presets, other daily presets, the five-close/reset rule, standard SuperTrend, other indicators, provider defaults and production D1 remain unchanged. Older uncommitted overview/component edits were preserved. No commit, push or deployment was requested or performed in this review.", "",
];
const newFlipTable = rows => ["| Asset | Preset | Chart state | Printed entry date | Chart trail | App trail | Error | Date/week matches? |", "|---|---|---|---|---:|---:|---:|---|", ...rows.map(r => { const c = last(r); return `| ${r.asset.toUpperCase()} | ${pair(r.appliedPreset ?? r.preset)} | ${c.targetState} | ${c.targetLastFlip} | ${num(c.target)} | ${num(c.value)} | ${pct(c.errorPct)} | ${c.flipWeekMatches ?? c.flipDateMatches ? "yes" : "no"} |`; })];
const pending = daily.filter(r => last(r).chartPendingCount);
const dLines = ["# Daily KK Supertrend — 17 November 2026", "", ...info,
  "## Time alignment", "",
  "Captured **16 November 23:36–23:44 UTC**, already 17 November in Athens. Crypto uses completed bars through **15 November**; its 16 November bar was still open. Stocks include the completed **16 November** regular session, not post-market prices as another candle. Gold/silver's 16 November COMEX session had closed; their new 17 November session was forming and is excluded. The strict application futures cutoff was still 13 November before midnight; a separate diagnostic records that policy instead of fitting it away.", "",
  "## Applied BNB calibration", "",
  "**ATR length 100 → 30; multiplier remains 4. Weekly stays 10/2.** 30/4 is already used by XMR, so this removes a unique pair rather than creating a new family. It is the best fully consistent half-step candidate in the bounded search, not a claim that these are the private indicator's actual settings.", "",
  "| Check | Previous 100/4 | Applied 30/4 | Screenshot |", "|---|---:|---:|---:|",
  `| Latest bearish trail | ${num(oldLast(bnb).value)} (${pct(oldLast(bnb).errorPct)}) | ${num(last(bnb).value)} (${pct(last(bnb).errorPct)}) | ${num(bnb.target)} |`,
  `| Worst state/level error across ten dated batches | ${bnb.current.maxErrorPct.toFixed(2)}% | ${bnbAfter.maxErrorPct.toFixed(2)}% | research tolerance 1% |`,
  "| Available printed flip dates and counters | match | match | latest flip labelled 10 November |", "",
  "Reducing the ATR length makes volatility memory more responsive. The multiplier/distance scale is unchanged. Here the resulting bearish trail rises from 675.04 to 681.17, closer to 683.41; a shorter ATR does **not** universally raise or lower the line because volatility and the ratchet path matter. The app confirms the reversal on the completed 9 November candle; the screenshot labels the following 10 November candle. All ten recorded states and levels, all recorded pending counts and all available printed flip dates pass. Some early references have no printed date and are not invented.", "",
  "The calibration notebook now records this BNB change and ten dated readings; older evidence retains its own historical preset. All other daily settings stay as they were.", "",
  "## Overall result — discrepancies remain", "",
  `- Latest official states match **${daily.filter(r => last(r).state === r.targetState).length}/39**. Wrong-state cases: **${daily.filter(r => last(r).state !== r.targetState).map(r => r.asset.toUpperCase()).join(", ")}**. TSLA now agrees in state and current trail, but its historical flip still does not.`,
  `- Before the BNB refit, **${daily.filter(r => fits(oldLast(r))).length}/39** latest state/level readings were within 1%; after it, **${daily.filter(r => fits(last(r))).length}/39**. The 27 October batch had 23/39. This batch exposes many new opposite-regime trails rather than simply rechecking long-held bullish levels.`,
  `- Across all available observations in ten batches (3, 5, 9, 12, 16, 19, 22, 24, 27 October; 17 November), **${daily.filter(r => r.applied.levelFits).length}/39** applied presets keep state and trail within 1%. LINK and the metals have nine observations, other assets ten. Only **${daily.filter(r => r.applied.levelFits && r.applied.allPendingMatch && r.applied.allFlipDatesMatch).length}/39** also match all scored counters and accepted date alignment (BNB, AMZN, STRC).`,
  `- The screenshots show **${dChanges.length} new daily bearish regimes** since 27 October. All are bearish in the app too, but several flipped too early or have incorrect new trails. Correct state alone is not full calibration.`, "",
  "## Newly printed daily bearish regimes", "", ...newFlipTable(dChanges), "",
  "Dates are checked against the actual completed confirmation bar and the following bar/session, recorded separately in review.json. In particular BTC's model entry is 27 October while the screenshot says 3 November; a small current level error does not erase that earlier timing discrepancy.", "",
  "## Pending counts and chart inconsistencies", "",
  "| Asset | Chart bearish counter | App completed count | App count at capture | Chart/app state |", "|---|---:|---:|---:|---|",
  ...pending.map(r => { const c = last(r); return `| ${r.asset.toUpperCase()} | ${c.chartPendingCount}/5 | ${c.confirmationCount}/5 | ${c.asCapturedCount}/5 | ${c.targetState}/${c.state} |`; }), "",
  "Only XMR's printed counter matches: two completed closes plus the forming 16 November candle = 3/5. BONK's counter cannot match while the app is already bearish. CRCL's app trail is slightly lower (57.336 vs 57.74), so the 57.65 completed close starts a chart counter but not an app counter. BOT remains a wrong-state initialization/history case.", "",
  "**MSTR is a special unresolved boundary case.** The screenshot still says BULLISH with Bearish 5/5 after the US regular session has closed. Do not explain this as an open crypto candle or invent a sixth-close rule. The app had already flipped on 13 November because its trail path counted earlier closes; replaying only through the preceding 13 November session remains bearish, so merely dropping Monday does not resolve it. A separate previous-session-plus-plotted-bar diagnostic is retained for every stock, but is not adopted as a production rule.", "",
  "## Candidate decisions and pattern recognition", "",
  "The production engine replays each candidate against each observation's own dated archive, not today's full history. The coarse grid uses 26 sampled ATR lengths 5–200 and factors 1.5–8 in 0.5 steps (364 combinations/asset). Cases needing review get 44 sampled lengths with factors 1.5–9 in 0.1 steps. This is a bounded search, not proof that no setting or other formula exists. Retained candidates are verified with the authoritative engine and never selected by backtest profitability.", "",
  "- **BNB 30/4:** the sole applied update. It reuses an existing pair and passes every recorded constraint across both regimes.",
  "- **DOT 15/3.5** fits all levels very closely, and **ETH 90/4**, **ATOM 15/4.6** and **MU 12/5.5** improve levels too. They do not reproduce all earlier printed flip dates (and some require new pairs). Do not represent them as fully recovered configurations or overwrite settings solely for today's level.",
  "- **HYPE 5/4.2, VVV 20/3.6 and XMR 27/3.9** are fully consistent fine-grid hypotheses; they add arbitrary decimal exceptions. They are not applied under the compact-family preference. HYPE's Kraken history is also short and differs from the composite chart's earlier history.",
  "- **SOL, LINK, SUI, JUP, OP, BONK, ADA, AVAX, RAY, QNT, SNDK, BMNR, MSTR, INTC, MRVL, META, PLTR and the IPO cases** still have unresolved level/state/history/date combinations. More multiplier exceptions do not establish the private post-flip/reset mechanism. NVDA (+1.02%) and AMD (−1.07%) are near the arbitrary tolerance boundary, not reasons for micro-adjustments.",
  "- **Metals:** the screenshots visibly enable B-ADJ, so TradingView's back-adjusted continuous GC1!/SI1! series is not guaranteed equivalent to Yahoo GC=F/SI=F. Gold is nevertheless close (−0.12% daily); silver remains +3.14%. Do not tune ATR against a contract-construction mismatch.",
  "- **No new daily market-cap tiers are supported.** Crypto, stocks and commodities remain separate groups. BNB's reuse of XMR's pair is a simplification, not evidence that their very different caps belong to one new tier. Current evidence points to regime/initialization differences as well as feed differences, not a defensible small/mid/large-cap cutoff.", "",
  "Useful next evidence is the MoneyLine Inputs/settings and version for one problematic asset (SOL, OP, QNT or MSTR), including any separate bull/bear factor, smoothing, warm-up and post-flip reset controls. We do not infer an algorithm change from screenshots alone.", "",
  "## All 39 applied daily presets", "",
  "| Asset | Before → applied | Chart/app state | Chart trail | App trail | Error | Chart entry / model entry |", "|---|---|---|---:|---:|---:|---|",
  ...daily.map(r => { const c = last(r); return `| ${r.asset.toUpperCase()} | ${pair(r.preset)} → ${pair(r.appliedPreset)} | ${c.targetState}/${c.state} | ${num(r.target)} | ${num(c.value)} | ${pct(c.errorPct)} | ${c.targetLastFlip ?? "unknown"} / ${c.nextBarFlip ?? "not available"} |`; }), "",
  "## Futures availability and reproducibility", "",
  "| Asset | Closed 16 Nov trail | Strict app cutoff | Strict app trail |", "|---|---:|---|---:|",
  ...daily.filter(r => r.availabilityComparison).map(r => `| ${r.asset.toUpperCase()} | ${num(last(r).value)} | ${r.availabilityComparison.through} | ${num(r.availabilityComparison.value)} |`), "",
  "The downloaded fixtures extend the 27 October archives with only overlapping missing tails. Requests are sequential and paced; no D1, schema, seed or refresh-worker write occurs. All 40 fixtures passed the existing OHLC/session-quality checks; fetch-failures.json is empty. Both frames share these daily downloads. Four alternate-feed tails are fetched separately for known venue checks, not 39 full histories per timeframe.", "",
  "Backtests for the old and applied BNB settings retain next-session-open execution, 5/15/30-bps costs, matched buy-and-hold windows, 365 daily periods/year for crypto and 252 for stocks/futures, plus rolling four-year tests where history permits. Neither the forming capture candle nor future execution prices enter them. The refit is based on screenshot consistency, not profitability.", "",
  "Reproduce: extract the ZIPs to sibling `daily` and `weekly` folders; run `scripts/fetch-kk-november17.ts --fetch`; `scripts/archive-kk-november17.ts --images-root=<parent>`; `scripts/research-kk-november17-daily.ts --search` with `node --experimental-strip-types`; then `node scripts/report-kk-november17.mjs`. The pre-review baseline is pinned even after the BNB change, and older reports/fixtures are not rewritten.", "",
];
const wLines = ["# Weekly KK Supertrend — 17 November 2026", "", ...info,
  "## Time alignment", "",
  "Captured from **16 November 23:44 UTC to 17 November 00:05 UTC**. The last completed Monday-based week starts **9 November**: crypto through Sunday 15 November and stocks/COMEX through Friday 13 November. The week starting 16 November is incomplete on both sides of midnight and is excluded. Full archived history warms up ATR, not only the visible two years.", "",
  "## Result: keep the compact weekly rule", "",
  "**No weekly changes:** BTC 10/3; ETH/SOL/BNB 10/2; other crypto, every stock and both futures 15/2. The large-cap grouping uses the existing registry's approximately $50B boundary; it was not remeasured or proved universal by this batch.", "",
  `- App-feed state and level within 1%: **${weekly.rows.filter(r => fits(last(r))).length}/39** (previous batch 33/39). With the diagnostic Binance RAY feed: **${bestWeekly}/39**.`,
  `- Correct state: **${weekly.rows.filter(r => last(r).state === r.targetState).length}/39**. SPCX and BOT remain the wrong-state short-IPO cases.`,
  `- Flip entry-week matches: **${weekly.rows.filter(r => last(r).flipWeekMatches).length}/39**, or 35/39 with Binance RAY.`,
  `- There are **${wChanges.length} new official regimes** since the 27 October charts: **21 bearish flips and TSLA bullish**. Unchanged parameters match both state and new trail within 1% for **${wChanges.filter(r => fits(last(r))).length}/22** on app feeds, or **21/22** with Binance RAY. BMNR is the remaining new-flip mismatch due to its limited history.`, "",
  "This is stronger weekly evidence than repeated unchanged trails: the same compact rule survives many opposite-regime band initializations. It still is not a recovery of every private implementation detail or IPO seed rule.", "",
  "## All newly printed weekly regimes", "", ...newFlipTable(wChanges), "",
  "For crypto and stocks, chart Last Flip Date is the entry week after the completed signal week; COMEX uses a Sunday label normalized to the following Monday. BTC's new entry label is 16 November, confirmed on the completed 9 November week—not on the still-open 16 November week.", "",
  "## Remaining discrepancies", "",
  "- **RAY:** Kraken +1.11% and a different flip week; Binance +0.56% and the correct 2 November entry week. No parameter or production-source change needed.",
  "- **SPCX/BOT:** new listings still lack the private chart's warm-up/initial regime behaviour. Standard 15/2 remains bearish while the screenshots are bullish. Reusing the earlier IPO seed hypothesis is not silently promoted into production.",
  "- **BMNR:** now bearish on both, but model 25.7748 vs chart 25.45 (+1.28%) and a different entry week. Yahoo starts at the June 2025 uplisting and omits earlier OTC history; altering its multiplier would confound seed history with settings.",
  "- **Silver:** Yahoo 61.8860 vs chart 64.070 (−3.41%) and the old flip date remain different. The screenshot's B-ADJ back-adjusted SI1! and Yahoo SI=F are not the same guaranteed roll construction. Gold remains close: 4426.0994 vs 4423.5 (+0.06%).",
  "- XMR is within 0.89% on Kraken and 0.53% on KuCoin with the same 15/2. ADA and HYPE's new bearish flip weeks now agree on app feeds; that does not retroactively remove their earlier bullish flip-history mismatches.", "",
  "**Internal screenshot inconsistency:** MSTR and CRCL's primary Trend/Next Flip/Last Flip Date say bearish from 16 November, while their embedded Weekly rows still say bullish. This review scores the primary fields and records the lagging embedded rows; it does not invent confirmation rules to make contradictory fields identical.", "",
  "## Class-wide parameter search", "",
  "A shared grid tests nine ATR lengths (5, 10, 12, 14, 15, 16, 20, 25, 30) and nine factors (1–5 by 0.5): 81 common settings. Each match must pass state, level within 1%, and entry week in all four scored weekly batches (16, 19, 27 October; 17 November). This stricter historical score is not the latest level-only coverage above.", "",
  "| Group | Best tested shared pair | Assets passing all four batches | Next pair | Assets |", "|---|---|---:|---|---:|",
  ...weekly.familySearch.groups.map(g => `| ${g.assetClass === "crypto" ? "Crypto in 15/2 tier (16)" : g.assetClass === "stock" ? "Stocks (17)" : "Metals (2)"} | ${g.ranking[0]?.preset ?? "none"} | ${g.ranking[0]?.matches ?? 0} | ${g.ranking[1]?.preset ?? "none"} | ${g.ranking[1]?.matches ?? 0} |`), "",
  "The 15/2 shared family remains strongest for other crypto and stocks; many futures settings tie on gold and none resolves silver. There is no new defensible mid/small-cap split, and two metals do not define a market-cap pattern. Daily remains an independent exercise.", "",
  "## All 39 weekly readings", "",
  "| Asset | ATR/factor | Chart/app state | Chart trail | App trail | Error | Entry-week matches? |", "|---|---|---|---:|---:|---:|---|",
  ...weekly.rows.map(r => { const c = last(r); return `| ${r.asset.toUpperCase()} | ${pair(r.preset)} | ${c.targetState}/${c.state} | ${num(c.target)} | ${num(c.value)} | ${pct(c.errorPct)} | ${c.flipWeekMatches ? "yes" : "no"} |`; }), "",
  "## Alternate-feed diagnostics", "",
  "| Asset | Alternate source | Trail | Error | Entry week matches? |", "|---|---|---:|---:|---|",
  ...weekly.rows.flatMap(r => r.alternateFeeds.map(a => `| ${r.asset.toUpperCase()} | ${a.source} USDT | ${num(a.check.value)} | ${pct(a.check.errorPct)} | ${a.check.flipWeekMatches ? "yes" : "no"} |`)), "",
  "Alternate USDT venues are diagnostic proxies, not assumed identical to TradingView composite USD. Neither app provider defaults nor D1 are changed. Reproduce after the daily archive with `node --experimental-strip-types scripts/fetch-kk-november17-alternates.ts --fetch`, then `scripts/research-kk-november17-weekly.ts --search`. Weekly backtests use 52 periods/year, next-open execution, 5/15/30-bps costs, matched buy-and-hold and rolling four-year windows where available. No incomplete week enters the backtest or selects a parameter.", "",
];
const summary = ["# KK Supertrend calibration — 17 November 2026", "", ...info,
  "## Applied change", "",
  "**BNB daily: 100/4 → 30/4.** Latest trail **675.04 → 681.17**, screenshot **683.41**: error improves **−1.22% → −0.33%**. Across ten dated batches, worst state/level error falls to **0.60%**; recorded confirmation counts and available flip dates match. It reuses XMR's pair. BNB weekly remains 10/2. A shorter ATR responds faster to recent volatility; the multiplier remains 4.", "",
  "## Main findings", "",
  `- **Weekly:** unchanged compact rule matches ${weekly.rows.filter(r => fits(last(r))).length}/39 state/level readings within 1%, or ${bestWeekly}/39 with diagnostic Binance RAY. There are 22 new regimes (21 bearish, TSLA bullish); 21/22 fit with a matching feed. This strengthens the weekly family, not a new cap threshold.`,
  `- **Daily:** after the BNB change, ${daily.filter(r => fits(last(r))).length}/39 latest state/level readings are within 1%, and ${daily.filter(r => last(r).state === r.targetState).length}/39 states agree. Many new bearish trails expose unresolved post-flip behaviour. Do not read this review as full daily calibration.`,
  "- **Ambiguities disclosed:** daily MSTR says bullish with bearish 5/5 after the regular close; weekly MSTR/CRCL have lagging embedded Weekly rows inconsistent with their bearish primary fields. No sixth-close or new reset rule is inferred.",
  "- **Metals:** these are B-ADJ COMEX futures, not spot. Gold matches closely on both frames; silver's continuous-contract mismatch is not fitted away with arbitrary multipliers.", "",
  "[Detailed daily report and all presets](daily/REPORT.md) · [Detailed weekly report and all presets](weekly/REPORT.md)", "",
  "The observation cutoffs are 15 November for daily crypto, 16 November for completed stock/COMEX daily sessions, and the week starting 9 November for weekly. Forming candles are only counter diagnostics, never official signals or backtest inputs. Captures are dated research, not live 17 November signals.", "",
  "## Verification", "",
  "Passed: nine new research regression tests; all 30 TypeScript test files and 15 component tests; TypeScript; lint; Next/Cloudflare Pages build; both rendered-shell/static-asset checks; git diff --check. Tests pin old historical presets when replaying earlier reviews, so BNB's old evidence is not silently rewritten. They also verify that every non-KK BNB indicator is unchanged, partial candles do not repaint KK, weekly presets stay fixed, and next-open execution/costs/annualization remain intact.", "",
  "The BNB update is local and verified, not committed or deployed. No production database, seed, scheduled refresh Worker, authentication or data-source default was changed.", "",
];
fs.writeFileSync(`${root}/daily/REPORT.md`, dLines.join("\n"));
fs.writeFileSync(`${root}/weekly/REPORT.md`, wLines.join("\n"));
fs.writeFileSync(`${root}/REPORT.md`, summary.join("\n"));
console.log("Wrote November 17 reports.");
