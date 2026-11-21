import DoctorsSection from "@/components/home/doctors-section";
import HeroSection from "@/components/home/hero-section";
import MissionSection from "@/components/home/mission-section";
import ServicesSection from "@/components/home/services-section";
import TestimonialSection from "@/components/home/testimonial-section";
import ClinicsSection from "@/components/shared/clinics-section";
import CtaSection from "@/components/shared/cta-section";
import StatsSection from "@/components/shared/stats-section";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <MissionSection />
      <ServicesSection />
      <DoctorsSection />
      <StatsSection />
      <ClinicsSection />
      <TestimonialSection />
      <CtaSection />
    </>
  );
}
