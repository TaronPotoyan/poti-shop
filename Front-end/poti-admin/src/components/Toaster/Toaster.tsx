import { cn } from '@/helpers/cn';
import { useToastStore } from '@/store/toastStore';

export const Toaster = () => {
  const toasts = useToastStore((state) => state.toasts);
  const dismissToast = useToastStore((state) => state.dismissToast);
  return (
    <div
      aria-live="polite"
      className="fixed right-4 bottom-4 z-[60] flex w-[calc(100%-2rem)] max-w-sm flex-col gap-2"
    >
      {toasts.map((toast) => (
        <button
          key={toast.id}
          onClick={() => dismissToast(toast.id)}
          className={cn(
            'animate-slide-up rounded-xl px-4 py-3 text-left text-sm font-medium text-white shadow-lg',
            toast.tone === 'success'
              ? 'bg-neutral-900 dark:bg-neutral-700'
              : 'bg-danger',
          )}
        >
          {toast.message}
        </button>
      ))}
    </div>
  );
};
