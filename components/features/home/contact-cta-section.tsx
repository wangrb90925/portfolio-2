"use client";

import Link from "next/link";
import { ArrowRight, Mail } from "lucide-react";
import { siteConfig } from "@/constants/site";
import { Section } from "@/components/layout/section";
import { FadeIn } from "@/components/shared/fade-in";
import { Button } from "@/components/ui/button";

export function ContactCtaSection() {
  return (
    <Section id="contact">
      <FadeIn>
        <div className="signal-glow relative overflow-hidden rounded-2xl border border-border bg-card px-8 py-16 md:px-14 md:py-20">
          <div
            aria-hidden
            className="pointer-events-none absolute -top-32 -right-32 size-80 rounded-full bg-brand/10 blur-[80px]"
          />
          <div
            aria-hidden
            className="signal-scanlines pointer-events-none absolute inset-0 opacity-40"
          />

          <div className="relative mx-auto max-w-2xl text-center">
            <p className="font-mono text-xs tracking-[0.2em] text-brand uppercase">
              Let&apos;s talk
            </p>
            <h2 className="text-balance mt-3 text-4xl font-semibold tracking-tight text-foreground md:text-5xl lg:text-6xl">
              Want to connect?
            </h2>
            <p className="mt-5 text-lg text-muted-foreground">
              Have an exciting project you need help with? Send a message — I
              typically respond within a day.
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
                className="h-12 border-border px-7 hover:border-brand/40 hover:text-brand"
              >
                <Mail className="size-4" />
                {siteConfig.email}
              </Button>
            </div>
          </div>
        </div>
      </FadeIn>
    </Section>
  );
}
