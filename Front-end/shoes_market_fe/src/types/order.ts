export type OrderStatus = 'processing' | 'shipped' | 'delivered';

export interface OrderItem {
  productId: string;
  name: string;
  brand: string;
  image: string;
  size: number;
  quantity: number;
  price: number;
}

export interface Order {
  id: string;
  items: OrderItem[];
  total: number;
  status: OrderStatus;
  createdAt: string;
}

export interface CreateOrderPayload {
  items: { productId: string; size: number; quantity: number }[];
}
