/**
 * Maximum animation durations in milliseconds.
 * No animation should exceed 2 seconds unless user-initiated (per acceptance criteria).
 */
export const ANIMATION_DURATION = {
  LONG: 800,
  MEDIUM_FAST: 500,
  QUICK: 300,
  STANDARD: 600,
} as const;

export const ANIMATION_EASING = {
  /** Medium overshoot for moderate emphasis */
  BACK_MEDIUM: "back.out(1.5)",
  /** Strong overshoot for high emphasis */
  BACK_STRONG: "back.out(2)",
  /** Default easing - smooth deceleration (most common) */
  DEFAULT: "power4.out",
  /** Elastic bounce effect for playful interactions */
  ELASTIC: "elastic.out(1, 0.75)",
  /** No easing - linear interpolation */
  NONE: "none",
  /** Slightly faster deceleration */
  POWER3: "power3.out",
} as const;

/**
 * Stagger timing for sequential animations (in seconds).
 */
export const ANIMATION_STAGGER = {
  QUICK: 0.05,
  SLOW: 0.15,
} as const;
