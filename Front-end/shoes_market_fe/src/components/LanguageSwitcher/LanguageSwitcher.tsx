import { cn } from '@/helpers/cn';
import { useTranslation } from 'react-i18next';
import { useLanguage } from './hooks/useLanguage';
import { useCallback, useRef, useState } from 'react';
import { useClickOutside } from '@/hooks/useClickOutside';
import { ChevronDownIcon, GlobeIcon } from '@/components/Icons/Icons';

export const LanguageSwitcher = ({
  isExpanded = false,
}: {
  isExpanded?: boolean;
}) => {
  const { t } = useTranslation();
  const { currentLanguage, languages, changeLanguage } = useLanguage();
  const [isOpen, setIsOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const closeDropdown = useCallback(() => setIsOpen(false), []);

  useClickOutside(containerRef, closeDropdown, isOpen);

  if (isExpanded) {
    return (
      <div
        role="radiogroup"
        aria-label={t('language.label')}
        className="grid grid-cols-3 gap-1 rounded-full bg-surface-muted p-1"
      >
        {languages.map((language) => (
          <button
            type="button"
            key={language.code}
            role="radio"
            aria-checked={language.code === currentLanguage.code}
            onClick={() => changeLanguage(language.code)}
            className={cn(
              'h-10 rounded-full text-xs font-bold transition-colors',
              language.code === currentLanguage.code
                ? 'bg-brand text-white shadow-sm'
                : 'text-content-muted',
            )}
          >
            {language.label}
          </button>
        ))}
      </div>
    );
  }

  return (
    <div ref={containerRef} className="relative">
      <button
        type="button"
        onClick={() => setIsOpen((value) => !value)}
        aria-label={t('language.label')}
        aria-expanded={isOpen}
        className="flex h-10 items-center gap-1 px-2 text-xs font-bold transition-colors hover:text-brand"
      >
        <GlobeIcon size={18} />
        {currentLanguage.shortLabel}
        <ChevronDownIcon
          size={14}
          className={cn('transition-transform', isOpen && 'rotate-180')}
        />
      </button>
      {isOpen && (
        <ul className="absolute top-full right-0 z-50 mt-2 w-40 animate-fade-in border border-line bg-surface py-1 shadow-xl">
          {languages.map((language) => (
            <li key={language.code}>
              <button
                type="button"
                onClick={() => {
                  changeLanguage(language.code);
                  closeDropdown();
                }}
                className={cn(
                  'flex w-full items-center justify-between px-4 py-2.5 text-left text-sm transition-colors hover:bg-surface-muted',
                  language.code === currentLanguage.code &&
                    'font-bold text-brand',
                )}
              >
                {language.label}
                <span className="text-[10px] text-content-muted">
                  {language.shortLabel}
                </span>
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};
