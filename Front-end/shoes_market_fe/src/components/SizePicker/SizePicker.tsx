import { cn } from '@/helpers/cn';
import { useTranslation } from 'react-i18next';

interface SizePickerProps {
  sizes: number[];
  availableSizes?: number[];
  selectedSize: number | null;
  onSelect: (size: number) => void;
  hasError?: boolean;
}

export const SizePicker = ({
  sizes,
  availableSizes = sizes,
  selectedSize,
  onSelect,
  hasError = false,
}: SizePickerProps) => {
  const { t } = useTranslation();

  return (
    <div
      className="grid grid-cols-5 gap-2 sm:grid-cols-6"
      role="radiogroup"
      aria-label={t('product.chooseSize')}
    >
      {sizes.map((size) => {
        const isAvailable = availableSizes.includes(size);
        const isSelected = selectedSize === size;
        return (
          <button
            type="button"
            key={size}
            role="radio"
            aria-checked={isSelected}
            disabled={!isAvailable}
            onClick={() => onSelect(size)}
            className={cn(
              'h-12 border text-sm font-medium transition-colors sm:h-11',
              isSelected
                ? 'border-content bg-content text-surface'
                : 'border-line hover:border-content',
              hasError && !isSelected && 'border-red-500/60',
              !isAvailable &&
                'cursor-not-allowed text-content-muted line-through opacity-50',
            )}
          >
            {size}
          </button>
        );
      })}
    </div>
  );
};
