import type { Page } from "@playwright/test";

export const projectSlugs = [
  "disknee",
  "twinAI",
  "zucchini",
  "chip",
  "birds-of-a-feather",
] as const;

export const waitForPageReady = async (page: Page) => {
  await page.waitForLoadState("networkidle");
};

export const enableMotion = async (page: Page) => {
  await page.addInitScript(() => {
    Object.defineProperties(navigator, {
      deviceMemory: { configurable: true, value: 8 },
      hardwareConcurrency: { configurable: true, value: 8 },
    });
  });
  await page.emulateMedia({ reducedMotion: "no-preference" });
};

export const screenshotStyles = `
  *, *::before, *::after {
    animation-duration: 0s !important;
    animation-delay: 0s !important;
    transition-duration: 0s !important;
    caret-color: transparent !important;
  }

  video {
    visibility: hidden !important;
  }
`;
