import assert from "node:assert/strict";
import test from "node:test";
import { renderToStaticMarkup } from "react-dom/server";
import ChartExplorer from "../app/ChartExplorer";
import CalibrationPanel from "../app/CalibrationPanel";
import KKCalibrationWarning from "../app/KKCalibrationWarning";
import ResearchPanel from "../app/ResearchPanel";
import SignalReadiness from "../app/SignalReadiness";
import DailyConfirmation, { ruleLabel } from "../app/DailyConfirmation";
import SyncStatus from "../app/SyncStatus";
import MobileMatrix from "../app/MobileMatrix";
import AssetOverview from "../app/overview/AssetOverview";
import { OVERVIEW_ASSETS } from "../lib/asset-overview";
import { ASSETS } from "../lib/markets";
import { onRequestGet as dashboardHandler } from "../functions/api/v1/dashboard";
import { calculateIndicators, type Candle } from "../lib/regimes";
import { buildResearch } from "../lib/research";

test("daily confirmation UI shows a pending direction without replacing the official state", () => {
  const signal = calculateIndicators(Array.from({length:24},(_,i)=>({time:Date.UTC(2026,0,1)+i*86400000,open:i<20?100:140,high:i<20?101:141,low:i<20?99:139,close:i<20?100:140,volume:1,complete:true})),"1d",{indicatorIds:["kk_supertrend"],kkSupertrendAtrLength:3,kkSupertrendFactor:1})[0];
  assert.equal(signal.state,"bear");
  const html = renderToStaticMarkup(<DailyConfirmation signal={signal} />);
  assert.match(html,/Bullish 4\/5/);
  assert.match(html,/stays bearish/);
  assert.match(html,/failed confirmation resets/);
  assert.match(html,/Bullish 4\/5 completed closes · pending/);
  assert.doesNotMatch(html,/open candle/);
  const last=signal.overlays[0].points.at(-1)!.time;
  const withOpen=renderToStaticMarkup(<DailyConfirmation signal={signal} quote={{price:signal.values.supertrend!*1.1,time:last+86400000+60000}} />);
  assert.match(withOpen,/5\/5 including today&#x27;s open candle/);
  assert.match(withOpen,/signal waits for completed closes/);
  assert.match(ruleLabel(signal,{price:signal.values.supertrend!*1.1,time:last+86400000+60000}),/4\/5 completed closes · 1 more consecutive daily close beyond the held trail required.* · 5\/5 including today's open candle$/);
  assert.equal(ruleLabel(signal,null),signal.triggerLabel);
  assert.equal(renderToStaticMarkup(<DailyConfirmation signal={{...signal,confirmation:undefined}} />),"");
});
import RegimeDashboard from "../app/RegimeDashboard";
import StockDashboard from "../app/stocks/StockDashboard";
import CommodityDashboard from "../app/commodities/CommodityDashboard";

const candles: Candle[] = Array.from({ length: 300 }, (_, index) => ({ time: Date.UTC(2020, 0, 6) + index * 7 * 86_400_000, open: 100 + index, high: 110 + index, low: 95 + index, close: 102 + index, volume: 10, complete: true }));
const signals = calculateIndicators(candles, "1w", { asset: "sui" });
const selected = signals.find(item => item.id === "kk_supertrend")!;

test("chart exploration exposes range, log scale, pan, fullscreen and keyboard affordances", () => {
  const html = renderToStaticMarkup(<ChartExplorer candles={candles} selected={{ ...selected, flips: [] }} denomination="USD" timeframe="1w" theme="light" />);
  for (const text of ["6M", "1Y", "3Y", "All", "Zoom in", "Zoom out", "Log scale", "Drag to pan", "Fullscreen", "Previous flip", "Next flip", "Pan through historical candles", "120 of 300 candles"]) assert.ok(html.includes(text), text);
  assert.match(html, /aria-pressed="false"/);
  assert.match(html, /Use left and right arrow keys/);
});

test("KK weekly chart opens in the combined view and identifies the 200-day-driven range", () => {
  const daily = Array.from({ length: candles.length * 7 }, (_, index) => ({ ...candles[Math.floor(index / 7)], time: candles[0].time + index * 86_400_000 }));
  const weeklySignal = calculateIndicators(candles, "1w", { indicatorIds: ["kk_200_ma"] })[0];
  const html = renderToStaticMarkup(<ChartExplorer candles={candles} dailyCandles={daily} weeklyCandles={candles} selected={{ ...weeklySignal, flips: [] }} denomination="USD" timeframe="1w" theme="light" />);
  assert.match(html, /aria-pressed="true"[^>]*>Show both averages<\/button>/);
  assert.match(html, /completed weekly close above the 200-day SMA/);
  assert.match(html, /200-day line drives the colored range/);
  assert.match(html, /200-week line and status card/);
});

test("50/200 EMA chart explains the active daily or weekly close rule", () => {
  for (const timeframe of ["1d", "1w"] as const) {
    const signal = calculateIndicators(candles, timeframe, { indicatorIds: ["kk_50_200_ema"] })[0];
    const html = renderToStaticMarkup(<ChartExplorer candles={candles} selected={{ ...signal, flips: [] }} denomination="USD" timeframe={timeframe} theme="light" />);
    const unit = timeframe === "1w" ? "week" : "day";
    assert.ok(html.includes(`50-${unit} EMA`));
    assert.ok(html.includes(`200-${unit} EMA`));
    assert.ok(html.includes(`completed ${timeframe === "1w" ? "weekly" : "daily"} close is strictly above both`));
    assert.match(html, /if and only if/);
    assert.doesNotMatch(html, /Show both averages/);
  }
});

test("readiness has honest copy, not a neutral badge or invented test returns", () => {
  const html = renderToStaticMarkup(<SignalReadiness readiness={{ ready: false, availableCandles: 171, requiredCandles: 200, validStates: 0 }} lastFlip={null} timeframe="1w" market="crypto" />);
  assert.match(html, /Insufficient history/);
  assert.match(html, /171 \/ 200 weeks/);
  assert.match(html, /Not a neutral signal/);
});

test("calibration notebook exposes versioned evidence and the rule-based weekly preset", () => {
  const sui = renderToStaticMarkup(<CalibrationPanel asset="sui" timeframe="1w" values={selected.values} />);
  assert.match(sui, /Weekly rule 15\/2 · screenshot-checked · October 8/);
  assert.match(sui, /sui-weekly-supertrend\.png/);
  assert.match(sui, /Reference check passes/);
  assert.match(sui, /1\.0413/);
  assert.match(sui, /Weekly rule · October 8/);
  assert.match(sui, /Open calibration notebook/);
  assert.doesNotMatch(sui, /<details[^>]*\bopen=/);
  const stock = renderToStaticMarkup(<CalibrationPanel timeframe="1w" values={{ atrLength: 15, factor: 2 }} />);
  assert.match(stock, /Weekly rule 15\/2 · applied without calibration/);
  assert.match(stock, /applies ATR 15 \/ multiplier 2 without calibration/);
  assert.doesNotMatch(stock, /Reference check passes/);
  assert.doesNotMatch(stock, /<details[^>]*\bopen=/);
  const hype = renderToStaticMarkup(<CalibrationPanel asset="hype" timeframe="1w" values={{ atrLength: 15, factor: 2 }} />);
  assert.match(hype, /Weekly rule 15\/2 · screenshot-checked/);
  assert.match(hype, /KuCoin USDT/);
  assert.match(hype, /shorter history/);
  const calibratedStock = renderToStaticMarkup(<CalibrationPanel stock="tsla" timeframe="1w" values={{ atrLength: 15, factor: 2 }} />);
  assert.match(calibratedStock, /Weekly rule 15\/2 · screenshot-checked/);
  assert.match(calibratedStock, /383\.88/);
  assert.doesNotMatch(calibratedStock, /<details[^>]*\bopen=/);
  const spcx = renderToStaticMarkup(<CalibrationPanel stock="spcx" timeframe="1d" values={{ atrLength: 10, factor: 3 }} />);
  assert.match(spcx, /September daily screenshots were retired/);
  assert.doesNotMatch(spcx, /Ignored reference/);
  assert.doesNotMatch(spcx, /Archived reference check passes/);
});

test("September 28 notebook discloses timing differences and unresolved calibrations", () => {
  const intel = renderToStaticMarkup(<CalibrationPanel stock="intc" timeframe="1w" values={{ atrLength: 15, factor: 2 }} />);
  assert.match(intel, /timing difference/);
  assert.match(intel, /preceding completed week/);
  assert.match(intel, /live model still includes every completed week/);
  assert.match(intel, /Source chart at/);
  for (const timeframe of ["1d", "1w"] as const) {
    const bot = renderToStaticMarkup(<CalibrationPanel stock="bot" timeframe={timeframe} values={timeframe === "1w" ? { atrLength: 15, factor: 2 } : { atrLength: 10, factor: 3 }} />);
    assert.match(bot, timeframe === "1w" ? /screenshot unresolved/ : /calibration unresolved/);
    assert.doesNotMatch(bot, /Reference check passes/);
  }
  const quant = renderToStaticMarkup(<CalibrationPanel asset="qnt" timeframe="1d" values={{ atrLength: 50, factor: 4 }} />);
  assert.match(quant, /Daily October fit/);
  assert.match(quant, /reviewed October 19/);
  assert.match(quant, /Daily charts · October 3, 5, 9, 12, 16 and 19/);
  assert.match(quant, /chart Bearish 5\/5, model 4 completed/);
  assert.match(quant, /trail holds while a reversal is pending/);
  assert.match(quant, /September daily screenshots were retired/);
  assert.doesNotMatch(quant, /Video reference · September 28/);
  const quantWeekly = renderToStaticMarkup(<CalibrationPanel asset="qnt" timeframe="1w" values={{ atrLength: 15, factor: 2 }} />);
  assert.match(quantWeekly, /Video reference · September 28 · weekly/);
  assert.match(quantWeekly, /Coinbase USD proxy/);
  assert.doesNotMatch(quantWeekly, /September daily screenshots were retired/);
});

test("KK confidence warnings distinguish timeframes and never label other indicators", () => {
  // October 19: tier-rule coins are low-confidence, unfitted markets (including kept ZEC/SUI) unreliable, October fits carry no warning.
  for (const asset of ["jup", "ada"]) {
    const html = renderToStaticMarkup(<KKCalibrationWarning asset={asset} timeframe="1d" />);
    assert.match(html, /Low-confidence KK calibration/);
    assert.match(html, /Treat this KK signal as unverified/);
  }
  for (const asset of ["tsla", "spcx", "zec", "sui"]) assert.match(renderToStaticMarkup(<KKCalibrationWarning asset={asset} timeframe="1d" />), /Unreliable KK calibration/);
  for (const asset of ["strc", "crcl", "qnt", "link", "nvda", "gold", "silver"]) assert.equal(renderToStaticMarkup(<KKCalibrationWarning asset={asset} timeframe="1d" />), "");
  for (const timeframe of ["1d", "1w"] as const) assert.match(renderToStaticMarkup(<KKCalibrationWarning asset="bot" timeframe={timeframe} />), /Unreliable KK calibration/);
  assert.match(renderToStaticMarkup(<KKCalibrationWarning asset="intc" timeframe="1w" />), /KK timing mismatch/);
  // STRC has no weekly screenshot; the weekly class rule needs no warning.
  assert.equal(renderToStaticMarkup(<KKCalibrationWarning asset="strc" timeframe="1w" />), "");
  assert.equal(renderToStaticMarkup(<KKCalibrationWarning asset="crcl" timeframe="1w" />), "");
  assert.equal(renderToStaticMarkup(<KKCalibrationWarning asset="bot" timeframe="1d" indicator="supertrend" />), "");
  const overview = renderToStaticMarkup(<AssetOverview />);
  for (const symbol of ["JUP", "ADA", "ZEC", "TSLA", "SPCX", "BOT"]) {
    const row = overview.split("<tr").find(row => row.includes(`<strong>${symbol}</strong>`));
    assert.ok(row?.includes("kk-reliability-badge"), `${symbol} must be flagged before history loads`);
  }
});

test("research renders matched dates, benchmark, costs, curves, ledger and full windows", () => {
  const research = buildResearch(candles, signals, selected.id, "1w");
  const html = renderToStaticMarkup(<ResearchPanel research={research} selectedName={selected.shortName} />);
  for (const text of ["COMMON DATES", "15 bps", "5 / 15 / 30", "BUY-AND-HOLD", "Growth and drawdown", "Execution ledger", "ROLLING FOUR-YEAR", "overlap"]) assert.ok(html.includes(text), text);
  assert.match(html, /data-label="CAGR"/);
  assert.match(html, /<details/);
  for (const text of ["FLIP SCORECARD", "How good are the buy and sell flips?", "13 weeks", "all horizons and completed regimes"]) assert.ok(html.includes(text), text);
  assert.match(html, /data-label="Buys right"/);
  assert.equal((html.match(/data-label="Buys right"/g) ?? []).length, research.scorecards.length);
  // Hit rates sit beside their base rate, interval and bull-minus-bear spread; nothing is presented as a ranking.
  for (const label of ["Buys vs random", "Sells vs random", "Bull − bear / yr"]) assert.equal((html.match(new RegExp(`data-label="${label}"`, "g")) ?? []).length, research.scorecards.length, label);
  assert.equal((html.match(/class="scorecard-range"/g) ?? []).length, 2 * research.scorecards.length);
  assert.match(html, /listed in menu order, not ranked/i);
  assert.doesNotMatch(html, /Ranked by/);
  const unavailable = buildResearch(candles.slice(0, 5), calculateIndicators(candles.slice(0, 5), "1w"), "ichimoku", "1w");
  const empty = renderToStaticMarkup(<ResearchPanel research={unavailable} selectedName="Ichimoku" />);
  assert.match(empty, /No allocation backtest/);
  assert.doesNotMatch(empty, /Execution ledger/);
});

test("both labs keep distinct controls with accessible timeframes and non-polling update actions", () => {
  const crypto = renderToStaticMarkup(<RegimeDashboard />);
  assert.match(crypto, /Market source/);
  assert.match(crypto, /Check for updates/);
  assert.match(crypto, /CURRENT BTC QUOTE/);
  assert.doesNotMatch(crypto, /LIVE BTC SPOT/);
  assert.match(crypto, /aria-pressed="true"/);
  assert.doesNotMatch(crypto, /KK watchlist|Pin current market|Check watchlist/);
  assert.match(crypto, /href="\/overview\/"/);
  for (const asset of ASSETS) assert.ok(crypto.includes(`value="${asset.id}"`), asset.id);
  const stock = renderToStaticMarkup(<StockDashboard />);
  assert.match(stock, /Yahoo Finance/);
  assert.match(stock, /Check for updates/);
  assert.match(stock, /Stocks/);
  assert.doesNotMatch(stock, /Market source|Tiingo|Binance|Kraken|CONFIRMATION CLOCK · UTC/);
  assert.doesNotMatch(stock, /KK watchlist|Pin current market|Check watchlist/);
  assert.match(stock, /href="\/overview\/"/);
});

test("commodity lab is distinct, clearly labelled futures, with accessible controls and shared status UI", () => {
  const html = renderToStaticMarkup(<CommodityDashboard />);
  for (const text of ["Gold futures", "Silver futures", "GC=F", "SI=F", "Futures, not spot", "USD per troy ounce", "Weekly rule 15/2 · screenshot-checked · October 8", "Check for updates", "CONFIRMATION CLOCK", "DATA SNAPSHOT", "FUTURES QUOTE", "not exchange settlement"]) assert.ok(html.includes(text), text);
  assert.doesNotMatch(html, /NASDAQ|XNAS|Tiingo|Market source|Binance|Kraken|ADJUSTED CLOSE/);
  assert.match(html, /aria-pressed="true"/);
  assert.match(html, /href="\/commodities\/" aria-current="page"/);
});

test("metals and Bitmine notebooks disclose approximate fits and keep daily calibration separate", () => {
  for (const commodity of ["gold", "silver"] as const) {
    const weekly = renderToStaticMarkup(<CalibrationPanel commodity={commodity} timeframe="1w" values={{ atrLength: 10, factor: 2 }} />);
    assert.match(weekly, /Approximate feed-specific fit/);
    assert.ok(weekly.includes(`${commodity}.jpeg`));
    assert.match(weekly, /back-adjusted/);
    assert.doesNotMatch(weekly, /<details[^>]*\bopen=/);
    const daily = renderToStaticMarkup(<CalibrationPanel commodity={commodity} timeframe="1d" values={commodity === "gold" ? { atrLength: 40, factor: 4.5 } : { atrLength: 120, factor: 5.5 }} />);
    // October 19: gold (40/4.5) and silver (120/5.5) fit all their October charts.
    assert.match(daily, /Daily October fit.*October 19/);
    assert.match(daily, /Printed last-flip date/);
    assert.match(daily, /Model confirmation/);
    assert.match(daily, /does not validate this daily preset/);
  }
  const bmnr = renderToStaticMarkup(<CalibrationPanel stock="bmnr" timeframe="1w" values={{ atrLength: 15, factor: 2 }} />);
  assert.match(bmnr, /bitmine.jpeg/);
  assert.match(bmnr, /four-year tests are unavailable/);
  assert.doesNotMatch(bmnr, /<details[^>]*\bopen=/);
});

test("overview shows all assets crypto first, one global indicator selector and no pinning", () => {
  const html = renderToStaticMarkup(<AssetOverview />);
  assert.ok(html.indexOf('id="overview-crypto"') < html.indexOf('id="overview-stock"'));
  assert.ok(html.indexOf('id="overview-stock"') < html.indexOf('id="overview-commodity"'));
  for (const asset of OVERVIEW_ASSETS) assert.ok(html.includes(`<strong>${asset.symbol}</strong>`), asset.symbol);
  assert.equal((html.match(/<select/g) ?? []).length, 1);
  assert.match(html, /Indicator for all assets/);
  assert.match(html, /Suggested candles/);
  assert.match(html, /Weekly · 1W/);
  assert.match(html, /For KK Supertrend; details by asset class below/);
  assert.equal((html.match(/Suggested candles ·/g) ?? []).length, 3);
  assert.match(html, /Check all assets/);
  assert.match(html, /No automatic polling/);
  assert.match(html, /Changing the indicator does not fetch data/);
  assert.match(html, /value="mayer"/);
  assert.match(html, /value="kk_200_ma"/);
  assert.match(html, /value="kk_50_200_ema"/);
  assert.doesNotMatch(html, /Pin current market|KK watchlist/);
});

test("mobile model rows expand and sync failures remain visible", () => {
  const mobile = renderToStaticMarkup(<MobileMatrix rows={[{ ...selected, dailyState: null, weeklyState: "bull", nextCondition: "Below $1.00" }]} selectedId={selected.id} onSelect={() => {}} />);
  assert.match(mobile, /<details/);
  assert.match(mobile, /View KK Supertrend chart/);
  const failed = renderToStaticMarkup(<SyncStatus status="failed" isCurrent={true} hasHistory={true} onRefresh={() => {}} />);
  assert.match(failed, /Update failed/);
  assert.doesNotMatch(failed, /Up to date/);
});

test("HYPE dashboard serves validated short weekly history without lowering other assets' gates", async () => {
  const source = "kraken", asset = "hype";
  const db = { prepare(sql: string) { return { bind(...args: unknown[]) { return {
    async first() { const weekly = args[2] === "1w"; return { market: "HYPE/USD", retrieved_at: "2026-09-08T10:00:00Z", checksum: "fixture", warning: null, first_candle: Date.UTC(2026, 1, 2), last_candle: Date.UTC(2026, 7, 31), candle_count: weekly ? 31 : 223 }; },
    async all() {
      if (sql.startsWith("SELECT source")) { assert.deepEqual(args, [asset, 200, 26]); return { results: [{ source }], success: true }; }
      const weekly = args[2] === "1w";
      return { results: Array.from({ length: weekly ? 31 : 223 }, (_, i) => ({ time: Date.UTC(2026, 1, 2) + i * 86_400_000 * (weekly ? 7 : 1), open: 20, high: 22, low: 19, close: 21, volume: 10, complete: 1 })), success: true };
    },
  }; } }; } };
  const response = await dashboardHandler({ request: new Request("https://test.invalid/api/v1/dashboard?asset=hype&source=kraken"), env: { REGIME_DB: db as never }, next: async () => new Response(), waitUntil() {} });
  assert.equal(response.status, 200);
  const body = await response.json();
  assert.equal(body.daily.asset, "hype");
  assert.equal(body.daily.candles.length, 223);
  assert.equal(body.weekly.candles.length, 31);
  assert.equal(body.weekly.demo, false);
  assert.deepEqual(body.sources.map((item: { id: string }) => item.id), ["kraken"]);
});
