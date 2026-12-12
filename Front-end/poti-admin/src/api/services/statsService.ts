import { httpClient } from '../httpClient';
import type { DashboardStats } from '@/types/stats';

export const statsService = {
  getDashboard: () => httpClient.get<DashboardStats>('/admin/stats'),
};
