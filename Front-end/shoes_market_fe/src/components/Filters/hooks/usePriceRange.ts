import { type FormEvent, useState } from 'react';
import type { ProductFilters } from '@/types/product';

const toInputValue = (value?: number) =>
  value === undefined ? '' : String(value);

const toFilterValue = (value: string) => {
  if (value.trim() === '') return undefined;
  const parsed = Number(value);
  return Number.isFinite(parsed) && parsed >= 0 ? parsed : undefined;
};

export const usePriceRange = (
  filters: ProductFilters,
  bounds: { min: number; max: number },
  onChange: (changes: Partial<ProductFilters>) => void,
) => {
  const [min, setMin] = useState(toInputValue(filters.minPrice));
  const [max, setMax] = useState(toInputValue(filters.maxPrice));
  const [syncedFilters, setSyncedFilters] = useState({
    minPrice: filters.minPrice,
    maxPrice: filters.maxPrice,
  });

  if (
    syncedFilters.minPrice !== filters.minPrice ||
    syncedFilters.maxPrice !== filters.maxPrice
  ) {
    setSyncedFilters({
      minPrice: filters.minPrice,
      maxPrice: filters.maxPrice,
    });
    setMin(toInputValue(filters.minPrice));
    setMax(toInputValue(filters.maxPrice));
  }

  const apply = () => {
    const minPrice = toFilterValue(min);
    const maxPrice = toFilterValue(max);
    if (minPrice === filters.minPrice && maxPrice === filters.maxPrice) return;
    const [lower, upper] =
      minPrice !== undefined && maxPrice !== undefined && minPrice > maxPrice
        ? [maxPrice, minPrice]
        : [minPrice, maxPrice];
    onChange({ minPrice: lower, maxPrice: upper });
  };

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    apply();
  };

  return {
    min,
    max,
    setMin,
    setMax,
    apply,
    handleSubmit,
    bounds,
    isActive: filters.minPrice !== undefined || filters.maxPrice !== undefined,
  };
};
