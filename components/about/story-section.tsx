import Image from "next/image";
import { getTranslations } from "next-intl/server";

type Highlight = { title: string; body: string };

export default async function StorySection() {
  const t = await getTranslations("aboutStory");
  const highlights = t.raw("highlights") as Highlight[];
  const values = t.raw("values") as string[];

  return (
    <section className="py-24 bg-white overflow-hidden" id="story">
      <div className="mx-auto px-6 lg:px-16 max-w-7xl">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16 items-center">
          <div className="order-2 lg:order-1">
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

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
              {highlights.map((highlight) => (
                <div
                  key={highlight.title}
                  className="rounded-2xl border border-gold/20 bg-[#faf7f3] p-5"
                >
                  <h3 className="text-sm font-semibold text-[#1a2a4a] mb-2">{highlight.title}</h3>
                  <p className="text-xs text-gray-500 leading-relaxed">{highlight.body}</p>
                </div>
              ))}
            </div>

            <ul className="space-y-2 text-sm text-gray-600">
              {values.map((value) => (
                <li key={value} className="flex items-start gap-2">
                  <span className="mt-2 h-1.5 w-1.5 rounded-full bg-gold" />
                  <span>{value}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="order-1 lg:order-2">
            <div className="relative aspect-[4/3] sm:aspect-[4/4] lg:aspect-[4/5] rounded-3xl overflow-hidden shadow-2xl">
              <Image
                src="/about-care.jpg"
                alt="Expert Medical waiting area"
                fill
                sizes="(min-width: 1024px) 40vw, 100vw"
                className="object-cover object-center"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
