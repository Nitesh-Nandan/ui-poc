// Spacing scale - consistent spacing values
export const Spacing = {
  none: 0,
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 20,
  '2xl': 24,
  '3xl': 32,
  '4xl': 40,
  '5xl': 48,
  '6xl': 64,
  '7xl': 80,
  '8xl': 96,
} as const;

// Specific spacing types
export const Padding = {
  ...Spacing,
  screenHorizontal: Spacing.lg,
  screenVertical: Spacing.lg,
  cardHorizontal: Spacing.md,
  cardVertical: Spacing.md,
  inputHorizontal: Spacing.md,
  inputVertical: Spacing.sm,
} as const;

export const Margin = {
  ...Spacing,
} as const;

export const Gap = {
  ...Spacing,
} as const;

export type SpacingKey = keyof typeof Spacing;
export type PaddingKey = keyof typeof Padding;
export type MarginKey = keyof typeof Margin;
export type GapKey = keyof typeof Gap;

