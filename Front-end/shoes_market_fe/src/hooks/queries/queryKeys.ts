import type { ProductFilters } from '@/types/product';

export const queryKeys = {
  infiniteProducts: (filters: ProductFilters) =>
    ['products', 'infinite', filters] as const,
  productsByIds: (ids: string[]) => ['products', 'byIds', ids] as const,
  product: (id: string) => ['product', id] as const,
  relatedProducts: (id: string) => ['product', id, 'related'] as const,
  trendingProducts: ['products', 'trending'] as const,
  newProducts: ['products', 'new'] as const,
  saleProducts: ['products', 'sale'] as const,
  suggestions: (query: string) => ['products', 'suggestions', query] as const,
  filterOptions: ['products', 'filters'] as const,
  me: ['users', 'me'] as const,
  orders: ['orders'] as const,
};
