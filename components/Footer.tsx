"use client";

import Link from "next/link";
import Image from "next/image";

export default function Footer() {
  return (
    <footer className="w-full bg-white mt-20 border-t border-gray-200">

      {/* 🔵 MAIN CONTAINER */}
      <div className="max-w-7xl mx-auto px-6 py-10">

        {/* 🔥 TOP ROW */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">

          {/* LOGO */}
          <Link href="/" className="flex items-center">
            <Image
              src="/insurbe-blocked-account-logo.svg"
              alt="InsurBe Blocked Account"
              width={108}
              height={52}
              className="h-12 w-auto object-contain"
            />
          </Link>

          {/* COPYRIGHT */}
          <p className="text-sm text-gray-500 text-center md:text-left">
            © 2026 <span className="font-semibold text-primary">InsurBe</span> GmbH
            – All rights reserved.
          </p>

          {/* LINKS */}
          <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2">
            <Link
              href="/imprint"
              className="text-sm text-gray-500 hover:text-primary transition"
            >
              Imprint
            </Link>
            <Link
              href="/privacy-policy"
              className="text-sm text-gray-500 hover:text-primary transition"
            >
              Privacy Policy
            </Link>
            <Link
              href="/cookie-policy"
              className="text-sm text-gray-500 hover:text-primary transition"
            >
              Cookie Policy
            </Link>
            <a
              href="/docs/terms-and-conditions.pdf"
              download="Terms-and-Conditions.pdf"
              className="text-sm text-gray-500 hover:text-primary transition"
            >
              Terms &amp; Conditions
            </a>
          </div>
        </div>

        {/* 🔥 DIVIDER */}
        <div className="my-8 h-px bg-gradient-to-r from-transparent via-gray-200 to-transparent" />

        {/* 🔒 TRUST SECTION */}
        <div className="flex flex-wrap justify-center items-center gap-8 md:gap-12">

          {/* GDPR */}
          <div className="flex items-center gap-3 group">
            <Image
              src="/partners_assets/gdpr.png"
              alt="GDPR"
              width={50}
              height={40}
              className="h-12 w-auto object-contain opacity-80 group-hover:opacity-100 transition"
            />
            <span className="text-sm text-gray-600 group-hover:text-primary transition">
              GDPR Compliant
            </span>
          </div>

          {/* GERMANY */}
          <div className="flex items-center gap-3 group">
            <Image
              src="/partners_assets/germany.png"
              alt="Germany"
              width={50}
              height={40}
              className="h-12 w-auto object-contain opacity-80 group-hover:opacity-100 transition"
            />
            <span className="text-sm text-gray-600 group-hover:text-primary transition">
              Hosted in Germany
            </span>
          </div>

          {/* ISO */}
          <div className="flex items-center gap-3 group">
            <Image
              src="/partners_assets/iso.png"
              alt="ISO"
              width={50}
              height={40}
              className="h-12 w-auto object-contain opacity-80 group-hover:opacity-100 transition"
            />
            <div className="flex flex-col leading-tight">
              <span className="text-sm text-gray-600 group-hover:text-primary transition">
                ISO 27001
              </span>
              <span className="text-[10px] text-gray-400">
                *in progress
              </span>
            </div>
          </div>

        </div>

        {/* REGULATORY NOTICE */}
        <p className="mt-8 max-w-4xl mx-auto text-center text-xs leading-relaxed text-gray-500">
          InsurBe is registered (registration in progress) in the REGAFI by the
          Autorité de Contrôle Prudentiel et de Résolution (&ldquo;ACPR&rdquo;) as a
          Partner and Payment Agent of HiPay, a payment institution located at
          Headquarters: 94 rue de Villiers |{" "}
          <span className="whitespace-nowrap">92300 LEVALLOIS-PERRET</span> | FRANCE.
        </p>

      </div>
    </footer>
  );
}