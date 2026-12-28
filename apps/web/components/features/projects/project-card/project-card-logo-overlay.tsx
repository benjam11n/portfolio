import { ProjectLogo } from "@/components/features/projects/project-logo";
import type { ProjectSummary } from "@/lib/types";

interface ProjectCardLogoOverlayProps {
  mainTitle: string;
  project: ProjectSummary;
}

export const ProjectCardLogoOverlay = ({
  mainTitle,
  project,
}: ProjectCardLogoOverlayProps) => (
  <div className="absolute inset-0 flex items-center justify-center bg-black/5 transition-opacity duration-500 group-hover:opacity-0 group-focus-visible:opacity-0">
    <div className="flex items-center gap-3 rounded-2xl bg-black/10 px-6 py-3 backdrop-blur-md">
      {project.logo && <ProjectLogo project={project} variant="card" />}
      <span className="font-bold text-2xl text-white tracking-tight drop-shadow-md">
        {mainTitle}
      </span>
    </div>
  </div>
);
