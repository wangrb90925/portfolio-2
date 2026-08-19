import { createMetadata } from "@/lib/metadata";
import { ProjectsArchive } from "@/components/features/projects/projects-archive";

export const metadata = createMetadata({
  title: "Projects",
  description:
    "Selected work: WordPress sites, local news platforms, SaaS marketplaces, and Shopify storefronts.",
  path: "/projects",
});

export default function ProjectsPage() {
  return <ProjectsArchive />;
}
