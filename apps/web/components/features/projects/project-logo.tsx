import { BorderedImage } from "@/components/shared/bordered-image";
import type { ProjectSummary } from "@/lib/types";

const sizes = {
  card: { pixels: 32, container: "size-10" },
  hero: { pixels: 48, container: "size-12" },
  navigation: { pixels: 20, container: "size-8" },
};

export const ProjectLogo = ({
  project,
  variant,
}: {
  project: ProjectSummary;
  variant: keyof typeof sizes;
}) => {
  const { pixels, container } = sizes[variant];
  return (
    <BorderedImage
      {...project.logoStyle}
      alt={`${project.title} logo`}
      containerClassName={container + " shrink-0"}
      height={pixels}
      imageClassName={
        variant === "hero" ? "p-2 object-contain" : "p-1.5 object-contain"
      }
      src={project.logo}
      style={{ transform: "scale(1.5)" }}
      width={pixels}
    />
  );
};
