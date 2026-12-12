import type { Order } from '@/types/order';

export interface MockUserRecord {
  id: string;
  email: string;
  name: string;
  password: string;
  avatarUrl: string;
  balance: number;
  createdAt: string;
}

interface MockDbState {
  users: MockUserRecord[];
  orders: Record<string, Order[]>;
}

const storageKey = 'shoesMarketMockDb';

const defaultAvatar = (seed: string) =>
  `https://api.dicebear.com/9.x/notionists/svg?seed=${encodeURIComponent(seed)}`;

const createInitialState = (): MockDbState => ({
  users: [
    {
      id: 'u_demo',
      email: 'demo@shoes.market',
      name: 'Demo User',
      password: 'demo1234',
      avatarUrl: defaultAvatar('Demo'),
      balance: 500,
      createdAt: new Date().toISOString(),
    },
  ],
  orders: {},
});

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

export const mockDb = {
  defaultAvatar,
  getUsers: () => state.users,
  findUserById: (id: string) => state.users.find((user) => user.id === id),
  findUserByEmail: (email: string) =>
    state.users.find(
      (user) => user.email.toLowerCase() === email.trim().toLowerCase(),
    ),
  addUser: (user: MockUserRecord) => {
    state = { ...state, users: [...state.users, user] };
    persist();
    return user;
  },
  updateUser: (id: string, changes: Partial<MockUserRecord>) => {
    state = {
      ...state,
      users: state.users.map((user) =>
        user.id === id ? { ...user, ...changes } : user,
      ),
    };
    persist();
    return state.users.find((user) => user.id === id);
  },
  getOrders: (userId: string) => state.orders[userId] ?? [],
  addOrder: (userId: string, order: Order) => {
    state = {
      ...state,
      orders: {
        ...state.orders,
        [userId]: [order, ...(state.orders[userId] ?? [])],
      },
    };
    persist();
    return order;
  },
};
