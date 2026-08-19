import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Section } from "@/components/layout/section";
import { FadeIn } from "@/components/shared/fade-in";
import { Button } from "@/components/ui/button";

export function CaseStudyCta() {
  return (
    <Section className="border-t border-border bg-surface/40">
      <FadeIn>
        <div className="signal-glow rounded-2xl border border-border bg-card px-8 py-12 text-center md:px-12 md:py-14">
          <p className="font-mono text-xs tracking-[0.2em] text-brand uppercase">
            Next step
          </p>
          <h2 className="text-balance mt-3 text-2xl font-semibold tracking-tight md:text-3xl">
            Building something similar?
          </h2>
          <p className="mx-auto mt-3 max-w-lg text-muted-foreground">
            Tell me about your product, timeline, and what a successful launch
            looks like.
          </p>
          <Button
            nativeButton={false}
            render={<Link href="/contact" />}
            size="lg"
            className="mt-8 h-12 bg-brand px-7 text-brand-foreground hover:bg-brand/90"
          >
            Start a conversation
            <ArrowRight className="size-4" />
          </Button>
        </div>
      </FadeIn>
    </Section>
  );
}
