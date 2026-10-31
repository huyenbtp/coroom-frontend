import { LandingHeader } from "@/features/landing/components/LandingHeader";
import { HeroSection } from "@/features/landing/components/HeroSection";
import { CoreValuesSection } from "@/features/landing/components/CoreValuesSection";
import { RoommateVibesSection } from "@/features/landing/components/RoommateVibesSection";
import { HowItWorksSection } from "@/features/landing/components/HowItWorksSection";
import { FeaturedRoomsSection } from "@/features/landing/components/FeaturedRoomsSection";
import { LandlordCtaSection } from "@/features/landing/components/LandlordCtaSection";
import { FaqSection } from "@/features/landing/components/FaqSection";
import { FinalCtaSection } from "@/features/landing/components/FinalCtaSection";
import { SiteFooter } from "@/components/layout/SiteFooter";

export default function HomePage() {
  return (
    <main className="landing-gradient-bg min-h-screen overflow-hidden ">
      <LandingHeader />

      <HeroSection />
      <CoreValuesSection />
      <RoommateVibesSection />
      <HowItWorksSection />
      <FeaturedRoomsSection />
      <LandlordCtaSection />
      <FaqSection />
      <FinalCtaSection />

      <SiteFooter />
    </main>
  );
}
