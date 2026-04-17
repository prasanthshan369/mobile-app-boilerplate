import * as SecureStore from 'expo-secure-store';

export const storageUtils = {
  set: async (key: string, value: any) => {
    const stringValue = typeof value === 'string' ? value : JSON.stringify(value);
    await SecureStore.setItemAsync(key, stringValue);
  },
  get: async <T = string>(key: string): Promise<T | null> => {
    const value = await SecureStore.getItemAsync(key);
    if (!value) return null;
    try {
      return JSON.parse(value) as T;
    } catch {
      return value as unknown as T;
    }
  },
  remove: async (key: string) => {
    await SecureStore.deleteItemAsync(key);
  },
};
