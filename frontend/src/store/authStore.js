import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import api from '../api/axios';
import toast from 'react-hot-toast';

const useAuthStore = create(
  persist(
    (set, get) => ({
      user: null,
      token: null,
      isLoading: false,

      register: async (data) => {
        set({ isLoading: true });
        try {
          const res = await api.post('/auth/register', data);
          set({ user: res.data.user, token: res.data.token, isLoading: false });
          api.defaults.headers.common['Authorization'] = `Bearer ${res.data.token}`;
          toast.success(`Welcome to Rajeshahi, ${res.data.user.name}!`);
          return true;
        } catch (err) {
          set({ isLoading: false });
          toast.error(err.response?.data?.message || 'Registration failed');
          return false;
        }
      },

      login: async (data) => {
        set({ isLoading: true });
        try {
          const res = await api.post('/auth/login', data);
          set({ user: res.data.user, token: res.data.token, isLoading: false });
          api.defaults.headers.common['Authorization'] = `Bearer ${res.data.token}`;
          toast.success(`Welcome back, ${res.data.user.name}!`);
          return true;
        } catch (err) {
          set({ isLoading: false });
          toast.error(err.response?.data?.message || 'Login failed');
          return false;
        }
      },

      logout: () => {
        set({ user: null, token: null });
        delete api.defaults.headers.common['Authorization'];
        toast.success('Logged out successfully');
      },

      updateProfile: async (data) => {
        try {
          const res = await api.put('/auth/profile', data);
          set({ user: res.data.user });
          toast.success('Profile updated');
          return true;
        } catch (err) {
          toast.error(err.response?.data?.message || 'Update failed');
          return false;
        }
      },

      isAdmin: () => get().user?.role === 'admin',
      isAuthenticated: () => !!get().token,
    }),
    {
      name: 'rajeshahi-auth',
      partialize: (state) => ({ user: state.user, token: state.token }),
    }
  )
);

export default useAuthStore;
