export interface ChapterChartSpec {
  id: string;
  chapterNumber: number;
  caption: string;
  walkthrough: string[];
}

export const SYNTHETIC_CHAPTER_CHARTS: ChapterChartSpec[] = [
  {
    id: 'fig-2-2-chart',
    chapterNumber: 2,
    caption: 'Figure 2.2: Double-Spend Catch-Up Probability vs. Block Confirmations (Nakamoto Model)',
    walkthrough: [
      'The horizontal axis tracks how many block confirmations (z = 1 to 12) a merchant waits before shipping goods.',
      'For an attacker with 10% hashpower (green curve), waiting 6 confirmations drops double-spend probability below 0.0002%.',
      'As attacker hashpower approaches 30% (crimson curve), more confirmations are required—explaining why exchanges require deeper finality on smaller PoW chains.',
    ],
  },
  {
    id: 'fig-3-2-chart',
    chapterNumber: 3,
    caption: 'Figure 3.2: Constant-Product AMM Curve (x · y = k) and Flash Loan Price Slippage Spike',
    walkthrough: [
      'A healthy AMM pool follows the smooth hyperbolic curve x · y = k where Token X and Token Y balance continuously.',
      'During a flash-loan oracle manipulation attack, massive borrowed Δx floods the pool horizontally, crashing marginal token prices dramatically inside one block.',
      'Lending protocols reading that distorted spot price mistakenly over-value attacker collateral.',
    ],
  },
  {
    id: 'fig-5-2-chart',
    chapterNumber: 5,
    caption: 'Figure 5.2: Elliptic Bitcoin Dataset Composition (203,769 Nodes Across 49 Time Steps)',
    walkthrough: [
      'Only 2.2% (4,545 transactions) are confirmed illicit and 20.6% (42,019) are confirmed licit.',
      'The remaining 77.2% (157,205) are unlabeled—illustrating real-world Positive-Unlabeled (PU) scarcity.',
      'Each node carries 94 local features and 72 aggregated 1-hop neighborhood features.',
    ],
  },
  {
    id: 'fig-7-1-chart',
    chapterNumber: 7,
    caption: 'Figure 7.1: Benchmark Comparison on Elliptic AML Dataset (Illicit Class F1-Score)',
    walkthrough: [
      'Classical Logistic Regression struggles to separate complex nonlinear laundering patterns (F1 ~ 0.48).',
      'Tree ensembles (Random Forest & XGBoost) paired with 1-hop neighborhood features jump sharply above 0.78 F1.',
      'Skip-GCN combines structural message passing with raw features to stay competitive across temporal shifts.',
    ],
  },
  {
    id: 'fig-8-1-chart',
    chapterNumber: 8,
    caption: 'Figure 8.1: Autoencoder Reconstruction Error Separation (Normal vs. Anomalous Transactions)',
    walkthrough: [
      'Trained strictly on normal ledger blocks, the Autoencoder reconstructs legitimate transfers with tiny MSE near 0.01–0.05.',
      'Unseen flash-loan, peel-chain, and mixer anomalies fall well above the threshold τ, producing a sharp right-tail spike.',
      'Setting threshold τ controls the balance between catching subtle fraud and minimizing false alerts.',
    ],
  },
  {
    id: 'fig-10-2-chart',
    chapterNumber: 10,
    caption: 'Figure 10.2: Real-Time Mempool Defense Latency Budget Inside One Ethereum Slot (12,000 ms)',
    walkthrough: [
      'Once a malicious transaction enters the public mempool, FlashGuard simulates its EVM trace in ~150 ms.',
      'A protective counter-transaction or protocol pause broadcasts in ~250 ms—totaling ~400 ms.',
      'Because 400 ms is well under Ethereum’s 12,000 ms block interval, the vault locks before irreversible block settlement.',
    ],
  },
];

function drawRoundedRect(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number
) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.lineTo(x + w - r, y);
  ctx.quadraticCurveTo(x + w, y, x + w, y + r);
  ctx.lineTo(x + w, y + h - r);
  ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
  ctx.lineTo(x + r, y + h);
  ctx.quadraticCurveTo(x, y + h, x, y + h - r);
  ctx.lineTo(x, y + r);
  ctx.quadraticCurveTo(x, y, x + r, y);
  ctx.closePath();
}

