import { ArrowRight, Ban, CalendarX, Check, ExternalLink, ListOrdered, LogOut, Newspaper, Repeat2, ShieldCheck, TrendingUp, type LucideIcon } from "lucide-react";
import { useState } from "react";
import { Link } from "react-router";
import { formatPrice, site } from "@shared/site";
import { InfinityIcon, ShieldIcon } from "@/components/brand/icons";
import { PulseLine } from "@/components/brand/PulseLine";
import { Accordion } from "@/components/ui/Accordion";
import { BuyButton } from "@/components/ui/BuyButton";
import { Badge, Container, Section, SectionHeading } from "@/components/ui/layout";
import { Reveal } from "@/components/ui/Reveal";
import { RiskLine } from "@/components/ui/RiskLine";
import { safeConditions } from "@/data/safe-conditions";
import { cn } from "@/lib/cn";

/* ───────── Two engines ───────── */

const ENGINES = [
  {
    key: "unlimited",
    name: "Unlimited",
    Icon: InfinityIcon,
    badge: <Badge tone="warn">High risk</Badge>,
    line: "The original fast logic.",
    points: [
      "Trades with the daily-open bias — buys above it, sells below. Dual Mode trades both sides.",
      "Opens a new position each time price moves 150 points (Open Distance) from the last one, up to 100 open.",
      "Fixed TP 800 / SL 3000 points per position. Optional trailing stop that follows price by 400 points.",
      "Optional Daily 30% Profit Stop, a Max Drawdown % close-all, trading hours and a Manual Buy / Sell sub-mode.",
    ],
  },
  {
    key: "safe",
    name: "Safe Mode",
    Icon: ShieldIcon,
    badge: <Badge tone="safe">Risk-first</Badge>,
    line: "Filtered. One trade at a time.",
    points: [
      "Decides only on closed M15 candles, with the H1 trend as a filter.",
      "One position at a time — no stacking, no grid. All 9 checks must agree.",
      "Stop loss 1.6 × ATR, take profit 1.8R, size from 1% risk per trade.",
      "Break-even at 1R with a 50% partial close, then ATR trailing from 1.3R.",
    ],
  },
] as const;

export function Engines() {
  return (
    <Section id="engines" labelledBy="engines-title">
      <Container>
        <SectionHeading
          id="engines-title"
          eyebrow="Two engines"
          title="Pick the engine. Switch it live."
          intro="Change engines on the chart with two clicks. Your choice is remembered after a restart, and each engine uses its own magic number, so trades never mix."
        />
        <div className="mt-16 grid overflow-hidden rounded-3xl border border-line md:grid-cols-2">
          {ENGINES.map(({ key, name, Icon, badge, line, points }, i) => {
            const safe = key === "safe";
            return (
              <Reveal key={key} delay={i * 80} className={cn("p-7 sm:p-10", i > 0 && "border-t border-line md:border-l md:border-t-0")}>
                <div className="flex items-center justify-between gap-3">
                  <div className={cn("flex items-center gap-3", safe ? "text-safe" : "text-unlimited")}>
                    <Icon size={safe ? 24 : 28} />
                    <h3 className={cn("text-[24px] font-semibold", safe ? "text-safe" : "text-unlimited")}>{name}</h3>
                  </div>
                  {badge}
                </div>
                <p className="mt-3 text-[16px] text-text">{line}</p>
                <ul className="mt-7 space-y-4">
                  {points.map((p) => (
                    <li key={p} className="flex gap-3 text-[15px] leading-relaxed text-text-2">
                      <span className={cn("mt-[10px] size-1.5 shrink-0 rounded-full", safe ? "bg-safe" : "bg-unlimited")} aria-hidden="true" />
                      {p}
                    </li>
                  ))}
                </ul>
              </Reveal>
            );
          })}
        </div>
        <p className="mt-6 text-[14px] text-text-3">
          Unlimited can hold many positions and needs large margin. Safe Mode reduces risk; it does not remove it.
        </p>
      </Container>
    </Section>
  );
}

/* ───────── Safe Mode: 9 checks ───────── */

