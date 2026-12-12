import { useTranslation } from 'react-i18next';
import { cn } from '@/helpers/cn';

export const Spinner = ({ className }: { className?: string }) => {
  const { t } = useTranslation();
  return (
    <span
      role="status"
      aria-label={t('common.loading')}
      className={cn(
        'inline-block size-5 animate-spin rounded-full border-2 border-current border-r-transparent',
        className,
      )}
    />
  );
};
