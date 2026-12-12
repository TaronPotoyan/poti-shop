import { i18n } from '@/i18n/i18n';

export const getErrorMessage = (error: unknown) =>
  error instanceof Error ? error.message : i18n.t('common.somethingWrong');
