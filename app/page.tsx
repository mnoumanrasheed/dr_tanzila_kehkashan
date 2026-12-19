import { ContactCta } from "@/components/home/ContactCta";
import { HeroSection } from "@/components/home/HeroSection";
import { IntroSection } from "@/components/home/IntroSection";
import { ResearchSection } from "@/components/home/ResearchSection";
import { PublicationsSection } from "@/components/home/PublicationsSection";
import { LabSection } from "@/components/home/LabSection";
import { JourneySection } from "@/components/home/JourneySection";
import { FeaturePanels } from "@/components/home/FeaturePanels";

export default function Home() {
  return (
    <>
      <HeroSection />
      <IntroSection />
      <ResearchSection />
      <PublicationsSection />
      <LabSection />
      <JourneySection />
      <FeaturePanels />
      <ContactCta />
    </>
  );
}
