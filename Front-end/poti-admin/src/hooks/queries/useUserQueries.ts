import { i18n } from '@/i18n/i18n';
import { queryKeys } from './queryKeys';
import { useToastStore } from '@/store/toastStore';
import { userService } from '@/api/services/userService';
import { getErrorMessage } from '@/helpers/getErrorMessage';
import type { BalanceAdjustmentPayload, UserListParams } from '@/types/user';
import {
  keepPreviousData,
  useMutation,
  useQuery,
  useQueryClient,
} from '@tanstack/react-query';

export const useUsersQuery = (params: UserListParams) =>
  useQuery({
    queryKey: queryKeys.users.list(params),
    queryFn: () => userService.list(params),
    placeholderData: keepPreviousData,
  });

const useUserMutation = <TVariables>(
  mutationFn: (variables: TVariables) => Promise<unknown>,
  successKey: 'users.balanceUpdated' | 'users.updated',
) => {
  const queryClient = useQueryClient();
  const showToast = useToastStore((state) => state.showToast);
  return useMutation({
    mutationFn,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: queryKeys.users.all });
      showToast(i18n.t(successKey));
    },
    onError: (error) => showToast(getErrorMessage(error), 'error'),
  });
};

export const useAdjustBalance = () =>
  useUserMutation(
    ({ id, payload }: { id: string; payload: BalanceAdjustmentPayload }) =>
      userService.adjustBalance(id, payload),
    'users.balanceUpdated',
  );

export const useSetUserBlocked = () =>
  useUserMutation(
    ({ id, isBlocked }: { id: string; isBlocked: boolean }) =>
      userService.setBlocked(id, isBlocked),
    'users.updated',
  );
