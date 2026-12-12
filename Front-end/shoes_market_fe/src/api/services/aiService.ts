import { httpClient } from '@/api/httpClient';

export const aiService = {
  generateTryOn: (payload: { productId: string; photo: string }) =>
    httpClient.post<{ imageUrl: string }>('/ai/try-on', payload),
};
