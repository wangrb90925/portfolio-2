"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { siteConfig } from "@/constants/site";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/layout/container";
import { HighlightedText } from "@/components/shared/highlighted-text";
import { MountIn } from "@/components/shared/mount-in";
import { RotatingText } from "@/components/shared/rotating-text";

export function Hero() {
  return (
    <section className="relative overflow-hidden pt-12 pb-20 md:pt-20 md:pb-28">
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <div className="signal-grid absolute inset-0 opacity-60" />
        <div className="signal-noise absolute inset-0" />
        <div className="absolute top-0 right-0 h-[480px] w-[480px] translate-x-1/4 -translate-y-1/4 rounded-full bg-brand/8 blur-[100px]" />
      </div>

      <Container>
        <MountIn className="max-w-3xl">
          <p className="font-mono text-xs tracking-[0.2em] text-brand uppercase">
            {siteConfig.hero.greeting}
          </p>

          <h1 className="mt-4 text-5xl font-semibold tracking-tight text-foreground sm:text-6xl lg:text-7xl lg:leading-[1.02]">
            {siteConfig.hero.name}
          </h1>

          <p className="mt-4 text-xl font-light text-muted-foreground lg:text-2xl">
            A full stack developer focused on{" "}
            <RotatingText
              items={siteConfig.hero.roles}
              className="font-medium text-brand"
            />
          </p>

          <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted-foreground">
            <HighlightedText
              text={siteConfig.hero.subheadline}
              highlights={siteConfig.hero.highlights}
            />
          </p>

          <div className="mt-10 flex flex-col gap-3 sm:flex-row sm:items-center">
            <Button
              nativeButton={false}
              render={<Link href="/projects" />}
              size="lg"
              className="h-12 bg-brand px-7 text-brand-foreground hover:bg-brand/90"
            >
              View selected work
              <ArrowRight className="size-4" />
            </Button>
            <Button
              nativeButton={false}
              render={<Link href="/contact" />}
              variant="outline"
              size="lg"
              className="h-12 border-border bg-transparent px-7 hover:border-brand/40 hover:bg-surface hover:text-brand"
            >
              Start a project
            </Button>
          </div>
        </MountIn>
      </Container>
    </section>
  );
}
