import { queryKeys } from './queryKeys';
import type { CreateOrderPayload } from '@/types/order';
import { orderService } from '@/api/services/orderService';
import { useAuthStore, useIsAuthenticated } from '@/store/authStore';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';

export const useOrders = () => {
  const isAuthenticated = useIsAuthenticated();
  return useQuery({
    queryKey: queryKeys.orders,
    queryFn: orderService.getOrders,
    enabled: isAuthenticated,
  });
};

export const useCreateOrder = () => {
  const queryClient = useQueryClient();
  const setUser = useAuthStore((state) => state.setUser);
  return useMutation({
    mutationFn: (payload: CreateOrderPayload) =>
      orderService.createOrder(payload),
    onSuccess: ({ user }) => {
      setUser(user);
      queryClient.invalidateQueries({ queryKey: queryKeys.orders });
    },
  });
};
