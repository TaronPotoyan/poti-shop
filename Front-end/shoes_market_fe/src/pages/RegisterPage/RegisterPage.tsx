import { brand } from '@/config/brand';
import { useTranslation } from 'react-i18next';
import { Input } from '@/components/Input/Input';
import { Button } from '@/components/Button/Button';
import { AuthLayout } from '@/components/AuthLayout/AuthLayout';
import { useAuthForm } from '@/pages/LoginPage/hooks/useAuthForm';

export const RegisterPage = () => {
  const { t } = useTranslation();
  const form = useAuthForm('register');

  return (
    <AuthLayout
      activeTab="register"
      onOAuthLogin={form.handleOAuthLogin}
      redirectTo={form.redirectTo}
    >
      <form
        onSubmit={form.handleSubmit}
        noValidate
        className="flex flex-col gap-5"
      >
        <Input
          label={t('auth.name')}
          autoComplete="name"
          value={form.name}
          onChange={(event) => form.setName(event.target.value)}
        />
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
          autoComplete="new-password"
          value={form.password}
          onChange={(event) => form.setPassword(event.target.value)}
          error={form.fieldErrors.password}
          hint={t('profile.passwordHint')}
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
          {t('auth.joinBrand', { brand: brand.shortName })}
        </Button>
        <p className="text-center text-xs text-content-muted">
          {t('auth.welcomeBonus')}
        </p>
      </form>
    </AuthLayout>
  );
};
