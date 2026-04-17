import { create } from 'zustand';
import { User } from '../types';
import { storageUtils } from '../utils/storage';
import { DUMMY_USER, STORAGE_KEYS } from '../utils/constants';

interface AuthState {
  token: string | null;
  user: User | null;
  isLoading: boolean;
  setToken: (token: string | null) => void;
  setUser: (user: User | null) => void;
  login: (user: User, token: string) => Promise<void>;
  loginWithDummy: () => Promise<void>;
  logout: () => Promise<void>;
  initializeAuth: () => Promise<void>;
}

export const useAuthStore = create<AuthState>((set) => ({
  token: null,
  user: null,
  isLoading: true,
  setToken: (token) => set({ token }),
  setUser: (user) => set({ user }),

  login: async (user, token) => {
    set({ user, token, isLoading: false });
    await storageUtils.set(STORAGE_KEYS.AUTH_TOKEN, token);
    await storageUtils.set(STORAGE_KEYS.USER_DATA, user);
  },

  loginWithDummy: async () => {
    const mockToken = 'dummy-jwt-token';
    await useAuthStore.getState().login(DUMMY_USER, mockToken);
  },

  logout: async () => {
    set({ user: null, token: null, isLoading: false });
    await storageUtils.remove(STORAGE_KEYS.AUTH_TOKEN);
    await storageUtils.remove(STORAGE_KEYS.USER_DATA);
  },

  initializeAuth: async () => {
    try {
      const token = await storageUtils.get(STORAGE_KEYS.AUTH_TOKEN);
      const user = await storageUtils.get<User>(STORAGE_KEYS.USER_DATA);
      
      if (token && user) {
        set({ token, user, isLoading: false });
      } else {
        set({ isLoading: false });
      }
    } catch (error) {
      console.error('Failed to initialize auth:', error);
      set({ isLoading: false });
    }
  },
}));
