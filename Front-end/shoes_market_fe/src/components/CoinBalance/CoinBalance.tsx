import { Link } from 'react-router-dom';
import { routes } from '@/config/routes';
import { useTranslation } from 'react-i18next';
import { useAuthStore } from '@/store/authStore';
import { CoinIcon } from '@/components/Icons/Icons';
import { formatCoins } from '@/helpers/formatCoins';

export const CoinBalance = () => {
  const { t } = useTranslation();
  const balance = useAuthStore((state) => state.user?.balance);
  if (balance === undefined) return null;

  return (
    <Link
      to={routes.profile}
      title={t('nav.balanceHint')}
      className="hidden items-center gap-1.5 rounded-full bg-brand-soft px-3 py-1.5 text-xs font-bold text-brand transition-colors hover:bg-brand hover:text-white md:flex"
    >
      <CoinIcon size={16} strokeWidth={2.2} />
      {formatCoins(balance)}
    </Link>
  );
};
