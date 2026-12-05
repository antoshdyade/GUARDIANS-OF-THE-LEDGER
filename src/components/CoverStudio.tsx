import { useEffect, useMemo, useRef, useState } from 'react';
import { Download, Eye, EyeOff, SlidersHorizontal, BookOpen } from 'lucide-react';
import type { CoverEditionKey } from '../data/bookTypes';
import {
  COVER_THEMES,
  KDP_PAPER_SPECS,
  clampPageCount,
  computeKdpCoverDimensions,
  generateCoverImageBlob,
  generateCoverPdfBlob,
  renderCoverToCanvas,
  type KdpCoverOptions,
  type KdpPaperType,
} from '../utils/coverExporter';
import { triggerBlobDownload } from '../utils/manuscriptBuilder';

const EDITION_ORDER: CoverEditionKey[] = ['docx', 'epub', 'paperback', 'hardcover'];

interface EditionCoverThumbProps {
  edition: CoverEditionKey;
  className?: string;
  alt?: string;
  dpi?: number;
}

/**
 * Renders the finished composited edition cover (AI blockchain artwork + crisp
 * editorial typography) onto a responsive canvas with clean image/fallback handling.
 */
export function EditionCoverThumb({
  edition,
  className = '',
  alt,
  dpi = 78,
}: EditionCoverThumbProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    let active = true;
    const canvas = canvasRef.current;
    if (!canvas) return;
    setFailed(false);

    renderCoverToCanvas(
      { edition, showGuides: false },
      dpi,
      canvas,
      edition === 'paperback' || edition === 'hardcover'
    ).catch(() => {
      if (active) setFailed(true);
    });

    return () => {
      active = false;
    };
  }, [edition, dpi]);

  const theme = COVER_THEMES[edition];

  if (failed) {
    return (
      <div
        className={`aspect-[2/3] w-full flex flex-col items-center justify-center gap-2 p-4 text-center rounded border border-parchment bg-limestone ${className}`}
      >
        <BookOpen className="w-7 h-7 text-lapis" />
        <span className="font-display font-semibold text-sm text-ink">
          Guardians of the Ledger
        </span>
        <span className="text-xs text-ink-muted">{theme.shortLabel}</span>
      </div>
    );
  }

  return (
    <canvas
      ref={canvasRef}
      role="img"
      aria-label={alt ?? `Guardians of the Ledger — ${theme.label}`}
      className={`block w-full h-auto rounded ${className}`}
    />
  );
}

interface CoverStudioProps {
  onError?: (msg: string) => void;
  onExportBookDocx?: (mode: 'paperback' | 'hardcover' | 'ebook') => void;
  onExportBookEpub?: () => void;
}

