import { ExperienceItem } from "@/components/features/experience/experience-item";
import { SectionReveal } from "@/components/sections/section-reveal";
import { SectionCard } from "@/components/shared/section-card";
import { workExperiences } from "@/lib/constants/experience";

export const Experience = () => (
  <SectionCard id="experience" title="Experience">
    <SectionReveal section="experience" className="flex flex-col gap-4">
      {workExperiences.map((item) => (
        <div className="experience-item" key={item.id}>
          <ExperienceItem item={item} />
        </div>
      ))}
    </SectionReveal>
  </SectionCard>
);
