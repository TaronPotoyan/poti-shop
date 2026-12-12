import { brand } from '@/config/brand';
import { Link } from 'react-router-dom';
import { routes } from '@/config/routes';
import { Logo } from '@/components/Logo/Logo';
import { useTranslation } from 'react-i18next';

const footerColumns = [
  {
    titleKey: 'footer.help',
    links: [
      { labelKey: 'footer.deliveryReturns', to: routes.home },
      { labelKey: 'footer.sizeGuide', to: routes.home },
      { labelKey: 'footer.howCoin', to: routes.profile },
    ],
  },
  {
    titleKey: 'footer.shop',
    links: [
      { labelKey: 'nav.newIn', to: `${routes.catalog}?isNew=true` },
      { labelKey: 'nav.trending', to: `${routes.catalog}?isTrending=true` },
      { labelKey: 'nav.sale', to: `${routes.catalog}?isOnSale=true` },
    ],
  },
  {
    titleKey: 'footer.account',
    links: [
      { labelKey: 'footer.profile', to: routes.profile },
      { labelKey: 'footer.orders', to: routes.orders },
      { labelKey: 'footer.liked', to: routes.liked },
    ],
  },
] as const;

export const Footer = () => {
  const { t } = useTranslation();

  return (
    <footer className="mt-10 border-t border-line bg-surface-muted sm:mt-16">
      <div className="container-page grid grid-cols-2 gap-x-6 gap-y-8 py-10 sm:py-12 lg:grid-cols-4">
        <div className="col-span-2 lg:col-span-1">
          <Logo height={96} />
          <p className="mt-3 max-w-xs text-sm text-content-muted">
            {t('footer.about')}
          </p>
        </div>
        {footerColumns.map((column) => (
          <div key={column.titleKey}>
            <h3 className="mb-4 text-xs font-bold tracking-wider uppercase">
              {t(column.titleKey)}
            </h3>
            <ul className="flex flex-col gap-2.5">
              {column.links.map((link) => (
                <li key={link.labelKey}>
                  <Link
                    to={link.to}
                    className="text-sm text-content-muted transition-colors hover:text-brand"
                  >
                    {t(link.labelKey)}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <div className="border-t border-line">
        <p className="container-page py-5 text-xs text-content-muted">
          {t('footer.rights', {
            year: new Date().getFullYear(),
            brand: brand.fullName,
          })}
        </p>
      </div>
    </footer>
  );
};
