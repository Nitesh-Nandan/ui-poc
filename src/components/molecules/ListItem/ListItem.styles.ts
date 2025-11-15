import { StyleSheet } from 'react-native';
import { SemanticColors, Spacing, BorderRadius } from '../../../brand';

export const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: Spacing.md,
    backgroundColor: SemanticColors.surface,
    borderRadius: BorderRadius.md,
    marginBottom: Spacing.sm,
  },
  leftContainer: {
    marginRight: Spacing.md,
  },
  content: {
    flex: 1,
  },
  title: {
    marginBottom: Spacing.xs,
  },
  rightContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.sm,
  },
});

