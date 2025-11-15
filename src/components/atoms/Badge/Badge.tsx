import React from 'react';
import { View } from 'react-native';
import { BadgeProps } from './Badge.types';
import { styles } from './Badge.styles';
import { Text } from '../Text';

export const Badge: React.FC<BadgeProps> = ({
  variant = 'primary',
  size = 'medium',
  children,
}) => {
  const badgeStyles = [
    styles.badge,
    styles[variant],
    styles[size],
  ];

  const textStyles = [
    styles.text,
    styles[`text${variant.charAt(0).toUpperCase() + variant.slice(1)}` as keyof typeof styles],
    styles[`${size}Text` as keyof typeof styles],
  ];

  return (
    <View style={badgeStyles}>
      <Text style={textStyles}>{children}</Text>
    </View>
  );
};

