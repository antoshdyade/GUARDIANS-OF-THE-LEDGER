import { BOOK_COVERS, type CoverEditionKey } from '../data/bookTypes';
import { BOOK_META } from '../data/frontMatter';

export type KdpPaperType = 'white' | 'cream' | 'standard-color' | 'premium-color';

export interface KdpPaperSpec {
  id: KdpPaperType;
  label: string;
  thicknessIn: number; // inches per page per official KDP Print Cover specs
  note: string;
}

export const KDP_PAPER_SPECS: Record<KdpPaperType, KdpPaperSpec> = {
  white: {
    id: 'white',
    label: 'B&W · White Paper',
    thicknessIn: 0.002252,
    note: 'Standard academic textbook stock (55 lb / 90 GSM)',
  },
  cream: {
    id: 'cream',
    label: 'B&W · Cream Paper',
    thicknessIn: 0.0025,
    note: 'Warm reading stock (55 lb / 90 GSM)',
  },
  'standard-color': {
    id: 'standard-color',
    label: 'Standard Color · White',
    thicknessIn: 0.002252,
    note: 'Economical color charts & diagrams',
  },
  'premium-color': {
    id: 'premium-color',
    label: 'Premium Color · White',
    thicknessIn: 0.002347,
    note: 'Rich 70 lb high-contrast graphics stock',
  },
};

export interface CoverEditionTheme {
  key: CoverEditionKey;
  label: string;
  shortLabel: string;
  kicker: string;
  editionBadge: string;
  artPath: string;
  /** Optional normalized inner crop (0..1) to strip borders on studio plate */
  artCrop: { sx: number; sy: number; sw: number; sh: number };
  /** Target vertical offset of artwork center on front panel */
  artCenterY: number;
  /** Scale multiplier of artwork width relative to front panel width */
  artWidthRatio: number;
  bgTop: string;
  bgMid: string;
  bgBottom: string;
  accentPrimary: string;
  accentLight: string;
  accentDark: string;
  secondaryRule: string;
  titleFill: 'white' | 'gold-foil';
  subtitleColor: string;
  bodyTextColor: string;
  mutedTextColor: string;
  isFullWrap: boolean;
  uploadFormatNote: string;
  recommendedFilenameBase: string;
}

export const COVER_THEMES: Record<CoverEditionKey, CoverEditionTheme> = {
  docx: {
    key: 'docx',
    label: 'DOCX Academic Edition',
    shortLabel: 'DOCX Cover',
    kicker: 'FIRST EDITION  ·  2026',
    editionBadge: 'ACADEMIC TEXTBOOK EDITION',
    artPath: BOOK_COVERS.docx,
    artCrop: { sx: 0.02, sy: 0.14, sw: 0.96, sh: 0.68 },
    artCenterY: 0.525,
    artWidthRatio: 0.94,
    bgTop: '#08142E',
    bgMid: '#0F224A',
    bgBottom: '#060E21',
    accentPrimary: '#DFBE74',
    accentLight: '#F7E5B4',
    accentDark: '#A88439',
    secondaryRule: '#60A5FA',
    titleFill: 'white',
    subtitleColor: '#DCE6F7',
    bodyTextColor: '#E5ECF6',
    mutedTextColor: '#A8B8D3',
    isFullWrap: false,
    uploadFormatNote: '6" × 9" · 1800 × 2700 px · 300 DPI sRGB (Embedded in eBook DOCX)',
    recommendedFilenameBase: 'Guardians_of_the_Ledger_Cover_DOCX',
  },
  epub: {
    key: 'epub',
    label: 'Kindle eBook / EPUB Cover',
    shortLabel: 'EPUB / eBook',
    kicker: 'FIRST EDITION  ·  2026',
    editionBadge: 'DIGITAL EDITION',
    artPath: BOOK_COVERS.epub,
    artCrop: { sx: 0.02, sy: 0.16, sw: 0.96, sh: 0.66 },
    artCenterY: 0.53,
    artWidthRatio: 0.98,
    bgTop: '#040917',
    bgMid: '#081733',
    bgBottom: '#030712',
    accentPrimary: '#EED089',
    accentLight: '#FFF0C2',
    accentDark: '#B38C3D',
    secondaryRule: '#7DD3FC',
    titleFill: 'white',
    subtitleColor: '#E0F2FE',
    bodyTextColor: '#E8F0FA',
    mutedTextColor: '#9DB4D0',
    isFullWrap: false,
    uploadFormatNote: '1600 × 2560 px (1:1.6) · 300 DPI sRGB JPEG (KDP eBook & Embedded in EPUB)',
    recommendedFilenameBase: 'Guardians_of_the_Ledger_Cover_KDP_eBook_1600x2560',
  },
  paperback: {
    key: 'paperback',
    label: 'KDP Paperback Full-Wrap (6" × 9")',
    shortLabel: 'Paperback',
    kicker: 'FIRST EDITION  ·  2026',
    editionBadge: 'PAPERBACK EDITION',
    artPath: BOOK_COVERS.paperback,
    artCrop: { sx: 0.04, sy: 0.13, sw: 0.92, sh: 0.72 },
    artCenterY: 0.535,
    artWidthRatio: 0.88,
    bgTop: '#0A1622',
    bgMid: '#102436',
    bgBottom: '#07111B',
    accentPrimary: '#E2BA6B',
    accentLight: '#F9E4B0',
    accentDark: '#A57E34',
    secondaryRule: '#5EEAD4',
    titleFill: 'white',
    subtitleColor: '#D6E7EA',
    bodyTextColor: '#E6EFF1',
    mutedTextColor: '#A1B6BC',
    isFullWrap: true,
    uploadFormatNote: '6" × 9" + 0.125" Bleed · Dynamic Spine · 300 DPI Single-Page PDF (KDP Ready)',
    recommendedFilenameBase: 'Guardians_of_the_Ledger_Cover_KDP_Paperback',
  },
  hardcover: {
    key: 'hardcover',
    label: 'KDP Hardcover Case-Laminate (6" × 9")',
    shortLabel: 'Hardcover',
    kicker: 'COLLECTOR HARDCOVER  ·  2026',
    editionBadge: 'HARDCOVER FIRST EDITION',
    artPath: BOOK_COVERS.hardcover,
    // Crop strictly inside the studio hardcover image so zero physical book edge appears
    artCrop: { sx: 0.155, sy: 0.275, sw: 0.73, sh: 0.445 },
    artCenterY: 0.525,
    artWidthRatio: 0.78,
    bgTop: '#060911',
    bgMid: '#0D121D',
    bgBottom: '#05070E',
    accentPrimary: '#DFB65C',
    accentLight: '#FDEAA8',
    accentDark: '#9F7524',
    secondaryRule: '#B91C1C',
    titleFill: 'gold-foil',
    subtitleColor: '#E7E2D8',
    bodyTextColor: '#EAE6DF',
    mutedTextColor: '#ABA396',
    isFullWrap: true,
    uploadFormatNote: '6" × 9" + 0.591" Wrap + Hinge · Dynamic Spine · 300 DPI PDF (KDP Ready)',
    recommendedFilenameBase: 'Guardians_of_the_Ledger_Cover_KDP_Hardcover',
  },
};

export interface KdpCoverOptions {
  edition: CoverEditionKey;
  pageCount?: number;
  paperType?: KdpPaperType;
  showGuides?: boolean;
  /** Keep white ISBN barcode reserve blank for KDP upload; true adds faint preview text only when guides are shown */
  includeBarcodeReserve?: boolean;
  /** Optional exact total width in inches copied from official KDP Cover Calculator */
  customWidthIn?: number;
  /** Optional exact total height in inches copied from official KDP Cover Calculator */
  customHeightIn?: number;
  /** Optional exact spine width in inches copied from official KDP Cover Calculator */
  customSpineIn?: number;
  /** Optional user-owned ISBN-13 displayed quietly on back cover colophon */
  isbnLabel?: string;
}

export interface KdpCoverDimensions {
  edition: CoverEditionKey;
  isFullWrap: boolean;
  pageCount: number;
  paperType: KdpPaperType;
  trimWidthIn: number;
  trimHeightIn: number;
  /** Outer bleed (Paperback = 0.125") or wrap fold-over (Hardcover = 0.591") */
  outerMarginIn: number;
  /** Panel width inside outer margin (Paperback = 6.000", Hardcover = 6.197" with board overhang) */
  panelWidthIn: number;
  /** Panel height inside outer margin (Paperback = 9.000", Hardcover = 9.236" with board overhang) */
  panelHeightIn: number;
  /** Hinge groove width on each side of spine (Paperback = 0, Hardcover = 0.197") */
  hingeEachIn: number;
  spineWidthIn: number;
  spineTextAllowed: boolean;
  safeMarginIn: number;
  totalWidthIn: number;
  totalHeightIn: number;
  widthPx300: number;
  heightPx300: number;
  /** Back cover barcode box in inches from top-left of full canvas */
  barcodeRectIn: { x: number; y: number; w: number; h: number } | null;
}

export function clampPageCount(edition: CoverEditionKey, raw: number): number {
  const n = Math.round(Number.isFinite(raw) ? raw : 320);
  if (edition === 'hardcover') return Math.max(75, Math.min(550, n));
  if (edition === 'paperback') return Math.max(24, Math.min(828, n));
  return Math.max(24, Math.min(828, n));
}

