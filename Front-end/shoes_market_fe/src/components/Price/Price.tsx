import { cn } from '@/helpers/cn';
import { formatCoins, formatUsd } from '@/helpers/formatCoins';

interface PriceProps {
  price: number;
  oldPrice?: number;
  showUsd?: boolean;
  className?: string;
}

export const Price = ({
  price,
  oldPrice,
  showUsd = false,
  className,
}: PriceProps) => (
  <div className={cn('flex flex-wrap items-baseline gap-x-2', className)}>
    <span className={cn('font-bold', oldPrice && 'text-brand')}>
      {formatCoins(price)}
    </span>
    {oldPrice && (
      <span className="text-[0.85em] font-normal text-content-muted line-through">
        {formatCoins(oldPrice)}
      </span>
    )}
    {showUsd && (
      <span className="text-xs text-content-muted">≈ {formatUsd(price)}</span>
    )}
  </div>
);
