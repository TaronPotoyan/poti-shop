import { useTranslation } from 'react-i18next';
interface QuantityStepperProps {
  value: number;
  onChange: (value: number) => void;
  min?: number;
  max?: number;
}

const stepButtonClasses =
  'flex size-9 items-center justify-center text-lg transition-colors hover:bg-surface-muted disabled:opacity-30';

export const QuantityStepper = ({
  value,
  onChange,
  min = 1,
  max = 10,
}: QuantityStepperProps) => {
  const { t } = useTranslation();

  return (
    <div className="inline-flex items-center border border-line">
      <button
        type="button"
        aria-label={t('quantity.decrease')}
        disabled={value <= min}
        onClick={() => onChange(value - 1)}
        className={stepButtonClasses}
      >
        −
      </button>
      <span className="w-9 text-center text-sm font-bold" aria-live="polite">
        {value}
      </span>
      <button
        type="button"
        aria-label={t('quantity.increase')}
        disabled={value >= max}
        onClick={() => onChange(value + 1)}
        className={stepButtonClasses}
      >
        +
      </button>
    </div>
  );
};
