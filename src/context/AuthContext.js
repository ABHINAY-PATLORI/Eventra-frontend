import React, { createContext, useContext, useEffect, useState } from 'react';
import { AUTH_EXPIRED_EVENT } from '../services/api';
import { authService } from '../services/authService';
import { clearStoredAuth, getDefaultRedirectForRole, getStoredAuth, persistAuth } from '../utils/helpers';

const AuthContext = createContext(null);

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) throw new Error('useAuth must be used within an AuthProvider');
  return context;
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const stored = getStoredAuth();
    if (stored?.token && stored?.user) {
      setToken(stored.token);
      setUser(stored.user);
    }

    const handleUnauthorized = () => {
      clearStoredAuth();
      setToken(null);
      setUser(null);
    };

    window.addEventListener(AUTH_EXPIRED_EVENT, handleUnauthorized);
    setLoading(false);
    return () => window.removeEventListener(AUTH_EXPIRED_EVENT, handleUnauthorized);
  }, []);

  const login = async (email, password) => {
    const response = await authService.login(email, password);
    persistAuth(response.token, response.user);
    setToken(response.token);
    setUser(response.user);
    return { ...response, redirectTo: getDefaultRedirectForRole(response.user?.role) };
  };

  const register = async (payload) => {
    const response = await authService.register(payload);
    return { ...response, redirectTo: '/verify-otp' };
  };

  const logout = () => {
    clearStoredAuth();
    setToken(null);
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, token, loading, isAuthenticated: Boolean(token && user), login, register, logout }}>
      {children}
    </AuthContext.Provider>
  );
};
