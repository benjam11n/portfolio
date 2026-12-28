import fs from "node:fs";
import os from "node:os";
import path from "node:path";

import { PROJECTS } from "@/lib/constants/projects";
import { auditHomepageMedia } from "@/lib/homepage-media/check-homepage-media";

const tempDirs: string[] = [];

const writeFileOfSize = (
  baseDir: string,
  relativePath: string,
  size: number
) => {
  const filePath = path.join(baseDir, relativePath.replace(/^\/+/, ""));
  fs.mkdirSync(path.dirname(filePath), { recursive: true });
  fs.writeFileSync(filePath, Buffer.alloc(size, 1));
};

const createPublicDir = () => {
  const tempDir = fs.mkdtempSync(path.join(os.tmpdir(), "homepage-media-"));
  tempDirs.push(tempDir);
  return tempDir;
};

const seedValidHomepageMedia = (publicDir: string) => {
  writeFileOfSize(publicDir, "/projects/zucchini/hero.png", 70_000);
  writeFileOfSize(publicDir, "/projects/zucchini/preview-poster.jpg", 18_000);
  writeFileOfSize(publicDir, "/projects/zucchini/preview.mp4", 33_000);
  writeFileOfSize(publicDir, "/projects/disknee/hero.png", 58_000);
  writeFileOfSize(publicDir, "/projects/disknee/preview-poster.jpg", 20_000);
  writeFileOfSize(publicDir, "/projects/disknee/preview.mp4", 25_000);
  writeFileOfSize(publicDir, "/projects/twinAI/hero.png", 271_000);
  writeFileOfSize(publicDir, "/projects/twinAI/preview-poster.jpg", 22_000);
  writeFileOfSize(publicDir, "/projects/twinAI/preview.mp4", 53_000);
  writeFileOfSize(publicDir, "/projects/chip/hero.png", 152_000);
  writeFileOfSize(publicDir, "/projects/chip/preview-poster.jpg", 13_000);
  writeFileOfSize(publicDir, "/projects/chip/preview.mp4", 17_000);
  writeFileOfSize(publicDir, "/projects/birds-of-a-feather/hero.png", 160_000);
  writeFileOfSize(
    publicDir,
    "/projects/birds-of-a-feather/preview-poster.jpg",
    8000
  );
  writeFileOfSize(
    publicDir,
    "/projects/birds-of-a-feather/preview.mp4",
    10_000
  );
  writeFileOfSize(publicDir, "/experiences/govtech-preview.mp4", 22_000);
  writeFileOfSize(publicDir, "/experiences/govtech.png", 40_000);
  writeFileOfSize(publicDir, "/experiences/aumovio.png", 4000);
  writeFileOfSize(publicDir, "/experiences/techcloud.png", 44_000);
  writeFileOfSize(publicDir, "/experiences/worldquant.png", 151_000);
  writeFileOfSize(publicDir, "/experiences/cvwo.png", 78_000);
};

describe(auditHomepageMedia, () => {
  afterEach(() => {
    for (const dir of tempDirs.splice(0)) {
      fs.rmSync(dir, { force: true, recursive: true });
    }
  });

  it("passes for valid homepage media", () => {
    const publicDir = createPublicDir();
    seedValidHomepageMedia(publicDir);

    const result = auditHomepageMedia({ publicDir });

    expect(result.issues).toStrictEqual([]);
  });

  it.each([
    ["chip", "preview_video", "preview.mp4", 70000],
    ["chip", "preview_poster", "preview-poster.jpg", 40000],
    ["twinAI", "hero_image", "hero.png", 400000],
  ] as const)("rejects oversized %s %s", (itemId, field, file, actualBytes) => {
    const publicDir = createPublicDir();
    seedValidHomepageMedia(publicDir);
    writeFileOfSize(publicDir, "/projects/" + itemId + "/" + file, actualBytes);
    expect(auditHomepageMedia({ publicDir }).issues).toMatchObject([
      { itemId, field, actualBytes },
    ]);
  });

  it.each([
    ["video.mp4", "points at full demo video"],
    ["not-preview.mp4", "must point at preview.mp4"],
  ])("rejects %s as a preview", (file, reason) => {
    const publicDir = createPublicDir();
    seedValidHomepageMedia(publicDir);
    const preview_video = "/projects/chip/" + file;
    writeFileOfSize(publicDir, preview_video, 10000);
    const projects = PROJECTS.map((project) =>
      project.id === "chip" ? { ...project, preview_video } : project
    );
    expect(auditHomepageMedia({ projects, publicDir }).issues).toContainEqual(
      expect.objectContaining({
        itemId: "chip",
        field: "preview_video",
        message: expect.stringContaining(reason),
      })
    );
  });

  it("fails homepage GIF reference", () => {
    const publicDir = createPublicDir();
    seedValidHomepageMedia(publicDir);
    writeFileOfSize(publicDir, "/projects/zucchini/hero.gif", 10_000);
    const projects = PROJECTS.map((project) =>
      project.id === "zucchini"
        ? { ...project, hero_image: "/projects/zucchini/hero.gif" }
        : project
    );

    const result = auditHomepageMedia({
      projects,
      publicDir,
    });

    expect(
      result.issues.some((issue) => issue.path?.endsWith(".gif"))
    ).toBeTruthy();
  });

  it("fails missing file", () => {
    const publicDir = createPublicDir();
    seedValidHomepageMedia(publicDir);
    fs.rmSync(path.join(publicDir, "projects/disknee/preview.mp4"));

    const result = auditHomepageMedia({ publicDir });

    expect(
      result.issues.some(
        (issue) =>
          issue.itemId === "disknee" && issue.message.includes("missing")
      )
    ).toBeTruthy();
  });
});
