import { StyleSheet } from 'react-native';
import { SemanticColors, BorderRadius } from '../../../brand';

const sizeMap = {
  small: 32,
  medium: 48,
  large: 64,
  xlarge: 96,
};

export const createAvatarStyles = (size: keyof typeof sizeMap) => {
  const dimension = sizeMap[size];
  
  return StyleSheet.create({
    avatar: {
      width: dimension,
      height: dimension,
      borderRadius: BorderRadius.full,
      backgroundColor: SemanticColors.backgroundSecondary,
      justifyContent: 'center',
      alignItems: 'center',
      overflow: 'hidden',
    },
    image: {
      width: '100%',
      height: '100%',
    },
    fallback: {
      color: SemanticColors.textPrimary,
      fontSize: dimension * 0.4,
      fontWeight: '600',
    },
  });
};

