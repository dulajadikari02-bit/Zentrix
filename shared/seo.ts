/**
 * Per-route SEO data. Used by the React app (document title/description) and by
 * the Node server, which injects the same tags into index.html so link previews
 * (Telegram, WhatsApp, X, Facebook) work without running JavaScript.
 */
export interface PageMeta {
  title: string;
  description: string;
  noindex?: boolean;
}

const brand = "Zentrix Gold Pulse";

export const pages: Record<string, PageMeta> = {
  "/": {
    title: `${brand} — MT5 Gold Trading EA (XAUUSD)`,
    description:
      "An MT5 Expert Advisor for XAUUSD with an aggressive Unlimited mode and a filtered, risk-first Safe Mode. One lifetime license.",
  },
  "/docs": {
    title: `Setup guide — ${brand}`,
    description:
      "Start Zentrix Gold Pulse on MetaTrader 5 in 3 simple steps: copy & paste, activate, set up. Risk settings, EA inputs and troubleshooting.",
  },
  "/checkout": {
    title: `Checkout — Lifetime license — ${brand}`,
    description: "Buy the Zentrix Gold Pulse Lifetime license for one MT5 real account. One-time payment.",
  },
  "/legal/risk-disclaimer": {
    title: `Risk Disclaimer — ${brand}`,
    description:
      "Trading leveraged products such as gold, forex and CFDs carries a high risk of losing money. Read before using the EA.",
  },
  "/legal/terms": {
    title: `Terms of Service — ${brand}`,
    description: "Terms for buying and using the Zentrix Gold Pulse Expert Advisor.",
  },
  "/legal/privacy": {
    title: `Privacy Policy — ${brand}`,
    description: "What data Zentrix Gold Pulse uses when you buy, and how.",
  },
  "/legal/refund-policy": {
    title: `Refund Policy — ${brand}`,
    description: "Refund policy for the Zentrix Gold Pulse license.",
  },
};

export const notFoundMeta: PageMeta = {
  title: `Page not found — ${brand}`,
  description: "This page does not exist.",
  noindex: true,
};

export function metaFor(pathname: string): PageMeta {
  const clean = pathname.length > 1 ? pathname.replace(/\/+$/, "") : pathname;
  return pages[clean] ?? notFoundMeta;
}
