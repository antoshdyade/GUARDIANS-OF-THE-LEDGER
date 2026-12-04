import type { BookSection } from './bookTypes';

export const DEEP_DIVES_PART_2: Record<number, BookSection[]> = {
  6: [
    {
      id: 'ch6-s6',
      heading: '6.6 Hand-Worked Lab: Building an Isolation Tree & Computing LOF Step by Step',
      subsections: [
        {
          heading: 'Part A: Tracing an Isolation Tree Split by Split on 5 Transactions',
          body: `Suppose we observe 5 transactions measured by just one feature—\`Fee_Rate (sat/vB)\`:
* Four normal retail users: \`A = 18\`, \`B = 20\`, \`C = 21\`, \`D = 23\`.
* One panicked laundering sweep: \`E = 95\`.

Watch how **Isolation Forest** separates them using completely **random cut thresholds** between the minimum (\`18\`) and maximum (\`95\`):
1. **Split #1:** Algorithm picks a random threshold anywhere between 18 and 95—say, \`Fee <= 58\`.
   * Right branch (\`Fee > 58\`): Contains **ONLY \`E\` (95)**! Done! Path length $h(E) = \\mathbf{1}$ cut!
   * Left branch (\`Fee <= 58\`): Still contains \`{A=18, B=20, C=21, D=23}\`.
2. **Split #2 (Left Branch):** Now minimum is 18, maximum is 23. Random split picks \`Fee <= 20.5\`.
   * Left child: \`{A=18, B=20}\` (needs 1 more cut at 19 → $h(A)=3, h(B)=3$).
   * Right child: \`{C=21, D=23}\` (needs 1 more cut at 22 → $h(C)=3, h(D)=3$).

Notice what just happened: **without any fraud labels**, normal transactions averaged path length \`3.0\`, while anomaly \`E\` isolated cleanly at path length \`1.0\`! Averaged across 100 random trees, \`E\` reliably achieves the shortest path and highest anomaly score!`,
        },
        {
          heading: 'Part B: Understanding LOF Density Intuition Without Heavy Formulas',
          body: `Suppose normal downtown wallets sit roughly **0.2 units apart** from their 3 closest neighbors (so local density = $1 / 0.2 = 5.0$). Suddenly Wallet Z sits **2.0 units away** from those exact same downtown wallets (its local density = $1 / 2.0 = 0.5$). Dividing neighbors’ density by Wallet Z’s density yields $\\text{LOF}(Z) \\approx 5.0 / 0.5 = \\mathbf{10.0}$!
* Normal crowded points yield $\\text{LOF} \\approx 1.0$.
* Local outliers yield $\\text{LOF} \\gg 1.5$—allowing LOF to spot anomalies tailored to each cluster’s local crowd density.`,
        },
      ],
    },
    {
      id: 'ch6-s7',
      heading: '6.7 Benford’s Law Numerical Audit & Tuning Unsupervised Alert Thresholds',
      subsections: [
        {
          heading: 'Catching Fake Wash-Trading Volume Using Leading Digits Alone',
          body: `When people invent numbers casually out of thin air (*"Let’s make bots trade $5,000, $5,400, $6,200 today!"*), they distribute leading digits \`1–9\` evenly (~11% each). Yet genuine financial amounts naturally span orders of magnitude, causing digit **1** to appear **30.1%** of the time, **2** to appear **17.6%**, down to **9** at just **4.6%**.

Computing a **Chi-Square goodness-of-fit test** between an NFT collection’s leading-digit frequencies and Benford’s Law frequently exposes bot-inflated wash trading in under one second—using zero wallet identities!`,
        },
        {
          heading: 'How to Pick the Contamination Parameter Safely in Practice',
          body: `In \`scikit-learn\`, \`IsolationForest(contamination=0.03)\` asks: *"Roughly what fraction of transactions should be flagged as top alerts?"* Rather than guessing wildly, compliance teams work **from investigator budget backward**: if your security team can review **50 alerts per day** across 5,000 daily transfers, set alert threshold at the top **1.0%** (\`contamination = 0.01\`) and log raw continuous scores for quarterly back-testing.`,
        },
      ],
    },
  ],
  7: [
    {
      id: 'ch7-s6',
      heading: '7.6 Hand-Worked Lab: Computing Gini Impurity, Confusion Matrix & PR-AUC',
      subsections: [
        {
          heading: 'How a Decision Tree Chooses Its Best Split Rule',
          body: `Beginners often wonder: *How does a Decision Tree decide whether to split on \`Fee > 50\` or \`Amount > 1000\`?* It measures **Gini Impurity** ($G = 1 - p_{\\text{normal}}^2 - p_{\\text{fraud}}^2$):
* A **100% pure group** (all fraud or all honest) has $G = 1 - 1^2 - 0^2 = \\mathbf{0.00}$ (perfect!).
* A **50/50 confused mix** has $G = 1 - 0.5^2 - 0.5^2 = \\mathbf{0.50}$ (maximum confusion!).

Suppose a root node contains 10 transactions (5 normal, 5 fraud → $G = 0.50$).
* **Rule A (\`Fee > 50\`):** Left gets \`[5 normal, 1 fraud]\`, Right gets \`[0 normal, 4 fraud]\`. Weighted Gini drops dramatically from \`0.50\` to \`0.167\`!
* **Rule B (\`Hour > 12\`):** Left gets \`[3 normal, 2 fraud]\`, Right gets \`[2 normal, 3 fraud]\`. Weighted Gini barely moves (\`0.48\`).
The tree picks **Rule A (\`Fee > 50\`)** automatically because it delivers the largest drop in impurity!`,
        },
        {
          heading: 'Walking Through All Four Confusion Matrix Cells & Threshold Tuning',
          body: `Suppose your trained XGBoost model outputs risk scores between \`0.00\` and \`1.00\` on 100 test wallets (90 normal, 10 real phishing hubs). Where should an exchange set its **Alert Cutoff Threshold**?
* **Aggressive Cutoff (\`score >= 0.30\`):** Catches **9 of 10** real thieves (**90% Recall**!), yet mistakenly flags **15 innocent users** (**Precision = 9/24 = 37.5%**) — too many support tickets!
* **Balanced Cutoff (\`score >= 0.65\`):** Catches **8 of 10** real thieves (**80% Recall**), with only **2 false alarms** (**Precision = 8/10 = 80.0%, F1 = 0.80**) — sweet spot for compliance teams!
* **Ultra-Strict Cutoff (\`score >= 0.95\`):** Zero false alarms (**100% Precision**!), yet catches only **3 of 10** thieves (**30% Recall**) — too risky!

Plotting Precision vs. Recall across *every* cutoff from \`0.0\` to \`1.0\` produces the **PR-AUC Curve**, the single fairest scoreboard for imbalanced blockchain security.`,
        },
      ],
    },
    {
      id: 'ch7-s7',
      heading: '7.7 Chronological Splits & Reading a SHAP Waterfall Explanation',
      subsections: [
        {
          heading: 'Why Random Shuffling Breaks Real-World Deployment',
          body: `If two transactions belong to the exact same peel chain occurring 12 seconds apart inside Elliptic Time Step #18, random 80/20 shuffling puts Transaction A in the Training Set and Transaction B in the Test Set—artificially inflating accuracy! Always split chronologically (train on steps \`1..34\`, validate on \`35..40\`, test on \`41..49\`) so your metrics reflect real future-block performance.`,
        },
        {
          heading: 'Decoding SHAP Force Values in Plain Bank Compliance English',
          body: `Suppose our XGBoost model flags Wallet \`0x99A\` with risk probability **89%**, starting from a baseline prior rate of **2%**:
* \`1-Hop Known Phisher Link = 1\`: **+48%** risk contribution
* \`90-Second Outflow Ratio = 0.99\`: **+27%** risk contribution
* \`Priority Gas Tip Z-Score = +4.1\`: **+12%** risk contribution
Notice those contributions add cleanly: \`2% + 48% + 27% + 12% = 89%\`! Regulators and judges trust **SHAP** because analysts can print that exact transparent breakdown inside an official Suspicious Activity Report (SAR).`,
        },
      ],
    },
  ],
  8: [
    {
      id: 'ch8-s6',
      heading: '8.6 Hand-Worked Lab: Tracing One Forward Pass & Autoencoder Anomaly Scoring',
      subsections: [
        {
          heading: 'Step-by-Step Arithmetic Inside a 2-Input Neural Network',
          body: `Let us compute an exact forward pass by hand so deep learning stops feeling like magic:
* **Inputs:** Standardized \`Fee_Z = 2.0\`, \`FanIn_Z = 1.5\`.
* **Hidden Neuron 1 Weights:** \`w1 = 0.8, w2 = 0.6, bias b = -0.5\`.
  * Weighted sum $z_1 = (2.0 \\times 0.8) + (1.5 \\times 0.6) - 0.5 = 1.6 + 0.9 - 0.5 = \\mathbf{2.0}$.
  * ReLU activation: $\\max(0, 2.0) = \\mathbf{2.0}$.
* **Hidden Neuron 2 Weights:** \`w1 = -1.0, w2 = 0.5, bias b = 0.0\`.
  * Weighted sum $z_2 = (2.0 \\times -1.0) + (1.5 \\times 0.5) + 0 = -2.0 + 0.75 = \\mathbf{-1.25}$.
  * ReLU activation: $\\max(0, -1.25) = \\mathbf{0.0}$ (shut off cleanly!).

That is literally all a neural layer does—repeated matrix multiplications followed by simple \`max(0, z)\` switches! Inside an Autoencoder, chaining an Encoder and Decoder reconstructs normal inputs within MSE \`< 0.05\`, while unseen flash-loan patterns blow past \`1.50+\`.`,
        },
        {
          heading: 'Choosing Between Isolation Forest, XGBoost, and Autoencoders in Practice',
          body: `Beginners often ask *"Which model should I deploy first?"* Follow this proven engineering ladder:
1. **Start With Statistical Guardrails + Isolation Forest (Day 1):** Needs zero fraud labels, trains in seconds, catches blatant statistical outliers immediately.
2. **Add XGBoost / Random Forest (Once You Collect 200+ Verified Labels):** Paired with 1-hop neighborhood stats and SHAP, tree ensembles usually deliver highest tabular F1 per dollar.
3. **Add Autoencoders & Sequence LSTMs (Week 2+):** Uncovers subtle multi-feature behavioral shifts and time-burst patterns unseen in historical labels.`,
        },
      ],
    },
    {
      id: 'ch8-s7',
      heading: '8.7 Intuition for Gradient Descent & Transformer Sequence Attention',
      subsections: [
        {
          heading: 'Blindfolded Mountain Hiker Intuition for Training Neural Weights',
          body: `How does a neural network automatically discover good weights like \`w1 = 0.8\`? Imagine standing blindfolded on a foggy mountain valley where **altitude equals Prediction Error (Loss)**. You feel the ground slope beneath your boots (the **gradient**): if the hill slopes down to your left, you take a modest step (**learning rate**) left! Repeating that small downhill step across thousands of mini-batches guides neural weights smoothly into the low valley where Autoencoders reconstruct honest transfers effortlessly.`,
        },
        {
          heading: 'Why Self-Attention Spots Camouflaged Sleeper Wallets',
          body: `Older RNN/LSTM models sometimes forgot suspicious funding transactions if a criminal paused quietly for 100 normal decoy transfers before cashing out. **Transformers** compare *every* historical event in a wallet’s timeline simultaneously through **Self-Attention weights**—directly linking Transaction #2 (*"funded by stolen mixer"*) to Transaction #104 (*"sudden cash-out deposit"*) across arbitrarily long gaps!`,
        },
      ],
    },
  ],
  9: [
    {
      id: 'ch9-s6',
      heading: '9.6 Hand-Worked Lab: Two Rounds of GNN Message Passing on 4 Wallets',
      subsections: [
        {
          heading: 'Watching Suspect Taint Propagate Across Hops Numerically',
          body: `Suppose 4 wallets form a tiny line: \`W1 — W2 — W3 — W4\`. Each wallet starts with just 1 scalar "suspicion feature":
* \`W1 = 10.0\` (known darknet mixer!), \`W2 = 0.0\`, \`W3 = 0.0\`, \`W4 = 0.0\`.

Watch simple **mean neighborhood message passing (with self-loops)** across two GNN layers:
* **After Layer 1 (1-Hop Neighborhood):**
  * \`W2\` averages itself (\`0\`), \`W1\` (\`10\`), and \`W3\` (\`0\`) → \`(0 + 10 + 0) / 3 = 3.33\`!
  * \`W3\` averages itself (\`0\`), \`W2\` (\`0\`), and \`W4\` (\`0\`) → \`0.00\` (taint has not reached hop 2 yet!).
* **After Layer 2 (2-Hop Neighborhood):**
  * Now \`W3\` reads \`W2\`’s updated vector (\`3.33\`) → \`W3\` updates to \`(0 + 3.33 + 0) / 3 = 1.11\`!

With **zero handcrafted 1-hop or 2-hop SQL queries**, stacking just 2 GNN layers automatically propagated risk signals across multi-hop intermediary mule wallets!`,
        },
        {
          heading: 'Visualizing Persistent Homology Betti Numbers (β₀ and β₁) Simply',
          body: `Imagine 4 wallet dots sitting at the corners of a square, and draw lines connecting dots closer than distance $r$:
* At tiny radius $r = 0.1$: 4 isolated islands → **$\\beta_0 = 4$ components, $\\beta_1 = 0$ loops**.
* At radius $r = 1.0$: top, bottom, left, and right edges link into a closed square ring! → **$\\beta_0 = 1$ connected ring, $\\beta_1 = 1$ closed loop!**
* At radius $r = 1.5$: diagonal connections fill in the square completely → loop disappears (**$\\beta_1 = 0$**).

In **BitcoinHeist** (Akcora et al., 2020), tracking how long islands ($\\beta_0$) and circular loops ($\\beta_1$) persist gives topological detectors superhuman sensitivity to wash-trading rings and ransomware payout trees!`,
        },
      ],
    },
    {
      id: 'ch9-s7',
      heading: '9.7 Over-Smoothing, Heterophily & Practical Model Selection Guide',
      subsections: [
        {
          heading: 'Why Stacking 10 GNN Layers Makes Every Wallet Look Identical',
          body: `Beginners often assume *"If 2 GNN layers work well, 12 GNN layers must be 6× smarter!"* In reality, repeatedly averaging neighbors 12 times blends every wallet in the city together until rich and poor, thief and coffee shop all converge to the exact same blurry gray average (**Over-Smoothing**)!

Meanwhile, standard social-network GNNs assume **Homophily** (*friends look like friends*). Fraud graphs display **Heterophily**: a phishing scammer interacts mostly with *honest victims* who do NOT share criminal intent! That is why **Skip-GCN** (adding residual skip connections preserving a wallet’s own original features) and **Graph Attention Networks (GAT)** (down-weighting noisy spam neighbors while spotlighting high-value suspect links) consistently beat vanilla GCNs on blockchain benchmarks.`,
        },
      ],
    },
  ],
  10: [
    {
      id: 'ch10-s6',
      heading: '10.6 Student Capstone Blueprint: Launching Your Own Blockchain Anomaly Detector',
      subsections: [
        {
          heading: 'A 4-Week Roadmap for Final-Year Projects & Research Papers',
          body: `If you are an undergraduate or postgraduate student inspired by this book to build your own final-year project or publish your first IEEE/ACM conference paper, follow this proven 4-week roadmap:
1. **Week 1 — Pick a Clean Public Benchmark:** Download **Elliptic** (Bitcoin AML, 203k txs) or **XBlock-ETH** (Ethereum phishing) from Kaggle/GitHub. Never waste 3 weeks scraping raw nodes from scratch first!
2. **Week 2 — Enforce Strict Chronological Splitting & Baselines:** Split early timestamps for training and late timestamps for testing. Run **Appendix B**’s Z-Score, Isolation Forest, and Random Forest baselines first and record **Illicit Precision, Recall, F1, and PR-AUC** (never raw Accuracy!).
3. **Week 3 — Add Domain Innovation:** Engineer temporal burst ratios, test **SMOTE / Cost-Weighting / Focal Loss**, or upgrade to **PyTorch Geometric (Skip-GCN / GAT)** to beat your tabular baseline.
4. **Week 4 — Add Explainability (SHAP) & Publish Reproducibly:** Plot SHAP waterfall charts showing *why* top illicit wallets scored high, package your code on GitHub, and write your paper following clear Problem → Method → Results structure!`,
        },
      ],
    },
    {
      id: 'ch10-s7',
      heading: '10.7 Production Architecture & Responsible Ethics Checklist',
      subsections: [
        {
          heading: 'Operating Low-Latency Defenses Without Harming Honest Users',
          body: `Deploying anomaly detection on live blockchains carries serious real-world consequences: falsely freezing an innocent hospital’s payroll wallet or a small student’s savings account can cause severe harm! World-class teams combine **fast sub-second heuristics + ML risk tiers**:
* **Tier 1 (Soft Risk 0.30–0.65):** Silent logging + extra monitoring—never freeze funds automatically.
* **Tier 2 (Elevated Risk 0.65–0.85):** Temporary withdrawal delay + human compliance review using SHAP explanations.
* **Tier 3 (Confirmed Exploit Pattern > 0.90):** Automated circuit-breaker pause on DeFi vault withdrawals (saving protocol liquidity within milliseconds, as demonstrated by modern mempool defense engines).

Always remember: AI models provide **probabilistic risk evidence**, never infallible legal verdicts. Transparent audit trails, appeals channels, and strict privacy-preserving federated learning ensure open ledgers remain both safe *and* fair for billions of everyday users worldwide.`,
        },
      ],
    },
  ],
};
