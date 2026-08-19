import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";
import type { Project } from "@/types";
import { Container } from "@/components/layout/container";
import { FadeIn } from "@/components/shared/fade-in";

interface ProjectNavProps {
  prev?: Project;
  next?: Project;
}

export function ProjectNav({ prev, next }: ProjectNavProps) {
  if (!prev && !next) return null;

  return (
    <Container as="div" className="border-t border-border py-10 md:py-12">
      <nav
        aria-label="Project navigation"
        className="grid gap-4 sm:grid-cols-2"
      >
        {prev ? (
          <FadeIn delay={0}>
            <Link
              href={`/projects/${prev.slug}`}
              className="group signal-glow block rounded-xl border border-border bg-card p-5 transition-colors hover:border-brand/25 md:p-6"
            >
              <span className="inline-flex items-center gap-1.5 font-mono text-xs text-muted-foreground">
                <ArrowLeft className="size-3.5 transition-transform group-hover:-translate-x-0.5" />
                Previous
              </span>
              <p className="mt-2 font-semibold text-foreground transition-colors group-hover:text-brand">
                {prev.title}
              </p>
            </Link>
          </FadeIn>
        ) : (
          <div aria-hidden />
        )}

        {next ? (
          <FadeIn delay={0.1}>
            <Link
              href={`/projects/${next.slug}`}
              className="group signal-glow block rounded-xl border border-border bg-card p-5 text-right transition-colors hover:border-brand/25 sm:col-start-2 md:p-6"
            >
              <span className="inline-flex items-center gap-1.5 font-mono text-xs text-muted-foreground">
                Next
                <ArrowRight className="size-3.5 transition-transform group-hover:translate-x-0.5" />
              </span>
              <p className="mt-2 font-semibold text-foreground transition-colors group-hover:text-brand">
                {next.title}
              </p>
            </Link>
          </FadeIn>
        ) : null}
      </nav>
    </Container>
  );
}
