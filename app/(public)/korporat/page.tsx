import CorporateHero from "@/components/corporate/CorporateHero";
import AboutCorporate from "@/components/corporate/AboutCorporate";
import VisionMission from "@/components/corporate/VisionMission";
import AMTSection from "@/components/corporate/AMTSection";
import ExcoSection from "@/components/corporate/ExcoSection";

export default function CorporatePage() {
  return (
    <>
      <CorporateHero />
      <AboutCorporate />
      <VisionMission />
      <AMTSection />
      <ExcoSection />
    </>
  );
}