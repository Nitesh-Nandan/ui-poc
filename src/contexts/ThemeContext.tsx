import React, { createContext, useContext, useState, useEffect } from 'react';
import { LightTheme, DarkTheme, ThemeColors } from '../brand';

type ThemeMode = 'light' | 'dark';

interface ThemeContextType {
  theme: ThemeColors;
  themeMode: ThemeMode;
  toggleTheme: () => void;
  setTheme: (mode: ThemeMode) => void;
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

export const ThemeProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [themeMode, setThemeMode] = useState<ThemeMode>('light');
  const [theme, setThemeState] = useState<ThemeColors>(LightTheme);

  useEffect(() => {
    // Load theme preference from AsyncStorage
    loadThemePreference();
  }, []);

  const loadThemePreference = async () => {
    try {
      // TODO: Load from AsyncStorage
      const savedTheme = 'light'; // Mock
      if (savedTheme) {
        setThemeMode(savedTheme as ThemeMode);
        setThemeState(savedTheme === 'dark' ? DarkTheme : LightTheme);
      }
    } catch (error) {
      console.error('Failed to load theme:', error);
    }
  };

  const toggleTheme = () => {
    const newMode = themeMode === 'light' ? 'dark' : 'light';
    setTheme(newMode);
  };

  const setTheme = (mode: ThemeMode) => {
    setThemeMode(mode);
    setThemeState(mode === 'dark' ? DarkTheme : LightTheme);
    // TODO: Save to AsyncStorage
  };

  const value = {
    theme,
    themeMode,
    toggleTheme,
    setTheme,
  };

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
};

export const useTheme = () => {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('useTheme must be used within ThemeProvider');
  }
  return context;
};

