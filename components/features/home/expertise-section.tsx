"use client";

import { Layers, Monitor, Palette } from "lucide-react";
import { expertisePillars } from "@/constants/expertise";
import { techStack } from "@/constants/skills";
import { staggerStep } from "@/lib/anime/constants";
import { Section } from "@/components/layout/section";
import { SectionHeading } from "@/components/layout/section-heading";
import { FadeIn } from "@/components/shared/fade-in";
import { TechIcon } from "@/components/shared/tech-icon";

const icons = [Layers, Monitor, Palette];

export function ExpertiseSection() {
  return (
    <Section id="expertise" className="border-y border-border bg-surface/40">
      <SectionHeading
        index="01"
        eyebrow="Expertise"
        title="What I build and how I build it"
        description="Three disciplines, one owner — so nothing gets lost between design and deployment."
      />

      <div className="mt-14 grid gap-4 lg:grid-cols-3">
        {expertisePillars.map((pillar, index) => {
          const Icon = icons[index] ?? Layers;
          return (
            <FadeIn key={pillar.id} delay={index * staggerStep}>
              <article className="signal-glow group h-full rounded-xl border border-border bg-card p-6 transition-colors hover:border-brand/25 lg:p-7">
                <div className="flex size-11 items-center justify-center rounded-lg border border-border bg-surface transition-colors group-hover:border-brand/30">
                  <Icon className="size-5 text-brand" aria-hidden />
                </div>
                <h3 className="mt-5 text-lg font-semibold tracking-tight text-foreground">
                  {pillar.title}
                </h3>
                <p className="mt-1 font-mono text-xs text-brand">{pillar.subtitle}</p>
                <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
                  {pillar.description}
                </p>
              </article>
            </FadeIn>
          );
        })}
      </div>

      <FadeIn delay={0.2} className="mt-10">
        <div className="rounded-xl border border-border bg-card p-6 lg:p-7">
          <p className="font-mono text-xs tracking-wide text-muted-foreground uppercase">
            Core stack
          </p>
          <div className="mt-4 flex flex-wrap gap-2">
            {techStack.map((tech) => (
              <span
                key={tech}
                title={tech}
                aria-label={tech}
                className="flex size-10 items-center justify-center rounded-lg border border-border bg-surface transition-[transform,border-color,box-shadow] duration-300 hover:-translate-y-0.5 hover:scale-105 hover:border-brand/30"
              >
                <TechIcon name={tech} className="size-5" />
              </span>
            ))}
          </div>
        </div>
      </FadeIn>
    </Section>
  );
}
