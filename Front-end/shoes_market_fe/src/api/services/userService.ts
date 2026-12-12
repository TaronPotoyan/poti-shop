import { httpClient } from '@/api/httpClient';
import type {
  ChangeEmailPayload,
  ChangePasswordPayload,
  User,
} from '@/types/user';

export const userService = {
  getMe: () => httpClient.get<User>('/users/me'),
  changeEmail: (payload: ChangeEmailPayload) =>
    httpClient.patch<User>('/users/me/email', payload),
  changePassword: (payload: ChangePasswordPayload) =>
    httpClient.patch<User>('/users/me/password', payload),
  updateProfile: (payload: { name?: string; avatarUrl?: string }) =>
    httpClient.patch<User>('/users/me/profile', payload),
  topUpBalance: (amount: number) =>
    httpClient.post<User>('/users/me/balance/top-up', { amount }),
};
