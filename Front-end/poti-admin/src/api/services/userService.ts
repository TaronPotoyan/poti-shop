import { httpClient } from '../httpClient';
import type { PaginatedResponse } from '@/types/pagination';
import type {
  AdminUser,
  BalanceAdjustmentPayload,
  UserListParams,
} from '@/types/user';

export const userService = {
  list: (params: UserListParams) =>
    httpClient.get<PaginatedResponse<AdminUser>>('/admin/users', { ...params }),
  adjustBalance: (id: string, payload: BalanceAdjustmentPayload) =>
    httpClient.post<AdminUser>(`/admin/users/${id}/balance`, payload),
  setBlocked: (id: string, isBlocked: boolean) =>
    httpClient.patch<AdminUser>(`/admin/users/${id}/block`, { isBlocked }),
};
