import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight, Code2 } from "lucide-react";
import Image from "next/image";
import {
  categoryLabels,
  getAdjacentProjects,
  getProjectBySlug,
  projects,
} from "@/constants/projects";
import { createMetadata } from "@/lib/metadata";
import { staggerStep } from "@/lib/anime/constants";
import { CaseStudyCta } from "@/components/features/projects/case-study-cta";
import { ProjectNav } from "@/components/features/projects/project-nav";
import { Container } from "@/components/layout/container";
import { Section } from "@/components/layout/section";
import { FadeIn } from "@/components/shared/fade-in";
import { MountIn } from "@/components/shared/mount-in";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

type ProjectPageProps = {
  params: Promise<{ slug: string }>;
};

export async function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }: ProjectPageProps) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) return {};

  return createMetadata({
    title: project.title,
    description: project.description,
    path: `/projects/${project.slug}`,
  });
}

export default async function ProjectPage({ params }: ProjectPageProps) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) notFound();

  const { prev, next } = getAdjacentProjects(slug);

  return (
    <>
      <Section className="pb-10 md:pb-14">
        <MountIn>
          <Link
            href="/projects"
            className="mb-10 inline-flex items-center gap-2 font-mono text-xs text-muted-foreground transition-colors hover:text-foreground"
          >
            <ArrowLeft className="size-3.5" />
            My projects
          </Link>
        </MountIn>

        <div className="grid gap-10 lg:grid-cols-[1fr_320px] lg:gap-14">
          <MountIn delay={0.1} className="max-w-3xl">
            <div className="mb-4 flex items-center gap-3">
              <span className="font-mono text-xs text-brand">Case study</span>
            </div>

            <h1 className="text-balance text-4xl font-semibold tracking-tight md:text-5xl md:leading-[1.1]">
              {project.title}
            </h1>

            <p className="mt-5 text-lg leading-relaxed text-muted-foreground">
              {project.longDescription}
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              {project.liveUrl && (
                <Button
                  nativeButton={false}
                  render={
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                    />
                  }
                  className="h-11 bg-brand px-6 text-brand-foreground hover:bg-brand/90"
                >
                  View live
                  <ArrowUpRight className="size-4" />
                </Button>
              )}
              {project.githubUrl && (
                <Button
                  nativeButton={false}
                  render={
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                    />
                  }
                  variant="outline"
                  className="h-11 border-border px-6"
                >
                  <Code2 className="size-4" />
                  Source code
                </Button>
              )}
            </div>
          </MountIn>

          <FadeIn delay={0.2}>
            <aside className="signal-glow h-fit rounded-xl border border-border bg-card p-6 lg:sticky lg:top-24">
            <dl className="space-y-5">
              <div>
                <dt className="font-mono text-[11px] tracking-wide text-muted-foreground uppercase">
                  Category
                </dt>
                <dd className="mt-1 text-sm font-medium text-foreground">
                  {categoryLabels[project.category]}
                </dd>
              </div>
              <div>
                <dt className="font-mono text-[11px] tracking-wide text-muted-foreground uppercase">
                  Role
                </dt>
                <dd className="mt-1 text-sm font-medium text-foreground">
                  Full-stack development
                </dd>
              </div>
              <div>
                <dt className="font-mono text-[11px] tracking-wide text-muted-foreground uppercase">
                  Stack
                </dt>
                <dd className="mt-2 flex flex-wrap gap-1.5">
                  {project.technologies.map((tech) => (
                    <Badge
                      key={tech}
                      variant="outline"
                      className="border-border bg-surface/50 font-mono text-[11px] font-normal"
                    >
                      {tech}
                    </Badge>
                  ))}
                </dd>
              </div>
            </dl>
            </aside>
          </FadeIn>
        </div>
      </Section>

      <Container as="div" className="pb-16 md:pb-20">
        <FadeIn>
          <div className="signal-glow overflow-hidden rounded-2xl border border-border bg-surface">
            <div className="relative aspect-[16/9] w-full">
              <Image
                src={project.image}
                alt={`${project.title} preview`}
                fill
                className="object-cover"
                priority
                sizes="(max-width: 1280px) 100vw, 1280px"
              />
            </div>
          </div>
        </FadeIn>
        {project.images.length > 1 ? (
          <div className="mt-5 grid gap-5 sm:grid-cols-2">
            {project.images.slice(1).map((src, index) => (
              <FadeIn key={src} delay={0.1 + index * staggerStep}>
                <div className="signal-glow overflow-hidden rounded-2xl border border-border bg-surface">
                  <div className="relative aspect-[16/10] w-full">
                    <Image
                      src={src}
                      alt={`${project.title} screen ${index + 2}`}
                      fill
                      className="object-cover object-top"
                      sizes="(max-width: 768px) 100vw, 640px"
                    />
                  </div>
                </div>
              </FadeIn>
            ))}
          </div>
        ) : null}
      </Container>

      <Section className="border-t border-border bg-surface/40 pt-16 md:pt-20">
        <div className="grid gap-6 lg:grid-cols-2">
          <FadeIn delay={0}>
            <article className="signal-glow rounded-xl border border-border bg-card p-7 md:p-8">
            <p className="font-mono text-xs text-brand">01</p>
            <h2 className="mt-2 text-xl font-semibold tracking-tight">
              Challenge
            </h2>
            <p className="mt-4 leading-relaxed text-muted-foreground">
              {project.challenge}
            </p>
            </article>
          </FadeIn>

          <FadeIn delay={staggerStep}>
            <article className="signal-glow rounded-xl border border-border bg-card p-7 md:p-8">
            <p className="font-mono text-xs text-brand">02</p>
            <h2 className="mt-2 text-xl font-semibold tracking-tight">
              Solution
            </h2>
            <p className="mt-4 leading-relaxed text-muted-foreground">
              {project.solution}
            </p>
            </article>
          </FadeIn>
        </div>

        <FadeIn delay={0.2}>
          <div className="mt-12">
            <p className="font-mono text-xs text-brand">03</p>
            <h2 className="mt-2 text-xl font-semibold tracking-tight">Results</h2>
            <ul className="mt-6 grid gap-4 sm:grid-cols-3">
              {project.results.map((result, index) => (
                <FadeIn
                  key={result}
                  delay={0.25 + index * staggerStep}
                  as="li"
                  className="signal-glow rounded-xl border border-border bg-card p-5"
                >
                  <span
                    className="mb-3 block size-1.5 rounded-full bg-brand"
                    aria-hidden
                  />
                  <p className="text-sm leading-relaxed text-muted-foreground">
                    {result}
                  </p>
                </FadeIn>
              ))}
            </ul>
          </div>
        </FadeIn>
      </Section>

      <ProjectNav prev={prev} next={next} />
      <CaseStudyCta />
    </>
  );
}
