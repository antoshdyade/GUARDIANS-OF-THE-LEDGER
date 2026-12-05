import { ALL_CHAPTERS } from './allChapters';
import { APPENDIX_A_BEGINNER_GUIDE } from './appendixABeginnerGuide';
import { APPENDIX_A_PAPERS } from './appendixPapers';
import {
  APPENDIX_B_PYTHON_CODE,
  APPENDIX_B_SETUP_GUIDE,
  APPENDIX_B_WALKTHROUGH_STEPS,
} from './appendixCode';
import { BOOK_META, FRONT_MATTER_EXTENDED, TABLE_OF_CONTENTS } from './frontMatter';
import { GLOSSARY_TERMS, MASTER_BIBLIOGRAPHY } from './glossaryAndBib';

function buildCompletePythonDocxScript(): string {
  const fullPayload = {
    meta: BOOK_META,
    toc: TABLE_OF_CONTENTS,
    frontMatter: FRONT_MATTER_EXTENDED,
    chapters: ALL_CHAPTERS,
    appendixAGuide: APPENDIX_A_BEGINNER_GUIDE,
    appendixA: APPENDIX_A_PAPERS,
    appendixB: {
      setupGuide: APPENDIX_B_SETUP_GUIDE,
      steps: APPENDIX_B_WALKTHROUGH_STEPS,
      code: APPENDIX_B_PYTHON_CODE,
    },
    glossary: GLOSSARY_TERMS,
    bibliography: MASTER_BIBLIOGRAPHY,
  };

  // Safe JSON embedding inside Python raw triple-single-quoted string r'''...'''
  const jsonText = JSON.stringify(fullPayload, null, 2)
    .replace(/'''/g, "\\u0027\\u0027\\u0027")
    .replace(/\\+$/, (m) => m + ' ');

  return `# ==============================================================================
# COMPLETE 300+ PAGE BOOK .DOCX & .EPUB GENERATOR (6" x 9" ACADEMIC FORMAT)
# Title: Guardians of the Ledger: A Beginner's Guide to Anomalous Transaction
#        Detection in Blockchain Systems (First Edition, 2026)
# Authors: Mr. Antosh Madappa Dyade1* (Assistant Professor, SVERI's COE Pandharpur),
#          Mrs. Maheshwari Antosh Dyade2 (Assistant Professor, SVERI's COE Pandharpur),
#          Mr. Krishan Antosh Dyade3 (Student, Karnataka Public School, Aurad(B))
#
# SUBMISSION-READY FEATURES INCLUDED:
#   1. Strict 6.0" x 9.0" No-Bleed Trim + Mirror Margins (<w:mirrorMargins/>)
#      - Paperback (24-828 pp): 0.75" inside + 0.25" gutter (1.00" spine), 0.625" outer
#      - Hardcover (75-550 pp): 0.75" inside + 0.30" gutter (1.05" spine), 0.625" outer
#   2. 3-Section Numbering: Unnumbered Preliminaries -> Roman (i, ii) -> Arabic (1, 2)
#   3. Different Odd & Even Running Headers + Clean Chapter 1 Opening Header
#   4. Word Title Style (Heading 0), Heading 1/2 Outline Levels & Direct Custom TOC
#   5. Full Justification (WD_ALIGN_PARAGRAPH.JUSTIFY & CSS text-align: justify)
#   6. Widow/Orphan Control & Safe <= 4.12" High-Res 300 DPI Textbook Figures
#   7. Native Microsoft Word Equation Editor (OMML <m:oMathPara>) for EVERY formula
#   8. Keep-With-Next headings/figures & Non-Splitting Fixed-Width Tables (Appendix A)
#   9. Built-in EPUB 3.0 + NCX Generator producing ready-to-upload .epub alongside .docx
#
# SETUP:   pip install python-docx matplotlib numpy lxml
# RUN:     python generate_guardians_book.py              (Builds Paperback .docx + Hardcover .docx + .epub)
#          python generate_guardians_book.py --paperback  (Builds Paperback 6"x9" .docx)
#          python generate_guardians_book.py --hardcover  (Builds Hardcover 6"x9" .docx)
#          python generate_guardians_book.py --ebook      (Builds eBook .docx + .epub)
# OUTPUT:  Guardians_of_the_Ledger_Paperback_2026.docx
#          Guardians_of_the_Ledger_Hardcover_2026.docx
#          Guardians_of_the_Ledger_Complete_2026.epub
# ==============================================================================

import html as html_mod
import json
import os
import re
import sys
import zipfile
from xml.sax.saxutils import escape
import numpy as np
import matplotlib.pyplot as plt
import matplotlib.patches as patches
from docx import Document
from docx.shared import Inches, Pt, RGBColor
from docx.enum.section import WD_SECTION
from docx.enum.style import WD_STYLE_TYPE
from docx.enum.text import WD_ALIGN_PARAGRAPH
from docx.oxml import OxmlElement, parse_xml
from docx.oxml.ns import nsdecls, qn


# ------------------------------------------------------------------------------
# SECTION 1: NATIVE MICROSOFT WORD EQUATION EDITOR (OMML <m:oMath>) BUILDER
# ------------------------------------------------------------------------------
MATH_NS = "http://schemas.openxmlformats.org/officeDocument/2006/math"


def tokens_to_omml(tokens) -> str:
    parts = []
    for tok in tokens:
        t = tok["type"]
        if t == "run":
            parts.append(f'<m:r><m:t xml:space="preserve">{escape(tok["text"])}</m:t></m:r>')
        elif t == "frac":
            num_xml = tokens_to_omml(tok["num"])
            den_xml = tokens_to_omml(tok["den"])
            parts.append(f"<m:f><m:num>{num_xml}</m:num><m:den>{den_xml}</m:den></m:f>")
        elif t == "sup":
            base_xml = tokens_to_omml(tok["base"])
            sup_xml = tokens_to_omml(tok["sup"])
            parts.append(f"<m:sSup><m:e>{base_xml}</m:e><m:sup>{sup_xml}</m:sup></m:sSup>")
        elif t == "sub":
            base_xml = tokens_to_omml(tok["base"])
            sub_xml = tokens_to_omml(tok["sub"])
            parts.append(f"<m:sSub><m:e>{base_xml}</m:e><m:sub>{sub_xml}</m:sub></m:sSub>")
        elif t == "subsup":
            base_xml = tokens_to_omml(tok["base"])
            sub_xml = tokens_to_omml(tok.get("sub", []))
            sup_xml = tokens_to_omml(tok.get("sup", []))
            parts.append(f"<m:sSubSup><m:e>{base_xml}</m:e><m:sub>{sub_xml}</m:sub><m:sup>{sup_xml}</m:sup></m:sSubSup>")
        elif t == "sqrt":
            inner_xml = tokens_to_omml(tok["inner"])
            parts.append(f"<m:rad><m:e>{inner_xml}</m:e></m:rad>")
        elif t == "parens":
            inner_xml = tokens_to_omml(tok["inner"])
            parts.append(f"<m:d><m:e>{inner_xml}</m:e></m:d>")
        elif t == "sum":
            sub_xml = tokens_to_omml(tok.get("sub", []))
            sup_xml = tokens_to_omml(tok.get("sup", []))
            body_xml = tokens_to_omml(tok["body"])
            parts.append(
                f'<m:nary><m:naryPr><m:chr m:val="∑"/></m:naryPr>'
                f"<m:sub>{sub_xml}</m:sub><m:sup>{sup_xml}</m:sup><m:e>{body_xml}</m:e></m:nary>"
            )
    return "".join(parts)


def add_word_equation(paragraph, tokens):
    """Attach a native editable Word Equation Editor block (OMML) to a paragraph."""
    inner_xml = tokens_to_omml(tokens)
    oMathPara = parse_xml(
        f'<m:oMathPara xmlns:m="{MATH_NS}">'
        f"  <m:oMath>{inner_xml}</m:oMath>"
        f"</m:oMathPara>"
    )
    paragraph._p.append(oMathPara)


LATEX_SYMBOLS = {
    "alpha": "α", "beta": "β", "gamma": "γ", "delta": "δ", "epsilon": "ε",
    "varepsilon": "ε", "zeta": "ζ", "eta": "η", "theta": "θ", "lambda": "λ",
    "mu": "μ", "nu": "ν", "xi": "ξ", "pi": "π", "rho": "ρ", "sigma": "σ",
    "tau": "τ", "phi": "φ", "varphi": "φ", "chi": "χ", "psi": "ψ", "omega": "ω",
    "Gamma": "Γ", "Delta": "Δ", "Theta": "Θ", "Lambda": "Λ", "Sigma": "Σ",
    "Pi": "Π", "Phi": "Φ", "Omega": "Ω", "times": "×", "cdot": "·",
    "pm": "±", "mp": "∓", "approx": "≈", "sim": "∼", "le": "≤", "leq": "≤",
    "ge": "≥", "geq": "≥", "neq": "≠", "ne": "≠", "to": "→", "rightarrow": "→",
    "leftarrow": "←", "Rightarrow": "⇒", "in": "∈", "notin": "∉", "subset": "⊂",
    "cup": "∪", "cap": "∩", "infty": "∞", "partial": "∂", "nabla": "∇",
    "ell": "ℓ", "forall": "∀", "exists": "∃", "log": "log", "ln": "ln",
    "exp": "exp", "max": "max", "min": "min", "arg": "arg", "sin": "sin",
    "cos": "cos", "tan": "tan", "quad": "  ", "qquad": "    ",
}

ACCENT_CHARS = {"tilde": "̃", "bar": "̄", "hat": "̂", "vec": "⃗"}


def _omml_run(text: str, normal_text: bool = False) -> str:
    if not text:
        return ""
    rpr = '<m:rPr><m:sty m:val="p"/></m:rPr>' if normal_text else ""
    return f'<m:r>{rpr}<m:t xml:space="preserve">{escape(text)}</m:t></m:r>'


def _read_braced(s: str, pos: int):
    if pos < len(s) and s[pos] == "{":
        depth = 0
        i = pos
        while i < len(s):
            if s[i] == "{" and (i == 0 or s[i - 1] != "\\\\"):
                depth += 1
            elif s[i] == "}" and (i == 0 or s[i - 1] != "\\\\"):
                depth -= 1
                if depth == 0:
                    return s[pos + 1:i], i + 1
            i += 1
        return s[pos + 1:], len(s)
    if pos < len(s):
        return s[pos], pos + 1
    return "", pos


def _parse_latex_seq(s: str, pos: int = 0, stop_at=None):
    parts = []
    n = len(s)
    while pos < n:
        ch = s[pos]
        if stop_at and ch in stop_at:
            break
        if ch in ("_", "^"):
            break
        if ch == "\\\\":
            pos += 1
            if pos >= n:
                break
            if not s[pos].isalpha():
                sym = " " if s[pos] in (",", ";", ":") else s[pos]
                parts.append(_omml_run(sym))
                pos += 1
                continue
            j = pos
            while j < n and s[j].isalpha():
                j += 1
            cmd = s[pos:j]
            pos = j
            while pos < n and s[pos] == " " and cmd in ("frac", "sqrt", "tilde", "bar", "hat", "vec", "text", "mathbf", "mathrm", "mathcal", "mathbb", "left", "right", "sum", "prod"):
                pos += 1
            if cmd == "frac":
                num_s, pos = _read_braced(s, pos)
                while pos < n and s[pos] == " ":
                    pos += 1
                den_s, pos = _read_braced(s, pos)
                parts.append(f"<m:f><m:num>{_parse_latex_seq(num_s)[0]}</m:num><m:den>{_parse_latex_seq(den_s)[0]}</m:den></m:f>")
                continue
            if cmd == "sqrt":
                inner_s, pos = _read_braced(s, pos)
                parts.append(f"<m:rad><m:e>{_parse_latex_seq(inner_s)[0]}</m:e></m:rad>")
                continue
            if cmd in ACCENT_CHARS:
                inner_s, pos = _read_braced(s, pos)
                parts.append(f'<m:acc><m:accPr><m:chr m:val="{ACCENT_CHARS[cmd]}"/></m:accPr><m:e>{_parse_latex_seq(inner_s)[0]}</m:e></m:acc>')
                continue
            if cmd in ("text", "mathbf", "mathrm", "mathcal", "mathbb"):
                inner_s, pos = _read_braced(s, pos)
                if cmd == "text":
                    atom_xml = _omml_run(inner_s, normal_text=True)
                else:
                    atom_xml = _parse_latex_seq(inner_s)[0]
                parts.append(atom_xml)
                continue
            if cmd in ("sum", "prod"):
                chr_val = "∑" if cmd == "sum" else "∏"
                sub_x, sup_x = "", ""
                while pos < n and s[pos] in ("_", "^", " "):
                    if s[pos] == " ":
                        pos += 1
                    elif s[pos] == "_":
                        g, pos = _read_braced(s, pos + 1)
                        sub_x = _parse_latex_seq(g)[0]
                    elif s[pos] == "^":
                        g, pos = _read_braced(s, pos + 1)
                        sup_x = _parse_latex_seq(g)[0]
                body_x, pos = _parse_latex_seq(s, pos, stop_at=stop_at)
                parts.append(f'<m:nary><m:naryPr><m:chr m:val="{chr_val}"/></m:naryPr><m:sub>{sub_x}</m:sub><m:sup>{sup_x}</m:sup><m:e>{body_x}</m:e></m:nary>')
                continue
            if cmd in ("left", "right"):
                if pos < n and s[pos] in ("(", ")", "[", "]", "|", "."):
                    delim = "" if s[pos] == "." else s[pos]
                    if delim:
                        parts.append(_omml_run(delim))
                    pos += 1
                continue
            atom_xml = _omml_run(LATEX_SYMBOLS.get(cmd, cmd))
        elif ch == "{":
            inner_s, pos = _read_braced(s, pos)
            atom_xml = _parse_latex_seq(inner_s)[0]
        else:
            atom_xml = _omml_run(ch)
            pos += 1

        sub_s, sup_s = None, None
        while pos < n and s[pos] in ("_", "^"):
            op = s[pos]
            g, pos = _read_braced(s, pos + 1)
            if op == "_":
                sub_s = _parse_latex_seq(g)[0]
            else:
                sup_s = _parse_latex_seq(g)[0]
        if sub_s is not None and sup_s is not None:
            parts.append(f"<m:sSubSup><m:e>{atom_xml}</m:e><m:sub>{sub_s}</m:sub><m:sup>{sup_s}</m:sup></m:sSubSup>")
        elif sub_s is not None:
            parts.append(f"<m:sSub><m:e>{atom_xml}</m:e><m:sub>{sub_s}</m:sub></m:sSub>")
        elif sup_s is not None:
            parts.append(f"<m:sSup><m:e>{atom_xml}</m:e><m:sup>{sup_s}</m:sup></m:sSup>")
        else:
            parts.append(atom_xml)

    return "".join(parts), pos


def add_inline_latex_equation(paragraph, expr: str, display: bool = False):
    """Convert any inline or display LaTeX expression into native Word Equation Editor OMML."""
    inner_xml, _ = _parse_latex_seq(expr.strip())
    if not inner_xml:
        inner_xml = _omml_run(expr.strip())
    if display:
        node = parse_xml(f'<m:oMathPara xmlns:m="{MATH_NS}"><m:oMath>{inner_xml}</m:oMath></m:oMathPara>')
    else:
        node = parse_xml(f'<m:oMath xmlns:m="{MATH_NS}">{inner_xml}</m:oMath>')
    paragraph._p.append(node)


def _clear_header_footer(hf):
    hf.is_linked_to_previous = False
    for idx in range(len(hf.paragraphs)):
        p = hf.paragraphs[idx]
        for r in list(p.runs):
            r._r.getparent().remove(r._r)


def _write_running_header(hf, text: str, align):
    _clear_header_footer(hf)
    p = hf.paragraphs[0]
    p.alignment = align
    if text:
        r = p.add_run(text)
        r.font.name = "Georgia"
        r.font.size = Pt(8)
        r.font.color.rgb = RGBColor(0x78, 0x71, 0x6C)


def _write_page_number_footer(hf):
    """Insert dynamic centered PAGE field inside footer."""
    _clear_header_footer(hf)
    p = hf.paragraphs[0]
    p.alignment = WD_ALIGN_PARAGRAPH.CENTER
    fld_begin = parse_xml(f'<w:fldChar {nsdecls("w")} w:fldCharType="begin"/>')
    instr = parse_xml(f'<w:instrText {nsdecls("w")} xml:space="preserve"> PAGE </w:instrText>')
    fld_sep = parse_xml(f'<w:fldChar {nsdecls("w")} w:fldCharType="separate"/>')
    fld_end = parse_xml(f'<w:fldChar {nsdecls("w")} w:fldCharType="end"/>')
    run_pg = p.add_run()
    run_pg.font.name = "Georgia"
    run_pg.font.size = Pt(8.5)
    run_pg.font.color.rgb = RGBColor(0x57, 0x53, 0x4E)
    run_pg._r.append(fld_begin)
    run_pg._r.append(instr)
    run_pg._r.append(fld_sep)
    run_pg._r.append(fld_end)


def enable_book_document_settings(doc: Document):
    """Enable mirror margins, different odd/even headers, Title/Heading outline levels, and TOC styles."""
    doc.settings.odd_and_even_pages_header_footer = True
    settings_el = doc.settings.element
    if settings_el.find(qn("w:mirrorMargins")) is None:
        settings_el.insert(0, OxmlElement("w:mirrorMargins"))
    if settings_el.find(qn("w:updateFields")) is None:
        upd = OxmlElement("w:updateFields")
        upd.set(qn("w:val"), "true")
        settings_el.append(upd)

    for style_id, level_idx in [("TOC1", 0), ("TOC2", 1)]:
        if style_id not in doc.styles:
            st = doc.styles.add_style(style_id, WD_STYLE_TYPE.PARAGRAPH)
            st.font.name = "Georgia"
            st.font.size = Pt(10 if level_idx == 0 else 9)
            st.font.bold = (level_idx == 0)
            st.paragraph_format.space_before = Pt(4 if level_idx == 0 else 1)
            st.paragraph_format.space_after = Pt(2)
            if level_idx == 1:
                st.paragraph_format.left_indent = Inches(0.18)


def configure_book_section(
    section,
    num_fmt: str = "decimal",
    is_unnumbered: bool = False,
    even_header: str = "",
    odd_header: str = "",
    first_page_blank_header: bool = False,
    gutter_in: float = 0.25,
):
    """Configure strict 6" x 9" No-Bleed print margins (1.00" Paperback / 1.05" Hardcover inside) & numbering."""
    section.page_width = Inches(6.0)
    section.page_height = Inches(9.0)
    section.top_margin = Inches(0.75)
    section.bottom_margin = Inches(0.75)
    section.left_margin = Inches(0.75)
    section.gutter = Inches(gutter_in)
    section.right_margin = Inches(0.625)
    section.header_distance = Inches(0.40)
    section.footer_distance = Inches(0.40)
    section.different_first_page_header_footer = first_page_blank_header

    if is_unnumbered:
        _clear_header_footer(section.header)
        _clear_header_footer(section.even_page_header)
        _clear_header_footer(section.footer)
        _clear_header_footer(section.even_page_footer)
        return

    _write_running_header(section.header, odd_header, WD_ALIGN_PARAGRAPH.RIGHT)
    _write_running_header(section.even_page_header, even_header, WD_ALIGN_PARAGRAPH.LEFT)
    _write_page_number_footer(section.footer)
    _write_page_number_footer(section.even_page_footer)
    if first_page_blank_header:
        _clear_header_footer(section.first_page_header)
        _write_page_number_footer(section.first_page_footer)

    sect_pr = section._sectPr
    existing = sect_pr.find(qn("w:pgNumType"))
    if existing is not None:
        sect_pr.remove(existing)
    pg_num = OxmlElement("w:pgNumType")
    pg_num.set(qn("w:fmt"), num_fmt)
    pg_num.set(qn("w:start"), "1")
    sect_pr.append(pg_num)


def set_row_cant_split(row):
    tr_pr = row._tr.get_or_add_trPr()
    if tr_pr.find(qn("w:cantSplit")) is None:
        tr_pr.append(OxmlElement("w:cantSplit"))


def repeat_header_row(row):
    set_row_cant_split(row)
    tr_pr = row._tr.get_or_add_trPr()
    if tr_pr.find(qn("w:tblHeader")) is None:
        tr_pr.append(OxmlElement("w:tblHeader"))


def wrap_paragraph_bookmark(paragraph, bm_id: int, bm_name: str):
    """Wrap paragraph content in Word <w:bookmarkStart>/<w:bookmarkEnd> anchors."""
    p_el = paragraph._p
    p_pr = p_el.find(qn("w:pPr"))
    bm_start = OxmlElement("w:bookmarkStart")
    bm_start.set(qn("w:id"), str(bm_id))
    bm_start.set(qn("w:name"), bm_name)
    bm_end = OxmlElement("w:bookmarkEnd")
    bm_end.set(qn("w:id"), str(bm_id))
    if p_pr is not None:
        p_pr.addnext(bm_start)
    else:
        p_el.insert(0, bm_start)
    p_el.append(bm_end)


def add_book_heading(doc: Document, text: str, level: int = 1, toc_state=None):
    h = doc.add_heading(text, level=level)
    h.alignment = WD_ALIGN_PARAGRAPH.LEFT
    h.paragraph_format.keep_with_next = True
    if toc_state is not None and level in (1, 2):
        bm_id = toc_state["next_id"]
        toc_state["next_id"] += 1
        bm_name = f"_Toc{bm_id:04d}"
        wrap_paragraph_bookmark(h, bm_id, bm_name)
        toc_state["entries"].append((level, text, bm_name))
    return h


def populate_custom_toc(toc_anchor_p, entries, ebook_mode: bool = False, tab_pos_twips: int = 6260):
    """Emit direct body-level clickable TOC hyperlinks (no <w:sdt> wrapper) matching Heading 1/2 bookmarks."""
    anchor_el = toc_anchor_p._p
    parent = anchor_el.getparent()
    insert_pos = list(parent).index(anchor_el)
    for idx, (level, title, bm_name) in enumerate(entries):
        page_ref_xml = ""
        tabs_xml = ""
        if not ebook_mode:
            tabs_xml = f'<w:tabs><w:tab w:val="right" w:pos="{tab_pos_twips}" w:leader="dot"/></w:tabs>'
            page_ref_xml = (
                f'<w:r><w:tab/></w:r>'
                f'<w:fldSimple w:instr="PAGEREF {escape(bm_name)} \\\\h">'
                f'<w:r><w:t>#</w:t></w:r>'
                f'</w:fldSimple>'
            )
        color_hex = "1E3A8A" if level == 1 else "1C1917"
        bold_xml = "<w:b/>" if level == 1 else ""
        sz_half = "20" if level == 1 else "18"
        p_xml = (
            f'<w:p {nsdecls("w")}>'
            f'<w:pPr><w:pStyle w:val="TOC{level}"/>{tabs_xml}</w:pPr>'
            f'<w:hyperlink w:history="1" w:anchor="{escape(bm_name)}">'
            f'<w:r><w:rPr><w:rFonts w:ascii="Georgia" w:hAnsi="Georgia"/>{bold_xml}'
            f'<w:color w:val="{color_hex}"/><w:sz w:val="{sz_half}"/><w:u w:val="single"/></w:rPr>'
            f'<w:t xml:space="preserve">{escape(title)}</w:t></w:r>'
            f'{page_ref_xml}'
            f'</w:hyperlink>'
            f'</w:p>'
        )
        parent.insert(insert_pos + idx, parse_xml(p_xml))
    parent.remove(anchor_el)


# ------------------------------------------------------------------------------
# SECTION 2: HIGH-RESOLUTION 300 DPI GRAPHICS SUITE (SIZED FOR 6" x 9" TRIM)
# ------------------------------------------------------------------------------
def _render_edition_cover(out_path: str, edition_key: str, width_in: float, height_in: float):
    palettes = {
        "docx": ("#08142E", "#DFBE74", "#60A5FA", "#FBF9F5", "ACADEMIC TEXTBOOK EDITION", "FIRST EDITION  ·  2026"),
        "epub": ("#040917", "#EED089", "#7DD3FC", "#FBF9F5", "DIGITAL EDITION", "FIRST EDITION  ·  2026"),
        "paperback": ("#0A1622", "#E2BA6B", "#5EEAD4", "#FBF9F5", "PAPERBACK EDITION", "FIRST EDITION  ·  2026"),
        "hardcover": ("#060911", "#DFB65C", "#B91C1C", "#FDEAA8", "HARDCOVER FIRST EDITION", "COLLECTOR HARDCOVER  ·  2026"),
    }
    bg, gold, accent, title_col, badge, kicker = palettes[edition_key]
    fig, ax = plt.subplots(figsize=(width_in, height_in), dpi=300)
    fig.subplots_adjust(left=0, right=1, top=1, bottom=0)
    fig.patch.set_facecolor(bg)
    ax.set_facecolor(bg)
    ax.set_xlim(0, 1)
    ax.set_ylim(0, 1)
    ax.axis("off")

    # Outer & inner gold editorial framing
    ax.add_patch(patches.Rectangle((0.06, 0.045), 0.88, 0.91, fill=False, edgecolor=gold, lw=1.4, alpha=0.65))
    ax.add_patch(patches.Rectangle((0.075, 0.056), 0.85, 0.888, fill=False, edgecolor=gold, lw=0.6, alpha=0.35))

    # Central blockchain anomaly-shield geometric emblem
    cx, cy = 0.50, 0.47
    for r, a in [(0.22, 0.28), (0.175, 0.55), (0.125, 0.35)]:
        ax.add_patch(patches.Circle((cx, cy), r, fill=False, edgecolor=gold, lw=1.0, alpha=a))
    angles = np.linspace(0, 2 * np.pi, 6, endpoint=False) + np.pi / 6
    pts = [(cx + 0.165 * np.cos(t), cy + 0.115 * np.sin(t)) for t in angles]
    for i in range(6):
        x1, y1 = pts[i]
        x2, y2 = pts[(i + 1) % 6]
        ax.plot([x1, x2], [y1, y2], color=accent, lw=1.3, alpha=0.75)
        ax.plot([x1, cx], [y1, cy], color=gold, lw=0.8, alpha=0.5)
        ax.add_patch(patches.RegularPolygon((x1, y1), numVertices=6, radius=0.032, facecolor="#102446", edgecolor=gold, lw=1.2))
    # Central anomalous node encased in golden shield polygon
    ax.add_patch(patches.RegularPolygon((cx, cy), numVertices=8, radius=0.056, facecolor=bg, edgecolor=gold, lw=1.9))
    ax.add_patch(patches.Circle((cx, cy), 0.029, facecolor="#DC2626", edgecolor="#FCA5A5", lw=1.2))

    # Crisp typography hierarchy
    ax.text(0.5, 0.895, kicker, ha="center", va="center", fontsize=8.5, color=gold, family="monospace", fontweight="bold")
    ax.plot([0.26, 0.74], [0.872, 0.872], color=gold, lw=0.9, alpha=0.6)
    ax.text(0.5, 0.812, "GUARDIANS", ha="center", va="center", fontsize=28, fontweight="bold", color=title_col, family="serif")
    ax.text(0.5, 0.766, "—  of  the  —", ha="center", va="center", fontsize=11.5, style="italic", color=gold, family="serif")
    ax.text(0.5, 0.712, "LEDGER", ha="center", va="center", fontsize=33, fontweight="bold", color=title_col, family="serif")
    ax.text(0.5, 0.642, "A Beginner's Guide to Anomalous Transaction\\nDetection in Blockchain Systems",
            ha="center", va="center", fontsize=10.5, style="italic", color="#DCE6F7", family="serif")
    ax.plot([0.42, 0.58], [0.606, 0.606], color=accent, lw=1.6, alpha=0.8)

    ax.text(0.5, 0.275, badge, ha="center", va="center", fontsize=7.6, color=gold, family="monospace", fontweight="bold")
    ax.plot([0.24, 0.76], [0.258, 0.258], color=gold, lw=0.8, alpha=0.55)
    ax.text(0.5, 0.215, "Mr. Antosh Madappa Dyade", ha="center", va="center", fontsize=11.5, fontweight="bold", color=title_col, family="serif")
    ax.text(0.5, 0.178, "Mrs. Maheshwari Antosh Dyade", ha="center", va="center", fontsize=11.5, fontweight="bold", color=title_col, family="serif")
    ax.text(0.5, 0.141, "Mr. Krishan Antosh Dyade", ha="center", va="center", fontsize=11.5, fontweight="bold", color=title_col, family="serif")
    ax.text(0.5, 0.095, "10 Chapters  ·  54 Research Papers  ·  Python Lab", ha="center", va="center", fontsize=7.2, color="#A8B8D3", family="serif")
    ax.text(0.5, 0.068, "INDEPENDENT ACADEMIC PRESS", ha="center", va="center", fontsize=7.0, color=gold, family="monospace")
    plt.savefig(out_path, dpi=300)
    plt.close()


def generate_all_high_res_figures(out_dir: str = "guardians_book_figures"):
    os.makedirs(out_dir, exist_ok=True)
    paths = {}

    # 0. Four Distinct 300-DPI Edition Covers (DOCX, EPUB 1600x2560, Paperback, Hardcover)
    cover_specs = [
        ("docx", "cover_docx_1800x2700_300dpi.png", 6.0, 9.0, 2.75),
        ("epub", "cover_epub_1600x2560_300dpi.png", 1600 / 300.0, 2560 / 300.0, 2.75),
        ("paperback", "cover_paperback_1800x2700_300dpi.png", 6.0, 9.0, 2.75),
        ("hardcover", "cover_hardcover_1800x2700_300dpi.png", 6.0, 9.0, 2.75),
    ]
    for key, fname, w_in, h_in, embed_w in cover_specs:
        c_path = os.path.join(out_dir, fname)
        _render_edition_cover(c_path, key, w_in, h_in)
        paths[f"cover_{key}"] = (c_path, embed_w)
    paths[0] = paths["cover_docx"]

    # Ch 1: Cryptographic Block Chain Linking
    fig, ax = plt.subplots(figsize=(9, 3.8), dpi=300)
    fig.patch.set_facecolor("#FBF9F5")
    ax.set_facecolor("#FBF9F5")
    ax.axis("off")
    blocks = [
        ("BLOCK 0 (Genesis)", "Prev: 000000...", "Merkle: 7a1c9b", "Hash: 0000a9f2"),
        ("BLOCK 1", "Prev: 0000a9f2", "Merkle: 4d9e01", "Hash: 0000c31b"),
        ("BLOCK 2", "Prev: 0000c31b", "Merkle: 9f0244", "Hash: 0000e77a"),
    ]
    for idx, (title, prev_h, merkle, curr_h) in enumerate(blocks):
        x0 = 0.05 + idx * 0.34
        rect = patches.FancyBboxPatch((x0, 0.22), 0.24, 0.58, boxstyle="round,pad=0.02",
                                      linewidth=1.6, edgecolor="#1E3A8A", facecolor="#FFFFFF")
        ax.add_patch(rect)
        ax.text(x0 + 0.12, 0.72, title, ha="center", fontweight="bold", fontsize=9, color="#1E3A8A")
        ax.text(x0 + 0.12, 0.56, prev_h, ha="center", fontsize=8, family="monospace")
        ax.text(x0 + 0.12, 0.43, merkle, ha="center", fontsize=8, family="monospace")
        ax.text(x0 + 0.12, 0.29, curr_h, ha="center", fontsize=8, family="monospace", color="#14532D")
        if idx < 2:
            ax.annotate("", xy=(x0 + 0.33, 0.52), xytext=(x0 + 0.25, 0.52),
                        arrowprops=dict(arrowstyle="->", lw=2, color="#1E3A8A"))
    ax.set_title("Figure 1.1: Cryptographic Block Header Linking Across Consecutive Blocks", fontsize=11, fontweight="bold")
    p1 = os.path.join(out_dir, "ch1_blockchain_links.png")
    plt.savefig(p1, dpi=300, bbox_inches="tight")
    plt.close()
    paths[1] = (p1, 4.25)

    # Ch 2: Nakamoto Double-Spend Catch-Up Curves
    fig, ax = plt.subplots(figsize=(7.2, 4.2), dpi=300)
    fig.patch.set_facecolor("#FBF9F5")
    z = np.arange(1, 13)
    for q, col, lbl in [(0.10, "#14532D", "q = 10% (Safe at 6 blocks)"),
                        (0.20, "#1E3A8A", "q = 20% Hashpower"),
                        (0.30, "#991B1B", "q = 30% Attacker Risk")]:
        ax.plot(z, (q / (1 - q)) ** z, marker="o", lw=2.2, color=col, label=lbl)
    ax.set_title("Figure 2.2: Double-Spend Catch-Up Probability vs. Confirmations", fontsize=11, fontweight="bold")
    ax.set_xlabel("Block Confirmations (z)")
    ax.set_ylabel("Attacker Catch-Up Probability")
    ax.grid(alpha=0.25)
    ax.legend()
    p2 = os.path.join(out_dir, "ch2_nakamoto_security.png")
    plt.savefig(p2, dpi=300, bbox_inches="tight")
    plt.close()
    paths[2] = (p2, 4.2)

    # Ch 3: Constant-Product AMM Curve x * y = k
    fig, ax = plt.subplots(figsize=(7.2, 4.2), dpi=300)
    fig.patch.set_facecolor("#FBF9F5")
    x = np.linspace(20, 200, 100)
    y = 20000 / x
    ax.plot(x, y, lw=2.5, color="#1E3A8A", label="AMM Invariant: x · y = k")
    ax.scatter([100], [200], color="#14532D", s=90, zorder=5, label="Normal Equilibrium")
    ax.scatter([180], [20000 / 180], color="#991B1B", s=100, zorder=5, label="Flash-Loan Skewed State")
    ax.set_title("Figure 3.2: AMM Constant-Product Curve & Flash-Loan Oracle Distortion", fontsize=11, fontweight="bold")
    ax.set_xlabel("Token X Reserves (ETH)")
    ax.set_ylabel("Token Y Reserves (USDC)")
    ax.grid(alpha=0.25)
    ax.legend()
    p3 = os.path.join(out_dir, "ch3_amm_curve.png")
    plt.savefig(p3, dpi=300, bbox_inches="tight")
    plt.close()
    paths[3] = (p3, 4.2)

    # Ch 4: Phishing Hub vs. Normal Network Graph
    fig, ax = plt.subplots(figsize=(7.2, 4.4), dpi=300)
    fig.patch.set_facecolor("#FBF9F5")
    ax.axis("off")
    rng = np.random.default_rng(7)
    normal_xy = rng.normal(loc=(0.25, 0.5), scale=0.11, size=(14, 2))
    for i in range(len(normal_xy)):
        for j in range(i + 1, len(normal_xy)):
            if rng.random() < 0.25:
                ax.plot([normal_xy[i, 0], normal_xy[j, 0]], [normal_xy[i, 1], normal_xy[j, 1]], color="#94A3B8", lw=0.8)
    ax.scatter(normal_xy[:, 0], normal_xy[:, 1], color="#1E3A8A", s=80, zorder=3, label="Normal Commerce Cluster")
    hub = (0.72, 0.55)
    victims = [(0.55, 0.80), (0.56, 0.62), (0.55, 0.44), (0.57, 0.26)]
    for vx, vy in victims:
        ax.annotate("", xy=hub, xytext=(vx, vy), arrowprops=dict(arrowstyle="->", lw=1.6, color="#991B1B"))
    ax.scatter([v[0] for v in victims], [v[1] for v in victims], color="#DC2626", s=65, zorder=4)
    ax.scatter([hub[0]], [hub[1]], color="#7F1D1D", s=190, zorder=5, label="Phishing Star-Hub")
    ax.annotate("", xy=(0.91, 0.55), xytext=hub, arrowprops=dict(arrowstyle="->", lw=2.2, color="#7F1D1D"))
    ax.scatter([0.92], [0.55], color="#B91C1C", s=110, marker="s", label="Peel-Chain Exit")
    ax.set_xlim(0, 1)
    ax.set_ylim(0, 1)
    ax.set_title("Figure 4.1: Normal Commerce Subgraph vs. Phishing Star-Hub Motif", fontsize=11, fontweight="bold")
    ax.legend(loc="lower center", ncol=3, fontsize=8)
    p4 = os.path.join(out_dir, "ch4_anomaly_graph.png")
    plt.savefig(p4, dpi=300, bbox_inches="tight")
    plt.close()
    paths[4] = (p4, 4.2)

    # Ch 5: Elliptic Dataset Class Imbalance
    fig, ax = plt.subplots(figsize=(7.2, 3.8), dpi=300)
    fig.patch.set_facecolor("#FBF9F5")
    cats = ["Unlabeled (157,205)", "Licit (42,019)", "Illicit (4,545)"]
    pcts = [77.2, 20.6, 2.2]
    ax.barh(cats[::-1], pcts[::-1], color=["#991B1B", "#14532D", "#78716C"])
    ax.set_title("Figure 5.2: Elliptic Bitcoin Dataset Class Distribution (203,769 Nodes)", fontsize=11, fontweight="bold")
    ax.set_xlabel("Percentage of Transactions (%)")
    ax.grid(axis="x", alpha=0.25)
    p5 = os.path.join(out_dir, "ch5_elliptic_distribution.png")
    plt.savefig(p5, dpi=300, bbox_inches="tight")
    plt.close()
    paths[5] = (p5, 4.2)

    # Ch 6: Isolation Forest Random Partitioning
    rng = np.random.default_rng(42)
    normal_pts = rng.normal(loc=(0.45, 0.45), scale=0.11, size=(120, 2))
    fig, ax = plt.subplots(figsize=(6.8, 4.4), dpi=300)
    fig.patch.set_facecolor("#FBF9F5")
    ax.scatter(normal_pts[:, 0], normal_pts[:, 1], c="#475569", s=28, alpha=0.8, label="Normal Commerce Txs")
    ax.scatter([0.88], [0.85], c="#991B1B", s=120, marker="D", label="Isolated Anomaly (2 Cuts)")
    ax.axvline(0.75, color="#1E3A8A", linestyle="--", lw=1.5)
    ax.axhline(0.72, xmin=0.75, color="#1E3A8A", linestyle="--", lw=1.5)
    ax.set_xlim(0, 1)
    ax.set_ylim(0, 1)
    ax.set_xlabel("Standardized Transaction Amount")
    ax.set_ylabel("Standardized Fee Rate")
    ax.set_title("Figure 6.1: Isolation Forest Separates Outliers in Fewer Random Cuts", fontsize=10.5, fontweight="bold")
    ax.legend(loc="lower right")
    p6 = os.path.join(out_dir, "ch6_isolation_forest.png")
    plt.savefig(p6, dpi=300, bbox_inches="tight")
    plt.close()
    paths[6] = (p6, 4.2)

    # Ch 7: Supervised Model F1 Comparison
    fig, ax = plt.subplots(figsize=(7.2, 4.0), dpi=300)
    fig.patch.set_facecolor("#FBF9F5")
    models = ["LogReg", "Vanilla GCN", "Skip-GCN", "Random Forest", "XGBoost"]
    scores = [0.48, 0.63, 0.72, 0.79, 0.81]
    colors = ["#78716C", "#1E3A8A", "#1E3A8A", "#14532D", "#14532D"]
    ax.bar(models, scores, color=colors, width=0.55)
    ax.set_ylim(0, 1.0)
    ax.set_ylabel("Illicit Class F1-Score")
    ax.set_title("Figure 7.1: Elliptic AML Benchmark F1 Across Classifier Families", fontsize=11, fontweight="bold")
    ax.grid(axis="y", alpha=0.25)
    p7 = os.path.join(out_dir, "ch7_model_comparison.png")
    plt.savefig(p7, dpi=300, bbox_inches="tight")
    plt.close()
    paths[7] = (p7, 4.2)

    # Ch 8: Autoencoder Reconstruction Error Separation
    fig, ax = plt.subplots(figsize=(7.2, 4.0), dpi=300)
    fig.patch.set_facecolor("#FBF9F5")
    xs = np.linspace(0, 10, 200)
    ax.plot(xs, np.exp(-((xs - 2.2) / 0.9) ** 2), color="#14532D", lw=2.3, label="Normal Txs (Low MSE)")
    ax.plot(xs, 0.65 * np.exp(-((xs - 7.6) / 1.1) ** 2), color="#991B1B", lw=2.3, label="Anomalies (High MSE)")
    ax.axvline(5.2, color="#1E3A8A", linestyle="--", lw=1.8, label="Threshold tau")
    ax.set_title("Figure 8.1: Autoencoder Reconstruction Error Separation", fontsize=11, fontweight="bold")
    ax.set_xlabel("Mean Squared Reconstruction Error")
    ax.set_ylabel("Relative Density")
    ax.legend()
    ax.grid(alpha=0.25)
    p8 = os.path.join(out_dir, "ch8_autoencoder_mse.png")
    plt.savefig(p8, dpi=300, bbox_inches="tight")
    plt.close()
    paths[8] = (p8, 4.2)

    # Ch 9: GNN Message Passing Star
    fig, ax = plt.subplots(figsize=(6.8, 4.4), dpi=300)
    fig.patch.set_facecolor("#FBF9F5")
    ax.axis("off")
    angles = np.linspace(0, 2 * np.pi, 6, endpoint=False)
    for idx, ang in enumerate(angles):
        nx, ny = 0.5 + 0.30 * np.cos(ang), 0.5 + 0.32 * np.sin(ang)
        ax.annotate("", xy=(0.5, 0.5), xytext=(nx, ny), arrowprops=dict(arrowstyle="->", lw=1.8, color="#1E3A8A"))
        ax.scatter([nx], [ny], s=260, color="#1E3A8A", zorder=3)
        ax.text(nx, ny, f"N{idx+1}", ha="center", va="center", color="white", fontweight="bold", fontsize=8.5, zorder=4)
    ax.scatter([0.5], [0.5], s=420, color="#991B1B", zorder=5)
    ax.text(0.5, 0.5, "Target", ha="center", va="center", color="white", fontweight="bold", fontsize=9, zorder=6)
    ax.set_xlim(0.05, 0.95)
    ax.set_ylim(0.05, 0.95)
    ax.set_title("Figure 9.1: Graph Neural Network Message Passing Into Target Wallet", fontsize=11, fontweight="bold")
    p9 = os.path.join(out_dir, "ch9_gnn_message_passing.png")
    plt.savefig(p9, dpi=300, bbox_inches="tight")
    plt.close()
    paths[9] = (p9, 4.2)

    # Ch 10: Mempool Defense Budget
    fig, ax = plt.subplots(figsize=(7.4, 3.0), dpi=300)
    fig.patch.set_facecolor("#FBF9F5")
    ax.barh(["Ethereum Slot (12,000 ms)"], [150], color="#1E3A8A", label="T_detect (150 ms)")
    ax.barh(["Ethereum Slot (12,000 ms)"], [250], left=[150], color="#14532D", label="T_counter (250 ms)")
    ax.barh(["Ethereum Slot (12,000 ms)"], [11600], left=[400], color="#E2E8F0", label="Safe Margin Before Block (11,600 ms)")
    ax.set_title("Figure 10.2: Real-Time Mempool Defense Latency Budget (< 12s Block Window)", fontsize=10.5, fontweight="bold")
    ax.set_xlabel("Milliseconds (ms)")
    ax.legend(loc="lower right", fontsize=8)
    p10 = os.path.join(out_dir, "ch10_mempool_latency.png")
    plt.savefig(p10, dpi=300, bbox_inches="tight")
    plt.close()
    paths[10] = (p10, 4.2)

    return paths


# ------------------------------------------------------------------------------
# SECTION 3: CLEAN MARKDOWN & RICH PROSE RENDERING HELPERS FOR WORD
# ------------------------------------------------------------------------------
def is_math_expression_inner(inner: str) -> bool:
    if not inner or inner[0].isspace() or inner[-1].isspace():
        return False
    if any(ch in inner for ch in ("*", "\`", "\\"", "\\n", "\\r", "“", "”")):
        return False
    if inner[0].isdigit():
        looks_currency = bool(
            re.match(r"^\\d[\\d,]*(?:\\.\\d+)?(?:\\s*(?:million|billion|thousand|[MBKk])\\b)?(?:\\s+[A-Za-z(±–-]|$)", inner)
            and not re.search(r"[\\\\^_=<>]", inner)
        )
        if looks_currency:
            return False
        if not re.search(r"[\\\\^_=<>±×÷/]|\\d[a-zA-Z]", inner):
            return False
    stripped = re.sub(r"\\\\(?:text|mathbf|mathrm)\\{[^}]*\\}", "", inner)
    if re.search(r"\\b(?:and|or|to|from|for|with|the|your|our|each|into|per|plus|minus|list|price|fee|bill|note|coin|reward|transfer|exchange|airdrop|loan|profit|loss|losses|cost|worth|value|average|remains?)\\b", stripped, re.I):
        return False
    return True


def add_rich_runs(paragraph, text: str, base_size: float = 11, bold: bool = False, italic: bool = False, color_rgb=None):
    i = 0
    plain_start = 0
    n = len(text)

    def flush_plain(end_idx: int):
        if end_idx > plain_start:
            r = paragraph.add_run(text[plain_start:end_idx])
            r.font.name = "Georgia"
            r.font.size = Pt(base_size)
            if bold:
                r.bold = True
            if italic:
                r.italic = True
            if color_rgb:
                r.font.color.rgb = color_rgb

    while i < n:
        if text.startswith("**", i):
            close = text.find("**", i + 2)
            if close != -1:
                flush_plain(i)
                add_rich_runs(paragraph, text[i + 2:close], base_size=base_size, bold=True, italic=italic, color_rgb=color_rgb)
                i = close + 2
                plain_start = i
                continue
        if text[i] == "\`":
            close = text.find("\`", i + 1)
            if close != -1:
                flush_plain(i)
                r = paragraph.add_run(text[i + 1:close])
                r.font.name = "Consolas"
                r.font.size = Pt(max(8.5, base_size - 1.5))
                r.font.color.rgb = color_rgb or RGBColor(0x1E, 0x3A, 0x8A)
                if bold:
                    r.bold = True
                i = close + 1
                plain_start = i
                continue
        if text.startswith("$$", i):
            close = text.find("$$", i + 2)
            if close != -1:
                flush_plain(i)
                add_inline_latex_equation(paragraph, text[i + 2:close], display=False)
                i = close + 2
                plain_start = i
                continue
        if text[i] == "$":
            close = text.find("$", i + 1)
            if close != -1:
                inner = text[i + 1:close]
                if is_math_expression_inner(inner):
                    flush_plain(i)
                    add_inline_latex_equation(paragraph, inner, display=False)
                    i = close + 1
                    plain_start = i
                    continue
            i += 1
            continue
        if text[i] == "*" and not text.startswith("**", i):
            close = text.find("*", i + 1)
            if close != -1 and close > i + 1:
                flush_plain(i)
                add_rich_runs(paragraph, text[i + 1:close], base_size=base_size, bold=bold, italic=True, color_rgb=color_rgb)
                i = close + 1
                plain_start = i
                continue
        i += 1

    flush_plain(n)


def add_prose_blocks(doc: Document, prose: str):
    for block in re.split(r"\\n\\n+", prose.strip()):
        for raw_line in block.split("\\n"):
            line = raw_line.strip()
            if not line:
                continue
            if line.startswith("#### "):
                h = doc.add_heading("", level=3)
                h.alignment = WD_ALIGN_PARAGRAPH.LEFT
                h.paragraph_format.keep_with_next = True
                add_rich_runs(h, line[5:], base_size=12, bold=True, color_rgb=RGBColor(0x1E, 0x3A, 0x8A))
            elif line.startswith("$$") and line.endswith("$$") and line.find("$$", 2) == len(line) - 2:
                p = doc.add_paragraph()
                p.alignment = WD_ALIGN_PARAGRAPH.CENTER
                add_inline_latex_equation(p, line[2:-2], display=True)
            elif re.match(r"^[*•-]\\s+", line):
                p = doc.add_paragraph(style="List Bullet")
                p.alignment = WD_ALIGN_PARAGRAPH.JUSTIFIED
                add_rich_runs(p, re.sub(r"^[*•-]\\s+", "", line))
            elif re.match(r"^\\d+\\.\\s+", line):
                p = doc.add_paragraph()
                p.alignment = WD_ALIGN_PARAGRAPH.JUSTIFIED
                p.paragraph_format.left_indent = Inches(0.22)
                add_rich_runs(p, line)
            else:
                p = doc.add_paragraph()
                p.alignment = WD_ALIGN_PARAGRAPH.JUSTIFIED
                p.paragraph_format.line_spacing = 1.35
                p.paragraph_format.space_after = Pt(6)
                add_rich_runs(p, line)


def set_cell_shading(cell, fill_hex: str):
    shading = parse_xml(f'<w:shd {nsdecls("w")} w:fill="{fill_hex}"/>')
    cell._tc.get_or_add_tcPr().append(shading)


# ------------------------------------------------------------------------------
# SECTION 4: COMPLETE BOOK MANUSCRIPT DATA (FRONT + 10 CHAPTERS + APPENDICES A-B)
# ------------------------------------------------------------------------------
BOOK_DATA = json.loads(r'''${jsonText}''')


# ------------------------------------------------------------------------------
# SECTION 5: BUILD FULL SUBMISSION-READY 6" x 9" .DOCX TEXTBOOK (JUSTIFIED)
# ------------------------------------------------------------------------------
def build_complete_book_docx(
    output_filename: str = "Guardians_of_the_Ledger_Paperback_2026.docx",
    edition: str = "paperback",
    figures=None,
):
    if edition not in ("paperback", "hardcover", "ebook"):
        raise ValueError("edition must be 'paperback', 'hardcover', or 'ebook'")

    ebook_mode = edition == "ebook"
    is_hardcover = edition == "hardcover"
    gutter_in = 0.30 if is_hardcover else 0.25
    safe_img_max = 4.04 if is_hardcover else 4.12
    toc_tab_twips = 6180 if is_hardcover else 6260

    if figures is None:
        figures = generate_all_high_res_figures()
    doc = Document()
    enable_book_document_settings(doc)
    toc_state = {"next_id": 1, "entries": []}

    # SECTION 1: Unnumbered Preliminaries (Cover/Title, Copyright, Declaration, Dedication)
    configure_book_section(doc.sections[0], is_unnumbered=True, gutter_in=gutter_in)

    normal = doc.styles["Normal"]
    normal.font.name = "Georgia"
    normal.font.size = Pt(11)
    normal.paragraph_format.alignment = WD_ALIGN_PARAGRAPH.JUSTIFIED
    normal.paragraph_format.widow_control = True

    meta = BOOK_DATA["meta"]
    fm = BOOK_DATA["frontMatter"]
    edition_label = (
        f"Hardcover Edition  ·  {meta['edition']}"
        if is_hardcover
        else (f"Paperback Edition  ·  {meta['edition']}" if edition == "paperback" else meta["edition"])
    )
    format_spec_label = (
        '6" × 9" (15.24 × 22.86 cm) Hardcover Case-Laminate Interior · No Bleed · Mirror Margins'
        if is_hardcover
        else (
            '6" × 9" (15.24 × 22.86 cm) Paperback Interior · No Bleed · Mirror Margins'
            if edition == "paperback"
            else "Reflowable Digital Textbook Edition"
        )
    )
    copyright_body = fm["copyright"].replace(
        "**Edition Record:** Print Paperback & Digital Academic Textbook Edition",
        '**Edition Record:** Hardcover Case-Laminate Edition (6" × 9" Interior, First Edition 2026)'
        if is_hardcover
        else (
            '**Edition Record:** Paperback Print Edition (6" × 9" Interior, First Edition 2026)'
            if edition == "paperback"
            else "**Edition Record:** Digital Textbook Edition (First Edition 2026)"
        ),
    )

    # 1. Title & Cover Page (Uses native Word Title style for automatic ingestion recognition)
    tp = doc.add_heading("", level=0)
    tp.alignment = WD_ALIGN_PARAGRAPH.CENTER
    r_title = tp.add_run(meta["title"])
    r_title.bold = True
    r_title.font.name = "Georgia"
    r_title.font.size = Pt(24)
    r_title.font.color.rgb = RGBColor(0x1E, 0x3A, 0x8A)

    sub_p_title = doc.add_paragraph()
    sub_p_title.alignment = WD_ALIGN_PARAGRAPH.CENTER
    r_sub = sub_p_title.add_run(meta["subtitle"])
    r_sub.italic = True
    r_sub.font.name = "Georgia"
    r_sub.font.size = Pt(12)

    cov_key = "cover_hardcover" if is_hardcover else ("cover_paperback" if edition == "paperback" else "cover_docx")
    cov_path, cov_w = figures.get(cov_key, figures[0])
    cov_p = doc.add_paragraph()
    cov_p.alignment = WD_ALIGN_PARAGRAPH.CENTER
    cov_p.add_run().add_picture(cov_path, width=Inches(cov_w))

    auth_p = doc.add_paragraph()
    auth_p.alignment = WD_ALIGN_PARAGRAPH.CENTER
    auth_lines = "Authors: " + " · ".join(meta["authors"]) + "\\n"
    aff_lines = "\\n".join(
        f"{a['marker']} {a['role']}, {a['affiliation']}" + (f" ({a['email']})" if a.get("email") else "")
        for a in meta["authorAffiliations"]
    )
    auth_r = auth_p.add_run(auth_lines + aff_lines + f"\\n{edition_label} | {meta['publisher']}\\n{format_spec_label}")
    auth_r.bold = True
    auth_r.font.size = Pt(9.5)
    doc.add_page_break()

    # 2. Copyright, Declaration Statement & Dedication (End of Unnumbered Section 1)
    add_book_heading(doc, "Copyright & Publisher Disclaimer", level=1, toc_state=toc_state)
    add_prose_blocks(doc, copyright_body)
    doc.add_page_break()

    add_book_heading(doc, "Authors' Declaration Statement", level=1, toc_state=toc_state)
    add_prose_blocks(doc, fm["declaration"])
    doc.add_page_break()

    add_book_heading(doc, "Dedication", level=1, toc_state=toc_state)
    add_prose_blocks(doc, fm["dedication"])

    # SECTION 2: Lowercase Roman Numerals (i, ii, iii...) for Front Matter Continuation
    sec_front = doc.add_section(WD_SECTION.NEW_PAGE)
    configure_book_section(
        sec_front,
        num_fmt="lowerRoman",
        even_header="Mr. Antosh Madappa Dyade et al.",
        odd_header="Guardians of the Ledger  ·  Front Matter",
        gutter_in=gutter_in,
    )

    add_book_heading(doc, "Acknowledgments", level=1, toc_state=toc_state)
    add_prose_blocks(doc, fm["acknowledgments"])
    doc.add_page_break()

    add_book_heading(doc, "About the Authors", level=1, toc_state=toc_state)
    for author_obj in fm["authors"]:
        add_book_heading(doc, author_obj["name"], level=2, toc_state=toc_state)
        ap_aff = doc.add_paragraph(author_obj["affiliation"])
        ap_aff.alignment = WD_ALIGN_PARAGRAPH.LEFT
        ap_aff.paragraph_format.keep_with_next = True
        ap_aff.runs[0].italic = True
        ap_aff.runs[0].font.color.rgb = RGBColor(0x1E, 0x3A, 0x8A)
        add_prose_blocks(doc, author_obj["bio"])

    doc.add_page_break()
    add_book_heading(doc, "Preface: From Zero Knowledge to AI Guardians", level=1, toc_state=toc_state)
    add_prose_blocks(doc, fm["preface"])

    doc.add_page_break()
    add_book_heading(doc, fm["primerTitle"], level=1, toc_state=toc_state)
    add_prose_blocks(doc, fm["primerBody"])
    doc.add_page_break()

    # 3. Direct Custom Hyperlinked Table of Contents + "toc" Bookmark (No <w:sdt> wrapper)
    toc_heading_p = doc.add_heading("", level=1)
    toc_heading_p.alignment = WD_ALIGN_PARAGRAPH.LEFT
    toc_heading_p.paragraph_format.keep_with_next = True
    toc_heading_p.paragraph_format.space_after = Pt(9)
    toc_r = toc_heading_p.add_run("Table of Contents")
    toc_r.font.name = "Georgia"
    toc_r.font.size = Pt(16)
    toc_r.bold = True
    toc_r.font.color.rgb = RGBColor(0x1E, 0x3A, 0x8A)
    wrap_paragraph_bookmark(toc_heading_p, 0, "toc")
    toc_anchor_p = doc.add_paragraph()

    # 3B. List of Figures & Mathematical Equations
    doc.add_page_break()
    add_book_heading(doc, "List of Figures & Mathematical Equations", level=1, toc_state=toc_state)
    for ch in BOOK_DATA["chapters"]:
        ch_n = ch["chapterNumber"]
        for fig in ch.get("graphics", []):
            p = doc.add_paragraph(f"Ch {ch_n} · {fig['caption']}")
            p.alignment = WD_ALIGN_PARAGRAPH.LEFT
        for diag in ch.get("diagrams", []):
            p = doc.add_paragraph(f"Ch {ch_n} · {diag['caption']}")
            p.alignment = WD_ALIGN_PARAGRAPH.LEFT
        for eq in ch.get("equations", []):
            p = doc.add_paragraph(f"Ch {ch_n} [Eq.] · {eq['label']}")
            p.alignment = WD_ALIGN_PARAGRAPH.LEFT

    # SECTION 3: Arabic Numerals Restarting at Page 1 on Chapter 1 Opening
    sec_body = doc.add_section(WD_SECTION.NEW_PAGE)
    configure_book_section(
        sec_body,
        num_fmt="decimal",
        even_header="Mr. Antosh Madappa Dyade et al.",
        odd_header="Guardians of the Ledger  ·  First Edition, 2026",
        first_page_blank_header=True,
        gutter_in=gutter_in,
    )

    # 4. All 10 Complete Chapters
    for ch in BOOK_DATA["chapters"]:
        if ch["chapterNumber"] > 1:
            doc.add_page_break()
        part_p = doc.add_paragraph()
        part_p.alignment = WD_ALIGN_PARAGRAPH.LEFT
        part_p.paragraph_format.keep_with_next = True
        part_r = part_p.add_run(ch["partLabel"].upper())
        part_r.bold = True
        part_r.font.size = Pt(9)
        part_r.font.color.rgb = RGBColor(0x1E, 0x3A, 0x8A)

        add_book_heading(doc, ch["title"], level=1, toc_state=toc_state)
        sub_p = doc.add_paragraph(ch["subtitle"])
        sub_p.alignment = WD_ALIGN_PARAGRAPH.LEFT
        sub_p.paragraph_format.keep_with_next = True
        sub_p.runs[0].italic = True

        add_book_heading(doc, f"Ch {ch['chapterNumber']}: Learning Objectives", level=2, toc_state=toc_state)
        for obj in ch["learningObjectives"]:
            p = doc.add_paragraph(style="List Bullet")
            p.alignment = WD_ALIGN_PARAGRAPH.JUSTIFIED
            add_rich_runs(p, obj)

        add_book_heading(doc, f"Ch {ch['chapterNumber']}: Everyday Analogy Introduction", level=2, toc_state=toc_state)
        add_prose_blocks(doc, ch["analogyIntro"])

        for sec in ch["sections"]:
            add_book_heading(doc, sec["heading"], level=2, toc_state=toc_state)
            for sub in sec["subsections"]:
                add_book_heading(doc, sub["heading"], level=3)
                add_prose_blocks(doc, sub["body"])

        ch_num = ch["chapterNumber"]
        if ch_num in figures:
            fig_path, fig_w = figures[ch_num]
            fp = doc.add_paragraph()
            fp.alignment = WD_ALIGN_PARAGRAPH.CENTER
            fp.paragraph_format.keep_with_next = True
            fp.add_run().add_picture(fig_path, width=Inches(min(fig_w, safe_img_max)))
            for g in ch.get("graphics", []):
                gcap = doc.add_paragraph(g["caption"])
                gcap.alignment = WD_ALIGN_PARAGRAPH.CENTER
                gcap.paragraph_format.keep_with_next = True
                gcap.runs[0].bold = True
                gcap.runs[0].italic = True
                gcap.runs[0].font.size = Pt(9.5)
                for idx, step in enumerate(g.get("walkthrough", []), 1):
                    gp = doc.add_paragraph()
                    gp.alignment = WD_ALIGN_PARAGRAPH.JUSTIFIED
                    gp.paragraph_format.left_indent = Inches(0.22)
                    add_rich_runs(gp, f"{idx}. {step}", base_size=10)

        for diag in ch.get("diagrams", []):
            cap = doc.add_paragraph(diag["caption"])
            cap.alignment = WD_ALIGN_PARAGRAPH.LEFT
            cap.paragraph_format.keep_with_next = True
            cap.runs[0].bold = True
            code_p = doc.add_paragraph()
            code_p.alignment = WD_ALIGN_PARAGRAPH.LEFT
            code_r = code_p.add_run(diag["ascii"])
            code_r.font.name = "Consolas"
            code_r.font.size = Pt(7.5)
            for idx, step in enumerate(diag["walkthrough"], 1):
                sp = doc.add_paragraph()
                sp.alignment = WD_ALIGN_PARAGRAPH.JUSTIFIED
                sp.paragraph_format.left_indent = Inches(0.22)
                add_rich_runs(sp, f"{idx}. {step}", base_size=10)

        if ch.get("equations"):
            add_book_heading(doc, f"Ch {ch_num}: Mathematical & Algorithmic Intuition", level=2, toc_state=toc_state)
            for eq in ch["equations"]:
                lp = doc.add_paragraph(eq["label"])
                lp.alignment = WD_ALIGN_PARAGRAPH.LEFT
                lp.paragraph_format.keep_with_next = True
                lp.runs[0].bold = True
                eq_p = doc.add_paragraph()
                eq_p.alignment = WD_ALIGN_PARAGRAPH.CENTER
                add_word_equation(eq_p, eq["omml"])
                mp = doc.add_paragraph()
                mp.alignment = WD_ALIGN_PARAGRAPH.JUSTIFIED
                mp.add_run("Plain-English Meaning: ").bold = True
                add_rich_runs(mp, eq["plainEnglish"], base_size=10.5)
                for idx, ex in enumerate(eq["numericalExample"], 1):
                    ep = doc.add_paragraph()
                    ep.alignment = WD_ALIGN_PARAGRAPH.JUSTIFIED
                    ep.paragraph_format.left_indent = Inches(0.22)
                    add_rich_runs(ep, f"{idx}. {ex}", base_size=9.5)

        add_book_heading(doc, f"Ch {ch_num}: Key Peer-Reviewed Research Papers", level=2, toc_state=toc_state)
        for paper in ch["paperSummaries"]:
            pp = doc.add_paragraph()
            pp.alignment = WD_ALIGN_PARAGRAPH.LEFT
            pp.add_run(f"{paper['citation']} — {paper['title']} ({paper['venue']})").bold = True
            dp = doc.add_paragraph()
            dp.alignment = WD_ALIGN_PARAGRAPH.JUSTIFIED
            dp.paragraph_format.left_indent = Inches(0.2)
            add_rich_runs(dp, f"Problem: {paper['problem']} | Method: {paper['method']} | Results: {paper['results']}", base_size=10)

        add_book_heading(doc, ch["caseStudy"]["title"], level=2, toc_state=toc_state)
        add_prose_blocks(doc, ch["caseStudy"]["narrative"])

        add_book_heading(doc, f"Ch {ch_num}: Summary & Key Takeaways", level=2, toc_state=toc_state)
        for tk in ch["takeaways"]:
            p = doc.add_paragraph(style="List Bullet")
            p.alignment = WD_ALIGN_PARAGRAPH.JUSTIFIED
            add_rich_runs(p, tk)

        add_book_heading(doc, f"Ch {ch_num}: Review Questions & Answer Key", level=2, toc_state=toc_state)
        for qa in ch["reviewQuestions"]:
            qp = doc.add_paragraph()
            qp.alignment = WD_ALIGN_PARAGRAPH.JUSTIFIED
            add_rich_runs(qp, f"Q{qa['number']}: {qa['question']}", base_size=10.5, bold=True)
            ap = doc.add_paragraph()
            ap.alignment = WD_ALIGN_PARAGRAPH.JUSTIFIED
            ap.paragraph_format.left_indent = Inches(0.2)
            add_rich_runs(ap, f"Answer: {qa['answer']}", base_size=10, color_rgb=RGBColor(0x14, 0x53, 0x2D))

        add_book_heading(doc, f"Chapter {ch_num} References", level=2, toc_state=toc_state)
        for idx, ref in enumerate(ch["references"], 1):
            rp = doc.add_paragraph(f"[{idx}] {ref}")
            rp.alignment = WD_ALIGN_PARAGRAPH.JUSTIFIED

    # 5. Appendix A: Beginner Reading Guide + 54 Research Papers Word Table
    doc.add_page_break()
    add_book_heading(doc, "Appendix A: Master Compendium of 54 Seminal Research Papers", level=1, toc_state=toc_state)
    ag = BOOK_DATA["appendixAGuide"]
    add_book_heading(doc, ag["title"], level=2, toc_state=toc_state)
    add_prose_blocks(doc, ag["intro"])
    for idx, step in enumerate(ag["readingMethod"], 1):
        p = doc.add_paragraph(f"{idx}. {step}")
        p.alignment = WD_ALIGN_PARAGRAPH.JUSTIFIED
        p.paragraph_format.left_indent = Inches(0.2)
    for w in ag["researchWaves"]:
        p = doc.add_paragraph(style="List Bullet")
        p.alignment = WD_ALIGN_PARAGRAPH.JUSTIFIED
        p.add_run(f"{w['wave']}: ").bold = True
        p.add_run(w["summary"])

    headers = ["#", "Paper Title & Authors", "Platform", "AI / ML Technique", "Dataset & Key Findings"]
    col_widths_in = [0.28, 1.15, 0.56, 0.90, 1.43]
    table = doc.add_table(rows=1, cols=5)
    table.style = "Table Grid"
    table.autofit = False
    repeat_header_row(table.rows[0])
    for i, h in enumerate(headers):
        cell = table.rows[0].cells[i]
        cell.width = Inches(col_widths_in[i])
        set_cell_shading(cell, "1E3A8A")
        run = cell.paragraphs[0].add_run(h)
        run.bold = True
        run.font.color.rgb = RGBColor(0xFF, 0xFF, 0xFF)
        run.font.size = Pt(7.5)

    for p in BOOK_DATA["appendixA"]:
        trow = table.add_row()
        set_row_cant_split(trow)
        row = trow.cells
        vals = [
            str(p["id"]),
            f"{p['title']} ({p['authorsYear']}, {p['venue']})",
            p["platform"],
            p["technique"],
            f"{p['dataset']} — {p['keyFindings']}",
        ]
        for i, val in enumerate(vals):
            row[i].width = Inches(col_widths_in[i])
            r = row[i].paragraphs[0].add_run(val)
            r.font.size = Pt(7.0)

    # 6. Appendix B: Beginner Setup + Python Code + Output + 5 Exercises
    doc.add_page_break()
    add_book_heading(doc, "Appendix B: Beginner's Python Anomaly Detection Walkthrough", level=1, toc_state=toc_state)
    sg = BOOK_DATA["appendixB"]["setupGuide"]
    add_book_heading(doc, sg["title"], level=2, toc_state=toc_state)
    for m in sg["methods"]:
        add_book_heading(doc, m["name"], level=3)
        for idx, s in enumerate(m["steps"], 1):
            sp = doc.add_paragraph(f"{idx}. {s}")
            sp.alignment = WD_ALIGN_PARAGRAPH.JUSTIFIED
            sp.paragraph_format.left_indent = Inches(0.2)
    for step in BOOK_DATA["appendixB"]["steps"]:
        p = doc.add_paragraph(style="List Bullet")
        p.alignment = WD_ALIGN_PARAGRAPH.JUSTIFIED
        p.add_run(f"{step['step']}: ").bold = True
        p.add_run(step["explanation"])
    code_para = doc.add_paragraph()
    code_para.alignment = WD_ALIGN_PARAGRAPH.LEFT
    cr = code_para.add_run(BOOK_DATA["appendixB"]["code"])
    cr.font.name = "Consolas"
    cr.font.size = Pt(7.5)
    add_book_heading(doc, "Understanding Your Expected Terminal Output", level=2, toc_state=toc_state)
    add_prose_blocks(doc, sg["expectedOutputWalkthrough"])
    add_book_heading(doc, "Hands-On Student Practice Exercises", level=2, toc_state=toc_state)
    for ex in sg["studentExercises"]:
        p = doc.add_paragraph(style="List Bullet")
        p.alignment = WD_ALIGN_PARAGRAPH.JUSTIFIED
        p.add_run(f"{ex['exercise']}: ").bold = True
        p.add_run(ex["prompt"])

    # 7. Glossary & Master Bibliography (No publishing/upload guide inside book)
    doc.add_page_break()
    add_book_heading(doc, f"Comprehensive Glossary of Terms (A–Z, {len(BOOK_DATA['glossary'])} Terms)", level=1, toc_state=toc_state)
    for item in BOOK_DATA["glossary"]:
        gp = doc.add_paragraph()
        gp.alignment = WD_ALIGN_PARAGRAPH.JUSTIFIED
        gp.add_run(f"{item['term']}: ").bold = True
        add_rich_runs(gp, item["definition"], base_size=10)

    doc.add_page_break()
    add_book_heading(doc, "Master Bibliography", level=1, toc_state=toc_state)
    for idx, entry in enumerate(BOOK_DATA["bibliography"], 1):
        bp = doc.add_paragraph(f"[{idx}] {entry}")
        bp.alignment = WD_ALIGN_PARAGRAPH.JUSTIFIED

    # Populate Direct Custom Hyperlinked Table of Contents (No <w:sdt> trap)
    populate_custom_toc(toc_anchor_p, toc_state["entries"], ebook_mode=ebook_mode, tab_pos_twips=toc_tab_twips)

    doc.core_properties.author = "Mr. Antosh Madappa Dyade, Mrs. Maheshwari Antosh Dyade, Mr. Krishan Antosh Dyade"
    doc.core_properties.title = meta["title"]
    doc.core_properties.subject = meta["subtitle"]
    doc.save(output_filename)
    print(f"Successfully generated submission-ready {edition} .DOCX textbook: {output_filename}")
    return figures


# ------------------------------------------------------------------------------
# SECTION 6: BUILT-IN EPUB 3 + EPUB 2 NCX EBOOK GENERATOR (JUSTIFIED)
# ------------------------------------------------------------------------------
def _md_to_html(prose: str) -> str:
    blocks = re.split(r"\\n\\n+", prose.strip())
    out = []
    for block in blocks:
        lines = [ln.strip() for ln in block.split("\\n") if ln.strip()]
        list_mode = None
        for ln in lines:
            if ln.startswith("#### "):
                if list_mode:
                    out.append(f"</{list_mode}>")
                    list_mode = None
                out.append(f"<h4>{html_mod.escape(ln[5:])}</h4>")
            elif re.match(r"^[*•-]\\s+", ln):
                if list_mode != "ul":
                    if list_mode:
                        out.append(f"</{list_mode}>")
                    out.append("<ul>")
                    list_mode = "ul"
                item = re.sub(r"^[*•-]\\s+", "", ln)
                out.append(f"<li>{_inline_md_html(item)}</li>")
            elif re.match(r"^\\d+\\.\\s+", ln):
                if list_mode != "ol":
                    if list_mode:
                        out.append(f"</{list_mode}>")
                    out.append("<ol>")
                    list_mode = "ol"
                item = re.sub(r"^\\d+\\.\\s+", "", ln)
                out.append(f"<li>{_inline_md_html(item)}</li>")
            else:
                if list_mode:
                    out.append(f"</{list_mode}>")
                    list_mode = None
                out.append(f"<p>{_inline_md_html(ln)}</p>")
        if list_mode:
            out.append(f"</{list_mode}>")
    return "\\n".join(out)


def _inline_md_html(text: str) -> str:
    out = []
    i = 0
    n = len(text)
    plain = 0
    while i < n:
        if text.startswith("**", i):
            close = text.find("**", i + 2)
            if close != -1:
                if i > plain:
                    out.append(html_mod.escape(text[plain:i]))
                out.append(f"<strong>{_inline_md_html(text[i + 2:close])}</strong>")
                i = close + 2
                plain = i
                continue
        if text[i] == "\`":
            close = text.find("\`", i + 1)
            if close != -1:
                if i > plain:
                    out.append(html_mod.escape(text[plain:i]))
                out.append(f"<code>{html_mod.escape(text[i + 1:close])}</code>")
                i = close + 1
                plain = i
                continue
        i += 1
    if n > plain:
        out.append(html_mod.escape(text[plain:n]))
    return "".join(out)


def _wrap_xhtml(title: str, body: str) -> str:
    return (
        '<?xml version="1.0" encoding="utf-8"?>\\n'
        '<!DOCTYPE html>\\n'
        '<html xmlns="http://www.w3.org/1999/xhtml" xmlns:epub="http://www.idpf.org/2007/ops" xml:lang="en" lang="en">\\n'
        f'<head><meta charset="utf-8"/><title>{html_mod.escape(title)}</title>'
        '<link rel="stylesheet" type="text/css" href="styles.css"/></head>\\n'
        f'<body>{body}</body>\\n</html>'
    )


def build_complete_book_epub(
    output_filename: str = "Guardians_of_the_Ledger_Complete_2026.epub",
    figures=None,
):
    if figures is None:
        figures = generate_all_high_res_figures()

    meta = BOOK_DATA["meta"]
    fm = BOOK_DATA["frontMatter"]
    css = (
        "body{font-family:Georgia,serif;line-height:1.65;color:#1c1917;padding:0 0.4em;}"
        "h1,h2,h3,h4{color:#1e3a8a;text-align:left;page-break-after:avoid;}"
        "p,li,dd{text-align:justify;margin:0 0 0.7em 0;}"
        ".center{text-align:center;}.eq{text-align:center;background:#f2efe9;padding:0.6em;border:1px solid #d6cebe;margin:0.8em 0;}"
        "pre{background:#f2efe9;padding:0.7em;font-family:monospace;font-size:0.78em;white-space:pre-wrap;text-align:left;}"
        "table{width:100%;border-collapse:collapse;font-size:0.82em;}"
        "th{background:#1e3a8a;color:#fff;padding:0.4em;text-align:left;}"
        "td{border:1px solid #d6cebe;padding:0.35em;text-align:left;vertical-align:top;}"
        "nav#toc ol{list-style:none;padding-left:0;}nav#toc ol ol{padding-left:1.2em;}"
        "nav#toc li{text-align:left;margin:0.25em 0;}"
    )

    manifest = [
        '<item id="css" href="styles.css" media-type="text/css"/>',
        '<item id="ncx" href="toc.ncx" media-type="application/x-dtbncx+xml"/>',
        '<item id="nav" href="nav.xhtml" media-type="application/xhtml+xml" properties="nav"/>',
    ]
    spine = []
    toc_items = []
    xhtml_files = {}

    img_entries = []
    has_cover = False
    epub_cov_entry = figures.get("cover_epub") or figures.get(0)
    if epub_cov_entry and os.path.exists(epub_cov_entry[0]):
        cov_path, _ = epub_cov_entry
        has_cover = True
        img_entries.append(("images/cover.png", cov_path))
        manifest.append('<item id="cover-img" href="images/cover.png" media-type="image/png" properties="cover-image"/>')
        xhtml_files["cover.xhtml"] = _wrap_xhtml("Cover", '<div class="center"><img src="images/cover.png" alt="Cover" style="max-width:100%;height:auto;"/></div>')
    else:
        xhtml_files["cover.xhtml"] = _wrap_xhtml("Cover", f'<div class="center"><h1>{html_mod.escape(meta["title"])}</h1><p class="center"><em>{html_mod.escape(meta["subtitle"])}</em></p></div>')
    manifest.append('<item id="cover" href="cover.xhtml" media-type="application/xhtml+xml"/>')
    spine.append("cover")

    front_body = (
        f'<div class="center"><h1 id="title-page">{html_mod.escape(meta["title"])}</h1>'
        f'<p class="center"><em>{html_mod.escape(meta["subtitle"])}</em></p>'
        f'<p class="center"><strong>{html_mod.escape(" · ".join(meta["authors"]))}</strong></p></div>'
        f'<h1 id="copyright">Copyright &amp; Publisher Disclaimer</h1>{_md_to_html(fm["copyright"])}'
        f'<h1 id="declaration">Authors Declaration Statement</h1>{_md_to_html(fm["declaration"])}'
        f'<h1 id="dedication">Dedication</h1>{_md_to_html(fm["dedication"])}'
        f'<h1 id="acknowledgments">Acknowledgments</h1>{_md_to_html(fm["acknowledgments"])}'
        f'<h1 id="preface">Preface</h1>{_md_to_html(fm["preface"])}'
        f'<h1 id="primer">{html_mod.escape(fm["primerTitle"])}</h1>{_md_to_html(fm["primerBody"])}'
    )
    xhtml_files["front-matter.xhtml"] = _wrap_xhtml("Front Matter", front_body)
    manifest.append('<item id="front" href="front-matter.xhtml" media-type="application/xhtml+xml"/>')
    spine.extend(["front", "nav"])
    toc_items.append(("toc-front", "Front Matter & Preliminaries", "front-matter.xhtml#copyright", []))

    for ch in BOOK_DATA["chapters"]:
        cn = ch["chapterNumber"]
        ch_file = f"chapter-{cn:02d}.xhtml"
        sub_links = []
        secs_html = []
        for s in ch["sections"]:
            anc = f"sec-{s['id']}"
            sub_links.append((f"t-{cn}-{s['id']}", s["heading"], f"{ch_file}#{anc}"))
            subs = "".join(f"<h3>{html_mod.escape(sub['heading'])}</h3>{_md_to_html(sub['body'])}" for sub in s["subsections"])
            secs_html.append(f'<h2 id="{html_mod.escape(anc, quote=True)}">{html_mod.escape(s["heading"])}</h2>{subs}')

        fig_html = ""
        if cn in figures and os.path.exists(figures[cn][0]):
            fp, _ = figures[cn]
            rel = f"images/ch{cn}.png"
            img_entries.append((rel, fp))
            manifest.append(f'<item id="img-ch{cn}" href="{rel}" media-type="image/png"/>')
            fig_html = f'<div class="center"><img src="{rel}" alt="Chapter {cn} Figure" style="max-width:100%;height:auto;"/></div>'

        eqs_html = "".join(
            f'<p><strong>{html_mod.escape(eq["label"])}</strong></p><div class="eq">{html_mod.escape(eq["latex"])}</div><p>{_inline_md_html(eq["plainEnglish"])}</p>'
            for eq in ch.get("equations", [])
        )
        ch_body = (
            f'<p><strong>{html_mod.escape(ch["partLabel"])}</strong></p>'
            f'<h1 id="top">{html_mod.escape(ch["title"])}</h1>'
            f'<p><em>{html_mod.escape(ch["subtitle"])}</em></p>'
            f'<h2>Learning Objectives</h2><ul>' + "".join(f"<li>{_inline_md_html(o)}</li>" for o in ch["learningObjectives"]) + "</ul>"
            f'<h2>Everyday Analogy Introduction</h2>{_md_to_html(ch["analogyIntro"])}'
            + "".join(secs_html) + fig_html + eqs_html
            + f'<h2>{html_mod.escape(ch["caseStudy"]["title"])}</h2>{_md_to_html(ch["caseStudy"]["narrative"])}'
            + f'<h2>Chapter {cn} References</h2><ol>' + "".join(f"<li>{_inline_md_html(r)}</li>" for r in ch["references"]) + "</ol>"
        )
        xhtml_files[ch_file] = _wrap_xhtml(ch["title"], ch_body)
        manifest.append(f'<item id="ch{cn}" href="{ch_file}" media-type="application/xhtml+xml"/>')
        spine.append(f"ch{cn}")
        toc_items.append((f"toc-ch{cn}", ch["title"], f"{ch_file}#top", sub_links))

    # Appendix A, Appendix B, Glossary, Bibliography
    app_a_rows = "".join(
        f'<tr><td>{p["id"]}</td><td>{html_mod.escape(p["title"])}</td><td>{html_mod.escape(p["platform"])}</td><td>{html_mod.escape(p["technique"])}</td><td>{html_mod.escape(p["keyFindings"])}</td></tr>'
        for p in BOOK_DATA["appendixA"]
    )
    xhtml_files["appendix-a.xhtml"] = _wrap_xhtml("Appendix A", f'<h1 id="appa">Appendix A: Master Compendium of 54 Research Papers</h1>{_md_to_html(BOOK_DATA["appendixAGuide"]["intro"])}<table><thead><tr><th>#</th><th>Title</th><th>Platform</th><th>Technique</th><th>Findings</th></tr></thead><tbody>{app_a_rows}</tbody></table>')
    manifest.append('<item id="appa" href="appendix-a.xhtml" media-type="application/xhtml+xml"/>')
    spine.append("appa")
    toc_items.append(("toc-appa", "Appendix A: 54 Research Papers", "appendix-a.xhtml#appa", []))

    xhtml_files["appendix-b.xhtml"] = _wrap_xhtml("Appendix B", f'<h1 id="appb">Appendix B: Python Anomaly Detection Walkthrough</h1><pre>{html_mod.escape(BOOK_DATA["appendixB"]["code"])}</pre>{_md_to_html(BOOK_DATA["appendixB"]["setupGuide"]["expectedOutputWalkthrough"])}')
    manifest.append('<item id="appb" href="appendix-b.xhtml" media-type="application/xhtml+xml"/>')
    spine.append("appb")
    toc_items.append(("toc-appb", "Appendix B: Python Walkthrough", "appendix-b.xhtml#appb", []))

    glos_html = "".join(f'<dt>{html_mod.escape(g["term"])}</dt><dd>{_inline_md_html(g["definition"])}</dd>' for g in BOOK_DATA["glossary"])
    xhtml_files["glossary.xhtml"] = _wrap_xhtml("Glossary", f'<h1 id="glos">Comprehensive Glossary</h1><dl>{glos_html}</dl>')
    manifest.append('<item id="glos" href="glossary.xhtml" media-type="application/xhtml+xml"/>')
    spine.append("glos")
    toc_items.append(("toc-glos", "Comprehensive Glossary", "glossary.xhtml#glos", []))

    bib_html = "".join(f'<li>{_inline_md_html(b)}</li>' for b in BOOK_DATA["bibliography"])
    xhtml_files["bibliography.xhtml"] = _wrap_xhtml("Master Bibliography", f'<h1 id="bib">Master Bibliography</h1><ol>{bib_html}</ol>')
    manifest.append('<item id="bib" href="bibliography.xhtml" media-type="application/xhtml+xml"/>')
    spine.append("bib")
    toc_items.append(("toc-bib", "Master Bibliography", "bibliography.xhtml#bib", []))

    nav_li = []
    ncx_pts = []
    order = 1
    for tid, lbl, href, subs in toc_items:
        p_ord = order
        order += 1
        sub_ol = ""
        sub_ncx = ""
        if subs:
            sub_ol = "<ol>" + "".join(f'<li><a href="{html_mod.escape(sh, quote=True)}">{html_mod.escape(sl)}</a></li>' for _, sl, sh in subs) + "</ol>"
            for sid, sl, sh in subs:
                s_ord = order
                order += 1
                sub_ncx += f'<navPoint id="{html_mod.escape(sid, quote=True)}" playOrder="{s_ord}"><navLabel><text>{escape(sl)}</text></navLabel><content src="{html_mod.escape(sh, quote=True)}"/></navPoint>'
        nav_li.append(f'<li><a href="{html_mod.escape(href, quote=True)}">{html_mod.escape(lbl)}</a>{sub_ol}</li>')
        ncx_pts.append(f'<navPoint id="{html_mod.escape(tid, quote=True)}" playOrder="{p_ord}"><navLabel><text>{escape(lbl)}</text></navLabel><content src="{html_mod.escape(href, quote=True)}"/>{sub_ncx}</navPoint>')

    spine_refs = "".join(f'<itemref idref="{s}"/>' for s in spine)
    manifest_refs = "".join(manifest)
    nav_ol = "".join(nav_li)
    ncx_body = "".join(ncx_pts)
    cover_meta = '<meta name="cover" content="cover-img"/>' if has_cover else ""
    nav_body = (
        f'<nav epub:type="toc" id="toc" role="doc-toc"><h1>Table of Contents</h1><ol>{nav_ol}</ol></nav>'
        '<nav epub:type="landmarks" id="landmarks" hidden="hidden"><h2>Landmarks</h2><ol>'
        '<li><a epub:type="cover" href="cover.xhtml">Cover</a></li>'
        '<li><a epub:type="toc" href="nav.xhtml">Table of Contents</a></li>'
        '<li><a epub:type="bodymatter" href="chapter-01.xhtml">Start of Text</a></li>'
        '</ol></nav>'
    )
    xhtml_files["nav.xhtml"] = _wrap_xhtml("Table of Contents", nav_body)
    toc_ncx = (
        '<?xml version="1.0" encoding="utf-8"?>'
        '<ncx xmlns="http://www.daisy.org/z3986/2005/ncx/" version="2005-1">'
        '<head><meta name="dtb:uid" content="urn:uuid:bcecd686-4758-4e4a-ad30-585191e02c8f"/><meta name="dtb:depth" content="2"/>'
        '<meta name="dtb:totalPageCount" content="0"/><meta name="dtb:maxPageNumber" content="0"/></head>'
        f'<docTitle><text>{escape(meta["title"])}</text></docTitle>'
        f'<navMap>{ncx_body}</navMap></ncx>'
    )
    content_opf = (
        '<?xml version="1.0" encoding="utf-8"?>'
        '<package xmlns="http://www.idpf.org/2007/opf" unique-identifier="bookid" version="3.0">'
        '<metadata xmlns:dc="http://purl.org/dc/elements/1.1/">'
        '<dc:identifier id="bookid">urn:uuid:bcecd686-4758-4e4a-ad30-585191e02c8f</dc:identifier>'
        f'<dc:title>{escape(meta["title"])}</dc:title>'
        f'<dc:description>{escape(meta["subtitle"])}</dc:description>'
        '<dc:creator>Mr. Antosh Madappa Dyade</dc:creator>'
        '<dc:creator>Mrs. Maheshwari Antosh Dyade</dc:creator>'
        '<dc:creator>Mr. Krishan Antosh Dyade</dc:creator>'
        '<dc:language>en</dc:language><dc:date>2026-01-01</dc:date>'
        '<meta property="dcterms:modified">2026-01-01T00:00:00Z</meta>'
        f'{cover_meta}'
        '</metadata>'
        f'<manifest>{manifest_refs}</manifest>'
        f'<spine toc="ncx">{spine_refs}</spine>'
        '<guide>'
        '<reference type="cover" title="Cover" href="cover.xhtml"/>'
        '<reference type="toc" title="Table of Contents" href="nav.xhtml"/>'
        '<reference type="text" title="Start of Text" href="chapter-01.xhtml"/>'
        '</guide>'
        '</package>'
    )

    with zipfile.ZipFile(output_filename, "w", compression=zipfile.ZIP_DEFLATED) as zf:
        zf.writestr("mimetype", b"application/epub+zip", compress_type=zipfile.ZIP_STORED)
        zf.writestr("META-INF/container.xml", '<?xml version="1.0" encoding="UTF-8"?><container version="1.0" xmlns="urn:oasis:names:tc:opendocument:xmlns:container"><rootfiles><rootfile full-path="OEBPS/content.opf" media-type="application/epub+zip"/></rootfiles></container>'.encode("utf-8"))
        zf.writestr("OEBPS/styles.css", css.encode("utf-8"))
        zf.writestr("OEBPS/toc.ncx", toc_ncx.encode("utf-8"))
        zf.writestr("OEBPS/content.opf", content_opf.encode("utf-8"))
        for fname, content in xhtml_files.items():
            zf.writestr(f"OEBPS/{fname}", content.encode("utf-8"))
        for rel, disk_path in img_entries:
            if os.path.exists(disk_path):
                zf.write(disk_path, f"OEBPS/{rel}", compress_type=zipfile.ZIP_STORED)
    print(f"Successfully generated submission-ready .EPUB eBook: {output_filename}")


if __name__ == "__main__":
    args = set(sys.argv[1:])
    figs = generate_all_high_res_figures()
    if "--paperback" in args:
        build_complete_book_docx(
            output_filename="Guardians_of_the_Ledger_Paperback_2026.docx",
            edition="paperback",
            figures=figs,
        )
    elif "--hardcover" in args:
        build_complete_book_docx(
            output_filename="Guardians_of_the_Ledger_Hardcover_2026.docx",
            edition="hardcover",
            figures=figs,
        )
    elif "--ebook" in args:
        build_complete_book_docx(
            output_filename="Guardians_of_the_Ledger_eBook_2026.docx",
            edition="ebook",
            figures=figs,
        )
        build_complete_book_epub(
            output_filename="Guardians_of_the_Ledger_Complete_2026.epub",
            figures=figs,
        )
    else:
        build_complete_book_docx(
            output_filename="Guardians_of_the_Ledger_Paperback_2026.docx",
            edition="paperback",
            figures=figs,
        )
        build_complete_book_docx(
            output_filename="Guardians_of_the_Ledger_Hardcover_2026.docx",
            edition="hardcover",
            figures=figs,
        )
        build_complete_book_epub(
            output_filename="Guardians_of_the_Ledger_Complete_2026.epub",
            figures=figs,
        )
`;
}

export const PYTHON_DOCX_GENERATOR_SCRIPT: string = buildCompletePythonDocxScript();
