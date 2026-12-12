import { queryKeys } from './queryKeys';
import { userService } from '@/api/services/userService';
import { useMutation, useQuery } from '@tanstack/react-query';
import { useAuthStore, useIsAuthenticated } from '@/store/authStore';
import type {
  ChangeEmailPayload,
  ChangePasswordPayload,
  User,
} from '@/types/user';

export const useMe = () => {
  const isAuthenticated = useIsAuthenticated();
  const setUser = useAuthStore((state) => state.setUser);
  return useQuery({
    queryKey: queryKeys.me,
    queryFn: async () => {
      const user = await userService.getMe();
      setUser(user);
      return user;
    },
    enabled: isAuthenticated,
  });
};

const useUserMutation = <TPayload>(
  mutationFn: (payload: TPayload) => Promise<User>,
) => {
  const setUser = useAuthStore((state) => state.setUser);
  return useMutation({ mutationFn, onSuccess: setUser });
};

export const useChangeEmail = () =>
  useUserMutation((payload: ChangeEmailPayload) =>
    userService.changeEmail(payload),
  );

export const useChangePassword = () =>
  useUserMutation((payload: ChangePasswordPayload) =>
    userService.changePassword(payload),
  );

export const useUpdateProfile = () =>
  useUserMutation((payload: { name?: string; avatarUrl?: string }) =>
    userService.updateProfile(payload),
  );

export const useTopUpBalance = () =>
  useUserMutation((amount: number) => userService.topUpBalance(amount));
