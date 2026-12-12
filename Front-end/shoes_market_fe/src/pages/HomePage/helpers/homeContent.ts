import { routes } from '@/config/routes';

const catalogLink = (params: Record<string, string>) =>
  `${routes.catalog}?${new URLSearchParams(params).toString()}`;

const imageUrl = (photoId: string, width = 1200) =>
  `https://images.unsplash.com/photo-${photoId}?auto=format&fit=crop&w=${width}&q=80`;

export const heroContent = {
  image: imageUrl('1460353581641-37baddab0fa2', 1800),
  primaryCta: {
    labelKey: 'home.shopNewIn',
    to: catalogLink({ isNew: 'true', sort: 'newest' }),
  },
  secondaryCta: {
    labelKey: 'home.shopTrending',
    to: catalogLink({ isTrending: 'true' }),
  },
} as const;

export const categoryTiles = [
  {
    labelKey: 'categories.sneakers',
    to: catalogLink({ categories: 'sneakers' }),
    image: imageUrl('1595341888016-a392ef81b7de', 700),
  },
  {
    labelKey: 'categories.running',
    to: catalogLink({ categories: 'running' }),
    image: imageUrl('1542291026-7eec264c27ff', 700),
  },
  {
    labelKey: 'categories.boots',
    to: catalogLink({ categories: 'boots' }),
    image: imageUrl('1543508282-6319a3e2621f', 700),
  },
  {
    labelKey: 'categories.basketball',
    to: catalogLink({ categories: 'basketball' }),
    image: imageUrl('1597045566677-8cf032ed6634', 700),
  },
] as const;

export const genderBanners = [
  {
    labelKey: 'nav.women',
    subtitleKey: 'home.womenSubtitle',
    to: catalogLink({ genders: 'women' }),
    image: imageUrl('1515955656352-a1fa3ffcd111', 1000),
  },
  {
    labelKey: 'nav.men',
    subtitleKey: 'home.menSubtitle',
    to: catalogLink({ genders: 'men' }),
    image: imageUrl('1584735175315-9d5df23860e6', 1000),
  },
] as const;

export const featuredBrands = [
  'Nike',
  'Adidas',
  'New Balance',
  'Puma',
  'Converse',
  'Vans',
  'Jordan',
  'Asics',
  'Reebok',
];

export const brandLink = (brand: string) => catalogLink({ brands: brand });
