import { StyleSheet } from 'react-native';
import { SemanticColors, Spacing, BorderRadius } from '../../../brand';

export const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: SemanticColors.backgroundSecondary,
    borderRadius: BorderRadius.full,
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.sm,
    marginBottom: Spacing.md,
  },
  input: {
    flex: 1,
    marginLeft: Spacing.sm,
    color: SemanticColors.textPrimary,
  },
  clearButton: {
    padding: Spacing.xs,
  },
});

