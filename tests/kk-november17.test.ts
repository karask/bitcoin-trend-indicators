import assert from "node:assert/strict";
import test from "node:test";
import { existsSync, readFileSync } from "node:fs";
import { createHash } from "node:crypto";
import { aggregateWeekly } from "../lib/market-data.ts";
import { aggregateStockWeeks } from "../lib/stocks.ts";
import { aggregateCommodityWeeks } from "../lib/commodities.ts";
import { backtestDetail, calculateIndicators, kkSupertrendPreset, type Candle, type IndicatorCalculationOptions, type KkPreset } from "../lib/regimes.ts";
import { openCandleConfirmationCount } from "../lib/kk-confirmation.ts";
import { calibrationStatus, KK_CALIBRATION_VERSION } from "../lib/kk-calibration.ts";
import { KK_NOVEMBER17_BNB } from "../lib/kk-november17-evidence.ts";

const root = "research/kk-2026-11-17", DAY = 86_400_000;
const file = (path: string) => new URL(`../${path}`, import.meta.url);
const read = (path: string) => JSON.parse(readFileSync(file(path), "utf8"));
const sha = (bytes: Buffer) => createHash("sha256").update(bytes).digest("hex");
const day = (time: number | null) => time == null ? null : new Date(time).toISOString().slice(0, 10);
type Check = { date: string; fixture: string; through: string; throughWeek: string; target: number; targetState: string; value: number; state: string; errorPct: number; lastFlip: string | null; nextBarFlip: string | null; lastFlipWeek: string | null; flipWeekMatches: boolean; confirmationCount: number; asCapturedCount: number; chartPendingCount: number };
type Score = KkPreset & { checks: Check[]; levelFits: boolean; allPendingMatch: boolean; allFlipDatesMatch: boolean; maxErrorPct: number | null };
type Row = { asset: string; assetClass: "crypto" | "stock" | "commodity"; fixture: string; fixtureSha256: string; preset: KkPreset; appliedPreset: KkPreset; applied: Score; current: Score; checks: Check[]; candidates: Score[]; fineConsistent: Score[]; alternateFeeds: { fixtureSha256: string; check: Check }[]; availabilityComparison: { through: string; value: number } | null; plottedSessionDiagnostic: { through: string; state: string } | null; backtests: { preset: KkPreset; periodsPerYear: number; costs: { costBps: number; totalReturn: number; start: number; end: number }[]; buyAndHold: { start: number; end: number } | null; rolling: unknown[] }[]; backtest: { periodsPerYear: number; costs: { costBps: number }[] } };
const daily = read(`${root}/daily/review.json`) as Row[], weekly = read(`${root}/weekly/review.json`).rows as Row[];
const options = (r: Row) => (r.assetClass === "crypto" ? { asset: r.asset } : r.assetClass === "stock" ? { market: "equity", stock: r.asset } : { market: "commodity", commodity: r.asset }) as IndicatorCalculationOptions;
const fits = (c: Check) => c.state === c.targetState && Math.abs(c.errorPct) < 1;
const latest = (r: Row) => (r.applied?.checks ?? r.checks).at(-1)!;

