import React, { useEffect, useRef } from 'react';
import katex from 'katex';

function InlineKatex({ tex, display = false }: { tex: string; display?: boolean }) {
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    if (!ref.current) return;
    katex.render(tex, ref.current, {
      displayMode: display,
      throwOnError: false,
      strict: false,
    });
  }, [tex, display]);

  if (display) {
    return (
      <span
        ref={ref}
        className="block my-3 px-4 py-2.5 bg-limestone/70 border border-parchment rounded text-ink overflow-x-auto text-center"
      />
    );
  }

  return <span ref={ref} className="inline-block align-baseline text-lapis px-0.5" />;
}

/**
 * Safely renders lightweight inline Markdown formatting (**bold**, *italic*, `code`, $math$)
 * using React elements and KaTeX DOM rendering (no raw HTML injection).
 */
export function isMathExpressionInner(inner: string): boolean {
  if (!inner || /^\s|\s$/.test(inner)) return false;
  if (/[*`"\n\r“”]/.test(inner)) return false;
  if (/^\d/.test(inner)) {
    const looksPureCurrency =
      /^\d[\d,]*(?:\.\d+)?(?:\s*(?:million|billion|thousand|[MBKk])\b)?(?:\s+[A-Za-z(±–-]|$)/.test(inner) &&
      !/[\\^_=<>]/.test(inner);
    if (looksPureCurrency) return false;
    if (!/[\\^_=<>±×÷/]|\d[a-zA-Z]/.test(inner)) return false;
  }
  const strippedLatex = inner.replace(/\\(?:text|mathbf|mathrm)\{[^}]*\}/g, '');
  if (
    /\b(?:and|or|to|from|for|with|the|your|our|each|into|per|plus|minus|list|price|fee|bill|note|coin|reward|transfer|exchange|airdrop|loan|profit|loss|losses|cost|worth|value|average|remains?)\b/i.test(
      strippedLatex
    )
  ) {
    return false;
  }
  return true;
}

export function renderInlineProse(text: string): React.ReactNode[] {
  const tokens: React.ReactNode[] = [];
  let i = 0;
  let plainStart = 0;
  let keyCounter = 0;

  const flushPlain = (end: number) => {
    if (end > plainStart) {
      tokens.push(text.slice(plainStart, end));
    }
  };

  while (i < text.length) {
    if (text.startsWith('**', i)) {
      const close = text.indexOf('**', i + 2);
      if (close !== -1) {
        flushPlain(i);
        tokens.push(
          <strong key={keyCounter++} className="font-semibold text-ink">
            {renderInlineProse(text.slice(i + 2, close))}
          </strong>
        );
        i = close + 2;
        plainStart = i;
        continue;
      }
    }

    if (text[i] === '`') {
      const close = text.indexOf('`', i + 1);
      if (close !== -1) {
        flushPlain(i);
        tokens.push(
          <code
            key={keyCounter++}
            className="font-mono text-[0.875em] px-1.5 py-0.5 bg-limestone border border-parchment rounded text-ink"
          >
            {text.slice(i + 1, close)}
          </code>
        );
        i = close + 1;
        plainStart = i;
        continue;
      }
    }

    if (text.startsWith('$$', i)) {
      const close = text.indexOf('$$', i + 2);
      if (close !== -1) {
        flushPlain(i);
        tokens.push(<InlineKatex key={keyCounter++} tex={text.slice(i + 2, close)} display />);
        i = close + 2;
        plainStart = i;
        continue;
      }
    }

    if (text[i] === '$') {
      const close = text.indexOf('$', i + 1);
      if (close !== -1) {
        const inner = text.slice(i + 1, close);
        if (isMathExpressionInner(inner)) {
          flushPlain(i);
          tokens.push(<InlineKatex key={keyCounter++} tex={inner} />);
          i = close + 1;
          plainStart = i;
          continue;
        }
      }
      // Literal currency '$' — skip past it cleanly
      i += 1;
      continue;
    }

    if (text[i] === '*' && !text.startsWith('**', i)) {
      const close = text.indexOf('*', i + 1);
      if (close !== -1 && close > i + 1) {
        flushPlain(i);
        tokens.push(
          <em key={keyCounter++} className="italic">
            {renderInlineProse(text.slice(i + 1, close))}
          </em>
        );
        i = close + 1;
        plainStart = i;
        continue;
      }
    }

    i += 1;
  }

  flushPlain(text.length);
  return tokens;
}

