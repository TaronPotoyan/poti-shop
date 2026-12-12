import { mockDb } from '../mockDb';
import type { MockRoute } from '../mockTypes';
import { requireAdmin } from '../mockHelpers';
import type { OrderStatus } from '@/types/order';
import type { DashboardStats, TopProduct } from '@/types/stats';

const dayKey = (date: Date) => date.toISOString().slice(0, 10);

export const statsHandlers: MockRoute[] = [
  {
    method: 'GET',
    path: '/admin/stats',
    handle: ({ token }): DashboardStats => {
      requireAdmin(token);
      const orders = mockDb.getOrders();
      const paidOrders = orders.filter((order) => order.status !== 'cancelled');
      const totalRevenue = paidOrders.reduce(
        (sum, order) => sum + order.total,
        0,
      );

      const revenueByDay = Array.from({ length: 30 }, (_, index) => {
        const date = new Date(Date.now() - (29 - index) * 86_400_000);
        const dayOrders = paidOrders.filter(
          (order) => dayKey(new Date(order.createdAt)) === dayKey(date),
        );
        return {
          date: date.toISOString(),
          revenue: dayOrders.reduce((sum, order) => sum + order.total, 0),
          orders: dayOrders.length,
        };
      });

      const ordersByStatus = orders.reduce(
        (counts, order) => ({
          ...counts,
          [order.status]: counts[order.status] + 1,
        }),
        { processing: 0, shipped: 0, delivered: 0, cancelled: 0 } as Record<
          OrderStatus,
          number
        >,
      );

      const productTotals = new Map<string, TopProduct>();
      for (const item of paidOrders.flatMap((order) => order.items)) {
        const current = productTotals.get(item.productId) ?? {
          productId: item.productId,
          name: item.name,
          image: item.image,
          unitsSold: 0,
          revenue: 0,
        };
        productTotals.set(item.productId, {
          ...current,
          unitsSold: current.unitsSold + item.quantity,
          revenue: current.revenue + item.price * item.quantity,
        });
      }

      return {
        totalRevenue,
        ordersCount: orders.length,
        customersCount: mockDb
          .getUsers()
          .filter((user) => user.role === 'customer').length,
        productsCount: mockDb.getProducts().length,
        averageOrderValue: paidOrders.length
          ? Math.round(totalRevenue / paidOrders.length)
          : 0,
        revenueByDay,
        ordersByStatus,
        topProducts: [...productTotals.values()]
          .toSorted((first, second) => second.revenue - first.revenue)
          .slice(0, 5),
      };
    },
  },
];
