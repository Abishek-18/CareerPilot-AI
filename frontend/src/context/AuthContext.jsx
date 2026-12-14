import React, { createContext, useContext, useState, useEffect } from 'react';
import toast from 'react-hot-toast';
import authService from '../services/authService';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [token, setToken] = useState(localStorage.getItem('careerpilot_token') || null);
  const [user, setUser] = useState(
    localStorage.getItem('careerpilot_user')
      ? JSON.parse(localStorage.getItem('careerpilot_user'))
      : null
  );
  const [loading, setLoading] = useState(true);

  // Initialize & verify token on load
  useEffect(() => {
    const initAuth = async () => {
      const storedToken = localStorage.getItem('careerpilot_token');
      if (storedToken) {
        try {
          const res = await authService.getMe();
          setUser(res.user);
          localStorage.setItem('careerpilot_user', JSON.stringify(res.user));
        } catch (error) {
          console.warn('[AuthContext] Session expired or server unavailable, clearing credentials');
          logoutSilently();
        }
      }
      setLoading(false);
    };

    initAuth();
  }, []);

  const login = async (credentials) => {
    try {
      const data = await authService.login(credentials);
      setToken(data.token);
      setUser(data.user);
      localStorage.setItem('careerpilot_token', data.token);
      localStorage.setItem('careerpilot_user', JSON.stringify(data.user));
      toast.success(`Welcome back, ${data.user.name}!`);
      return data;
    } catch (error) {
      const msg = error.response?.data?.error || 'Login failed. Please check credentials.';
      toast.error(msg);
      throw error;
    }
  };

  const register = async (userData) => {
    try {
      const data = await authService.register(userData);
      setToken(data.token);
      setUser(data.user);
      localStorage.setItem('careerpilot_token', data.token);
      localStorage.setItem('careerpilot_user', JSON.stringify(data.user));
      toast.success('Registration successful! Welcome to CareerPilot.');
      return data;
    } catch (error) {
      const msg = error.response?.data?.error || 'Registration failed. Please try again.';
      toast.error(msg);
      throw error;
    }
  };

  const logout = () => {
    setToken(null);
    setUser(null);
    localStorage.removeItem('careerpilot_token');
    localStorage.removeItem('careerpilot_user');
    toast.success('Signed out successfully.');
  };

  const logoutSilently = () => {
    setToken(null);
    setUser(null);
    localStorage.removeItem('careerpilot_token');
    localStorage.removeItem('careerpilot_user');
  };

  const updateProfile = async (profileData) => {
    try {
      const data = await authService.updateProfile(profileData);
      setUser(data.user);
      localStorage.setItem('careerpilot_user', JSON.stringify(data.user));
      toast.success('Profile updated successfully!');
      return data;
    } catch (error) {
      const msg = error.response?.data?.error || 'Failed to update profile.';
      toast.error(msg);
      throw error;
    }
  };

  return (
    <AuthContext.Provider
      value={{
        token,
        user,
        loading,
        isAuthenticated: !!token && !!user,
        isAdmin: user?.role === 'admin',
        login,
        register,
        logout,
        updateProfile,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

export default AuthContext;