export function SafeMode() {
  return (
    <Section id="safe-mode" labelledBy="safe-title">
      <Container>
        <SectionHeading
          id="safe-title"
          eyebrow="How Safe Mode decides"
          title="Nine checks before every trade."
          intro="On every closed M15 candle, Safe Mode runs nine checks. If even one disagrees, it waits."
        />
        <ol className="mt-16 grid gap-x-10 sm:grid-cols-2 lg:grid-cols-3">
          {safeConditions.map((c, i) => (
            <Reveal as="li" key={c.label} delay={(i % 3) * 60} className="border-t border-line py-6">
              <span className="font-display text-[14px] font-semibold text-accent tabular">{String(i + 1).padStart(2, "0")}</span>
              <h3 className="mt-2 text-[18px]">{c.label}</h3>
              <p className="mt-1.5 text-[15px] leading-relaxed text-text-2">{c.explain}</p>
            </Reveal>
          ))}
        </ol>
        <div className="mt-10 flex flex-col gap-3 rounded-3xl border border-safe/25 p-7 sm:flex-row sm:items-center sm:justify-between sm:p-9">
          <p className="font-display text-[24px] font-semibold text-text sm:text-[28px]">
            All 9 agree <span className="text-safe">→ one trade.</span>
          </p>
          <p className="max-w-md text-[15px] text-text-2">
            Plus a Friday guard (no new trades after 18:00 GMT) and a &ldquo;never chase&rdquo; rule: if price runs more
            than half an ATR from the signal candle, the trade is skipped.
          </p>
        </div>
      </Container>
    </Section>
  );
}

/* ───────── Risk controls ───────── */

const RISK: { Icon: LucideIcon; title: string; text: string }[] = [
  { Icon: ShieldCheck, title: "Break-even + 50% partial", text: "At 1R the stop moves to break-even (+0.1R) and half closes." },
  { Icon: TrendingUp, title: "ATR trailing", text: "From 1.3R the stop trails at 1.2 × ATR." },
  { Icon: LogOut, title: "Smart exit", text: "Closes an unprotected trade early if the trend breaks." },
  { Icon: Ban, title: "Daily loss limit", text: "Stops for the day at −3% (closed + floating)." },
  { Icon: Repeat2, title: "Loss-streak stop", text: "Two losses in a row end the day." },
  { Icon: ListOrdered, title: "Max 4 trades / day", text: "With a 30-minute cooldown between trades." },
  { Icon: Newspaper, title: "News pause", text: "No new trades around high-impact USD news." },
  { Icon: CalendarX, title: "Friday guard", text: "No new trades after 18:00 GMT on Friday." },
];

export function RiskControls() {
  return (
    <Section id="risk" labelledBy="risk-title">
      <Container>
        <SectionHeading id="risk-title" eyebrow="Risk built in" title="Every Safe Mode trade is managed." />
        <ul className="mt-16 grid gap-x-10 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
          {RISK.map(({ Icon, title, text }, i) => (
            <Reveal as="li" key={title} delay={(i % 4) * 60}>
              <Icon size={22} className="text-accent" aria-hidden="true" />
              <h3 className="mt-4 text-[17px]">{title}</h3>
              <p className="mt-1.5 text-[15px] leading-relaxed text-text-2">{text}</p>
            </Reveal>
          ))}
        </ul>
      </Container>
    </Section>
  );
}

/* ───────── Dashboard (rendered previews) ───────── */

const DASH_VIEWS = [
  { key: "home", label: "HOME", src: "/brand/dashboard-home.png", alt: "Zentrix Gold Pulse on-chart dashboard, HOME page" },
  { key: "market", label: "MARKET", src: "/brand/dashboard-market.png", alt: "Zentrix Gold Pulse on-chart dashboard, MARKET scanner page" },
] as const;

