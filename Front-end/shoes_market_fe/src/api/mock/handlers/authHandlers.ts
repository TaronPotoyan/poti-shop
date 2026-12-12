import { mockDb } from '../mockDb';
import { ApiError } from '@/api/apiError';
import { createId } from '@/helpers/createId';
import type { MockRoute } from '../mockTypes';
import { createMockToken, toPublicUser } from '../mockHelpers';
import { isValidEmail, validatePassword } from '@/helpers/validators';
import type { AuthResponse, LoginPayload, RegisterPayload } from '@/types/user';

const welcomeBonus = 100;

export const authHandlers: MockRoute[] = [
  {
    method: 'POST',
    path: '/auth/login',
    handle: ({ body }) => {
      const { email, password } = body as LoginPayload;
      const user = mockDb.findUserByEmail(email);
      if (!user || user.password !== password)
        throw new ApiError('Invalid email or password', 401);
      const response: AuthResponse = {
        token: createMockToken(user.id),
        user: toPublicUser(user),
      };
      return response;
    },
  },
  {
    method: 'POST',
    path: '/auth/register',
    handle: ({ body }) => {
      const { email, password, name } = body as RegisterPayload;
      if (!isValidEmail(email))
        throw new ApiError('Please enter a valid email', 422);
      const passwordError = validatePassword(password);
      if (passwordError) throw new ApiError(passwordError, 422);
      if (mockDb.findUserByEmail(email))
        throw new ApiError('An account with this email already exists', 409);
      const user = mockDb.addUser({
        id: createId('u'),
        email: email.trim(),
        name: name.trim() || email.split('@')[0],
        password,
        avatarUrl: mockDb.defaultAvatar(email),
        balance: welcomeBonus,
        createdAt: new Date().toISOString(),
      });
      const response: AuthResponse = {
        token: createMockToken(user.id),
        user: toPublicUser(user),
      };
      return response;
    },
  },
];
