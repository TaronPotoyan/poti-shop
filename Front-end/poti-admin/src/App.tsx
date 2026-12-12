import { routes } from '@/config/routes';
import { ApiError } from '@/api/apiError';
import { useAuthStore } from '@/store/authStore';
import { Layout } from '@/components/Layout/Layout';
import { Toaster } from '@/components/Toaster/Toaster';
import { LoginPage } from '@/pages/LoginPage/LoginPage';
import { UsersPage } from '@/pages/UsersPage/UsersPage';
import { OrdersPage } from '@/pages/OrdersPage/OrdersPage';
import { NotFoundPage } from '@/pages/NotFoundPage/NotFoundPage';
import { ProductsPage } from '@/pages/ProductsPage/ProductsPage';
import { DashboardPage } from '@/pages/DashboardPage/DashboardPage';
import { ProtectedRoute } from '@/components/ProtectedRoute/ProtectedRoute';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import {
  QueryCache,
  QueryClient,
  QueryClientProvider,
} from '@tanstack/react-query';

const isUnauthorized = (error: unknown) =>
  error instanceof ApiError && (error.status === 401 || error.status === 403);

const queryClient = new QueryClient({
  queryCache: new QueryCache({
    onError: (error) =>
      isUnauthorized(error) && useAuthStore.getState().logout(),
  }),
  defaultOptions: {
    queries: {
      staleTime: 30_000,
      refetchOnWindowFocus: false,
      retry: (failureCount, error) =>
        !(
          error instanceof ApiError &&
          error.status >= 400 &&
          error.status < 500
        ) && failureCount < 2,
    },
  },
});

export const App = () => (
  <QueryClientProvider client={queryClient}>
    <BrowserRouter>
      <Routes>
        <Route path={routes.login} element={<LoginPage />} />
        <Route
          element={
            <ProtectedRoute>
              <Layout />
            </ProtectedRoute>
          }
        >
          <Route path={routes.dashboard} element={<DashboardPage />} />
          <Route path={routes.products} element={<ProductsPage />} />
          <Route path={routes.orders} element={<OrdersPage />} />
          <Route path={routes.users} element={<UsersPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Route>
      </Routes>
    </BrowserRouter>
    <Toaster />
  </QueryClientProvider>
);
