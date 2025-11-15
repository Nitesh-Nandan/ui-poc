import React from 'react';
import { View, TouchableOpacity } from 'react-native';
import { Text, Icon } from '../../../atoms';
import { styles } from './Header.styles';
import { SemanticColors } from '../../../../brand';

export interface HeaderProps {
  title?: string;
  showBack?: boolean;
  onBack?: () => void;
  rightAction?: React.ReactNode;
}

export const Header: React.FC<HeaderProps> = ({
  title,
  showBack,
  onBack,
  rightAction,
}) => {
  return (
    <View style={styles.header}>
      {showBack && (
        <TouchableOpacity style={styles.backButton} onPress={onBack}>
          <Icon name="back" size={24} color={SemanticColors.textPrimary} />
        </TouchableOpacity>
      )}
      {title && (
        <View style={styles.titleContainer}>
          <Text variant="h3">{title}</Text>
        </View>
      )}
      {rightAction && <View style={styles.rightAction}>{rightAction}</View>}
    </View>
  );
};

