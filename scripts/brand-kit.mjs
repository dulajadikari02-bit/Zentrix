/**
 * Builds brand-kit/ — logos, Telegram channel assets and icons in the current
 * brand colours (azure logo, no gold) — as SVG + PNG.
 *
 *   npm run brand-kit            (set CHROME_PATH if Chrome/Edge is not found)
 *
 * SVGs embed the brand fonts (Unbounded, Space Grotesk, Manrope) so they look
 * the same anywhere a browser renders them. PNGs are rendered with a headless
 * Chrome / Edge already installed on this machine.
 */
import { execFileSync } from "node:child_process";
import { existsSync, mkdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import path from "node:path";
import { pathToFileURL } from "node:url";

const root = process.cwd();
const OUT = path.join(root, "brand-kit");
const DIR = {
  svg: path.join(OUT, "svg"),
  png: path.join(OUT, "png"),
  iconSvg: path.join(OUT, "svg", "icons"),
  iconPng: path.join(OUT, "png", "icons"),
  glyph: path.join(OUT, "svg", "icons", "plain"),
};
rmSync(OUT, { recursive: true, force: true });
Object.values(DIR).forEach((d) => mkdirSync(d, { recursive: true }));

const browser = [
  process.env.CHROME_PATH,
  "C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe",
  "C:/Program Files/Microsoft/Edge/Application/msedge.exe",
  "C:/Program Files/Google/Chrome/Application/chrome.exe",
  "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
  "/Applications/Microsoft Edge.app/Contents/MacOS/Microsoft Edge",
  "/usr/bin/google-chrome",
  "/usr/bin/chromium",
  "/usr/bin/chromium-browser",
]
  .filter(Boolean)
  .find((p) => existsSync(p));
if (!browser) {
  console.error("No Chrome/Edge found. Set CHROME_PATH to your browser executable.");
  process.exit(1);
}

/* ------------------------------------------------------------------ brand */
const C = {
  bg: "#0B0D11",
  bgDeep: "#080B12",
  card: "#1A1D24",
  bg2: "#111318",
  text: "#F4F6FA",
  text2: "#CBD1DC",
  text3: "#98A0AF",
  accent: "#5B9DFF",
  accentHi: "#A9CCFF",
  unlimited: "#9B8CFF",
  safe: "#3DDBB5",
  profit: "#3FE08B",
  loss: "#FF5F6D",
  warn: "#FFB547",
  mark: "#A9CCFF",
  markDeep: "#2556B8",
};

const fontData = (pkg, file) =>
  readFileSync(path.join(root, "node_modules", "@fontsource-variable", pkg, "files", file)).toString("base64");
const FONTS = {
  logo: { family: "ZGP Unbounded", data: fontData("unbounded", "unbounded-latin-wght-normal.woff2"), fb: "Unbounded, 'Segoe UI', Arial, sans-serif" },
  head: { family: "ZGP Space Grotesk", data: fontData("space-grotesk", "space-grotesk-latin-wght-normal.woff2"), fb: "'Space Grotesk', 'Segoe UI', Arial, sans-serif" },
  body: { family: "ZGP Manrope", data: fontData("manrope", "manrope-latin-wght-normal.woff2"), fb: "Manrope, 'Segoe UI', Arial, sans-serif" },
};
const ff = (k) => `'${FONTS[k].family}', ${FONTS[k].fb}`;
const fontCss = (...keys) =>
  `<style>${keys
    .map((k) => `@font-face{font-family:'${FONTS[k].family}';src:url(data:font/woff2;base64,${FONTS[k].data}) format('woff2');font-weight:100 900}`)
    .join("")}</style>`;

const svgDoc = (w, h, body, defs = "") =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}">\n${defs ? `<defs>${defs}</defs>\n` : ""}${body}\n</svg>\n`;

