import { vi } from "vitest";
import "@testing-library/jest-dom/vitest";

vi.mock("gsap", () => ({
  default: {
    fromTo: vi.fn(),
    registerPlugin: vi.fn(),
    to: vi.fn(),
  },
}));

vi.mock("@gsap/react", () => ({
  useGSAP: () => ({
    contextSafe: <T extends (...args: unknown[]) => unknown>(fn: T) => fn,
  }),
}));

const ResizeObserverMock = vi.fn(() => ({
  disconnect: vi.fn(),
  observe: vi.fn(),
  unobserve: vi.fn(),
}));

vi.stubGlobal("ResizeObserver", ResizeObserverMock);

vi.stubGlobal("requestAnimationFrame", (callback: FrameRequestCallback) =>
  setTimeout(callback, 0)
);
vi.stubGlobal("cancelAnimationFrame", (id: number) => clearTimeout(id));

Object.defineProperty(window, "matchMedia", {
  value: vi.fn().mockImplementation((query) => ({
    addEventListener: vi.fn(),
    dispatchEvent: vi.fn(),
    matches: false,
    media: query,
    onchange: null,
    removeEventListener: vi.fn(),
  })),
  writable: true,
});
