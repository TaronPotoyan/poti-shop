import { cn } from '@/helpers/cn';
import { routes } from '@/config/routes';
import { NavLink } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { useCartCount } from '@/store/cartStore';
import { useAuthStore } from '@/store/authStore';
import { useLikedStore } from '@/store/likedStore';
import { CounterBadge } from '@/components/CounterBadge/CounterBadge';
import {
  BagIcon,
  HeartIcon,
  HomeIcon,
  SearchIcon,
  UserIcon,
} from '@/components/Icons/Icons';

export const BottomNav = () => {
  const { t } = useTranslation();
  const cartCount = useCartCount();
  const likedCount = useLikedStore((state) => state.productIds.length);
  const user = useAuthStore((state) => state.user);

  const navigationItems = [
    {
      label: t('nav.home'),
      to: routes.home,
      icon: <HomeIcon />,
      count: 0,
      isEnd: true,
    },
    {
      label: t('nav.catalog'),
      to: routes.catalog,
      icon: <SearchIcon />,
      count: 0,
      isEnd: false,
    },
    {
      label: t('nav.liked'),
      to: routes.liked,
      icon: <HeartIcon />,
      count: likedCount,
      isEnd: false,
    },
    {
      label: t('nav.basket'),
      to: routes.basket,
      icon: <BagIcon />,
      count: cartCount,
      isEnd: false,
    },
    {
      label: user ? t('nav.account') : t('common.signIn'),
      to: user ? routes.profile : routes.login,
      icon: user ? (
        <img
          src={user.avatarUrl}
          alt=""
          className="size-6 rounded-full bg-brand-soft object-cover"
        />
      ) : (
        <UserIcon />
      ),
      count: 0,
      isEnd: false,
    },
  ];

  return (
    <nav
      aria-label={t('nav.main')}
      className="fixed inset-x-0 bottom-0 z-40 border-t border-line bg-surface pb-[env(safe-area-inset-bottom)] md:hidden"
    >
      <ul className="grid h-16 grid-cols-5">
        {navigationItems.map((item) => (
          <li key={item.label}>
            <NavLink
              to={item.to}
              end={item.isEnd}
              className={({ isActive }) =>
                cn(
                  'flex h-full flex-col items-center justify-center gap-1 px-0.5 text-center text-[10px] leading-tight font-bold tracking-wide uppercase transition-colors',
                  isActive ? 'text-brand' : 'text-content-muted',
                )
              }
            >
              <span className="relative flex size-7 items-center justify-center">
                {item.icon}
                <CounterBadge count={item.count} />
              </span>
              <span className="max-w-full truncate">{item.label}</span>
            </NavLink>
          </li>
        ))}
      </ul>
    </nav>
  );
};
