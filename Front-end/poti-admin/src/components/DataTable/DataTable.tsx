import { useTranslation } from 'react-i18next';
import { cn } from '@/helpers/cn';
import type { ReactNode } from 'react';
import { Spinner } from '@/components/Spinner/Spinner';
import { EmptyState } from '@/components/EmptyState/EmptyState';

export interface Column<T> {
  key: string;
  header: string;
  render: (row: T) => ReactNode;
  className?: string;
}

interface DataTableProps<T> {
  columns: Column<T>[];
  rows: T[] | undefined;
  getRowKey: (row: T) => string;
  isLoading: boolean;
  isFetching?: boolean;
  emptyTitle: string;
  onRowClick?: (row: T) => void;
  footer?: ReactNode;
}

export const DataTable = <T,>({
  columns,
  rows,
  getRowKey,
  isLoading,
  isFetching,
  emptyTitle,
  onRowClick,
  footer,
}: DataTableProps<T>) => {
  const { t } = useTranslation();
  return (
    <div className="card relative overflow-hidden">
      {isFetching && !isLoading && (
        <div className="absolute inset-x-0 top-0 h-0.5 animate-pulse bg-brand" />
      )}
      <div className="overflow-x-auto">
        <table className="w-full min-w-[720px] text-sm">
          <thead>
            <tr className="border-b border-line text-left text-xs font-semibold tracking-wide text-content-muted uppercase">
              {columns.map((column) => (
                <th
                  key={column.key}
                  className={cn('px-4 py-3 font-semibold', column.className)}
                >
                  {column.header}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows?.map((row) => (
              <tr
                key={getRowKey(row)}
                onClick={onRowClick && (() => onRowClick(row))}
                className={cn(
                  'border-b border-line last:border-0',
                  onRowClick && 'cursor-pointer hover:bg-surface-muted',
                )}
              >
                {columns.map((column) => (
                  <td
                    key={column.key}
                    className={cn('px-4 py-3 align-middle', column.className)}
                  >
                    {column.render(row)}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {isLoading && (
        <div className="flex justify-center py-16 text-brand">
          <Spinner />
        </div>
      )}
      {!isLoading && !rows?.length && (
        <EmptyState
          title={emptyTitle}
          description={t('common.tryAnotherFilter')}
        />
      )}
      {footer}
    </div>
  );
};
