import { createEnv } from "@t3-oss/env-nextjs";
import { z } from "zod";

export const keys = () =>
  createEnv({
    runtimeEnv: {
      NEXT_RUNTIME: process.env.NEXT_RUNTIME,
      VERCEL: process.env.VERCEL,
      YAHOO_SITE_VERIFICATION: process.env.YAHOO_SITE_VERIFICATION,
      YANDEX_SITE_VERIFICATION: process.env.YANDEX_SITE_VERIFICATION,
      VERCEL_ENV: process.env.VERCEL_ENV,
      VERCEL_PROJECT_PRODUCTION_URL: process.env.VERCEL_PROJECT_PRODUCTION_URL,
      VERCEL_REGION: process.env.VERCEL_REGION,
      VERCEL_URL: process.env.VERCEL_URL,
    },
    server: {
      NEXT_RUNTIME: z.enum(["nodejs", "edge"]).optional(),
      VERCEL: z.string().optional(),
      YAHOO_SITE_VERIFICATION: z.string().optional(),
      YANDEX_SITE_VERIFICATION: z.string().optional(),
      VERCEL_ENV: z.enum(["development", "preview", "production"]).optional(),
      VERCEL_PROJECT_PRODUCTION_URL: z.string().optional(),
      VERCEL_REGION: z.string().optional(),
      VERCEL_URL: z.string().optional(),
    },
  });
