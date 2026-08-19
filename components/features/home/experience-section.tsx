"use client";

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { experience } from "@/constants/experience";
import { staggerStep } from "@/lib/anime/constants";
import { Section } from "@/components/layout/section";
import { SectionHeading } from "@/components/layout/section-heading";
import { FadeIn } from "@/components/shared/fade-in";
import { Badge } from "@/components/ui/badge";

export function ExperienceSection() {
  const previewExperience = experience.slice(0, 4);

  return (
    <Section id="experience">
      <SectionHeading
        index="04"
        eyebrow="Experience"
        title="Professional experience"
        description="Four years building web applications across SaaS products, business platforms, and CMS storefronts."
      />

      <div className="mt-14 space-y-4">
        {previewExperience.map((item, index) => (
          <FadeIn key={item.id} delay={index * staggerStep}>
            <article className="signal-glow rounded-xl border border-border bg-card p-6 transition-colors hover:border-brand/25 lg:p-7">
              <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
                <div className="flex-1">
                  <div className="flex flex-wrap items-center gap-3">
                    <p className="font-mono text-xs text-brand">{item.period}</p>
                    {item.current && (
                      <span className="rounded-full border border-brand/30 bg-brand/10 px-2.5 py-0.5 font-mono text-[10px] tracking-wide text-brand uppercase">
                        Current
                      </span>
                    )}
                  </div>
                  <h3 className="mt-2 text-lg font-semibold text-foreground">
                    {item.role}
                    <span className="font-normal text-muted-foreground">
                      {" "}
                      @{" "}
                      {item.url ? (
                        <Link
                          href={item.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-0.5 transition-colors hover:text-brand"
                        >
                          {item.company}
                          <ArrowUpRight className="size-3.5" />
                        </Link>
                      ) : (
                        item.company
                      )}
                    </span>
                  </h3>
                  {item.location && (
                    <p className="mt-1 font-mono text-xs text-muted-foreground">
                      {item.location}
                    </p>
                  )}
                  <p className="mt-4 max-w-3xl text-sm leading-relaxed text-muted-foreground">
                    {item.description}
                  </p>
                </div>
              </div>

              {item.technologies && item.technologies.length > 0 && (
                <div className="mt-5 flex flex-wrap gap-1.5 border-t border-border pt-5">
                  {item.technologies.map((tech) => (
                    <Badge
                      key={tech}
                      variant="outline"
                      className="border-border bg-surface/50 font-mono text-[11px] font-normal"
                    >
                      {tech}
                    </Badge>
                  ))}
                </div>
              )}
            </article>
          </FadeIn>
        ))}
      </div>
    </Section>
  );
}
