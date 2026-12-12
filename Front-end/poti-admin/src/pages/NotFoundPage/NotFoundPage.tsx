import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';
import { routes } from '@/config/routes';

export const NotFoundPage = () => {
  const { t } = useTranslation();
  return (
    <div className="flex flex-col items-center gap-3 py-24 text-center">
      <p className="text-5xl font-extrabold text-brand">404</p>
      <p className="text-content-muted">{t('notFound.message')}</p>
      <Link
        to={routes.dashboard}
        className="text-sm font-semibold text-brand hover:underline"
      >
        {t('notFound.back')}
      </Link>
    </div>
  );
};
