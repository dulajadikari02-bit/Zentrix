import type { ReactNode } from "react";
import { Link } from "react-router";
import { Container, PageHeader } from "@/components/ui/layout";

export function LegalLayout({ title, intro, children }: { title: string; intro?: string; children: ReactNode }) {
  return (
    <>
      <PageHeader eyebrow="Legal" title={title} intro={intro}>
        <p className="mt-4 text-[14px] text-text-3">Last updated: [OWNER: date]</p>
      </PageHeader>
      <Container className="max-w-[820px] py-12 sm:py-16">
        <div className="legal space-y-8 text-[16px] leading-relaxed text-text-2 [&_h2]:mb-3 [&_h2]:text-[22px] [&_li]:mt-2 [&_strong]:text-text [&_ul]:list-disc [&_ul]:pl-5 [&_ul]:marker:text-accent">
          {children}
        </div>
        <nav aria-label="Legal pages" className="mt-14 flex flex-wrap gap-x-6 gap-y-2 border-t border-line pt-6 text-[15px]">
          <Link to="/legal/risk-disclaimer" className="text-text-2 hover:text-accent-hi">Risk Disclaimer</Link>
          <Link to="/legal/terms" className="text-text-2 hover:text-accent-hi">Terms</Link>
          <Link to="/legal/privacy" className="text-text-2 hover:text-accent-hi">Privacy</Link>
          <Link to="/legal/refund-policy" className="text-text-2 hover:text-accent-hi">Refund Policy</Link>
        </nav>
      </Container>
    </>
  );
}

/** Highlighted placeholder the owner must replace. */
export function Owner({ children }: { children: ReactNode }) {
  return <mark className="rounded bg-warn/15 px-1 text-warn">[OWNER: {children}]</mark>;
}
