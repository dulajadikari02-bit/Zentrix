import { Link } from "react-router";
import { site } from "@shared/site";
import { LegalLayout, Owner } from "./LegalLayout";

export default function TermsPage() {
  const name = site.brand.name;
  return (
    <LegalLayout title="Terms of Service" intro={`These terms apply when you buy or use ${name}.`}>
      <section>
        <h2>1. Who we are</h2>
        <p>
          {name} is sold by <Owner>legal business / owner name</Owner>, <Owner>business address and country</Owner>,
          contact: {site.brand.supportEmail}.
        </p>
      </section>

      <section>
        <h2>2. The product</h2>
        <p>
          You buy a license to use the {name} Expert Advisor (an <code>.ex5</code> file for MetaTrader 5). You do not buy
          the software itself or its source code. Features are described on this website and in the Docs.
        </p>
      </section>

      <section>
        <h2>3. License</h2>
        <ul>
          <li>Each license is locked to one MT5 real account number that you provide. Demo accounts are unlimited.</li>
          <li>You may not share, resell, copy, decompile, modify or distribute the software or your license.</li>
          <li>Account changes: <Owner>describe whether and how buyers can move a license to a new account</Owner>.</li>
          <li>We may suspend a license that is shared or used in breach of these terms.</li>
        </ul>
      </section>

      <section>
        <h2>4. Orders, payment and delivery</h2>
        <p>
          You start an order on the checkout page. Until online payment is available there, you complete the order on Telegram with your MT5 real
          account number; we reply with the payment details. We deliver the EA file and license details by email or Telegram {site.delivery} after
          the payment is confirmed. The price is shown on this website. <Owner>taxes / currency notes, if any</Owner>.
        </p>
      </section>

      <section>
        <h2>5. Risk</h2>
        <p>
          Trading is risky. By buying you confirm you have read and accept the{" "}
          <Link to="/legal/risk-disclaimer" className="text-accent">Risk Disclaimer</Link>. The software is not financial
          advice and no results are promised.
        </p>
      </section>

      <section>
        <h2>6. Updates and support</h2>
        <p>
          <Owner>updates policy</Owner>. Support is provided through the channels on the Contact page.
        </p>
      </section>

      <section>
        <h2>7. Refunds</h2>
        <p>
          See the <Link to="/legal/refund-policy" className="text-accent">Refund Policy</Link>.
        </p>
      </section>

      <section>
        <h2>8. Disclaimer and limitation of liability</h2>
        <p>
          The software is provided &ldquo;as is&rdquo;, without warranties of any kind. To the extent permitted by law, we
          are not liable for trading losses, lost profits, or indirect or consequential damages. Our total liability is
          limited to the amount you paid for the license.
        </p>
      </section>

      <section>
        <h2>9. Changes and governing law</h2>
        <p>
          We may update these terms; the version on this page applies. These terms are governed by the laws of{" "}
          <Owner>country / jurisdiction</Owner>.
        </p>
      </section>
    </LegalLayout>
  );
}
