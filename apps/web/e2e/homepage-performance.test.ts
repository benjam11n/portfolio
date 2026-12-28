import { expect, test } from "@playwright/test";

import { HOMEPAGE_MEDIA_BUDGETS } from "@/lib/constants/homepage-media-budgets";

const HOMEPAGE_MEDIA_PREFIXES = ["/experiences/", "/projects/"];

const isHomepageMediaPath = (pathname: string) =>
  HOMEPAGE_MEDIA_PREFIXES.some((prefix) => pathname.startsWith(prefix));

test.describe("Homepage performance budgets", () => {
  test.skip(
    ({ browserName }) => browserName !== "chromium",
    "Performance budgets use Chromium as the stable reference engine"
  );

  test("keeps homepage media within route budget", async ({ page }) => {
    const pending: Promise<{ bytes: number; pathname: string }>[] = [];

    page.on("response", (response) => {
      const url = new URL(response.url());
      const pathname =
        url.pathname === "/_next/image"
          ? (url.searchParams.get("url") ?? "")
          : url.pathname;
      if (
        !isHomepageMediaPath(pathname) ||
        !["image", "video"].includes(
          response.headers()["content-type"]?.split("/")[0]
        )
      ) {
        return;
      }

      const contentLength = response.headers()["content-length"];
      pending.push(
        contentLength
          ? Promise.resolve({ bytes: Number(contentLength), pathname })
          : response.body().then((body) => ({ bytes: body.length, pathname }))
      );
    });

    await page.goto("/", { waitUntil: "domcontentloaded" });

    await page.waitForLoadState("networkidle");

    await expect(page.getByRole("heading", { name: "Projects" })).toBeVisible();
    await expect(
      page.getByRole("heading", { name: "Experience" })
    ).toBeVisible();

    await expect(
      page.getByRole("heading", { exact: true, name: "Contact" })
    ).toBeVisible();

    const responses = await Promise.all(pending);
    expect(responses.length).toBeGreaterThan(0);
    const totalHomepageMediaBytes = responses.reduce(
      (sum, response) => sum + response.bytes,
      0
    );
    const gifRequests = responses.filter((response) =>
      response.pathname.endsWith(".gif")
    );
    const fullDemoVideoRequests = responses.filter((response) =>
      response.pathname.endsWith("/video.mp4")
    );
    const previewVideoRequests = responses.filter((response) =>
      response.pathname.endsWith("preview.mp4")
    );

    expect(totalHomepageMediaBytes).toBeLessThanOrEqual(
      HOMEPAGE_MEDIA_BUDGETS.route.homepageMediaBytes
    );
    expect(gifRequests).toHaveLength(
      HOMEPAGE_MEDIA_BUDGETS.route.maxGifRequests
    );
    expect(fullDemoVideoRequests).toHaveLength(
      HOMEPAGE_MEDIA_BUDGETS.route.maxFullDemoVideoRequests
    );
    expect(previewVideoRequests).toHaveLength(
      HOMEPAGE_MEDIA_BUDGETS.route.maxPreviewVideoRequests
    );
  });
});
