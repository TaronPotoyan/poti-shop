import { useTranslation } from 'react-i18next';
import { useInViewTrigger } from './hooks/useInViewTrigger';

interface InfiniteScrollTriggerProps {
  shown: number;
  total: number;
  hasMore: boolean;
  isLoadingMore: boolean;
  onLoadMore: () => void;
}

export const InfiniteScrollTrigger = ({
  shown,
  total,
  hasMore,
  isLoadingMore,
  onLoadMore,
}: InfiniteScrollTriggerProps) => {
  const { t } = useTranslation();
  const sentinelRef = useInViewTrigger(onLoadMore, hasMore && !isLoadingMore);

  return (
    <div className="mt-10 flex flex-col items-center gap-3" aria-live="polite">
      <div ref={sentinelRef} aria-hidden="true" />
      <p className="text-sm text-content-muted">
        {hasMore
          ? t('pagination.viewed', { shown, total })
          : t('pagination.allViewed', { total })}
      </p>
      <div className="h-0.5 w-56 overflow-hidden bg-line">
        <div
          className="h-full bg-brand transition-all duration-500"
          style={{ width: `${total ? (shown / total) * 100 : 0}%` }}
        />
      </div>
    </div>
  );
};
