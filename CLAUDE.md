# Zentrix Gold Pulse — Website (project guide for Claude)

This file is the permanent project guide. Read it before every task and keep all work consistent with it.
If a request conflicts with this file, follow the request but point out the conflict.

## 1. What this website is

A minimal, premium marketing and sales website for **Zentrix Gold Pulse**, a MetaTrader 5 (MT5) Expert Advisor (trading bot) for **XAUUSD (gold)**.

Goals, in order:
1. Explain clearly what the bot does: its two modes, the risk controls and the on-chart dashboard.
2. Let a trader buy a license: choose a plan, fill an order form, see the payment instructions or link.
3. Give buyers an installation guide and an inputs reference (Docs page).

Audience: retail forex/gold traders (beginner to experienced), mostly on mobile. They are sceptical of "too good to be true" bots, so **honest, precise and calm** beats hype.

## 2. Tech stack and conventions

- **Next.js (latest stable, App Router) + TypeScript (strict) + Tailwind CSS.** Use `next/font` for fonts and `next/image` for images.
- Deploy target: **Vercel**. No database in v1.
- Validation: `zod`. Icons: `lucide-react`, plus custom SVGs where noted (∞ icon, shield, pulse line).
- Animation: CSS only, or `framer-motion` used sparingly. Always respect `prefers-reduced-motion`.
- **All editable business content lives in one file: `src/config/site.ts`** (brand, prices, plans, payment methods, contact links, feature flags, verified-results links). Pages never hard-code prices or contact details.
- Component folders: `src/components/ui` (primitives), `src/components/sections` (landing sections), `src/components/brand` (logo, pulse line, engine switch, confluence ring).
- Scripts must work: `npm run dev`, `npm run build`, `npm run lint`. Before saying a task is finished, run `npm run build` and `npm run lint` and fix every error.
- Write UI text in English. Keep copy short.
- Use lowercase-kebab file names for routes and PascalCase for components.

## 3. Brand and design system (must match the EA dashboard v2.1)

**Theme:** dark only, minimal, neutral graphite with one azure accent. Lots of space, thin 1px borders, soft rounded cards. No glassmorphism overload, no neon, no stock photos.

**The gold rule:** gold is used **only** for the logo mark and the small "GOLD PULSE" line of the wordmark. No gold buttons, gold backgrounds or gold borders.

### Colour tokens (define as CSS variables + Tailwind theme)

| Token | Hex | Use |
|---|---|---|
| `--bg` | `#0B0D11` | page background |
| `--bg-2` | `#111318` | alternate section background |
| `--surface` | `#14171D` | card bottom / inputs |
| `--card` | `#1A1D24` | cards |
| `--border` | `rgba(255,255,255,0.08)` | hairlines, card borders |
| `--text` | `#F4F6FA` | primary text |
| `--text-2` | `#CBD1DC` | secondary text |
| `--text-3` | `#98A0AF` | captions, hints (never below this contrast) |
| `--accent` | `#5B9DFF` | primary buttons, links, active states, pulse line |
| `--accent-hi` | `#A9CCFF` | hover, glow |
| `--unlimited` | `#9B8CFF` | UNLIMITED MODE (violet) |
| `--safe` | `#3DDBB5` | SAFE MODE (teal) |
| `--profit` | `#3FE08B` | positive numbers |
| `--loss` | `#FF5F6D` | negative numbers, danger |
| `--warn` | `#FFB547` | warnings, risk labels |
| `--gold` | `#D9B56A` | logo + "GOLD PULSE" only |
| `--gold-hi` | `#F4DCA0` | logo highlight only |

### Typography
- Headings: **Sora** (600–700, slightly tight tracking). Body/UI: **Inter**. All numbers: `font-variant-numeric: tabular-nums`.
- Small uppercase labels use letter-spacing ~0.12em.
- Minimum body text 16px on mobile, captions never below 13px. Text must be easy to read (WCAG AA contrast).

