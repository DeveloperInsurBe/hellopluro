import type { Metadata } from "next";
import { Mail, MapPin, Clock, FileText } from "lucide-react";
import ContactForm from "@/components/ContactForm";

export const metadata: Metadata = {
  title: "Contact | InsurBe Blocked Account",
  description: "Contact InsurBe about your blocked account, health insurance or partnership.",
};

const CARDS = [
  {
    icon: Mail,
    title: "Email us",
    text: "Questions about your blocked account, payments or documents.",
    link: { href: "mailto:info@insurbe.com", label: "info@insurbe.com" },
  },
  {
    icon: Clock,
    title: "Response time",
    text: "We answer every request in English within 1 to 2 business days (Monday to Friday).",
  },
  {
    icon: MapPin,
    title: "Our office",
    text: "InsurBe GmbH, Großgörschener Straße 15, 06686 Lützen, Germany",
  },
];

export default function ContactPage() {
  return (
    <main className="min-h-screen bg-[radial-gradient(circle_at_top_right,#efe2fa_0%,#faf7fd_40%,#ffffff_100%)]">
      {/* HERO */}
      <section className="max-w-6xl mx-auto px-6 pt-16 md:pt-24 pb-10 text-center">
        <span className="inline-flex items-center rounded-full bg-primary/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-primary">
          Contact
        </span>
        <h1 className="mt-5 text-4xl md:text-5xl font-bold tracking-tight text-[#1f1530]">
          How can we <span className="text-primary">help you?</span>
        </h1>
        <p className="mt-4 max-w-2xl mx-auto text-gray-600">
          Whether you are opening a blocked account, paying in through TransferMate or planning your
          arrival in Germany, our team is here for you.
        </p>
      </section>

      {/* CARDS */}
      <section className="max-w-6xl mx-auto px-6 grid gap-5 md:grid-cols-3">
        {CARDS.map(({ icon: Icon, title, text, link }) => (
          <div
            key={title}
            className="rounded-3xl border border-[#eadcf5] bg-white p-6 shadow-[0_12px_30px_rgba(86,31,113,0.08)]"
          >
            <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-primary/10 text-primary">
              <Icon size={20} />
            </div>
            <h2 className="mt-4 text-lg font-semibold text-[#1f1530]">{title}</h2>
            <p className="mt-2 text-sm leading-relaxed text-gray-600">{text}</p>
            {link && (
              <a href={link.href} className="mt-3 inline-block text-sm font-semibold text-primary hover:underline">
                {link.label}
              </a>
            )}
          </div>
        ))}
      </section>

      {/* FORM + INFO */}
      <section className="max-w-6xl mx-auto px-6 py-16 grid gap-8 lg:grid-cols-[1.3fr_1fr]">
        <div className="rounded-3xl border border-[#eadcf5] bg-white p-6 md:p-8 shadow-[0_12px_30px_rgba(86,31,113,0.08)]">
          <h2 className="text-2xl font-semibold text-[#1f1530]">Send us a message</h2>
          <p className="mt-1 text-sm text-gray-600">
            Please do not send passport copies or bank details by email. We will ask for documents in
            your InsurBe User Portal.
          </p>
          <ContactForm />
        </div>

        <div className="rounded-3xl bg-gradient-to-br from-[#561F71] to-primary p-6 md:p-8 text-white shadow-[0_16px_40px_rgba(86,31,113,0.25)]">
          <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-white/15">
            <FileText size={20} />
          </div>
          <h2 className="mt-4 text-2xl font-semibold">Before you write</h2>
          <ul className="mt-4 space-y-3 text-sm leading-relaxed text-white/90">
            <li>Have your payment reference (INS-…) ready if you already have an account.</li>
            <li>Payments into your blocked account are made only through TransferMate.</li>
            <li>For closing your account, use the closing application in your User Portal.</li>
          </ul>
          <p className="mt-6 text-xs leading-relaxed text-white/75">
            The Blocked Account is provided by HiPay SAS, a payment institution authorised by the French
            Autorité de Contrôle Prudentiel et de Résolution (ACPR). InsurBe GmbH acts as payment agent of
            HiPay SAS (registration in the REGAFI register in progress).
          </p>
        </div>
      </section>
    </main>
  );
}
