import type { BookChapter } from './bookTypes';

export const CHAPTERS_PART_4: BookChapter[] = [
  {
    chapterNumber: 10,
    partLabel: 'Part IV · Real-World Operations, Case Studies, and Frontiers',
    title: 'Chapter 10: Real-World Forensic Case Studies, Real-Time Defense, and Future Trends',
    subtitle: 'From the Ronin Bridge and Euler Finance exploits to sub-second mempool defense, federated learning, and autonomous LLM auditors.',
    learningObjectives: [
      'Walk step-by-step through major historical DeFi and bridge exploits (Bitfinex, Ronin Bridge, Euler Finance).',
      'Explain how real-time mempool defense engines (FlashGuard and FrontDef) stop exploits *before* block confirmation.',
      'Understand privacy-preserving Federated Anomaly Detection across competing exchanges.',
      'Explore how Large Language Models (LLMs) and autonomous agents audit smart contracts in 2025–2030.',
    ],
    analogyIntro: `Everything we learned in Chapters 1 through 9—like analyzing fingerprints at a crime scene—works wonderfully for catching thieves *after* a robbery. Yet in Decentralized Finance, once a confirmed block settles, no central bank can press "Undo." So modern security teams asked a bold new question: **can we build a smart smoke alarm that spots a robber *while their hand is still inside the open vault* and locks the door in 150 milliseconds?**

Chapter 10 brings together every tool in this book—showing how real-world forensic investigations unfold, how mempool shields block attacks mid-flight, and how Federated AI and Large Language Models are shaping the next decade of ledger defense.`,
    sections: [
      {
        id: 'ch10-s1',
        heading: '10.1 Case Study I: Tracing the 2016 Bitfinex Hack & Six-Year UTXO Seizure',
        subsections: [
          {
            heading: 'Patience Plus Permanent Ledger Footprints',
            body: `When 119,756 BTC vanished from Bitfinex in 2016, coins sat untouched for years before trickling through AlphaBay, darknet markets, gift-card merchants, and multi-hop peel chains. By combining multi-input clustering, peel-chain asymmetry scores, and exchange KYC records, investigators recovered **94,000+ BTC** in 2022—proving that public immutability gives defenders a multi-year memory advantage.`,
          },
        ],
      },
      {
        id: 'ch10-s2',
        heading: '10.2 Case Study II: The Ronin Bridge ($625M) & Euler Finance ($197M) Exploits',
        subsections: [
          {
            heading: 'Cross-Chain Compromises and Flash-Loan Donation Attacks',
            body: `* **Ronin Bridge (2022, ~$625M):** Attackers compromised 5 of 9 validator keys via social engineering, forged withdrawal signatures, and routed stolen ETH through Tornado Cash and cross-chain bridges.
* **Euler Finance (2023, ~$197M):** Attackers combined a $30M flash loan with a flawed liquidation check (` + '`donateToReserves`' + `) to trigger self-liquidation profit extraction inside a single atomic block—exposing why call-graph invariant monitors are vital.`,
          },
        ],
      },
      {
        id: 'ch10-s3',
        heading: '10.3 Real-Time Mempool Defense: FlashGuard and FrontDef',
        subsections: [
          {
            heading: 'Stopping Attacks Before Block Confirmation',
            body: `Post-mortem detection cannot reverse stolen DeFi liquidity. **FrontDef** (Zhou et al., 2023) and **FlashGuard** (Wu et al., 2023) inspect pending transactions *inside the mempool* within ~150 milliseconds: simulating EVM bytecode locally to spot anomalous profit extraction and dispatching protective front-running pauses or state-dusting reverts before the attacker’s block is mined.`,
          },
        ],
      },
      {
        id: 'ch10-s4',
        heading: '10.4 Privacy Coins, Zero-Knowledge Proofs, and Federated Anomaly Detection',
        subsections: [
          {
            heading: 'Collaborating Without Leaking Customer Data',
            body: `Competing cryptocurrency exchanges cannot share raw customer records due to privacy laws (like GDPR). **Federated Learning** solves this deadlock: each exchange trains an Isolation Forest or GNN locally on its own private data and shares *only encrypted mathematical model updates* (` + '`FedAvg`' + `) to build a stronger global fraud guardian (Chithanuru & Ramaiah, 2023).`,
          },
        ],
      },
      {
        id: 'ch10-s5',
        heading: '10.5 Large Language Models (LLMs) and Autonomous Auditing Agents (2025–2030)',
        subsections: [
          {
            heading: 'Semantic Reasoning Meets Graph Forensics',
            body: `While GNNs excel at numerical topology, modern **LLM auditing agents** read Solidity smart contracts, whitepapers, and Discord announcements alongside live on-chain call traces—detecting subtle economic logic bugs and generating plain-English incident reports for human security teams.`,
          },
        ],
      },
    ],
    graphics: [],
    diagrams: [
      {
        id: 'diag-10-1',
        caption: 'Figure 10.1: End-to-End Hybrid Blockchain Security Stack (Mempool Defense + GNN Forensics + Federated Sharing)',
        ascii: `[Mempool Stream] ─► [FrontDef/FlashGuard <150ms] ─► [Block Confirmed] ─► [GNN + IsoForest Scorer] ─► [SHAP Audit]
                                                                                   ▲
                                                                   [Federated Weights Across Exchanges]`,
        mermaid: `flowchart LR
  M[Mempool Tx] --> RT[Real-Time EVM Simulator]
  RT -->|Malicious| Block[Auto-Pause / Counter-Tx]
  RT -->|Settled| GNN[GNN + Isolation Forest]
  Fed[Federated Exchange Weights] --> GNN
  GNN --> SHAP[SHAP Alert for Investigators]`,
        walkthrough: [
          'Pending transactions pass through a <150ms EVM simulator to intercept zero-day flash loan exploits pre-confirmation.',
          'Confirmed transactions feed into continuous GNN and Isolation Forest risk scorers.',
          'Exchanges improve global recall via Federated Learning without exposing private user identities.',
        ],
      },
    ],
    equations: [
      {
        id: 'eq-10-1',
        label: 'Equation 10.1: Federated Averaging (FedAvg) Global Guardian Update',
        latex: '\\mathbf{w}_{t+1} = \\sum_{k=1}^{K} \\frac{n_k}{n} \\mathbf{w}_{t+1}^{(k)}',
        plainEnglish: 'Combines local fraud-model weights w^(k) trained privately at K different exchanges, weighted by each exchange’s dataset size n_k / n.',
        numericalExample: [
          'Exchange A (n₁=3,000 txs) learns weight 0.80; Exchange B (n₂=1,000 txs) learns weight 0.40 (total n = 4,000).',
          'Global weight = (3000/4000)×0.80 + (1000/4000)×0.40 = 0.60 + 0.10 = 0.70 — zero customer data shared!',
        ],
        omml: [
          { type: 'sub', base: [{ type: 'run', text: 'w' }], sub: [{ type: 'run', text: 't+1' }] },
          { type: 'run', text: ' = ' },
          {
            type: 'sum',
            sub: [{ type: 'run', text: 'k=1' }],
            sup: [{ type: 'run', text: 'K' }],
            body: [
              { type: 'frac', num: [{ type: 'sub', base: [{ type: 'run', text: 'n' }], sub: [{ type: 'run', text: 'k' }] }], den: [{ type: 'run', text: 'n' }] },
              { type: 'run', text: ' ' },
              { type: 'subsup', base: [{ type: 'run', text: 'w' }], sub: [{ type: 'run', text: 't+1' }], sup: [{ type: 'run', text: '(k)' }] },
            ],
          },
        ],
      },
      {
        id: 'eq-10-2',
        label: 'Equation 10.2: Real-Time Mempool Defense Latency Budget',
        latex: 'T_{\\text{detect}} + T_{\\text{counter}} < T_{\\text{block}}',
        plainEnglish: 'Detection simulation time plus protective counter-transaction broadcast time must stay strictly smaller than the network’s block interval (12s on Ethereum, ~3s on BSC).',
        numericalExample: [
          'On Ethereum (T_block = 12,000 ms), FlashGuard detects in T_detect = 150 ms and relays a counter-tx in T_counter = 250 ms.',
          '400 ms < 12,000 ms → defense succeeds well inside a single block slot!',
        ],
        omml: [
          { type: 'sub', base: [{ type: 'run', text: 'T' }], sub: [{ type: 'run', text: 'detect' }] },
          { type: 'run', text: ' + ' },
          { type: 'sub', base: [{ type: 'run', text: 'T' }], sub: [{ type: 'run', text: 'counter' }] },
          { type: 'run', text: ' < ' },
          { type: 'sub', base: [{ type: 'run', text: 'T' }], sub: [{ type: 'run', text: 'block' }] },
        ],
      },
    ],
    paperSummaries: [
      {
        citation: 'Wu, Zhang, et al. (2023)',
        title: 'FlashGuard: Mitigating Non-Price Flash Loan Exploits in Real Time',
        venue: 'ACM CODASPY Ecosystem',
        problem: 'Zero-day logic flash loan attacks cannot wait for post-block forensic analysis.',
        method: 'Monitored mempool traces in ~150ms and sent counter-transactions breaking atomicity.',
        results: 'Successfully disrupted live flash loan exploits before irreversible settlement.',
      },
      {
        citation: 'Chithanuru, V., & Ramaiah, M. (2023)',
        title: 'An Anomaly Detection on Blockchain Infrastructure Using AI Techniques: A Review',
        venue: 'Concurrency and Computation',
        problem: 'Siloed exchange institutions cannot pool sensitive customer data.',
        method: 'Surveyed privacy-preserving federated AI detectors across blockchain layers.',
        results: 'Positioned Federated Learning as the primary bridge between privacy laws and AML.',
      },
    ],
    caseStudy: {
      title: 'Case Study: Synthesizing a Complete Guardian Defense Architecture',
      narrative: `Imagine deploying a production anomaly defense suite for a modern DeFi lending protocol in 2026: (1) At deployment, an **LLM + GNN contract auditor** scans Solidity code for reentrancy and oracle flaws; (2) At runtime, a **mempool simulator** enforces $T_{\\text{detect}} + T_{\\text{counter}} < 12\\text{ s}$ to pause suspicious flash loans mid-flight; (3) Off-chain, an **Isolation Forest + EvolveGCN** pipeline scores newly confirmed wallets every block; and (4) **SHAP attribution cards** explain every high-risk alert to human analysts in plain English.`,
    },
    takeaways: [
      'Real-time mempool defense stops atomic DeFi exploits before block finality.',
      'Federated Learning lets exchanges collaborate on fraud models without sharing private user data.',
      'The future of blockchain security unites deterministic cryptography, graph AI, and semantic LLM auditors.',
    ],
    reviewQuestions: [
      {
        number: 1,
        question: 'Why must mempool defense systems operate in hundreds of milliseconds rather than minutes?',
        answer: 'Because once an exploit transaction is included in a confirmed block (12 seconds on Ethereum, 3 seconds on BSC), immutable state changes cannot be undone.',
      },
      {
        number: 2,
        question: 'How does Federated Averaging (FedAvg) protect user privacy while fighting cross-exchange money laundering?',
        answer: 'Each exchange keeps raw user records inside its own secure servers and shares only mathematical model weight updates, which are averaged into a stronger shared detector.',
      },
    ],
    references: [
      'Chithanuru, V., & Ramaiah, M. (2023). AI anomaly detection on blockchain infrastructure. Concurrency & Computation.',
      'Lee, S., Kim, H., & Gervais, A. (2023). Cross-chain bridge attack forensics. ACM CCS / IEEE.',
      'Wu, Zhang, et al. (2023). FlashGuard: Mitigating non-price flash loan exploits in real time. ACM CODASPY.',
      'Zhou, L., et al. (2023). FrontDef: Front-running defense via mempool mimic analysis. IEEE S&P / ACM CCS.',
    ],
  },
];
