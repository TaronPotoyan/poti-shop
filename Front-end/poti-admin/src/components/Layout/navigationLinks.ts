import { routes } from '@/config/routes';
import {
  OrdersIcon,
  ShoeIcon,
  UsersIcon,
  DashboardIcon,
} from '@/components/Icons/Icons';

export const navigationLinks = [
  { to: routes.dashboard, labelKey: 'nav.dashboard', icon: DashboardIcon },
  { to: routes.products, labelKey: 'nav.products', icon: ShoeIcon },
  { to: routes.orders, labelKey: 'nav.orders', icon: OrdersIcon },
  { to: routes.users, labelKey: 'nav.customers', icon: UsersIcon },
] as const;
