/**
 * ─────────────────────────────────────────────────────────────────────────────
 *  Zentrix Gold Pulse — ALL editable business content lives here.
 *  Used by the React frontend (client/) and the Node server (server/).
 *  Pages never hard-code prices, links or contact details: edit them here.
 * ─────────────────────────────────────────────────────────────────────────────
 */

export interface Plan {
  name: string;
  /** `null` hides the number and shows "Pricing". */
  price: number | null;
  currency: string;
  /** Real MT5 accounts covered (demo accounts are always unlimited). */
  accounts: number;
  features: string[];
}

export interface VerifiedResult {
  label: string;
  url: string;
  type: "myfxbook" | "fxblue" | "backtest";
  note?: string;
}

export interface Testimonial {
  name: string;
  text: string;
  sourceUrl?: string;
}

export interface FaqItem {
  q: string;
  a: string;
}

export interface SiteConfig {
  brand: {
    name: string;
    tagline: string;
    version: string;
    /** Telegram username without "@" — the checkout page links to this chat. */
    telegram: string;
    /** Public Telegram channel link (e.g. "https://t.me/your_channel"). Empty = hidden. */
    telegramChannel: string;
    supportEmail: string;
    siteUrl: string;
    legalName: string;
  };
  plan: Plan;
  checkout: {
    /** false = the online payment form shows "Coming soon" and orders go through Telegram. */
    online: boolean;
  };
  /** Message pre-filled in Telegram from the checkout page. {plan} and {price} are filled in. */
  buyMessage: string;
  delivery: string;
  verifiedResults: VerifiedResult[];
  testimonials: Testimonial[];
  features: { testimonials: boolean };
  riskLine: string;
  faq: FaqItem[];
}

export const site: SiteConfig = {
  brand: {
    name: "Zentrix Gold Pulse",
    tagline: "Precision gold trading. Two engines. One switch.",
    version: "2.1",
    telegram: "Zentrix_Suppoter",
    telegramChannel: "", // TODO: your channel link, e.g. "https://t.me/zentrix_gold_pulse"
    supportEmail: "support@example.com", // TODO: your support email
    siteUrl: "https://www.example.com", // TODO: your domain (or SITE_URL in .env)
    legalName: "[OWNER: legal business / owner name]", // TODO
  },

  plan: {
    name: "Lifetime",
    price: 129,
    currency: "USD",
    accounts: 1,
    features: [
      "1 real MT5 account + unlimited demo accounts",
      "Unlimited and Safe Mode engines",
      "On-chart dashboard v2.1",
      "Installation guide and inputs reference",
      "Support on Telegram",
    ],
  },

  checkout: { online: false },

  buyMessage:
    "Hi! I'd like to buy Zentrix Gold Pulse ({plan} license, {price}). Please send me the details.",

  delivery: "within 12 hours",

  /** Only third-party verified results. Leave empty until you have real links. */
  verifiedResults: [],

  /** Only real, owner-supplied testimonials. Also set features.testimonials = true. */
  testimonials: [],
  features: { testimonials: false },

  /** One short risk sentence, shown only at the end of the site (footer) and of the PDF guide. */
  riskLine: "Trading always carries risk.",

  faq: [
    {
      q: "How do I buy?",
      a: "Tap \"Buy\" to open the checkout page. Online payment there is coming soon. For now, tap \"Continue on Telegram\": a chat with us opens with a ready message — just send it. We reply with the payment details and ask for your MT5 real account number. After payment we send the .ex5 file and your license details on Telegram.",
    },
    {
      q: "What do I get?",
      a: "The Zentrix Gold Pulse .ex5 file, a license for one MT5 real account (demo accounts: any), the setup guide and support on Telegram. It is a one-time payment for a lifetime license.",
    },
    {
      q: "Which engine should I start with?",
      a: "The EA starts in Safe Mode by default: filtered entries, one trade at a time and daily loss guards. Unlimited Mode is the original fast logic that can hold many positions and is high risk. Test both on a demo account first.",
    },
    {
      q: "Which broker works?",
      a: "Any MetaTrader 5 broker that offers gold as XAUUSD. Spreads matter: Safe Mode skips entries when the spread is above 12% of ATR, so a low-spread account helps.",
    },
    {
      q: "Do I need a VPS?",
      a: "The EA only trades while your MT5 terminal is open and connected. For 24/5 running a VPS is recommended. For demo testing your own computer is fine.",
    },
    {
      q: "Can I switch modes anytime?",
      a: "Yes. Switch between Unlimited and Safe Mode live from the on-chart dashboard (click twice to confirm). Each mode uses its own magic number, and open trades of the other mode keep their stop loss and take profit.",
    },
    {
      q: "Does Safe Mode guarantee profits?",
      a: "No. Safe Mode reduces risk with filters, one position at a time, a stop loss on every trade and daily loss limits, but it can still lose trades and lose money. Test on demo first and only trade money you can afford to lose.",
    },
    {
      q: "What is the minimum balance?",
      a: "There is no fixed minimum. Safe Mode sizes lots from 1% risk per trade, so on a small account the lot can fall below your broker's minimum (the dashboard shows \"MIN LOT > RISK\"). Then raise the risk % or use a fixed lot. Unlimited Mode can hold many positions and needs much more margin.",
    },
    {
      q: "Can I backtest it?",
      a: "Yes, in the MT5 Strategy Tester. The news filter needs the live terminal, so it shows N/A in the tester. Backtests are simulated and do not guarantee future results.",
    },
    {
      q: "Refunds?",
      a: "The EA is a digital product delivered as a file, so refunds are limited. Please read the Refund Policy before buying.",
    },
  ],
};

/* ---------- Helpers ---------- */

export const telegramUrl = () => `https://t.me/${site.brand.telegram}`;

/** Every Buy button goes to the checkout page. */
export const CHECKOUT_PATH = "/checkout";

/** The ready-made buy message, e.g. "Hi! I'd like to buy … ($129). Please send me the details." */
export const buyText = () =>
  site.buyMessage.replace("{plan}", site.plan.name).replace("{price}", formatPrice(site.plan) ?? "price on request");

/** Opens the Telegram chat with the buy message pre-filled (used on the checkout page). */
export const buyUrl = () => `${telegramUrl()}?text=${encodeURIComponent(buyText())}`;

export const emailUrl = () => `mailto:${site.brand.supportEmail}`;

export function formatPrice(plan: Plan): string | null {
  if (plan.price === null) return null;
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: plan.currency,
    maximumFractionDigits: plan.price % 1 === 0 ? 0 : 2,
  }).format(plan.price);
}
