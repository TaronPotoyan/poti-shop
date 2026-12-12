import type { Product } from '@/types/product';
import { mockProducts } from './data/products';
import type { AdminOrder } from '@/types/order';
import {
  createSeedOrders,
  createSeedUsers,
  type MockUserRecord,
} from './data/seed';

interface MockDbState {
  products: Product[];
  users: MockUserRecord[];
  orders: AdminOrder[];
}

const storageKey = 'potiAdminMockDb';

const createInitialState = (): MockDbState => {
  const users = createSeedUsers();
  return {
    products: mockProducts,
    users,
    orders: createSeedOrders(users, mockProducts),
  };
};

const readState = (): MockDbState => {
  try {
    const raw = localStorage.getItem(storageKey);
    return raw ? (JSON.parse(raw) as MockDbState) : createInitialState();
  } catch {
    return createInitialState();
  }
};

let state = readState();

const persist = () => {
  try {
    localStorage.setItem(storageKey, JSON.stringify(state));
  } catch {
    return;
  }
};

const update = (changes: Partial<MockDbState>) => {
  state = { ...state, ...changes };
  persist();
};

export const mockDb = {
  getProducts: () => state.products,
  findProduct: (id: string) =>
    state.products.find((product) => product.id === id),
  addProduct: (product: Product) => {
    update({ products: [product, ...state.products] });
    return product;
  },
  updateProduct: (id: string, changes: Partial<Product>) => {
    update({
      products: state.products.map((product) =>
        product.id === id ? { ...product, ...changes } : product,
      ),
    });
    return state.products.find((product) => product.id === id);
  },
  deleteProduct: (id: string) =>
    update({ products: state.products.filter((product) => product.id !== id) }),
  getUsers: () => state.users,
  findUser: (id: string) => state.users.find((user) => user.id === id),
  findUserByEmail: (email: string) =>
    state.users.find(
      (user) => user.email.toLowerCase() === email.trim().toLowerCase(),
    ),
  updateUser: (id: string, changes: Partial<MockUserRecord>) => {
    update({
      users: state.users.map((user) =>
        user.id === id ? { ...user, ...changes } : user,
      ),
    });
    return state.users.find((user) => user.id === id);
  },
  getOrders: () => state.orders,
  findOrder: (id: string) => state.orders.find((order) => order.id === id),
  updateOrder: (id: string, changes: Partial<AdminOrder>) => {
    update({
      orders: state.orders.map((order) =>
        order.id === id ? { ...order, ...changes } : order,
      ),
    });
    return state.orders.find((order) => order.id === id);
  },
  reset: () => update(createInitialState()),
};
