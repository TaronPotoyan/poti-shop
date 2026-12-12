import { env } from './env';
import { routes } from './routes';
import type { OAuthProvider } from '@/types/user';

export const oauthProviders = [
  { id: 'google', labelKey: 'auth.google', name: 'Google' },
  { id: 'facebook', labelKey: 'auth.facebook', name: 'Facebook' },
] as const satisfies { id: OAuthProvider; labelKey: string; name: string }[];

export const getOAuthRedirectUrl = (
  provider: OAuthProvider,
  redirectTo: string,
) => {
  const callbackUrl = new URL(routes.authCallback, window.location.origin);
  callbackUrl.searchParams.set('redirectTo', redirectTo);
  const params = new URLSearchParams({ callbackUrl: callbackUrl.toString() });
  return `${env.apiBaseUrl}/auth/${provider}/redirect?${params.toString()}`;
};
