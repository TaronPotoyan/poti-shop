import { httpClient } from '../httpClient';
import type { PaginatedResponse } from '@/types/pagination';
import type {
  AdminProductListParams,
  Product,
  ProductInput,
} from '@/types/product';

export const productService = {
  list: (params: AdminProductListParams) =>
    httpClient.get<PaginatedResponse<Product>>('/admin/products', {
      ...params,
    }),
  create: (input: ProductInput) =>
    httpClient.post<Product>('/admin/products', input),
  update: (id: string, input: ProductInput) =>
    httpClient.put<Product>(`/admin/products/${id}`, input),
  remove: (id: string) => httpClient.delete<null>(`/admin/products/${id}`),
};
