import { cn } from '@/helpers/cn';
import { type ReactNode, useState } from 'react';
import { ChevronDownIcon } from '@/components/Icons/Icons';

interface FilterSectionProps {
  title: string;
  activeCount?: number;
  children: ReactNode;
  isInitiallyOpen?: boolean;
}

export const FilterSection = ({
  title,
  activeCount = 0,
  children,
  isInitiallyOpen = true,
}: FilterSectionProps) => {
  const [isOpen, setIsOpen] = useState(isInitiallyOpen);

  return (
    <div className="border-b border-line py-4">
      <button
        type="button"
        onClick={() => setIsOpen((value) => !value)}
        aria-expanded={isOpen}
        className="flex w-full items-center justify-between text-left text-xs font-bold tracking-wider uppercase"
      >
        <span>
          {title}
          {activeCount > 0 && (
            <span className="ml-2 text-brand">({activeCount})</span>
          )}
        </span>
        <ChevronDownIcon
          size={18}
          className={cn('transition-transform', isOpen && 'rotate-180')}
        />
      </button>
      {isOpen && <div className="mt-4">{children}</div>}
    </div>
  );
};
