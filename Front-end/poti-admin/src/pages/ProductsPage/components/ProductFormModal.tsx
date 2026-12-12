import { useTranslation } from 'react-i18next';
import type { ProductFormErrorKey } from '../helpers/productForm';
import { cn } from '@/helpers/cn';
import type { FormEvent } from 'react';
import type { Product } from '@/types/product';
import { Modal } from '@/components/Modal/Modal';
import { Select } from '@/components/Select/Select';
import { Button } from '@/components/Button/Button';
import { useProductForm } from '../hooks/useProductForm';
import { Field, Input, fieldClasses } from '@/components/Input/Input';
import { allSizes, genders, productCategories } from '@/config/catalog';

interface ProductFormModalProps {
  product: Product | null;
  onClose: () => void;
}

const formId = 'product-form';

export const ProductFormModal = ({
  product,
  onClose,
}: ProductFormModalProps) => {
  const { values, errors, setField, toggleSize, submit, isSaving } =
    useProductForm(product, onClose);
  const { t } = useTranslation();
  const fieldError = (key?: ProductFormErrorKey) =>
    key && t(`productForm.errors.${key}`);
  const previewImage = values.images.split('\n').find((line) => line.trim());

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    submit();
  };

  return (
    <Modal
      isOpen
      size="lg"
      onClose={onClose}
      title={
        product
          ? t('productForm.editTitle', { name: product.name })
          : t('productForm.newTitle')
      }
      footer={
        <>
          <Button variant="secondary" onClick={onClose}>
            {t('common.cancel')}
          </Button>
          <Button type="submit" form={formId} isLoading={isSaving}>
            {product ? t('productForm.saveChanges') : t('productForm.create')}
          </Button>
        </>
      }
    >
      <form
        id={formId}
        onSubmit={handleSubmit}
        noValidate
        className="grid gap-4 sm:grid-cols-2"
      >
        <Input
          label={t('productForm.name')}
          value={values.name}
          error={fieldError(errors.name)}
          onChange={(event) => setField('name', event.target.value)}
        />
        <Input
          label={t('productForm.brand')}
          value={values.brand}
          error={fieldError(errors.brand)}
          onChange={(event) => setField('brand', event.target.value)}
        />
        <Select
          label={t('productForm.category')}
          value={values.category}
          onChange={(event) =>
            setField('category', event.target.value as Product['category'])
          }
          options={productCategories.map((category) => ({
            value: category,
            label: t(`categories.${category}`),
          }))}
        />
        <Select
          label={t('productForm.gender')}
          value={values.gender}
          onChange={(event) =>
            setField('gender', event.target.value as Product['gender'])
          }
          options={genders.map((gender) => ({
            value: gender,
            label: t(`genders.${gender}`),
          }))}
        />
        <Input
          label={t('productForm.price')}
          type="number"
          min={0}
          inputMode="decimal"
          value={values.price}
          error={fieldError(errors.price)}
          onChange={(event) => setField('price', event.target.value)}
        />
        <Input
          label={t('productForm.oldPrice')}
          type="number"
          min={0}
          inputMode="decimal"
          hint={t('productForm.oldPriceHint')}
          value={values.oldPrice}
          error={fieldError(errors.oldPrice)}
          onChange={(event) => setField('oldPrice', event.target.value)}
        />
        <Field
          label={t('productForm.sizes')}
          error={fieldError(errors.sizes)}
          className="sm:col-span-2"
        >
          {() => (
            <div className="flex flex-wrap gap-2">
              {allSizes.map((size) => (
                <button
                  key={size}
                  type="button"
                  aria-pressed={values.sizes.includes(size)}
                  onClick={() => toggleSize(size)}
                  className={cn(
                    'h-9 min-w-11 rounded-lg border px-2 text-sm font-semibold transition',
                    values.sizes.includes(size)
                      ? 'border-brand bg-brand text-white'
                      : 'border-line hover:border-content-muted',
                  )}
                >
                  {size}
                </button>
              ))}
              <button
                type="button"
                onClick={() =>
                  setField(
                    'sizes',
                    values.sizes.length === allSizes.length ? [] : allSizes,
                  )
                }
                className="h-9 px-2 text-xs font-semibold text-brand hover:underline"
              >
                {values.sizes.length === allSizes.length
                  ? t('productForm.clear')
                  : t('productForm.selectAll')}
              </button>
            </div>
          )}
        </Field>
        <Input
          label={t('productForm.colors')}
          className="sm:col-span-2"
          placeholder={t('productForm.colorsPlaceholder')}
          hint={t('productForm.colorsHint')}
          value={values.colors}
          onChange={(event) => setField('colors', event.target.value)}
        />
        <Field
          label={t('productForm.images')}
          hint={t('productForm.imagesHint')}
          error={fieldError(errors.images)}
          className="sm:col-span-2"
        >
          {(id) => (
            <div className="flex gap-3">
              <textarea
                id={id}
                rows={3}
                value={values.images}
                onChange={(event) => setField('images', event.target.value)}
                className={cn(
                  fieldClasses,
                  'h-auto flex-1 py-2 font-mono text-xs',
                  errors.images && 'border-danger',
                )}
              />
              {previewImage && (
                <img
                  src={previewImage}
                  alt={t('productForm.coverPreview')}
                  className="size-20 shrink-0 rounded-xl bg-surface-muted object-cover"
                />
              )}
            </div>
          )}
        </Field>
        <Field label={t('productForm.description')} className="sm:col-span-2">
          {(id) => (
            <textarea
              id={id}
              rows={3}
              value={values.description}
              onChange={(event) => setField('description', event.target.value)}
              className={cn(fieldClasses, 'h-auto py-2')}
            />
          )}
        </Field>
        <div className="flex flex-wrap gap-6 sm:col-span-2">
          <label className="flex items-center gap-2 text-sm font-medium">
            <input
              type="checkbox"
              checked={values.isNew}
              onChange={(event) => setField('isNew', event.target.checked)}
              className="size-4 accent-brand"
            />
            {t('productForm.markNew')}
          </label>
          <label className="flex items-center gap-2 text-sm font-medium">
            <input
              type="checkbox"
              checked={values.isTrending}
              onChange={(event) => setField('isTrending', event.target.checked)}
              className="size-4 accent-brand"
            />
            {t('productForm.trending')}
          </label>
        </div>
      </form>
    </Modal>
  );
};
