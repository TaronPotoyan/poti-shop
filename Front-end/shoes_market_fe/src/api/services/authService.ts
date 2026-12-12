import { httpClient } from '@/api/httpClient';
import { getOAuthRedirectUrl } from '@/config/oauth';
import type {
  AuthResponse,
  LoginPayload,
  OAuthProvider,
  RegisterPayload,
} from '@/types/user';

export const authService = {
  login: (payload: LoginPayload) =>
    httpClient.post<AuthResponse>('/auth/login', payload),
  register: (payload: RegisterPayload) =>
    httpClient.post<AuthResponse>('/auth/register', payload),
  startOAuthLogin: (provider: OAuthProvider, redirectTo: string) => {
    window.location.assign(getOAuthRedirectUrl(provider, redirectTo));
  },
};
