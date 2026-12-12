import { Link } from 'react-router-dom';
import { routes } from '@/config/routes';
import { useTranslation } from 'react-i18next';
import { showToast } from '@/store/toastStore';
import { Price } from '@/components/Price/Price';
import { useCartStore } from '@/store/cartStore';
import { useCheckout } from './hooks/useCheckout';
import { useLikedStore } from '@/store/likedStore';
import { Button } from '@/components/Button/Button';
import { Skeleton } from '@/components/Skeleton/Skeleton';
import { useCartProducts } from '@/hooks/useCartProducts';
import { formatCoins, formatUsd } from '@/helpers/formatCoins';
import { ButtonLink } from '@/components/ButtonLink/ButtonLink';
import { EmptyState } from '@/components/EmptyState/EmptyState';
import { QuantityStepper } from '@/components/QuantityStepper/QuantityStepper';
import {
  BagIcon,
  CoinIcon,
  HeartIcon,
  TrashIcon,
} from '@/components/Icons/Icons';

const freeDeliveryThreshold = 100;

export const BasketPage = () => {
  const { t } = useTranslation();
  const { items, lines, subtotal, savings, isLoading } = useCartProducts();
  const updateQuantity = useCartStore((state) => state.updateQuantity);
  const removeItem = useCartStore((state) => state.removeItem);
  const likedIds = useLikedStore((state) => state.productIds);
  const toggleLiked = useLikedStore((state) => state.toggleLiked);
  const checkout = useCheckout(subtotal);

  if (!items.length) {
    return (
      <EmptyState
        icon={<BagIcon size={36} />}
        title={t('basket.emptyTitle')}
        description={t('basket.emptyText')}
        action={
          <ButtonLink to={routes.catalog}>
            {t('common.startShopping')}
          </ButtonLink>
        }
      />
    );
  }

  const moveToLiked = (productId: string, size: number) => {
    if (!likedIds.includes(productId)) toggleLiked(productId);
    removeItem(productId, size);
    showToast(t('basket.movedToLiked'), 'info');
  };

  return (
    <div className="container-page pt-5 pb-8 sm:py-8">
      <h1 className="mb-5 text-2xl font-black tracking-tighter uppercase sm:mb-8 sm:text-4xl">
        {t('basket.title')}{' '}
        <span className="text-content-muted">
          ({items.reduce((sum, item) => sum + item.quantity, 0)})
        </span>
      </h1>

      <div className="grid gap-8 lg:grid-cols-[1fr_380px]">
        <ul className="flex flex-col divide-y divide-line border-y border-line">
          {isLoading
            ? items.map((item) => (
                <li
                  key={`${item.productId}-${item.size}`}
                  className="flex gap-4 py-5"
                >
                  <Skeleton className="h-36 w-28" />
                  <div className="flex flex-1 flex-col gap-3">
                    <Skeleton className="h-4 w-1/2" />
                    <Skeleton className="h-4 w-1/4" />
                  </div>
                </li>
              ))
            : lines.map((line) => (
                <li
                  key={`${line.productId}-${line.size}`}
                  className="flex gap-3 py-4 sm:gap-4 sm:py-5"
                >
                  <Link
                    to={routes.product(line.productId)}
                    className="w-24 shrink-0 sm:w-32"
                  >
                    <img
                      src={line.product.images[0]}
                      alt={line.product.name}
                      className="aspect-[3/4] w-full bg-surface-muted object-cover"
                    />
                  </Link>
                  <div className="flex min-w-0 flex-1 flex-col">
                    <div className="flex items-start justify-between gap-3">
                      <div className="min-w-0">
                        <p className="text-xs font-bold tracking-wider text-content-muted uppercase">
                          {line.product.brand}
                        </p>
                        <Link
                          to={routes.product(line.productId)}
                          className="line-clamp-2 hover:text-brand"
                        >
                          {line.product.name}
                        </Link>
                      </div>
                      <button
                        type="button"
                        onClick={() => removeItem(line.productId, line.size)}
                        aria-label={t('basket.remove', {
                          name: line.product.name,
                        })}
                        className="text-content-muted transition-colors hover:text-red-500"
                      >
                        <TrashIcon size={20} />
                      </button>
                    </div>
                    <Price
                      price={line.product.price}
                      oldPrice={line.product.oldPrice}
                      className="mt-2 text-sm"
                    />
                    <p className="mt-1 text-sm text-content-muted">
                      {t('basket.sizeLabel', { size: line.size })}
                    </p>
                    <div className="mt-auto flex flex-wrap items-center justify-between gap-3 pt-4">
                      <QuantityStepper
                        value={line.quantity}
                        onChange={(quantity) =>
                          updateQuantity(line.productId, line.size, quantity)
                        }
                      />
                      <button
                        type="button"
                        onClick={() => moveToLiked(line.productId, line.size)}
                        className="flex items-center gap-1.5 text-xs font-bold tracking-wider uppercase hover:text-brand"
                      >
                        <HeartIcon size={16} /> {t('basket.saveForLater')}
                      </button>
                    </div>
                  </div>
                </li>
              ))}
        </ul>

        <aside className="h-fit border border-line p-5 sm:p-6 lg:sticky lg:top-32">
          <h2 className="mb-5 text-lg font-black tracking-tight uppercase">
            {t('basket.total')}
          </h2>
          <dl className="flex flex-col gap-3 text-sm">
            <div className="flex justify-between">
              <dt>{t('basket.subtotal')}</dt>
              <dd className="font-bold">{formatCoins(subtotal)}</dd>
            </div>
            {savings > 0 && (
              <div className="flex justify-between text-brand">
                <dt>{t('basket.youSave')}</dt>
                <dd className="font-bold">−{formatCoins(savings)}</dd>
              </div>
            )}
            <div className="flex justify-between">
              <dt>{t('basket.delivery')}</dt>
              <dd className="font-bold">
                {subtotal >= freeDeliveryThreshold
                  ? t('basket.free')
                  : t('basket.calculated')}
              </dd>
            </div>
            <div className="flex justify-between border-t border-line pt-3 text-base">
              <dt className="font-bold">{t('basket.total')}</dt>
              <dd className="text-right">
                <span className="block font-black">
                  {formatCoins(subtotal)}
                </span>
                <span className="text-xs text-content-muted">
                  ≈ {formatUsd(subtotal)}
                </span>
              </dd>
            </div>
          </dl>

          {checkout.isAuthenticated && (
            <div className="mt-5 flex items-center gap-3 bg-surface-muted p-3 text-sm">
              <CoinIcon className="text-brand" />
              <div className="flex-1">
                <p>
                  {t('basket.balance')}{' '}
                  <strong>{formatCoins(checkout.balance)}</strong>
                </p>
                {!checkout.hasEnoughBalance && (
                  <p className="text-xs text-red-500">
                    {t('basket.needMore', {
                      amount: formatCoins(checkout.missingCoins),
                    })}{' '}
                    <Link to={routes.profile} className="font-bold underline">
                      {t('basket.topUp')}
                    </Link>
                  </p>
                )}
              </div>
            </div>
          )}

          <Button
            isFullWidth
            size="lg"
            className="mt-5"
            isLoading={checkout.isCheckingOut}
            disabled={
              isLoading ||
              (checkout.isAuthenticated && !checkout.hasEnoughBalance)
            }
            onClick={checkout.checkout}
          >
            {checkout.isAuthenticated
              ? t('basket.pay')
              : t('basket.signInToCheckout')}
          </Button>
          <p className="mt-3 text-center text-xs text-content-muted">
            {t('basket.secure')}
          </p>
        </aside>
      </div>

      <div className="mobileActionBar fixed inset-x-0 bottom-[calc(4rem+env(safe-area-inset-bottom))] z-30 flex items-center gap-3 border-t border-line bg-surface/95 px-4 py-3 backdrop-blur md:hidden">
        <div className="min-w-0 flex-1">
          <p className="text-[11px] font-bold tracking-wider text-content-muted uppercase">
            {t('basket.total')}
          </p>
          <p className="truncate font-black">{formatCoins(subtotal)}</p>
        </div>
        <Button
          isLoading={checkout.isCheckingOut}
          disabled={
            isLoading ||
            (checkout.isAuthenticated && !checkout.hasEnoughBalance)
          }
          onClick={checkout.checkout}
        >
          {checkout.isAuthenticated ? t('basket.payNow') : t('common.signIn')}
        </Button>
      </div>
    </div>
  );
};
