import { Mail } from "lucide-react";
import { Link } from "react-router";
import { emailUrl, site, telegramUrl } from "@shared/site";
import { TelegramIcon } from "@/components/brand/icons";
import { Logo } from "@/components/brand/Logo";
import { Container } from "@/components/ui/layout";

const LINKS = [
  { to: "/docs", label: "Setup guide" },
  { to: "/checkout", label: "Checkout" },
  { to: "/legal/risk-disclaimer", label: "Risk Disclaimer" },
  { to: "/legal/terms", label: "Terms" },
  { to: "/legal/privacy", label: "Privacy" },
  { to: "/legal/refund-policy", label: "Refunds" },
];

const YEAR = new Date().getFullYear();

export function Footer() {
  return (
    <footer className="border-t border-line">
      <Container className="py-14">
        <div className="flex flex-col gap-10 md:flex-row md:items-center md:justify-between">
          <Logo size="md" />
          <nav aria-label="Footer">
            <ul className="flex flex-wrap gap-x-7 gap-y-3">
              {LINKS.map((l) => (
                <li key={l.to}>
                  <Link to={l.to} className="text-[15px] text-text-2 transition hover:text-text">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <div className="flex gap-2">
            <a
              href={telegramUrl()}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Telegram"
              className="grid size-11 place-items-center rounded-full border border-line text-text-2 transition hover:border-accent/60 hover:text-accent-hi"
            >
              <TelegramIcon size={18} />
            </a>
            <a
              href={emailUrl()}
              aria-label="Email"
              className="grid size-11 place-items-center rounded-full border border-line text-text-2 transition hover:border-accent/60 hover:text-accent-hi"
            >
              <Mail size={18} aria-hidden="true" />
            </a>
          </div>
        </div>

        <div className="mt-12 space-y-3 border-t border-line pt-8 text-[13px] leading-relaxed text-text-3">
          <p>
            <span className="font-semibold text-text-2">Risk warning:</span> trading leveraged products such as gold
            (XAUUSD), forex and CFDs carries a high risk of losing money. {site.brand.name} is trading software, not
            financial advice. You are responsible for your settings, broker and capital. Past or simulated performance
            does not guarantee future results. Test on a demo account first.
          </p>
          <p>
            © {YEAR} {site.brand.name}. MetaTrader 5 is a trademark of its owner; we are not affiliated with MetaQuotes.
          </p>
        </div>
      </Container>
    </footer>
  );
}
