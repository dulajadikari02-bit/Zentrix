import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

export function Container({ children, className }: { children: ReactNode; className?: string }) {
  return <div className={cn("mx-auto w-full max-w-[1120px] px-5 sm:px-8", className)}>{children}</div>;
}

export function Section({
  id,
  children,
  className,
  labelledBy,
}: {
  id?: string;
  children: ReactNode;
  className?: string;
  labelledBy?: string;
}) {
  return (
    <section id={id} aria-labelledby={labelledBy} className={cn("border-t border-line py-24 sm:py-32", className)}>
      {children}
    </section>
  );
}

export function SectionHeading({
  id,
  eyebrow,
  title,
  intro,
  center = false,
  className,
}: {
  id?: string;
  eyebrow?: string;
  title: ReactNode;
  intro?: ReactNode;
  center?: boolean;
  className?: string;
}) {
  return (
    <div className={cn("max-w-2xl", center && "mx-auto text-center", className)}>
      {eyebrow && <p className="label-caps text-accent">{eyebrow}</p>}
      <h2 id={id} className="mt-4 text-[32px] sm:text-[44px]">
        {title}
      </h2>
      {intro && <p className="mt-5 text-[17px] leading-relaxed text-text-2">{intro}</p>}
    </div>
  );
}

type Tone = "neutral" | "warn" | "safe" | "unlimited" | "accent";

const tones: Record<Tone, string> = {
  neutral: "border-line-strong text-text-2",
  warn: "border-warn/40 text-warn",
  safe: "border-safe/40 text-safe",
  unlimited: "border-unlimited/40 text-unlimited",
  accent: "border-accent/40 text-accent-hi",
};

export function Badge({ children, tone = "neutral", className }: { children: ReactNode; tone?: Tone; className?: string }) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 whitespace-nowrap rounded-full border px-3 py-1 text-[13px] font-semibold tracking-wide",
        tones[tone],
        className,
      )}
    >
      {children}
    </span>
  );
}

/** Simple page header for inner pages (Docs, Legal). */
export function PageHeader({ eyebrow, title, intro, children }: { eyebrow?: string; title: ReactNode; intro?: ReactNode; children?: ReactNode }) {
  return (
    <header className="border-b border-line">
      <Container className="py-16 sm:py-24">
        {eyebrow && <p className="label-caps text-accent">{eyebrow}</p>}
        <h1 className="mt-4 max-w-3xl text-[38px] font-bold sm:text-[52px]">{title}</h1>
        {intro && <p className="mt-5 max-w-2xl text-[17px] leading-relaxed text-text-2">{intro}</p>}
        {children}
      </Container>
    </header>
  );
}
