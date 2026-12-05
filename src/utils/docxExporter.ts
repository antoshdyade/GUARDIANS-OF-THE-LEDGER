import {
  AlignmentType,
  Bookmark,
  BorderStyle,
  BuilderElement,
  Document,
  type FileChild,
  Footer,
  Header,
  HeadingLevel,
  ImageRun,
  InternalHyperlink,
  LeaderType,
  NumberFormat,
  Packer,
  PageBreak,
  PageNumber,
  Paragraph,
  type ParagraphChild,
  SectionType,
  ShadingType,
  SimpleField,
  Tab,
  Table,
  TableCell,
  TableRow,
  TabStopType,
  TextRun,
  UnderlineType,
  WidthType,
  type XmlComponent,
} from 'docx';
import {
  Math as DocxMath,
  MathFraction,
  MathRadical,
  MathRoundBrackets,
  MathRun,
  MathSubScript,
  MathSubSuperScript,
  MathSum,
  MathSuperScript,
  latexToMath,
  type MathComponent,
} from 'docx/math';
import { BOOK_META, FRONT_MATTER_EXTENDED } from '../data/frontMatter';
import { ALL_CHAPTERS } from '../data/allChapters';
import { BOOK_COVERS, BOOK_IMAGES, type CoverEditionKey, type MathToken } from '../data/bookTypes';
import { APPENDIX_A_PAPERS } from '../data/appendixPapers';
import { APPENDIX_A_BEGINNER_GUIDE } from '../data/appendixABeginnerGuide';
import {
  APPENDIX_B_PYTHON_CODE,
  APPENDIX_B_WALKTHROUGH_STEPS,
  APPENDIX_B_SETUP_GUIDE,
} from '../data/appendixCode';
import { GLOSSARY_TERMS, MASTER_BIBLIOGRAPHY } from '../data/glossaryAndBib';
import {
  SYNTHETIC_CHAPTER_CHARTS,
  dataUrlToUint8Array,
  renderChapterChartToDataUrl,
} from './chapterChartRenderer';
import { renderEmbeddedFrontCoverJpeg } from './coverExporter';
import { isMathExpressionInner } from '../components/RichProse';

function tokensToMathComponents(tokens: MathToken[]): MathComponent[] {
  return tokens.map((tok): MathComponent => {
    switch (tok.type) {
      case 'run':
        return new MathRun(tok.text);
      case 'frac':
        return new MathFraction({
          numerator: tokensToMathComponents(tok.num),
          denominator: tokensToMathComponents(tok.den),
        });
      case 'sup':
        return new MathSuperScript({
          children: tokensToMathComponents(tok.base),
          superScript: tokensToMathComponents(tok.sup),
        });
      case 'sub':
        return new MathSubScript({
          children: tokensToMathComponents(tok.base),
          subScript: tokensToMathComponents(tok.sub),
        });
      case 'subsup':
        return new MathSubSuperScript({
          children: tokensToMathComponents(tok.base),
          subScript: tokensToMathComponents(tok.sub),
          superScript: tokensToMathComponents(tok.sup),
        });
      case 'sqrt':
        return new MathRadical({
          children: tokensToMathComponents(tok.inner),
        });
      case 'parens':
        return new MathRoundBrackets({
          children: tokensToMathComponents(tok.inner),
        });
      case 'sum':
        return new MathSum({
          children: tokensToMathComponents(tok.body),
          subScript: tok.sub ? tokensToMathComponents(tok.sub) : undefined,
          superScript: tok.sup ? tokensToMathComponents(tok.sup) : undefined,
        });
    }
  });
}

export function buildWordEquation(latex: string, fallbackTokens?: MathToken[]): DocxMath {
  try {
    const parsed = latexToMath(latex);
    return new DocxMath({ children: [...parsed] });
  } catch {
    if (fallbackTokens) {
      return new DocxMath({ children: tokensToMathComponents(fallbackTokens) });
    }
    return new DocxMath({ children: [new MathRun(latex)] });
  }
}

export function multilineCodeRuns(code: string, fontSize = 15): TextRun[] {
  const lines = code.split('\n');
  const runs: TextRun[] = [];
  lines.forEach((line, idx) => {
    runs.push(
      new TextRun({
        text: line.length > 0 ? line : ' ',
        font: 'Consolas',
        size: fontSize,
        break: idx > 0 ? 1 : undefined,
      })
    );
  });
  return runs;
}

export interface RichRunStyle {
  size?: number;
  color?: string;
  bold?: boolean;
  italics?: boolean;
}

export function parseRichTextRuns(
  text: string,
  opts: RichRunStyle = {}
): (TextRun | DocxMath)[] {
  const { size = 22, color, bold = false, italics = false } = opts;
  const runs: (TextRun | DocxMath)[] = [];
  let i = 0;
  let plainStart = 0;

  const flushPlain = (end: number) => {
    if (end > plainStart) {
      runs.push(
        new TextRun({
          text: text.slice(plainStart, end),
          font: 'Georgia',
          size,
          bold: bold || undefined,
          italics: italics || undefined,
          color,
        })
      );
    }
  };

  while (i < text.length) {
    if (text.startsWith('**', i)) {
      const close = text.indexOf('**', i + 2);
      if (close !== -1) {
        flushPlain(i);
        runs.push(...parseRichTextRuns(text.slice(i + 2, close), { size, color, bold: true, italics }));
        i = close + 2;
        plainStart = i;
        continue;
      }
    }

    if (text[i] === '`') {
      const close = text.indexOf('`', i + 1);
      if (close !== -1) {
        flushPlain(i);
        runs.push(
          new TextRun({
            text: text.slice(i + 1, close),
            font: 'Consolas',
            size: Math.max(16, size - 3),
            color: color ?? '1E3A8A',
            bold: bold || undefined,
          })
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
        runs.push(buildWordEquation(text.slice(i + 2, close)));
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
          runs.push(buildWordEquation(inner));
          i = close + 1;
          plainStart = i;
          continue;
        }
      }
      i += 1;
      continue;
    }

    if (text[i] === '*' && !text.startsWith('**', i)) {
      const close = text.indexOf('*', i + 1);
      if (close !== -1 && close > i + 1) {
        flushPlain(i);
        runs.push(...parseRichTextRuns(text.slice(i + 1, close), { size, color, bold, italics: true }));
        i = close + 1;
        plainStart = i;
        continue;
      }
    }

    i += 1;
  }

  flushPlain(text.length);
  return runs;
}

