import type { Gender, ProductCategory } from '@/types/product';
import type { OrderStatus } from '@/types/order';

export const productCategories: ProductCategory[] = [
  'sneakers',
  'running',
  'boots',
  'casual',
  'basketball',
  'sandals',
];

export const genders: Gender[] = ['men', 'women', 'unisex'];

export const orderStatuses: OrderStatus[] = [
  'processing',
  'shipped',
  'delivered',
  'cancelled',
];

export const allSizes = [36, 37, 38, 39, 40, 41, 42, 43, 44, 45, 46];
