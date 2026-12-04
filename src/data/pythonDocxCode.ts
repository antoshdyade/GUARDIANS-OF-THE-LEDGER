import { ALL_CHAPTERS } from './allChapters';
import { APPENDIX_A_BEGINNER_GUIDE } from './appendixABeginnerGuide';
import { APPENDIX_A_PAPERS } from './appendixPapers';
import {
  APPENDIX_B_PYTHON_CODE,
  APPENDIX_B_SETUP_GUIDE,
  APPENDIX_B_WALKTHROUGH_STEPS,
} from './appendixCode';
import { AMAZON_KDP_PUBLISHING_GUIDE } from './appendixPublishing';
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
    appendixC: AMAZON_KDP_PUBLISHING_GUIDE,
    glossary: GLOSSARY_TERMS,
    bibliography: MASTER_BIBLIOGRAPHY,
  };

  // Safe JSON embedding inside Python raw triple-single-quoted string r'''...'''
  const jsonText = JSON.stringify(fullPayload, null, 2)
    .replace(/'''/g, "\\u0027\\u0027\\u0027")
    .replace(/\\+$/, (m) => m + ' ');

  return `# ==============================================================================
# COMPLETE 300+ PAGE BOOK .DOCX GENERATOR (AMAZON KDP 6" x 9" FORMAT)
# Title: Guardians of the Ledger: A Beginner's Guide to Anomalous Transaction
#        Detection in Blockchain Systems (First Edition, 2026)
# Authors: Antosh Madappa Dyade1* (Assistant Professor, SVERI's COE Pandharpur),
#          Maheshwari Antosh Dyade2 (Assistant Professor, SVERI's COE Pandharpur),
#          Mr. Krishan Antosh Dyade3 (Student, Karnataka Public School, Aurad(B))
#
# FEATURES INCLUDED (ZERO OMISSIONS):
#   1. Amazon KDP 6.0" x 9.0" Page Geometry & Binding Gutter Margins (300+ Pages)
#   2. Complete Front Matter + Zero-Prerequisite Primer + Full Table of Contents
#   3. All 10 Exhaustive Chapters in simple, easy English (Beginner -> Advanced AI)
#   4. High-Resolution 300 DPI Textbook Figures across Cover + ALL 10 Chapters
#   5. Native Microsoft Word Equation Editor (OMML <m:oMathPara>) for EVERY formula
#   6. Appendix A (Paper Guide + 54-Paper Word Table)
#   7. Appendix B (Colab Setup + Python ML Lab + Output Guide + 5 Exercises)
#   8. Appendix C ($0 Cost Amazon KDP Publishing Guide, Free ISBN & Royalties)
#   9. 89-Term A-Z Plain-English Glossary & 59-Entry Master Bibliography
#
# SETUP:   pip install python-docx matplotlib numpy lxml
# RUN:     python generate_guardians_book.py
# OUTPUT:  Guardians_of_the_Ledger_Complete_2026.docx
# ==============================================================================

import json
import os
import re
from xml.sax.saxutils import escape
import numpy as np
import matplotlib.pyplot as plt
import matplotlib.patches as patches
from docx import Document
from docx.shared import Inches, Pt, RGBColor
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


def add_page_number_footer(section):
    """Insert dynamic Page X numbering inside footer for print & Amazon KDP."""
    footer = section.footer
    p = footer.paragraphs[0]
    p.alignment = WD_ALIGN_PARAGRAPH.CENTER
    r1 = p.add_run("Page ")
    r1.font.name = "Georgia"
    r1.font.size = Pt(8.5)
    fld_begin = parse_xml(f'<w:fldChar {nsdecls("w")} w:fldCharType="begin"/>')
    instr = parse_xml(f'<w:instrText {nsdecls("w")} xml:space="preserve"> PAGE </w:instrText>')
    fld_sep = parse_xml(f'<w:fldChar {nsdecls("w")} w:fldCharType="separate"/>')
    fld_end = parse_xml(f'<w:fldChar {nsdecls("w")} w:fldCharType="end"/>')
    run_pg = p.add_run()
    run_pg.font.name = "Georgia"
    run_pg.font.size = Pt(8.5)
    run_pg._r.append(fld_begin)
    run_pg._r.append(instr)
    run_pg._r.append(fld_sep)
    run_pg._r.append(fld_end)


# ------------------------------------------------------------------------------
# SECTION 2: HIGH-RESOLUTION 300 DPI GRAPHICS SUITE (SIZED FOR 6" x 9" KDP TRIM)
# ------------------------------------------------------------------------------
def generate_all_high_res_figures(out_dir: str = "guardians_book_figures"):
    os.makedirs(out_dir, exist_ok=True)
    paths = {}

    # 0. Book Cover Graphic (300 DPI)
    fig, ax = plt.subplots(figsize=(6, 8), dpi=300)
    fig.patch.set_facecolor("#1E3A8A")
    ax.set_facecolor("#1E3A8A")
    ax.axis("off")
    rect = patches.FancyBboxPatch((0.08, 0.08), 0.84, 0.84, boxstyle="round,pad=0.02",
                                  linewidth=2.5, edgecolor="#FBF9F5", facecolor="#172554")
    ax.add_patch(rect)
    ax.text(0.5, 0.74, "GUARDIANS OF\\nTHE LEDGER", ha="center", va="center",
            fontsize=24, fontweight="bold", color="#FBF9F5", family="serif")
    ax.text(0.5, 0.56, "A Beginner's Guide to Anomalous\\nTransaction Detection in Blockchain Systems",
            ha="center", va="center", fontsize=11, style="italic", color="#E2E8F0", family="serif")
    for i, x in enumerate([0.26, 0.50, 0.74]):
        circ = patches.Circle((x, 0.36), 0.06, facecolor="#3B82F6" if i != 1 else "#991B1B",
                              edgecolor="#FBF9F5", lw=2)
        ax.add_patch(circ)
    ax.plot([0.32, 0.44], [0.36, 0.36], color="#FBF9F5", lw=2)
    ax.plot([0.56, 0.68], [0.36, 0.36], color="#FBF9F5", lw=2)
    ax.text(0.5, 0.16, "Antosh Madappa Dyade1* · Maheshwari Antosh Dyade2\\nMr. Krishan Antosh Dyade3 · First Edition 2026",
            ha="center", va="center", fontsize=9.0, color="#FBF9F5", family="serif")
    p_cov = os.path.join(out_dir, "cover_artwork.png")
    plt.savefig(p_cov, dpi=300, bbox_inches="tight")
    plt.close()
    paths[0] = (p_cov, 3.2)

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
def add_rich_runs(paragraph, text: str, base_size: int = 11):
    pattern = re.compile(r"(\\*\\*[^*]+\\*\\*|\`[^\`]+\`|\\*[^*]+\\*)")
    last = 0
    for m in pattern.finditer(text):
        if m.start() > last:
            r = paragraph.add_run(text[last:m.start()])
            r.font.name = "Georgia"
            r.font.size = Pt(base_size)
        raw = m.group(0)
        if raw.startswith("**"):
            r = paragraph.add_run(raw[2:-2])
            r.bold = True
            r.font.name = "Georgia"
            r.font.size = Pt(base_size)
        elif raw.startswith("\`"):
            r = paragraph.add_run(raw[1:-1])
            r.font.name = "Consolas"
            r.font.size = Pt(max(8.5, base_size - 1.5))
            r.font.color.rgb = RGBColor(0x1E, 0x3A, 0x8A)
        elif raw.startswith("*"):
            r = paragraph.add_run(raw[1:-1])
            r.italic = True
            r.font.name = "Georgia"
            r.font.size = Pt(base_size)
        last = m.end()
    if last < len(text):
        r = paragraph.add_run(text[last:])
        r.font.name = "Georgia"
        r.font.size = Pt(base_size)


def add_prose_blocks(doc: Document, prose: str):
    for block in re.split(r"\\n\\n+", prose.strip()):
        for raw_line in block.split("\\n"):
            line = raw_line.strip()
            if not line:
                continue
            if line.startswith("#### "):
                doc.add_heading(line[5:], level=3)
            elif re.match(r"^[*•-]\\s+", line):
                p = doc.add_paragraph(style="List Bullet")
                add_rich_runs(p, re.sub(r"^[*•-]\\s+", "", line))
            elif re.match(r"^\\d+\\.\\s+", line):
                p = doc.add_paragraph()
                p.paragraph_format.left_indent = Inches(0.22)
                add_rich_runs(p, line)
            else:
                p = doc.add_paragraph()
                p.paragraph_format.line_spacing = 1.35
                p.paragraph_format.space_after = Pt(6)
                add_rich_runs(p, line)


def set_cell_shading(cell, fill_hex: str):
    shading = parse_xml(f'<w:shd {nsdecls("w")} w:fill="{fill_hex}"/>')
    cell._tc.get_or_add_tcPr().append(shading)


# ------------------------------------------------------------------------------
# SECTION 4: COMPLETE BOOK MANUSCRIPT DATA (FRONT + 10 CHAPTERS + APPENDICES A-C)
# ------------------------------------------------------------------------------
BOOK_DATA = json.loads(r'''${jsonText}''')


# ------------------------------------------------------------------------------
# SECTION 5: BUILD FULL PRINT-READY 6" x 9" KDP .DOCX TEXTBOOK (300+ PAGES)
# ------------------------------------------------------------------------------
def build_complete_book_docx(output_filename: str = "Guardians_of_the_Ledger_Complete_2026.docx"):
    figures = generate_all_high_res_figures()
    doc = Document()

    # Configure Amazon KDP Standard 6" x 9" Textbook Trim & Binding Gutter
    section = doc.sections[0]
    section.page_width = Inches(6.0)
    section.page_height = Inches(9.0)
    section.top_margin = Inches(0.75)
    section.bottom_margin = Inches(0.75)
    section.left_margin = Inches(0.90)
    section.right_margin = Inches(0.625)
    section.header.paragraphs[0].add_run("Guardians of the Ledger  ·  First Edition, 2026").font.size = Pt(8)
    section.header.paragraphs[0].alignment = WD_ALIGN_PARAGRAPH.RIGHT
    add_page_number_footer(section)

    normal = doc.styles["Normal"]
    normal.font.name = "Georgia"
    normal.font.size = Pt(11)

    meta = BOOK_DATA["meta"]
    fm = BOOK_DATA["frontMatter"]

    # 1. Title & Cover Page
    tp = doc.add_paragraph()
    tp.alignment = WD_ALIGN_PARAGRAPH.CENTER
    r_title = tp.add_run(meta["title"].upper() + "\\n")
    r_title.bold = True
    r_title.font.size = Pt(22)
    r_title.font.color.rgb = RGBColor(0x1E, 0x3A, 0x8A)
    r_sub = tp.add_run(meta["subtitle"] + "\\n\\n")
    r_sub.italic = True
    r_sub.font.size = Pt(12)

    cov_path, cov_w = figures[0]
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
    auth_r = auth_p.add_run(auth_lines + aff_lines + f"\\n{meta['edition']} | {meta['publisher']}")
    auth_r.bold = True
    auth_r.font.size = Pt(9.5)
    doc.add_page_break()

    # 2. Copyright, Declaration Statement, Dedication, Acknowledgments, Authors, Preface & Primer
    doc.add_heading("Copyright & Publisher Disclaimer", level=1)
    add_prose_blocks(doc, fm["copyright"])
    doc.add_page_break()

    doc.add_heading("Authors' Declaration Statement", level=1)
    add_prose_blocks(doc, fm["declaration"])
    doc.add_page_break()

    doc.add_heading("Dedication", level=1)
    add_prose_blocks(doc, fm["dedication"])

    doc.add_heading("Acknowledgments", level=1)
    add_prose_blocks(doc, fm["acknowledgments"])
    doc.add_page_break()

    doc.add_heading("About the Authors", level=1)
    for author_obj in fm["authors"]:
        doc.add_heading(author_obj["name"], level=2)
        ap_aff = doc.add_paragraph(author_obj["affiliation"])
        ap_aff.runs[0].italic = True
        ap_aff.runs[0].font.color.rgb = RGBColor(0x1E, 0x3A, 0x8A)
        add_prose_blocks(doc, author_obj["bio"])

    doc.add_page_break()
    doc.add_heading("Preface: From Zero Knowledge to AI Guardians", level=1)
    add_prose_blocks(doc, fm["preface"])

    doc.add_page_break()
    doc.add_heading(fm["primerTitle"], level=1)
    add_prose_blocks(doc, fm["primerBody"])
    doc.add_page_break()

    # 3. Complete Table of Contents
    doc.add_heading("Table of Contents (Complete 10-Chapter Edition)", level=1)
    for entry in BOOK_DATA["toc"]:
        p = doc.add_paragraph()
        run = p.add_run(f"{entry['number']}: {entry['title']}")
        run.bold = True
        if entry.get("part"):
            run.font.color.rgb = RGBColor(0x1E, 0x3A, 0x8A)
        for sec in entry.get("sections", []):
            sp = doc.add_paragraph(sec)
            sp.paragraph_format.left_indent = Inches(0.25)

    # 4. All 10 Complete Chapters
    for ch in BOOK_DATA["chapters"]:
        doc.add_page_break()
        part_p = doc.add_paragraph()
        part_r = part_p.add_run(ch["partLabel"].upper())
        part_r.bold = True
        part_r.font.size = Pt(9)
        part_r.font.color.rgb = RGBColor(0x1E, 0x3A, 0x8A)

        doc.add_heading(ch["title"], level=1)
        sub_p = doc.add_paragraph(ch["subtitle"])
        sub_p.runs[0].italic = True

        doc.add_heading("Chapter Learning Objectives", level=2)
        for obj in ch["learningObjectives"]:
            p = doc.add_paragraph(style="List Bullet")
            add_rich_runs(p, obj)

        doc.add_heading("Everyday Analogy Introduction", level=2)
        add_prose_blocks(doc, ch["analogyIntro"])

        for sec in ch["sections"]:
            doc.add_heading(sec["heading"], level=2)
            for sub in sec["subsections"]:
                doc.add_heading(sub["heading"], level=3)
                add_prose_blocks(doc, sub["body"])

        ch_num = ch["chapterNumber"]
        if ch_num in figures:
            fig_path, fig_w = figures[ch_num]
            fp = doc.add_paragraph()
            fp.alignment = WD_ALIGN_PARAGRAPH.CENTER
            fp.add_run().add_picture(fig_path, width=Inches(fig_w))

        for diag in ch.get("diagrams", []):
            cap = doc.add_paragraph(diag["caption"])
            cap.runs[0].bold = True
            code_p = doc.add_paragraph()
            code_r = code_p.add_run(diag["ascii"])
            code_r.font.name = "Consolas"
            code_r.font.size = Pt(7.5)
            for idx, step in enumerate(diag["walkthrough"], 1):
                sp = doc.add_paragraph(f"{idx}. {step}")
                sp.paragraph_format.left_indent = Inches(0.22)

        if ch.get("equations"):
            doc.add_heading("Mathematical & Algorithmic Intuition (Word Equation Editor)", level=2)
            for eq in ch["equations"]:
                lp = doc.add_paragraph(eq["label"])
                lp.runs[0].bold = True
                eq_p = doc.add_paragraph()
                eq_p.alignment = WD_ALIGN_PARAGRAPH.CENTER
                add_word_equation(eq_p, eq["omml"])
                mp = doc.add_paragraph()
                mp.add_run("Plain-English Meaning: ").bold = True
                mp.add_run(eq["plainEnglish"])
                for idx, ex in enumerate(eq["numericalExample"], 1):
                    ep = doc.add_paragraph(f"{idx}. {ex}")
                    ep.paragraph_format.left_indent = Inches(0.22)
                    ep.runs[0].font.name = "Consolas"
                    ep.runs[0].font.size = Pt(9)

        doc.add_heading("Key Peer-Reviewed Research Papers", level=2)
        for paper in ch["paperSummaries"]:
            pp = doc.add_paragraph()
            pp.add_run(f"{paper['citation']} — {paper['title']} ({paper['venue']})").bold = True
            dp = doc.add_paragraph(
                f"Problem: {paper['problem']} | Method: {paper['method']} | Results: {paper['results']}"
            )
            dp.paragraph_format.left_indent = Inches(0.2)

        doc.add_heading(ch["caseStudy"]["title"], level=2)
        add_prose_blocks(doc, ch["caseStudy"]["narrative"])

        doc.add_heading("Chapter Summary & Key Takeaways", level=2)
        for tk in ch["takeaways"]:
            p = doc.add_paragraph(style="List Bullet")
            add_rich_runs(p, tk)

        doc.add_heading("Review Questions & Answer Key", level=2)
        for qa in ch["reviewQuestions"]:
            qp = doc.add_paragraph()
            qp.add_run(f"Q{qa['number']}: {qa['question']}").bold = True
            ap = doc.add_paragraph(f"Answer: {qa['answer']}")
            ap.paragraph_format.left_indent = Inches(0.2)

        doc.add_heading(f"Chapter {ch_num} References", level=2)
        for idx, ref in enumerate(ch["references"], 1):
            doc.add_paragraph(f"[{idx}] {ref}")

    # 5. Appendix A: Beginner Reading Guide + 54 Research Papers Word Table
    doc.add_page_break()
    doc.add_heading("Appendix A: Master Compendium of 54 Seminal Research Papers", level=1)
    ag = BOOK_DATA["appendixAGuide"]
    doc.add_heading(ag["title"], level=2)
    add_prose_blocks(doc, ag["intro"])
    for idx, step in enumerate(ag["readingMethod"], 1):
        p = doc.add_paragraph(f"{idx}. {step}")
        p.paragraph_format.left_indent = Inches(0.2)
    for w in ag["researchWaves"]:
        p = doc.add_paragraph(style="List Bullet")
        p.add_run(f"{w['wave']}: ").bold = True
        p.add_run(w["summary"])

    headers = ["#", "Paper Title & Authors", "Platform", "AI / ML Technique", "Dataset & Key Findings"]
    table = doc.add_table(rows=1, cols=5)
    table.style = "Table Grid"
    for i, h in enumerate(headers):
        cell = table.rows[0].cells[i]
        set_cell_shading(cell, "1E3A8A")
        run = cell.paragraphs[0].add_run(h)
        run.bold = True
        run.font.color.rgb = RGBColor(0xFF, 0xFF, 0xFF)
        run.font.size = Pt(8)

    for p in BOOK_DATA["appendixA"]:
        row = table.add_row().cells
        vals = [
            str(p["id"]),
            f"{p['title']} ({p['authorsYear']}, {p['venue']})",
            p["platform"],
            p["technique"],
            f"{p['dataset']} — {p['keyFindings']}",
        ]
        for i, val in enumerate(vals):
            r = row[i].paragraphs[0].add_run(val)
            r.font.size = Pt(7.5)

    # 6. Appendix B: Beginner Setup + Python Code + Output + 5 Exercises
    doc.add_page_break()
    doc.add_heading("Appendix B: Beginner's Python Anomaly Detection Walkthrough", level=1)
    sg = BOOK_DATA["appendixB"]["setupGuide"]
    doc.add_heading(sg["title"], level=2)
    for m in sg["methods"]:
        doc.add_heading(m["name"], level=3)
        for idx, s in enumerate(m["steps"], 1):
            sp = doc.add_paragraph(f"{idx}. {s}")
            sp.paragraph_format.left_indent = Inches(0.2)
    for step in BOOK_DATA["appendixB"]["steps"]:
        p = doc.add_paragraph(style="List Bullet")
        p.add_run(f"{step['step']}: ").bold = True
        p.add_run(step["explanation"])
    code_para = doc.add_paragraph()
    cr = code_para.add_run(BOOK_DATA["appendixB"]["code"])
    cr.font.name = "Consolas"
    cr.font.size = Pt(7.5)
    doc.add_heading("Understanding Your Expected Terminal Output", level=2)
    add_prose_blocks(doc, sg["expectedOutputWalkthrough"])
    doc.add_heading("Hands-On Student Practice Exercises", level=2)
    for ex in sg["studentExercises"]:
        p = doc.add_paragraph(style="List Bullet")
        p.add_run(f"{ex['exercise']}: ").bold = True
        p.add_run(ex["prompt"])

    # 7. Appendix C: Zero-Cost Amazon KDP Publishing Guide
    doc.add_page_break()
    ac = BOOK_DATA["appendixC"]
    doc.add_heading(ac["title"], level=1)
    sp = doc.add_paragraph(ac["subtitle"])
    sp.runs[0].italic = True
    add_prose_blocks(doc, ac["overview"])

    ctable = doc.add_table(rows=1, cols=3)
    ctable.style = "Table Grid"
    for i, h in enumerate(["Publishing Item", "Upfront Cost", "Notes"]):
        c = ctable.rows[0].cells[i]
        set_cell_shading(c, "1E3A8A")
        run = c.paragraphs[0].add_run(h)
        run.bold = True
        run.font.color.rgb = RGBColor(0xFF, 0xFF, 0xFF)
        run.font.size = Pt(8.5)
    for item in ac["whyZeroCostTable"]:
        row = ctable.add_row().cells
        for i, val in enumerate([item["item"], item["cost"], item["notes"]]):
            row[i].paragraphs[0].add_run(val).font.size = Pt(8)

    for step in ac["steps"]:
        doc.add_heading(f"Step {step['stepNumber']}: {step['title']} ({step['cost']})", level=2)
        add_prose_blocks(doc, step["summary"])
        for chk in step["checklist"]:
            p = doc.add_paragraph(style="List Bullet")
            add_rich_runs(p, chk, base_size=10)

    doc.add_heading("Amazon KDP 6\\" x 9\\" Print Specifications", level=2)
    for spec in ac["kdpPrintSpecs"]:
        p = doc.add_paragraph(style="List Bullet")
        p.add_run(f"{spec['spec']}: ").bold = True
        p.add_run(spec["value"])

    doc.add_heading("Ready-to-Use Amazon Listing Blurb", level=2)
    add_prose_blocks(doc, ac["amazonListingBlurb"])

    doc.add_heading("Additional Zero-Cost Global Distribution Channels", level=2)
    for ch_row in ac["additionalFreeChannels"]:
        p = doc.add_paragraph(style="List Bullet")
        p.add_run(f"{ch_row['platform']} ({ch_row['cost']}): ").bold = True
        p.add_run(ch_row["benefit"])

    # 8. Glossary & Master Bibliography
    doc.add_page_break()
    doc.add_heading(f"Comprehensive Glossary of Terms (A–Z, {len(BOOK_DATA['glossary'])} Terms)", level=1)
    for item in BOOK_DATA["glossary"]:
        gp = doc.add_paragraph()
        gp.add_run(f"{item['term']}: ").bold = True
        add_rich_runs(gp, item["definition"], base_size=10)

    doc.add_page_break()
    doc.add_heading("Master Bibliography", level=1)
    for idx, entry in enumerate(BOOK_DATA["bibliography"], 1):
        doc.add_paragraph(f"[{idx}] {entry}")

    doc.save(output_filename)
    print(f"Successfully generated 300+ page KDP 6x9 textbook: {output_filename}")


if __name__ == "__main__":
    build_complete_book_docx()
`;
}

export const PYTHON_DOCX_GENERATOR_SCRIPT: string = buildCompletePythonDocxScript();
