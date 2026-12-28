"use client";

import { useGSAP } from "@gsap/react";
import gsapCore from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import type { RefObject } from "react";

import { useShouldReduceMotion } from "@/lib/hooks/performance/use-should-reduce-motion";

import { useShouldSkipEntranceAnimation } from "./use-should-skip-entrance-animation";

if (typeof window !== "undefined") {
  gsapCore.registerPlugin(ScrollTrigger);
}

export interface RevealStep {
  from: gsap.TweenVars;
  position?: gsap.Position;
  target: string;
  to: gsap.TweenVars;
}

export const useScrollReveal = (
  containerRef: RefObject<HTMLElement | null>,
  steps: RevealStep[],
  { start = "top 85%" }: { start?: string } = {}
) => {
  const skipAnimations = useShouldSkipEntranceAnimation();
  const skip = useShouldReduceMotion() || skipAnimations;

  useGSAP(
    () => {
      if (skip) {
        for (const { target, to } of steps) {
          const {
            duration: _duration,
            ease: _ease,
            stagger: _stagger,
            ...finalState
          } = to;
          gsapCore.set(target, finalState);
        }
        return;
      }

      const timeline = gsapCore.timeline({
        defaults: { ease: "power3.out" },
        scrollTrigger: { start, trigger: containerRef.current },
      });
      for (const { target, from, to, position } of steps) {
        timeline.fromTo(target, { ...from }, { ...to }, position);
      }
    },
    {
      dependencies: [skip, start, steps],
      revertOnUpdate: true,
      scope: containerRef,
    }
  );
};
