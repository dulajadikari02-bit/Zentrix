import { site } from "@shared/site";
import { LegalLayout, Owner } from "./LegalLayout";

export default function PrivacyPage() {
  return (
    <LegalLayout title="Privacy Policy" intro="What we use when you buy, why, and what we never collect.">
      <section>
        <h2>Who is responsible</h2>
        <p>
          <Owner>legal business / owner name and address</Owner>. Contact: {site.brand.supportEmail}.
        </p>
      </section>

      <section>
        <h2>This website</h2>
        <p>
          This website has no forms and no user accounts, and it does not store personal data. The server keeps
          standard technical logs (such as IP address and pages requested) for security and operation.{" "}
          <Owner>hosting provider and log retention</Owner>.
        </p>
      </section>

      <section>
        <h2>When you buy on Telegram</h2>
        <ul>
          <li>You send us your Telegram username, your MT5 real account number, your broker / server, your email and the payment details needed to confirm your payment.</li>
          <li>We use them only to confirm payment, create your license (locked to your MT5 account number), deliver the EA and give support.</li>
          <li>Telegram is a third-party service with its own privacy policy.</li>
        </ul>
        <p>
          <strong>We never ask for card numbers or your MT5 password.</strong>
        </p>
      </section>

      <section>
        <h2>How long we keep it</h2>
        <p>
          <Owner>retention period, e.g. as long as your license is active plus N years for accounting</Owner>.
        </p>
      </section>

      <section>
        <h2>Your rights</h2>
        <p>
          You can ask us to access, correct or delete your data by contacting {site.brand.supportEmail}.{" "}
          <Owner>add rights under the law that applies to you (e.g. GDPR)</Owner>.
        </p>
      </section>
    </LegalLayout>
  );
}
