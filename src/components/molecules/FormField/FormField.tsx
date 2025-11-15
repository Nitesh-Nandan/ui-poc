import React from 'react';
import { View } from 'react-native';
import { FormFieldProps } from './FormField.types';
import { styles } from './FormField.styles';
import { Input, Text, Icon } from '../../atoms';

export const FormField: React.FC<FormFieldProps> = ({
  label,
  value,
  onChangeText,
  placeholder,
  error,
  secureTextEntry,
  required,
  leftIcon,
  rightIcon,
}) => {
  return (
    <View style={styles.container}>
      <View style={styles.labelContainer}>
        <Text style={styles.label}>{label}</Text>
        {required && <Text style={styles.required}>*</Text>}
      </View>
      <Input
        value={value}
        onChangeText={onChangeText}
        placeholder={placeholder}
        error={error}
        secureTextEntry={secureTextEntry}
        leftIcon={leftIcon ? <Icon name={leftIcon} size={20} /> : undefined}
        rightIcon={rightIcon ? <Icon name={rightIcon} size={20} /> : undefined}
      />
    </View>
  );
};