### Wordmark
- Logo mark: `public/brand/logo-mark.svg` (gold coin with a "Z" whose diagonal is a heartbeat).
- Wordmark = mark + **"ZENTRIX"** (large, white, heavy, tracking ~0.08em) with **"GOLD PULSE"** underneath (small, gold, wide tracking, about 70% of the ZENTRIX width). ZENTRIX must always be clearly bigger than GOLD PULSE. Build the wordmark in HTML/CSS (not as text inside an SVG).

### Signature elements (reuse across the site)
1. **Pulse line** — a thin azure ECG line with a moving bright head and fading trail, the same waveform as the EA. Waveform keypoints (phase 0–1 → height, up is negative), repeated every ~120px:
   `u = [0,.10,.12,.14,.16,.18,.26,.29,.33,.37,.40,.52,.56,.59,.62,.66,1]`
   `y = [0,0,-.13,-.18,-.13,0,0,.22,-1,.45,0,0,-.22,-.30,-.22,0,0]`
   Build as an inline SVG path + CSS/JS animation (animate the head along the path; static when reduced motion is on).
2. **Engine switch** — a pill toggle: `∞ UNLIMITED` (violet when active) | `🛡 SAFE MODE` (teal when active). Use drawn SVG icons, not emoji.
3. **Confluence ring** — circular progress ring showing "8/9" conditions.
4. **Scanner rows** — check/cross icon + label + right-aligned value (like the EA's MARKET page).
5. **Dashboard replica** — an HTML/CSS recreation of the EA's on-chart dashboard (side rail, ticker, pulse band, cards) with clearly fake demo values and a small "Demo preview" label. Clicking the engine switch changes the content (Unlimited vs Safe status and captions).

Reference images of the real dashboard: `public/brand/dashboard-home.png`, `public/brand/dashboard-market.png` (approximate renders; the owner will replace them with real MT5 screenshots later).

## 4. Product facts (use exactly these; do not invent features)

**Platform:** MetaTrader 5 Expert Advisor, symbol XAUUSD. Signals on M15, trend on H1 (Safe Mode). Works on any MT5 broker that offers gold; a VPS is recommended for 24/5 running. Version 2.1.

**Two modes, switched live from the on-chart dashboard** (click twice to confirm). The chosen mode is remembered after a terminal restart. Each mode uses its own magic number, so their trades never mix. Open trades of the other mode keep their SL/TP.

### UNLIMITED MODE (aggressive, higher risk)
The original fast logic:
- Trades with the daily-open bias: buys while price is above the daily open, sells while below. With Dual Mode ON, both sides trade.
- Opens a new position every *Open Distance* points (default 150) as price moves, so it can hold many positions at once (up to *Max Trade Count*, default 100).
- Fixed Take Profit 800 points and Stop Loss 3000 points per position (defaults), optional trailing stop (400 points).
- Optional Daily 30% Profit Stop and a Max Drawdown % close-all.
- Manual sub-mode: a fixed Buy or Sell direction chosen by the trader.
- Must always be labelled **High risk** in the UI.

### SAFE MODE (filtered, risk-first)
Decides only on **closed M15 candles** and opens **one position at a time** (no stacking, no grid). A trade needs all of:
1. **H1 trend:** EMA50 vs EMA200, price on the right side of EMA50, EMA50 sloping.
2. **Daily bias:** price on the same side of the daily open.
3. **Trend strength:** ADX(14) ≥ 20 with +DI/−DI agreeing.
4. **Momentum:** RSI(14) between 50–68 and rising (mirror for sells).
5. **Pullback entry:** pullback into the EMA21 zone + a confirmation candle, not over-extended.
6. **Volatility:** ATR within a normal band (not too quiet, not extreme).
7. **Spread:** below 12% of ATR.
8. **Session:** London / New York (Asian optional).
9. **News:** pauses 45 min before to 30 min after USD high-impact news (needs the live terminal; not available in the Strategy Tester).
Plus: Friday guard (no new trades after 18:00 GMT) and "never chase" (skips if price ran away from the signal candle).

Risk management in Safe Mode:
- Stop loss = 1.6 × ATR, take profit = 1.8R; lot size from **1% risk per trade** (or a fixed lot).
- **Break-even at 1R** (+0.1R locked) with a **50% partial close**; **ATR trailing** from 1.3R.
- **Smart exit:** closes an unprotected trade early if the trend structure breaks.
- **Daily guards:** max 4 trades/day, stop for the day after 2 losses in a row, 3% daily loss limit (closed + floating), 30-minute cooldown between trades.
- Safe Mode **reduces** risk; it does **not** remove it. Never imply it cannot lose.

### On-chart dashboard
Pages: **HOME** (equity, today's P/L, balance, floating P/L, open trades per mode, drawdown meter, Algo status, Pause/Resume, Close All with confirm) · **MARKET** (9-condition scanner + confluence ring + daily guards) · **TRADES** (open positions of both modes with mode tag, SL lock status) · **STATS** (this week's equity curve, win rate, profit factor, net) · **SETUP** (read-only inputs for both modes). Also: live price ticker, animated pulse line, status (Running / Scanning / In trade / News pause / Cooldown …), collapsible bar, adjustable size, and a matching chart colour theme.

### License
- Locked to the buyer's **MT5 real account number** + a license key. Demo accounts: any. **The order form must collect the MT5 account number.**
- Delivery: the owner sends the `.ex5` file and license details by email/Telegram after payment (manual in v1).

## 5. Honesty and compliance rules (non-negotiable)

- **No profit promises.** Never write "guaranteed", "no loss", "risk-free", "passive income", "100% win rate", or invented percentages.
- **No fabricated data.** No made-up performance numbers, equity curves, trader counts, reviews or testimonials. The Performance section shows only what is in `site.ts → verifiedResults` (e.g. Myfxbook / FXBlue links, real backtest reports). If empty, show an honest "Verified results coming soon" state.
- Any backtest figure must be labelled *hypothetical/simulated* with the note that past or simulated performance does not guarantee future results.
- Testimonials section is **off by default** (`features.testimonials = false`) and only renders real, owner-supplied entries.
- Show a short risk warning near every Buy button and in the footer, and a full **Risk Disclaimer** page: trading leveraged products (forex, CFDs, gold) carries a high risk of losing money; the EA is software, not financial advice; users are responsible for their settings, broker and capital; test on demo first.
- Never collect or store card numbers. Payments happen on the payment provider's page or by the instructions shown.

## 6. Site map

| Route | Purpose |
|---|---|
| `/` | Landing page (all main sections) |
| `/pricing` | Plans + what's included + license note + FAQ excerpt |
| `/checkout` | Order form (plan pre-selected via `?plan=`) |
| `/checkout/success` | Order received: order ID, payment instructions/link, next steps |
| `/docs` | Installation guide + inputs reference for both modes + troubleshooting |
| `/faq` | Full FAQ |
| `/contact` | Telegram / WhatsApp / email (from config) |
| `/legal/risk-disclaimer`, `/legal/terms`, `/legal/privacy`, `/legal/refund-policy` | Legal pages with clear placeholders where the owner must add business details |
| `not-found` | Branded 404 |

## 7. Ordering flow (v1, no database)

1. `/checkout` form fields: full name, email, Telegram username (optional), WhatsApp (optional), **MT5 account number** (digits), broker / server name, plan, payment method, checkboxes "I have read the Risk Disclaimer" and "I agree to the Terms & Refund Policy" (both required), hidden honeypot field.
2. `POST /api/orders`: validate with zod, create an order ID like `ZGP-YYYYMMDD-XXXX`, send a notification to the owner:
   - Telegram Bot API if `TELEGRAM_BOT_TOKEN` and `TELEGRAM_CHAT_ID` are set,
   - and/or email via Resend if `RESEND_API_KEY`, `ORDER_EMAIL_TO`, `ORDER_EMAIL_FROM` are set,
   - in development with nothing configured, log the order to the console.
   Basic abuse protection: honeypot + simple per-IP rate limit.
3. Redirect to `/checkout/success?order=…&plan=…&method=…` showing the order ID (to use as payment reference), the selected method's instructions or payment link from config, and next steps ("License delivered within X hours").
4. Payment methods are **provider-agnostic** and configured in `site.ts`, e.g. `{ id, label, type: "link" | "crypto" | "bank" | "contact", url?, network?, address?, details?, note? }`. Show a "copy" button for crypto addresses and order IDs.

Environment variables (document them in `.env.example` and the README): `TELEGRAM_BOT_TOKEN`, `TELEGRAM_CHAT_ID`, `RESEND_API_KEY`, `ORDER_EMAIL_TO`, `ORDER_EMAIL_FROM`, `NEXT_PUBLIC_SITE_URL`.

## 8. Docs content: inputs reference

Render as clean tables (name · default · what it does), grouped.

**Engine:** Start Engine = SAFE (switch any time on the dashboard).

**Unlimited Mode:** Trading Mode (Auto/Manual) = Auto · Dual Mode = Off · Manual Direction = None · Initial Lot Size = 0.01 · Open Distance = 150 pts · Take Profit = 800 pts · Stop Loss = 3000 pts · Enable Trailing Stop = false · Trailing Stop Points = 400 · Daily 30% Profit Stop = Off · Max Trade Count = 100 · Max Drawdown % = 100 (also protects Safe trades) · Start/Stop Trading Hour = 0/24.

**Safe Mode:** Signal TF = M15 · Trend TF = H1 · Risk per trade = 1% (0 = fixed lot) · Fixed lot = 0.01 · Reward:Risk = 1.8 · SL = 1.6×ATR · Break-even at 1.0R · Partial close 50% = on · Trailing start 1.3R · Trailing distance 1.2×ATR · Max open positions = 1 · Max trades/day = 4 · Loss-streak stop = 2 · Daily loss limit = 3% · Min gap = 30 min · Min ADX = 20 · Max spread = 12% of ATR · Daily bias = on · Smart exit = on · News filter = on (45 min before / 30 after) · Sessions: Asian off, London on, New York on · Friday guard = on · Magic number 889901.

**Dashboard & chart:** Dashboard size = 1.0 (0.8–1.6) · Apply chart theme = on · Pulse animation = on.

**Installation steps:** copy the `.ex5` to `MQL5/Experts` (File → Open Data Folder) → restart MT5 or refresh Navigator → open an XAUUSD chart → drag the EA onto it → enable "Allow Algo Trading" and the toolbar Algo Trading button → enter license details → choose the start engine → OK. Recommend demo testing first and a VPS for live use.

**Troubleshooting:** "Unauthorized account" (license/account number), "Algo Off" (enable Algo Trading), no Safe trades (filters/sessions/news/daily guards are working as designed; check the MARKET page), "MIN LOT > RISK" (small account → raise risk % or use a fixed lot), news shows N/A in Strategy Tester (expected).

## 9. Quality bar

- Mobile-first and perfect at 360px wide; then tablet and desktop (max content width ~1200px).
- Lighthouse 90+ on Performance, Accessibility, Best Practices and SEO.
- Accessible: semantic HTML, focus rings, labels on every input, alt text, keyboard-usable engine switch, AA contrast.
- SEO: per-page metadata, Open Graph image generated with `next/og` in the brand style, `sitemap.xml`, `robots.txt`, JSON-LD `Product` (without fake ratings).
- No layout shift from fonts or images. No console errors.
- Optional TradingView ticker-tape widget (XAUUSD and related), behind `features.tradingViewTicker`, loaded lazily.
