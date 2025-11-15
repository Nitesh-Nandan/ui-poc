import React from 'react';
import { View, Image } from 'react-native';
import { AvatarProps } from './Avatar.types';
import { createAvatarStyles } from './Avatar.styles';
import { Text } from '../Text';

export const Avatar: React.FC<AvatarProps> = ({
  source,
  size = 'medium',
  name,
  fallbackColor,
}) => {
  const styles = createAvatarStyles(size);

  const getInitials = (name?: string) => {
    if (!name) return '?';
    const parts = name.split(' ');
    if (parts.length >= 2) {
      return `${parts[0][0]}${parts[1][0]}`.toUpperCase();
    }
    return name.substring(0, 2).toUpperCase();
  };

  return (
    <View style={[styles.avatar, fallbackColor && { backgroundColor: fallbackColor }]}>
      {source ? (
        <Image source={source} style={styles.image} resizeMode="cover" />
      ) : (
        <Text style={styles.fallback}>{getInitials(name)}</Text>
      )}
    </View>
  );
};

