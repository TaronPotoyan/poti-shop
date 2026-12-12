import { cn } from '@/helpers/cn';
import { Link } from 'react-router-dom';
import { routes } from '@/config/routes';
import { useTranslation } from 'react-i18next';
import { formatDate } from '@/helpers/formatDate';
import { formatCoins } from '@/helpers/formatCoins';
import { PackageIcon } from '@/components/Icons/Icons';
import { Skeleton } from '@/components/Skeleton/Skeleton';
import { orderStatusClasses } from './helpers/orderStatus';
import { useOrders } from '@/hooks/queries/useOrderQueries';
import { ButtonLink } from '@/components/ButtonLink/ButtonLink';
import { EmptyState } from '@/components/EmptyState/EmptyState';

export const OrdersPage = () => {
  const { t } = useTranslation();
  const { data: orders, isLoading } = useOrders();

  if (isLoading) {
    return (
      <div className="container-page flex flex-col gap-4 py-8">
        <Skeleton className="h-10 w-48" />
        <Skeleton className="h-40 w-full" />
        <Skeleton className="h-40 w-full" />
      </div>
    );
  }

  if (!orders?.length) {
    return (
      <EmptyState
        icon={<PackageIcon size={36} />}
        title={t('orders.emptyTitle')}
        description={t('orders.emptyText')}
        action={
          <ButtonLink to={routes.catalog}>
            {t('common.startShopping')}
          </ButtonLink>
        }
      />
    );
  }

  return (
    <div className="container-page max-w-4xl py-5 sm:py-8">
      <h1 className="mb-5 text-2xl sm:mb-8 sm:text-4xl font-black tracking-tighter uppercase sm:text-4xl">
        {t('orders.title')}
      </h1>
      <ul className="flex flex-col gap-5">
        {orders.map((order) => (
          <li key={order.id} className="border border-line">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-line bg-surface-muted px-4 py-3 sm:px-5 sm:py-4 text-sm">
              <div className="flex flex-wrap gap-x-8 gap-y-1">
                <p>
                  <span className="text-content-muted">
                    {t('orders.order')}{' '}
                  </span>
                  <span className="font-bold">
                    #{order.id.slice(-8).toUpperCase()}
                  </span>
                </p>
                <p className="text-content-muted">
                  {formatDate(order.createdAt)}
                </p>
              </div>
              <span
                className={cn(
                  'rounded-full px-3 py-1 text-xs font-bold tracking-wider uppercase',
                  orderStatusClasses[order.status],
                )}
              >
                {t(`orders.status.${order.status}`)}
              </span>
            </div>
            <ul className="divide-y divide-line">
              {order.items.map((item) => (
                <li
                  key={`${item.productId}-${item.size}`}
                  className="flex items-center gap-4 px-4 py-3 sm:px-5 sm:py-4"
                >
                  <Link
                    to={routes.product(item.productId)}
                    className="w-16 shrink-0"
                  >
                    <img
                      src={item.image}
                      alt={item.name}
                      className="aspect-[3/4] w-full object-cover"
                    />
                  </Link>
                  <div className="min-w-0 flex-1">
                    <p className="text-xs font-bold tracking-wider text-content-muted uppercase">
                      {item.brand}
                    </p>
                    <Link
                      to={routes.product(item.productId)}
                      className="block truncate hover:text-brand"
                    >
                      {item.name}
                    </Link>
                    <p className="text-xs text-content-muted">
                      {t('orders.itemMeta', {
                        size: item.size,
                        quantity: item.quantity,
                      })}
                    </p>
                  </div>
                  <p className="font-bold whitespace-nowrap">
                    {formatCoins(item.price * item.quantity)}
                  </p>
                </li>
              ))}
            </ul>
            <div className="flex justify-between border-t border-line px-4 py-3 sm:px-5 sm:py-4">
              <span className="font-bold">{t('orders.total')}</span>
              <span className="font-black text-brand">
                {formatCoins(order.total)}
              </span>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
};
