const WORDS = [
  'lorem',
  'ipsum',
  'dolor',
  'sit',
  'amet',
  'consectetur',
  'adipisicing',
  'elit',
  'function',
  'const',
  'let',
  'async',
  'await',
  'return',
  'interface',
  'type',
  'React',
  'Component',
  'useState',
  'useEffect',
  'useMemo',
  'stream',
  'chunk',
  'token',
  'message'
];

export interface GeneratorOptions {
  targetWords: number;
  chunkSize: number;
  intervalMs: number;
}

export interface TextStreamController {
  stop: () => void;
}

export const startTextStream = (
  options: GeneratorOptions,
  onChunk: (chunk: string, totalWords: number) => void,
  onDone: () => void
): TextStreamController => {
  let generated = 0;
  let stopped = false;

  const makeChunk = (size: number) => {
    const words: string[] = [];
    for (let i = 0; i < size; i++) {
      const word = WORDS[Math.floor(Math.random() * WORDS.length)];
      words.push(word);
    }
    return words.join(' ') + ' ';
  };

  const tick = () => {
    if (stopped) return;
    if (generated >= options.targetWords) {
      onDone();
      return;
    }

    const remaining = options.targetWords - generated;
    const size = Math.min(options.chunkSize, remaining);
    const chunk = makeChunk(size);

    generated += size;
    onChunk(chunk, generated);

    if (generated >= options.targetWords) {
      onDone();
      return;
    }

    setTimeout(tick, options.intervalMs);
  };

  setTimeout(tick, options.intervalMs);

  return {
    stop: () => {
      stopped = true;
    }
  };
};


