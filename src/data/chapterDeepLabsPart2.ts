import type { BookSection } from './bookTypes';

export const DEEP_LABS_PART_2: Record<number, BookSection[]> = {
  7: [
    {
      id: 'ch7-s11',
      heading: '7.11 Synthesis Lab: Step-by-Step PR-AUC Computation & Interpreting Tree Splits',
      subsections: [
        {
          heading: 'Why Precision-Recall AUC (PR-AUC) Beats ROC-AUC on 99:1 Fraud Streams',
          body: [
            'Beginners often submit homework using **ROC-AUC** (*True Positive Rate vs. False Positive Rate*) and celebrate scoring `0.97 ROC-AUC`! Why can `0.97 ROC-AUC` still fail horribly in real-world blockchain compliance?',
            'Look at the denominator of **False Positive Rate (FPR)** = `FP / (FP + TN)`! When a blockchain stream holds **99,000 Normal Transactions** and **1,000 Scam Transactions**:',
            '* Suppose a sloppy detector catches 900 scams (`TPR = 90%`) while falsely accusing **2,000 innocent users** (`FP = 2,000`)!',
            '* Under ROC-AUC, `FPR = 2,000 / 99,000 = 2.0%`—tiny! ROC-AUC smiles happily and reports **0.96+!**',
            '* Under **Precision-Recall AUC**, `Precision = 900 / (900 + 2,000) = 31.0%`! Two out of every three alerts wasted analyst time accusing innocent citizens—exposing immediately why **PR-AUC** is the gold-standard metric across IEEE, ACM, and Springer blockchain security papers!'
          ].join('\n\n'),
        },
        {
          heading: 'Tracing One Gradient Boosting Residual Update With Simple Arithmetic',
          body: [
            'How does **XGBoost** correct mistakes step by step? Let us trace three training rows (`true_label = 1` for Phisher, `0` for Honest) in plain intuitive steps:',
            '1. **Initial Guess (Tree 0):** Every transaction starts with the baseline dataset prior probability, say `0.10` (`10%` fraud chance).',
            '2. **Measure Residual Errors:** On Phisher Row #1 (`true = 1.0`), error is `1.0 - 0.10 = +0.90` (*"Predict higher!"*). On Honest Row #2 (`true = 0.0`), error is `0.0 - 0.10 = -0.10` (*"Predict slightly lower!"*).',
            '3. **Tree 1 Fits Those Residuals:** Tree 1 searches for rules (e.g., `FanIn > 20 AND Lifespan < 2h`) that group big positive `+0.90` residuals together, nudging Phisher Row #1’s score upward toward `0.38` via a cautious `learning_rate = 0.1` step.',
            '4. **Repeat 300 Times:** Each tiny sequential tree trims leftover mistakes until probabilities calibrate crisply onto hard borderline fraud hubs!'
          ].join('\n\n'),
        },
      ],
    },
  ],
  8: [
    {
      id: 'ch8-s11',
      heading: '8.11 Synthesis Lab: Building Intuition for Latent Spaces, Dropout & Opcode Bi-LSTMs',
      subsections: [
        {
          heading: 'Why Autoencoders Spot Brand-New Zero-Day Exploits Without Prior Examples',
          body: [
            'Supervised classifiers like XGBoost are extraordinary at catching *yesterday’s* documented scams—yet suppose tomorrow morning a hacker invents a brand-new cross-chain flash-loan bug never before seen in any training CSV! Because XGBoost never learned a "Zero-Day Exploit" branch, its probability output may sit passively low.',
            'Watch why an **Autoencoder trained solely on Normal Commerce** succeeds where supervised labels blindside you:',
            '* Normal commerce traces follow tight structural grooves inside 16-dimensional feature space (bounded gas ratios, familiar router interactions, balanced inflows/outflows). The Autoencoder’s 4-neuron bottleneck becomes an expert compressor of *normal grammar*.',
            '* Tomorrow’s brand-new exploit breaks multiple normal relationships simultaneously (`18M Gas + 45 internal flash loops + $40M single-block reserve swing`). When pushed through the Autoencoder’s compressed 4-neuron bottleneck, reconstruction collapses—producing a massive **Mean Squared Error spike (`MSE = 3.8 vs. normal 0.06`)** on Day 1 with **zero exploit labels required**!'
          ].join('\n\n'),
        },
        {
          heading: 'Preventing Neural Overfitting With Dropout & Early Stopping',
          body: [
            'Deep neural networks contain thousands of weights—making it dangerously easy to memorize small training sets (`100% Train accuracy, 52% Test accuracy`). Beginners protect models cleanly with two zero-effort habits:',
            '1. **Dropout (`p = 0.2–0.3`):** During training, randomly switches off 20%–30% of hidden neurons on every batch—forcing the network never to rely blindly on one brittle weight path (just like cross-training multiple detectives instead of relying on one star employee!).',
            '2. **Early Stopping (`patience = 10`):** Evaluates Validation MSE/Loss after every epoch and freezes training automatically the moment Validation score stops improving, restoring the cleanest generalizing weights.'
          ].join('\n\n'),
        },
      ],
    },
  ],
  9: [
    {
      id: 'ch9-s11',
      heading: '9.11 Synthesis Lab: Step-by-Step Attention Weights & Chainlet TDA Motif Counting',
      subsections: [
        {
          heading: 'Hand-Calculated Graph Attention (GAT) Example on One Victim-Exchange Hub',
          body: [
            'Suppose **Suspect Wallet S** interacted with just two counterparties today:',
            '* **Neighbor 1 (Honest Giant Exchange Coinbase):** Has 1,000,000 edges; sent S a normal $200 transfer (`Feature = 0.1`).',
            '* **Neighbor 2 (Newly Compromised Phishing Contract P):** Created 12 minutes ago; transferred $95,000 at 300 Gwei (`Feature = 9.8`).',
            'Watch the difference between **Vanilla GCN** vs. **Graph Attention Network (GAT)**:',
            '* **Vanilla GCN (Fixed Degree Averaging):** Treats Neighbor 1 and Neighbor 2 roughly symmetrically (`0.5 × 0.1 + 0.5 × 9.8 = 4.95`), diluting the danger whenever dozens of ordinary spam edges also touch S!',
            '* **GAT (Learned Edge Attention $\\alpha_{ij}$):** Inspecting both edge attributes and sender-receiver incompatibility assigns **$\\alpha_{S,1} = 0.05$** to routine Coinbase and **$\\alpha_{S,2} = 0.95$** to Phishing Contract P! Now updated embedding computes `0.05(0.1) + 0.95(9.8) = 9.32`—preserving near-100% forensic alarm strength even amidst massive noisy hubs!'
          ].join('\n\n'),
        },
        {
          heading: 'Decoding BitcoinHeist Chainlets (k-In, m-Out Motifs) Without Topology PhDs',
          body: [
            'In **Akcora et al. (2020)** (*BitcoinHeist*), researchers achieved impressive ransomware detection across 24 malware families without heavyweight neural nets simply by counting **Chainlets**—tiny transaction blueprints written as **$C_{i \\to o}$** (`i = number of inputs, o = number of outputs`):',
            '* **$C_{1 \\to 2}$:** Classic everyday retail payment + 1 change output.',
            '* **$C_{20 \\to 1}$:** Consolidation sweep gathering 20 small victim extortion payments into one criminal collector!',
            '* **$C_{1 \\to 12}$:** Affiliate payout fan-out splitting ransom loot across multiple mule accounts!',
            'Counting how many $C_{20 \\to 1}$ and $C_{1 \\to 12}$ chainlets surround an address over 24 hours—combined with Persistent Homology Betti shapes—turns raw Bitcoin geometry into clean, interpretable tabular columns ready for Random Forests!'
          ].join('\n\n'),
        },
      ],
    },
  ],
  10: [
    {
      id: 'ch10-s11',
      heading: '10.11 Synthesis Lab: Complete End-to-End Capstone Checklist & Real-World Governance',
      subsections: [
        {
          heading: 'From Classroom Notebook to Amazon-Ready Knowledge & Open-Source Impact',
          body: [
            'As you conclude this 10-chapter journey from zero blockchain vocabulary to Graph Neural Networks and real-time mempool defense, verify that you can confidently explain and execute all **Five Pillars of Blockchain Anomaly Guardianship**:',
            '1. **Protocol Literacy (Part I):** Explaining UTXO change vs. Account nonces, SHA-256 avalanche linking, Proof-of-Work vs. Proof-of-Stake slashing finality, and AMM $x \\cdot y = k$ flash-loan price distortion.',
            '2. **Threat Taxonomy & Graph Engineering (Part II):** Distinguishing phishing star hubs, peel-chain staircases, Smart Ponzis, and wash-trading rings while extracting zero-leakage temporal graph snapshots.',
            '3. **Unsupervised & Supervised ML (Chapters 6–7):** Combining Z-Scores, Mahalanobis distance, Isolation Forest, LOF, Random Forest, XGBoost, SMOTE, and TreeSHAP evaluated honestly via **PR-AUC**.',
            '4. **Deep & Topological AI (Chapters 8–9):** Applying Autoencoder reconstruction errors, trans2vec weighted random walks, Skip-GCN, GAT attention weights, EvolveGCN, and TDA Chainlets.',
            '5. **Real-Time Defense & Ethics (Chapter 10):** Architecting sub-200ms mempool guardrails backed by tiered human compliance review, cross-chain invariants, ZKP privacy compliance, and fair due process.'
          ].join('\n\n'),
        },
        {
          heading: 'Final Capstone Milestone: Reproducing Your First Benchmark Experiment',
          body: [
            'Do not stop at reading! Open **Appendix B** (or copy `detect_blockchain_anomalies.py` from the **Code Section**) into free Google Colab today, run the end-to-end Z-Score vs. Isolation Forest vs. LOF benchmark, and challenge yourself with the five student exercises. Within a single weekend, you will move from *zero prior experience* to holding a working, reproducible blockchain security detector portfolio!'
          ].join('\n\n'),
        },
      ],
    },
  ],
};
