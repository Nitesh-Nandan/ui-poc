import React, { useState } from 'react';
import { View, StyleSheet } from 'react-native';
import { Button, Text } from '../../../components/atoms';
import { FormField } from '../../../components/molecules';
import { useAuth } from '../../../contexts';
import { SemanticColors, Spacing } from '../../../brand';
import { validateEmail, validatePassword } from '../../../utils';

export const LoginScreen: React.FC = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [errors, setErrors] = useState<{ email?: string; password?: string }>({});
  const [isLoading, setIsLoading] = useState(false);
  const { login } = useAuth();

  const handleLogin = async () => {
    // Validate
    const newErrors: { email?: string; password?: string } = {};
    
    if (!validateEmail(email)) {
      newErrors.email = 'Please enter a valid email';
    }
    
    if (!password) {
      newErrors.password = 'Password is required';
    }

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    setIsLoading(true);
    try {
      await login(email, password);
    } catch (error) {
      console.error('Login failed:', error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text variant="displaySmall">Welcome Back</Text>
        <Text variant="bodyLarge" color={SemanticColors.textSecondary}>
          Sign in to continue
        </Text>
      </View>

      <View style={styles.form}>
        <FormField
          label="Email"
          value={email}
          onChangeText={setEmail}
          placeholder="your.email@example.com"
          error={errors.email}
          leftIcon="mail"
          required
        />

        <FormField
          label="Password"
          value={password}
          onChangeText={setPassword}
          placeholder="Enter your password"
          error={errors.password}
          secureTextEntry
          leftIcon="lock"
          required
        />

        <Button
          variant="primary"
          size="large"
          fullWidth
          onPress={handleLogin}
          loading={isLoading}
        >
          Sign In
        </Button>

        <View style={styles.footer}>
          <Text variant="bodySmall" color={SemanticColors.textSecondary}>
            Don't have an account?{' '}
          </Text>
          <Text variant="bodySmall" color={SemanticColors.primary} weight="600">
            Sign Up
          </Text>
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: SemanticColors.background,
    padding: Spacing.xl,
    justifyContent: 'center',
  },
  header: {
    marginBottom: Spacing['3xl'],
    gap: Spacing.sm,
  },
  form: {
    gap: Spacing.md,
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginTop: Spacing.lg,
  },
});

