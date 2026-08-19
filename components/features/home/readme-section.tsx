"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { readmeContent } from "@/constants/expertise";
import { siteConfig } from "@/constants/site";
import { Section } from "@/components/layout/section";
import { SectionHeading } from "@/components/layout/section-heading";
import { FadeIn } from "@/components/shared/fade-in";
import { Button } from "@/components/ui/button";

export function ReadmeSection() {
  return (
    <Section id="about" className="border-y border-border bg-surface/40">
      <div className="grid gap-12 lg:grid-cols-[1fr_1.1fr] lg:gap-16">
        <FadeIn>
          <SectionHeading
            index="05"
            eyebrow="About"
            title="The engineer behind the work"
          />
          <blockquote className="signal-glow mt-8 rounded-xl border border-border bg-card p-6 lg:p-7">
            <p className="text-sm italic leading-relaxed text-muted-foreground">
              &ldquo;{readmeContent.quote.text}&rdquo;
            </p>
            <footer className="mt-3 font-mono text-xs text-brand">
              — {readmeContent.quote.author}
            </footer>
          </blockquote>
          <p className="mt-6 text-sm leading-relaxed text-muted-foreground">
            <span className="font-medium text-foreground">Fun fact:</span>{" "}
            {readmeContent.funFact}
          </p>
        </FadeIn>

        <FadeIn delay={0.1}>
          <div className="signal-glow overflow-hidden rounded-xl border border-border bg-card">
            <div className="flex items-center gap-2 border-b border-border bg-surface px-4 py-3">
              <span className="size-2.5 rounded-full bg-destructive/70" />
              <span className="size-2.5 rounded-full bg-warning/70" />
              <span className="size-2.5 rounded-full bg-success/70" />
              <span className="ml-2 font-mono text-xs text-muted-foreground">
                {readmeContent.title}
              </span>
            </div>
            <div className="space-y-4 p-6 font-mono text-sm leading-relaxed md:p-7">
              <p>
                <span className="text-brand">#</span>{" "}
                <span className="text-foreground">{siteConfig.name}</span>
              </p>
              <p className="text-muted-foreground">&gt; {readmeContent.intro}</p>
              {readmeContent.paragraphs.map((paragraph) => (
                <p key={paragraph.slice(0, 32)} className="text-muted-foreground">
                  {paragraph}
                </p>
              ))}
            </div>
          </div>

          <Button
            nativeButton={false}
            render={<Link href="/about" />}
            variant="outline"
            className="mt-6 border-border"
          >
            Full bio
            <ArrowRight className="size-4" />
          </Button>
        </FadeIn>
      </div>
    </Section>
  );
}
