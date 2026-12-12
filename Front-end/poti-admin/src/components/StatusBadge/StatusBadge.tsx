import { cn } from '@/helpers/cn';

export type BadgeTone =
  'success' | 'warning' | 'info' | 'danger' | 'neutral' | 'brand';

const toneClasses: Record<BadgeTone, string> = {
  success: 'bg-success/12 text-success',
  warning: 'bg-warning/12 text-warning',
  info: 'bg-info/12 text-info',
  danger: 'bg-danger/12 text-danger',
  neutral: 'bg-surface-muted text-content-muted',
  brand: 'bg-brand-soft text-brand',
};

export const StatusBadge = ({
  label,
  tone,
}: {
  label: string;
  tone: BadgeTone;
}) => (
  <span
    className={cn(
      'inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-semibold',
      toneClasses[tone],
    )}
  >
    {label}
  </span>
);
