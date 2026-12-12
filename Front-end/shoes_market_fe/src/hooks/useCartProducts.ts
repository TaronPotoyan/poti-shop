import { useMemo } from 'react';
import { useCartStore } from '@/store/cartStore';
import { useProductsByIds } from './queries/useProductQueries';

export const useCartProducts = () => {
  const items = useCartStore((state) => state.items);
  const productIds = useMemo(
    () => [...new Set(items.map((item) => item.productId))].sort(),
    [items],
  );
  const productsQuery = useProductsByIds(productIds);

  const lines = useMemo(() => {
    const productMap = new Map(
      (productsQuery.data?.items ?? []).map((product) => [product.id, product]),
    );
    return items.flatMap((item) => {
      const product = productMap.get(item.productId);
      return product
        ? [{ ...item, product, lineTotal: product.price * item.quantity }]
        : [];
    });
  }, [items, productsQuery.data]);

  const subtotal = lines.reduce((sum, line) => sum + line.lineTotal, 0);
  const savings = lines.reduce(
    (sum, line) =>
      sum +
      ((line.product.oldPrice ?? line.product.price) - line.product.price) *
        line.quantity,
    0,
  );

  return {
    items,
    lines,
    subtotal,
    savings,
    isLoading: productsQuery.isLoading && productIds.length > 0,
  };
};
