import React, { useState } from 'react';
import { View, TextInput } from 'react-native';
import { InputProps } from './Input.types';
import { styles } from './Input.styles';
import { Text } from '../Text';
import { SemanticColors } from '../../../brand';

export const Input: React.FC<InputProps> = ({
  label,
  error,
  leftIcon,
  rightIcon,
  variant = 'default',
  size = 'medium',
  style,
  ...props
}) => {
  const [isFocused, setIsFocused] = useState(false);

  const containerStyles = [
    styles.inputContainer,
    styles[variant],
    styles[size],
    isFocused && styles.inputContainerFocused,
    error && styles.inputContainerError,
  ];

  return (
    <View style={styles.container}>
      {label && <Text variant="labelMedium" style={styles.label}>{label}</Text>}
      <View style={containerStyles}>
        {leftIcon && <View style={styles.iconContainer}>{leftIcon}</View>}
        <TextInput
          style={[styles.input, style]}
          placeholderTextColor={SemanticColors.textTertiary}
          onFocus={() => setIsFocused(true)}
          onBlur={() => setIsFocused(false)}
          {...props}
        />
        {rightIcon && <View style={styles.iconContainer}>{rightIcon}</View>}
      </View>
      {error && <Text style={styles.error}>{error}</Text>}
    </View>
  );
};