export default function RichProse({
  content,
  dropCap = false,
}: {
  content: string;
  dropCap?: boolean;
}) {
  const paragraphs = content.split(/\n\n+/);

  return (
    <div className="space-y-4">
      {paragraphs.map((para, idx) => {
        const trimmed = para.trim();
        if (!trimmed) return null;

        const lines = trimmed.split('\n');
        const hasBulletOrNum = lines.some((l) => /^([*•-]|\d+\.)\s+/.test(l.trim()));

        if (!hasBulletOrNum) {
          return (
            <p
              key={idx}
              className={`text-[17px] leading-[1.75] text-ink text-justify ${
                dropCap && idx === 0
                  ? 'first-letter:text-5xl first-letter:font-display first-letter:font-semibold first-letter:float-left first-letter:mr-3 first-letter:mt-1 first-letter:text-lapis'
                  : ''
              }`}
            >
              {renderInlineProse(trimmed)}
            </p>
          );
        }

        // Group consecutive plain, bulleted, and numbered lines cleanly
        const groups: { kind: 'p' | 'ul' | 'ol'; items: string[] }[] = [];
        for (const rawLine of lines) {
          const line = rawLine.trim();
          if (!line) continue;
          if (/^[*•-]\s+/.test(line)) {
            const clean = line.replace(/^[*•-]\s+/, '');
            if (groups.length && groups[groups.length - 1].kind === 'ul') {
              groups[groups.length - 1].items.push(clean);
            } else {
              groups.push({ kind: 'ul', items: [clean] });
            }
          } else if (/^\d+\.\s+/.test(line)) {
            const clean = line.replace(/^\d+\.\s+/, '');
            if (groups.length && groups[groups.length - 1].kind === 'ol') {
              groups[groups.length - 1].items.push(clean);
            } else {
              groups.push({ kind: 'ol', items: [clean] });
            }
          } else {
            if (groups.length && groups[groups.length - 1].kind === 'p') {
              groups[groups.length - 1].items.push(line);
            } else {
              groups.push({ kind: 'p', items: [line] });
            }
          }
        }

        return (
          <div key={idx} className="space-y-3">
            {groups.map((grp, gIdx) => {
              if (grp.kind === 'ul') {
                return (
                  <ul
                    key={gIdx}
                    className="list-disc pl-6 space-y-2 text-[17px] leading-[1.75] text-ink text-justify"
                  >
                    {grp.items.map((item, iIdx) => (
                      <li key={iIdx}>{renderInlineProse(item)}</li>
                    ))}
                  </ul>
                );
              }
              if (grp.kind === 'ol') {
                return (
                  <ol
                    key={gIdx}
                    className="list-decimal pl-6 space-y-2 text-[17px] leading-[1.75] text-ink text-justify"
                  >
                    {grp.items.map((item, iIdx) => (
                      <li key={iIdx}>{renderInlineProse(item)}</li>
                    ))}
                  </ol>
                );
              }
              return (
                <p
                  key={gIdx}
                  className={`text-[17px] leading-[1.75] text-ink text-justify ${
                    dropCap && idx === 0 && gIdx === 0
                      ? 'first-letter:text-5xl first-letter:font-display first-letter:font-semibold first-letter:float-left first-letter:mr-3 first-letter:mt-1 first-letter:text-lapis'
                      : ''
                  }`}
                >
                  {renderInlineProse(grp.items.join(' '))}
                </p>
              );
            })}
          </div>
        );
      })}
    </div>
  );
}
