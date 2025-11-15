import { StyleSheet } from 'react-native';
import { SemanticColors, Spacing, BorderRadius, Shadows, FontSizes } from '../../../brand';

export const styles = StyleSheet.create({
  button: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: BorderRadius.md,
    paddingHorizontal: Spacing.lg,
    paddingVertical: Spacing.md,
    ...Shadows.sm,
  },

  // Variants
  primary: {
    backgroundColor: SemanticColors.primary,
  },
  secondary: {
    backgroundColor: SemanticColors.secondary,
  },
  outline: {
    backgroundColor: 'transparent',
    borderWidth: 2,
    borderColor: SemanticColors.primary,
  },
  ghost: {
    backgroundColor: 'transparent',
  },
  danger: {
    backgroundColor: SemanticColors.error,
  },

  // Sizes
  small: {
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.sm,
  },
  medium: {
    paddingHorizontal: Spacing.lg,
    paddingVertical: Spacing.md,
  },
  large: {
    paddingHorizontal: Spacing.xl,
    paddingVertical: Spacing.lg,
  },

  // States
  disabled: {
    backgroundColor: SemanticColors.disabled,
    opacity: 0.6,
  },

  fullWidth: {
    width: '100%',
  },

  // Text styles
  buttonText: {
    fontSize: FontSizes.md,
    fontWeight: '600',
    textAlign: 'center',
  },
  textPrimary: {
    color: SemanticColors.textOnPrimary,
  },
  textSecondary: {
    color: SemanticColors.textOnSecondary,
  },
  textOutline: {
    color: SemanticColors.primary,
  },
  textGhost: {
    color: SemanticColors.primary,
  },
  textDanger: {
    color: SemanticColors.textOnPrimary,
  },

  smallText: {
    fontSize: FontSizes.sm,
  },
  mediumText: {
    fontSize: FontSizes.md,
  },
  largeText: {
    fontSize: FontSizes.lg,
  },

  // Icon
  iconContainer: {
    marginHorizontal: Spacing.xs,
  },
});

