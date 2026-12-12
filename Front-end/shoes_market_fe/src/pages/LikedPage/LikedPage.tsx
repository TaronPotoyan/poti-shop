import { routes } from '@/config/routes';
import { useTranslation } from 'react-i18next';
import { useLikedStore } from '@/store/likedStore';
import { HeartIcon } from '@/components/Icons/Icons';
import { ButtonLink } from '@/components/ButtonLink/ButtonLink';
import { EmptyState } from '@/components/EmptyState/EmptyState';
import { ProductGrid } from '@/components/ProductGrid/ProductGrid';
import { useProductsByIds } from '@/hooks/queries/useProductQueries';

export const LikedPage = () => {
  const { t } = useTranslation();
  const productIds = useLikedStore((state) => state.productIds);
  const clearLiked = useLikedStore((state) => state.clear);
  const { data, isLoading } = useProductsByIds(productIds);
  const products = productIds.flatMap(
    (id) => data?.items.find((product) => product.id === id) ?? [],
  );

  if (!productIds.length) {
    return (
      <EmptyState
        icon={<HeartIcon size={36} />}
        title={t('liked.emptyTitle')}
        description={t('liked.emptyText')}
        action={
          <ButtonLink to={routes.catalog}>{t('liked.discover')}</ButtonLink>
        }
      />
    );
  }

  return (
    <div className="container-page py-5 sm:py-8">
      <div className="mb-5 sm:mb-8 flex flex-wrap items-end justify-between gap-4">
        <h1 className="text-2xl sm:text-4xl font-black tracking-tighter uppercase sm:text-4xl">
          {t('liked.title')}{' '}
          <span className="text-content-muted">({productIds.length})</span>
        </h1>
        <button
          type="button"
          onClick={clearLiked}
          className="text-xs font-bold tracking-wider text-content-muted uppercase hover:text-red-500"
        >
          {t('common.clearAll')}
        </button>
      </div>
      <ProductGrid
        products={products}
        isLoading={isLoading}
        skeletonCount={productIds.length}
      />
    </div>
  );
};
