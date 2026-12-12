import { mockError } from '../mockError';
import { mockDb } from '../mockDb';
import type { MockRoute } from '../mockTypes';
import type { MockUserRecord } from '../data/seed';
import type { AdminUser, BalanceAdjustmentPayload } from '@/types/user';
import { matchesQuery, paginate, requireAdmin } from '../mockHelpers';

const toAdminUser = ({
  password: _password,
  ...user
}: MockUserRecord): AdminUser => {
  const orders = mockDb
    .getOrders()
    .filter(
      (order) => order.userId === user.id && order.status !== 'cancelled',
    );
  return {
    ...user,
    ordersCount: orders.length,
    totalSpent: orders.reduce((sum, order) => sum + order.total, 0),
  };
};

const findCustomer = (id: string) => {
  const user = mockDb.findUser(id);
  if (!user) throw mockError('userNotFound', 404);
  return user;
};

export const userHandlers: MockRoute[] = [
  {
    method: 'GET',
    path: '/admin/users',
    handle: ({ token, query }) => {
      requireAdmin(token);
      const users = mockDb
        .getUsers()
        .filter((user) =>
          matchesQuery(query.query, user.name, user.email, user.id),
        )
        .toSorted((first, second) =>
          second.createdAt.localeCompare(first.createdAt),
        )
        .map(toAdminUser);
      return paginate(users, query);
    },
  },
  {
    method: 'POST',
    path: '/admin/users/:id/balance',
    handle: ({ token, params, body }) => {
      requireAdmin(token);
      const user = findCustomer(params.id);
      const { amount, reason } = body as BalanceAdjustmentPayload;
      if (!Number.isFinite(amount) || amount === 0)
        throw mockError('nonZeroAmount', 422);
      if (!reason?.trim()) throw mockError('reasonRequired', 422);
      if (user.balance + amount < 0) throw mockError('balanceNegative', 422);
      return toAdminUser(
        mockDb.updateUser(user.id, { balance: user.balance + amount })!,
      );
    },
  },
  {
    method: 'PATCH',
    path: '/admin/users/:id/block',
    handle: ({ token, params, body }) => {
      const admin = requireAdmin(token);
      const user = findCustomer(params.id);
      if (user.id === admin.id) throw mockError('cannotBlockSelf', 422);
      const { isBlocked } = body as { isBlocked: boolean };
      return toAdminUser(mockDb.updateUser(user.id, { isBlocked })!);
    },
  },
];
