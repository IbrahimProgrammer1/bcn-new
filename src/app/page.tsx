import SiteShell from "@/components/SiteShell";
import HomepagePopup from "@/components/home/HomepagePopup";
import HeroSection from "@/components/home/HeroSection";
import AccreditationSection from "@/components/home/AccreditationSection";
import AboutSection from "@/components/home/AboutSection";
import ProgramsSection from "@/components/home/ProgramsSection";
import ClinicalJourneySection from "@/components/home/ClinicalJourneySection";
import AdmissionsOverviewSection from "@/components/home/AdmissionsOverviewSection";
import EventsShowcaseSection from "@/components/home/EventsShowcaseSection";
import NewsShowcaseSection from "@/components/home/NewsShowcaseSection";
import FacultySection from "@/components/home/FacultySection";
import LocationSection from "@/components/home/LocationSection";

export default function Home() {
  return (
    <SiteShell>
      <HomepagePopup />
      <HeroSection />
      <AccreditationSection />
      <AboutSection />
      <ProgramsSection />
      <ClinicalJourneySection />
      <AdmissionsOverviewSection />
      <EventsShowcaseSection />
      <NewsShowcaseSection />
      <FacultySection />
      <LocationSection />
    </SiteShell>
  );
}
