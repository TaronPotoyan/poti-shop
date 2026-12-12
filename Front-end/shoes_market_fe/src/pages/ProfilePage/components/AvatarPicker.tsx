import { cn } from '@/helpers/cn';
import type { User } from '@/types/user';
import { useTranslation } from 'react-i18next';
import { showToast } from '@/store/toastStore';
import { type ChangeEvent, useState } from 'react';
import { CameraIcon } from '@/components/Icons/Icons';
import { avatarPresets } from '../helpers/avatarPresets';
import { getErrorMessage } from '@/helpers/getErrorMessage';
import { readFileAsDataUrl } from '@/helpers/readFileAsDataUrl';
import { useUpdateProfile } from '@/hooks/queries/useUserQueries';

export const AvatarPicker = ({ user }: { user: User }) => {
  const { t } = useTranslation();
  const updateProfile = useUpdateProfile();
  const [name, setName] = useState(user.name);

  const saveAvatar = (avatarUrl: string) =>
    updateProfile.mutate(
      { avatarUrl },
      {
        onSuccess: () => showToast(t('profile.avatarUpdated')),
        onError: (error) => showToast(getErrorMessage(error), 'error'),
      },
    );

  const handleUpload = async (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    event.target.value = '';
    if (!file) return;
    try {
      saveAvatar(await readFileAsDataUrl(file));
    } catch (error) {
      showToast(getErrorMessage(error), 'error');
    }
  };

  const saveName = () => {
    if (name.trim() && name.trim() !== user.name) {
      updateProfile.mutate(
        { name },
        { onSuccess: () => showToast(t('profile.nameUpdated')) },
      );
    }
  };

  return (
    <section className="border border-line p-5 sm:p-8">
      <div className="flex flex-col items-center gap-5 sm:flex-row sm:items-start">
        <label className="group relative size-28 shrink-0 cursor-pointer overflow-hidden rounded-full bg-brand-soft ring-4 ring-brand">
          <img
            src={user.avatarUrl}
            alt={t('profile.yourPhoto')}
            className="size-full object-cover"
          />
          <span className="absolute inset-0 flex items-center justify-center bg-black/50 text-white opacity-0 transition-opacity group-hover:opacity-100">
            <CameraIcon />
          </span>
          <input
            type="file"
            accept="image/*"
            className="sr-only"
            onChange={(event) => void handleUpload(event)}
          />
        </label>
        <div className="w-full text-center sm:text-left">
          <input
            value={name}
            onChange={(event) => setName(event.target.value)}
            onBlur={saveName}
            onKeyDown={(event) =>
              event.key === 'Enter' && event.currentTarget.blur()
            }
            aria-label={t('profile.yourName')}
            className="w-full border-b border-transparent bg-transparent text-center text-2xl font-black sm:text-left tracking-tight outline-none hover:border-line focus:border-brand"
          />
          <p className="text-sm text-content-muted">{user.email}</p>
          <p className="mt-1 text-xs text-content-muted">
            {t('profile.photoHint')}
          </p>
        </div>
      </div>
      <div className="mt-6 grid grid-cols-4 gap-3 sm:grid-cols-8">
        {avatarPresets.map((avatarUrl, index) => (
          <button
            type="button"
            key={avatarUrl}
            onClick={() => saveAvatar(avatarUrl)}
            aria-label={t('profile.chooseAvatar', { index: index + 1 })}
            aria-pressed={user.avatarUrl === avatarUrl}
            className={cn(
              'aspect-square overflow-hidden rounded-full bg-surface-muted ring-offset-2 ring-offset-surface transition-all hover:scale-105',
              user.avatarUrl === avatarUrl ? 'ring-2 ring-brand' : 'ring-0',
            )}
          >
            <img src={avatarUrl} alt="" loading="lazy" className="size-full" />
          </button>
        ))}
      </div>
    </section>
  );
};
