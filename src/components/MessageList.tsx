import { useRef } from 'react';
import { useChatStore } from '../store/chatStore';
import MessageItem from './MessageItem';
import { useAutoScroll } from '../hooks/useAutoScroll';

const WINDOW_SIZE = 200; // сколько последних сообщений одновременно рендерим

const MessageList = () => {
  const messages = useChatStore((state) => state.messages);
  const scrollerRef = useRef<HTMLDivElement | null>(null);

  useAutoScroll(scrollerRef);

  const startIndex = Math.max(0, messages.length - WINDOW_SIZE);
  const visibleMessages = messages.slice(startIndex);

  return (
    <div
      ref={scrollerRef}
      className="flex-1 min-h-0 overflow-y-auto px-4 py-3"
    >
      <div className="mx-auto flex max-w-chat flex-col gap-1">
        {visibleMessages.map((m) => (
          <MessageItem key={m.id} message={m} />
        ))}
      </div>
    </div>
  );
};

export default MessageList;


