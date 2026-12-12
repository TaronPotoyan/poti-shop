import { cn } from '@/helpers/cn';
import { routes } from '@/config/routes';
import { useTranslation } from 'react-i18next';
import { Price } from '@/components/Price/Price';
import { Link, useParams } from 'react-router-dom';
import { formatCoins } from '@/helpers/formatCoins';
import { Button } from '@/components/Button/Button';
import { Skeleton } from '@/components/Skeleton/Skeleton';
import { useImageGallery } from './hooks/useImageGallery';
import { useProductActions } from './hooks/useProductActions';
import { ButtonLink } from '@/components/ButtonLink/ButtonLink';
import { EmptyState } from '@/components/EmptyState/EmptyState';
import { SizePicker } from '@/components/SizePicker/SizePicker';
import { ProductCarousel } from '@/components/ProductCarousel/ProductCarousel';
import {
  useProduct,
  useRelatedProducts,
} from '@/hooks/queries/useProductQueries';
import {
  BagIcon,
  ChevronLeftIcon,
  ChevronRightIcon,
  HeartIcon,
  SearchIcon,
  SparklesIcon,
  StarIcon,
  TruckIcon,
} from '@/components/Icons/Icons';

const allSizes = [36, 37, 38, 39, 40, 41, 42, 43, 44, 45, 46];

