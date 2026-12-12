import { i18n } from '@/i18n/i18n';
import { brand } from '@/config/brand';
import { createId } from '@/helpers/createId';
import type { ChatAuthor, ChatMessage } from '@/types/support';

export const createChatMessage = (
  author: ChatAuthor,
  text: string,
): ChatMessage => ({
  id: createId('msg'),
  author,
  text,
  createdAt: new Date().toISOString(),
});

export const createWelcomeMessage = (createdAt: string): ChatMessage => ({
  id: 'msg-welcome',
  author: 'support',
  text: i18n.t('chat.welcome', { brand: brand.fullName }),
  createdAt,
});

export const quickReplyKeys = [
  'chat.quickReplies.coin',
  'chat.quickReplies.size',
  'chat.quickReplies.delivery',
  'chat.quickReplies.returns',
] as const;