/* Logo mark (same geometry as public/brand/logo-mark.svg). */
const markDefs = (p) =>
  `<linearGradient id="${p}Rim" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#DCEBFF"/><stop offset="0.5" stop-color="#6FA8FF"/><stop offset="1" stop-color="#2556B8"/></linearGradient>` +
  `<linearGradient id="${p}Face" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#152036"/><stop offset="1" stop-color="#070A12"/></linearGradient>` +
  `<linearGradient id="${p}Z" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#EAF3FF"/><stop offset="1" stop-color="#5B9DFF"/></linearGradient>` +
  `<radialGradient id="${p}Spark"><stop offset="0" stop-color="#FFFFFF"/><stop offset="1" stop-color="#A9CCFF" stop-opacity="0"/></radialGradient>`;
const markBody = (p) =>
  `<circle cx="120" cy="120" r="100" fill="url(#${p}Rim)"/>` +
  `<circle cx="120" cy="120" r="86" fill="url(#${p}Face)"/>` +
  `<circle cx="120" cy="120" r="74" fill="none" stroke="#7FB2FF" stroke-opacity="0.24" stroke-width="1.5"/>` +
  `<path d="M70.0 78.0 H170.0 L132.0 109.9 L109.2 99.0 L125.4 137.6 L108.0 130.1 L70.0 162.0 H170.0" fill="none" stroke="url(#${p}Z)" stroke-width="15" stroke-linecap="round" stroke-linejoin="round"/>` +
  `<circle cx="109.2" cy="99.0" r="17" fill="url(#${p}Spark)"/>` +
  `<circle cx="109.2" cy="99.0" r="7.5" fill="#F2F8FF"/>`;
/** Mark placed at (x,y), `size` = side of its 240×240 box. */
const mark = (x, y, size, p = "zg") => `<g transform="translate(${r1(x)} ${r1(y)}) scale(${(size / 240).toFixed(4)})">${markBody(p)}</g>`;

/* EA waveform (phase 0–1 → height, up is negative). */
const U = [0, 0.1, 0.12, 0.14, 0.16, 0.18, 0.26, 0.29, 0.33, 0.37, 0.4, 0.52, 0.56, 0.59, 0.62, 0.66, 1];
const Y = [0, 0, -0.13, -0.18, -0.13, 0, 0, 0.22, -1, 0.45, 0, 0, -0.22, -0.3, -0.22, 0, 0];
const r1 = (v) => Number(v.toFixed(1));
function wave(x0, x1, mid, amp, period) {
  let d = "";
  for (let k = 0; x0 + k * period < x1; k++) {
    U.forEach((u, i) => {
      if (k > 0 && i === 0) return;
      d += `${d ? "L" : "M"}${r1(x0 + (k + u) * period)} ${r1(mid + Y[i] * amp)}`;
    });
  }
  return d;
}
function waveY(x, x0, mid, amp, period) {
  const u = (((x - x0) % period) + period) % period / period;
  for (let i = 1; i < U.length; i++)
    if (u <= U[i]) {
      const t = (u - U[i - 1]) / (U[i] - U[i - 1] || 1);
      return mid + (Y[i - 1] + (Y[i] - Y[i - 1]) * t) * amp;
    }
  return mid;
}

