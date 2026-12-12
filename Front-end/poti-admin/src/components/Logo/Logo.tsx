import { useTranslation } from 'react-i18next';
export const Logo = () => {
  const { t } = useTranslation();
  return (
    <div className="flex items-center gap-2.5">
      <img
        src="/potiLogo.png"
        alt=""
        className="size-9 rounded-xl object-cover"
      />
      <div className="leading-tight">
        <p className="text-sm font-extrabold tracking-wide">POTI</p>
        <p className="text-[11px] font-medium text-content-muted">
          {t('nav.adminPanel')}
        </p>
      </div>
    </div>
  );
};