export function computeKdpCoverDimensions(opts: KdpCoverOptions): KdpCoverDimensions {
  const edition = opts.edition;
  const paperType: KdpPaperType = opts.paperType ?? 'white';
  const pageCount = clampPageCount(edition, opts.pageCount ?? 320);
  const thickness = KDP_PAPER_SPECS[paperType].thicknessIn;

  if (edition === 'epub') {
    // Official KDP eBook specification: 1600 x 2560 px (1:1.6 aspect ratio) @ 300 DPI
    const wIn = 1600 / 300;
    const hIn = 2560 / 300;
    return {
      edition,
      isFullWrap: false,
      pageCount,
      paperType,
      trimWidthIn: wIn,
      trimHeightIn: hIn,
      outerMarginIn: 0,
      panelWidthIn: wIn,
      panelHeightIn: hIn,
      hingeEachIn: 0,
      spineWidthIn: 0,
      spineTextAllowed: false,
      safeMarginIn: 0.32,
      totalWidthIn: wIn,
      totalHeightIn: hIn,
      widthPx300: 1600,
      heightPx300: 2560,
      barcodeRectIn: null,
    };
  }

  if (edition === 'docx') {
    // 6" x 9" textbook front cover plate @ 300 DPI = 1800 x 2700 px
    return {
      edition,
      isFullWrap: false,
      pageCount,
      paperType,
      trimWidthIn: 6.0,
      trimHeightIn: 9.0,
      outerMarginIn: 0,
      panelWidthIn: 6.0,
      panelHeightIn: 9.0,
      hingeEachIn: 0,
      spineWidthIn: 0,
      spineTextAllowed: false,
      safeMarginIn: 0.35,
      totalWidthIn: 6.0,
      totalHeightIn: 9.0,
      widthPx300: 1800,
      heightPx300: 2700,
      barcodeRectIn: null,
    };
  }

  if (edition === 'paperback') {
    const outerMarginIn = 0.125;
    const defaultSpine = pageCount * thickness;
    const spineWidthIn =
      opts.customSpineIn && opts.customSpineIn > 0.05 ? opts.customSpineIn : defaultSpine;
    const defaultWidth = outerMarginIn * 2 + 6.0 * 2 + spineWidthIn;
    const defaultHeight = outerMarginIn * 2 + 9.0;
    const totalWidthIn =
      opts.customWidthIn && opts.customWidthIn > 12 ? opts.customWidthIn : defaultWidth;
    const totalHeightIn =
      opts.customHeightIn && opts.customHeightIn > 9 ? opts.customHeightIn : defaultHeight;
    const panelWidthIn = (totalWidthIn - outerMarginIn * 2 - spineWidthIn) / 2;
    const panelHeightIn = totalHeightIn - outerMarginIn * 2;

    const barcodeW = 2.0;
    const barcodeH = 1.2;
    const barcodeX = outerMarginIn + panelWidthIn - 0.25 - barcodeW;
    const barcodeY = outerMarginIn + panelHeightIn - 0.25 - barcodeH;

    return {
      edition,
      isFullWrap: true,
      pageCount,
      paperType,
      trimWidthIn: 6.0,
      trimHeightIn: 9.0,
      outerMarginIn,
      panelWidthIn,
      panelHeightIn,
      hingeEachIn: 0,
      spineWidthIn,
      spineTextAllowed: pageCount >= 79 && spineWidthIn >= 0.18,
      safeMarginIn: 0.25,
      totalWidthIn,
      totalHeightIn,
      widthPx300: Math.round(totalWidthIn * 300),
      heightPx300: Math.round(totalHeightIn * 300),
      barcodeRectIn: { x: barcodeX, y: barcodeY, w: barcodeW, h: barcodeH },
    };
  }

  // KDP Hardcover Case-Laminate (6" x 9" trim):
  // Wrap = 0.591" (15 mm) each outer edge; Board overhang = +0.197" width per board, +0.236" total height;
  // Hinge joint = 0.394" total (0.197" flanking each side of spine kept free of critical text/art).
  const outerMarginIn = 0.591;
  const hingeEachIn = 0.197;
  const defaultSpine = pageCount * thickness;
  const spineWidthIn =
    opts.customSpineIn && opts.customSpineIn > 0.1 ? opts.customSpineIn : defaultSpine;
  const defaultPanelW = 6.0 + 0.197;
  const defaultPanelH = 9.0 + 0.236;
  const defaultWidth = outerMarginIn * 2 + defaultPanelW * 2 + spineWidthIn;
  const defaultHeight = outerMarginIn * 2 + defaultPanelH;
  const totalWidthIn =
    opts.customWidthIn && opts.customWidthIn > 12.5 ? opts.customWidthIn : defaultWidth;
  const totalHeightIn =
    opts.customHeightIn && opts.customHeightIn > 9.5 ? opts.customHeightIn : defaultHeight;
  const panelWidthIn = (totalWidthIn - outerMarginIn * 2 - spineWidthIn) / 2;
  const panelHeightIn = totalHeightIn - outerMarginIn * 2;

  const barcodeW = 2.0;
  const barcodeH = 1.2;
  const barcodeX = outerMarginIn + panelWidthIn - hingeEachIn - 0.28 - barcodeW;
  const barcodeY = outerMarginIn + panelHeightIn - 0.32 - barcodeH;

  return {
    edition,
    isFullWrap: true,
    pageCount,
    paperType,
    trimWidthIn: 6.0,
    trimHeightIn: 9.0,
    outerMarginIn,
    panelWidthIn,
    panelHeightIn,
    hingeEachIn,
    spineWidthIn,
    spineTextAllowed: pageCount >= 75 && spineWidthIn >= 0.16,
    safeMarginIn: 0.35,
    totalWidthIn,
    totalHeightIn,
    widthPx300: Math.round(totalWidthIn * 300),
    heightPx300: Math.round(totalHeightIn * 300),
    barcodeRectIn: { x: barcodeX, y: barcodeY, w: barcodeW, h: barcodeH },
  };
}

// ---------------------------------------------------------------------------
// JFIF 300-DPI Metadata Patcher & Pure-TypeScript KDP Print-Ready PDF Writer
// ---------------------------------------------------------------------------

/**
 * Ensures JPEG bytes carry an explicit JFIF APP0 header declaring `dpi x dpi`
 * (dots per inch), so print preflight tools and Amazon KDP read 300 DPI.
 */
export function patchJpegDpi(jpegBytes: Uint8Array, dpi = 300): Uint8Array {
  if (jpegBytes.length < 4 || jpegBytes[0] !== 0xff || jpegBytes[1] !== 0xd8) {
    return jpegBytes;
  }
  const hi = (dpi >> 8) & 0xff;
  const lo = dpi & 0xff;

  // Check if APP0 JFIF segment already starts right after SOI (FF D8)
  if (
    jpegBytes.length >= 20 &&
    jpegBytes[2] === 0xff &&
    jpegBytes[3] === 0xe0 &&
    jpegBytes[6] === 0x4a && // J
    jpegBytes[7] === 0x46 && // F
    jpegBytes[8] === 0x49 && // I
    jpegBytes[9] === 0x46 && // F
    jpegBytes[10] === 0x00
  ) {
    const out = new Uint8Array(jpegBytes);
    out[13] = 1; // units = pixels per inch
    out[14] = hi;
    out[15] = lo;
    out[16] = hi;
    out[17] = lo;
    return out;
  }

  // Otherwise inject a canonical 18-byte JFIF APP0 header immediately after FF D8
  const app0 = new Uint8Array([
    0xff, 0xe0, 0x00, 0x10,
    0x4a, 0x46, 0x49, 0x46, 0x00,
    0x01, 0x01,
    0x01, // pixels per inch
    hi, lo,
    hi, lo,
    0x00, 0x00,
  ]);
  const out = new Uint8Array(jpegBytes.length + app0.length);
  out.set(jpegBytes.subarray(0, 2), 0);
  out.set(app0, 2);
  out.set(jpegBytes.subarray(2), 2 + app0.length);
  return out;
}

function escapePdfString(str: string): string {
  // Replace non-ASCII characters safely with ASCII equivalents for PDFDocEncoding
  const ascii = str
    .replace(/[\u2018\u2019]/g, "'")
    .replace(/[\u201C\u201D]/g, '"')
    .replace(/[\u2013\u2014]/g, '-')
    .replace(/\u00B7/g, ' - ')
    .replace(/\u00D7/g, 'x')
    .replace(/[^\x20-\x7E]/g, '');
  return ascii.replace(/\\/g, '\\\\').replace(/\(/g, '\\(').replace(/\)/g, '\\)');
}

/**
 * Wraps a flattened 300-DPI baseline JPEG in a standards-compliant PDF 1.4
 * single-page print cover document with exact MediaBox, BleedBox, and TrimBox
 * in PDF points (1 inch = 72 pt). Zero unembedded fonts or transparency layers.
 */
