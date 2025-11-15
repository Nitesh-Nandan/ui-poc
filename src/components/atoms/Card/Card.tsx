import React from 'react';
import { View } from 'react-native';
import { CardProps } from './Card.types';
import { styles } from './Card.styles';

export const Card: React.FC<CardProps> = ({
  variant = 'elevated',
  padding = 'medium',
  children,
  style,
  ...props
}) => {
  const cardStyles = [
    styles.card,
    styles[variant],
    styles[padding],
    style,
  ];

  return (
    <View style={cardStyles} {...props}>
      {children}
    </View>
  );
};

