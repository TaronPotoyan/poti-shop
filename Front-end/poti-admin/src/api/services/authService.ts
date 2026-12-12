import { httpClient } from '../httpClient';
import type { AdminSession, LoginPayload } from '@/types/user';

export const authService = {
  login: (payload: LoginPayload) =>
    httpClient.post<AdminSession>('/admin/auth/login', payload),
  getMe: () => httpClient.get<AdminSession['admin']>('/admin/auth/me'),
};
