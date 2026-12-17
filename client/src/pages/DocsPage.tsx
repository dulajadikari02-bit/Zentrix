import { AlertTriangle, Info } from "lucide-react";
import { useEffect, useState, type ReactNode } from "react";
import { site, telegramUrl } from "@shared/site";
import { Logo } from "@/components/brand/Logo";
import { Container } from "@/components/ui/layout";
import {
  beforeYouStart,
  eaInputs,
  riskLevels,
  safeInputs,
  setup01,
  setup02,
  setup03,
  troubleshooting,
  type InputRow,
} from "@/data/docs";
import { cn } from "@/lib/cn";

const EA = `${site.brand.name} ${site.brand.version}`;
const fill = (s: string) => s.replaceAll("{ea}", EA);

const TOC = [
  { id: "before-you-start", label: "Before you start" },
  { id: "setup-01", label: "01 · Copy & paste" },
  { id: "setup-02", label: "02 · Activate" },
  { id: "setup-03", label: "03 · Setup" },
  { id: "risk-settings", label: "Risk settings" },
  { id: "ea-inputs", label: "EA inputs" },
  { id: "safe-mode-inputs", label: "Safe Mode inputs" },
  { id: "troubleshooting", label: "Troubleshooting" },
];
const TOC_IDS = TOC.map((t) => t.id);

function useActiveSection(ids: string[]) {
  const [active, setActive] = useState(ids[0]);
  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((e) => e.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible[0]) setActive(visible[0].target.id);
      },
      { rootMargin: "-90px 0px -65% 0px" },
    );
    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (el) io.observe(el);
    });
    return () => io.disconnect();
  }, [ids]);
  return active;
}

