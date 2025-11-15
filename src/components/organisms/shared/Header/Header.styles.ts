import { StyleSheet } from 'react-native';
import { SemanticColors, Spacing, Shadows } from '../../../../brand';

export const styles = StyleSheet.create({
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: Spacing.lg,
    paddingVertical: Spacing.md,
    backgroundColor: SemanticColors.surface,
    ...Shadows.sm,
  },
  backButton: {
    padding: Spacing.xs,
    marginRight: Spacing.md,
  },
  titleContainer: {
    flex: 1,
  },
  rightAction: {
    marginLeft: Spacing.md,
  },
});

