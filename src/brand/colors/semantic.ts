import { PrimitiveColors } from './primitives';

// Semantic colors - meaningful names mapped to primitives
export const SemanticColors = {
  // Primary brand color
  primary: PrimitiveColors.blue500,
  primaryLight: PrimitiveColors.blue300,
  primaryDark: PrimitiveColors.blue700,

  // Secondary brand color
  secondary: PrimitiveColors.green500,
  secondaryLight: PrimitiveColors.green300,
  secondaryDark: PrimitiveColors.green700,

  // Status colors
  success: PrimitiveColors.green500,
  successLight: PrimitiveColors.green100,
  successDark: PrimitiveColors.green700,

  error: PrimitiveColors.red500,
  errorLight: PrimitiveColors.red100,
  errorDark: PrimitiveColors.red700,

  warning: PrimitiveColors.orange500,
  warningLight: PrimitiveColors.orange100,
  warningDark: PrimitiveColors.orange700,

  info: PrimitiveColors.blue500,
  infoLight: PrimitiveColors.blue100,
  infoDark: PrimitiveColors.blue700,

  // Background colors
  background: PrimitiveColors.white,
  backgroundSecondary: PrimitiveColors.gray50,
  backgroundTertiary: PrimitiveColors.gray100,

  // Surface colors
  surface: PrimitiveColors.white,
  surfaceElevated: PrimitiveColors.white,

  // Border colors
  border: PrimitiveColors.gray300,
  borderLight: PrimitiveColors.gray200,
  borderDark: PrimitiveColors.gray400,

  // Text colors
  textPrimary: PrimitiveColors.gray900,
  textSecondary: PrimitiveColors.gray600,
  textTertiary: PrimitiveColors.gray500,
  textDisabled: PrimitiveColors.gray400,
  textOnPrimary: PrimitiveColors.white,
  textOnSecondary: PrimitiveColors.white,

  // Interactive states
  hover: PrimitiveColors.gray100,
  pressed: PrimitiveColors.gray200,
  disabled: PrimitiveColors.gray300,
  disabledText: PrimitiveColors.gray400,

  // Role-specific colors
  candidate: PrimitiveColors.blue500,
  candidateLight: PrimitiveColors.blue100,

  employer: PrimitiveColors.green500,
  employerLight: PrimitiveColors.green100,

  // Overlay colors
  overlay: 'rgba(0, 0, 0, 0.5)',
  overlayLight: 'rgba(0, 0, 0, 0.3)',
  overlayDark: 'rgba(0, 0, 0, 0.7)',
} as const;

export type SemanticColor = keyof typeof SemanticColors;

