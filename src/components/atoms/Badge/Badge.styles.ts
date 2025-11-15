import { StyleSheet } from 'react-native';
import { SemanticColors, Spacing, BorderRadius, FontSizes } from '../../../brand';

export const styles = StyleSheet.create({
  badge: {
    paddingHorizontal: Spacing.sm,
    paddingVertical: Spacing.xs,
    borderRadius: BorderRadius.full,
    alignSelf: 'flex-start',
  },

  // Variants
  primary: {
    backgroundColor: SemanticColors.primary,
  },
  secondary: {
    backgroundColor: SemanticColors.secondary,
  },
  success: {
    backgroundColor: SemanticColors.successLight,
  },
  error: {
    backgroundColor: SemanticColors.errorLight,
  },
  warning: {
    backgroundColor: SemanticColors.warningLight,
  },
  info: {
    backgroundColor: SemanticColors.infoLight,
  },

  // Sizes
  small: {
    paddingHorizontal: Spacing.xs,
    paddingVertical: 2,
  },
  medium: {
    paddingHorizontal: Spacing.sm,
    paddingVertical: Spacing.xs,
  },
  large: {
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.sm,
  },

  // Text styles
  text: {
    fontSize: FontSizes.xs,
    fontWeight: '600',
  },
  textPrimary: {
    color: SemanticColors.textOnPrimary,
  },
  textSecondary: {
    color: SemanticColors.textOnSecondary,
  },
  textSuccess: {
    color: SemanticColors.successDark,
  },
  textError: {
    color: SemanticColors.errorDark,
  },
  textWarning: {
    color: SemanticColors.warningDark,
  },
  textInfo: {
    color: SemanticColors.infoDark,
  },

  smallText: {
    fontSize: FontSizes.xs - 2,
  },
  mediumText: {
    fontSize: FontSizes.xs,
  },
  largeText: {
    fontSize: FontSizes.sm,
  },
});

