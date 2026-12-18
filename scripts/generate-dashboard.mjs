/**
 * Renders the on-chart dashboard previews used on the website:
 *   public/brand/dashboard-home.png    (HOME page)
 *   public/brand/dashboard-market.png  (MARKET page)
 *
 * An HTML recreation of the EA dashboard v2.2 in the current brand (azure logo
 * coin, Unbounded / Space Grotesk / Manrope), with clearly fake demo values.
 * Rendered at 2× (1248×1080) with the headless Chrome / Edge on this machine.
 *
 *   npm run dashboard               (set CHROME_PATH if the browser is not found)
 */
import { execFileSync } from "node:child_process";
import { existsSync, readFileSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import path from "node:path";
import { pathToFileURL } from "node:url";

const root = process.cwd();
const W = 624;
const H = 540;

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

const fontUrl = (pkg, file) => pathToFileURL(path.join(root, "node_modules", pkg, "files", file)).href;
const logo = readFileSync(path.join(root, "public/brand/logo-mark.svg"), "utf8");

/* ── EA pulse line (same waveform as the EA) ── */
const U = [0, 0.1, 0.12, 0.14, 0.16, 0.18, 0.26, 0.29, 0.33, 0.37, 0.4, 0.52, 0.56, 0.59, 0.62, 0.66, 1];
const Y = [0, 0, -0.13, -0.18, -0.13, 0, 0, 0.22, -1, 0.45, 0, 0, -0.22, -0.3, -0.22, 0, 0];
const PW = 488;
const PH = 18;
function wave(period, amp, mid) {
  let d = "";
  for (let k = -1; k * period < PW + period; k++) {
    U.forEach((u, i) => {
      if (d && i === 0) return;
      d += `${d ? "L" : "M"}${(k * period + u * period + 30).toFixed(1)} ${(mid + Y[i] * amp).toFixed(1)}`;
    });
  }
  return d;
}
const pulseD = wave(120, 8, 11);
const headX = 293;

/* ── small icons (drawn, not emoji) ── */
const I = {
  home: `<svg viewBox="0 0 24 24"><rect x="3.5" y="3.5" width="7" height="7" rx="2"/><rect x="13.5" y="3.5" width="7" height="7" rx="2"/><rect x="3.5" y="13.5" width="7" height="7" rx="2"/><rect x="13.5" y="13.5" width="7" height="7" rx="2"/></svg>`,
  market: `<svg viewBox="0 0 24 24" class="st"><path d="M2 12h4.5l2.5-6 4 12 2.5-6H22"/></svg>`,
  trades: `<svg viewBox="0 0 24 24" class="st"><circle cx="4.5" cy="6" r="1.2" class="f"/><circle cx="4.5" cy="12" r="1.2" class="f"/><circle cx="4.5" cy="18" r="1.2" class="f"/><path d="M9 6h12M9 12h12M9 18h12"/></svg>`,
  stats: `<svg viewBox="0 0 24 24"><rect x="3" y="13" width="4.5" height="8" rx="1.2"/><rect x="9.75" y="8" width="4.5" height="13" rx="1.2"/><rect x="16.5" y="3" width="4.5" height="18" rx="1.2"/></svg>`,
  setup: `<svg viewBox="0 0 24 24" class="st"><path d="M3 7h18M3 17h18"/><circle cx="15" cy="7" r="2.6" class="f"/><circle cx="8" cy="17" r="2.6" class="f"/></svg>`,
  inf: `<svg viewBox="0 0 32 16" class="st"><path d="M16 8c-2.6-3.6-4.6-5.4-7.4-5.4a5.4 5.4 0 0 0 0 10.8c2.8 0 4.8-1.8 7.4-5.4zm0 0c2.6 3.6 4.6 5.4 7.4 5.4a5.4 5.4 0 0 0 0-10.8C20.6 2.6 18.6 4.4 16 8z"/></svg>`,
  shield: `<svg viewBox="0 0 24 24"><path d="M12 2.5 4 5.5v6.2c0 4.9 3.4 8.6 8 9.8 4.6-1.2 8-4.9 8-9.8V5.5z"/></svg>`,
  check: `<svg viewBox="0 0 24 24" class="st"><path d="m6.5 12.5 3.6 3.5 7.4-8"/></svg>`,
  cross: `<svg viewBox="0 0 24 24" class="st"><path d="m7.5 7.5 9 9m0-9-9 9"/></svg>`,
};

const NAV = [
  ["HOME", I.home],
  ["MARKET", I.market],
  ["TRADES", I.trades],
  ["STATS", I.stats],
  ["SETUP", I.setup],
];

const css = `
@font-face{font-family:Unbounded;src:url("${fontUrl("@fontsource-variable/unbounded", "unbounded-latin-wght-normal.woff2")}") format("woff2");font-weight:200 900}
@font-face{font-family:Grotesk;src:url("${fontUrl("@fontsource-variable/space-grotesk", "space-grotesk-latin-wght-normal.woff2")}") format("woff2");font-weight:300 700}
@font-face{font-family:Manrope;src:url("${fontUrl("@fontsource-variable/manrope", "manrope-latin-wght-normal.woff2")}") format("woff2");font-weight:200 800}
*{margin:0;padding:0;box-sizing:border-box}
html,body{width:${W}px;height:${H}px;overflow:hidden;background:#0B0D11}
body{font-family:Manrope,sans-serif;color:#F4F6FA;font-variant-numeric:tabular-nums;-webkit-font-smoothing:antialiased}
.abs{position:absolute}
.g{font-family:Grotesk,sans-serif}
.cap{font-family:Grotesk,sans-serif;font-weight:600;letter-spacing:.14em;text-transform:uppercase}
svg{display:block}
/* icon styling; the logo coin (inside .coinwrap) keeps its own fills */
:not(.coinwrap)>svg *{fill:currentColor}
:not(.coinwrap)>svg.st *{fill:none;stroke:currentColor;stroke-width:2;stroke-linecap:round;stroke-linejoin:round}
:not(.coinwrap)>svg.st .f{fill:currentColor;stroke:none}
.panel{position:absolute;left:12px;top:12px;width:600px;height:516px;border-radius:24px;overflow:hidden;
 background:linear-gradient(180deg,#161920,#121419);border:1px solid rgba(255,255,255,.08)}
.rail{position:absolute;left:0;top:0;bottom:0;width:76px;background:#0E1015;border-right:1px solid rgba(255,255,255,.05)}
.coinwrap{position:absolute;left:7px;top:9px;width:62px;height:62px;border-radius:50%;
 background:radial-gradient(circle,rgba(91,157,255,.22),rgba(91,157,255,.04) 62%,transparent 70%)}
.coinwrap svg{position:absolute;left:4px;top:4px;width:54px;height:54px}
.nav{position:absolute;left:8px;width:60px;height:54px;border-radius:12px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:6px;color:#CBD1DC}
.nav svg{width:19px;height:19px}
.nav span{font-family:Grotesk;font-weight:700;font-size:7.5px;letter-spacing:.1em}
.nav.on{background:rgba(91,157,255,.12);border:1px solid rgba(91,157,255,.5);color:#A9CCFF}
.navbar{position:absolute;left:1px;width:3px;height:24px;border-radius:2px;background:#5B9DFF}
.collapse{position:absolute;left:20px;top:458px;width:36px;height:36px;border-radius:10px;background:#0B0D11;border:1px solid rgba(255,255,255,.12)}
.collapse:after{content:"";position:absolute;left:11px;top:17px;width:14px;height:2px;border-radius:1px;background:#F4F6FA}
.word{position:absolute;left:92px;top:22px;display:inline-flex;flex-direction:column;align-items:flex-start}
.word .z{font-family:Unbounded;font-weight:700;font-size:21px;letter-spacing:.04em;line-height:1;color:#F4F6FA}
.word .p{font-family:Grotesk;font-weight:600;font-size:7.6px;letter-spacing:.52em;line-height:1;color:#A9CCFF;margin-top:8px;white-space:nowrap}
.switch{position:absolute;left:352px;top:16px;width:232px;height:40px;border-radius:20px;background:#0B0D11;border:1px solid rgba(255,255,255,.1)}
.switch .u{position:absolute;left:14px;top:0;height:38px;display:flex;align-items:center;gap:10px;color:#CBD1DC}
.switch .u svg{width:16px;height:8px}
.switch .u svg *{stroke-width:2.6}
.switch .s{position:absolute;right:3px;top:3px;width:112px;height:32px;border-radius:16px;display:flex;align-items:center;justify-content:center;gap:9px;
 background:linear-gradient(180deg,#6BEACB,#3DDBB5);color:#05251D;box-shadow:0 0 18px -4px rgba(61,219,181,.55)}
.switch .s svg{width:11px;height:11px}
.lbl{font-family:Grotesk;font-weight:700;font-size:9.5px;letter-spacing:.12em}
.caption{position:absolute;right:16px;top:61px;font-size:8.6px;font-weight:600;color:#CBD1DC}
.ticker{position:absolute;left:92px;top:78px;width:492px;height:48px;border-radius:14px;background:#171A21;border:1px solid rgba(91,157,255,.3)}
.dot{position:absolute;width:6px;height:6px;border-radius:50%}
.pill{position:absolute;left:328px;top:11px;width:154px;height:25px;border-radius:13px;border:1px solid rgba(61,219,181,.5);background:rgba(61,219,181,.08);
 display:flex;align-items:center;padding-left:12px;gap:8px;color:#3DDBB5}
.pulse{position:absolute;left:96px;top:129px;width:${PW}px;height:${PH}px}
.card{position:absolute;border-radius:14px;background:linear-gradient(180deg,#1A1D24,#16191F);border:1px solid rgba(255,255,255,.07)}
.tick{position:absolute;left:10px;top:11px;width:3px;height:12px;border-radius:2px;background:linear-gradient(#A9CCFF,#5B9DFF)}
.k{font-family:Grotesk;font-weight:600;font-size:8.6px;letter-spacing:.14em;color:#CBD1DC;text-transform:uppercase}
.v{font-family:Grotesk;font-weight:600;color:#F4F6FA;letter-spacing:-.01em;line-height:1}
.hint{font-family:Grotesk;font-weight:600;font-size:8.4px;color:#98A0AF;letter-spacing:.02em}
.green{color:#3FE08B}.teal{color:#3DDBB5}.amber{color:#FFB547}.red{color:#FF5F6D}.muted{color:#98A0AF}
.btn{position:absolute;top:398px;height:48px;border-radius:14px;display:flex;align-items:center;justify-content:center;gap:12px}
.foot{position:absolute;left:92px;width:492px;text-align:center}
.row{position:absolute;left:12px;width:288px;height:30px;display:flex;align-items:center;border-bottom:1px solid rgba(255,255,255,.05)}
.row:last-of-type{border-bottom:0}
.ic{width:15px;height:15px;border-radius:50%;display:grid;place-items:center;margin-right:9px}
.ic svg{width:11px;height:11px}
.ic svg *{stroke-width:2.8}
.row .n{font-size:9.6px;font-weight:600;color:#E3E7EE}
.row .r{margin-left:auto;font-family:Grotesk;font-weight:700;font-size:9.4px;letter-spacing:.02em}
`;

function shell(active, content, { guards = true } = {}) {
  const nav = NAV.map(([label, icon], i) => {
    const top = 96 + i * 60;
    return `${i === active ? `<div class="navbar" style="top:${top + 15}px"></div>` : ""}<div class="nav${i === active ? " on" : ""}" style="top:${top}px">${icon}<span>${label}</span></div>`;
  }).join("");

  return `<!doctype html><html><head><meta charset="utf-8"><style>${css}</style></head><body>
<div class="panel">
 <div class="rail"><div class="coinwrap">${logo}</div>${nav}<div class="collapse"></div></div>

 <div class="word"><span class="z">ZENTRIX</span><span class="p">GOLD PULSE</span></div>

 <div class="switch">
  <div class="u">${I.inf}<span class="lbl">UNLIMITED</span></div>
  <div class="s">${I.shield}<span class="lbl">LOW RISK</span></div>
 </div>
 <div class="caption">Low Risk: M15 signals · Risk 1.0% · R:R 1.8</div>

 <div class="ticker">
  <span class="dot" style="left:14px;top:21px;background:#3FE08B"></span>
  <span class="abs lbl" style="left:26px;top:18px;color:#CBD1DC;letter-spacing:.06em">XAUUSD</span>
  <span class="abs v" style="left:98px;top:14px;font-size:19px">2654.32</span>
  <span class="abs g green" style="left:208px;top:17px;font-size:9.4px;font-weight:700">▲ &nbsp;+12.45 &nbsp;+0.47%</span>
  <div class="pill"><span class="dot" style="position:static;background:#3DDBB5"></span><span class="lbl" style="font-size:10px">SCANNING</span></div>
 </div>

 <svg class="pulse" viewBox="0 0 ${PW} ${PH}">
  <defs>
   <linearGradient id="tr" x1="${headX - 130}" x2="${headX}" y1="0" y2="0" gradientUnits="userSpaceOnUse">
    <stop offset="0" stop-color="#5B9DFF" stop-opacity="0"/><stop offset=".7" stop-color="#5B9DFF" stop-opacity=".8"/><stop offset="1" stop-color="#A9CCFF"/></linearGradient>
   <clipPath id="base"><rect x="0" y="0" width="${headX - 130}" height="${PH}"/><rect x="${headX + 12}" y="0" width="${PW}" height="${PH}"/></clipPath>
   <clipPath id="trail"><rect x="${headX - 130}" y="0" width="130" height="${PH}"/></clipPath>
  </defs>
  <path d="${pulseD}" style="fill:none;stroke:#5B9DFF;stroke-opacity:.35;stroke-width:.9" clip-path="url(#base)"/>
  <path d="${pulseD}" style="fill:none;stroke:url(#tr);stroke-width:1.8;stroke-linejoin:round" clip-path="url(#trail)"/>
  <circle cx="${headX}" cy="11" r="7" style="fill:#5B9DFF;fill-opacity:.25"/>
  <circle cx="${headX}" cy="11" r="2.6" style="fill:#fff"/>
 </svg>

 ${content}

 ${guards ? `<div class="foot" style="top:461px;font-size:8.6px;font-weight:600;color:#CBD1DC">Low Risk guards · Trades 1/8 · Loss streak 0/3 · Day <span class="green">+0.81%</span> / −3.0%</div>` : ""}
 <div class="foot cap" style="top:496px;font-size:7px;letter-spacing:.18em;color:#98A0AF">Zentrix Gold Pulse · Precision · Discipline · Consistency</div>
</div>
</body></html>`;
}

/* ── HOME ── */
const small = (x, y, label, value, hint, extra = "") => `
 <div class="card" style="left:${x}px;top:${y}px;width:240px;height:60px">
  <span class="tick"></span><span class="abs k" style="left:20px;top:12px">${label}</span>
  <span class="abs v" style="left:16px;top:32px;font-size:16px">${value}</span>
  <span class="abs hint" style="right:14px;top:36px">${hint}</span>${extra}
 </div>`;

const home = shell(
  0,
  `
 <div class="card" style="left:92px;top:160px;width:492px;height:88px">
  <span class="abs k" style="left:16px;top:17px">Equity</span>
  <span class="abs v" style="left:15px;top:41px;font-size:28px">$10,482.35</span>
  <span class="abs" style="left:280px;top:12px;bottom:12px;width:1px;background:rgba(255,255,255,.08)"></span>
  <span class="abs k" style="left:296px;top:17px">Today's P/L</span>
  <span class="abs v green" style="left:296px;top:38px;font-size:17px">+$84.20</span>
  <span class="abs g green" style="left:296px;top:62px;width:74px;height:18px;border-radius:9px;background:rgba(63,224,139,.13);border:1px solid rgba(63,224,139,.4);font-size:8.6px;font-weight:700;display:grid;place-items:center">+0.81%</span>
 </div>
 ${small(92, 258, "Balance", "$10,398.15", "FREE $9,870.00")}
 ${small(344, 258, "Floating P/L", '<span class="green">+$84.20</span>', "+0.81% BAL")}
 ${small(92, 328, "Open trades", "1", "UNL 0 · LOW 1")}
 ${small(
   344,
   328,
   "Drawdown",
   "0.00%",
   "PEAK 1.2%",
   `<span class="abs" style="left:16px;top:51px;width:208px;height:3px;border-radius:2px;background:rgba(255,255,255,.08)"></span><span class="abs" style="left:16px;top:51px;width:6px;height:3px;border-radius:2px;background:#F4F6FA"></span>`,
 )}

 <div class="card" style="left:92px;top:398px;width:120px;height:48px">
  <span class="abs" style="left:12px;top:15px;width:34px;height:18px;border-radius:9px;background:#33B36E"></span>
  <span class="abs" style="left:30px;top:17px;width:14px;height:14px;border-radius:50%;background:#fff"></span>
  <span class="abs k" style="left:56px;top:11px">Algo</span>
  <span class="abs g green" style="left:56px;top:25px;font-size:10.5px;font-weight:700">ON</span>
 </div>
 <div class="btn" style="left:222px;width:178px;border:1px solid rgba(255,181,71,.75);background:rgba(255,181,71,.1)">
  <span style="display:flex;gap:3px"><span style="width:4px;height:15px;border-radius:2px;background:#FFB547"></span><span style="width:4px;height:15px;border-radius:2px;background:#FFB547"></span></span>
  <span class="lbl" style="font-size:10px">PAUSE ENGINE</span>
 </div>
 <div class="btn" style="left:410px;width:174px;border:1px solid rgba(255,95,109,.75);background:rgba(255,95,109,.1)">
  <span style="width:15px;height:15px;border-radius:4px;border:2px solid #FF5F6D"></span>
  <span class="lbl" style="font-size:10px">CLOSE ALL</span>
 </div>`,
);

/* ── MARKET ── */
const SCAN = [
  ["H1 Trend", "BULLISH", "green", true],
  ["Daily Bias", "ABOVE OPEN", "green", true],
  ["Trend Strength", "ADX 27.4", "", true],
  ["Momentum", "RSI 58.6", "", true],
  ["Entry Candle", "WAITING", "muted", false],
  ["Volatility", "NORMAL 1.08x", "", true],
  ["Spread", "24 pts", "", true],
  ["Session", "LONDON / NY", "teal", true],
  ["News (USD)", "NEXT IN 2h 15m", "amber", true],
];
const rows = SCAN.map(
  ([n, v, tone, ok], i) => `
  <div class="row" style="top:${25 + i * 30}px">
   <span class="ic" style="background:${ok ? "rgba(63,224,139,.16)" : "rgba(255,95,109,.16)"};color:${ok ? "#3FE08B" : "#FF5F6D"}">${ok ? I.check : I.cross}</span>
   <span class="n">${n}</span><span class="r ${tone}">${v}</span>
  </div>`,
).join("");

const R = 45;
const C = 2 * Math.PI * R;
const arc = (8 / 9) * C;
const guardRow = (y, k, v, tone = "") =>
  `<span class="abs" style="left:320px;top:${y}px;font-size:9.4px;font-weight:600;color:#CBD1DC">${k}</span><span class="abs g ${tone}" style="right:12px;top:${y}px;font-size:10px;font-weight:700">${v}</span>`;

const market = shell(
  1,
  `
 <div class="card" style="left:92px;top:160px;width:492px;height:318px">
  <span class="tick" style="top:12px;height:13px"></span>
  <span class="abs lbl" style="left:22px;top:12px;font-size:10.4px;color:#F4F6FA">MARKET SCANNER</span>
  <span class="abs g muted" style="left:182px;top:13px;font-size:9px;font-weight:600">M15 / H1</span>
  ${rows}
  <span class="abs" style="left:310px;top:30px;height:276px;width:1px;background:rgba(255,255,255,.08)"></span>

  <svg class="abs" style="left:355px;top:38px;width:96px;height:96px" viewBox="0 0 100 100">
   <circle cx="50" cy="50" r="${R}" style="fill:none;stroke:rgba(255,255,255,.07);stroke-width:9"/>
   <circle cx="50" cy="50" r="${R}" transform="rotate(-90 50 50)" style="fill:none;stroke:#5B9DFF;stroke-width:9;stroke-linecap:round;stroke-dasharray:${arc.toFixed(2)} ${C.toFixed(2)}"/>
  </svg>
  <span class="abs v" style="left:355px;width:96px;top:68px;text-align:center;font-size:21px">8/9</span>
  <span class="abs cap" style="left:355px;width:96px;top:94px;text-align:center;font-size:6.8px;color:#CBD1DC">Confluence</span>

  <span class="abs lbl" style="left:322px;top:146px;width:158px;height:26px;border-radius:13px;border:1px solid rgba(255,255,255,.2);background:rgba(255,255,255,.04);display:grid;place-items:center;font-size:8.4px">BUY BIAS · WAITING</span>

  ${guardRow(195, "Trades today", "1 / 8")}
  ${guardRow(225, "Loss streak", "0 / 3")}
  ${guardRow(255, "Day P/L", "+0.81% / −3%", "green")}
 </div>`,
  { guards: false },
);

for (const [name, html] of [
  ["dashboard-home", home],
  ["dashboard-market", market],
]) {
  const file = path.join(tmpdir(), `zentrix-${name}.html`);
  writeFileSync(file, html);
  const out = path.join(root, "public", "brand", `${name}.png`);
  execFileSync(
    browser,
    [
      "--headless=new",
      "--disable-gpu",
      "--hide-scrollbars",
      "--force-device-scale-factor=2",
      `--window-size=${W},${H}`,
      "--virtual-time-budget=4000",
      "--allow-file-access-from-files",
      `--screenshot=${out}`,
      pathToFileURL(file).href,
    ],
    { stdio: "ignore" },
  );
  console.log(`Wrote ${path.relative(root, out)}`);
}
