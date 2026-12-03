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
import { BOOK_META, TABLE_OF_CONTENTS } from '../data/frontMatter';
import { ALL_CHAPTERS } from '../data/allChapters';
import { BOOK_IMAGES, type MathToken } from '../data/bookTypes';
import { APPENDIX_A_PAPERS } from '../data/appendixPapers';
import { APPENDIX_B_PYTHON_CODE, APPENDIX_B_WALKTHROUGH_STEPS } from '../data/appendixCode';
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

function multilineCodeRuns(code: string, fontSize = 16): TextRun[] {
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
      runs.push(new TextRun({ text: raw.slice(1, -1), font: 'Consolas', size: 20, color: '1E3A8A' }));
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
      if (/^[*•-]\s+/.test(cleanLine)) {
        out.push(
          new Paragraph({
            bullet: { level: 0 },
            spacing: { after: 100, line: 320 },
            children: parseRichTextRuns(cleanLine.replace(/^[*•-]\s+/, '')),
          })
        );
      } else if (/^\d+\.\s+/.test(cleanLine)) {
        out.push(
          new Paragraph({
            indent: { left: 360 },
            spacing: { after: 100, line: 320 },
            children: parseRichTextRuns(cleanLine),
          })
        );
      } else {
        out.push(
          new Paragraph({
            spacing: { after: 140, line: 340 },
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
  // Preload all 6 static high-resolution textbook images in parallel
  const imageKeys = Object.values(BOOK_IMAGES);
  const loadedEntries = await Promise.all(
    imageKeys.map(async (p) => [p, await fetchImageBytes(p)] as const)
  );
  const imageCache = new Map<string, Uint8Array | null>(loadedEntries);

  // Render crisp high-resolution PNG analytical figures for Chapters 2, 3, 5, 7, 8, and 10
  const syntheticChartCache = new Map<number, Uint8Array>();
  for (const spec of SYNTHETIC_CHAPTER_CHARTS) {
    const dataUrl = renderChapterChartToDataUrl(spec.chapterNumber);
    if (dataUrl) {
      syntheticChartCache.set(spec.chapterNumber, dataUrlToUint8Array(dataUrl));
    }
  }

  const children: (Paragraph | Table)[] = [];

  // 1. COVER PAGE WITH HIGH-RESOLUTION ARTWORK
  const coverBytes = imageCache.get(BOOK_IMAGES.cover);
  children.push(
    new Paragraph({
      alignment: AlignmentType.CENTER,
      spacing: { before: 240, after: 160 },
      children: [
        new TextRun({
          text: BOOK_META.title.toUpperCase(),
          bold: true,
          size: 48,
          font: 'Georgia',
          color: '1E3A8A',
        }),
      ],
    }),
    new Paragraph({
      alignment: AlignmentType.CENTER,
      spacing: { after: 280 },
      children: [
        new TextRun({
          text: BOOK_META.subtitle,
          italics: true,
          size: 26,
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
        spacing: { after: 280 },
        children: [
          new ImageRun({
            type: 'jpg',
            data: coverBytes,
            transformation: { width: 340, height: 453 },
          }),
        ],
      })
    );
  }

  children.push(
    new Paragraph({
      alignment: AlignmentType.CENTER,
      spacing: { after: 100 },
      children: [
        new TextRun({
          text: `Authors: ${BOOK_META.authors.join('  ·  ')}`,
          bold: true,
          size: 24,
          font: 'Georgia',
        }),
      ],
    }),
    new Paragraph({
      alignment: AlignmentType.CENTER,
      spacing: { after: 120 },
      children: [
        new TextRun({
          text: `${BOOK_META.edition}  |  ${BOOK_META.publisher}`,
          size: 20,
          font: 'Georgia',
          color: '57534E',
        }),
      ],
    }),
    new Paragraph({ children: [new PageBreak()] })
  );

  // 2. COPYRIGHT, DEDICATION, AUTHORS & PREFACE
  children.push(
    new Paragraph({
      heading: HeadingLevel.HEADING_1,
      spacing: { after: 160 },
      children: [new TextRun({ text: 'Copyright & Publisher Disclaimer', font: 'Georgia', bold: true, color: '1E3A8A' })],
    }),
    ...proseToParagraphs(
      `Copyright © 2026 by Antosh Madappa Dyade, Maheshwari Antosh Dyade, and Dr. Sai Prasad Potharaju.\n\nAll rights reserved. ${BOOK_META.isbn}.\n\n**Academic & Educational Disclaimer:** This textbook is written strictly for educational, academic research, and defensive cybersecurity purposes. All real-world cryptocurrency incidents and code walkthroughs are presented solely for defensive anomaly detection education.`
    ),
    new Paragraph({
      heading: HeadingLevel.HEADING_1,
      spacing: { before: 320, after: 160 },
      children: [new TextRun({ text: 'Dedication', font: 'Georgia', bold: true, color: '1E3A8A' })],
    }),
    new Paragraph({
      spacing: { after: 200 },
      children: [
        new TextRun({
          text: 'To curious beginners everywhere who dare to ask how trust works without a middleman—and how mathematics and machine intelligence can keep open digital communities safe.',
          italics: true,
          font: 'Georgia',
          size: 24,
        }),
      ],
    }),
    new Paragraph({
      heading: HeadingLevel.HEADING_1,
      spacing: { before: 320, after: 160 },
      children: [new TextRun({ text: 'About the Authors', font: 'Georgia', bold: true, color: '1E3A8A' })],
    }),
    ...proseToParagraphs(
      `**Antosh Madappa Dyade** is a technology researcher, educator, and systems architect specializing in distributed ledger infrastructure, financial data forensics, and applied artificial intelligence.\n\n**Maheshwari Antosh Dyade** is a researcher and technical educator specializing in data analytics, algorithmic anomaly detection, and accessible STEM pedagogy for newcomers.\n\n**Dr. Sai Prasad Potharaju** is a distinguished academician and cybersecurity researcher with extensive peer-reviewed IEEE, ACM, and Springer publications spanning graph representation learning, network intrusion detection, and imbalanced classification.`
    ),
    new Paragraph({
      heading: HeadingLevel.HEADING_1,
      spacing: { before: 320, after: 160 },
      children: [new TextRun({ text: 'Preface: From Zero Knowledge to AI Guardians', font: 'Georgia', bold: true, color: '1E3A8A' })],
    }),
    ...proseToParagraphs(
      `Public blockchains act like giant glass notebooks where every payment is visible forever, yet real legal names are replaced by anonymous wallet strings. Over the last decade, researchers across IEEE, ACM, and Springer created powerful AI systems—from Z-Scores and Isolation Forests to Autoencoders and Graph Neural Networks—to catch fraudsters inside these public ledgers.\n\nThis complete 10-chapter edition is written in **simple, easy English** specifically for freshers who know zero blockchain or machine learning at the start, guiding you step by step all the way up to advanced research and production defense systems.`
    ),
    new Paragraph({ children: [new PageBreak()] })
  );

  // 3. TABLE OF CONTENTS SUMMARY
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
        spacing: { before: 120, after: 60 },
        children: [
          new TextRun({
            text: `${entry.number}: ${entry.title}`,
            bold: true,
            size: entry.part ? 24 : 22,
            color: entry.part ? '1E3A8A' : '1C1917',
            font: 'Georgia',
          }),
        ],
      })
    );
    for (const sec of entry.sections) {
      children.push(
        new Paragraph({
          indent: { left: 360 },
          spacing: { after: 40 },
          children: [new TextRun({ text: sec, size: 20, font: 'Georgia', color: '57534E' })],
        })
      );
    }
  }

  // 4. ALL 10 COMPLETE CHAPTERS WITH IMAGES & WORD EQUATION EDITOR (OMML)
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
        children: [new TextRun({ text: ch.title, bold: true, size: 34, font: 'Georgia', color: '1C1917' })],
      }),
      new Paragraph({
        spacing: { after: 220 },
        children: [new TextRun({ text: ch.subtitle, italics: true, size: 22, font: 'Georgia', color: '57534E' })],
      })
    );

    // Learning Objectives
    children.push(
      new Paragraph({
        heading: HeadingLevel.HEADING_2,
        spacing: { before: 140, after: 100 },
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

    // Everyday Analogy
    children.push(
      new Paragraph({
        heading: HeadingLevel.HEADING_2,
        spacing: { before: 220, after: 100 },
        children: [new TextRun({ text: 'Everyday Analogy Introduction', bold: true, font: 'Georgia', color: '1E3A8A' })],
      }),
      ...proseToParagraphs(ch.analogyIntro)
    );

    // Technical Sections
    for (const sec of ch.sections) {
      children.push(
        new Paragraph({
          heading: HeadingLevel.HEADING_2,
          spacing: { before: 240, after: 100 },
          children: [new TextRun({ text: sec.heading, bold: true, font: 'Georgia', color: '1C1917' })],
        })
      );
      for (const sub of sec.subsections) {
        children.push(
          new Paragraph({
            heading: HeadingLevel.HEADING_3,
            spacing: { before: 160, after: 80 },
            children: [new TextRun({ text: sub.heading, bold: true, font: 'Georgia', color: '44403C' })],
          }),
          ...proseToParagraphs(sub.body)
        );
      }
    }

    // High-Resolution Embedded Textbook Graphics (AI-Generated JPEGs)
    for (const fig of ch.graphics) {
      const imgBytes = imageCache.get(fig.imagePath);
      if (imgBytes) {
        children.push(
          new Paragraph({
            alignment: AlignmentType.CENTER,
            spacing: { before: 240, after: 100 },
            children: [
              new ImageRun({
                type: 'jpg',
                data: imgBytes,
                transformation: { width: 520, height: 292 },
              }),
            ],
          })
        );
      }
      children.push(
        new Paragraph({
          alignment: AlignmentType.CENTER,
          spacing: { after: 120 },
          children: [new TextRun({ text: fig.caption, bold: true, italics: true, size: 20, font: 'Georgia', color: '1E3A8A' })],
        })
      );
      fig.walkthrough.forEach((step, idx) => {
        children.push(
          new Paragraph({
            indent: { left: 360 },
            spacing: { after: 60 },
            children: [new TextRun({ text: `${idx + 1}. ${step}`, size: 20, font: 'Georgia', color: '44403C' })],
          })
        );
      });
    }

    // High-Resolution Analytical Chart Figures (Chapters 2, 3, 5, 7, 8, 10)
    const chartSpec = SYNTHETIC_CHAPTER_CHARTS.find((c) => c.chapterNumber === ch.chapterNumber);
    const chartBytes = syntheticChartCache.get(ch.chapterNumber);
    if (chartSpec && chartBytes) {
      children.push(
        new Paragraph({
          alignment: AlignmentType.CENTER,
          spacing: { before: 240, after: 100 },
          children: [
            new ImageRun({
              type: 'png',
              data: chartBytes,
              transformation: { width: 520, height: 292 },
            }),
          ],
        }),
        new Paragraph({
          alignment: AlignmentType.CENTER,
          spacing: { after: 120 },
          children: [new TextRun({ text: chartSpec.caption, bold: true, italics: true, size: 20, font: 'Georgia', color: '1E3A8A' })],
        })
      );
      chartSpec.walkthrough.forEach((step, idx) => {
        children.push(
          new Paragraph({
            indent: { left: 360 },
            spacing: { after: 60 },
            children: [new TextRun({ text: `${idx + 1}. ${step}`, size: 20, font: 'Georgia', color: '44403C' })],
          })
        );
      });
    }

    // ASCII / Flowchart Diagrams (preserving exact newlines)
    for (const diag of ch.diagrams) {
      children.push(
        new Paragraph({
          spacing: { before: 200, after: 80 },
          children: [new TextRun({ text: diag.caption, bold: true, size: 21, font: 'Georgia', color: '1E3A8A' })],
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
          children: multilineCodeRuns(diag.ascii, 15),
        })
      );
      diag.walkthrough.forEach((step, idx) => {
        children.push(
          new Paragraph({
            indent: { left: 360 },
            spacing: { after: 60 },
            children: [new TextRun({ text: `${idx + 1}. ${step}`, size: 20, font: 'Georgia', color: '44403C' })],
          })
        );
      });
    }

    // Mathematical Expressions (Native Microsoft Word Equation Editor OMML!)
    if (ch.equations.length > 0) {
      children.push(
        new Paragraph({
          heading: HeadingLevel.HEADING_2,
          spacing: { before: 240, after: 120 },
          children: [new TextRun({ text: 'Mathematical & Algorithmic Intuition (Word Equation Editor)', bold: true, font: 'Georgia', color: '1E3A8A' })],
        })
      );
      for (const eq of ch.equations) {
        children.push(
          new Paragraph({
            spacing: { before: 140, after: 80 },
            children: [new TextRun({ text: eq.label, bold: true, size: 21, font: 'Georgia' })],
          }),
          new Paragraph({
            alignment: AlignmentType.CENTER,
            spacing: { before: 100, after: 120 },
            children: [buildWordEquation(eq.latex, eq.omml)],
          }),
          new Paragraph({
            spacing: { after: 80 },
            children: [
              new TextRun({ text: 'Plain-English Meaning: ', bold: true, font: 'Georgia', size: 21 }),
              new TextRun({ text: eq.plainEnglish, font: 'Georgia', size: 21 }),
            ],
          })
        );
        eq.numericalExample.forEach((step, idx) => {
          children.push(
            new Paragraph({
              indent: { left: 360 },
              spacing: { after: 60 },
              children: [new TextRun({ text: `${idx + 1}. ${step}`, font: 'Consolas', size: 18, color: '44403C' })],
            })
          );
        });
      }
    }

    // Key Research Papers
    children.push(
      new Paragraph({
        heading: HeadingLevel.HEADING_2,
        spacing: { before: 220, after: 100 },
        children: [new TextRun({ text: 'Key Peer-Reviewed Research Papers', bold: true, font: 'Georgia', color: '1E3A8A' })],
      })
    );
    for (const p of ch.paperSummaries) {
      children.push(
        new Paragraph({
          spacing: { before: 100, after: 40 },
          children: [new TextRun({ text: `${p.citation} — ${p.title} (${p.venue})`, bold: true, font: 'Georgia', size: 21 })],
        }),
        new Paragraph({
          indent: { left: 240 },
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

    // Case Study
    children.push(
      new Paragraph({
        heading: HeadingLevel.HEADING_2,
        spacing: { before: 220, after: 100 },
        children: [new TextRun({ text: ch.caseStudy.title, bold: true, font: 'Georgia', color: '1E3A8A' })],
      }),
      ...proseToParagraphs(ch.caseStudy.narrative)
    );

    // Key Takeaways & Review Questions
    children.push(
      new Paragraph({
        heading: HeadingLevel.HEADING_2,
        spacing: { before: 200, after: 80 },
        children: [new TextRun({ text: 'Chapter Summary & Key Takeaways', bold: true, font: 'Georgia', color: '1E3A8A' })],
      })
    );
    for (const tk of ch.takeaways) {
      children.push(new Paragraph({ bullet: { level: 0 }, spacing: { after: 60 }, children: parseRichTextRuns(tk) }));
    }

    children.push(
      new Paragraph({
        heading: HeadingLevel.HEADING_2,
        spacing: { before: 200, after: 80 },
        children: [new TextRun({ text: 'Review Questions & Answer Key', bold: true, font: 'Georgia', color: '1E3A8A' })],
      })
    );
    for (const qa of ch.reviewQuestions) {
      children.push(
        new Paragraph({
          spacing: { before: 80, after: 40 },
          children: [new TextRun({ text: `Q${qa.number}: ${qa.question}`, bold: true, font: 'Georgia', size: 21 })],
        }),
        new Paragraph({
          indent: { left: 240 },
          spacing: { after: 80 },
          children: [new TextRun({ text: `Answer: ${qa.answer}`, font: 'Georgia', size: 20, color: '14532D' })],
        })
      );
    }

    children.push(
      new Paragraph({
        heading: HeadingLevel.HEADING_2,
        spacing: { before: 200, after: 80 },
        children: [new TextRun({ text: `Chapter ${ch.chapterNumber} References`, bold: true, font: 'Georgia', color: '1E3A8A' })],
      })
    );
    ch.references.forEach((ref, idx) => {
      children.push(
        new Paragraph({
          spacing: { after: 50 },
          children: [new TextRun({ text: `[${idx + 1}] ${ref}`, font: 'Georgia', size: 19, color: '57534E' })],
        })
      );
    });
  }

  // 5. APPENDIX A: 54 RESEARCH PAPERS WORD TABLE
  children.push(
    new Paragraph({ children: [new PageBreak()] }),
    new Paragraph({
      heading: HeadingLevel.HEADING_1,
      spacing: { after: 160 },
      children: [new TextRun({ text: 'Appendix A: Master Compendium of 54 Seminal Research Papers', bold: true, font: 'Georgia', color: '1E3A8A' })],
    })
  );

  const headerRow = new TableRow({
    tableHeader: true,
    children: ['#', 'Paper & Authors', 'Platform', 'AI / ML Technique', 'Dataset & Key Findings'].map(
      (label) =>
        new TableCell({
          shading: { type: ShadingType.CLEAR, fill: '1E3A8A' },
          children: [
            new Paragraph({
              children: [new TextRun({ text: label, bold: true, color: 'FFFFFF', size: 18, font: 'Calibri' })],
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
                  children: [new TextRun({ text: val, size: 17, font: 'Calibri' })],
                }),
              ],
            })
        ),
      })
  );

  children.push(
    new Table({
      width: { size: 100, type: WidthType.PERCENTAGE },
      rows: [headerRow, ...paperRows],
    })
  );

  // 6. APPENDIX B: PYTHON LAB
  children.push(
    new Paragraph({ children: [new PageBreak()] }),
    new Paragraph({
      heading: HeadingLevel.HEADING_1,
      spacing: { after: 160 },
      children: [new TextRun({ text: 'Appendix B: Beginner’s Python Anomaly Detection Walkthrough', bold: true, font: 'Georgia', color: '1E3A8A' })],
    })
  );
  for (const step of APPENDIX_B_WALKTHROUGH_STEPS) {
    children.push(
      new Paragraph({
        bullet: { level: 0 },
        spacing: { after: 80 },
        children: [
          new TextRun({ text: `${step.step}: `, bold: true, font: 'Georgia', size: 21 }),
          new TextRun({ text: step.explanation, font: 'Georgia', size: 21 }),
        ],
      })
    );
  }
  children.push(
    new Paragraph({
      shading: { type: ShadingType.CLEAR, fill: 'F2EFE9' },
      spacing: { before: 160, after: 160 },
      children: multilineCodeRuns(APPENDIX_B_PYTHON_CODE, 16),
    })
  );

  // 7. GLOSSARY & MASTER BIBLIOGRAPHY
  children.push(
    new Paragraph({ children: [new PageBreak()] }),
    new Paragraph({
      heading: HeadingLevel.HEADING_1,
      spacing: { after: 160 },
      children: [new TextRun({ text: 'Comprehensive Glossary of Terms (A–Z)', bold: true, font: 'Georgia', color: '1E3A8A' })],
    })
  );
  for (const item of GLOSSARY_TERMS) {
    children.push(
      new Paragraph({
        spacing: { after: 80 },
        children: [
          new TextRun({ text: `${item.term}: `, bold: true, font: 'Georgia', size: 21 }),
          ...parseRichTextRuns(item.definition),
        ],
      })
    );
  }

  children.push(
    new Paragraph({ children: [new PageBreak()] }),
    new Paragraph({
      heading: HeadingLevel.HEADING_1,
      spacing: { after: 160 },
      children: [new TextRun({ text: 'Master Bibliography', bold: true, font: 'Georgia', color: '1E3A8A' })],
    })
  );
  MASTER_BIBLIOGRAPHY.forEach((entry, idx) => {
    children.push(
      new Paragraph({
        spacing: { after: 80 },
        children: [new TextRun({ text: `[${idx + 1}] ${entry}`, font: 'Georgia', size: 19 })],
      })
    );
  });

  const doc = new Document({
    creator: 'Antosh Madappa Dyade, Maheshwari Antosh Dyade, Dr. Sai Prasad Potharaju',
    title: BOOK_META.title,
    description: BOOK_META.subtitle,
    sections: [
      {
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
