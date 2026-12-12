import { useTranslation } from 'react-i18next';
import { Modal } from '@/components/Modal/Modal';
import { Button } from '@/components/Button/Button';
import {
  BagIcon,
  CardIcon,
  CoinIcon,
  PackageIcon,
} from '@/components/Icons/Icons';

interface CoinInfoModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const CoinInfoModal = ({ isOpen, onClose }: CoinInfoModalProps) => {
  const { t } = useTranslation();

  const infoItems = [
    { icon: <CardIcon size={20} />, text: t('coinInfo.topUp') },
    { icon: <BagIcon size={20} />, text: t('coinInfo.pay') },
    { icon: <PackageIcon size={20} />, text: t('coinInfo.refund') },
  ];

  return (
    <Modal isOpen={isOpen} onClose={onClose} title={t('coinInfo.title')}>
      <div className="mb-5 flex items-center gap-3 bg-brand-soft p-4">
        <CoinIcon className="shrink-0 text-brand" />
        <p className="text-lg font-black text-brand">{t('coinInfo.rate')}</p>
      </div>
      <ul className="flex flex-col gap-4">
        {infoItems.map((item) => (
          <li key={item.text} className="flex items-start gap-3 text-sm">
            <span className="flex size-9 shrink-0 items-center justify-center rounded-full bg-surface-muted text-brand">
              {item.icon}
            </span>
            <span className="pt-2">{item.text}</span>
          </li>
        ))}
      </ul>
      <p className="mt-6 border-t border-line pt-4 text-xs text-content-muted">
        {t('coinInfo.linkCardSoon')}
      </p>
      <Button
        isFullWidth
        className="mt-5"
        leftIcon={<CardIcon size={18} />}
        disabled
      >
        {t('coinInfo.linkCard')} · {t('common.soon')}
      </Button>
    </Modal>
  );
};
