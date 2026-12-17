# Zentrix Gold Pulse — Website

Minimal marketing site for **Zentrix Gold Pulse**, an MT5 Expert Advisor for XAUUSD.
One product, one **Lifetime** license (1 real MT5 account), bought directly on **Telegram**.

- **Frontend:** React + Vite + TypeScript + Tailwind CSS (`client/`)
- **Backend:** Node.js + Express (`server/`): serves the site, per-page SEO tags, `sitemap.xml`, `robots.txt`
- **Shared:** `shared/site.ts` (all editable content), `shared/seo.ts` (page titles / descriptions)

```
client/src/
  components/home/     Hero (banner) + Sections (Engines, Safe Mode, Risk, Dashboard, Pricing, FAQ, CTA)
  components/brand/    Logo, PulseLine, icons
  components/ui/       Button, BuyButton (Telegram), Accordion, RiskLine, Reveal, layout
  components/layout/   Navbar, Footer, Layout
  pages/               HomePage, DocsPage, NotFoundPage, legal/*
  data/                safe-conditions.ts, docs.ts (inputs tables)
server/src/            index.ts, seo.ts, env.ts
shared/                site.ts, seo.ts
public/                brand images, og.png
```

Pages: `/` · `/checkout` · `/docs` (setup guide) · `/legal/risk-disclaimer` · `/legal/terms` · `/legal/privacy` · `/legal/refund-policy` · 404.

## Run locally

Requires **Node.js 20.12+**.

```bash
npm install
npm run dev        # http://localhost:5173 (API/SEO server on :3001)
```

| Script | What it does |
|---|---|
| `npm run dev` | Vite dev server + Node server with auto-reload |
| `npm run build` | Build the React app to `dist/client` and bundle the server to `dist/server` |
| `npm run check` | Type-check + lint + build (run before pushing) |
| `npm start` | Run the production server (serves the built site) |
| `npm run lint` | ESLint |
| `npm run og` | Regenerate `public/og.png` with your installed Chrome/Edge (`CHROME_PATH` if not found) |

## Edit the content — `shared/site.ts`

- `brand.telegram` — **your Telegram username (no @).** Buy → `/checkout` → "Continue on Telegram" opens this chat.
- `buyMessage` — the message pre-filled in Telegram and shown in the checkout pop-up.
- `checkout.online` — `false` shows "Coming soon" for online payment.
- `plan.price` — the price (number); `null` shows "Pricing".
- `brand.supportEmail`, `brand.siteUrl`, `brand.legalName`, `delivery`.
- `verifiedResults` — real Myfxbook / FXBlue / backtest links only (backtests are labelled *hypothetical*).
- `testimonials` + `features.testimonials` — real, owner-supplied entries only.
- `faq` — questions and answers.

Replace every `[OWNER: …]` placeholder (search the project): legal pages, Docs "Updates", `legalName`.

## Environment variables

| Variable | Purpose |
|---|---|
| `SITE_URL` | Public URL (canonical links, sitemap, OG tags) |
| `PORT` | Server port (hosting platforms set it automatically) |

## Deploy on Hostinger (Node.js app)

1. hPanel → **Websites → Add website → Node.js Apps** → **Import Git repository** → connect GitHub and pick this repo (branch `main`).
2. Build settings:
   - Node.js version: **22.x** (20.12 or newer)
   - Install: `npm install` (or `npm ci`) · Build command: `npm run build`
   - Start command: `npm start` (entry file: `dist/server/index.js`)
3. Environment variables: `SITE_URL=https://your-domain.com` (Hostinger sets `PORT` itself).
4. Deploy, then connect your domain. Every new push to `main` can be redeployed from hPanel.

The build tools (Vite, Tailwind, esbuild) are normal dependencies, so the build also works when the host skips devDependencies.
Any VPS works the same way: `npm ci && npm run build && npm start` (e.g. with pm2 behind Nginx + HTTPS).

## Replace the screenshots

`public/brand/dashboard-home.png` and `dashboard-market.png` are rendered by `npm run dashboard` (demo values). Replace them with real MT5 screenshots if you like (same names).

## Honesty rules (see CLAUDE.md §5)

No profit promises, no invented numbers, reviews or user counts. A risk line sits next to every Buy button and in the footer.
