import { TriangleAlert } from "lucide-react";
import { site } from "@shared/site";
import { LegalLayout } from "./LegalLayout";

export default function RiskDisclaimerPage() {
  const name = site.brand.name;
  return (
    <LegalLayout
      title="Risk Disclaimer"
      intro="Please read this carefully before buying or using the EA. It explains the risks in plain language."
    >
      <div className="flex gap-3 rounded-2xl border border-warn/40 bg-warn/[0.07] p-5">
        <TriangleAlert size={22} className="mt-0.5 shrink-0 text-warn" aria-hidden="true" />
        <p className="text-text">
          <strong>Trading leveraged products such as gold (XAUUSD), forex and CFDs carries a high risk of losing money
          rapidly. You can lose more than you expect, and in some account types more than your deposit.</strong> Only
          trade with money you can afford to lose.
        </p>
      </div>

      <section>
        <h2>Software, not advice</h2>
        <p>
          {name} is trading software (an Expert Advisor for MetaTrader 5). It is not financial, investment, tax or legal
          advice, and it is not a managed account or a signal service. Nothing on this website is a recommendation to buy
          or sell any financial instrument.
        </p>
      </section>

      <section>
        <h2>No guarantee of results</h2>
        <ul>
          <li>No trading system can avoid losses. Every engine and every setting can lose trades and lose money.</li>
          <li>
            <strong>Safe Mode reduces risk; it does not remove it.</strong> Filters, stop losses and daily limits can
            reduce losses, but cannot prevent them.
          </li>
          <li>
            <strong>Unlimited Mode is high risk.</strong> It can hold many positions at once, which can lead to large
            drawdowns and margin calls.
          </li>
          <li>
            Past performance, backtests and simulated results do not guarantee future results. Backtests are hypothetical
            and have limitations: they do not reflect real slippage, spreads, execution or news events exactly.
          </li>
        </ul>
      </section>

      <section>
        <h2>Your responsibility</h2>
        <ul>
          <li>You choose the engine, the settings, the lot size or risk %, the broker and the capital you trade.</li>
          <li>You are responsible for monitoring your account and the EA, and for any trades it opens.</li>
          <li>Test the EA on a demo account first and make sure you understand how each engine behaves.</li>
          <li>Check that trading leveraged products is legal and suitable for you in your country.</li>
        </ul>
      </section>

      <section>
        <h2>Technical risks</h2>
        <p>
          Results can be affected by your broker (spreads, commissions, execution, slippage, swaps, minimum lot sizes),
          your internet connection, your computer or VPS, terminal updates, price gaps and market events. The news filter
          depends on the live terminal and may not catch every event. The EA only trades while MT5 is open and connected.
        </p>
      </section>

      <section>
        <h2>Limitation of liability</h2>
        <p>
          To the extent permitted by law, {site.brand.legalName} is not liable for any trading losses, lost profits or
          other damages arising from the use of, or inability to use, the software or this website. See the Terms for
          details.
        </p>
      </section>
    </LegalLayout>
  );
}