/* Icon glyphs on a 24×24 grid (stroke icons unless `fill`). */
const GLYPHS = {
  "safe-mode": { color: C.safe, d: ["M12 2.8 19.2 5.6v5.3c0 4.6-3 8.5-7.2 10.3-4.2-1.8-7.2-5.7-7.2-10.3V5.6L12 2.8Z", "m8.8 12 2.2 2.2 4.2-4.4"] },
  unlimited: { color: C.unlimited, d: ["M12 12c-1.9-2.4-3.4-3.9-5.4-3.9a3.9 3.9 0 0 0 0 7.8c2 0 3.5-1.5 5.4-3.9Zm0 0c1.9 2.4 3.4 3.9 5.4 3.9a3.9 3.9 0 0 0 0-7.8c-2 0-3.5 1.5-5.4 3.9Z"] },
  pulse: { color: C.accent, d: ["M2 12h4.5l2-4 3.5 10 2.5-7 1.5 1H22"] },
  telegram: { color: C.accent, fill: true, d: ["M21.4 4.3 2.9 11.4c-1.2.5-1.2 1.2-.2 1.5l4.7 1.5 1.8 5.6c.2.6.4.8.8.8.4 0 .6-.2.9-.4l2.3-2.2 4.7 3.5c.9.5 1.5.2 1.7-.8l3.1-14.6c.3-1.3-.5-1.9-1.3-1.5ZM9.3 14.6l-.4 3.8-1.4-4.5 10.3-6.5c.5-.3.9-.1.5.2l-9 7Z"] },
  "risk-warning": { color: C.warn, d: ["M10.3 3.9 2.6 17.5A2 2 0 0 0 4.3 20.5h15.4a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0Z", "M12 9.5v4.5", "M12 17.2h.01"] },
  check: { color: C.profit, d: ["M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z", "m8 12.3 2.7 2.7L16.2 9.5"] },
  update: { color: C.accent, d: ["M20 12a8 8 0 1 1-2.4-5.7", "M20 4v5h-5"] },
  docs: { color: C.accent, d: ["M2 4h6a4 4 0 0 1 4 4v13a3 3 0 0 0-3-3H2Z", "M22 4h-6a4 4 0 0 0-4 4v13a3 3 0 0 1 3-3h7Z"] },
  support: { color: C.accent, d: ["M21 11.5a8.4 8.4 0 0 1-12.2 7.5L3 20.5l1.6-5.2A8.4 8.4 0 1 1 21 11.5Z"] },
  news: { color: C.warn, d: ["M4 5h16v15H4Z", "M8 3v4", "M16 3v4", "M4 10h16", "M12 13v3", "M12 18.2h.01"] },
  stats: { color: C.accent, d: ["M3 20h18", "M6 20v-6", "M12 20V8", "M18 20V4"] },
};
const glyphG = (g, sw = 2) =>
  g.fill
    ? `<g fill="${g.color}">${g.d.map((d) => `<path d="${d}"/>`).join("")}</g>`
    : `<g fill="none" stroke="${g.color}" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round">${g.d.map((d) => `<path d="${d}"/>`).join("")}</g>`;

/* ------------------------------------------------------------ rendering */
let n = 0;
const run = (args) =>
  execFileSync(browser, ["--headless=new", "--disable-gpu", "--hide-scrollbars", "--force-device-scale-factor=1", "--allow-file-access-from-files", ...args], {
    encoding: "utf8",
    stdio: ["ignore", "pipe", "ignore"],
    maxBuffer: 64 * 1024 * 1024,
  });
function htmlFile(body, w, h) {
  const file = path.join(tmpdir(), `zgp-kit-${process.pid}-${n++}.html`);
  writeFileSync(
    file,
    `<!doctype html><html><head><meta charset="utf-8"><style>html,body{margin:0;width:${w}px;height:${h}px;overflow:hidden;background:transparent}svg{display:block;width:${w}px;height:${h}px}</style></head><body>${body}</body></html>`,
  );
  return file;
}
function png(svg, w, h, out) {
  const file = htmlFile(svg, w, h);
  run([`--window-size=${w},${h}`, "--virtual-time-budget=4000", "--default-background-color=00000000", `--screenshot=${out}`, pathToFileURL(file).href]);
  rmSync(file, { force: true });
}

/* Measure the wordmark with the real fonts, so the SVGs can pin exact widths. */
function measure() {
  const items = {
    zentrix: ["logo", 700, 80, 3.2, "ZENTRIX"],
    chipU: ["head", 600, 20, 2.4, "UNLIMITED MODE"],
    chipS: ["head", 600, 20, 2.4, "SAFE MODE"],
  };
  const texts = Object.entries(items)
    .map(([id, [f, w, s, ls, t]]) => `<text id="${id}" x="0" y="120" font-family="${ff(f)}" font-weight="${w}" font-size="${s}" letter-spacing="${ls}">${t}</text>`)
    .join("");
  const body = `<svg xmlns="http://www.w3.org/2000/svg" width="1000" height="200">${fontCss("logo", "head")}${texts}</svg>
<script>Promise.all([document.fonts.load("700 80px 'ZGP Unbounded'"),document.fonts.load("600 20px 'ZGP Space Grotesk'")]).then(()=>{
const r={ok:document.fonts.check("700 80px 'ZGP Unbounded'")&&document.fonts.check("600 20px 'ZGP Space Grotesk'")};
document.querySelectorAll('text').forEach(t=>r[t.id]=t.getComputedTextLength());document.body.setAttribute('data-m',JSON.stringify(r));});</script>`;
  const file = htmlFile(body, 1000, 200);
  const dom = run(["--virtual-time-budget=6000", "--dump-dom", pathToFileURL(file).href]);
  rmSync(file, { force: true });
  const m = /data-m="([^"]*)"/.exec(dom);
  if (!m) throw new Error("Could not measure the fonts.");
  const r = JSON.parse(m[1].replaceAll("&quot;", '"'));
  if (!r.ok) throw new Error("Brand fonts did not load — run npm install first.");
  return { zentrix: r.zentrix - 3.2, chipU: r.chipU - 2.4, chipS: r.chipS - 2.4 };
}

