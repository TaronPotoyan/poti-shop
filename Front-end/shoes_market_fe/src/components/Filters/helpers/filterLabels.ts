import type { ProductSort } from '@/types/product';

export const sortOptions: ProductSort[] = [
  'popular',
  'newest',
  'priceAsc',
  'priceDesc',
];

export const colorSwatches: Record<string, string> = {
  black: 'rgb(17 17 17)',
  white: 'rgb(255 255 255)',
  grey: 'rgb(150 150 150)',
  red: 'rgb(220 38 38)',
  pink: 'rgb(255 105 180)',
  orange: 'rgb(249 115 22)',
  green: 'rgb(22 163 74)',
  blue: 'rgb(37 99 235)',
  brown: 'rgb(120 72 40)',
};

export const toggleValue = <T>(values: T[] = [], value: T) =>
  values.includes(value)
    ? values.filter((item) => item !== value)
    : [...values, value];
