import { RefObject, useEffect, useRef } from 'react';
import { useChatStore } from '../store/chatStore';

const BOTTOM_THRESHOLD_PX = 80;

export const useAutoScroll = (scrollContainerRef: RefObject<HTMLElement>) => {
  const autoScroll = useChatStore((s) => s.autoScroll);
  const messagesLength = useChatStore((s) => s.messages.length);
  const isGenerating = useChatStore((s) => s.isGenerating);
  const streamingTextLength = useChatStore((s) => {
    if (!s.currentStreamingMessageId) return 0;
    const msg = s.messages.find((m) => m.id === s.currentStreamingMessageId);
    return msg?.rawText.length ?? 0;
  });

  const userLockedRef = useRef(false);

  useEffect(() => {
    const el = scrollContainerRef.current;
    if (!el) return;

    const onScroll = () => {
      const distanceToBottom = el.scrollHeight - el.scrollTop - el.clientHeight;
      userLockedRef.current = distanceToBottom > BOTTOM_THRESHOLD_PX;
    };

    el.addEventListener('scroll', onScroll);
    return () => {
      el.removeEventListener('scroll', onScroll);
    };
  }, [scrollContainerRef]);

  useEffect(() => {
    if (!autoScroll) return;

    window.requestAnimationFrame(() => {
      window.scrollTo({
        top: document.documentElement.scrollHeight,
        behavior: 'smooth'
      });
    });
  }, [messagesLength, streamingTextLength, autoScroll, isGenerating, scrollContainerRef]);
};