/* --------------------------------------------------------------- assets */
const M = measure();
const files = [];
function save(name, svg, w, h, pngW = w, pngH = h, dirSvg = DIR.svg, dirPng = DIR.png) {
  writeFileSync(path.join(dirSvg, `${name}.svg`), svg);
  png(svg, pngW, pngH, path.join(dirPng, `${name}.png`));
  files.push(name);
}

/* 1. Logo mark */
save("zentrix-logo-mark", svgDoc(240, 240, markBody("zg"), markDefs("zg")), 240, 240, 1024, 1024);

/* 2. Horizontal logo: mark + ZENTRIX / GOLD PULSE + pulse tick. */
function logoFull(variant) {
  const zw = M.zentrix;
  const gw = zw * 0.7;
  const W = Math.ceil(270 + zw + 50);
  const H = 240;
  const light = variant === "light";
  const zFill = light ? C.bg : C.text;
  const gFill = light ? C.markDeep : C.mark;
  const pFill = light ? C.markDeep : C.accent;
  const px0 = 272 + gw + 26;
  const px1 = 270 + zw;
  const tick = px1 - px0 > 50 ? `<path d="${wave(px0, px1, 167, 16, px1 - px0)}" fill="none" stroke="${pFill}" stroke-opacity="0.75" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>` : "";
  const body =
    (variant === "dark" ? `<rect width="${W}" height="${H}" rx="28" fill="${C.bgDeep}"/>` : "") +
    mark(20, 0, 240) +
    `<text x="270" y="128" font-family="${ff("logo")}" font-weight="700" font-size="80" textLength="${r1(zw)}" lengthAdjust="spacing" fill="${zFill}">ZENTRIX</text>` +
    `<text x="272" y="178" font-family="${ff("head")}" font-weight="600" font-size="30" textLength="${r1(gw)}" lengthAdjust="spacing" fill="${gFill}">GOLD PULSE</text>` +
    tick;
  return { svg: svgDoc(W, H, fontCss("logo", "head") + body, markDefs("zg")), W, H };
}
for (const [name, v] of [
  ["zentrix-logo-full", "dark"],
  ["zentrix-logo-full-transparent", "transparent"],
  ["zentrix-logo-full-light-bg", "light"],
]) {
  const { svg, W, H } = logoFull(v);
  save(name, svg, W, H, W * 2, H * 2);
}

