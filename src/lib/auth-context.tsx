'use client';

import React, { createContext, useContext, useEffect, useState } from 'react';
import { User } from './types';
import { mockUsers } from './mock-data';

interface AuthContextType {
  user: User | null;
  login: (email: string) => boolean;
  logout: () => void;
  isLoading: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Check local storage for simulated session
    const storedUserId = localStorage.getItem('cleanpro_user_id');
    if (storedUserId) {
      const found = mockUsers.find(u => u.id === storedUserId);
      if (found) {
        setUser(found);
      } else {
        localStorage.removeItem('cleanpro_user_id');
      }
    }
    setIsLoading(false);
  }, []);

  const login = (email: string) => {
    // Simulated login: accept any email if it matches our mock users
    const found = mockUsers.find(u => u.email === email);
    if (found) {
      setUser(found);
      localStorage.setItem('cleanpro_user_id', found.id);
      return true;
    }
    // Specific hardcode for quick access demo
    if (email === 'admin') {
      const a = mockUsers.find(u => u.role === 'ADMIN');
      if (a) { setUser(a); localStorage.setItem('cleanpro_user_id', a.id); return true; }
    }
    if (email === 'supervisor') {
      const s = mockUsers.find(u => u.role === 'SUPERVISOR');
      if (s) { setUser(s); localStorage.setItem('cleanpro_user_id', s.id); return true; }
    }
    if (email === 'staf') {
      const st = mockUsers.find(u => u.role === 'STAF');
      if (st) { setUser(st); localStorage.setItem('cleanpro_user_id', st.id); return true; }
    }
    return false;
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('cleanpro_user_id');
  };

  return (
    <AuthContext.Provider value={{ user, login, logout, isLoading }}>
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
