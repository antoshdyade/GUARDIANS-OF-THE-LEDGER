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
  BookOpen,
} from 'lucide-react';
import { BOOK_META, TABLE_OF_CONTENTS } from './data/frontMatter';
import { ALL_CHAPTERS } from './data/allChapters';
import { BOOK_IMAGES } from './data/bookTypes';
import { APPENDIX_A_PAPERS, type ResearchPaperRow } from './data/appendixPapers';
import { APPENDIX_B_PYTHON_CODE, APPENDIX_B_WALKTHROUGH_STEPS } from './data/appendixCode';
import { PYTHON_DOCX_GENERATOR_SCRIPT } from './data/pythonDocxCode';
import { GLOSSARY_TERMS, MASTER_BIBLIOGRAPHY } from './data/glossaryAndBib';
import {
  buildFullManuscriptMarkdown,
  downloadTextFile,
  triggerBlobDownload,
} from './utils/manuscriptBuilder';
import { generateCompleteBookDocx } from './utils/docxExporter';
import InteractiveLedgerLab from './components/InteractiveLedgerLab';
import MarkdownDiagramBlock from './components/MarkdownDiagramBlock';
import GraphicFigureCard from './components/GraphicFigureCard';
import GeneratedChartCard from './components/GeneratedChartCard';
import MathEquationBox from './components/MathEquationBox';
import RichProse, { renderInlineProse } from './components/RichProse';
import { SYNTHETIC_CHAPTER_CHARTS } from './utils/chapterChartRenderer';

type ViewSection = 'front-matter' | 'chapters' | 'appendix-a' | 'code-section' | 'glossary';

type PlatformFilter = 'All' | ResearchPaperRow['platform'];

