import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export type Theme = 'light' | 'dark';

interface ThemeState {
  theme: Theme;
  toggleTheme: () => void;
}

const applyTheme = (theme: Theme) =>
  document.documentElement.classList.toggle('dark', theme === 'dark');

export const useThemeStore = create<ThemeState>()(
  persist(
    (set, get) => ({
      theme: 'light',
      toggleTheme: () => {
        const theme = get().theme === 'light' ? 'dark' : 'light';
        applyTheme(theme);
        set({ theme });
      },
    }),
    {
      name: 'shoesMarketTheme',
      onRehydrateStorage: () => (state) => state && applyTheme(state.theme),
    },
  ),
);