export function Dashboard() {
  const [view, setView] = useState(0);
  const current = DASH_VIEWS[view];
  return (
    <Section id="dashboard" labelledBy="dash-title">
      <Container className="grid items-center gap-14 lg:grid-cols-[1fr_1.1fr]">
        <div>
          <SectionHeading
            id="dash-title"
            eyebrow="On-chart dashboard"
            title="Everything on one panel."
            intro="See what the EA is doing — and why — without leaving the chart."
          />
          <dl className="mt-10 divide-y divide-line border-y border-line">
            {[
              ["HOME", "Equity, P/L, drawdown, Pause / Resume, Close All"],
              ["MARKET", "The 9-check scanner and daily guards"],
              ["TRADES", "Open positions of both modes"],
              ["STATS", "This week's equity curve and results"],
              ["SETUP", "Read-only inputs for both modes"],
            ].map(([k, v]) => (
              <div key={k} className="grid grid-cols-[96px_1fr] gap-4 py-3.5 text-[15px]">
                <dt className="font-display font-semibold tracking-[0.1em] text-text">{k}</dt>
                <dd className="text-text-2">{v}</dd>
              </div>
            ))}
          </dl>
        </div>
        <Reveal>
          <div className="mb-4 flex justify-center gap-2" role="group" aria-label="Dashboard page">
            {DASH_VIEWS.map((v, i) => (
              <button
                key={v.key}
                type="button"
                aria-pressed={view === i}
                onClick={() => setView(i)}
                className={cn(
                  "h-10 rounded-full border px-5 font-display text-[13px] font-bold tracking-[0.1em] transition",
                  view === i ? "border-accent/60 bg-accent/12 text-accent-hi" : "border-line text-text-2 hover:text-text",
                )}
              >
                {v.label}
              </button>
            ))}
          </div>
          <a href={current.src} target="_blank" rel="noopener" className="block rounded-[24px]" aria-label="Open the dashboard image full size">
            <img
              key={current.key}
              src={current.src}
              width={1248}
              height={1080}
              alt={current.alt}
              loading="lazy"
              decoding="async"
              className="animate-fade-in h-auto w-full rounded-[24px] border border-line-strong"
            />
          </a>
          <p className="mt-3 text-center text-[13px] text-text-3">Demo preview — the values shown are not real results.</p>
        </Reveal>
      </Container>
    </Section>
  );
}

/* ───────── Setup in 3 steps (summary of the setup guide) ───────── */

const SETUP = [
  { n: "01", title: "Copy & paste", text: "File → Open Data Folder → MQL5 → Experts. Paste the .ex5 file there." },
  { n: "02", title: "Activate", text: "Refresh Expert Advisors in the Navigator and drag the EA onto an XAUUSD chart." },
  { n: "03", title: "Set up", text: "Enter your account number and license key, allow Algo Trading, click OK." },
];

export function SetupSteps() {
  return (
    <Section id="setup" labelledBy="setup-title">
      <Container>
        <SectionHeading
          id="setup-title"
          eyebrow="After you buy"
          title="Running in 3 simple steps."
          intro="We send the EA file and your license details on Telegram. The setup guide walks you through every click."
        />
        <ol className="mt-14 grid gap-4 md:grid-cols-3">
          {SETUP.map((s, i) => (
            <Reveal as="li" key={s.n} delay={i * 70} className="card p-7">
              <span className="inline-flex rounded-full bg-accent px-3 py-1 font-display text-[12px] font-bold tracking-[0.12em] text-[#06101f]">
                SETUP {s.n}
              </span>
              <h3 className="mt-5 text-[20px]">{s.title}</h3>
              <p className="mt-2 text-[15px] leading-relaxed text-text-2">{s.text}</p>
            </Reveal>
          ))}
        </ol>
        <p className="mt-8 text-[15px]">
          <Link to="/docs" className="inline-flex items-center gap-1.5 font-semibold text-accent hover:text-accent-hi">
            Read the full setup guide <ArrowRight size={16} aria-hidden="true" />
          </Link>
        </p>
      </Container>
    </Section>
  );
}

/* ───────── Pricing: one Lifetime license ───────── */

const STEPS = [
  "Tap Buy to open the checkout page.",
  "Send your MT5 real account number and get the payment details.",
  `After payment, receive the EA file and license ${site.delivery}.`,
];

export function Pricing() {
  const { plan } = site;
  const price = formatPrice(plan);

  return (
    <Section id="pricing" labelledBy="pricing-title">
      <Container>
        <SectionHeading id="pricing-title" eyebrow="Pricing" title="One license. For life." center />

        <Reveal className="mx-auto mt-14 max-w-[460px]">
          <div className="card relative overflow-hidden p-8 sm:p-10">
            <div className="pointer-events-none absolute -top-24 left-1/2 size-64 -translate-x-1/2 rounded-full bg-accent/15 blur-3xl" aria-hidden="true" />
            <p className="label-caps relative text-accent">{plan.name}</p>
            <p className="relative mt-4 font-display font-bold text-text tabular">
              {price ? (
                <>
                  <span className="text-[56px] leading-none">{price}</span>
                  <span className="ml-2 text-[16px] font-medium text-text-3">one-time</span>
                </>
              ) : (
                <span className="text-[34px] leading-tight">Pricing</span>
              )}
            </p>
            <p className="relative mt-3 text-[15px] text-text-2">
              {plan.accounts} real MT5 account · unlimited demo
            </p>
            <ul className="relative mt-8 space-y-3.5 border-t border-line pt-8">
              {plan.features.map((f) => (
                <li key={f} className="flex gap-3 text-[15px] text-text-2">
                  <Check size={18} className="mt-0.5 shrink-0 text-accent" aria-hidden="true" />
                  {f}
                </li>
              ))}
            </ul>
            <BuyButton className="relative mt-9 w-full" />
            <RiskLine className="relative mt-4" />
          </div>
        </Reveal>

        <ol className="mx-auto mt-14 grid max-w-4xl gap-8 sm:grid-cols-3">
          {STEPS.map((s, i) => (
            <li key={s} className="text-center sm:text-left">
              <span className="font-display text-[14px] font-semibold text-accent tabular">0{i + 1}</span>
              <p className="mt-2 text-[15px] leading-relaxed text-text-2">{s}</p>
            </li>
          ))}
        </ol>
        <p className="mx-auto mt-10 max-w-2xl text-center text-[14px] text-text-3">
          The license is locked to one real MT5 account number. Demo accounts are unlimited.
        </p>

        <Results />
      </Container>
    </Section>
  );
}

