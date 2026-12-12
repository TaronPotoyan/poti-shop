import { create } from 'zustand';
import { createId } from '@/helpers/createId';

export type ToastVariant = 'success' | 'error' | 'info';

export interface Toast {
  id: string;
  message: string;
  variant: ToastVariant;
}

interface ToastState {
  toasts: Toast[];
  showToast: (message: string, variant?: ToastVariant) => void;
  dismissToast: (id: string) => void;
}

const toastDuration = 3500;

export const useToastStore = create<ToastState>()((set, get) => ({
  toasts: [],
  showToast: (message, variant = 'success') => {
    const id = createId('toast');
    set((state) => ({
      toasts: [...state.toasts, { id, message, variant }].slice(-3),
    }));
    setTimeout(() => get().dismissToast(id), toastDuration);
  },
  dismissToast: (id) =>
    set((state) => ({
      toasts: state.toasts.filter((toast) => toast.id !== id),
    })),
}));

export const showToast = (message: string, variant?: ToastVariant) =>
  useToastStore.getState().showToast(message, variant);
