import { StyleSheet } from 'react-native';
import { Spacing, FontSizes, SemanticColors } from '../../../brand';

export const styles = StyleSheet.create({
  container: {
    marginBottom: Spacing.lg,
  },
  labelContainer: {
    flexDirection: 'row',
    marginBottom: Spacing.xs,
  },
  label: {
    fontSize: FontSizes.sm,
    fontWeight: '600',
    color: SemanticColors.textPrimary,
  },
  required: {
    color: SemanticColors.error,
    marginLeft: Spacing.xs,
  },
});

