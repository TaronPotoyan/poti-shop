import { cn } from '@/helpers/cn';
import { useTranslation } from 'react-i18next';

export const Spinner = ({
  size = 24,
  className,
}: {
  size?: number;
  className?: string;
}) => {
  const { t } = useTranslation();

  return (
    <span
      role="status"
      aria-label={t('common.loading')}
      style={{ width: size, height: size }}
      className={cn(
        'inline-block animate-spin rounded-full border-2 border-current border-r-transparent',
        className,
      )}
    />
  );
};
