import { useTranslation } from 'react-i18next';
import { Spinner } from '@/components/Spinner/Spinner';
import { StatCard } from './components/StatCard';
import { RevenueCard } from './components/RevenueCard';
import { TopProducts } from './components/TopProducts';
import { RevenueChart } from './components/RevenueChart';
import { formatNumber } from '@/helpers/format';
import { PageHeader } from '@/components/PageHeader/PageHeader';
import { useStatsQuery } from '@/hooks/queries/useStatsQuery';
import { OrderStatusBreakdown } from './components/OrderStatusBreakdown';
import { OrdersIcon, ShoeIcon, UsersIcon } from '@/components/Icons/Icons';

export const DashboardPage = () => {
  const { t } = useTranslation();
  const { data: stats, isLoading } = useStatsQuery();

  return (
    <>
      <PageHeader
        title={t('dashboard.title')}
        description={t('dashboard.subtitle')}
      />
      {isLoading || !stats ? (
        <div className="flex justify-center py-24 text-brand">
          <Spinner />
        </div>
      ) : (
        <div className="flex flex-col gap-4">
          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-5">
            <RevenueCard
              revenue={stats.totalRevenue}
              averageOrder={stats.averageOrderValue}
            />
            <StatCard
              label={t('dashboard.orders')}
              icon={OrdersIcon}
              value={formatNumber(stats.ordersCount)}
              hint={t('dashboard.awaitingProcessing', {
                count: stats.ordersByStatus.processing,
              })}
            />
            <StatCard
              label={t('dashboard.customers')}
              icon={UsersIcon}
              value={formatNumber(stats.customersCount)}
            />
            <StatCard
              label={t('dashboard.products')}
              icon={ShoeIcon}
              value={formatNumber(stats.productsCount)}
            />
          </div>
          <RevenueChart points={stats.revenueByDay} />
          <div className="grid gap-4 lg:grid-cols-2">
            <OrderStatusBreakdown counts={stats.ordersByStatus} />
            <TopProducts products={stats.topProducts} />
          </div>
        </div>
      )}
    </>
  );
};
