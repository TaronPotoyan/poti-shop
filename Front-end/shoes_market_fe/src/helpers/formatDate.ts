import { i18n } from '@/i18n/i18n';
import { getLocale } from '@/i18n/languages';
export const formatDate = (isoDate: string) =>
  new Date(isoDate).toLocaleDateString(getLocale(i18n.language), {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  });

export const formatTime = (isoDate: string) =>
  new Date(isoDate).toLocaleTimeString(getLocale(i18n.language), {
    hour: '2-digit',
    minute: '2-digit',
  });
