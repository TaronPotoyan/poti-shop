export type Gender = 'men' | 'women' | 'unisex';

export type ProductCategory =
  'sneakers' | 'running' | 'boots' | 'casual' | 'basketball' | 'sandals';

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

export type ProductInput = Omit<
  Product,
  'id' | 'rating' | 'reviewsCount' | 'createdAt'
>;

export interface AdminProductListParams {
  query?: string;
  category?: ProductCategory;
  page?: number;
  pageSize?: number;
}
