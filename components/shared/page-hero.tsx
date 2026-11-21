import Image from "next/image";
import Link from "next/link";
import { getLocale, getTranslations } from "next-intl/server";

type PageHeroProps = {
  /** Messages namespace with eyebrow, heading1, heading2, subtitle, primaryCta, secondaryCta. */
  namespace: "aboutHero" | "servicesHero" | "doctorsHero";
  image: string;
  imageAlt: string;
  /** Gradient colour stops, drawn from the text side towards the image. */
  overlayStops: string;
  /** In-page anchor for the secondary button. */
  secondaryHref: string;
  subtitleClassName?: string;
};

/** Full-screen photo hero used at the top of the inner pages. */
export default async function PageHero({
  namespace,
  image,
  imageAlt,
  overlayStops,
  secondaryHref,
  subtitleClassName = "mb-8 sm:mb-10",
}: PageHeroProps) {
  const locale = await getLocale();
  const t = await getTranslations(namespace);
  const isArabic = locale === "ar";
  const direction = isArabic ? "to left" : "to right";

  return (
    <section className="relative min-h-screen flex items-center overflow-hidden">
      <Image
        src={image}
        alt={imageAlt}
        fill
        priority
        sizes="100vw"
        className="object-cover object-center"
      />
      <div
        className="absolute inset-0"
        style={{ background: `linear-gradient(${direction}, ${overlayStops})` }}
      />

      <div className="relative z-10 w-full mx-auto px-5 sm:px-8 lg:px-20 max-w-7xl pt-24 sm:pt-28 pb-12 sm:pb-16">
        <div className="max-w-3xl">
          <p className="text-xs tracking-[0.5em] uppercase mb-4 sm:mb-6 text-gold font-medium">
            {t("eyebrow")}
          </p>
          <h1 className="font-extrabold text-4xl sm:text-5xl md:text-6xl lg:text-7xl text-white leading-none mb-5 sm:mb-8">
            {t("heading1")}
            {isArabic ? " " : <br />}
            <span className="text-gold">{t("heading2")}</span>
          </h1>
          <p
            className={`text-white/75 text-sm sm:text-base leading-relaxed ${subtitleClassName} max-w-lg font-light`}
          >
            {t("subtitle")}
          </p>
          <div className="flex flex-wrap gap-3 sm:gap-4">
            <Link
              href="/book"
              className="px-6 sm:px-9 py-3 sm:py-4 bg-gold text-white text-xs tracking-[0.2em] uppercase font-semibold rounded-xl transition-opacity hover:opacity-85"
            >
              {t("primaryCta")}
            </Link>
            <Link
              href={secondaryHref}
              className="px-6 sm:px-9 py-3 sm:py-4 backdrop-blur-md bg-white/10 border-white border text-white text-xs tracking-[0.2em] uppercase font-semibold rounded-xl transition-all hover:bg-white/20"
            >
              {t("secondaryCta")}
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
