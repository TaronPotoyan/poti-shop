import { cn } from '@/helpers/cn';
import { type InputHTMLAttributes, type ReactNode, useId } from 'react';

interface FieldProps {
  label?: string;
  error?: string;
  hint?: string;
  className?: string;
  children: (id: string) => ReactNode;
}

export const fieldClasses =
  'h-10 w-full rounded-xl border border-line bg-surface px-3 text-sm outline-none transition placeholder:text-content-muted focus:border-brand';

export const Field = ({
  label,
  error,
  hint,
  className,
  children,
}: FieldProps) => {
  const id = useId();
  return (
    <div className={cn('flex flex-col gap-1.5', className)}>
      {label && (
        <label
          htmlFor={id}
          className="text-xs font-semibold text-content-muted"
        >
          {label}
        </label>
      )}
      {children(id)}
      {error ? (
        <p className="text-xs text-danger">{error}</p>
      ) : (
        hint && <p className="text-xs text-content-muted">{hint}</p>
      )}
    </div>
  );
};

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  hint?: string;
}

export const Input = ({
  label,
  error,
  hint,
  className,
  ...props
}: InputProps) => (
  <Field label={label} error={error} hint={hint} className={className}>
    {(id) => (
      <input
        id={id}
        className={cn(fieldClasses, error && 'border-danger')}
        {...props}
      />
    )}
  </Field>
);
