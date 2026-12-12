import { useTranslation } from 'react-i18next';
import type { TopProduct } from '@/types/stats';
import { formatCoins } from '@/helpers/format';

export const TopProducts = ({ products }: { products: TopProduct[] }) => {
  const { t } = useTranslation();
  return (
    <div className="card p-5">
      <p className="text-sm font-medium text-content-muted">
        {t('dashboard.topProducts')}
      </p>
      <ul className="mt-4 flex flex-col gap-3">
        {products.map((product, index) => (
          <li key={product.productId} className="flex items-center gap-3">
            <span className="w-4 text-xs font-semibold text-content-muted">
              {index + 1}
            </span>
            <img
              src={product.image}
              alt=""
              className="size-10 rounded-lg bg-surface-muted object-cover"
            />
            <div className="min-w-0 flex-1">
              <p className="truncate text-sm font-semibold">{product.name}</p>
              <p className="text-xs text-content-muted">
                {t('dashboard.unitsSold', { count: product.unitsSold })}
              </p>
            </div>
            <span className="text-sm font-semibold tabular-nums">
              {formatCoins(product.revenue)}
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
};
