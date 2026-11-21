import Image from "next/image";
import { getTranslations } from "next-intl/server";
import { STATS, type StatIconType } from "@/lib/data";

const STAT_ICONS: Record<StatIconType, string> = {
  "check-circle": "/exp.svg",
  star: "/star.svg",
  globe: "/world.svg",
  medal: "/prize.svg",
};

type StatCopy = { label: string; description: string };

export default async function StatsSection() {
  const t = await getTranslations("stats");
  const items = t.raw("items") as StatCopy[];

  return (
    <section className="py-20" style={{ background: "#374352" }}>
      <div className="mx-auto px-6 lg:px-16 max-w-7xl">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-10">
          {STATS.map((stat, index) => (
            <div key={stat.id} className="flex flex-col items-center text-center gap-4">
              <Image
                src={STAT_ICONS[stat.iconType]}
                alt={items[index]?.label ?? ""}
                width={52}
                height={52}
              />
              <h3 className="text-white font-bold text-lg leading-snug">{items[index]?.label}</h3>
              <p className="text-gray-400 text-sm leading-relaxed">{items[index]?.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
