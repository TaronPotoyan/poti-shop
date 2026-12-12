import { currency } from '@/config/currency';
import { useTranslation } from 'react-i18next';
import { CoinIcon } from '@/components/Icons/Icons';
import { formatAmd, formatCoins, formatUsd } from '@/helpers/format';

export const RevenueCard = ({
  revenue,
  averageOrder,
}: {
  revenue: number;
  averageOrder: number;
}) => {
  const { t } = useTranslation();
  return (
    <div className="card p-5 sm:col-span-2">
      <div className="flex items-center justify-between">
        <p className="text-sm font-medium text-content-muted">
          {t('dashboard.revenue')}
        </p>
        <span className="flex size-9 items-center justify-center rounded-xl bg-brand-soft text-brand">
          <CoinIcon className="size-5" />
        </span>
      </div>
      <p className="mt-3 text-2xl font-bold tracking-tight tabular-nums">
        {formatCoins(revenue)}
      </p>
      <div className="mt-3 grid grid-cols-2 gap-3">
        <div className="rounded-xl bg-surface-muted px-3 py-2">
          <p className="text-[11px] font-medium text-content-muted">
            {t('dashboard.inUsd')}
          </p>
          <p className="text-base font-bold tabular-nums">
            {formatUsd(revenue)}
          </p>
        </div>
        <div className="rounded-xl bg-surface-muted px-3 py-2">
          <p className="text-[11px] font-medium text-content-muted">
            {t('dashboard.inAmd')}
          </p>
          <p className="text-base font-bold tabular-nums">
            {formatAmd(revenue)}
          </p>
        </div>
      </div>
      <p className="mt-2 flex flex-wrap justify-between gap-x-3 text-xs text-content-muted">
        <span>
          {t('dashboard.averageOrder', { amount: formatCoins(averageOrder) })}
        </span>
        <span>{t('dashboard.exchangeRate', { amd: currency.amdPerUsd })}</span>
      </p>
    </div>
  );
};
