import { lazy, Suspense } from 'react';
import { routes } from '@/config/routes';
import { ApiError } from '@/api/apiError';
import { useAuthStore } from '@/store/authStore';
import { Layout } from '@/components/Layout/Layout';
import { HomePage } from '@/pages/HomePage/HomePage';
import { PageSkeleton } from '@/components/Skeleton/Skeleton';
import { SplashScreen } from '@/components/SplashScreen/SplashScreen';
import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import { ProtectedRoute } from '@/components/ProtectedRoute/ProtectedRoute';
import {
  QueryCache,
  QueryClient,
  QueryClientProvider,
} from '@tanstack/react-query';

const lazyPage = <TModule extends Record<string, React.ComponentType>>(
  loader: () => Promise<TModule>,
  exportName: keyof TModule,
) => lazy(async () => ({ default: (await loader())[exportName] }));

const CatalogPage = lazyPage(
  () => import('@/pages/CatalogPage/CatalogPage'),
  'CatalogPage',
);
const ProductPage = lazyPage(
  () => import('@/pages/ProductPage/ProductPage'),
  'ProductPage',
);
const BasketPage = lazyPage(
  () => import('@/pages/BasketPage/BasketPage'),
  'BasketPage',
);
const LikedPage = lazyPage(
  () => import('@/pages/LikedPage/LikedPage'),
  'LikedPage',
);
const OrdersPage = lazyPage(
  () => import('@/pages/OrdersPage/OrdersPage'),
  'OrdersPage',
);
const ProfilePage = lazyPage(
  () => import('@/pages/ProfilePage/ProfilePage'),
  'ProfilePage',
);
const LoginPage = lazyPage(
  () => import('@/pages/LoginPage/LoginPage'),
  'LoginPage',
);
const RegisterPage = lazyPage(
  () => import('@/pages/RegisterPage/RegisterPage'),
  'RegisterPage',
);
const AuthCallbackPage = lazyPage(
  () => import('@/pages/AuthCallbackPage/AuthCallbackPage'),
  'AuthCallbackPage',
);
const NotFoundPage = lazyPage(
  () => import('@/pages/NotFoundPage/NotFoundPage'),
  'NotFoundPage',
);

const queryClient = new QueryClient({
  queryCache: new QueryCache({
    onError: (error) => {
      if (error instanceof ApiError && error.status === 401)
        useAuthStore.getState().logout();
    },
  }),
  defaultOptions: {
    queries: {
      staleTime: 60_000,
      refetchOnWindowFocus: false,
      retry: (failureCount, error) =>
        !(error instanceof ApiError && error.status < 500) && failureCount < 2,
    },
  },
});

const pageFallback = <PageSkeleton />;

const withSuspense = (element: React.ReactNode) => (
  <Suspense fallback={pageFallback}>{element}</Suspense>
);

const router = createBrowserRouter([
  {
    element: <Layout />,
    children: [
      { path: routes.home, element: <HomePage /> },
      { path: routes.catalog, element: withSuspense(<CatalogPage />) },
      { path: '/product/:productId', element: withSuspense(<ProductPage />) },
      { path: routes.basket, element: withSuspense(<BasketPage />) },
      { path: routes.liked, element: withSuspense(<LikedPage />) },
      { path: routes.login, element: withSuspense(<LoginPage />) },
      { path: routes.register, element: withSuspense(<RegisterPage />) },
      {
        path: routes.authCallback,
        element: withSuspense(<AuthCallbackPage />),
      },
      {
        path: routes.orders,
        element: (
          <ProtectedRoute>{withSuspense(<OrdersPage />)}</ProtectedRoute>
        ),
      },
      {
        path: routes.profile,
        element: (
          <ProtectedRoute>{withSuspense(<ProfilePage />)}</ProtectedRoute>
        ),
      },
      { path: '*', element: withSuspense(<NotFoundPage />) },
    ],
  },
]);

export const App = () => (
  <QueryClientProvider client={queryClient}>
    <SplashScreen />
    <RouterProvider router={router} />
  </QueryClientProvider>
);
