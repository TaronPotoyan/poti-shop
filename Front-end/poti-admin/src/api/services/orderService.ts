import { httpClient } from '../httpClient';
import type { PaginatedResponse } from '@/types/pagination';
import type { AdminOrder, OrderListParams, OrderStatus } from '@/types/order';

export const orderService = {
  list: (params: OrderListParams) =>
    httpClient.get<PaginatedResponse<AdminOrder>>('/admin/orders', {
      ...params,
    }),
  updateStatus: (id: string, status: OrderStatus) =>
    httpClient.patch<AdminOrder>(`/admin/orders/${id}/status`, { status }),
};
