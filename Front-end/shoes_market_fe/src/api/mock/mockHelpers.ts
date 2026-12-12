import type { User } from '@/types/user';
import { ApiError } from '@/api/apiError';
import { mockDb, type MockUserRecord } from './mockDb';

export const mockTokenPrefix = 'mock-token-';

export const createMockToken = (userId: string) =>
  `${mockTokenPrefix}${userId}`;

export const toPublicUser = ({
  password: _password,
  ...user
}: MockUserRecord): User => user;

export const requireUser = (token: string | null) => {
  const userId = token?.startsWith(mockTokenPrefix)
    ? token.slice(mockTokenPrefix.length)
    : null;
  const user = userId ? mockDb.findUserById(userId) : undefined;
  if (!user) throw new ApiError('Please log in to continue', 401);
  return user;
};

export const simulateLatency = (min = 250, max = 650) =>
  new Promise((resolve) =>
    setTimeout(resolve, min + Math.random() * (max - min)),
  );

export const parseList = (value: string | undefined) =>
  value ? value.split(',').filter(Boolean) : [];

export const parseNumber = (value: string | undefined) => {
  if (value === undefined || value === '') return undefined;
  const parsed = Number(value);
  return Number.isFinite(parsed) ? parsed : undefined;
};
