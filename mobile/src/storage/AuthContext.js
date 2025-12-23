import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';
import * as authStorage from './authStorage';
import * as authApi from '../api/auth';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [status, setStatus] = useState('loading'); // loading | signedIn | signedOut
  const [token, setToken] = useState(null);
  const [user, setUser] = useState(null);

  useEffect(() => {
    let mounted = true;
    (async () => {
      try {
        const [t, u] = await Promise.all([authStorage.getToken(), authStorage.getUser()]);
        if (!mounted) return;
        setToken(t);
        setUser(u);
        setStatus(t ? 'signedIn' : 'signedOut');
      } catch {
        if (!mounted) return;
        setStatus('signedOut');
      }
    })();
    return () => {
      mounted = false;
    };
  }, []);

  const value = useMemo(
    () => ({
      status,
      token,
      user,
      async signIn({ email, password }) {
        const res = await authApi.login({ email, password });
        await Promise.all([authStorage.setToken(res.token), authStorage.setUser(res.user)]);
        setToken(res.token);
        setUser(res.user);
        setStatus('signedIn');
      },
      async signUp({ name, email, password }) {
        const res = await authApi.signup({ name, email, password });
        await Promise.all([authStorage.setToken(res.token), authStorage.setUser(res.user)]);
        setToken(res.token);
        setUser(res.user);
        setStatus('signedIn');
      },
      async signOut() {
        await authStorage.clearAuth();
        setToken(null);
        setUser(null);
        setStatus('signedOut');
      },
    }),
    [status, token, user]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
}

