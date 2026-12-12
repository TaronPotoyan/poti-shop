import type { ReactNode, SVGProps } from 'react';

type IconProps = SVGProps<SVGSVGElement> & { size?: number };

const createIcon = (paths: ReactNode, displayName: string) => {
  const Icon = ({ size = 22, strokeWidth = 1.8, ...props }: IconProps) => (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      {...props}
    >
      {paths}
    </svg>
  );
  Icon.displayName = displayName;
  return Icon;
};

export const SearchIcon = createIcon(
  <>
    <circle cx="11" cy="11" r="7" />
    <path d="m20 20-3.5-3.5" />
  </>,
  'SearchIcon',
);

export const HeartIcon = createIcon(
  <path d="M19.5 12.6 12 20l-7.5-7.4A5 5 0 1 1 12 6.1a5 5 0 1 1 7.5 6.5Z" />,
  'HeartIcon',
);

export const BagIcon = createIcon(
  <>
    <path d="M5 8h14l-1 12H6L5 8Z" />
    <path d="M9 8V6a3 3 0 0 1 6 0v2" />
  </>,
  'BagIcon',
);

export const UserIcon = createIcon(
  <>
    <circle cx="12" cy="8" r="4" />
    <path d="M4 21a8 8 0 0 1 16 0" />
  </>,
  'UserIcon',
);

export const SunIcon = createIcon(
  <>
    <circle cx="12" cy="12" r="4" />
    <path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
  </>,
  'SunIcon',
);

export const MoonIcon = createIcon(
  <path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8Z" />,
  'MoonIcon',
);

export const MenuIcon = createIcon(
  <path d="M3 6h18M3 12h18M3 18h18" />,
  'MenuIcon',
);

export const CloseIcon = createIcon(
  <path d="M18 6 6 18M6 6l12 12" />,
  'CloseIcon',
);

export const ChatIcon = createIcon(
  <path d="M21 12a8 8 0 0 1-11.6 7.1L4 20l1-4.6A8 8 0 1 1 21 12Z" />,
  'ChatIcon',
);

export const SendIcon = createIcon(
  <path d="m22 2-7 20-4-9-9-4 20-7Z" />,
  'SendIcon',
);

export const SparklesIcon = createIcon(
  <path d="M12 3l1.8 4.7L18.5 9.5l-4.7 1.8L12 16l-1.8-4.7L5.5 9.5l4.7-1.8L12 3ZM19 15l.8 2.2L22 18l-2.2.8L19 21l-.8-2.2L16 18l2.2-.8L19 15ZM5 15l.6 1.4L7 17l-1.4.6L5 19l-.6-1.4L3 17l1.4-.6L5 15Z" />,
  'SparklesIcon',
);

export const ChevronLeftIcon = createIcon(
  <path d="m15 18-6-6 6-6" />,
  'ChevronLeftIcon',
);

export const ChevronRightIcon = createIcon(
  <path d="m9 18 6-6-6-6" />,
  'ChevronRightIcon',
);

export const ChevronDownIcon = createIcon(
  <path d="m6 9 6 6 6-6" />,
  'ChevronDownIcon',
);

export const FilterIcon = createIcon(
  <path d="M4 6h16M7 12h10M10 18h4" />,
  'FilterIcon',
);

export const TrashIcon = createIcon(
  <path d="M3 6h18M8 6V4h8v2M19 6l-1 14H6L5 6M10 11v6M14 11v6" />,
  'TrashIcon',
);

export const CoinIcon = createIcon(
  <>
    <circle cx="12" cy="12" r="9" />
    <path d="M9 9h6M12 9v7" />
  </>,
  'CoinIcon',
);

export const StarIcon = createIcon(
  <path d="m12 3 2.8 5.7 6.2.9-4.5 4.4 1 6.2L12 17.3 6.5 20.2l1-6.2L3 9.6l6.2-.9L12 3Z" />,
  'StarIcon',
);

export const PackageIcon = createIcon(
  <>
    <path d="M21 8 12 3 3 8v8l9 5 9-5V8Z" />
    <path d="m3 8 9 5 9-5M12 13v8" />
  </>,
  'PackageIcon',
);

export const LogoutIcon = createIcon(
  <path d="M15 4h4a1 1 0 0 1 1 1v14a1 1 0 0 1-1 1h-4M10 17l5-5-5-5M15 12H3" />,
  'LogoutIcon',
);

export const CameraIcon = createIcon(
  <>
    <path d="M4 7h3l2-3h6l2 3h3a1 1 0 0 1 1 1v11a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V8a1 1 0 0 1 1-1Z" />
    <circle cx="12" cy="13" r="4" />
  </>,
  'CameraIcon',
);

export const TruckIcon = createIcon(
  <>
    <path d="M3 6h11v10H3zM14 10h4l3 3v3h-7" />
    <circle cx="7" cy="18" r="2" />
    <circle cx="17" cy="18" r="2" />
  </>,
  'TruckIcon',
);

export const HomeIcon = createIcon(
  <>
    <path d="M3 10.5 12 3l9 7.5V20a1 1 0 0 1-1 1h-5v-6h-6v6H4a1 1 0 0 1-1-1v-9.5Z" />
  </>,
  'HomeIcon',
);

export const GlobeIcon = createIcon(
  <>
    <circle cx="12" cy="12" r="9" />
    <path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18" />
  </>,
  'GlobeIcon',
);

export const InfoIcon = createIcon(
  <>
    <circle cx="12" cy="12" r="9" />
    <path d="M12 11v5M12 8h.01" />
  </>,
  'InfoIcon',
);

export const CardIcon = createIcon(
  <>
    <rect x="3" y="5" width="18" height="14" rx="2" />
    <path d="M3 10h18M7 15h3" />
  </>,
  'CardIcon',
);
