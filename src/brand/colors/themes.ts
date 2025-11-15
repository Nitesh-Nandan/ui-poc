import { SemanticColors } from './semantic';
import { PrimitiveColors } from './primitives';

export const LightTheme = {
  ...SemanticColors,
  // Can override specific colors for light theme
} as const;

export const DarkTheme = {
  primary: PrimitiveColors.blue400,
  primaryLight: PrimitiveColors.blue200,
  primaryDark: PrimitiveColors.blue600,

  secondary: PrimitiveColors.green400,
  secondaryLight: PrimitiveColors.green200,
  secondaryDark: PrimitiveColors.green600,

  success: PrimitiveColors.green400,
  successLight: PrimitiveColors.green800,
  successDark: PrimitiveColors.green600,

  error: PrimitiveColors.red400,
  errorLight: PrimitiveColors.red800,
  errorDark: PrimitiveColors.red600,

  warning: PrimitiveColors.orange400,
  warningLight: PrimitiveColors.orange800,
  warningDark: PrimitiveColors.orange600,

  info: PrimitiveColors.blue400,
  infoLight: PrimitiveColors.blue800,
  infoDark: PrimitiveColors.blue600,

  background: PrimitiveColors.gray900,
  backgroundSecondary: PrimitiveColors.gray800,
  backgroundTertiary: PrimitiveColors.gray700,

  surface: PrimitiveColors.gray800,
  surfaceElevated: PrimitiveColors.gray700,

  border: PrimitiveColors.gray600,
  borderLight: PrimitiveColors.gray700,
  borderDark: PrimitiveColors.gray500,

  textPrimary: PrimitiveColors.gray50,
  textSecondary: PrimitiveColors.gray300,
  textTertiary: PrimitiveColors.gray400,
  textDisabled: PrimitiveColors.gray500,
  textOnPrimary: PrimitiveColors.white,
  textOnSecondary: PrimitiveColors.white,

  hover: PrimitiveColors.gray700,
  pressed: PrimitiveColors.gray600,
  disabled: PrimitiveColors.gray700,
  disabledText: PrimitiveColors.gray500,

  candidate: PrimitiveColors.blue400,
  candidateLight: PrimitiveColors.blue800,

  employer: PrimitiveColors.green400,
  employerLight: PrimitiveColors.green800,

  overlay: 'rgba(0, 0, 0, 0.7)',
  overlayLight: 'rgba(0, 0, 0, 0.5)',
  overlayDark: 'rgba(0, 0, 0, 0.85)',
} as const;

export type ThemeColors = typeof LightTheme | typeof DarkTheme;

