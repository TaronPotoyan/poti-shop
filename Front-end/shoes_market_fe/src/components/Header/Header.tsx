import { cn } from '@/helpers/cn';
import { brand } from '@/config/brand';
import { routes } from '@/config/routes';
import { Logo } from '@/components/Logo/Logo';
import { useTranslation } from 'react-i18next';
import { Link, NavLink } from 'react-router-dom';
import { useCartCount } from '@/store/cartStore';
import { useAuthStore } from '@/store/authStore';
import { useLikedStore } from '@/store/likedStore';
import { formatCoins } from '@/helpers/formatCoins';
import { useMobileMenu } from './hooks/useMobileMenu';
import { navigationLinks } from './helpers/navigationLinks';
import './Header.css';
import { SearchBar } from '@/components/SearchBar/SearchBar';
import { AccountMenu } from '@/components/AccountMenu/AccountMenu';
import { ThemeToggle } from '@/components/ThemeToggle/ThemeToggle';
import { CoinBalance } from '@/components/CoinBalance/CoinBalance';
import { CounterBadge } from '@/components/CounterBadge/CounterBadge';
import { LanguageSwitcher } from '@/components/LanguageSwitcher/LanguageSwitcher';
import {
  BagIcon,
  CloseIcon,
  CoinIcon,
  HeartIcon,
  MenuIcon,
  PackageIcon,
  UserIcon,
} from '@/components/Icons/Icons';

const iconLinkClasses =
  'relative flex size-10 items-center justify-center transition-colors hover:text-brand';

const mobileAccountLinkClasses =
  'flex items-center gap-3 px-5 py-3.5 text-sm font-medium';

