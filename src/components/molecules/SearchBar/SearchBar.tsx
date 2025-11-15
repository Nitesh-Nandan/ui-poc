import React from 'react';
import { View, TextInput, TouchableOpacity } from 'react-native';
import { SearchBarProps } from './SearchBar.types';
import { styles } from './SearchBar.styles';
import { Icon } from '../../atoms';
import { SemanticColors } from '../../../brand';

export const SearchBar: React.FC<SearchBarProps> = ({
  placeholder = 'Search...',
  value,
  onChangeText,
  onSearch,
  onClear,
}) => {
  return (
    <View style={styles.container}>
      <Icon name="search" size={20} color={SemanticColors.textSecondary} />
      <TextInput
        style={styles.input}
        placeholder={placeholder}
        placeholderTextColor={SemanticColors.textTertiary}
        value={value}
        onChangeText={onChangeText}
        onSubmitEditing={onSearch}
        returnKeyType="search"
      />
      {value.length > 0 && (
        <TouchableOpacity style={styles.clearButton} onPress={onClear}>
          <Icon name="close" size={18} color={SemanticColors.textSecondary} />
        </TouchableOpacity>
      )}
    </View>
  );
};

