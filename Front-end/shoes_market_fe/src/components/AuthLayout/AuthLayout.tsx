import { cn } from '@/helpers/cn';
import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { routes } from '@/config/routes';
import { OAuthButtons } from './OAuthButtons';
import { useTranslation } from 'react-i18next';
import type { OAuthProvider } from '@/types/user';

interface AuthLayoutProps {
  activeTab: 'login' | 'register';
  onOAuthLogin: (provider: OAuthProvider) => void;
  redirectTo: string;
  children: ReactNode;
}

const tabClasses = (isActive: boolean) =>
  cn(
    'flex-1 border-b-2 pb-3 text-center text-sm font-bold tracking-wider uppercase transition-colors',
    isActive
      ? 'border-brand text-content'
      : 'border-line text-content-muted hover:text-content',
  );

export const AuthLayout = ({
  activeTab,
  onOAuthLogin,
  redirectTo,
  children,
}: AuthLayoutProps) => {
  const { t } = useTranslation();

  return (
    <div className="container-page flex justify-center py-6 sm:py-12">
      <div className="w-full max-w-md">
        <div className="mb-8 flex">
          <Link
            to={routes.login}
            state={{ from: redirectTo }}
            replace
            className={tabClasses(activeTab === 'login')}
          >
            {t('common.signIn')}
          </Link>
          <Link
            to={routes.register}
            state={{ from: redirectTo }}
            replace
            className={tabClasses(activeTab === 'register')}
          >
            {t('common.join')}
          </Link>
        </div>

        <OAuthButtons onSelect={onOAuthLogin} />

        <div className="my-6 flex items-center gap-4 text-xs font-bold tracking-wider text-content-muted uppercase">
          <span className="h-px flex-1 bg-line" /> {t('auth.orUseEmail')}{' '}
          <span className="h-px flex-1 bg-line" />
        </div>

        {children}
      </div>
    </div>
  );
};
