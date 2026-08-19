"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowRight, ChevronLeft, ChevronRight } from "lucide-react";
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
import { ProjectCard } from "@/components/features/projects/project-card";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

type FilterId = "all" | ProjectCategory;

export function FeaturedProjectsSection() {
  const [activeFilter, setActiveFilter] = useState<FilterId>("all");
  const [spotlightIndex, setSpotlightIndex] = useState(0);
  const carouselProjects = featuredProjects.slice(0, 3);
  const spotlight = carouselProjects[spotlightIndex];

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
      ? filteredProjects.filter(
          (p) => !carouselProjects.some((item) => item.slug === p.slug),
        )
      : filteredProjects;

  const showPrevious = () => {
    setSpotlightIndex(
      (current) =>
        (current - 1 + carouselProjects.length) % carouselProjects.length,
    );
  };

  const showNext = () => {
    setSpotlightIndex((current) => (current + 1) % carouselProjects.length);
  };

  return (
    <Section id="work">
      <div className="flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-end">
        <SectionHeading
          index="02"
          eyebrow="Featured work"
          title="Selected projects"
          description="WordPress sites, local news platforms, SaaS marketplaces, and Shopify storefronts."
        />
        <div className="flex items-center gap-2">
          {carouselProjects.length > 1 && activeFilter === "all" && (
            <div className="hidden items-center gap-2 md:flex">
              <Button
                variant="outline"
                size="icon"
                onClick={showPrevious}
                aria-label="Previous featured project"
                className="size-9 rounded-xl border-border"
              >
                <ChevronLeft className="size-4" />
              </Button>
              <Button
                variant="outline"
                size="icon"
                onClick={showNext}
                aria-label="Next featured project"
                className="size-9 rounded-xl border-border"
              >
                <ChevronRight className="size-4" />
              </Button>
            </div>
          )}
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
      </div>

      {spotlight && activeFilter === "all" && (
        <FadeIn className="mt-14">
          <ProjectCard
            project={spotlight}
            featured
            index={spotlightIndex}
          />
          {carouselProjects.length > 1 && (
            <div className="mt-4 flex items-center justify-between md:hidden">
              <Button
                variant="outline"
                size="icon"
                onClick={showPrevious}
                aria-label="Previous featured project"
                className="size-10 rounded-xl border-border"
              >
                <ChevronLeft className="size-4" />
              </Button>
              <p className="font-mono text-xs text-muted-foreground">
                {String(spotlightIndex + 1).padStart(2, "0")} /{" "}
                {String(carouselProjects.length).padStart(2, "0")}
              </p>
              <Button
                variant="outline"
                size="icon"
                onClick={showNext}
                aria-label="Next featured project"
                className="size-10 rounded-xl border-border"
              >
                <ChevronRight className="size-4" />
              </Button>
            </div>
          )}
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
            <ProjectCard
              project={project}
              index={projects.findIndex((item) => item.slug === project.slug)}
            />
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
