import { env } from '@/config/env';
import { useTranslation } from 'react-i18next';
import { Input } from '@/components/Input/Input';
import { useAuthForm } from './hooks/useAuthForm';
import { Button } from '@/components/Button/Button';
import { AuthLayout } from '@/components/AuthLayout/AuthLayout';

export const LoginPage = () => {
  const { t } = useTranslation();
  const form = useAuthForm('login');

  return (
    <AuthLayout
      activeTab="login"
      onOAuthLogin={form.handleOAuthLogin}
      redirectTo={form.redirectTo}
    >
      <form
        onSubmit={form.handleSubmit}
        noValidate
        className="flex flex-col gap-5"
      >
        <Input
          label={t('auth.email')}
          type="email"
          autoComplete="email"
          value={form.email}
          onChange={(event) => form.setEmail(event.target.value)}
          error={form.fieldErrors.email}
        />
        <Input
          label={t('auth.password')}
          type="password"
          autoComplete="current-password"
          value={form.password}
          onChange={(event) => form.setPassword(event.target.value)}
          error={form.fieldErrors.password}
        />
        {form.formError && (
          <p className="bg-red-500/10 p-3 text-sm text-red-500">
            {form.formError}
          </p>
        )}
        <Button
          type="submit"
          size="lg"
          isFullWidth
          isLoading={form.isSubmitting}
        >
          {t('common.signIn')}
        </Button>
        {env.useMockApi && (
          <p className="bg-surface-muted p-3 text-center text-xs text-content-muted">
            {t('auth.demoAccount')}{' '}
            <strong className="text-content">demo@shoes.market</strong> /{' '}
            <strong className="text-content">demo1234</strong>
          </p>
        )}
      </form>
    </AuthLayout>
  );
};
