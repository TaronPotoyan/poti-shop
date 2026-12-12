import type { TFunction } from 'i18next';
import { useTranslation } from 'react-i18next';
import { useState } from 'react';
import { cn } from '@/helpers/cn';
import { useDebounce } from '@/hooks/useDebounce';
import { orderStatuses } from '@/config/catalog';
import { orderStatusTones } from '@/helpers/orderStatus';
import { PageHeader } from '@/components/PageHeader/PageHeader';
import { Pagination } from '@/components/Pagination/Pagination';
import type { AdminOrder, OrderStatus } from '@/types/order';
import { SearchInput } from '@/components/SearchInput/SearchInput';
import { StatusBadge } from '@/components/StatusBadge/StatusBadge';
import { OrderDetailsModal } from './components/OrderDetailsModal';
import { useOrdersQuery } from '@/hooks/queries/useOrderQueries';
import { type Column, DataTable } from '@/components/DataTable/DataTable';
import { formatCoins, formatDateTime } from '@/helpers/format';

const pageSize = 12;

const getColumns = (t: TFunction): Column<AdminOrder>[] => [
  {
    key: 'id',
    header: t('orders.columns.order'),
    render: (order) => (
      <span className="font-mono text-xs font-semibold">{order.id}</span>
    ),
  },
  {
    key: 'customer',
    header: t('orders.columns.customer'),
    render: (order) => (
      <div className="min-w-0">
        <p className="truncate font-semibold">{order.customerName}</p>
        <p className="truncate text-xs text-content-muted">
          {order.customerEmail}
        </p>
      </div>
    ),
  },
  {
    key: 'items',
    header: t('orders.columns.items'),
    render: (order) => (
      <span className="text-content-muted">
        {order.items.reduce((sum, item) => sum + item.quantity, 0)}
      </span>
    ),
  },
  {
    key: 'date',
    header: t('orders.columns.date'),
    render: (order) => (
      <span className="text-content-muted">
        {formatDateTime(order.createdAt)}
      </span>
    ),
  },
  {
    key: 'status',
    header: t('orders.columns.status'),
    render: (order) => (
      <StatusBadge
        label={t(`statuses.${order.status}`)}
        tone={orderStatusTones[order.status]}
      />
    ),
  },
  {
    key: 'total',
    header: t('orders.columns.total'),
    className: 'text-right',
    render: (order) => (
      <span className="font-semibold tabular-nums">
        {formatCoins(order.total)}
      </span>
    ),
  },
];

export const OrdersPage = () => {
  const { t } = useTranslation();
  const [search, setSearch] = useState('');
  const [status, setStatus] = useState<OrderStatus | undefined>();
  const [page, setPage] = useState(1);
  const [selectedOrder, setSelectedOrder] = useState<AdminOrder | null>(null);
  const query = useDebounce(search);
  const { data, isLoading, isFetching } = useOrdersQuery({
    query,
    status,
    page,
    pageSize,
  });

  const selectStatus = (nextStatus: OrderStatus | undefined) => {
    setStatus(nextStatus);
    setPage(1);
  };

  return (
    <>
      <PageHeader
        title={t('orders.title')}
        description={t('orders.subtitle')}
      />
      <div className="mb-4 flex flex-col gap-3 lg:flex-row lg:items-center">
        <div className="flex gap-1 overflow-x-auto rounded-xl border border-line bg-surface p-1">
          {[undefined, ...orderStatuses].map((item) => (
            <button
              key={item ?? 'all'}
              onClick={() => selectStatus(item)}
              className={cn(
                'shrink-0 rounded-lg px-3 py-1.5 text-sm font-medium transition',
                status === item
                  ? 'bg-brand text-white'
                  : 'text-content-muted hover:text-content',
              )}
            >
              {item ? t(`statuses.${item}`) : t('orders.all')}
            </button>
          ))}
        </div>
        <SearchInput
          className="flex-1"
          value={search}
          placeholder={t('orders.searchPlaceholder')}
          onChange={(value) => {
            setSearch(value);
            setPage(1);
          }}
        />
      </div>
      <DataTable
        columns={getColumns(t)}
        rows={data?.items}
        isLoading={isLoading}
        isFetching={isFetching}
        emptyTitle={t('orders.empty')}
        getRowKey={(order) => order.id}
        onRowClick={setSelectedOrder}
        footer={data && <Pagination {...data} onPageChange={setPage} />}
      />
      {selectedOrder && (
        <OrderDetailsModal
          key={selectedOrder.id}
          order={selectedOrder}
          onClose={() => setSelectedOrder(null)}
        />
      )}
    </>
  );
};
