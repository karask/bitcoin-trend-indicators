import { calculateIndicators, kkSupertrendPreset, KK_SUPERTREND_PRESETS, type Candle, type Timeframe } from "./regimes.ts";
import { ASSETS, type AssetId } from "./markets.ts";
import type { StockId } from "./stocks.ts";
import type { CommodityId } from "./commodities.ts";
import { KK_FOLLOWUP_EVIDENCE } from "./kk-followup-evidence.ts";
import { KK_SEPTEMBER17_EVIDENCE } from "./kk-september17-evidence.ts";
import { KK_SEPTEMBER21_EVIDENCE } from "./kk-september21-evidence.ts";
import { KK_BATCH_EVIDENCE } from "./kk-batch-evidence.ts";
import { KK_ARCHIVE_EVIDENCE } from "./kk-archive-evidence.ts";
import { KK_SEPTEMBER28_EVIDENCE } from "./kk-september28-evidence.ts";
import { KK_OCTOBER3_EVIDENCE } from "./kk-october3-evidence.ts";
import { KK_OCTOBER5_EVIDENCE } from "./kk-october5-evidence.ts";
import { KK_OCTOBER19_EVIDENCE } from "./kk-october19-evidence.ts";
import { KK_NOVEMBER17_BNB } from "./kk-november17-evidence.ts";
import { KK_RAY_EVIDENCE } from "./kk-ray-evidence.ts";
import { ETH_KK_CALIBRATION, SOL_KK_CALIBRATION, XMR_KK_CALIBRATION, DOGE_KK_CALIBRATION, LINK_KK_CALIBRATION, SUI_KK_CALIBRATION, type OhlcRow } from "./kk-reference-data.ts";

export const KK_CALIBRATION_VERSION = "2026-11-17";
type Reference = { id: string; asset: AssetId; label: string; venue: string; denomination: string; start: number; rows: readonly OhlcRow[]; target: number; state: "bull" | "bear"; flipCandle: number; tolerance: number; previous: { atrLength: number; factor: number }; reason: string };
export const KK_REFERENCES: Reference[] = [
  { id: "eth-original", asset: "eth", label: "Original ETH weekly reference", venue: "Bitfinex", denomination: "USD", start: Date.UTC(2025, 0, 20), rows: ETH_KK_CALIBRATION, target: 1709.38, state: "bull", flipCandle: Date.UTC(2026, 7, 17), tolerance: .01, previous: { atrLength: 10, factor: 3 }, reason: "Multiplier 3 → 2, ATR unchanged: a closer trail reproduces the bullish state and bearish reversal level." },
  { id: "sol-original", asset: "sol", label: "Original SOL weekly reference", venue: "Coinbase", denomination: "USD", start: Date.UTC(2024, 8, 23), rows: SOL_KK_CALIBRATION, target: 65.89, state: "bull", flipCandle: Date.UTC(2026, 7, 17), tolerance: .01, previous: { atrLength: 10, factor: 3 }, reason: "Multiplier 3 → 2, ATR unchanged: matches a bullish state with the reversal below price." },
  { id: "sol-later", asset: "sol", label: "Later SOL weekly reference · sol-weekly-supertrend.png", venue: "Coinbase", denomination: "USD", start: Date.UTC(2024, 8, 23), rows: [...SOL_KK_CALIBRATION, [95.44, 110.65, 93.22, 101.75]], target: 78.07, state: "bull", flipCandle: Date.UTC(2026, 7, 17), tolerance: .01, previous: { atrLength: 10, factor: 2 }, reason: "No change needed. The later candle raises the existing 10/2 trail; this is a later-reference check, not a new fit." },
  { id: "xmr-weekly", asset: "xmr", label: "xmr-super.png", venue: "Kraken", denomination: "USD", start: Date.UTC(2025, 6, 7), rows: XMR_KK_CALIBRATION, target: 350.93, state: "bull", flipCandle: Date.UTC(2026, 7, 24), tolerance: .05, previous: { atrLength: 10, factor: 3 }, reason: "ATR 10 → 15 and multiplier 3 → 2: smoother volatility and a closer trail reproduce the bullish reversal and approximate level." },
  { id: "doge-weekly", asset: "doge", label: "doge-weekly-supertrend.png", venue: "Poloniex", denomination: "USDT", start: Date.UTC(2024, 4, 13), rows: DOGE_KK_CALIBRATION, target: .097006, state: "bear", flipCandle: Date.UTC(2025, 10, 3), tolerance: .00002, previous: { atrLength: 10, factor: 3 }, reason: "ATR 10 → 15 and multiplier 3 → 2: moves the bearish regime's bullish reversal level toward the supplied reference." },
  { id: "link-weekly", asset: "link", label: "link-weekly-supertrend.png", venue: "Coinbase", denomination: "USD", start: Date.UTC(2024, 4, 13), rows: LINK_KK_CALIBRATION, target: 8.745, state: "bull", flipCandle: Date.UTC(2026, 7, 17), tolerance: .001, previous: { atrLength: 10, factor: 3 }, reason: "ATR 10 → 15 and multiplier 3 → 2: preserves the bullish regime while matching the reference trail more closely." },
  { id: "sui-weekly", asset: "sui", label: "sui-weekly-supertrend.png", venue: "Coinbase", denomination: "USD", start: Date.UTC(2024, 4, 13), rows: SUI_KK_CALIBRATION, target: 1.0413, state: "bear", flipCandle: Date.UTC(2025, 9, 27), tolerance: .0002, previous: { atrLength: 10, factor: 3 }, reason: "ATR 10 → 15 and multiplier 3 → 2: fits the bearish regime, reversal threshold, and historical flip timing." },
];

