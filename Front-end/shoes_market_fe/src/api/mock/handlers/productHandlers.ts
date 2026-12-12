import { ApiError } from '@/api/apiError';
import type { MockRoute } from '../mockTypes';
import { mockProducts } from '../data/products';
import { parseList, parseNumber } from '../mockHelpers';
import type {
  FilterOptions,
  Gender,
  PaginatedResponse,
  Product,
  ProductCategory,
  ProductSort,
} from '@/types/product';

const matchesQuery = (product: Product, query: string) => {
  const normalized = query.trim().toLowerCase();
  if (!normalized) return true;
  return [product.name, product.brand, product.category, ...product.colors]
    .join(' ')
    .toLowerCase()
    .includes(normalized);
};

const sorters: Record<ProductSort, (a: Product, b: Product) => number> = {
  popular: (a, b) => b.reviewsCount * b.rating - a.reviewsCount * a.rating,
  newest: (a, b) => Date.parse(b.createdAt) - Date.parse(a.createdAt),
  priceAsc: (a, b) => a.price - b.price,
  priceDesc: (a, b) => b.price - a.price,
};

const unique = <T>(values: T[]) => [...new Set(values)];

const matchesGender = (product: Product, genders: Gender[]) =>
  !genders.length ||
  genders.includes(product.gender) ||
  product.gender === 'unisex';

export const productHandlers: MockRoute[] = [
  {
    method: 'GET',
    path: '/products',
    handle: ({ query }) => {
      const ids = parseList(query.ids);
      const brands = parseList(query.brands);
      const categories = parseList(query.categories) as ProductCategory[];
      const genders = parseList(query.genders) as Gender[];
      const sizes = parseList(query.sizes).map(Number);
      const colors = parseList(query.colors);
      const minPrice = parseNumber(query.minPrice);
      const maxPrice = parseNumber(query.maxPrice);
      const sort = (query.sort as ProductSort | undefined) ?? 'popular';
      const page = Math.max(1, parseNumber(query.page) ?? 1);
      const pageSize = Math.max(1, parseNumber(query.pageSize) ?? 12);

      const filtered = mockProducts
        .filter((product) => !ids.length || ids.includes(product.id))
        .filter((product) => matchesQuery(product, query.query ?? ''))
        .filter((product) => !brands.length || brands.includes(product.brand))
        .filter(
          (product) =>
            !categories.length || categories.includes(product.category),
        )
        .filter((product) => matchesGender(product, genders))
        .filter(
          (product) =>
            !sizes.length || product.sizes.some((size) => sizes.includes(size)),
        )
        .filter(
          (product) =>
            !colors.length ||
            product.colors.some((color) => colors.includes(color)),
        )
        .filter(
          (product) => minPrice === undefined || product.price >= minPrice,
        )
        .filter(
          (product) => maxPrice === undefined || product.price <= maxPrice,
        )
        .filter(
          (product) => query.isOnSale !== 'true' || Boolean(product.oldPrice),
        )
        .filter((product) => query.isTrending !== 'true' || product.isTrending)
        .filter((product) => query.isNew !== 'true' || product.isNew)
        .sort(sorters[sort] ?? sorters.popular);

      const response: PaginatedResponse<Product> = {
        items: filtered.slice((page - 1) * pageSize, page * pageSize),
        total: filtered.length,
        page,
        pageSize,
        totalPages: Math.max(1, Math.ceil(filtered.length / pageSize)),
      };
      return response;
    },
  },
  {
    method: 'GET',
    path: '/products/trending',
    handle: () =>
      mockProducts
        .filter((product) => product.isTrending)
        .sort(sorters.popular),
  },
  {
    method: 'GET',
    path: '/products/new',
    handle: () =>
      mockProducts.filter((product) => product.isNew).sort(sorters.newest),
  },
  {
    method: 'GET',
    path: '/products/sale',
    handle: () => mockProducts.filter((product) => product.oldPrice),
  },
  {
    method: 'GET',
    path: '/products/suggestions',
    handle: ({ query }) => {
      const search = query.query?.trim() ?? '';
      return search
        ? mockProducts
            .filter((product) => matchesQuery(product, search))
            .slice(0, 6)
        : [];
    },
  },
  {
    method: 'GET',
    path: '/products/filters',
    handle: () => {
      const prices = mockProducts.map((product) => product.price);
      const options: FilterOptions = {
        brands: unique(mockProducts.map((product) => product.brand)).sort(),
        categories: unique(
          mockProducts.map((product) => product.category),
        ).sort(),
        genders: ['women', 'men', 'unisex'],
        sizes: unique(mockProducts.flatMap((product) => product.sizes)).sort(
          (a, b) => a - b,
        ),
        colors: unique(
          mockProducts.flatMap((product) => product.colors),
        ).sort(),
        priceRange: { min: Math.min(...prices), max: Math.max(...prices) },
      };
      return options;
    },
  },
  {
    method: 'GET',
    path: '/products/:id',
    handle: ({ params }) => {
      const product = mockProducts.find((item) => item.id === params.id);
      if (!product) throw new ApiError('Product not found', 404);
      return product;
    },
  },
  {
    method: 'GET',
    path: '/products/:id/related',
    handle: ({ params }) => {
      const product = mockProducts.find((item) => item.id === params.id);
      if (!product) return [];
      return mockProducts
        .filter(
          (item) =>
            item.id !== product.id &&
            (item.category === product.category ||
              item.brand === product.brand),
        )
        .slice(0, 8);
    },
  },
];
