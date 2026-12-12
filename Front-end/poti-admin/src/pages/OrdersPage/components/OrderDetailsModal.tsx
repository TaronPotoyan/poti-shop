import { useTranslation } from 'react-i18next';
import { useState } from 'react';
import type { AdminOrder, OrderStatus } from '@/types/order';
import { Modal } from '@/components/Modal/Modal';
import { orderStatuses } from '@/config/catalog';
import { Select } from '@/components/Select/Select';
import { Button } from '@/components/Button/Button';
import { orderStatusTones } from '@/helpers/orderStatus';
import { StatusBadge } from '@/components/StatusBadge/StatusBadge';
import { formatCoins, formatDateTime } from '@/helpers/format';
import { useUpdateOrderStatus } from '@/hooks/queries/useOrderQueries';

export const OrderDetailsModal = ({
  order,
  onClose,
}: {
  order: AdminOrder;
  onClose: () => void;
}) => {
  const { t } = useTranslation();
  const [status, setStatus] = useState<OrderStatus>(order.status);
  const updateStatus = useUpdateOrderStatus();
  const isCancelled = order.status === 'cancelled';

  const handleSave = () =>
    updateStatus.mutate({ id: order.id, status }, { onSuccess: onClose });

  return (
    <Modal
      isOpen
      size="lg"
      onClose={onClose}
      title={t('orders.detailsTitle', { id: order.id })}
      footer={
        <>
          <Button variant="secondary" onClick={onClose}>
            {t('common.close')}
          </Button>
          {!isCancelled && (
            <Button
              isLoading={updateStatus.isPending}
              disabled={status === order.status}
              variant={status === 'cancelled' ? 'danger' : 'primary'}
              onClick={handleSave}
            >
              {status === 'cancelled'
                ? t('orders.cancelAndRefund')
                : t('orders.updateStatus')}
            </Button>
          )}
        </>
      }
    >
      <div className="grid gap-4 sm:grid-cols-3">
        <div>
          <p className="text-xs font-semibold text-content-muted">
            {t('orders.customer')}
          </p>
          <p className="mt-1 text-sm font-semibold">{order.customerName}</p>
          <p className="text-xs text-content-muted">{order.customerEmail}</p>
        </div>
        <div>
          <p className="text-xs font-semibold text-content-muted">
            {t('orders.placed')}
          </p>
          <p className="mt-1 text-sm">{formatDateTime(order.createdAt)}</p>
        </div>
        <div>
          <p className="text-xs font-semibold text-content-muted">
            {t('orders.currentStatus')}
          </p>
          <div className="mt-1">
            <StatusBadge
              label={t(`statuses.${order.status}`)}
              tone={orderStatusTones[order.status]}
            />
          </div>
        </div>
      </div>
      <ul className="mt-5 divide-y divide-line rounded-xl border border-line">
        {order.items.map((item, index) => (
          <li
            key={`${item.productId}-${item.size}-${index}`}
            className="flex items-center gap-3 p-3"
          >
            <img
              src={item.image}
              alt=""
              className="size-12 rounded-lg bg-surface-muted object-cover"
            />
            <div className="min-w-0 flex-1">
              <p className="truncate text-sm font-semibold">{item.name}</p>
              <p className="text-xs text-content-muted">
                {t('orders.itemDetails', {
                  brand: item.brand,
                  size: item.size,
                  quantity: item.quantity,
                })}
              </p>
            </div>
            <span className="text-sm font-semibold tabular-nums">
              {formatCoins(item.price * item.quantity)}
            </span>
          </li>
        ))}
        <li className="flex justify-between p-3 text-sm font-bold">
          <span>{t('orders.total')}</span>
          <span className="tabular-nums">{formatCoins(order.total)}</span>
        </li>
      </ul>
      {isCancelled ? (
        <p className="mt-5 rounded-xl bg-surface-muted px-3 py-2 text-sm text-content-muted">
          {t('orders.cancelledNote')}
        </p>
      ) : (
        <div className="mt-5">
          <Select
            label={t('orders.changeStatus')}
            value={status}
            onChange={(event) => setStatus(event.target.value as OrderStatus)}
            options={orderStatuses.map((item) => ({
              value: item,
              label: t(`statuses.${item}`),
            }))}
          />
          {status === 'cancelled' && (
            <p className="mt-2 text-xs text-danger">
              {t('orders.cancelWarning', { amount: formatCoins(order.total) })}
            </p>
          )}
        </div>
      )}
    </Modal>
  );
};
