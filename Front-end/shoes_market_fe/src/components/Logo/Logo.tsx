import { cn } from '@/helpers/cn';
import { brand } from '@/config/brand';
import potiLogo from '@/assets/logo/potiLogo.png';
import './Logo.css';

interface LogoProps {
  className?: string;
  height?: number;
}

export const Logo = ({ className, height = 40 }: LogoProps) => (
  <img
    src={potiLogo}
    alt={brand.fullName}
    width={Math.round(height * 1.5)}
    height={height}
    draggable={false}
    style={{ height, width: 'auto' }}
    className={cn('brandLogo', className)}
  />
);