/* 3. Telegram channel photo (640×640, safe inside Telegram's circle crop). */
{
  const S = 640;
  const mid = 320;
  const amp = 34;
  const period = 160;
  const headX = 548;
  const headY = waveY(headX, 0, mid, amp, period);
  const defs =
    markDefs("zg") +
    `<radialGradient id="glow" cx="0.5" cy="0.46" r="0.5"><stop offset="0" stop-color="${C.accent}" stop-opacity="0.32"/><stop offset="1" stop-color="${C.accent}" stop-opacity="0"/></radialGradient>` +
    `<linearGradient id="trail" x1="420" x2="${headX}" y1="0" y2="0" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="${C.accent}" stop-opacity="0"/><stop offset="1" stop-color="${C.accentHi}"/></linearGradient>` +
    `<clipPath id="trailClip"><rect x="420" y="0" width="${headX - 420}" height="${S}"/></clipPath>`;
  const body =
    `<rect width="${S}" height="${S}" fill="${C.bg}"/>` +
    `<rect width="${S}" height="${S}" fill="url(#glow)"/>` +
    `<circle cx="320" cy="320" r="262" fill="none" stroke="${C.accent}" stroke-opacity="0.16" stroke-width="2" stroke-dasharray="3 10"/>` +
    `<circle cx="320" cy="320" r="228" fill="none" stroke="#FFFFFF" stroke-opacity="0.06" stroke-width="2"/>` +
    `<path d="${wave(0, S, mid, amp, period)}" fill="none" stroke="${C.accent}" stroke-opacity="0.24" stroke-width="3" stroke-linejoin="round"/>` +
    `<path d="${wave(0, S, mid, amp, period)}" fill="none" stroke="url(#trail)" stroke-width="4" stroke-linejoin="round" clip-path="url(#trailClip)"/>` +
    `<circle cx="${headX}" cy="${r1(headY)}" r="20" fill="${C.accent}" fill-opacity="0.28"/><circle cx="${headX}" cy="${r1(headY)}" r="7" fill="#FFFFFF"/>` +
    `<circle cx="320" cy="320" r="186" fill="${C.bg}"/>` +
    mark(320 - 204, 320 - 204, 408);
  save("telegram-channel-photo", svgDoc(S, S, body, defs), S, S);
}

