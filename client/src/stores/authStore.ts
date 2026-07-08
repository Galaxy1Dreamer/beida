import { create } from 'zustand';
import type { User } from '../types';

interface AuthState {
  isAuthenticated: boolean;
  currentUser: User | null;
  token: string | null;
  loginStatus: 'idle' | 'loading' | 'success' | 'error';
  errorMessage: string;

  setToken: (token: string) => void;
  setUser: (user: User) => void;
  setLoginStatus: (
    status: AuthState['loginStatus'],
    errorMessage?: string
  ) => void;
  logout: () => void;
}

export const useAuthStore = create<AuthState>((set) => ({
  isAuthenticated: false,
  currentUser: null,
  token: localStorage.getItem('token'),
  loginStatus: 'idle',
  errorMessage: '',

  setToken: (token) => {
    localStorage.setItem('token', token);
    set({ token, isAuthenticated: true });
  },

  setUser: (user) => set({ currentUser: user }),

  setLoginStatus: (status, errorMessage = '') =>
    set({ loginStatus: status, errorMessage }),

  logout: () => {
    localStorage.removeItem('token');
    set({
      isAuthenticated: false,
      currentUser: null,
      token: null,
      loginStatus: 'idle',
    });
  },
}));
