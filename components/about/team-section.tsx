import Image from "next/image";
import Link from "next/link";
import { getLocale, getTranslations } from "next-intl/server";

const FEATURED_DOCTORS = [
  { image: "/dr-mudathir-bakhit.jpg", name: "Dr. Mudathir Bakhit" },
  { image: "/dr-moawiah-fawwaz.jpg", name: "Dr. Moawiah Fawwaz" },
];

export default async function TeamSection() {
  const isArabic = (await getLocale()) === "ar";
  const t = await getTranslations("aboutTeam");

  return (
    <section className="bg-[#f5f6fb] py-20 sm:py-24">
      <div className="mx-auto grid max-w-7xl items-center gap-10 px-6 lg:grid-cols-[1.05fr_1fr] lg:gap-16 lg:px-16">
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          {FEATURED_DOCTORS.map((doctor) => (
            <div
              key={doctor.image}
              className="relative aspect-[4/5] overflow-hidden rounded-[28px] bg-[#ddd8d0] shadow-[0_20px_50px_rgba(23,34,79,0.12)]"
            >
              <Image
                src={doctor.image}
                alt={doctor.name}
                fill
                sizes="(min-width: 640px) 22vw, 100vw"
                className="object-cover object-center"
              />
            </div>
          ))}
        </div>

        <div className={isArabic ? "text-right" : "text-left"} dir={isArabic ? "rtl" : "ltr"}>
          <p className="mb-5 text-xs font-semibold uppercase tracking-[0.45em] text-[#b08f67]">
            {t("eyebrow")}
          </p>
          <h2 className="max-w-xl text-4xl font-light leading-[0.95] text-[#153b86] sm:text-5xl lg:text-6xl">
            {t("heading")}
          </h2>
          <p className="mt-8 max-w-2xl text-lg leading-10 text-[#7d8cb5] sm:text-[1.75rem] sm:leading-[1.9] lg:text-[1.15rem] lg:leading-10">
            {t("body")}
          </p>
          <Link
            href="/doctors"
            className="mt-10 inline-flex min-h-16 items-center justify-center rounded-[22px] bg-[#b4956e] px-10 text-sm font-semibold uppercase tracking-[0.18em] text-white shadow-[0_18px_35px_rgba(176,149,110,0.28)] transition-transform duration-200 hover:-translate-y-0.5"
          >
            {t("cta")}
          </Link>
        </div>
      </div>
    </section>
  );
}
