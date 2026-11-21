import Image from "next/image";
import Link from "next/link";
import { getTranslations } from "next-intl/server";
import { FaFacebook, FaInstagram } from "react-icons/fa";
import { FiMail, FiMapPin, FiPhone } from "react-icons/fi";
import { CONTACT, SOCIAL_LINKS } from "@/lib/site";

const QUICK_LINKS = [
  { key: "about", href: "/about" },
  { key: "doctors", href: "/doctors" },
  { key: "services", href: "/services" },
  { key: "contact", href: "#contact" },
] as const;

const GOLD = "#A78A6A";
const MUTED = "#8A9BAB";

const socialLinkClass =
  "w-10 h-10 rounded-full flex items-center justify-center transition-opacity hover:opacity-70";
const socialLinkStyle = { border: `1px solid ${GOLD}`, color: GOLD };
const headingClass = "text-xs font-semibold tracking-[0.25em] uppercase mb-7";
const legalLinkClass = "text-xs tracking-[0.12em] uppercase transition-colors hover:text-white";

export default async function Footer() {
  const tNav = await getTranslations("nav");
  const t = await getTranslations("footer");

  return (
    <footer className="bg-slate-dark text-gray-400 mt-36">
      <div className="mx-auto px-6 lg:px-16 max-w-7xl py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-14">
          <div>
            <Link href="/" className="inline-block mb-6">
              <Image src="/full-logo-wh.svg" alt="Expert Medical Center" width={160} height={58} />
            </Link>
            <p className="text-sm leading-relaxed mb-8 max-w-xs" style={{ color: MUTED }}>
              {t("tagline")}
            </p>
            <div className="flex gap-3">
              <a
                href={SOCIAL_LINKS.facebook}
                target="_blank"
                rel="noreferrer"
                className={socialLinkClass}
                style={socialLinkStyle}
                aria-label="Facebook"
              >
                <FaFacebook size={16} />
              </a>
              <a
                href={SOCIAL_LINKS.instagram}
                target="_blank"
                rel="noreferrer"
                className={socialLinkClass}
                style={socialLinkStyle}
                aria-label="Instagram"
              >
                <FaInstagram size={16} />
              </a>
            </div>
          </div>

          <div>
            <h4 className={headingClass} style={{ color: GOLD }}>
              {t("quickLinks")}
            </h4>
            <ul className="space-y-4">
              {QUICK_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm transition-colors hover:text-white"
                    style={{ color: MUTED }}
                  >
                    {tNav(link.key)}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div id="contact">
            <h4 className={headingClass} style={{ color: GOLD }}>
              {t("contact")}
            </h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3" style={{ color: MUTED }}>
                <FiMapPin size={16} className="shrink-0 mt-0.5" style={{ color: GOLD }} />
                <span className="text-sm leading-relaxed">{t("address")}</span>
              </li>
              <li className="flex items-start gap-3" style={{ color: MUTED }}>
                <FiPhone size={16} className="mt-0.5 shrink-0" style={{ color: GOLD }} />
                <div className="space-y-1">
                  {CONTACT.phones.map((phone) => (
                    <span key={phone} dir="ltr" className="block text-sm text-left">
                      {phone}
                    </span>
                  ))}
                </div>
              </li>
              <li className="flex items-center gap-3" style={{ color: MUTED }}>
                <FiMail size={16} className="shrink-0" style={{ color: GOLD }} />
                <span dir="ltr" className="text-left text-sm">
                  {CONTACT.email}
                </span>
              </li>
            </ul>
          </div>
        </div>

        <div
          className="border-t pt-8 flex flex-col md:flex-row items-center justify-between gap-4"
          style={{ borderColor: "#4A5A6A" }}
        >
          <p className="text-xs tracking-[0.12em] uppercase" style={{ color: MUTED }}>
            {t("copyright")}
          </p>
          <div className="flex gap-8">
            <Link href="/privacy" className={legalLinkClass} style={{ color: MUTED }}>
              {t("privacyPolicy")}
            </Link>
            <Link href="/terms" className={legalLinkClass} style={{ color: MUTED }}>
              {t("termsOfUse")}
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
