import i18n from 'i18next';
import { hy } from './locales/hy';
import { ru } from './locales/ru';
import { en } from './locales/en';
import { currency } from '@/config/currency';
import { initReactI18next } from 'react-i18next';
import {
  defaultLanguage,
  isSupportedLanguage,
  type LanguageCode,
  languageStorageKey,
} from './languages';

const readSavedLanguage = (): LanguageCode => {
  try {
    const savedLanguage = localStorage.getItem(languageStorageKey);
    return isSupportedLanguage(savedLanguage) ? savedLanguage : defaultLanguage;
  } catch {
    return defaultLanguage;
  }
};

void i18n.use(initReactI18next).init({
  resources: {
    hy: { translation: hy },
    ru: { translation: ru },
    en: { translation: en },
  },
  lng: readSavedLanguage(),
  fallbackLng: defaultLanguage,
  supportedLngs: ['hy', 'ru', 'en'],
  interpolation: {
    escapeValue: false,
    defaultVariables: { currency: currency.name },
  },
  returnNull: false,
});

document.documentElement.lang = i18n.language;

i18n.on('languageChanged', (language) => {
  document.documentElement.lang = language;
  try {
    localStorage.setItem(languageStorageKey, language);
  } catch {
    return;
  }
});

export { i18n };
