"use client";

import Link from "next/link";
import { ArrowRight, MapPin } from "lucide-react";
import { siteConfig } from "@/constants/site";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/layout/container";
import { MountIn } from "@/components/shared/mount-in";

export function Hero() {
  return (
    <section className="relative overflow-hidden pt-12 pb-20 md:pt-20 md:pb-28">
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <div className="signal-grid absolute inset-0 opacity-60" />
        <div className="signal-noise absolute inset-0" />
        <div className="absolute top-0 right-0 h-[480px] w-[480px] translate-x-1/4 -translate-y-1/4 rounded-full bg-brand/8 blur-[100px]" />
      </div>

      <Container>
        <div className="grid items-start gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16">
          <MountIn>
            <p className="font-mono text-xs tracking-[0.2em] text-brand uppercase">
              {siteConfig.hero.eyebrow}
            </p>

            <h1 className="text-balance mt-4 text-4xl font-semibold tracking-tight text-foreground sm:text-5xl lg:text-[3.5rem] lg:leading-[1.08]">
              {siteConfig.hero.headline}
            </h1>

            <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted-foreground">
              {siteConfig.hero.subheadline}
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
                className="h-12 border-border bg-transparent px-7 hover:bg-surface"
              >
                Start a project
              </Button>
            </div>
          </MountIn>

          <MountIn delay={0.2} className="grid grid-cols-2 gap-3 sm:gap-4">
            {siteConfig.stats.map((stat, i) => (
              <div
                key={stat.label}
                className={`signal-glow rounded-xl border border-border bg-card/80 p-5 backdrop-blur-sm ${
                  i === 0 ? "col-span-2 sm:col-span-1" : ""
                }`}
              >
                <p className="font-mono text-2xl font-medium text-foreground md:text-3xl">
                  {stat.value}
                </p>
                <p className="mt-1 text-sm text-muted-foreground">{stat.label}</p>
              </div>
            ))}

            <div className="signal-glow col-span-2 rounded-xl border border-border bg-card/80 p-5 backdrop-blur-sm">
              <p className="font-mono text-xs tracking-wide text-muted-foreground uppercase">
                Focus
              </p>
              <p className="mt-2 text-sm leading-relaxed text-foreground">
                React, TypeScript, and Node.js — with PostgreSQL, MySQL,
                WordPress, and Shopify when the product needs them.
              </p>
            </div>

            <div className="signal-glow col-span-2 flex items-center gap-2 rounded-xl border border-border bg-card/80 px-5 py-4 backdrop-blur-sm">
              <MapPin className="size-4 shrink-0 text-brand" aria-hidden />
              <p className="text-sm text-muted-foreground">{siteConfig.location}</p>
            </div>
          </MountIn>
        </div>
      </Container>
    </section>
  );
}
