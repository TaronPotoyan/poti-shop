import { useTranslation } from 'react-i18next';
import { useState } from 'react';
import type { RevenuePoint } from '@/types/stats';
import {
  formatAmd,
  formatUsd,
  formatCoins,
  formatDate,
  formatShortDate,
} from '@/helpers/format';

const chartHeight = 200;

export const RevenueChart = ({ points }: { points: RevenuePoint[] }) => {
  const { t } = useTranslation();
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const maxRevenue = Math.max(...points.map((point) => point.revenue), 1);
  const activePoint = activeIndex === null ? null : points[activeIndex];
  const periodRevenue = points.reduce((sum, point) => sum + point.revenue, 0);

  return (
    <div className="card p-5">
      <div className="flex flex-wrap items-start justify-between gap-2">
        <div>
          <p className="text-sm font-medium text-content-muted">
            {t('dashboard.revenueLast30')}
          </p>
          <p className="mt-1 text-xl font-bold tabular-nums">
            {formatCoins(activePoint?.revenue ?? periodRevenue)}
          </p>
          <p className="text-xs text-content-muted tabular-nums">
            {formatUsd(activePoint?.revenue ?? periodRevenue)} ·{' '}
            {formatAmd(activePoint?.revenue ?? periodRevenue)}
          </p>
        </div>
        <p className="text-xs text-content-muted">
          {activePoint
            ? t('dashboard.dayDetails', {
                date: formatDate(activePoint.date),
                count: activePoint.orders,
              })
            : t('dashboard.hoverHint')}
        </p>
      </div>
      <div
        className="mt-6 flex items-end gap-1"
        style={{ height: chartHeight }}
        onMouseLeave={() => setActiveIndex(null)}
      >
        {points.map((point, index) => (
          <button
            key={point.date}
            aria-label={`${formatDate(point.date)}: ${formatCoins(point.revenue)}`}
            onMouseEnter={() => setActiveIndex(index)}
            onFocus={() => setActiveIndex(index)}
            className="group flex h-full flex-1 items-end"
          >
            <span
              className="w-full rounded-t-[4px] bg-brand/70 transition group-hover:bg-brand group-focus:bg-brand"
              style={{
                height: `${Math.max((point.revenue / maxRevenue) * 100, point.revenue ? 2 : 0.5)}%`,
              }}
            />
          </button>
        ))}
      </div>
      <div className="mt-2 flex justify-between text-[11px] text-content-muted">
        <span>{formatShortDate(points[0].date)}</span>
        <span>{formatShortDate(points[points.length - 1].date)}</span>
      </div>
    </div>
  );
};
