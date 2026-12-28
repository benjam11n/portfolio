import { createMiddleware, defaults } from "@nosecone/next";
import type { Options } from "@nosecone/next";

export const securityMiddleware = createMiddleware;

export const noseconeOptions: Options = {
  ...defaults,
  contentSecurityPolicy: false,
};
