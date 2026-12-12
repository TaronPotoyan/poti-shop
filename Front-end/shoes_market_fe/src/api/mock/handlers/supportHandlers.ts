import { i18n } from '@/i18n/i18n';
import { createId } from '@/helpers/createId';
import type { MockRoute } from '../mockTypes';
import type { ChatMessage } from '@/types/support';
import { defaultLanguage, isSupportedLanguage } from '@/i18n/languages';

type AutoReplyTopic =
  'coin' | 'size' | 'returns' | 'delivery' | 'ai' | 'greeting';

const topicKeywords: { topic: AutoReplyTopic; keywords: string[] }[] = [
  {
    topic: 'coin',
    keywords: [
      'coin',
      'balance',
      'top up',
      'pay',
      'монет',
      'баланс',
      'оплат',
      'пополн',
      'հաշիվ',
      'վճար',
      'համալր',
    ],
  },
  { topic: 'size', keywords: ['size', 'fit', 'размер', 'չափս'] },
  {
    topic: 'returns',
    keywords: ['return', 'refund', 'возврат', 'вернуть', 'վերադարձ'],
  },
  {
    topic: 'delivery',
    keywords: [
      'delivery',
      'shipping',
      'ship',
      'order',
      'доставк',
      'заказ',
      'առաքում',
      'առաքման',
      'պատվեր',
    ],
  },
  { topic: 'ai', keywords: ['ai', 'try', 'примерк', 'փորձ'] },
  {
    topic: 'greeting',
    keywords: [
      'hi',
      'hello',
      'hey',
      'привет',
      'здравств',
      'բարև',
      'բարեւ',
      'barev',
    ],
  },
];

const findTopic = (text: string) => {
  const normalizedText = text.toLowerCase();
  return topicKeywords.find((entry) =>
    entry.keywords.some((keyword) => normalizedText.includes(keyword)),
  )?.topic;
};

export const supportHandlers: MockRoute[] = [
  {
    method: 'POST',
    path: '/support/messages',
    handle: ({ body }) => {
      const { text, language } = body as { text: string; language?: string };
      const replyLanguage =
        language && isSupportedLanguage(language) ? language : defaultLanguage;
      const topic = findTopic(text) ?? 'fallback';
      const message: ChatMessage = {
        id: createId('msg'),
        author: 'support',
        text: i18n.t(`chat.autoReplies.${topic}`, { lng: replyLanguage }),
        createdAt: new Date().toISOString(),
      };
      return message;
    },
  },
];
