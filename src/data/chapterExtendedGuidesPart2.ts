import type { BookSection } from './bookTypes';

export const EXTENDED_GUIDES_PART_2: Record<number, BookSection[]> = {
  6: [
    {
      id: 'ch6-s10',
      heading: '6.10 Applied Lab: Step-by-Step Mahalanobis Distance, PCA Outliers & PU Calibration',
      subsections: [
        {
          heading: 'Why Correlated Features Fool Simple Boxes—and How Ellipses (Mahalanobis Distance) Fix It',
          body: [
            'Suppose normal Ethereum transactions exhibit a natural relationship: **tiny $10 swaps use modest 21,000–120,000 Gas**, while **complex $500,000 multi-pool DAO executions use 600,000–1,200,000 Gas**. Now watch a suspicious bot submit a **$0.01 transaction consuming 1,200,000 Gas**!',
            'Notice why two independent 1D Z-Score rulers fail here: `$0.01` lies right inside the low end of normal amounts, and `1,200,000 Gas` lies inside the high end of normal Gas—neither column looks insane on its own! Yet plotted together on a 2D scatter graph where normal points trace an upward diagonal oval, `($0.01, 1.2M Gas)` sits **miles away off the diagonal trend**!',
            '**Mahalanobis Distance** (used early in Bitcoin anomaly detection by **Pham & Lee, 2016**) measures distance taking feature **correlation (covariance)** into account—drawing a tilted oval (*ellipsoid*) hugged tightly around the diagonal cloud so off-diagonal weird combinations trigger bright outlier alerts immediately!'
          ].join('\n\n'),
        },
        {
          heading: 'How to Evaluate an Unsupervised Detector When 95% of Your Blockchain Has Zero Labels',
          body: [
            'Freshers often feel stuck: *"Wait—if Isolation Forest is unsupervised and my real exchange logs don’t have labels yet, how do I verify it actually works before turning on alerts?"*',
            'Professional teams combine **Three Label-Light Validation Strategies**:',
            '1. **Public Benchmark Back-Testing:** Validate your exact unsupervised pipeline (ignoring labels during `fit()`) on labeled public datasets like **Elliptic** or **BitcoinHeist**, checking how many hidden illicit nodes land in your top 2% highest anomaly scores (**Precision@K** & **Recall@K**)!',
            '2. **Synthetic Exploit Injection ("Red-Team Spikes"):** Take 10,000 real normal transactions and inject 50 realistic simulated peel chains, sandwich brackets, or flash-loan gas spikes—confirming your detector ranks **45+ of 50** injected attacks inside the top 1% queue.',
            '3. **Top-50 Human Spot Audits:** Have a compliance analyst manually inspect the top 50 transactions flagged by your script on a block explorer (`mempool.space` or `etherscan.io`) and track how many genuinely represent bots, mixers, or spam.'
          ].join('\n\n'),
        },
      ],
    },
  ],
  7: [
    {
      id: 'ch7-s10',
      heading: '7.10 Applied Lab: Cost-Matrix ROI, Probability Calibration & Multi-Model Blending',
      subsections: [
        {
          heading: 'Calculating Financial Return on Investment (ROI) for Optimal Alert Cutoffs',
          body: [
            'In textbook classrooms, students often assume threshold `0.50` is sacred. In real-world financial security, **threshold selection is a pure dollar-and-time business calculation**!',
            'Suppose every **Missed Hack / Laundering Escape (False Negative)** costs an exchange **$25,000** in regulatory fines and stolen funds, whereas investigating one **False Alarm (False Positive)** takes a human analyst 15 minutes costing **$15** in labor.',
            'Because missing one true positive hurts **1,667× worse** than checking one false alarm, maximizing F1-Score symmetrically can actually lose money! Instead, analysts compute **Expected Cost Across Cutoffs** (say `0.25, 0.45, 0.65, 0.85`):',
            '* At cutoff `0.35`: Catches 94% of fraud (saving $2.35M in losses) while costing only $4,500 in extra analyst review hours—delivering optimal net protection!',
            'To make threshold comparisons meaningful across XGBoost, Random Forest, and Neural Nets, always check **Probability Calibration (Platt Scaling / Isotonic Regression)**: a well-calibrated model’s `0.70` risk score means that out of 100 wallets scored near `0.70`, roughly **70 are genuinely illicit**.'
          ].join('\n\n'),
        },
        {
          heading: 'Step-by-Step Comparison: Logistic Regression vs. Random Forest vs. XGBoost on Elliptic',
          body: [
            'Let us summarize exact empirical insights from **Weber et al. (2019)**, **Alarab et al. (2020b)**, and **Vassallo et al. (2021)** so beginners see *why* each supervised algorithm performs differently on Bitcoin AML:',
            '1. **Logistic Regression (Baseline F1 ~0.46–0.51):** Fast and transparent, yet struggles because criminal transactions hide inside **non-linear pockets** (e.g., *medium amount + ultra-fast forwarding + odd input ratio*), which a single straight hyperplane cannot carve cleanly.',
            '2. **Random Forest (F1 ~0.78–0.80):** Stacks hundreds of deep parallel decision trees, isolating irregular rectangular fraud pockets cleanly with minimal hyperparameter sensitivity—making it the **safest first supervised baseline** for beginners!',
            '3. **XGBoost / LightGBM (F1 ~0.80–0.83):** Improves further by correcting hard misclassified darknet/ransomware edge cases sequentially, though requires careful `max_depth` and `scale_pos_weight` control plus early stopping to prevent overfitting earlier bull-market periods.'
          ].join('\n\n'),
        },
      ],
    },
  ],
  8: [
    {
      id: 'ch8-s10',
      heading: '8.10 Applied Lab: Contrasting Network Embeddings (DeepWalk vs. Node2Vec vs. trans2vec)',
      subsections: [
        {
          heading: 'How Random-Walk Graph Embeddings Turn Messy Wallets Into Neat Excel Rows',
          body: [
            'Chapter 8.4 introduced three influential graph-embedding algorithms that revolutionized Ethereum phishing detection (**Wu et al., 2020**). Beginners often confuse how **DeepWalk**, **Node2Vec**, and **trans2vec** actually walk across a blockchain corkboard:',
            '* **DeepWalk (Blind Drunk Tourist):** Starts at Wallet A and picks any connected neighbor completely at random (equal coin flip whether the edge moved **$10,000,000 yesterday** or **$0.001 four years ago**!). Records the sequence of visited wallets like words in a sentence (`W_A → W_B → W_C`), then runs Word2Vec Skip-Gram so wallets sharing similar neighborhood sentences get close vector coordinates!',
            '* **Node2Vec (Adjustable Explorer with `p` and `q` Knobs):** Adds two smart steering knobs: setting Return Parameter `p` low encourages tight **local community clustering** (BFS—spot tight wash-trading cliques), whereas setting In-Out Parameter `q` low encourages **long structural exploration** (DFS—recognizing *"Hey, Wallet X acts just like an Exchange Router even though it lives across town!"*).',
            '* **trans2vec (Domain-Aware Financial Detective):** Specifically engineered for blockchains by **Wu et al. (2020)**! Instead of ignoring amounts and dates, trans2vec assigns higher walk transition probabilities to **larger dollar transfers** and **more recent timestamps**—causing random walks to trace genuine high-value laundering trails rather than getting sidetracked by penny dust spam!'
          ].join('\n\n'),
        },
        {
          heading: 'Measuring Success: Reconstruction Separation & Temporal Embedding Stability',
          body: [
            'When building Autoencoder or Sequence LSTM detectors on Ethereum or Bitcoin, avoid judging training solely by declining Training Loss! Always plot two validation diagnostics at the end of every epoch:',
            '1. **Validation MSE Histogram (Normal vs. Held-Out Known Scams):** Verify two cleanly separated peaks (normal commerce clustered near `MSE = 0.02–0.15`; held-out exploits stretched cleanly above `MSE = 0.80+`).',
            '2. **Latency Budget Benchmark:** Ensure per-batch forward-pass inference stays below **5–20 milliseconds** on CPU/GPU so alerts finish comfortably inside Ethereum’s 12-second block production rhythm.'
          ].join('\n\n'),
        },
      ],
    },
  ],
  9: [
    {
      id: 'ch9-s10',
      heading: '9.10 Applied Lab: Subgraph Sampling, Heterogeneous Attention & Explainable GNNs',
      subsections: [
        {
          heading: 'Why Heterogeneous GNNs Outperform Homogeneous GNNs on Ethereum DeFi Graphs',
          body: [
            'Suppose we draw a naive single-color blockchain graph where every node is just a generic dot. Suddenly **Alice’s Personal Wallet**, **Uniswap V3 Swap Pool Contract**, and **Tether (USDT) Mint Contract** all look indistinguishable at the node-type level!',
            'In **Heterogeneous Graph Transformer (Yu et al., 2022)** and modern DeFi security GNNs, nodes carry explicit **Entity Types** (`EOA`, `LiquidityPool`, `TokenContract`, `Mixer`) and edges carry **Action Semantics** (`ETH_Transfer`, `ERC20_Approve`, `Contract_Call`, `Mint`).',
            'Why does this dramatically reduce false alarms? Because a legitimate Uniswap liquidity pool naturally receives **50,000 incoming swaps per week** from strangers (`High In-Degree`), whereas an **EOA Phishing Collector** exhibiting that exact same star-shaped high In-Degree over 48 hours without being a verified DEX contract immediately lights up as suspicious!'
          ].join('\n\n'),
        },
        {
          heading: 'Explaining Flagged GNN Alerts With GNNExplainer Subgraphs',
          body: [
            'Compliance investigators rarely trust a GNN that merely whispers *"Wallet 0x77F is 92% suspicious."* **GNNExplainer** identifies the **minimal 5-to-12-edge critical subgraph** and top 3 node attributes responsible for triggering that exact prediction! Visualized side by side, an analyst immediately sees the exact 2-hop trail linking a sanctioned mixer through two fast mule hops straight into Wallet `0x77F`—making GNN outputs just as auditable in courtrooms as TreeSHAP!'
          ].join('\n\n'),
        },
      ],
    },
  ],
  10: [
    {
      id: 'ch10-s10',
      heading: '10.10 Applied Lab: Multi-Layer Defense Blueprint, LLMs & Post-2026 Research Horizons',
      subsections: [
        {
          heading: 'Putting All 10 Chapters Together: The 4-Layer "Defense-in-Depth" Stack',
          body: [
            'No single machine learning model—not even the deepest Graph Neural Network—solves every blockchain threat alone! Mature 2026 security platforms (**Chainalysis, CertiK, Forta, Blockaid, Hypernative**) weave four complementary layers drawn directly from Parts I–IV of this book:',
            '1. **Layer 1 — Pre-Execution Simulation & Bytecode Screening (Chapters 3 & 8):** Before a user clicks "Confirm" in their wallet or a contract goes live, run fast EVM fork simulations and opcode scanners to catch honey-pot traps, unlimited approval phishers, and reentrancy bugs.',
            '2. **Layer 2 — Sub-Second Mempool Invariant Guardrails (Chapters 2, 6 & 10):** Watch unconfirmed mempool gossip for sudden flash-loan pool distortions (`>30%` price shift), abnormal gas bids (`>10×` median tip), or bridge conservation violations—triggering emergency pause circuit breakers in **< 200 ms** before hackers finalize blocks!',
            '3. **Layer 3 — Near-Real-Time Tabular + GNN Triage (Chapters 5, 7 & 9):** Every 5 minutes, score newly active wallets using engineered temporal features paired with **XGBoost + Skip-GCN / GAT** plus **TreeSHAP / GNNExplainer** risk cards.',
            '4. **Layer 4 — Cross-Chain Forensics, TDA & Human Compliance Review (Chapters 4 & 9–10):** Trace multi-week peel chains, Tornado Cash timing leaks, and cross-chain bridge hops while keeping human investigators and fair appeals firmly in control.'
          ].join('\n\n'),
        },
        {
          heading: 'Where AI Guardians Go Next: Autonomous Auditing Agents & Zero-Knowledge Compliance',
          body: [
            'Looking ahead from 2026 to 2030, two exciting research frontiers invite the next generation of student contributors:',
            '* **Multi-Agent LLM + Formal Verification Auditors:** Pairing Large Language Models with symbolic execution (`Oyente`, `Mythril`, `Slither`) and fuzz testing so autonomous agents draft formal mathematical security invariants, discover subtle business-logic flaws, and patch smart contracts *before* deployment.',
            '* **Zero-Knowledge Proofs of Clean Source (Privacy Pools):** Allowing honest citizens to prove mathematically via ZKPs (*"My deposit came from a verified compliant subset, NOT from last week’s North Korean bridge hack"*) without leaking their salary or grocery purchases to strangers—harmonizing financial privacy and public-safety accountability at last!'
          ].join('\n\n'),
        },
      ],
    },
  ],
};
