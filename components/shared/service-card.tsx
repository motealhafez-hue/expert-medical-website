import Image from "next/image";
import type { ServiceIconType } from "@/lib/data";

const SERVICE_ICONS: Record<ServiceIconType, string> = {
  heart: "/oral-maxillofacial-icon.svg",
  sparkle: "/neurology-icon.svg",
  shield: "/longevity-icon.svg",
};

type ServiceCardProps = {
  title: string;
  description: string;
  /** One of the predefined icons, or an explicit image path via `iconSrc`. */
  iconType?: ServiceIconType;
  iconSrc?: string;
};

export default function ServiceCard({ iconType, iconSrc, title, description }: ServiceCardProps) {
  const icon = iconSrc ?? (iconType ? SERVICE_ICONS[iconType] : undefined);
  if (!icon) {
    throw new Error("ServiceCard requires either iconType or iconSrc.");
  }

  return (
    <div className="relative rounded-2xl overflow-hidden p-5 sm:p-8 bg-gray-50 flex flex-col">
      <div className="relative">
        {/* Large faded copy of the icon in the corner */}
        <div
          className="absolute opacity-[0.08] pointer-events-none"
          style={{ insetInlineEnd: "-1rem" }}
        >
          <Image src={icon} alt="" width={140} height={140} />
        </div>

        <div className="w-10 h-10 sm:w-11 sm:h-11 rounded-xl bg-white shadow-sm flex items-center justify-center mb-5 sm:mb-8 shrink-0">
          <Image src={icon} alt={title} width={24} height={24} />
        </div>

        <h3 className="text-lg sm:text-xl font-bold mb-2 sm:mb-3" style={{ color: "#1a2a4a" }}>
          {title}
        </h3>
        <p className="text-sm leading-relaxed mb-6 sm:mb-8 flex-1" style={{ color: "#6B7A99" }}>
          {description}
        </p>
      </div>
    </div>
  );
}
