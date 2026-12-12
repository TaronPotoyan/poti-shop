import { cn } from '@/helpers/cn';
import { useTranslation } from 'react-i18next';
import { CloseIcon } from '@/components/Icons/Icons';
import { type ToastVariant, useToastStore } from '@/store/toastStore';

const variantClasses: Record<ToastVariant, string> = {
  success: 'border-l-brand',
  error: 'border-l-red-500',
  info: 'border-l-content',
};

export const Toaster = () => {
  const { t } = useTranslation();
  const toasts = useToastStore((state) => state.toasts);
  const dismissToast = useToastStore((state) => state.dismissToast);

  return (
    <div
      aria-live="polite"
      className="pointer-events-none fixed top-3 right-3 left-3 z-[60] sm:top-20 sm:right-4 flex flex-col items-end gap-2 sm:left-auto"
    >
      {toasts.map((toast) => (
        <div
          key={toast.id}
          role="status"
          className={cn(
            'pointer-events-auto flex w-full max-w-sm animate-slide-up items-start gap-3 border border-l-4 border-line bg-surface p-4 shadow-xl',
            variantClasses[toast.variant],
          )}
        >
          <p className="flex-1 text-sm">{toast.message}</p>
          <button
            type="button"
            onClick={() => dismissToast(toast.id)}
            aria-label={t('common.dismiss')}
            className="text-content-muted hover:text-content"
          >
            <CloseIcon size={16} />
          </button>
        </div>
      ))}
    </div>
  );
};
