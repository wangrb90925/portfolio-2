import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { createMetadata } from "@/lib/metadata";
import { aboutContent } from "@/constants/about";
import { experience } from "@/constants/experience";
import { skillCategories, techStack } from "@/constants/skills";
import { siteConfig } from "@/constants/site";
import { staggerStep } from "@/lib/anime/constants";
import { Section } from "@/components/layout/section";
import { SectionHeading } from "@/components/layout/section-heading";
import { FadeIn } from "@/components/shared/fade-in";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

export const metadata = createMetadata({
  title: "About",
  description: `Learn about ${siteConfig.name} — experience, values, and working process.`,
  path: "/about",
});

export default function AboutPage() {
  return (
    <>
      <Section className="pb-12 md:pb-16">
        <div className="grid gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16">
          <div>
            <SectionHeading
              index="01"
              eyebrow="About"
              title={`I'm ${siteConfig.name} — full stack web development`}
              description={siteConfig.tagline}
              immediate
            />
            <div className="mt-8 max-w-2xl space-y-4 leading-relaxed text-muted-foreground">
              {aboutContent.bio.split("\n\n").map((paragraph, index) => (
                <FadeIn key={paragraph.slice(0, 40)} delay={0.15 + index * staggerStep}>
                  <p>{paragraph}</p>
                </FadeIn>
              ))}
            </div>
          </div>

          <FadeIn delay={0.2}>
            <div className="signal-glow rounded-2xl border border-border bg-card p-7 md:p-8">
              <p className="font-mono text-xs tracking-wide text-muted-foreground uppercase">
                At a glance
              </p>
              <dl className="mt-6 space-y-5">
                {siteConfig.stats.map((stat) => (
                  <div key={stat.label}>
                    <dt className="font-mono text-2xl font-medium text-foreground">
                      {stat.value}
                    </dt>
                    <dd className="mt-0.5 text-sm text-muted-foreground">
                      {stat.label}
                    </dd>
                  </div>
                ))}
                <div className="border-t border-border pt-5">
                  <dt className="font-mono text-xs text-muted-foreground uppercase">
                    Location
                  </dt>
                  <dd className="mt-1 text-sm text-foreground">
                    {siteConfig.location}
                  </dd>
                </div>
                <div>
                  <dt className="font-mono text-xs text-muted-foreground uppercase">
                    Languages
                  </dt>
                  <dd className="mt-1 text-sm text-foreground">
                    {aboutContent.languages.join(" · ")}
                  </dd>
                </div>
                <div>
                  <dt className="font-mono text-xs text-muted-foreground uppercase">
                    Education
                  </dt>
                  <dd className="mt-1 text-sm text-foreground">
                    {aboutContent.education.degree}
                  </dd>
                  <dd className="mt-0.5 text-sm text-muted-foreground">
                    {aboutContent.education.school}
                  </dd>
                </div>
              </dl>
            </div>
          </FadeIn>
        </div>
      </Section>

      <Section className="border-y border-border bg-surface/40">
        <SectionHeading
          index="02"
          eyebrow="Experience"
          title="Where I've shipped"
          description="Roles across SaaS products, business applications, and CMS or storefront work."
        />
        <div className="mt-14 grid gap-4 md:grid-cols-2">
          {experience.map((item, index) => (
            <FadeIn
              key={item.id}
              delay={index * staggerStep}
              as="article"
              className="signal-glow h-full rounded-xl border border-border bg-card p-6 transition-colors hover:border-brand/25 lg:p-7"
            >
              <div className="flex items-start justify-between gap-4">
                <p className="font-mono text-xs text-brand">{item.period}</p>
                {item.current && (
                  <span className="rounded-full border border-brand/30 bg-brand/10 px-2.5 py-0.5 font-mono text-[10px] tracking-wide text-brand uppercase">
                    Current
                  </span>
                )}
              </div>
              <h3 className="mt-3 text-lg font-semibold text-foreground">
                {item.role}
              </h3>
              <p className="text-sm text-muted-foreground">{item.company}</p>
              <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
                {item.description}
              </p>
              {item.technologies && item.technologies.length > 0 && (
                <div className="mt-4 flex flex-wrap gap-1.5">
                  {item.technologies.map((tech) => (
                    <Badge
                      key={tech}
                      variant="outline"
                      className="font-mono text-[11px] font-normal"
                    >
                      {tech}
                    </Badge>
                  ))}
                </div>
              )}
            </FadeIn>
          ))}
        </div>
      </Section>

      <Section>
        <SectionHeading
          index="03"
          eyebrow="Values"
          title="Principles behind the work"
          description="How I work with product, design, QA, and other developers."
        />
        <div className="mt-14 grid gap-4 md:grid-cols-3">
          {aboutContent.values.map((value, index) => (
            <FadeIn
              key={value.title}
              delay={index * staggerStep}
              as="article"
              className="signal-glow rounded-xl border border-border bg-card p-6 lg:p-7"
            >
              <p className="font-mono text-xs text-brand">
                {String(index + 1).padStart(2, "0")}
              </p>
              <h3 className="mt-3 text-lg font-semibold">{value.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                {value.description}
              </p>
            </FadeIn>
          ))}
        </div>
      </Section>

      <Section className="border-y border-border bg-surface/40">
        <SectionHeading
          index="04"
          eyebrow="Process"
          title="From discovery to launch"
          description="A straightforward loop from requirements to review and deploy."
        />
        <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {aboutContent.process.map((step, index) => (
            <FadeIn
              key={step.step}
              delay={index * staggerStep}
              as="article"
              className="signal-glow rounded-xl border border-border bg-card p-6"
            >
              <span className="font-mono text-3xl font-medium text-brand/30">
                {step.step}
              </span>
              <h3 className="mt-3 font-semibold text-foreground">{step.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                {step.description}
              </p>
            </FadeIn>
          ))}
        </div>
      </Section>

      <Section>
        <SectionHeading
          index="05"
          eyebrow="Capabilities"
          title="Technical expertise"
          description="Tools and disciplines I bring to every project."
        />
        <div className="mt-14 grid gap-8 lg:grid-cols-2">
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {skillCategories.map((category, index) => (
              <FadeIn key={category.id} delay={index * staggerStep}>
                <div className="rounded-xl border border-border bg-card p-5">
                  <h3 className="font-mono text-xs tracking-wide text-brand uppercase">
                    {category.name}
                  </h3>
                  <ul className="mt-4 space-y-2">
                    {category.skills.map((skill) => (
                      <li key={skill} className="text-sm text-muted-foreground">
                        {skill}
                      </li>
                    ))}
                  </ul>
                </div>
              </FadeIn>
            ))}
          </div>

          <FadeIn delay={0.2}>
            <div className="signal-glow rounded-xl border border-border bg-card p-6 lg:p-8">
              <h3 className="font-mono text-xs tracking-wide text-muted-foreground uppercase">
                Stack
              </h3>
              <div className="mt-6 flex flex-wrap gap-2">
                {techStack.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-md border border-border bg-surface px-3 py-1.5 font-mono text-xs text-muted-foreground"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              <div className="mt-10 border-t border-border pt-8">
                <p className="text-sm text-muted-foreground">
                  Interested in working together?
                </p>
                <Button
                  nativeButton={false}
                  render={<Link href="/contact" />}
                  className="mt-4 bg-brand text-brand-foreground hover:bg-brand/90"
                >
                  Get in touch
                  <ArrowRight className="size-4" />
                </Button>
              </div>
            </div>
          </FadeIn>
        </div>
      </Section>
    </>
  );
}
