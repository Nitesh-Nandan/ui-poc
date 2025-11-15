// Border radius values
export const BorderRadius = {
  none: 0,
  xs: 2,
  sm: 4,
  md: 8,
  lg: 12,
  xl: 16,
  '2xl': 20,
  '3xl': 24,
  full: 9999, // Fully rounded (pill shape)
} as const;

// Component-specific radius
export const ComponentRadius = {
  button: BorderRadius.md,
  input: BorderRadius.md,
  card: BorderRadius.lg,
  badge: BorderRadius.full,
  avatar: BorderRadius.full,
  modal: BorderRadius.xl,
  bottomSheet: BorderRadius['2xl'],
} as const;

export type BorderRadiusKey = keyof typeof BorderRadius;
export type ComponentRadiusKey = keyof typeof ComponentRadius;

