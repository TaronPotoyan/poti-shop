import type { en } from '@/i18n/locales/en';
import type {
  Product,
  ProductInput,
  Gender,
  ProductCategory,
} from '@/types/product';

export type ProductFormErrorKey = keyof typeof en.productForm.errors;

export interface ProductFormValues {
  name: string;
  brand: string;
  category: ProductCategory;
  gender: Gender;
  price: string;
  oldPrice: string;
  colors: string;
  sizes: number[];
  images: string;
  description: string;
  isTrending: boolean;
  isNew: boolean;
}

export const emptyProductForm: ProductFormValues = {
  name: '',
  brand: '',
  category: 'sneakers',
  gender: 'unisex',
  price: '',
  oldPrice: '',
  colors: '',
  sizes: [],
  images: '',
  description: '',
  isTrending: false,
  isNew: true,
};

export const toFormValues = (product: Product): ProductFormValues => ({
  name: product.name,
  brand: product.brand,
  category: product.category,
  gender: product.gender,
  price: String(product.price),
  oldPrice: product.oldPrice ? String(product.oldPrice) : '',
  colors: product.colors.join(', '),
  sizes: product.sizes,
  images: product.images.join('\n'),
  description: product.description,
  isTrending: product.isTrending,
  isNew: product.isNew,
});

const splitList = (value: string, separator: RegExp) =>
  value
    .split(separator)
    .map((item) => item.trim())
    .filter(Boolean);

export const toProductInput = (values: ProductFormValues): ProductInput => ({
  name: values.name.trim(),
  brand: values.brand.trim(),
  category: values.category,
  gender: values.gender,
  price: Number(values.price),
  oldPrice: values.oldPrice ? Number(values.oldPrice) : undefined,
  colors: splitList(values.colors.toLowerCase(), /,/),
  sizes: values.sizes.toSorted((first, second) => first - second),
  images: splitList(values.images, /\n/),
  description: values.description.trim(),
  isTrending: values.isTrending,
  isNew: values.isNew,
});

export const validateProductForm = (values: ProductFormValues) => {
  const errors: Partial<Record<keyof ProductFormValues, ProductFormErrorKey>> =
    {};
  const price = Number(values.price);
  if (!values.name.trim()) errors.name = 'nameRequired';
  if (!values.brand.trim()) errors.brand = 'brandRequired';
  if (!(price > 0)) errors.price = 'priceInvalid';
  if (values.oldPrice && !(Number(values.oldPrice) > price))
    errors.oldPrice = 'oldPriceInvalid';
  if (!values.sizes.length) errors.sizes = 'sizesRequired';
  if (!splitList(values.images, /\n/).length) errors.images = 'imagesRequired';
  return errors;
};
