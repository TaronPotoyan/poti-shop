import { queryKeys } from './queryKeys';
import { useQuery } from '@tanstack/react-query';
import { statsService } from '@/api/services/statsService';

export const useStatsQuery = () =>
  useQuery({ queryKey: queryKeys.stats, queryFn: statsService.getDashboard });
