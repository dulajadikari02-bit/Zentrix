# Build prompt — paste this into Claude (VS Code extension)

---

You are building the complete website for **Zentrix Gold Pulse**, an MT5 gold trading bot (Expert Advisor). Read **`CLAUDE.md`** in this folder first: it contains the brand and design system, the exact product facts, the honesty rules, the site map and the ordering flow. Follow it strictly.

This folder already contains `CLAUDE.md`, `BUILD_PROMPT.md` and `public/brand/` (logo and dashboard images). **Do not delete or overwrite them.** `create-next-app` refuses non-empty folders, so either scaffold into a temporary folder and move the generated files in, or create the Next.js config files by hand.

Start with a short plan (stack, folder structure, components, pages). Then build the whole site in one go. Only stop to ask me if something is truly blocked.

## 1. Setup
- Next.js (latest stable, App Router) + TypeScript strict + Tailwind CSS + ESLint, `src/` directory, `@/*` import alias.
- Fonts via `next/font`: Sora (headings) and Inter (body).
- Add the colour tokens from CLAUDE.md as CSS variables and in the Tailwind theme.
- Create `src/config/site.ts` with typed content (see section 4) and `.env.example`.

## 2. Brand components (`src/components/brand`)
- `Logo` — `logo-mark.svg` + HTML wordmark (big white **ZENTRIX**, small gold **GOLD PULSE** underneath at ~70% of its width). Sizes: sm (nav), md, lg (hero/footer).
- `PulseLine` — animated azure ECG line using the waveform keypoints in CLAUDE.md. It has a moving bright head, a fading trail and a small gap ahead of the head. It is static when reduced motion is on.
- `EngineSwitch` — accessible toggle (`role="radiogroup"`) with a drawn ∞ icon for **UNLIMITED** (violet) and a shield icon for **SAFE MODE** (teal).
- `ConfluenceRing` — SVG progress ring with a centre label ("8/9", "CONFLUENCE").
- `ScannerRow` — status icon + label + right-aligned value.
- `DashboardReplica` — an HTML/CSS recreation of the EA dashboard, using the reference images in `public/brand/`:
  - left rail with HOME / MARKET / TRADES / STATS / SETUP;
  - top wordmark and engine switch;
  - ticker with symbol, price, change and status pill;
  - pulse band;
  - HOME cards: equity, today's P/L, balance, floating, open trades, drawdown;
  - MARKET view: the scanner list and the confluence ring.

  The rail buttons switch views, and the engine switch changes the status and caption text. All values are obviously demo values, and there is a "Demo preview" badge. On mobile, show a compact version that still looks premium.

## 3. Landing page `/` (sections in this order)
1. **Navbar** (sticky, blurred background, 1px bottom border): Logo · Features · Modes · Safe Mode · Dashboard · Pricing · Docs · FAQ · primary button "Buy now". On mobile, a slide-down menu.
2. **Hero**:
   - Headline idea: "Precision gold trading. Two engines. One switch."
   - Sub idea: "Zentrix Gold Pulse is an MT5 Expert Advisor for XAUUSD with an aggressive Unlimited mode and a filtered, risk-first Safe Mode — controlled from a pro on-chart dashboard."
   - Buttons: "Buy now" (accent) and "See how Safe Mode works" (ghost).
   - Fact chips (facts only, no stats): MT5 · XAUUSD · M15 / H1 · VPS-ready · Live mode switch.
   - `DashboardReplica` on the right (below the text on mobile), with `PulseLine` running across the section.
   - Short risk line under the buttons.
3. **Optional TradingView ticker tape** (feature flag).
4. **Two engines, one switch** — two cards side by side:
   - **UNLIMITED MODE** (violet, ∞, "High risk" warn badge): bullet facts from CLAUDE.md.
   - **SAFE MODE** (teal, shield, "Risk-first" badge): bullet facts.
   - Below the cards, a compact comparison table: entries, positions, SL/TP, filters, daily guards, best for.
5. **How Safe Mode decides** — the 9 conditions as an interactive scanner. Hovering or tapping a row explains it in one sentence. Show a `ConfluenceRing` next to it. Finish with "All 9 must agree → one trade."
6. **Risk built in** — a grid of 8 small cards with icons: break-even + 50% partial, ATR trailing, smart exit, daily loss limit, loss-streak stop, max trades/day, news pause, Friday guard.
7. **The dashboard** — tabs HOME / MARKET / TRADES / STATS / SETUP with a screenshot (from `public/brand`, easy to replace later) and 2–3 lines each. Also mention the Pause / Resume / Close All controls, the collapsible bar and the chart theme.
8. **Performance** — renders `site.verifiedResults`. If empty, show an elegant "Verified live results coming soon" card plus a note: "We only publish third-party verified results (e.g. Myfxbook / FXBlue)." No numbers unless they come from config.
9. **Pricing** — plan cards from config, highlighting the recommended plan. When `price` is `null`, show "Contact for price". Under the cards, the license note: one real MT5 account per license, unlimited demo; MT5 account number required at checkout.
10. **Get started in 3 steps** — Buy → receive EA + license → attach to an XAUUSD chart and choose your engine.
11. **FAQ** — accordion with 8–10 questions from the facts. Include:
    - Which broker works?
    - Do I need a VPS?
    - Can I switch modes anytime?
    - Does Safe Mode guarantee profits? (Answer: no, explain the risk.)
    - Minimum balance?
    - What happens to open trades when I switch?
    - Can I backtest it?
    - Refunds?
    - How do I receive the license?
