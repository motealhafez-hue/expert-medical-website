import { getTranslations } from "next-intl/server";
import ServiceCard from "@/components/shared/service-card";
import { SERVICES } from "@/lib/data";

type ServiceCopy = { title: string; description: string };

export default async function ServicesSection() {
  const t = await getTranslations("services");
  const items = t.raw("items") as ServiceCopy[];

  return (
    <section className="py-24 bg-white" id="services">
      <div className="mx-auto px-6 lg:px-16 max-w-7xl">
        <div className="text-center mb-16">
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
            className="mx-auto mb-8"
            style={{ width: "56px", height: "2px", background: "#A78A6A" }}
          />
          <p className="text-base leading-relaxed max-w-2xl mx-auto" style={{ color: "#6B7A99" }}>
            {t("description")}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {SERVICES.map((service, index) => (
            <ServiceCard
              key={service.id}
              iconType={service.iconType}
              title={items[index]?.title ?? ""}
              description={items[index]?.description ?? ""}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
