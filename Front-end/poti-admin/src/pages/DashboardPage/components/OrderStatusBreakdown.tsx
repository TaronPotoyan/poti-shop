import { useTranslation } from 'react-i18next';
import type { OrderStatus } from '@/types/order';
import { orderStatuses } from '@/config/catalog';

const barColors: Record<OrderStatus, string> = {
  processing: 'bg-warning',
  shipped: 'bg-info',
  delivered: 'bg-success',
  cancelled: 'bg-danger',
};

export const OrderStatusBreakdown = ({
  counts,
}: {
  counts: Record<OrderStatus, number>;
}) => {
  const { t } = useTranslation();
  const total =
    Object.values(counts).reduce((sum, count) => sum + count, 0) || 1;
  return (
    <div className="card p-5">
      <p className="text-sm font-medium text-content-muted">
        {t('dashboard.ordersByStatus')}
      </p>
      <div className="mt-4 flex h-2.5 overflow-hidden rounded-full bg-surface-muted">
        {orderStatuses.map((status) => (
          <span
            key={status}
            className={barColors[status]}
            style={{ width: `${(counts[status] / total) * 100}%` }}
          />
        ))}
      </div>
      <ul className="mt-5 flex flex-col gap-3">
        {orderStatuses.map((status) => (
          <li
            key={status}
            className="flex items-center justify-between text-sm"
          >
            <span className="flex items-center gap-2">
              <span className={`size-2.5 rounded-full ${barColors[status]}`} />
              {t(`statuses.${status}`)}
            </span>
            <span className="font-semibold tabular-nums">
              {counts[status]}
              <span className="ml-2 text-xs font-normal text-content-muted">
                {Math.round((counts[status] / total) * 100)}%
              </span>
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
};
