import type { BookChapter } from './bookTypes';

export const CHAPTERS_PART_4: BookChapter[] = [
  {
    chapterNumber: 10,
    partLabel: 'Part IV · Real-World Operations, Case Studies, and Frontiers',
    title: 'Chapter 10: Real-World Forensic Case Studies, Real-Time Defense, and Future Trends',
    subtitle: 'Tracing the Bitfinex, Ronin Bridge, and Euler Finance exploits; stopping zero-day attacks inside the mempool; federated AI; and LLM security agents.',
    learningObjectives: [
      'Walk step by step through three landmark real-world incidents: Bitfinex (UTXO peel chains), Ronin Bridge (validator key compromise), and Euler Finance (atomic flash-loan logic bug).',
      'Explain how real-time mempool defense engines (FlashGuard and FrontDef) simulate pending transactions and neutralize exploits in <500ms before confirmation.',
      'Calculate Federated Averaging (FedAvg) global model updates and explain how competing exchanges collaborate without leaking customer data.',
      'Understand emerging privacy hurdles (Zero-Knowledge Proofs & privacy coins) and how autonomous LLM + GNN auditing agents operate from 2025 to 2030.',
    ],
    analogyIntro: `Everything we studied across Chapters 1 through 9—like dusting fingerprints at a crime scene, mapping phone call webs, and training neural sketch artists—works brilliantly for identifying criminals **after** a theft lands on the ledger.

Yet Decentralized Finance introduces a brutal twist: unlike a traditional bank that can freeze a fraudulent wire transfer on Monday morning, once a confirmed Ethereum or Solana block finalizes 12 seconds after a smart contract exploit, **nobody on Earth can press "Undo."** The $197 million is gone!

So modern blockchain defenders asked an ambitious new question: **instead of merely performing post-mortem autopsies after the vault empties, can we build an intelligent smoke alarm that detects the burglar *while their hand is still reaching inside the open vault*—and slams the steel door shut in 150 milliseconds?**

Chapter 10 brings every single skill in this book together: walking through history’s biggest forensic investigations, revealing how sub-second mempool shields block attacks mid-flight, showing how competing banks share fraud intelligence privately via Federated AI, and glimpsing the frontier of autonomous LLM contract auditors.`,
    sections: [
      {
        id: 'ch10-s1',
        heading: '10.1 Case Study I: Tracing the 2016 Bitfinex Hack & Six-Year UTXO Seizure',
        subsections: [
          {
            heading: 'Why Public Immutability Gives Investigators a Multi-Year Memory Advantage',
            body: `When **119,756 Bitcoin** (~$72M in 2016, >$4B+ years later) vanished from Bitfinex across ~2,000 automated transactions in August 2016, many spectators assumed the stolen funds were lost forever. Yet public ledgers never forget:
1. **Permanent Taint Anchoring:** Every single address receiving stolen Bitfinex UTXOs was instantly tagged by forensic investigators.
2. **Dormancy Followed by Peel-Chain Drip:** Rather than moving everything at once, the perpetrators waited years and gradually fed chunks into darknet markets (AlphaBay), automated peel chains (repeated $>95\\%$ change outputs), and prepaid gift-card storefronts.
3. **Cross-Layer Fusion:** Combining UTXO peel-chain graph tracking with off-chain exchange KYC records and cloud storage warrants led investigators to recover **94,636 BTC** in February 2022—proving that on an immutable ledger, patience and graph forensics defeat even multi-year laundering schemes.`,
          },
        ],
      },
      {
        id: 'ch10-s2',
        heading: '10.2 Case Study II: The Ronin Bridge ($625M) & Euler Finance ($197M) Exploits',
        subsections: [
          {
            heading: 'Two Completely Different Failure Modes: Social Key Compromise vs. Atomic Logic Bug',
            body: `Compare two massive modern DeFi hacks to see why security requires defense at *both* human/validator layers and contract logic layers:
* **Ronin Network Bridge Hack (March 2022 — ~$625 Million):** The bridge powering the Axie Infinity game relied on 9 validator signatures, needing any **5 of 9** to approve withdrawals. Attackers compromised 4 Sky Mavis validator keys plus 1 DAO validator key via targeted phishing (fake job-offer PDF!), forged two giant legitimate-looking withdrawal transactions (` + '`173,600 ETH` and `25.5M USDC`' + `), and routed funds across decentralized exchanges into **Tornado Cash** and Bitcoin cross-chain bridges. Even *after* the breach, on-chain degree and mixer-entropy trackers followed funds across dozens of intermediate wallets.
* **Euler Finance Flash Loan Exploit (March 2023 — ~$197 Million):** Attackers did *not* steal any private keys! Instead, they spotted a subtle bug in a newly added function (` + '`donateToReserves()`' + `) that omitted a liquidity health check. Inside **one single 12-second atomic transaction**, the attacker borrowed a **$30 million DAI flash loan**, deposited and artificially leveraged positions inside Euler, called \`donateToReserves()\` to push their own account abruptly underwater, and immediately **self-liquidated** at a bonus discount—repaying the $30M flash loan and walking off with $197M! Call-graph anomaly monitors immediately notice single-transaction self-liquidation loops and massive net-asset extraction invariants.`,
          },
        ],
      },
      {
        id: 'ch10-s3',
        heading: '10.3 Real-Time Mempool Defense: FlashGuard and FrontDef',
        subsections: [
          {
            heading: 'Intercepting Exploits Inside the 12-Second Waiting Room',
            body: `Because confirmed DeFi exploits cannot be rolled back, state-of-the-art research shifted left into the **Mempool** (Chapter 2):
* **FlashGuard (Wu et al., 2023) & FrontDef (Zhou et al., 2023):** Rather than waiting for blocks to settle, these guardian daemons listen continuously to raw P2P mempool streams. Whenever a suspicious unconfirmed transaction targets a protected DeFi contract, the guardian spins up a **lightweight local EVM fork** in RAM and **simulates execution in ~150 milliseconds**!
* **Profit-Invariant Alarms:** If simulation shows an unprivileged external caller extracts >$50,000 net profit out of thin air without prior collateral, the engine immediately blasts a high-priority **protective pause** or **state-dusting counter-transaction** (paying slightly higher gas to enter the block *just ahead* of the attacker!). As long as detection time plus broadcast time stays strictly shorter than the block interval ($T_{\\text{detect}} + T_{\\text{counter}} < T_{\\text{block}}$), the protocol saves millions before settlement!`,
          },
        ],
      },
      {
        id: 'ch10-s4',
        heading: '10.4 Privacy Coins, Zero-Knowledge Proofs, and Federated Anomaly Detection',
        subsections: [
          {
            heading: 'Collaborating Across Competing Exchanges Without Leaking Customer Secrets',
            body: `Cryptocurrency exchanges (Coinbase, Binance, Kraken, CoinDCX) see valuable off-chain scam patterns every day—yet strict privacy regulations (GDPR, banking secrecy laws) forbid sharing raw customer wallet histories with competitors.

**Federated Learning (FedAvg)** solves that privacy deadlock brilliantly (Chithanuru & Ramaiah, 2023):
1. Each exchange trains an **Isolation Forest, Autoencoder, or GNN** locally inside its own encrypted servers—customer data *never* leaves the building!
2. Exchanges upload **only mathematical model weights** (encrypted or differentially private gradients) to a neutral coordinator.
3. The coordinator averages those weights proportionally (**Equation 10.1**) and broadcasts a stronger **Global Guardian Model** back to all participating exchanges—catching cross-exchange laundering syndicates while preserving 100% customer privacy.`,
          },
        ],
      },
      {
        id: 'ch10-s5',
        heading: '10.5 Large Language Models (LLMs) and Autonomous Auditing Agents (2025–2030)',
        subsections: [
          {
            heading: 'Uniting Numerical Graph AI With Semantic Code Reasoning',
            body: `Look ahead to the next five years of blockchain security. Classical ML and GNNs excel at spotting **numerical topology patterns** (star-hubs, peel-chain ratios, reconstruction errors), yet cannot easily read a protocol’s English whitepaper or understand whether a Solidity \`withdraw()\` function violates its economic design intent.

Emerging **Autonomous Auditing Agents** fuse both worlds:
* **Pre-Deployment:** Specialized **LLM code-reasoning agents** inspect Solidity contracts line by line alongside symbolic execution (Oyente-style CFG paths) to catch business-logic flaws like Euler’s missing health check *before* mainnet launch.
* **Post-Deployment:** Graph Neural Networks score every live block in real time, and when an alert triggers, an LLM forensic assistant automatically summarizes the multi-hop money trail, fetches SHAP feature attributions, and drafts a plain-English incident brief for human security analysts in seconds!`,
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
          'Pending transactions pass through a <150ms EVM simulator to intercept flash-loan exploits prior to block finality.',
          'Settled blocks flow into continuous GNN and Isolation Forest pipelines extracting structural and behavioral risk scores.',
          'Multiple exchanges boost global fraud detection via Federated Averaging without exposing sensitive KYC records, while SHAP explains every alert.',
        ],
      },
    ],
    equations: [
      {
        id: 'eq-10-1',
        label: 'Equation 10.1: Federated Averaging (FedAvg) Global Guardian Update',
        latex: '\\mathbf{w}_{t+1} = \\sum_{k=1}^{K} \\frac{n_k}{n} \\mathbf{w}_{t+1}^{(k)}',
        plainEnglish: 'Computes the new global fraud model weights by taking a size-weighted average of local weights trained privately at K different exchanges—zero customer rows shared.',
        numericalExample: [
          'Exchange A (n₁ = 3,000 labeled txs) learns local risk weight w^(1) = 0.80.',
          'Exchange B (n₂ = 1,000 labeled txs) learns local risk weight w^(2) = 0.40 (total n = 4,000).',
          'Global weight w_global = (3000/4000) × 0.80 + (1000/4000) × 0.40 = 0.60 + 0.10 = 0.70!',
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
        plainEnglish: 'To stop an exploit mid-flight before block finality, local EVM simulation time plus protective counter-transaction propagation time must stay strictly smaller than the network block time.',
        numericalExample: [
          'On Ethereum, block interval T_block = 12,000 ms (12 seconds).',
          'FlashGuard simulates the pending mempool transaction in T_detect = 150 ms and relays a priority pause in T_counter = 250 ms.',
          'Total defense latency = 150 + 250 = 400 ms < 12,000 ms → leaves an 11,600 ms safety buffer before block confirmation!',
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
        problem: 'Post-block forensic tools detect DeFi logic exploits only after liquidity is permanently stolen.',
        method: 'Built a ~150ms mempool trace simulator issuing atomic counter-transactions that break attacker profitability.',
        results: 'Stopped simulated and live flash-loan attacks ahead of block settlement with minimal overhead.',
      },
      {
        citation: 'Chithanuru, V., & Ramaiah, M. (2023)',
        title: 'An Anomaly Detection on Blockchain Infrastructure Using AI Techniques: A Review',
        venue: 'Concurrency and Computation: Practice and Experience',
        problem: 'Competing exchanges cannot share private user data to train collective anti-fraud models.',
        method: 'Evaluated Federated Learning architectures sharing encrypted gradient updates across decentralized security participants.',
        results: 'Positioned privacy-preserving Federated AI as the key compliance bridge for institutional crypto defense.',
      },
    ],
    caseStudy: {
      title: 'Case Study: Designing a Complete Multi-Layer Guardian Architecture for 2026',
      narrative: `Suppose a university team or startup launches a new DeFi lending protocol in 2026 and hires you as Lead Security Architect. Using everything across Chapters 1–10, you deploy a **four-layer Guardian stack**:
1. **Pre-Launch Static + LLM Audit (Ch 3 & Ch 10):** Automated symbolic analyzers and LLM agents verify every function follows *Checks-Effects-Interactions* and never trusts single-pool spot prices.
2. **Real-Time Mempool Shield (Ch 2 & Ch 10):** A lightweight EVM simulator validates $T_{\\text{detect}} + T_{\\text{counter}} < 12\\text{ s}$ on every large incoming loan, triggering emergency pauses if net invariant extraction spikes.
3. **Post-Block Hybrid Scorer (Ch 5–Ch 9):** An **Isolation Forest** catches zero-day outlier transfers without labels, while **XGBoost + EvolveGCN** scores newly settled addresses across temporal 2-hop neighborhoods.
4. **SHAP & Federated Intelligence (Ch 7 & Ch 10):** Every alert generates a plain-English SHAP attribution report for compliance teams while sharing privacy-safe Federated weights across partner platforms.`,
    },
    takeaways: [
      'Public immutability lets investigators connect peel chains and recover stolen funds even 6 years after a hack (Bitfinex).',
      'Real-time mempool simulation prevents irreversible flash-loan drains by acting within ~400ms inside a 12s block slot.',
      'Federated Learning (FedAvg) allows competing exchanges to co-train stronger fraud detectors without exposing private user data.',
      'Modern blockchain security fuses deterministic cryptography, unsupervised isolation, supervised ensembles, GNN topology, and LLM auditors.',
    ],
    reviewQuestions: [
      {
        number: 1,
        question: 'Why did the Ronin Bridge ($625M) and Euler Finance ($197M) hacks require completely different defense layers?',
        answer: 'Ronin suffered off-chain private key compromise (5 of 9 validator keys stolen via phishing), whereas Euler suffered an on-chain smart contract logic flaw exploited atomically via a $30M flash loan—proving both key governance and real-time EVM call-invariant monitors are essential.',
      },
      {
        number: 2,
        question: 'On a fast Layer-2 chain with T_block = 2,000 ms (2 seconds), if T_detect = 1,400 ms and T_counter = 900 ms, will mempool defense succeed?',
        answer: 'No! 1,400 + 900 = 2,300 ms > 2,000 ms, meaning the exploit settles into the block before the protective counter-transaction arrives.',
      },
      {
        number: 3,
        question: 'Exchange 1 (2,000 txs) learns weight 0.90 and Exchange 2 (2,000 txs) learns weight 0.50. Compute the FedAvg global weight.',
        answer: 'w_global = (2000/4000)×0.90 + (2000/4000)×0.50 = 0.45 + 0.25 = 0.70.',
      },
      {
        number: 4,
        question: 'How do LLM auditing agents complement Graph Neural Networks rather than replacing them?',
        answer: 'GNNs excel at numerical topology and temporal edge weights across millions of wallets, while LLMs read Solidity source semantics, whitepapers, and SHAP outputs to explain economic logic flaws in plain English.',
      },
    ],
    references: [
      'Chithanuru, V., & Ramaiah, M. (2023). An anomaly detection on blockchain infrastructure using AI techniques. Concurrency & Computation.',
      'Lee, S., Kim, H., & Gervais, A. (2023). Cross-chain bridge attack forensics. ACM CCS / IEEE.',
      'Wu, Zhang, et al. (2023). FlashGuard: Mitigating non-price flash loan exploits in real time. ACM CODASPY.',
      'Zhou, L., et al. (2023). FrontDef: Front-running defense via mempool mimic analysis. IEEE S&P / ACM CCS.',
    ],
  },
];
