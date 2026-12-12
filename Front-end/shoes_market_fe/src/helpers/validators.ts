import { i18n } from '@/i18n/i18n';
const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export const isValidEmail = (email: string) => emailPattern.test(email.trim());

export const minPasswordLength = 6;

export const validatePassword = (password: string) =>
  password.length < minPasswordLength
    ? i18n.t('validation.passwordMin', { count: minPasswordLength })
    : null;