export function proseToParagraphs(prose: string): Paragraph[] {
  const blocks = prose.split(/\n\n+/);
  const out: Paragraph[] = [];

  for (const block of blocks) {
    const trimmed = block.trim();
    if (!trimmed) continue;
    const lines = trimmed.split('\n');
    for (const line of lines) {
      const cleanLine = line.trim();
      if (!cleanLine) continue;
      if (cleanLine.startsWith('#### ')) {
        out.push(
          new Paragraph({
            heading: HeadingLevel.HEADING_3,
            alignment: AlignmentType.LEFT,
            keepNext: true,
            spacing: { before: 160, after: 80 },
            children: parseRichTextRuns(cleanLine.replace(/^####\s+/, ''), { bold: true, color: '1E3A8A' }),
          })
        );
      } else if (
        cleanLine.startsWith('$$') &&
        cleanLine.endsWith('$$') &&
        cleanLine.indexOf('$$', 2) === cleanLine.length - 2
      ) {
        out.push(
          new Paragraph({
            alignment: AlignmentType.CENTER,
            spacing: { before: 100, after: 120 },
            children: [buildWordEquation(cleanLine.slice(2, -2))],
          })
        );
      } else if (/^[*•-]\s+/.test(cleanLine)) {
        out.push(
          new Paragraph({
            alignment: AlignmentType.JUSTIFIED,
            bullet: { level: 0 },
            spacing: { after: 100, line: 330 },
            children: parseRichTextRuns(cleanLine.replace(/^[*•-]\s+/, '')),
          })
        );
      } else if (/^\d+\.\s+/.test(cleanLine)) {
        out.push(
          new Paragraph({
            alignment: AlignmentType.JUSTIFIED,
            indent: { left: 320 },
            spacing: { after: 100, line: 330 },
            children: parseRichTextRuns(cleanLine),
          })
        );
      } else {
        out.push(
          new Paragraph({
            alignment: AlignmentType.JUSTIFIED,
            spacing: { after: 140, line: 345 },
            children: parseRichTextRuns(cleanLine),
          })
        );
      }
    }
  }
  return out;
}

async function fetchImageBytes(path: string): Promise<Uint8Array | null> {
  try {
    const res = await fetch(path);
    if (!res.ok) return null;
    const buffer = await res.arrayBuffer();
    return new Uint8Array(buffer);
  } catch {
    return null;
  }
}

export type DocxExportMode = 'paperback' | 'hardcover' | 'ebook';

interface TocRecord {
  level: 1 | 2;
  title: string;
  anchor: string;
}

export function buildBookDocumentStyles() {
  return {
    default: {
      document: {
        run: {
          font: 'Georgia',
          size: 22,
          color: '1C1917',
        },
        paragraph: {
          alignment: AlignmentType.JUSTIFIED,
          widowControl: true,
          spacing: { after: 140, line: 345 },
        },
      },
      title: {
        run: {
          font: 'Georgia',
          size: 48,
          bold: true,
          color: '1E3A8A',
        },
        paragraph: {
          alignment: AlignmentType.CENTER,
          spacing: { before: 180, after: 120 },
        },
      },
      heading1: {
        run: {
          font: 'Georgia',
          size: 32,
          bold: true,
          color: '1E3A8A',
        },
        paragraph: {
          alignment: AlignmentType.LEFT,
          keepNext: true,
          outlineLevel: 0,
          spacing: { before: 120, after: 140 },
        },
      },
      heading2: {
        run: {
          font: 'Georgia',
          size: 25,
          bold: true,
          color: '1E3A8A',
        },
        paragraph: {
          alignment: AlignmentType.LEFT,
          keepNext: true,
          outlineLevel: 1,
          spacing: { before: 180, after: 90 },
        },
      },
      heading3: {
        run: {
          font: 'Georgia',
          size: 22,
          bold: true,
          color: '44403C',
        },
        paragraph: {
          alignment: AlignmentType.LEFT,
          keepNext: true,
          outlineLevel: 2,
          spacing: { before: 140, after: 70 },
        },
      },
      hyperlink: {
        run: {
          color: '1E3A8A',
          underline: {
            type: UnderlineType.SINGLE,
            color: '1E3A8A',
          },
        },
      },
    },
    paragraphStyles: [
      {
        id: 'Subtitle',
        name: 'Subtitle',
        basedOn: 'Normal',
        next: 'Normal',
        quickFormat: true,
        run: {
          font: 'Georgia',
          size: 24,
          italics: true,
          color: '44403C',
        },
        paragraph: {
          alignment: AlignmentType.CENTER,
          spacing: { after: 220 },
        },
      },
      {
        id: 'TOC1',
        name: 'toc 1',
        basedOn: 'Normal',
        next: 'Normal',
        quickFormat: true,
        run: {
          font: 'Georgia',
          size: 20,
          bold: true,
          color: '1E3A8A',
        },
        paragraph: {
          alignment: AlignmentType.LEFT,
          spacing: { before: 90, after: 35 },
        },
      },
      {
        id: 'TOC2',
        name: 'toc 2',
        basedOn: 'Normal',
        next: 'Normal',
        quickFormat: true,
        run: {
          font: 'Georgia',
          size: 18,
          color: '1C1917',
        },
        paragraph: {
          alignment: AlignmentType.LEFT,
          indent: { left: 260 },
          spacing: { before: 20, after: 25 },
        },
      },
    ],
  };
}

export async function generateCompleteBookDocx(mode: DocxExportMode = 'paperback'): Promise<Blob> {
  const isPrintMode = mode === 'paperback' || mode === 'hardcover';
  const isHardcover = mode === 'hardcover';

  // Strict KDP Interior Geometry (6" x 9" No Bleed, Mirror Margins):
  // Paperback (24–828 pp): 0.75" left + 0.25" gutter = 1.00" inside (>= 0.625"/0.75"); 0.625" outer -> 4.375" (6300 twips) safe width
  // Hardcover (75–550 pp): 0.75" left + 0.30" gutter = 1.05" inside (>= 0.625"/0.75"); 0.625" outer -> 4.325" (6228 twips) safe width
  const imgWidthPx = isHardcover ? 388 : 396;
  const imgHeightPx = Math.round((imgWidthPx * 9) / 16);
  const safeTabPosTwips = isHardcover ? 6180 : 6260;

  const editionSubtitleLabel = isHardcover
    ? 'Hardcover Edition  ·  ' + BOOK_META.edition
    : mode === 'paperback'
      ? 'Paperback Edition  ·  ' + BOOK_META.edition
      : BOOK_META.edition;
  const editionFormatLabel = isHardcover
    ? '6" × 9" (15.24 × 22.86 cm) Hardcover Case-Laminate Interior · No Bleed · Mirror Margins'
    : mode === 'paperback'
      ? '6" × 9" (15.24 × 22.86 cm) Paperback Interior · No Bleed · Mirror Margins'
      : 'Reflowable Digital Textbook Edition';
  const copyrightText = FRONT_MATTER_EXTENDED.copyright.replace(
    '**Edition Record:** Print Paperback & Digital Academic Textbook Edition',
    isHardcover
      ? '**Edition Record:** Hardcover Case-Laminate Edition (6" × 9" Interior, First Edition 2026)'
      : mode === 'paperback'
        ? '**Edition Record:** Paperback Print Edition (6" × 9" Interior, First Edition 2026)'
        : '**Edition Record:** Digital Textbook Edition (First Edition 2026)'
  );

  const coverEdition: CoverEditionKey =
    mode === 'hardcover' ? 'hardcover' : mode === 'paperback' ? 'paperback' : 'docx';
  const coverPlatePath = BOOK_COVERS[coverEdition];

  const imageKeys = Array.from(new Set([...Object.values(BOOK_IMAGES), coverPlatePath]));
  const [loadedEntries, compositedCoverBytes] = await Promise.all([
    Promise.all(imageKeys.map(async (p) => [p, await fetchImageBytes(p)] as const)),
    renderEmbeddedFrontCoverJpeg(coverEdition),
  ]);
  const imageCache = new Map<string, Uint8Array | null>(loadedEntries);

  const syntheticChartCache = new Map<number, Uint8Array>();
  for (const spec of SYNTHETIC_CHAPTER_CHARTS) {
    const dataUrl = renderChapterChartToDataUrl(spec.chapterNumber);
    if (dataUrl) {
      syntheticChartCache.set(spec.chapterNumber, dataUrlToUint8Array(dataUrl));
    }
  }

  const tocRecords: TocRecord[] = [];
  let tocSeq = 1;

  const makeBookmarkedHeading = (
    level: 1 | 2,
    text: string,
    opts?: { size?: number; color?: string; before?: number; after?: number }
  ): Paragraph => {
    const anchor = `_Toc${String(tocSeq++).padStart(4, '0')}`;
    tocRecords.push({ level, title: text, anchor });
    return new Paragraph({
      heading: level === 1 ? HeadingLevel.HEADING_1 : HeadingLevel.HEADING_2,
      alignment: AlignmentType.LEFT,
      keepNext: true,
      spacing: {
        before: opts?.before ?? (level === 1 ? 100 : 180),
        after: opts?.after ?? (level === 1 ? 140 : 90),
      },
      children: [
        new Bookmark({
          id: anchor,
          children: [
            new TextRun({
              text,
              font: 'Georgia',
              bold: true,
              size: opts?.size ?? (level === 1 ? 32 : 24),
              color: opts?.color ?? (level === 1 ? '1E3A8A' : '1C1917'),
            }),
          ],
        }),
      ],
    });
  };

  const prelimChildren: FileChild[] = [];
  const romanBeforeToc: FileChild[] = [];
  const romanAfterToc: FileChild[] = [];
  const bodyChildren: FileChild[] = [];

  // 1. COVER & TITLE PAGE (SIZED FOR STRICT 6" x 9" PRINT OR REFLOWABLE EBOOK)
  const coverBytes = compositedCoverBytes ?? imageCache.get(coverPlatePath) ?? imageCache.get(BOOK_IMAGES.cover);
  prelimChildren.push(
    new Paragraph({
      heading: HeadingLevel.TITLE,
      alignment: AlignmentType.CENTER,
      spacing: { before: 120, after: 100 },
      children: [
        new TextRun({
          text: BOOK_META.title,
          bold: true,
          size: 46,
          font: 'Georgia',
          color: '1E3A8A',
        }),
      ],
    }),
    new Paragraph({
      style: 'Subtitle',
      alignment: AlignmentType.CENTER,
      spacing: { after: 180 },
      children: [
        new TextRun({
          text: BOOK_META.subtitle,
          italics: true,
          size: 23,
          font: 'Georgia',
          color: '44403C',
        }),
      ],
    })
  );

  if (coverBytes) {
    prelimChildren.push(
      new Paragraph({
        alignment: AlignmentType.CENTER,
        spacing: { after: 180 },
        children: [
          new ImageRun({
            type: 'jpg',
            data: coverBytes,
            transformation: { width: 264, height: 396 },
          }),
        ],
      })
    );
  }

  prelimChildren.push(
    new Paragraph({
      alignment: AlignmentType.CENTER,
      spacing: { after: 70 },
      children: [
        new TextRun({
          text: BOOK_META.authors.join('   ·   '),
          bold: true,
          size: 22,
          font: 'Georgia',
          color: '1C1917',
        }),
      ],
    }),
    ...BOOK_META.authorAffiliations.map(
      (a) =>
        new Paragraph({
          alignment: AlignmentType.CENTER,
          spacing: { after: 35 },
          children: [
            new TextRun({
              text: `${a.marker} ${a.role}, ${a.affiliation}${a.email ? `  |  Email: ${a.email}` : ''}`,
              size: 16,
              font: 'Georgia',
              color: '57534E',
            }),
          ],
        })
    ),
    new Paragraph({
      alignment: AlignmentType.CENTER,
      spacing: { before: 100, after: 80 },
      children: [
        new TextRun({
          text: `${editionSubtitleLabel}  |  ${BOOK_META.publisher}`,
          size: 19,
          font: 'Georgia',
          color: '57534E',
        }),
      ],
    }),
    new Paragraph({
      alignment: AlignmentType.CENTER,
      spacing: { after: 120 },
      children: [
        new TextRun({
          text: editionFormatLabel,
          size: 18,
          font: 'Georgia',
          color: '57534E',
        }),
      ],
    }),
    new Paragraph({ children: [new PageBreak()] })
  );

  // 2. COPYRIGHT, AUTHORS' DECLARATION STATEMENT & DEDICATION (Section 1 — Unnumbered Preliminaries)
  prelimChildren.push(
    makeBookmarkedHeading(1, 'Copyright & Publisher Disclaimer', { after: 160 }),
    ...proseToParagraphs(copyrightText),
    new Paragraph({ children: [new PageBreak()] }),
    makeBookmarkedHeading(1, 'Authors’ Declaration Statement', { after: 160 }),
    ...proseToParagraphs(FRONT_MATTER_EXTENDED.declaration),
    new Paragraph({ children: [new PageBreak()] }),
    makeBookmarkedHeading(1, 'Dedication', { after: 160 }),
    ...proseToParagraphs(FRONT_MATTER_EXTENDED.dedication)
  );

  // SECTION 2 (LOWERCASE ROMAN i, ii, iii...): ACKNOWLEDGMENTS, AUTHORS, PREFACE, PRIMER, TOC & LISTS
  romanBeforeToc.push(
    makeBookmarkedHeading(1, 'Acknowledgments', { after: 140 }),
    ...proseToParagraphs(FRONT_MATTER_EXTENDED.acknowledgments),
    new Paragraph({ children: [new PageBreak()] }),
    makeBookmarkedHeading(1, 'About the Authors', { after: 160 }),
    ...FRONT_MATTER_EXTENDED.authors.flatMap((a) => [
      makeBookmarkedHeading(2, a.name, { size: 24, color: '1C1917', before: 160, after: 50 }),
      new Paragraph({
        alignment: AlignmentType.LEFT,
        keepNext: true,
        spacing: { after: 80 },
        children: [new TextRun({ text: a.affiliation, italics: true, size: 19, font: 'Georgia', color: '1E3A8A' })],
      }),
      ...proseToParagraphs(a.bio),
    ]),
    new Paragraph({ children: [new PageBreak()] }),
    makeBookmarkedHeading(1, 'Preface: From Zero Knowledge to AI Guardians', { after: 160 }),
    ...proseToParagraphs(FRONT_MATTER_EXTENDED.preface),
    new Paragraph({ children: [new PageBreak()] }),
    makeBookmarkedHeading(1, FRONT_MATTER_EXTENDED.primerTitle, { after: 160 }),
    ...proseToParagraphs(FRONT_MATTER_EXTENDED.primerBody),
    new Paragraph({ children: [new PageBreak()] })
  );

  // 3B. LIST OF FIGURES, CHARTS & MATHEMATICAL EQUATIONS
  romanAfterToc.push(
    new Paragraph({ children: [new PageBreak()] }),
    makeBookmarkedHeading(1, 'List of Figures, Charts & Mathematical Equations', { after: 160 })
  );
  for (const ch of ALL_CHAPTERS) {
    const chChart = SYNTHETIC_CHAPTER_CHARTS.find((c) => c.chapterNumber === ch.chapterNumber);
    for (const fig of ch.graphics) {
      romanAfterToc.push(
        new Paragraph({
          alignment: AlignmentType.LEFT,
          spacing: { after: 45 },
          children: [new TextRun({ text: `Ch ${ch.chapterNumber} · ${fig.caption}`, size: 18, font: 'Georgia' })],
        })
      );
    }
    if (chChart) {
      romanAfterToc.push(
        new Paragraph({
          alignment: AlignmentType.LEFT,
          spacing: { after: 45 },
          children: [new TextRun({ text: `Ch ${ch.chapterNumber} · ${chChart.caption}`, size: 18, font: 'Georgia' })],
        })
      );
    }
    for (const diag of ch.diagrams) {
      romanAfterToc.push(
        new Paragraph({
          alignment: AlignmentType.LEFT,
          spacing: { after: 45 },
          children: [new TextRun({ text: `Ch ${ch.chapterNumber} · ${diag.caption}`, size: 18, font: 'Georgia' })],
        })
      );
    }
    for (const eq of ch.equations) {
      romanAfterToc.push(
        new Paragraph({
          alignment: AlignmentType.LEFT,
          spacing: { after: 45 },
          children: [new TextRun({ text: `Ch ${ch.chapterNumber} [Eq.] · ${eq.label}`, size: 18, font: 'Georgia', color: '57534E' })],
        })
      );
    }
  }

  // SECTION 3 (ARABIC 1, 2, 3...): ALL 10 COMPLETE CHAPTERS + APPENDIX A + APPENDIX B + GLOSSARY + BIBLIOGRAPHY
  for (const ch of ALL_CHAPTERS) {
    if (ch.chapterNumber > 1) {
      bodyChildren.push(new Paragraph({ children: [new PageBreak()] }));
    }
    bodyChildren.push(
      new Paragraph({
        alignment: AlignmentType.LEFT,
        keepNext: true,
        spacing: { after: 80 },
        children: [
          new TextRun({
            text: ch.partLabel.toUpperCase(),
            bold: true,
            size: 18,
            font: 'Calibri',
            color: '1E3A8A',
          }),
        ],
      }),
      makeBookmarkedHeading(1, ch.title, { size: 32, color: '1C1917', after: 100 }),
      new Paragraph({
        alignment: AlignmentType.LEFT,
        keepNext: true,
        spacing: { after: 200 },
        children: [new TextRun({ text: ch.subtitle, italics: true, size: 22, font: 'Georgia', color: '57534E' })],
      })
    );

    bodyChildren.push(
      makeBookmarkedHeading(2, `Ch ${ch.chapterNumber}: Learning Objectives`, { color: '1E3A8A', before: 140, after: 90 })
    );
    for (const obj of ch.learningObjectives) {
      bodyChildren.push(
        new Paragraph({
          alignment: AlignmentType.JUSTIFIED,
          bullet: { level: 0 },
          spacing: { after: 80 },
          children: parseRichTextRuns(obj),
        })
      );
    }

    bodyChildren.push(
      makeBookmarkedHeading(2, `Ch ${ch.chapterNumber}: Everyday Analogy Introduction`, { color: '1E3A8A', before: 200, after: 90 }),
      ...proseToParagraphs(ch.analogyIntro)
    );

    for (const sec of ch.sections) {
      bodyChildren.push(
        makeBookmarkedHeading(2, sec.heading, { color: '1C1917', before: 220, after: 90 })
      );
      for (const sub of sec.subsections) {
        bodyChildren.push(
          new Paragraph({
            heading: HeadingLevel.HEADING_3,
            alignment: AlignmentType.LEFT,
            keepNext: true,
            spacing: { before: 150, after: 75 },
            children: [new TextRun({ text: sub.heading, bold: true, font: 'Georgia', color: '44403C' })],
          }),
          ...proseToParagraphs(sub.body)
        );
      }
    }

    for (const fig of ch.graphics) {
      const imgBytes = imageCache.get(fig.imagePath);
      if (imgBytes) {
        bodyChildren.push(
          new Paragraph({
            alignment: AlignmentType.CENTER,
            keepNext: true,
            spacing: { before: 200, after: 90 },
            children: [
              new ImageRun({
                type: 'jpg',
                data: imgBytes,
                transformation: { width: imgWidthPx, height: imgHeightPx },
              }),
            ],
          })
        );
      }
      bodyChildren.push(
        new Paragraph({
          alignment: AlignmentType.CENTER,
          keepNext: true,
          spacing: { after: 110 },
          children: [new TextRun({ text: fig.caption, bold: true, italics: true, size: 19, font: 'Georgia', color: '1E3A8A' })],
        })
      );
      fig.walkthrough.forEach((step, idx) => {
        bodyChildren.push(
          new Paragraph({
            alignment: AlignmentType.JUSTIFIED,
            indent: { left: 280 },
            spacing: { after: 60 },
            children: parseRichTextRuns(`${idx + 1}. ${step}`, { size: 20, color: '44403C' }),
          })
        );
      });
    }

    const chartSpec = SYNTHETIC_CHAPTER_CHARTS.find((c) => c.chapterNumber === ch.chapterNumber);
    const chartBytes = syntheticChartCache.get(ch.chapterNumber);
    if (chartSpec && chartBytes) {
      bodyChildren.push(
        new Paragraph({
          alignment: AlignmentType.CENTER,
          keepNext: true,
          spacing: { before: 200, after: 90 },
          children: [
            new ImageRun({
              type: 'png',
              data: chartBytes,
              transformation: { width: imgWidthPx, height: imgHeightPx },
            }),
          ],
        }),
        new Paragraph({
          alignment: AlignmentType.CENTER,
          keepNext: true,
          spacing: { after: 110 },
          children: [new TextRun({ text: chartSpec.caption, bold: true, italics: true, size: 19, font: 'Georgia', color: '1E3A8A' })],
        })
      );
      chartSpec.walkthrough.forEach((step, idx) => {
        bodyChildren.push(
          new Paragraph({
            alignment: AlignmentType.JUSTIFIED,
            indent: { left: 280 },
            spacing: { after: 60 },
            children: parseRichTextRuns(`${idx + 1}. ${step}`, { size: 20, color: '44403C' }),
          })
        );
      });
    }

    for (const diag of ch.diagrams) {
      bodyChildren.push(
        new Paragraph({
          alignment: AlignmentType.LEFT,
          keepNext: true,
          spacing: { before: 180, after: 80 },
          children: [new TextRun({ text: diag.caption, bold: true, size: 20, font: 'Georgia', color: '1E3A8A' })],
        }),
        new Paragraph({
          alignment: AlignmentType.LEFT,
          shading: { type: ShadingType.CLEAR, fill: 'F2EFE9' },
          border: {
            top: { style: BorderStyle.SINGLE, size: 4, color: 'D6CEBE' },
            bottom: { style: BorderStyle.SINGLE, size: 4, color: 'D6CEBE' },
            left: { style: BorderStyle.SINGLE, size: 4, color: 'D6CEBE' },
            right: { style: BorderStyle.SINGLE, size: 4, color: 'D6CEBE' },
          },
          spacing: { after: 100 },
          children: multilineCodeRuns(diag.ascii, 13),
        })
      );
      diag.walkthrough.forEach((step, idx) => {
        bodyChildren.push(
          new Paragraph({
            alignment: AlignmentType.JUSTIFIED,
            indent: { left: 280 },
            spacing: { after: 60 },
            children: parseRichTextRuns(`${idx + 1}. ${step}`, { size: 20, color: '44403C' }),
          })
        );
      });
    }

    if (ch.equations.length > 0) {
      bodyChildren.push(
        makeBookmarkedHeading(2, `Ch ${ch.chapterNumber}: Mathematical & Algorithmic Intuition`, { color: '1E3A8A', before: 220, after: 110 })
      );
      for (const eq of ch.equations) {
        bodyChildren.push(
          new Paragraph({
            alignment: AlignmentType.LEFT,
            keepNext: true,
            spacing: { before: 130, after: 75 },
            children: [new TextRun({ text: eq.label, bold: true, size: 21, font: 'Georgia' })],
          }),
          new Paragraph({
            alignment: AlignmentType.CENTER,
            spacing: { before: 90, after: 110 },
            children: [buildWordEquation(eq.latex, eq.omml)],
          }),
          new Paragraph({
            alignment: AlignmentType.JUSTIFIED,
            spacing: { after: 75 },
            children: [
              new TextRun({ text: 'Plain-English Meaning: ', bold: true, font: 'Georgia', size: 21 }),
              ...parseRichTextRuns(eq.plainEnglish, { size: 21 }),
            ],
          })
        );
        eq.numericalExample.forEach((step, idx) => {
          bodyChildren.push(
            new Paragraph({
              alignment: AlignmentType.JUSTIFIED,
              indent: { left: 280 },
              spacing: { after: 55 },
              children: parseRichTextRuns(`${idx + 1}. ${step}`, { size: 19, color: '44403C' }),
            })
          );
        });
      }
    }

    bodyChildren.push(
      makeBookmarkedHeading(2, `Ch ${ch.chapterNumber}: Key Peer-Reviewed Research Papers`, { color: '1E3A8A', before: 200, after: 90 })
    );
    for (const p of ch.paperSummaries) {
      bodyChildren.push(
        new Paragraph({
          alignment: AlignmentType.LEFT,
          spacing: { before: 90, after: 35 },
          children: [new TextRun({ text: `${p.citation} — ${p.title} (${p.venue})`, bold: true, font: 'Georgia', size: 21 })],
        }),
        new Paragraph({
          alignment: AlignmentType.JUSTIFIED,
          indent: { left: 220 },
          spacing: { after: 80 },
          children: parseRichTextRuns(`Problem: ${p.problem} | Method: ${p.method} | Results: ${p.results}`, {
            size: 20,
            color: '44403C',
          }),
        })
      );
    }

    bodyChildren.push(
      makeBookmarkedHeading(2, ch.caseStudy.title, { color: '1E3A8A', before: 200, after: 90 }),
      ...proseToParagraphs(ch.caseStudy.narrative)
    );

    bodyChildren.push(
      makeBookmarkedHeading(2, `Ch ${ch.chapterNumber}: Summary & Key Takeaways`, { color: '1E3A8A', before: 180, after: 80 })
    );
    for (const tk of ch.takeaways) {
      bodyChildren.push(
        new Paragraph({
          alignment: AlignmentType.JUSTIFIED,
          bullet: { level: 0 },
          spacing: { after: 60 },
          children: parseRichTextRuns(tk),
        })
      );
    }

    bodyChildren.push(
      makeBookmarkedHeading(2, `Ch ${ch.chapterNumber}: Review Questions & Answer Key`, { color: '1E3A8A', before: 180, after: 80 })
    );
    for (const qa of ch.reviewQuestions) {
      bodyChildren.push(
        new Paragraph({
          alignment: AlignmentType.JUSTIFIED,
          spacing: { before: 80, after: 35 },
          children: [
            new TextRun({ text: `Q${qa.number}: `, bold: true, font: 'Georgia', size: 21 }),
            ...parseRichTextRuns(qa.question, { bold: true, size: 21 }),
          ],
        }),
        new Paragraph({
          alignment: AlignmentType.JUSTIFIED,
          indent: { left: 220 },
          spacing: { after: 80 },
          children: [
            new TextRun({ text: 'Answer: ', bold: true, font: 'Georgia', size: 20, color: '14532D' }),
            ...parseRichTextRuns(qa.answer, { size: 20, color: '14532D' }),
          ],
        })
      );
    }

    bodyChildren.push(
      makeBookmarkedHeading(2, `Chapter ${ch.chapterNumber} References`, { color: '1E3A8A', before: 180, after: 80 })
    );
    ch.references.forEach((ref, idx) => {
      bodyChildren.push(
        new Paragraph({
          alignment: AlignmentType.JUSTIFIED,
          spacing: { after: 45 },
          children: [new TextRun({ text: `[${idx + 1}] ${ref}`, font: 'Georgia', size: 18, color: '57534E' })],
        })
      );
    });
  }

  // 5. APPENDIX A: BEGINNER RESEARCH GUIDE + 54 RESEARCH PAPERS WORD TABLE
  bodyChildren.push(
    new Paragraph({ children: [new PageBreak()] }),
    makeBookmarkedHeading(1, 'Appendix A: Master Compendium of 54 Seminal Research Papers', { after: 140 }),
    makeBookmarkedHeading(2, APPENDIX_A_BEGINNER_GUIDE.title, { color: '1C1917', before: 80, after: 90 }),
    ...proseToParagraphs(APPENDIX_A_BEGINNER_GUIDE.intro)
  );
  APPENDIX_A_BEGINNER_GUIDE.readingMethod.forEach((step, idx) => {
    bodyChildren.push(
      new Paragraph({
        alignment: AlignmentType.JUSTIFIED,
        indent: { left: 280 },
        spacing: { after: 70 },
        children: [new TextRun({ text: `${idx + 1}. ${step}`, font: 'Georgia', size: 21 })],
      })
    );
  });
  for (const w of APPENDIX_A_BEGINNER_GUIDE.researchWaves) {
    bodyChildren.push(
      new Paragraph({
        alignment: AlignmentType.JUSTIFIED,
        bullet: { level: 0 },
        spacing: { after: 70 },
        children: [
          new TextRun({ text: `${w.wave}: `, bold: true, font: 'Georgia', size: 20 }),
          new TextRun({ text: w.summary, font: 'Georgia', size: 20 }),
        ],
      })
    );
  }

  const colWidthsPct = [6, 26, 13, 21, 34];
  const headerRow = new TableRow({
    tableHeader: true,
    cantSplit: true,
    children: ['#', 'Paper & Authors', 'Platform', 'AI / ML Technique', 'Dataset & Key Findings'].map(
      (label, cIdx) =>
        new TableCell({
          width: { size: colWidthsPct[cIdx], type: WidthType.PERCENTAGE },
          shading: { type: ShadingType.CLEAR, fill: '1E3A8A' },
          children: [
            new Paragraph({
              alignment: AlignmentType.LEFT,
              children: [new TextRun({ text: label, bold: true, color: 'FFFFFF', size: 15, font: 'Calibri' })],
            }),
          ],
        })
    ),
  });

  const paperRows = APPENDIX_A_PAPERS.map(
    (p) =>
      new TableRow({
        cantSplit: true,
        children: [
          String(p.id),
          `${p.title} (${p.authorsYear}, ${p.venue})`,
          p.platform,
          p.technique,
          `${p.dataset} — ${p.keyFindings}`,
        ].map(
          (val, cIdx) =>
            new TableCell({
              width: { size: colWidthsPct[cIdx], type: WidthType.PERCENTAGE },
              children: [
                new Paragraph({
                  alignment: AlignmentType.LEFT,
                  children: [new TextRun({ text: val, size: 14, font: 'Calibri' })],
                }),
              ],
            })
        ),
      })
  );

  bodyChildren.push(
    new Paragraph({ spacing: { before: 120, after: 80 }, children: [] }),
    new Table({
      width: { size: 100, type: WidthType.PERCENTAGE },
      rows: [headerRow, ...paperRows],
    })
  );

  // 6. APPENDIX B: SETUP GUIDE + PYTHON LAB + EXPECTED OUTPUT + 5 EXERCISES
  bodyChildren.push(
    new Paragraph({ children: [new PageBreak()] }),
    makeBookmarkedHeading(1, 'Appendix B: Beginner’s Python Anomaly Detection Walkthrough', { after: 140 }),
    makeBookmarkedHeading(2, APPENDIX_B_SETUP_GUIDE.title, { color: '1C1917', before: 80, after: 90 })
  );
  for (const method of APPENDIX_B_SETUP_GUIDE.methods) {
    bodyChildren.push(
      new Paragraph({
        heading: HeadingLevel.HEADING_3,
        alignment: AlignmentType.LEFT,
        keepNext: true,
        spacing: { before: 120, after: 60 },
        children: [new TextRun({ text: method.name, bold: true, font: 'Georgia', color: '1E3A8A' })],
      })
    );
    method.steps.forEach((s, idx) => {
      bodyChildren.push(
        new Paragraph({
          alignment: AlignmentType.JUSTIFIED,
          indent: { left: 280 },
          spacing: { after: 55 },
          children: [new TextRun({ text: `${idx + 1}. ${s}`, font: 'Georgia', size: 20 })],
        })
      );
    });
  }
  for (const step of APPENDIX_B_WALKTHROUGH_STEPS) {
    bodyChildren.push(
      new Paragraph({
        alignment: AlignmentType.JUSTIFIED,
        bullet: { level: 0 },
        spacing: { after: 75 },
        children: [
          new TextRun({ text: `${step.step}: `, bold: true, font: 'Georgia', size: 20 }),
          new TextRun({ text: step.explanation, font: 'Georgia', size: 20 }),
        ],
      })
    );
  }
  bodyChildren.push(
    new Paragraph({
      alignment: AlignmentType.LEFT,
      shading: { type: ShadingType.CLEAR, fill: 'F2EFE9' },
      spacing: { before: 140, after: 140 },
      children: multilineCodeRuns(APPENDIX_B_PYTHON_CODE, 14),
    }),
    makeBookmarkedHeading(2, 'Understanding Your Expected Terminal Output', { color: '1E3A8A', before: 160, after: 80 }),
    ...proseToParagraphs(APPENDIX_B_SETUP_GUIDE.expectedOutputWalkthrough),
    makeBookmarkedHeading(2, 'Hands-On Student Practice Exercises', { color: '1E3A8A', before: 160, after: 80 })
  );
  for (const ex of APPENDIX_B_SETUP_GUIDE.studentExercises) {
    bodyChildren.push(
      new Paragraph({
        alignment: AlignmentType.JUSTIFIED,
        bullet: { level: 0 },
        spacing: { after: 75 },
        children: [
          new TextRun({ text: `${ex.exercise}: `, bold: true, font: 'Georgia', size: 20 }),
          new TextRun({ text: ex.prompt, font: 'Georgia', size: 20 }),
        ],
      })
    );
  }

  // 7. COMPREHENSIVE GLOSSARY & MASTER BIBLIOGRAPHY (NO APPENDIX C INSIDE THE BOOK)
  bodyChildren.push(
    new Paragraph({ children: [new PageBreak()] }),
    makeBookmarkedHeading(1, `Comprehensive Glossary of Terms (A–Z, ${GLOSSARY_TERMS.length} Entries)`, { after: 140 })
  );
  for (const item of GLOSSARY_TERMS) {
    bodyChildren.push(
      new Paragraph({
        alignment: AlignmentType.JUSTIFIED,
        spacing: { after: 75 },
        children: [
          new TextRun({ text: `${item.term}: `, bold: true, font: 'Georgia', size: 20 }),
          ...parseRichTextRuns(item.definition),
        ],
      })
    );
  }

  bodyChildren.push(
    new Paragraph({ children: [new PageBreak()] }),
    makeBookmarkedHeading(1, 'Master Bibliography', { after: 140 })
  );
  MASTER_BIBLIOGRAPHY.forEach((entry, idx) => {
    bodyChildren.push(
      new Paragraph({
        alignment: AlignmentType.JUSTIFIED,
        spacing: { after: 75 },
        children: [new TextRun({ text: `[${idx + 1}] ${entry}`, font: 'Georgia', size: 18 })],
      })
    );
  });

  // BUILD DIRECT <w:body>-LEVEL CUSTOM HYPERLINKED TABLE OF CONTENTS (NO <w:sdt> WRAPPER)
  const tocSectionChildren: FileChild[] = [
    new Paragraph({
      heading: HeadingLevel.HEADING_1,
      alignment: AlignmentType.LEFT,
      keepNext: true,
      spacing: { after: 180 },
      children: [
        new Bookmark({
          id: 'toc',
          children: [
            new TextRun({
              text: 'Table of Contents',
              font: 'Georgia',
              bold: true,
              size: 32,
              color: '1E3A8A',
            }),
          ],
        }),
      ],
    }),
  ];

  for (const rec of tocRecords) {
    const linkChildren: ParagraphChild[] = [
      new TextRun({
        text: rec.title,
        font: 'Georgia',
        size: rec.level === 1 ? 20 : 18,
        bold: rec.level === 1,
        color: rec.level === 1 ? '1E3A8A' : '1C1917',
      }),
    ];
    if (isPrintMode) {
      linkChildren.push(
        new TextRun({ children: [new Tab()], font: 'Georgia', size: 18 }),
        new SimpleField(`PAGEREF ${rec.anchor} \\h`, '#')
      );
    }

    tocSectionChildren.push(
      new Paragraph({
        style: rec.level === 1 ? 'TOC1' : 'TOC2',
        alignment: AlignmentType.LEFT,
        tabStops: isPrintMode
          ? [{ type: TabStopType.RIGHT, position: safeTabPosTwips, leader: LeaderType.DOT }]
          : undefined,
        children: [
          new InternalHyperlink({
            anchor: rec.anchor,
            children: linkChildren,
          }),
        ],
      })
    );
  }

  const romanFrontChildren: FileChild[] = [
    ...romanBeforeToc,
    ...tocSectionChildren,
    ...romanAfterToc,
  ];

  // Strict 6" x 9" Print Geometry (No Bleed, Mirror Margins):
  // Paperback: 0.75" left (1080) + 0.25" gutter (360) = 1.00" inside (>= 0.625"/0.75"); 0.625" outer (900)
  // Hardcover: 0.75" left (1080) + 0.30" gutter (432) = 1.05" inside (>= 0.625"/0.75" max); 0.625" outer (900)
  const bookPageMargin = {
    top: 1080,
    bottom: 1080,
    left: 1080,
    right: 900,
    gutter: isHardcover ? 432 : 360,
    header: 576,
    footer: 576,
  };
  const bookPageSize = { width: 8640, height: 12960 };

  const makeHeader = (text: string, align: (typeof AlignmentType)[keyof typeof AlignmentType]) =>
    new Header({
      children: [
        new Paragraph({
          alignment: align,
          children: [
            new TextRun({
              text,
              size: 16,
              font: 'Georgia',
              color: '78716C',
            }),
          ],
        }),
      ],
    });

  const makeFooter = (showPageNum: boolean) =>
    new Footer({
      children: showPageNum
        ? [
            new Paragraph({
              alignment: AlignmentType.CENTER,
              children: [
                new TextRun({ children: [PageNumber.CURRENT], size: 17, font: 'Georgia', color: '57534E' }),
              ],
            }),
          ]
        : [new Paragraph({ children: [] })],
    });

  const doc = new Document({
    creator: 'Mr. Antosh Madappa Dyade, Mrs. Maheshwari Antosh Dyade, Mr. Krishan Antosh Dyade',
    title: BOOK_META.title,
    description: BOOK_META.subtitle,
    styles: buildBookDocumentStyles(),
    evenAndOddHeaderAndFooters: true,
    features: {
      updateFields: true,
    },
    sections: [
      // Section 1: Unnumbered Preliminaries (Title, Copyright, Declaration, Dedication)
      {
        properties: {
          page: {
            size: bookPageSize,
            margin: bookPageMargin,
          },
        },
        headers: {
          default: makeHeader('', AlignmentType.RIGHT),
          even: makeHeader('', AlignmentType.LEFT),
        },
        footers: {
          default: makeFooter(false),
          even: makeFooter(false),
        },
        children: prelimChildren,
      },
      // Section 2: Front Matter Continuation with Lowercase Roman Numerals (i, ii, iii...)
      {
        properties: {
          type: SectionType.NEXT_PAGE,
          page: {
            size: bookPageSize,
            margin: bookPageMargin,
            pageNumbers: {
              start: 1,
              formatType: NumberFormat.LOWER_ROMAN,
            },
          },
        },
        headers: {
          default: makeHeader('Guardians of the Ledger  ·  Front Matter', AlignmentType.RIGHT),
          even: makeHeader('Mr. Antosh Madappa Dyade et al.', AlignmentType.LEFT),
        },
        footers: {
          default: makeFooter(true),
          even: makeFooter(true),
        },
        children: romanFrontChildren,
      },
      // Section 3: Body Matter Restarting at Arabic Page 1 (Chapters 1-10, Appendices A-B, Glossary, Bibliography)
      {
        properties: {
          type: SectionType.NEXT_PAGE,
          titlePage: true,
          page: {
            size: bookPageSize,
            margin: bookPageMargin,
            pageNumbers: {
              start: 1,
              formatType: NumberFormat.DECIMAL,
            },
          },
        },
        headers: {
          first: makeHeader('', AlignmentType.RIGHT),
          even: makeHeader('Mr. Antosh Madappa Dyade et al.', AlignmentType.LEFT),
          default: makeHeader('Guardians of the Ledger  ·  First Edition, 2026', AlignmentType.RIGHT),
        },
        footers: {
          first: makeFooter(true),
          even: makeFooter(true),
          default: makeFooter(true),
        },
        children: bodyChildren,
      },
    ],
  });

  // Inject <w:mirrorMargins/> into word/settings.xml for recto/verso spine binding
  const settingsRoot = (doc.Settings as unknown as { root: XmlComponent[] }).root;
  if (Array.isArray(settingsRoot) && settingsRoot.length >= 2) {
    settingsRoot.splice(2, 0, new BuilderElement({ name: 'w:mirrorMargins' }));
  }

  return Packer.toBlob(doc);
}
