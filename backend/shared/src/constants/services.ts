export const SERVICES = {
  USERS: 'USERS_SERVICE',
  MARKETPLACE: 'MARKETPLACE_SERVICE',
  ORDERS: 'ORDERS_SERVICE',
  TRANSACTIONS: 'TRANSACTIONS_SERVICE',
  NOTIFICATIONS: 'NOTIFICATIONS_SERVICE',
} as const;

export type ServiceName = (typeof SERVICES)[keyof typeof SERVICES];

export const QUEUES: Record<ServiceName, string> = {
  [SERVICES.USERS]: 'users_queue',
  [SERVICES.MARKETPLACE]: 'marketplace_queue',
  [SERVICES.ORDERS]: 'orders_queue',
  [SERVICES.TRANSACTIONS]: 'transactions_queue',
  [SERVICES.NOTIFICATIONS]: 'notifications_queue',
};
