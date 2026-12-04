import {
  AlignmentType,
  Bookmark,
  BuilderElement,
  Document,
  type FileChild,
  Footer,
  Header,
  HeadingLevel,
  InternalHyperlink,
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
  type XmlComponent,
} from 'docx';
import { BOOK_META } from '../data/frontMatter';
import { AMAZON_KDP_PUBLISHING_GUIDE } from '../data/appendixPublishing';
import {
  buildBookDocumentStyles,
  parseRichTextRuns,
  proseToParagraphs,
} from './docxExporter';

/**
 * Generates a standalone 6" x 9" companion .DOCX manual containing all Amazon KDP,
 * Kindle, eBook, and global zero-cost distribution instructions completely separate
 * from the textbook manuscript itself.
 */
export async function generatePublishingGuideDocx(): Promise<Blob> {
  const tocEntries: { title: string; anchor: string }[] = [];
  let seq = 1;

  const makeHeading = (level: 1 | 2, title: string, before = 160, after = 90): Paragraph => {
    const anchor = `_GuideToc${seq++}`;
    tocEntries.push({ title, anchor });
    return new Paragraph({
      heading: level === 1 ? HeadingLevel.HEADING_1 : HeadingLevel.HEADING_2,
      alignment: AlignmentType.LEFT,
      keepNext: true,
      spacing: { before, after },
      children: [
        new Bookmark({
          id: anchor,
          children: [
            new TextRun({
              text: title,
              font: 'Georgia',
              bold: true,
              size: level === 1 ? 30 : 23,
              color: '1E3A8A',
            }),
          ],
        }),
      ],
    });
  };

  const preToc: FileChild[] = [
    new Paragraph({
      heading: HeadingLevel.TITLE,
      alignment: AlignmentType.CENTER,
      spacing: { before: 200, after: 120 },
      children: [
        new TextRun({
          text: 'Publishing & Upload Companion Guide',
          bold: true,
          size: 44,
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
          text: `For Authors of "${BOOK_META.title}" (${BOOK_META.edition})`,
          italics: true,
          size: 23,
          font: 'Georgia',
          color: '44403C',
        }),
      ],
    }),
    new Paragraph({
      alignment: AlignmentType.CENTER,
      spacing: { after: 90 },
      children: [
        new TextRun({
          text: BOOK_META.authors.join('   ·   '),
          bold: true,
          size: 21,
          font: 'Georgia',
          color: '1C1917',
        }),
      ],
    }),
    new Paragraph({
      alignment: AlignmentType.JUSTIFIED,
      spacing: { before: 140, after: 160 },
      children: [
        new TextRun({
          text: AMAZON_KDP_PUBLISHING_GUIDE.subtitle,
          italics: true,
          font: 'Georgia',
          size: 20,
          color: '57534E',
        }),
      ],
    }),
    new Paragraph({ children: [new PageBreak()] }),
  ];

  const guideBody: FileChild[] = [
    makeHeading(1, AMAZON_KDP_PUBLISHING_GUIDE.title, 80, 120),
    ...proseToParagraphs(AMAZON_KDP_PUBLISHING_GUIDE.overview),
    new Paragraph({ spacing: { before: 80, after: 80 }, children: [] }),
    new Table({
      width: { size: 100, type: WidthType.PERCENTAGE },
      rows: [
        new TableRow({
          tableHeader: true,
          cantSplit: true,
          children: ['Publishing Item', 'Upfront Cost', 'Details'].map(
            (h) =>
              new TableCell({
                shading: { type: ShadingType.CLEAR, fill: '1E3A8A' },
                children: [
                  new Paragraph({
                    alignment: AlignmentType.LEFT,
                    children: [new TextRun({ text: h, bold: true, color: 'FFFFFF', size: 18, font: 'Calibri' })],
                  }),
                ],
              })
          ),
        }),
        ...AMAZON_KDP_PUBLISHING_GUIDE.whyZeroCostTable.map(
          (row) =>
            new TableRow({
              cantSplit: true,
              children: [row.item, row.cost, row.notes].map(
                (val) =>
                  new TableCell({
                    children: [
                      new Paragraph({
                        alignment: AlignmentType.LEFT,
                        children: [new TextRun({ text: val, size: 17, font: 'Calibri' })],
                      }),
                    ],
                  })
              ),
            })
        ),
      ],
    }),
  ];

  for (const step of AMAZON_KDP_PUBLISHING_GUIDE.steps) {
    guideBody.push(
      makeHeading(2, `Step ${step.stepNumber}: ${step.title} (${step.cost})`, 180, 75),
      ...proseToParagraphs(step.summary)
    );
    for (const chk of step.checklist) {
      guideBody.push(
        new Paragraph({
          alignment: AlignmentType.JUSTIFIED,
          bullet: { level: 0 },
          spacing: { after: 65 },
          children: parseRichTextRuns(chk),
        })
      );
    }
  }

  guideBody.push(
    makeHeading(2, 'Amazon KDP 6" × 9" Print Specifications', 180, 80)
  );
  for (const sp of AMAZON_KDP_PUBLISHING_GUIDE.kdpPrintSpecs) {
    guideBody.push(
      new Paragraph({
        alignment: AlignmentType.JUSTIFIED,
        bullet: { level: 0 },
        spacing: { after: 65 },
        children: [
          new TextRun({ text: `${sp.spec}: `, bold: true, font: 'Georgia', size: 20 }),
          new TextRun({ text: sp.value, font: 'Georgia', size: 20 }),
        ],
      })
    );
  }

  guideBody.push(
    makeHeading(2, 'Ready-to-Use Amazon Listing Blurb', 180, 80),
    ...proseToParagraphs(AMAZON_KDP_PUBLISHING_GUIDE.amazonListingBlurb),
    makeHeading(2, 'Additional Zero-Cost Global Distribution Platforms', 180, 80)
  );
  for (const ch of AMAZON_KDP_PUBLISHING_GUIDE.additionalFreeChannels) {
    guideBody.push(
      new Paragraph({
        alignment: AlignmentType.JUSTIFIED,
        bullet: { level: 0 },
        spacing: { after: 65 },
        children: [
          new TextRun({ text: `${ch.platform} (${ch.cost}): `, bold: true, font: 'Georgia', size: 20 }),
          new TextRun({ text: ch.benefit, font: 'Georgia', size: 20 }),
        ],
      })
    );
  }

  const tocChildren: FileChild[] = [
    new Paragraph({
      heading: HeadingLevel.HEADING_1,
      alignment: AlignmentType.LEFT,
      keepNext: true,
      spacing: { after: 140 },
      children: [
        new Bookmark({
          id: 'toc',
          children: [
            new TextRun({
              text: 'Table of Contents',
              font: 'Georgia',
              bold: true,
              size: 30,
              color: '1E3A8A',
            }),
          ],
        }),
      ],
    }),
    ...tocEntries.map(
      (entry) =>
        new Paragraph({
          style: 'TOC1',
          alignment: AlignmentType.LEFT,
          children: [
            new InternalHyperlink({
              anchor: entry.anchor,
              children: [
                new TextRun({
                  text: entry.title,
                  font: 'Georgia',
                  size: 20,
                  color: '1E3A8A',
                }),
              ],
            }),
          ],
        })
    ),
    new Paragraph({ children: [new PageBreak()] }),
  ];

  const doc = new Document({
    creator: 'Mr. Antosh Madappa Dyade, Mrs. Maheshwari Antosh Dyade, Mr. Krishan Antosh Dyade',
    title: 'Publishing & Upload Guide — Guardians of the Ledger',
    description: 'Separate zero-cost author publishing and distribution manual (excluded from book interior).',
    styles: buildBookDocumentStyles(),
    evenAndOddHeaderAndFooters: true,
    sections: [
      {
        properties: {
          titlePage: true,
          page: {
            size: { width: 8640, height: 12960 },
            margin: {
              top: 1080,
              bottom: 1080,
              left: 1080,
              right: 900,
              gutter: 288,
              header: 576,
              footer: 576,
            },
          },
        },
        headers: {
          first: new Header({ children: [new Paragraph({ children: [] })] }),
          default: new Header({
            children: [
              new Paragraph({
                alignment: AlignmentType.RIGHT,
                children: [
                  new TextRun({
                    text: 'Publishing & Upload Companion Guide (Separate Author Document)',
                    size: 16,
                    font: 'Georgia',
                    color: '78716C',
                  }),
                ],
              }),
            ],
          }),
          even: new Header({
            children: [
              new Paragraph({
                alignment: AlignmentType.LEFT,
                children: [
                  new TextRun({
                    text: 'Mr. Antosh Madappa Dyade et al.',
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
          first: new Footer({ children: [new Paragraph({ children: [] })] }),
          default: new Footer({
            children: [
              new Paragraph({
                alignment: AlignmentType.CENTER,
                children: [
                  new TextRun({ children: [PageNumber.CURRENT], size: 17, font: 'Georgia', color: '57534E' }),
                ],
              }),
            ],
          }),
          even: new Footer({
            children: [
              new Paragraph({
                alignment: AlignmentType.CENTER,
                children: [
                  new TextRun({ children: [PageNumber.CURRENT], size: 17, font: 'Georgia', color: '57534E' }),
                ],
              }),
            ],
          }),
        },
        children: [...preToc, ...tocChildren, ...guideBody],
      },
    ],
  });

  const settingsRoot = (doc.Settings as unknown as { root: XmlComponent[] }).root;
  if (Array.isArray(settingsRoot) && settingsRoot.length >= 2) {
    settingsRoot.splice(2, 0, new BuilderElement({ name: 'w:mirrorMargins' }));
  }

  return Packer.toBlob(doc);
}
