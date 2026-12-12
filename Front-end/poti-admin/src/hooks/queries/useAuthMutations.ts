import { useNavigate } from 'react-router-dom';
import { routes } from '@/config/routes';
import { useMutation } from '@tanstack/react-query';
import { useAuthStore } from '@/store/authStore';
import { authService } from '@/api/services/authService';

export const useLogin = () => {
  const navigate = useNavigate();
  const setSession = useAuthStore((state) => state.setSession);
  return useMutation({
    mutationFn: authService.login,
    onSuccess: (session) => {
      setSession(session);
      navigate(routes.dashboard, { replace: true });
    },
  });
};
