import { useTranslation } from 'react-i18next';
import { Button } from '@/components/Button/Button';
import { ChevronLeftIcon, ChevronRightIcon } from '@/components/Icons/Icons';

interface PaginationProps {
  page: number;
  totalPages: number;
  total: number;
  pageSize: number;
  onPageChange: (page: number) => void;
}

export const Pagination = ({
  page,
  totalPages,
  total,
  pageSize,
  onPageChange,
}: PaginationProps) => {
  const { t } = useTranslation();
  const firstItem = total ? (page - 1) * pageSize + 1 : 0;
  const lastItem = Math.min(page * pageSize, total);
  return (
    <div className="flex items-center justify-between gap-3 border-t border-line px-4 py-3 text-xs text-content-muted">
      <span>{t('common.range', { from: firstItem, to: lastItem, total })}</span>
      <div className="flex items-center gap-1">
        <Button
          variant="ghost"
          size="sm"
          aria-label={t('common.previousPage')}
          disabled={page <= 1}
          onClick={() => onPageChange(page - 1)}
        >
          <ChevronLeftIcon className="size-4" />
        </Button>
        <span className="px-2 font-semibold text-content">
          {page} / {totalPages}
        </span>
        <Button
          variant="ghost"
          size="sm"
          aria-label={t('common.nextPage')}
          disabled={page >= totalPages}
          onClick={() => onPageChange(page + 1)}
        >
          <ChevronRightIcon className="size-4" />
        </Button>
      </div>
    </div>
  );
};
