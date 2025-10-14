import React, { createContext, useContext, useState, useEffect, useMemo, ReactNode } from 'react';
import { User, AuthContextType } from '../types';
import ForumAPI from '../services/api';

const AuthContext = createContext<AuthContextType | undefined>(undefined);

interface AuthProviderProps {
  children: ReactNode;
}

export const AuthProvider: React.FC<AuthProviderProps> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  // Load user from localStorage on component mount
  useEffect(() => {
    const savedUser = localStorage.getItem('forumUser');
    if (savedUser) {
      try {
        setUser(JSON.parse(savedUser));
      } catch (error) {
        console.error('Error parsing saved user:', error);
        localStorage.removeItem('forumUser');
      }
    } else {
      // AUTO-LOGIN: Skip registration with a mock user
      const mockUser: User = {
        id: 999,
        username: 'TestUser_Dev'
      };
      setUser(mockUser);
      localStorage.setItem('forumUser', JSON.stringify(mockUser));
      console.log('Auto-logged in with mock user:', mockUser);
    }
  }, []);

  const login = async (username: string, password: string): Promise<boolean> => {
    setIsLoading(true);
    try {
      const response = await ForumAPI.login(username, password);

      if (response && response.user) {
        setUser(response.user);
        localStorage.setItem('forumUser', JSON.stringify(response.user));
        return true;
      } else {
        return false;
      }
    } catch (error) {
      console.error('Login error:', error);
      return false;
    } finally {
      setIsLoading(false);
    }
  };

  const register = async (username: string, password: string): Promise<boolean> => {
    setIsLoading(true);
    try {
      const response = await ForumAPI.createUser(username, password);

      if (response && response.success && response.user) {
        setUser(response.user);
        localStorage.setItem('forumUser', JSON.stringify(response.user));
        return true;
      } else {
        return false;
      }
    } catch (error) {
      console.error('Registration error:', error);
      return false;
    } finally {
      setIsLoading(false);
    }
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('forumUser');
  };

  const value: AuthContextType = useMemo(() => ({
    user,
    login,
    register,
    logout,
    isLoading
  }), [user, isLoading]);

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export const useAuth = (): AuthContextType => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};