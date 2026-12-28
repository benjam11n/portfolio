"use client";

import { useGSAP } from "@gsap/react";
import gsapCore from "gsap";
import { useRef } from "react";
import type { ReactElement } from "react";

import { useShouldReduceMotion } from "@/lib/hooks/performance/use-should-reduce-motion";
import { useMobileDetection } from "@/lib/hooks/utils/use-mobile-detection";

interface MagneticProps {
  children: ReactElement;
  strength?: number;
}

export const Magnetic = ({ children, strength = 0.35 }: MagneticProps) => {
  const ref = useRef<HTMLDivElement>(null);
  const shouldReduceMotion = useShouldReduceMotion();
  const isMobile = useMobileDetection();
  const shouldDisable = shouldReduceMotion || isMobile;

  const moveX = useRef<((value: number) => void) | null>(null);
  const moveY = useRef<((value: number) => void) | null>(null);

  const { contextSafe } = useGSAP(
    () => {
      if (shouldDisable) {
        return;
      }

      moveX.current = gsapCore.quickTo(ref.current, "x", {
        duration: 1,
        ease: "elastic.out(1, 0.3)",
      });
      moveY.current = gsapCore.quickTo(ref.current, "y", {
        duration: 1,
        ease: "elastic.out(1, 0.3)",
      });
    },
    { scope: ref, dependencies: [shouldDisable], revertOnUpdate: true }
  );

  const handleMouseMove = contextSafe((e: React.MouseEvent<HTMLDivElement>) => {
    const { clientX, clientY } = e;
    const { height, width, left, top } =
      e.currentTarget.getBoundingClientRect();

    const middleX = clientX - (left + width / 2);
    const middleY = clientY - (top + height / 2);

    moveX.current?.(middleX * strength);
    moveY.current?.(middleY * strength);
  });

  const handleMouseLeave = contextSafe(() => {
    moveX.current?.(0);
    moveY.current?.(0);
  });

  if (shouldDisable) {
    return children;
  }

  return (
    <div
      className="pointer-events-none inline-block"
      onMouseLeave={handleMouseLeave}
      onMouseMove={handleMouseMove}
      ref={ref}
    >
      <div className="pointer-events-auto">{children}</div>
    </div>
  );
};
