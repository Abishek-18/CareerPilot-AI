import API from './api';

export const authService = {
  // Register user
  register: async (userData) => {
    const response = await API.post('/auth/register', userData);
    return response.data;
  },

  // Login user
  login: async (credentials) => {
    const response = await API.post('/auth/login', credentials);
    return response.data;
  },

  // Get current user profile
  getMe: async () => {
    const response = await API.get('/auth/me');
    return response.data;
  },

  // Update profile
updateProfile: async (profileData) => {
  const response = await API.put('/profile', profileData);
  return response.data;
},
};

export default authService;
