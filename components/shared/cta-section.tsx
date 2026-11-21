import Image from "next/image";
import Link from "next/link";
import { getTranslations } from "next-intl/server";

export default async function CtaSection() {
  const t = await getTranslations("cta");

  return (
    <section className="relative py-20 lg:py-32 text-center overflow-hidden">
      <Image
        src="/clinic.png"
        alt=""
        fill
        sizes="100vw"
        className="object-cover object-center"
        aria-hidden="true"
      />
      <div className="absolute inset-0 bg-slate-dark opacity-90" />
      <div className="relative mx-auto px-6 lg:px-16 max-w-2xl">
        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-light text-white mb-5 leading-tight">
          {t("heading")}
        </h2>
        <p className="text-gray-400 text-sm leading-relaxed mb-10">{t("subtitle")}</p>
        <Link
          href="/book"
          className="inline-block rounded-lg px-8 sm:px-12 py-4 text-white text-xs tracking-[0.2em] uppercase font-semibold transition-opacity hover:opacity-80"
          style={{ background: "#A78A6A" }}
        >
          {t("button")}
        </Link>
      </div>
    </section>
  );
}
