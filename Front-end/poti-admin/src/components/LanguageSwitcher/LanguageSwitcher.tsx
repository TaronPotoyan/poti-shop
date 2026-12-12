import { cn } from '@/helpers/cn';
import { useTranslation } from 'react-i18next';
import { supportedLanguages } from '@/i18n/languages';

export const LanguageSwitcher = () => {
  const { t, i18n } = useTranslation();
  return (
    <div
      role="radiogroup"
      aria-label={t('common.language')}
      className="flex gap-0.5 rounded-lg bg-surface-muted p-0.5"
    >
      {supportedLanguages.map((language) => (
        <button
          key={language.code}
          type="button"
          role="radio"
          title={language.label}
          aria-checked={i18n.resolvedLanguage === language.code}
          onClick={() => void i18n.changeLanguage(language.code)}
          className={cn(
            'h-7 rounded-md px-2 text-[11px] font-bold transition',
            i18n.resolvedLanguage === language.code
              ? 'bg-surface text-brand shadow-sm'
              : 'text-content-muted hover:text-content',
          )}
        >
          {language.shortLabel}
        </button>
      ))}
    </div>
  );
};
