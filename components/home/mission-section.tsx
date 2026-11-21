import Image from "next/image";
import Link from "next/link";
import { getTranslations } from "next-intl/server";

export default async function MissionSection() {
  const t = await getTranslations("mission");

  return (
    <section className="py-24 bg-white overflow-hidden">
      <div className="mx-auto px-6 lg:px-16 max-w-7xl">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16 items-center">
          <div className="relative aspect-4/3 sm:aspect-4/4 lg:aspect-4/5 rounded-3xl overflow-hidden">
            <Image
              src="/mission.jpg"
              alt="Dr. Elena Vance"
              fill
              className="object-cover object-top"
            />
          </div>

          <div>
            <p className="text-xs text-gold tracking-[0.4em] uppercase mb-4 font-semibold">
              {t("eyebrow")}
            </p>
            <h2
              className="text-3xl sm:text-4xl lg:text-5xl font-bold leading-tight mb-6"
              style={{ color: "#1a2a4a" }}
            >
              {t("heading")}
            </h2>
            <div className="space-y-4 text-gray-500 text-sm leading-relaxed mb-8">
              <p>{t("body1")}</p>
              <p>{t("body2")}</p>
            </div>
            <Link
              href="/about"
              className="text-sm font-semibold underline underline-offset-4 transition-opacity hover:opacity-70"
              style={{ color: "#1a2a4a" }}
            >
              {t("link")}
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
