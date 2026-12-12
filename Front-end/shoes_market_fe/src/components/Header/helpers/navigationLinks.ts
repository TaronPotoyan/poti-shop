import { routes } from '@/config/routes';

type NavigationLabelKey =
  `nav.${'newIn' | 'trending' | 'women' | 'men' | 'sneakers' | 'running' | 'basketball' | 'boots' | 'brands' | 'sale'}`;

export interface NavigationLink {
  labelKey: NavigationLabelKey;
  to: string;
  isHighlighted?: boolean;
}

const catalogLink = (params: Record<string, string>) =>
  `${routes.catalog}?${new URLSearchParams(params).toString()}`;

export const navigationLinks: NavigationLink[] = [
  { labelKey: 'nav.newIn', to: catalogLink({ isNew: 'true', sort: 'newest' }) },
  { labelKey: 'nav.trending', to: catalogLink({ isTrending: 'true' }) },
  { labelKey: 'nav.women', to: catalogLink({ genders: 'women' }) },
  { labelKey: 'nav.men', to: catalogLink({ genders: 'men' }) },
  { labelKey: 'nav.sneakers', to: catalogLink({ categories: 'sneakers' }) },
  { labelKey: 'nav.running', to: catalogLink({ categories: 'running' }) },
  { labelKey: 'nav.basketball', to: catalogLink({ categories: 'basketball' }) },
  { labelKey: 'nav.boots', to: catalogLink({ categories: 'boots' }) },
  { labelKey: 'nav.brands', to: routes.catalog },
  {
    labelKey: 'nav.sale',
    to: catalogLink({ isOnSale: 'true' }),
    isHighlighted: true,
  },
];
