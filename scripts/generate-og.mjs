/**
 * Generates public/og.png (1200×630) in the brand style — dark graphite,
 * logo, ZENTRIX / GOLD PULSE wordmark, azure pulse line — by rendering an
 * HTML card with a headless Chrome / Edge already installed on this machine.
 *
 *   npm run og                      (set CHROME_PATH if the browser is not found)
 */
import { execFileSync } from "node:child_process";
import { existsSync, readFileSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import path from "node:path";
import { pathToFileURL } from "node:url";

const root = process.cwd();
const W = 1200;
const H = 630;

const candidates = [
  process.env.CHROME_PATH,
  "C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe",
  "C:/Program Files/Microsoft/Edge/Application/msedge.exe",
  "C:/Program Files/Google/Chrome/Application/chrome.exe",
  "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
  "/Applications/Microsoft Edge.app/Contents/MacOS/Microsoft Edge",
  "/usr/bin/google-chrome",
  "/usr/bin/chromium",
  "/usr/bin/chromium-browser",
].filter(Boolean);
const browser = candidates.find((p) => existsSync(p));
if (!browser) {
  console.error("No Chrome/Edge found. Set CHROME_PATH to your browser executable.");
  process.exit(1);
}

const fontUrl = (pkg, file) => pathToFileURL(path.join(root, "node_modules", pkg, "files", file)).href;
const logo = readFileSync(path.join(root, "public/brand/logo-mark.svg"), "utf8");

// EA waveform.
const U = [0, 0.1, 0.12, 0.14, 0.16, 0.18, 0.26, 0.29, 0.33, 0.37, 0.4, 0.52, 0.56, 0.59, 0.62, 0.66, 1];
const Y = [0, 0, -0.13, -0.18, -0.13, 0, 0, 0.22, -1, 0.45, 0, 0, -0.22, -0.3, -0.22, 0, 0];
const period = 150;
const mid = 50;
const amp = 42;
let d = "";
for (let k = 0; k * period < W + period; k++) {
  U.forEach((u, i) => {
    if (k > 0 && i === 0) return;
    d += `${d ? "L" : "M"}${(k * period + u * period).toFixed(1)} ${(mid + Y[i] * amp).toFixed(1)}`;
  });
}
const headX = Math.round(0.68 * W);

const html = `<!doctype html><html><head><meta charset="utf-8"><style>
@font-face{font-family:Unbounded;src:url("${fontUrl("@fontsource-variable/unbounded", "unbounded-latin-wght-normal.woff2")}") format("woff2");font-weight:200 900}
@font-face{font-family:Grotesk;src:url("${fontUrl("@fontsource-variable/space-grotesk", "space-grotesk-latin-wght-normal.woff2")}") format("woff2");font-weight:300 700}
@font-face{font-family:Manrope;src:url("${fontUrl("@fontsource-variable/manrope", "manrope-latin-wght-normal.woff2")}") format("woff2");font-weight:200 800}
*{margin:0;box-sizing:border-box}
html,body{width:${W}px;height:${H}px;overflow:hidden;background:#0B0D11}
body{font-family:Manrope,sans-serif;color:#F4F6FA;position:relative;
 background:radial-gradient(60% 70% at 74% 28%,rgba(91,157,255,.20),transparent 70%),#0B0D11}
.grid{position:absolute;inset:0;background-image:linear-gradient(to right,rgba(255,255,255,.035) 1px,transparent 1px),linear-gradient(to bottom,rgba(255,255,255,.035) 1px,transparent 1px);background-size:48px 48px;
 -webkit-mask-image:radial-gradient(ellipse at 70% 30%,#000 10%,transparent 70%)}
.wrap{position:absolute;inset:0;padding:70px 76px 0;display:flex;flex-direction:column}
.brand{display:flex;align-items:center;gap:34px}
.brand svg{width:150px;height:150px}
.word{display:inline-flex;flex-direction:column}
.z{font-family:Unbounded;font-weight:700;font-size:96px;letter-spacing:.04em;line-height:1;margin-right:-.04em}
.g{font-family:Grotesk;font-weight:600;font-size:35px;letter-spacing:.52em;margin-right:-.52em;color:#A9CCFF;margin-top:22px;line-height:1}
.h{font-family:Grotesk;font-weight:600;font-size:42px;letter-spacing:-.01em;margin-top:64px}
.s{font-size:26px;color:#98A0AF;margin-top:14px}
.pulse{position:absolute;left:0;right:0;bottom:38px}
</style></head><body><div class="grid"></div>
<div class="wrap">
 <div class="brand">${logo}<div class="word"><span class="z">ZENTRIX</span><span class="g">GOLD PULSE</span></div></div>
 <div class="h">Precision gold trading. Two engines. One switch.</div>
 <div class="s">MT5 Expert Advisor · XAUUSD · Unlimited &amp; Safe Mode</div>
</div>
<svg class="pulse" width="${W}" height="100" viewBox="0 0 ${W} 100">
 <defs><linearGradient id="pg" x1="0" x2="${headX}" y1="0" y2="0" gradientUnits="userSpaceOnUse">
  <stop offset="0" stop-color="#5B9DFF" stop-opacity=".12"/><stop offset=".75" stop-color="#5B9DFF" stop-opacity=".55"/><stop offset="1" stop-color="#A9CCFF"/></linearGradient>
 <clipPath id="pc"><rect x="0" y="0" width="${headX}" height="100"/><rect x="${headX + 26}" y="0" width="${W}" height="100"/></clipPath>
 <clipPath id="tc"><rect x="0" y="0" width="${headX}" height="100"/></clipPath></defs>
 <path d="${d}" fill="none" stroke="#5B9DFF" stroke-opacity=".18" stroke-width="2" stroke-linejoin="round" clip-path="url(#pc)"/>
 <path d="${d}" fill="none" stroke="url(#pg)" stroke-width="3" stroke-linejoin="round" clip-path="url(#tc)"/>
 <circle cx="${headX}" cy="${mid}" r="16" fill="#5B9DFF" fill-opacity=".2"/><circle cx="${headX}" cy="${mid}" r="5.5" fill="#fff"/>
</svg></body></html>`;

const htmlFile = path.join(tmpdir(), "zentrix-og.html");
writeFileSync(htmlFile, html);
const out = path.join(root, "public", "og.png");

execFileSync(
  browser,
  [
    "--headless=new",
    "--disable-gpu",
    "--hide-scrollbars",
    "--force-device-scale-factor=1",
    `--window-size=${W},${H}`,
    "--virtual-time-budget=4000",
    "--allow-file-access-from-files",
    `--screenshot=${out}`,
    pathToFileURL(htmlFile).href,
  ],
  { stdio: "ignore" },
);
console.log(`Wrote ${path.relative(root, out)}`);

// Touch icon: the logo mark as a 512×512 PNG with a transparent background.
const ICON = 512;
const iconHtml = path.join(tmpdir(), "zentrix-icon.html");
writeFileSync(
  iconHtml,
  `<!doctype html><html><head><style>*{margin:0}html,body{width:${ICON}px;height:${ICON}px;overflow:hidden;background:transparent}svg{display:block;width:${ICON}px;height:${ICON}px}</style></head><body>${logo}</body></html>`,
);
const iconOut = path.join(root, "public", "brand", "logo-mark.png");
execFileSync(
  browser,
  [
    "--headless=new",
    "--disable-gpu",
    "--hide-scrollbars",
    "--force-device-scale-factor=1",
    "--default-background-color=00000000",
    `--window-size=${ICON},${ICON}`,
    `--screenshot=${iconOut}`,
    pathToFileURL(iconHtml).href,
  ],
  { stdio: "ignore" },
);
console.log(`Wrote ${path.relative(root, iconOut)}`);
