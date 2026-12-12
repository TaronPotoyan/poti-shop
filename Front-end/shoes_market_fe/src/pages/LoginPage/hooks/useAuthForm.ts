import { i18n } from '@/i18n/i18n';
import { env } from '@/config/env';
import { routes } from '@/config/routes';
import { showToast } from '@/store/toastStore';
import { oauthProviders } from '@/config/oauth';
import { type FormEvent, useState } from 'react';
import type { OAuthProvider } from '@/types/user';
import { authService } from '@/api/services/authService';
import { useLocation, useNavigate } from 'react-router-dom';
import { getErrorMessage } from '@/helpers/getErrorMessage';
import { isValidEmail, validatePassword } from '@/helpers/validators';
import { useLogin, useRegister } from '@/hooks/queries/useAuthMutations';

type AuthMode = 'login' | 'register';

export const useAuthForm = (mode: AuthMode) => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [fieldErrors, setFieldErrors] = useState<{
    email?: string;
    password?: string;
  }>({});
  const [formError, setFormError] = useState<string | null>(null);
  const login = useLogin();
  const register = useRegister();
  const navigate = useNavigate();
  const location = useLocation();
  const redirectTo =
    (location.state as { from?: string } | null)?.from ?? routes.home;

  const validate = () => {
    const errors: typeof fieldErrors = {};
    if (!isValidEmail(email)) errors.email = i18n.t('validation.email');
    const passwordError =
      mode === 'register'
        ? validatePassword(password)
        : password
          ? null
          : i18n.t('validation.passwordRequired');
    if (passwordError) errors.password = passwordError;
    setFieldErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleSuccess = () => {
    showToast(
      mode === 'login'
        ? i18n.t('auth.welcomeBack')
        : i18n.t('auth.accountCreated'),
    );
    navigate(redirectTo, { replace: true });
  };

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    setFormError(null);
    if (!validate()) return;
    const options = {
      onSuccess: handleSuccess,
      onError: (error: Error) => setFormError(getErrorMessage(error)),
    };
    if (mode === 'login') login.mutate({ email, password }, options);
    else register.mutate({ name, email, password }, options);
  };

  const handleOAuthLogin = (provider: OAuthProvider) => {
    if (env.useMockApi) {
      const providerName =
        oauthProviders.find((oauthProvider) => oauthProvider.id === provider)
          ?.name ?? provider;
      showToast(i18n.t('auth.oauthSoon', { provider: providerName }), 'info');
      return;
    }
    authService.startOAuthLogin(provider, redirectTo);
  };

  return {
    name,
    setName,
    email,
    setEmail,
    password,
    setPassword,
    fieldErrors,
    formError,
    handleSubmit,
    handleOAuthLogin,
    redirectTo,
    isSubmitting: login.isPending || register.isPending,
  };
};
