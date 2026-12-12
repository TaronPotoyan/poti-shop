import type { Product } from '@/types/product';
import type { UserRole } from '@/types/user';
import type { AdminOrder, OrderStatus } from '@/types/order';

export interface MockUserRecord {
  id: string;
  email: string;
  name: string;
  password: string;
  avatarUrl: string;
  balance: number;
  role: UserRole;
  isBlocked: boolean;
  createdAt: string;
}

const customerNames = [
  'Anna Hakobyan',
  'Davit Sargsyan',
  'Mariam Grigoryan',
  'Aram Petrosyan',
  'Lilit Avetisyan',
  'Narek Harutyunyan',
  'Sona Karapetyan',
  'Tigran Mkrtchyan',
  'Ani Vardanyan',
  'Gor Stepanyan',
  'Elen Martirosyan',
  'Hayk Ghazaryan',
  'Nare Poghosyan',
  'Levon Khachatryan',
  'Milena Abrahamyan',
  'Arman Simonyan',
  'Diana Manukyan',
  'Vahe Hovhannisyan',
];

const daysAgo = (days: number, hour = 12) => {
  const date = new Date(Date.now() - days * 86_400_000);
  date.setHours(hour, (days * 37) % 60, 0, 0);
  return date.toISOString();
};

const createRandom = (seed: number) => () => {
  seed = (seed * 1_103_515_245 + 12_345) % 2_147_483_648;
  return seed / 2_147_483_648;
};

export const avatarFor = (seed: string) =>
  `https://api.dicebear.com/9.x/notionists/svg?seed=${encodeURIComponent(seed)}`;

export const createSeedUsers = (): MockUserRecord[] => [
  {
    id: 'u_admin',
    email: 'admin@poti.am',
    name: 'POTI Admin',
    password: 'admin1234',
    avatarUrl: avatarFor('Admin'),
    balance: 0,
    role: 'admin',
    isBlocked: false,
    createdAt: daysAgo(120),
  },
  {
    id: 'u_demo',
    email: 'demo@shoes.market',
    name: 'Demo User',
    password: 'demo1234',
    avatarUrl: avatarFor('Demo'),
    balance: 500,
    role: 'customer',
    isBlocked: false,
    createdAt: daysAgo(90),
  },
  ...customerNames.map((name, index) => ({
    id: `u_${index + 1}`,
    email: `${name.split(' ')[0].toLowerCase()}.${name.split(' ')[1].toLowerCase().slice(0, 4)}@mail.am`,
    name,
    password: 'customer1234',
    avatarUrl: avatarFor(name),
    balance: (index * 73) % 400,
    role: 'customer' as const,
    isBlocked: index === 7,
    createdAt: daysAgo(85 - index * 4),
  })),
];

const statusForAge = (days: number, roll: number): OrderStatus => {
  if (roll < 0.06) return 'cancelled';
  if (days < 2) return 'processing';
  if (days < 6) return roll < 0.5 ? 'shipped' : 'processing';
  return roll < 0.85 ? 'delivered' : 'shipped';
};

export const createSeedOrders = (
  users: MockUserRecord[],
  products: Product[],
): AdminOrder[] => {
  const random = createRandom(42);
  const customers = users.filter((user) => user.role === 'customer');
  const orders: AdminOrder[] = [];

  for (let day = 29; day >= 0; day--) {
    const ordersToday = 1 + Math.floor(random() * 4);
    for (let slot = 0; slot < ordersToday; slot++) {
      const customer = customers[Math.floor(random() * customers.length)];
      const itemsCount = 1 + Math.floor(random() * 2);
      const items = Array.from({ length: itemsCount }, () => {
        const product = products[Math.floor(random() * products.length)];
        return {
          productId: product.id,
          name: product.name,
          brand: product.brand,
          image: product.images[0],
          size: product.sizes[Math.floor(random() * product.sizes.length)],
          quantity: random() < 0.85 ? 1 : 2,
          price: product.price,
        };
      });
      orders.push({
        id: `ord_${1000 + orders.length}`,
        userId: customer.id,
        customerName: customer.name,
        customerEmail: customer.email,
        items,
        total: items.reduce((sum, item) => sum + item.price * item.quantity, 0),
        status: statusForAge(day, random()),
        createdAt: daysAgo(day, 9 + Math.floor(random() * 12)),
      });
    }
  }

  return orders.reverse();
};