export function wrapJpegInKdpPdf(params: {
  jpegBytes: Uint8Array;
  pixelWidth: number;
  pixelHeight: number;
  pageWidthIn: number;
  pageHeightIn: number;
  trimInsetIn?: number;
  title: string;
  author: string;
  subject: string;
}): Uint8Array {
  const {
    jpegBytes,
    pixelWidth,
    pixelHeight,
    pageWidthIn,
    pageHeightIn,
    trimInsetIn = 0,
    title,
    author,
    subject,
  } = params;

  const enc = new TextEncoder();
  const wPt = (pageWidthIn * 72).toFixed(3);
  const hPt = (pageHeightIn * 72).toFixed(3);
  const tIn = (trimInsetIn * 72).toFixed(3);
  const twPt = ((pageWidthIn - trimInsetIn) * 72).toFixed(3);
  const thPt = ((pageHeightIn - trimInsetIn) * 72).toFixed(3);

  const chunks: Uint8Array[] = [];
  const offsets: number[] = [0]; // object 0 unused
  let cursor = 0;

  const pushBytes = (b: Uint8Array) => {
    chunks.push(b);
    cursor += b.length;
  };
  const pushStr = (s: string) => pushBytes(enc.encode(s));

  // Header + binary comment marking non-ASCII stream bytes
  pushStr('%PDF-1.4\n');
  pushBytes(new Uint8Array([0x25, 0xe2, 0xe3, 0xcf, 0xd3, 0x0a]));

  // 1: Catalog
  offsets.push(cursor);
  pushStr('1 0 obj\n<< /Type /Catalog /Pages 2 0 R >>\nendobj\n');

  // 2: Pages
  offsets.push(cursor);
  pushStr('2 0 obj\n<< /Type /Pages /Kids [3 0 R] /Count 1 >>\nendobj\n');

  // 3: Single full-cover Page with MediaBox, BleedBox, and TrimBox
  const trimBoxEntry =
    trimInsetIn > 0
      ? ` /BleedBox [0 0 ${wPt} ${hPt}] /TrimBox [${tIn} ${tIn} ${twPt} ${thPt}]`
      : '';
  offsets.push(cursor);
  pushStr(
    `3 0 obj\n<< /Type /Page /Parent 2 0 R /MediaBox [0 0 ${wPt} ${hPt}]${trimBoxEntry} ` +
      `/Resources << /ProcSet [/PDF /ImageC] /XObject << /Im0 4 0 R >> >> /Contents 5 0 R >>\nendobj\n`
  );

  // 4: DCTDecode JPEG Image XObject (RGB, 300 DPI effective resolution)
  offsets.push(cursor);
  pushStr(
    `4 0 obj\n<< /Type /XObject /Subtype /Image /Width ${pixelWidth} /Height ${pixelHeight} ` +
      `/ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length ${jpegBytes.length} >>\nstream\n`
  );
  pushBytes(jpegBytes);
  pushStr('\nendstream\nendobj\n');

  // 5: Page content stream scaling image cleanly to full MediaBox
  const contentStream = `q\n${wPt} 0 0 ${hPt} 0 0 cm\n/Im0 Do\nQ\n`;
  const contentBytes = enc.encode(contentStream);
  offsets.push(cursor);
  pushStr(`5 0 obj\n<< /Length ${contentBytes.length} >>\nstream\n`);
  pushBytes(contentBytes);
  pushStr('endstream\nendobj\n');

  // 6: Document Info dictionary
  offsets.push(cursor);
  pushStr(
    `6 0 obj\n<< /Title (${escapePdfString(title)}) ` +
      `/Author (${escapePdfString(author)}) ` +
      `/Subject (${escapePdfString(subject)}) ` +
      `/Creator (Guardians of the Ledger Print Cover Studio) ` +
      `/CreationDate (D:20260101000000Z) >>\nendobj\n`
  );

  // Cross-reference table
  const xrefPos = cursor;
  pushStr(`xref\n0 ${offsets.length}\n`);
  pushStr('0000000000 65535 f \n');
  for (let i = 1; i < offsets.length; i++) {
    pushStr(`${String(offsets[i]).padStart(10, '0')} 00000 n \n`);
  }

  pushStr(
    `trailer\n<< /Size ${offsets.length} /Root 1 0 R /Info 6 0 R >>\n` +
      `startxref\n${xrefPos}\n%%EOF\n`
  );

  const out = new Uint8Array(cursor);
  let pos = 0;
  for (const c of chunks) {
    out.set(c, pos);
    pos += c.length;
  }
  return out;
}

// ---------------------------------------------------------------------------
// Image & Font Loading Helpers (Browser Safe)
// ---------------------------------------------------------------------------
const loadedImgCache = new Map<string, Promise<HTMLImageElement | null>>();

function loadHtmlImage(src: string): Promise<HTMLImageElement | null> {
  if (typeof Image === 'undefined') return Promise.resolve(null);
  const existing = loadedImgCache.get(src);
  if (existing) return existing;

  const promise = new Promise<HTMLImageElement | null>((resolve) => {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.referrerPolicy = 'no-referrer';
    img.onload = () => resolve(img);
    img.onerror = () => resolve(null);
    img.src = src;
  });
  loadedImgCache.set(src, promise);
  return promise;
}

async function ensureEditorialFontsReady(): Promise<void> {
  if (typeof document === 'undefined' || !('fonts' in document)) return;
  try {
    await Promise.race([
      document.fonts.ready,
      new Promise((r) => setTimeout(r, 800)),
    ]);
  } catch {
    // Proceed with Georgia serif fallback
  }
}

function drawSpacedCenteredText(
  ctx: CanvasRenderingContext2D,
  text: string,
  cx: number,
  y: number,
  trackingPx: number
) {
  if (!trackingPx || Math.abs(trackingPx) < 0.05) {
    ctx.textAlign = 'center';
    ctx.fillText(text, cx, y);
    return;
  }
  const chars = Array.from(text);
  const widths = chars.map((c) => ctx.measureText(c).width);
  const totalW =
    widths.reduce((a, b) => a + b, 0) + trackingPx * Math.max(0, chars.length - 1);
  let x = cx - totalW / 2;
  ctx.textAlign = 'left';
  for (let i = 0; i < chars.length; i++) {
    ctx.fillText(chars[i], x, y);
    x += widths[i] + trackingPx;
  }
  ctx.textAlign = 'center';
}

function wrapLines(
  ctx: CanvasRenderingContext2D,
  text: string,
  maxWidth: number
): string[] {
  const words = text.split(/\s+/);
  const lines: string[] = [];
  let line = '';
  for (const w of words) {
    const next = line ? `${line} ${w}` : w;
    if (ctx.measureText(next).width <= maxWidth) {
      line = next;
    } else {
      if (line) lines.push(line);
      line = w;
    }
  }
  if (line) lines.push(line);
  return lines;
}

function drawJustifiedParagraph(
  ctx: CanvasRenderingContext2D,
  text: string,
  x: number,
  y: number,
  maxWidth: number,
  lineHeight: number
): number {
  const lines = wrapLines(ctx, text, maxWidth);
  let curY = y;
  ctx.textAlign = 'left';
  for (let i = 0; i < lines.length; i++) {
    const ln = lines[i];
    const isLast = i === lines.length - 1;
    const words = ln.split(' ');
    if (isLast || words.length <= 2) {
      ctx.fillText(ln, x, curY);
    } else {
      const wordsWidth = words.reduce((acc, w) => acc + ctx.measureText(w).width, 0);
      const extraSpace = (maxWidth - wordsWidth) / (words.length - 1);
      // Avoid rivers if a line has unusually wide gaps
      if (extraSpace > ctx.measureText(' ').width * 2.8) {
        ctx.fillText(ln, x, curY);
      } else {
        let wx = x;
        for (const w of words) {
          ctx.fillText(w, wx, curY);
          wx += ctx.measureText(w).width + extraSpace;
        }
      }
    }
    curY += lineHeight;
  }
  return curY;
}

function makeGoldGradient(
  ctx: CanvasRenderingContext2D,
  x0: number,
  y0: number,
  x1: number,
  y1: number,
  theme: CoverEditionTheme
): CanvasGradient {
  const g = ctx.createLinearGradient(x0, y0, x1, y1);
  g.addColorStop(0, theme.accentDark);
  g.addColorStop(0.28, theme.accentPrimary);
  g.addColorStop(0.52, theme.accentLight);
  g.addColorStop(0.76, theme.accentPrimary);
  g.addColorStop(1, theme.accentDark);
  return g;
}

function drawSubtleCornerOrnaments(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  dpi: number,
  theme: CoverEditionTheme
) {
  const inset = 0.085 * dpi;
  const tick = 0.24 * dpi;

  ctx.save();
  ctx.strokeStyle = theme.accentPrimary;
  ctx.globalAlpha = theme.key === 'hardcover' ? 0.62 : 0.42;
  ctx.lineWidth = Math.max(1, 0.008 * dpi);
  ctx.strokeRect(x, y, w, h);

  if (theme.key === 'hardcover' || theme.key === 'docx') {
    ctx.globalAlpha = theme.key === 'hardcover' ? 0.35 : 0.22;
    ctx.lineWidth = Math.max(0.75, 0.005 * dpi);
    ctx.strokeRect(x + inset, y + inset, w - inset * 2, h - inset * 2);
  }

  // Crisp gold L-corner brackets
  ctx.globalAlpha = 0.85;
  ctx.lineWidth = Math.max(1.2, 0.015 * dpi);
  const corners = [
    [x, y, 1, 1],
    [x + w, y, -1, 1],
    [x, y + h, 1, -1],
    [x + w, y + h, -1, -1],
  ];
  for (const [cx, cy, dx, dy] of corners) {
    ctx.beginPath();
    ctx.moveTo(cx, cy + dy * tick);
    ctx.lineTo(cx, cy);
    ctx.lineTo(cx + dx * tick, cy);
    ctx.stroke();
  }
  ctx.restore();
}

