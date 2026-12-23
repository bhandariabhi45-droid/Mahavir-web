import React, { createContext, useContext, useState } from 'react';
import { STORAGE_KEYS, safeParseJSON } from '../services/storage';
import {
  checkLoginThrottle,
  clearLoginThrottle,
  generateSessionToken,
  recordLoginFailure,
  recordSecurityEvent,
  sanitizeText,
  sha256Hex,
  timingSafeEqual,
} from '../services/security';

const AuthContext = createContext(null);

const ADMIN_USERNAME = 'admin';
const CREDENTIAL_SALT = 'mahavir-clinic-v1-salt';
const CREDENTIAL_HASH_HEX = 'ad9a58a3e8d9631d6587c406c4fb726ecdb64e94e22a723b93685e591aa4b271';
const SESSION_TTL_MS = 2 * 60 * 60 * 1000;

function readSession() {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEYS.ADMIN_SESSION);
    const parsed = safeParseJSON(raw, null);
    if (
      parsed &&
      parsed.authenticated === true &&
      parsed.username === ADMIN_USERNAME &&
      (!parsed.expiresAt || Date.now() < parsed.expiresAt)
    ) {
      return parsed;
    }
    if (raw) {
      window.localStorage.removeItem(STORAGE_KEYS.ADMIN_SESSION);
    }
  } catch {
    // Ignore read errors
  }
  return null;
}

export function AuthProvider({ children }) {
  const [session, setSession] = useState(() => readSession());

  const login = async (username, password) => {
    const throttle = checkLoginThrottle();
    if (throttle.blocked) {
      recordSecurityEvent('ADMIN_LOGIN_BLOCKED', 'Client throttle active after repeated failures.');
      return {
        ok: false,
        error: `Too many failed attempts. Please wait ${throttle.remainingSeconds} seconds before trying again.`,
      };
    }

    const cleanUser = sanitizeText(username, { maxLength: 64 });
    const cleanPass = String(password ?? '').slice(0, 128);

    if (!cleanUser || !cleanPass) {
      return { ok: false, error: 'Please enter both username and password.' };
    }

    const candidateHash = await sha256Hex(`${CREDENTIAL_SALT}:${cleanPass}`);
    const userOk = timingSafeEqual(cleanUser, ADMIN_USERNAME);
    const passOk = timingSafeEqual(candidateHash, CREDENTIAL_HASH_HEX);

    if (userOk && passOk) {
      clearLoginThrottle();
      const now = Date.now();
      const nextSession = {
        authenticated: true,
        username: ADMIN_USERNAME,
        role: 'Clinic Administrator',
        sessionToken: generateSessionToken(),
        loginAt: new Date(now).toISOString(),
        expiresAt: now + SESSION_TTL_MS,
      };
      try {
        window.localStorage.setItem(STORAGE_KEYS.ADMIN_SESSION, JSON.stringify(nextSession));
      } catch {
        // Proceed in memory if storage blocked
      }
      setSession(nextSession);
      recordSecurityEvent('ADMIN_LOGIN_SUCCESS', 'Authenticated admin session started.');
      return { ok: true };
    }

    const failure = recordLoginFailure();
    recordSecurityEvent('ADMIN_LOGIN_FAILED', `Invalid login attempt for username "${cleanUser}".`);
    if (failure.blocked) {
      return {
        ok: false,
        error: `Too many failed attempts. Sign-in locked for ${failure.remainingSeconds} seconds.`,
      };
    }
    return {
      ok: false,
      error: 'Invalid username or password.',
    };
  };

  const logout = () => {
    try {
      window.localStorage.removeItem(STORAGE_KEYS.ADMIN_SESSION);
    } catch {
      // Ignore
    }
    setSession(null);
    recordSecurityEvent('ADMIN_LOGOUT', 'Admin session ended.');
  };

  const isExpired = session?.expiresAt && Date.now() >= session.expiresAt;
  const activeSession = isExpired ? null : session;

  return (
    <AuthContext.Provider
      value={{
        session: activeSession,
        isAuthenticated: Boolean(activeSession?.authenticated),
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
