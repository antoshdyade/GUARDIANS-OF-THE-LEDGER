export type MathToken =
  | { type: 'run'; text: string }
  | { type: 'frac'; num: MathToken[]; den: MathToken[] }
  | { type: 'sup'; base: MathToken[]; sup: MathToken[] }
  | { type: 'sub'; base: MathToken[]; sub: MathToken[] }
  | { type: 'subsup'; base: MathToken[]; sub: MathToken[]; sup: MathToken[] }
  | { type: 'sqrt'; inner: MathToken[] }
  | { type: 'parens'; inner: MathToken[] }
  | { type: 'sum'; sub?: MathToken[]; sup?: MathToken[]; body: MathToken[] };

export interface BookEquation {
  id: string;
  label: string;
  latex: string;
  plainEnglish: string;
  numericalExample: string[];
  omml: MathToken[];
}

export interface BookGraphic {
  id: string;
  imagePath: string;
  caption: string;
  walkthrough: string[];
}

export interface BookAsciiDiagram {
  id: string;
  caption: string;
  ascii: string;
  mermaid: string;
  walkthrough: string[];
}

export interface BookSection {
  id: string;
  heading: string;
  subsections: {
    heading: string;
    body: string;
  }[];
}

export interface BookPaperSummary {
  citation: string;
  title: string;
  venue: string;
  problem: string;
  method: string;
  results: string;
}

export interface BookReviewQA {
  number: number;
  question: string;
  answer: string;
}

export interface BookChapter {
  chapterNumber: number;
  partLabel: string;
  title: string;
  subtitle: string;
  learningObjectives: string[];
  analogyIntro: string;
  sections: BookSection[];
  graphics: BookGraphic[];
  diagrams: BookAsciiDiagram[];
  equations: BookEquation[];
  paperSummaries: BookPaperSummary[];
  caseStudy: {
    title: string;
    narrative: string;
  };
  takeaways: string[];
  reviewQuestions: BookReviewQA[];
  references: string[];
}

export const BOOK_COVERS = {
  docx: '/src/assets/images/cover_docx_edition_1796512074233.jpg',
  epub: '/src/assets/images/cover_epub_edition_1796512076916.jpg',
  paperback: '/src/assets/images/cover_paperback_edition_1796512079642.jpg',
  hardcover: '/src/assets/images/cover_hardcover_edition_1796512080222.jpg',
} as const;

export type CoverEditionKey = keyof typeof BOOK_COVERS;

export const BOOK_IMAGES = {
  cover: BOOK_COVERS.docx,
  blockchainBlocks: '/src/assets/images/blockchain_blocks_diagram_1796317550140.jpg',
  merkleUtxo: '/src/assets/images/merkle_utxo_diagram_1796317550080.jpg',
  anomalyGraph: '/src/assets/images/anomaly_graph_network_1796317550069.jpg',
  isolationForest: '/src/assets/images/isolation_forest_diagram_1796317551077.jpg',
  gnnMessagePassing: '/src/assets/images/gnn_message_passing_1796317551935.jpg',
} as const;
