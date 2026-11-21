"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useLocale, useTranslations } from "next-intl";
import { FiArrowLeft, FiArrowRight, FiChevronRight } from "react-icons/fi";
import { DOCTORS } from "@/lib/data";

const CARD_GAP_PX = 20;
const NAVY = "#2F4155";

function visibleCardsFor(width: number) {
  if (width >= 1280) return 4;
  if (width >= 640) return 2;
  return 1;
}

function DoctorCard({ name, role, image }: { name: string; role: string; image: string }) {
  return (
    <div className="relative rounded-2xl overflow-hidden aspect-[3/4] group cursor-pointer">
      <Image
        src={image}
        alt={name}
        fill
        sizes="(min-width: 1024px) 22vw, (min-width: 640px) 50vw, 100vw"
        className="object-cover object-top grayscale transition-all duration-500 group-hover:grayscale-0"
      />
      <div
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(to top, rgba(0,0,0,0.75) 0%, rgba(0,0,0,0.15) 50%, transparent 100%)",
        }}
      />
      <div className="absolute bottom-0 left-0 right-0 p-3 sm:p-5">
        <p
          className="text-[10px] sm:text-xs font-semibold tracking-[0.1em] sm:tracking-[0.15em] uppercase mb-1 line-clamp-1"
          style={{ color: "#A78A6A" }}
        >
          {role}
        </p>
        <h3 className="text-white font-bold text-sm sm:text-base line-clamp-1">{name}</h3>
      </div>
    </div>
  );
}

export default function DoctorsSection() {
  const isArabic = useLocale() === "ar";
  const t = useTranslations("doctors");
  const [visibleCards, setVisibleCards] = useState(4);
  const [offset, setOffset] = useState(0);

  useEffect(() => {
    const handleResize = () => {
      const cards = visibleCardsFor(window.innerWidth);
      setVisibleCards(cards);
      setOffset((current) => Math.min(current, Math.max(DOCTORS.length - cards, 0)));
    };
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const maxOffset = Math.max(DOCTORS.length - visibleCards, 0);
  const canGoBack = offset > 0;
  const canGoForward = offset < maxOffset;

  const cardWidth = `calc((100% - ${(visibleCards - 1) * CARD_GAP_PX}px) / ${visibleCards})`;
  const step = `(${cardWidth} + ${CARD_GAP_PX}px)`;
  const transform = isArabic
    ? `translateX(calc(${offset} * ${step}))`
    : `translateX(calc(-${offset} * ${step}))`;

  const goForward = () => setOffset((current) => Math.min(current + 1, maxOffset));
  const goBack = () => setOffset((current) => Math.max(current - 1, 0));

  const arrowButtonClass =
    "flex h-16 w-16 items-center justify-center rounded-full text-white transition-opacity hover:opacity-85 disabled:cursor-not-allowed disabled:opacity-45";

  return (
    <section className="relative overflow-hidden py-18 sm:py-24" style={{ backgroundColor: "#B6956E" }}>
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute left-1/2 top-1/2 h-[420px] w-[420px] -translate-x-1/2 -translate-y-[8%] opacity-[0.16] sm:h-[520px] sm:w-[520px] lg:left-[58%] lg:h-[620px] lg:w-[620px]">
          <Image src="/logo.svg" alt="" fill sizes="620px" className="object-contain" />
        </div>
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-6 lg:px-8">
        <div className="mb-10 flex flex-col gap-8 lg:mb-14 lg:flex-row lg:items-start lg:justify-between">
          <div className="max-w-2xl">
            <p
              className="mb-4 text-xs font-semibold uppercase tracking-[0.34em]"
              style={{ color: NAVY }}
            >
              {t("eyebrow")}
            </p>
            <h2 className="mb-5 text-4xl font-light tracking-[-0.03em] text-white sm:text-5xl lg:text-6xl">
              {t("heading")}
            </h2>
            <p className="max-w-xl text-base leading-relaxed text-white/72 sm:text-lg">
              {t("subtitle")}
            </p>
          </div>

          {/* The left-hand button always points left; in RTL it moves forward. */}
          <div className="flex items-center gap-4 self-end lg:self-start">
            <button
              type="button"
              onClick={isArabic ? goForward : goBack}
              disabled={isArabic ? !canGoForward : !canGoBack}
              className={arrowButtonClass}
              style={{ backgroundColor: NAVY }}
              aria-label={isArabic ? "Next doctors" : "Previous doctors"}
            >
              {isArabic ? <FiArrowRight size={30} /> : <FiArrowLeft size={30} />}
            </button>
            <button
              type="button"
              onClick={isArabic ? goBack : goForward}
              disabled={isArabic ? !canGoBack : !canGoForward}
              className={arrowButtonClass}
              style={{ backgroundColor: NAVY }}
              aria-label={isArabic ? "Previous doctors" : "Next doctors"}
            >
              {isArabic ? <FiArrowLeft size={30} /> : <FiArrowRight size={30} />}
            </button>
          </div>
        </div>

        <div className="relative">
          <div className="pointer-events-none absolute left-[500px] top-1/2 z-0 h-[420px] w-[420px] -translate-y-1/2 opacity-18 sm:h-[520px] sm:w-[520px] lg:h-[680px] lg:w-[680px]">
            <Image src="/bg-doctors.svg" alt="" fill sizes="680px" className="object-contain" />
          </div>

          <div className="relative z-10 overflow-hidden">
            <div
              className="flex gap-5 transition-transform duration-500 ease-out"
              dir={isArabic ? "rtl" : "ltr"}
              style={{ transform }}
            >
              {DOCTORS.map((doctor) => (
                <div key={doctor.id} className="shrink-0" style={{ flexBasis: cardWidth }}>
                  <DoctorCard name={doctor.name} role={doctor.role} image={doctor.image} />
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-8 sm:mt-10">
          <Link
            href="/doctors"
            className="inline-flex items-center gap-2 border-b border-white/55 pb-2 text-2xl font-light text-white transition-opacity hover:opacity-80"
          >
            {t("viewAll")}
            <FiChevronRight className={isArabic ? "rotate-180" : ""} />
          </Link>
        </div>
      </div>
    </section>
  );
}
