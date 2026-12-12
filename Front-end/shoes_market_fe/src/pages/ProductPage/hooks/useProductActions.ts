import { useState } from 'react';
import { i18n } from '@/i18n/i18n';
import { useUiStore } from '@/store/uiStore';
import { showToast } from '@/store/toastStore';
import type { Product } from '@/types/product';
import { useCartStore } from '@/store/cartStore';
import { useIsLiked, useLikedStore } from '@/store/likedStore';

export const useProductActions = (product: Product | undefined) => {
  const [selectedSize, setSelectedSize] = useState<number | null>(null);
  const [sizeError, setSizeError] = useState(false);
  const addItem = useCartStore((state) => state.addItem);
  const toggleLiked = useLikedStore((state) => state.toggleLiked);
  const isLiked = useIsLiked(product?.id ?? '');
  const openAiTryOn = useUiStore((state) => state.openAiTryOn);

  const selectSize = (size: number) => {
    setSelectedSize(size);
    setSizeError(false);
  };

  const addToBasket = () => {
    if (!product) return;
    if (selectedSize === null) {
      setSizeError(true);
      return;
    }
    addItem(product.id, selectedSize);
    showToast(
      i18n.t('product.addedToBasket', {
        name: product.name,
        size: selectedSize,
      }),
    );
  };

  const toggleLike = () => {
    if (!product) return;
    toggleLiked(product.id);
    showToast(
      isLiked ? i18n.t('product.removedLiked') : i18n.t('product.savedLiked'),
      'info',
    );
  };

  return {
    selectedSize,
    sizeError,
    isLiked,
    selectSize,
    addToBasket,
    toggleLike,
    openAiTryOn: () => product && openAiTryOn(product.id),
  };
};
