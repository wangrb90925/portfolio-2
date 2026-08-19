"use client";

import { projects } from "@/constants/projects";
import { techStack } from "@/constants/skills";
import { siteConfig } from "@/constants/site";
import { staggerStep } from "@/lib/anime/constants";
import { Section } from "@/components/layout/section";
import { SectionHeading } from "@/components/layout/section-heading";
import { CountUp } from "@/components/shared/count-up";
import { FadeIn } from "@/components/shared/fade-in";

const stats = [
  {
    label: "Years building",
    value: Number.parseInt(siteConfig.stats[0]?.value ?? "4", 10) || 4,
    suffix: "+",
  },
  {
    label: "Projects shipped",
    value: projects.length,
    suffix: "+",
  },
  {
    label: "Teams",
    value: Number.parseInt(siteConfig.stats[1]?.value ?? "4", 10) || 4,
    suffix: "",
  },
  {
    label: "Technologies",
    value: techStack.length,
    suffix: "+",
  },
];

export function StatsSection() {
  return (
    <Section id="numbers" className="border-y border-border bg-surface/40">
      <SectionHeading
        index="03"
        eyebrow="By the numbers"
        title="A compact snapshot of the work"
        description="Shipped products, teams, and tools — the shape of the last four years."
      />

      <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat, index) => (
          <FadeIn key={stat.label} delay={index * staggerStep}>
            <article className="signal-glow rounded-xl border border-border bg-card p-6 lg:p-7">
              <p className="font-mono text-4xl font-medium tracking-tight text-foreground md:text-5xl">
                <CountUp value={stat.value} suffix={stat.suffix} />
              </p>
              <p className="mt-3 text-sm text-muted-foreground">{stat.label}</p>
            </article>
          </FadeIn>
        ))}
      </div>
    </Section>
  );
}
