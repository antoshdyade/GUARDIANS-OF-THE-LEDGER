import type { BookSection } from './bookTypes';

export const EXPANSION_PART_2: Record<number, BookSection[]> = {
  6: [
    {
      id: 'ch6-s8',
      heading: '6.8 Deep-Dive Comparison: Distance vs. Density vs. Tree Isolation vs. Boundary Models',
      subsections: [
        {
          heading: 'When Each Unsupervised Algorithm Shines—and When It Fails',
          body: `Beginners often wonder why Chapter 6 teaches *five* different unsupervised anomaly detectors (Z-Score, IQR, k-Means, LOF, Isolation Forest, One-Class SVM) instead of just picking one winner! The secret is that **different shapes of criminal behavior fool different geometric assumptions**:

* **Z-Score Fails on Multi-Feature Combinations:** Suppose normal transactions have either \`(Small Amount, Small Fee)\` OR \`(Large Exchange Cold-Storage Batch, Normal Fee)\`. A tiny $5 transfer paying an absurd **$400 urgent Gas Fee** sits nicely inside normal 1D range for Amount *and* barely nudges 1D Fee—yet sitting together in 2D space it screams *bot malfunction or panic escape*! Multivariate Isolation Forest and LOF catch 2D/10D corner combinations effortlessly.
* **k-Means Gets Pulled Off-Center by Whales:** Remember how one billionaire walking into a coffee shop shifts the *average* net worth of every customer inside? Classic **k-Means** centroids suffer identical distortion from whale transactions—which is why **Monamo et al. (2016)** proved **Trimmed k-Means** (dropping the wildest 1–5% while fitting clusters) doubles robustness on Bitcoin!
* **LOF Beats Global Isolation When Density Varies:** Imagine Ethereum **DEX Arbitrage Bots** clustering tightly at 500 txs/hour while **Retail Savers** cluster loosely at 2 txs/month. A single global threshold flags every quiet saver or ignores subtle bot outliers; **LOF** adapts locally to each neighborhood’s density!
* **Isolation Forest Wins on Big High-Dimensional Tables:** Unlike LOF (which requires expensive $O(N^2)$ neighbor-distance lookups on 1,000,000 transactions), **Isolation Forest** runs in fast linear-ish $O(t \\cdot \\psi \\log \\psi)$ time and handles 100+ features cleanly without distance curse degradation!`,
        },
        {
          heading: 'Solving the Positive-Unlabeled (PU) Learning Puzzle Intuitively',
          body: `Suppose an investigator knows **500 confirmed phishing addresses** (*Positive Set $P$*) and pulls **50,000 other addresses** (*Unlabeled Set $U$*) from Ethereum. A naive beginner labels all 50,000 unlabeled wallets as \`0 = Innocent\` and trains a binary classifier. What goes wrong? Roughly **2,000 undiscovered phishers** are hiding secretly inside $U$! Teaching a model that 2,000 real scammers are "innocent" confuses its decision boundary badly!

**How Elkan-Noto PU Learning & Spy Techniques Fix This:**
1. **Plant "Spies":** Take 10% of your verified scammers from $P$, temporarily disguise their labels, and drop them silently inside the Unlabeled pool $U$.
2. **Measure Spy Scores:** Train a quick classifier distinguishing $P$ vs. $U$, then check what risk scores your hidden Spies received!
3. **Extract Reliable Negatives ($RN$):** Any unlabeled wallet scoring *lower* than almost every hidden Spy is almost certainly genuinely innocent (**Reliable Negative**)! Training your final guardian on **$P$ vs. $RN$** yields cleaner boundaries and far fewer missed criminals (**Lorenz et al., 2021**).`,
        },
      ],
    },
  ],
  7: [
    {
      id: 'ch7-s8',
      heading: '7.8 Practical Guide: Beating Extreme Class Imbalance Without Destroying Precision',
      subsections: [
        {
          heading: 'Comparing Class Weights, SMOTE Oversampling & Focal Loss With Concrete Numbers',
          body: `In real blockchain transaction streams, illicit fraud often makes up only **0.5% to 2%** of rows (98 honest transfers for every 2 bad ones!). Let us see what happens if a naive neural net predicts \`Honest\` on every single transaction: it hits **98.0% Accuracy** while failing to stop **a single thief (0% Recall)**!

Three practical engineering fixes restore balance:
1. **Class Weighting (\`scale_pos_weight = 49\` in XGBoost):** Think of grading an exam where missing a criminal counts **50× harsher penalty** than falsely flagging one innocent transaction! Zero synthetic rows are created, training stays fast, and XGBoost instantly pays sharp attention to rare illicit clusters (**Vassallo et al., 2021**).
2. **SMOTE (Synthetic Minority Over-sampling Technique):** Picks one real illicit wallet, finds its 5 nearest real illicit neighbors in feature space, and creates realistic synthetic twins halfway along the straight lines connecting them! **Warning for Freshers:** *Always apply SMOTE strictly inside the Training Fold AFTER splitting Train/Test!* Applying SMOTE *before* splitting leaks synthetic clones into your validation fold and produces fake-high scores!
3. **Focal Loss:** Standard training wastes 95% of its math updating easy honest rows where the model is already 99.9% sure. **Focal Loss** multiplies each row’s loss by $(1 - p_t)^\\gamma$—shrinking easy-row updates near zero while focusing laser attention onto **borderline disguised criminal transactions**!`,
        },
        {
          heading: 'Why Regulatory Compliance Loves Gradient-Boosted Trees + SHAP',
          body: `In 2026 banking and crypto-exchange compliance, regulators under **FATF Travel Rule** frameworks increasingly forbid "unexplainable black-box freezes." If an exchange freezes a customer’s $80,000 withdrawal, compliance officers must document *why*.

Combining **XGBoost / LightGBM** with **TreeSHAP** calculates exact Shapley game-theory feature attributions in milliseconds. Every alert outputs a human-readable scorecard listing the top 3 risk drivers (*"1. Counterparty directly 1 hop from sanctioned darknet wallet (+0.41); 2. Instant 99.4% sweep under 18 seconds (+0.29); 3. Peel-chain output asymmetry (+0.16)"*)—bridging mathematical rigor and real-world legal accountability!`,
        },
      ],
    },
  ],
  8: [
    {
      id: 'ch8-s8',
      heading: '8.8 Deep-Dive Walkthrough: Sequence Models (LSTM/Transformer) & Bytecode Opcodes',
      subsections: [
        {
          heading: 'How LSTM Memory Gates Read an Account’s Full Financial Biography',
          body: `Tabular models look at a single frozen photograph (*"Wallet 0xABC has 40 total transfers"*). Yet **order in time** tells a richer story! Consider two accounts that both sent 10 transfers this month:
* **Account A (Payroll Bot):** Receives $50,000 on Day 1, then smoothly pays 10 employees $4,500 every Friday at 09:00 AM.
* **Account B (Hacked Victim Wallet):** Pays modest $12–$30 grocery/coffee swaps across 9 months—then suddenly at 03:14 AM receives an unrecognized infinite-approval signature, drains **99.98% of ETH**, swaps through 3 unfamiliar DEX routers in 19 seconds, and exits to Tornado Cash!

A **Long Short-Term Memory (LSTM)** network walks chronologically through an account’s events one transaction at a time carrying a sliding **Hidden Memory Vector $h_t$**:
* **Forget Gate:** Discards routine background noise (*"another minor coffee swap"*).
* **Input Gate:** Locks sharp alerts into memory (*"Wait—huge approval change just occurred at 03:14 AM!"*).
* **Output Gate:** Blasts an anomaly signal the instant follow-up cash-out transfers contradict months of established habit!`,
        },
        {
          heading: 'From Raw Bytecode Hex to Smart Contract Security (Chen et al., Qian et al.)',
          body: `What if an attacker deploys a malicious contract on Ethereum and refuses to publish the friendly Solidity source code on Etherscan? Every node still executes raw **EVM Opcodes**!

Security pipelines translate that hex stream back into opcode sequences such as \`PUSH1, MSTORE, CALLDATASIZE, SLOAD, CALL, SSTORE\`:
1. **Opcode Frequency Bag (XGBoost / MLP):** Counts how unusually often risky opcodes like \`DELEGATECALL\`, \`CALL\`, or \`SELFDESTRUCT\` appear (**Chen et al., 2018**).
2. **Bi-LSTM Sequence Scanner:** Reads the exact ordering—flagging whenever \`CALL\` (sending money out) systematically precedes \`SSTORE\` (updating user debt/balance)—the signature fingerprint of **Reentrancy attacks** (**Qian et al., 2020**)!`,
        },
      ],
    },
  ],
  9: [
    {
      id: 'ch9-s8',
      heading: '9.8 Deep-Dive Comparison: Static GCN vs. GAT vs. EvolveGCN vs. T-EDGE & TDA',
      subsections: [
        {
          heading: 'Choosing the Right Graph Architecture for Real-World Threat Profiles',
          body: `Part III’s final frontier—**Graph Neural Networks and Topological Data Analysis**—often looks intimidating until you organize the major papers from Chapter 9 by the exact *problem* each model solves:

* **GCN / Skip-GCN (Weber et al., 2019; Alarab et al., 2020):** Best starting graph baseline! Averages neighbor embeddings evenly, while **Skip connections** preserve a node’s own original local features so honest neighbors do not wash out a scammer’s personal anomaly signals!
* **GAT (Graph Attention Networks) & TTAGN (Li et al., 2022):** Think of an exchange hub touching 50,000 innocent traders and 4 known ransomware wallets. Standard GCN dilutes those 4 thieves across 50,000 averages (\`0.008%\` signal!). **GAT learns Attention Weights $\\alpha_{ij}$** that automatically turn volume DOWN on routine spam transfers and crank volume UP to **10×** on time-correlated suspect edges!
* **EvolveGCN (Pareja et al., 2020) & SIEGE (Li et al., 2022):** Criminal laundering scripts mutate every quarter! Instead of retraining static graphs from scratch, **EvolveGCN** runs a tiny RNN inside the GNN’s weight matrices so the detector adapts smoothly as blockchains evolve across time steps!
* **TDA & Chainlets (Akcora et al., 2020; Mazorra et al., 2022):** Counts small exact $k$-input, $m$-output motifs and **Persistent Homology Betti shapes**—revealing geometric splits, binary fork-trees, and wash-trading loops without needing massive GPU clusters!`,
        },
        {
          heading: 'Worked Intuition: How Self-Supervised Graph Contrastive Learning Works (Inspection-L)',
          body: `Since verified labels cover under 3% of most blockchains, **Lo et al. (2023) (Inspection-L)** applied **Self-Supervised Deep Graph Infomax (DGI)**:
1. Take real transaction subgraphs (**Positive Pairs**).
2. Randomly scramble node features across edges to build fake corrupted neighborhoods (**Negative Pairs**).
3. Train a Graph Neural Network strictly to tell real neighborhood structures apart from scrambled fake ones—**requiring ZERO fraud labels!**
4. Once the GNN naturally understands healthy vs. bizarre ledger structures, train a tiny lightweight Random Forest on top of those rich learned node embeddings—boosting Bitcoin AML F1 significantly!`,
        },
      ],
    },
  ],
  10: [
    {
      id: 'ch10-s8',
      heading: '10.8 Complete Case Files: How Investigators Tracked History’s Largest Hacks',
      subsections: [
        {
          heading: 'Case File III: Inside the 2022 Wormhole Bridge ($320M) Signature Spoof',
          body: `Cross-chain bridges are essentially giant locked safes on Chain A paired with printing presses on Chain B. In February 2022, an attacker noticed an outdated verification check inside the Solana-Ethereum **Wormhole Bridge** smart contract, spoofed a fake guardian signature set, and minted **120,000 unbacked Wrapped ETH ($320M)** out of thin air!

**How Defenders Tracked & Responded:**
1. **Supply-Conservation Invariant Alert:** Real-time bridge monitors check one unbreakable golden law every block: *\`Total Wrapped Tokens Minted on Chain B <= Total Real Tokens Locked on Chain A\`*. The second Wormhole minted 120,000 wETH without an accompanying Ethereum lock deposit, anomaly triggers fired instantly!
2. **Swap & Bridge Taint Graph:** As the hacker swapped portions into ETH and SOL across public DEX pools, automated forensic bots labeled downstream liquidity outputs within minutes—prompting major centralized off-ramps to freeze associated deposit addresses globally.`,
        },
        {
          heading: 'Preparing Your Portfolio & Next Career Steps After Completing This Book',
          body: `Congratulations on reaching the final chapter! Whether your goal is landing an entry-level Web3 Security Analyst role, building an undergraduate capstone project, or authoring your first academic conference paper, here are four immediate concrete projects you can ship using tools taught in this book:
1. **Run & Extend Appendix B:** Replace our synthetic 1,000-row table with the real public **Elliptic CSV** and plot Precision-Recall curves comparing **Z-Score vs. Isolation Forest vs. XGBoost**!
2. **Build a Live Address Taint Checker:** Query free public RPC endpoints with Python \`web3.py\` to fetch the last 50 transfers of any wallet and print a 1-hop risk report.
3. **Publish Your Findings Reproducibly:** Share your Jupyter Notebook or Google Colab clearly on GitHub, explain every metric honestly (avoiding accuracy traps!), and cite peer-reviewed baselines from **Appendix A**.
4. **Keep Ethics Front & Center:** Treat every anomaly alert as an investigative lead—not automatic guilt—and continue building transparent, fair AI systems that protect open decentralized finance for everyone!`,
        },
      ],
    },
  ],
};
