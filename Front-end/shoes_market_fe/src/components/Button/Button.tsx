import { Spinner } from '@/components/Spinner/Spinner';
import type { ButtonHTMLAttributes, ReactNode } from 'react';
import {
  type ButtonSize,
  type ButtonVariant,
  getButtonClasses,
} from './helpers/getButtonClasses';

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  isLoading?: boolean;
  isFullWidth?: boolean;
  leftIcon?: ReactNode;
}

export const Button = ({
  variant,
  size,
  isLoading = false,
  isFullWidth,
  leftIcon,
  className,
  children,
  disabled,
  type = 'button',
  ...props
}: ButtonProps) => (
  <button
    type={type}
    disabled={disabled || isLoading}
    className={getButtonClasses({ variant, size, isFullWidth, className })}
    {...props}
  >
    {isLoading ? <Spinner size={18} /> : leftIcon}
    {children}
  </button>
);
