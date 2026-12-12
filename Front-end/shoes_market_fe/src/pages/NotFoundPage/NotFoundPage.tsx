import { routes } from '@/config/routes';
import { useTranslation } from 'react-i18next';
import { ButtonLink } from '@/components/ButtonLink/ButtonLink';

export const NotFoundPage = () => {
  const { t } = useTranslation();

  return (
    <div className="container-page flex flex-col items-center py-24 text-center">
      <p className="text-[120px] leading-none font-black tracking-tighter text-brand">
        404
      </p>
      <h1 className="mt-4 text-2xl font-black tracking-tight uppercase">
        {t('notFound.title')}
      </h1>
      <p className="mt-2 text-content-muted">{t('notFound.text')}</p>
      <ButtonLink to={routes.home} className="mt-8">
        {t('notFound.back')}
      </ButtonLink>
    </div>
  );
};
