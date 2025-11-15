export interface AvatarProps {
  source?: { uri: string } | number;
  size?: 'small' | 'medium' | 'large' | 'xlarge';
  name?: string;
  fallbackColor?: string;
}

