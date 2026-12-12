import { ApiError } from '@/api/apiError';
import type { MockRoute } from '../mockTypes';

export const aiHandlers: MockRoute[] = [
  {
    method: 'POST',
    path: '/ai/try-on',
    handle: () => {
      throw new ApiError('AI try-on is coming soon', 501);
    },
  },
];
