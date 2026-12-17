"use client";

import Link from "next/link";
import Image from "next/image";

export default function Footer() {
  return (
    <footer className="w-full bg-white mt-20 border-t border-gray-200">

      {/* 🔵 MAIN CONTAINER */}
      <div className="max-w-7xl mx-auto px-6 py-10">

        {/* TOP ROW */}
        <div className="grid gap-10 md:grid-cols-[1.4fr_1fr_1fr]">
          <div className="flex flex-col items-center md:items-start gap-4">
            <Link href="/" className="flex items-center">
              <Image
                src="/insurbe-blocked-account-logo.svg"
                alt="InsurBe Blocked Account"
                width={108}
                height={52}
                className="h-12 w-auto object-contain"
              />
            </Link>
            <p className="text-sm text-gray-500 text-center md:text-left max-w-xs">
              Blocked account and health insurance for international students in Germany.
            </p>
            <p className="text-sm text-gray-500 text-center md:text-left">
              © 2026 <span className="font-semibold text-primary">InsurBe</span> GmbH – All rights reserved.
            </p>
          </div>

          <FooterColumn title="Company">
            <FooterLink href="/about">About InsurBe</FooterLink>
            <FooterLink href="/partners">Partners</FooterLink>
            <FooterLink href="/contact">Contact</FooterLink>
          </FooterColumn>

          <FooterColumn title="Legal">
            <FooterLink href="/imprint">Imprint</FooterLink>
            <FooterLink href="/privacy-policy">Privacy Policy</FooterLink>
            <FooterLink href="/cookie-policy">Cookie Policy</FooterLink>
            <a
              href="/docs/terms-and-conditions.pdf"
              download="Terms-and-Conditions.pdf"
              className="text-sm text-gray-500 hover:text-primary transition"
            >
              Terms &amp; Conditions
            </a>
          </FooterColumn>
        </div>

        {/* DIVIDER */}
        <div className="my-8 h-px bg-gradient-to-r from-transparent via-gray-200 to-transparent" />

        {/* TRUST BADGES */}
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          <TrustBadge
            icon={<ShieldIcon />}
            title="GDPR Compliant"
            subtitle="Your data. Our priority."
            accent="from-primary to-[#b46ee6]"
          />
          <TrustBadge
            icon={<GermanyIcon />}
            title="Hosted in Germany"
            subtitle="Local. Reliable. Secure."
            accent="from-[#f5b301] to-[#e5372b]"
          />
          <TrustBadge
            icon={<IsoIcon />}
            title="ISO 27001"
            accent="from-primary to-[#b46ee6]"
            pill="In progress"
          />
        </div>

        {/* REGULATORY NOTICE */}
        <p className="mt-8 max-w-4xl mx-auto text-center text-xs leading-relaxed text-gray-500">
          InsurBe is (registration in progress) in the REGAFI by the
          Autorité de Contrôle Prudentiel et de Résolution (&ldquo;ACPR&rdquo;) as a
          Partner and Payment Agent of HiPay, a payment institution located at
          Headquarters: 94 rue de Villiers |{" "}
          <span className="whitespace-nowrap">92300 LEVALLOIS-PERRET</span> | FRANCE.
        </p>

      </div>
    </footer>
  );
}

function FooterColumn({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="flex flex-col items-center md:items-start gap-3">
      <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#46225d]">{title}</p>
      {children}
    </div>
  );
}

function FooterLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <Link href={href} className="text-sm text-gray-500 hover:text-primary transition">
      {children}
    </Link>
  );
}

function TrustBadge({
  icon,
  title,
  subtitle,
  pill,
  accent,
}: {
  icon: React.ReactNode;
  title: string;
  subtitle?: string;
  pill?: string;
  accent: string;
}) {
  return (
    <div className="relative overflow-hidden rounded-3xl border border-white bg-gradient-to-br from-white to-[#f6f0fb] px-5 pt-5 pb-7 shadow-[0_12px_30px_rgba(86,31,113,0.10)]">
      <div className={`pointer-events-none absolute -bottom-9 -left-8 h-12 w-2/3 rotate-[-6deg] rounded-full bg-gradient-to-r ${accent} opacity-70 blur-[1px]`} />
      <div className="relative flex items-center gap-4">
        <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-full bg-white shadow-[0_6px_16px_rgba(86,31,113,0.12)]">
          {icon}
        </div>
        <div className="h-12 w-px bg-[#dccbe8]" />
        <div className="leading-tight">
          <p className="text-lg font-bold text-[#1f1530]">{title}</p>
          {subtitle && <p className="mt-1 text-sm text-gray-600">{subtitle}</p>}
          {pill && (
            <span className="mt-2 inline-flex items-center gap-1.5 rounded-full bg-primary/10 px-3 py-1 text-xs font-semibold text-primary">
              <svg viewBox="0 0 24 24" className="h-3.5 w-3.5" fill="none" stroke="currentColor" strokeWidth="2.2"><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></svg>
              {pill}
            </span>
          )}
        </div>
      </div>
    </div>
  );
}

function ShieldIcon() {
  return (
    <svg viewBox="0 0 48 48" className="h-11 w-11" aria-hidden="true">
      <defs><linearGradient id="sh" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#a855f7" /><stop offset="1" stopColor="#561F71" /></linearGradient></defs>
      <path d="M24 4 40 10v12c0 11-7 18.5-16 22C15 40.5 8 33 8 22V10z" fill="url(#sh)" />
      <rect x="17" y="22" width="14" height="11" rx="2.5" fill="#fff" />
      <path d="M19.5 22v-3a4.5 4.5 0 0 1 9 0v3" fill="none" stroke="#fff" strokeWidth="2.4" />
      <circle cx="24" cy="27.5" r="1.8" fill="#561F71" />
    </svg>
  );
}

function GermanyIcon() {
  return (
    <svg viewBox="0 0 48 48" className="h-12 w-12" aria-hidden="true">
      <clipPath id="de"><circle cx="24" cy="24" r="21" /></clipPath>
      <g clipPath="url(#de)">
        <rect width="48" height="17" fill="#1a1a1a" />
        <rect y="17" width="48" height="14" fill="#DD0000" />
        <rect y="31" width="48" height="17" fill="#FFCE00" />
      </g>
      <circle cx="24" cy="24" r="21" fill="none" stroke="#fff" strokeWidth="1.5" />
    </svg>
  );
}

function IsoIcon() {
  return (
    <svg viewBox="0 0 48 48" className="h-12 w-12" aria-hidden="true">
      <g fill="none" stroke="#561F71" strokeWidth="1.3">
        <path d="M8 15a20 11 0 0 1 32 0" /><path d="M14 12a10 6 0 0 1 20 0" /><path d="M24 4v8" />
        <path d="M8 33a20 11 0 0 0 32 0" /><path d="M14 36a10 6 0 0 0 20 0" /><path d="M24 36v8" />
      </g>
      <text x="24" y="29.5" textAnchor="middle" fontFamily="Arial Black, Arial, sans-serif" fontWeight="900" fontSize="15" fill="#561F71">ISO</text>
    </svg>
  );
}
