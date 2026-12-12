import { mockError } from './mockError';
import { mockDb } from './mockDb';
import type { PaginatedResponse } from '@/types/pagination';

export const mockTokenPrefix = 'mock-admin-token-';

export const createMockToken = (userId: string) =>
  `${mockTokenPrefix}${userId}`;

export const requireAdmin = (token: string | null) => {
  const userId = token?.startsWith(mockTokenPrefix)
    ? token.slice(mockTokenPrefix.length)
    : null;
  const user = userId ? mockDb.findUser(userId) : undefined;
  if (!user) throw mockError('loginRequired', 401);
  if (user.role !== 'admin') throw mockError('adminRequired', 403);
  return user;
};

export const simulateLatency = (min = 150, max = 450) =>
  new Promise((resolve) =>
    setTimeout(resolve, min + Math.random() * (max - min)),
  );

export const parseNumber = (value: string | undefined, fallback: number) => {
  const parsed = Number(value);
  return value && Number.isFinite(parsed) ? parsed : fallback;
};

export const matchesQuery = (query: string | undefined, ...fields: string[]) =>
  !query ||
  fields.some((field) =>
    field.toLowerCase().includes(query.trim().toLowerCase()),
  );

export const paginate = <T>(
  items: T[],
  query: Record<string, string | undefined>,
): PaginatedResponse<T> => {
  const page = Math.max(1, parseNumber(query.page, 1));
  const pageSize = Math.max(1, parseNumber(query.pageSize, 10));
  return {
    items: items.slice((page - 1) * pageSize, page * pageSize),
    total: items.length,
    page,
    pageSize,
    totalPages: Math.max(1, Math.ceil(items.length / pageSize)),
  };
};

export const createId = (prefix: string) =>
  `${prefix}_${Date.now().toString(36)}${Math.random().toString(36).slice(2, 6)}`;
