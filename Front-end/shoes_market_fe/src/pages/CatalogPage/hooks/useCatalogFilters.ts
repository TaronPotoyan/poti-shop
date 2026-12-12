import { useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import type { ProductFilters } from '@/types/product';
import {
  countActiveFilters,
  filtersToParams,
  parseFiltersFromParams,
} from '../helpers/filterSearchParams';

export const catalogPageSize = 12;

export const useCatalogFilters = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const filters = useMemo(
    () => parseFiltersFromParams(searchParams),
    [searchParams],
  );

  const updateFilters = (changes: Partial<ProductFilters>) => {
    setSearchParams(filtersToParams({ ...filters, ...changes }), {
      replace: true,
    });
  };

  const clearFilters = () =>
    setSearchParams(
      filtersToParams({ query: filters.query, sort: filters.sort }),
    );

  return {
    filters,
    queryFilters: { ...filters, pageSize: catalogPageSize },
    activeFilterCount: countActiveFilters(filters),
    updateFilters,
    clearFilters,
  };
};
