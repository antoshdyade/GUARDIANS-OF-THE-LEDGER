import { useEffect, useState } from 'react';
import {
  SYNTHETIC_CHAPTER_CHARTS,
  renderChapterChartToDataUrl,
} from '../utils/chapterChartRenderer';

interface Props {
  chapterNumber: number;
}

export default function GeneratedChartCard({ chapterNumber }: Props) {
  const spec = SYNTHETIC_CHAPTER_CHARTS.find((c) => c.chapterNumber === chapterNumber);
  const [dataUrl, setDataUrl] = useState<string | null>(null);

  useEffect(() => {
    setDataUrl(renderChapterChartToDataUrl(chapterNumber));
  }, [chapterNumber]);

  if (!spec || !dataUrl) return null;

  return (
    <figure className="my-8 border border-parchment bg-paper rounded-lg overflow-hidden">
      <div className="bg-limestone/40 p-3 border-b border-parchment flex items-center justify-center">
        <img
          src={dataUrl}
          alt={spec.caption}
          className="w-full h-auto max-h-[440px] object-contain rounded"
        />
      </div>

      <figcaption className="p-5 space-y-3">
        <p className="font-display text-sm font-semibold text-ink">
          {spec.caption}
        </p>
        <div className="space-y-1.5">
          <p className="text-xs font-medium text-ink-muted">
            Step-by-step walkthrough:
          </p>
          <ol className="list-decimal pl-5 space-y-1.5 text-sm text-ink-muted leading-relaxed">
            {spec.walkthrough.map((step, idx) => (
              <li key={idx}>{step}</li>
            ))}
          </ol>
        </div>
      </figcaption>
    </figure>
  );
}