12. **Final CTA** band with `PulseLine` and the risk line.
13. **Footer**: logo, links, contact icons from config, legal links, short risk disclaimer paragraph, © year.

## 4. `src/config/site.ts` (typed; I will edit the values later)
- `brand`: name, tagline, version "2.1", support email, Telegram, WhatsApp, `siteUrl`.
- `plans`: array of `{ id, name, price: number | null, currency, period: "lifetime" | "year" | "month", accounts, highlight, features: string[] }`. Create 3 sensible plans (e.g. Single, Dual, Lifetime Pro). Set prices to `null` with `// TODO: set price` comments.
- `paymentMethods`: example entries of each type (`link`, `crypto`, `bank`, `contact`) with placeholder values and `// TODO` comments. Mark them `enabled: false` except "contact".
- `delivery`: e.g. "within 12 hours".
- `verifiedResults`: empty array, typed `{ label, url, type: "myfxbook" | "fxblue" | "backtest", note? }`.
- `testimonials`: empty array.
- `features`: `{ tradingViewTicker: true, testimonials: false }`.
- `faq`: array of `{ q, a }`.

## 5. Other pages
- `/pricing`: plans, "what's included" (EA file, license, installation guide, updates policy placeholder, support channel), license note, FAQ excerpt, CTA to `/checkout?plan=…`.
- `/checkout`:
  - the order form from CLAUDE.md section 7, with inline validation and friendly errors;
  - an order summary card on the side (plan, price, mode info);
  - a risk line above the submit button;
  - a loading state on submit.
- `/checkout/success`:
  - order ID with a copy button;
  - payment instructions or link for the chosen method, with copy buttons for crypto addresses;
  - next steps and a support link.
- `/docs`: sticky table of contents with Requirements, Installation, First run, Switching engines, Unlimited inputs, Safe Mode inputs, Dashboard guide, Troubleshooting, Updates. Use the tables from CLAUDE.md section 8.
- `/faq`, `/contact`, and the legal pages: Risk Disclaimer (full, clear), Terms, Privacy, Refund Policy. Put `[OWNER: …]` placeholders where business details are needed.
- Branded `not-found`.

## 6. API
- `src/app/api/orders/route.ts` exactly as in CLAUDE.md section 7:
  - zod validation, honeypot, simple rate limit, order ID;
  - Telegram and/or Resend notification, console fallback in dev;
  - JSON response.
- Never log full personal data in production. Log the order ID and plan only.

## 7. Polish
- Subtle motion: fade/slide-in on scroll and button hover glow in the accent colour. Nothing flashy.
- Background: a very faint grid or noise and a soft radial azure glow behind the hero, all subtle.
- Every number uses tabular figures. Profit values are green and loss values are red.
- SEO: metadata for every page, OG image via `next/og` (dark graphite, logo, "ZENTRIX / GOLD PULSE", pulse line), sitemap, robots, JSON-LD Product (no ratings).
- `README.md`: how to run, edit `site.ts`, set the env vars, connect the Telegram bot, deploy to Vercel, and replace the screenshots.

## 8. Done checklist (verify each one before you finish)
- [ ] `npm run build` and `npm run lint` pass with no errors.
- [ ] Looks right at 360px, 768px and 1280px. No horizontal scroll. No text smaller than 13px.
- [ ] Gold appears only in the logo and the "GOLD PULSE" line. ZENTRIX is clearly bigger than GOLD PULSE.
- [ ] No invented results, reviews, user counts or profit promises anywhere. "Guaranteed" and "risk-free" do not appear.
- [ ] A risk line sits near every Buy button and in the footer. The full disclaimer page exists.
- [ ] The checkout works end to end in dev (console notification) and shows the success page with the order ID.
- [ ] Every price, link, payment detail and contact comes from `site.ts`.
- [ ] Keyboard navigation works (menu, engine switch, tabs, accordion, form), and reduced motion is respected.

When finished, give me:
- a short summary;
- the list of files I must edit (`site.ts`, `.env`, legal placeholders);
- the exact steps to deploy on Vercel.
