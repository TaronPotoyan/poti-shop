import { useTranslation } from 'react-i18next';
import { type LanguageCode, supportedLanguages } from '@/i18n/languages';

export const useLanguage = () => {
  const { i18n } = useTranslation();
  const currentLanguage =
    supportedLanguages.find(
      (language) => language.code === i18n.resolvedLanguage,
    ) ?? supportedLanguages[0];

  const changeLanguage = (code: LanguageCode) => {
    void i18n.changeLanguage(code);
  };

  return { currentLanguage, languages: supportedLanguages, changeLanguage };
};
