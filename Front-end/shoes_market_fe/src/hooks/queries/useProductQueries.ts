import { queryKeys } from './queryKeys';
import type { ProductFilters } from '@/types/product';
import { productService } from '@/api/services/productService';
import {
  keepPreviousData,
  useInfiniteQuery,
  useQuery,
} from '@tanstack/react-query';

export const useInfiniteProducts = (filters: ProductFilters) =>
  useInfiniteQuery({
    queryKey: queryKeys.infiniteProducts(filters),
    queryFn: ({ pageParam }) =>
      productService.getProducts({ ...filters, page: pageParam }),
    initialPageParam: 1,
    getNextPageParam: (lastPage) =>
      lastPage.page < lastPage.totalPages ? lastPage.page + 1 : undefined,
    placeholderData: keepPreviousData,
  });

export const useProductsByIds = (ids: string[]) =>
  useQuery({
    queryKey: queryKeys.productsByIds(ids),
    queryFn: () => productService.getProductsByIds(ids),
    enabled: ids.length > 0,
    placeholderData: keepPreviousData,
  });

export const useProduct = (id: string) =>
  useQuery({
    queryKey: queryKeys.product(id),
    queryFn: () => productService.getProduct(id),
    enabled: Boolean(id),
  });

export const useRelatedProducts = (id: string) =>
  useQuery({
    queryKey: queryKeys.relatedProducts(id),
    queryFn: () => productService.getRelatedProducts(id),
  });

export const useTrendingProducts = () =>
  useQuery({
    queryKey: queryKeys.trendingProducts,
    queryFn: productService.getTrendingProducts,
  });

export const useNewProducts = () =>
  useQuery({
    queryKey: queryKeys.newProducts,
    queryFn: productService.getNewProducts,
  });

export const useSaleProducts = () =>
  useQuery({
    queryKey: queryKeys.saleProducts,
    queryFn: productService.getSaleProducts,
  });

export const useSuggestions = (query: string) =>
  useQuery({
    queryKey: queryKeys.suggestions(query),
    queryFn: () => productService.getSuggestions(query),
    enabled: query.trim().length > 1,
  });

export const useFilterOptions = () =>
  useQuery({
    queryKey: queryKeys.filterOptions,
    queryFn: productService.getFilterOptions,
    staleTime: Infinity,
  });
