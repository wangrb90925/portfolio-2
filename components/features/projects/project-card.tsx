"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Code2 } from "lucide-react";
import { categoryLabels } from "@/constants/projects";
import type { Project } from "@/types";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

interface ProjectCardProps {
  project: Project;
  featured?: boolean;
  index?: number;
}

export function ProjectCard({
  project,
  featured = false,
  index,
}: ProjectCardProps) {
  const number = index !== undefined ? String(index + 1).padStart(2, "0") : null;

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
          <div
            aria-hidden
            className="shine-sweep pointer-events-none absolute inset-0 -translate-x-full transition-transform duration-700 group-hover:translate-x-full"
          />
          <div className="absolute top-3 left-3 flex items-center gap-2">
            <span className="rounded-full border border-brand/40 bg-background/80 px-2.5 py-0.5 font-mono text-[10px] tracking-wide text-brand uppercase backdrop-blur-sm">
              Shipped
            </span>
            <span className="rounded-full border border-border bg-background/80 px-2.5 py-0.5 font-mono text-[10px] tracking-wide text-muted-foreground uppercase backdrop-blur-sm">
              {categoryLabels[project.category]}
            </span>
          </div>
          {number && (
            <span
              aria-hidden
              className="absolute right-3 bottom-2 font-mono text-5xl font-semibold text-white/25 drop-shadow-sm md:text-6xl"
            >
              {number}
            </span>
          )}
        </div>
      </Link>

      <div
        className={cn(
          "relative flex flex-1 flex-col p-6 lg:p-7",
          featured && "lg:justify-center",
        )}
      >
        {number && featured && (
          <p className="font-mono text-xs tracking-[0.2em] text-brand uppercase">
            {number} / selected
          </p>
        )}
        <div className="flex items-start justify-between gap-4">
          <h3
            className={cn(
              "font-semibold tracking-tight text-foreground",
              featured ? "mt-1.5 text-2xl" : "text-lg",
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
