import { createContext, useContext, useEffect, useState } from 'react';
import { authService, preferencesService } from '../services';

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  const applyTheme = (theme) => {
    document.documentElement.classList.toggle('dark', theme === 'dark');
  };

  const checkAuth = async () => {
    try {
      const { data } = await authService.getMe();
      setUser(data.user);
      applyTheme(data.user?.preferences?.theme || 'light');
    } catch {
      setUser(null);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    checkAuth();
    const handleLogout = () => setUser(null);
    window.addEventListener('auth:logout', handleLogout);
    return () => window.removeEventListener('auth:logout', handleLogout);
  }, []);

  const signup = async (formData) => {
    const { data } = await authService.signup(formData);
    setUser(data.user);
    applyTheme(data.user?.preferences?.theme || 'light');
    return data;
  };

  const login = async (formData) => {
    const { data } = await authService.login(formData);
    setUser(data.user);
    applyTheme(data.user?.preferences?.theme || 'light');
    return data;
  };

  const logout = async () => {
    await authService.logout();
    setUser(null);
    applyTheme('light');
  };

  const updateUser = (updated) => {
    setUser((prev) => ({ ...prev, ...updated }));
  };

  const updatePreferences = async (prefs) => {
    const { data } = await preferencesService.update(prefs);
    setUser((prev) => ({ ...prev, preferences: data.data }));
    if (prefs.theme) applyTheme(prefs.theme);
    if (prefs.language) localStorage.setItem('language', prefs.language);
    return data;
  };

  return (
    <AuthContext.Provider
      value={{ user, loading, signup, login, logout, updateUser, updatePreferences, isAuthenticated: !!user }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) throw new Error('useAuth must be used within AuthProvider');
  return context;
};
