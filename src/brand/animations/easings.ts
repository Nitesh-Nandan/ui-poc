// Easing functions for animations
export const AnimationEasings = {
  linear: 'linear',
  easeIn: 'ease-in',
  easeOut: 'ease-out',
  easeInOut: 'ease-in-out',
  spring: 'spring',
} as const;

export type AnimationEasing = keyof typeof AnimationEasings;

