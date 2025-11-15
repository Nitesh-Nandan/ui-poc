// Border width values
export const BorderWidth = {
  none: 0,
  thin: 1,
  medium: 2,
  thick: 3,
  extraThick: 4,
} as const;

export type BorderWidthKey = keyof typeof BorderWidth;

