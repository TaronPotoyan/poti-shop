import { i18n } from '@/i18n/i18n';
import { useUiStore } from '@/store/uiStore';
import type { ChatMessage } from '@/types/support';
import { supportService } from '@/api/services/supportService';
import { type FormEvent, useEffect, useRef, useState } from 'react';
import {
  createChatMessage,
  createWelcomeMessage,
} from '../helpers/createChatMessage';

export const useSupportChat = () => {
  const isOpen = useUiStore((state) => state.isSupportChatOpen);
  const setSupportChatOpen = useUiStore((state) => state.setSupportChatOpen);
  const [welcomeCreatedAt] = useState(() => new Date().toISOString());
  const [conversation, setConversation] = useState<ChatMessage[]>([]);
  const [draft, setDraft] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const messages = [createWelcomeMessage(welcomeCreatedAt), ...conversation];

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [conversation, isTyping, isOpen]);

  const sendMessage = async (text: string) => {
    const trimmed = text.trim();
    if (!trimmed || isTyping) return;
    setConversation((current) => [
      ...current,
      createChatMessage('user', trimmed),
    ]);
    setDraft('');
    setIsTyping(true);
    try {
      const reply = await supportService.sendMessage(trimmed);
      setConversation((current) => [...current, reply]);
    } catch {
      setConversation((current) => [
        ...current,
        createChatMessage('support', i18n.t('chat.sendFailed')),
      ]);
    } finally {
      setIsTyping(false);
    }
  };

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    void sendMessage(draft);
  };

  return {
    isOpen,
    openChat: () => setSupportChatOpen(true),
    closeChat: () => setSupportChatOpen(false),
    messages,
    draft,
    setDraft,
    isTyping,
    sendMessage,
    handleSubmit,
    messagesEndRef,
  };
};
