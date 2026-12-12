import { useTranslation } from 'react-i18next';
import { useState } from 'react';
import type { AdminUser } from '@/types/user';
import { useDebounce } from '@/hooks/useDebounce';
import { Button } from '@/components/Button/Button';
import { BalanceModal } from './components/BalanceModal';
import { PageHeader } from '@/components/PageHeader/PageHeader';
import { Pagination } from '@/components/Pagination/Pagination';
import { BanIcon, CoinIcon } from '@/components/Icons/Icons';
import { SearchInput } from '@/components/SearchInput/SearchInput';
import { StatusBadge } from '@/components/StatusBadge/StatusBadge';
import { formatCoins, formatDate, formatNumber } from '@/helpers/format';
import { ConfirmDialog } from '@/components/ConfirmDialog/ConfirmDialog';
import { type Column, DataTable } from '@/components/DataTable/DataTable';
import {
  useSetUserBlocked,
  useUsersQuery,
} from '@/hooks/queries/useUserQueries';

const pageSize = 10;

export const UsersPage = () => {
  const { t } = useTranslation();
  const [search, setSearch] = useState('');
  const [page, setPage] = useState(1);
  const [balanceUser, setBalanceUser] = useState<AdminUser | null>(null);
  const [blockingUser, setBlockingUser] = useState<AdminUser | null>(null);
  const query = useDebounce(search);
  const { data, isLoading, isFetching } = useUsersQuery({
    query,
    page,
    pageSize,
  });
  const setUserBlocked = useSetUserBlocked();

  const toggleBlocked = (user: AdminUser) =>
    setUserBlocked.mutate(
      { id: user.id, isBlocked: !user.isBlocked },
      { onSuccess: () => setBlockingUser(null) },
    );

  const columns: Column<AdminUser>[] = [
    {
      key: 'user',
      header: t('users.columns.customer'),
      render: (user) => (
        <div className="flex items-center gap-3">
          <img
            src={user.avatarUrl}
            alt=""
            className="size-9 shrink-0 rounded-full bg-surface-muted"
          />
          <div className="min-w-0">
            <p className="truncate font-semibold">{user.name}</p>
            <p className="truncate text-xs text-content-muted">{user.email}</p>
          </div>
        </div>
      ),
    },
    {
      key: 'status',
      header: t('users.columns.status'),
      render: (user) => (
        <div className="flex gap-1">
          {user.role === 'admin' && (
            <StatusBadge label={t('users.admin')} tone="brand" />
          )}
          {user.isBlocked ? (
            <StatusBadge label={t('users.blocked')} tone="danger" />
          ) : (
            <StatusBadge label={t('users.active')} tone="success" />
          )}
        </div>
      ),
    },
    {
      key: 'joined',
      header: t('users.columns.joined'),
      render: (user) => (
        <span className="text-content-muted">{formatDate(user.createdAt)}</span>
      ),
    },
    {
      key: 'orders',
      header: t('users.columns.orders'),
      className: 'text-right',
      render: (user) => (
        <span className="tabular-nums">{formatNumber(user.ordersCount)}</span>
      ),
    },
    {
      key: 'spent',
      header: t('users.columns.spent'),
      className: 'text-right',
      render: (user) => (
        <span className="tabular-nums">{formatCoins(user.totalSpent)}</span>
      ),
    },
    {
      key: 'balance',
      header: t('users.columns.balance'),
      className: 'text-right',
      render: (user) => (
        <span className="font-semibold tabular-nums">
          {formatCoins(user.balance)}
        </span>
      ),
    },
    {
      key: 'actions',
      header: '',
      className: 'w-24 text-right',
      render: (user) =>
        user.role === 'customer' && (
          <div className="flex justify-end gap-1">
            <Button
              variant="ghost"
              size="sm"
              title={t('users.adjustBalance')}
              aria-label={t('users.adjustBalanceOf', { name: user.name })}
              onClick={() => setBalanceUser(user)}
            >
              <CoinIcon className="size-4" />
            </Button>
            <Button
              variant="ghost"
              size="sm"
              title={user.isBlocked ? t('users.unblock') : t('users.block')}
              aria-label={t(
                user.isBlocked ? 'users.unblockName' : 'users.blockName',
                { name: user.name },
              )}
              className={user.isBlocked ? 'text-danger' : 'hover:text-danger'}
              onClick={() =>
                user.isBlocked ? toggleBlocked(user) : setBlockingUser(user)
              }
            >
              <BanIcon className="size-4" />
            </Button>
          </div>
        ),
    },
  ];

  return (
    <>
      <PageHeader title={t('users.title')} description={t('users.subtitle')} />
      <SearchInput
        className="mb-4"
        value={search}
        placeholder={t('users.searchPlaceholder')}
        onChange={(value) => {
          setSearch(value);
          setPage(1);
        }}
      />
      <DataTable
        columns={columns}
        rows={data?.items}
        isLoading={isLoading}
        isFetching={isFetching}
        emptyTitle={t('users.empty')}
        getRowKey={(user) => user.id}
        footer={data && <Pagination {...data} onPageChange={setPage} />}
      />
      {balanceUser && (
        <BalanceModal
          key={balanceUser.id}
          user={balanceUser}
          onClose={() => setBalanceUser(null)}
        />
      )}
      <ConfirmDialog
        isOpen={Boolean(blockingUser)}
        title={t('users.blockTitle')}
        confirmLabel={t('users.block')}
        isLoading={setUserBlocked.isPending}
        message={t('users.blockMessage', { name: blockingUser?.name })}
        onConfirm={() => blockingUser && toggleBlocked(blockingUser)}
        onClose={() => setBlockingUser(null)}
      />
    </>
  );
};
