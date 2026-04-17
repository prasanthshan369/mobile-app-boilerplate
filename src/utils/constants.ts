export const LIVE = true;
const EXPO_URL = 'http://10.191.26.170:8000'
export const SITE_URL = LIVE ? 'https://care-sure-api-gateway.onrender.com' : 'http://localhost:3000';
export const API_BASE_URL = LIVE ? 'https://care-sure-api-gateway.onrender.com' : `${EXPO_URL}`;
export const IMAGE_BASE_URL = LIVE ? 'https://care-sure-api-gateway.onrender.com' : `${EXPO_URL}`;


export const API_ENDPOINTS = {
  // Auth
  AUTH_LOGIN: '/api/v1/auth/login',
}

export const STORAGE_KEYS = {
  AUTH_TOKEN: 'auth_token',
  USER_DATA: 'user_data',
};

export const DUMMY_USER = {
  id: 'mock-123',
  email: 'dev@example.com',
  name: 'Dev User',
  avatar: 'https://i.pravatar.cc/150?u=dev@example.com',
};
