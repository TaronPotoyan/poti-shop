import type { OrderStatus } from './order';

export interface RevenuePoint {
  date: string;
  revenue: number;
  orders: number;
}

export interface TopProduct {
  productId: string;
  name: string;
  image: string;
  unitsSold: number;
  revenue: number;
}

export interface DashboardStats {
  totalRevenue: number;
  ordersCount: number;
  customersCount: number;
  productsCount: number;
  averageOrderValue: number;
  revenueByDay: RevenuePoint[];
  ordersByStatus: Record<OrderStatus, number>;
  topProducts: TopProduct[];
}