/* 4. Telegram post header / pinned welcome post (1280×720). */
{
  const W = 1280;
  const H = 720;
  const wordSize = 84;
  const k = wordSize / 80;
  const zw = M.zentrix * k;
  const markSize = 176;
  const gap = 22;
  const lockW = markSize * (200 / 240) + gap + zw;
  const x0 = (W - lockW) / 2 - markSize * (20 / 240);
  const cy = 232;
  const textX = x0 + markSize * (220 / 240) + gap;

  const chip = (x, label, tw, color, glyph) => {
    const w = 24 + 22 + 12 + tw + 26;
    return {
      w,
      svg:
        `<rect x="${r1(x)}" y="492" width="${r1(w)}" height="54" rx="27" fill="${color}" fill-opacity="0.12" stroke="${color}" stroke-opacity="0.55" stroke-width="1.5"/>` +
        `<g transform="translate(${r1(x + 24)} 508) scale(${(22 / 24).toFixed(4)})">${glyphG({ ...glyph, color }, 2.2)}</g>` +
        `<text x="${r1(x + 24 + 22 + 12)}" y="526" font-family="${ff("head")}" font-weight="600" font-size="20" letter-spacing="2.4" fill="${color}">${label}</text>`,
    };
  };
  const wU = 24 + 22 + 12 + M.chipU + 26;
  const wS = 24 + 22 + 12 + M.chipS + 26;
  const cx0 = (W - (wU + 16 + wS)) / 2;
  const cU = chip(cx0, "UNLIMITED MODE", M.chipU, C.unlimited, GLYPHS.unlimited);
  const cS = chip(cx0 + wU + 16, "SAFE MODE", M.chipS, C.safe, GLYPHS["safe-mode"]);

  const pMid = 626;
  const pAmp = 26;
  const pPer = 150;
  const headX = Math.round(W * 0.7);
  const headY = waveY(headX, 0, pMid, pAmp, pPer);
  const defs =
    markDefs("zg") +
    `<radialGradient id="glow" cx="0.5" cy="0.3" r="0.6"><stop offset="0" stop-color="${C.accent}" stop-opacity="0.22"/><stop offset="1" stop-color="${C.accent}" stop-opacity="0"/></radialGradient>` +
    `<pattern id="grid" width="48" height="48" patternUnits="userSpaceOnUse"><path d="M48 0H0V48" fill="none" stroke="#FFFFFF" stroke-opacity="0.04" stroke-width="1"/></pattern>` +
    `<radialGradient id="gridFade" cx="0.5" cy="0.35" r="0.6"><stop offset="0" stop-color="#FFFFFF"/><stop offset="1" stop-color="#000000"/></radialGradient>` +
    `<mask id="gridMask"><rect width="${W}" height="${H}" fill="url(#gridFade)"/></mask>` +
    `<linearGradient id="trail" x1="0" x2="${headX}" y1="0" y2="0" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="${C.accent}" stop-opacity="0.1"/><stop offset="0.75" stop-color="${C.accent}" stop-opacity="0.55"/><stop offset="1" stop-color="${C.accentHi}"/></linearGradient>` +
    `<clipPath id="before"><rect x="0" y="0" width="${headX}" height="${H}"/></clipPath>` +
    `<clipPath id="after"><rect x="${headX + 22}" y="0" width="${W}" height="${H}"/></clipPath>`;
  const pd = wave(0, W, pMid, pAmp, pPer);
  const body =
    fontCss("logo", "head", "body") +
    `<rect width="${W}" height="${H}" fill="${C.bg}"/>` +
    `<rect width="${W}" height="${H}" fill="url(#grid)" mask="url(#gridMask)"/>` +
    `<rect width="${W}" height="${H}" fill="url(#glow)"/>` +
    mark(x0, cy - markSize / 2, markSize) +
    `<text x="${r1(textX)}" y="${r1(cy + 8 * k)}" font-family="${ff("logo")}" font-weight="700" font-size="${wordSize}" textLength="${r1(zw)}" lengthAdjust="spacing" fill="${C.text}">ZENTRIX</text>` +
    `<text x="${r1(textX + 2)}" y="${r1(cy + 58 * k)}" font-family="${ff("head")}" font-weight="600" font-size="${r1(30 * k)}" textLength="${r1(zw * 0.7)}" lengthAdjust="spacing" fill="${C.mark}">GOLD PULSE</text>` +
    `<text x="640" y="402" text-anchor="middle" font-family="${ff("head")}" font-weight="600" font-size="44" letter-spacing="-0.4" fill="${C.text}">MT5 Expert Advisor for XAUUSD</text>` +
    `<text x="640" y="452" text-anchor="middle" font-family="${ff("body")}" font-weight="500" font-size="25" fill="${C.text2}">Two engines · One switch · Live on-chart dashboard</text>` +
    cU.svg +
    cS.svg +
    `<path d="${pd}" fill="none" stroke="${C.accent}" stroke-opacity="0.18" stroke-width="2" stroke-linejoin="round" clip-path="url(#after)"/>` +
    `<path d="${pd}" fill="none" stroke="url(#trail)" stroke-width="3" stroke-linejoin="round" clip-path="url(#before)"/>` +
    `<circle cx="${headX}" cy="${r1(headY)}" r="16" fill="${C.accent}" fill-opacity="0.25"/><circle cx="${headX}" cy="${r1(headY)}" r="5.5" fill="#FFFFFF"/>` +
    `<text x="640" y="698" text-anchor="middle" font-family="${ff("body")}" font-weight="500" font-size="17" fill="${C.text3}">Trading gold and forex carries a high risk of loss. The EA is software, not financial advice.</text>`;
  save("telegram-post-header", svgDoc(W, H, body, defs), W, H);
}

/* 5. Icons: dark tile (for posts) + plain glyph (transparent). */
for (const [name, g] of Object.entries(GLYPHS)) {
  const defs =
    `<linearGradient id="tile" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${C.card}"/><stop offset="1" stop-color="${C.bg2}"/></linearGradient>` +
    `<radialGradient id="tint"><stop offset="0" stop-color="${g.color}" stop-opacity="0.22"/><stop offset="1" stop-color="${g.color}" stop-opacity="0"/></radialGradient>`;
  const body =
    `<rect x="1" y="1" width="126" height="126" rx="30" fill="url(#tile)" stroke="#FFFFFF" stroke-opacity="0.08" stroke-width="2"/>` +
    `<circle cx="64" cy="64" r="48" fill="url(#tint)"/>` +
    `<g transform="translate(30.4 30.4) scale(2.8)">${glyphG(g)}</g>`;
  save(`icon-${name}`, svgDoc(128, 128, body, defs), 128, 128, 512, 512, DIR.iconSvg, DIR.iconPng);
  writeFileSync(path.join(DIR.glyph, `${name}.svg`), svgDoc(24, 24, glyphG(g)));
}

console.log(`Brand kit written to ${path.relative(root, OUT)}/ (${files.length} assets, SVG + PNG).`);
