import { cn } from '@/helpers/cn';
import type { SelectHTMLAttributes } from 'react';
import { Field, fieldClasses } from '@/components/Input/Input';

interface SelectOption {
  value: string;
  label: string;
}

interface SelectProps extends SelectHTMLAttributes<HTMLSelectElement> {
  label?: string;
  options: SelectOption[];
}

export const Select = ({
  label,
  options,
  className,
  ...props
}: SelectProps) => (
  <Field label={label} className={className}>
    {(id) => (
      <select id={id} className={cn(fieldClasses, 'pr-8')} {...props}>
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
    )}
  </Field>
);
