import { useState, useMemo } from 'react';
import {
  Download,
  Copy,
  Check,
  Printer,
  Search,
  FileText,
  ChevronDown,
  ChevronUp,
} from 'lucide-react';
import { BOOK_META, FRONT_MATTER_EXTENDED, TABLE_OF_CONTENTS } from './data/frontMatter';
import { ALL_CHAPTERS } from './data/allChapters';
import { APPENDIX_A_PAPERS, type ResearchPaperRow } from './data/appendixPapers';
import { APPENDIX_A_BEGINNER_GUIDE } from './data/appendixABeginnerGuide';
import {
  APPENDIX_B_PYTHON_CODE,
  APPENDIX_B_SETUP_GUIDE,
  APPENDIX_B_WALKTHROUGH_STEPS,
} from './data/appendixCode';
import { AMAZON_KDP_PUBLISHING_GUIDE } from './data/appendixPublishing';
import { PYTHON_DOCX_GENERATOR_SCRIPT } from './data/pythonDocxCode';
import { GLOSSARY_TERMS, MASTER_BIBLIOGRAPHY } from './data/glossaryAndBib';
import {
  buildFullManuscriptMarkdown,
  downloadTextFile,
  triggerBlobDownload,
} from './utils/manuscriptBuilder';
import { generateCompleteBookDocx, type DocxExportMode } from './utils/docxExporter';
import { generatePublishingGuideDocx } from './utils/publishingGuideDocxExporter';
import { generateCompleteBookEpub } from './utils/epubExporter';
import InteractiveLedgerLab from './components/InteractiveLedgerLab';
import MarkdownDiagramBlock from './components/MarkdownDiagramBlock';
import GraphicFigureCard from './components/GraphicFigureCard';
import GeneratedChartCard from './components/GeneratedChartCard';
import MathEquationBox from './components/MathEquationBox';
import RichProse, { renderInlineProse } from './components/RichProse';
import CoverStudio, { EditionCoverThumb } from './components/CoverStudio';
import { SYNTHETIC_CHAPTER_CHARTS } from './utils/chapterChartRenderer';

type ViewSection = 'front-matter' | 'chapters' | 'covers' | 'appendix-a' | 'code-section' | 'glossary' | 'publishing';

type PlatformFilter = 'All' | ResearchPaperRow['platform'];

