import type { Product } from '@/types/product';
import { ProductCard } from '@/components/ProductCard/ProductCard';
import { ProductCardSkeleton } from '@/components/Skeleton/Skeleton';

interface ProductGridProps {
  products: Product[];
  isLoading?: boolean;
  skeletonCount?: number;
  loadingMoreCount?: number;
}

export const ProductGrid = ({
  products,
  isLoading = false,
  skeletonCount = 8,
  loadingMoreCount = 0,
}: ProductGridProps) => (
  <div className="grid grid-cols-2 gap-x-3 gap-y-8 sm:gap-x-5 md:grid-cols-3 xl:grid-cols-4">
    {isLoading
      ? Array.from({ length: skeletonCount }, (_, index) => (
          <ProductCardSkeleton key={index} />
        ))
      : products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
    {!isLoading &&
      Array.from({ length: loadingMoreCount }, (_, index) => (
        <ProductCardSkeleton key={`more-${index}`} />
      ))}
  </div>
);
