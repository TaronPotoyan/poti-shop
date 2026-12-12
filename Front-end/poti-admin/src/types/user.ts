export type UserRole = 'customer' | 'admin';

export interface AdminUser {
  id: string;
  email: string;
  name: string;
  avatarUrl: string;
  balance: number;
  role: UserRole;
  isBlocked: boolean;
  ordersCount: number;
  totalSpent: number;
  createdAt: string;
}

export interface UserListParams {
  query?: string;
  page?: number;
  pageSize?: number;
}

export interface BalanceAdjustmentPayload {
  amount: number;
  reason: string;
}

export interface AdminSession {
  token: string;
  admin: { id: string; email: string; name: string };
}

export interface LoginPayload {
  email: string;
  password: string;
}
