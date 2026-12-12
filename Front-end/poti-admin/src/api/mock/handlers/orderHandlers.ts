import { mockError } from '../mockError';
import { mockDb } from '../mockDb';
import type { MockRoute } from '../mockTypes';
import type { OrderStatus } from '@/types/order';
import { orderStatuses } from '@/config/catalog';
import { matchesQuery, paginate, requireAdmin } from '../mockHelpers';

export const orderHandlers: MockRoute[] = [
  {
    method: 'GET',
    path: '/admin/orders',
    handle: ({ token, query }) => {
      requireAdmin(token);
      const orders = mockDb
        .getOrders()
        .filter((order) =>
          matchesQuery(
            query.query,
            order.id,
            order.customerName,
            order.customerEmail,
          ),
        )
        .filter((order) => !query.status || order.status === query.status);
      return paginate(orders, query);
    },
  },
  {
    method: 'PATCH',
    path: '/admin/orders/:id/status',
    handle: ({ token, params, body }) => {
      requireAdmin(token);
      const order = mockDb.findOrder(params.id);
      if (!order) throw mockError('orderNotFound', 404);
      const { status } = body as { status: OrderStatus };
      if (!orderStatuses.includes(status))
        throw mockError('unknownStatus', 422);
      if (status === 'cancelled' && order.status !== 'cancelled') {
        const customer = mockDb.findUser(order.userId);
        if (customer)
          mockDb.updateUser(customer.id, {
            balance: customer.balance + order.total,
          });
      }
      return mockDb.updateOrder(params.id, { status });
    },
  },
];
