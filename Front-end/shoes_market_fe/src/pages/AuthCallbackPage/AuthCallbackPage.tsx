import { routes } from '@/config/routes';
import { useTranslation } from 'react-i18next';
import { Spinner } from '@/components/Spinner/Spinner';
import { useOAuthCallback } from './hooks/useOAuthCallback';
import { ButtonLink } from '@/components/ButtonLink/ButtonLink';

export const AuthCallbackPage = () => {
  const { t } = useTranslation();
  const { error } = useOAuthCallback();

  return (
    <div className="container-page flex flex-col items-center gap-5 py-24 text-center">
      {error ? (
        <>
          <h1 className="text-2xl font-black tracking-tight uppercase">
            {t('auth.callbackFailed')}
          </h1>
          <p className="text-content-muted">{error}</p>
          <ButtonLink to={routes.login}>{t('auth.backToSignIn')}</ButtonLink>
        </>
      ) : (
        <>
          <Spinner size={40} className="text-brand" />
          <p className="text-sm font-bold tracking-wider uppercase">
            {t('auth.signingIn')}
          </p>
        </>
      )}
    </div>
  );
};
