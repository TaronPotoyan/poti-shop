import { cn } from '@/helpers/cn';
import { brand } from '@/config/brand';
import { useTranslation } from 'react-i18next';
import { useLocation } from 'react-router-dom';
import { formatTime } from '@/helpers/formatDate';
import { useSupportChat } from './hooks/useSupportChat';
import { quickReplyKeys } from './helpers/createChatMessage';
import { ChatIcon, CloseIcon, SendIcon } from '@/components/Icons/Icons';
import './SupportChat.css';

const pathsWithStickyBar = ['/basket', '/product/'];

export const SupportChat = () => {
  const { t } = useTranslation();
  const { pathname } = useLocation();
  const hasStickyBar = pathsWithStickyBar.some((pathPrefix) =>
    pathname.startsWith(pathPrefix),
  );
  const {
    closeChat,
    draft,
    handleSubmit,
    isOpen,
    isTyping,
    messages,
    messagesEndRef,
    openChat,
    sendMessage,
    setDraft,
  } = useSupportChat();

  return (
    <>
      {isOpen && (
        <section
          aria-label={t('chat.ariaLabel')}
          className="fixed inset-0 z-[55] flex animate-slide-up flex-col bg-surface shadow-2xl sm:inset-auto sm:right-6 sm:bottom-24 sm:h-[min(560px,calc(100dvh-8rem))] sm:w-[380px] sm:border sm:border-line"
        >
          <header className="flex items-center gap-3 bg-brand px-5 pt-[max(1rem,env(safe-area-inset-top))] pb-4 text-white">
            <div className="flex size-10 items-center justify-center rounded-full bg-white/20">
              <ChatIcon size={20} />
            </div>
            <div className="flex-1">
              <h2 className="font-bold">
                {t('chat.title', { brand: brand.shortName })}
              </h2>
              <p className="flex items-center gap-1.5 text-xs text-white/85">
                <span className="size-2 rounded-full bg-green-300" />{' '}
                {t('chat.online')}
              </p>
            </div>
            <button
              type="button"
              onClick={closeChat}
              aria-label={t('chat.close')}
            >
              <CloseIcon />
            </button>
          </header>

          <div className="flex flex-1 flex-col gap-3 overflow-y-auto p-4">
            {messages.map((message) => (
              <div
                key={message.id}
                className={cn(
                  'flex flex-col gap-1',
                  message.author === 'user' ? 'items-end' : 'items-start',
                )}
              >
                <p
                  className={cn(
                    'max-w-[85%] px-4 py-2.5 text-sm',
                    message.author === 'user'
                      ? 'rounded-2xl rounded-br-sm bg-brand text-white'
                      : 'rounded-2xl rounded-bl-sm bg-surface-muted',
                  )}
                >
                  {message.text}
                </p>
                <span className="text-[10px] text-content-muted">
                  {formatTime(message.createdAt)}
                </span>
              </div>
            ))}
            {isTyping && (
              <div
                className="flex w-fit gap-1 rounded-2xl rounded-bl-sm bg-surface-muted px-4 py-3.5"
                aria-label={t('chat.typing')}
              >
                <span className="supportChatTypingDot" />
                <span className="supportChatTypingDot" />
                <span className="supportChatTypingDot" />
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {messages.length === 1 && (
            <div className="flex flex-wrap gap-2 px-4 pb-3">
              {quickReplyKeys.map((replyKey) => (
                <button
                  type="button"
                  key={replyKey}
                  onClick={() => void sendMessage(t(replyKey))}
                  className="rounded-full border border-brand px-3 py-1.5 text-xs text-brand transition-colors hover:bg-brand hover:text-white"
                >
                  {t(replyKey)}
                </button>
              ))}
            </div>
          )}

          <form
            onSubmit={handleSubmit}
            className="flex items-center gap-2 border-t border-line p-3 pb-[max(0.75rem,env(safe-area-inset-bottom))]"
          >
            <input
              value={draft}
              onChange={(event) => setDraft(event.target.value)}
              placeholder={t('chat.placeholder')}
              aria-label={t('chat.message')}
              className="h-11 flex-1 rounded-full bg-surface-muted px-4 text-base outline-none focus:ring-2 focus:ring-brand sm:text-sm"
            />
            <button
              type="submit"
              disabled={!draft.trim() || isTyping}
              aria-label={t('chat.send')}
              className="flex size-11 items-center justify-center rounded-full bg-brand text-white transition-colors hover:bg-brand-hover disabled:opacity-40"
            >
              <SendIcon size={18} />
            </button>
          </form>
        </section>
      )}

      <button
        type="button"
        onClick={isOpen ? closeChat : openChat}
        aria-label={isOpen ? t('chat.closeSupport') : t('chat.open')}
        className={cn(
          'supportChatLauncher fixed right-3 bottom-[calc(4.75rem+env(safe-area-inset-bottom))] z-50 flex size-12 items-center justify-center rounded-full bg-brand text-white shadow-lg transition-transform hover:scale-105 sm:size-14 md:right-6 md:bottom-6',
          hasStickyBar &&
            'max-md:bottom-[calc(9rem+env(safe-area-inset-bottom))]',
          isOpen && 'max-sm:hidden',
        )}
      >
        {isOpen ? <CloseIcon /> : <ChatIcon />}
      </button>
    </>
  );
};
