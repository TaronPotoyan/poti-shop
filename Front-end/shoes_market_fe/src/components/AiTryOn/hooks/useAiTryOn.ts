import { useUiStore } from '@/store/uiStore';
import { type ChangeEvent, useState } from 'react';
import { aiService } from '@/api/services/aiService';
import { getErrorMessage } from '@/helpers/getErrorMessage';
import { useProduct } from '@/hooks/queries/useProductQueries';
import { readFileAsDataUrl } from '@/helpers/readFileAsDataUrl';

export const useAiTryOn = () => {
  const productId = useUiStore((state) => state.aiTryOnProductId);
  const closeAiTryOn = useUiStore((state) => state.closeAiTryOn);
  const { data: product } = useProduct(productId ?? '');
  const [photo, setPhoto] = useState<string | null>(null);
  const [resultImage, setResultImage] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [isGenerating, setIsGenerating] = useState(false);

  const resetState = () => {
    setPhoto(null);
    setResultImage(null);
    setError(null);
  };

  const closeModal = () => {
    resetState();
    closeAiTryOn();
  };

  const handlePhotoChange = async (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;
    setError(null);
    try {
      setPhoto(await readFileAsDataUrl(file));
    } catch (readError) {
      setError(getErrorMessage(readError));
    }
  };

  const generate = async () => {
    if (!productId || !photo) return;
    setIsGenerating(true);
    setError(null);
    try {
      const { imageUrl } = await aiService.generateTryOn({ productId, photo });
      setResultImage(imageUrl);
    } catch (generateError) {
      setError(getErrorMessage(generateError));
    } finally {
      setIsGenerating(false);
    }
  };

  return {
    isOpen: Boolean(productId),
    product,
    photo,
    resultImage,
    error,
    isGenerating,
    closeModal,
    handlePhotoChange,
    generate,
  };
};
