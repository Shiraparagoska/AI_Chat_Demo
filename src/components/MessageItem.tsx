import type { FC } from 'react';
import type { Message } from '../store/chatStore';
import MarkdownMessage from './MarkdownMessage';

interface MessageItemProps {
  message: Message;
}

const MessageItem: FC<MessageItemProps> = ({ message }) => {
  const isUser = message.role === 'user';

  return (
    <div
      className={`flex w-full py-2 ${
        isUser ? 'justify-end' : 'justify-start'
      }`}
    >
      <div
        className={`max-w-full rounded-2xl px-4 py-3 text-sm shadow-sm md:max-w-chat ${
          isUser
            ? 'bg-emerald-600/90 text-white'
            : 'bg-slate-800/80 text-slate-50 border border-slate-700'
        }`}
      >
        <div className="mb-1 text-xs font-medium uppercase tracking-wide text-slate-300/70">
          {isUser ? 'You' : 'AI'}
          {message.isStreaming && !isUser && (
            <span className="ml-2 inline-flex items-center gap-1 text-[10px] font-normal text-emerald-300">
              <span className="inline-block h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-300" />
              streaming
            </span>
          )}
        </div>

        {isUser ? (
          <p className="whitespace-pre-wrap break-words text-sm leading-relaxed">
            {message.rawText}
          </p>
        ) : (
          <MarkdownMessage text={message.rawText} />
        )}
      </div>
    </div>
  );
};

export default MessageItem;