/** Verified results only (site.verifiedResults). No invented numbers. */
function Results() {
  const results = site.verifiedResults;
  return (
    <div className="mx-auto mt-14 max-w-2xl border-t border-line pt-10 text-center">
      <p className="label-caps text-text-3">Performance</p>
      {results.length === 0 ? (
        <p className="mt-3 text-[15px] text-text-2">
          <span className="font-semibold text-text">Verified live results coming soon.</span> We only publish
          third-party verified results (e.g. Myfxbook / FXBlue).
        </p>
      ) : (
        <ul className="mt-4 space-y-3">
          {results.map((r) => (
            <li key={r.url} className="text-[15px] text-text-2">
              <a href={r.url} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 font-semibold text-accent hover:text-accent-hi">
                {r.label} <ExternalLink size={14} aria-hidden="true" />
              </a>
              {r.type === "backtest" && (
                <span className="block text-[13px] text-warn">
                  Hypothetical / simulated. Past or simulated performance does not guarantee future results.
                </span>
              )}
              {r.note && <span className="block text-[13px] text-text-3">{r.note}</span>}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

/* ───────── Testimonials (real, owner-supplied only; off by default) ───────── */

export function Testimonials() {
  if (!site.features.testimonials || site.testimonials.length === 0) return null;
  return (
    <Section id="testimonials" labelledBy="testimonials-title">
      <Container>
        <SectionHeading id="testimonials-title" eyebrow="From traders" title="What users say." />
        <ul className="mt-12 grid gap-6 md:grid-cols-3">
          {site.testimonials.map((t) => (
            <li key={t.name + t.text} className="card p-6">
              <blockquote className="text-[16px] leading-relaxed text-text-2">&ldquo;{t.text}&rdquo;</blockquote>
              <p className="mt-4 text-[14px] font-semibold text-text">{t.name}</p>
            </li>
          ))}
        </ul>
      </Container>
    </Section>
  );
}

/* ───────── FAQ ───────── */

export function Faq() {
  return (
    <Section id="faq" labelledBy="faq-title">
      <Container className="max-w-[820px]">
        <SectionHeading id="faq-title" eyebrow="FAQ" title="Questions, answered straight." center />
        <Accordion items={site.faq} className="mt-12" />
        <p className="mt-8 text-center text-[15px] text-text-2">
          More in the{" "}
          <Link to="/docs" className="font-semibold text-accent hover:text-accent-hi">
            setup guide
          </Link>
          .
        </p>
      </Container>
    </Section>
  );
}

/* ───────── Final CTA ───────── */

export function FinalCta() {
  return (
    <section aria-labelledby="cta-title" className="relative overflow-hidden border-t border-line py-24 sm:py-32">
      <PulseLine height={70} className="absolute inset-x-0 top-1/2 -translate-y-1/2 opacity-40" speed={160} trail={280} baseOpacity={0.14} />
      <Container className="relative text-center">
        <h2 id="cta-title" className="mx-auto max-w-2xl text-[34px] sm:text-[48px]">
          Ready when you are.
        </h2>
        <p className="mx-auto mt-4 max-w-md text-[17px] text-text-2">
          {site.plan.name} license{formatPrice(site.plan) ? ` · ${formatPrice(site.plan)} one-time` : ""} · 1 real MT5 account.
        </p>
        <BuyButton className="mt-9" />
        <RiskLine center className="mx-auto mt-5 max-w-md" />
      </Container>
    </section>
  );
}
