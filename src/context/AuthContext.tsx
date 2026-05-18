/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { createContext, useContext, useState, ReactNode } from 'react';
import { User } from '../types';

interface AuthContextType {
  user: User | null;
  isAdmin: boolean;
  login: (role: 'admin' | 'parent') => void;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  // In a real app, this would be hooked up to Firebase Auth
  const [user, setUser] = useState<User | null>(null);

  const login = (role: 'admin' | 'parent') => {
    setUser({
      uid: '123',
      role,
      name: role === 'admin' ? 'Headmaster' : 'Guest Parent'
    });
  };

  const logout = () => setUser(null);

  const value = {
    user,
    isAdmin: user?.role === 'admin',
    login,
    logout
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}
