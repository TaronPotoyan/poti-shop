export const routes = {
  home: '/',
  catalog: '/catalog',
  product: (id: string) => `/product/${id}`,
  basket: '/basket',
  liked: '/liked',
  orders: '/orders',
  profile: '/profile',
  login: '/login',
  register: '/register',
  authCallback: '/auth/callback',
};
