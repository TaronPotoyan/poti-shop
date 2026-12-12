import { mockError } from '../mockError';
import { mockDb } from '../mockDb';
import type { MockRoute } from '../mockTypes';
import type { LoginPayload } from '@/types/user';
import { createMockToken, requireAdmin } from '../mockHelpers';

const toSession = (user: { id: string; email: string; name: string }) => ({
  token: createMockToken(user.id),
  admin: { id: user.id, email: user.email, name: user.name },
});

export const authHandlers: MockRoute[] = [
  {
    method: 'POST',
    path: '/admin/auth/login',
    handle: ({ body }) => {
      const { email, password } = body as LoginPayload;
      const user = mockDb.findUserByEmail(email);
      if (!user || user.password !== password)
        throw mockError('invalidCredentials', 401);
      if (user.role !== 'admin') throw mockError('noAdminAccess', 403);
      return toSession(user);
    },
  },
  {
    method: 'GET',
    path: '/admin/auth/me',
    handle: ({ token }) => toSession(requireAdmin(token)).admin,
  },
];
