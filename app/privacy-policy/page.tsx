import type { Metadata } from "next";
import Link from "next/link";
import LegalPage, { List, Section, linkClass } from "@/components/legal/LegalPage";

export const metadata: Metadata = {
  title: "Privacy Policy - InsurBe",
  description:
    "How InsurBe GmbH collects, uses and protects your personal data when you use our website and services.",
};

export default function PrivacyPolicyPage() {
  return (
    <LegalPage
      title="Privacy Policy"
      lastUpdated="2 December 2026"
      intro={
        <>
          <p>
            Protecting your personal data is important to us. This Privacy Policy
            explains what personal data we collect when you visit our website or
            use our services, why we collect it, and what rights you have under the
            EU General Data Protection Regulation (GDPR) and German data protection
            law.
          </p>
        </>
      }
    >
      <Section title="1. Controller">
        <p>The controller responsible for processing your personal data is:</p>
        <div className="space-y-1">
          <p>InsurBe GmbH</p>
          <p>Großgörschener Straße 15</p>
          <p>06686 Lützen, Germany</p>
          <p>
            Email:{" "}
            <a href="mailto:info@insurbe.com" className={linkClass}>
              info@insurbe.com
            </a>
          </p>
        </div>
        <p>
          For any questions about data protection, you can contact us at the
          email address above. Further company details are available in our{" "}
          <Link href="/imprint" className={linkClass}>
            Imprint
          </Link>
          .
        </p>
      </Section>

      <Section title="2. Data we collect when you visit our website">
        <p>
          When you visit our website, your browser automatically sends technical
          information to our hosting provider. This includes:
        </p>
        <List
          items={[
            "IP address",
            "Date and time of access",
            "Pages and files accessed",
            "Browser type and version, operating system",
            "Referring website (referrer URL)",
          ]}
        />
        <p>
          We use this data to deliver the website, ensure its stability and
          security, and detect misuse. The legal basis is our legitimate interest
          in a secure and functioning website (Art. 6(1)(f) GDPR). Log data is
          stored only for a short period and then deleted, unless it is needed
          to investigate a security incident.
        </p>
      </Section>

      <Section title="3. Contacting us">
        <p>
          If you contact us by email or through a contact form, we process the
          details you provide (such as your name, email address and message) to
          answer your enquiry. The legal basis is Art. 6(1)(b) GDPR where your
          enquiry relates to a contract or pre-contractual steps, and otherwise
          our legitimate interest in responding to enquiries (Art. 6(1)(f) GDPR).
          We delete this data once your enquiry has been fully handled, unless
          statutory retention obligations apply.
        </p>
      </Section>

      <Section title="4. Applications for a blocked account or insurance">
        <p>
          When you apply for a blocked account, health insurance or one of our
          packages, we process the data required to provide the service, for
          example:
        </p>
        <List
          items={[
            "Identity and contact details (name, date of birth, nationality, address, email, phone number)",
            "Passport or ID details required for identity verification",
            "Study and visa details (e.g. university, planned start date)",
            "Payment and transfer details related to your blocked account",
          ]}
        />
        <p>
          We use this data to process your application, to verify your identity
          as required by anti-money-laundering law, and to forward it to our
          partners who provide the service. The legal bases are the performance of
          a contract (Art. 6(1)(b) GDPR) and compliance with legal obligations
          (Art. 6(1)(c) GDPR).
        </p>
      </Section>

      <Section title="5. Recipients of your data">
        <p>
          We only share your personal data where this is necessary to provide our
          services, where you have consented, or where we are legally required to
          do so. Recipients may include:
        </p>
        <List
          items={[
            "Payment and blocked account partners, such as our payment institution partner HiPay and payment service providers",
            "Insurance companies and insurance partners for the products you apply for",
            "Identity verification (KYC) providers",
            "IT and hosting service providers that process data on our behalf under a data processing agreement (Art. 28 GDPR)",
            "Public authorities, where we are legally obliged to disclose data",
          ]}
        />
      </Section>

      <Section title="6. Transfers outside the EU/EEA">
        <p>
          Some of our service providers may process data outside the European
          Union or the European Economic Area. In such cases we ensure an adequate
          level of data protection, for example through an adequacy decision of
          the European Commission (such as the EU-U.S. Data Privacy Framework) or
          the EU Standard Contractual Clauses.
        </p>
      </Section>

      <Section title="7. Cookies">
        <p>
          Information about the cookies and similar technologies we use is
          available in our{" "}
          <Link href="/cookie-policy" className={linkClass}>
            Cookie Policy
          </Link>
          .
        </p>
      </Section>

      <Section title="8. How long we keep your data">
        <p>
          We keep personal data only for as long as necessary for the purposes
          described above. Where statutory retention periods apply (for example
          under German commercial and tax law, or anti-money-laundering law,
          usually 5 to 10 years), we store the data for that period and then
          delete it.
        </p>
      </Section>

      <Section title="9. Your rights">
        <p>Under the GDPR you have the right to:</p>
        <List
          items={[
            "Access the personal data we hold about you (Art. 15 GDPR)",
            "Have incorrect data corrected (Art. 16 GDPR)",
            "Have your data deleted (Art. 17 GDPR)",
            "Restrict the processing of your data (Art. 18 GDPR)",
            "Receive your data in a portable format (Art. 20 GDPR)",
            "Object to processing based on legitimate interests (Art. 21 GDPR)",
            "Withdraw your consent at any time, with effect for the future (Art. 7(3) GDPR)",
          ]}
        />
        <p>
          To exercise your rights, simply contact us at{" "}
          <a href="mailto:info@insurbe.com" className={linkClass}>
            info@insurbe.com
          </a>
          .
        </p>
      </Section>

      <Section title="10. Right to lodge a complaint">
        <p>
          You have the right to lodge a complaint with a data protection
          supervisory authority. The authority responsible for us is:
        </p>
        <div className="space-y-1">
          <p>Landesbeauftragter für den Datenschutz Sachsen-Anhalt</p>
          <p>Leiterstraße 9, 39104 Magdeburg, Germany</p>
        </div>
      </Section>

      <Section title="11. Data security">
        <p>
          Our website uses SSL/TLS encryption to protect data in transit. We take
          appropriate technical and organisational measures to protect your data
          against loss, misuse and unauthorised access.
        </p>
      </Section>

      <Section title="12. Changes to this Privacy Policy">
        <p>
          We may update this Privacy Policy when our services or legal
          requirements change. The current version is always available on this
          page.
        </p>
      </Section>
    </LegalPage>
  );
}
