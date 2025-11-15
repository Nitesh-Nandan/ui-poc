import { StyleSheet } from 'react-native';
import { SemanticColors, Spacing, BorderRadius, BorderWidth, Shadows } from '../../../brand';

export const styles = StyleSheet.create({
  card: {
    borderRadius: BorderRadius.lg,
    backgroundColor: SemanticColors.surface,
    marginBottom: Spacing.md,
  },

  // Variants
  elevated: {
    ...Shadows.md,
  },
  outlined: {
    borderWidth: BorderWidth.thin,
    borderColor: SemanticColors.border,
  },
  filled: {
    backgroundColor: SemanticColors.backgroundSecondary,
  },

  // Padding
  none: {
    padding: 0,
  },
  small: {
    padding: Spacing.sm,
  },
  medium: {
    padding: Spacing.md,
  },
  large: {
    padding: Spacing.lg,
  },
});

