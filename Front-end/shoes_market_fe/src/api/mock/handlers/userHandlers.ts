import { mockDb } from '../mockDb';
import { ApiError } from '@/api/apiError';
import { currency } from '@/config/currency';
import type { MockRoute } from '../mockTypes';
import { requireUser, toPublicUser } from '../mockHelpers';
import { isValidEmail, validatePassword } from '@/helpers/validators';
import type { ChangeEmailPayload, ChangePasswordPayload } from '@/types/user';

const maxTopUp = 10_000;

const updateAndReturn = (
  userId: string,
  changes: Parameters<typeof mockDb.updateUser>[1],
) => {
  const updated = mockDb.updateUser(userId, changes);
  if (!updated) throw new ApiError('User not found', 404);
  return toPublicUser(updated);
};

export const userHandlers: MockRoute[] = [
  {
    method: 'GET',
    path: '/users/me',
    handle: ({ token }) => toPublicUser(requireUser(token)),
  },
  {
    method: 'PATCH',
    path: '/users/me/email',
    handle: ({ token, body }) => {
      const user = requireUser(token);
      const { email, password } = body as ChangeEmailPayload;
      if (user.password !== password)
        throw new ApiError('Password is incorrect', 403);
      if (!isValidEmail(email))
        throw new ApiError('Please enter a valid email', 422);
      const existing = mockDb.findUserByEmail(email);
      if (existing && existing.id !== user.id)
        throw new ApiError('This email is already in use', 409);
      return updateAndReturn(user.id, { email: email.trim() });
    },
  },
  {
    method: 'PATCH',
    path: '/users/me/password',
    handle: ({ token, body }) => {
      const user = requireUser(token);
      const { currentPassword, newPassword } = body as ChangePasswordPayload;
      if (user.password !== currentPassword)
        throw new ApiError('Current password is incorrect', 403);
      const passwordError = validatePassword(newPassword);
      if (passwordError) throw new ApiError(passwordError, 422);
      return updateAndReturn(user.id, { password: newPassword });
    },
  },
  {
    method: 'PATCH',
    path: '/users/me/profile',
    handle: ({ token, body }) => {
      const user = requireUser(token);
      const { name, avatarUrl } = body as { name?: string; avatarUrl?: string };
      return updateAndReturn(user.id, {
        ...(name !== undefined && { name: name.trim() || user.name }),
        ...(avatarUrl !== undefined && { avatarUrl }),
      });
    },
  },
  {
    method: 'POST',
    path: '/users/me/balance/top-up',
    handle: ({ token, body }) => {
      const user = requireUser(token);
      const { amount } = body as { amount: number };
      if (!Number.isFinite(amount) || amount <= 0)
        throw new ApiError('Amount must be greater than 0', 422);
      if (amount > maxTopUp)
        throw new ApiError(
          `You can top up at most ${maxTopUp} ${currency.name} at once`,
          422,
        );
      return updateAndReturn(user.id, { balance: user.balance + amount });
    },
  },
];
