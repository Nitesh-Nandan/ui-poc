export interface FormFieldProps {
  label: string;
  value: string;
  onChangeText: (text: string) => void;
  placeholder?: string;
  error?: string;
  secureTextEntry?: boolean;
  required?: boolean;
  leftIcon?: string;
  rightIcon?: string;
}

