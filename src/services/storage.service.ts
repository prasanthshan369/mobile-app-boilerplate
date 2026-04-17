import { storageUtils } from '../utils/storage';

export const storageService = {
  getToken: () => storageUtils.get('token'),
  setToken: (token: string) => storageUtils.set('token', token),
  removeToken: () => storageUtils.remove('token'),
};
