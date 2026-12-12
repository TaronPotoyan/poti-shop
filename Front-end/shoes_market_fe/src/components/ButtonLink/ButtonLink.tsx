import { Link, type LinkProps } from 'react-router-dom';
import {
  type ButtonSize,
  type ButtonVariant,
  getButtonClasses,
} from '@/components/Button/helpers/getButtonClasses';

interface ButtonLinkProps extends LinkProps {
  variant?: ButtonVariant;
  size?: ButtonSize;
  isFullWidth?: boolean;
}

export const ButtonLink = ({
  variant,
  size,
  isFullWidth,
  className,
  ...props
}: ButtonLinkProps) => (
  <Link
    className={getButtonClasses({
      variant,
      size,
      isFullWidth,
      className: className as string | undefined,
    })}
    {...props}
  />
);
