import { useTranslation } from 'react-i18next';
import { useState } from 'react';
import { useDebounce } from '@/hooks/useDebounce';
import { Select } from '@/components/Select/Select';
import { Button } from '@/components/Button/Button';
import { productCategories } from '@/config/catalog';
import { formatCoins } from '@/helpers/format';
import { PageHeader } from '@/components/PageHeader/PageHeader';
import { ProductFormModal } from './components/ProductFormModal';
import { Pagination } from '@/components/Pagination/Pagination';
import { SearchInput } from '@/components/SearchInput/SearchInput';
import { StatusBadge } from '@/components/StatusBadge/StatusBadge';
import type { Product, ProductCategory } from '@/types/product';
import { ConfirmDialog } from '@/components/ConfirmDialog/ConfirmDialog';
import { EditIcon, PlusIcon, TrashIcon } from '@/components/Icons/Icons';
import { type Column, DataTable } from '@/components/DataTable/DataTable';
import {
  useDeleteProduct,
  useProductsQuery,
} from '@/hooks/queries/useProductQueries';

const pageSize = 10;

export const ProductsPage = () => {
  const { t } = useTranslation();
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState<ProductCategory | ''>('');
  const [page, setPage] = useState(1);
  const [editingProduct, setEditingProduct] = useState<
    Product | null | undefined
  >();
  const [deletingProduct, setDeletingProduct] = useState<Product | null>(null);
  const query = useDebounce(search);
  const { data, isLoading, isFetching } = useProductsQuery({
    query,
    category: category || undefined,
    page,
    pageSize,
  });
  const deleteProduct = useDeleteProduct();

  const handleDelete = () =>
    deletingProduct &&
    deleteProduct.mutate(deletingProduct.id, {
      onSuccess: () => setDeletingProduct(null),
    });

  const columns: Column<Product>[] = [
    {
      key: 'product',
      header: t('products.columns.product'),
      render: (product) => (
        <div className="flex items-center gap-3">
          <img
            src={product.images[0]}
            alt=""
            className="size-11 shrink-0 rounded-lg bg-surface-muted object-cover"
          />
          <div className="min-w-0">
            <p className="truncate font-semibold">{product.name}</p>
            <p className="text-xs text-content-muted">{product.brand}</p>
          </div>
        </div>
      ),
    },
    {
      key: 'category',
      header: t('products.columns.category'),
      render: (product) => (
        <span className="text-content-muted">
          {t(`categories.${product.category}`)} ·{' '}
          {t(`genders.${product.gender}`)}
        </span>
      ),
    },
    {
      key: 'price',
      header: t('products.columns.price'),
      className: 'text-right',
      render: (product) => (
        <div className="tabular-nums">
          <p className="font-semibold">{formatCoins(product.price)}</p>
          {product.oldPrice && (
            <p className="text-xs text-content-muted line-through">
              {formatCoins(product.oldPrice)}
            </p>
          )}
        </div>
      ),
    },
    {
      key: 'sizes',
      header: t('products.columns.sizes'),
      render: (product) => (
        <span className="text-content-muted tabular-nums">
          {product.sizes[0]}–{product.sizes[product.sizes.length - 1]}
        </span>
      ),
    },
    {
      key: 'flags',
      header: t('products.columns.labels'),
      render: (product) => (
        <div className="flex flex-wrap gap-1">
          {product.oldPrice && (
            <StatusBadge label={t('products.labels.sale')} tone="danger" />
          )}
          {product.isNew && (
            <StatusBadge label={t('products.labels.new')} tone="brand" />
          )}
          {product.isTrending && (
            <StatusBadge label={t('products.labels.trending')} tone="info" />
          )}
        </div>
      ),
    },
    {
      key: 'actions',
      header: '',
      className: 'w-24 text-right',
      render: (product) => (
        <div className="flex justify-end gap-1">
          <Button
            variant="ghost"
            size="sm"
            aria-label={t('products.editName', { name: product.name })}
            onClick={() => setEditingProduct(product)}
          >
            <EditIcon className="size-4" />
          </Button>
          <Button
            variant="ghost"
            size="sm"
            aria-label={t('products.deleteName', { name: product.name })}
            onClick={() => setDeletingProduct(product)}
            className="hover:text-danger"
          >
            <TrashIcon className="size-4" />
          </Button>
        </div>
      ),
    },
  ];

  return (
    <>
      <PageHeader
        title={t('products.title')}
        description={t('products.subtitle')}
        actions={
          <Button onClick={() => setEditingProduct(null)}>
            <PlusIcon className="size-4" />
            {t('products.add')}
          </Button>
        }
      />
      <div className="mb-4 flex flex-col gap-3 sm:flex-row">
        <SearchInput
          className="flex-1"
          value={search}
          placeholder={t('products.searchPlaceholder')}
          onChange={(value) => {
            setSearch(value);
            setPage(1);
          }}
        />
        <Select
          aria-label={t('products.category')}
          className="sm:w-48"
          value={category}
          onChange={(event) => {
            setCategory(event.target.value as ProductCategory | '');
            setPage(1);
          }}
          options={[
            { value: '', label: t('products.allCategories') },
            ...productCategories.map((item) => ({
              value: item,
              label: t(`categories.${item}`),
            })),
          ]}
        />
      </div>
      <DataTable
        columns={columns}
        rows={data?.items}
        isLoading={isLoading}
        isFetching={isFetching}
        emptyTitle={t('products.empty')}
        getRowKey={(product) => product.id}
        footer={data && <Pagination {...data} onPageChange={setPage} />}
      />
      {editingProduct !== undefined && (
        <ProductFormModal
          key={editingProduct?.id ?? 'new'}
          product={editingProduct}
          onClose={() => setEditingProduct(undefined)}
        />
      )}
      <ConfirmDialog
        isOpen={Boolean(deletingProduct)}
        title={t('products.deleteTitle')}
        confirmLabel={t('products.deleteConfirm')}
        isLoading={deleteProduct.isPending}
        message={t('products.deleteMessage', { name: deletingProduct?.name })}
        onConfirm={handleDelete}
        onClose={() => setDeletingProduct(null)}
      />
    </>
  );
};
