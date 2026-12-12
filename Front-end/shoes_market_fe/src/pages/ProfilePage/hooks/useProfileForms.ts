import { i18n } from '@/i18n/i18n';
import { showToast } from '@/store/toastStore';
import { type FormEvent, useState } from 'react';
import { getErrorMessage } from '@/helpers/getErrorMessage';
import { isValidEmail, validatePassword } from '@/helpers/validators';
import {
  useChangeEmail,
  useChangePassword,
} from '@/hooks/queries/useUserQueries';

export const useChangeEmailForm = (currentEmail: string) => {
  const [email, setEmail] = useState(currentEmail);
  const [password, setPassword] = useState('');
  const [error, setError] = useState<string | null>(null);
  const changeEmail = useChangeEmail();

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    if (!isValidEmail(email)) return setError(i18n.t('validation.email'));
    if (email.trim() === currentEmail)
      return setError(i18n.t('profile.alreadyYourEmail'));
    if (!password) return setError(i18n.t('profile.confirmWithPassword'));
    setError(null);
    changeEmail.mutate(
      { email, password },
      {
        onSuccess: () => {
          setPassword('');
          showToast(i18n.t('profile.emailUpdated'));
        },
        onError: (mutationError) => setError(getErrorMessage(mutationError)),
      },
    );
  };

  return {
    email,
    setEmail,
    password,
    setPassword,
    error,
    handleSubmit,
    isSaving: changeEmail.isPending,
  };
};

export const useChangePasswordForm = () => {
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [error, setError] = useState<string | null>(null);
  const changePassword = useChangePassword();

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    const passwordError = validatePassword(newPassword);
    if (passwordError) return setError(passwordError);
    if (newPassword !== confirmPassword)
      return setError(i18n.t('profile.passwordsMismatch'));
    setError(null);
    changePassword.mutate(
      { currentPassword, newPassword },
      {
        onSuccess: () => {
          setCurrentPassword('');
          setNewPassword('');
          setConfirmPassword('');
          showToast(i18n.t('profile.passwordChanged'));
        },
        onError: (mutationError) => setError(getErrorMessage(mutationError)),
      },
    );
  };

  return {
    currentPassword,
    setCurrentPassword,
    newPassword,
    setNewPassword,
    confirmPassword,
    setConfirmPassword,
    error,
    handleSubmit,
    isSaving: changePassword.isPending,
  };
};
