import { Link } from 'react-router-dom';
import { routes } from '@/config/routes';
import { useTranslation } from 'react-i18next';
import { SparklesIcon } from '@/components/Icons/Icons';
import { HeroCarousel } from '@/components/HeroCarousel/HeroCarousel';
import { ProductCarousel } from '@/components/ProductCarousel/ProductCarousel';
import {
  useNewProducts,
  useSaleProducts,
  useTrendingProducts,
} from '@/hooks/queries/useProductQueries';
import {
  brandLink,
  categoryTiles,
  featuredBrands,
  genderBanners,
  heroContent,
} from './helpers/homeContent';
import './HomePage.css';

export const HomePage = () => {
  const { t } = useTranslation();
  const trending = useTrendingProducts();
  const newIn = useNewProducts();
  const sale = useSaleProducts();

  return (
    <>
      <HeroCarousel
        promo={heroContent}
        products={(trending.data ?? []).slice(0, 5)}
      />

      <ProductCarousel
        title={t('home.trendingTitle')}
        subtitle={t('home.trendingSubtitle')}
        products={trending.data ?? []}
        isLoading={trending.isLoading}
        viewAllTo={`${routes.catalog}?isTrending=true`}
      />

      <section className="container-page py-6">
        <h2 className="mb-4 text-xl font-black tracking-tight uppercase sm:mb-6 sm:text-3xl">
          {t('home.categoryTitle')}
        </h2>
        <div className="grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4">
          {categoryTiles.map((tile) => (
            <Link
              key={tile.labelKey}
              to={tile.to}
              className="homeTile group relative aspect-square overflow-hidden bg-surface-muted"
            >
              <img
                src={tile.image}
                alt=""
                loading="lazy"
                className="size-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
              <span className="absolute right-3 bottom-3 left-3 truncate text-sm font-black tracking-tight text-white uppercase group-hover:text-brand sm:bottom-4 sm:left-4 sm:text-2xl">
                {t(tile.labelKey)}
              </span>
            </Link>
          ))}
        </div>
      </section>

      <ProductCarousel
        title={t('home.newInTitle')}
        subtitle={t('home.newInSubtitle')}
        products={newIn.data ?? []}
        isLoading={newIn.isLoading}
        viewAllTo={`${routes.catalog}?isNew=true&sort=newest`}
      />

      <section className="container-page grid gap-3 py-6 sm:gap-5 md:grid-cols-2">
        {genderBanners.map((banner) => (
          <Link
            key={banner.labelKey}
            to={banner.to}
            className="homeTile group relative aspect-[16/10] overflow-hidden sm:aspect-[4/3] bg-surface-muted"
          >
            <img
              src={banner.image}
              alt=""
              loading="lazy"
              className="size-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />
            <div className="absolute bottom-5 left-5 text-white sm:bottom-6 sm:left-6">
              <h3 className="text-3xl font-black tracking-tighter uppercase sm:text-5xl">
                {t(banner.labelKey)}
              </h3>
              <p className="mt-1 text-sm text-white/85">
                {t(banner.subtitleKey)}
              </p>
              <span className="mt-4 inline-block border-b-2 border-brand pb-0.5 text-xs font-bold tracking-wider uppercase">
                {t('home.shopNow')}
              </span>
            </div>
          </Link>
        ))}
      </section>

      <section className="container-page py-7 sm:py-10">
        <div className="relative overflow-hidden bg-brand px-5 py-9 text-white sm:px-12 sm:py-12">
          <SparklesIcon
            size={160}
            strokeWidth={1}
            className="absolute -top-6 -right-6 opacity-20"
          />
          <p className="text-xs font-bold tracking-[0.3em] uppercase">
            {t('home.aiEyebrow')}
          </p>
          <h2 className="mt-3 max-w-xl text-2xl font-black tracking-tighter uppercase sm:text-5xl">
            {t('home.aiTitle')}
          </h2>
          <p className="mt-3 max-w-lg text-sm text-white/90 sm:text-base">
            {t('home.aiText')}
          </p>
        </div>
      </section>

      <ProductCarousel
        title={t('home.saleTitle')}
        subtitle={t('home.saleSubtitle')}
        products={sale.data ?? []}
        isLoading={sale.isLoading}
        viewAllTo={`${routes.catalog}?isOnSale=true`}
      />

      <section className="homeMarqueeTrack overflow-hidden border-y border-line py-6">
        <div className="homeMarquee flex w-max gap-14">
          {[...featuredBrands, ...featuredBrands].map((brand, index) => (
            <Link
              key={`${brand}-${index}`}
              to={brandLink(brand)}
              className="text-xl font-black tracking-tighter whitespace-nowrap text-content-muted uppercase transition-colors hover:text-brand sm:text-3xl"
            >
              {brand}
            </Link>
          ))}
        </div>
      </section>
    </>
  );
};
