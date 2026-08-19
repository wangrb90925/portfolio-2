"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight, Code2 } from "lucide-react";
import { projectCategories, projects } from "@/constants/projects";
import type { ProjectCategory } from "@/types";
import { staggerStep } from "@/lib/anime/constants";
import { Section } from "@/components/layout/section";
import { SectionHeading } from "@/components/layout/section-heading";
import { FadeIn } from "@/components/shared/fade-in";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

type FilterId = "all" | ProjectCategory;

export function ProjectsArchive() {
  const [activeFilter, setActiveFilter] = useState<FilterId>("all");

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

  return (
    <Section>
      <SectionHeading
        index="01"
        eyebrow="Archive"
        title="My projects"
        description="WordPress sites, local news platforms, SaaS marketplaces, and Shopify storefronts."
        immediate
      />

      <div className="mt-10 flex flex-wrap gap-2" role="tablist" aria-label="Filter projects">
        <FadeIn delay={0}>
          <FilterPill
            active={activeFilter === "all"}
            onClick={() => setActiveFilter("all")}
            label="All"
            count={filterCounts.all}
          />
        </FadeIn>
        {projectCategories
          .filter((c) => c.id !== "all")
          .map((category, index) => {
            const count = filterCounts[category.id] ?? 0;
            if (count === 0) return null;
            return (
              <FadeIn key={category.id} delay={(index + 1) * 0.05}>
                <FilterPill
                  active={activeFilter === category.id}
                  onClick={() => setActiveFilter(category.id as FilterId)}
                  label={category.label}
                  count={count}
                />
              </FadeIn>
            );
          })}
      </div>

      <div className="mt-10 grid gap-5 md:grid-cols-2">
        {filteredProjects.map((project, index) => (
          <FadeIn
            key={project.slug}
            delay={index * staggerStep}
            as="article"
            className="group overflow-hidden rounded-xl border border-border bg-card transition-colors hover:border-brand/25"
          >
            <Link href={`/projects/${project.slug}`} className="block">
              <div className="relative aspect-[16/10] overflow-hidden bg-surface">
                <Image
                  src={project.image}
                  alt=""
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-[1.02]"
                  sizes="(max-width: 768px) 100vw, 50vw"
                />
              </div>
            </Link>
            <div className="p-6">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <h2 className="text-lg font-semibold">
                    <Link
                      href={`/projects/${project.slug}`}
                      className="inline-flex items-center gap-1 transition-colors hover:text-brand"
                    >
                      {project.title}
                      <ArrowUpRight className="size-4 opacity-0 transition-opacity group-hover:opacity-100" />
                    </Link>
                  </h2>
                </div>
                {project.githubUrl && (
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${project.title} on GitHub`}
                    className="text-muted-foreground hover:text-foreground"
                  >
                    <Code2 className="size-4" />
                  </a>
                )}
              </div>
              <p className="mt-3 text-sm text-muted-foreground">
                {project.description}
              </p>
              <div className="mt-4 flex flex-wrap gap-1.5">
                {project.technologies.slice(0, 4).map((tech) => (
                  <Badge
                    key={tech}
                    variant="outline"
                    className="font-mono text-[11px] font-normal"
                  >
                    {tech}
                  </Badge>
                ))}
              </div>
            </div>
          </FadeIn>
        ))}
      </div>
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
