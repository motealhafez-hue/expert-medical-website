import Link from "next/link";
import { getLocale, getTranslations } from "next-intl/server";
import { FiChevronRight, FiMapPin } from "react-icons/fi";
import { CLINICS } from "@/lib/data";

type ClinicCopy = {
  city: string;
  address: string;
  building: string;
  hoursWeekdays: string;
  hoursSunday: string;
};

type ClinicCardProps = ClinicCopy & {
  viewOnMapText: string;
  mapHref: string;
};

async function ClinicCard({
  city,
  address,
  building,
  hoursWeekdays,
  hoursSunday,
  viewOnMapText,
  mapHref,
}: ClinicCardProps) {
  const locale = await getLocale();
  const query = encodeURIComponent([city, address, building].filter(Boolean).join(", "));

  return (
    <div>
      <div className="relative mb-6 h-[362px] overflow-hidden rounded-2xl">
        <iframe
          src={`https://www.google.com/maps?q=${query}&z=15&output=embed`}
          title={`${city} map`}
          className="absolute inset-0 h-full w-full border-0"
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        />
        <div
          className="absolute inset-0"
          style={{ background: "linear-gradient(to top, rgba(0,0,0,0.45) 0%, transparent 55%)" }}
        />
      </div>

      <div className="space-y-4 px-1">
        <div className="flex items-start gap-2.5" style={{ color: "#A78A6A" }}>
          <FiMapPin size={16} className="mt-0.5 shrink-0" />
          <div className="text-sm leading-relaxed font-medium" style={{ color: "#1a2a4a" }}>
            <p>{address}</p>
            <p>{building}</p>
          </div>
        </div>

        <div className="flex gap-3">
          <div className="w-0.5 rounded-full shrink-0" style={{ background: "#A78A6A" }} />
          <div className="text-sm text-gray-500 leading-relaxed">
            <p>{hoursWeekdays}</p>
            <p>{hoursSunday}</p>
          </div>
        </div>

        <Link
          href={mapHref}
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.15em] uppercase group transition-opacity hover:opacity-70"
          style={{ color: "#A78A6A" }}
        >
          {viewOnMapText}
          <FiChevronRight
            className={`w-3.5 h-3.5 transition-transform ${
              locale === "ar"
                ? "rotate-180 group-hover:-translate-x-0.5"
                : "group-hover:translate-x-0.5"
            }`}
          />
        </Link>
      </div>
    </div>
  );
}

export default async function ClinicsSection() {
  const t = await getTranslations("clinics");
  const items = t.raw("items") as ClinicCopy[];

  return (
    <section className="py-24 bg-white" id="clinics">
      <div className="w-full px-6 lg:px-16">
        <div className="text-center mb-14">
          <p className="text-xs tracking-[0.4em] uppercase mb-4 font-semibold text-gold">
            {t("eyebrow")}
          </p>
          <h2
            className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold"
            style={{ color: "#1a2a4a" }}
          >
            {t("heading")}
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-8 w-full">
          {CLINICS.map((clinic, index) => (
            <ClinicCard
              key={clinic.id}
              city={items[index]?.city ?? ""}
              address={items[index]?.address ?? ""}
              building={items[index]?.building ?? ""}
              hoursWeekdays={items[index]?.hoursWeekdays ?? ""}
              hoursSunday={items[index]?.hoursSunday ?? ""}
              viewOnMapText={t("viewOnMap")}
              mapHref={clinic.mapHref}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
