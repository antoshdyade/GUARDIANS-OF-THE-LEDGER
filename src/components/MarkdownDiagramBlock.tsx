import { useState } from 'react';
import type { BookAsciiDiagram } from '../data/bookTypes';

interface Props {
  figure: BookAsciiDiagram;
}

export default function MarkdownDiagramBlock({ figure }: Props) {
  const [viewMode, setViewMode] = useState<'ascii' | 'mermaid'>('ascii');

  return (
    <figure className="my-8 border border-parchment bg-paper rounded-lg overflow-hidden">
      <div className="flex flex-wrap items-center justify-between gap-3 px-5 py-3 bg-limestone/70 border-b border-parchment">
        <span className="text-xs font-medium text-ink">{figure.caption}</span>
        <div className="flex items-center gap-1 p-0.5 bg-paper border border-parchment rounded">
          <button
            type="button"
            onClick={() => setViewMode('ascii')}
            className={`px-2.5 py-1 text-xs rounded transition-colors whitespace-nowrap shrink-0 ${
              viewMode === 'ascii' ? 'bg-lapis text-white' : 'text-ink-muted hover:text-ink'
            }`}
          >
            Print ASCII Diagram
          </button>
          <button
            type="button"
            onClick={() => setViewMode('mermaid')}
            className={`px-2.5 py-1 text-xs rounded transition-colors whitespace-nowrap shrink-0 ${
              viewMode === 'mermaid' ? 'bg-lapis text-white' : 'text-ink-muted hover:text-ink'
            }`}
          >
            Mermaid.js Source
          </button>
        </div>
      </div>

      <div className="p-5 overflow-x-auto bg-paper">
        <pre className="font-mono text-xs leading-relaxed text-ink whitespace-pre">
          {viewMode === 'ascii' ? figure.ascii : figure.mermaid}
        </pre>
      </div>

      <figcaption className="px-5 py-4 bg-limestone/40 border-t border-parchment">
        <p className="text-xs font-semibold text-ink mb-2">
          Step-by-Step Walkthrough — {figure.caption}
        </p>
        <ol className="list-decimal list-inside space-y-1.5 text-sm text-ink-muted leading-relaxed">
          {figure.walkthrough.map((step, idx) => (
            <li key={idx}>{step}</li>
          ))}
        </ol>
      </figcaption>
    </figure>
  );
}
