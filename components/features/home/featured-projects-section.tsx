"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, Code2 } from "lucide-react";
import {
  featuredProjects,
  projectCategories,
  projects,
} from "@/constants/projects";
import type { ProjectCategory } from "@/types";
import { staggerStep } from "@/lib/anime/constants";
import { Section } from "@/components/layout/section";
import { SectionHeading } from "@/components/layout/section-heading";
import { FadeIn } from "@/components/shared/fade-in";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

type FilterId = "all" | ProjectCategory;

export function FeaturedProjectsSection() {
  const [activeFilter, setActiveFilter] = useState<FilterId>("all");
  const spotlight = featuredProjects[0];

  const filterCounts = useMemo(() => {
    const counts: Record<string, number> = { all: projects.length };
    for (const project of projects) {
      counts[project.category] = (counts[project.category] ?? 0) + 1;
    }
    return counts;
  }, []);

  const filteredProjects = useMemo(() => {
    if (activeFilter === "all") return projects;
    return projects.filter((p) => p.category === activeFilter);
  }, [activeFilter]);

  const gridProjects =
    activeFilter === "all"
      ? filteredProjects.filter((p) => p.slug !== spotlight?.slug)
      : filteredProjects;

  return (
    <Section id="work">
      <div className="flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-end">
        <SectionHeading
          index="02"
          eyebrow="Work"
          title="Products built to perform under real constraints"
          description="Case studies spanning SaaS, commerce, and design systems — each focused on measurable outcomes."
        />
        <Button
          nativeButton={false}
          render={<Link href="/projects" />}
          variant="outline"
          className="shrink-0 border-border"
        >
          Full archive
          <ArrowRight className="size-4" />
        </Button>
      </div>

      {spotlight && activeFilter === "all" && (
        <FadeIn className="mt-14">
          <p className="mb-4 font-mono text-xs tracking-wide text-brand uppercase">
            Featured project
          </p>
          <ProjectCard project={spotlight} featured />
        </FadeIn>
      )}

      <div className="mt-10 flex flex-wrap gap-2" role="tablist" aria-label="Filter projects">
        <FilterPill
          active={activeFilter === "all"}
          onClick={() => setActiveFilter("all")}
          label="All"
          count={filterCounts.all}
        />
        {projectCategories
          .filter((c) => c.id !== "all")
          .map((category) => {
            const count = filterCounts[category.id] ?? 0;
            if (count === 0) return null;
            return (
              <FilterPill
                key={category.id}
                active={activeFilter === category.id}
                onClick={() => setActiveFilter(category.id as FilterId)}
                label={category.label}
                count={count}
              />
            );
          })}
      </div>

      <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {gridProjects.map((project, index) => (
          <FadeIn key={project.slug} delay={index * staggerStep}>
            <ProjectCard project={project} />
          </FadeIn>
        ))}
      </div>

      {gridProjects.length === 0 && (
        <p className="mt-8 text-sm text-muted-foreground">
          No projects in this category yet.
        </p>
      )}
    </Section>
  );
}

function FilterPill({
  active,
  onClick,
  label,
  count,
}: {
  active: boolean;
  onClick: () => void;
  label: string;
  count: number;
}) {
  return (
    <button
      type="button"
      role="tab"
      aria-selected={active}
      onClick={onClick}
      className={cn(
        "rounded-full border px-3.5 py-1.5 font-mono text-xs transition-colors",
        active
          ? "border-brand/40 bg-brand/10 text-brand"
          : "border-border bg-card text-muted-foreground hover:border-brand/25 hover:text-foreground",
      )}
    >
      {label}{" "}
      <span className={active ? "text-brand/80" : "text-muted-foreground/70"}>
        {String(count).padStart(2, "0")}
      </span>
    </button>
  );
}

function ProjectCard({
  project,
  featured = false,
}: {
  project: (typeof projects)[number];
  featured?: boolean;
}) {
  return (
    <article
      className={cn(
        "group relative flex h-full flex-col overflow-hidden rounded-xl border border-border bg-card transition-all duration-300 hover:border-brand/30 hover:shadow-[0_0_40px_-12px_oklch(from_var(--brand)_l_c_h_/_0.12)]",
        featured && "lg:flex-row lg:items-stretch",
      )}
    >
      <Link
        href={`/projects/${project.slug}`}
        className={cn(
          "relative block overflow-hidden",
          featured ? "lg:w-3/5" : "w-full",
        )}
        aria-label={`View case study: ${project.title}`}
      >
        <div
          className={cn(
            "relative overflow-hidden bg-surface",
            featured ? "aspect-[16/10] lg:h-full lg:min-h-[320px]" : "aspect-[16/10]",
          )}
        >
          <Image
            src={project.image}
            alt=""
            fill
            className="object-cover transition-transform duration-700 group-hover:scale-[1.03]"
            sizes={
              featured
                ? "(max-width: 1024px) 100vw, 60vw"
                : "(max-width: 768px) 100vw, 33vw"
            }
          />
        </div>
      </Link>

      <div
        className={cn(
          "flex flex-1 flex-col p-6 lg:p-7",
          featured && "lg:justify-center",
        )}
      >
        <div className="flex items-start justify-between gap-4">
          <div>
            <h3
              className={cn(
                "mt-1.5 font-semibold tracking-tight text-foreground",
                featured ? "text-2xl" : "text-lg",
              )}
            >
              <Link
                href={`/projects/${project.slug}`}
                className="inline-flex items-center gap-1 transition-colors hover:text-brand"
              >
                {project.title}
                <ArrowUpRight className="size-4 opacity-0 transition-opacity group-hover:opacity-100" />
              </Link>
            </h3>
          </div>
          {project.githubUrl && (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${project.title} source on GitHub`}
              className="rounded-md p-2 text-muted-foreground transition-colors hover:bg-surface hover:text-foreground"
            >
              <Code2 className="size-4" />
            </a>
          )}
        </div>

        <p className="mt-3 flex-1 text-sm leading-relaxed text-muted-foreground">
          {project.description}
        </p>

        <div className="mt-5 flex flex-wrap gap-1.5">
          {project.technologies.slice(0, featured ? 6 : 4).map((tech) => (
            <Badge
              key={tech}
              variant="outline"
              className="border-border bg-surface/50 font-mono text-[11px] font-normal"
            >
              {tech}
            </Badge>
          ))}
        </div>
      </div>
    </article>
  );
}
