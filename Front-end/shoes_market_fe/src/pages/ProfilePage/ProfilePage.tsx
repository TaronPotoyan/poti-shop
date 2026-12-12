import { Link } from 'react-router-dom';
import { routes } from '@/config/routes';
import { useTranslation } from 'react-i18next';
import { useAuthStore } from '@/store/authStore';
import { useLikedStore } from '@/store/likedStore';
import { BalanceCard } from './components/BalanceCard';
import { AvatarPicker } from './components/AvatarPicker';
import { useLogout } from '@/hooks/queries/useAuthMutations';
import { SecuritySection } from './components/SecuritySection';
import { HeartIcon, LogoutIcon, PackageIcon } from '@/components/Icons/Icons';

const shortcutClasses =
  'flex items-center gap-2 border border-line p-4 text-xs sm:gap-3 sm:p-5 sm:text-sm font-bold tracking-wider uppercase transition-colors hover:border-brand hover:text-brand';

export const ProfilePage = () => {
  const { t } = useTranslation();
  const user = useAuthStore((state) => state.user);
  const likedCount = useLikedStore((state) => state.productIds.length);
  const logout = useLogout();

  if (!user) return null;

  return (
    <div className="container-page max-w-6xl py-5 sm:py-8">
      <div className="mb-5 flex flex-wrap items-end justify-between gap-4 sm:mb-8">
        <h1 className="text-2xl font-black tracking-tighter uppercase sm:text-4xl">
          {t('profile.title')}
        </h1>
        <button
          type="button"
          onClick={logout}
          className="flex items-center gap-2 text-xs font-bold tracking-wider uppercase hover:text-brand"
        >
          <LogoutIcon size={18} /> {t('common.signOut')}
        </button>
      </div>

      <div className="grid gap-4 sm:gap-6 lg:grid-cols-[1.4fr_1fr]">
        <AvatarPicker key={user.id} user={user} />
        <BalanceCard balance={user.balance} />
      </div>

      <div className="mt-4 grid grid-cols-2 gap-3 sm:mt-6 sm:gap-4">
        <Link to={routes.orders} className={shortcutClasses}>
          <PackageIcon /> {t('profile.ordersShortcut')}
        </Link>
        <Link to={routes.liked} className={shortcutClasses}>
          <HeartIcon /> {t('profile.likedShortcut', { count: likedCount })}
        </Link>
      </div>

      <div className="mt-6">
        <SecuritySection key={user.email} currentEmail={user.email} />
      </div>
    </div>
  );
};
