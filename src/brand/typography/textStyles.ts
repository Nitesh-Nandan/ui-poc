import { FontFamilies, FontWeights } from './fonts';
import { FontSizes, LineHeights, LetterSpacing } from './scales';

// Predefined text styles
export const TextStyles = {
  // Display styles (large headings)
  displayLarge: {
    fontFamily: FontFamilies.primary,
    fontSize: FontSizes['5xl'],
    lineHeight: LineHeights['5xl'],
    fontWeight: FontWeights.bold,
    letterSpacing: LetterSpacing.tight,
  },
  displayMedium: {
    fontFamily: FontFamilies.primary,
    fontSize: FontSizes['4xl'],
    lineHeight: LineHeights['4xl'],
    fontWeight: FontWeights.bold,
    letterSpacing: LetterSpacing.tight,
  },
  displaySmall: {
    fontFamily: FontFamilies.primary,
    fontSize: FontSizes['3xl'],
    lineHeight: LineHeights['3xl'],
    fontWeight: FontWeights.semiBold,
    letterSpacing: LetterSpacing.normal,
  },

  // Heading styles
  h1: {
    fontFamily: FontFamilies.primary,
    fontSize: FontSizes['3xl'],
    lineHeight: LineHeights['3xl'],
    fontWeight: FontWeights.bold,
    letterSpacing: LetterSpacing.tight,
  },
  h2: {
    fontFamily: FontFamilies.primary,
    fontSize: FontSizes['2xl'],
    lineHeight: LineHeights['2xl'],
    fontWeight: FontWeights.bold,
    letterSpacing: LetterSpacing.normal,
  },
  h3: {
    fontFamily: FontFamilies.primary,
    fontSize: FontSizes.xl,
    lineHeight: LineHeights.xl,
    fontWeight: FontWeights.semiBold,
    letterSpacing: LetterSpacing.normal,
  },
  h4: {
    fontFamily: FontFamilies.primary,
    fontSize: FontSizes.lg,
    lineHeight: LineHeights.lg,
    fontWeight: FontWeights.semiBold,
    letterSpacing: LetterSpacing.normal,
  },

  // Body styles
  bodyLarge: {
    fontFamily: FontFamilies.primary,
    fontSize: FontSizes.lg,
    lineHeight: LineHeights.lg,
    fontWeight: FontWeights.regular,
    letterSpacing: LetterSpacing.normal,
  },
  bodyMedium: {
    fontFamily: FontFamilies.primary,
    fontSize: FontSizes.md,
    lineHeight: LineHeights.md,
    fontWeight: FontWeights.regular,
    letterSpacing: LetterSpacing.normal,
  },
  bodySmall: {
    fontFamily: FontFamilies.primary,
    fontSize: FontSizes.sm,
    lineHeight: LineHeights.sm,
    fontWeight: FontWeights.regular,
    letterSpacing: LetterSpacing.normal,
  },

  // Label styles
  labelLarge: {
    fontFamily: FontFamilies.primary,
    fontSize: FontSizes.md,
    lineHeight: LineHeights.md,
    fontWeight: FontWeights.medium,
    letterSpacing: LetterSpacing.wide,
  },
  labelMedium: {
    fontFamily: FontFamilies.primary,
    fontSize: FontSizes.sm,
    lineHeight: LineHeights.sm,
    fontWeight: FontWeights.medium,
    letterSpacing: LetterSpacing.wide,
  },
  labelSmall: {
    fontFamily: FontFamilies.primary,
    fontSize: FontSizes.xs,
    lineHeight: LineHeights.xs,
    fontWeight: FontWeights.medium,
    letterSpacing: LetterSpacing.wider,
  },

  // Caption styles
  caption: {
    fontFamily: FontFamilies.primary,
    fontSize: FontSizes.xs,
    lineHeight: LineHeights.xs,
    fontWeight: FontWeights.regular,
    letterSpacing: LetterSpacing.normal,
  },

  // Button styles
  button: {
    fontFamily: FontFamilies.primary,
    fontSize: FontSizes.md,
    lineHeight: LineHeights.md,
    fontWeight: FontWeights.semiBold,
    letterSpacing: LetterSpacing.wide,
  },

  // Code style
  code: {
    fontFamily: FontFamilies.mono,
    fontSize: FontSizes.sm,
    lineHeight: LineHeights.sm,
    fontWeight: FontWeights.regular,
    letterSpacing: LetterSpacing.normal,
  },
} as const;

export type TextStyle = keyof typeof TextStyles;

