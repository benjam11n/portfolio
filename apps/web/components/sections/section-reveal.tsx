"use client";

import { useRef, type ReactNode } from "react";

import { useScrollReveal } from "@/lib/hooks/animation/use-scroll-reveal";

const steps = {
  experience: [
    {
      from: { autoAlpha: 0, y: 30 },
      target: ".experience-item",
      to: { autoAlpha: 1, duration: 0.5, stagger: 0.15, y: 0 },
    },
  ],
  projects: [
    {
      from: { autoAlpha: 0, scale: 0.9 },
      target: ".project-card-item",
      to: {
        autoAlpha: 1,
        duration: 0.6,
        ease: "back.out(1.2)",
        scale: 1,
        stagger: 0.1,
      },
    },
  ],
};

export const SectionReveal = ({
  section,
  className,
  children,
}: {
  section: keyof typeof steps;
  className: string;
  children: ReactNode;
}) => {
  const ref = useRef<HTMLDivElement>(null);
  useScrollReveal(ref, steps[section], { start: "top 80%" });
  return (
    <div className={className} ref={ref}>
      {children}
    </div>
  );
};
