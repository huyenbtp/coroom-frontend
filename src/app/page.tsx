"use client"
import { SiteHeader } from "@/components/layout/SiteHeader";
import { HeroSection } from "@/features/landing/components/HeroSection";
import { CoreValuesSection } from "@/features/landing/components/CoreValuesSection";
import { RoommateVibesSection } from "@/features/landing/components/RoommateVibesSection";
import { HowItWorksSection } from "@/features/landing/components/HowItWorksSection";
import { FeaturedRoomsSection } from "@/features/landing/components/FeaturedRoomsSection";
import { LandlordCtaSection } from "@/features/landing/components/LandlordCtaSection";
import { FaqSection } from "@/features/landing/components/FaqSection";
import { FinalCtaSection } from "@/features/landing/components/FinalCtaSection";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { useEffect, useState } from "react";
import { cn } from "cn";

export default function HomePage() {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <main className="landing-gradient-bg min-h-screen ">
      <header
        className={cn(
          "sticky top-0 z-50 transition-all",
          isScrolled
            ? 'bg-background shadow-sm py-0'
            : 'bg-transparent py-3'
        )}
      >
        <SiteHeader />
      </header>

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