function drawArchitecturalBackdropGrid(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  dpi: number,
  theme: CoverEditionTheme
) {
  ctx.save();
  ctx.beginPath();
  ctx.rect(x, y, w, h);
  ctx.clip();

  const step = 0.55 * dpi;
  ctx.strokeStyle = theme.accentPrimary;
  ctx.globalAlpha = 0.045;
  ctx.lineWidth = Math.max(0.5, 0.004 * dpi);
  for (let gx = x; gx <= x + w; gx += step) {
    ctx.beginPath();
    ctx.moveTo(gx, y);
    ctx.lineTo(gx, y + h);
    ctx.stroke();
  }
  for (let gy = y; gy <= y + h; gy += step) {
    ctx.beginPath();
    ctx.moveTo(x, gy);
    ctx.lineTo(x + w, gy);
    ctx.stroke();
  }

  // Concentric drafting arcs centered behind back cover or artwork
  ctx.globalAlpha = 0.07;
  const rcx = x + w * 0.5;
  const rcy = y + h * 0.52;
  for (const rad of [1.5, 2.25, 3.05, 3.9]) {
    ctx.beginPath();
    ctx.arc(rcx, rcy, rad * dpi, 0, Math.PI * 2);
    ctx.stroke();
  }
  ctx.restore();
}

