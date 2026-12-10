import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import toast from 'react-hot-toast';
import { authApi } from '../api/endpoints';
import { TOKEN_KEY, USER_KEY } from '../api/axios';
const AuthContext = createContext(null);
const readStoredUser = () => {
  try {
    return JSON.parse(localStorage.getItem(USER_KEY)) || null;
  } catch {
    return null;
  }
};
export function AuthProvider({
  children
}) {
  const [user, setUser] = useState(readStoredUser);
  const [loading, setLoading] = useState(Boolean(localStorage.getItem(TOKEN_KEY)));
  const persist = useCallback((nextUser, token) => {
    if (token) localStorage.setItem(TOKEN_KEY, token);
    localStorage.setItem(USER_KEY, JSON.stringify(nextUser));
    setUser(nextUser);
  }, []);
  const clear = useCallback(() => {
    localStorage.removeItem(TOKEN_KEY);
    localStorage.removeItem(USER_KEY);
    setUser(null);
  }, []);
  useEffect(() => {
    if (!localStorage.getItem(TOKEN_KEY)) return;
    authApi.me().then(res => persist(res.data.user)).catch(() => clear()).finally(() => setLoading(false));
  }, [persist, clear]);
  useEffect(() => {
    const onForcedLogout = event => {
      setUser(null);
      toast.error(event.detail || 'Your session has ended. Please log in again.', {
        id: 'session'
      });
    };
    window.addEventListener('auth:logout', onForcedLogout);
    return () => window.removeEventListener('auth:logout', onForcedLogout);
  }, []);
  const login = useCallback(async credentials => {
    const res = await authApi.login(credentials);
    persist(res.data.user, res.data.token);
    return res;
  }, [persist]);
  const register = useCallback(async payload => {
    const res = await authApi.register(payload);
    persist(res.data.user, res.data.token);
    return res;
  }, [persist]);
  const logout = useCallback(() => {
    clear();
    toast.success('You have been logged out');
  }, [clear]);
  const value = useMemo(() => ({
    user,
    loading,
    isAuthenticated: Boolean(user),
    isAdmin: user?.role === 'admin',
    login,
    register,
    logout
  }), [user, loading, login, register, logout]);
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}
export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used inside <AuthProvider>');
  return ctx;
}
