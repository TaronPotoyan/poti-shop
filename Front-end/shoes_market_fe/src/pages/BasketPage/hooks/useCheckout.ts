import { i18n } from '@/i18n/i18n';
import { routes } from '@/config/routes';
import { showToast } from '@/store/toastStore';
import { useAuthStore } from '@/store/authStore';
import { useCartStore } from '@/store/cartStore';
import { useLocation, useNavigate } from 'react-router-dom';
import { getErrorMessage } from '@/helpers/getErrorMessage';
import { useCreateOrder } from '@/hooks/queries/useOrderQueries';

export const useCheckout = (subtotal: number) => {
  const user = useAuthStore((state) => state.user);
  const items = useCartStore((state) => state.items);
  const clearCart = useCartStore((state) => state.clear);
  const createOrder = useCreateOrder();
  const navigate = useNavigate();
  const location = useLocation();

  const balance = user?.balance ?? 0;
  const missingCoins = Math.max(subtotal - balance, 0);

  const checkout = () => {
    if (!user) {
      navigate(routes.login, { state: { from: location.pathname } });
      return;
    }
    createOrder.mutate(
      {
        items: items.map(({ productId, size, quantity }) => ({
          productId,
          size,
          quantity,
        })),
      },
      {
        onSuccess: () => {
          clearCart();
          showToast(i18n.t('basket.orderPlaced'));
          navigate(routes.orders);
        },
        onError: (error) => showToast(getErrorMessage(error), 'error'),
      },
    );
  };

  return {
    isAuthenticated: Boolean(user),
    balance,
    missingCoins,
    hasEnoughBalance: missingCoins === 0,
    checkout,
    isCheckingOut: createOrder.isPending,
  };
};
