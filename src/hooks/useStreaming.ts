import { useRef } from 'react';
import { useChatStore } from '../store/chatStore';
import { startTextStream, TextStreamController } from '../utils/textGenerator';

export const useStreaming = () => {
  const controllerRef = useRef<TextStreamController | null>(null);
  const {
    targetWords,
    chunkSize,
    intervalMs,
    isGenerating,
    setIsGenerating,
    addUserMessage,
    startAssistantMessage,
    appendToMessage,
    stopGeneration
  } = useChatStore((state) => ({
    targetWords: state.targetWords,
    chunkSize: state.chunkSize,
    intervalMs: state.intervalMs,
    isGenerating: state.isGenerating,
    setIsGenerating: state.setIsGenerating,
    addUserMessage: state.addUserMessage,
    startAssistantMessage: state.startAssistantMessage,
    appendToMessage: state.appendToMessage,
    stopGeneration: state.stopGeneration
  }));

  const start = (prompt: string) => {
    if (isGenerating) return;
    if (!prompt.trim()) return;

    addUserMessage(prompt);
    const assistantId = startAssistantMessage();

    setIsGenerating(true);

    controllerRef.current = startTextStream(
      {
        targetWords,
        chunkSize,
        intervalMs
      },
      (chunk) => {
        appendToMessage(assistantId, chunk);
      },
      () => {
        setIsGenerating(false);
        stopGeneration();
        controllerRef.current = null;
      }
    );
  };

  const stop = () => {
    if (!isGenerating) return;
    controllerRef.current?.stop();
    controllerRef.current = null;
    setIsGenerating(false);
    stopGeneration();
  };

  return { start, stop, isGenerating };
};


