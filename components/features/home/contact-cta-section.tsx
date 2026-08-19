"use client";

import Link from "next/link";
import { ArrowRight, Code2, Mail } from "lucide-react";
import { siteConfig } from "@/constants/site";
import { testimonials } from "@/constants/testimonials";
import { staggerStep } from "@/lib/anime/constants";
import { Section } from "@/components/layout/section";
import { SectionHeading } from "@/components/layout/section-heading";
import { FadeIn } from "@/components/shared/fade-in";
import { Button } from "@/components/ui/button";

export function TestimonialsSection() {
  return (
    <Section id="testimonials">
      <SectionHeading
        index="05"
        eyebrow="Testimonials"
        title="Trusted by founders and product teams"
        align="center"
      />

      <div className="mt-14 grid gap-4 md:grid-cols-3">
        {testimonials.map((testimonial, index) => (
          <FadeIn key={testimonial.id} delay={index * staggerStep} as="blockquote" className="flex h-full flex-col rounded-xl border border-border bg-card p-6 lg:p-7">
            <p className="flex-1 text-sm leading-relaxed text-muted-foreground">
              &ldquo;{testimonial.quote}&rdquo;
            </p>
            <footer className="mt-6 border-t border-border pt-5">
              <cite className="not-italic">
                <p className="text-sm font-semibold text-foreground">
                  — {testimonial.name}
                </p>
                <p className="mt-0.5 font-mono text-xs text-muted-foreground">
                  {testimonial.role}, {testimonial.company}
                </p>
              </cite>
            </footer>
          </FadeIn>
        ))}
      </div>
    </Section>
  );
}

export function ContactCtaSection() {
  return (
    <Section id="contact">
      <FadeIn>
        <div className="signal-glow relative overflow-hidden rounded-2xl border border-border bg-card px-8 py-16 md:px-14 md:py-20">
          <div
            aria-hidden
            className="pointer-events-none absolute -top-32 -right-32 size-80 rounded-full bg-brand/10 blur-[80px]"
          />

          <div className="relative mx-auto max-w-2xl text-center">
            <h2 className="text-balance text-3xl font-semibold tracking-tight text-foreground md:text-4xl">
              Have an exciting project you need help with?
            </h2>
            <p className="mt-4 text-lg text-muted-foreground">
              Send a message or reach out directly — I respond within 24 hours.
            </p>

            <div className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <Button
                nativeButton={false}
                render={<Link href="/contact" />}
                size="lg"
                className="h-12 bg-brand px-7 text-brand-foreground hover:bg-brand/90"
              >
                Start a conversation
                <ArrowRight className="size-4" />
              </Button>
              <Button
                nativeButton={false}
                render={<Link href={`mailto:${siteConfig.email}`} />}
                variant="outline"
                size="lg"
                className="h-12 border-border px-7"
              >
                <Mail className="size-4" />
                {siteConfig.email}
              </Button>
            </div>

            <div className="mt-8 flex items-center justify-center">
              <a
                href={siteConfig.social.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 font-mono text-xs text-muted-foreground transition-colors hover:text-foreground"
              >
                <Code2 className="size-4" />
                GitHub
              </a>
            </div>
          </div>
        </div>
      </FadeIn>
    </Section>
  );
}
