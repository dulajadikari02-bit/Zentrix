import { Check, Clock, CreditCard, Lock } from "lucide-react";
import { Link } from "react-router";
import { formatPrice, site } from "@shared/site";
import { LogoMark } from "@/components/brand/Logo";
import { Badge, Container, PageHeader } from "@/components/ui/layout";
import { RiskLine } from "@/components/ui/RiskLine";
import { TelegramBuyButton } from "@/components/ui/TelegramBuyButton";

const STEPS = [
  `Tap Continue on Telegram — a chat with @${site.brand.telegram} opens with a ready message.`,
  "Send the message.",
  "We reply with the payment details and ask for your MT5 real account number.",
  `After payment you receive the .ex5 file and your license details ${site.delivery}.`,
];

export default function CheckoutPage() {
  const { plan } = site;
  const price = formatPrice(plan);

  return (
    <>
      <PageHeader eyebrow="Checkout" title="Get your license." intro="One license, paid once, for one MT5 real account." />

      <Container className="grid gap-8 py-12 lg:grid-cols-[1fr_1.15fr] lg:gap-10 lg:py-16">
        {/* Order summary */}
        <section aria-labelledby="summary-title" className="card h-fit p-7 sm:p-9">
          <h2 id="summary-title" className="label-caps text-text-3">
            Your order
          </h2>
          <div className="mt-6 flex items-center gap-4">
            <LogoMark size={52} />
            <div>
              <p className="font-display text-[19px] font-semibold text-text">{site.brand.name}</p>
              <p className="text-[14px] text-text-3">
                {plan.name} license · v{site.brand.version} · MT5 / XAUUSD
              </p>
            </div>
          </div>
          <ul className="mt-7 space-y-3 border-t border-line pt-7">
            {plan.features.map((f) => (
              <li key={f} className="flex gap-3 text-[15px] text-text-2">
                <Check size={18} className="mt-0.5 shrink-0 text-accent" aria-hidden="true" />
                {f}
              </li>
            ))}
          </ul>
          <div className="mt-7 flex items-baseline justify-between border-t border-line pt-6">
            <span className="text-[15px] text-text-2">Total</span>
            <span className="font-display text-[34px] font-bold text-text tabular">
              {price ?? "Pricing"}
              {price && <span className="ml-2 text-[14px] font-medium text-text-3">one-time</span>}
            </span>
          </div>
        </section>

        {/* Payment */}
        <section aria-labelledby="pay-title" className="space-y-6">
          <div className="card relative overflow-hidden p-7 sm:p-9">
            <div className="flex items-center justify-between gap-3">
              <h2 id="pay-title" className="text-[22px]">
                Online payment
              </h2>
              {!site.checkout.online && (
                <Badge tone="accent">
                  <Clock size={13} aria-hidden="true" /> Coming soon
                </Badge>
              )}
            </div>
            <p className="mt-3 text-[15px] leading-relaxed text-text-2">
              Paying directly on this page is coming soon. Until then, we take orders on Telegram.
            </p>
            <button
              type="button"
              disabled
              className="mt-6 inline-flex h-14 w-full cursor-not-allowed items-center justify-center gap-2 rounded-full border border-line bg-white/[0.03] text-[16px] font-semibold text-text-3"
            >
              <CreditCard size={18} aria-hidden="true" />
              Pay online · coming soon
            </button>
          </div>

          <div className="card border-accent/35 p-7 sm:p-9">
            <p className="label-caps text-accent">For now</p>
            <h2 className="mt-3 text-[22px]">Order on Telegram</h2>
            <p className="mt-3 text-[15px] leading-relaxed text-text-2">
              Get the payment details and your EA file from us on Telegram.
            </p>
            <ol className="mt-6 space-y-3">
              {STEPS.map((s, i) => (
                <li key={s} className="flex gap-3.5 text-[15px] text-text-2">
                  <span className="grid size-7 shrink-0 place-items-center rounded-full border border-accent/35 bg-accent/10 text-[13px] font-bold text-accent tabular">
                    {i + 1}
                  </span>
                  <span className="pt-0.5">{s}</span>
                </li>
              ))}
            </ol>
            <TelegramBuyButton className="mt-8 w-full" />
            <p className="mt-4 flex items-start gap-2 text-[13px] leading-relaxed text-text-3">
              <Lock size={14} className="mt-[3px] shrink-0" aria-hidden="true" />
              <span>
                We never ask for card numbers on Telegram. By buying you agree to the{" "}
                <Link to="/legal/terms" className="text-text-2 underline decoration-line-strong underline-offset-2 hover:text-accent-hi">
                  Terms
                </Link>{" "}
                and{" "}
                <Link to="/legal/refund-policy" className="text-text-2 underline decoration-line-strong underline-offset-2 hover:text-accent-hi">
                  Refund Policy
                </Link>
                .
              </span>
            </p>
          </div>

          <RiskLine />
        </section>
      </Container>
    </>
  );
}
