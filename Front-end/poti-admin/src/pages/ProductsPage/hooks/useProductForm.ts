import { useState } from 'react';
import type { Product } from '@/types/product';
import {
  useCreateProduct,
  useUpdateProduct,
} from '@/hooks/queries/useProductQueries';
import {
  type ProductFormValues,
  emptyProductForm,
  toFormValues,
  toProductInput,
  validateProductForm,
} from '../helpers/productForm';

export const useProductForm = (
  product: Product | null,
  onSaved: () => void,
) => {
  const [values, setValues] = useState<ProductFormValues>(
    product ? toFormValues(product) : emptyProductForm,
  );
  const [errors, setErrors] = useState<ReturnType<typeof validateProductForm>>(
    {},
  );
  const createProduct = useCreateProduct();
  const updateProduct = useUpdateProduct();

  const setField = <K extends keyof ProductFormValues>(
    field: K,
    value: ProductFormValues[K],
  ) => {
    setValues((current) => ({ ...current, [field]: value }));
    setErrors((current) => ({ ...current, [field]: undefined }));
  };

  const toggleSize = (size: number) =>
    setField(
      'sizes',
      values.sizes.includes(size)
        ? values.sizes.filter((item) => item !== size)
        : [...values.sizes, size],
    );

  const submit = () => {
    const validationErrors = validateProductForm(values);
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length) return;
    const input = toProductInput(values);
    if (product)
      updateProduct.mutate({ id: product.id, input }, { onSuccess: onSaved });
    else createProduct.mutate(input, { onSuccess: onSaved });
  };

  return {
    values,
    errors,
    setField,
    toggleSize,
    submit,
    isSaving: createProduct.isPending || updateProduct.isPending,
  };
};
