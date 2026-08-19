import { Hero } from "@/components/features/home/hero";
import { ExpertiseSection } from "@/components/features/home/expertise-section";
import { FeaturedProjectsSection } from "@/components/features/home/featured-projects-section";
import { StatsSection } from "@/components/features/home/stats-section";
import { ExperienceSection } from "@/components/features/home/experience-section";
import { ReadmeSection } from "@/components/features/home/readme-section";
import { ContactCtaSection } from "@/components/features/home/contact-cta-section";
import { SectionNav } from "@/components/shared/section-nav";
import { GradientRule } from "@/components/shared/gradient-rule";

export default function HomePage() {
  return (
    <>
      <SectionNav />
      <Hero />
      <GradientRule className="mx-auto max-w-7xl" />
      <ExpertiseSection />
      <FeaturedProjectsSection />
      <StatsSection />
      <ExperienceSection />
      <ReadmeSection />
      <ContactCtaSection />
    </>
  );
}