export default function CoverStudio({
  onError,
  onExportBookDocx,
  onExportBookEpub,
}: CoverStudioProps) {
  const [selectedEdition, setSelectedEdition] = useState<CoverEditionKey>('paperback');
  const [pageCount, setPageCount] = useState<number>(320);
  const [paperType, setPaperType] = useState<KdpPaperType>('white');
  const [showGuides, setShowGuides] = useState<boolean>(true);
  const [includeBarcodeReserve, setIncludeBarcodeReserve] = useState<boolean>(true);
  const [showOverrides, setShowOverrides] = useState<boolean>(false);
  const [customWidthIn, setCustomWidthIn] = useState<string>('');
  const [customHeightIn, setCustomHeightIn] = useState<string>('');
  const [customSpineIn, setCustomSpineIn] = useState<string>('');
  const [isbnLabel, setIsbnLabel] = useState<string>('');
  const [busyAction, setBusyAction] = useState<string | null>(null);
  const [previewRendering, setPreviewRendering] = useState<boolean>(false);

  const stageCanvasRef = useRef<HTMLCanvasElement | null>(null);

  const theme = COVER_THEMES[selectedEdition];
  const isFullWrap = theme.isFullWrap;

  const parsePositive = (raw: string): number | undefined => {
    const v = Number.parseFloat(raw.trim());
    return Number.isFinite(v) && v > 0 ? v : undefined;
  };

  const coverOpts: KdpCoverOptions = useMemo(
    () => ({
      edition: selectedEdition,
      pageCount: clampPageCount(selectedEdition, pageCount),
      paperType,
      showGuides,
      includeBarcodeReserve,
      customWidthIn: showOverrides ? parsePositive(customWidthIn) : undefined,
      customHeightIn: showOverrides ? parsePositive(customHeightIn) : undefined,
      customSpineIn: showOverrides ? parsePositive(customSpineIn) : undefined,
      isbnLabel: isbnLabel.trim() || undefined,
    }),
    [
      selectedEdition,
      pageCount,
      paperType,
      showGuides,
      includeBarcodeReserve,
      showOverrides,
      customWidthIn,
      customHeightIn,
      customSpineIn,
      isbnLabel,
    ]
  );

  const dims = useMemo(() => computeKdpCoverDimensions(coverOpts), [coverOpts]);

  useEffect(() => {
    let cancelled = false;
    const canvas = stageCanvasRef.current;
    if (!canvas) return;
    setPreviewRendering(true);
    const previewDpi = isFullWrap ? 96 : 112;

    renderCoverToCanvas(coverOpts, previewDpi, canvas)
      .catch((err) => {
        console.error('Cover preview render error:', err);
      })
      .finally(() => {
        if (!cancelled) setPreviewRendering(false);
      });

    return () => {
      cancelled = true;
    };
  }, [coverOpts, isFullWrap]);

  const runDownload = async (actionKey: string, task: () => Promise<{ blob: Blob; filename: string }>) => {
    if (busyAction) return;
    setBusyAction(actionKey);
    try {
      const { blob, filename } = await task();
      triggerBlobDownload(filename, blob);
    } catch (err) {
      console.error(`Cover download failed (${actionKey}):`, err);
      onError?.('Unable to export the cover file. Please try again.');
    } finally {
      setBusyAction(null);
    }
  };

  const handleQuickEditionDownload = (ed: CoverEditionKey) => {
    const edTheme = COVER_THEMES[ed];
    const opts: KdpCoverOptions = {
      edition: ed,
      pageCount: clampPageCount(ed, pageCount),
      paperType,
      showGuides: false,
      includeBarcodeReserve: true,
      isbnLabel: isbnLabel.trim() || undefined,
    };
    if (edTheme.isFullWrap) {
      return runDownload(`quick-${ed}`, () => generateCoverPdfBlob(opts, false));
    }
    return runDownload(`quick-${ed}`, () => generateCoverImageBlob(opts, 'jpeg', false));
  };

  const minPages = selectedEdition === 'hardcover' ? 75 : 24;
  const maxPages = selectedEdition === 'hardcover' ? 550 : 828;

  const toMm = (inches: number) => (inches * 25.4).toFixed(1);

  return (
    <section className="space-y-12">
      {/* Header */}
      <header className="max-w-4xl space-y-3 pb-6 border-b border-parchment">
        <p className="text-xs tracking-wide text-lapis font-sans font-semibold">
          Print &amp; Digital Cover Studio · 300 DPI · KDP Upload-Ready
        </p>
        <h1 className="font-display text-3xl sm:text-4xl font-semibold text-ink leading-tight">
          High-Resolution Edition Book Covers
        </h1>
        <p className="text-[16px] leading-relaxed text-ink-muted text-justify">
          Four bespoke, theme-authentic book covers tailored for blockchain security and AI anomaly detection—separately engineered for <strong>DOCX</strong>, <strong>EPUB / Kindle eBook</strong>, <strong>KDP Paperback full-wrap</strong>, and <strong>KDP Hardcover case-laminate full-wrap</strong>. Every matching front cover is also automatically embedded when you export your <code className="font-mono text-sm text-lapis">.docx</code> or <code className="font-mono text-sm text-lapis">.epub</code> manuscript.
        </p>
      </header>

      {/* Interactive Edition Switcher */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 no-print">
        <div
          role="tablist"
          aria-label="Select cover edition"
          className="flex flex-wrap items-center gap-1 p-1 bg-limestone border border-parchment rounded-md"
        >
          {EDITION_ORDER.map((key, idx) => {
            const active = selectedEdition === key;
            return (
              <button
                key={key}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => {
                  setSelectedEdition(key);
                  setPageCount((prev) => clampPageCount(key, prev));
                }}
                className={`px-3.5 py-2 text-xs font-medium rounded transition-colors whitespace-nowrap shrink-0 ${
                  active ? 'bg-lapis text-white' : 'text-ink-muted hover:text-ink'
                }`}
              >
                {idx + 1}. {COVER_THEMES[key].shortLabel}
              </button>
            );
          })}
        </div>

        <button
          type="button"
          onClick={() => setShowGuides((v) => !v)}
          className="inline-flex items-center gap-2 px-3.5 py-2 text-xs font-medium bg-paper border border-parchment text-ink rounded hover:bg-limestone transition-colors whitespace-nowrap shrink-0 self-start lg:self-auto"
        >
          {showGuides ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
          <span>{showGuides ? 'Hide KDP Print Guides' : 'Show KDP Print Guides'}</span>
        </button>
      </div>

      {/* Main Preview Stage + Controls */}
      <div className="grid grid-cols-1 xl:grid-cols-[minmax(0,1fr)_360px] gap-8 items-start">
        {/* Dominant Focal Anchor: Live High-Res Canvas Stage */}
        <div className="border border-parchment bg-limestone/55 rounded-lg p-6 sm:p-8 space-y-5">
          <div className="flex flex-wrap items-baseline justify-between gap-2 text-xs text-ink-muted">
            <span className="font-display text-base font-semibold text-ink">{theme.label}</span>
            <span className="font-mono tabular-nums">
              {dims.totalWidthIn.toFixed(3)}&quot; × {dims.totalHeightIn.toFixed(3)}&quot; ({dims.widthPx300} × {dims.heightPx300} px @ 300 DPI)
            </span>
          </div>

          <div className="flex items-center justify-center py-2">
            <div
              className={`relative shadow-xl rounded-sm overflow-hidden transition-opacity duration-150 ${
                isFullWrap ? 'w-full max-w-[880px]' : 'w-full max-w-[390px]'
              } ${previewRendering ? 'opacity-85' : 'opacity-100'}`}
            >
              <canvas
                ref={stageCanvasRef}
                role="img"
                aria-label={`Live preview of ${theme.label}`}
                className="block w-full h-auto"
              />
            </div>
          </div>

          {/* Guide color key (shown only while guides are active, quiet unboxed text) */}
          {showGuides ? (
            <div className="pt-3 border-t border-parchment flex flex-wrap items-center gap-x-5 gap-y-1.5 text-[11px] font-mono text-ink-muted">
              {isFullWrap ? (
                <>
                  <span>Pink tint: {selectedEdition === 'hardcover' ? '0.591" wrap fold-over' : '0.125" outer bleed'}</span>
                  <span aria-hidden="true">·</span>
                  <span>Cyan line: trim / board edge</span>
                  <span aria-hidden="true">·</span>
                  <span>Amber: spine{selectedEdition === 'hardcover' ? ' & 0.197" hinges' : ' creases'}</span>
                  <span aria-hidden="true">·</span>
                  <span>Green dashed: safe zone</span>
                  <span aria-hidden="true">·</span>
                  <span>Red box: 2.0&quot; × 1.2&quot; barcode (clean white in export)</span>
                </>
              ) : (
                <span>Green dashed: inner typography safe zone (automatically hidden in downloads)</span>
              )}
            </div>
          ) : (
            <p className="pt-3 border-t border-parchment text-xs text-ink-muted">
              Showing clean final export view (no guide lines). All uploaded print PDFs and eBook JPEGs are automatically flattened at 300 DPI with JFIF resolution headers.
            </p>
          )}
        </div>

        {/* Right Control & Download Rail */}
        <aside className="space-y-6 border border-parchment bg-paper rounded-lg p-6">
          <div className="space-y-1 pb-4 border-b border-parchment">
            <h2 className="font-display text-lg font-semibold text-ink">
              Download {theme.shortLabel}
            </h2>
            <p className="text-xs text-ink-muted leading-relaxed">
              {theme.uploadFormatNote}
            </p>
          </div>

          {/* Primary Upload-Ready Action Buttons */}
          <div className="space-y-2.5">
            {selectedEdition === 'epub' && (
              <>
                <button
                  type="button"
                  disabled={busyAction !== null}
                  onClick={() =>
                    runDownload('epub-jpg', () =>
                      generateCoverImageBlob({ ...coverOpts, showGuides: false }, 'jpeg')
                    )
                  }
                  className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 text-xs font-medium bg-lapis text-white rounded hover:bg-lapis-hover disabled:opacity-60 transition-colors"
                >
                  <Download className="w-3.5 h-3.5 shrink-0" />
                  <span>
                    {busyAction === 'epub-jpg'
                      ? 'Rendering 1600×2560 JPG…'
                      : 'Download KDP eBook Cover (.jpg)'}
                  </span>
                </button>
                <button
                  type="button"
                  disabled={busyAction !== null}
                  onClick={() =>
                    runDownload('epub-png', () =>
                      generateCoverImageBlob({ ...coverOpts, showGuides: false }, 'png')
                    )
                  }
                  className="w-full inline-flex items-center justify-center gap-2 px-4 py-2 text-xs font-medium bg-limestone border border-parchment text-ink rounded hover:bg-parchment/60 disabled:opacity-60 transition-colors"
                >
                  <Download className="w-3.5 h-3.5 shrink-0" />
                  <span>
                    {busyAction === 'epub-png' ? 'Rendering PNG…' : 'Download Lossless Master (.png)'}
                  </span>
                </button>
              </>
            )}

            {selectedEdition === 'docx' && (
              <>
                <button
                  type="button"
                  disabled={busyAction !== null}
                  onClick={() =>
                    runDownload('docx-jpg', () =>
                      generateCoverImageBlob({ ...coverOpts, showGuides: false }, 'jpeg')
                    )
                  }
                  className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 text-xs font-medium bg-lapis text-white rounded hover:bg-lapis-hover disabled:opacity-60 transition-colors"
                >
                  <Download className="w-3.5 h-3.5 shrink-0" />
                  <span>
                    {busyAction === 'docx-jpg'
                      ? 'Rendering 1800×2700 JPG…'
                      : 'Download DOCX Cover (.jpg · 300 DPI)'}
                  </span>
                </button>
                <button
                  type="button"
                  disabled={busyAction !== null}
                  onClick={() =>
                    runDownload('docx-png', () =>
                      generateCoverImageBlob({ ...coverOpts, showGuides: false }, 'png')
                    )
                  }
                  className="w-full inline-flex items-center justify-center gap-2 px-4 py-2 text-xs font-medium bg-limestone border border-parchment text-ink rounded hover:bg-parchment/60 disabled:opacity-60 transition-colors"
                >
                  <Download className="w-3.5 h-3.5 shrink-0" />
                  <span>
                    {busyAction === 'docx-png' ? 'Rendering PNG…' : 'Download DOCX Cover (.png)'}
                  </span>
                </button>
                <button
                  type="button"
                  disabled={busyAction !== null}
                  onClick={() =>
                    runDownload('docx-pdf', () =>
                      generateCoverPdfBlob({ ...coverOpts, showGuides: false }, false)
                    )
                  }
                  className="w-full inline-flex items-center justify-center gap-2 px-4 py-2 text-xs font-medium bg-paper border border-parchment text-ink rounded hover:bg-limestone disabled:opacity-60 transition-colors"
                >
                  <Download className="w-3.5 h-3.5 shrink-0" />
                  <span>
                    {busyAction === 'docx-pdf' ? 'Building PDF…' : 'Download 6" × 9" Cover (.pdf)'}
                  </span>
                </button>
              </>
            )}

            {isFullWrap && (
              <>
                <button
                  type="button"
                  disabled={busyAction !== null}
                  onClick={() =>
                    runDownload('wrap-pdf', () =>
                      generateCoverPdfBlob({ ...coverOpts, showGuides: false }, false)
                    )
                  }
                  className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 text-xs font-medium bg-lapis text-white rounded hover:bg-lapis-hover disabled:opacity-60 transition-colors"
                >
                  <Download className="w-3.5 h-3.5 shrink-0" />
                  <span>
                    {busyAction === 'wrap-pdf'
                      ? 'Building 300-DPI PDF…'
                      : `Download KDP ${theme.shortLabel} PDF`}
                  </span>
                </button>
                <button
                  type="button"
                  disabled={busyAction !== null}
                  onClick={() =>
                    runDownload('wrap-jpg', () =>
                      generateCoverImageBlob({ ...coverOpts, showGuides: false }, 'jpeg', false)
                    )
                  }
                  className="w-full inline-flex items-center justify-center gap-2 px-4 py-2 text-xs font-medium bg-limestone border border-parchment text-ink rounded hover:bg-parchment/60 disabled:opacity-60 transition-colors"
                >
                  <Download className="w-3.5 h-3.5 shrink-0" />
                  <span>
                    {busyAction === 'wrap-jpg'
                      ? 'Rendering Full-Wrap JPG…'
                      : 'Download Full-Wrap Spread (.jpg)'}
                  </span>
                </button>
                <button
                  type="button"
                  disabled={busyAction !== null}
                  onClick={() =>
                    runDownload('front-jpg', () =>
                      generateCoverImageBlob({ ...coverOpts, showGuides: false }, 'jpeg', true)
                    )
                  }
                  className="w-full inline-flex items-center justify-center gap-2 px-4 py-2 text-xs font-medium bg-paper border border-parchment text-ink rounded hover:bg-limestone disabled:opacity-60 transition-colors"
                >
                  <Download className="w-3.5 h-3.5 shrink-0" />
                  <span>
                    {busyAction === 'front-jpg'
                      ? 'Rendering Front JPG…'
                      : 'Download Front Cover Only (.jpg)'}
                  </span>
                </button>
                <button
                  type="button"
                  disabled={busyAction !== null}
                  onClick={() =>
                    runDownload('proof-png', () =>
                      generateCoverImageBlob({ ...coverOpts, showGuides: true }, 'png', false)
                    )
                  }
                  className="w-full inline-flex items-center justify-center gap-2 px-4 py-2 text-xs font-medium bg-paper border border-parchment text-ink-muted rounded hover:text-ink hover:bg-limestone disabled:opacity-60 transition-colors"
                >
                  <Download className="w-3.5 h-3.5 shrink-0" />
                  <span>
                    {busyAction === 'proof-png'
                      ? 'Rendering Proof…'
                      : 'Download Proof w/ Trim Guides (.png)'}
                  </span>
                </button>
              </>
            )}
          </div>

          {/* Dynamic KDP Print Spine & Paper Controls */}
          {isFullWrap && (
            <div className="pt-4 border-t border-parchment space-y-4">
              <div className="space-y-1.5">
                <div className="flex items-center justify-between text-xs">
                  <label htmlFor="cover-page-count" className="font-medium text-ink">
                    Final Interior Page Count
                  </label>
                  <span className="font-mono text-ink-muted tabular-nums">
                    {minPages}–{maxPages} pp
                  </span>
                </div>
                <div className="flex items-center gap-3">
                  <input
                    id="cover-page-count"
                    type="range"
                    min={minPages}
                    max={maxPages}
                    step={2}
                    value={dims.pageCount}
                    onChange={(e) => setPageCount(Number(e.target.value))}
                    className="flex-1 accent-[#1E3A8A]"
                  />
                  <input
                    type="number"
                    min={minPages}
                    max={maxPages}
                    value={dims.pageCount}
                    onChange={(e) => setPageCount(Number(e.target.value))}
                    aria-label="Exact page count"
                    className="w-20 px-2.5 py-1.5 text-xs font-mono tabular-nums bg-paper border border-parchment rounded text-ink focus:outline-none focus:border-lapis"
                  />
                </div>
                <p className="text-[11px] text-ink-muted leading-snug">
                  Enter the exact page count shown after uploading your interior <code className="font-mono">.docx</code> in KDP Print Previewer.
                </p>
              </div>

              <div className="space-y-1.5">
                <label htmlFor="cover-paper-type" className="block text-xs font-medium text-ink">
                  Paper Stock &amp; Ink Type
                </label>
                <select
                  id="cover-paper-type"
                  value={paperType}
                  onChange={(e) => setPaperType(e.target.value as KdpPaperType)}
                  className="w-full px-2.5 py-2 text-xs bg-paper border border-parchment rounded text-ink focus:outline-none focus:border-lapis"
                >
                  {(Object.keys(KDP_PAPER_SPECS) as KdpPaperType[]).map((k) => (
                    <option key={k} value={k}>
                      {KDP_PAPER_SPECS[k].label} ({KDP_PAPER_SPECS[k].thicknessIn}&quot;/pg)
                    </option>
                  ))}
                </select>
              </div>

              <div className="space-y-1.5">
                <label htmlFor="cover-isbn" className="block text-xs font-medium text-ink">
                  Optional ISBN-13 (Back Colophon)
                </label>
                <input
                  id="cover-isbn"
                  type="text"
                  value={isbnLabel}
                  onChange={(e) => setIsbnLabel(e.target.value)}
                  placeholder="Leave blank if using free KDP ISBN"
                  className="w-full px-2.5 py-1.5 text-xs font-mono bg-paper border border-parchment rounded text-ink focus:outline-none focus:border-lapis"
                />
              </div>

              <label className="flex items-start gap-2.5 text-xs text-ink cursor-pointer">
                <input
                  type="checkbox"
                  checked={includeBarcodeReserve}
                  onChange={(e) => setIncludeBarcodeReserve(e.target.checked)}
                  className="mt-0.5 accent-[#1E3A8A]"
                />
                <span className="leading-snug">
                  Include white 2.0&quot; × 1.2&quot; ISBN barcode box (recommended for KDP auto-barcode)
                </span>
              </label>

              {/* Optional Exact KDP Calculator Dimension Override */}
              <div className="pt-2 border-t border-parchment/70 space-y-2.5">
                <button
                  type="button"
                  onClick={() => setShowOverrides((v) => !v)}
                  className="inline-flex items-center gap-1.5 text-xs font-medium text-lapis hover:underline"
                >
                  <SlidersHorizontal className="w-3.5 h-3.5" />
                  <span>
                    {showOverrides
                      ? 'Hide KDP Calculator exact override'
                      : 'Match exact KDP Calculator inches'}
                  </span>
                </button>
                {showOverrides && (
                  <div className="grid grid-cols-3 gap-2 pt-1">
                    <div>
                      <label className="block text-[10px] font-mono text-ink-muted mb-1">
                        Total W (in)
                      </label>
                      <input
                        type="number"
                        step="0.001"
                        placeholder={dims.totalWidthIn.toFixed(3)}
                        value={customWidthIn}
                        onChange={(e) => setCustomWidthIn(e.target.value)}
                        className="w-full px-2 py-1 text-xs font-mono border border-parchment rounded bg-paper"
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] font-mono text-ink-muted mb-1">
                        Total H (in)
                      </label>
                      <input
                        type="number"
                        step="0.001"
                        placeholder={dims.totalHeightIn.toFixed(3)}
                        value={customHeightIn}
                        onChange={(e) => setCustomHeightIn(e.target.value)}
                        className="w-full px-2 py-1 text-xs font-mono border border-parchment rounded bg-paper"
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] font-mono text-ink-muted mb-1">
                        Spine (in)
                      </label>
                      <input
                        type="number"
                        step="0.001"
                        placeholder={dims.spineWidthIn.toFixed(3)}
                        value={customSpineIn}
                        onChange={(e) => setCustomSpineIn(e.target.value)}
                        className="w-full px-2 py-1 text-xs font-mono border border-parchment rounded bg-paper"
                      />
                    </div>
                  </div>
                )}
              </div>
            </div>
          )}

          {/* Computed Specification Readout (Tabular Monospace) */}
          <dl className="pt-4 border-t border-parchment space-y-2 text-xs">
            <div className="flex justify-between gap-2">
              <dt className="text-ink-muted">Full Size (in)</dt>
              <dd className="font-mono tabular-nums text-ink">
                {dims.totalWidthIn.toFixed(3)}&quot; × {dims.totalHeightIn.toFixed(3)}&quot;
              </dd>
            </div>
            <div className="flex justify-between gap-2">
              <dt className="text-ink-muted">Full Size (mm)</dt>
              <dd className="font-mono tabular-nums text-ink">
                {toMm(dims.totalWidthIn)} × {toMm(dims.totalHeightIn)} mm
              </dd>
            </div>
            <div className="flex justify-between gap-2">
              <dt className="text-ink-muted">300-DPI Pixels</dt>
              <dd className="font-mono tabular-nums text-ink">
                {dims.widthPx300} × {dims.heightPx300} px
              </dd>
            </div>
            {isFullWrap && (
              <>
                <div className="flex justify-between gap-2">
                  <dt className="text-ink-muted">Spine Width</dt>
                  <dd className="font-mono tabular-nums text-ink">
                    {dims.spineWidthIn.toFixed(3)}&quot; ({toMm(dims.spineWidthIn)} mm)
                  </dd>
                </div>
                <div className="flex justify-between gap-2">
                  <dt className="text-ink-muted">
                    {selectedEdition === 'hardcover' ? 'Case Wrap' : 'Outer Bleed'}
                  </dt>
                  <dd className="font-mono tabular-nums text-ink">
                    {dims.outerMarginIn.toFixed(3)}&quot; each side
                  </dd>
                </div>
                {selectedEdition === 'hardcover' && (
                  <div className="flex justify-between gap-2">
                    <dt className="text-ink-muted">Hinge Clearance</dt>
                    <dd className="font-mono tabular-nums text-ink">
                      0.197&quot; each side (0.394&quot; total)
                    </dd>
                  </div>
                )}
                <div className="flex justify-between gap-2">
                  <dt className="text-ink-muted">Spine Text</dt>
                  <dd className="font-mono text-forest">
                    {dims.spineTextAllowed ? 'Included (≥ 79 pp rule)' : 'Omitted (too thin)'}
                  </dd>
                </div>
              </>
            )}
            <div className="flex justify-between gap-2">
              <dt className="text-ink-muted">Color &amp; DPI</dt>
              <dd className="font-mono text-ink">sRGB · 300 DPI flattened</dd>
            </div>
          </dl>

          {/* Direct Paired Manuscript Download */}
          {(onExportBookDocx || onExportBookEpub) && (
            <div className="pt-4 border-t border-parchment space-y-2">
              <p className="text-[11px] text-ink-muted">
                This edition’s front cover is automatically embedded inside its matching book file:
              </p>
              {selectedEdition === 'epub' && onExportBookEpub && (
                <button
                  type="button"
                  onClick={onExportBookEpub}
                  className="w-full px-3 py-2 text-xs font-medium text-lapis border border-parchment rounded hover:bg-limestone transition-colors"
                >
                  Download EPUB w/ Embedded Cover →
                </button>
              )}
              {selectedEdition === 'docx' && onExportBookDocx && (
                <button
                  type="button"
                  onClick={() => onExportBookDocx('ebook')}
                  className="w-full px-3 py-2 text-xs font-medium text-lapis border border-parchment rounded hover:bg-limestone transition-colors"
                >
                  Download eBook DOCX w/ Embedded Cover →
                </button>
              )}
              {selectedEdition === 'paperback' && onExportBookDocx && (
                <button
                  type="button"
                  onClick={() => onExportBookDocx('paperback')}
                  className="w-full px-3 py-2 text-xs font-medium text-lapis border border-parchment rounded hover:bg-limestone transition-colors"
                >
                  Download Paperback DOCX w/ Embedded Cover →
                </button>
              )}
              {selectedEdition === 'hardcover' && onExportBookDocx && (
                <button
                  type="button"
                  onClick={() => onExportBookDocx('hardcover')}
                  className="w-full px-3 py-2 text-xs font-medium text-lapis border border-parchment rounded hover:bg-limestone transition-colors"
                >
                  Download Hardcover DOCX w/ Embedded Cover →
                </button>
              )}
            </div>
          )}
        </aside>
      </div>

      {/* All 4 Edition Covers Side-by-Side Comparison & Quick Download Strip */}
      <div className="space-y-5 pt-6 border-t border-parchment">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <h2 className="font-display text-2xl font-semibold text-ink">
            All Four Edition Covers at a Glance
          </h2>
          <span className="text-xs text-ink-muted">
            Distinct blockchain &amp; AI anomaly artwork · Individual 300-DPI downloads
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {EDITION_ORDER.map((ed) => {
            const t = COVER_THEMES[ed];
            const isSelected = selectedEdition === ed;
            const actionId = `quick-${ed}`;
            return (
              <div
                key={ed}
                className={`flex flex-col justify-between gap-4 p-4 rounded-lg border transition-colors ${
                  isSelected
                    ? 'border-lapis bg-limestone/60'
                    : 'border-parchment bg-paper hover:bg-limestone/35'
                }`}
              >
                <div className="space-y-3">
                  <button
                    type="button"
                    onClick={() => {
                      setSelectedEdition(ed);
                      setPageCount((prev) => clampPageCount(ed, prev));
                      window.scrollTo({ top: 0, behavior: 'smooth' });
                    }}
                    className="block w-full text-left group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lapis rounded"
                  >
                    <div className="overflow-hidden rounded shadow-md">
                      <EditionCoverThumb
                        edition={ed}
                        dpi={72}
                        className="transition-transform duration-200 group-hover:scale-[1.02]"
                      />
                    </div>
                  </button>
                  <div className="space-y-1">
                    <h3 className="font-display text-base font-semibold text-ink">
                      {t.shortLabel}
                    </h3>
                    <p className="text-xs text-ink-muted font-mono tabular-nums">
                      {ed === 'docx' && '6" × 9" · 1800×2700 · JPG/PNG/PDF'}
                      {ed === 'epub' && '1:1.6 · 1600×2560 · KDP JPG'}
                      {ed === 'paperback' && `Full Wrap · ${clampPageCount('paperback', pageCount)} pp · KDP PDF`}
                      {ed === 'hardcover' && `Case Wrap · ${clampPageCount('hardcover', pageCount)} pp · KDP PDF`}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-2 pt-2 border-t border-parchment/70">
                  <button
                    type="button"
                    disabled={busyAction !== null}
                    onClick={() => handleQuickEditionDownload(ed)}
                    className="flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2 text-xs font-medium bg-lapis text-white rounded hover:bg-lapis-hover disabled:opacity-60 transition-colors whitespace-nowrap"
                  >
                    <Download className="w-3.5 h-3.5 shrink-0" />
                    <span>
                      {busyAction === actionId
                        ? 'Building…'
                        : t.isFullWrap
                          ? 'KDP PDF'
                          : '300-DPI JPG'}
                    </span>
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setSelectedEdition(ed);
                      setPageCount((prev) => clampPageCount(ed, prev));
                      window.scrollTo({ top: 0, behavior: 'smooth' });
                    }}
                    className="px-3 py-2 text-xs font-medium bg-paper border border-parchment text-ink rounded hover:bg-limestone transition-colors whitespace-nowrap"
                  >
                    Inspect
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
