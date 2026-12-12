import { useEffect } from 'react';
import { cn } from '@/helpers/cn';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import type { Product } from '@/types/product';
import { useAutoAdvance } from './hooks/useAutoAdvance';
import { useHorizontalScroll } from './hooks/useHorizontalScroll';
import { ProductCard } from '@/components/ProductCard/ProductCard';
import { ProductCardSkeleton } from '@/components/Skeleton/Skeleton';
import { ChevronLeftIcon, ChevronRightIcon } from '@/components/Icons/Icons';

interface ProductCarouselProps {
  title: string;
  subtitle?: string;
  products: Product[];
  isLoading?: boolean;
  viewAllTo?: string;
}

const arrowClasses =
  'flex size-10 items-center justify-center border border-line transition-colors hover:border-content disabled:pointer-events-none disabled:opacity-30';

export const ProductCarousel = ({
  title,
  subtitle,
  products,
  isLoading = false,
  viewAllTo,
}: ProductCarouselProps) => {
  const { t } = useTranslation();
  const {
    containerRef,
    canScrollLeft,
    canScrollRight,
    scrollBy,
    updateScrollState,
  } = useHorizontalScroll<HTMLDivElement>();

  const pauseAutoAdvance = useAutoAdvance(
    containerRef,
    !isLoading && products.length > 2,
  );

  useEffect(updateScrollState, [products, updateScrollState]);

  const handleArrowClick = (direction: 'left' | 'right') => {
    pauseAutoAdvance();
    scrollBy(direction);
  };

  return (
    <section className="container-page py-7 sm:py-10">
      <div className="mb-4 flex items-end justify-between gap-4 sm:mb-6">
        <div>
          <h2 className="text-xl font-black tracking-tight uppercase sm:text-3xl">
            {title}
          </h2>
          {subtitle && (
            <p className="mt-1 line-clamp-1 text-xs text-content-muted sm:text-sm">
              {subtitle}
            </p>
          )}
        </div>
        <div className="flex items-center gap-3">
          {viewAllTo && (
            <Link
              to={viewAllTo}
              className="text-xs font-bold tracking-wider whitespace-nowrap uppercase underline-offset-4 hover:text-brand hover:underline"
            >
              {t('common.viewAll')}
            </Link>
          )}
          <div className="hidden gap-2 sm:flex">
            <button
              type="button"
              aria-label={t('common.scrollLeft')}
              disabled={!canScrollLeft}
              onClick={() => handleArrowClick('left')}
              className={arrowClasses}
            >
              <ChevronLeftIcon size={18} />
            </button>
            <button
              type="button"
              aria-label={t('common.scrollRight')}
              disabled={!canScrollRight}
              onClick={() => handleArrowClick('right')}
              className={arrowClasses}
            >
              <ChevronRightIcon size={18} />
            </button>
          </div>
        </div>
      </div>
      <div
        ref={containerRef}
        onPointerDown={pauseAutoAdvance}
        onTouchStart={pauseAutoAdvance}
        onMouseEnter={pauseAutoAdvance}
        onFocus={pauseAutoAdvance}
        className="no-scrollbar -mx-4 flex scroll-px-4 snap-x snap-mandatory gap-3 overflow-x-auto px-4 sm:mx-0 sm:scroll-px-0 sm:gap-5 sm:px-0"
      >
        {(isLoading ? Array.from({ length: 5 }, () => null) : products).map(
          (product, index) => (
            <div
              key={product?.id ?? index}
              className={cn(
                'w-[42%] shrink-0 snap-start sm:w-[31%] lg:w-[23%] xl:w-[18.6%]',
              )}
            >
              {product ? (
                <ProductCard product={product} />
              ) : (
                <ProductCardSkeleton />
              )}
            </div>
          ),
        )}
      </div>
    </section>
  );
};
