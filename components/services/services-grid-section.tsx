import { getTranslations } from "next-intl/server";
import ServiceCard from "@/components/shared/service-card";
import { SERVICE_PAGE_ICONS } from "@/lib/data";

type ServiceCopy = { title: string; description: string };

export default async function ServicesGridSection() {
  const t = await getTranslations("services");
  const items = t.raw("pageItems") as ServiceCopy[];

  return (
    <section className="py-16 sm:py-24 bg-white" id="services">
      <div className="mx-auto px-5 sm:px-6 lg:px-16 max-w-7xl">
        <div className="text-center mb-10 sm:mb-16">
          <p className="text-xs tracking-[0.4em] text-gold uppercase mb-5 font-semibold">
            {t("eyebrow")}
          </p>
          <h2
            className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold mb-5"
            style={{ color: "#1a2a4a" }}
          >
            {t("heading")}
          </h2>
          <div
            className="mx-auto mb-6 sm:mb-8"
            style={{ width: "56px", height: "2px", background: "#A78A6A" }}
          />
          <p
            className="text-sm sm:text-base leading-relaxed max-w-2xl mx-auto"
            style={{ color: "#6B7A99" }}
          >
            {t("description")}
          </p>
        </div>

        <div className="flex flex-wrap justify-center gap-5 sm:gap-6">
          {items.map((item, index) => (
            <div key={item.title} className="w-full sm:w-[48%] md:w-[31.5%]">
              <ServiceCard
                iconSrc={SERVICE_PAGE_ICONS[index]}
                title={item.title}
                description={item.description}
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
