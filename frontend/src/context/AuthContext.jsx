import React, { createContext, useContext, useState, useEffect } from 'react';
import api from '../services/api';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const initializeAuth = async () => {
      const storedToken = localStorage.getItem('rj_token');
      const storedUser = localStorage.getItem('rj_user');

      if (storedToken && storedUser) {
        try {
          setUser(JSON.parse(storedUser));
          // Refresh profile data from backend
          const res = await api.get('/auth/profile');
          if (res.data?.success && res.data?.user) {
            setUser(res.data.user);
            localStorage.setItem('rj_user', JSON.stringify(res.data.user));
          }
        } catch (err) {
          console.warn('Session verification failed, cleared stored user');
          localStorage.removeItem('rj_token');
          localStorage.removeItem('rj_user');
          setUser(null);
        }
      }
      setLoading(false);
    };

    initializeAuth();
  }, []);

  const login = async (email, password) => {
    const res = await api.post('/auth/login', { email, password });
    if (res.data?.success) {
      const { token, user: userData } = res.data;
      localStorage.setItem('rj_token', token);
      localStorage.setItem('rj_user', JSON.stringify(userData));
      setUser(userData);
      return { success: true, user: userData };
    }
    return { success: false, message: res.data?.message || 'Login failed' };
  };

  const register = async (userData) => {
    const res = await api.post('/auth/register', userData);
    if (res.data?.success) {
      const { token, user: newUser } = res.data;
      localStorage.setItem('rj_token', token);
      localStorage.setItem('rj_user', JSON.stringify(newUser));
      setUser(newUser);
      return { success: true, user: newUser };
    }
    return { success: false, message: res.data?.message || 'Registration failed' };
  };

  const logout = () => {
    localStorage.removeItem('rj_token');
    localStorage.removeItem('rj_user');
    setUser(null);
  };

  const updateProfile = async (profileData) => {
    const res = await api.put('/auth/profile', profileData);
    if (res.data?.success) {
      setUser(res.data.user);
      localStorage.setItem('rj_user', JSON.stringify(res.data.user));
      return { success: true };
    }
    return { success: false, message: res.data?.message };
  };

  const addAddress = async (addressData) => {
    const res = await api.post('/auth/address', addressData);
    if (res.data?.success) {
      setUser((prev) => ({ ...prev, addresses: res.data.addresses }));
      return { success: true };
    }
    return { success: false };
  };

  const deleteAddress = async (addressId) => {
    const res = await api.delete(`/auth/address/${addressId}`);
    if (res.data?.success) {
      setUser((prev) => ({ ...prev, addresses: res.data.addresses }));
      return { success: true };
    }
    return { success: false };
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        loading,
        isAuthenticated: !!user,
        isAdmin: user?.role === 'admin',
        login,
        register,
        logout,
        updateProfile,
        addAddress,
        deleteAddress,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
