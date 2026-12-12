import './HeroCarousel.css';
import { cn } from '@/helpers/cn';
import { Link } from 'react-router-dom';
import { routes } from '@/config/routes';
import { useTranslation } from 'react-i18next';
import type { Product } from '@/types/product';
import { useAutoSlide } from './hooks/useAutoSlide';
import { formatCoins } from '@/helpers/formatCoins';

interface HeroPromo {
  image: string;
  primaryCta: { labelKey: 'home.shopNewIn'; to: string };
  secondaryCta: { labelKey: 'home.shopTrending'; to: string };
}

interface HeroCarouselProps {
  promo: HeroPromo;
  products: Product[];
}

const slideHeightClasses = 'min-h-[440px] sm:min-h-[560px]';

const ctaClasses =
  'inline-flex h-12 items-center justify-center px-4 text-xs font-bold tracking-wider whitespace-nowrap uppercase transition-colors sm:px-8 sm:text-sm';

export const HeroCarousel = ({ promo, products }: HeroCarouselProps) => {
  const { t } = useTranslation();
  const slideCount = products.length + 1;
  const {
    trackRef,
    activeIndex,
    goToSlide,
    handleScroll,
    pauseForInteraction,
  } = useAutoSlide(slideCount);

  return (
    <section
      aria-roledescription="carousel"
      aria-label={t('home.heroCarousel')}
      className="relative"
    >
      <div
        ref={trackRef}
        onScroll={handleScroll}
        onPointerDown={pauseForInteraction}
        onTouchStart={pauseForInteraction}
        onMouseEnter={pauseForInteraction}
        className="heroCarouselTrack"
      >
        <div
          className={cn(
            'heroCarouselSlide',
            activeIndex === 0 && 'heroCarouselSlide--active',
          )}
          aria-roledescription="slide"
        >
          <img src={promo.image} alt="" className="heroCarouselImage" />
          <div className="heroCarouselShade" />
          <div
            className={cn(
              'container-page flex flex-col justify-end pt-10 pb-14 text-white sm:justify-center sm:py-16',
              slideHeightClasses,
            )}
          >
            <p className="mb-3 text-[11px] font-bold tracking-[0.3em] text-brand uppercase sm:mb-4 sm:text-xs">
              {t('home.heroEyebrow')}
            </p>
            <h1 className="max-w-xl text-[2.6rem] leading-[0.95] font-black tracking-tighter uppercase sm:text-7xl">
              {t('home.heroTitle')}
            </h1>
            <p className="mt-4 max-w-md text-sm text-white/85 sm:mt-5 sm:text-lg">
              {t('home.heroSubtitle')}
            </p>
            <div className="mt-6 grid grid-cols-2 gap-2 sm:mt-8 sm:flex sm:gap-3">
              <Link
                to={promo.primaryCta.to}
                className={cn(
                  ctaClasses,
                  'bg-brand text-white hover:bg-brand-hover',
                )}
              >
                {t(promo.primaryCta.labelKey)}
              </Link>
              <Link
                to={promo.secondaryCta.to}
                className={cn(
                  ctaClasses,
                  'bg-white text-neutral-900 hover:bg-neutral-200',
                )}
              >
                {t(promo.secondaryCta.labelKey)}
              </Link>
            </div>
          </div>
        </div>

        {products.map((product, productIndex) => (
          <Link
            key={product.id}
            to={routes.product(product.id)}
            aria-roledescription="slide"
            className={cn(
              'heroCarouselSlide group block',
              activeIndex === productIndex + 1 && 'heroCarouselSlide--active',
            )}
          >
            <img
              src={product.images[0]}
              alt={`${product.brand} ${product.name}`}
              loading="lazy"
              className="heroCarouselImage"
            />
            <div className="heroCarouselShade" />
            <div
              className={cn(
                'container-page flex flex-col justify-end pt-10 pb-14 text-white sm:justify-center sm:py-16',
                slideHeightClasses,
              )}
            >
              <p className="mb-3 w-fit bg-brand px-2.5 py-1 text-[10px] font-bold tracking-[0.25em] uppercase sm:text-xs">
                {t('home.topPick')}
              </p>
              <p className="text-xs font-bold tracking-[0.3em] text-white/75 uppercase sm:text-sm">
                {product.brand}
              </p>
              <h2 className="mt-1 max-w-xl text-[2.2rem] leading-[0.95] font-black tracking-tighter uppercase sm:text-6xl">
                {product.name}
              </h2>
              <p className="mt-4 flex items-baseline gap-3 text-xl font-black sm:text-2xl">
                {formatCoins(product.price)}
                {product.oldPrice && (
                  <span className="text-sm font-normal text-white/60 line-through">
                    {formatCoins(product.oldPrice)}
                  </span>
                )}
              </p>
              <span
                className={cn(
                  ctaClasses,
                  'mt-6 w-fit bg-white text-neutral-900 group-hover:bg-brand group-hover:text-white',
                )}
              >
                {t('home.shopNow')}
              </span>
            </div>
          </Link>
        ))}
      </div>

      {slideCount > 1 && (
        <div className="pointer-events-none absolute inset-x-0 bottom-5 flex justify-center gap-1.5">
          {Array.from({ length: slideCount }, (_, slideIndex) => (
            <button
              type="button"
              key={slideIndex}
              onClick={() => {
                pauseForInteraction();
                goToSlide(slideIndex);
              }}
              aria-label={t('home.goToSlide', { index: slideIndex + 1 })}
              aria-current={activeIndex === slideIndex}
              className="pointer-events-auto flex h-6 items-center px-0.5"
            >
              <span
                className={cn(
                  'heroCarouselDot',
                  activeIndex === slideIndex && 'heroCarouselDot--active',
                )}
              />
            </button>
          ))}
        </div>
      )}
    </section>
  );
};
