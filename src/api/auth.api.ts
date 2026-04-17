import client from './client';

export const authApi = {
  login: (data: any) => client.post('/auth/login', data),
  logout: () => client.post('/auth/logout'),
};
