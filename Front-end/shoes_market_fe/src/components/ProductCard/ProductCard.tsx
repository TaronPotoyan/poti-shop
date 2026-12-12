import { cn } from '@/helpers/cn';
import { Link } from 'react-router-dom';
import { routes } from '@/config/routes';
import { useUiStore } from '@/store/uiStore';
import { useTranslation } from 'react-i18next';
import type { Product } from '@/types/product';
import { Price } from '@/components/Price/Price';
import { useImageFallback } from './hooks/useImageFallback';
import { useIsLiked, useLikedStore } from '@/store/likedStore';
import { getDiscountPercent } from './helpers/getDiscountPercent';
import { HeartIcon, SparklesIcon } from '@/components/Icons/Icons';
import '@/components/Skeleton/Skeleton.css';
import './ProductCard.css';

interface ProductCardProps {
  product: Product;
}

export const ProductCard = ({ product }: ProductCardProps) => {
  const { t } = useTranslation();
  const isLiked = useIsLiked(product.id);
  const toggleLiked = useLikedStore((state) => state.toggleLiked);
  const openAiTryOn = useUiStore((state) => state.openAiTryOn);
  const { imageSrc, isImageLoaded, handleLoad, handleError } = useImageFallback(
    product.images[0],
  );
  const secondaryImage = product.images[1];
  const discountPercent = getDiscountPercent(product.price, product.oldPrice);

  return (
    <article
      className={cn(
        'productCard group relative flex flex-col',
        secondaryImage && 'productCard--hasSecondary',
      )}
    >
      <div
        className={cn(
          'productCardFrame relative aspect-[3/4] overflow-hidden bg-surface-muted',
          !isImageLoaded && 'skeleton',
        )}
      >
        <Link
          to={routes.product(product.id)}
          className="absolute inset-0"
          aria-label={`${product.brand} ${product.name}`}
        >
          <img
            src={imageSrc}
            alt={`${product.brand} ${product.name}`}
            loading="lazy"
            onLoad={handleLoad}
            onError={handleError}
            className={cn(
              'productCardImage productCardImage--primary',
              !isImageLoaded && 'opacity-0',
            )}
          />
          {secondaryImage && (
            <img
              src={secondaryImage}
              alt=""
              loading="lazy"
              className="productCardImage productCardImage--secondary"
            />
          )}
        </Link>

        <div className="pointer-events-none absolute top-2 left-2 flex sm:top-3 sm:left-3 flex-col items-start gap-1.5">
          {product.isNew && (
            <span className="bg-neutral-900 px-2 py-1 text-[10px] font-bold tracking-wider text-white uppercase">
              {t('product.newIn')}
            </span>
          )}
          {discountPercent > 0 && (
            <span className="bg-brand px-2 py-1 text-[10px] font-bold tracking-wider text-white uppercase">
              -{discountPercent}%
            </span>
          )}
        </div>

        <button
          type="button"
          onClick={() => toggleLiked(product.id)}
          aria-label={
            isLiked ? t('product.removeLiked') : t('product.addLiked')
          }
          aria-pressed={isLiked}
          className={cn(
            'absolute top-2 right-2 flex size-9 items-center sm:top-3 sm:right-3 sm:size-10 justify-center rounded-full bg-white/90 shadow-sm transition-transform hover:scale-110',
            isLiked ? 'text-brand' : 'text-neutral-900',
          )}
        >
          <HeartIcon size={20} fill={isLiked ? 'currentColor' : 'none'} />
        </button>

        <div className="productCardQuickActions absolute right-2 bottom-2 sm:inset-x-3 sm:bottom-3">
          <button
            type="button"
            onClick={() => openAiTryOn(product.id)}
            aria-label={t('product.tryOnAi')}
            className="flex size-9 items-center justify-center gap-2 rounded-full bg-white/95 text-[11px] font-bold tracking-wider text-neutral-900 uppercase shadow-md backdrop-blur transition-colors hover:bg-brand hover:text-white sm:h-auto sm:w-full sm:rounded-none sm:py-2.5"
          >
            <SparklesIcon size={16} />
            <span className="hidden sm:inline">{t('product.tryOnAi')}</span>
          </button>
        </div>
      </div>

      <Link
        to={routes.product(product.id)}
        className="mt-2.5 flex flex-col gap-0.5 sm:mt-3 sm:gap-1"
      >
        <span className="text-[10px] font-bold tracking-wider text-content-muted uppercase sm:text-xs">
          {product.brand}
        </span>
        <h3 className="line-clamp-1 text-[13px] transition-colors sm:text-sm group-hover:text-brand">
          {product.name}
        </h3>
        <Price
          price={product.price}
          oldPrice={product.oldPrice}
          className="text-[13px] sm:text-sm"
        />
      </Link>
    </article>
  );
};
