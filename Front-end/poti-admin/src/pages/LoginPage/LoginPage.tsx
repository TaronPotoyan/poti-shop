import { useTranslation } from 'react-i18next';
import { type FormEvent, useState } from 'react';
import { env } from '@/config/env';
import { routes } from '@/config/routes';
import { Navigate } from 'react-router-dom';
import { Logo } from '@/components/Logo/Logo';
import { useAuthStore } from '@/store/authStore';
import { Input } from '@/components/Input/Input';
import { Button } from '@/components/Button/Button';
import { getErrorMessage } from '@/helpers/getErrorMessage';
import { useLogin } from '@/hooks/queries/useAuthMutations';
import { ThemeToggle } from '@/components/ThemeToggle/ThemeToggle';
import { LanguageSwitcher } from '@/components/LanguageSwitcher/LanguageSwitcher';

export const LoginPage = () => {
  const { t } = useTranslation();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const token = useAuthStore((state) => state.token);
  const login = useLogin();

  if (token) return <Navigate to={routes.dashboard} replace />;

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    login.mutate({ email, password });
  };

  return (
    <div className="relative flex min-h-screen items-center justify-center p-4">
      <div className="absolute top-4 right-4 flex items-center gap-1">
        <LanguageSwitcher />
        <ThemeToggle />
      </div>
      <form
        onSubmit={handleSubmit}
        className="card w-full max-w-sm animate-slide-up p-6 shadow-sm sm:p-8"
      >
        <Logo />
        <h1 className="mt-6 text-xl font-bold">{t('login.title')}</h1>
        <p className="mt-1 text-sm text-content-muted">{t('login.subtitle')}</p>
        <div className="mt-6 flex flex-col gap-4">
          <Input
            label={t('login.email')}
            type="email"
            autoComplete="username"
            required
            value={email}
            onChange={(event) => setEmail(event.target.value)}
          />
          <Input
            label={t('login.password')}
            type="password"
            autoComplete="current-password"
            required
            value={password}
            onChange={(event) => setPassword(event.target.value)}
          />
          {login.isError && (
            <p
              role="alert"
              className="rounded-xl bg-danger/10 px-3 py-2 text-sm text-danger"
            >
              {getErrorMessage(login.error)}
            </p>
          )}
          <Button
            type="submit"
            isLoading={login.isPending}
            className="mt-2 w-full"
          >
            {t('login.submit')}
          </Button>
        </div>
        {env.useMockApi && (
          <p className="mt-6 rounded-xl bg-surface-muted px-3 py-2 text-xs text-content-muted">
            {t('login.demo')}{' '}
            <span className="font-semibold text-content">admin@poti.am</span> /{' '}
            <span className="font-semibold text-content">admin1234</span>
          </p>
        )}
      </form>
    </div>
  );
};
