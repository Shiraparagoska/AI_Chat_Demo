import { create } from 'zustand';

export type Role = 'user' | 'assistant';

export interface Message {
  id: string;
  role: Role;
  rawText: string;
  createdAt: number;
  isStreaming?: boolean;
  tokensGenerated?: number;
}

export interface ChatState {
  messages: Message[];
  isGenerating: boolean;
  autoScroll: boolean;
  currentStreamingMessageId: string | null;
  targetWords: number;
  chunkSize: number;
  intervalMs: number;
  addUserMessage: (text: string) => string;
  startAssistantMessage: () => string;
  appendToMessage: (id: string, chunk: string) => void;
  stopGeneration: () => void;
  toggleAutoScroll: () => void;
  setIsGenerating: (value: boolean) => void;
  setCurrentStreamingMessageId: (id: string | null) => void;
}

const createId = () => crypto.randomUUID();

export const useChatStore = create<ChatState>((set, get) => ({
  messages: [],
  isGenerating: false,
  autoScroll: true,
  currentStreamingMessageId: null,
  targetWords: 10_000,
  chunkSize: 12,
  intervalMs: 15,
  addUserMessage: (text: string) => {
    const id = createId();
    const msg: Message = {
      id,
      role: 'user',
      rawText: text,
      createdAt: Date.now()
    };
    set((state) => ({ messages: [...state.messages, msg] }));
    return id;
  },
  startAssistantMessage: () => {
    const id = createId();
    const msg: Message = {
      id,
      role: 'assistant',
      rawText: '',
      createdAt: Date.now(),
      isStreaming: true,
      tokensGenerated: 0
    };
    set((state) => ({
      messages: [...state.messages, msg],
      currentStreamingMessageId: id
    }));
    return id;
  },
  appendToMessage: (id: string, chunk: string) => {
    set((state) => ({
      messages: state.messages.map((m) =>
        m.id === id
          ? {
              ...m,
              rawText: m.rawText + chunk,
              tokensGenerated: (m.tokensGenerated ?? 0) + chunk.split(/\s+/).length
            }
          : m
      )
    }));
  },
  stopGeneration: () => {
    const currentId = get().currentStreamingMessageId;
    set((state) => ({
      isGenerating: false,
      currentStreamingMessageId: null,
      messages: currentId
        ? state.messages.map((m) =>
            m.id === currentId
              ? {
                  ...m,
                  isStreaming: false
                }
              : m
          )
        : state.messages
    }));
  },
  toggleAutoScroll: () =>
    set((state) => ({
      autoScroll: !state.autoScroll
    })),
  setIsGenerating: (value: boolean) => set({ isGenerating: value }),
  setCurrentStreamingMessageId: (id: string | null) =>
    set({
      currentStreamingMessageId: id
    })
}));


