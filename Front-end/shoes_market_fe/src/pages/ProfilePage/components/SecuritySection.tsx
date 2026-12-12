import { useTranslation } from 'react-i18next';
import { Input } from '@/components/Input/Input';
import { Button } from '@/components/Button/Button';
import {
  useChangeEmailForm,
  useChangePasswordForm,
} from '../hooks/useProfileForms';

const cardClasses = 'border border-line p-5 sm:p-8';
const titleClasses = 'mb-5 text-lg font-black tracking-tight uppercase';

export const SecuritySection = ({ currentEmail }: { currentEmail: string }) => {
  const { t } = useTranslation();
  const emailForm = useChangeEmailForm(currentEmail);
  const passwordForm = useChangePasswordForm();

  return (
    <div className="grid gap-4 sm:gap-6 lg:grid-cols-2">
      <form
        onSubmit={emailForm.handleSubmit}
        className={cardClasses}
        noValidate
      >
        <h2 className={titleClasses}>{t('profile.changeEmail')}</h2>
        <div className="flex flex-col gap-4">
          <Input
            label={t('profile.newEmail')}
            type="email"
            autoComplete="email"
            value={emailForm.email}
            onChange={(event) => emailForm.setEmail(event.target.value)}
          />
          <Input
            label={t('profile.currentPassword')}
            type="password"
            autoComplete="current-password"
            value={emailForm.password}
            onChange={(event) => emailForm.setPassword(event.target.value)}
            error={emailForm.error}
          />
          <Button
            type="submit"
            variant="secondary"
            isLoading={emailForm.isSaving}
            className="self-start"
          >
            {t('profile.saveEmail')}
          </Button>
        </div>
      </form>

      <form
        onSubmit={passwordForm.handleSubmit}
        className={cardClasses}
        noValidate
      >
        <h2 className={titleClasses}>{t('profile.changePassword')}</h2>
        <div className="flex flex-col gap-4">
          <Input
            label={t('profile.currentPassword')}
            type="password"
            autoComplete="current-password"
            value={passwordForm.currentPassword}
            onChange={(event) =>
              passwordForm.setCurrentPassword(event.target.value)
            }
          />
          <Input
            label={t('profile.newPassword')}
            type="password"
            autoComplete="new-password"
            value={passwordForm.newPassword}
            onChange={(event) =>
              passwordForm.setNewPassword(event.target.value)
            }
            hint={t('profile.passwordHint')}
          />
          <Input
            label={t('profile.confirmPassword')}
            type="password"
            autoComplete="new-password"
            value={passwordForm.confirmPassword}
            onChange={(event) =>
              passwordForm.setConfirmPassword(event.target.value)
            }
            error={passwordForm.error}
          />
          <Button
            type="submit"
            variant="secondary"
            isLoading={passwordForm.isSaving}
            className="self-start"
          >
            {t('profile.updatePassword')}
          </Button>
        </div>
      </form>
    </div>
  );
};
