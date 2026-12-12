import { cn } from '@/helpers/cn';
import { useTranslation } from 'react-i18next';
import { FilterSection } from './FilterSection';
import { usePriceRange } from './hooks/usePriceRange';
import { colorSwatches, toggleValue } from './helpers/filterLabels';
import type { FilterOptions, ProductFilters } from '@/types/product';

interface FiltersProps {
  options: FilterOptions;
  filters: ProductFilters;
  onChange: (changes: Partial<ProductFilters>) => void;
}

const checkboxClasses = 'size-4 accent-[rgb(255,105,180)]';

const chipClasses = (isActive: boolean) =>
  cn(
    'h-10 min-w-12 border px-2 text-sm transition-colors sm:h-9 sm:min-w-11',
    isActive
      ? 'border-content bg-content text-surface'
      : 'border-line hover:border-content',
  );

export const Filters = ({ options, filters, onChange }: FiltersProps) => {
  const { t } = useTranslation();
  const priceRange = usePriceRange(filters, options.priceRange, onChange);

  return (
    <div>
      <FilterSection
        title={t('filters.gender')}
        activeCount={filters.genders?.length}
      >
        <div className="flex flex-col gap-3">
          {options.genders.map((gender) => (
            <label
              key={gender}
              className="flex cursor-pointer items-center gap-3 text-sm"
            >
              <input
                type="checkbox"
                className={checkboxClasses}
                checked={filters.genders?.includes(gender) ?? false}
                onChange={() =>
                  onChange({ genders: toggleValue(filters.genders, gender) })
                }
              />
              {t(`genders.${gender}`)}
            </label>
          ))}
        </div>
      </FilterSection>

      <FilterSection
        title={t('filters.category')}
        activeCount={filters.categories?.length}
      >
        <div className="flex flex-col gap-3">
          {options.categories.map((category) => (
            <label
              key={category}
              className="flex cursor-pointer items-center gap-3 text-sm"
            >
              <input
                type="checkbox"
                className={checkboxClasses}
                checked={filters.categories?.includes(category) ?? false}
                onChange={() =>
                  onChange({
                    categories: toggleValue(filters.categories, category),
                  })
                }
              />
              {t(`categories.${category}`)}
            </label>
          ))}
        </div>
      </FilterSection>

      <FilterSection
        title={t('filters.brand')}
        activeCount={filters.brands?.length}
      >
        <div className="flex max-h-60 flex-col gap-3 overflow-y-auto">
          {options.brands.map((brand) => (
            <label
              key={brand}
              className="flex cursor-pointer items-center gap-3 text-sm"
            >
              <input
                type="checkbox"
                className={checkboxClasses}
                checked={filters.brands?.includes(brand) ?? false}
                onChange={() =>
                  onChange({ brands: toggleValue(filters.brands, brand) })
                }
              />
              {brand}
            </label>
          ))}
        </div>
      </FilterSection>

      <FilterSection
        title={t('filters.size')}
        activeCount={filters.sizes?.length}
      >
        <div className="flex flex-wrap gap-2">
          {options.sizes.map((size) => (
            <button
              type="button"
              key={size}
              aria-pressed={filters.sizes?.includes(size) ?? false}
              onClick={() =>
                onChange({ sizes: toggleValue(filters.sizes, size) })
              }
              className={chipClasses(filters.sizes?.includes(size) ?? false)}
            >
              {size}
            </button>
          ))}
        </div>
      </FilterSection>

      <FilterSection
        title={t('filters.colour')}
        activeCount={filters.colors?.length}
      >
        <div className="flex flex-wrap gap-3">
          {options.colors.map((color) => {
            const isActive = filters.colors?.includes(color) ?? false;
            return (
              <button
                type="button"
                key={color}
                title={t(`colors.${color}` as 'colors.black')}
                aria-label={t(`colors.${color}` as 'colors.black')}
                aria-pressed={isActive}
                onClick={() =>
                  onChange({ colors: toggleValue(filters.colors, color) })
                }
                className={cn(
                  'size-8 rounded-full border border-line ring-offset-2 ring-offset-surface transition-shadow',
                  isActive
                    ? 'ring-2 ring-brand'
                    : 'hover:ring-2 hover:ring-line',
                )}
                style={{ backgroundColor: colorSwatches[color] ?? color }}
              />
            );
          })}
        </div>
      </FilterSection>

      <FilterSection
        title={t('filters.price')}
        activeCount={priceRange.isActive ? 1 : 0}
      >
        <form
          onSubmit={priceRange.handleSubmit}
          className="flex items-center gap-2"
        >
          <input
            type="number"
            inputMode="numeric"
            min={0}
            placeholder={String(options.priceRange.min)}
            aria-label={t('filters.minPrice')}
            value={priceRange.min}
            onChange={(event) => priceRange.setMin(event.target.value)}
            onBlur={priceRange.apply}
            className="h-11 w-full min-w-0 border border-line bg-surface px-3 text-base outline-none focus:border-brand sm:h-10 sm:text-sm"
          />
          <span className="text-content-muted">—</span>
          <input
            type="number"
            inputMode="numeric"
            min={0}
            placeholder={String(options.priceRange.max)}
            aria-label={t('filters.maxPrice')}
            value={priceRange.max}
            onChange={(event) => priceRange.setMax(event.target.value)}
            onBlur={priceRange.apply}
            className="h-11 w-full min-w-0 border border-line bg-surface px-3 text-base outline-none focus:border-brand sm:h-10 sm:text-sm"
          />
          <button type="submit" className="sr-only">
            {t('filters.applyPrice')}
          </button>
        </form>
      </FilterSection>

      <FilterSection
        title={t('filters.offers')}
        activeCount={
          [filters.isOnSale, filters.isNew, filters.isTrending].filter(Boolean)
            .length
        }
      >
        <div className="flex flex-col gap-3">
          {(
            [
              ['isOnSale', 'filters.onSale'],
              ['isNew', 'filters.newIn'],
              ['isTrending', 'filters.trending'],
            ] as const
          ).map(([key, labelKey]) => (
            <label
              key={key}
              className="flex cursor-pointer items-center gap-3 text-sm"
            >
              <input
                type="checkbox"
                className={checkboxClasses}
                checked={filters[key] ?? false}
                onChange={(event) =>
                  onChange({ [key]: event.target.checked || undefined })
                }
              />
              {t(labelKey)}
            </label>
          ))}
        </div>
      </FilterSection>
    </div>
  );
};
