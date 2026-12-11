import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Hero } from "@/components/home/Hero";
import { CapabilityPillars } from "@/components/home/CapabilityPillars";
import { FeaturedProjects } from "@/components/home/FeaturedProjects";
import { EngineeringApproach } from "@/components/home/EngineeringApproach";
import { ResearchHighlights } from "@/components/home/ResearchHighlights";
import { TeamPreview } from "@/components/home/TeamPreview";
import { CTABanner } from "@/components/home/CTABanner";

export default function Home() {
  return (
    <>
      <Header />
      <main id="main-content" className="flex-1">
        <Hero />
        <CapabilityPillars />
        <FeaturedProjects />
        <EngineeringApproach />
        <ResearchHighlights />
        <TeamPreview />
        <CTABanner />
      </main>
      <Footer />
    </>
  );
}