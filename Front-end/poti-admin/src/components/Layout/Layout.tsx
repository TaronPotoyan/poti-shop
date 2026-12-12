import { useTranslation } from 'react-i18next';
import { useState } from 'react';
import { cn } from '@/helpers/cn';
import { Logo } from '@/components/Logo/Logo';
import { useAuthStore } from '@/store/authStore';
import { navigationLinks } from './navigationLinks';
import { useQueryClient } from '@tanstack/react-query';
import { NavLink, Outlet, useLocation } from 'react-router-dom';
import { ThemeToggle } from '@/components/ThemeToggle/ThemeToggle';
import { LanguageSwitcher } from '@/components/LanguageSwitcher/LanguageSwitcher';
import { LogoutIcon, MenuIcon, CloseIcon } from '@/components/Icons/Icons';

export const Layout = () => {
  const { t } = useTranslation();
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [lastPathname, setLastPathname] = useState('');
  const { pathname } = useLocation();
  const admin = useAuthStore((state) => state.admin);
  const logout = useAuthStore((state) => state.logout);
  const queryClient = useQueryClient();

  if (pathname !== lastPathname) {
    setLastPathname(pathname);
    setIsSidebarOpen(false);
  }

  const handleLogout = () => {
    logout();
    queryClient.clear();
  };

  return (
    <div className="min-h-screen lg:pl-64">
      {isSidebarOpen && (
        <div
          className="fixed inset-0 z-30 animate-fade-in bg-black/40 lg:hidden"
          onClick={() => setIsSidebarOpen(false)}
        />
      )}
      <aside
        className={cn(
          'fixed inset-y-0 left-0 z-40 flex w-64 flex-col border-r border-line bg-surface transition-transform lg:translate-x-0',
          isSidebarOpen ? 'translate-x-0' : '-translate-x-full',
        )}
      >
        <div className="flex h-16 items-center justify-between px-5">
          <Logo />
          <button
            aria-label={t('common.closeMenu')}
            onClick={() => setIsSidebarOpen(false)}
            className="rounded-lg p-1 text-content-muted lg:hidden"
          >
            <CloseIcon />
          </button>
        </div>
        <nav className="flex flex-1 flex-col gap-1 px-3 py-4">
          {navigationLinks.map(({ to, labelKey, icon: Icon }) => (
            <NavLink
              key={to}
              to={to}
              end={to === '/'}
              className={({ isActive }) =>
                cn(
                  'flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition',
                  isActive
                    ? 'bg-brand-soft text-brand'
                    : 'text-content-muted hover:bg-surface-muted hover:text-content',
                )
              }
            >
              <Icon className="size-5" />
              {t(labelKey)}
            </NavLink>
          ))}
        </nav>
        <div className="border-t border-line p-3">
          <div className="flex items-center gap-3 rounded-xl px-2 py-2">
            <div className="flex size-9 shrink-0 items-center justify-center rounded-full bg-brand text-sm font-bold text-white">
              {admin?.name.charAt(0)}
            </div>
            <div className="min-w-0 flex-1">
              <p className="truncate text-sm font-semibold">{admin?.name}</p>
              <p className="truncate text-xs text-content-muted">
                {admin?.email}
              </p>
            </div>
            <button
              onClick={handleLogout}
              aria-label={t('common.logOut')}
              title={t('common.logOut')}
              className="rounded-lg p-1.5 text-content-muted hover:bg-surface-muted hover:text-danger"
            >
              <LogoutIcon className="size-5" />
            </button>
          </div>
        </div>
      </aside>
      <header className="sticky top-0 z-20 flex h-16 items-center justify-between border-b border-line bg-surface/80 px-4 backdrop-blur sm:px-6 lg:px-8">
        <button
          aria-label={t('common.openMenu')}
          onClick={() => setIsSidebarOpen(true)}
          className="rounded-lg p-1.5 text-content-muted hover:bg-surface-muted lg:hidden"
        >
          <MenuIcon />
        </button>
        <div className="ml-auto flex items-center gap-1">
          <LanguageSwitcher />
          <ThemeToggle />
        </div>
      </header>
      <main className="mx-auto w-full max-w-7xl px-4 py-6 sm:px-6 lg:px-8 lg:py-8">
        <Outlet />
      </main>
    </div>
  );
};
