import { getLocale, getTranslations } from "next-intl/server";
import HeroCarousel from "./hero-carousel";

export default async function HeroSection() {
  const locale = await getLocale();
  const t = await getTranslations("hero");

  return (
    <HeroCarousel
      isArabic={locale === "ar"}
      copy={{
        eyebrow: t("eyebrow"),
        heading1: t("heading1"),
        heading2: t("heading2"),
        heading3: t("heading3"),
        subtitle: t("subtitle"),
        btn1: t("btn1"),
        btn2: t("btn2"),
      }}
    />
  );
}