test("the two ZIP archives identify 78 readable charts and correctly dated completed histories", () => {
  assert.deepEqual(read(`${root}/daily/fetch-failures.json`), []);
  for (const [frame, rows] of [["daily", daily], ["weekly", weekly]] as const) {
    const o = read(`${root}/${frame}/observations.json`);
    assert.equal(o.captureDate, "2026-11-17");
    assert.equal(o.timeframe, frame === "daily" ? "1d" : "1w");
    assert.equal(rows.length, 39);
    assert.equal(o.charts.length, 39);
    assert.equal(new Set(rows.map(r => r.asset)).size, 39);
    assert.deepEqual(["crypto", "stock", "commodity"].map(kind => rows.filter(r => r.assetClass === kind).length), [20, 17, 2]);
    assert.match(o.archiveSha256, /^[a-f0-9]{64}$/);
    const zip = `/home/kos/Downloads/${o.archive}`;
    if (existsSync(zip)) assert.equal(sha(readFileSync(zip)), o.archiveSha256);
    for (const row of rows) {
      const fixture = read(row.fixture), obs = o.charts.find((c: { asset: string }) => c.asset === row.asset);
      assert.equal(sha(readFileSync(file(row.fixture))), row.fixtureSha256);
      assert.match(obs.imageSha256, /^[a-f0-9]{64}$/);
      assert.equal(day(fixture.candles.at(-1).time), row.assetClass === "crypto" ? "2026-11-15" : "2026-11-16");
      assert.ok(fixture.candles.every((c: Candle) => c.complete && c.time < Date.UTC(2026, 10, row.assetClass === "crypto" ? 16 : 17)));
      assert.deepEqual(fixture.quality, { gaps: 0, duplicates: 0, malformed: 0 });
    }
  }
});

test("BNB alone changes daily 100/4 to existing 30/4; every weekly preset remains unchanged", () => {
  const before = read("research/kk-2026-10-27/daily/review.json") as Row[];
  for (const row of daily) {
    assert.deepEqual(row.preset, before.find(r => r.asset === row.asset)!.preset);
    assert.deepEqual(row.appliedPreset, kkSupertrendPreset("1d", options(row)));
    assert.deepEqual(row.appliedPreset, row.asset === "bnb" ? { atrLength: 30, factor: 4 } : row.preset);
  }
  assert.deepEqual(kkSupertrendPreset("1d", { asset: "bnb" }), kkSupertrendPreset("1d", { asset: "xmr" }));
  const oldWeekly = read("research/kk-2026-10-27/weekly/review.json").rows as Row[];
  for (const row of weekly) {
    assert.deepEqual(row.preset, oldWeekly.find(r => r.asset === row.asset)!.preset);
    assert.deepEqual(row.preset, kkSupertrendPreset("1w", options(row)));
  }
  assert.deepEqual(kkSupertrendPreset("1w", { asset: "bnb" }), { atrLength: 10, factor: 2 });
  assert.equal(KK_CALIBRATION_VERSION, "2026-11-17");
  assert.match(calibrationStatus("bnb", "1d"), /30\/4.*10 dated charts.*November 17/);
  assert.match(calibrationStatus("bnb", "1w"), /Weekly rule 10\/2/);
});

test("every dated daily baseline and applied result replays without rewriting archived evidence", () => {
  for (const row of daily) {
    assert.equal(row.applied.checks.length, ["link", "gold", "silver"].includes(row.asset) ? 9 : 10);
    for (const score of [row.current, row.applied]) for (const c of score.checks) {
      const candles = (read(c.fixture).candles as Candle[]).filter(x => x.complete && day(x.time)! <= c.through);
      const s = calculateIndicators(candles, "1d", { ...options(row), indicatorIds: ["kk_supertrend"], kkSupertrendAtrLength: score.atrLength, kkSupertrendFactor: score.factor })[0];
      assert.equal(s.values.supertrend, c.value, `${row.asset} ${c.date}`);
      assert.equal(s.state, c.state);
      assert.equal(day(s.lastFlip), c.lastFlip);
      assert.equal(s.confirmation!.count, c.confirmationCount);
      assert.equal(s.confirmation!.required, 5);
    }
  }
});

