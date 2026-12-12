import type { OrderStatus } from '@/types/order';
import type { BadgeTone } from '@/components/StatusBadge/StatusBadge';

export const orderStatusTones: Record<OrderStatus, BadgeTone> = {
  processing: 'warning',
  shipped: 'info',
  delivered: 'success',
  cancelled: 'danger',
};
