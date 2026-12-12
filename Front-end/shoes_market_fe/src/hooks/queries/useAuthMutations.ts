import { useAuthStore } from '@/store/authStore';
import { authService } from '@/api/services/authService';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import type { AuthResponse, LoginPayload, RegisterPayload } from '@/types/user';

const useSessionMutation = <TPayload>(
  mutationFn: (payload: TPayload) => Promise<AuthResponse>,
) => {
  const setSession = useAuthStore((state) => state.setSession);
  return useMutation({
    mutationFn,
    onSuccess: ({ token, user }) => setSession(token, user),
  });
};

export const useLogin = () =>
  useSessionMutation((payload: LoginPayload) => authService.login(payload));

export const useRegister = () =>
  useSessionMutation((payload: RegisterPayload) =>
    authService.register(payload),
  );

export const useLogout = () => {
  const logout = useAuthStore((state) => state.logout);
  const queryClient = useQueryClient();
  return () => {
    logout();
    queryClient.removeQueries({ queryKey: ['orders'] });
    queryClient.removeQueries({ queryKey: ['users'] });
  };
};
