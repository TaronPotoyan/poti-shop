export type Gender = 'men' | 'women' | 'unisex';

export type ProductCategory =
  'sneakers' | 'running' | 'boots' | 'casual' | 'basketball' | 'sandals';

export type ProductSort = 'popular' | 'newest' | 'priceAsc' | 'priceDesc';

export interface Product {
  id: string;
  name: string;
  brand: string;
  category: ProductCategory;
  gender: Gender;
  price: number;
  oldPrice?: number;
  colors: string[];
  sizes: number[];
  images: string[];
  description: string;
  rating: number;
  reviewsCount: number;
  isTrending: boolean;
  isNew: boolean;
  createdAt: string;
}

export interface ProductFilters {
  query?: string;
  brands?: string[];
  categories?: ProductCategory[];
  genders?: Gender[];
  sizes?: number[];
  colors?: string[];
  minPrice?: number;
  maxPrice?: number;
  isOnSale?: boolean;
  isTrending?: boolean;
  isNew?: boolean;
  sort?: ProductSort;
  page?: number;
  pageSize?: number;
}

export interface PaginatedResponse<T> {
  items: T[];
  total: number;
  page: number;
  pageSize: number;
  totalPages: number;
}

export interface FilterOptions {
  brands: string[];
  categories: ProductCategory[];
  genders: Gender[];
  sizes: number[];
  colors: string[];
  priceRange: { min: number; max: number };
}
