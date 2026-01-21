import { FormEvent, KeyboardEvent, useState } from 'react';
import { useStreaming } from '../hooks/useStreaming';

const ChatInput = () => {
  const [value, setValue] = useState('');
  const { start, stop, isGenerating } = useStreaming();

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!value.trim()) return;
    start(value);
    setValue('');
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      if (!value.trim()) return;
      start(value);
      setValue('');
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="border-t border-slate-800 bg-slate-900/80 px-4 py-3"
    >
      <div className="mx-auto flex max-w-chat flex-col gap-2">
        <textarea
          className="min-h-[60px] max-h-40 w-full resize-y rounded-xl border border-slate-700 bg-slate-900/80 px-3 py-2 text-sm text-slate-100 shadow-sm outline-none ring-0 focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500"
          placeholder="Напиши промпт и нажми Enter или Generate..."
          value={value}
          onChange={(e) => setValue(e.target.value)}
          onKeyDown={handleKeyDown}
        />
        <div className="flex items-center justify-between text-xs text-slate-500">
          <span>Enter — отправить, Shift+Enter — новая строка</span>
          <div className="flex gap-2">
            <button
              type="button"
              onClick={stop}
              disabled={!isGenerating}
              className="rounded-lg border border-slate-600 px-3 py-1 text-xs font-medium text-slate-200 disabled:cursor-not-allowed disabled:border-slate-800 disabled:text-slate-500"
            >
              Stop
            </button>
            <button
              type="submit"
              disabled={isGenerating || !value.trim()}
              className="rounded-lg bg-emerald-600 px-4 py-1.5 text-xs font-semibold text-white shadow-sm hover:bg-emerald-500 disabled:cursor-not-allowed disabled:bg-emerald-800"
            >
              {isGenerating ? 'Generating...' : 'Generate'}
            </button>
          </div>
        </div>
      </div>
    </form>
  );
};

export default ChatInput;


