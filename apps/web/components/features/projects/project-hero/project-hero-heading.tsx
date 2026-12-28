import { ProjectLogo } from "@/components/features/projects/project-logo";
import type { Project } from "@/lib/types";

interface ProjectHeroHeadingProps {
  project: Project;
  title: string;
}

export const ProjectHeroHeading = ({
  project,
  title,
}: ProjectHeroHeadingProps) => (
  <div className="mb-4 flex items-center gap-4">
    {project.logo && <ProjectLogo project={project} variant="hero" />}
    <h1 className="text-balance font-bold text-3xl tracking-tight sm:text-4xl">
      {title}
    </h1>
  </div>
);