export default function App() {
  const [activeView, setActiveView] = useState<ViewSection>('front-matter');
  const [activeChapterNum, setActiveChapterNum] = useState<number>(1);
  const [exportingDocxMode, setExportingDocxMode] = useState<DocxExportMode | null>(null);
  const exportingDocx = exportingDocxMode !== null;
  const [exportingEpub, setExportingEpub] = useState(false);
  const [exportingGuide, setExportingGuide] = useState(false);
  const [exportError, setExportError] = useState<string | null>(null);

  const [copiedMd, setCopiedMd] = useState(false);
  const [copiedCode, setCopiedCode] = useState(false);
  const [copiedBlurb, setCopiedBlurb] = useState(false);
  const [codeTab, setCodeTab] = useState<'docx-generator' | 'anomaly-lab'>('docx-generator');

  // Appendix A filters
  const [paperSearch, setPaperSearch] = useState('');
  const [platformFilter, setPlatformFilter] = useState<PlatformFilter>('All');

  // Chapter review Q&A state keyed by `${chapter}-${qNum}`
  const [revealedAnswers, setRevealedAnswers] = useState<Record<string, boolean>>({});

  // Glossary filters
  const [glossarySearch, setGlossarySearch] = useState('');
  const [glossaryLetter, setGlossaryLetter] = useState<string>('All');

  const currentChapter = useMemo(
    () => ALL_CHAPTERS.find((c) => c.chapterNumber === activeChapterNum) ?? ALL_CHAPTERS[0],
    [activeChapterNum]
  );

  const filteredPapers = useMemo(() => {
    const q = paperSearch.trim().toLowerCase();
    return APPENDIX_A_PAPERS.filter((paper) => {
      const matchesPlatform = platformFilter === 'All' || paper.platform === platformFilter;
      if (!matchesPlatform) return false;
      if (!q) return true;
      return (
        paper.title.toLowerCase().includes(q) ||
        paper.authorsYear.toLowerCase().includes(q) ||
        paper.technique.toLowerCase().includes(q) ||
        paper.dataset.toLowerCase().includes(q) ||
        paper.keyFindings.toLowerCase().includes(q)
      );
    });
  }, [paperSearch, platformFilter]);

  const glossaryLetters = useMemo(() => {
    const set = new Set(GLOSSARY_TERMS.map((t) => t.letter));
    return ['All', ...Array.from(set).sort()];
  }, []);

  const filteredGlossary = useMemo(() => {
    const q = glossarySearch.trim().toLowerCase();
    return GLOSSARY_TERMS.filter((item) => {
      const matchesLetter = glossaryLetter === 'All' || item.letter === glossaryLetter;
      if (!matchesLetter) return false;
      if (!q) return true;
      return (
        item.term.toLowerCase().includes(q) || item.definition.toLowerCase().includes(q)
      );
    });
  }, [glossarySearch, glossaryLetter]);

  const handleExportDocx = async (mode: DocxExportMode = 'paperback') => {
    if (exportingDocx) return;
    setExportError(null);
    setExportingDocxMode(mode);
    try {
      const blob = await generateCompleteBookDocx(mode);
      const filename =
        mode === 'hardcover'
          ? 'Guardians_of_the_Ledger_KDP_Hardcover_2026.docx'
          : mode === 'ebook'
            ? 'Guardians_of_the_Ledger_eBook_2026.docx'
            : 'Guardians_of_the_Ledger_KDP_Paperback_2026.docx';
      triggerBlobDownload(filename, blob);
    } catch (err) {
      console.error('DOCX export failed:', err);
      setExportError('Unable to generate the .docx file. Please try again.');
    } finally {
      setExportingDocxMode(null);
    }
  };

  const handleExportEpub = async () => {
    if (exportingEpub) return;
    setExportError(null);
    setExportingEpub(true);
    try {
      const blob = await generateCompleteBookEpub();
      triggerBlobDownload('Guardians_of_the_Ledger_Complete_2026.epub', blob);
    } catch (err) {
      console.error('EPUB export failed:', err);
      setExportError('Unable to generate the .epub file. Please try again.');
    } finally {
      setExportingEpub(false);
    }
  };

  const handleExportGuideDocx = async () => {
    if (exportingGuide) return;
    setExportError(null);
    setExportingGuide(true);
    try {
      const blob = await generatePublishingGuideDocx();
      triggerBlobDownload('Publishing_and_Upload_Guide_2026.docx', blob);
    } catch (err) {
      console.error('Publishing guide export failed:', err);
      setExportError('Unable to generate the publishing guide .docx file. Please try again.');
    } finally {
      setExportingGuide(false);
    }
  };

  const handleExportMarkdown = () => {
    const md = buildFullManuscriptMarkdown();
    downloadTextFile('Guardians_of_the_Ledger_Complete_Manuscript.md', md, 'text/markdown;charset=utf-8');
  };

  const handleCopyMarkdown = async () => {
    const md = buildFullManuscriptMarkdown();
    await navigator.clipboard.writeText(md);
    setCopiedMd(true);
    setTimeout(() => setCopiedMd(false), 2000);
  };

  const activeScriptContent =
    codeTab === 'docx-generator' ? PYTHON_DOCX_GENERATOR_SCRIPT : APPENDIX_B_PYTHON_CODE;
  const activeScriptFilename =
    codeTab === 'docx-generator'
      ? 'generate_guardians_book.py'
      : 'detect_blockchain_anomalies.py';

  const handleCopyScript = async () => {
    await navigator.clipboard.writeText(activeScriptContent);
    setCopiedCode(true);
    setTimeout(() => setCopiedCode(false), 2000);
  };

  const navigateTo = (view: ViewSection, chapterNum?: number) => {
    setActiveView(view);
    if (chapterNum !== undefined) {
      setActiveChapterNum(chapterNum);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const allCurrentRevealed = currentChapter.reviewQuestions.every(
    (q) => revealedAnswers[`${currentChapter.chapterNumber}-${q.number}`]
  );

  const toggleAllChapterAnswers = () => {
    const next = { ...revealedAnswers };
    currentChapter.reviewQuestions.forEach((q) => {
      next[`${currentChapter.chapterNumber}-${q.number}`] = !allCurrentRevealed;
    });
    setRevealedAnswers(next);
  };

  return (
    <div className="min-h-screen bg-paper text-ink flex flex-col">
      {/* Strict 3-Zone Top Bar Contract */}
      <header className="sticky top-0 z-30 bg-paper/95 backdrop-blur-sm border-b border-parchment no-print">
        <div className="max-w-[1440px] mx-auto px-6 py-4 flex items-center justify-between gap-8">
          {/* Zone 1: Single-line Brand Wordmark */}
          <button
            type="button"
            onClick={() => navigateTo('front-matter')}
            className="font-display text-lg font-semibold tracking-tight text-ink whitespace-nowrap shrink-0 hover:text-lapis transition-colors"
          >
            Guardians of the Ledger
          </button>

          {/* Zone 2: concise single-line text nav links */}
          <nav className="hidden md:flex items-center gap-5 text-sm font-medium">
            {(
              [
                ['front-matter', 'Front Matter'],
                ['chapters', 'Chapters'],
                ['covers', 'Covers'],
                ['appendix-a', 'Papers'],
                ['code-section', 'Code'],
                ['glossary', 'Glossary'],
                ['publishing', 'Publish'],
              ] as [ViewSection, string][]
            ).map(([key, label]) => (
              <button
                key={key}
                type="button"
                onClick={() => navigateTo(key)}
                className={`py-1 whitespace-nowrap shrink-0 transition-colors border-b-2 ${
                  activeView === key
                    ? 'border-lapis text-lapis font-semibold'
                    : 'border-transparent text-ink-muted hover:text-ink'
                }`}
              >
                {label}
              </button>
            ))}
          </nav>

          {/* Zone 3: 1 primary CTA — Native Word .docx Export */}
          <div className="shrink-0">
            <button
              type="button"
              onClick={() => handleExportDocx('paperback')}
              disabled={exportingDocx}
              className="inline-flex items-center gap-2 px-4 py-2 text-xs font-medium bg-lapis text-white rounded hover:bg-lapis-hover disabled:opacity-60 transition-colors whitespace-nowrap shrink-0"
            >
              <Download className="w-3.5 h-3.5" />
              <span>{exportingDocx ? 'Building .docx…' : 'Export .docx'}</span>
            </button>
          </div>
        </div>

        {/* Mobile navigation strip */}
        <div className="md:hidden border-t border-parchment px-4 py-2 flex items-center gap-4 overflow-x-auto text-xs">
          {(
            [
              ['front-matter', 'Front Matter'],
              ['chapters', 'Chapters'],
              ['covers', 'Covers'],
              ['appendix-a', 'Papers'],
              ['code-section', 'Code'],
              ['glossary', 'Glossary'],
              ['publishing', 'Publish'],
            ] as [ViewSection, string][]
          ).map(([key, label]) => (
            <button
              key={key}
              type="button"
              onClick={() => navigateTo(key)}
              className={`py-1 whitespace-nowrap shrink-0 ${
                activeView === key ? 'text-lapis font-semibold underline' : 'text-ink-muted'
              }`}
            >
              {label}
            </button>
          ))}
        </div>
      </header>

      {/* Main Content Container */}
      <main className="flex-1 max-w-[1440px] w-full mx-auto px-6 py-10">
        {exportError && (
          <div
            role="alert"
            className="mb-6 px-4 py-3 text-xs bg-red-50 border border-red-200 text-red-900 rounded flex items-center justify-between gap-4 no-print"
          >
            <span>{exportError}</span>
            <button
              type="button"
              onClick={() => setExportError(null)}
              className="font-medium underline hover:no-underline shrink-0"
            >
              Dismiss
            </button>
          </div>
        )}
        {/* Document Export & Edition Utility Strip (Below Header) */}
        <div className="mb-10 pb-5 border-b border-parchment flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4 no-print">
          <div className="flex flex-wrap items-center gap-2 text-xs text-ink-muted font-sans">
            <span>{BOOK_META.edition}</span>
            <span aria-hidden="true">·</span>
            <span>300+ Page 6" × 9" Textbook Edition · Graphics &amp; Word Equation Editor (OMML)</span>
            <span aria-hidden="true">·</span>
            <span>Mr. Antosh Madappa Dyade¹*, Mrs. Maheshwari Antosh Dyade², Mr. Krishan Antosh Dyade³</span>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={handleExportMarkdown}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium bg-limestone border border-parchment text-ink rounded hover:bg-parchment/60 transition-colors whitespace-nowrap shrink-0"
            >
              <FileText className="w-3.5 h-3.5" />
              <span>Download Markdown (.md)</span>
            </button>
            <button
              type="button"
              onClick={handleCopyMarkdown}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium bg-limestone border border-parchment text-ink rounded hover:bg-parchment/60 transition-colors whitespace-nowrap shrink-0"
            >
              {copiedMd ? <Check className="w-3.5 h-3.5 text-forest" /> : <Copy className="w-3.5 h-3.5" />}
              <span>{copiedMd ? 'Copied Full Markdown' : 'Copy Full Markdown'}</span>
            </button>
            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium bg-limestone border border-parchment text-ink rounded hover:bg-parchment/60 transition-colors whitespace-nowrap shrink-0"
            >
              <Printer className="w-3.5 h-3.5" />
              <span>Print / PDF</span>
            </button>
          </div>
        </div>

        {/* VIEW 1: FRONT MATTER */}
        {activeView === 'front-matter' && (
          <div className="grid grid-cols-1 lg:grid-cols-[260px_minmax(0,1fr)] gap-12 items-start">
            <aside className="hidden lg:block sticky top-24 space-y-6 text-sm no-print">
              <div className="border-b border-parchment pb-3">
                <p className="text-xs uppercase tracking-widest text-ink-muted font-sans">
                  Front Matter Outline
                </p>
              </div>
              <ul className="space-y-2.5 text-ink-muted">
                <li><a href="#title-page" className="hover:text-lapis transition-colors">Cover &amp; Title Page</a></li>
                <li><a href="#copyright-page" className="hover:text-lapis transition-colors">Copyright &amp; Disclaimer</a></li>
                <li><a href="#declaration-page" className="hover:text-lapis transition-colors">Authors’ Declaration Statement</a></li>
                <li><a href="#dedication-page" className="hover:text-lapis transition-colors">Dedication</a></li>
                <li><a href="#acknowledgments-page" className="hover:text-lapis transition-colors">Acknowledgments</a></li>
                <li><a href="#authors-page" className="hover:text-lapis transition-colors">About the Authors</a></li>
                <li><a href="#preface-page" className="hover:text-lapis transition-colors">Preface</a></li>
                <li><a href="#primer-page" className="hover:text-lapis transition-colors">Zero-Prerequisite Primer</a></li>
                <li><a href="#toc-page" className="hover:text-lapis transition-colors">Complete Table of Contents</a></li>
              </ul>
              <div className="pt-4 border-t border-parchment space-y-2">
                <button
                  type="button"
                  onClick={() => navigateTo('chapters', 1)}
                  className="w-full px-4 py-2 text-xs font-medium bg-lapis text-white rounded hover:bg-lapis-hover transition-colors whitespace-nowrap"
                >
                  Begin Chapter 1 →
                </button>
                <button
                  type="button"
                  onClick={() => handleExportDocx('paperback')}
                  disabled={exportingDocx}
                  className="w-full px-4 py-2 text-xs font-medium bg-limestone border border-parchment text-ink rounded hover:bg-parchment/60 transition-colors whitespace-nowrap"
                >
                  {exportingDocxMode === 'paperback' ? 'Building Paperback…' : 'KDP Paperback (.docx)'}
                </button>
                <button
                  type="button"
                  onClick={() => handleExportDocx('hardcover')}
                  disabled={exportingDocx}
                  className="w-full px-4 py-2 text-xs font-medium bg-limestone border border-parchment text-ink rounded hover:bg-parchment/60 transition-colors whitespace-nowrap"
                >
                  {exportingDocxMode === 'hardcover' ? 'Building Hardcover…' : 'KDP Hardcover (.docx)'}
                </button>
                <button
                  type="button"
                  onClick={handleExportEpub}
                  disabled={exportingEpub}
                  className="w-full px-4 py-2 text-xs font-medium bg-paper border border-parchment text-ink rounded hover:bg-parchment/60 transition-colors whitespace-nowrap"
                >
                  {exportingEpub ? 'Generating .epub…' : 'Download Ready eBook (.epub)'}
                </button>
                <button
                  type="button"
                  onClick={() => navigateTo('covers')}
                  className="w-full px-4 py-2 text-xs font-medium bg-paper border border-parchment text-lapis rounded hover:bg-limestone transition-colors whitespace-nowrap"
                >
                  Book Covers Studio (4) →
                </button>
              </div>
            </aside>

            <article className="max-w-[72ch] space-y-14">
              {/* Hero Cover & Title Spread */}
              <section
                id="title-page"
                className="p-8 border border-parchment bg-limestone/40 rounded-lg grid grid-cols-1 md:grid-cols-[230px_minmax(0,1fr)] gap-8 items-stretch"
              >
                <div className="flex flex-col items-center justify-between gap-2.5 bg-paper border border-parchment rounded p-2">
                  <EditionCoverThumb
                    edition="docx"
                    dpi={84}
                    alt="Guardians of the Ledger First Edition 2026 Book Cover"
                    className="shadow-md"
                  />
                  <button
                    type="button"
                    onClick={() => navigateTo('covers')}
                    className="w-full py-1.5 text-[11px] font-medium text-lapis hover:underline transition-colors no-print whitespace-nowrap"
                  >
                    Open Cover Studio (4 Editions) →
                  </button>
                </div>

                <div className="flex flex-col justify-between space-y-4 py-2">
                  <div className="space-y-3">
                    <p className="text-xs uppercase tracking-[0.18em] text-lapis font-sans font-semibold">
                      {BOOK_META.edition} · {BOOK_META.publisher}
                    </p>
                    <h1 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-ink leading-tight">
                      {BOOK_META.title}
                    </h1>
                    <p className="font-display text-lg italic text-ink-muted">
                      {BOOK_META.subtitle}
                    </p>
                  </div>

                  <div className="pt-4 border-t border-parchment space-y-2.5">
                    <p className="text-xs uppercase tracking-widest text-ink-muted font-sans">Authors &amp; Affiliations</p>
                    <p className="text-base font-medium text-ink">
                      {BOOK_META.authors.join(' · ')}
                    </p>
                    <ul className="space-y-1 text-xs text-ink-muted leading-relaxed">
                      {BOOK_META.authorAffiliations.map((aff) => (
                        <li key={aff.marker}>
                          <strong className="text-ink">{aff.marker}</strong> {aff.role}, {aff.affiliation}
                          {aff.email ? ` (${aff.email})` : ''}
                        </li>
                      ))}
                    </ul>
                    <p className="text-sm text-ink-muted leading-relaxed pt-1">
                      {BOOK_META.targetAudience}
                    </p>
                  </div>
                </div>
              </section>

              {/* Copyright Page */}
              <section id="copyright-page" className="space-y-4 pt-6 border-t border-parchment">
                <p className="text-xs uppercase tracking-widest text-ink-muted font-sans">
                  Publication Record
                </p>
                <h2 className="font-display text-2xl font-semibold text-ink">
                  Copyright &amp; Publisher Disclaimer Page
                </h2>
                <RichProse content={FRONT_MATTER_EXTENDED.copyright} />
                <p className="text-sm font-mono text-ink-muted tabular-nums">
                  Edition Record: {BOOK_META.isbn}
                </p>
              </section>

              {/* Authors' Declaration Statement */}
              <section id="declaration-page" className="space-y-4 pt-6 border-t border-parchment">
                <p className="text-xs uppercase tracking-widest text-lapis font-sans font-semibold">
                  Formal Academic &amp; Publishing Declaration
                </p>
                <h2 className="font-display text-2xl font-semibold text-ink">
                  Authors’ Declaration Statement
                </h2>
                <div className="p-6 bg-limestone/50 border border-parchment rounded-lg">
                  <RichProse content={FRONT_MATTER_EXTENDED.declaration} />
                </div>
              </section>

              {/* Dedication */}
              <section id="dedication-page" className="space-y-4 pt-6 border-t border-parchment">
                <h2 className="font-display text-2xl font-semibold text-ink">Dedication</h2>
                <blockquote className="py-6 px-4 border-y border-parchment text-center font-display text-lg text-ink space-y-3 bg-limestone/30 rounded">
                  <p className="italic text-ink-muted">In Loving Memory of My Beloved Father,</p>
                  <p className="text-2xl font-semibold text-ink">
                    Late Shri Mahadappa Kallappa Dyade
                  </p>
                  <p className="text-sm italic text-ink-muted">
                    (Forever Remembered, Forever Guided by Your Light)
                  </p>
                  <p className="text-base text-ink pt-2 max-w-[58ch] mx-auto leading-relaxed">
                    Though he is no longer with us in person, his wisdom, integrity, quiet strength, sacrifices, and unwavering belief in the transformative power of education live on in every page of this book.
                  </p>
                  <p className="text-sm text-ink-muted max-w-[58ch] mx-auto leading-relaxed">
                    We also dedicate this work to curious beginners, school and university students, and lifelong learners everywhere who dare to ask how mathematical truth and artificial intelligence can keep open digital communities safe.
                  </p>
                </blockquote>
              </section>

              {/* Acknowledgments */}
              <section id="acknowledgments-page" className="space-y-4 pt-6 border-t border-parchment">
                <h2 className="font-display text-2xl font-semibold text-ink">Acknowledgments</h2>
                <RichProse content={FRONT_MATTER_EXTENDED.acknowledgments} />
              </section>

              {/* About the Authors */}
              <section id="authors-page" className="space-y-6 pt-6 border-t border-parchment">
                <h2 className="font-display text-2xl font-semibold text-ink">About the Authors</h2>
                <div className="space-y-6">
                  {FRONT_MATTER_EXTENDED.authors.map((author) => (
                    <div key={author.name} className="p-5 bg-limestone/35 border border-parchment rounded-md space-y-1.5">
                      <h3 className="font-display text-lg font-semibold text-ink">{author.name}</h3>
                      <p className="text-xs font-medium text-lapis">{author.affiliation}</p>
                      <p className="text-[15.5px] leading-relaxed text-ink text-justify pt-1">{author.bio}</p>
                    </div>
                  ))}
                </div>
              </section>

              {/* Preface */}
              <section id="preface-page" className="space-y-5 pt-6 border-t border-parchment">
                <h2 className="font-display text-2xl font-semibold text-ink">Preface</h2>
                <h3 className="font-display text-lg font-semibold text-ink">Why This Book Was Written</h3>
                <RichProse dropCap content={FRONT_MATTER_EXTENDED.preface} />
              </section>

              {/* Zero-Prerequisite Primer */}
              <section id="primer-page" className="space-y-5 pt-6 border-t border-parchment">
                <h2 className="font-display text-2xl font-semibold text-ink">
                  {FRONT_MATTER_EXTENDED.primerTitle}
                </h2>
                <div className="p-6 bg-limestone/50 border border-parchment rounded-lg">
                  <RichProse content={FRONT_MATTER_EXTENDED.primerBody} />
                </div>
              </section>

              {/* Detailed Table of Contents */}
              <section id="toc-page" className="space-y-6 pt-6 border-t border-parchment">
                <div className="flex items-baseline justify-between gap-4">
                  <h2 className="font-display text-2xl font-semibold text-ink">
                    Complete Table of Contents
                  </h2>
                  <span className="text-xs text-ink-muted font-sans">10 Chapters · Appendices A–B · {GLOSSARY_TERMS.length} Glossary Terms</span>
                </div>

                <div className="space-y-6">
                  {TABLE_OF_CONTENTS.map((entry, idx) => {
                    const chMatch = entry.number.match(/^Chapter (\d+)$/);
                    const chNum = chMatch ? Number(chMatch[1]) : null;
                    return (
                      <div
                        key={idx}
                        className={`pb-4 ${
                          entry.part
                            ? 'pt-4 border-t border-parchment'
                            : 'pl-4 border-b border-parchment/60'
                        }`}
                      >
                        <div className="flex flex-wrap items-baseline justify-between gap-2">
                          <h3
                            className={`font-display font-semibold ${
                              entry.part ? 'text-lg text-lapis' : 'text-base text-ink'
                            }`}
                          >
                            {entry.number}: {entry.title}
                          </h3>
                          {chNum !== null && (
                            <button
                              type="button"
                              onClick={() => navigateTo('chapters', chNum)}
                              className="text-xs font-medium text-lapis hover:underline no-print whitespace-nowrap"
                            >
                              Read Chapter {chNum} →
                            </button>
                          )}
                          {entry.number === 'Back Matter' && (
                            <button
                              type="button"
                              onClick={() => navigateTo('appendix-a')}
                              className="text-xs font-medium text-lapis hover:underline no-print whitespace-nowrap"
                            >
                              Open Appendices →
                            </button>
                          )}
                        </div>
                        {entry.part && (
                          <p className="text-xs text-ink-muted mt-0.5">{entry.part}</p>
                        )}
                        {entry.sections.length > 0 && (
                          <ul className="mt-2 space-y-1 text-sm text-ink-muted pl-4">
                            {entry.sections.map((sec, sIdx) => (
                              <li key={sIdx}>{sec}</li>
                            ))}
                          </ul>
                        )}
                      </div>
                    );
                  })}
                </div>
              </section>
            </article>
          </div>
        )}

        {/* VIEW 2: ALL 10 CHAPTERS */}
        {activeView === 'chapters' && (
          <div className="space-y-8">
            {/* Chapter Selector Bar */}
            <div className="flex flex-wrap items-center gap-1.5 p-1.5 bg-limestone border border-parchment rounded-lg no-print">
              {ALL_CHAPTERS.map((ch) => (
                <button
                  key={ch.chapterNumber}
                  type="button"
                  onClick={() => {
                    setActiveChapterNum(ch.chapterNumber);
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className={`px-3 py-1.5 text-xs font-medium rounded transition-colors whitespace-nowrap shrink-0 tabular-nums ${
                    activeChapterNum === ch.chapterNumber
                      ? 'bg-lapis text-white'
                      : 'text-ink-muted hover:text-ink'
                  }`}
                >
                  Ch {ch.chapterNumber}
                </button>
              ))}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-[260px_minmax(0,1fr)] gap-12 items-start">
              <aside className="hidden lg:block sticky top-24 space-y-5 text-sm no-print">
                <div className="border-b border-parchment pb-3">
                  <p className="text-xs uppercase tracking-widest text-ink-muted font-sans">
                    Chapter {currentChapter.chapterNumber} Outline
                  </p>
                </div>
                <ul className="space-y-2 text-ink-muted text-xs leading-relaxed">
                  <li><a href="#ch-objectives" className="hover:text-lapis">Learning Objectives</a></li>
                  <li><a href="#ch-analogy" className="hover:text-lapis">Everyday Analogy</a></li>
                  {currentChapter.sections.map((s) => (
                    <li key={s.id}>
                      <a href={`#${s.id}`} className="hover:text-lapis">{s.heading}</a>
                    </li>
                  ))}
                  {currentChapter.chapterNumber === 1 && (
                    <li><a href="#ch1-sandbox" className="hover:text-lapis font-medium text-lapis">Interactive Sandbox</a></li>
                  )}
                  {(currentChapter.graphics.length > 0 ||
                    currentChapter.diagrams.length > 0 ||
                    SYNTHETIC_CHAPTER_CHARTS.some((c) => c.chapterNumber === currentChapter.chapterNumber)) && (
                    <li><a href="#ch-figures" className="hover:text-lapis">Visual Figures</a></li>
                  )}
                  {currentChapter.equations.length > 0 && (
                    <li><a href="#ch-math" className="hover:text-lapis">Mathematical Equations</a></li>
                  )}
                  <li><a href="#ch-papers" className="hover:text-lapis">Key Research Papers</a></li>
                  <li><a href="#ch-casestudy" className="hover:text-lapis">Case Study</a></li>
                  <li><a href="#ch-review" className="hover:text-lapis">Review Questions</a></li>
                </ul>
              </aside>

              <article className="max-w-[70ch] space-y-12">
                <header className="space-y-3 pb-6 border-b border-parchment">
                  <p className="text-xs uppercase tracking-widest text-lapis font-sans font-semibold">
                    {currentChapter.partLabel}
                  </p>
                  <h1 className="font-display text-3xl sm:text-4xl font-semibold text-ink leading-tight">
                    {currentChapter.title}
                  </h1>
                  <p className="text-base italic text-ink-muted">
                    {currentChapter.subtitle}
                  </p>
                </header>

                {/* Learning Objectives */}
                <section id="ch-objectives" className="p-6 bg-limestone/60 border border-parchment rounded-lg space-y-3">
                  <h2 className="font-display text-xl font-semibold text-ink">
                    Chapter Learning Objectives
                  </h2>
                  <ul className="list-disc pl-5 space-y-1.5 text-[15px] leading-relaxed text-ink text-justify">
                    {currentChapter.learningObjectives.map((obj, idx) => (
                      <li key={idx}>{obj}</li>
                    ))}
                  </ul>
                </section>

                {/* Everyday Analogy */}
                <section id="ch-analogy" className="space-y-4">
                  <h2 className="font-display text-2xl font-semibold text-ink">
                    Everyday Analogy Introduction
                  </h2>
                  <RichProse content={currentChapter.analogyIntro} dropCap />
                </section>

                {/* Technical Sections */}
                <div className="space-y-10">
                  {currentChapter.sections.map((section) => (
                    <section key={section.id} id={section.id} className="space-y-6 pt-6 border-t border-parchment">
                      <h2 className="font-display text-2xl font-semibold text-ink">
                        {section.heading}
                      </h2>
                      {section.subsections.map((sub, sIdx) => (
                        <div key={sIdx} className="space-y-3">
                          <h3 className="font-display text-lg font-semibold text-ink">
                            {sub.heading}
                          </h3>
                          <RichProse content={sub.body} />
                        </div>
                      ))}
                    </section>
                  ))}
                </div>

                {/* Interactive Sandbox on Chapter 1 */}
                {currentChapter.chapterNumber === 1 && (
                  <div id="ch1-sandbox" className="no-print">
                    <InteractiveLedgerLab />
                  </div>
                )}

                {/* High-Res Graphics, Analytical Charts & ASCII/Mermaid Figures */}
                {(currentChapter.graphics.length > 0 ||
                  currentChapter.diagrams.length > 0 ||
                  SYNTHETIC_CHAPTER_CHARTS.some((c) => c.chapterNumber === currentChapter.chapterNumber)) && (
                  <section id="ch-figures" className="space-y-6 pt-6 border-t border-parchment">
                    <h2 className="font-display text-2xl font-semibold text-ink">
                      Visual Figures &amp; Architecture Diagrams
                    </h2>
                    {currentChapter.graphics.map((g) => (
                      <GraphicFigureCard key={g.id} figure={g} />
                    ))}
                    <GeneratedChartCard chapterNumber={currentChapter.chapterNumber} />
                    {currentChapter.diagrams.map((d) => (
                      <MarkdownDiagramBlock key={d.id} figure={d} />
                    ))}
                  </section>
                )}

                {/* Mathematical Expressions (KaTeX + Native Word Equation Editor) */}
                {currentChapter.equations.length > 0 && (
                  <section id="ch-math" className="space-y-6 pt-6 border-t border-parchment">
                    <h2 className="font-display text-2xl font-semibold text-ink">
                      Mathematical Expressions &amp; Numerical Intuition
                    </h2>
                    {currentChapter.equations.map((eq) => (
                      <MathEquationBox key={eq.id} equation={eq} />
                    ))}
                  </section>
                )}

                {/* Key Research Papers */}
                <section id="ch-papers" className="space-y-5 pt-6 border-t border-parchment">
                  <h2 className="font-display text-2xl font-semibold text-ink">
                    Key Peer-Reviewed Research Papers
                  </h2>
                  <div className="space-y-4">
                    {currentChapter.paperSummaries.map((paper, idx) => (
                      <div key={idx} className="p-5 bg-paper border border-parchment rounded-md space-y-2">
                        <div className="text-xs font-sans text-ink-muted">
                          {paper.citation} · {paper.venue}
                        </div>
                        <h3 className="font-display text-lg font-semibold text-ink">
                          {paper.title}
                        </h3>
                        <p className="text-sm text-ink-muted leading-relaxed text-justify">
                          <strong className="text-ink">Problem:</strong> {paper.problem}{' '}
                          <strong className="text-ink">Method:</strong> {paper.method}{' '}
                          <strong className="text-ink">Results:</strong> {paper.results}
                        </p>
                      </div>
                    ))}
                  </div>
                </section>

                {/* Case Study */}
                <section id="ch-casestudy" className="space-y-4 pt-6 border-t border-parchment">
                  <h2 className="font-display text-2xl font-semibold text-ink">
                    {currentChapter.caseStudy.title}
                  </h2>
                  <div className="p-6 bg-limestone/50 border border-parchment rounded-lg">
                    <RichProse content={currentChapter.caseStudy.narrative} />
                  </div>
                </section>

                {/* Key Takeaways */}
                <section className="space-y-4 pt-6 border-t border-parchment">
                  <h2 className="font-display text-2xl font-semibold text-ink">
                    Chapter Summary &amp; Key Takeaways
                  </h2>
                  <ul className="list-disc pl-5 space-y-2 text-[16px] leading-relaxed text-ink text-justify">
                    {currentChapter.takeaways.map((item, idx) => (
                      <li key={idx}>{renderInlineProse(item)}</li>
                    ))}
                  </ul>
                </section>

                {/* Review Questions */}
                <section id="ch-review" className="space-y-5 pt-6 border-t border-parchment">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <h2 className="font-display text-2xl font-semibold text-ink">
                      Review Questions &amp; Self-Study Answers
                    </h2>
                    <button
                      type="button"
                      onClick={toggleAllChapterAnswers}
                      className="px-3 py-1.5 text-xs font-medium border border-parchment bg-limestone text-ink rounded hover:bg-parchment/60 transition-colors no-print"
                    >
                      {allCurrentRevealed ? 'Hide All Answers' : 'Reveal All Answers'}
                    </button>
                  </div>

                  <div className="space-y-3">
                    {currentChapter.reviewQuestions.map((qa) => {
                      const key = `${currentChapter.chapterNumber}-${qa.number}`;
                      const open = !!revealedAnswers[key];
                      return (
                        <div key={qa.number} className="p-4 border border-parchment bg-paper rounded-md space-y-2">
                          <div className="flex items-start justify-between gap-4">
                            <p className="text-[15px] font-medium text-ink leading-relaxed">
                              <span className="font-mono text-xs text-lapis mr-2 tabular-nums">
                                Q{qa.number}.
                              </span>
                              {renderInlineProse(qa.question)}
                            </p>
                            <button
                              type="button"
                              onClick={() =>
                                setRevealedAnswers((prev) => ({
                                  ...prev,
                                  [key]: !prev[key],
                                }))
                              }
                              className="inline-flex items-center gap-1 px-2.5 py-1 text-xs text-lapis hover:underline whitespace-nowrap shrink-0 no-print"
                            >
                              <span>{open ? 'Hide' : 'Answer'}</span>
                              {open ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
                            </button>
                          </div>
                          {open && (
                            <div className="pt-2 border-t border-parchment/70 text-sm text-ink-muted leading-relaxed">
                              <strong className="text-forest">Answer: </strong>
                              {renderInlineProse(qa.answer)}
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </section>

                {/* References & Next/Prev Footer */}
                <section className="space-y-4 pt-6 border-t border-parchment">
                  <h2 className="font-display text-2xl font-semibold text-ink">
                    Chapter {currentChapter.chapterNumber} References
                  </h2>
                  <ol className="list-decimal pl-6 space-y-1.5 text-sm leading-relaxed text-ink-muted">
                    {currentChapter.references.map((ref, idx) => (
                      <li key={idx}>{renderInlineProse(ref)}</li>
                    ))}
                  </ol>

                  <div className="pt-6 flex items-center justify-between gap-4 border-t border-parchment no-print">
                    <button
                      type="button"
                      disabled={currentChapter.chapterNumber === 1}
                      onClick={() => navigateTo('chapters', currentChapter.chapterNumber - 1)}
                      className="px-4 py-2 text-xs font-medium bg-limestone border border-parchment rounded text-ink disabled:opacity-40 hover:bg-parchment/60 transition-colors"
                    >
                      ← Previous Chapter
                    </button>
                    {currentChapter.chapterNumber < ALL_CHAPTERS.length ? (
                      <button
                        type="button"
                        onClick={() => navigateTo('chapters', currentChapter.chapterNumber + 1)}
                        className="px-4 py-2 text-xs font-medium bg-lapis text-white rounded hover:bg-lapis-hover transition-colors"
                      >
                        Next: Chapter {currentChapter.chapterNumber + 1} →
                      </button>
                    ) : (
                      <button
                        type="button"
                        onClick={() => navigateTo('appendix-a')}
                        className="px-4 py-2 text-xs font-medium bg-lapis text-white rounded hover:bg-lapis-hover transition-colors"
                      >
                        Continue to Appendix A →
                      </button>
                    )}
                  </div>
                </section>
              </article>
            </div>
          </div>
        )}

        {/* VIEW 2B: KDP BOOK COVER STUDIO (4 EDITIONS) */}
        {activeView === 'covers' && (
          <CoverStudio
            onError={setExportError}
            onExportBookDocx={handleExportDocx}
            onExportBookEpub={handleExportEpub}
          />
        )}

        {/* VIEW 3: APPENDIX A (54 RESEARCH PAPERS) */}
        {activeView === 'appendix-a' && (
          <section className="space-y-8">
            <header className="max-w-3xl space-y-3 pb-6 border-b border-parchment">
              <p className="text-xs uppercase tracking-widest text-lapis font-sans font-semibold">
                Back Matter · Appendix A
              </p>
              <h1 className="font-display text-3xl sm:text-4xl font-semibold text-ink">
                Master Compendium of 54 Seminal Research Papers
              </h1>
              <p className="text-[16px] leading-relaxed text-ink-muted">
                A curated, peer-reviewed index spanning IEEE, ACM, Springer, Elsevier, USENIX, IJCAI, and NeurIPS milestones in Bitcoin, Ethereum, Smart Contract, and DeFi anomaly detection.
              </p>
            </header>

            <div className="p-6 bg-limestone/45 border border-parchment rounded-lg space-y-4">
              <h2 className="font-display text-xl font-semibold text-ink">
                {APPENDIX_A_BEGINNER_GUIDE.title}
              </h2>
              <RichProse content={APPENDIX_A_BEGINNER_GUIDE.intro} />
              <ol className="list-decimal pl-5 space-y-1.5 text-sm text-ink">
                {APPENDIX_A_BEGINNER_GUIDE.readingMethod.map((step, idx) => (
                  <li key={idx}>{step}</li>
                ))}
              </ol>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3 pt-2">
                {APPENDIX_A_BEGINNER_GUIDE.researchWaves.map((w, idx) => (
                  <div key={idx} className="p-3.5 bg-paper border border-parchment rounded text-xs space-y-1">
                    <div className="font-semibold text-lapis">{w.wave}</div>
                    <p className="text-ink-muted leading-relaxed">{w.summary}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 no-print">
              <div className="flex flex-wrap items-center gap-1 p-1 bg-limestone border border-parchment rounded-md">
                {(['All', 'Bitcoin', 'Ethereum', 'Smart Contracts', 'DeFi', 'Multi-Chain'] as PlatformFilter[]).map(
                  (plat) => (
                    <button
                      key={plat}
                      type="button"
                      onClick={() => setPlatformFilter(plat)}
                      className={`px-3 py-1.5 text-xs font-medium rounded transition-colors whitespace-nowrap shrink-0 ${
                        platformFilter === plat
                          ? 'bg-lapis text-white'
                          : 'text-ink-muted hover:text-ink'
                      }`}
                    >
                      {plat}
                    </button>
                  )
                )}
              </div>

              <div className="relative w-full md:w-80">
                <Search className="w-4 h-4 text-ink-muted absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="search"
                  value={paperSearch}
                  onChange={(e) => setPaperSearch(e.target.value)}
                  placeholder="Search title, author, GNN, Elliptic..."
                  aria-label="Search research papers"
                  className="w-full pl-9 pr-3 py-2 text-xs bg-paper border border-parchment rounded-md text-ink focus:outline-none focus:border-lapis"
                />
              </div>
            </div>

            <p className="text-xs text-ink-muted font-mono tabular-nums">
              Showing {filteredPapers.length} of {APPENDIX_A_PAPERS.length} peer-reviewed publications
            </p>

            <div className="overflow-x-auto border border-parchment rounded-lg bg-paper">
              <table className="w-full text-left border-collapse text-sm">
                <thead>
                  <tr className="bg-limestone border-b border-parchment text-xs font-sans text-ink">
                    <th className="py-3 px-4 font-semibold w-12 tabular-nums">#</th>
                    <th className="py-3 px-4 font-semibold min-w-[240px]">Paper Title &amp; Authors</th>
                    <th className="py-3 px-4 font-semibold whitespace-nowrap">Platform</th>
                    <th className="py-3 px-4 font-semibold min-w-[180px]">AI / ML Technique</th>
                    <th className="py-3 px-4 font-semibold min-w-[160px]">Dataset</th>
                    <th className="py-3 px-4 font-semibold min-w-[260px]">Key Findings</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-parchment">
                  {filteredPapers.map((p) => (
                    <tr key={p.id} className="hover:bg-limestone/40 align-top">
                      <td className="py-3.5 px-4 font-mono text-xs text-ink-muted tabular-nums">
                        {String(p.id).padStart(2, '0')}
                      </td>
                      <td className="py-3.5 px-4">
                        <div className="font-medium text-ink leading-snug">{p.title}</div>
                        <div className="text-xs text-ink-muted mt-1">
                          {p.authorsYear} · {p.venue}
                        </div>
                      </td>
                      <td className="py-3.5 px-4 text-xs font-medium text-lapis whitespace-nowrap">
                        {p.platform}
                      </td>
                      <td className="py-3.5 px-4 text-xs text-ink leading-relaxed">{p.technique}</td>
                      <td className="py-3.5 px-4 text-xs text-ink-muted leading-relaxed">{p.dataset}</td>
                      <td className="py-3.5 px-4 text-xs text-ink-muted leading-relaxed">{p.keyFindings}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        )}

        {/* VIEW 4: CODE SECTION (PYTHON DOCX + EPUB BUILDER + APPENDIX B ANOMALY LAB) */}
        {activeView === 'code-section' && (
          <section className="max-w-5xl space-y-8">
            <header className="space-y-3 pb-6 border-b border-parchment">
              <p className="text-xs uppercase tracking-widest text-lapis font-sans font-semibold">
                Code Section · KDP Paperback, KDP Hardcover &amp; Kindle EPUB Builders
              </p>
              <h1 className="font-display text-3xl sm:text-4xl font-semibold text-ink">
                Submission-Ready Paperback, Hardcover &amp; eBook Generator
              </h1>
              <p className="text-[16px] leading-relaxed text-ink-muted text-justify">
                Download upload-ready files compliant with strict 6&quot; × 9&quot; KDP print interior formatting rules for both <strong>KDP Paperback (.docx)</strong> and <strong>KDP Hardcover (.docx)</strong>, plus <strong>Kindle eBook (.docx / .epub)</strong>—or run <code className="font-mono text-sm text-lapis">generate_guardians_book.py</code> locally. Every book interior keeps clean Roman/Arabic mirror pagination, justified typography, recognized Word Title &amp; Heading hierarchy, clickable TOC, safe-margin 300-DPI graphics, and editable Word Equation Editor math—with zero uploading instructions inside the book.
              </p>
            </header>

            <div className="p-5 bg-limestone/45 border border-parchment rounded-lg space-y-3">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h2 className="font-display text-lg font-semibold text-ink">
                  Strict KDP Paperback, Hardcover &amp; eBook Pre-Flight Rules
                </h2>
                <span className="font-mono text-xs text-forest font-semibold">
                  6&quot; × 9&quot; No Bleed · Mirror Margins · EPUB 3
                </span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 text-xs">
                <div className="p-3 bg-paper border border-parchment rounded space-y-1">
                  <div className="font-semibold text-ink">KDP Paperback (24–828 pp)</div>
                  <p className="text-ink-muted">6&quot; × 9&quot; No Bleed, <code className="font-mono">w:mirrorMargins</code>, <strong>1.00&quot;</strong> inside spine (0.75&quot; + 0.25&quot; gutter), 0.625&quot; outer, 0.75&quot; top/bottom, 4.375&quot; column.</p>
                </div>
                <div className="p-3 bg-paper border border-parchment rounded space-y-1">
                  <div className="font-semibold text-ink">KDP Hardcover (75–550 pp)</div>
                  <p className="text-ink-muted">6&quot; × 9&quot; Case-Laminate No Bleed, <code className="font-mono">w:mirrorMargins</code>, <strong>1.05&quot;</strong> inside spine (0.75&quot; + 0.30&quot; gutter), 0.625&quot; outer, 4.325&quot; column.</p>
                </div>
                <div className="p-3 bg-paper border border-parchment rounded space-y-1">
                  <div className="font-semibold text-ink">3-Section Numbering &amp; Widow Control</div>
                  <p className="text-ink-muted">Sec 1 unnumbered &rarr; Sec 2 Roman (i, ii…) &rarr; Sec 3 Arabic restarting at 1; odd/even running headers &amp; <code className="font-mono">widowControl</code> enabled.</p>
                </div>
                <div className="p-3 bg-paper border border-parchment rounded space-y-1">
                  <div className="font-semibold text-ink">Title Style &amp; Direct Clickable TOC</div>
                  <p className="text-ink-muted">Native Word <code className="font-mono">Title</code> style, <code className="font-mono">Heading 1/2</code> outline levels, and direct hyperlinked <code className="font-mono">TOC1/TOC2</code> entries with <code className="font-mono">PAGEREF</code> dot leaders.</p>
                </div>
                <div className="p-3 bg-paper border border-parchment rounded space-y-1">
                  <div className="font-semibold text-ink">Safe-Width Graphics &amp; OMML Math</div>
                  <p className="text-ink-muted">All 300-DPI figures constrained to &le;4.125&quot; (PB) / &le;4.04&quot; (HC), fixed-width <code className="font-mono">cantSplit</code> tables, and native Word <code className="font-mono">m:oMath</code> formulas.</p>
                </div>
                <div className="p-3 bg-paper border border-parchment rounded space-y-1">
                  <div className="font-semibold text-ink">Justified &amp; Zero Upload Leakage</div>
                  <p className="text-ink-muted">Edge-to-edge justification across all <code className="font-mono">.docx</code> and <code className="font-mono">.epub</code> files; KDP upload guidance stays separated in Publish Guide.</p>
                </div>
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-4 no-print">
              <div className="flex flex-wrap items-center gap-1 p-1 bg-limestone border border-parchment rounded-md">
                <button
                  type="button"
                  onClick={() => setCodeTab('docx-generator')}
                  className={`px-3 py-1.5 text-xs font-medium rounded transition-colors whitespace-nowrap shrink-0 ${
                    codeTab === 'docx-generator'
                      ? 'bg-lapis text-white'
                      : 'text-ink-muted hover:text-ink'
                  }`}
                >
                  1. Complete Book .docx &amp; .epub Builder
                </button>
                <button
                  type="button"
                  onClick={() => setCodeTab('anomaly-lab')}
                  className={`px-3 py-1.5 text-xs font-medium rounded transition-colors whitespace-nowrap shrink-0 ${
                    codeTab === 'anomaly-lab'
                      ? 'bg-lapis text-white'
                      : 'text-ink-muted hover:text-ink'
                  }`}
                >
                  2. Appendix B: Isolation Forest &amp; LOF Lab
                </button>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={() => handleExportDocx('paperback')}
                  disabled={exportingDocx}
                  className="inline-flex items-center gap-2 px-4 py-2 text-xs font-medium bg-lapis text-white rounded hover:bg-lapis-hover disabled:opacity-60 transition-colors whitespace-nowrap shrink-0"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>{exportingDocxMode === 'paperback' ? 'Building Paperback…' : 'Download KDP Paperback (.docx)'}</span>
                </button>
                <button
                  type="button"
                  onClick={() => handleExportDocx('hardcover')}
                  disabled={exportingDocx}
                  className="inline-flex items-center gap-2 px-4 py-2 text-xs font-medium bg-ink text-paper rounded hover:opacity-90 disabled:opacity-60 transition-colors whitespace-nowrap shrink-0"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>{exportingDocxMode === 'hardcover' ? 'Building Hardcover…' : 'Download KDP Hardcover (.docx)'}</span>
                </button>
                <button
                  type="button"
                  onClick={() => handleExportDocx('ebook')}
                  disabled={exportingDocx}
                  className="inline-flex items-center gap-2 px-4 py-2 text-xs font-medium bg-limestone border border-parchment text-ink rounded hover:bg-parchment/60 disabled:opacity-60 transition-colors whitespace-nowrap shrink-0"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>{exportingDocxMode === 'ebook' ? 'Building eBook…' : 'Download eBook (.docx)'}</span>
                </button>
                <button
                  type="button"
                  onClick={handleExportEpub}
                  disabled={exportingEpub}
                  className="inline-flex items-center gap-2 px-4 py-2 text-xs font-medium bg-forest text-white rounded hover:opacity-90 disabled:opacity-60 transition-colors whitespace-nowrap shrink-0"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>{exportingEpub ? 'Building .epub…' : 'Download Ready eBook (.epub)'}</span>
                </button>
                <button
                  type="button"
                  onClick={() => navigateTo('covers')}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium bg-paper border border-parchment text-lapis rounded hover:bg-limestone transition-colors whitespace-nowrap shrink-0"
                >
                  <span>Download 4 KDP Covers →</span>
                </button>
              </div>
            </div>

            {codeTab === 'anomaly-lab' && (
              <div className="space-y-6">
                <div className="p-5 bg-limestone/40 border border-parchment rounded-lg space-y-4">
                  <h2 className="font-display text-lg font-semibold text-ink">
                    {APPENDIX_B_SETUP_GUIDE.title}
                  </h2>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {APPENDIX_B_SETUP_GUIDE.methods.map((m, idx) => (
                      <div key={idx} className="p-4 bg-paper border border-parchment rounded space-y-2">
                        <h3 className="font-display text-sm font-semibold text-lapis">{m.name}</h3>
                        <ol className="list-decimal pl-4 space-y-1 text-xs text-ink-muted">
                          {m.steps.map((s, sIdx) => (
                            <li key={sIdx}>{s}</li>
                          ))}
                        </ol>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {APPENDIX_B_WALKTHROUGH_STEPS.map((item, idx) => (
                    <div key={idx} className="p-4 bg-limestone/50 border border-parchment rounded-md space-y-1.5">
                      <h2 className="font-display text-sm font-semibold text-ink">{item.step}</h2>
                      <p className="text-xs leading-relaxed text-ink-muted">{item.explanation}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            <div className="border border-parchment rounded-lg overflow-hidden bg-paper">
              <div className="px-5 py-3 bg-limestone border-b border-parchment flex flex-wrap items-center justify-between gap-4">
                <span className="font-mono text-xs text-ink">
                  {activeScriptFilename} · Python 3.10+
                </span>
                <div className="flex items-center gap-2 no-print">
                  <button
                    type="button"
                    onClick={() =>
                      downloadTextFile(
                        activeScriptFilename,
                        activeScriptContent,
                        'text/x-python;charset=utf-8'
                      )
                    }
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium bg-paper border border-parchment text-ink rounded hover:bg-parchment/60 transition-colors whitespace-nowrap shrink-0"
                  >
                    <Download className="w-3.5 h-3.5" />
                    <span>Download .py</span>
                  </button>
                  <button
                    type="button"
                    onClick={handleCopyScript}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium bg-lapis text-white rounded hover:bg-lapis-hover transition-colors whitespace-nowrap shrink-0"
                  >
                    {copiedCode ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                    <span>{copiedCode ? 'Copied Script' : 'Copy Code'}</span>
                  </button>
                </div>
              </div>
              <pre className="p-5 overflow-x-auto font-mono text-xs leading-relaxed text-ink">
                <code>{activeScriptContent}</code>
              </pre>
            </div>

            {codeTab === 'anomaly-lab' && (
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <div className="p-5 bg-limestone/45 border border-parchment rounded-lg space-y-3">
                  <h2 className="font-display text-lg font-semibold text-ink">
                    Expected Terminal Output Walkthrough
                  </h2>
                  <RichProse content={APPENDIX_B_SETUP_GUIDE.expectedOutputWalkthrough} />
                </div>
                <div className="p-5 bg-limestone/45 border border-parchment rounded-lg space-y-3">
                  <h2 className="font-display text-lg font-semibold text-ink">
                    5 Hands-On Student Exercises
                  </h2>
                  <ul className="space-y-2.5 text-sm text-ink-muted">
                    {APPENDIX_B_SETUP_GUIDE.studentExercises.map((ex, idx) => (
                      <li key={idx}>
                        <strong className="text-ink">{ex.exercise}: </strong>
                        {ex.prompt}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            )}
          </section>
        )}

        {/* VIEW 5: GLOSSARY & MASTER BIBLIOGRAPHY */}
        {activeView === 'glossary' && (
          <div className="max-w-4xl space-y-14">
            <section className="space-y-6">
              <header className="space-y-3 pb-6 border-b border-parchment">
                <p className="text-xs uppercase tracking-widest text-lapis font-sans font-semibold">
                  Back Matter · Reference Lexicon &amp; Bibliography
                </p>
                <h1 className="font-display text-3xl sm:text-4xl font-semibold text-ink">
                  Comprehensive Glossary of Terms (A–Z)
                </h1>
                <p className="text-[16px] leading-relaxed text-ink-muted">
                  Plain-English definitions for {GLOSSARY_TERMS.length} essential concepts across distributed ledgers, cryptography, graph theory, and machine learning anomaly detection.
                </p>
              </header>

              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 no-print">
                <div className="flex flex-wrap items-center gap-1">
                  {glossaryLetters.map((letter) => (
                    <button
                      key={letter}
                      type="button"
                      onClick={() => setGlossaryLetter(letter)}
                      className={`px-2.5 py-1 text-xs font-mono rounded transition-colors ${
                        glossaryLetter === letter
                          ? 'bg-lapis text-white'
                          : 'bg-limestone text-ink-muted hover:text-ink'
                      }`}
                    >
                      {letter}
                    </button>
                  ))}
                </div>

                <div className="relative w-full md:w-72">
                  <Search className="w-4 h-4 text-ink-muted absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    type="search"
                    value={glossarySearch}
                    onChange={(e) => setGlossarySearch(e.target.value)}
                    placeholder="Filter glossary terms..."
                    aria-label="Filter glossary terms"
                    className="w-full pl-9 pr-3 py-2 text-xs bg-paper border border-parchment rounded-md text-ink focus:outline-none focus:border-lapis"
                  />
                </div>
              </div>

              <dl className="divide-y divide-parchment border-t border-parchment">
                {filteredGlossary.map((item) => (
                  <div key={item.term} className="py-4 grid grid-cols-1 sm:grid-cols-[220px_minmax(0,1fr)] gap-2 sm:gap-6">
                    <dt className="font-display font-semibold text-base text-ink">
                      {item.term}
                    </dt>
                    <dd className="text-[15px] leading-relaxed text-ink-muted text-justify">
                      {renderInlineProse(item.definition)}
                    </dd>
                  </div>
                ))}
              </dl>
            </section>

            {/* Master Bibliography */}
            <section className="space-y-6 pt-8 border-t border-parchment">
              <h2 className="font-display text-2xl sm:text-3xl font-semibold text-ink">
                Master Bibliography
              </h2>
              <ol className="list-decimal pl-6 space-y-2.5 text-sm leading-relaxed text-ink-muted text-justify">
                {MASTER_BIBLIOGRAPHY.map((entry, idx) => (
                  <li key={idx}>{renderInlineProse(entry)}</li>
                ))}
              </ol>
            </section>
          </div>
        )}

        {/* VIEW 6: SEPARATE ZERO-COST PUBLISHING & UPLOAD COMPANION GUIDE (EXCLUDED FROM BOOK) */}
        {activeView === 'publishing' && (
          <div className="max-w-4xl space-y-10">
            <header className="space-y-3 pb-6 border-b border-parchment">
              <p className="text-xs uppercase tracking-widest text-lapis font-sans font-semibold">
                Separate Author Companion Guide · Excluded From Book Manuscript
              </p>
              <h1 className="font-display text-3xl sm:text-4xl font-semibold text-ink leading-tight">
                {AMAZON_KDP_PUBLISHING_GUIDE.title}
              </h1>
              <p className="text-[16px] leading-relaxed text-ink-muted text-justify">
                {AMAZON_KDP_PUBLISHING_GUIDE.subtitle}
              </p>
            </header>

            <section className="space-y-4">
              <RichProse content={AMAZON_KDP_PUBLISHING_GUIDE.overview} />
              <div className="flex flex-wrap items-center gap-3 pt-2 no-print">
                <button
                  type="button"
                  onClick={handleExportGuideDocx}
                  disabled={exportingGuide}
                  className="inline-flex items-center gap-2 px-4 py-2 text-xs font-medium bg-lapis text-white rounded hover:bg-lapis-hover disabled:opacity-60 transition-colors"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>{exportingGuide ? 'Generating Separate Guide .docx…' : 'Download Separate Publishing Guide (.docx)'}</span>
                </button>
                <button
                  type="button"
                  onClick={handleExportEpub}
                  disabled={exportingEpub}
                  className="inline-flex items-center gap-2 px-4 py-2 text-xs font-medium bg-forest text-white rounded hover:opacity-90 disabled:opacity-60 transition-colors"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>{exportingEpub ? 'Building Book .epub…' : 'Download Book eBook (.epub)'}</span>
                </button>
                <button
                  type="button"
                  onClick={async () => {
                    await navigator.clipboard.writeText(AMAZON_KDP_PUBLISHING_GUIDE.amazonListingBlurb);
                    setCopiedBlurb(true);
                    setTimeout(() => setCopiedBlurb(false), 2000);
                  }}
                  className="inline-flex items-center gap-2 px-4 py-2 text-xs font-medium bg-limestone border border-parchment text-ink rounded hover:bg-parchment/60 transition-colors"
                >
                  {copiedBlurb ? <Check className="w-3.5 h-3.5 text-forest" /> : <Copy className="w-3.5 h-3.5" />}
                  <span>{copiedBlurb ? 'Copied Amazon Description' : 'Copy Amazon Book Description'}</span>
                </button>
                <button
                  type="button"
                  onClick={() => navigateTo('covers')}
                  className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-medium bg-paper border border-parchment text-lapis rounded hover:bg-limestone transition-colors"
                >
                  <span>Download 4 KDP Covers →</span>
                </button>
              </div>
            </section>

            {/* $0 Cost Breakdown Table */}
            <section className="space-y-3">
              <h2 className="font-display text-2xl font-semibold text-ink">
                100% Zero Upfront Cost Verification
              </h2>
              <div className="overflow-x-auto border border-parchment rounded-lg bg-paper">
                <table className="w-full text-left border-collapse text-sm">
                  <thead>
                    <tr className="bg-limestone border-b border-parchment text-xs font-sans text-ink">
                      <th className="py-3 px-4 font-semibold">Publishing Step / Service</th>
                      <th className="py-3 px-4 font-semibold whitespace-nowrap">Upfront Cost</th>
                      <th className="py-3 px-4 font-semibold">How It Works</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-parchment">
                    {AMAZON_KDP_PUBLISHING_GUIDE.whyZeroCostTable.map((row, idx) => (
                      <tr key={idx} className="align-top">
                        <td className="py-3 px-4 font-medium text-ink">{row.item}</td>
                        <td className="py-3 px-4 font-mono text-xs font-semibold text-forest whitespace-nowrap">
                          {row.cost}
                        </td>
                        <td className="py-3 px-4 text-xs text-ink-muted leading-relaxed">{row.notes}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>

            {/* 5-Step Amazon KDP Walkthrough */}
            <section className="space-y-5">
              <h2 className="font-display text-2xl font-semibold text-ink">
                Step-by-Step Amazon KDP Launch Checklist
              </h2>
              <div className="space-y-4">
                {AMAZON_KDP_PUBLISHING_GUIDE.steps.map((step) => (
                  <div key={step.stepNumber} className="p-6 bg-limestone/45 border border-parchment rounded-lg space-y-3">
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <h3 className="font-display text-lg font-semibold text-ink">
                        Step {step.stepNumber}: {step.title}
                      </h3>
                      <span className="font-mono text-xs font-semibold text-forest">
                        Fee: {step.cost}
                      </span>
                    </div>
                    <p className="text-sm leading-relaxed text-ink-muted">{step.summary}</p>
                    <ul className="list-disc pl-5 space-y-1.5 text-sm text-ink">
                      {step.checklist.map((chk, cIdx) => (
                        <li key={cIdx}>{chk}</li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </section>

            {/* Print Specs & Extra Free Channels */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <section className="p-5 bg-paper border border-parchment rounded-lg space-y-3">
                <h2 className="font-display text-lg font-semibold text-ink">
                  Amazon KDP 6" × 9" Print Settings
                </h2>
                <dl className="space-y-2 text-xs">
                  {AMAZON_KDP_PUBLISHING_GUIDE.kdpPrintSpecs.map((sp, idx) => (
                    <div key={idx} className="pt-2 border-t border-parchment/60 first:border-t-0 first:pt-0">
                      <dt className="font-semibold text-ink">{sp.spec}</dt>
                      <dd className="text-ink-muted mt-0.5">{sp.value}</dd>
                    </div>
                  ))}
                </dl>
              </section>

              <section className="p-5 bg-paper border border-parchment rounded-lg space-y-3">
                <h2 className="font-display text-lg font-semibold text-ink">
                  Extra Free Global Channels ($0)
                </h2>
                <div className="space-y-3 text-xs">
                  {AMAZON_KDP_PUBLISHING_GUIDE.additionalFreeChannels.map((ch, idx) => (
                    <div key={idx} className="pt-2 border-t border-parchment/60 first:border-t-0 first:pt-0 space-y-1">
                      <div className="font-semibold text-lapis">
                        {ch.platform} · <span className="text-forest">{ch.cost}</span>
                      </div>
                      <p className="text-ink-muted leading-relaxed">{ch.benefit}</p>
                    </div>
                  ))}
                </div>
              </section>
            </div>
          </div>
        )}
      </main>

      {/* Quiet Editorial Footer */}
      <footer className="border-t border-parchment bg-limestone/40 py-6 px-6 no-print">
        <div className="max-w-[1440px] mx-auto flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-ink-muted">
          <span>
            © 2026 Mr. Antosh Madappa Dyade¹*, Mrs. Maheshwari Antosh Dyade², &amp; Mr. Krishan Antosh Dyade³
          </span>
          <span>
            Guardians of the Ledger · Complete 10-Chapter Edition
          </span>
        </div>
      </footer>
    </div>
  );
}