export default function App() {
  const [activeView, setActiveView] = useState<ViewSection>('front-matter');
  const [activeChapterNum, setActiveChapterNum] = useState<number>(1);
  const [exportingDocx, setExportingDocx] = useState(false);
  const [coverError, setCoverError] = useState(false);

  const [copiedMd, setCopiedMd] = useState(false);
  const [copiedCode, setCopiedCode] = useState(false);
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

  const handleExportDocx = async () => {
    if (exportingDocx) return;
    setExportingDocx(true);
    try {
      const blob = await generateCompleteBookDocx();
      triggerBlobDownload('Guardians_of_the_Ledger_Complete_2026.docx', blob);
    } finally {
      setExportingDocx(false);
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

          {/* Zone 2: 5 concise single-line text nav links */}
          <nav className="hidden md:flex items-center gap-6 text-sm font-medium">
            {(
              [
                ['front-matter', 'Front Matter'],
                ['chapters', 'Chapters 1–10'],
                ['appendix-a', 'Papers'],
                ['code-section', 'Code Section'],
                ['glossary', 'Glossary'],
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
              onClick={handleExportDocx}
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
              ['chapters', 'Chapters 1–10'],
              ['appendix-a', 'Papers'],
              ['code-section', 'Code Section'],
              ['glossary', 'Glossary'],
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
        {/* Document Export & Edition Utility Strip (Below Header) */}
        <div className="mb-10 pb-5 border-b border-parchment flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4 no-print">
          <div className="flex flex-wrap items-center gap-2 text-xs text-ink-muted font-sans">
            <span>{BOOK_META.edition}</span>
            <span aria-hidden="true">·</span>
            <span>Complete 10-Chapter Edition with High-Res Graphics &amp; Word Equation Editor (OMML)</span>
            <span aria-hidden="true">·</span>
            <span>Antosh Madappa Dyade, Maheshwari Antosh Dyade, Dr. Sai Prasad Potharaju</span>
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
                <li><a href="#dedication-page" className="hover:text-lapis transition-colors">Dedication</a></li>
                <li><a href="#authors-page" className="hover:text-lapis transition-colors">About the Authors</a></li>
                <li><a href="#preface-page" className="hover:text-lapis transition-colors">Preface</a></li>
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
                  onClick={handleExportDocx}
                  disabled={exportingDocx}
                  className="w-full px-4 py-2 text-xs font-medium bg-limestone border border-parchment text-ink rounded hover:bg-parchment/60 transition-colors whitespace-nowrap"
                >
                  {exportingDocx ? 'Generating .docx…' : 'Download Full Book (.docx)'}
                </button>
              </div>
            </aside>

            <article className="max-w-[72ch] space-y-14">
              {/* Hero Cover & Title Spread */}
              <section
                id="title-page"
                className="p-8 border border-parchment bg-limestone/40 rounded-lg grid grid-cols-1 md:grid-cols-[230px_minmax(0,1fr)] gap-8 items-stretch"
              >
                <div className="flex items-center justify-center bg-paper border border-parchment rounded p-2">
                  {!coverError ? (
                    <img
                      src={BOOK_IMAGES.cover}
                      alt="Guardians of the Ledger First Edition 2026 Book Cover"
                      referrerPolicy="no-referrer"
                      onError={() => setCoverError(true)}
                      className="w-full h-full object-cover rounded"
                    />
                  ) : (
                    <div className="w-full aspect-[3/4] flex flex-col items-center justify-center gap-2 p-4 text-center bg-limestone rounded">
                      <BookOpen className="w-8 h-8 text-lapis" />
                      <span className="font-display font-semibold text-sm text-ink">
                        {BOOK_META.title}
                      </span>
                    </div>
                  )}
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

                  <div className="pt-4 border-t border-parchment space-y-2">
                    <p className="text-xs uppercase tracking-widest text-ink-muted font-sans">Authors</p>
                    <p className="text-base font-medium text-ink">
                      {BOOK_META.authors.join(' · ')}
                    </p>
                    <p className="text-sm text-ink-muted leading-relaxed">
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
                <p className="text-[16px] leading-relaxed text-ink">
                  Copyright © 2026 by Antosh Madappa Dyade, Maheshwari Antosh Dyade, and Dr. Sai Prasad Potharaju. All rights reserved. No part of this publication may be reproduced, distributed, or transmitted in any form or by any means without prior written permission of the authors and publisher, except brief quotations in academic reviews and classroom instruction.
                </p>
                <p className="text-sm font-mono text-ink-muted tabular-nums">
                  ISBN-13: {BOOK_META.isbn}
                </p>
                <div className="p-5 bg-limestone/60 border border-parchment rounded-md text-sm leading-relaxed text-ink-muted">
                  <strong className="text-ink">Academic &amp; Educational Disclaimer:</strong> This textbook is written strictly for educational, academic research, and defensive cybersecurity purposes. All real-world cryptocurrency incidents, smart contract exploits, wallet addresses, and blockchain forensic case studies discussed in this volume are derived from publicly available ledger records and peer-reviewed academic literature.
                </div>
              </section>

              {/* Dedication */}
              <section id="dedication-page" className="space-y-4 pt-6 border-t border-parchment">
                <h2 className="font-display text-2xl font-semibold text-ink">Dedication</h2>
                <blockquote className="py-6 border-y border-parchment text-center font-display italic text-xl text-ink space-y-3">
                  <p>
                    “To curious beginners everywhere who dare to ask how trust works without a middleman—and how mathematics and machine intelligence can keep open digital communities safe.”
                  </p>
                  <p className="text-base text-ink-muted not-italic">
                    To our families, students, and research mentors whose patience and unwavering encouragement turned dense whitepapers into clear, teachable stories.
                  </p>
                </blockquote>
              </section>

              {/* About the Authors */}
              <section id="authors-page" className="space-y-6 pt-6 border-t border-parchment">
                <h2 className="font-display text-2xl font-semibold text-ink">About the Authors</h2>
                <div className="space-y-6">
                  <div>
                    <h3 className="font-display text-lg font-semibold text-ink">Antosh Madappa Dyade</h3>
                    <p className="text-[16px] leading-relaxed text-ink mt-1">
                      Antosh Madappa Dyade is a technology researcher, educator, and systems architect specializing in distributed ledger infrastructure, financial data forensics, and applied artificial intelligence. His work focuses on demystifying cryptographic protocols and machine learning pipelines for undergraduate learners and industry newcomers.
                    </p>
                  </div>
                  <div>
                    <h3 className="font-display text-lg font-semibold text-ink">Maheshwari Antosh Dyade</h3>
                    <p className="text-[16px] leading-relaxed text-ink mt-1">
                      Maheshwari Antosh Dyade is a researcher and technical educator specializing in data analytics, algorithmic anomaly detection, and educational pedagogy for emerging technologies. Her research examines how visual analogies and interpretable machine learning empower non-specialists to understand cyber-threat intelligence.
                    </p>
                  </div>
                  <div>
                    <h3 className="font-display text-lg font-semibold text-ink">Dr. Sai Prasad Potharaju</h3>
                    <p className="text-[16px] leading-relaxed text-ink mt-1">
                      Dr. Sai Prasad Potharaju is a distinguished academician, researcher, and mentor in computer science, machine learning, and cybersecurity analytics. Having authored numerous peer-reviewed publications across IEEE, ACM, and Springer venues, his research spans graph representation learning, network intrusion detection, ensemble classification under extreme class imbalance, and blockchain security forensics.
                    </p>
                  </div>
                </div>
              </section>

              {/* Preface */}
              <section id="preface-page" className="space-y-5 pt-6 border-t border-parchment">
                <h2 className="font-display text-2xl font-semibold text-ink">Preface</h2>
                <h3 className="font-display text-lg font-semibold text-ink">Why This Book Was Written</h3>
                <RichProse
                  dropCap
                  content={`Imagine walking into a bustling public square where millions of people trade digital coins every minute—and every single receipt is written onto a giant glass wall that anyone in the world can inspect, yet nobody’s real legal name appears on the receipts. That giant glass wall is a **blockchain**. When Satoshi Nakamoto introduced Bitcoin in 2008 and Vitalik Buterin introduced Ethereum in 2013–2014, they solved a decades-old computer science riddle: how strangers across the globe can agree on who owns what without trusting a central bank or clearinghouse.

Yet transparency without oversight created an unexpected paradox. Cybercriminals quickly began exploiting open networks for phishing scams, ransomware extortion, smart Ponzi schemes, flash loan manipulation, and cross-chain laundering. At the same time, those public ledgers give defenders an unprecedented superpower: every stolen coin leaves a permanent, mathematically verifiable footprint on the chain.

*Guardians of the Ledger* is written in simple, easy English from zero prior knowledge all the way up to advanced AI—covering all 10 chapters with everyday analogies, high-resolution textbook graphics, interactive equations, real research benchmarks, and runnable Python code.`}
                />
              </section>

              {/* Detailed Table of Contents */}
              <section id="toc-page" className="space-y-6 pt-6 border-t border-parchment">
                <div className="flex items-baseline justify-between gap-4">
                  <h2 className="font-display text-2xl font-semibold text-ink">
                    Complete Table of Contents
                  </h2>
                  <span className="text-xs text-ink-muted font-sans">10 Full Chapters · Appendices A–B · Glossary</span>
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
                  <ul className="list-disc pl-5 space-y-1.5 text-[15px] leading-relaxed text-ink">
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
                        <p className="text-sm text-ink-muted leading-relaxed">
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
                  <ul className="list-disc pl-5 space-y-2 text-[16px] leading-relaxed text-ink">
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

        {/* VIEW 4: CODE SECTION (PYTHON DOCX BUILDER + APPENDIX B ANOMALY LAB) */}
        {activeView === 'code-section' && (
          <section className="max-w-5xl space-y-8">
            <header className="space-y-3 pb-6 border-b border-parchment">
              <p className="text-xs uppercase tracking-widest text-lapis font-sans font-semibold">
                Code Section · DOCX Book Generator &amp; Python ML Lab
              </p>
              <h1 className="font-display text-3xl sm:text-4xl font-semibold text-ink">
                Complete Book DOCX Script &amp; Anomaly Detection Lab
              </h1>
              <p className="text-[16px] leading-relaxed text-ink-muted">
                Download the complete, print-ready 10-chapter Word book (with embedded high-resolution textbook images and native Word Equation Editor OMML formulas) directly using the <strong>Export .docx</strong> button above, or copy/run the standalone Python scripts below.
              </p>
            </header>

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
                  1. Complete Book .docx Builder (OMML + 300 DPI)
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

              <button
                type="button"
                onClick={handleExportDocx}
                disabled={exportingDocx}
                className="inline-flex items-center gap-2 px-4 py-2 text-xs font-medium bg-lapis text-white rounded hover:bg-lapis-hover disabled:opacity-60 transition-colors whitespace-nowrap shrink-0"
              >
                <Download className="w-3.5 h-3.5" />
                <span>{exportingDocx ? 'Compiling Full .docx…' : 'Generate & Download Full Book (.docx)'}</span>
              </button>
            </div>

            {codeTab === 'anomaly-lab' && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {APPENDIX_B_WALKTHROUGH_STEPS.map((item, idx) => (
                  <div key={idx} className="p-4 bg-limestone/50 border border-parchment rounded-md space-y-1.5">
                    <h2 className="font-display text-sm font-semibold text-ink">{item.step}</h2>
                    <p className="text-xs leading-relaxed text-ink-muted">{item.explanation}</p>
                  </div>
                ))}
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
                    <dd className="text-[15px] leading-relaxed text-ink-muted">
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
              <ol className="list-decimal pl-6 space-y-2.5 text-sm leading-relaxed text-ink-muted">
                {MASTER_BIBLIOGRAPHY.map((entry, idx) => (
                  <li key={idx}>{renderInlineProse(entry)}</li>
                ))}
              </ol>
            </section>
          </div>
        )}
      </main>

      {/* Quiet Editorial Footer */}
      <footer className="border-t border-parchment bg-limestone/40 py-6 px-6 no-print">
        <div className="max-w-[1440px] mx-auto flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-ink-muted">
          <span>
            © 2026 Antosh Madappa Dyade, Maheshwari Antosh Dyade, &amp; Dr. Sai Prasad Potharaju
          </span>
          <span>
            Guardians of the Ledger · Complete 10-Chapter Edition
          </span>
        </div>
      </footer>
    </div>
  );
}
