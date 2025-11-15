import React, { createContext, useContext, useState, useEffect } from 'react';
import { User } from '../types';

interface AuthContextType {
  user: User | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  login: (email: string, password: string) => Promise<void>;
  signup: (name: string, email: string, password: string, role: 'candidate' | 'employer') => Promise<void>;
  logout: () => Promise<void>;
  updateUser: (user: Partial<User>) => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Check if user is logged in (from AsyncStorage)
    checkAuth();
  }, []);

  const checkAuth = async () => {
    try {
      // TODO: Load user from AsyncStorage
      setIsLoading(false);
    } catch (error) {
      console.error('Auth check failed:', error);
      setIsLoading(false);
    }
  };

  const login = async (email: string, password: string) => {
    try {
      // TODO: Call API
      const mockUser: User = {
        id: '1',
        email,
        name: 'John Doe',
        role: 'candidate',
        createdAt: new Date().toISOString(),
      };
      setUser(mockUser);
    } catch (error) {
      throw error;
    }
  };

  const signup = async (name: string, email: string, password: string, role: 'candidate' | 'employer') => {
    try {
      // TODO: Call API
      const mockUser: User = {
        id: '1',
        email,
        name,
        role,
        createdAt: new Date().toISOString(),
      };
      setUser(mockUser);
    } catch (error) {
      throw error;
    }
  };

  const logout = async () => {
    try {
      // TODO: Clear AsyncStorage
      setUser(null);
    } catch (error) {
      throw error;
    }
  };

  const updateUser = (updates: Partial<User>) => {
    if (user) {
      setUser({ ...user, ...updates });
    }
  };

  const value = {
    user,
    isAuthenticated: !!user,
    isLoading,
    login,
    signup,
    logout,
    updateUser,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within AuthProvider');
  }
  return context;
};

