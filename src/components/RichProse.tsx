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
export function renderInlineProse(text: string): React.ReactNode[] {
  const tokens: React.ReactNode[] = [];
  const pattern = /(\*\*[^*]+\*\*|`[^`]+`|\*[^*]+\*|\$\$[^$]+\$\$|\$[^$]+\$)/g;
  let lastIndex = 0;
  let match: RegExpExecArray | null;
  let keyCounter = 0;

  while ((match = pattern.exec(text)) !== null) {
    if (match.index > lastIndex) {
      tokens.push(text.slice(lastIndex, match.index));
    }
    const raw = match[0];
    if (raw.startsWith('**') && raw.endsWith('**')) {
      tokens.push(
        <strong key={keyCounter++} className="font-semibold text-ink">
          {renderInlineProse(raw.slice(2, -2))}
        </strong>
      );
    } else if (raw.startsWith('`') && raw.endsWith('`')) {
      tokens.push(
        <code
          key={keyCounter++}
          className="font-mono text-[0.875em] px-1.5 py-0.5 bg-limestone border border-parchment rounded text-ink"
        >
          {raw.slice(1, -1)}
        </code>
      );
    } else if (raw.startsWith('$$') && raw.endsWith('$$')) {
      tokens.push(<InlineKatex key={keyCounter++} tex={raw.slice(2, -2)} display />);
    } else if (raw.startsWith('$') && raw.endsWith('$')) {
      tokens.push(<InlineKatex key={keyCounter++} tex={raw.slice(1, -1)} />);
    } else if (raw.startsWith('*') && raw.endsWith('*')) {
      tokens.push(
        <em key={keyCounter++} className="italic">
          {renderInlineProse(raw.slice(1, -1))}
        </em>
      );
    }
    lastIndex = pattern.lastIndex;
  }

  if (lastIndex < text.length) {
    tokens.push(text.slice(lastIndex));
  }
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
              className={`text-[17px] leading-[1.75] text-ink ${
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
                    className="list-disc pl-6 space-y-2 text-[17px] leading-[1.75] text-ink"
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
                    className="list-decimal pl-6 space-y-2 text-[17px] leading-[1.75] text-ink"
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
                  className={`text-[17px] leading-[1.75] text-ink ${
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
