import { i18n } from '@/i18n/i18n';
import { routes } from '@/config/routes';
import { showToast } from '@/store/toastStore';
import { useAuthStore } from '@/store/authStore';
import { useEffect, useRef, useState } from 'react';
import { userService } from '@/api/services/userService';
import { getErrorMessage } from '@/helpers/getErrorMessage';
import { useNavigate, useSearchParams } from 'react-router-dom';

const isSafeRedirect = (path: string | null): path is string =>
  Boolean(path?.startsWith('/') && !path.startsWith('//'));

export const useOAuthCallback = () => {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const setSession = useAuthStore((state) => state.setSession);
  const logout = useAuthStore((state) => state.logout);
  const [error, setError] = useState<string | null>(searchParams.get('error'));
  const hasStarted = useRef(false);

  useEffect(() => {
    if (hasStarted.current) return;
    hasStarted.current = true;
    const token = searchParams.get('token');
    const redirectParam = searchParams.get('redirectTo');
    const redirectTo = isSafeRedirect(redirectParam)
      ? redirectParam
      : routes.home;
    if (!token || searchParams.get('error')) return;

    useAuthStore.setState({ token });
    userService
      .getMe()
      .then((user) => {
        setSession(token, user);
        showToast(i18n.t('auth.welcomeName', { name: user.name }));
        navigate(redirectTo, { replace: true });
      })
      .catch((callbackError: unknown) => {
        logout();
        setError(getErrorMessage(callbackError, i18n.t('auth.callbackFailed')));
      });
  }, [searchParams, navigate, setSession, logout]);

  return {
    error:
      error ?? (searchParams.get('token') ? null : i18n.t('auth.missingToken')),
  };
};
