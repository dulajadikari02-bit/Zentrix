import { site } from "@shared/site";
import { LegalLayout, Owner } from "./LegalLayout";

export default function RefundPolicyPage() {
  return (
    <LegalLayout title="Refund Policy" intro="Please read this before buying.">
      <section>
        <h2>Digital product</h2>
        <p>
          {site.brand.name} is a digital product delivered as a file with a license. Once the file and license have been
          delivered, it cannot be returned.
        </p>
      </section>

      <section>
        <h2>When a refund is possible</h2>
        <ul>
          <li>
            <Owner>e.g. before the EA file and license have been delivered — full refund</Owner>
          </li>
          <li>
            <Owner>e.g. the EA cannot run on your MT5 account for a technical reason we cannot fix within N days</Owner>
          </li>
          <li>
            <Owner>e.g. duplicate payment</Owner>
          </li>
        </ul>
      </section>

      <section>
        <h2>When a refund is not possible</h2>
        <ul>
          <li>Trading losses or results that did not meet your expectations. Trading is risky and no results are promised.</li>
          <li>Change of mind after delivery.</li>
          <li>Problems caused by your broker, settings, VPS or internet connection.</li>
          <li>
            <Owner>other exclusions</Owner>
          </li>
        </ul>
      </section>

      <section>
        <h2>How to ask</h2>
        <p>
          Message us on Telegram (@{site.brand.telegram}) or email {site.brand.supportEmail} with your MT5 account number and payment details within <Owner>N days</Owner> of payment. Approved refunds
          are paid back using the original payment method within <Owner>N business days</Owner>.
        </p>
      </section>
    </LegalLayout>
  );
}
