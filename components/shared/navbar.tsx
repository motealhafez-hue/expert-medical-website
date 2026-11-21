"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useLocale, useTranslations } from "next-intl";
import { LOCALE_COOKIE, type Locale } from "@/i18n/config";

const NAV_LINKS = [
  { key: "home", href: "/" },
  { key: "about", href: "/about" },
  { key: "doctors", href: "/doctors" },
  { key: "services", href: "/services" },
] as const;

const ACTIVE_COLOR = "#A78A6A";
const LINK_COLOR = "#374151";
const MUTED_COLOR = "#6B7280";

function switchLocale(locale: Locale) {
  document.cookie = `${LOCALE_COOKIE}=${locale}; path=/; max-age=31536000; SameSite=Lax`;
  window.location.reload();
}

function LanguageToggle({ locale, className }: { locale: string; className: string }) {
  return (
    <div className={className}>
      <button
        onClick={() => switchLocale("ar")}
        className="transition-colors hover:opacity-75"
        style={{ color: locale === "ar" ? ACTIVE_COLOR : MUTED_COLOR }}
      >
        AR
      </button>
      <span className="text-gray-300">|</span>
      <button
        onClick={() => switchLocale("en")}
        className="transition-colors hover:opacity-75"
        style={{ color: locale === "en" ? ACTIVE_COLOR : MUTED_COLOR }}
      >
        EN
      </button>
    </div>
  );
}

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const locale = useLocale();
  const t = useTranslations("nav");
  const pathname = usePathname();

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-white shadow-sm">
      <div className="mx-auto px-6 lg:px-16 max-w-7xl">
        <div className="flex items-center justify-between h-24">
          <Link href="/" className="shrink-0 flex gap-1.5">
            <Image
              src="/full-logo.svg"
              alt="Expert Medical Center"
              width={130}
              height={50}
              priority
            />
          </Link>

          <nav className="hidden md:flex items-center gap-10">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-sm font-medium transition-colors"
                style={{ color: pathname === link.href ? ACTIVE_COLOR : LINK_COLOR }}
              >
                {t(link.key)}
              </Link>
            ))}
          </nav>

          <div className="hidden md:flex items-center gap-6">
            <LanguageToggle locale={locale} className="flex items-center gap-2 text-sm font-medium" />
            <Link
              href="/book"
              className="px-7 py-3.5 text-white bg-gold text-xs tracking-[0.15em] uppercase font-semibold rounded-lg transition-opacity hover:opacity-85"
            >
              {t("bookAppointment")}
            </Link>
          </div>

          <button
            className="md:hidden flex flex-col gap-1.5 p-2"
            onClick={() => setMenuOpen((open) => !open)}
            aria-label="Toggle menu"
          >
            <span
              className={`block w-5 h-0.5 bg-gray-700 transition-transform ${menuOpen ? "translate-y-2 rotate-45" : ""}`}
            />
            <span
              className={`block w-5 h-0.5 bg-gray-700 transition-opacity ${menuOpen ? "opacity-0" : ""}`}
            />
            <span
              className={`block w-5 h-0.5 bg-gray-700 transition-transform ${menuOpen ? "-translate-y-2 -rotate-45" : ""}`}
            />
          </button>
        </div>
      </div>

      {menuOpen && (
        <div className="md:hidden bg-white border-t border-gray-100 px-6 py-4 space-y-3">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="block text-sm font-medium py-1 transition-colors"
              style={{ color: pathname === link.href ? ACTIVE_COLOR : LINK_COLOR }}
              onClick={() => setMenuOpen(false)}
            >
              {t(link.key)}
            </Link>
          ))}
          <LanguageToggle locale={locale} className="flex items-center gap-3 pt-1 text-sm font-medium" />
          <Link
            href="/book"
            className="block mt-2 text-center bg-gold px-5 py-3 text-white text-xs tracking-widest uppercase rounded-lg font-semibold"
            onClick={() => setMenuOpen(false)}
          >
            {t("bookAppointment")}
          </Link>
        </div>
      )}
    </header>
  );
}
