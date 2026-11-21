import StorySection from "@/components/about/story-section";
import TeamSection from "@/components/about/team-section";
import ClinicsSection from "@/components/shared/clinics-section";
import CtaSection from "@/components/shared/cta-section";
import PageHero from "@/components/shared/page-hero";
import StatsSection from "@/components/shared/stats-section";

export default function AboutPage() {
  return (
    <>
      <PageHero
        namespace="aboutHero"
        image="/about-hero.jpg"
        imageAlt="Expert Medical reception"
        overlayStops="rgba(14,14,20,0.92) 0%, rgba(14,14,20,0.72) 45%, rgba(14,14,20,0.35) 72%, rgba(14,14,20,0.1) 100%"
        secondaryHref="#story"
        subtitleClassName="mb-8 sm:mb-12"
      />
      <StorySection />
      <StatsSection />
      <TeamSection />
      <ClinicsSection />
      <CtaSection />
    </>
  );
}
