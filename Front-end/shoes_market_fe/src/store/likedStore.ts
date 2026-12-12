import { create } from 'zustand';
import { persist } from 'zustand/middleware';

interface LikedState {
  productIds: string[];
  toggleLiked: (productId: string) => void;
  clear: () => void;
}

export const useLikedStore = create<LikedState>()(
  persist(
    (set) => ({
      productIds: [],
      toggleLiked: (productId) =>
        set((state) => ({
          productIds: state.productIds.includes(productId)
            ? state.productIds.filter((id) => id !== productId)
            : [productId, ...state.productIds],
        })),
      clear: () => set({ productIds: [] }),
    }),
    { name: 'shoesMarketLiked' },
  ),
);

export const useIsLiked = (productId: string) =>
  useLikedStore((state) => state.productIds.includes(productId));
