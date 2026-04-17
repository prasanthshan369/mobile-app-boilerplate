import { useState } from 'react';
import { authService } from '../services/auth.service';

export const useAuth = () => {
  const [loading, setLoading] = useState(false);

  const login = async (credentials: any) => {
    setLoading(true);
    try {
      return await authService.login(credentials);
    } finally {
      setLoading(false);
    }
  };

  return { login, loading };
};
