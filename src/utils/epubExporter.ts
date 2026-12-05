import { BOOK_META, FRONT_MATTER_EXTENDED } from '../data/frontMatter';
import { ALL_CHAPTERS } from '../data/allChapters';
import { BOOK_COVERS, BOOK_IMAGES } from '../data/bookTypes';
import { APPENDIX_A_PAPERS } from '../data/appendixPapers';
import { APPENDIX_A_BEGINNER_GUIDE } from '../data/appendixABeginnerGuide';
import {
  APPENDIX_B_PYTHON_CODE,
  APPENDIX_B_SETUP_GUIDE,
  APPENDIX_B_WALKTHROUGH_STEPS,
} from '../data/appendixCode';
import { GLOSSARY_TERMS, MASTER_BIBLIOGRAPHY } from '../data/glossaryAndBib';
import {
  SYNTHETIC_CHAPTER_CHARTS,
  dataUrlToUint8Array,
  renderChapterChartToDataUrl,
} from './chapterChartRenderer';
import { renderEmbeddedFrontCoverJpeg } from './coverExporter';
import { isMathExpressionInner } from '../components/RichProse';

// ---------------------------------------------------------------------------
// Minimal Standards-Compliant Pure-TypeScript ZIP Builder (EPUB OCF Safe)
// ---------------------------------------------------------------------------
interface ZipInputEntry {
  name: string;
  data: Uint8Array;
  store?: boolean;
}

const CRC_TABLE = (() => {
  const table = new Uint32Array(256);
  for (let i = 0; i < 256; i++) {
    let c = i;
    for (let k = 0; k < 8; k++) {
      c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
    }
    table[i] = c >>> 0;
  }
  return table;
})();

function crc32(bytes: Uint8Array): number {
  let crc = 0xffffffff;
  for (let i = 0; i < bytes.length; i++) {
    crc = CRC_TABLE[(crc ^ bytes[i]) & 0xff] ^ (crc >>> 8);
  }
  return (crc ^ 0xffffffff) >>> 0;
}

async function deflateRaw(bytes: Uint8Array): Promise<Uint8Array | null> {
  if (typeof CompressionStream === 'undefined') return null;
  try {
    const cs = new CompressionStream('deflate-raw');
    const copy = new Uint8Array(bytes.byteLength);
    copy.set(bytes);
    // Stream through CompressionStream so readable side drains concurrently
    // with writes, avoiding backpressure deadlocks on payloads > 64 KB.
    const compressedStream = new Blob([copy]).stream().pipeThrough(cs);
    const out = await new Response(compressedStream).arrayBuffer();
    return new Uint8Array(out);
  } catch {
    return null;
  }
}

function writeU16(view: DataView, offset: number, val: number) {
  view.setUint16(offset, val & 0xffff, true);
}

function writeU32(view: DataView, offset: number, val: number) {
  view.setUint32(offset, val >>> 0, true);
}

async function createZipBlob(entries: ZipInputEntry[], mimeType = 'application/epub+zip'): Promise<Blob> {
  const enc = new TextEncoder();
  const localChunks: Uint8Array[] = [];
  const centralChunks: Uint8Array[] = [];
  let offset = 0;

  for (const entry of entries) {
    const nameBytes = enc.encode(entry.name);
    const uncompressed = entry.data;
    const crc = crc32(uncompressed);

    let method = 0; // STORE
    let payload = uncompressed;
    if (!entry.store && uncompressed.length > 0) {
      const deflated = await deflateRaw(uncompressed);
      if (deflated && deflated.length < uncompressed.length) {
        method = 8; // DEFLATE
        payload = deflated;
      }
    }

    const isAsciiName = nameBytes.every((b) => b < 0x80);
    const gpFlag = isAsciiName ? 0 : 0x0800; // Strictly 0 for OCF mimetype & ASCII paths
    const versionNeeded = method === 0 ? 10 : 20;

    const localHeader = new Uint8Array(30 + nameBytes.length);
    const lv = new DataView(localHeader.buffer);
    writeU32(lv, 0, 0x04034b50); // Local file header signature
    writeU16(lv, 4, versionNeeded); // Version needed
    writeU16(lv, 6, gpFlag);
    writeU16(lv, 8, method);
    writeU16(lv, 10, 0); // Mod time
    writeU16(lv, 12, 0x5421); // Mod date
    writeU32(lv, 14, crc);
    writeU32(lv, 18, payload.length);
    writeU32(lv, 22, uncompressed.length);
    writeU16(lv, 26, nameBytes.length);
    writeU16(lv, 28, 0); // Extra length
    localHeader.set(nameBytes, 30);

    const centralHeader = new Uint8Array(46 + nameBytes.length);
    const cv = new DataView(centralHeader.buffer);
    writeU32(cv, 0, 0x02014b50);
    writeU16(cv, 4, 20);
    writeU16(cv, 6, versionNeeded);
    writeU16(cv, 8, gpFlag);
    writeU16(cv, 10, method);
    writeU16(cv, 12, 0);
    writeU16(cv, 14, 0x5421);
    writeU32(cv, 16, crc);
    writeU32(cv, 20, payload.length);
    writeU32(cv, 24, uncompressed.length);
    writeU16(cv, 28, nameBytes.length);
    writeU16(cv, 30, 0);
    writeU16(cv, 32, 0);
    writeU16(cv, 34, 0);
    writeU16(cv, 36, 0);
    writeU32(cv, 38, 0);
    writeU32(cv, 42, offset);
    centralHeader.set(nameBytes, 46);

    localChunks.push(localHeader, payload);
    centralChunks.push(centralHeader);
    offset += localHeader.length + payload.length;
  }

  const centralDirSize = centralChunks.reduce((acc, c) => acc + c.length, 0);
  const eocd = new Uint8Array(22);
  const ev = new DataView(eocd.buffer);
  writeU32(ev, 0, 0x06054b50);
  writeU16(ev, 4, 0);
  writeU16(ev, 6, 0);
  writeU16(ev, 8, entries.length);
  writeU16(ev, 10, entries.length);
  writeU32(ev, 12, centralDirSize);
  writeU32(ev, 16, offset);
  writeU16(ev, 20, 0);

  const totalSize = offset + centralDirSize + eocd.length;
  const archive = new Uint8Array(totalSize);
  let pos = 0;
  for (const c of localChunks) {
    archive.set(c, pos);
    pos += c.length;
  }
  for (const c of centralChunks) {
    archive.set(c, pos);
    pos += c.length;
  }
  archive.set(eocd, pos);

  return new Blob([archive], { type: mimeType });
}

