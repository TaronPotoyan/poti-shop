import type { User } from '@/types/user';
import { httpClient } from '@/api/httpClient';
import type { CreateOrderPayload, Order } from '@/types/order';

export const orderService = {
  getOrders: () => httpClient.get<Order[]>('/orders'),
  createOrder: (payload: CreateOrderPayload) =>
    httpClient.post<{ order: Order; user: User }>('/orders', payload),
};
