import React from 'react';
import { TouchableOpacity, View } from 'react-native';
import { ListItemProps } from './ListItem.types';
import { styles } from './ListItem.styles';
import { Text, Icon } from '../../atoms';
import { SemanticColors } from '../../../brand';

export const ListItem: React.FC<ListItemProps> = ({
  title,
  subtitle,
  leftIcon,
  rightIcon,
  onPress,
  badge,
  avatar,
}) => {
  const Container = onPress ? TouchableOpacity : View;

  return (
    <Container style={styles.container} onPress={onPress} activeOpacity={0.7}>
      {(leftIcon || avatar) && (
        <View style={styles.leftContainer}>
          {avatar || (leftIcon && <Icon name={leftIcon} size={24} />)}
        </View>
      )}
      <View style={styles.content}>
        <Text variant="bodyMedium" weight="600" style={styles.title}>
          {title}
        </Text>
        {subtitle && (
          <Text variant="bodySmall" color={SemanticColors.textSecondary}>
            {subtitle}
          </Text>
        )}
      </View>
      <View style={styles.rightContainer}>
        {badge}
        {rightIcon && <Icon name={rightIcon} size={20} color={SemanticColors.textSecondary} />}
      </View>
    </Container>
  );
};

