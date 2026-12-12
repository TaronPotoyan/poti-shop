import { i18n } from '@/i18n/i18n';
import { httpClient } from '@/api/httpClient';
import type { ChatMessage } from '@/types/support';

export const supportService = {
  sendMessage: (text: string) =>
    httpClient.post<ChatMessage>('/support/messages', {
      text,
      language: i18n.language,
    }),
};
