import type { BookSection } from './bookTypes';

export const CHAPTER_BRIDGE_MODULES: Record<number, BookSection[]> = {
  1: [
    {
      id: 'ch1-s12',
      heading: '1.12 Complete Beginner Summary Card & Real-World Transaction Dissection',
      subsections: [
        {
          heading: 'Dissecting One Full JSON Block Header & Transaction Object in Plain English',
          body: [
            'When engineers query a live Bitcoin node using `bitcoin-cli getblock`, the machine returns a clean structured text block containing six core header attributes. Rather than memorizing field names blindly, link each field directly to its security job:',
            '* **`version` & `time`:** Tells nodes which protocol consensus rules apply and stamps the miner’s Unix epoch timestamp (seconds elapsed since January 1, 1970). Sudden backwards time jumps greater than two hours fail node verification automatically!',
            '* **`hashPrevBlock`:** The cryptographic anchor welding Block `N` immutably onto Block `N-1`. Any retroactive change to a dollar amount from five years ago invalidates this exact pointer across every newer block.',
            '* **`hashMerkleRoot`:** Compresses 2,000 to 3,500 individual transactions into one 32-byte summary root so lightweight phone wallets verify receipts effortlessly.',
            '* **`bits` (Difficulty Target) & `nonce`:** Together prove the miner burned authentic Proof-of-Work computational effort satisfying the network puzzle threshold.'
          ].join('\n\n'),
        },
        {
          heading: 'Quick-Reference Cheat Sheet Before Moving to Chapter 2',
          body: [
            'Before turning the page to Consensus & Mining, test yourself on three mental checkpoints: (1) Can you explain why cryptographic hashes are one-way *smoothies* rather than reversible *suitcases*? (2) Can you contrast Bitcoin’s *paper-bill UTXO* model against Ethereum’s *checking-account Nonce* model? (3) Do you see why public pseudonymity gives defenders permanent forensic audit trails? If yes, you hold a stronger blockchain foundation than 95% of industry newcomers!'
          ].join('\n\n'),
        },
      ],
    },
  ],
  2: [
    {
      id: 'ch2-s12',
      heading: '2.12 Complete Beginner Summary Card: Comparing PoW vs. PoS Threat Surfaces',
      subsections: [
        {
          heading: 'Side-by-Side Security Matrix for Beginners',
          body: [
            'Whenever security analysts onboard onto a new blockchain ecosystem, their very first diagnostic table contrasts **Proof of Work (Bitcoin, Litecoin)** against **Proof of Stake (Ethereum, Cardano, Solana)** across five practical dimensions:',
            '1. **Resource Stopping Spam:** Physical ASIC electricity ($/kWh) in PoW vs. locked digital coin stake ($ ETH) in PoS.',
            '2. **Time to Practical Finality:** Probabilistic settlement (typically 30–60 minutes / 6 blocks on Bitcoin) vs. deterministic economic checkpoint finality (~12.8 minutes / 2 Epochs on Ethereum).',
            '3. **Penalty for Caught Double-Signing:** Lost electricity bill in PoW (hardware survives!) vs. permanent on-chain **Slashing destruction** of validator stake in PoS.',
            '4. **Dominant Network-Layer Anomalies:** Selfish mining pools, orphan bursts, and 51% rental reorgs in PoW vs. validator inactivity leaks, equivocation forks, and MEV builder relay censorship in PoS.',
            '5. **Mempool Early-Warning Signal:** Both models expose unconfirmed pending transfers inside open mempool gossip streams—making mempool fee-spike monitoring indispensable across every chain.'
          ].join('\n\n'),
        },
      ],
    },
  ],
  3: [
    {
      id: 'ch3-s13',
      heading: '3.13 Complete Beginner Summary Card: Reading Smart Contract Risk Signals',
      subsections: [
        {
          heading: 'Five Golden Rules of DeFi Architecture & Exploit Forensics',
          body: [
            'As you conclude Part I, lock in five permanent mental anchors about Programmable Smart Contracts and DeFi:',
            '* **Deterministic Global Replay:** Every Ethereum validator executes contract bytecode step by step identically—meaning bugs execute ruthlessly at machine speed with zero human pause button unless developers programmed explicit emergency circuit breakers.',
            '* **Atomic All-or-Nothing Execution:** A single transaction spanning 60 DeFi contracts succeeds completely *or* rolls back cleanly as if it never occurred—enabling zero-collateral **Flash Loans** that amplify tiny pricing errors into instant $50M heists.',
            '* **Checks-Effects-Interactions Discipline:** Always subtract user ledger debt *before* transferring ETH outward to external addresses so reentrancy callbacks bounce safely off zero balances.',
            '* **Oracle Independence:** Never price collateral from one shallow AMM spot pool (`Reserve_Y / Reserve_X`); mandate time-weighted TWAP windows or decentralized median feeds.',
            '* **Approval Hygiene:** Unlimited `ERC-20 approve()` signatures remain the #1 social-engineering drain vector targeting everyday beginners today.'
          ].join('\n\n'),
        },
      ],
    },
  ],
  4: [
    {
      id: 'ch4-s12',
      heading: '4.12 Complete Beginner Summary Card: Connecting Threat Behavior to Observable Data',
      subsections: [
        {
          heading: 'Threat-to-Feature Translation Map for Junior Analysts',
          body: [
            'Experienced investigators rarely memorize fraud names in isolation—they translate every crime immediately into **measurable numerical signals** we will feed into AI models in Part III:',
            '1. **Phishing Drainer Hub:** Look for soaring `In_Degree` from dozens of aged retail victims draining >98% balance within minutes after signing unusual `Approval` logs, followed by consolidated `1–2` rapid mixer/OTC exits.',
            '2. **Ransomware Extortion & Affiliate Payout:** Look for `C_{k->1}` consolidation sweeps combining freshly funded isolated UTXOs, paired with consistent fixed-percentage split ratios (`80/20`) across chains.',
            '3. **Peel-Chain Laundering:** Look for long unbroken temporal chains (`15–200+ hops`), tiny intervals (`<120 seconds`), and sustained extreme change output dominance (`change_ratio > 0.94`).',
            '4. **Smart Ponzi / Rug Pull:** Look for bytecode loop-array payment structures (`Chen et al., 2018`), asymmetric early-whale enrichment, sudden liquidity pool withdrawal (`removeLiquidity 100%`), and high zero-value transfer ratios.'
          ].join('\n\n'),
        },
      ],
    },
  ],
  5: [
    {
      id: 'ch5-s12',
      heading: '5.12 Complete Beginner Summary Card: Graph & Feature Engineering Best Practices',
      subsections: [
        {
          heading: 'Pre-Modeling Data Hygiene Checklist (Zero-Leakage Guarantee)',
          body: [
            'Before moving from Part II (Data & Forensics) into Part III (Machine Learning Guardians), double-check every dataset preparation pipeline against these five mandatory rules:',
            '* **Temporal Ordering Verified:** Every train/test partition respects chronological timestamps strictly (`Train <= T_cutoff < Test`), preventing subtle look-ahead leakage across correlated laundering hops.',
            '* **CoinJoin Filtering Before Clustering:** Exclude obvious collaborative equal-denomination CoinJoin transactions prior to running Multi-Input Co-Spending merges so innocent users never collapse into criminal clusters.',
            '* **Log-Transform Heavy-Tailed Monetary Features:** Convert skewed coin/USD values via `log1p(amount)` so normal retail commerce and giant institutional movements share balanced numerical geometry.',
            '* **Preserve Directional & Edge Semantics:** Distinguish inflows (`In_Degree`, `Total_Received`) from outflows (`Out_Degree`, `Total_Sent`) and separate native coin transfers from ERC-20 token approvals.',
            '* **Document Positive-Unlabeled Assumptions Clearly:** Never treat unverified unlabeled ledger wallets as guaranteed 100% honest ground truth without accounting for hidden undiscovered scams.'
          ].join('\n\n'),
        },
      ],
    },
  ],
  6: [
    {
      id: 'ch6-s12',
      heading: '6.12 Complete Beginner Summary Card: Unsupervised Model Selection & Calibration',
      subsections: [
        {
          heading: 'Choosing Your First Unsupervised Guardian Based on Dataset Size & Shape',
          body: [
            'When labels are scarce or completely missing on Day 1, pick your unsupervised detector deliberately rather than guessing:',
            '* **Under 10,000 Rows With Correlated Numerical Columns:** Try **Mahalanobis Distance** or **Local Outlier Factor (LOF)** to spotlight multivariate off-diagonal anomalies and local density drop-offs.',
            '* **10,000 to 5,000,000 Rows With Mixed Skewed Features:** **Isolation Forest (`n_estimators = 200`)** delivers linear speed, strong scaling invariance, and crisp anomaly score rankings (try **Appendix B** right away!).',
            '* **Accounting Ledger / Exchange Volume Audit:** Run **Benford’s Law Leading-Digit Chi-Square Test** to uncover artificial bot wash trading within seconds.',
            '* **Presence of Whale Outliers:** Always prefer **Robust IQR** and **Trimmed k-Means (`Monamo et al., 2016`)** over raw means and vanilla k-Means so extreme billionaire transfers never blind your centroids.'
          ].join('\n\n'),
        },
      ],
    },
  ],
  7: [
    {
      id: 'ch7-s12',
      heading: '7.12 Complete Beginner Summary Card: Supervised Ensembles & Imbalance Mastery',
      subsections: [
        {
          heading: 'Five Rules That Separate Junior Hobbyists From Production Security Engineers',
          body: [
            '1. **Reject Raw Accuracy Immediately:** On 99:1 imbalanced fraud logs, always optimize and report **Illicit F1-Score, Precision@K, and Precision-Recall AUC (PR-AUC)**.',
            '2. **Beat Imbalance Safely:** Prefer cost-sensitive `scale_pos_weight` or **Focal Loss** first, and apply **SMOTE** *exclusively inside training folds* after chronological splitting.',
            '3. **Respect Temporal Concept Drift:** Validate models across strictly future held-out time blocks (such as Elliptic steps `35–49`), monitor distribution stability monthly, and normalize fees dynamically against rolling block medians.',
            '4. **Pair Ensembles With TreeSHAP:** Provide compliance officers with transparent additive feature drivers (*+44% from 1-hop darknet neighbor, +25% from rapid 40s forwarding*) alongside every flagged score.',
            '5. **Calibrate Alert Thresholds by Analyst Capacity & Cost:** Anchor decision cutoffs to concrete review budgets and asymmetric false-negative vs. false-positive costs.'
          ].join('\n\n'),
        },
      ],
    },
  ],
  8: [
    {
      id: 'ch8-s12',
      heading: '8.12 Complete Beginner Summary Card: Deep Architectures & Reconstruction Pipelines',
      subsections: [
        {
          heading: 'Quick Architectural Selector Across Neural Anomaly Families',
          body: [
            'Across Chapter 8’s four deep-learning toolkits, match each architecture directly to the format of your blockchain evidence:',
            '* **Tabular Behavior Matrix → Autoencoder / VAE:** Compresses clean normal wallet statistics through a tight bottleneck (`<=30%` width) and flags unfamiliar flash exploits via elevated Mean Squared Reconstruction Error.',
            '* **Long Ordered Account Timelines → LSTM / Transformer:** Tracks temporal behavioral evolution across months, catching hijacked sleeper wallets that pivot abruptly from calm commerce to rapid night-time drains.',
            '* **Weighted Transfer Graphs → DeepWalk / Node2Vec / trans2vec:** Translates million-node wallet connectivity (biased by dollar value and recency in `trans2vec`) into clean dense vector coordinates usable by any classifier.',
            '* **Hidden-Source Smart Contracts → Opcode Bi-LSTM / MLP:** Inspects disassembled EVM execution sequences (`CALL` before `SSTORE`) directly from on-chain bytecode at creation Block #0.'
          ].join('\n\n'),
        },
      ],
    },
  ],
  9: [
    {
      id: 'ch9-s12',
      heading: '9.12 Complete Beginner Summary Card: Graph Neural Networks & Topological Horizons',
      subsections: [
        {
          heading: 'Diagnosing & Fixing Common Graph Learning Pitfalls in Practice',
          body: [
            'When deploying GNNs or Topological Data Analysis in capstone projects or production monitors, keep this rapid diagnostic checklist beside your workstation:',
            '* **Predictions All Look Identical Across Nodes?** You likely stacked too many GNN layers (**Over-Smoothing**). Drop back to **2–3 message-passing layers** and add **Residual Skip Connections (`Skip-GCN`)**.',
            '* **Honest Victims Dilution Flagging Scammers Wrongly?** Fraud graphs display **Heterophily**. Switch from uniform GCN averaging to **Graph Attention Networks (`GAT`)** or **Heterogeneous Transformers** that separate node/edge types cleanly.',
            '* **Scam Topologies Mutating Every Quarter?** Upgrade static weights to temporal adaptive GNNs (**EvolveGCN / TTAGN / SIEGE**) and test **Self-Supervised Deep Graph Infomax (`Inspection-L`)** to harness the 95% unlabeled portion of the ledger.',
            '* **Need Fast Geometric Signatures Without Giant GPUs?** Extract **Chainlet $C_{i \\to o}$ motifs** and **Persistent Homology ($\\beta_0, \\beta_1$)** summaries from **BitcoinHeist**.'
          ].join('\n\n'),
        },
      ],
    },
  ],
  10: [
    {
      id: 'ch10-s12',
      heading: '10.12 Final Epilogue & Self-Study Mastery Roadmap for Readers',
      subsections: [
        {
          heading: 'Your 30-Day Action Plan After Reading Guardians of the Ledger',
          body: [
            'Every expert researcher in IEEE, ACM, and Springer security venues once sat exactly where you began on Page 1—staring curiously at an unfamiliar public transaction hash and asking *"How does this work, and how do we keep people safe?"*',
            'Use this simple **30-Day Mastery Plan** right after finishing this textbook:',
            '* **Days 1–7 (Hands-On Baseline):** Run **Appendix B** (`detect_blockchain_anomalies.py`) in Google Colab, complete all five student exercises, and observe how Isolation Forest separates synthetic peel chains from normal transfers.',
            '* **Days 8–14 (Real Public Ledger Data):** Download the open **Elliptic** or **XBlock-ETH** dataset, build a leak-free chronological train/test split, and benchmark Logistic Regression vs. Random Forest vs. XGBoost using **PR-AUC** and **TreeSHAP**.',
            '* **Days 15–21 (Graph Deepening):** Load the same edge list into **PyTorch Geometric** (`GCNConv` / `GATConv`), compare pure tabular vs. Skip-GCN embeddings, and inspect 2-hop neighborhoods of top alerts.',
            '* **Days 22–30 (Portfolio & Publication):** Package your findings with clear visual charts, honest limitation notes, and clean GitHub documentation—ready to share with universities, cybersecurity hiring managers, or academic research mentors!'
          ].join('\n\n'),
        },
      ],
    },
  ],
};
