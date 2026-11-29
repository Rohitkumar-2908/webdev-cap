import { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { api, clearSession, getToken, post, saveSession, storedUser } from '../services/api';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(storedUser());
  const [loading, setLoading] = useState(Boolean(getToken()));
  const [notice, setNotice] = useState('');

  useEffect(() => {
    if (!getToken()) { setLoading(false); return; }
    api('/auth/me').then((result) => { setUser(result.user); saveSession({ user: result.user }); }).catch(() => { clearSession(); setUser(null); }).finally(() => setLoading(false));
  }, []);

  async function login(credentials) {
    const result = await post('/auth/login', credentials);
    saveSession(result); setUser(result.user); setNotice(''); return result.user;
  }
  async function register(credentials) {
    const result = await post('/auth/register', credentials);
    saveSession(result); setUser(result.user); setNotice(''); return result.user;
  }
  async function logout() {
    try { if (getToken()) await post('/auth/logout', {}); } finally { clearSession(); setUser(null); }
  }
  const value = useMemo(() => ({ user, loading, notice, setNotice, login, register, logout }), [user, loading, notice]);
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() { return useContext(AuthContext); }
