import { i18n } from '@/i18n/i18n';
import { currency } from '@/config/currency';
import { getLocale } from '@/i18n/languages';

const locale = () => getLocale(i18n.language);

export const formatCoins = (amount: number) =>
  `${amount.toLocaleString(locale(), { maximumFractionDigits: 2 })} ${currency.shortName}`;

export const formatNumber = (value: number) => value.toLocaleString(locale());

export const formatDate = (isoDate: string) =>
  new Date(isoDate).toLocaleDateString(locale(), {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  });

export const formatShortDate = (isoDate: string) =>
  new Date(isoDate).toLocaleDateString(locale(), {
    month: 'short',
    day: 'numeric',
  });

export const formatDateTime = (isoDate: string) =>
  new Date(isoDate).toLocaleString(locale(), {
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });

export const formatUsd = (coins: number) =>
  (coins * currency.usdRate).toLocaleString(locale(), {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: 0,
  });

export const formatAmd = (coins: number) =>
  `${Math.round(coins * currency.usdRate * currency.amdPerUsd).toLocaleString(locale())} ֏`;
