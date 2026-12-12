import type { TFunction } from 'i18next';
import type {
  Gender,
  ProductCategory,
  ProductFilters,
  ProductSort,
} from '@/types/product';

const listKeys = ['brands', 'categories', 'genders', 'colors'] as const;
const numberListKeys = ['sizes'] as const;
const numberKeys = ['minPrice', 'maxPrice'] as const;
const booleanKeys = ['isOnSale', 'isTrending', 'isNew'] as const;

const readList = (params: URLSearchParams, key: string) =>
  params.get(key)?.split(',').filter(Boolean) ?? [];

const readNumber = (params: URLSearchParams, key: string) => {
  const value = params.get(key);
  if (value === null || value === '') return undefined;
  const parsed = Number(value);
  return Number.isFinite(parsed) ? parsed : undefined;
};

export const parseFiltersFromParams = (
  params: URLSearchParams,
): ProductFilters => ({
  query: params.get('query') ?? undefined,
  brands: readList(params, 'brands'),
  categories: readList(params, 'categories') as ProductCategory[],
  genders: readList(params, 'genders') as Gender[],
  colors: readList(params, 'colors'),
  sizes: readList(params, 'sizes').map(Number).filter(Number.isFinite),
  minPrice: readNumber(params, 'minPrice'),
  maxPrice: readNumber(params, 'maxPrice'),
  isOnSale: params.get('isOnSale') === 'true' || undefined,
  isTrending: params.get('isTrending') === 'true' || undefined,
  isNew: params.get('isNew') === 'true' || undefined,
  sort: (params.get('sort') as ProductSort | null) ?? 'popular',
});

export const filtersToParams = (filters: ProductFilters) => {
  const params = new URLSearchParams();
  if (filters.query) params.set('query', filters.query);
  for (const key of listKeys)
    if (filters[key]?.length) params.set(key, filters[key].join(','));
  for (const key of numberListKeys)
    if (filters[key]?.length) params.set(key, filters[key].join(','));
  for (const key of numberKeys)
    if (filters[key] !== undefined) params.set(key, String(filters[key]));
  for (const key of booleanKeys) if (filters[key]) params.set(key, 'true');
  if (filters.sort && filters.sort !== 'popular')
    params.set('sort', filters.sort);
  return params;
};

export const countActiveFilters = (filters: ProductFilters) =>
  (filters.brands?.length ?? 0) +
  (filters.categories?.length ?? 0) +
  (filters.genders?.length ?? 0) +
  (filters.colors?.length ?? 0) +
  (filters.sizes?.length ?? 0) +
  (filters.minPrice !== undefined || filters.maxPrice !== undefined ? 1 : 0) +
  booleanKeys.filter((key) => filters[key]).length;

export const getCatalogTitle = (filters: ProductFilters, t: TFunction) => {
  if (filters.query) return t('catalog.resultsFor', { query: filters.query });
  if (filters.isOnSale) return t('catalog.sale');
  if (filters.isNew) return t('catalog.newIn');
  if (filters.isTrending) return t('catalog.trending');
  if (filters.brands?.length === 1) return filters.brands[0];
  if (filters.genders?.length === 1) return t(`genders.${filters.genders[0]}`);
  if (filters.categories?.length === 1)
    return t(`categories.${filters.categories[0]}`);
  return t('catalog.allShoes');
};