function drawFrontPanel(
  ctx: CanvasRenderingContext2D,
  img: HTMLImageElement | null,
  theme: CoverEditionTheme,
  rect: { x: number; y: number; w: number; h: number },
  /** Bleed region allowed to extend past rect (e.g., outer edge + top/bottom bleed) */
  bleedRect: { x: number; y: number; w: number; h: number },
  dpi: number,
  /** Horizontal inward shift for Hardcover hinge on left of front board */
  leftHingeInsetPx = 0
) {
  const { x, y, w, h } = rect;
  const contentX = x + leftHingeInsetPx;
  const contentW = w - leftHingeInsetPx;
  const cx = contentX + contentW / 2;

  ctx.save();
  ctx.beginPath();
  ctx.rect(bleedRect.x, bleedRect.y, bleedRect.w, bleedRect.h);
  ctx.clip();

  // Deep radial luxury vignette over base gradient
  const bg = ctx.createLinearGradient(bleedRect.x, bleedRect.y, bleedRect.x, bleedRect.y + bleedRect.h);
  bg.addColorStop(0, theme.bgTop);
  bg.addColorStop(0.52, theme.bgMid);
  bg.addColorStop(1, theme.bgBottom);
  ctx.fillStyle = bg;
  ctx.fillRect(bleedRect.x, bleedRect.y, bleedRect.w, bleedRect.h);

  drawArchitecturalBackdropGrid(ctx, bleedRect.x, bleedRect.y, bleedRect.w, bleedRect.h, dpi, theme);

  // Soft warm ambient glow behind the center illustration
  const glow = ctx.createRadialGradient(
    cx,
    y + h * theme.artCenterY,
    contentW * 0.05,
    cx,
    y + h * theme.artCenterY,
    contentW * 0.62
  );
  glow.addColorStop(0, theme.key === 'epub' ? 'rgba(56, 189, 248, 0.16)' : 'rgba(223, 190, 116, 0.14)');
  glow.addColorStop(1, 'rgba(0, 0, 0, 0)');
  ctx.fillStyle = glow;
  ctx.fillRect(bleedRect.x, bleedRect.y, bleedRect.w, bleedRect.h);

  // Draw the bespoke AI editorial illustration plate seamlessly blended into the cover
  if (img && img.naturalWidth > 0 && img.naturalHeight > 0) {
    const sx = img.naturalWidth * theme.artCrop.sx;
    const sy = img.naturalHeight * theme.artCrop.sy;
    const sw = img.naturalWidth * theme.artCrop.sw;
    const sh = img.naturalHeight * theme.artCrop.sh;
    const aspect = sw / sh;

    const targetW = contentW * theme.artWidthRatio;
    const targetH = targetW / aspect;
    const maxArtH = h * (theme.key === 'hardcover' ? 0.37 : 0.44);
    const drawH = Math.min(targetH, maxArtH);
    const drawW = drawH * aspect;
    const dx = cx - drawW / 2;
    const dy = y + h * theme.artCenterY - drawH / 2;

    ctx.save();
    if (theme.key === 'hardcover') {
      // Soft circular/octagonal medallion mask so the gold-foil astrolabe blends seamlessly into velvet obsidian
      const rad = Math.min(drawW, drawH) * 0.485;
      ctx.beginPath();
      ctx.arc(cx, y + h * theme.artCenterY, rad, 0, Math.PI * 2);
      ctx.clip();
      ctx.drawImage(img, sx, sy, sw, sh, dx, dy, drawW, drawH);
      ctx.restore();

      // Radial feathered rim softening medallion transition into obsidian
      const rim = ctx.createRadialGradient(
        cx,
        y + h * theme.artCenterY,
        rad * 0.72,
        cx,
        y + h * theme.artCenterY,
        rad * 1.04
      );
      rim.addColorStop(0, 'rgba(6, 9, 17, 0)');
      rim.addColorStop(0.84, 'rgba(6, 9, 17, 0.25)');
      rim.addColorStop(1, theme.bgMid);
      ctx.fillStyle = rim;
      ctx.beginPath();
      ctx.arc(cx, y + h * theme.artCenterY, rad * 1.05, 0, Math.PI * 2);
      ctx.fill();

      // Delicate engraved outer gold ring framing the astrolabe medallion
      ctx.save();
      ctx.strokeStyle = makeGoldGradient(ctx, cx - rad, dy, cx + rad, dy + drawH, theme);
      ctx.lineWidth = Math.max(1.2, 0.012 * dpi);
      ctx.globalAlpha = 0.78;
      ctx.beginPath();
      ctx.arc(cx, y + h * theme.artCenterY, rad * 1.03, 0, Math.PI * 2);
      ctx.stroke();
      ctx.globalAlpha = 0.3;
      ctx.lineWidth = Math.max(0.8, 0.005 * dpi);
      ctx.beginPath();
      ctx.arc(cx, y + h * theme.artCenterY, rad * 1.09, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();
    } else {
      ctx.drawImage(img, sx, sy, sw, sh, dx, dy, drawW, drawH);
      ctx.restore();

      // Soft top/bottom/side vignette fades so the artwork merges invisibly into full-bleed cover background
      const topFade = ctx.createLinearGradient(0, dy, 0, dy + drawH * 0.28);
      topFade.addColorStop(0, theme.bgTop);
      topFade.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = topFade;
      ctx.fillRect(dx - 2, dy - 2, drawW + 4, drawH * 0.29);

      const botFade = ctx.createLinearGradient(0, dy + drawH * 0.74, 0, dy + drawH + 2);
      botFade.addColorStop(0, 'rgba(0,0,0,0)');
      botFade.addColorStop(1, theme.bgBottom);
      ctx.fillStyle = botFade;
      ctx.fillRect(dx - 2, dy + drawH * 0.73, drawW + 4, drawH * 0.29);

      const leftFade = ctx.createLinearGradient(dx - 2, 0, dx + drawW * 0.14, 0);
      leftFade.addColorStop(0, theme.bgMid);
      leftFade.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = leftFade;
      ctx.fillRect(dx - 2, dy - 2, drawW * 0.15, drawH + 4);

      const rightFade = ctx.createLinearGradient(dx + drawW * 0.86, 0, dx + drawW + 2, 0);
      rightFade.addColorStop(0, 'rgba(0,0,0,0)');
      rightFade.addColorStop(1, theme.bgMid);
      ctx.fillStyle = rightFade;
      ctx.fillRect(dx + drawW * 0.85, dy - 2, drawW * 0.16, drawH + 4);
    }
  } else {
    // Graceful geometric vector emblem fallback if image fails to load
    ctx.save();
    ctx.strokeStyle = theme.accentPrimary;
    ctx.lineWidth = Math.max(1.5, 0.018 * dpi);
    ctx.beginPath();
    ctx.arc(cx, y + h * theme.artCenterY, contentW * 0.22, 0, Math.PI * 2);
    ctx.stroke();
    ctx.restore();
  }

  // Dark contrast scrims behind title zone (top) & author zone (bottom) for WCAG AAA print legibility
  const topScrim = ctx.createLinearGradient(0, bleedRect.y, 0, y + h * 0.36);
  topScrim.addColorStop(0, 'rgba(4, 9, 20, 0.86)');
  topScrim.addColorStop(0.68, 'rgba(4, 9, 20, 0.45)');
  topScrim.addColorStop(1, 'rgba(4, 9, 20, 0)');
  ctx.fillStyle = topScrim;
  ctx.fillRect(bleedRect.x, bleedRect.y, bleedRect.w, y + h * 0.36 - bleedRect.y);

  const botScrim = ctx.createLinearGradient(0, y + h * 0.68, 0, bleedRect.y + bleedRect.h);
  botScrim.addColorStop(0, 'rgba(4, 9, 20, 0)');
  botScrim.addColorStop(0.38, 'rgba(4, 9, 20, 0.62)');
  botScrim.addColorStop(1, 'rgba(4, 9, 20, 0.94)');
  ctx.fillStyle = botScrim;
  ctx.fillRect(bleedRect.x, y + h * 0.68, bleedRect.w, bleedRect.y + bleedRect.h - (y + h * 0.68));

  // Perimeter luxury editorial hairline frame safely inside trim/safe margin
  const framePadX = (theme.key === 'epub' ? 0.30 : 0.36) * dpi;
  const framePadY = (theme.key === 'epub' ? 0.34 : 0.38) * dpi;
  drawSubtleCornerOrnaments(
    ctx,
    contentX + framePadX,
    y + framePadY,
    contentW - framePadX * 2,
    h - framePadY * 2,
    dpi,
    theme
  );

  // Typography scale proportional to panel width (6" = baseline 1.0)
  const scale = contentW / (6.0 * dpi);
  const goldGrad = makeGoldGradient(ctx, cx - contentW * 0.4, y, cx + contentW * 0.4, y + h * 0.35, theme);

  ctx.textBaseline = 'alphabetic';

  // 1. Top Kicker + flanking hairlines
  const kickerY = y + h * 0.102;
  ctx.font = `600 ${(0.112 * dpi * scale).toFixed(1)}px "IBM Plex Mono", monospace`;
  ctx.fillStyle = theme.accentPrimary;
  drawSpacedCenteredText(ctx, theme.kicker, cx, kickerY, 0.04 * dpi * scale);

  const ruleY = kickerY + 0.11 * dpi * scale;
  ctx.strokeStyle = theme.accentPrimary;
  ctx.globalAlpha = 0.55;
  ctx.lineWidth = Math.max(0.8, 0.008 * dpi);
  ctx.beginPath();
  ctx.moveTo(cx - 1.55 * dpi * scale, ruleY);
  ctx.lineTo(cx + 1.55 * dpi * scale, ruleY);
  ctx.stroke();
  // Small centered diamond ornament on the divider rule
  ctx.fillStyle = theme.accentLight;
  ctx.globalAlpha = 0.9;
  const dm = 0.042 * dpi * scale;
  ctx.beginPath();
  ctx.moveTo(cx, ruleY - dm);
  ctx.lineTo(cx + dm, ruleY);
  ctx.lineTo(cx, ruleY + dm);
  ctx.lineTo(cx - dm, ruleY);
  ctx.closePath();
  ctx.fill();
  ctx.globalAlpha = 1;

  // 2. Main Stacked Title: GUARDIANS / of the / LEDGER
  const isEpub = theme.key === 'epub';
  const mainTitleSize = (isEpub ? 0.64 : 0.59) * dpi * scale;
  const ofTheSize = (isEpub ? 0.25 : 0.23) * dpi * scale;
  const ledgerSize = (isEpub ? 0.76 : 0.70) * dpi * scale;

  ctx.save();
  ctx.shadowColor = 'rgba(0, 0, 0, 0.65)';
  ctx.shadowBlur = 0.12 * dpi;
  ctx.shadowOffsetY = 0.025 * dpi;

  ctx.font = `700 ${mainTitleSize.toFixed(1)}px "Fraunces", Georgia, serif`;
  ctx.fillStyle = theme.titleFill === 'gold-foil' ? goldGrad : '#FBF9F5';
  drawSpacedCenteredText(ctx, 'GUARDIANS', cx, y + h * 0.185, 0.032 * dpi * scale);

  ctx.font = `italic 500 ${ofTheSize.toFixed(1)}px "Source Serif 4", Georgia, serif`;
  ctx.fillStyle = theme.accentLight;
  const ofTheY = y + h * 0.223;
  drawSpacedCenteredText(ctx, 'of  the', cx, ofTheY, 0.015 * dpi * scale);
  // Subtle flanking lines beside "of the"
  ctx.strokeStyle = theme.accentPrimary;
  ctx.globalAlpha = 0.55;
  ctx.lineWidth = Math.max(0.8, 0.007 * dpi);
  const gap = 0.56 * dpi * scale;
  const wing = 0.85 * dpi * scale;
  ctx.beginPath();
  ctx.moveTo(cx - gap - wing, ofTheY - ofTheSize * 0.32);
  ctx.lineTo(cx - gap, ofTheY - ofTheSize * 0.32);
  ctx.moveTo(cx + gap, ofTheY - ofTheSize * 0.32);
  ctx.lineTo(cx + gap + wing, ofTheY - ofTheSize * 0.32);
  ctx.stroke();
  ctx.globalAlpha = 1;

  ctx.font = `700 ${ledgerSize.toFixed(1)}px "Fraunces", Georgia, serif`;
  ctx.fillStyle = theme.titleFill === 'gold-foil' ? goldGrad : '#FBF9F5';
  drawSpacedCenteredText(ctx, 'LEDGER', cx, y + h * 0.292, 0.048 * dpi * scale);
  ctx.restore();

  // 3. Subtitle (clean 2-line italic serif)
  ctx.font = `italic 400 ${(0.185 * dpi * scale).toFixed(1)}px "Source Serif 4", Georgia, serif`;
  ctx.fillStyle = theme.subtitleColor;
  const subLines = wrapLines(ctx, BOOK_META.subtitle, contentW - 1.15 * dpi * scale);
  let subY = y + h * 0.332;
  for (const ln of subLines) {
    ctx.textAlign = 'center';
    ctx.fillText(ln, cx, subY);
    subY += 0.235 * dpi * scale;
  }

  // Secondary micro accent bar under subtitle
  ctx.save();
  ctx.strokeStyle = theme.secondaryRule;
  ctx.globalAlpha = 0.65;
  ctx.lineWidth = Math.max(1, 0.012 * dpi);
  ctx.beginPath();
  ctx.moveTo(cx - 0.52 * dpi * scale, subY - 0.05 * dpi * scale);
  ctx.lineTo(cx + 0.52 * dpi * scale, subY - 0.05 * dpi * scale);
  ctx.stroke();
  ctx.restore();

  // 4. Bottom Author Block (100% crisp, exact spelling)
  const sepY = y + h * 0.742;
  ctx.save();
  ctx.strokeStyle = theme.accentPrimary;
  ctx.globalAlpha = 0.5;
  ctx.lineWidth = Math.max(0.8, 0.008 * dpi);
  ctx.beginPath();
  ctx.moveTo(cx - 1.75 * dpi * scale, sepY);
  ctx.lineTo(cx + 1.75 * dpi * scale, sepY);
  ctx.stroke();
  ctx.restore();

  ctx.font = `600 ${(0.098 * dpi * scale).toFixed(1)}px "IBM Plex Mono", monospace`;
  ctx.fillStyle = theme.accentPrimary;
  drawSpacedCenteredText(ctx, theme.editionBadge, cx, sepY - 0.11 * dpi * scale, 0.032 * dpi * scale);

  const authorGold = makeGoldGradient(ctx, cx - contentW * 0.36, sepY, cx + contentW * 0.36, y + h * 0.9, theme);
  ctx.font = `600 ${(0.215 * dpi * scale).toFixed(1)}px "Fraunces", Georgia, serif`;
  ctx.fillStyle = theme.titleFill === 'gold-foil' ? authorGold : '#FBF9F5';
  const authBaseY = y + h * 0.788;
  const authGap = 0.285 * dpi * scale;
  ctx.textAlign = 'center';
  ctx.fillText('Mr. Antosh Madappa Dyade', cx, authBaseY);
  ctx.fillText('Mrs. Maheshwari Antosh Dyade', cx, authBaseY + authGap);
  ctx.fillText('Mr. Krishan Antosh Dyade', cx, authBaseY + authGap * 2);

  // Subtle bottom edition highlights & publisher line
  ctx.font = `400 ${(0.098 * dpi * scale).toFixed(1)}px "Source Serif 4", Georgia, serif`;
  ctx.fillStyle = theme.mutedTextColor;
  ctx.fillText(
    '10 Chapters  ·  54 Research Papers  ·  Python Anomaly Detection Lab',
    cx,
    y + h * 0.903
  );

  ctx.font = `500 ${(0.09 * dpi * scale).toFixed(1)}px "IBM Plex Mono", monospace`;
  ctx.fillStyle = theme.accentPrimary;
  ctx.globalAlpha = 0.85;
  drawSpacedCenteredText(ctx, 'INDEPENDENT ACADEMIC PRESS', cx, y + h * 0.934, 0.028 * dpi * scale);
  ctx.globalAlpha = 1;

  ctx.restore();
}

function drawSpinePanel(
  ctx: CanvasRenderingContext2D,
  theme: CoverEditionTheme,
  dims: KdpCoverDimensions,
  spineX: number,
  spineW: number,
  totalH: number,
  dpi: number
) {
  ctx.save();
  ctx.beginPath();
  ctx.rect(spineX, 0, spineW, totalH);
  ctx.clip();

  // Slightly deeper spine gradient for tactile contrast
  const sg = ctx.createLinearGradient(spineX, 0, spineX + spineW, 0);
  sg.addColorStop(0, 'rgba(0, 0, 0, 0.34)');
  sg.addColorStop(0.18, theme.bgTop);
  sg.addColorStop(0.5, theme.bgMid);
  sg.addColorStop(0.82, theme.bgTop);
  sg.addColorStop(1, 'rgba(0, 0, 0, 0.34)');
  ctx.fillStyle = sg;
  ctx.fillRect(spineX, 0, spineW, totalH);

  // Subtle vertical gold pinstripes along spine edges if wide enough
  if (dims.spineWidthIn >= 0.42) {
    ctx.strokeStyle = theme.accentPrimary;
    ctx.globalAlpha = 0.38;
    ctx.lineWidth = Math.max(0.75, 0.006 * dpi);
    const pad = 0.045 * dpi;
    ctx.beginPath();
    ctx.moveTo(spineX + pad, dims.outerMarginIn * dpi + 0.35 * dpi);
    ctx.lineTo(spineX + pad, totalH - dims.outerMarginIn * dpi - 0.35 * dpi);
    ctx.moveTo(spineX + spineW - pad, dims.outerMarginIn * dpi + 0.35 * dpi);
    ctx.lineTo(spineX + spineW - pad, totalH - dims.outerMarginIn * dpi - 0.35 * dpi);
    ctx.stroke();
    ctx.globalAlpha = 1;
  }

  // Spine text strictly allowed only when >= 79 pages (paperback) / >= 75 pages (hardcover)
  if (dims.spineTextAllowed) {
    const cx = spineX + spineW / 2;
    const usableW = Math.max(0.08, dims.spineWidthIn - 0.14) * dpi;
    const titleFontPx = Math.min(usableW * 0.56, 0.24 * dpi);
    const authorFontPx = Math.min(usableW * 0.34, 0.14 * dpi);
    const topSafeY = (dims.outerMarginIn + 0.65) * dpi;
    const botSafeY = totalH - (dims.outerMarginIn + 0.95) * dpi;

    // Top-to-bottom rotated title & authors (standard KDP spine orientation)
    ctx.save();
    ctx.translate(cx, (topSafeY + botSafeY) * 0.44);
    ctx.rotate(Math.PI / 2);
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.font = `700 ${titleFontPx.toFixed(1)}px "Fraunces", Georgia, serif`;
    ctx.fillStyle = theme.titleFill === 'gold-foil' ? theme.accentLight : '#FBF9F5';
    ctx.fillText('GUARDIANS OF THE LEDGER', 0, 0);
    ctx.restore();

    // Small diamond separator on spine
    if (dims.spineWidthIn >= 0.3) {
      const sepY = topSafeY + (botSafeY - topSafeY) * 0.64;
      const d = Math.min(0.045 * dpi, usableW * 0.2);
      ctx.fillStyle = theme.accentPrimary;
      ctx.beginPath();
      ctx.moveTo(cx, sepY - d);
      ctx.lineTo(cx + d, sepY);
      ctx.lineTo(cx, sepY + d);
      ctx.lineTo(cx - d, sepY);
      ctx.closePath();
      ctx.fill();
    }

    ctx.save();
    ctx.translate(cx, topSafeY + (botSafeY - topSafeY) * 0.80);
    ctx.rotate(Math.PI / 2);
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.font = `500 ${authorFontPx.toFixed(1)}px "Source Serif 4", Georgia, serif`;
    ctx.fillStyle = theme.accentPrimary;
    ctx.fillText('DYADE  ·  DYADE  ·  DYADE', 0, 0);
    ctx.restore();

    // Bottom horizontal crest monogram & year when spine >= 0.48"
    if (dims.spineWidthIn >= 0.48) {
      const crestY = totalH - (dims.outerMarginIn + 0.56) * dpi;
      ctx.strokeStyle = theme.accentPrimary;
      ctx.globalAlpha = 0.72;
      ctx.lineWidth = Math.max(0.8, 0.008 * dpi);
      const r = Math.min(0.14 * dpi, usableW * 0.36);
      ctx.beginPath();
      ctx.arc(cx, crestY, r, 0, Math.PI * 2);
      ctx.stroke();
      ctx.globalAlpha = 1;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.font = `700 ${(r * 0.88).toFixed(1)}px "Fraunces", Georgia, serif`;
      ctx.fillStyle = theme.accentLight;
      ctx.fillText('GL', cx, crestY + r * 0.05);

      ctx.font = `500 ${(0.075 * dpi).toFixed(1)}px "IBM Plex Mono", monospace`;
      ctx.fillStyle = theme.mutedTextColor;
      ctx.fillText('2026', cx, crestY + r + 0.12 * dpi);
    }
  }

  ctx.restore();
}

function drawBackPanel(
  ctx: CanvasRenderingContext2D,
  img: HTMLImageElement | null,
  theme: CoverEditionTheme,
  dims: KdpCoverDimensions,
  rect: { x: number; y: number; w: number; h: number },
  bleedRect: { x: number; y: number; w: number; h: number },
  dpi: number,
  opts: KdpCoverOptions
) {
  const { x, y, w, h } = rect;
  const rightHingeInset = dims.hingeEachIn * dpi;
  const contentX = x;
  const contentW = w - rightHingeInset;

  ctx.save();
  ctx.beginPath();
  ctx.rect(bleedRect.x, bleedRect.y, bleedRect.w, bleedRect.h);
  ctx.clip();

  const bg = ctx.createLinearGradient(bleedRect.x, bleedRect.y, bleedRect.x, bleedRect.y + bleedRect.h);
  bg.addColorStop(0, theme.bgTop);
  bg.addColorStop(0.5, theme.bgMid);
  bg.addColorStop(1, theme.bgBottom);
  ctx.fillStyle = bg;
  ctx.fillRect(bleedRect.x, bleedRect.y, bleedRect.w, bleedRect.h);

  // Subtle ghosted atmospheric wash of the edition's artwork for visual continuity
  if (img && img.naturalWidth > 0) {
    ctx.save();
    ctx.globalAlpha = 0.08;
    const sx = img.naturalWidth * theme.artCrop.sx;
    const sy = img.naturalHeight * theme.artCrop.sy;
    const sw = img.naturalWidth * theme.artCrop.sw;
    const sh = img.naturalHeight * theme.artCrop.sh;
    ctx.drawImage(img, sx, sy, sw, sh, bleedRect.x, bleedRect.y, bleedRect.w, bleedRect.h);
    ctx.restore();
  }

  drawArchitecturalBackdropGrid(ctx, bleedRect.x, bleedRect.y, bleedRect.w, bleedRect.h, dpi, theme);

  const framePadX = 0.36 * dpi;
  const framePadY = 0.38 * dpi;
  drawSubtleCornerOrnaments(
    ctx,
    contentX + framePadX,
    y + framePadY,
    contentW - framePadX * 2,
    h - framePadY * 2,
    dpi,
    theme
  );

  // Generous inner margin for back-cover editorial copy
  const padX = 0.66 * dpi;
  const textX = contentX + padX;
  const textW = contentW - padX * 2;
  let curY = y + 0.88 * dpi;

  ctx.textBaseline = 'alphabetic';

  // Kicker
  ctx.textAlign = 'left';
  ctx.font = `600 ${(0.095 * dpi).toFixed(1)}px "IBM Plex Mono", monospace`;
  ctx.fillStyle = theme.accentPrimary;
  ctx.fillText('BLOCKCHAIN SECURITY  ·  ARTIFICIAL INTELLIGENCE', textX, curY);
  curY += 0.14 * dpi;

  // Short accent bar
  ctx.strokeStyle = theme.accentPrimary;
  ctx.lineWidth = Math.max(1, 0.014 * dpi);
  ctx.beginPath();
  ctx.moveTo(textX, curY);
  ctx.lineTo(textX + 0.72 * dpi, curY);
  ctx.stroke();
  curY += 0.36 * dpi;

  // Back Cover Headline
  ctx.font = `600 ${(0.245 * dpi).toFixed(1)}px "Fraunces", Georgia, serif`;
  ctx.fillStyle = theme.titleFill === 'gold-foil' ? theme.accentLight : '#FBF9F5';
  const headLines = wrapLines(
    ctx,
    'Learn how cryptographic truth and AI protect open digital ledgers—starting from zero prerequisites.',
    textW
  );
  for (const ln of headLines) {
    ctx.fillText(ln, textX, curY);
    curY += 0.31 * dpi;
  }
  curY += 0.12 * dpi;

  // Editorial Synopsis (2 paragraphs, clean justified book typography)
  ctx.font = `400 ${(0.132 * dpi).toFixed(1)}px "Source Serif 4", Georgia, serif`;
  ctx.fillStyle = theme.bodyTextColor;
  const p1 =
    'Public blockchains secure hundreds of billions of dollars in transparent, irreversible transactions—yet that same openness attracts sophisticated phishing hubs, flash-loan oracle exploits, wash trading, money-laundering peel chains, and smart-contract attacks.';
  curY = drawJustifiedParagraph(ctx, p1, textX, curY, textW, 0.198 * dpi);
  curY += 0.14 * dpi;

  const p2 =
    'Guardians of the Ledger bridges the gap between complete beginners and peer-reviewed AI research. Every chapter opens with an everyday analogy, builds step-by-step mathematical intuition with worked numerical examples, illustrates key architectures with crisp diagrams, and dissects real-world exploits.';
  curY = drawJustifiedParagraph(ctx, p2, textX, curY, textW, 0.198 * dpi);
  curY += 0.24 * dpi;

  // Key Highlights List
  ctx.textAlign = 'left';
  ctx.font = `600 ${(0.098 * dpi).toFixed(1)}px "IBM Plex Mono", monospace`;
  ctx.fillStyle = theme.accentPrimary;
  ctx.fillText('INSIDE THIS FIRST EDITION', textX, curY);
  curY += 0.22 * dpi;

  const highlights = [
    'Foundations of Bitcoin UTXOs, Ethereum accounts, Merkle trees, and DeFi smart contracts.',
    'Graph features, temporal splits, and real datasets including the 203,769-node Elliptic benchmark.',
    'Unsupervised & supervised detection: Isolation Forests, LOF, Random Forests, and XGBoost.',
    'Deep learning & Graph Neural Networks: Autoencoders, GCNs, GATs, and real-time mempool defense.',
    'Master compendium of 54 peer-reviewed IEEE, ACM & Springer papers plus a full Python lab.',
  ];
  ctx.font = `400 ${(0.122 * dpi).toFixed(1)}px "Source Serif 4", Georgia, serif`;
  for (const item of highlights) {
    // Small gold diamond bullet
    const by = curY - 0.042 * dpi;
    const br = 0.028 * dpi;
    ctx.fillStyle = theme.accentPrimary;
    ctx.beginPath();
    ctx.moveTo(textX + br, by - br);
    ctx.lineTo(textX + br * 2, by);
    ctx.lineTo(textX + br, by + br);
    ctx.lineTo(textX, by);
    ctx.closePath();
    ctx.fill();

    ctx.fillStyle = theme.bodyTextColor;
    const blines = wrapLines(ctx, item, textW - 0.18 * dpi);
    for (const bl of blines) {
      ctx.fillText(bl, textX + 0.17 * dpi, curY);
      curY += 0.175 * dpi;
    }
    curY += 0.055 * dpi;
  }

  curY += 0.14 * dpi;
  // Hairline rule separating About the Authors
  ctx.strokeStyle = theme.accentPrimary;
  ctx.globalAlpha = 0.4;
  ctx.lineWidth = Math.max(0.75, 0.007 * dpi);
  ctx.beginPath();
  ctx.moveTo(textX, curY);
  ctx.lineTo(textX + textW, curY);
  ctx.stroke();
  ctx.globalAlpha = 1;
  curY += 0.24 * dpi;

  ctx.font = `600 ${(0.095 * dpi).toFixed(1)}px "IBM Plex Mono", monospace`;
  ctx.fillStyle = theme.accentPrimary;
  ctx.fillText('ABOUT THE AUTHORS', textX, curY);
  curY += 0.19 * dpi;

  const authorBlurbs = [
    ['Mr. Antosh Madappa Dyade', ' — Assistant Professor, Shri Vithal Education & Research Institute, College of Engineering, Pandharpur.'],
    ['Mrs. Maheshwari Antosh Dyade', ' — Assistant Professor, Shri Vithal Education & Research Institute, College of Engineering, Pandharpur.'],
    ['Mr. Krishan Antosh Dyade', ' — Student, Karnataka Public School, Aurad(B), bringing fresh beginner clarity to every analogy.'],
  ];
  for (const [name, rest] of authorBlurbs) {
    ctx.font = `400 ${(0.106 * dpi).toFixed(1)}px "Source Serif 4", Georgia, serif`;
    ctx.fillStyle = theme.mutedTextColor;
    const alines = wrapLines(ctx, `${name}${rest}`, textW);
    for (let li = 0; li < alines.length; li++) {
      ctx.fillStyle = li === 0 ? theme.bodyTextColor : theme.mutedTextColor;
      ctx.fillText(alines[li], textX, curY);
      curY += 0.152 * dpi;
    }
    curY += 0.04 * dpi;
  }

  // Bottom-left publisher colophon (kept cleanly left of barcode reserve box)
  const colophonY = y + h - 0.88 * dpi;
  ctx.textAlign = 'left';
  ctx.font = `600 ${(0.088 * dpi).toFixed(1)}px "IBM Plex Mono", monospace`;
  ctx.fillStyle = theme.accentPrimary;
  ctx.fillText('INDEPENDENT ACADEMIC PRESS', textX, colophonY);

  ctx.font = `400 ${(0.09 * dpi).toFixed(1)}px "Source Serif 4", Georgia, serif`;
  ctx.fillStyle = theme.mutedTextColor;
  ctx.fillText(
    `${dims.edition === 'hardcover' ? 'Hardcover Case-Laminate' : 'Paperback'} · 6" × 9" Trim`,
    textX,
    colophonY + 0.15 * dpi
  );
  ctx.fillText(
    'Computer Science / Blockchain / AI',
    textX,
    colophonY + 0.29 * dpi
  );
  if (opts.isbnLabel && opts.isbnLabel.trim()) {
    ctx.font = `500 ${(0.084 * dpi).toFixed(1)}px "IBM Plex Mono", monospace`;
    ctx.fillStyle = theme.bodyTextColor;
    ctx.fillText(`ISBN: ${opts.isbnLabel.trim()}`, textX, colophonY + 0.44 * dpi);
  }

  // Official KDP 2.0" x 1.2" White ISBN Barcode Reserve Box
  if (opts.includeBarcodeReserve !== false && dims.barcodeRectIn) {
    const bx = dims.barcodeRectIn.x * dpi;
    const by = dims.barcodeRectIn.y * dpi;
    const bw = dims.barcodeRectIn.w * dpi;
    const bh = dims.barcodeRectIn.h * dpi;

    ctx.fillStyle = '#FFFFFF';
    ctx.fillRect(bx, by, bw, bh);

    if (opts.showGuides) {
      ctx.save();
      ctx.strokeStyle = '#DC2626';
      ctx.lineWidth = Math.max(1, 0.012 * dpi);
      ctx.setLineDash([0.06 * dpi, 0.04 * dpi]);
      ctx.strokeRect(bx, by, bw, bh);
      ctx.setLineDash([]);
      ctx.fillStyle = '#991B1B';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.font = `600 ${(0.095 * dpi).toFixed(1)}px "IBM Plex Mono", monospace`;
      ctx.fillText('BARCODE RESERVE', bx + bw / 2, by + bh * 0.40);
      ctx.font = `400 ${(0.082 * dpi).toFixed(1)}px "IBM Plex Mono", monospace`;
      ctx.fillText('2.00" × 1.20" (Blank in PDF)', bx + bw / 2, by + bh * 0.60);
      ctx.restore();
    }
  }

  ctx.restore();
}

function drawTemplateGuides(
  ctx: CanvasRenderingContext2D,
  dims: KdpCoverDimensions,
  dpi: number
) {
  const totalW = dims.totalWidthIn * dpi;
  const totalH = dims.totalHeightIn * dpi;
  const outer = dims.outerMarginIn * dpi;
  const panelW = dims.panelWidthIn * dpi;
  const panelH = dims.panelHeightIn * dpi;
  const spineW = dims.spineWidthIn * dpi;
  const safe = dims.safeMarginIn * dpi;
  const hinge = dims.hingeEachIn * dpi;

  ctx.save();

  if (dims.isFullWrap) {
    // Outer Bleed / Hardcover Wrap zone shading
    ctx.fillStyle = 'rgba(236, 72, 153, 0.18)';
    ctx.fillRect(0, 0, totalW, outer);
    ctx.fillRect(0, totalH - outer, totalW, outer);
    ctx.fillRect(0, outer, outer, panelH);
    ctx.fillRect(totalW - outer, outer, outer, panelH);

    // Trim / Board edge (cyan solid)
    ctx.strokeStyle = '#22D3EE';
    ctx.lineWidth = Math.max(1.2, 0.015 * dpi);
    ctx.strokeRect(outer, outer, totalW - outer * 2, panelH);

    // Spine lines (amber dashed)
    const spineX = outer + panelW;
    ctx.strokeStyle = '#FBBF24';
    ctx.lineWidth = Math.max(1.2, 0.015 * dpi);
    ctx.setLineDash([0.08 * dpi, 0.05 * dpi]);
    ctx.beginPath();
    ctx.moveTo(spineX, 0);
    ctx.lineTo(spineX, totalH);
    ctx.moveTo(spineX + spineW, 0);
    ctx.lineTo(spineX + spineW, totalH);
    ctx.stroke();

    // Hardcover hinge groove zones
    if (hinge > 0) {
      ctx.setLineDash([]);
      ctx.fillStyle = 'rgba(251, 191, 36, 0.20)';
      ctx.fillRect(spineX - hinge, outer, hinge, panelH);
      ctx.fillRect(spineX + spineW, outer, hinge, panelH);
    }

    // Safe margin boxes (green dashed)
    ctx.strokeStyle = '#4ADE80';
    ctx.lineWidth = Math.max(1, 0.012 * dpi);
    ctx.setLineDash([0.07 * dpi, 0.05 * dpi]);
    ctx.strokeRect(
      outer + safe,
      outer + safe,
      panelW - hinge - safe * 1.6,
      panelH - safe * 2
    );
    ctx.strokeRect(
      spineX + spineW + hinge + safe * 0.6,
      outer + safe,
      panelW - hinge - safe * 1.6,
      panelH - safe * 2
    );

    // Label callout at top outer margin
    ctx.setLineDash([]);
    ctx.fillStyle = '#FFFFFF';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.font = `600 ${Math.max(9, 0.095 * dpi).toFixed(1)}px "IBM Plex Mono", monospace`;
    const outerLabel =
      dims.edition === 'hardcover'
        ? `WRAP ZONE 0.591" (FOLDS OVER BOARD)  ·  SPINE ${dims.spineWidthIn.toFixed(3)}"`
        : `BLEED 0.125"  ·  SPINE ${dims.spineWidthIn.toFixed(3)}"`;
    ctx.fillText(outerLabel, totalW / 2, outer / 2);
  } else {
    // Front-only safe zone
    ctx.strokeStyle = '#4ADE80';
    ctx.lineWidth = Math.max(1.2, 0.014 * dpi);
    ctx.setLineDash([0.07 * dpi, 0.05 * dpi]);
    ctx.strokeRect(safe, safe, totalW - safe * 2, totalH - safe * 2);
  }

  ctx.restore();
}

/**
 * Renders either the front cover (DOCX / EPUB) or complete full-wrap spread
 * (Paperback / Hardcover) onto an HTMLCanvasElement at the chosen DPI.
 */
export async function renderCoverToCanvas(
  opts: KdpCoverOptions,
  dpi = 300,
  targetCanvas?: HTMLCanvasElement,
  frontOnlyOverride = false
): Promise<{ canvas: HTMLCanvasElement; dims: KdpCoverDimensions }> {
  await ensureEditorialFontsReady();
  const theme = COVER_THEMES[opts.edition];
  const dims = computeKdpCoverDimensions(opts);
  const img = await loadHtmlImage(theme.artPath);

  const canvas = targetCanvas ?? document.createElement('canvas');

  if (!dims.isFullWrap || frontOnlyOverride) {
    const wIn = frontOnlyOverride ? 6.0 : dims.totalWidthIn;
    const hIn = frontOnlyOverride ? 9.0 : dims.totalHeightIn;
    const widthPx =
      !frontOnlyOverride && opts.edition === 'epub' && dpi === 300
        ? 1600
        : Math.round(wIn * dpi);
    const heightPx =
      !frontOnlyOverride && opts.edition === 'epub' && dpi === 300
        ? 2560
        : Math.round(hIn * dpi);
    canvas.width = widthPx;
    canvas.height = heightPx;
    const ctx = canvas.getContext('2d');
    if (!ctx) throw new Error('Canvas 2D context unavailable');

    const fullRect = { x: 0, y: 0, w: widthPx, h: heightPx };
    drawFrontPanel(ctx, img, theme, fullRect, fullRect, dpi, 0);
    if (opts.showGuides) {
      const frontDims: KdpCoverDimensions = {
        ...dims,
        isFullWrap: false,
        totalWidthIn: wIn,
        totalHeightIn: hIn,
      };
      drawTemplateGuides(ctx, frontDims, dpi);
    }
    return { canvas, dims };
  }

  const widthPx = Math.round(dims.totalWidthIn * dpi);
  const heightPx = Math.round(dims.totalHeightIn * dpi);
  canvas.width = widthPx;
  canvas.height = heightPx;
  const ctx = canvas.getContext('2d');
  if (!ctx) throw new Error('Canvas 2D context unavailable');

  const outer = dims.outerMarginIn * dpi;
  const panelW = dims.panelWidthIn * dpi;
  const panelH = dims.panelHeightIn * dpi;
  const spineW = dims.spineWidthIn * dpi;
  const spineX = outer + panelW;
  const frontX = spineX + spineW;

  // 1. Back cover (includes left, top, bottom outer bleed/wrap)
  drawBackPanel(
    ctx,
    img,
    theme,
    dims,
    { x: outer, y: outer, w: panelW, h: panelH },
    { x: 0, y: 0, w: spineX + 1, h: heightPx },
    dpi,
    opts
  );

  // 2. Front cover (includes right, top, bottom outer bleed/wrap)
  drawFrontPanel(
    ctx,
    img,
    theme,
    { x: frontX, y: outer, w: panelW, h: panelH },
    { x: frontX - 1, y: 0, w: widthPx - frontX + 1, h: heightPx },
    dpi,
    dims.hingeEachIn * dpi
  );

  // 3. Center Spine
  drawSpinePanel(ctx, theme, dims, spineX, spineW, heightPx, dpi);

  // 4. Optional preview/proof guides (NEVER included in clean KDP upload export!)
  if (opts.showGuides) {
    drawTemplateGuides(ctx, dims, dpi);
  }

  return { canvas, dims };
}

function canvasToBytes(
  canvas: HTMLCanvasElement,
  mime: 'image/jpeg' | 'image/png',
  quality = 0.94
): Promise<Uint8Array> {
  return new Promise((resolve, reject) => {
    canvas.toBlob(
      async (blob) => {
        if (!blob) {
          reject(new Error(`Failed to encode ${mime} from canvas`));
          return;
        }
        try {
          const raw = new Uint8Array(await blob.arrayBuffer());
          resolve(mime === 'image/jpeg' ? patchJpegDpi(raw, 300) : raw);
        } catch (err) {
          reject(err);
        }
      },
      mime,
      quality
    );
  });
}

/**
 * Generates an upload-ready 300-DPI cover JPEG or PNG Blob.
 */
export async function generateCoverImageBlob(
  opts: KdpCoverOptions,
  format: 'jpeg' | 'png' = 'jpeg',
  frontOnlyOverride = false
): Promise<{ blob: Blob; filename: string; dims: KdpCoverDimensions }> {
  const cleanOpts: KdpCoverOptions = {
    ...opts,
    showGuides: Boolean(opts.showGuides),
  };
  const { canvas, dims } = await renderCoverToCanvas(cleanOpts, 300, undefined, frontOnlyOverride);
  const mime = format === 'png' ? 'image/png' : 'image/jpeg';
  const bytes = await canvasToBytes(canvas, mime, 0.94);
  const ext = format === 'png' ? 'png' : 'jpg';
  const base = COVER_THEMES[opts.edition].recommendedFilenameBase;
  const suffix = frontOnlyOverride
    ? '_Front_1800x2700_300DPI'
    : cleanOpts.showGuides
      ? `_${dims.pageCount}pp_Proof_With_Guides_300DPI`
      : dims.isFullWrap
        ? `_${dims.pageCount}pp_FullWrap_300DPI`
        : '_300DPI';

  return {
    blob: new Blob([bytes as BlobPart], { type: mime }),
    filename: `${base}${suffix}.${ext}`,
    dims,
  };
}

/**
 * Generates a single-page flattened 300-DPI print-ready PDF matching exact
 * Amazon KDP Paperback or Hardcover dimensions (MediaBox / BleedBox / TrimBox).
 */
export async function generateCoverPdfBlob(
  opts: KdpCoverOptions,
  frontOnlyOverride = false
): Promise<{ blob: Blob; filename: string; dims: KdpCoverDimensions }> {
  const uploadOpts: KdpCoverOptions = {
    ...opts,
    showGuides: false, // Strip guides strictly for upload-ready print PDF
  };
  const { canvas, dims } = await renderCoverToCanvas(uploadOpts, 300, undefined, frontOnlyOverride);
  const jpegBytes = await canvasToBytes(canvas, 'image/jpeg', 0.94);
  const pageWidthIn = frontOnlyOverride ? 6.0 : dims.totalWidthIn;
  const pageHeightIn = frontOnlyOverride ? 9.0 : dims.totalHeightIn;
  const trimInsetIn = frontOnlyOverride ? 0 : dims.outerMarginIn;

  const pdfBytes = wrapJpegInKdpPdf({
    jpegBytes,
    pixelWidth: canvas.width,
    pixelHeight: canvas.height,
    pageWidthIn,
    pageHeightIn,
    trimInsetIn,
    title: `${BOOK_META.title} - ${COVER_THEMES[opts.edition].editionBadge}`,
    author: 'Mr. Antosh Madappa Dyade, Mrs. Maheshwari Antosh Dyade, Mr. Krishan Antosh Dyade',
    subject: `${BOOK_META.subtitle} (${pageWidthIn.toFixed(3)} x ${pageHeightIn.toFixed(3)} in, 300 DPI)`,
  });

  const base = COVER_THEMES[opts.edition].recommendedFilenameBase;
  const paperTag = dims.paperType.replace('-', '_');
  const filename = frontOnlyOverride
    ? `${base}_Front_6x9_300DPI.pdf`
    : dims.isFullWrap
      ? `${base}_${dims.pageCount}pp_${paperTag}_300DPI.pdf`
      : `${base}_300DPI.pdf`;

  return {
    blob: new Blob([pdfBytes as BlobPart], { type: 'application/pdf' }),
    filename,
    dims,
  };
}

/**
 * Produces a 300-DPI (or optimized embedded) composited front cover JPEG Uint8Array
 * ready to embed directly inside `.docx` and `.epub` manuscripts.
 * Returns `null` when running outside a DOM canvas environment so callers can
 * cleanly fall back to raw high-res artwork bytes.
 */
export async function renderEmbeddedFrontCoverJpeg(
  edition: CoverEditionKey
): Promise<Uint8Array | null> {
  if (typeof document === 'undefined' || typeof Image === 'undefined') {
    return null;
  }
  try {
    // EPUB uses exact 1600x2560 (300 DPI); DOCX editions use 220 DPI (1320x1980) for sharp print quality + crisp file size
    const dpi = edition === 'epub' ? 300 : 220;
    const { canvas } = await renderCoverToCanvas(
      { edition, showGuides: false },
      dpi,
      undefined,
      edition === 'paperback' || edition === 'hardcover'
    );
    return await canvasToBytes(canvas, 'image/jpeg', 0.92);
  } catch {
    return null;
  }
}
