import { useEffect, useRef } from 'react';
import katex from 'katex';
import type { BookEquation } from '../data/bookTypes';

interface Props {
  equation: BookEquation;
}

export default function MathEquationBox({ equation }: Props) {
  const mathContainerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!mathContainerRef.current) return;
    katex.render(equation.latex, mathContainerRef.current, {
      displayMode: true,
      throwOnError: false,
      strict: false,
    });
  }, [equation.latex]);

  return (
    <div className="my-6 border border-parchment bg-limestone/40 rounded-lg p-5 space-y-3">
      <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-parchment pb-2">
        <span className="font-display text-sm font-semibold text-ink">
          {equation.label}
        </span>
        <span className="text-[11px] font-mono text-lapis">
          Word Equation Editor (OMML) + KaTeX
        </span>
      </div>

      <div
        ref={mathContainerRef}
        className="py-3 px-4 bg-paper border border-parchment rounded overflow-x-auto text-center text-ink"
      />

      <p className="text-sm text-ink leading-relaxed">
        <strong className="font-semibold">Plain-English Meaning: </strong>
        {equation.plainEnglish}
      </p>

      {equation.numericalExample.length > 0 && (
        <div className="pt-2 border-t border-parchment/80 space-y-1">
          <p className="text-xs font-semibold text-ink-muted">
            Step-by-Step Numerical Walkthrough:
          </p>
          <ol className="list-decimal pl-5 space-y-1 text-xs font-mono text-ink leading-relaxed tabular-nums">
            {equation.numericalExample.map((step, idx) => (
              <li key={idx}>{step}</li>
            ))}
          </ol>
        </div>
      )}
    </div>
  );
}
