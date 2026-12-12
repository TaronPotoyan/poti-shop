import { useTranslation } from 'react-i18next';
import { useThemeStore } from '@/store/themeStore';
import { Button } from '@/components/Button/Button';
import { MoonIcon, SunIcon } from '@/components/Icons/Icons';

export const ThemeToggle = () => {
  const { t } = useTranslation();
  const theme = useThemeStore((state) => state.theme);
  const toggleTheme = useThemeStore((state) => state.toggleTheme);
  return (
    <Button
      variant="ghost"
      size="sm"
      onClick={toggleTheme}
      aria-label={t('common.toggleTheme')}
      className="size-9 px-0"
    >
      {theme === 'dark' ? (
        <SunIcon className="size-5" />
      ) : (
        <MoonIcon className="size-5" />
      )}
    </Button>
  );
};
