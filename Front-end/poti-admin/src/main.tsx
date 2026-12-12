import './index.css';
import '@/i18n/i18n';
import { StrictMode } from 'react';
import { App } from './App';
import { createRoot } from 'react-dom/client';
import { useThemeStore } from '@/store/themeStore';

document.documentElement.classList.toggle(
  'dark',
  useThemeStore.getState().theme === 'dark',
);

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
