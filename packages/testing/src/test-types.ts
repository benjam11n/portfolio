export interface MockIntersectionEntryOptions {
  id: string;
  isIntersecting: boolean;
  intersectionRatio: number;
}

export const createMockIntersectionEntry = (
  options: MockIntersectionEntryOptions
): IntersectionObserverEntry => ({
  boundingClientRect: new DOMRect(),
  intersectionRatio: options.intersectionRatio,
  intersectionRect: new DOMRect(),
  isIntersecting: options.isIntersecting,
  rootBounds: null,
  target: { id: options.id } as unknown as Element,
  time: 0,
});
