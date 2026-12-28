import { vi, type Mock } from "vitest";

export const logger: { error: Mock } = { error: vi.fn() };
