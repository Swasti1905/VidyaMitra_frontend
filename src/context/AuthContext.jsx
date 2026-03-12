import { createContext, useEffect, useState } from 'react';

import { loginUser, registerUser } from '../services/authService';
import { clearSession, getStoredToken, getStoredUser, persistSession } from '../utils/storage';

export const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(getStoredUser());
  const [token, setToken] = useState(getStoredToken());
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!token) {
      setUser(null);
    }
  }, [token]);

  async function login(payload) {
    setLoading(true);
    try {
      const data = await loginUser(payload);
      persistSession(data.access_token, data.user);
      setToken(data.access_token);
      setUser(data.user);
      return data.user;
    } finally {
      setLoading(false);
    }
  }

  async function signup(payload) {
    setLoading(true);
    try {
      await registerUser(payload);
      return login({ email: payload.email, password: payload.password });
    } finally {
      setLoading(false);
    }
  }

  function logout() {
    clearSession();
    setToken(null);
    setUser(null);
  }

  return (
    <AuthContext.Provider value={{ user, token, loading, login, signup, logout, isAuthenticated: Boolean(token) }}>
      {children}
    </AuthContext.Provider>
  );
}
