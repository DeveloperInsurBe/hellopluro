import type { Metadata } from "next";
import Link from "next/link";
import LegalPage, { List, Section, linkClass } from "@/components/legal/LegalPage";

export const metadata: Metadata = {
  title: "Cookie Policy - InsurBe",
  description:
    "Information about the cookies and similar technologies used on the InsurBe website.",
};

export default function CookiePolicyPage() {
  return (
    <LegalPage
      title="Cookie Policy"
      lastUpdated="2 December 2026"
      intro={
        <p>
          This Cookie Policy explains how InsurBe GmbH uses cookies and similar
          technologies on this website, and how you can control them. For general
          information on how we process personal data, please see our{" "}
          <Link href="/privacy-policy" className={linkClass}>
            Privacy Policy
          </Link>
          .
        </p>
      }
    >
      <Section title="1. What are cookies?">
        <p>
          Cookies are small text files that a website stores on your device when
          you visit it. Similar technologies, such as local storage in your
          browser, work in a comparable way. They help a website work properly,
          remember your settings, or understand how the website is used.
        </p>
      </Section>

      <Section title="2. Types of cookies">
        <p>
          <span className="font-semibold text-gray-800">Strictly necessary cookies.</span>{" "}
          These are required for the website to work, for example to keep it
          secure, load pages correctly or remember the progress of a form. They
          do not require your consent (§ 25(2) TDDDG).
        </p>
        <p>
          <span className="font-semibold text-gray-800">Analytics cookies.</span>{" "}
          These help us understand how visitors use the website so we can improve
          it.
        </p>
        <p>
          <span className="font-semibold text-gray-800">Marketing cookies.</span>{" "}
          These are used to show relevant advertising and measure its
          effectiveness.
        </p>
        <p>
          Analytics and marketing cookies are only used with your prior consent
          (§ 25(1) TDDDG, Art. 6(1)(a) GDPR). You can withdraw your consent at any
          time with effect for the future.
        </p>
      </Section>

      <Section title="3. Cookies we use">
        <p>
          We currently use only strictly necessary cookies and similar
          technologies that are required to operate this website. We do not use
          analytics or marketing cookies. If we introduce such cookies in the
          future, we will ask for your consent beforehand and update this policy.
        </p>
      </Section>

      <Section title="4. How to manage cookies">
        <p>
          You can control and delete cookies at any time in your browser
          settings. You can also set your browser to block cookies or to notify
          you before a cookie is stored. Please note that blocking strictly
          necessary cookies may affect how the website works.
        </p>
        <p>Help pages of common browsers:</p>
        <List
          items={[
            <a key="chrome" href="https://support.google.com/chrome/answer/95647" target="_blank" rel="noopener noreferrer" className={linkClass}>Google Chrome</a>,
            <a key="firefox" href="https://support.mozilla.org/kb/enhanced-tracking-protection-firefox-desktop" target="_blank" rel="noopener noreferrer" className={linkClass}>Mozilla Firefox</a>,
            <a key="safari" href="https://support.apple.com/guide/safari/manage-cookies-sfri11471/mac" target="_blank" rel="noopener noreferrer" className={linkClass}>Apple Safari</a>,
            <a key="edge" href="https://support.microsoft.com/microsoft-edge/delete-cookies-in-microsoft-edge-63947406-40ac-c3b8-57b9-2a946a29ae09" target="_blank" rel="noopener noreferrer" className={linkClass}>Microsoft Edge</a>,
          ]}
        />
      </Section>

      <Section title="5. Contact">
        <p>
          If you have any questions about our use of cookies, please contact us
          at{" "}
          <a href="mailto:info@insurbe.com" className={linkClass}>
            info@insurbe.com
          </a>
          .
        </p>
      </Section>

      <Section title="6. Changes to this Cookie Policy">
        <p>
          We may update this Cookie Policy when we change the technologies we use
          or when legal requirements change. The current version is always
          available on this page.
        </p>
      </Section>
    </LegalPage>
  );
}
