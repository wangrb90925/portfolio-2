import Link from "next/link";
import { ArrowRight } from "lucide-react";
import {
  Layers,
  Monitor,
  Palette,
  Plug,
  Server,
  Smartphone,
  type LucideIcon,
} from "lucide-react";
import { services } from "@/constants/services";
import { createMetadata } from "@/lib/metadata";
import { staggerStep } from "@/lib/anime/constants";
import { Section } from "@/components/layout/section";
import { SectionHeading } from "@/components/layout/section-heading";
import { FadeIn } from "@/components/shared/fade-in";
import { Button } from "@/components/ui/button";

const iconMap: Record<string, LucideIcon> = {
  Layers,
  Monitor,
  Server,
  Palette,
  Plug,
  Smartphone,
};

const engagementModels = [
  {
    title: "Project-based",
    description:
      "Fixed scope and timeline for well-defined builds. Ideal for MVPs, redesigns, and feature delivery.",
  },
  {
    title: "Monthly retainer",
    description:
      "Ongoing engineering capacity for teams that need consistent full-stack support.",
  },
  {
    title: "Consultation",
    description:
      "Architecture reviews, technical audits, and strategic guidance for in-house teams.",
  },
];

export const metadata = createMetadata({
  title: "Services",
  description:
    "Full-stack development with React, TypeScript, Node.js, Express, WordPress, and Shopify.",
  path: "/services",
});

export default function ServicesPage() {
  return (
    <>
      <Section className="pb-10 md:pb-14">
        <SectionHeading
          index="01"
          eyebrow="Services"
          title="Full-stack web development"
          description="React interfaces, Express APIs, databases, and CMS or storefront work when the product needs it."
          immediate
        />
      </Section>

      <Section className="border-y border-border bg-surface/40 pt-0">
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {services.map((service, index) => {
            const Icon = iconMap[service.icon] ?? Layers;
            return (
              <FadeIn
                key={service.id}
                delay={index * staggerStep}
                as="article"
                className="signal-glow flex h-full flex-col rounded-xl border border-border bg-card p-6 lg:p-7"
              >
                <div className="flex items-center gap-3">
                  <span className="font-mono text-xs text-brand">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <div className="flex size-10 items-center justify-center rounded-lg border border-border bg-surface">
                    <Icon className="size-5 text-brand" aria-hidden />
                  </div>
                </div>
                <h3 className="mt-5 text-lg font-semibold">{service.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  {service.description}
                </p>
                <ul className="mt-5 flex-1 space-y-2.5 border-t border-border pt-5">
                  {service.features.map((feature) => (
                    <li
                      key={feature}
                      className="flex items-start gap-2.5 text-sm text-muted-foreground"
                    >
                      <span
                        className="mt-2 size-1.5 shrink-0 rounded-full bg-brand"
                        aria-hidden
                      />
                      {feature}
                    </li>
                  ))}
                </ul>
              </FadeIn>
            );
          })}
        </div>
      </Section>

      <Section>
        <SectionHeading
          index="02"
          eyebrow="Engagement"
          title="Flexible ways to collaborate"
          description="Choose the model that fits your timeline, team structure, and budget."
        />
        <div className="mt-14 grid gap-4 md:grid-cols-3">
          {engagementModels.map((model, index) => (
            <FadeIn
              key={model.title}
              delay={index * staggerStep}
              as="article"
              className="signal-glow rounded-xl border border-border bg-card p-6 text-center lg:p-7"
            >
              <p className="font-mono text-xs text-brand">
                {String(index + 1).padStart(2, "0")}
              </p>
              <h3 className="mt-3 text-lg font-semibold">{model.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                {model.description}
              </p>
            </FadeIn>
          ))}
        </div>

        <FadeIn delay={0.2}>
          <div className="signal-glow mt-14 rounded-2xl border border-border bg-card px-8 py-12 text-center md:px-12">
            <p className="font-mono text-xs tracking-[0.2em] text-brand uppercase">
              Ready when you are
            </p>
            <h2 className="text-balance mt-3 text-2xl font-semibold tracking-tight md:text-3xl">
              Let&apos;s scope your next project
            </h2>
            <p className="mx-auto mt-3 max-w-lg text-muted-foreground">
              Share your goals and I&apos;ll respond within 24 hours with next
              steps.
            </p>
            <Button
              nativeButton={false}
              render={<Link href="/contact" />}
              size="lg"
              className="mt-8 h-12 bg-brand px-7 text-brand-foreground hover:bg-brand/90"
            >
              Discuss your project
              <ArrowRight className="size-4" />
            </Button>
          </div>
        </FadeIn>
      </Section>
    </>
  );
}
