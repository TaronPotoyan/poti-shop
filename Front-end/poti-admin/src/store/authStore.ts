import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { AdminSession } from '@/types/user';

interface AuthState {
  token: string | null;
  admin: AdminSession['admin'] | null;
  setSession: (session: AdminSession) => void;
  logout: () => void;
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      token: null,
      admin: null,
      setSession: ({ token, admin }) => set({ token, admin }),
      logout: () => set({ token: null, admin: null }),
    }),
    { name: 'potiAdminAuth' },
  ),
);
