/** Manually reviewed chart readings; no application settings or D1 writes. */
import fs from "node:fs";
import { createHash } from "node:crypto";
const root = "research/kk-2026-11-17";
const imagesRoot = process.argv.find(arg => arg.startsWith("--images-root="))?.slice("--images-root=".length);
if (!imagesRoot) throw new Error("Pass --images-root=<directory containing the extracted daily/weekly folders>");
const read = (path: string) => JSON.parse(fs.readFileSync(path, "utf8"));
const hash = (bytes: Buffer) => createHash("sha256").update(bytes).digest("hex");
// asset | Next Flip | Trend | Last Flip Date | Last Flip price | pending bearish count | visible chart close
const daily = `btc|69653.69|bear|2026-11-03|76710.54|0|64983.16
eth|2159.92|bear|2026-10-29|2356.57|0|1819.04
sol|85.032|bear|2026-11-03|91.859|0|71.186
doge|0.074092|bear|2026-10-27|0.077659|0|0.058684
link|11.9491|bear|2026-10-21|12.3180|0|9.0960
xmr|508.98|bull|2026-08-20|422.08|3|491.78
sui|0.97697|bear|2026-10-19|0.99580|0|0.71606
jup|0.3291|bear|2026-10-30|0.2498|0|0.2400
op|0.123418|bear|2026-10-28|0.111840|0|0.078883
bonk|0.0000024636|bull|2026-09-26|0.0000037477|3|0.0000023098
ada|0.20030|bear|2026-11-03|0.18835|0|0.15210
atom|1.7240|bear|2026-11-10|1.3682|0|1.3250
hype|90.252|bear|2026-11-13|72.648|0|69.863
dot|0.93770|bear|2026-11-05|0.95366|0|0.72710
bnb|683.41|bear|2026-11-10|690.50|0|589.41
zec|1289.61|bear|2026-10-17|1147.32|0|899.81
avax|10.0068|bear|2026-10-22|9.6479|0|7.0546
ray|2.0170|bear|2026-11-01|1.6450|0|1.3843
vvv|26.297|bear|2026-11-09|20.040|0|20.142
qnt|218.96|bear|2026-10-17|200.62|0|153.15
tsla|340.85|bull|2026-09-08|357.10|0|379.74
googl|311.34|bear|2026-06-08|365.18|0|283.72
nvda|193.83|bear|2026-11-06|191.10|0|156.14
spcx|137.34|bull|2026-09-11|150.01|0|137.36
mu|1031.86|bear|2026-11-11|777.14|0|719.02
sndk|1293.40|bear|2026-11-06|898.27|0|809.11
bmnr|24.55|bear|2026-11-12|17.79|0|16.26
mstr|125.30|bull|2026-08-28|134.00|5|103.03
crcl|57.74|bull|2026-09-11|92.00|1|57.65
intc|76.89|bear|2026-10-21|93.43|0|55.47
mrvl|206.54|bear|2026-11-06|145.07|0|145.36
amd|566.14|bear|2026-11-06|444.43|0|504.28
amzn|233.26|bull|2026-08-07|272.87|0|257.75
meta|682.09|bear|2026-10-23|638.17|0|626.41
bot|19.96|bull|2026-06-10|38.91|3|17.30
strc|97.43|bull|2026-07-07|89.00|0|99.12
pltr|189.64|bear|2026-11-06|158.68|0|160.39
gold|4299.4|bear|2026-10-04|4169.4|0|3856.7
silver|57.620|bear|2026-02-05|70.360|0|46.925`;
const weekly = `btc|89014.87|bear|2026-11-16|65316.89
eth|2475.48|bear|2026-11-09|2143.37
sol|103.904|bear|2026-11-02|94.420
doge|0.089443|bear|2025-11-17|0.158520
link|13.1957|bear|2026-11-09|10.3950
xmr|484.82|bull|2026-08-31|487.11
sui|1.15497|bear|2026-11-16|0.73732
jup|0.3618|bear|2026-11-09|0.2320
op|0.152866|bear|2025-01-27|1.561600
bonk|0.0000045239|bear|2025-09-29|0.0000195880
ada|0.24577|bear|2026-11-16|0.15537
atom|1.2943|bull|2026-09-28|1.8850
hype|91.921|bear|2026-11-16|68.109
dot|1.20132|bear|2026-11-16|0.73681
bnb|761.26|bear|2026-11-16|596.49
zec|1481.85|bear|2026-10-19|1129.03
avax|11.0277|bear|2026-11-09|7.9212
ray|2.2739|bear|2026-11-02|1.6253
vvv|28.737|bear|2026-10-19|22.639
qnt|249.65|bear|2026-10-26|189.98
tsla|331.82|bull|2026-11-02|404.66
googl|334.05|bear|2026-06-29|341.83
nvda|200.30|bear|2026-11-02|207.53
spcx|124.71|bull|2026-10-05|158.99
mu|1011.67|bear|2026-07-20|885.57
sndk|1448.48|bear|2026-07-20|1408.78
bmnr|25.45|bear|2026-11-02|20.36
mstr|162.71|bear|2026-11-16|103.74
crcl|94.02|bear|2026-11-16|57.67
intc|89.84|bear|2026-10-19|94.53
mrvl|232.76|bear|2026-11-02|191.56
amd|588.49|bear|2026-11-02|510.71
amzn|274.95|bear|2026-11-02|243.01
meta|725.58|bear|2026-11-02|614.44
bot|12.75|bull|2026-09-21|29.89
strc|94.35|bull|2026-08-03|90.00
pltr|206.45|bear|2026-11-09|161.27
gold|4423.5|bear|2026-10-25|4012.2
silver|64.070|bear|2026-02-08|78.100`;
for (const [frame, readings] of [["daily", daily], ["weekly", weekly]]) {
  const prior = read(`research/kk-2026-10-27/${frame}/observations.json`);
  const archive = `TradingView-MoneyLine-39-${frame}-charts-${frame === "daily" ? "6-months" : "2-years"}-2026-11-17.zip`;
  const zip = `/home/kos/Downloads/${archive}`;
  const charts = readings.split("\n").map((line, i) => {
    const [asset, target, state, flipDate, flipPrice, pending = "0", close] = line.split("|");
    const old = prior.charts[i];
    if (old.asset !== asset) throw new Error(`Chart order mismatch: ${asset}`);
    const imageBytes = fs.readFileSync(`${imagesRoot}/${frame}/${old.image}`);
    const fixture = read(`${root}/daily/${asset}-${asset === "jup" ? "binance" : old.fixture.split("-").at(-1)!.replace(".json", "")}.json`);
    const row = { asset, assetClass: old.assetClass, image: old.image, imageSha256: hash(imageBytes), target: +target, targetState: state, chartLastFlipPrice: +flipPrice, pendingDirection: +pending ? "bear" : null, pendingCount: +pending || null,
      fixture: `${root}/daily/${asset}-${fixture.source}.json`, capturedAt: frame === "daily" ? "2026-11-16T23:36:00.000Z" : "2026-11-16T23:44:00.000Z" };
    return frame === "daily" ? { ...row, targetLastFlip: flipDate, chartClose: +close, through: old.assetClass === "crypto" ? "2026-11-15" : "2026-11-16" }
      : { ...row, chartLastFlipDate: flipDate };
  });
  if (charts.length !== 39) throw new Error("Expected 39 charts per archive");
  fs.mkdirSync(`${root}/${frame}`, { recursive: true });
  fs.writeFileSync(`${root}/${frame}/observations.json`, JSON.stringify({ archive, archiveSha256: hash(fs.readFileSync(zip)), captureDate: "2026-11-17", reviewedAt: "2026-11-17", timeframe: frame === "daily" ? "1d" : "1w", captureClockUTC: frame === "daily" ? "2026-11-16 23:36–23:44" : "2026-11-16 23:44 to 2026-11-17 00:05", comparison: frame === "daily" ? "Completed crypto through November 15, stocks through November 16; COMEX November 16 closed session plus conservative availability diagnostic. No forming crypto November 16 or futures November 17 candle enters official calculations." : "Completed weeks through November 9. November 16 week remains incomplete even for screenshots captured after midnight UTC.", capturedAtMeaning: "Conservative start of the capture range, not an invented exact per-chart timestamp; all daily crypto were captured before midnight.", notes: ["Gold and silver show B-ADJ (back-adjusted COMEX continuous futures), not spot or guaranteed equivalent to Yahoo GC=F/SI=F.", "Daily MSTR shows Trend BULLISH and Bearish 5/5 after the November 16 regular close: record this boundary discrepancy; do not invent a sixth-close rule.", "Weekly MSTR and CRCL primary Trend/Next Flip show bearish; their embedded Weekly rows lag and still show bullish. Primary fields are scored, and the inconsistency remains disclosed."], charts }, null, 2) + "\n");
  console.log(frame, charts.length);
}
