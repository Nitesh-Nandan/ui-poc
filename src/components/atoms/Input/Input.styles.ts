import { StyleSheet } from 'react-native';
import { SemanticColors, Spacing, BorderRadius, BorderWidth, FontSizes } from '../../../brand';

export const styles = StyleSheet.create({
  container: {
    marginBottom: Spacing.md,
  },
  label: {
    fontSize: FontSizes.sm,
    fontWeight: '500',
    color: SemanticColors.textPrimary,
    marginBottom: Spacing.xs,
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: BorderRadius.md,
    borderWidth: BorderWidth.thin,
    borderColor: SemanticColors.border,
    backgroundColor: SemanticColors.background,
  },
  inputContainerFocused: {
    borderColor: SemanticColors.primary,
    borderWidth: BorderWidth.medium,
  },
  inputContainerError: {
    borderColor: SemanticColors.error,
  },

  // Variants
  default: {
    backgroundColor: SemanticColors.background,
  },
  outlined: {
    backgroundColor: 'transparent',
  },
  filled: {
    backgroundColor: SemanticColors.backgroundSecondary,
  },

  input: {
    flex: 1,
    fontSize: FontSizes.md,
    color: SemanticColors.textPrimary,
    paddingHorizontal: Spacing.md,
  },

  // Sizes
  small: {
    paddingVertical: Spacing.sm,
  },
  medium: {
    paddingVertical: Spacing.md,
  },
  large: {
    paddingVertical: Spacing.lg,
  },

  iconContainer: {
    paddingHorizontal: Spacing.sm,
  },

  error: {
    fontSize: FontSizes.xs,
    color: SemanticColors.error,
    marginTop: Spacing.xs,
  },
});

