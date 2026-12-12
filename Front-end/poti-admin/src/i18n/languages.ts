export const supportedLanguages = [
  { code: 'hy', label: 'Հայերեն', shortLabel: 'ՀԱՅ', locale: 'hy-AM' },
  { code: 'ru', label: 'Русский', shortLabel: 'РУС', locale: 'ru-RU' },
  { code: 'en', label: 'English', shortLabel: 'ENG', locale: 'en-US' },
] as const;

export type LanguageCode = (typeof supportedLanguages)[number]['code'];

export const defaultLanguage: LanguageCode = 'hy';

export const languageStorageKey = 'potiAdminLanguage';

export const isSupportedLanguage = (
  code: string | null,
): code is LanguageCode =>
  supportedLanguages.some((language) => language.code === code);

export const getLocale = (code: string) =>
  supportedLanguages.find((language) => language.code === code)?.locale ??
  'hy-AM';
