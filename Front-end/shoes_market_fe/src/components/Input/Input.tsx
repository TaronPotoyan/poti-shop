import { cn } from '@/helpers/cn';
import { type InputHTMLAttributes, useId } from 'react';

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label: string;
  error?: string | null;
  hint?: string;
}

export const Input = ({
  label,
  error,
  hint,
  className,
  id,
  ...props
}: InputProps) => {
  const generatedId = useId();
  const inputId = id ?? generatedId;
  const describedBy = error || hint ? `${inputId}-description` : undefined;

  return (
    <div className={cn('flex flex-col gap-1.5', className)}>
      <label
        htmlFor={inputId}
        className="text-xs font-bold tracking-wider text-content-muted uppercase"
      >
        {label}
      </label>
      <input
        id={inputId}
        aria-invalid={Boolean(error)}
        aria-describedby={describedBy}
        className={cn(
          'h-12 border bg-surface px-4 text-base text-content sm:text-sm transition-colors outline-none placeholder:text-content-muted/70 focus:border-brand',
          error ? 'border-red-500' : 'border-line',
        )}
        {...props}
      />
      {(error || hint) && (
        <p
          id={describedBy}
          className={cn(
            'text-xs',
            error ? 'text-red-500' : 'text-content-muted',
          )}
        >
          {error ?? hint}
        </p>
      )}
    </div>
  );
};
