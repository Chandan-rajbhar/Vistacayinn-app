import React, { createContext, useState, useEffect, useCallback } from 'react';
import {
  getStoredUser,
  loginUser,
  signupUser,
  logoutUser,
  updateUserProfile,
} from '../services/authService';

export const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => getStoredUser());
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const synced = getStoredUser();
    if (synced) setUser(synced);
  }, []);

  const login = useCallback(async (credentials) => {
    setLoading(true);
    try {
      const loggedIn = await loginUser(credentials);
      setUser(loggedIn);
      return loggedIn;
    } finally {
      setLoading(false);
    }
  }, []);

  const signup = useCallback(async (payload) => {
    setLoading(true);
    try {
      const created = await signupUser(payload);
      setUser(created);
      return created;
    } finally {
      setLoading(false);
    }
  }, []);

  const updateProfile = useCallback(async (updates) => {
    setLoading(true);
    try {
      const updated = await updateUserProfile(updates);
      setUser(updated);
      return updated;
    } finally {
      setLoading(false);
    }
  }, []);

  const logout = useCallback(() => {
    logoutUser();
    setUser(null);
  }, []);

  return (
    <AuthContext.Provider
      value={{
        user,
        isAuthenticated: Boolean(user),
        loading,
        login,
        signup,
        updateProfile,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}
