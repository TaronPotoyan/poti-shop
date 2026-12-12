import type { OrderStatus } from '@/types/order';

export const orderStatusClasses: Record<OrderStatus, string> = {
  processing: 'bg-brand-soft text-brand',
  shipped: 'bg-blue-500/10 text-blue-500',
  delivered: 'bg-green-500/10 text-green-600',
};