export const Header = () => {
  const { t } = useTranslation();
  const cartCount = useCartCount();
  const likedCount = useLikedStore((state) => state.productIds.length);
  const user = useAuthStore((state) => state.user);
  const mobileMenu = useMobileMenu();

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-surface/95 backdrop-blur">
      <div className="container-page relative flex h-14 items-center gap-2 sm:h-16 sm:gap-6">
        <button
          type="button"
          onClick={mobileMenu.openMenu}
          aria-label={t('nav.openMenu')}
          className="-ml-2 flex size-10 items-center justify-center lg:hidden"
        >
          <MenuIcon />
        </button>

        <Link
          to={routes.home}
          className="absolute left-1/2 shrink-0 -translate-x-1/2 lg:static lg:translate-x-0"
          aria-label={t('nav.homeLabel', { brand: brand.fullName })}
        >
          <Logo height={52} />
        </Link>

        <div className="hidden flex-1 md:block">
          <SearchBar />
        </div>

        <div className="ml-auto flex items-center gap-0.5 sm:gap-1">
          {user && (
            <Link
              to={routes.profile}
              className="flex items-center gap-1 rounded-full bg-brand-soft px-2.5 py-1 text-[11px] font-bold text-brand md:hidden"
              aria-label={t('nav.balance', {
                amount: formatCoins(user.balance),
              })}
            >
              <CoinIcon size={14} strokeWidth={2.2} />
              {user.balance.toLocaleString('en-US')}
            </Link>
          )}
          <CoinBalance />
          <div className="hidden md:block">
            <LanguageSwitcher />
          </div>
          <ThemeToggle />
          <div className="hidden md:block">
            <AccountMenu />
          </div>
          <Link
            to={routes.liked}
            aria-label={t('nav.likedCount', { count: likedCount })}
            className={cn(iconLinkClasses, 'hidden md:flex')}
          >
            <HeartIcon />
            <CounterBadge count={likedCount} />
          </Link>
          <Link
            to={routes.basket}
            aria-label={t('nav.basketCount', { count: cartCount })}
            className={cn(iconLinkClasses, 'hidden md:flex')}
          >
            <BagIcon />
            <CounterBadge count={cartCount} />
          </Link>
        </div>
      </div>

      <div className="container-page pt-0.5 pb-3 md:hidden">
        <SearchBar />
      </div>

      <nav
        aria-label={t('nav.categories')}
        className="hidden border-t border-line lg:block"
      >
        <ul className="container-page no-scrollbar flex h-10 items-center gap-6 overflow-x-auto lg:h-11 lg:gap-7">
          {navigationLinks.map((link) => (
            <li key={link.labelKey} className="shrink-0">
              <NavLink
                to={link.to}
                className={cn(
                  'text-[11px] font-bold tracking-wider whitespace-nowrap uppercase transition-colors hover:text-brand lg:text-xs',
                  link.isHighlighted && 'text-brand',
                )}
              >
                {t(link.labelKey)}
              </NavLink>
            </li>
          ))}
        </ul>
      </nav>

      {mobileMenu.isMenuOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <button
            type="button"
            aria-label={t('nav.closeMenu')}
            onClick={mobileMenu.closeMenu}
            className="absolute inset-0 animate-fade-in bg-black/60"
          />
          <aside className="mobileMenuPanel relative flex h-dvh w-[85%] max-w-sm flex-col bg-surface">
            <div className="flex h-14 shrink-0 items-center justify-between border-b border-line px-5">
              <Logo height={40} />
              <button
                type="button"
                onClick={mobileMenu.closeMenu}
                aria-label={t('nav.closeMenu')}
                className="-mr-2 flex size-10 items-center justify-center"
              >
                <CloseIcon />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto">
              {user ? (
                <Link
                  to={routes.profile}
                  className="flex items-center gap-3 border-b border-line bg-surface-muted px-5 py-4"
                >
                  <img
                    src={user.avatarUrl}
                    alt=""
                    className="size-11 rounded-full bg-brand-soft object-cover"
                  />
                  <span className="min-w-0 flex-1">
                    <span className="block truncate font-bold">
                      {user.name}
                    </span>
                    <span className="block text-sm font-bold text-brand">
                      {formatCoins(user.balance)}
                    </span>
                  </span>
                </Link>
              ) : (
                <div className="flex gap-3 border-b border-line p-5">
                  <Link
                    to={routes.login}
                    className="flex h-11 flex-1 items-center justify-center bg-brand text-xs font-bold tracking-wider text-white uppercase"
                  >
                    {t('common.signIn')}
                  </Link>
                  <Link
                    to={routes.register}
                    className="flex h-11 flex-1 items-center justify-center border-2 border-content text-xs font-bold tracking-wider uppercase"
                  >
                    {t('common.join')}
                  </Link>
                </div>
              )}

              <div className="border-b border-line px-5 py-4">
                <LanguageSwitcher isExpanded />
              </div>

              <p className="px-5 pt-5 pb-2 text-[11px] font-bold tracking-wider text-content-muted uppercase">
                {t('nav.shop')}
              </p>
              <ul className="grid grid-cols-2 gap-2 px-5">
                {navigationLinks.map((link) => (
                  <li key={link.labelKey}>
                    <Link
                      to={link.to}
                      className={cn(
                        'flex h-12 items-center bg-surface-muted px-4 text-xs font-bold tracking-wider uppercase',
                        link.isHighlighted && 'bg-brand-soft text-brand',
                      )}
                    >
                      {t(link.labelKey)}
                    </Link>
                  </li>
                ))}
              </ul>

              {user && (
                <>
                  <p className="px-5 pt-6 pb-1 text-[11px] font-bold tracking-wider text-content-muted uppercase">
                    {t('nav.myAccount')}
                  </p>
                  <Link
                    to={routes.profile}
                    className={mobileAccountLinkClasses}
                  >
                    <UserIcon size={20} /> {t('nav.profile')}
                  </Link>
                  <Link to={routes.orders} className={mobileAccountLinkClasses}>
                    <PackageIcon size={20} /> {t('nav.myOrders')}
                  </Link>
                  <Link to={routes.liked} className={mobileAccountLinkClasses}>
                    <HeartIcon size={20} /> {t('nav.likedItems')}
                  </Link>
                </>
              )}
            </div>
          </aside>
        </div>
      )}
    </header>
  );
};
