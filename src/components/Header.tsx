import { useChatStore } from '../store/chatStore';

const Header = () => {
  const { autoScroll, toggleAutoScroll, isGenerating } = useChatStore((state) => ({
    autoScroll: state.autoScroll,
    toggleAutoScroll: state.toggleAutoScroll,
    isGenerating: state.isGenerating
  }));

  return (
    <header className="flex items-center justify-between border-b border-slate-800 px-4 py-3">
      <div>
        <h1 className="text-lg font-semibold">High-Performance AI Chat</h1>
        <p className="text-xs text-slate-400">
          React + TS + Zustand + виртуализация, потоковая генерация
        </p>
      </div>
      <div className="flex items-center gap-4">
        <label className="flex items-center gap-2 text-sm text-slate-300">
          <input
            type="checkbox"
            className="h-4 w-4 rounded border-slate-600 bg-slate-900 text-emerald-500"
            checked={autoScroll}
            onChange={toggleAutoScroll}
          />
          Автоскролл
        </label>
        <div className="text-xs text-slate-400">
          {isGenerating ? (
            <span className="flex items-center gap-1">
              <span className="inline-block h-2 w-2 animate-pulse rounded-full bg-emerald-400" />
              Generating...
            </span>
          ) : (
            <span className="text-slate-500">Idle</span>
          )}
        </div>
      </div>
    </header>
  );
};

export default Header;


