import { act, renderHook } from "@testing-library/react";
import gsap from "gsap";
import { useTheme } from "next-themes";
import { createRef } from "react";

import { useProfileImageSource } from "./use-profile-image-source";

let resolvedTheme: string | undefined;

vi.mock(import("next-themes"));

describe(useProfileImageSource, () => {
  beforeEach(() => {
    vi.mocked(gsap.fromTo).mockClear();
    resolvedTheme = "dark";
    vi.mocked(useTheme).mockImplementation(
      () => ({ resolvedTheme }) as ReturnType<typeof useTheme>
    );
  });

  it("uses the dark image by default", () => {
    const { result } = renderHook(() => useProfileImageSource());

    expect(result.current).toBe("/benjamin.avif");
    expect(vi.mocked(gsap.fromTo)).not.toHaveBeenCalled();
  });

  it("uses the light image after hydration when the resolved theme is light", () => {
    resolvedTheme = "light";

    const { result } = renderHook(() => useProfileImageSource());

    expect(result.current).toBe("/benjamin-light.avif");
  });

  it("animates the supplied element when the theme changes", () => {
    const animationRef = createRef<HTMLDivElement>();
    animationRef.current = document.createElement("div");

    const { rerender } = renderHook(() =>
      useProfileImageSource({ animationRef })
    );

    expect(vi.mocked(gsap.fromTo)).not.toHaveBeenCalled();

    act(() => {
      resolvedTheme = "light";
      rerender();
    });

    expect(vi.mocked(gsap.fromTo)).toHaveBeenCalledWith(
      animationRef.current,
      {
        autoAlpha: 0.8,
        scale: 0.96,
        y: 4,
      },
      {
        autoAlpha: 1,
        duration: 0.28,
        ease: "power2.out",
        overwrite: "auto",
        scale: 1,
        y: 0,
      }
    );
  });

  it("does not animate theme changes when reduced motion is preferred", () => {
    const animationRef = createRef<HTMLDivElement>();
    animationRef.current = document.createElement("div");

    const { rerender } = renderHook(() =>
      useProfileImageSource({ animationRef, shouldReduceMotion: true })
    );

    act(() => {
      resolvedTheme = "light";
      rerender();
    });

    expect(vi.mocked(gsap.fromTo)).not.toHaveBeenCalled();
  });
});
