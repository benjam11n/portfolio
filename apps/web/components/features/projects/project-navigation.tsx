import { ArrowRight } from "lucide-react";
import Link from "next/link";

import { ProjectLogo } from "@/components/features/projects/project-logo";
import { ROUTES } from "@/lib/constants/navigation";
import { PROJECTS } from "@/lib/constants/projects";
import { getPrimaryProjectTitle } from "@/lib/utils/project-title";

interface ProjectNavigationProps {
  currentId: string;
}

export const ProjectNavigation = ({ currentId }: ProjectNavigationProps) => {
  const currentIndex = PROJECTS.findIndex((p) => p.id === currentId);
  const nextProjectIndex = (currentIndex + 1) % PROJECTS.length;
  const nextProject = PROJECTS[nextProjectIndex];

  if (!nextProject) {
    return null;
  }

  return (
    <div className="mt-10 flex justify-end border-border/10 border-t">
      <Link
        className="group flex flex-col items-end gap-1"
        href={ROUTES.PROJECT_DETAIL(nextProject.id)}
      >
        <div className="flex items-center gap-2 font-bold text-foreground transition-colors hover:underline group-hover:text-muted-foreground">
          <ProjectLogo project={nextProject} variant="navigation" />
          <span>{getPrimaryProjectTitle(nextProject.title)}</span>
          <ArrowRight className="size-5 transition-transform group-hover:translate-x-1" />
        </div>
      </Link>
    </div>
  );
};
