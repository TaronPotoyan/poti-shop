import { mockError } from '../mockError';
import { mockDb } from '../mockDb';
import type { MockRoute } from '../mockTypes';
import type { ProductInput } from '@/types/product';
import { createId, matchesQuery, paginate, requireAdmin } from '../mockHelpers';

const validateProduct = (input: ProductInput) => {
  if (!input.name?.trim() || !input.brand?.trim())
    throw mockError('nameBrandRequired', 422);
  if (!(input.price > 0)) throw mockError('pricePositive', 422);
  if (input.oldPrice !== undefined && input.oldPrice <= input.price) {
    throw mockError('oldPriceHigher', 422);
  }
  if (!input.images?.length) throw mockError('imageRequired', 422);
  if (!input.sizes?.length) throw mockError('sizeRequired', 422);
};

export const productHandlers: MockRoute[] = [
  {
    method: 'GET',
    path: '/admin/products',
    handle: ({ token, query }) => {
      requireAdmin(token);
      const products = mockDb
        .getProducts()
        .filter((product) =>
          matchesQuery(query.query, product.name, product.brand, product.id),
        )
        .filter(
          (product) => !query.category || product.category === query.category,
        );
      return paginate(products, query);
    },
  },
  {
    method: 'POST',
    path: '/admin/products',
    handle: ({ token, body }) => {
      requireAdmin(token);
      const input = body as ProductInput;
      validateProduct(input);
      return mockDb.addProduct({
        ...input,
        id: createId('p'),
        rating: 0,
        reviewsCount: 0,
        createdAt: new Date().toISOString(),
      });
    },
  },
  {
    method: 'PUT',
    path: '/admin/products/:id',
    handle: ({ token, params, body }) => {
      requireAdmin(token);
      if (!mockDb.findProduct(params.id))
        throw mockError('productNotFound', 404);
      const input = body as ProductInput;
      validateProduct(input);
      return mockDb.updateProduct(params.id, {
        ...input,
        oldPrice: input.oldPrice,
      });
    },
  },
  {
    method: 'DELETE',
    path: '/admin/products/:id',
    handle: ({ token, params }) => {
      requireAdmin(token);
      if (!mockDb.findProduct(params.id))
        throw mockError('productNotFound', 404);
      mockDb.deleteProduct(params.id);
      return null;
    },
  },
];
