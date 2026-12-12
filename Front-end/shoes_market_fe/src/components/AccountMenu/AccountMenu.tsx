import { Link } from 'react-router-dom';
import { routes } from '@/config/routes';
import { useTranslation } from 'react-i18next';
import { useAuthStore } from '@/store/authStore';
import { formatCoins } from '@/helpers/formatCoins';
import { useCallback, useRef, useState } from 'react';
import { useClickOutside } from '@/hooks/useClickOutside';
import { useLogout } from '@/hooks/queries/useAuthMutations';
import {
  HeartIcon,
  LogoutIcon,
  PackageIcon,
  UserIcon,
} from '@/components/Icons/Icons';

const menuItemClasses =
  'flex items-center gap-3 px-4 py-3 text-sm transition-colors hover:bg-surface-muted hover:text-brand';

export const AccountMenu = () => {
  const { t } = useTranslation();
  const user = useAuthStore((state) => state.user);
  const logout = useLogout();
  const [isOpen, setIsOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const closeMenu = useCallback(() => setIsOpen(false), []);

  useClickOutside(containerRef, closeMenu, isOpen);

  if (!user) {
    return (
      <Link
        to={routes.login}
        aria-label={t('common.signIn')}
        className="flex size-10 items-center justify-center transition-colors hover:text-brand"
      >
        <UserIcon />
      </Link>
    );
  }

  return (
    <div ref={containerRef} className="relative">
      <button
        type="button"
        onClick={() => setIsOpen((value) => !value)}
        aria-label={t('nav.accountMenu')}
        aria-expanded={isOpen}
        className="flex size-10 items-center justify-center"
      >
        <img
          src={user.avatarUrl}
          alt=""
          className="size-8 rounded-full bg-brand-soft object-cover ring-2 ring-transparent transition-all hover:ring-brand"
        />
      </button>

      {isOpen && (
        <div
          className="absolute top-full right-0 z-50 mt-2 w-64 animate-fade-in border border-line bg-surface shadow-xl"
          onClick={closeMenu}
        >
          <div className="border-b border-line px-4 py-4">
            <p className="truncate font-bold">{user.name}</p>
            <p className="truncate text-xs text-content-muted">{user.email}</p>
            <p className="mt-2 text-sm font-bold text-brand">
              {formatCoins(user.balance)}
            </p>
          </div>
          <Link to={routes.profile} className={menuItemClasses}>
            <UserIcon size={18} /> {t('nav.myAccount')}
          </Link>
          <Link to={routes.orders} className={menuItemClasses}>
            <PackageIcon size={18} /> {t('nav.myOrders')}
          </Link>
          <Link to={routes.liked} className={menuItemClasses}>
            <HeartIcon size={18} /> {t('nav.likedItems')}
          </Link>
          <button
            type="button"
            onClick={logout}
            className={`${menuItemClasses} w-full border-t border-line`}
          >
            <LogoutIcon size={18} /> {t('common.signOut')}
          </button>
        </div>
      )}
    </div>
  );
};
