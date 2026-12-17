import { ArrowDown } from "lucide-react";
import { site } from "@shared/site";
import { LogoMark } from "@/components/brand/Logo";
import { PulseLine } from "@/components/brand/PulseLine";
import { ButtonLink } from "@/components/ui/Button";
import { BuyButton } from "@/components/ui/BuyButton";
import { Container } from "@/components/ui/layout";
import { RiskLine } from "@/components/ui/RiskLine";

const FACTS = ["MT5", "XAUUSD", "M15 / H1", "VPS-ready", "Live mode switch"];

/** Hero banner: the logo coin riding the pulse line, one headline, one action. */
export function Hero() {
  return (
    <section aria-labelledby="hero-title" className="relative isolate flex min-h-[min(calc(100svh-68px),960px)] flex-col overflow-hidden">
      {/* Background: faint grid + soft azure light */}
      <div
        className="faint-grid absolute inset-0 -z-10 [mask-image:radial-gradient(ellipse_60%_55%_at_50%_30%,black,transparent)]"
        aria-hidden="true"
      />
      <div
        className="absolute inset-0 -z-10 bg-[radial-gradient(40%_35%_at_50%_24%,rgba(91,157,255,0.17),transparent_70%)]"
        aria-hidden="true"
      />

      <div className="flex flex-1 flex-col justify-center py-14 sm:py-16">
        {/* Visual: the coin on the heartbeat */}
        <div className="relative flex h-[190px] items-center justify-center sm:h-[230px]" aria-hidden="true">
          <PulseLine
            height={120}
            amplitude={0.95}
            period={150}
            speed={190}
            trail={320}
            gap={30}
            baseOpacity={0.22}
            strokeWidth={1.8}
            className="absolute inset-x-0 top-1/2 -translate-y-1/2"
          />
          <div className="relative grid place-items-center">
            <span className="absolute size-[210px] rounded-full border border-line sm:size-[250px]" />
            <span className="hero-orbit absolute size-[160px] rounded-full border border-dashed border-accent/30 sm:size-[190px]" />
            <span className="absolute size-[150px] rounded-full bg-accent/20 blur-3xl" />
            <span className="relative grid place-items-center rounded-full bg-bg p-3">
              <LogoMark size={104} className="drop-shadow-[0_10px_40px_rgba(0,0,0,0.6)] sm:hidden" />
              <LogoMark size={128} className="hidden drop-shadow-[0_10px_40px_rgba(0,0,0,0.6)] sm:block" />
            </span>
          </div>
        </div>

        <Container className="mt-8 text-center sm:mt-10">
          <p className="label-caps text-text-3">MT5 Expert Advisor · XAUUSD · v{site.brand.version}</p>
          <h1 id="hero-title" className="mx-auto mt-5 max-w-5xl text-[42px] font-bold leading-[1.04] sm:text-[60px] lg:text-[72px]">
            Precision gold trading.
            <span className="block text-text-3">
              Two engines. <span className="text-accent">One switch.</span>
            </span>
          </h1>
          <p className="mx-auto mt-6 max-w-xl text-[17px] leading-relaxed text-text-2 sm:text-[18px]">
            An aggressive <span className="font-semibold text-unlimited">Unlimited</span> mode and a filtered,
            risk-first <span className="font-semibold text-safe">Safe Mode</span> — switched live from a pro
            on-chart dashboard.
          </p>
          <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <BuyButton className="w-full sm:w-auto" />
            <ButtonLink to="/#engines" variant="ghost" size="lg" className="w-full sm:w-auto">
              How it works <ArrowDown size={17} aria-hidden="true" />
            </ButtonLink>
          </div>
          <RiskLine center className="mx-auto mt-5 max-w-md" />
        </Container>
      </div>

      {/* Facts strip */}
      <ul
        className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 border-t border-line px-5 py-5 text-[13px] font-semibold tracking-[0.12em] text-text-3 uppercase"
        aria-label="Key facts"
      >
        {FACTS.map((f, i) => (
          <li key={f} className="flex items-center gap-6">
            {i > 0 && <span className="hidden size-1 rounded-full bg-line-strong sm:block" aria-hidden="true" />}
            {f}
          </li>
        ))}
      </ul>
    </section>
  );
}
