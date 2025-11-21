import React from 'react';
import { Text } from 'react-native';
import { IconProps } from './Icon.types';
import { SemanticColors } from '../../../brand';

// Simple icon component using emoji/text (can be replaced with react-native-vector-icons)
export const Icon: React.FC<IconProps> = ({
  name,
  size = 24,
  color = SemanticColors.textPrimary
}) => {
  const iconMap: { [key: string]: string } = {
    home: '🏠',
    search: '🔍',
    user: '👤',
    briefcase: '💼',
    bell: '🔔',
    settings: '⚙️',
    logout: '🚪',
    plus: '➕',
    check: '✓',
    close: '✕',
    heart: '❤️',
    star: '⭐',
    location: '📍',
    mail: '✉️',
    phone: '📞',
    calendar: '📅',
    clock: '🕐',
    dollar: '💵',
    company: '🏢',
    candidate: '👔',
    employer: '👨‍💼',
    document: '📄',
    edit: '✏️',
    delete: '🗑️',
    filter: '🔽',
    back: '←',
    forward: '→',
    menu: '☰',
    'chevron-left': '◀',
    'chevron-right': '▶',

    refresh: '🔄',
    list: '📋',
  };


  return (
    <Text style={{ fontSize: size, color }}>
      {iconMap[name] || '❓'}
    </Text>
  );
};

