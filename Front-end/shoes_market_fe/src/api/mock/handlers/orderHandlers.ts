import { mockDb } from '../mockDb';
import { ApiError } from '@/api/apiError';
import { currency } from '@/config/currency';
import { createId } from '@/helpers/createId';
import type { MockRoute } from '../mockTypes';
import { mockProducts } from '../data/products';
import { requireUser, toPublicUser } from '../mockHelpers';
import type { CreateOrderPayload, Order, OrderItem } from '@/types/order';

export const orderHandlers: MockRoute[] = [
  {
    method: 'GET',
    path: '/orders',
    handle: ({ token }) => mockDb.getOrders(requireUser(token).id),
  },
  {
    method: 'POST',
    path: '/orders',
    handle: ({ token, body }) => {
      const user = requireUser(token);
      const { items } = body as CreateOrderPayload;
      if (!items?.length) throw new ApiError('Your basket is empty', 422);

      const orderItems: OrderItem[] = items.map((item) => {
        const product = mockProducts.find(
          (candidate) => candidate.id === item.productId,
        );
        if (!product)
          throw new ApiError('One of the products is no longer available', 404);
        if (!product.sizes.includes(item.size))
          throw new ApiError(
            `Size ${item.size} is not available for ${product.name}`,
            422,
          );
        return {
          productId: product.id,
          name: product.name,
          brand: product.brand,
          image: product.images[0],
          size: item.size,
          quantity: item.quantity,
          price: product.price,
        };
      });

      const total = orderItems.reduce(
        (sum, item) => sum + item.price * item.quantity,
        0,
      );
      if (total > user.balance) {
        throw new ApiError(
          `Not enough ${currency.name}. You need ${total - user.balance} more ${currency.name}`,
          402,
        );
      }

      const order: Order = {
        id: createId('ord'),
        items: orderItems,
        total,
        status: 'processing',
        createdAt: new Date().toISOString(),
      };
      mockDb.addOrder(user.id, order);
      const updatedUser = mockDb.updateUser(user.id, {
        balance: user.balance - total,
      });
      return {
        order,
        user: updatedUser ? toPublicUser(updatedUser) : toPublicUser(user),
      };
    },
  },
];
