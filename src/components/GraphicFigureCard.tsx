import { useState } from 'react';
import { Image as ImageIcon } from 'lucide-react';
import type { BookGraphic } from '../data/bookTypes';

export default function GraphicFigureCard({ figure }: { figure: BookGraphic }) {
  const [imgError, setImgError] = useState(false);

  return (
    <figure className="my-8 border border-parchment bg-paper rounded-lg overflow-hidden">
      <div className="bg-limestone/40 border-b border-parchment p-4 flex items-center justify-center">
        {!imgError ? (
          <img
            src={figure.imagePath}
            alt={figure.caption}
            referrerPolicy="no-referrer"
            onError={() => setImgError(true)}
            className="w-full max-w-3xl h-auto rounded border border-parchment object-contain"
          />
        ) : (
          <div className="w-full max-w-3xl aspect-video bg-limestone border border-parchment rounded flex flex-col items-center justify-center gap-2 p-6 text-center">
            <ImageIcon className="w-8 h-8 text-lapis" />
            <p className="font-display font-semibold text-sm text-ink">{figure.caption}</p>
          </div>
        )}
      </div>
      <figcaption className="px-5 py-4 space-y-2 bg-limestone/30">
        <p className="text-xs font-semibold text-lapis">{figure.caption}</p>
        <ol className="list-decimal list-inside space-y-1 text-sm text-ink-muted leading-relaxed">
          {figure.walkthrough.map((step, idx) => (
            <li key={idx}>{step}</li>
          ))}
        </ol>
      </figcaption>
    </figure>
  );
}
