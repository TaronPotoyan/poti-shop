import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { CartItem } from '@/types/cart';

const maxQuantity = 10;

interface CartState {
  items: CartItem[];
  addItem: (productId: string, size: number) => void;
  updateQuantity: (productId: string, size: number, quantity: number) => void;
  removeItem: (productId: string, size: number) => void;
  clear: () => void;
}

const isSameItem = (item: CartItem, productId: string, size: number) =>
  item.productId === productId && item.size === size;

export const useCartStore = create<CartState>()(
  persist(
    (set) => ({
      items: [],
      addItem: (productId, size) =>
        set((state) => {
          const existing = state.items.find((item) =>
            isSameItem(item, productId, size),
          );
          if (!existing)
            return {
              items: [...state.items, { productId, size, quantity: 1 }],
            };
          return {
            items: state.items.map((item) =>
              isSameItem(item, productId, size)
                ? {
                    ...item,
                    quantity: Math.min(item.quantity + 1, maxQuantity),
                  }
                : item,
            ),
          };
        }),
      updateQuantity: (productId, size, quantity) =>
        set((state) => ({
          items: state.items.map((item) =>
            isSameItem(item, productId, size)
              ? {
                  ...item,
                  quantity: Math.min(Math.max(quantity, 1), maxQuantity),
                }
              : item,
          ),
        })),
      removeItem: (productId, size) =>
        set((state) => ({
          items: state.items.filter(
            (item) => !isSameItem(item, productId, size),
          ),
        })),
      clear: () => set({ items: [] }),
    }),
    { name: 'shoesMarketCart' },
  ),
);

export const useCartCount = () =>
  useCartStore((state) =>
    state.items.reduce((sum, item) => sum + item.quantity, 0),
  );