export const ProductPage = () => {
  const { t } = useTranslation();
  const { productId = '' } = useParams();
  const { data: product, isLoading, isError } = useProduct(productId);
  const related = useRelatedProducts(productId);
  const gallery = useImageGallery(product?.images ?? []);
  const actions = useProductActions(product);

  if (isLoading) {
    return (
      <div className="container-page grid gap-10 py-8 md:grid-cols-2">
        <Skeleton className="aspect-[3/4] w-full" />
        <div className="flex flex-col gap-4">
          <Skeleton className="h-6 w-1/3" />
          <Skeleton className="h-10 w-3/4" />
          <Skeleton className="h-6 w-1/4" />
          <Skeleton className="mt-6 h-40 w-full" />
        </div>
      </div>
    );
  }

  if (isError || !product) {
    return (
      <EmptyState
        icon={<SearchIcon size={36} />}
        title={t('product.notFound')}
        description={t('product.notFoundText')}
        action={
          <ButtonLink to={routes.catalog}>{t('product.browseAll')}</ButtonLink>
        }
      />
    );
  }

  return (
    <>
      <div className="container-page py-4 sm:py-6">
        <nav
          aria-label={t('product.breadcrumb')}
          className="mb-4 truncate text-xs text-content-muted sm:mb-6"
        >
          <Link to={routes.home} className="hover:text-brand">
            {t('nav.home')}
          </Link>
          <span className="mx-2">/</span>
          <Link
            to={`${routes.catalog}?categories=${product.category}`}
            className="hover:text-brand"
          >
            {t(`categories.${product.category}`)}
          </Link>
          <span className="mx-2">/</span>
          <span className="text-content">{product.name}</span>
        </nav>

        <div className="grid gap-8 md:grid-cols-[minmax(0,1fr)_minmax(320px,440px)] lg:gap-14">
          <div className="-mx-4 flex flex-col-reverse gap-3 sm:mx-0 lg:flex-row">
            {product.images.length > 1 && (
              <div className="flex gap-2 px-4 sm:gap-3 sm:px-0 lg:flex-col">
                {product.images.map((image, index) => (
                  <button
                    type="button"
                    key={image}
                    onClick={() => gallery.selectImage(index)}
                    aria-label={t('product.showImage', { index: index + 1 })}
                    className={cn(
                      'w-16 border-2 transition-colors sm:w-20',
                      index === gallery.activeIndex
                        ? 'border-brand'
                        : 'border-transparent',
                    )}
                  >
                    <img
                      src={image}
                      alt=""
                      className="aspect-[3/4] w-full object-cover"
                    />
                  </button>
                ))}
              </div>
            )}
            <div className="relative flex-1 overflow-hidden bg-surface-muted">
              <img
                src={gallery.activeImage}
                alt={`${product.brand} ${product.name}`}
                className="aspect-square w-full animate-fade-in object-cover sm:aspect-[3/4]"
                key={gallery.activeImage}
              />
              {product.images.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={gallery.previous}
                    aria-label={t('product.previousImage')}
                    className="absolute top-1/2 left-3 flex size-10 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 text-neutral-900"
                  >
                    <ChevronLeftIcon size={18} />
                  </button>
                  <button
                    type="button"
                    onClick={gallery.next}
                    aria-label={t('product.nextImage')}
                    className="absolute top-1/2 right-3 flex size-10 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 text-neutral-900"
                  >
                    <ChevronRightIcon size={18} />
                  </button>
                </>
              )}
            </div>
          </div>

          <div className="flex flex-col">
            <p className="text-xs font-bold tracking-[0.2em] text-content-muted uppercase">
              {product.brand}
            </p>
            <h1 className="mt-1.5 text-2xl font-black tracking-tight sm:mt-2 sm:text-4xl">
              {product.name}
            </h1>
            <div className="mt-3 flex items-center gap-2 text-sm">
              <StarIcon size={16} fill="currentColor" className="text-brand" />
              <span className="font-bold">{product.rating.toFixed(1)}</span>
              <span className="text-content-muted">
                {t('product.reviews', { count: product.reviewsCount })}
              </span>
            </div>
            <Price
              price={product.price}
              oldPrice={product.oldPrice}
              showUsd
              className="mt-4 text-xl sm:mt-5 sm:text-2xl"
            />

            <div className="mt-6 flex items-center justify-between sm:mt-8">
              <span className="text-xs font-bold tracking-wider uppercase">
                {t('product.size')}
              </span>
              {actions.sizeError && (
                <span className="text-xs text-red-500">
                  {t('product.selectSize')}
                </span>
              )}
            </div>
            <div className="mt-3">
              <SizePicker
                sizes={allSizes}
                availableSizes={product.sizes}
                selectedSize={actions.selectedSize}
                onSelect={actions.selectSize}
                hasError={actions.sizeError}
              />
            </div>

            <div className="sticky bottom-[calc(4rem+env(safe-area-inset-bottom))] z-20 -mx-4 mt-6 flex gap-3 border-t border-line bg-surface/95 px-4 py-3 backdrop-blur md:static md:mx-0 md:border-0 md:bg-transparent md:p-0 md:backdrop-blur-none">
              <div className="flex min-w-0 flex-col justify-center md:hidden">
                <span className="truncate text-sm font-black">
                  {formatCoins(product.price)}
                </span>
                {product.oldPrice && (
                  <span className="truncate text-xs text-content-muted line-through">
                    {formatCoins(product.oldPrice)}
                  </span>
                )}
              </div>
              <Button
                size="lg"
                className="flex-1 whitespace-nowrap"
                leftIcon={<BagIcon size={18} />}
                onClick={actions.addToBasket}
              >
                <span className="sm:hidden">{t('product.addShort')}</span>
                <span className="hidden sm:inline">
                  {t('product.addToBasket')}
                </span>
              </Button>
              <button
                type="button"
                onClick={actions.toggleLike}
                aria-label={
                  actions.isLiked
                    ? t('product.removeLiked')
                    : t('product.addLiked')
                }
                aria-pressed={actions.isLiked}
                className={cn(
                  'flex size-13 items-center justify-center border-2 transition-colors',
                  actions.isLiked
                    ? 'border-brand bg-brand-soft text-brand'
                    : 'border-line hover:border-content',
                )}
              >
                <HeartIcon fill={actions.isLiked ? 'currentColor' : 'none'} />
              </button>
            </div>

            <Button
              variant="outline"
              size="lg"
              className="mt-3"
              leftIcon={<SparklesIcon size={18} />}
              onClick={actions.openAiTryOn}
            >
              {t('product.tryOnAi')}
              <span className="rounded-full bg-brand px-2 py-0.5 text-[9px] text-white">
                {t('common.soon')}
              </span>
            </Button>

            <div className="mt-8 flex items-start gap-3 border border-line p-4 text-sm">
              <TruckIcon className="shrink-0 text-brand" />
              <div>
                <p className="font-bold">{t('product.freeDelivery')}</p>
                <p className="text-content-muted">{t('product.freeReturns')}</p>
              </div>
            </div>

            <div className="mt-8">
              <h2 className="mb-3 text-xs font-bold tracking-wider uppercase">
                {t('product.details')}
              </h2>
              <p className="text-sm leading-relaxed text-content-muted">
                {product.description}
              </p>
              <dl className="mt-4 grid grid-cols-2 gap-y-2 text-sm">
                <dt className="text-content-muted">{t('product.category')}</dt>
                <dd>{t(`categories.${product.category}`)}</dd>
                <dt className="text-content-muted">{t('product.gender')}</dt>
                <dd>{t(`genders.${product.gender}`)}</dd>
                <dt className="text-content-muted">{t('product.colour')}</dt>
                <dd>
                  {product.colors
                    .map((color) => t(`colors.${color}` as 'colors.black'))
                    .join(', ')}
                </dd>
              </dl>
            </div>
          </div>
        </div>
      </div>

      {Boolean(related.data?.length) && (
        <ProductCarousel
          title={t('product.related')}
          products={related.data ?? []}
          isLoading={related.isLoading}
        />
      )}
    </>
  );
};
