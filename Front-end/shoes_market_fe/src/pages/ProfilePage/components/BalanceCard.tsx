import { useState } from 'react';
import { cn } from '@/helpers/cn';
import { useTranslation } from 'react-i18next';
import { showToast } from '@/store/toastStore';
import { Button } from '@/components/Button/Button';
import { topUpAmounts } from '../helpers/avatarPresets';
import { getErrorMessage } from '@/helpers/getErrorMessage';
import { formatCoins, formatUsd } from '@/helpers/formatCoins';
import { useTopUpBalance } from '@/hooks/queries/useUserQueries';
import { CoinInfoModal } from '@/components/CoinInfo/CoinInfoModal';
import { CardIcon, CoinIcon, InfoIcon } from '@/components/Icons/Icons';

export const BalanceCard = ({ balance }: { balance: number }) => {
  const { t } = useTranslation();
  const [isCoinInfoOpen, setCoinInfoOpen] = useState(false);
  const [selectedAmount, setSelectedAmount] = useState(topUpAmounts[2]);
  const topUpBalance = useTopUpBalance();

  const handleTopUp = () =>
    topUpBalance.mutate(selectedAmount, {
      onSuccess: () =>
        showToast(
          t('profile.toppedUp', { amount: formatCoins(selectedAmount) }),
        ),
      onError: (error) => showToast(getErrorMessage(error), 'error'),
    });

  return (
    <section className="relative overflow-hidden bg-neutral-950 p-5 text-white sm:p-8">
      <div className="absolute -top-16 -right-16 size-56 rounded-full bg-brand/40 blur-3xl" />
      <div className="relative">
        <p className="flex items-center gap-2 text-xs font-bold tracking-[0.2em] text-white/70 uppercase">
          <CoinIcon size={16} /> {t('profile.balance')}
        </p>
        <p className="mt-3 text-4xl font-black tracking-tight sm:text-5xl">
          {formatCoins(balance)}
        </p>
        <p className="mt-1 text-sm text-white/60">≈ {formatUsd(balance)}</p>

        <p className="mt-8 mb-3 text-xs font-bold tracking-wider uppercase">
          {t('profile.topUp')}
        </p>
        <div className="flex flex-wrap gap-2">
          {topUpAmounts.map((amount) => (
            <button
              type="button"
              key={amount}
              onClick={() => setSelectedAmount(amount)}
              aria-pressed={selectedAmount === amount}
              className={cn(
                'h-10 rounded-full border px-4 text-sm font-bold transition-colors',
                selectedAmount === amount
                  ? 'border-brand bg-brand text-white'
                  : 'border-white/30 hover:border-white',
              )}
            >
              {amount}
            </button>
          ))}
        </div>
        <Button
          className="mt-5"
          isLoading={topUpBalance.isPending}
          onClick={handleTopUp}
        >
          {t('profile.addAmount', { amount: formatCoins(selectedAmount) })}
        </Button>
        <button
          type="button"
          onClick={() => setCoinInfoOpen(true)}
          className="mt-6 flex w-full items-center gap-3 border border-white/20 p-4 text-left transition-colors hover:border-brand"
        >
          <CardIcon className="shrink-0 text-brand" />
          <span className="flex-1">
            <span className="block text-sm font-bold">
              {t('coinInfo.linkCard')}
            </span>
            <span className="block text-xs text-white/60">
              {t('coinInfo.rate')}
            </span>
          </span>
          <InfoIcon size={18} className="shrink-0 text-white/60" />
        </button>
        <p className="mt-3 text-xs text-white/50">{t('profile.demoTopUp')}</p>
      </div>
      <CoinInfoModal
        isOpen={isCoinInfoOpen}
        onClose={() => setCoinInfoOpen(false)}
      />
    </section>
  );
};
