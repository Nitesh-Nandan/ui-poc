// Font families
export const FontFamilies = {
  primary: 'System', // iOS: SF Pro, Android: Roboto
  secondary: 'System',
  mono: 'Courier',
} as const;

// Font weights
export const FontWeights = {
  thin: '100',
  extraLight: '200',
  light: '300',
  regular: '400',
  medium: '500',
  semiBold: '600',
  bold: '700',
  extraBold: '800',
  black: '900',
} as const;

export type FontFamily = keyof typeof FontFamilies;
export type FontWeight = keyof typeof FontWeights;

