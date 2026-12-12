import type { UserListParams } from '@/types/user';
import type { OrderListParams } from '@/types/order';
import type { AdminProductListParams } from '@/types/product';

export const queryKeys = {
  stats: ['stats'] as const,
  products: {
    all: ['products'] as const,
    list: (params: AdminProductListParams) =>
      ['products', 'list', params] as const,
  },
  orders: {
    all: ['orders'] as const,
    list: (params: OrderListParams) => ['orders', 'list', params] as const,
  },
  users: {
    all: ['users'] as const,
    list: (params: UserListParams) => ['users', 'list', params] as const,
  },
};
