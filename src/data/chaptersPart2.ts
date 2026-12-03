import { BOOK_IMAGES, type BookChapter } from './bookTypes';

export const CHAPTERS_PART_2: BookChapter[] = [
  {
    chapterNumber: 4,
    partLabel: 'Part II · The Anatomy of Blockchain Crime & Anomalies',
    title: 'Chapter 4: Taxonomy of Anomalous and Illicit Blockchain Transactions',
    subtitle: 'Distinguishing honest market activity from phishing scams, smart Ponzi schemes, ransomware, peel chains, and mixers.',
    learningObjectives: [
      'Explain the crucial difference between a statistically "anomalous" transaction and a genuinely "illicit" transaction.',
      'Identify the transaction graph signatures of phishing hubs, rug pulls, and smart Ponzi contracts.',
      'Understand how ransomware extortionists and money launderers use peel chains, CoinJoin, and mixers.',
      'Compute Peel-Chain Asymmetry Ratios and Mixer Anonymity Entropy using simple arithmetic.',
    ],
    analogyIntro: `Walk through a bustling train station at rush hour. Almost everyone walks in purposeful lines toward ticket gates or platforms. Suddenly, you notice one person wearing a heavy winter coat in July who stops every few steps to hand tiny envelopes to ten different strangers before sprinting toward the back exit. Is that person guaranteed to be a criminal? Not necessarily—maybe they are handing out wedding invitations! Yet their behavior is **anomalous** (unusual relative to the crowd) and deserves a closer look.

On a blockchain, a whale moving $50 million between two cold-storage vaults of the same exchange is *anomalous* in size, yet completely **licit** (legal). Conversely, a ransomware gang splitting stolen coins into 40 rapid micro-transfers is both *anomalous* and **illicit**. Chapter 4 teaches you the complete field guide of financial crime patterns on public ledgers.`,
    sections: [
      {
        id: 'ch4-s1',
        heading: '4.1 Defining “Anomalous” vs. “Illicit” in Pseudonymous Ledgers',
        subsections: [
          {
            heading: 'Why Not Every Outlier Is a Crime',
            body: `An **anomaly** is any pattern deviating sharply from baseline statistical or structural norms. An **illicit transaction** specifically involves theft, fraud, extortion, sanctions evasion, or market manipulation. Good AI guardians minimize false alarms by combining **behavioral features** (timing, fees, split ratios) with **graph context** (who interacted with whom).`,
          },
        ],
      },
      {
        id: 'ch4-s2',
        heading: '4.2 Phishing Scams, Rug Pulls, and Smart Ponzi Schemes',
        subsections: [
          {
            heading: 'Deception Patterns on Ethereum & DeFi',
            body: `* **Phishing Scams:** Attackers build fake airdrop websites tricking victims into signing token approvals or sending ETH directly. On the ledger, a phishing address displays a dramatic **fan-in / star-hub** pattern: hundreds of small incoming deposits from distinct victims followed by rapid consolidation into a single cash-out vault (Wu et al., 2020).
* **Smart Ponzi Schemes:** Malicious smart contracts promise high daily yields yet generate zero real revenue—paying old investors strictly using deposits from new victims until deposits dry up (Chen et al., 2018; Bartoletti et al., 2020).
* **Rug Pulls:** Dishonest token creators launch a shiny meme coin on Uniswap, wait for retail buyers to deposit ETH, and suddenly invoke a hidden backdoor function to drain the entire liquidity pool (Mazorra et al., 2022).`,
          },
        ],
      },
      {
        id: 'ch4-s3',
        heading: '4.3 Ransomware Payments, Darknet Markets, and Extortion Flows',
        subsections: [
          {
            heading: 'How Extortionists Collect and Route Ransoms',
            body: `Ransomware strains (such as CryptoLocker, Locky, or WannaCry) encrypt hospital or corporate computers and demand Bitcoin payment to unique victim addresses. Once victims pay, attackers sweep dozens of victim wallets together into consolidation transactions before feeding them into laundering channels (Akcora et al., 2020).`,
          },
        ],
      },
      {
        id: 'ch4-s4',
        heading: '4.4 Money Laundering Mechanics: Peel Chains, Mixers, and CoinJoin',
        subsections: [
          {
            heading: 'Obfuscation Techniques and Forensic Signatures',
            body: `* **Peel Chains:** Forwarding $>90\%$ of a stolen UTXO to fresh change addresses over dozens of rapid hops while peeling off tiny cash-out fragments.
* **CoinJoin:** A cooperative privacy protocol where 20 users merge equal inputs and outputs inside one big transaction so outsiders cannot easily pair senders to receivers.
* **Mixers / Tumblers (e.g., Tornado Cash):** Smart contracts or services pooling deposits of fixed sizes (e.g., ` + '`1 ETH`, `10 ETH`' + `) and letting users withdraw later using zero-knowledge cryptographic proofs.`,
          },
        ],
      },
      {
        id: 'ch4-s5',
        heading: '4.5 DeFi Exploits, Bridge Hacks, and Cross-Chain Laundering',
        subsections: [
          {
            heading: 'Jumping Across Ledgers to Evade Trackers',
            body: `Modern hackers rarely stay on one chain. After draining an Ethereum protocol, automated bots swap stolen ERC-20 tokens into Ether, push funds through **cross-chain bridges** onto Bitcoin, Solana, or BNB Chain, and split trails across decentralized aggregators (Lee et al., 2023).`,
          },
        ],
      },
    ],
    graphics: [
      {
        id: 'fig-4-1-img',
        imagePath: BOOK_IMAGES.anomalyGraph,
        caption: 'Figure 4.1: Blockchain Transaction Graph Contrasting Normal Commerce Clusters (Blue) with an Anomalous Peel-Chain & Phishing Hub (Crimson)',
        walkthrough: [
          'The dense slate-blue web represents ordinary everyday commerce—exchanges, merchants, and wallets interacting in organic communities.',
          'In the center, the glowing crimson hub collects inflows from scattered victim accounts and rapidly branches outward along linear peel-chain hops toward exit points.',
          'Graph Neural Networks learn to recognize these contrasting structural shapes automatically.',
        ],
      },
    ],
    diagrams: [
      {
        id: 'diag-4-1',
        caption: 'Figure 4.2: Phishing Star-Hub vs. Laundering Peel-Chain Graph Motifs',
        ascii: `PHISHING HUB (Many Victims -> 1 Collector):       PEEL CHAIN (Linear 2-Output Spine):
  [Victim 1] ──┐                                   [500 BTC] ─► (Tx1) ─► [0.5 BTC Exit]
  [Victim 2] ──┼──► [Phisher Hub] ─► [Cash-out]                   └────► [499.5 Change] ─► (Tx2) ─► [0.4 BTC Exit]
  [Victim 3] ──┘                                                                              └────► [499.1 Change]`,
        mermaid: `flowchart LR
  V1[Victim 1] --> P[Phisher Hub]
  V2[Victim 2] --> P
  V3[Victim 3] --> P
  P --> C[Laundering Vault]`,
        walkthrough: [
          'Phishing hubs have high in-degree from unconnected victims and very low out-degree.',
          'Peel chains maintain degree 2 at every step while shedding tiny fractions toward exit services.',
        ],
      },
    ],
    equations: [
      {
        id: 'eq-4-1',
        label: 'Equation 4.1: Peel-Chain Change Asymmetry Ratio',
        latex: 'R_{\\text{change}} = \\frac{V_{\\text{change}}}{V_{\\text{in}} - F}',
        plainEnglish: 'Measures what fraction of net spent coins goes back into a fresh change address. Peel chains typically exceed 0.90 (90%) repeatedly.',
        numericalExample: [
          'Input V_in = 100.0 BTC, Fee F = 0.01 BTC, Peeled Exit = 1.50 BTC, Change V_change = 98.49 BTC.',
          'R_change = 98.49 / (100.0 - 0.01) = 98.49 / 99.99 = 0.985 (98.5% forwarded!).',
        ],
        omml: [
          { type: 'sub', base: [{ type: 'run', text: 'R' }], sub: [{ type: 'run', text: 'change' }] },
          { type: 'run', text: ' = ' },
          {
            type: 'frac',
            num: [{ type: 'sub', base: [{ type: 'run', text: 'V' }], sub: [{ type: 'run', text: 'change' }] }],
            den: [
              { type: 'sub', base: [{ type: 'run', text: 'V' }], sub: [{ type: 'run', text: 'in' }] },
              { type: 'run', text: ' − F' },
            ],
          },
        ],
      },
      {
        id: 'eq-4-2',
        label: 'Equation 4.2: Shannon Anonymity Entropy of a Mixer Pool',
        latex: 'H(X) = -\\sum_{i=1}^{n} p_i \\log_2(p_i)',
        plainEnglish: 'Quantifies how uncertain an investigator is about which of n equal mixer depositors owns a specific withdrawal. Maximum entropy occurs when all n depositors are equally likely (p_i = 1/n).',
        numericalExample: [
          'If n = 8 equal depositors share a pool (p_i = 1/8 = 0.125 each):',
          'H(X) = -8 × (0.125 × log₂(0.125)) = -8 × (0.125 × -3) = 3.0 bits of anonymity.',
        ],
        omml: [
          { type: 'run', text: 'H' },
          { type: 'parens', inner: [{ type: 'run', text: 'X' }] },
          { type: 'run', text: ' = −' },
          {
            type: 'sum',
            sub: [{ type: 'run', text: 'i=1' }],
            sup: [{ type: 'run', text: 'n' }],
            body: [
              { type: 'sub', base: [{ type: 'run', text: 'p' }], sub: [{ type: 'run', text: 'i' }] },
              { type: 'run', text: ' log₂' },
              { type: 'parens', inner: [{ type: 'sub', base: [{ type: 'run', text: 'p' }], sub: [{ type: 'run', text: 'i' }] }] },
            ],
          },
        ],
      },
    ],
    paperSummaries: [
      {
        citation: 'Bartoletti, M., et al. (2020)',
        title: 'Dissecting Ponzi Schemes on Ethereum',
        venue: 'Future Generation Computer Systems (Elsevier)',
        problem: 'Systematically categorizing how fraudulent Ponzi smart contracts operate on Ethereum.',
        method: 'Audited bytecode and payout flows of 184 verified Ponzi contracts.',
        results: 'Identified four structural families (tree, chain, waterfall, handover) used as ground-truth labels in ML studies.',
      },
      {
        citation: 'Wu, J., et al. (2020)',
        title: 'Who Are the Phishers? Phishing Scam Detection on Ethereum via Network Embedding',
        venue: 'IEEE Trans. on Systems, Man, and Cybernetics: Systems',
        problem: 'Spotting scam wallets hidden among millions of ordinary Ethereum accounts.',
        method: 'Created trans2vec—random walks biased by transaction amounts and timestamps.',
        results: 'Demonstrated that temporal and financial edge weights clearly separate phishing hubs from normal users.',
      },
    ],
    caseStudy: {
      title: 'Case Study: WannaCry Ransomware & Immediate Mixer Cash-Out Failures (2017)',
      narrative: `During the 2017 WannaCry global cyberattack, malware infected hundreds of thousands of Windows PCs and demanded $300 in Bitcoin across three hardcoded wallet addresses. Because the entire world watched those three public addresses in real time, the attackers could not move a single Satoshi quietly. When they finally attempted to launder ~52 BTC through automated cross-chain swap services months later, public block explorers flagged the movement within minutes—proving how hard it is to hide once an address is tainted.`,
    },
    takeaways: [
      'Anomalous means statistically unusual; illicit means intentionally fraudulent or criminal.',
      'Phishing hubs exhibit high victim fan-in; peel chains exhibit repeated >90% change forwarding; smart Ponzis exhibit asymmetric early-investor payouts.',
      'Cross-chain bridges and mixers complicate tracking, motivating multi-hop graph and temporal AI models.',
    ],
    reviewQuestions: [
      {
        number: 1,
        question: 'Give an example of a transaction that is anomalous yet completely licit.',
        answer: 'A regulated cryptocurrency exchange sweeping $80 million between two of its own cold-storage vaults is anomalous in dollar size compared to typical transfers, yet completely legal.',
      },
      {
        number: 2,
        question: 'If a mixer pool has n = 16 equally likely depositors (p_i = 1/16), what is its Shannon entropy H(X)?',
        answer: 'H(X) = log₂(16) = 4.0 bits.',
      },
    ],
    references: [
      'Akcora, C. G., et al. (2020). BitcoinHeist: Topological data analysis for ransomware detection. IJCAI 2020.',
      'Bartoletti, M., et al. (2020). Dissecting Ponzi schemes on Ethereum. FGCS, Elsevier.',
      'Mazorra, B., et al. (2022). Do not rug on me: Uniswap V2 rug pulls. Mathematics.',
      'Wu, J., et al. (2020). Who are the phishers? Phishing scam detection on Ethereum. IEEE TSMC.',
    ],
  },
  {
    chapterNumber: 5,
    partLabel: 'Part II · The Anatomy of Blockchain Crime & Anomalies',
    title: 'Chapter 5: Blockchain Data Engineering and Transaction Graph Construction',
    subtitle: 'Turning raw hexadecimal blocks into clean transaction graphs, entity clusters, and ML-ready feature matrices.',
    learningObjectives: [
      'Trace the data pipeline from raw blockchain RPC nodes and tools like BlockSci and XBlock-ETH to clean CSV/Graph tables.',
      'Apply the two classic Bitcoin address clustering heuristics: Multi-Input Co-Spending and Shadow Change Detection.',
      'Distinguish homogeneous, heterogeneous, and temporal transaction graphs.',
      'Understand why feature standardization and neighborhood aggregation boost anomaly detection.',
    ],
    analogyIntro: `Imagine a detective walking into a warehouse filled with 10 million unorganized paper receipts dumped in cardboard boxes. Before any machine learning model can catch a criminal, someone has to sort those receipts, pin each sender and receiver onto a corkboard, connect them with colored yarn (**Graph Construction**), and write down neat summary cards for every person (**Feature Engineering**): *"How many transfers did they send today? What was their average amount? Did their neighbors get flagged?"*

Without clean data engineering, even the smartest neural network fails ("garbage in, garbage out"). Chapter 5 shows beginners exactly how researchers transform messy raw ledger hex bytes into the clean datasets powering AI detection.`,
    sections: [
      {
        id: 'ch5-s1',
        heading: '5.1 Extracting Raw Blocks via RPC Nodes, BlockSci, and XBlock',
        subsections: [
          {
            heading: 'From Raw JSON-RPC to Analytical Engines',
            body: `Raw blockchain nodes expose JSON-RPC APIs (\`getblock\`, \`gettransaction\`), which are far too slow for scanning 500 million historical transfers. Researchers therefore use high-speed analytical engines like **BlockSci** (Kalodner et al., 2020), an in-memory C++/Python parser up to 600x faster than SQL databases, or pre-curated academic repositories like **XBlock-ETH** (Zheng et al., 2020) and **Chartalist** (Shamsi et al., 2022).`,
          },
        ],
      },
      {
        id: 'ch5-s2',
        heading: '5.2 Address Clustering Heuristics: Multi-Input and Change-Address Rules',
        subsections: [
          {
            heading: 'Linking Multiple Addresses to One Real Owner',
            body: `1. **Multi-Input Heuristic:** If one Bitcoin transaction spends UTXOs from three different input addresses (` + '`Addr_1`, `Addr_2`, `Addr_3`' + `), whoever signed that transaction almost certainly controls the private keys to all three addresses (except in rare CoinJoin mixes).
2. **Shadow Change-Address Heuristic:** If a transaction has 1 input and 2 outputs where one output goes to a brand-new never-seen address with an odd fractional remainder (e.g., \`3.481927 BTC\`), that fresh address is likely the sender’s own change wallet (Meiklejohn et al., 2013).`,
          },
        ],
      },
      {
        id: 'ch5-s3',
        heading: '5.3 Modeling Ledgers as Graphs: Homogeneous, Heterogeneous, and Temporal',
        subsections: [
          {
            heading: 'Choosing the Right Graph Blueprint',
            body: `* **Homogeneous Graph:** Every node is the same type (e.g., all Ethereum wallets, or all Bitcoin transactions in the Elliptic dataset).
* **Heterogeneous Graph:** Nodes have distinct types—Externally Owned Accounts (EOAs), Smart Contracts, and ERC-20 Token contracts (Yu et al., 2022).
* **Temporal Multigraph:** Edges carry exact timestamps and amounts because **when** a payment occurs matters just as much as **who** sent it (Lin et al., 2020).`,
          },
        ],
      },
      {
        id: 'ch5-s4',
        heading: '5.4 Feature Engineering: Local vs. Aggregated Neighborhood Features',
        subsections: [
          {
            heading: 'Giving Machine Learning Models Eyes',
            body: `In tabular and graph ML, each node receives two groups of features (Weber et al., 2019):
* **Local Features:** Intrinsic stats like transaction fee, input/output count, total BTC/ETH moved, and lifetime active seconds.
* **Aggregated Neighborhood Features:** Summary statistics (mean, max, min, standard deviation) computed across a node’s 1-hop incoming and outgoing neighbors—letting simple models peek at local graph context!`,
          },
        ],
      },
      {
        id: 'ch5-s5',
        heading: '5.5 Benchmark Datasets: Elliptic, BitcoinHeist, XBlock-ETH, and Chartalist',
        subsections: [
          {
            heading: 'Standard Datasets Used Worldwide',
            body: `* **Elliptic (Weber et al., 2019):** 203,769 Bitcoin transactions, 234,355 directed edges, 166 features across 49 time steps (~2% illicit, ~21% licit, ~77% unknown).
* **Elliptic++ (Elmquist et al., 2023):** Extends Elliptic with 822,000+ wallet actor nodes.
* **BitcoinHeist (Akcora et al., 2020):** 2.9M+ daily Bitcoin address snapshots covering 29 ransomware families.
* **XBlock-ETH & Chartalist:** Standardized Ethereum phishing, Ponzi, and stablecoin shock benchmarks.`,
          },
        ],
      },
    ],
    graphics: [],
    diagrams: [
      {
        id: 'diag-5-1',
        caption: 'Figure 5.1: End-to-End Blockchain Data Engineering Pipeline (Raw Blocks to ML Feature Matrix)',
        ascii: `[Raw Ledger Blocks] ─► [Parser: BlockSci / XBlock] ─► [Clustering: Multi-Input] ─► [Graph G=(V,E)] ─► [Feature Matrix X]`,
        mermaid: `flowchart LR
  R[Raw RPC Blocks] --> P[BlockSci / XBlock ETL]
  P --> C[Address Clustering]
  C --> G[Directed Temporal Graph]
  G --> F[Local + 1-Hop Feature Matrix X]`,
        walkthrough: [
          'Raw hex blocks are extracted from a full node using high-speed parsers like BlockSci.',
          'Clustering heuristics merge multiple addresses belonging to the same wallet owner.',
          'Transactions and entities are represented as directed temporal graphs, then summarized into numerical feature vectors X.',
        ],
      },
    ],
    equations: [
      {
        id: 'eq-5-1',
        label: 'Equation 5.1: Adjacency Matrix & Node Total Degree Centrality',
        latex: 'C_D(v) = \\sum_{u \\in V} A_{uv} + \\sum_{w \\in V} A_{vw}',
        plainEnglish: 'Total degree centrality of wallet v equals the sum of its incoming transaction links (in-degree) plus its outgoing transaction links (out-degree).',
        numericalExample: [
          'Suppose wallet v receives 12 incoming transfers and sends 3 outgoing transfers.',
          'C_D(v) = 12 + 3 = 15 total connections.',
        ],
        omml: [
          { type: 'sub', base: [{ type: 'run', text: 'C' }], sub: [{ type: 'run', text: 'D' }] },
          { type: 'parens', inner: [{ type: 'run', text: 'v' }] },
          { type: 'run', text: ' = ' },
          {
            type: 'sum',
            sub: [{ type: 'run', text: 'u∈V' }],
            body: [{ type: 'sub', base: [{ type: 'run', text: 'A' }], sub: [{ type: 'run', text: 'uv' }] }],
          },
          { type: 'run', text: ' + ' },
          {
            type: 'sum',
            sub: [{ type: 'run', text: 'w∈V' }],
            body: [{ type: 'sub', base: [{ type: 'run', text: 'A' }], sub: [{ type: 'run', text: 'vw' }] }],
          },
        ],
      },
      {
        id: 'eq-5-2',
        label: 'Equation 5.2: Z-Score Feature Standardization (Used Before ML Training)',
        latex: 'x\'_i = \\frac{x_i - \\mu}{\\sigma}',
        plainEnglish: 'Centers every feature at mean 0 and scales variance to 1 so huge units (like seconds) do not overpower tiny ratios (like 0.95).',
        numericalExample: [
          'Wait time x_i = 3600 s, dataset mean μ = 1800 s, standard deviation σ = 900 s.',
          'Standardized value x\'_i = (3600 - 1800) / 900 = +2.0.',
        ],
        omml: [
          { type: 'sub', base: [{ type: 'run', text: 'x′' }], sub: [{ type: 'run', text: 'i' }] },
          { type: 'run', text: ' = ' },
          {
            type: 'frac',
            num: [{ type: 'sub', base: [{ type: 'run', text: 'x' }], sub: [{ type: 'run', text: 'i' }] }, { type: 'run', text: ' − μ' }],
            den: [{ type: 'run', text: 'σ' }],
          },
        ],
      },
    ],
    paperSummaries: [
      {
        citation: 'Kalodner, H., et al. (2020)',
        title: 'BlockSci: Design and Applications of a Blockchain Analysis Platform',
        venue: 'USENIX Security 2020',
        problem: 'Standard SQL databases took days to traverse multi-hop UTXO chains.',
        method: 'Designed an in-memory pointer-based graph engine in C++ with Python bindings.',
        results: 'Accelerated graph analytics up to 600x, unlocking large-scale ML research.',
      },
      {
        citation: 'Weber, M., et al. (2019)',
        title: 'Anti-Money Laundering in Bitcoin: Experimenting with GCNs (Elliptic)',
        venue: 'ACM KDD ’19 Workshop',
        problem: 'Lack of large, clean, publicly labeled AML datasets for academic benchmarking.',
        method: 'Released 203,769 transactions with 94 local + 72 aggregated neighbor features.',
        results: 'Became the #1 benchmark dataset in blockchain anomaly detection literature.',
      },
    ],
    caseStudy: {
      title: 'Case Study: Inside the Elliptic Bitcoin Dataset Structure',
      narrative: `In the **Elliptic Dataset**, each node is a Bitcoin transaction and each directed edge represents an output spent as an input by the next transaction. Of the 203,769 nodes, **4,545 (2.2%)** are confirmed illicit (scams, ransomware, darknet markets), **42,019 (20.6%)** are confirmed licit (exchanges, miners, legal merchants), and **157,205 (77.2%)** are unlabeled! Furthermore, transactions are split into **49 discrete two-week time steps**. At time step 43, a real-world darknet market shutdown occurred—causing sudden "concept drift" that broke naive static models trained only on earlier time steps.`,
    },
    takeaways: [
      'Multi-input co-spending and shadow change detection turn anonymous addresses into entity clusters.',
      'Combining local transaction stats with 1-hop aggregated neighbor stats dramatically improves classification.',
      'Standardizing features onto a common Z-score scale prevents large units from biasing distance-based models.',
    ],
    reviewQuestions: [
      {
        number: 1,
        question: 'Why does the multi-input heuristic fail on CoinJoin transactions?',
        answer: 'Because in a CoinJoin transaction, many unrelated users deliberately pool their inputs together into one shared transaction, so those inputs do not share a single owner.',
      },
      {
        number: 2,
        question: 'Why did the Elliptic authors include 72 aggregated 1-hop neighbor features alongside 94 local features?',
        answer: 'So tabular classifiers (like Random Forest) can observe whether a transaction’s immediate financial neighbors also show suspicious fees, volumes, or fan-out patterns.',
      },
    ],
    references: [
      'Elmquist, D., et al. (2023). Elliptic++: Multi-relational actor-transaction graphs. IEEE BigData.',
      'Kalodner, H., et al. (2020). BlockSci: Design and applications of a blockchain analysis platform. USENIX Security 2020.',
      'Shamsi, K., et al. (2022). Chartalist: Labeled graph datasets for blockchains. NeurIPS 2022.',
      'Zheng, Z., et al. (2020). XBlock-ETH: Extracting and exploring blockchain data from Ethereum. IEEE OJCS.',
    ],
  },
];
