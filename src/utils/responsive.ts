import { Dimensions } from 'react-native';

const { width, height } = Dimensions.get('window');

// Breakpoints
export const BREAKPOINTS = {
  small: 360,
  medium: 768,
  large: 1024,
} as const;

// Get device size
export const getDeviceSize = () => {
  if (width < BREAKPOINTS.small) {
    return 'xs';
  }
  if (width < BREAKPOINTS.medium) {
    return 'small';
  }
  if (width < BREAKPOINTS.large) {
    return 'medium';
  }
  return 'large';
};

// Check if tablet
export const isTablet = () => {
  return width >= BREAKPOINTS.medium;
};

// Get responsive value
export const getResponsiveValue = <T>(values: {
  xs?: T;
  small?: T;
  medium?: T;
  large?: T;
  default: T;
}): T => {
  const size = getDeviceSize();
  return values[size] || values.default;
};

// Screen dimensions
export const SCREEN_WIDTH = width;
export const SCREEN_HEIGHT = height;

