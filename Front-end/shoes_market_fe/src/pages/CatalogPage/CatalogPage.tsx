import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import type { ProductSort } from '@/types/product';
import { Button } from '@/components/Button/Button';
import { Filters } from '@/components/Filters/Filters';
import { Skeleton } from '@/components/Skeleton/Skeleton';
import { getCatalogTitle } from './helpers/filterSearchParams';
import { EmptyState } from '@/components/EmptyState/EmptyState';
import { ProductGrid } from '@/components/ProductGrid/ProductGrid';
import { sortOptions } from '@/components/Filters/helpers/filterLabels';
import { catalogPageSize, useCatalogFilters } from './hooks/useCatalogFilters';
import {
  useFilterOptions,
  useInfiniteProducts,
} from '@/hooks/queries/useProductQueries';
import { InfiniteScrollTrigger } from '@/components/InfiniteScrollTrigger/InfiniteScrollTrigger';
import {
  ChevronDownIcon,
  CloseIcon,
  FilterIcon,
  SearchIcon,
} from '@/components/Icons/Icons';

export const CatalogPage = () => {
  const { t } = useTranslation();
  const {
    filters,
    queryFilters,
    activeFilterCount,
    updateFilters,
    clearFilters,
  } = useCatalogFilters();
  const { data: options } = useFilterOptions();
  const {
    data,
    isLoading,
    isFetching,
    isFetchingNextPage,
    hasNextPage,
    fetchNextPage,
  } = useInfiniteProducts(queryFilters);
  const products = data?.pages.flatMap((page) => page.items) ?? [];
  const total = data?.pages[0]?.total ?? 0;
  const isRefreshing = isFetching && !isLoading && !isFetchingNextPage;
  const [isMobileFiltersOpen, setMobileFiltersOpen] = useState(false);

  const filtersPanel = options ? (
    <Filters options={options} filters={filters} onChange={updateFilters} />
  ) : (
    <div className="flex flex-col gap-4 py-4">
      {Array.from({ length: 6 }, (_, index) => (
        <Skeleton key={index} className="h-6 w-full" />
      ))}
    </div>
  );

  return (
    <div className="container-page py-5 sm:py-8">
      <div className="mb-4 border-b border-line pb-4 text-center sm:mb-6 sm:pb-6">
        <h1 className="text-2xl font-black tracking-tighter capitalize sm:text-4xl">
          {getCatalogTitle(filters, t)}
        </h1>
        <p className="mt-2 text-sm text-content-muted">
          {data ? t('catalog.found', { count: total }) : t('catalog.loading')}
        </p>
      </div>

      <div className="sticky top-[104px] z-30 -mx-4 mb-4 flex items-center justify-between gap-2 border-b border-line bg-surface/95 px-4 py-2 backdrop-blur sm:static sm:mx-0 sm:mb-6 sm:border-0 sm:bg-transparent sm:px-0 sm:py-0 sm:backdrop-blur-none">
        <button
          type="button"
          onClick={() => setMobileFiltersOpen(true)}
          className="flex h-10 flex-1 items-center justify-center gap-2 border border-line px-4 text-xs font-bold tracking-wider uppercase sm:h-11 sm:flex-none lg:hidden"
        >
          <FilterIcon size={18} /> {t('filters.title')}{' '}
          {activeFilterCount > 0 && (
            <span className="text-brand">({activeFilterCount})</span>
          )}
        </button>
        <div className="hidden items-center gap-3 lg:flex">
          {activeFilterCount > 0 && (
            <button
              type="button"
              onClick={clearFilters}
              className="text-xs font-bold tracking-wider text-brand uppercase hover:underline"
            >
              {t('filters.clearAll', { count: activeFilterCount })}
            </button>
          )}
        </div>
        <label className="flex flex-1 items-center gap-2 text-xs font-bold tracking-wider uppercase sm:ml-auto sm:flex-none">
          <span className="hidden sm:inline">{t('filters.sort')}</span>
          <span className="relative flex w-full sm:w-auto">
            <select
              value={filters.sort}
              onChange={(event) =>
                updateFilters({ sort: event.target.value as ProductSort })
              }
              className="h-10 w-full appearance-none border border-line bg-surface pr-9 pl-3 text-base font-normal tracking-normal text-content normal-case outline-none focus:border-brand sm:h-11 sm:w-auto sm:text-sm"
            >
              {sortOptions.map((sortOption) => (
                <option key={sortOption} value={sortOption}>
                  {t(`sort.${sortOption}`)}
                </option>
              ))}
            </select>
            <ChevronDownIcon
              size={16}
              className="pointer-events-none absolute top-1/2 right-3 -translate-y-1/2 text-content"
            />
          </span>
        </label>
      </div>

      <div className="flex gap-10">
        <aside
          className="hidden w-64 shrink-0 lg:block"
          aria-label={t('filters.title')}
        >
          <div className="sticky top-32">{filtersPanel}</div>
        </aside>

        <div className="min-w-0 flex-1">
          {!isLoading && products.length === 0 ? (
            <EmptyState
              icon={<SearchIcon size={36} />}
              title={t('catalog.emptyTitle')}
              description={t('catalog.emptyText')}
              action={
                <Button onClick={clearFilters}>
                  {t('catalog.clearFilters')}
                </Button>
              }
            />
          ) : (
            <div
              className={
                isRefreshing
                  ? 'opacity-60 transition-opacity'
                  : 'transition-opacity'
              }
            >
              <ProductGrid
                products={products}
                isLoading={isLoading}
                skeletonCount={catalogPageSize}
                loadingMoreCount={
                  isFetchingNextPage
                    ? Math.min(catalogPageSize, total - products.length)
                    : 0
                }
              />
            </div>
          )}
          {total > catalogPageSize && (
            <InfiniteScrollTrigger
              shown={products.length}
              total={total}
              hasMore={Boolean(hasNextPage)}
              isLoadingMore={isFetchingNextPage}
              onLoadMore={() => void fetchNextPage()}
            />
          )}
        </div>
      </div>

      {isMobileFiltersOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <button
            type="button"
            aria-label={t('filters.closeFilters')}
            onClick={() => setMobileFiltersOpen(false)}
            className="absolute inset-0 animate-fade-in bg-black/60"
          />
          <aside className="absolute inset-x-0 bottom-0 flex max-h-[88dvh] animate-slide-up flex-col rounded-t-2xl bg-surface sm:inset-x-auto sm:inset-y-0 sm:right-0 sm:max-h-none sm:w-[90%] sm:max-w-sm sm:rounded-none">
            <div className="flex h-16 items-center justify-between border-b border-line px-5">
              <h2 className="font-black tracking-tight uppercase">
                {t('filters.title')}
              </h2>
              <button
                type="button"
                onClick={() => setMobileFiltersOpen(false)}
                aria-label={t('filters.closeFilters')}
              >
                <CloseIcon />
              </button>
            </div>
            <div className="flex-1 overflow-y-auto px-5">{filtersPanel}</div>
            <div className="flex gap-3 border-t border-line p-4 pb-[max(1rem,env(safe-area-inset-bottom))]">
              <Button variant="outline" isFullWidth onClick={clearFilters}>
                {t('filters.clear')}
              </Button>
              <Button isFullWidth onClick={() => setMobileFiltersOpen(false)}>
                {t('filters.showResults', { count: total })}
              </Button>
            </div>
          </aside>
        </div>
      )}
    </div>
  );
};