export default function DocsPage() {
  const active = useActiveSection(TOC_IDS);
  const handle = `@${site.brand.telegram}`;

  return (
    <>
      {/* Guide cover */}
      <header className="border-b border-line">
        <Container className="py-12 sm:py-16">
          <div className="relative overflow-hidden rounded-[28px] border border-line bg-[radial-gradient(55%_80%_at_85%_0%,rgba(91,157,255,0.16),transparent_70%)] p-7 sm:p-12">
            <Logo size="md" href={null} />
            <p className="label-caps mt-10 text-accent">Fully automated trading robot</p>
            <h1 className="mt-3 text-[44px] font-bold sm:text-[60px]">Setup guide</h1>
            <p className="mt-4 max-w-xl text-[17px] leading-relaxed text-text-2">
              Start {EA} on MetaTrader 5 (MQL5) in 3 simple steps.
            </p>
            <ul className="mt-7 flex flex-wrap gap-2" aria-label="Requirements">
              {["MetaTrader 5", "MQL5 / .ex5", `Version ${site.brand.version}`, "XAUUSD"].map((c) => (
                <li key={c} className="rounded-full border border-line-strong bg-white/[0.03] px-3.5 py-1.5 text-[14px] text-text-2">
                  {c}
                </li>
              ))}
            </ul>
          </div>
        </Container>
      </header>

      <Container className="grid gap-10 py-12 lg:grid-cols-[220px_1fr] lg:gap-14 lg:py-16">
        {/* TOC */}
        <nav aria-label="On this page" className="lg:sticky lg:top-24 lg:self-start">
          <p className="label-caps text-text-3">On this page</p>
          <ul className="mt-3 flex gap-2 overflow-x-auto pb-2 lg:flex-col lg:gap-0.5 lg:overflow-visible lg:pb-0">
            {TOC.map((t) => (
              <li key={t.id} className="shrink-0">
                <a
                  href={`#${t.id}`}
                  aria-current={active === t.id ? "location" : undefined}
                  className={cn(
                    "block rounded-full border px-3.5 py-1.5 text-[14px] transition lg:rounded-lg lg:border-0 lg:border-l-2 lg:px-3 lg:py-2",
                    active === t.id
                      ? "border-accent/50 bg-accent/10 text-accent-hi lg:border-accent lg:bg-transparent"
                      : "border-line text-text-2 hover:text-text lg:border-transparent",
                  )}
                >
                  {t.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        {/* Guide */}
        <article className="min-w-0 space-y-16 text-[16px] leading-relaxed text-text-2">
          <section id="before-you-start" aria-labelledby="before-h" className="card scroll-mt-24 p-6 sm:p-8">
            <h2 id="before-h" className="text-[22px]">
              Before you start
            </h2>
            <ul className="mt-4 list-disc space-y-2 pl-5 marker:text-accent">
              {beforeYouStart.map((s) => (
                <li key={s}>{fill(s)}</li>
              ))}
            </ul>
          </section>

          <SetupSection id="setup-01" n="01" title="Copy & paste" steps={setup01} />
          <SetupSection id="setup-02" n="02" title={`Activate Zentrix ${site.brand.version} EA`} steps={setup02} />
          <SetupSection id="setup-03" n="03" title="Setup" steps={setup03}>
            <Note>
              The EA starts in <strong className="text-safe">Safe Mode</strong> (Start Engine). Trading Mode, Open Distance, Take
              Profit and the risk settings below are used by <strong className="text-unlimited">Unlimited Mode</strong>. Switch
              engines any time on the on-chart dashboard (click twice to confirm).
            </Note>
          </SetupSection>

          <section id="risk-settings" aria-labelledby="risk-h" className="scroll-mt-24">
            <h2 id="risk-h" className="text-[28px] sm:text-[32px]">
              Risk settings
            </h2>
            <p className="mt-2">Set Open Distance and Take Profit for the risk level you want.</p>
            <ul className="mt-6 grid gap-4 sm:grid-cols-3">
              {riskLevels.map((r) => (
                <li
                  key={r.name}
                  className={cn(
                    "rounded-2xl border p-5",
                    r.recommended ? "border-accent/55 bg-accent/[0.07]" : "border-line bg-surface/60",
                  )}
                >
                  <p className="font-display text-[18px] font-semibold text-text">{r.name}</p>
                  <p className="text-[14px] text-text-3">{r.hint}</p>
                  <dl className="mt-4 space-y-1.5 text-[15px]">
                    <div className="flex justify-between">
                      <dt>Open Distance</dt>
                      <dd className="font-display font-semibold text-accent-hi tabular">{r.openDistance}</dd>
                    </div>
                    <div className="flex justify-between">
                      <dt>Take Profit</dt>
                      <dd className="font-display font-semibold text-accent-hi tabular">{r.takeProfit}</dd>
                    </div>
                  </dl>
                </li>
              ))}
            </ul>
            <Warn>
              These levels are for Unlimited Mode, which can hold many positions at once and is high risk at every level.
              A wider Open Distance means fewer positions.
            </Warn>
          </section>

          <section id="ea-inputs" aria-labelledby="inputs-h" className="scroll-mt-24">
            <h2 id="inputs-h" className="text-[28px] sm:text-[32px]">
              EA inputs
            </h2>
            <InputsTable rows={eaInputs} />
          </section>

          <section id="safe-mode-inputs" aria-labelledby="safe-h" className="scroll-mt-24">
            <h2 id="safe-h" className="text-[28px] sm:text-[32px]">
              Safe Mode inputs
            </h2>
            <p className="mt-2">Leave these as they are unless our admin tells you otherwise.</p>
            <InputsTable rows={safeInputs} />
          </section>

          <section id="troubleshooting" aria-labelledby="trouble-h" className="scroll-mt-24">
            <h2 id="trouble-h" className="text-[28px] sm:text-[32px]">
              Troubleshooting
            </h2>
            <ul className="mt-6 space-y-3">
              {troubleshooting.map(([p, f]) => (
                <li key={p} className="rounded-2xl border border-line bg-surface/60 p-5 sm:p-6">
                  <h3 className="text-[18px]">{p}</h3>
                  <p className="mt-1.5">{f}</p>
                </li>
              ))}
            </ul>
          </section>

          <footer className="space-y-5 border-t border-line pt-8">
            <p className="flex gap-3 text-[15px] text-text-3">
              <AlertTriangle size={18} className="mt-[3px] shrink-0 text-warn" aria-hidden="true" />
              <span>
                Trading gold on margin carries a high level of risk. Test on a demo account first and only trade with money
                you can afford to lose. Need help? Message {handle} on Telegram.
              </span>
            </p>
            <p className="rounded-2xl border border-line bg-surface/60 px-5 py-4 text-[15px]">
              <strong className="text-text">Support:</strong>{" "}
              <a href={telegramUrl()} target="_blank" rel="noopener noreferrer" className="text-accent hover:text-accent-hi">
                {handle}
              </a>{" "}
              on Telegram
              {site.brand.telegramChannel && (
                <>
                  {" "}
                  · <strong className="text-text">Channel:</strong>{" "}
                  <a href={site.brand.telegramChannel} target="_blank" rel="noopener noreferrer" className="text-accent hover:text-accent-hi">
                    {site.brand.telegramChannel.replace(/^https?:\/\//, "")}
                  </a>
                </>
              )}
            </p>
          </footer>
        </article>
      </Container>
    </>
  );
}

function SetupSection({ id, n, title, steps, children }: { id: string; n: string; title: string; steps: string[]; children?: ReactNode }) {
  return (
    <section id={id} aria-labelledby={`${id}-h`} className="scroll-mt-24">
      <div className="flex flex-wrap items-center gap-3">
        <span className="rounded-lg bg-accent px-3 py-1.5 font-display text-[13px] font-bold tracking-[0.12em] text-[#06101f]">SETUP {n}</span>
        <h2 id={`${id}-h`} className="text-[28px] sm:text-[32px]">
          {title}
        </h2>
      </div>
      <ol className="mt-6 space-y-3">
        {steps.map((s, i) => (
          <li key={s} className="flex gap-4 rounded-2xl border border-line bg-surface/60 px-5 py-4">
            <span className="mt-0.5 grid size-7 shrink-0 place-items-center rounded-full bg-white/[0.06] text-[13px] font-semibold text-text-3 tabular">
              {i + 1}
            </span>
            <span className="text-text-2">{fill(s)}</span>
          </li>
        ))}
      </ol>
      {children}
    </section>
  );
}

function Note({ children }: { children: ReactNode }) {
  return (
    <div className="mt-4 flex gap-3 rounded-xl border border-accent/30 bg-accent/[0.06] p-4 text-[15px]">
      <Info size={18} className="mt-0.5 shrink-0 text-accent" aria-hidden="true" />
      <div>{children}</div>
    </div>
  );
}

function Warn({ children }: { children: ReactNode }) {
  return (
    <div className="mt-4 flex gap-3 rounded-xl border border-warn/35 bg-warn/[0.07] p-4 text-[15px]">
      <AlertTriangle size={18} className="mt-0.5 shrink-0 text-warn" aria-hidden="true" />
      <div>{children}</div>
    </div>
  );
}

function InputsTable({ rows }: { rows: InputRow[] }) {
  return (
    <div className="mt-6 overflow-x-auto rounded-2xl border border-line">
      <table className="w-full min-w-[620px] text-left text-[15px]">
        <thead className="bg-surface">
          <tr className="text-[13px] uppercase tracking-[0.1em] text-text-3">
            <th scope="col" className="px-4 py-3 font-semibold">Input</th>
            <th scope="col" className="px-4 py-3 font-semibold">Value</th>
            <th scope="col" className="px-4 py-3 font-semibold">Note</th>
          </tr>
        </thead>
        <tbody>
          {rows.map(([name, value, note]) => (
            <tr key={name} className="border-t border-line align-top">
              <th scope="row" className="w-[34%] px-4 py-3 font-semibold text-text">{name}</th>
              <td className="w-[20%] px-4 py-3 font-display text-[14px] font-semibold text-accent-hi">{value}</td>
              <td className="px-4 py-3 text-text-2">{note}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
