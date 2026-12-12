import { i18n } from '@/i18n/i18n';
import { queryKeys } from './queryKeys';
import { useToastStore } from '@/store/toastStore';
import { getErrorMessage } from '@/helpers/getErrorMessage';
import { orderService } from '@/api/services/orderService';
import type { OrderListParams, OrderStatus } from '@/types/order';
import {
  keepPreviousData,
  useMutation,
  useQuery,
  useQueryClient,
} from '@tanstack/react-query';

export const useOrdersQuery = (params: OrderListParams) =>
  useQuery({
    queryKey: queryKeys.orders.list(params),
    queryFn: () => orderService.list(params),
    placeholderData: keepPreviousData,
  });

export const useUpdateOrderStatus = () => {
  const queryClient = useQueryClient();
  const showToast = useToastStore((state) => state.showToast);
  return useMutation({
    mutationFn: ({ id, status }: { id: string; status: OrderStatus }) =>
      orderService.updateStatus(id, status),
    onSuccess: (order) => {
      queryClient.invalidateQueries({ queryKey: queryKeys.orders.all });
      queryClient.invalidateQueries({ queryKey: queryKeys.users.all });
      queryClient.invalidateQueries({ queryKey: queryKeys.stats });
      showToast(
        order.status === 'cancelled'
          ? i18n.t('orders.cancelledToast', { name: order.customerName })
          : i18n.t('orders.statusUpdated'),
      );
    },
    onError: (error) => showToast(getErrorMessage(error), 'error'),
  });
};
