import { Hero } from "@/components/features/home/hero";
import { ExpertiseSection } from "@/components/features/home/expertise-section";
import { FeaturedProjectsSection } from "@/components/features/home/featured-projects-section";
import { ExperienceSection } from "@/components/features/home/experience-section";
import { ReadmeSection } from "@/components/features/home/readme-section";
import {
  ContactCtaSection,
  TestimonialsSection,
} from "@/components/features/home/contact-cta-section";
import { SectionNav } from "@/components/shared/section-nav";
import { TechMarquee } from "@/components/shared/tech-marquee";

export default function HomePage() {
  return (
    <>
      <SectionNav />
      <Hero />
      <TechMarquee />
      <ExpertiseSection />
      <FeaturedProjectsSection />
      <ExperienceSection />
      <ReadmeSection />
      <TestimonialsSection />
      <ContactCtaSection />
    </>
  );
}
