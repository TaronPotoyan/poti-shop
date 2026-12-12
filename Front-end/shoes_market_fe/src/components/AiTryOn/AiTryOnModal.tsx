import { env } from '@/config/env';
import { useTranslation } from 'react-i18next';
import { useAiTryOn } from './hooks/useAiTryOn';
import { Modal } from '@/components/Modal/Modal';
import { Button } from '@/components/Button/Button';
import { CameraIcon, SparklesIcon } from '@/components/Icons/Icons';

export const AiTryOnModal = () => {
  const { t } = useTranslation();
  const tryOn = useAiTryOn();

  return (
    <Modal
      isOpen={tryOn.isOpen}
      onClose={tryOn.closeModal}
      title={t('ai.title')}
    >
      {!env.featureAiTryOn && (
        <div className="mb-5 flex items-start gap-3 bg-brand-soft p-4 text-sm">
          <SparklesIcon className="shrink-0 text-brand" />
          <p>
            <strong className="text-brand">{t('ai.soonStrong')}</strong>{' '}
            {t('ai.soonText')}
          </p>
        </div>
      )}

      {tryOn.product && (
        <div className="mb-5 flex items-center gap-4 border border-line p-3">
          <img
            src={tryOn.product.images[0]}
            alt=""
            className="size-16 object-cover"
          />
          <div>
            <p className="text-xs font-bold tracking-wider text-content-muted uppercase">
              {tryOn.product.brand}
            </p>
            <p className="text-sm">{tryOn.product.name}</p>
          </div>
        </div>
      )}

      <div className="grid grid-cols-2 gap-3">
        <label className="flex aspect-[3/4] cursor-pointer flex-col items-center justify-center gap-2 overflow-hidden border-2 border-dashed border-line text-content-muted transition-colors hover:border-brand hover:text-brand">
          {tryOn.photo ? (
            <img
              src={tryOn.photo}
              alt={t('ai.yourPhoto')}
              className="size-full object-cover"
            />
          ) : (
            <>
              <CameraIcon size={28} />
              <span className="text-xs font-bold tracking-wider uppercase">
                {t('ai.yourPhoto')}
              </span>
            </>
          )}
          <input
            type="file"
            accept="image/*"
            className="sr-only"
            onChange={(event) => void tryOn.handlePhotoChange(event)}
          />
        </label>
        <div className="flex aspect-[3/4] flex-col items-center justify-center gap-2 overflow-hidden bg-surface-muted text-content-muted">
          {tryOn.resultImage ? (
            <img
              src={tryOn.resultImage}
              alt={t('ai.resultAlt')}
              className="size-full object-cover"
            />
          ) : (
            <>
              <SparklesIcon size={28} />
              <span className="text-xs font-bold tracking-wider uppercase">
                {t('ai.result')}
              </span>
            </>
          )}
        </div>
      </div>

      {tryOn.error && (
        <p className="mt-4 text-sm text-red-500">{tryOn.error}</p>
      )}

      <Button
        isFullWidth
        className="mt-6"
        leftIcon={<SparklesIcon size={18} />}
        disabled={!tryOn.photo || !env.featureAiTryOn}
        isLoading={tryOn.isGenerating}
        onClick={() => void tryOn.generate()}
      >
        {env.featureAiTryOn ? t('ai.generate') : t('ai.availableSoon')}
      </Button>
    </Modal>
  );
};
