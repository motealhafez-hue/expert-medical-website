import DoctorsGridSection from "@/components/doctors/doctors-grid-section";
import CtaSection from "@/components/shared/cta-section";
import PageHero from "@/components/shared/page-hero";

export default function DoctorsPage() {
  return (
    <>
      <PageHero
        namespace="doctorsHero"
        image="/doctors-hero.jpg"
        imageAlt="Expert Medical Center"
        overlayStops="rgba(12,12,18,0.92) 0%, rgba(12,12,18,0.75) 40%, rgba(12,12,18,0.35) 70%, rgba(12,12,18,0.1) 100%"
        secondaryHref="#specialists"
      />
      <DoctorsGridSection />
      <CtaSection />
    </>
  );
}
