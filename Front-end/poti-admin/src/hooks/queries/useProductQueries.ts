import { i18n } from '@/i18n/i18n';
import { queryKeys } from './queryKeys';
import { useToastStore } from '@/store/toastStore';
import { getErrorMessage } from '@/helpers/getErrorMessage';
import { productService } from '@/api/services/productService';
import type { AdminProductListParams, ProductInput } from '@/types/product';
import {
  keepPreviousData,
  useMutation,
  useQuery,
  useQueryClient,
} from '@tanstack/react-query';

export const useProductsQuery = (params: AdminProductListParams) =>
  useQuery({
    queryKey: queryKeys.products.list(params),
    queryFn: () => productService.list(params),
    placeholderData: keepPreviousData,
  });

const useProductMutation = <TVariables>(
  mutationFn: (variables: TVariables) => Promise<unknown>,
  successKey: 'products.created' | 'products.saved' | 'products.deleted',
) => {
  const queryClient = useQueryClient();
  const showToast = useToastStore((state) => state.showToast);
  return useMutation({
    mutationFn,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: queryKeys.products.all });
      queryClient.invalidateQueries({ queryKey: queryKeys.stats });
      showToast(i18n.t(successKey));
    },
    onError: (error) => showToast(getErrorMessage(error), 'error'),
  });
};

export const useCreateProduct = () =>
  useProductMutation(productService.create, 'products.created');

export const useUpdateProduct = () =>
  useProductMutation(
    ({ id, input }: { id: string; input: ProductInput }) =>
      productService.update(id, input),
    'products.saved',
  );

export const useDeleteProduct = () =>
  useProductMutation(productService.remove, 'products.deleted');
