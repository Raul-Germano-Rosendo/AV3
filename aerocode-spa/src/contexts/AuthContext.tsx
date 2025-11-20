import React, { createContext, useContext, useState, ReactNode, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

type User = {
  username: string;
  name?: string;
  role?: string;
};

type LoginResult = { success: true } | { success: false; error: 'no_user' | 'wrong_password' };

interface AuthContextType {
  user: User | null;
  login: (username: string, password: string) => Promise<LoginResult>;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const useAuth = () => {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
};

export const AuthProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const navigate = useNavigate();

  useEffect(() => {
    const stored = localStorage.getItem('currentUser');
    if (stored) setUser(JSON.parse(stored));
  }, []);

  useEffect(() => {
    if (user) localStorage.setItem('currentUser', JSON.stringify(user));
    else localStorage.removeItem('currentUser');
  }, [user]);

  const login = async (username: string, password: string): Promise<LoginResult> => {
    try {
      const resp = await fetch('http://localhost:3333/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username, password }),
      })
      const data = await resp.json();
      if (!data.success) {
        if (data.error === 'no_user') return { success: false, error: 'no_user' };
        if (data.error === 'wrong_password') return { success: false, error: 'wrong_password' };
        return { success: false, error: 'no_user' };
      }
      const u: User = { username: data.user.username, name: data.user.name, role: data.user.role };
      setUser(u);
      return { success: true };
    } catch (err) {
      console.error('Login error', err);
      return { success: false, error: 'no_user' };
    }
  };

  const logout = () => {
    setUser(null);
    navigate('/login');
  };

  return (
    <AuthContext.Provider value={{ user, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};