export function renderChapterChartToDataUrl(chapterNumber: number): string | null {
  if (typeof document === 'undefined') return null;
  const spec = SYNTHETIC_CHAPTER_CHARTS.find((c) => c.chapterNumber === chapterNumber);
  if (!spec) return null;

  const width = 1200;
  const height = 675;
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d');
  if (!ctx) return null;

  // Warm archival background
  ctx.fillStyle = '#FBF9F5';
  ctx.fillRect(0, 0, width, height);

  // Outer editorial border
  ctx.strokeStyle = '#E6DFD1';
  ctx.lineWidth = 3;
  ctx.strokeRect(18, 18, width - 36, height - 36);

  // Header title
  ctx.fillStyle = '#1E3A8A';
  ctx.font = 'bold 26px Georgia, serif';
  ctx.fillText(spec.caption, 56, 68);

  ctx.fillStyle = '#57534E';
  ctx.font = '16px monospace';
  ctx.fillText('Guardians of the Ledger · Analytical Textbook Diagram', 56, 98);

  // Inner plot frame
  const plotX = 110;
  const plotY = 140;
  const plotW = width - 190;
  const plotH = height - 240;

  ctx.fillStyle = '#FFFFFF';
  drawRoundedRect(ctx, plotX, plotY, plotW, plotH, 8);
  ctx.fill();
  ctx.strokeStyle = '#D6CEBE';
  ctx.lineWidth = 2;
  ctx.stroke();

  // Subtle horizontal gridlines
  ctx.strokeStyle = '#EFECE5';
  ctx.lineWidth = 1;
  for (let i = 1; i <= 4; i++) {
    const gy = plotY + (plotH * i) / 5;
    ctx.beginPath();
    ctx.moveTo(plotX, gy);
    ctx.lineTo(plotX + plotW, gy);
    ctx.stroke();
  }

  if (chapterNumber === 2) {
    // Nakamoto catch-up probability curve: P = (q/p)^z
    const qs = [
      { q: 0.1, color: '#14532D', label: 'q = 10% (Safe by 6 blocks)' },
      { q: 0.2, color: '#1E3A8A', label: 'q = 20% Hashpower' },
      { q: 0.3, color: '#991B1B', label: 'q = 30% Attacker Risk' },
    ];
    qs.forEach((series, sIdx) => {
      ctx.strokeStyle = series.color;
      ctx.lineWidth = 4;
      ctx.beginPath();
      for (let z = 1; z <= 12; z++) {
        const prob = Math.pow(series.q / (1 - series.q), z);
        const px = plotX + ((z - 1) / 11) * (plotW - 80) + 40;
        const py = plotY + plotH - 40 - prob * (plotH - 90);
        if (z === 1) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      }
      ctx.stroke();

      // Legend badge
      ctx.fillStyle = series.color;
      ctx.fillRect(plotX + plotW - 310, plotY + 30 + sIdx * 34, 22, 12);
      ctx.fillStyle = '#1C1917';
      ctx.font = 'bold 16px sans-serif';
      ctx.fillText(series.label, plotX + plotW - 278, plotY + 42 + sIdx * 34);
    });
    // Axis labels
    ctx.fillStyle = '#44403C';
    ctx.font = 'bold 17px sans-serif';
    ctx.fillText('Confirmations (z = 1 to 12 Blocks)', plotX + plotW / 2 - 140, plotY + plotH + 42);
    ctx.fillText('Double-Spend Probability P', plotX + 12, plotY + 30);
  } else if (chapterNumber === 3) {
    // AMM curve x * y = k
    ctx.strokeStyle = '#1E3A8A';
    ctx.lineWidth = 5;
    ctx.beginPath();
    for (let i = 0; i <= 60; i++) {
      const xVal = 0.2 + (i / 60) * 1.8;
      const yVal = 0.36 / xVal;
      const px = plotX + 50 + (xVal / 2.1) * (plotW - 100);
      const py = plotY + plotH - 40 - Math.min(1.0, yVal / 1.8) * (plotH - 80);
      if (i === 0) ctx.moveTo(px, py);
      else ctx.lineTo(px, py);
    }
    ctx.stroke();

    // Normal point vs Flash-loan distorted point
    const p1x = plotX + 50 + (0.6 / 2.1) * (plotW - 100);
    const p1y = plotY + plotH - 40 - (0.6 / 1.8) * (plotH - 80);
    const p2x = plotX + 50 + (1.7 / 2.1) * (plotW - 100);
    const p2y = plotY + plotH - 40 - ((0.36 / 1.7) / 1.8) * (plotH - 80);

    ctx.fillStyle = '#14532D';
    ctx.beginPath();
    ctx.arc(p1x, p1y, 11, 0, Math.PI * 2);
    ctx.fill();
    ctx.font = 'bold 16px sans-serif';
    ctx.fillText('Normal Equilibrium (x₀, y₀)', p1x + 18, p1y - 10);

    ctx.fillStyle = '#991B1B';
    ctx.beginPath();
    ctx.arc(p2x, p2y, 12, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillText('Flash-Loan Skewed State', p2x - 210, p2y - 18);

    ctx.fillStyle = '#44403C';
    ctx.fillText('Token X Reserves (ETH)', plotX + plotW / 2 - 90, plotY + plotH + 42);
    ctx.fillText('Token Y Reserves (USDC)', plotX + 16, plotY + 32);
  } else if (chapterNumber === 5) {
    // Elliptic dataset class bars
    const bars = [
      { label: 'Unknown / Unlabeled (157,205)', pct: 77.2, color: '#78716C' },
      { label: 'Confirmed Licit (42,019)', pct: 20.6, color: '#14532D' },
      { label: 'Confirmed Illicit (4,545)', pct: 2.2, color: '#991B1B' },
    ];
    bars.forEach((b, idx) => {
      const by = plotY + 60 + idx * 115;
      const bw = Math.max(24, (b.pct / 85) * (plotW - 160));
      ctx.fillStyle = '#1C1917';
      ctx.font = 'bold 18px sans-serif';
      ctx.fillText(`${b.label} — ${b.pct}%`, plotX + 45, by - 12);

      ctx.fillStyle = b.color;
      drawRoundedRect(ctx, plotX + 45, by, bw, 46, 6);
      ctx.fill();
    });
    ctx.fillStyle = '#44403C';
    ctx.font = 'bold 17px sans-serif';
    ctx.fillText('Percentage of 203,769 Total Bitcoin Transactions (Elliptic Benchmark)', plotX + 190, plotY + plotH + 42);
  } else if (chapterNumber === 7) {
    // Elliptic benchmark F1 bars
    const models = [
      { name: 'Logistic Regression', f1: 0.48, color: '#78716C' },
      { name: 'Vanilla GCN', f1: 0.63, color: '#1E3A8A' },
      { name: 'Skip-GCN (Graph)', f1: 0.72, color: '#1E3A8A' },
      { name: 'Random Forest (Local+1-Hop)', f1: 0.79, color: '#14532D' },
      { name: 'XGBoost Ensemble', f1: 0.81, color: '#14532D' },
    ];
    const barW = 110;
    const gap = (plotW - 140 - models.length * barW) / (models.length - 1);
    models.forEach((m, i) => {
      const bx = plotX + 70 + i * (barW + gap);
      const bh = m.f1 * (plotH - 110);
      const by = plotY + plotH - 45 - bh;
      ctx.fillStyle = m.color;
      drawRoundedRect(ctx, bx, by, barW, bh, 6);
      ctx.fill();

      ctx.fillStyle = '#1C1917';
      ctx.font = 'bold 18px monospace';
      ctx.fillText(m.f1.toFixed(2), bx + 32, by - 10);
      ctx.font = '14px sans-serif';
      ctx.fillText(m.name.split(' ')[0], bx + 8, plotY + plotH - 18);
    });
    ctx.fillStyle = '#44403C';
    ctx.font = 'bold 17px sans-serif';
    ctx.fillText('Illicit Class F1-Score Across Classifier Families', plotX + plotW / 2 - 190, plotY + plotH + 42);
  } else if (chapterNumber === 8) {
    // Autoencoder MSE distributions
    ctx.strokeStyle = '#14532D';
    ctx.lineWidth = 4;
    ctx.beginPath();
    for (let x = 0; x <= 100; x++) {
      const val = Math.exp(-Math.pow((x - 22) / 9, 2));
      const px = plotX + 40 + (x / 100) * (plotW - 80);
      const py = plotY + plotH - 40 - val * (plotH - 95);
      if (x === 0) ctx.moveTo(px, py);
      else ctx.lineTo(px, py);
    }
    ctx.stroke();

    ctx.strokeStyle = '#991B1B';
    ctx.lineWidth = 4;
    ctx.beginPath();
    for (let x = 0; x <= 100; x++) {
      const val = 0.65 * Math.exp(-Math.pow((x - 76) / 11, 2));
      const px = plotX + 40 + (x / 100) * (plotW - 80);
      const py = plotY + plotH - 40 - val * (plotH - 95);
      if (x === 0) ctx.moveTo(px, py);
      else ctx.lineTo(px, py);
    }
    ctx.stroke();

    // Threshold vertical dashed line
    const threshX = plotX + 40 + 0.52 * (plotW - 80);
    ctx.setLineDash([10, 8]);
    ctx.strokeStyle = '#1E3A8A';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(threshX, plotY + 25);
    ctx.lineTo(threshX, plotY + plotH - 40);
    ctx.stroke();
    ctx.setLineDash([]);

    ctx.fillStyle = '#14532D';
    ctx.font = 'bold 18px sans-serif';
    ctx.fillText('Normal Transactions (Low MSE)', plotX + 75, plotY + 55);
    ctx.fillStyle = '#991B1B';
    ctx.fillText('Anomalies (High Reconstruction Error)', plotX + plotW - 360, plotY + 125);
    ctx.fillStyle = '#1E3A8A';
    ctx.fillText('Alert Threshold τ', threshX + 12, plotY + 45);
    ctx.fillStyle = '#44403C';
    ctx.fillText('Autoencoder Reconstruction Error (MSE)', plotX + plotW / 2 - 160, plotY + plotH + 42);
  } else if (chapterNumber === 10) {
    // Mempool Defense Budget Bar
    const totalW = plotW - 100;
    const barY = plotY + 150;
    ctx.fillStyle = '#E6DFD1';
    drawRoundedRect(ctx, plotX + 50, barY, totalW, 74, 8);
    ctx.fill();

    const detectW = Math.max(48, totalW * 0.05);
    const counterW = Math.max(68, totalW * 0.08);

    ctx.fillStyle = '#1E3A8A';
    drawRoundedRect(ctx, plotX + 50, barY, detectW, 74, 6);
    ctx.fill();

    ctx.fillStyle = '#14532D';
    drawRoundedRect(ctx, plotX + 50 + detectW + 6, barY, counterW, 74, 6);
    ctx.fill();

    ctx.fillStyle = '#1C1917';
    ctx.font = 'bold 18px sans-serif';
    ctx.fillText('T_detect (~150 ms) + T_counter (~250 ms) = 400 ms Total Response', plotX + 50, barY - 26);
    ctx.fillStyle = '#57534E';
    ctx.font = '17px monospace';
    ctx.fillText('Remaining Safe Margin Before Block Finality: 11,600 ms (Ethereum 12,000 ms Slot)', plotX + 50, barY + 115);
    ctx.fillStyle = '#991B1B';
    ctx.font = 'bold 17px sans-serif';
    ctx.fillText('Block Confirmed (T_block = 12.0 s — Too Late to Revert)', plotX + totalW - 380, barY - 26);
  }

  return canvas.toDataURL('image/png');
}

export function dataUrlToUint8Array(dataUrl: string): Uint8Array {
  const base64 = dataUrl.split(',')[1] ?? '';
  const binary = atob(base64);
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i++) {
    bytes[i] = binary.charCodeAt(i);
  }
  return bytes;
}
