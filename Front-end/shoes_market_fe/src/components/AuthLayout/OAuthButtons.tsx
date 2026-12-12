import { useTranslation } from 'react-i18next';
import { oauthProviders } from '@/config/oauth';
import type { OAuthProvider } from '@/types/user';
import { FacebookLogo, GoogleLogo } from '@/components/Icons/BrandIcons';

const providerLogos: Record<OAuthProvider, typeof GoogleLogo> = {
  google: GoogleLogo,
  facebook: FacebookLogo,
};

export const OAuthButtons = ({
  onSelect,
}: {
  onSelect: (provider: OAuthProvider) => void;
}) => {
  const { t } = useTranslation();

  return (
    <div className="flex flex-col gap-3">
      {oauthProviders.map((provider) => {
        const ProviderLogo = providerLogos[provider.id];
        return (
          <button
            type="button"
            key={provider.id}
            onClick={() => onSelect(provider.id)}
            className="flex h-12 w-full items-center justify-center gap-3 border border-line bg-surface text-sm font-bold transition-colors hover:border-content"
          >
            <ProviderLogo /> {t(provider.labelKey)}
          </button>
        );
      })}
    </div>
  );
};
