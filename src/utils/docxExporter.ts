import {
  AlignmentType,
  BorderStyle,
  Document,
  Footer,
  Header,
  HeadingLevel,
  ImageRun,
  Packer,
  PageBreak,
  PageNumber,
  Paragraph,
  ShadingType,
  Table,
  TableCell,
  TableRow,
  TextRun,
  WidthType,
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
import { BOOK_META, FRONT_MATTER_EXTENDED, TABLE_OF_CONTENTS } from '../data/frontMatter';
import { ALL_CHAPTERS } from '../data/allChapters';
import { BOOK_IMAGES, type MathToken } from '../data/bookTypes';
import { APPENDIX_A_PAPERS } from '../data/appendixPapers';
import { APPENDIX_A_BEGINNER_GUIDE } from '../data/appendixABeginnerGuide';
import {
  APPENDIX_B_PYTHON_CODE,
  APPENDIX_B_WALKTHROUGH_STEPS,
  APPENDIX_B_SETUP_GUIDE,
} from '../data/appendixCode';
import { AMAZON_KDP_PUBLISHING_GUIDE } from '../data/appendixPublishing';
import { GLOSSARY_TERMS, MASTER_BIBLIOGRAPHY } from '../data/glossaryAndBib';
import {
  SYNTHETIC_CHAPTER_CHARTS,
  dataUrlToUint8Array,
  renderChapterChartToDataUrl,
} from './chapterChartRenderer';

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

function buildWordEquation(latex: string, fallbackTokens?: MathToken[]): DocxMath {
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

function multilineCodeRuns(code: string, fontSize = 15): TextRun[] {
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

function parseRichTextRuns(text: string): (TextRun | DocxMath)[] {
  const runs: (TextRun | DocxMath)[] = [];
  const pattern = /(\*\*[^*]+\*\*|`[^`]+`|\*[^*]+\*|\$\$[^$]+\$\$|\$[^$]+\$)/g;
  let last = 0;
  let match: RegExpExecArray | null;

  while ((match = pattern.exec(text)) !== null) {
    if (match.index > last) {
      runs.push(new TextRun({ text: text.slice(last, match.index), font: 'Georgia', size: 22 }));
    }
    const raw = match[0];
    if (raw.startsWith('**')) {
      runs.push(new TextRun({ text: raw.slice(2, -2), bold: true, font: 'Georgia', size: 22 }));
    } else if (raw.startsWith('`')) {
      runs.push(new TextRun({ text: raw.slice(1, -1), font: 'Consolas', size: 19, color: '1E3A8A' }));
    } else if (raw.startsWith('$$') && raw.endsWith('$$')) {
      runs.push(buildWordEquation(raw.slice(2, -2)));
    } else if (raw.startsWith('$') && raw.endsWith('$')) {
      runs.push(buildWordEquation(raw.slice(1, -1)));
    } else if (raw.startsWith('*')) {
      runs.push(new TextRun({ text: raw.slice(1, -1), italics: true, font: 'Georgia', size: 22 }));
    }
    last = pattern.lastIndex;
  }
  if (last < text.length) {
    runs.push(new TextRun({ text: text.slice(last), font: 'Georgia', size: 22 }));
  }
  return runs;
}

function proseToParagraphs(prose: string): Paragraph[] {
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
            spacing: { before: 160, after: 80 },
            children: [
              new TextRun({
                text: cleanLine.replace(/^####\s+/, ''),
                bold: true,
                font: 'Georgia',
                color: '1E3A8A',
              }),
            ],
          })
        );
      } else if (/^[*•-]\s+/.test(cleanLine)) {
        out.push(
          new Paragraph({
            bullet: { level: 0 },
            spacing: { after: 100, line: 330 },
            children: parseRichTextRuns(cleanLine.replace(/^[*•-]\s+/, '')),
          })
        );
      } else if (/^\d+\.\s+/.test(cleanLine)) {
        out.push(
          new Paragraph({
            indent: { left: 320 },
            spacing: { after: 100, line: 330 },
            children: parseRichTextRuns(cleanLine),
          })
        );
      } else {
        out.push(
          new Paragraph({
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

export async function generateCompleteBookDocx(): Promise<Blob> {
  const imageKeys = Object.values(BOOK_IMAGES);
  const loadedEntries = await Promise.all(
    imageKeys.map(async (p) => [p, await fetchImageBytes(p)] as const)
  );
  const imageCache = new Map<string, Uint8Array | null>(loadedEntries);

  const syntheticChartCache = new Map<number, Uint8Array>();
  for (const spec of SYNTHETIC_CHAPTER_CHARTS) {
    const dataUrl = renderChapterChartToDataUrl(spec.chapterNumber);
    if (dataUrl) {
      syntheticChartCache.set(spec.chapterNumber, dataUrlToUint8Array(dataUrl));
    }
  }

  const children: (Paragraph | Table)[] = [];

  // 1. COVER & TITLE PAGE (SIZED FOR 6" x 9" KDP TEXTBOOK TRIM)
  const coverBytes = imageCache.get(BOOK_IMAGES.cover);
  children.push(
    new Paragraph({
      alignment: AlignmentType.CENTER,
      spacing: { before: 180, after: 120 },
      children: [
        new TextRun({
          text: BOOK_META.title.toUpperCase(),
          bold: true,
          size: 44,
          font: 'Georgia',
          color: '1E3A8A',
        }),
      ],
    }),
    new Paragraph({
      alignment: AlignmentType.CENTER,
      spacing: { after: 220 },
      children: [
        new TextRun({
          text: BOOK_META.subtitle,
          italics: true,
          size: 24,
          font: 'Georgia',
          color: '44403C',
        }),
      ],
    })
  );

  if (coverBytes) {
    children.push(
      new Paragraph({
        alignment: AlignmentType.CENTER,
        spacing: { after: 220 },
        children: [
          new ImageRun({
            type: 'jpg',
            data: coverBytes,
            transformation: { width: 280, height: 373 },
          }),
        ],
      })
    );
  }

  children.push(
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
          text: `${BOOK_META.edition}  |  ${BOOK_META.publisher}`,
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
          text: BOOK_META.trimSize,
          size: 18,
          font: 'Georgia',
          color: '57534E',
        }),
      ],
    }),
    new Paragraph({ children: [new PageBreak()] })
  );

  // 2. COPYRIGHT, AUTHORS' DECLARATION STATEMENT, DEDICATION, ACKNOWLEDGMENTS, AUTHOR BIOS, PREFACE & PRIMER
  children.push(
    new Paragraph({
      heading: HeadingLevel.HEADING_1,
      spacing: { after: 160 },
      children: [new TextRun({ text: 'Copyright & Publisher Disclaimer', font: 'Georgia', bold: true, color: '1E3A8A' })],
    }),
    ...proseToParagraphs(FRONT_MATTER_EXTENDED.copyright),
    new Paragraph({ children: [new PageBreak()] }),
    new Paragraph({
      heading: HeadingLevel.HEADING_1,
      spacing: { after: 160 },
      children: [new TextRun({ text: 'Authors’ Declaration Statement', font: 'Georgia', bold: true, color: '1E3A8A' })],
    }),
    ...proseToParagraphs(FRONT_MATTER_EXTENDED.declaration),
    new Paragraph({ children: [new PageBreak()] }),
    new Paragraph({
      heading: HeadingLevel.HEADING_1,
      spacing: { after: 160 },
      children: [new TextRun({ text: 'Dedication', font: 'Georgia', bold: true, color: '1E3A8A' })],
    }),
    ...proseToParagraphs(FRONT_MATTER_EXTENDED.dedication),
    new Paragraph({
      heading: HeadingLevel.HEADING_1,
      spacing: { before: 280, after: 140 },
      children: [new TextRun({ text: 'Acknowledgments', font: 'Georgia', bold: true, color: '1E3A8A' })],
    }),
    ...proseToParagraphs(FRONT_MATTER_EXTENDED.acknowledgments),
    new Paragraph({ children: [new PageBreak()] }),
    new Paragraph({
      heading: HeadingLevel.HEADING_1,
      spacing: { after: 160 },
      children: [new TextRun({ text: 'About the Authors', font: 'Georgia', bold: true, color: '1E3A8A' })],
    }),
    ...FRONT_MATTER_EXTENDED.authors.flatMap((a) => [
      new Paragraph({
        heading: HeadingLevel.HEADING_2,
        spacing: { before: 160, after: 50 },
        children: [new TextRun({ text: a.name, bold: true, font: 'Georgia', color: '1C1917' })],
      }),
      new Paragraph({
        spacing: { after: 80 },
        children: [new TextRun({ text: a.affiliation, italics: true, size: 19, font: 'Georgia', color: '1E3A8A' })],
      }),
      ...proseToParagraphs(a.bio),
    ]),
    new Paragraph({ children: [new PageBreak()] }),
    new Paragraph({
      heading: HeadingLevel.HEADING_1,
      spacing: { after: 160 },
      children: [new TextRun({ text: 'Preface: From Zero Knowledge to AI Guardians', font: 'Georgia', bold: true, color: '1E3A8A' })],
    }),
    ...proseToParagraphs(FRONT_MATTER_EXTENDED.preface),
    new Paragraph({ children: [new PageBreak()] }),
    new Paragraph({
      heading: HeadingLevel.HEADING_1,
      spacing: { after: 160 },
      children: [new TextRun({ text: FRONT_MATTER_EXTENDED.primerTitle, font: 'Georgia', bold: true, color: '1E3A8A' })],
    }),
    ...proseToParagraphs(FRONT_MATTER_EXTENDED.primerBody),
    new Paragraph({ children: [new PageBreak()] })
  );

  // 3. COMPLETE TABLE OF CONTENTS
  children.push(
    new Paragraph({
      heading: HeadingLevel.HEADING_1,
      spacing: { after: 200 },
      children: [new TextRun({ text: 'Table of Contents (Complete 10-Chapter Edition)', font: 'Georgia', bold: true, color: '1E3A8A' })],
    })
  );
  for (const entry of TABLE_OF_CONTENTS) {
    children.push(
      new Paragraph({
        spacing: { before: 120, after: 50 },
        children: [
          new TextRun({
            text: `${entry.number}: ${entry.title}`,
            bold: true,
            size: entry.part ? 23 : 21,
            color: entry.part ? '1E3A8A' : '1C1917',
            font: 'Georgia',
          }),
        ],
      })
    );
    for (const sec of entry.sections) {
      children.push(
        new Paragraph({
          indent: { left: 320 },
          spacing: { after: 35 },
          children: [new TextRun({ text: sec, size: 19, font: 'Georgia', color: '57534E' })],
        })
      );
    }
  }

  // 3B. LIST OF FIGURES, CHARTS & MATHEMATICAL EQUATIONS (SUBMISSION REFERENCE INDEX)
  children.push(
    new Paragraph({ children: [new PageBreak()] }),
    new Paragraph({
      heading: HeadingLevel.HEADING_1,
      spacing: { after: 160 },
      children: [new TextRun({ text: 'List of Figures, Charts & Mathematical Equations', font: 'Georgia', bold: true, color: '1E3A8A' })],
    })
  );
  for (const ch of ALL_CHAPTERS) {
    const chChart = SYNTHETIC_CHAPTER_CHARTS.find((c) => c.chapterNumber === ch.chapterNumber);
    for (const fig of ch.graphics) {
      children.push(
        new Paragraph({
          spacing: { after: 45 },
          children: [new TextRun({ text: `Ch ${ch.chapterNumber} · ${fig.caption}`, size: 18, font: 'Georgia' })],
        })
      );
    }
    if (chChart) {
      children.push(
        new Paragraph({
          spacing: { after: 45 },
          children: [new TextRun({ text: `Ch ${ch.chapterNumber} · ${chChart.caption}`, size: 18, font: 'Georgia' })],
        })
      );
    }
    for (const diag of ch.diagrams) {
      children.push(
        new Paragraph({
          spacing: { after: 45 },
          children: [new TextRun({ text: `Ch ${ch.chapterNumber} · ${diag.caption}`, size: 18, font: 'Georgia' })],
        })
      );
    }
    for (const eq of ch.equations) {
      children.push(
        new Paragraph({
          spacing: { after: 45 },
          children: [new TextRun({ text: `Ch ${ch.chapterNumber} [Eq.] · ${eq.label}`, size: 18, font: 'Georgia', color: '57534E' })],
        })
      );
    }
  }

  // 4. ALL 10 COMPLETE CHAPTERS WITH GRAPHICS & WORD EQUATION EDITOR (OMML)
  for (const ch of ALL_CHAPTERS) {
    children.push(
      new Paragraph({ children: [new PageBreak()] }),
      new Paragraph({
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
      new Paragraph({
        heading: HeadingLevel.HEADING_1,
        spacing: { after: 100 },
        children: [new TextRun({ text: ch.title, bold: true, size: 32, font: 'Georgia', color: '1C1917' })],
      }),
      new Paragraph({
        spacing: { after: 200 },
        children: [new TextRun({ text: ch.subtitle, italics: true, size: 22, font: 'Georgia', color: '57534E' })],
      })
    );

    children.push(
      new Paragraph({
        heading: HeadingLevel.HEADING_2,
        spacing: { before: 140, after: 90 },
        children: [new TextRun({ text: 'Chapter Learning Objectives', bold: true, font: 'Georgia', color: '1E3A8A' })],
      })
    );
    for (const obj of ch.learningObjectives) {
      children.push(
        new Paragraph({
          bullet: { level: 0 },
          spacing: { after: 80 },
          children: parseRichTextRuns(obj),
        })
      );
    }

    children.push(
      new Paragraph({
        heading: HeadingLevel.HEADING_2,
        spacing: { before: 200, after: 90 },
        children: [new TextRun({ text: 'Everyday Analogy Introduction', bold: true, font: 'Georgia', color: '1E3A8A' })],
      }),
      ...proseToParagraphs(ch.analogyIntro)
    );

    for (const sec of ch.sections) {
      children.push(
        new Paragraph({
          heading: HeadingLevel.HEADING_2,
          spacing: { before: 220, after: 90 },
          children: [new TextRun({ text: sec.heading, bold: true, font: 'Georgia', color: '1C1917' })],
        })
      );
      for (const sub of sec.subsections) {
        children.push(
          new Paragraph({
            heading: HeadingLevel.HEADING_3,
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
        children.push(
          new Paragraph({
            alignment: AlignmentType.CENTER,
            spacing: { before: 200, after: 90 },
            children: [
              new ImageRun({
                type: 'jpg',
                data: imgBytes,
                transformation: { width: 400, height: 225 },
              }),
            ],
          })
        );
      }
      children.push(
        new Paragraph({
          alignment: AlignmentType.CENTER,
          spacing: { after: 110 },
          children: [new TextRun({ text: fig.caption, bold: true, italics: true, size: 19, font: 'Georgia', color: '1E3A8A' })],
        })
      );
      fig.walkthrough.forEach((step, idx) => {
        children.push(
          new Paragraph({
            indent: { left: 280 },
            spacing: { after: 60 },
            children: [new TextRun({ text: `${idx + 1}. ${step}`, size: 20, font: 'Georgia', color: '44403C' })],
          })
        );
      });
    }

    const chartSpec = SYNTHETIC_CHAPTER_CHARTS.find((c) => c.chapterNumber === ch.chapterNumber);
    const chartBytes = syntheticChartCache.get(ch.chapterNumber);
    if (chartSpec && chartBytes) {
      children.push(
        new Paragraph({
          alignment: AlignmentType.CENTER,
          spacing: { before: 200, after: 90 },
          children: [
            new ImageRun({
              type: 'png',
              data: chartBytes,
              transformation: { width: 400, height: 225 },
            }),
          ],
        }),
        new Paragraph({
          alignment: AlignmentType.CENTER,
          spacing: { after: 110 },
          children: [new TextRun({ text: chartSpec.caption, bold: true, italics: true, size: 19, font: 'Georgia', color: '1E3A8A' })],
        })
      );
      chartSpec.walkthrough.forEach((step, idx) => {
        children.push(
          new Paragraph({
            indent: { left: 280 },
            spacing: { after: 60 },
            children: [new TextRun({ text: `${idx + 1}. ${step}`, size: 20, font: 'Georgia', color: '44403C' })],
          })
        );
      });
    }

    for (const diag of ch.diagrams) {
      children.push(
        new Paragraph({
          spacing: { before: 180, after: 80 },
          children: [new TextRun({ text: diag.caption, bold: true, size: 20, font: 'Georgia', color: '1E3A8A' })],
        }),
        new Paragraph({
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
        children.push(
          new Paragraph({
            indent: { left: 280 },
            spacing: { after: 60 },
            children: [new TextRun({ text: `${idx + 1}. ${step}`, size: 20, font: 'Georgia', color: '44403C' })],
          })
        );
      });
    }

    if (ch.equations.length > 0) {
      children.push(
        new Paragraph({
          heading: HeadingLevel.HEADING_2,
          spacing: { before: 220, after: 110 },
          children: [new TextRun({ text: 'Mathematical & Algorithmic Intuition (Word Equation Editor)', bold: true, font: 'Georgia', color: '1E3A8A' })],
        })
      );
      for (const eq of ch.equations) {
        children.push(
          new Paragraph({
            spacing: { before: 130, after: 75 },
            children: [new TextRun({ text: eq.label, bold: true, size: 21, font: 'Georgia' })],
          }),
          new Paragraph({
            alignment: AlignmentType.CENTER,
            spacing: { before: 90, after: 110 },
            children: [buildWordEquation(eq.latex, eq.omml)],
          }),
          new Paragraph({
            spacing: { after: 75 },
            children: [
              new TextRun({ text: 'Plain-English Meaning: ', bold: true, font: 'Georgia', size: 21 }),
              new TextRun({ text: eq.plainEnglish, font: 'Georgia', size: 21 }),
            ],
          })
        );
        eq.numericalExample.forEach((step, idx) => {
          children.push(
            new Paragraph({
              indent: { left: 280 },
              spacing: { after: 55 },
              children: [new TextRun({ text: `${idx + 1}. ${step}`, font: 'Consolas', size: 17, color: '44403C' })],
            })
          );
        });
      }
    }

    children.push(
      new Paragraph({
        heading: HeadingLevel.HEADING_2,
        spacing: { before: 200, after: 90 },
        children: [new TextRun({ text: 'Key Peer-Reviewed Research Papers', bold: true, font: 'Georgia', color: '1E3A8A' })],
      })
    );
    for (const p of ch.paperSummaries) {
      children.push(
        new Paragraph({
          spacing: { before: 90, after: 35 },
          children: [new TextRun({ text: `${p.citation} — ${p.title} (${p.venue})`, bold: true, font: 'Georgia', size: 21 })],
        }),
        new Paragraph({
          indent: { left: 220 },
          spacing: { after: 80 },
          children: [
            new TextRun({
              text: `Problem: ${p.problem} | Method: ${p.method} | Results: ${p.results}`,
              font: 'Georgia',
              size: 20,
              color: '44403C',
            }),
          ],
        })
      );
    }

    children.push(
      new Paragraph({
        heading: HeadingLevel.HEADING_2,
        spacing: { before: 200, after: 90 },
        children: [new TextRun({ text: ch.caseStudy.title, bold: true, font: 'Georgia', color: '1E3A8A' })],
      }),
      ...proseToParagraphs(ch.caseStudy.narrative)
    );

    children.push(
      new Paragraph({
        heading: HeadingLevel.HEADING_2,
        spacing: { before: 180, after: 80 },
        children: [new TextRun({ text: 'Chapter Summary & Key Takeaways', bold: true, font: 'Georgia', color: '1E3A8A' })],
      })
    );
    for (const tk of ch.takeaways) {
      children.push(new Paragraph({ bullet: { level: 0 }, spacing: { after: 60 }, children: parseRichTextRuns(tk) }));
    }

    children.push(
      new Paragraph({
        heading: HeadingLevel.HEADING_2,
        spacing: { before: 180, after: 80 },
        children: [new TextRun({ text: 'Review Questions & Answer Key', bold: true, font: 'Georgia', color: '1E3A8A' })],
      })
    );
    for (const qa of ch.reviewQuestions) {
      children.push(
        new Paragraph({
          spacing: { before: 80, after: 35 },
          children: [new TextRun({ text: `Q${qa.number}: ${qa.question}`, bold: true, font: 'Georgia', size: 21 })],
        }),
        new Paragraph({
          indent: { left: 220 },
          spacing: { after: 80 },
          children: [new TextRun({ text: `Answer: ${qa.answer}`, font: 'Georgia', size: 20, color: '14532D' })],
        })
      );
    }

    children.push(
      new Paragraph({
        heading: HeadingLevel.HEADING_2,
        spacing: { before: 180, after: 80 },
        children: [new TextRun({ text: `Chapter ${ch.chapterNumber} References`, bold: true, font: 'Georgia', color: '1E3A8A' })],
      })
    );
    ch.references.forEach((ref, idx) => {
      children.push(
        new Paragraph({
          spacing: { after: 45 },
          children: [new TextRun({ text: `[${idx + 1}] ${ref}`, font: 'Georgia', size: 18, color: '57534E' })],
        })
      );
    });
  }

  // 5. APPENDIX A: BEGINNER RESEARCH GUIDE + 54 RESEARCH PAPERS WORD TABLE
  children.push(
    new Paragraph({ children: [new PageBreak()] }),
    new Paragraph({
      heading: HeadingLevel.HEADING_1,
      spacing: { after: 140 },
      children: [new TextRun({ text: 'Appendix A: Master Compendium of 54 Seminal Research Papers', bold: true, font: 'Georgia', color: '1E3A8A' })],
    }),
    new Paragraph({
      heading: HeadingLevel.HEADING_2,
      spacing: { after: 90 },
      children: [new TextRun({ text: APPENDIX_A_BEGINNER_GUIDE.title, bold: true, font: 'Georgia', color: '1C1917' })],
    }),
    ...proseToParagraphs(APPENDIX_A_BEGINNER_GUIDE.intro)
  );
  APPENDIX_A_BEGINNER_GUIDE.readingMethod.forEach((step, idx) => {
    children.push(
      new Paragraph({
        indent: { left: 280 },
        spacing: { after: 70 },
        children: [new TextRun({ text: `${idx + 1}. ${step}`, font: 'Georgia', size: 21 })],
      })
    );
  });
  for (const w of APPENDIX_A_BEGINNER_GUIDE.researchWaves) {
    children.push(
      new Paragraph({
        bullet: { level: 0 },
        spacing: { after: 70 },
        children: [
          new TextRun({ text: `${w.wave}: `, bold: true, font: 'Georgia', size: 20 }),
          new TextRun({ text: w.summary, font: 'Georgia', size: 20 }),
        ],
      })
    );
  }

  const headerRow = new TableRow({
    tableHeader: true,
    children: ['#', 'Paper & Authors', 'Platform', 'AI / ML Technique', 'Dataset & Key Findings'].map(
      (label) =>
        new TableCell({
          shading: { type: ShadingType.CLEAR, fill: '1E3A8A' },
          children: [
            new Paragraph({
              children: [new TextRun({ text: label, bold: true, color: 'FFFFFF', size: 16, font: 'Calibri' })],
            }),
          ],
        })
    ),
  });

  const paperRows = APPENDIX_A_PAPERS.map(
    (p) =>
      new TableRow({
        children: [
          String(p.id),
          `${p.title} (${p.authorsYear}, ${p.venue})`,
          p.platform,
          p.technique,
          `${p.dataset} — ${p.keyFindings}`,
        ].map(
          (val) =>
            new TableCell({
              children: [
                new Paragraph({
                  children: [new TextRun({ text: val, size: 15, font: 'Calibri' })],
                }),
              ],
            })
        ),
      })
  );

  children.push(
    new Paragraph({ spacing: { before: 120, after: 80 }, children: [] }),
    new Table({
      width: { size: 100, type: WidthType.PERCENTAGE },
      rows: [headerRow, ...paperRows],
    })
  );

  // 6. APPENDIX B: SETUP GUIDE + PYTHON LAB + EXPECTED OUTPUT + 5 EXERCISES
  children.push(
    new Paragraph({ children: [new PageBreak()] }),
    new Paragraph({
      heading: HeadingLevel.HEADING_1,
      spacing: { after: 140 },
      children: [new TextRun({ text: 'Appendix B: Beginner’s Python Anomaly Detection Walkthrough', bold: true, font: 'Georgia', color: '1E3A8A' })],
    }),
    new Paragraph({
      heading: HeadingLevel.HEADING_2,
      spacing: { after: 90 },
      children: [new TextRun({ text: APPENDIX_B_SETUP_GUIDE.title, bold: true, font: 'Georgia', color: '1C1917' })],
    })
  );
  for (const method of APPENDIX_B_SETUP_GUIDE.methods) {
    children.push(
      new Paragraph({
        heading: HeadingLevel.HEADING_3,
        spacing: { before: 120, after: 60 },
        children: [new TextRun({ text: method.name, bold: true, font: 'Georgia', color: '1E3A8A' })],
      })
    );
    method.steps.forEach((s, idx) => {
      children.push(
        new Paragraph({
          indent: { left: 280 },
          spacing: { after: 55 },
          children: [new TextRun({ text: `${idx + 1}. ${s}`, font: 'Georgia', size: 20 })],
        })
      );
    });
  }
  for (const step of APPENDIX_B_WALKTHROUGH_STEPS) {
    children.push(
      new Paragraph({
        bullet: { level: 0 },
        spacing: { after: 75 },
        children: [
          new TextRun({ text: `${step.step}: `, bold: true, font: 'Georgia', size: 20 }),
          new TextRun({ text: step.explanation, font: 'Georgia', size: 20 }),
        ],
      })
    );
  }
  children.push(
    new Paragraph({
      shading: { type: ShadingType.CLEAR, fill: 'F2EFE9' },
      spacing: { before: 140, after: 140 },
      children: multilineCodeRuns(APPENDIX_B_PYTHON_CODE, 14),
    }),
    new Paragraph({
      heading: HeadingLevel.HEADING_2,
      spacing: { before: 160, after: 80 },
      children: [new TextRun({ text: 'Understanding Your Expected Terminal Output', bold: true, font: 'Georgia', color: '1E3A8A' })],
    }),
    ...proseToParagraphs(APPENDIX_B_SETUP_GUIDE.expectedOutputWalkthrough),
    new Paragraph({
      heading: HeadingLevel.HEADING_2,
      spacing: { before: 160, after: 80 },
      children: [new TextRun({ text: 'Hands-On Student Practice Exercises', bold: true, font: 'Georgia', color: '1E3A8A' })],
    })
  );
  for (const ex of APPENDIX_B_SETUP_GUIDE.studentExercises) {
    children.push(
      new Paragraph({
        bullet: { level: 0 },
        spacing: { after: 75 },
        children: [
          new TextRun({ text: `${ex.exercise}: `, bold: true, font: 'Georgia', size: 20 }),
          new TextRun({ text: ex.prompt, font: 'Georgia', size: 20 }),
        ],
      })
    );
  }

  // 7. APPENDIX C: ZERO-COST AMAZON KDP PUBLISHING & GLOBAL DISTRIBUTION GUIDE
  children.push(
    new Paragraph({ children: [new PageBreak()] }),
    new Paragraph({
      heading: HeadingLevel.HEADING_1,
      spacing: { after: 120 },
      children: [new TextRun({ text: AMAZON_KDP_PUBLISHING_GUIDE.title, bold: true, font: 'Georgia', color: '1E3A8A' })],
    }),
    new Paragraph({
      spacing: { after: 140 },
      children: [new TextRun({ text: AMAZON_KDP_PUBLISHING_GUIDE.subtitle, italics: true, font: 'Georgia', size: 21, color: '57534E' })],
    }),
    ...proseToParagraphs(AMAZON_KDP_PUBLISHING_GUIDE.overview),
    new Table({
      width: { size: 100, type: WidthType.PERCENTAGE },
      rows: [
        new TableRow({
          tableHeader: true,
          children: ['Publishing Item', 'Upfront Cost', 'Details'].map(
            (h) =>
              new TableCell({
                shading: { type: ShadingType.CLEAR, fill: '1E3A8A' },
                children: [new Paragraph({ children: [new TextRun({ text: h, bold: true, color: 'FFFFFF', size: 18, font: 'Calibri' })] })],
              })
          ),
        }),
        ...AMAZON_KDP_PUBLISHING_GUIDE.whyZeroCostTable.map(
          (row) =>
            new TableRow({
              children: [row.item, row.cost, row.notes].map(
                (val) =>
                  new TableCell({
                    children: [new Paragraph({ children: [new TextRun({ text: val, size: 17, font: 'Calibri' })] })],
                  })
              ),
            })
        ),
      ],
    })
  );

  for (const step of AMAZON_KDP_PUBLISHING_GUIDE.steps) {
    children.push(
      new Paragraph({
        heading: HeadingLevel.HEADING_2,
        spacing: { before: 180, after: 75 },
        children: [
          new TextRun({
            text: `Step ${step.stepNumber}: ${step.title} (${step.cost})`,
            bold: true,
            font: 'Georgia',
            color: '1E3A8A',
          }),
        ],
      }),
      ...proseToParagraphs(step.summary)
    );
    for (const chk of step.checklist) {
      children.push(
        new Paragraph({
          bullet: { level: 0 },
          spacing: { after: 60 },
          children: parseRichTextRuns(chk),
        })
      );
    }
  }

  children.push(
    new Paragraph({
      heading: HeadingLevel.HEADING_2,
      spacing: { before: 180, after: 80 },
      children: [new TextRun({ text: 'Amazon KDP 6" × 9" Print Specifications', bold: true, font: 'Georgia', color: '1E3A8A' })],
    })
  );
  for (const sp of AMAZON_KDP_PUBLISHING_GUIDE.kdpPrintSpecs) {
    children.push(
      new Paragraph({
        bullet: { level: 0 },
        spacing: { after: 60 },
        children: [
          new TextRun({ text: `${sp.spec}: `, bold: true, font: 'Georgia', size: 20 }),
          new TextRun({ text: sp.value, font: 'Georgia', size: 20 }),
        ],
      })
    );
  }
  children.push(
    new Paragraph({
      heading: HeadingLevel.HEADING_2,
      spacing: { before: 180, after: 80 },
      children: [new TextRun({ text: 'Ready-to-Use Amazon Listing Blurb', bold: true, font: 'Georgia', color: '1E3A8A' })],
    }),
    ...proseToParagraphs(AMAZON_KDP_PUBLISHING_GUIDE.amazonListingBlurb),
    new Paragraph({
      heading: HeadingLevel.HEADING_2,
      spacing: { before: 180, after: 80 },
      children: [new TextRun({ text: 'Additional $0 Global Distribution Platforms', bold: true, font: 'Georgia', color: '1E3A8A' })],
    })
  );
  for (const ch of AMAZON_KDP_PUBLISHING_GUIDE.additionalFreeChannels) {
    children.push(
      new Paragraph({
        bullet: { level: 0 },
        spacing: { after: 60 },
        children: [
          new TextRun({ text: `${ch.platform} (${ch.cost}): `, bold: true, font: 'Georgia', size: 20 }),
          new TextRun({ text: ch.benefit, font: 'Georgia', size: 20 }),
        ],
      })
    );
  }

  // 8. COMPREHENSIVE GLOSSARY (89 TERMS) & MASTER BIBLIOGRAPHY
  children.push(
    new Paragraph({ children: [new PageBreak()] }),
    new Paragraph({
      heading: HeadingLevel.HEADING_1,
      spacing: { after: 140 },
      children: [new TextRun({ text: `Comprehensive Glossary of Terms (A–Z, ${GLOSSARY_TERMS.length} Entries)`, bold: true, font: 'Georgia', color: '1E3A8A' })],
    })
  );
  for (const item of GLOSSARY_TERMS) {
    children.push(
      new Paragraph({
        spacing: { after: 75 },
        children: [
          new TextRun({ text: `${item.term}: `, bold: true, font: 'Georgia', size: 20 }),
          ...parseRichTextRuns(item.definition),
        ],
      })
    );
  }

  children.push(
    new Paragraph({ children: [new PageBreak()] }),
    new Paragraph({
      heading: HeadingLevel.HEADING_1,
      spacing: { after: 140 },
      children: [new TextRun({ text: 'Master Bibliography', bold: true, font: 'Georgia', color: '1E3A8A' })],
    })
  );
  MASTER_BIBLIOGRAPHY.forEach((entry, idx) => {
    children.push(
      new Paragraph({
        spacing: { after: 75 },
        children: [new TextRun({ text: `[${idx + 1}] ${entry}`, font: 'Georgia', size: 18 })],
      })
    );
  });

  const doc = new Document({
    creator: 'Antosh Madappa Dyade, Maheshwari Antosh Dyade, Mr. Krishan Antosh Dyade',
    title: BOOK_META.title,
    description: BOOK_META.subtitle,
    sections: [
      {
        properties: {
          page: {
            size: { width: 8640, height: 12960 },
            margin: {
              top: 1080,
              bottom: 1080,
              left: 1080,
              right: 900,
              gutter: 240,
            },
          },
        },
        headers: {
          default: new Header({
            children: [
              new Paragraph({
                alignment: AlignmentType.RIGHT,
                children: [
                  new TextRun({
                    text: 'Guardians of the Ledger  ·  First Edition, 2026',
                    size: 16,
                    font: 'Georgia',
                    color: '78716C',
                  }),
                ],
              }),
            ],
          }),
        },
        footers: {
          default: new Footer({
            children: [
              new Paragraph({
                alignment: AlignmentType.CENTER,
                children: [
                  new TextRun({ text: 'Page ', size: 16, font: 'Georgia', color: '78716C' }),
                  new TextRun({ children: [PageNumber.CURRENT], size: 16, font: 'Georgia', color: '78716C' }),
                ],
              }),
            ],
          }),
        },
        children,
      },
    ],
  });

  return Packer.toBlob(doc);
}
