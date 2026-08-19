"use client";

import { Layers, Monitor, Palette } from "lucide-react";
import { expertisePillars } from "@/constants/expertise";
import { staggerStep } from "@/lib/anime/constants";
import { Section } from "@/components/layout/section";
import { SectionHeading } from "@/components/layout/section-heading";
import { FadeIn } from "@/components/shared/fade-in";

const icons = [Layers, Monitor, Palette];

export function ExpertiseSection() {
  return (
    <Section id="expertise" className="border-y border-border bg-surface/40">
      <SectionHeading
        index="01"
        eyebrow="Expertise"
        title="What I build and how I build it"
        description="Three focus areas — frontend, APIs, and CMS or storefront work."
      />

      <div className="mt-14 grid gap-4 lg:grid-cols-3">
        {expertisePillars.map((pillar, index) => {
          const Icon = icons[index] ?? Layers;
          return (
            <FadeIn key={pillar.id} delay={index * staggerStep}>
              <article className="signal-glow group relative h-full overflow-hidden rounded-xl border border-border bg-card p-6 transition-colors hover:border-brand/25 lg:p-7">
                <div
                  aria-hidden
                  className="shine-sweep pointer-events-none absolute inset-0 -translate-x-full transition-transform duration-700 group-hover:translate-x-full"
                />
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
    </Section>
  );
}
