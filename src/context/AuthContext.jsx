import React, { createContext, useContext, useState } from 'react';
import { STORAGE_KEYS, safeParseJSON } from '../services/storage';

const AuthContext = createContext(null);

function readSession() {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEYS.ADMIN_SESSION);
    const parsed = safeParseJSON(raw, null);
    if (parsed && parsed.authenticated === true && parsed.username === 'admin') {
      return parsed;
    }
  } catch {
    // Ignore read errors
  }
  return null;
}

export function AuthProvider({ children }) {
  const [session, setSession] = useState(() => readSession());

  const login = (username, password) => {
    const cleanUser = String(username || '').trim();
    const cleanPass = String(password || '');

    if (!cleanUser || !cleanPass) {
      return { ok: false, error: 'Please enter both username and password.' };
    }
    if (cleanUser === 'admin' && cleanPass === 'Mahavir@123') {
      const nextSession = {
        authenticated: true,
        username: 'admin',
        role: 'Clinic Administrator (Demo)',
        loginAt: new Date().toISOString(),
      };
      try {
        window.localStorage.setItem(STORAGE_KEYS.ADMIN_SESSION, JSON.stringify(nextSession));
      } catch {
        // Proceed in memory if storage blocked
      }
      setSession(nextSession);
      return { ok: true };
    }
    return {
      ok: false,
      error: 'Invalid demo credentials. Use username "admin" and password "Mahavir@123".',
    };
  };

  const logout = () => {
    try {
      window.localStorage.removeItem(STORAGE_KEYS.ADMIN_SESSION);
    } catch {
      // Ignore
    }
    setSession(null);
  };

  return (
    <AuthContext.Provider
      value={{
        session,
        isAuthenticated: Boolean(session?.authenticated),
        login,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used inside AuthProvider');
  return ctx;
}
