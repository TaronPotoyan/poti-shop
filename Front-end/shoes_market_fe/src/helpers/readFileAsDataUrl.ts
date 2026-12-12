import { i18n } from '@/i18n/i18n';
export const maxImageSizeBytes = 2 * 1024 * 1024;

export const readFileAsDataUrl = (file: File) =>
  new Promise<string>((resolve, reject) => {
    if (!file.type.startsWith('image/')) {
      reject(new Error(i18n.t('files.notImage')));
      return;
    }
    if (file.size > maxImageSizeBytes) {
      reject(new Error(i18n.t('files.tooLarge')));
      return;
    }
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result));
    reader.onerror = () => reject(new Error(i18n.t('files.readFailed')));
    reader.readAsDataURL(file);
  });
