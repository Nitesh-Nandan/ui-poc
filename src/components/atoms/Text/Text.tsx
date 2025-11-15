import React from 'react';
import { Text as RNText } from 'react-native';
import { CustomTextProps } from './Text.types';
import { styles } from './Text.styles';

export const Text: React.FC<CustomTextProps> = ({
  variant = 'bodyMedium',
  color,
  align,
  weight,
  children,
  style,
  ...props
}) => {
  const textStyle = [
    styles.text,
    styles[variant],
    color && { color },
    align && { textAlign: align },
    weight && { fontWeight: weight },
    style,
  ];

  return (
    <RNText style={textStyle} {...props}>
      {children}
    </RNText>
  );
};

