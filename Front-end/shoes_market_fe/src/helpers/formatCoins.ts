import { i18n } from '@/i18n/i18n';
import { currency } from '@/config/currency';
import { getLocale } from '@/i18n/languages';
export const formatCoins = (amount: number) =>
  `${amount.toLocaleString(getLocale(i18n.language), { maximumFractionDigits: 2 })} ${currency.name}`;

export const formatUsd = (amount: number) =>
  (amount * currency.usdRate).toLocaleString('en-US', {
    style: 'currency',
    currency: 'USD',
  });
