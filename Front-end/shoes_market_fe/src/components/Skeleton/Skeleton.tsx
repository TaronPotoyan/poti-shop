import { cn } from '@/helpers/cn';
import './Skeleton.css';

export const Skeleton = ({ className }: { className?: string }) => (
  <div aria-hidden="true" className={cn('skeleton', className)} />
);

export const ProductCardSkeleton = () => (
  <div className="flex flex-col gap-2.5 sm:gap-3">
    <Skeleton className="aspect-[3/4] w-full rounded-md" />
    <Skeleton className="h-3 w-1/3" />
    <Skeleton className="h-4 w-3/4" />
    <Skeleton className="h-4 w-1/4" />
  </div>
);

export const SearchSuggestionSkeleton = () => (
  <div className="flex items-center gap-3 px-4 py-2.5">
    <Skeleton className="size-12 shrink-0" />
    <div className="flex flex-1 flex-col gap-2">
      <Skeleton className="h-3 w-1/4" />
      <Skeleton className="h-4 w-2/3" />
    </div>
    <Skeleton className="h-4 w-14" />
  </div>
);

export const PageSkeleton = () => (
  <div
    className="container-page flex flex-col gap-6 py-6 sm:py-8"
    role="status"
    aria-busy="true"
  >
    <div className="flex flex-col items-center gap-3 border-b border-line pb-6">
      <Skeleton className="h-8 w-1/2 max-w-xs" />
      <Skeleton className="h-4 w-1/3 max-w-40" />
    </div>
    <div className="grid grid-cols-2 gap-x-3 gap-y-8 sm:gap-x-5 md:grid-cols-3 xl:grid-cols-4">
      {Array.from({ length: 4 }, (_, index) => (
        <ProductCardSkeleton key={index} />
      ))}
    </div>
  </div>
);
