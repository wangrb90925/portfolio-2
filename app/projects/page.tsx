import { createMetadata } from "@/lib/metadata";
import { ProjectsArchive } from "@/components/features/projects/projects-archive";

export const metadata = createMetadata({
  title: "Projects",
  description: "Portfolio of web applications, SaaS platforms, and design systems.",
  path: "/projects",
});

export default function ProjectsPage() {
  return <ProjectsArchive />;
}
