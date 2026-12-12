import { cn } from '@/helpers/cn';
import { SearchIcon } from '@/components/Icons/Icons';
import { fieldClasses } from '@/components/Input/Input';

interface SearchInputProps {
  value: string;
  placeholder: string;
  onChange: (value: string) => void;
  className?: string;
}

export const SearchInput = ({
  value,
  placeholder,
  onChange,
  className,
}: SearchInputProps) => (
  <div className={cn('relative', className)}>
    <SearchIcon className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-content-muted" />
    <input
      type="search"
      value={value}
      aria-label={placeholder}
      placeholder={placeholder}
      onChange={(event) => onChange(event.target.value)}
      className={cn(fieldClasses, 'pl-9')}
    />
  </div>
);
