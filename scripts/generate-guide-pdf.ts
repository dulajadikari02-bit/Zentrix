/**
 * Builds the customer setup guide as a PDF (A4, dark Zentrix theme) from the
 * same content as the website's /docs page:
 *   guide/Zentrix-Gold-Pulse-Setup-Guide.pdf
 * For buyers only (sent on Telegram): it is NOT served by the website and the
 * guide/ folder is not committed to git.
 *
 *   npm run guide-pdf               (set CHROME_PATH if the browser is not found)
 */
import { execFileSync } from "node:child_process";
import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import path from "node:path";
import { pathToFileURL } from "node:url";
import { beforeYouStart, eaInputs, riskLevels, safeInputs, setup01, setup02, setup03, troubleshooting } from "../client/src/data/docs";
import { site } from "../shared/site";

const root = process.cwd();
mkdirSync(path.join(root, "guide"), { recursive: true });
const OUT = path.join(root, "guide", "Zentrix-Gold-Pulse-Setup-Guide.pdf");

const browser = [
  process.env.CHROME_PATH,
  "C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe",
  "C:/Program Files/Microsoft/Edge/Application/msedge.exe",
  "C:/Program Files/Google/Chrome/Application/chrome.exe",
  "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
  "/usr/bin/google-chrome",
  "/usr/bin/chromium",
]
  .filter((p): p is string => Boolean(p))
  .find((p) => existsSync(p));
if (!browser) {
  console.error("No Chrome/Edge found. Set CHROME_PATH to your browser executable.");
  process.exit(1);
}

const fontUrl = (pkg: string, file: string) => pathToFileURL(path.join(root, "node_modules", pkg, "files", file)).href;
const logo = readFileSync(path.join(root, "public/brand/logo-mark.svg"), "utf8");
const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
const EA = `${site.brand.name} ${site.brand.version}`;
const fill = (s: string) => esc(s.replaceAll("{ea}", EA));
const handle = `@${site.brand.telegram}`;

const steps = (n: string, title: string, list: string[], note = "") => `
<section class="block">
  <div class="sh"><span class="tag">SETUP ${n}</span><h2>${esc(title)}</h2></div>
  <ol class="steps">${list.map((s, i) => `<li><span class="n">${i + 1}</span><span>${fill(s)}</span></li>`).join("")}</ol>
  ${note}
</section>`;

const table = (rows: [string, string, string][]) => `
<table class="inputs">
  <thead><tr><th>Input</th><th>Value</th><th>Note</th></tr></thead>
  <tbody>${rows.map(([a, b, c]) => `<tr><td class="in">${esc(a)}</td><td class="val">${esc(b)}</td><td>${esc(c)}</td></tr>`).join("")}</tbody>
</table>`;

