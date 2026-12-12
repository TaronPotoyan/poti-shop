import { i18n } from '@/i18n/i18n';
import { ApiError } from '@/api/apiError';
import type { en } from '@/i18n/locales/en';

export const mockError = (key: keyof typeof en.apiErrors, status: number) =>
  new ApiError(i18n.t(`apiErrors.${key}`), status);