test("applied BNB fits ten dated states, trails, counts and available flip dates on both sides of reversal", () => {
  const row = daily.find(r => r.asset === "bnb")!;
  assert.deepEqual(row.preset, { atrLength: 100, factor: 4 });
  assert.ok(row.applied.levelFits && row.applied.allPendingMatch && row.applied.allFlipDatesMatch);
  assert.ok(row.applied.maxErrorPct! < .60);
  assert.equal(row.applied.checks.length, 10);
  assert.ok(row.applied.checks.every(fits));
  const c = latest(row);
  assert.equal(c.target, 683.41);
  assert.ok(Math.abs(c.value - 681.1699314861206) < 1e-10);
  assert.equal(c.state, "bear");
  assert.equal(c.lastFlip, "2026-11-09");
  assert.equal(c.nextBarFlip, "2026-11-10");
  assert.ok(Math.abs(c.errorPct) < .33);
  assert.equal(KK_NOVEMBER17_BNB.checks.length, 10);
  assert.deepEqual(KK_NOVEMBER17_BNB.preset, row.appliedPreset);
  assert.equal(KK_NOVEMBER17_BNB.maxErrorPct, row.applied.maxErrorPct);
  for (const [i, evidence] of KK_NOVEMBER17_BNB.checks.entries()) assert.equal(evidence.value, row.applied.checks[i].value);
});

test("capture counters preserve current crypto as provisional and disclose the stock 5/5 inconsistency", () => {
  const o = read(`${root}/daily/observations.json`);
  for (const row of daily.filter(r => r.assetClass === "crypto")) {
    const obs = o.charts.find((c: { asset: string }) => c.asset === row.asset), candles = read(row.fixture).candles as Candle[];
    const s = calculateIndicators(candles, "1d", { ...options(row), indicatorIds: ["kk_supertrend"] })[0];
    assert.equal(openCandleConfirmationCount(s, { price: obs.chartClose, time: Date.parse(obs.capturedAt) }), latest(row).asCapturedCount);
  }
  const xmr = latest(daily.find(r => r.asset === "xmr")!);
  assert.deepEqual([xmr.confirmationCount, xmr.asCapturedCount, xmr.chartPendingCount, xmr.state], [2, 3, 3, "bull"]);
  const mstr = daily.find(r => r.asset === "mstr")!;
  assert.deepEqual([latest(mstr).targetState, latest(mstr).chartPendingCount, latest(mstr).state], ["bull", 5, "bear"]);
  assert.equal(mstr.plottedSessionDiagnostic!.through, "2026-11-13");
  assert.equal(mstr.plottedSessionDiagnostic!.state, "bear");
  assert.ok(o.notes.some((note: string) => note.includes("do not invent a sixth-close rule")));
  assert.ok(read(`${root}/weekly/observations.json`).notes.some((note: string) => note.includes("embedded Weekly rows lag")));
});

test("all four weekly batches replay completed weeks only, including the correct side of midnight", () => {
  for (const row of weekly) for (const c of row.checks) {
    const end = c.date === "2026-11-17" ? Date.UTC(2026, 10, 16) : Date.UTC(2026, 9, c.date === "2026-10-16" ? 12 : c.date === "2026-10-19" ? 19 : 26);
    const candles = (read(c.fixture).candles as Candle[]).filter(x => x.complete && x.time < end);
    const asOf = Date.parse(`${c.date}T00:05:00Z`);
    const bars = row.assetClass === "crypto" ? aggregateWeekly(candles) : row.assetClass === "stock" ? aggregateStockWeeks(candles, asOf) : aggregateCommodityWeeks(candles, asOf);
    const signal = calculateIndicators(bars, "1w", { ...options(row), indicatorIds: ["kk_supertrend"] })[0];
    assert.equal(day(bars.at(-1)!.time), c.throughWeek);
    if (c.date === "2026-11-17") assert.equal(c.throughWeek, "2026-11-09");
    assert.equal(signal.values.supertrend, c.value);
    assert.equal(signal.state, c.state);
    assert.equal(day(signal.lastFlip), c.lastFlipWeek);
    assert.ok(bars.every(x => x.time < end && x.complete));
  }
  for (const asset of ["btc", "bnb", "sui", "ada", "hype", "dot"]) {
    const c = latest(weekly.find(r => r.asset === asset)!);
    assert.equal(c.lastFlipWeek, "2026-11-09");
    assert.equal(c.state, "bear");
    assert.ok(c.flipWeekMatches);
  }
});