/** Any archived weekly screenshot for this identity, whatever preset was current at its review. */
export function hasWeeklyScreenshot(id: string): boolean {
  return KK_REFERENCES.some(row => row.asset === id)
    || KK_BATCH_EVIDENCE.some(row => row.asset === id && row.timeframe === "1w" && !row.ignored)
    || [...KK_SEPTEMBER17_EVIDENCE, ...KK_SEPTEMBER21_EVIDENCE, ...KK_RAY_EVIDENCE].some(row => row.asset === id)
    || [...KK_ARCHIVE_EVIDENCE, ...KK_SEPTEMBER28_EVIDENCE, ...KK_FOLLOWUP_EVIDENCE].some(row => row.asset === id && row.timeframe === "1w" && !("status" in row && row.status === "skipped"));
}

function weeklyRuleStatus(asset: AssetId | undefined, stock?: StockId, commodity?: CommodityId) {
  // Without a crypto asset, the caller is an equity context (matching the daily fallback).
  const preset = kkSupertrendPreset("1w", { market: commodity ? "commodity" : stock || !asset ? "equity" : "crypto", asset, stock, commodity });
  const id = commodity ?? stock ?? asset ?? "";
  const video = KK_SEPTEMBER28_EVIDENCE.find(row => row.asset === id && row.timeframe === "1w");
  const evidence = video?.status === "unresolved" ? "screenshot unresolved" : video?.status === "timing-difference" ? "screenshot timing difference" : hasWeeklyScreenshot(id) ? "screenshot-checked" : "applied without calibration";
  return `Weekly rule ${preset.atrLength}/${preset.factor} · ${evidence} · October 8`;
}

export function calibrationStatus(asset: AssetId | undefined, timeframe: Timeframe, stock?: StockId, commodity?: CommodityId) {
  if (timeframe === "1w") return weeklyRuleStatus(asset, stock, commodity);
  const id = commodity ?? stock ?? asset;
  if (id === "bnb") return `Daily 30/4 · ${KK_NOVEMBER17_BNB.checks.length} dated charts within 1% · reviewed November 17`;
  const october19 = KK_OCTOBER19_EVIDENCE.find(row => row.asset === id);
  if (october19) return october19.status === "october-fit" ? `Daily October fit · ${october19.checks.length} charts within 1% · reviewed October 19`
    : october19.status === "tier" ? `Daily crypto tier ${october19.preset.atrLength}/${october19.preset.factor} · no October fit · reviewed October 19`
    : "Daily screenshot reviewed · calibration unresolved · October 19";
  if (asset && !stock && !commodity && ASSETS.some(item => item.id === asset)) {
    const tier = kkSupertrendPreset("1d", { asset });
    return `Daily crypto tier ${tier.atrLength}/${tier.factor} · applied without calibration`;
  }
  const latestDaily = KK_OCTOBER5_EVIDENCE.find(row => row.asset === id);
  if (latestDaily) return `${latestDaily.status === "unresolved" ? "Daily screenshot reviewed · calibration unresolved" : "Approximate daily screenshot fit"} · October 5 chart · reviewed October 6`;
  const october = KK_OCTOBER3_EVIDENCE.find(row => row.asset === id);
  if (october) {
    if (october.status === "skipped") return "Daily chart unscored · latest flip unreadable · reviewed October 4";
    if (october.status === "unresolved") return "Daily screenshot reviewed · calibration unresolved · October 4";
    return "Approximate daily screenshot fit · October 3 chart · reviewed October 4";
  }
  // September daily screenshots were retired on October 9; only October daily charts remain as evidence.
  if (commodity) return "Uncalibrated futures preset";
  if (!asset) return "Uncalibrated equity preset";
  return ["btc", "eth", "sol"].includes(asset) ? "Inherited preset · no separate daily reference" : "Uncalibrated daily preset";
}

export function evaluateReference(reference: Reference) {
  const candles: Candle[] = reference.rows.map(([open, high, low, close], index) => ({ time: reference.start + index * 7 * 86_400_000, open, high, low, close, volume: 1, complete: true }));
  const options = { asset: reference.asset, indicatorIds: ["kk_supertrend"] };
  const current = calculateIndicators(candles, "1w", options)[0];
  const previous = calculateIndicators(candles, "1w", { ...options, kkSupertrendAtrLength: reference.previous.atrLength, kkSupertrendFactor: reference.previous.factor })[0];
  const value = current.values.supertrend!;
  return { reference, current, previous, value, error: value - reference.target, relativeError: (value - reference.target) / reference.target, matched: Math.abs(value - reference.target) <= reference.tolerance && current.state === reference.state && current.lastFlip === reference.flipCandle, through: candles.at(-1)!.time + 6 * 86_400_000, atrRatio: current.values.atr! / candles.at(-1)!.close, preset: KK_SUPERTREND_PRESETS[reference.asset]["1w"] };
}
