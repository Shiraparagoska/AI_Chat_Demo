import type { FC, ReactNode } from 'react';

interface MarkdownMessageProps {
  text: string;
}

interface BlockBase {
  id: number;
}

interface ParagraphBlock extends BlockBase {
  type: 'paragraph';
  content: string;
}

interface CodeBlock extends BlockBase {
  type: 'code';
  content: string;
  lang?: string;
}

type Block = ParagraphBlock | CodeBlock;

const splitToBlocks = (text: string): Block[] => {
  const result: Block[] = [];
  if (!text) return result;

  const parts = text.split(/```/g);
  let id = 0;

  for (let i = 0; i < parts.length; i++) {
    const part = parts[i];
    if (i % 2 === 0) {
      // обычный текст
      if (part.trim().length > 0) {
        result.push({
          id: id++,
          type: 'paragraph',
          content: part
        });
      }
    } else {
      // код-блок, первая строка может быть языком
      const lines = part.split('\n');
      const first = lines[0] ?? '';
      const rest = lines.slice(1).join('\n');
      const hasLang = first.trim().length > 0;
      result.push({
        id: id++,
        type: 'code',
        content: hasLang ? rest : part,
        lang: hasLang ? first.trim() : undefined
      });
    }
  }

  return result;
};

const renderInlineMarkdown = (text: string): ReactNode => {
  // Только **bold**
  const parts = text.split(/(\*\*[^*]+\*\*)/g);
  return parts.map((part, index) => {
    const match = part.match(/^\*\*([^*]+)\*\*$/);
    if (match) {
      return (
        <strong key={index} className="font-semibold">
          {match[1]}
        </strong>
      );
    }
    return <span key={index}>{part}</span>;
  });
};

const MarkdownMessage: FC<MarkdownMessageProps> = ({ text }) => {
  const blocks = splitToBlocks(text);

  if (blocks.length === 0) {
    return null;
  }

  return (
    <div className="prose prose-invert max-w-none prose-pre:bg-slate-900 prose-pre:border prose-pre:border-slate-700 prose-pre:rounded-md prose-pre:py-3 prose-pre:px-4 prose-code:text-emerald-300">
      {blocks.map((block) => {
        if (block.type === 'code') {
          return (
            <pre
              key={block.id}
              className="overflow-x-auto whitespace-pre text-xs leading-relaxed"
            >
              <code>{block.content}</code>
            </pre>
          );
        }

        return (
          <p key={block.id} className="whitespace-pre-wrap break-words text-sm leading-relaxed">
            {renderInlineMarkdown(block.content)}
          </p>
        );
      })}
    </div>
  );
};

export default MarkdownMessage;


