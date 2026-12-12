import { cn } from '@/helpers/cn';

export type ButtonVariant =
  'primary' | 'secondary' | 'outline' | 'ghost' | 'danger';
export type ButtonSize = 'sm' | 'md' | 'lg';

const variantClasses: Record<ButtonVariant, string> = {
  primary: 'bg-brand text-white hover:bg-brand-hover',
  secondary: 'bg-content text-surface hover:opacity-85',
  outline:
    'border-2 border-content text-content hover:bg-content hover:text-surface',
  ghost: 'text-content hover:bg-surface-muted',
  danger:
    'border border-red-500 text-red-500 hover:bg-red-500 hover:text-white',
};

const sizeClasses: Record<ButtonSize, string> = {
  sm: 'h-9 px-4 text-xs',
  md: 'h-11 px-6 text-sm',
  lg: 'h-13 px-8 text-sm',
};

interface ButtonClassOptions {
  variant?: ButtonVariant;
  size?: ButtonSize;
  isFullWidth?: boolean;
  className?: string;
}

export const getButtonClasses = ({
  variant = 'primary',
  size = 'md',
  isFullWidth = false,
  className,
}: ButtonClassOptions) =>
  cn(
    'inline-flex items-center justify-center gap-2 font-bold tracking-wider uppercase transition-all duration-200 disabled:cursor-not-allowed disabled:opacity-50',
    variantClasses[variant],
    sizeClasses[size],
    isFullWidth && 'w-full',
    className,
  );