// ---------------------------------------------------------------------------
// XML / XHTML Safe Formatting & LaTeX-to-Unicode/HTML Math Helper
// ---------------------------------------------------------------------------
function escapeXml(str: string): string {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

const TEX_SYM: Record<string, string> = {
  alpha: 'α', beta: 'β', gamma: 'γ', delta: 'δ', epsilon: 'ε', varepsilon: 'ε',
  zeta: 'ζ', eta: 'η', theta: 'θ', lambda: 'λ', mu: 'μ', nu: 'ν', xi: 'ξ',
  pi: 'π', rho: 'ρ', sigma: 'σ', tau: 'τ', phi: 'φ', varphi: 'φ', chi: 'χ',
  psi: 'ψ', omega: 'ω', Gamma: 'Γ', Delta: 'Δ', Theta: 'Θ', Lambda: 'Λ',
  Sigma: 'Σ', Pi: 'Π', Phi: 'Φ', Omega: 'Ω', times: '×', cdot: '·', pm: '±',
  mp: '∓', approx: '≈', sim: '∼', le: '≤', leq: '≤', ge: '≥', geq: '≥',
  neq: '≠', ne: '≠', to: '→', rightarrow: '→', leftarrow: '←', Rightarrow: '⇒',
  in: '∈', notin: '∉', subset: '⊂', cup: '∪', cap: '∩', infty: '∞',
  partial: '∂', nabla: '∇', ell: 'ℓ', forall: '∀', exists: '∃', sum: '∑',
  prod: '∏', log: 'log', ln: 'ln', exp: 'exp', max: 'max', min: 'min',
  arg: 'arg', sin: 'sin', cos: 'cos', tan: 'tan', quad: ' ', qquad: '  ',
};

function latexToReadableHtml(latex: string): string {
  let out = escapeXml(latex.trim());
  // Handle simple braced commands iteratively
  for (let pass = 0; pass < 4; pass++) {
    out = out.replace(/\\frac\{([^{}]+)\}\{([^{}]+)\}/g, '($1) / ($2)');
    out = out.replace(/\\sqrt\{([^{}]+)\}/g, '√($1)');
    out = out.replace(/\\(?:text|mathbf|mathrm|mathcal|mathbb)\{([^{}]*)\}/g, '$1');
    out = out.replace(/\\hat\{([^{}]+)\}/g, '$1̂');
    out = out.replace(/\\bar\{([^{}]+)\}/g, '$1̄');
    out = out.replace(/\\tilde\{([^{}]+)\}/g, '$1̃');
    out = out.replace(/\\vec\{([^{}]+)\}/g, '$1⃗');
    out = out.replace(/\\left([(\[|.])/g, (_, d) => (d === '.' ? '' : d));
    out = out.replace(/\\right([)\]|.])/g, (_, d) => (d === '.' ? '' : d));
  }
  out = out.replace(/\\([a-zA-Z]+)/g, (_, cmd) => TEX_SYM[cmd] ?? cmd);
  out = out.replace(/\\([,;:])/g, ' ');
  for (let pass = 0; pass < 3; pass++) {
    out = out.replace(/_\{([^{}]+)\}/g, '<sub>$1</sub>');
    out = out.replace(/\^\{([^{}]+)\}/g, '<sup>$1</sup>');
  }
  out = out.replace(/_([a-zA-Z0-9])/g, '<sub>$1</sub>');
  out = out.replace(/\^([a-zA-Z0-9])/g, '<sup>$1</sup>');
  out = out.replace(/[{}]/g, '');
  return `<span class="math">${out}</span>`;
}

function renderInlineXhtml(text: string): string {
  let out = '';
  let i = 0;
  let plainStart = 0;

  const flush = (end: number) => {
    if (end > plainStart) {
      out += escapeXml(text.slice(plainStart, end));
    }
  };

  while (i < text.length) {
    if (text.startsWith('**', i)) {
      const close = text.indexOf('**', i + 2);
      if (close !== -1) {
        flush(i);
        out += `<strong>${renderInlineXhtml(text.slice(i + 2, close))}</strong>`;
        i = close + 2;
        plainStart = i;
        continue;
      }
    }
    if (text[i] === '`') {
      const close = text.indexOf('`', i + 1);
      if (close !== -1) {
        flush(i);
        out += `<code>${escapeXml(text.slice(i + 1, close))}</code>`;
        i = close + 1;
        plainStart = i;
        continue;
      }
    }
    if (text.startsWith('$$', i)) {
      const close = text.indexOf('$$', i + 2);
      if (close !== -1) {
        flush(i);
        out += latexToReadableHtml(text.slice(i + 2, close));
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
          flush(i);
          out += latexToReadableHtml(inner);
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
        flush(i);
        out += `<em>${renderInlineXhtml(text.slice(i + 1, close))}</em>`;
        i = close + 1;
        plainStart = i;
        continue;
      }
    }
    i += 1;
  }

  flush(text.length);
  return out;
}

function proseToXhtml(prose: string): string {
  const blocks = prose.split(/\n\n+/);
  const html: string[] = [];

  for (const block of blocks) {
    const trimmed = block.trim();
    if (!trimmed) continue;
    const lines = trimmed.split('\n');
    let listMode: 'ul' | 'ol' | null = null;

    const closeList = () => {
      if (listMode) {
        html.push(`</${listMode}>`);
        listMode = null;
      }
    };

    for (const rawLine of lines) {
      const line = rawLine.trim();
      if (!line) continue;
      if (line.startsWith('#### ')) {
        closeList();
        html.push(`<h4>${renderInlineXhtml(line.replace(/^####\s+/, ''))}</h4>`);
      } else if (
        line.startsWith('$$') &&
        line.endsWith('$$') &&
        line.indexOf('$$', 2) === line.length - 2
      ) {
        closeList();
        html.push(`<div class="eq-block">${latexToReadableHtml(line.slice(2, -2))}</div>`);
      } else if (/^[*•-]\s+/.test(line)) {
        if (listMode !== 'ul') {
          closeList();
          html.push('<ul>');
          listMode = 'ul';
        }
        html.push(`<li>${renderInlineXhtml(line.replace(/^[*•-]\s+/, ''))}</li>`);
      } else if (/^\d+\.\s+/.test(line)) {
        if (listMode !== 'ol') {
          closeList();
          html.push('<ol>');
          listMode = 'ol';
        }
        html.push(`<li>${renderInlineXhtml(line.replace(/^\d+\.\s+/, ''))}</li>`);
      } else {
        closeList();
        html.push(`<p>${renderInlineXhtml(line)}</p>`);
      }
    }
    closeList();
  }
  return html.join('\n');
}

function wrapXhtml(title: string, bodyContent: string): string {
  return `<?xml version="1.0" encoding="utf-8"?>
<!DOCTYPE html>
<html xmlns="http://www.w3.org/1999/xhtml" xmlns:epub="http://www.idpf.org/2007/ops" xml:lang="en" lang="en">
<head>
  <meta charset="utf-8"/>
  <title>${escapeXml(title)}</title>
  <link rel="stylesheet" type="text/css" href="styles.css"/>
</head>
<body>
${bodyContent}
</body>
</html>`;
}

function detectImageFormat(bytes: Uint8Array): { ext: 'png' | 'jpg'; mediaType: string } | null {
  if (bytes.length < 4) return null;
  // JPEG magic bytes: FF D8 FF
  if (bytes[0] === 0xff && bytes[1] === 0xd8 && bytes[2] === 0xff) {
    return { ext: 'jpg', mediaType: 'image/jpeg' };
  }
  // PNG magic bytes: 89 50 4E 47
  if (bytes[0] === 0x89 && bytes[1] === 0x50 && bytes[2] === 0x4e && bytes[3] === 0x47) {
    return { ext: 'png', mediaType: 'image/png' };
  }
  return null;
}

async function fetchImageBytes(
  path: string
): Promise<{ bytes: Uint8Array; ext: 'png' | 'jpg'; mediaType: string } | null> {
  try {
    const res = await fetch(path);
    if (!res.ok) return null;
    const bytes = new Uint8Array(await res.arrayBuffer());
    const fmt = detectImageFormat(bytes);
    if (!fmt) return null;
    return { bytes, ...fmt };
  } catch {
    return null;
  }
}

interface EpubTocSection {
  id: string;
  label: string;
  href: string;
}

interface EpubTocItem {
  id: string;
  label: string;
  href: string;
  children?: EpubTocSection[];
}

export async function generateCompleteBookEpub(): Promise<Blob> {
  const enc = new TextEncoder();
  const entries: ZipInputEntry[] = [];

  // Entry #0 MUST be uncompressed 'mimetype' per EPUB OCF 3.0 specification
  entries.push({
    name: 'mimetype',
    data: enc.encode('application/epub+zip'),
    store: true,
  });

  entries.push({
    name: 'META-INF/container.xml',
    data: enc.encode(`<?xml version="1.0" encoding="UTF-8"?>
<container version="1.0" xmlns="urn:oasis:names:tc:opendocument:xmlns:container">
  <rootfiles>
    <rootfile full-path="OEBPS/content.opf" media-type="application/epub+zip"/>
  </rootfiles>
</container>`),
  });

  const css = `@page { margin: 1em; }
body {
  font-family: Georgia, "Times New Roman", serif;
  font-size: 1em;
  line-height: 1.65;
  color: #1c1917;
  margin: 0;
  padding: 0 0.4em;
}
h1, h2, h3, h4 {
  font-family: Georgia, serif;
  color: #1e3a8a;
  line-height: 1.25;
  text-align: left;
  page-break-after: avoid;
  break-after: avoid;
}
h1 { font-size: 1.75em; margin: 0.4em 0 0.5em 0; border-bottom: 1px solid #d6cebe; padding-bottom: 0.25em; }
h2 { font-size: 1.3em; margin: 1.3em 0 0.45em 0; }
h3 { font-size: 1.1em; color: #44403c; margin: 1em 0 0.35em 0; }
h4 { font-size: 1em; color: #1e3a8a; margin: 0.8em 0 0.3em 0; }
p, li, dd {
  text-align: justify;
  margin: 0 0 0.7em 0;
}
ul, ol { margin: 0.4em 0 0.8em 1.4em; padding: 0; }
.title-page { text-align: center; margin-top: 1.5em; }
.title-page h1 { text-align: center; border-bottom: none; font-size: 2em; color: #1e3a8a; }
.subtitle { text-align: center; font-style: italic; font-size: 1.1em; color: #44403c; margin-bottom: 1em; }
.meta-center { text-align: center; margin: 0.4em 0; }
.part-label { font-size: 0.8em; text-transform: uppercase; letter-spacing: 0.1em; color: #1e3a8a; font-weight: bold; text-align: left; margin-bottom: 0.2em; }
.chapter-sub { font-style: italic; color: #57534e; text-align: left; margin-bottom: 1.2em; }
.cover-wrap { text-align: center; margin: 1em 0; page-break-after: always; }
.cover-wrap img { max-width: 100%; max-height: 100%; height: auto; }
.figure-box { text-align: center; margin: 1.1em 0; page-break-inside: avoid; break-inside: avoid; }
.figure-box img { max-width: 100%; height: auto; border: 1px solid #d6cebe; }
.caption { text-align: center; font-size: 0.9em; font-style: italic; font-weight: bold; color: #1e3a8a; margin-top: 0.35em; }
.eq-block { text-align: center; margin: 0.9em 0; padding: 0.65em 0.8em; background: #f2efe9; border: 1px solid #d6cebe; font-size: 1.05em; }
.math { font-family: "Times New Roman", Georgia, serif; }
code, pre { font-family: "Courier New", Consolas, monospace; font-size: 0.85em; }
pre { background: #f2efe9; border: 1px solid #d6cebe; padding: 0.75em; overflow-x: auto; white-space: pre-wrap; text-align: left; font-size: 0.76em; line-height: 1.4; }
table { width: 100%; border-collapse: collapse; margin: 1em 0; font-size: 0.82em; }
th { background: #1e3a8a; color: #ffffff; text-align: left; padding: 0.45em; border: 1px solid #1e3a8a; }
td { padding: 0.4em; border: 1px solid #d6cebe; vertical-align: top; text-align: left; }
.callout { background: #f2efe9; border-left: 3px solid #1e3a8a; padding: 0.7em 0.9em; margin: 0.9em 0; }
.answer { color: #14532d; margin-left: 0.9em; }
.page-break { page-break-before: always; break-before: page; }
nav#toc ol { list-style-type: none; padding-left: 0; }
nav#toc ol ol { padding-left: 1.3em; margin-top: 0.25em; margin-bottom: 0.45em; }
nav#toc li { text-align: left; margin-bottom: 0.3em; }
nav#toc a { color: #1e3a8a; text-decoration: none; }
dt { font-weight: bold; color: #1c1917; margin-top: 0.7em; text-align: left; }
`;

  entries.push({ name: 'OEBPS/styles.css', data: enc.encode(css) });

  // Gather & embed all cover + chapter figures + rendered analytical charts
  const manifestItems: { id: string; href: string; mediaType: string; properties?: string }[] = [
    { id: 'css', href: 'styles.css', mediaType: 'text/css' },
    { id: 'ncx', href: 'toc.ncx', mediaType: 'application/x-dtbncx+xml' },
    { id: 'nav', href: 'nav.xhtml', mediaType: 'application/xhtml+xml', properties: 'nav' },
  ];

  const imageMap = new Map<string, string>(); // original path -> epub relative href
  const chapterImagePaths = Array.from(
    new Set(Object.values(BOOK_IMAGES).filter((p) => p !== BOOK_IMAGES.cover))
  );
  const [compositedEpubCover, rawEpubCover, loadedChapterImages] = await Promise.all([
    renderEmbeddedFrontCoverJpeg('epub'),
    fetchImageBytes(BOOK_COVERS.epub),
    Promise.all(chapterImagePaths.map(async (imgPath) => ({ imgPath, loaded: await fetchImageBytes(imgPath) }))),
  ]);

  // Dedicated 1600x2560 (1:1.6) 300-DPI sRGB EPUB cover stored directly
  if (compositedEpubCover) {
    imageMap.set(BOOK_IMAGES.cover, 'images/cover.jpg');
    entries.push({ name: 'OEBPS/images/cover.jpg', data: compositedEpubCover, store: true });
    manifestItems.push({
      id: 'cover-img',
      href: 'images/cover.jpg',
      mediaType: 'image/jpeg',
      properties: 'cover-image',
    });
  } else if (rawEpubCover) {
    const relHref = `images/cover.${rawEpubCover.ext}`;
    imageMap.set(BOOK_IMAGES.cover, relHref);
    entries.push({ name: `OEBPS/${relHref}`, data: rawEpubCover.bytes, store: true });
    manifestItems.push({
      id: 'cover-img',
      href: relHref,
      mediaType: rawEpubCover.mediaType,
      properties: 'cover-image',
    });
  }

  let imgCounter = 1;
  for (const { imgPath, loaded } of loadedChapterImages) {
    if (!loaded) continue;
    const idx = imgCounter++;
    const relHref = `images/fig_${idx}.${loaded.ext}`;
    const id = `img_${idx}`;
    imageMap.set(imgPath, relHref);
    // JPEGs and PNGs are already compressed; store directly for speed & compatibility
    entries.push({ name: `OEBPS/${relHref}`, data: loaded.bytes, store: true });
    manifestItems.push({
      id,
      href: relHref,
      mediaType: loaded.mediaType,
    });
  }

  const chartMap = new Map<number, string>();
  for (const spec of SYNTHETIC_CHAPTER_CHARTS) {
    const dataUrl = renderChapterChartToDataUrl(spec.chapterNumber);
    if (dataUrl) {
      const bytes = dataUrlToUint8Array(dataUrl);
      const relHref = `images/chart_ch${spec.chapterNumber}.png`;
      chartMap.set(spec.chapterNumber, relHref);
      entries.push({ name: `OEBPS/${relHref}`, data: bytes, store: true });
      manifestItems.push({
        id: `chart_ch${spec.chapterNumber}`,
        href: relHref,
        mediaType: 'image/png',
      });
    }
  }

  const spineIds: string[] = [];
  const tocItems: EpubTocItem[] = [];

  // 1. Cover Page
  const coverHref = imageMap.get(BOOK_IMAGES.cover);
  const coverHtml = coverHref
    ? `<div class="cover-wrap"><img src="${escapeXml(coverHref)}" alt="${escapeXml(BOOK_META.title)} Cover"/></div>`
    : `<div class="title-page"><h1>${escapeXml(BOOK_META.title)}</h1><p class="subtitle">${escapeXml(BOOK_META.subtitle)}</p></div>`;
  entries.push({
    name: 'OEBPS/cover.xhtml',
    data: enc.encode(wrapXhtml('Cover', coverHtml)),
  });
  manifestItems.push({ id: 'cover', href: 'cover.xhtml', mediaType: 'application/xhtml+xml' });
  spineIds.push('cover');

  // 2. Title Page & Front Matter
  const affHtml = BOOK_META.authorAffiliations
    .map(
      (a) =>
        `<p class="meta-center"><small>${escapeXml(a.marker)} ${escapeXml(a.role)}, ${escapeXml(a.affiliation)}${a.email ? ` | ${escapeXml(a.email)}` : ''}</small></p>`
    )
    .join('\n');

  const authorsBioHtml = FRONT_MATTER_EXTENDED.authors
    .map(
      (a, idx) =>
        `<h3 id="author-${idx + 1}">${escapeXml(a.name)}</h3>
<p><em>${escapeXml(a.affiliation)}</em></p>
${proseToXhtml(a.bio)}`
    )
    .join('\n');

  const frontMatterBody = `
<div class="title-page">
  <h1 id="title-page">${escapeXml(BOOK_META.title)}</h1>
  <p class="subtitle">${escapeXml(BOOK_META.subtitle)}</p>
  <p class="meta-center"><strong>${escapeXml(BOOK_META.authors.join(' · '))}</strong></p>
  ${affHtml}
  <p class="meta-center">${escapeXml(BOOK_META.edition)} | ${escapeXml(BOOK_META.publisher)}</p>
  <p class="meta-center"><small>${escapeXml(BOOK_META.trimSize)}</small></p>
</div>

<div class="page-break">
  <h1 id="copyright">Copyright &amp; Publisher Disclaimer</h1>
  ${proseToXhtml(FRONT_MATTER_EXTENDED.copyright)}
</div>

<div class="page-break">
  <h1 id="declaration">Authors’ Declaration Statement</h1>
  ${proseToXhtml(FRONT_MATTER_EXTENDED.declaration)}
</div>

<div class="page-break">
  <h1 id="dedication">Dedication</h1>
  ${proseToXhtml(FRONT_MATTER_EXTENDED.dedication)}
</div>

<div class="page-break">
  <h1 id="acknowledgments">Acknowledgments</h1>
  ${proseToXhtml(FRONT_MATTER_EXTENDED.acknowledgments)}
</div>

<div class="page-break">
  <h1 id="about-authors">About the Authors</h1>
  ${authorsBioHtml}
</div>

<div class="page-break">
  <h1 id="preface">Preface: From Zero Knowledge to AI Guardians</h1>
  ${proseToXhtml(FRONT_MATTER_EXTENDED.preface)}
</div>

<div class="page-break">
  <h1 id="primer">${escapeXml(FRONT_MATTER_EXTENDED.primerTitle)}</h1>
  ${proseToXhtml(FRONT_MATTER_EXTENDED.primerBody)}
</div>
`;

  entries.push({
    name: 'OEBPS/front-matter.xhtml',
    data: enc.encode(wrapXhtml('Front Matter', frontMatterBody)),
  });
  manifestItems.push({
    id: 'front-matter',
    href: 'front-matter.xhtml',
    mediaType: 'application/xhtml+xml',
  });
  spineIds.push('front-matter');
  // Put inline Table of Contents right after Front Matter Primer (and before Chapter 1)
  spineIds.push('nav');

  tocItems.push({
    id: 'toc-front',
    label: 'Front Matter & Preliminaries',
    href: 'front-matter.xhtml#title-page',
    children: [
      { id: 'toc-copy', label: 'Copyright & Publisher Disclaimer', href: 'front-matter.xhtml#copyright' },
      { id: 'toc-decl', label: 'Authors’ Declaration Statement', href: 'front-matter.xhtml#declaration' },
      { id: 'toc-ded', label: 'Dedication', href: 'front-matter.xhtml#dedication' },
      { id: 'toc-ack', label: 'Acknowledgments', href: 'front-matter.xhtml#acknowledgments' },
      { id: 'toc-auth', label: 'About the Authors', href: 'front-matter.xhtml#about-authors' },
      { id: 'toc-pref', label: 'Preface', href: 'front-matter.xhtml#preface' },
      { id: 'toc-prim', label: 'Zero-Prerequisite Primer', href: 'front-matter.xhtml#primer' },
    ],
  });

  // 3. All 10 Chapters
  for (const ch of ALL_CHAPTERS) {
    const chFile = `chapter-${String(ch.chapterNumber).padStart(2, '0')}.xhtml`;
    const chId = `ch${ch.chapterNumber}`;
    const chSubLinks: EpubTocSection[] = [
      { id: `${chId}-obj`, label: 'Chapter Learning Objectives', href: `${chFile}#objectives` },
      { id: `${chId}-ana`, label: 'Everyday Analogy Introduction', href: `${chFile}#analogy` },
    ];

    const sectionsHtml = ch.sections
      .map((sec) => {
        const secAnchor = `sec-${escapeXml(sec.id)}`;
        chSubLinks.push({
          id: `${chId}-${sec.id}`,
          label: sec.heading,
          href: `${chFile}#${secAnchor}`,
        });
        const subsHtml = sec.subsections
          .map((sub) => `<h3>${escapeXml(sub.heading)}</h3>\n${proseToXhtml(sub.body)}`)
          .join('\n');
        return `<h2 id="${secAnchor}">${escapeXml(sec.heading)}</h2>\n${subsHtml}`;
      })
      .join('\n');

    const graphicsHtml = ch.graphics
      .map((fig) => {
        const rel = imageMap.get(fig.imagePath);
        const imgTag = rel
          ? `<img src="${escapeXml(rel)}" alt="${escapeXml(fig.caption)}"/>`
          : '';
        const steps = fig.walkthrough
          .map((s) => `<li>${renderInlineXhtml(s)}</li>`)
          .join('\n');
        return `<div class="figure-box">${imgTag}<p class="caption">${escapeXml(fig.caption)}</p></div>\n<ol>${steps}</ol>`;
      })
      .join('\n');

    const chartSpec = SYNTHETIC_CHAPTER_CHARTS.find((c) => c.chapterNumber === ch.chapterNumber);
    const chartRel = chartMap.get(ch.chapterNumber);
    const chartHtml =
      chartSpec && chartRel
        ? `<div class="figure-box"><img src="${escapeXml(chartRel)}" alt="${escapeXml(chartSpec.caption)}"/><p class="caption">${escapeXml(chartSpec.caption)}</p></div>\n<ol>${chartSpec.walkthrough.map((s) => `<li>${renderInlineXhtml(s)}</li>`).join('\n')}</ol>`
        : '';

    const diagramsHtml = ch.diagrams
      .map((d) => {
        const steps = d.walkthrough.map((s) => `<li>${renderInlineXhtml(s)}</li>`).join('\n');
        return `<h3>${escapeXml(d.caption)}</h3>\n<pre>${escapeXml(d.ascii)}</pre>\n<ol>${steps}</ol>`;
      })
      .join('\n');

    let eqHtml = '';
    if (ch.equations.length > 0) {
      chSubLinks.push({ id: `${chId}-math`, label: 'Mathematical & Algorithmic Intuition', href: `${chFile}#equations` });
      eqHtml =
        `<h2 id="equations">Mathematical &amp; Algorithmic Intuition</h2>\n` +
        ch.equations
          .map(
            (eq) =>
              `<h4>${escapeXml(eq.label)}</h4>
<div class="eq-block">${latexToReadableHtml(eq.latex)}</div>
<p><strong>Plain-English Meaning:</strong> ${renderInlineXhtml(eq.plainEnglish)}</p>
<ol>${eq.numericalExample.map((n) => `<li>${renderInlineXhtml(n)}</li>`).join('\n')}</ol>`
          )
          .join('\n');
    }

    chSubLinks.push(
      { id: `${chId}-pap`, label: 'Key Peer-Reviewed Research Papers', href: `${chFile}#papers` },
      { id: `${chId}-cs`, label: ch.caseStudy.title, href: `${chFile}#casestudy` },
      { id: `${chId}-tk`, label: 'Chapter Summary & Key Takeaways', href: `${chFile}#takeaways` },
      { id: `${chId}-qa`, label: 'Review Questions & Answer Key', href: `${chFile}#review` },
      { id: `${chId}-ref`, label: `Chapter ${ch.chapterNumber} References`, href: `${chFile}#references` }
    );

    const papersHtml = ch.paperSummaries
      .map(
        (p) =>
          `<div class="callout">
<p><strong>${escapeXml(p.citation)} — ${escapeXml(p.title)}</strong> (${escapeXml(p.venue)})</p>
<p><strong>Problem:</strong> ${renderInlineXhtml(p.problem)}<br/><strong>Method:</strong> ${renderInlineXhtml(p.method)}<br/><strong>Results:</strong> ${renderInlineXhtml(p.results)}</p>
</div>`
      )
      .join('\n');

    const qaHtml = ch.reviewQuestions
      .map(
        (qa) =>
          `<p><strong>Q${qa.number}:</strong> ${renderInlineXhtml(qa.question)}</p>
<p class="answer"><strong>Answer:</strong> ${renderInlineXhtml(qa.answer)}</p>`
      )
      .join('\n');

    const chapterBody = `
<p class="part-label">${escapeXml(ch.partLabel)}</p>
<h1 id="ch-top">${escapeXml(ch.title)}</h1>
<p class="chapter-sub">${escapeXml(ch.subtitle)}</p>

<h2 id="objectives">Chapter Learning Objectives</h2>
<ul>
${ch.learningObjectives.map((o) => `<li>${renderInlineXhtml(o)}</li>`).join('\n')}
</ul>

<h2 id="analogy">Everyday Analogy Introduction</h2>
${proseToXhtml(ch.analogyIntro)}

${sectionsHtml}
${graphicsHtml}
${chartHtml}
${diagramsHtml}
${eqHtml}

<h2 id="papers">Key Peer-Reviewed Research Papers</h2>
${papersHtml}

<h2 id="casestudy">${escapeXml(ch.caseStudy.title)}</h2>
${proseToXhtml(ch.caseStudy.narrative)}

<h2 id="takeaways">Chapter Summary &amp; Key Takeaways</h2>
<ul>
${ch.takeaways.map((t) => `<li>${renderInlineXhtml(t)}</li>`).join('\n')}
</ul>

<h2 id="review">Review Questions &amp; Answer Key</h2>
${qaHtml}

<h2 id="references">Chapter ${ch.chapterNumber} References</h2>
<ol>
${ch.references.map((r) => `<li>${renderInlineXhtml(r)}</li>`).join('\n')}
</ol>
`;

    entries.push({
      name: `OEBPS/${chFile}`,
      data: enc.encode(wrapXhtml(ch.title, chapterBody)),
    });
    manifestItems.push({ id: chId, href: chFile, mediaType: 'application/xhtml+xml' });
    spineIds.push(chId);
    tocItems.push({
      id: `toc-${chId}`,
      label: ch.title,
      href: `${chFile}#ch-top`,
      children: chSubLinks,
    });
  }

  // 4. Appendix A
  const paperRowsHtml = APPENDIX_A_PAPERS.map(
    (p) => `<tr>
<td>${p.id}</td>
<td><strong>${escapeXml(p.title)}</strong><br/>${escapeXml(p.authorsYear)} · ${escapeXml(p.venue)}</td>
<td>${escapeXml(p.platform)}</td>
<td>${escapeXml(p.technique)}</td>
<td>${escapeXml(p.dataset)} — ${escapeXml(p.keyFindings)}</td>
</tr>`
  ).join('\n');

  const appendixABody = `
<h1 id="app-a">Appendix A: Master Compendium of 54 Seminal Research Papers</h1>
<h2>${escapeXml(APPENDIX_A_BEGINNER_GUIDE.title)}</h2>
${proseToXhtml(APPENDIX_A_BEGINNER_GUIDE.intro)}
<ol>
${APPENDIX_A_BEGINNER_GUIDE.readingMethod.map((s) => `<li>${renderInlineXhtml(s)}</li>`).join('\n')}
</ol>
<ul>
${APPENDIX_A_BEGINNER_GUIDE.researchWaves.map((w) => `<li><strong>${escapeXml(w.wave)}:</strong> ${renderInlineXhtml(w.summary)}</li>`).join('\n')}
</ul>
<table>
<thead><tr><th>#</th><th>Paper &amp; Authors</th><th>Platform</th><th>Technique</th><th>Dataset &amp; Key Findings</th></tr></thead>
<tbody>
${paperRowsHtml}
</tbody>
</table>
`;
  entries.push({
    name: 'OEBPS/appendix-a.xhtml',
    data: enc.encode(wrapXhtml('Appendix A', appendixABody)),
  });
  manifestItems.push({ id: 'appendix-a', href: 'appendix-a.xhtml', mediaType: 'application/xhtml+xml' });
  spineIds.push('appendix-a');
  tocItems.push({
    id: 'toc-app-a',
    label: 'Appendix A: Master Compendium of 54 Seminal Research Papers',
    href: 'appendix-a.xhtml#app-a',
  });

  // 5. Appendix B
  const appendixBBody = `
<h1 id="app-b">Appendix B: Beginner’s Python Anomaly Detection Walkthrough</h1>
<h2>${escapeXml(APPENDIX_B_SETUP_GUIDE.title)}</h2>
${APPENDIX_B_SETUP_GUIDE.methods
  .map(
    (m) => `<h3>${escapeXml(m.name)}</h3>
<ol>${m.steps.map((s) => `<li>${renderInlineXhtml(s)}</li>`).join('\n')}</ol>`
  )
  .join('\n')}
<ul>
${APPENDIX_B_WALKTHROUGH_STEPS.map((st) => `<li><strong>${escapeXml(st.step)}:</strong> ${renderInlineXhtml(st.explanation)}</li>`).join('\n')}
</ul>
<pre>${escapeXml(APPENDIX_B_PYTHON_CODE)}</pre>
<h2>Understanding Your Expected Terminal Output</h2>
${proseToXhtml(APPENDIX_B_SETUP_GUIDE.expectedOutputWalkthrough)}
<h2>Hands-On Student Practice Exercises</h2>
<ul>
${APPENDIX_B_SETUP_GUIDE.studentExercises.map((ex) => `<li><strong>${escapeXml(ex.exercise)}:</strong> ${renderInlineXhtml(ex.prompt)}</li>`).join('\n')}
</ul>
`;
  entries.push({
    name: 'OEBPS/appendix-b.xhtml',
    data: enc.encode(wrapXhtml('Appendix B', appendixBBody)),
  });
  manifestItems.push({ id: 'appendix-b', href: 'appendix-b.xhtml', mediaType: 'application/xhtml+xml' });
  spineIds.push('appendix-b');
  tocItems.push({
    id: 'toc-app-b',
    label: 'Appendix B: Beginner’s Python Anomaly Detection Walkthrough',
    href: 'appendix-b.xhtml#app-b',
  });

  // 6. Glossary (NO Appendix C anywhere in the EPUB!)
  const glossaryBody = `
<h1 id="glossary-top">Comprehensive Glossary of Terms (A–Z, ${GLOSSARY_TERMS.length} Entries)</h1>
<dl>
${GLOSSARY_TERMS.map((g) => `<dt>${escapeXml(g.term)}</dt><dd>${renderInlineXhtml(g.definition)}</dd>`).join('\n')}
</dl>
`;
  entries.push({
    name: 'OEBPS/glossary.xhtml',
    data: enc.encode(wrapXhtml('Comprehensive Glossary', glossaryBody)),
  });
  manifestItems.push({ id: 'glossary', href: 'glossary.xhtml', mediaType: 'application/xhtml+xml' });
  spineIds.push('glossary');
  tocItems.push({
    id: 'toc-glossary',
    label: `Comprehensive Glossary of Terms (A–Z, ${GLOSSARY_TERMS.length} Entries)`,
    href: 'glossary.xhtml#glossary-top',
  });

  // 7. Master Bibliography
  const bibBody = `
<h1 id="bib-top">Master Bibliography</h1>
<ol>
${MASTER_BIBLIOGRAPHY.map((b) => `<li>${renderInlineXhtml(b)}</li>`).join('\n')}
</ol>
`;
  entries.push({
    name: 'OEBPS/bibliography.xhtml',
    data: enc.encode(wrapXhtml('Master Bibliography', bibBody)),
  });
  manifestItems.push({ id: 'bibliography', href: 'bibliography.xhtml', mediaType: 'application/xhtml+xml' });
  spineIds.push('bibliography');
  tocItems.push({
    id: 'toc-bib',
    label: 'Master Bibliography',
    href: 'bibliography.xhtml#bib-top',
  });

  // 8. EPUB 3 Navigation Document (OEBPS/nav.xhtml)
  const navListItems = tocItems
    .map((item) => {
      const subOl = item.children?.length
        ? `\n    <ol>\n${item.children.map((c) => `      <li><a href="${escapeXml(c.href)}">${escapeXml(c.label)}</a></li>`).join('\n')}\n    </ol>`
        : '';
      return `  <li><a href="${escapeXml(item.href)}">${escapeXml(item.label)}</a>${subOl}</li>`;
    })
    .join('\n');

  const navXhtml = wrapXhtml(
    'Table of Contents',
    `<nav epub:type="toc" id="toc" role="doc-toc">
  <h1>Table of Contents</h1>
  <ol>
${navListItems}
  </ol>
</nav>
<nav epub:type="landmarks" id="landmarks" hidden="hidden">
  <h2>Landmarks</h2>
  <ol>
    <li><a epub:type="cover" href="cover.xhtml">Cover</a></li>
    <li><a epub:type="toc" href="nav.xhtml">Table of Contents</a></li>
    <li><a epub:type="bodymatter" href="chapter-01.xhtml">Start of Text</a></li>
  </ol>
</nav>`
  );
  entries.push({ name: 'OEBPS/nav.xhtml', data: enc.encode(navXhtml) });

  // 9. EPUB 2 NCX Table of Contents (OEBPS/toc.ncx) for maximum device & upload compatibility
  let playOrder = 1;
  const ncxNavPoints = tocItems
    .map((item) => {
      const parentOrder = playOrder++;
      const childrenNcx = (item.children ?? [])
        .map((c) => {
          const cOrder = playOrder++;
          return `      <navPoint id="${escapeXml(c.id)}" playOrder="${cOrder}">
        <navLabel><text>${escapeXml(c.label)}</text></navLabel>
        <content src="${escapeXml(c.href)}"/>
      </navPoint>`;
        })
        .join('\n');
      return `    <navPoint id="${escapeXml(item.id)}" playOrder="${parentOrder}">
      <navLabel><text>${escapeXml(item.label)}</text></navLabel>
      <content src="${escapeXml(item.href)}"/>
${childrenNcx}
    </navPoint>`;
    })
    .join('\n');

  const tocNcx = `<?xml version="1.0" encoding="utf-8"?>
<ncx xmlns="http://www.daisy.org/z3986/2005/ncx/" version="2005-1">
  <head>
    <meta name="dtb:uid" content="urn:uuid:bcecd686-4758-4e4a-ad30-585191e02c8f"/>
    <meta name="dtb:depth" content="2"/>
    <meta name="dtb:totalPageCount" content="0"/>
    <meta name="dtb:maxPageNumber" content="0"/>
  </head>
  <docTitle><text>${escapeXml(BOOK_META.title)}</text></docTitle>
  <navMap>
${ncxNavPoints}
  </navMap>
</ncx>`;
  entries.push({ name: 'OEBPS/toc.ncx', data: enc.encode(tocNcx) });

  // 10. Package OPF (OEBPS/content.opf)
  const manifestXml = manifestItems
    .map(
      (m) =>
        `    <item id="${escapeXml(m.id)}" href="${escapeXml(m.href)}" media-type="${escapeXml(m.mediaType)}"${m.properties ? ` properties="${escapeXml(m.properties)}"` : ''}/>`
    )
    .join('\n');

  const spineXml = spineIds
    .map((id) => `    <itemref idref="${escapeXml(id)}"/>`)
    .join('\n');

  const coverMetaXml = coverHref ? '\n    <meta name="cover" content="cover-img"/>' : '';

  const contentOpf = `<?xml version="1.0" encoding="utf-8"?>
<package xmlns="http://www.idpf.org/2007/opf" unique-identifier="bookid" version="3.0">
  <metadata xmlns:dc="http://purl.org/dc/elements/1.1/">
    <dc:identifier id="bookid">urn:uuid:bcecd686-4758-4e4a-ad30-585191e02c8f</dc:identifier>
    <dc:title>${escapeXml(BOOK_META.title)}</dc:title>
    <dc:description>${escapeXml(BOOK_META.subtitle)}</dc:description>
    <dc:creator>Mr. Antosh Madappa Dyade</dc:creator>
    <dc:creator>Mrs. Maheshwari Antosh Dyade</dc:creator>
    <dc:creator>Mr. Krishan Antosh Dyade</dc:creator>
    <dc:publisher>${escapeXml(BOOK_META.publisher)}</dc:publisher>
    <dc:language>en</dc:language>
    <dc:date>2026-01-01</dc:date>
    <meta property="dcterms:modified">2026-01-01T00:00:00Z</meta>${coverMetaXml}
  </metadata>
  <manifest>
${manifestXml}
  </manifest>
  <spine toc="ncx">
${spineXml}
  </spine>
  <guide>
    <reference type="cover" title="Cover" href="cover.xhtml"/>
    <reference type="toc" title="Table of Contents" href="nav.xhtml"/>
    <reference type="text" title="Start of Text" href="chapter-01.xhtml"/>
  </guide>
</package>`;

  entries.push({ name: 'OEBPS/content.opf', data: enc.encode(contentOpf) });

  return createZipBlob(entries, 'application/epub+zip');
}
