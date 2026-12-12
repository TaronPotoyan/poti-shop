import { useTranslation } from 'react-i18next';
import { type FormEvent, useState } from 'react';
import { cn } from '@/helpers/cn';
import { formatCoins } from '@/helpers/format';
import type { AdminUser } from '@/types/user';
import { Modal } from '@/components/Modal/Modal';
import { Input } from '@/components/Input/Input';
import { Button } from '@/components/Button/Button';
import { useAdjustBalance } from '@/hooks/queries/useUserQueries';

type Direction = 'credit' | 'debit';

const formId = 'balance-form';

export const BalanceModal = ({
  user,
  onClose,
}: {
  user: AdminUser;
  onClose: () => void;
}) => {
  const { t } = useTranslation();
  const [direction, setDirection] = useState<Direction>('credit');
  const [amount, setAmount] = useState('');
  const [reason, setReason] = useState('');
  const adjustBalance = useAdjustBalance();
  const numericAmount = Number(amount) || 0;
  const signedAmount = direction === 'credit' ? numericAmount : -numericAmount;
  const resultingBalance = user.balance + signedAmount;
  const isValid = numericAmount > 0 && reason.trim() && resultingBalance >= 0;

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    if (!isValid) return;
    adjustBalance.mutate(
      { id: user.id, payload: { amount: signedAmount, reason: reason.trim() } },
      { onSuccess: onClose },
    );
  };

  return (
    <Modal
      isOpen
      onClose={onClose}
      title={t('balance.title')}
      footer={
        <>
          <Button variant="secondary" onClick={onClose}>
            {t('common.cancel')}
          </Button>
          <Button
            type="submit"
            form={formId}
            disabled={!isValid}
            isLoading={adjustBalance.isPending}
          >
            {t('balance.apply')}
          </Button>
        </>
      }
    >
      <form id={formId} onSubmit={handleSubmit} className="flex flex-col gap-4">
        <div className="flex items-center gap-3 rounded-xl bg-surface-muted p-3">
          <img
            src={user.avatarUrl}
            alt=""
            className="size-10 rounded-full bg-surface"
          />
          <div className="min-w-0 flex-1">
            <p className="truncate text-sm font-semibold">{user.name}</p>
            <p className="text-xs text-content-muted">
              {t('balance.current', { amount: formatCoins(user.balance) })}
            </p>
          </div>
        </div>
        <div className="grid grid-cols-2 gap-1 rounded-xl border border-line p-1">
          {(['credit', 'debit'] as const).map((item) => (
            <button
              key={item}
              type="button"
              onClick={() => setDirection(item)}
              className={cn(
                'rounded-lg py-1.5 text-sm font-semibold transition',
                direction === item
                  ? 'bg-brand text-white'
                  : 'text-content-muted',
              )}
            >
              {item === 'credit' ? t('balance.add') : t('balance.remove')}
            </button>
          ))}
        </div>
        <Input
          label={t('balance.amount')}
          type="number"
          min={1}
          inputMode="decimal"
          value={amount}
          onChange={(event) => setAmount(event.target.value)}
          error={resultingBalance < 0 ? t('balance.belowZero') : undefined}
        />
        <Input
          label={t('balance.reason')}
          placeholder={t('balance.reasonPlaceholder')}
          value={reason}
          onChange={(event) => setReason(event.target.value)}
        />
        <p className="text-sm text-content-muted">
          {t('balance.newBalance')}{' '}
          <span
            className={cn(
              'font-semibold',
              resultingBalance < 0 ? 'text-danger' : 'text-content',
            )}
          >
            {formatCoins(resultingBalance)}
          </span>
        </p>
      </form>
    </Modal>
  );
};
