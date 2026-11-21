import ServicesGridSection from "@/components/services/services-grid-section";
import CtaSection from "@/components/shared/cta-section";
import PageHero from "@/components/shared/page-hero";

export default function ServicesPage() {
  return (
    <>
      <PageHero
        namespace="servicesHero"
        image="/service-hero.jpg"
        imageAlt="Expert Medical reception"
        overlayStops="rgba(12,12,18,0.9) 0%, rgba(12,12,18,0.78) 40%, rgba(12,12,18,0.45) 70%, rgba(12,12,18,0.15) 100%"
        secondaryHref="#services"
      />
      <ServicesGridSection />
      <CtaSection />
    </>
  );
}
