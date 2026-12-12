import { routes } from '@/config/routes';
import type { ReactNode } from 'react';
import { useAuthStore } from '@/store/authStore';
import { Navigate, useLocation } from 'react-router-dom';

export const ProtectedRoute = ({ children }: { children: ReactNode }) => {
  const token = useAuthStore((state) => state.token);
  const location = useLocation();
  if (!token)
    return (
      <Navigate to={routes.login} replace state={{ from: location.pathname }} />
    );
  return children;
};
