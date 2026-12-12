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

const applyDocumentLanguage = (language: string) => {
  document.documentElement.lang = language;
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

applyDocumentLanguage(i18n.language);

i18n.on('languageChanged', (language) => {
  applyDocumentLanguage(language);
  try {
    localStorage.setItem(languageStorageKey, language);
  } catch {
    return;
  }
});

export { i18n };
