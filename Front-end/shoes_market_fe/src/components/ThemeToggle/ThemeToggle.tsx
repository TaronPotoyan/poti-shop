import { useTranslation } from 'react-i18next';
import { useThemeStore } from '@/store/themeStore';
import { MoonIcon, SunIcon } from '@/components/Icons/Icons';

export const ThemeToggle = () => {
  const { t } = useTranslation();
  const theme = useThemeStore((state) => state.theme);
  const toggleTheme = useThemeStore((state) => state.toggleTheme);
  const isDark = theme === 'dark';

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={isDark ? t('theme.toLight') : t('theme.toDark')}
      title={isDark ? t('theme.light') : t('theme.dark')}
      className="flex size-10 items-center justify-center transition-colors hover:text-brand"
    >
      {isDark ? <SunIcon /> : <MoonIcon />}
    </button>
  );
};
