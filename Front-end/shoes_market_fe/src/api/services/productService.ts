import { httpClient } from '@/api/httpClient';
import type {
  FilterOptions,
  PaginatedResponse,
  Product,
  ProductFilters,
} from '@/types/product';

export const productService = {
  getProducts: (filters: ProductFilters = {}) =>
    httpClient.get<PaginatedResponse<Product>>('/products', { ...filters }),
  getProductsByIds: (ids: string[]) =>
    httpClient.get<PaginatedResponse<Product>>('/products', {
      ids,
      pageSize: Math.max(ids.length, 1),
    }),
  getProduct: (id: string) => httpClient.get<Product>(`/products/${id}`),
  getRelatedProducts: (id: string) =>
    httpClient.get<Product[]>(`/products/${id}/related`),
  getTrendingProducts: () => httpClient.get<Product[]>('/products/trending'),
  getNewProducts: () => httpClient.get<Product[]>('/products/new'),
  getSaleProducts: () => httpClient.get<Product[]>('/products/sale'),
  getSuggestions: (query: string) =>
    httpClient.get<Product[]>('/products/suggestions', { query }),
  getFilterOptions: () => httpClient.get<FilterOptions>('/products/filters'),
};
