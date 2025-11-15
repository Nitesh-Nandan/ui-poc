// Animation duration values (in milliseconds)
export const AnimationDurations = {
  instant: 0,
  fastest: 100,
  fast: 200,
  normal: 300,
  slow: 400,
  slowest: 500,
} as const;

export type AnimationDuration = keyof typeof AnimationDurations;

