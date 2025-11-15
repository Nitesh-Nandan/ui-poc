import { StyleSheet } from 'react-native';
import { TextStyles, SemanticColors } from '../../../brand';

export const createTextStyles = () => {
  return StyleSheet.create({
    text: {
      color: SemanticColors.textPrimary,
    },
    ...Object.keys(TextStyles).reduce((acc, key) => {
      acc[key] = TextStyles[key as keyof typeof TextStyles];
      return acc;
    }, {} as any),
  });
};

export const styles = createTextStyles();

