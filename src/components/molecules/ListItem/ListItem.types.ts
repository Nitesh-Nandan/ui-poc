export interface ListItemProps {
  title: string;
  subtitle?: string;
  leftIcon?: string;
  rightIcon?: string;
  onPress?: () => void;
  badge?: React.ReactNode;
  avatar?: React.ReactNode;
}

