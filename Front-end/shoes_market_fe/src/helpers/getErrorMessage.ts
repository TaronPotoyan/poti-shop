import { i18n } from '@/i18n/i18n';
export const getErrorMessage = (
  error: unknown,
  fallback = i18n.t('common.somethingWrong'),
) => (error instanceof Error && error.message ? error.message : fallback);