test("success counts do not hide daily failures, wrong states or feed-dependent weekly misses", () => {
  assert.equal(daily.filter(r => fits(latest(r))).length, 10);
  assert.equal(daily.filter(r => r.applied.levelFits).length, 6);
  assert.equal(daily.filter(r => r.applied.levelFits && r.applied.allPendingMatch && r.applied.allFlipDatesMatch).length, 3);
  assert.deepEqual(daily.filter(r => latest(r).state !== latest(r).targetState).map(r => r.asset), ["bonk", "spcx", "mstr", "bot"]);
  assert.equal(weekly.filter(r => fits(latest(r))).length, 34);
  assert.equal(weekly.filter(r => fits(latest(r)) || r.alternateFeeds.some(a => fits(a.check))).length, 35);
  for (const row of weekly) for (const a of row.alternateFeeds) assert.equal(sha(readFileSync(file(a.check.fixture))), a.fixtureSha256);
  for (const row of daily) {
    for (const c of row.candidates) assert.ok(c.levelFits && c.checks.every(fits));
    for (const c of row.fineConsistent) assert.ok(c.levelFits && c.allPendingMatch && c.allFlipDatesMatch);
  }
});

test("BNB's other indicators and all partial-candle signals stay unchanged", () => {
  const row = daily.find(r => r.asset === "bnb")!, candles = read(row.fixture).candles as Candle[];
  const old = calculateIndicators(candles, "1d", { asset: "bnb", kkSupertrendAtrLength: 100, kkSupertrendFactor: 4 });
  const now = calculateIndicators(candles, "1d", { asset: "bnb" });
  assert.deepEqual(now.filter(s => s.id !== "kk_supertrend"), old.filter(s => s.id !== "kk_supertrend"));
  const last = candles.at(-1)!;
  const partial = { ...last, time: last.time + DAY, high: last.close * 10, low: last.close / 10, close: last.close * 5, complete: false };
  const closed = now.find(s => s.id === "kk_supertrend")!;
  const withOpen = calculateIndicators([...candles, partial], "1d", { asset: "bnb", indicatorIds: ["kk_supertrend"] })[0];
  assert.deepEqual(withOpen.values, closed.values);
  assert.deepEqual(withOpen.confirmation, closed.confirmation);
  assert.equal(withOpen.lastFlip, closed.lastFlip);
});

test("research keeps next-open execution, matched benchmark, annualization, costs and rolling windows", () => {
  for (const row of daily) for (const b of row.backtests) {
    assert.equal(b.periodsPerYear, row.assetClass === "crypto" ? 365 : 252);
    assert.deepEqual(b.costs.map(c => c.costBps), [5, 15, 30]);
    assert.ok(b.costs[0].totalReturn >= b.costs[1].totalReturn && b.costs[1].totalReturn >= b.costs[2].totalReturn);
    if (b.buyAndHold) assert.deepEqual([b.buyAndHold.start, b.buyAndHold.end], [b.costs[1].start, b.costs[1].end]);
  }
  const row = daily.find(r => r.asset === "bnb")!, candles = read(row.fixture).candles as Candle[];
  assert.ok(row.backtests.some(b => b.preset.atrLength === 30 && b.preset.factor === 4 && b.rolling.length > 0));
  const signal = calculateIndicators(candles, "1d", { asset: "bnb", indicatorIds: ["kk_supertrend"] })[0];
  for (const e of backtestDetail(candles, signal, "1d", 15)!.executions) {
    const i = candles.findIndex(c => c.time === e.time);
    assert.equal(e.price, candles[i].open);
    assert.equal(e.signalTime, candles[i - 1].time);
    assert.ok(e.time > e.signalTime);
  }
  for (const r of weekly) assert.equal(r.backtest.periodsPerYear, 52);
});
