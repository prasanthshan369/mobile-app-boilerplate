import { authApi } from '../api/auth.api';
import { useAuthStore } from '../store/useAuthStore';

export const authService = {
  login: async (credentials: any) => {
    const response = await authApi.login(credentials);
    const { user, token } = response.data;
    await useAuthStore.getState().login(user, token);
    return response.data;
  },
  loginWithDummy: async () => {
    await useAuthStore.getState().loginWithDummy();
  },
  logout: async () => {
    try {
      await authApi.logout();
    } finally {
      await useAuthStore.getState().logout();
    }
  },
};
