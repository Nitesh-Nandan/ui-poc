import { TextProps as RNTextProps } from 'react-native';
import { TextStyle } from '../../../brand';

export interface CustomTextProps extends RNTextProps {
  variant?: TextStyle;
  color?: string;
  align?: 'left' | 'center' | 'right' | 'justify';
  weight?: '300' | '400' | '500' | '600' | '700' | '800' | '900';
  children: React.ReactNode;
}