const html = `<!doctype html><html><head><meta charset="utf-8"><title>${esc(site.brand.name)} — Setup guide</title><style>
@font-face{font-family:Unbounded;src:url("${fontUrl("@fontsource-variable/unbounded", "unbounded-latin-wght-normal.woff2")}") format("woff2");font-weight:200 900}
@font-face{font-family:Grotesk;src:url("${fontUrl("@fontsource-variable/space-grotesk", "space-grotesk-latin-wght-normal.woff2")}") format("woff2");font-weight:300 700}
@font-face{font-family:Manrope;src:url("${fontUrl("@fontsource-variable/manrope", "manrope-latin-wght-normal.woff2")}") format("woff2");font-weight:200 800}
@page{size:A4;margin:0}
*{margin:0;padding:0;box-sizing:border-box;-webkit-print-color-adjust:exact;print-color-adjust:exact}
html,body{background:#0B0D11}
body{font-family:Manrope,sans-serif;color:#CBD1DC;font-size:10.5pt;line-height:1.55;font-variant-numeric:tabular-nums}
table.page{width:100%;border-collapse:collapse}
table.page>*>tr>td{padding:0 16mm}
.sp{height:14mm}
h1,h2,h3{font-family:Grotesk,sans-serif;color:#F4F6FA;letter-spacing:-.01em;font-weight:600;line-height:1.2}
.cover{border:1px solid rgba(255,255,255,.1);border-radius:16px;padding:11mm 10mm 10mm;
 background:radial-gradient(60% 90% at 90% 0%,rgba(91,157,255,.18),transparent 70%),#111318}
.brand{display:flex;align-items:center;gap:12px}
.brand svg{width:46px;height:46px}
.word{display:inline-flex;flex-direction:column}
.word .z{font-family:Unbounded;font-weight:700;font-size:20pt;letter-spacing:.04em;line-height:1;color:#F4F6FA}
.word .g{font-family:Grotesk;font-weight:600;font-size:7.2pt;letter-spacing:.52em;color:#A9CCFF;margin-top:6px;line-height:1}
.eyebrow{font-family:Grotesk;font-weight:600;font-size:8.5pt;letter-spacing:.14em;text-transform:uppercase;color:#5B9DFF;margin-top:12mm}
.cover h1{font-size:34pt;font-weight:700;margin-top:3mm}
.lead{font-size:12pt;margin-top:3mm}
.chips{display:flex;gap:6px;margin-top:6mm;flex-wrap:wrap}
.chips span{border:1px solid rgba(255,255,255,.14);border-radius:999px;padding:3px 11px;font-size:9pt;background:rgba(255,255,255,.03)}
.card{border:1px solid rgba(255,255,255,.09);border-radius:14px;padding:6mm 7mm;background:#111318;margin-top:8mm;break-inside:avoid}
.card h2{font-size:13pt}
.card ul{margin:3mm 0 0 5mm}
.card li{margin:1.2mm 0}
.card li::marker{color:#5B9DFF}
.block{margin-top:10mm}
.sh{display:flex;align-items:center;gap:10px;break-after:avoid}
.tag{background:#5B9DFF;color:#06101F;font-family:Grotesk;font-weight:700;font-size:8.5pt;letter-spacing:.12em;padding:4px 10px;border-radius:7px}
.sh h2,.block>h2{font-size:18pt}
.steps{list-style:none;margin-top:4mm}
.steps li{display:flex;gap:10px;align-items:flex-start;border:1px solid rgba(255,255,255,.08);background:#111318;border-radius:11px;padding:3mm 4mm;margin-top:2.2mm;break-inside:avoid}
.steps .n{flex:none;width:20px;height:20px;border-radius:50%;background:rgba(255,255,255,.07);color:#98A0AF;font-size:8.5pt;font-weight:600;display:grid;place-items:center;margin-top:1px}
.note{margin-top:3mm;border:1px solid rgba(91,157,255,.35);background:rgba(91,157,255,.07);border-radius:11px;padding:3mm 4mm;font-size:9.5pt;break-inside:avoid}
.note b.s{color:#3DDBB5}.note b.u{color:#9B8CFF}
.sub{margin-top:1.5mm}
.levels{display:grid;grid-template-columns:repeat(3,1fr);gap:3mm;margin-top:4mm;break-inside:avoid}
.lv{border:1px solid rgba(255,255,255,.09);background:#111318;border-radius:12px;padding:4mm}
.lv.rec{border-color:rgba(91,157,255,.6);background:rgba(91,157,255,.08)}
.lv h3{font-size:11.5pt}.lv .h{font-size:8.5pt;color:#98A0AF}
.lv dl{margin-top:3mm}.lv dl div{display:flex;justify-content:space-between;font-size:9.5pt;margin-top:1mm}
.lv dd{font-family:Grotesk;font-weight:600;color:#A9CCFF}
.mode{margin-top:3mm;font-size:9pt;color:#98A0AF}
table.inputs{width:100%;border-collapse:separate;border-spacing:0;margin-top:4mm;font-size:9pt;border:1px solid rgba(255,255,255,.09);border-radius:12px;overflow:hidden}
.inputs th{text-align:left;background:#14171D;color:#98A0AF;font-weight:600;font-size:8pt;letter-spacing:.1em;text-transform:uppercase;padding:2.6mm 3mm}
.inputs td{padding:2.4mm 3mm;border-top:1px solid rgba(255,255,255,.07);vertical-align:top}
.inputs tr{break-inside:avoid}
.inputs td.in{color:#F4F6FA;font-weight:600;width:33%}
.inputs td.val{font-family:Grotesk;font-weight:600;color:#A9CCFF;width:19%}
.tr{border:1px solid rgba(255,255,255,.08);background:#111318;border-radius:11px;padding:3.5mm 4.5mm;margin-top:2.5mm;break-inside:avoid}
.tr h3{font-size:11pt}.tr p{margin-top:1mm}
.end{margin-top:10mm;border-top:1px solid rgba(255,255,255,.09);padding-top:6mm;break-inside:avoid}
.end .risk{font-size:9.5pt;color:#98A0AF}
.support{margin-top:4mm;border:1px solid rgba(255,255,255,.09);background:#111318;border-radius:12px;padding:3.5mm 5mm;font-size:10pt}
.support b{color:#F4F6FA}.support a{color:#5B9DFF;text-decoration:none}
</style></head><body>
<table class="page"><thead><tr><td><div class="sp"></div></td></tr></thead><tfoot><tr><td><div class="sp"></div></td></tr></tfoot><tbody><tr><td>

<div class="cover">
  <div class="brand">${logo}<div class="word"><span class="z">ZENTRIX</span><span class="g">GOLD PULSE</span></div></div>
  <p class="eyebrow">Fully automated trading robot</p>
  <h1>Setup guide</h1>
  <p class="lead">Start ${esc(EA)} on MetaTrader 5 (MQL5) in 3 simple steps.</p>
  <div class="chips"><span>MetaTrader 5</span><span>MQL5 / .ex5</span><span>Version ${esc(site.brand.version)}</span><span>XAUUSD</span></div>
</div>

<div class="card"><h2>Before you start</h2><ul>${beforeYouStart.map((s) => `<li>${fill(s)}</li>`).join("")}</ul></div>

${steps("01", "Copy & paste", setup01)}
${steps("02", `Activate Zentrix ${site.brand.version} EA`, setup02)}
${steps(
  "03",
  "Setup",
  setup03,
  `<div class="note">The EA starts in <b class="s">Safe Mode</b> (Start Engine). Trading Mode, Open Distance, Take Profit and the risk settings below are used by <b class="u">Unlimited Mode</b>. Switch engines any time on the on-chart dashboard (click twice to confirm).</div>`,
)}

<section class="block">
  <h2>Risk settings</h2>
  <p class="sub">Set Open Distance and Take Profit for the risk level you want.</p>
  <div class="levels">${riskLevels
    .map(
      (r) =>
        `<div class="lv${r.recommended ? " rec" : ""}"><h3>${esc(r.name)}</h3><div class="h">${esc(r.hint)}</div><dl><div><dt>Open Distance</dt><dd>${r.openDistance}</dd></div><div><dt>Take Profit</dt><dd>${r.takeProfit}</dd></div></dl></div>`,
    )
    .join("")}</div>
  <p class="mode">These levels are for Unlimited Mode, which can hold many positions at once. A wider Open Distance means fewer positions.</p>
</section>

<section class="block"><h2>EA inputs</h2>${table(eaInputs)}</section>
<section class="block"><h2>Safe Mode inputs</h2><p class="sub">Leave these as they are unless our admin tells you otherwise.</p>${table(safeInputs)}</section>

<section class="block"><h2>Troubleshooting</h2>
  ${troubleshooting.map(([p, f]) => `<div class="tr"><h3>${esc(p)}</h3><p>${esc(f)}</p></div>`).join("")}
</section>

<div class="end">
  <p class="risk">${esc(site.riskLine)}</p>
  <p class="support"><b>Support:</b> <a href="https://t.me/${esc(site.brand.telegram)}">${esc(handle)}</a> on Telegram${
    site.brand.telegramChannel ? ` · <b>Channel:</b> <a href="${esc(site.brand.telegramChannel)}">${esc(site.brand.telegramChannel.replace(/^https?:\/\//, ""))}</a>` : ""
  }</p>
</div>

</td></tr></tbody></table>
</body></html>`;

const file = path.join(tmpdir(), "zentrix-guide.html");
writeFileSync(file, html);
execFileSync(
  browser,
  [
    "--headless=new",
    "--disable-gpu",
    "--no-pdf-header-footer",
    "--virtual-time-budget=5000",
    "--allow-file-access-from-files",
    `--print-to-pdf=${OUT}`,
    pathToFileURL(file).href,
  ],
  { stdio: "ignore" },
);
console.log(`Wrote ${path.relative(root, OUT)}`);
