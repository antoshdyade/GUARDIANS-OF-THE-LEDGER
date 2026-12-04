import { BOOK_IMAGES, type BookChapter } from './bookTypes';

export const CHAPTERS_PART_2: BookChapter[] = [
  {
    chapterNumber: 4,
    partLabel: 'Part II · The Anatomy of Blockchain Crime & Anomalies',
    title: 'Chapter 4: Taxonomy of Anomalous and Illicit Blockchain Transactions',
    subtitle: 'Distinguishing harmless statistical outliers from phishing scams, smart Ponzi schemes, rug pulls, ransomware flows, peel chains, and cross-chain mixers.',
    learningObjectives: [
      'Explain the vital distinction between a statistically "anomalous" transaction and a genuinely "illicit" criminal transaction.',
      'Recognize the exact structural graph fingerprints of phishing star-hubs, smart Ponzi payouts, and Uniswap rug pulls.',
      'Trace how ransomware gangs collect victim payments and route proceeds into laundering peel chains, CoinJoin, and mixers.',
      'Calculate Peel-Chain Change Asymmetry Ratios and Mixer Shannon Anonymity Entropy step-by-step by hand.',
      'Understand cross-chain bridge exploits and multi-ledger asset hopping.',
    ],
    analogyIntro: `Imagine standing on an elevated overpass overlooking a crowded metropolitan train station during Tuesday morning rush hour. Hundreds of commuters walk purposefully in predictable streams toward ticket turnstiles, coffee kiosks, and train platforms. Suddenly, your eyes catch one person wearing a heavy winter trench coat in mid-July who stops every ten feet to hand small sealed envelopes to ten total strangers before sprinting toward a locked service door.

Pause and ask a critical security question: **is that person guaranteed to be a criminal?** No! Perhaps they are a theater actor running a promotional scavenger hunt, or handing out surprise party invitations. Their behavior is definitely **anomalous**—meaning it breaks every everyday statistical norm of the crowd—and it richly deserves closer inspection. However, "unusual" does not automatically mean "illegal."

On public blockchains, that exact distinction separates rookie false-alarm detectors from seasoned forensic guardians:
* When Coinbase moves $250 million from one hot wallet to one of its own cold-storage vaults, that single transfer looks wildly **anomalous** in dollar size compared to an average $40 coffee payment—yet it is 100% **licit** (legal).
* Conversely, when a phishing syndicate receives $150 from 400 ordinary retail victims and merges everything within 8 minutes toward a darknet cash-out desk, that pattern is both structurally **anomalous** and **illicit**.

Chapter 4 serves as your complete field guide to every major financial crime pattern hiding inside modern blockchains.`,
    sections: [
      {
        id: 'ch4-s1',
        heading: '4.1 Defining “Anomalous” vs. “Illicit” in Pseudonymous Ledgers',
        subsections: [
          {
            heading: 'Four Quadrants of On-Chain Behavior & Minimizing False Alarms',
            body: `In blockchain data science, every transaction falls into one of two overlapping categories:
1. **Normal & Licit (>95% of ledger traffic):** Everyday wallet transfers, DEX swaps, NFT purchases, and miner payouts following ordinary amount, frequency, and gas distributions.
2. **Anomalous yet Licit (Benign Outliers):** Exchange cold-wallet sweeps, institutional OTC settlements, airdrop distribution contracts firing 5,000 micro-transfers in one minute, or legitimate privacy-conscious CoinJoin users.
3. **Anomalous & Illicit (Clear Threat Signals):** Exploit drains, automated peel chains, fan-in phishing hubs, and ransomware consolidation sweeps.
4. **Camouflaged Illicit (Adversarial Evasion):** Clever launderers deliberately mimicking normal transaction sizes (` + '`0.05 BTC`' + ` or ` + '`200 USDC`' + `) or mimicking exchange payout timing so simple amount-threshold rules fail!

Because freezing an innocent user’s funds causes customer outrage and legal liability, modern AI guardians combine **behavioral statistics** (fee urgency, time gaps, split ratios) with **multi-hop graph structure** (who interacted with whom) to isolate genuinely malicious intent.`,
          },
        ],
      },
      {
        id: 'ch4-s2',
        heading: '4.2 Phishing Scams, Rug Pulls, and Smart Ponzi Schemes',
        subsections: [
          {
            heading: 'How Social Engineering & Fraudulent Contracts Prey on Newcomers',
            body: `Three social-deception frauds account for billions in retail cryptocurrency losses every cycle:
* **Phishing Scams (Star-Hub Fan-In):** Attackers build fake Discord announcements, bogus NFT mint sites, or typosquatted Uniswap URLs tricking victims into signing malicious token \`approve()\` permissions or sending ETH directly. On the Ethereum graph, a phishing wallet displays a striking **star-hub / fan-in geometry**: hundreds of unrelated retail addresses send small one-time deposits *into* the scammer hub (high in-degree, zero recurring relationship), followed by rapid consolidation outbound into a central laundering vault (Wu et al., 2020; Yuan et al., 2020).
* **Smart Ponzi Schemes:** Just like Charles Ponzi’s 1920 postage-stamp scam, fraudulent smart contracts promise *"2% guaranteed daily interest!"* while running zero real business. Every payout to early investors comes strictly from deposits contributed by newer victims. Bartoletti et al. (2020) audited 184 verified Ethereum Ponzis and classified four structural shapes—**array-based**, **tree-based**, **handover**, and **waterfall**—noting that the contract creator almost always pockets a disproportionate upfront fee while $>85\\%$ of late participants lose everything.
* **DeFi Rug Pulls:** Dishonest founders launch a hyped token pair on Uniswap V2, lock small initial reserves, lure thousands of retail buyers into swapping ETH for the shiny new token, and suddenly trigger a hidden admin backdoor (\`mintInfinite()\` or \`removeLiquidity()\`), draining every drop of ETH out of the pool in one block and leaving victims holding worthless tokens (Mazorra et al., 2022).`,
          },
        ],
      },
      {
        id: 'ch4-s3',
        heading: '4.3 Ransomware Payments, Darknet Markets, and Extortion Flows',
        subsections: [
          {
            heading: 'Tracing Extortion Proceeds From Victim Laptops to Cash-Out Desks',
            body: `Unlike phishing scammers who trick users voluntarily, **ransomware** operators (such as CryptoLocker, Locky, WannaCry, and modern REvil/LockBit variants) break into hospital, university, or corporate servers, encrypt vital patient or business files, and display a ransom countdown clock demanding Bitcoin payment to a dedicated address.

Why are ransomware transactions detectable mathematically?
1. **Fresh Single-Purpose Collection Addresses:** Many strains generate one unique Bitcoin address per infected hospital so criminals know who paid. Victim payments arrive as isolated inputs with zero prior relationship to the criminal cluster.
2. **Co-Spend Consolidation Sweeps:** Once ten victims pay their ransoms, the gang executes a **many-to-one consolidation transaction** merging all ten separate UTXOs together so they can move the lump sum—instantly linking all ten victim addresses under the Multi-Input Heuristic!
3. **24-Hour Chainlet Bursts:** Akcora et al. (2020) showed that ransomware families exhibit recurring 24-hour UTXO split-and-merge geometric shapes ("chainlets") distinct from normal merchant checkouts.`,
          },
        ],
      },
      {
        id: 'ch4-s4',
        heading: '4.4 Money Laundering Mechanics: Peel Chains, Mixers, and CoinJoin',
        subsections: [
          {
            heading: 'How Thieves Try to Wash Stolen Coins—and Where They Slip Up',
            body: `Stealing $10 million in Bitcoin or Ether is useless unless thieves can convert digital coins into spendable fiat money or clean assets without triggering exchange compliance alarms. Launderers rely on three main obfuscation tools:
1. **Peel Chains:** Taking a giant stolen UTXO (say, ` + '`500 BTC`' + `) and performing 50+ rapid consecutive transactions where each step "peels off" a tiny amount (` + '`0.8 BTC`' + `) toward a retail gift-card vendor or unregulated off-ramp while pushing **>95% of the remaining balance** (` + '`499.19 BTC`' + `) into a fresh change wallet. Because each step rigidly uses 1 input and 2 outputs with extreme asymmetry, peel chains stand out like straight highways across transaction graphs!
2. **CoinJoin Protocols:** Cooperative privacy wallets allow 10–50 users to pool identical amounts (e.g., everyone puts in ` + '`0.1 BTC`' + ` and takes out ` + '`0.1 BTC`' + ` to a fresh address) inside one shared mega-transaction, breaking naive multi-input ownership assumptions.
3. **Cryptographic Mixers (e.g., Tornado Cash):** Users deposit fixed standardized denominations (` + '`1 ETH`, `10 ETH`, `100 ETH`' + `) into a smart contract vault, wait hours or days, and submit a **Zero-Knowledge Proof (zk-SNARK)** proving *"I deposited 10 ETH earlier without revealing which deposit row was mine!"* to withdraw 10 clean ETH into a brand-new address. Even against ZK mixers, behavioral analysts spot timing correlation (depositing 100 ETH and withdrawing 100 ETH 4 minutes later when nobody else entered the pool!) and gas-funding reuse.`,
          },
        ],
      },
      {
        id: 'ch4-s5',
        heading: '4.5 DeFi Exploits, Bridge Hacks, and Cross-Chain Laundering',
        subsections: [
          {
            heading: 'Chain-Hopping Across Bridges and Decentralized Aggregators',
            body: `Before 2020, thieves mostly laundered Bitcoin inside Bitcoin. Today, automated exploit bots drain USDC or ETH on Ethereum, swap everything immediately inside Uniswap or Curve (preventing centralized stablecoin issuers like Tether or Circle from blacklisting frozen tokens!), and push proceeds across **cross-chain bridges** (such as Wormhole, THORChain, or RenBridge) onto Bitcoin, Monero, Solana, or BNB Chain within minutes (Lee et al., 2023). Modern cross-chain anomaly detectors correlate **deposit timestamp**, **exact bridged dollar amount minus bridge fee**, and **destination mint event** across separate blockchains simultaneously!`,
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
          'The dense slate-blue network represents ordinary everyday commerce—exchanges, merchants, and wallets trading organically in tight clusters.',
          'At center-right, the glowing crimson hub collects scattered inflows from unconnected victims and branches along linear peel-chain hops toward exit points.',
          'Graph Neural Networks learn to classify these contrasting structural topologies automatically without brittle hard-coded thresholds.',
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
          'Phishing hubs display very high victim fan-in (dozens of unrelated senders) paired with low fan-out (1–2 consolidation vaults).',
          'Peel chains trace a recognizable 2-output spine shedding small cash-out fragments while keeping >90% change momentum.',
        ],
      },
    ],
    equations: [
      {
        id: 'eq-4-1',
        label: 'Equation 4.1: Peel-Chain Change Asymmetry Ratio',
        latex: 'R_{\\text{change}} = \\frac{V_{\\text{change}}}{V_{\\text{in}} - F}',
        plainEnglish: 'Measures what fraction of net spent coins flows onward into a fresh change address. Persistent sequences with R_change > 0.90 strongly indicate automated peel-chain laundering.',
        numericalExample: [
          'Input V_in = 100.00 BTC, Miner Fee F = 0.01 BTC → Net spendable = 99.99 BTC.',
          'Peeled Exit = 1.50 BTC, Fresh Change Output V_change = 98.49 BTC.',
          'R_change = 98.49 / 99.99 = 0.985 (98.5% forwarded onward — classic peel-chain signature!).',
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
        plainEnglish: 'Measures how many "bits of uncertainty" hide the true owner among n candidate mixer depositors. Larger entropy means stronger anonymity; low entropy exposes the depositor.',
        numericalExample: [
          'Case A: n = 8 equal depositors share a pool (each has probability p_i = 1/8 = 0.125).',
          'H(X) = -8 × (0.125 × log₂(0.125)) = -8 × (0.125 × -3) = 3.0 bits of anonymity.',
          'Case B: Attacker withdraws immediately when only n = 2 deposits match the timeframe → H(X) = log₂(2) = 1.0 bit (50/50 guess!).',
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
        problem: 'Systematically categorizing how smart contract Ponzi schemes conceal fraud inside open-source bytecode.',
        method: 'Audited source code, bytecode, and historical payout distributions of 184 verified Ponzi contracts.',
        results: 'Established four core Ponzi architectures and created the benchmark ground-truth dataset used worldwide.',
      },
      {
        citation: 'Wu, J., et al. (2020)',
        title: 'Who Are the Phishers? Phishing Scam Detection on Ethereum via Network Embedding',
        venue: 'IEEE Trans. on Systems, Man, and Cybernetics: Systems',
        problem: 'Separating active phishing scam hubs from millions of benign Ethereum accounts.',
        method: 'Developed trans2vec—biased random walks prioritizing transfer amounts and temporal proximity.',
        results: 'Proved financial weight and edge timing dramatically sharpen phishing classification accuracy.',
      },
    ],
    caseStudy: {
      title: 'Case Study: WannaCry Ransomware & Public Taint Failure (2017)',
      narrative: `In May 2017, the **WannaCry** ransomware worm infected over 200,000 Windows computers across hospitals, rail systems, and corporations in 150 countries, encrypting hard drives and demanding $300 in Bitcoin sent to one of **three hardcoded Bitcoin addresses**. Because every news outlet and cybersecurity tracker immediately placed those three addresses onto public watchlists, the attackers faced a severe dilemma: global exchanges instantly refused any coin touching those addresses!

For nearly three months, the ~52 BTC ransom balance sat untouched while law enforcement watched block by block. When the perpetrators finally tried moving coins in August 2017 through automated instant-swap services (ShapeShift) into privacy-focused Monero, automated taint trackers alerted ShapeShift within minutes—allowing operators to freeze and blacklist suspicious relay flows and trace downstream links.`,
    },
    takeaways: [
      'Anomalous means statistically unusual; illicit means fraudulent or criminal—combining graph structure with behavioral signals avoids false positives.',
      'Phishing hubs create high fan-in star shapes; peel chains create >90% change spines; Ponzis create early-joiner payout skew.',
      'Mixer entropy quantifies true uncertainty; impatience (withdrawing too fast) collapses anonymity entropy instantly.',
    ],
    reviewQuestions: [
      {
        number: 1,
        question: 'Give a realistic example of a blockchain transaction that is anomalous yet completely licit.',
        answer: 'A regulated cryptocurrency exchange sweeping $80 million from its hot deposit wallet into an internal cold-storage multisig vault—extreme dollar size compared to normal transfers, yet completely lawful.',
      },
      {
        number: 2,
        question: 'If a peel-chain transaction spends a 50.0 BTC input with 0.02 BTC miner fee and forwards 48.98 BTC to change (peeling 1.00 BTC), calculate R_change.',
        answer: 'R_change = 48.98 / (50.00 - 0.02) = 48.98 / 49.98 = 0.980 (98.0% forwarded!).',
      },
      {
        number: 3,
        question: 'If a Tornado Cash pool holds n = 16 equally likely depositors (p_i = 1/16), compute its Shannon anonymity entropy H(X).',
        answer: 'H(X) = log₂(16) = 4.0 bits of anonymity.',
      },
      {
        number: 4,
        question: 'Why do modern DeFi hackers immediately swap stolen USDC into Ether inside Uniswap instead of holding USDC?',
        answer: 'Because centralized stablecoin contracts (like USDC/USDT) contain admin freeze/blacklist functions, whereas native ETH or decentralized assets cannot be frozen centrally.',
      },
    ],
    references: [
      'Akcora, C. G., et al. (2020). BitcoinHeist: Topological data analysis for ransomware detection. IJCAI 2020.',
      'Bartoletti, M., et al. (2020). Dissecting Ponzi schemes on Ethereum. Future Generation Computer Systems, Elsevier.',
      'Lee, S., Kim, H., & Gervais, A. (2023). Cross-chain bridge attack forensics. ACM CCS / IEEE.',
      'Mazorra, B., et al. (2022). Do not rug on me: Uniswap V2 rug pulls. Mathematics.',
      'Wu, J., et al. (2020). Who are the phishers? Phishing scam detection on Ethereum. IEEE TSMC.',
    ],
  },
  {
    chapterNumber: 5,
    partLabel: 'Part II · The Anatomy of Blockchain Crime & Anomalies',
    title: 'Chapter 5: Blockchain Data Engineering and Transaction Graph Construction',
    subtitle: 'Transforming raw hexadecimal blocks into entity clusters, homogeneous/heterogeneous/temporal graphs, and standardized ML feature matrices.',
    learningObjectives: [
      'Trace the complete ETL pipeline from raw blockchain JSON-RPC nodes through BlockSci and XBlock-ETH to tabular CSVs and graphs.',
      'Apply Bitcoin’s two classic address-clustering heuristics (Multi-Input Co-Spending and Shadow Change Detection) and know when CoinJoin breaks them.',
      'Compare Homogeneous graphs, Heterogeneous multi-type graphs, and Temporal Multigraphs.',
      'Distinguish Local transaction features from 1-Hop Aggregated Neighborhood features and standardize values using Z-scores.',
      'Understand the exact composition of four gold-standard academic benchmarks: Elliptic, Elliptic++, BitcoinHeist, and XBlock-ETH.',
    ],
    analogyIntro: `Imagine walking into an old courthouse warehouse where clerks have tossed **ten million crumpled paper receipts** into giant cardboard boxes. Suppose someone hands you a magnifying glass and says: *"Find every financial crime syndicate inside this room!"*

Where do you even begin? Before any clever artificial intelligence algorithm can spot a pattern, you first have to build a clean **forensic corkboard**:
1. Pull each raw receipt out of the boxes and type its timestamp, sender ID, receiver ID, and amount into a fast digital spreadsheet (**Block Parsing & ETL**).
2. Notice that the same person often owns five different wallets—so whenever one transfer merges three wallets together to pay a bill, staple those three cards together (**Address Clustering**).
3. Pin every wallet onto your giant wall and stretch colored yarn arrows from senders to receivers (**Transaction Graph Construction**).
4. Write a tidy summary card underneath every pin (*"Sent 14 transfers today; average fee $18; 2 neighbors flagged yesterday"*) so a computer model can read numerical features effortlessly (**Feature Engineering**).

In data science, clean engineering decides 80% of your accuracy. Garbage data fed into a cutting-edge Graph Neural Network produces garbage predictions; clean, standardized neighborhood features allow even beginner models to catch sophisticated fraudsters!`,
    sections: [
      {
        id: 'ch5-s1',
        heading: '5.1 Extracting Raw Blocks via RPC Nodes, BlockSci, and XBlock',
        subsections: [
          {
            heading: 'Why Raw JSON-RPC Is Too Slow—and How Academic Engines Solve It',
            body: `Every Bitcoin Core or Ethereum Geth node exposes a **JSON-RPC interface** (\`getblock\`, \`getrawtransaction\`, \`eth_getLogs\`). While JSON-RPC works wonderfully for checking one wallet balance, scanning 800,000+ Bitcoin blocks (~600 GB+) via sequential RPC calls takes days or weeks!

To unlock interactive research across billions of edges, computer scientists created specialized analytical engines:
* **BlockSci (Kalodner et al., 2020):** An open-source, in-memory C++ graph engine with Python bindings that stores compressed UTXO pointers in RAM—traversing 500 million transactions up to **600× faster** than standard SQL databases!
* **XBlock-ETH & Chartalist (Zheng et al., 2020; Shamsi et al., 2022):** Ready-to-download academic repositories providing pre-parsed Ethereum traces, internal smart contract calls, ERC-20 transfers, and verified scam/Ponzi labels so beginners can focus directly on modeling without running expensive archive nodes.`,
          },
        ],
      },
      {
        id: 'ch5-s2',
        heading: '5.2 Address Clustering Heuristics: Multi-Input and Change-Address Rules',
        subsections: [
          {
            heading: 'Peeling Back Pseudonyms: Worked Clustering Walkthrough',
            body: `Because Bitcoin wallets encourage generating a brand-new address for every payment, one real user might control 50 addresses. Forensic tools group those addresses back into one unified **Entity / Cluster** using two famous heuristics (Meiklejohn et al., 2013):
1. **Heuristic 1 — Multi-Input Co-Spending:** Suppose Transaction ` + '`Tx_99`' + ` spends three separate UTXO inputs belonging to ` + '`Addr_A`, `Addr_B`, and `Addr_C`' + `. Because every input requires a valid private-key ECDSA signature, all three addresses almost certainly belong to the **same owner** (who opened one wallet app and merged their spare change together)!
   * *Crucial Caveat:* Cooperative **CoinJoin** transactions intentionally gather 20 strangers’ inputs into one transaction; blind multi-input clustering would falsely merge strangers unless CoinJoin patterns are filtered first!
2. **Heuristic 2 — Shadow Change-Address Detection:** Suppose Alice spends ` + '`5.0 BTC`' + ` to send ` + '`1.2500 BTC`' + ` to a coffee wholesaler (` + '`Addr_KnownShop`' + `), and sends ` + '`3.74892145 BTC`' + ` to a brand-new, never-before-seen address ` + '`Addr_Fresh`' + `. Because ` + '`Addr_Fresh`' + ` was never used previously and receives an unrounded leftover fraction, it is likely Alice’s own **change address**!`,
          },
        ],
      },
      {
        id: 'ch5-s3',
        heading: '5.3 Modeling Ledgers as Graphs: Homogeneous, Heterogeneous, and Temporal',
        subsections: [
          {
            heading: 'Three Ways to Draw a Blockchain Corkboard',
            body: `Depending on what threat you want to catch, researchers construct one of three mathematical graphs $G = (V, E)$:
* **Homogeneous Graph:** Every node $v \\in V$ represents the exact same kind of object (e.g., all nodes are Bitcoin transactions in **Elliptic**, or all nodes are Ethereum wallets). Simple and compatible with vanilla GCN/GAT models.
* **Heterogeneous Graph:** Nodes carry distinct role labels—**Externally Owned Accounts (EOAs)** owned by humans, **Smart Contracts**, and **ERC-20 Token Contracts**—while edges carry role labels (` + '`ETH_transfer`, `Token_approve`, `Contract_deploy`' + `) (Yu et al., 2022).
* **Temporal Multigraph:** Edges keep exact timestamps $(u, v, \\text{amount}, t)$ and allow multiple parallel arrows between two wallets over time. Timing exposes burst laundering immediately (Lin et al., 2020)!`,
          },
        ],
      },
      {
        id: 'ch5-s4',
        heading: '5.4 Feature Engineering: Local vs. Aggregated Neighborhood Features',
        subsections: [
          {
            heading: 'Why 1-Hop Context Gives Tabular Models Superpowers',
            body: `Before feeding a node into Random Forest, XGBoost, or an Autoencoder, engineers extract two complementary sets of columns (Weber et al., 2019):
* **Local Intrinsic Features:** Properties measurable strictly from the node itself: number of inputs/outputs, transaction fee, total value transferred, fee-per-byte ratio, time since wallet creation, and active lifespan.
* **Aggregated Neighborhood Features:** Summary statistics (**minimum, maximum, mean, standard deviation**) computed across all incoming 1-hop predecessor nodes and outgoing 1-hop successor nodes! Why does this help? Suppose a criminal wallet splits $100 into a completely ordinary-looking transfer—its *local* features look benign, yet its **1-hop predecessor** has abnormal input counts and extreme fees! Aggregated features let classical non-graph models "peek" one step upstream and downstream automatically.`,
          },
        ],
      },
      {
        id: 'ch5-s5',
        heading: '5.5 Benchmark Datasets: Elliptic, BitcoinHeist, XBlock-ETH, and Chartalist',
        subsections: [
          {
            heading: 'Four Public Datasets Every Student Should Know',
            body: `* **Elliptic (Weber et al., 2019):** 203,769 Bitcoin transactions, 234,355 directed UTXO edges, and 166 features (94 local + 72 aggregated) across **49 two-week time steps**: **2.2% illicit**, **20.6% licit**, and **77.2% unknown**.
* **Elliptic++ (Elmquist et al., 2023):** Extends Elliptic by adding **822,000+ wallet actor nodes** alongside transactions.
* **BitcoinHeist (Akcora et al., 2020):** Over 2.9 million daily address records spanning 29 verified ransomware families using topological chainlet features.
* **XBlock-ETH & Chartalist:** Curated Ethereum phishing, Ponzi contract, DeFi exploit, and stablecoin crash datasets.`,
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
          'Raw binary blocks are decoded at high speed using BlockSci or pre-parsed XBlock archives.',
          'Multi-input and change-address heuristics merge co-owned addresses into entity clusters.',
          'Transactions and entities are modeled as a directed temporal graph, then summarized into standardized numeric feature matrices X.',
        ],
      },
    ],
    equations: [
      {
        id: 'eq-5-1',
        label: 'Equation 5.1: Adjacency Matrix & Node Total Degree Centrality',
        latex: 'C_D(v) = \\sum_{u \\in V} A_{uv} + \\sum_{w \\in V} A_{vw}',
        plainEnglish: 'Total degree centrality of wallet v sums all incoming payment links (in-degree) plus all outgoing payment links (out-degree).',
        numericalExample: [
          'Suppose a phishing hub wallet v receives 120 incoming victim payments and sends 3 consolidation transfers outbound.',
          'In-degree = 120, Out-degree = 3 → Total Degree Centrality C_D(v) = 120 + 3 = 123 (extreme star asymmetry!).',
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
        plainEnglish: 'Shifts and scales every numerical feature so mean equals 0 and standard deviation equals 1—preventing giant units like Unix timestamps from drowning out tiny ratios like 0.95.',
        numericalExample: [
          'Suppose transaction idle wait time x_i = 3,600 seconds, dataset average μ = 1,800 s, standard deviation σ = 900 s.',
          'Standardized value x\'_i = (3,600 - 1,800) / 900 = 1,800 / 900 = +2.00.',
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
        problem: 'Relational SQL databases took days to run multi-hop Bitcoin graph traversals.',
        method: 'Built an in-memory pointer-based UTXO graph parser in C++ with Python bindings.',
        results: 'Accelerated graph analytics up to 600x, unlocking modern academic ML pipelines.',
      },
      {
        citation: 'Weber, M., et al. (2019)',
        title: 'Anti-Money Laundering in Bitcoin: Experimenting with GCNs (Elliptic)',
        venue: 'ACM KDD ’19 Anomaly Detection Workshop',
        problem: 'Absence of a large, clean, time-ordered Bitcoin AML benchmark dataset.',
        method: 'Released 203,769 transactions with 94 local + 72 1-hop aggregated neighbor features.',
        results: 'Became the #1 benchmark dataset in blockchain anomaly detection literature.',
      },
    ],
    caseStudy: {
      title: 'Case Study: Inside the Elliptic Bitcoin Dataset & Concept Drift at Time Step 43',
      narrative: `In the **Elliptic Dataset**, each node represents a Bitcoin transaction and each directed edge tracks an output spent onward as an input. Out of **203,769 nodes**, **4,545 (2.2%)** are confirmed illicit (scams, ransomware, darknet markets), **42,019 (20.6%)** are confirmed licit (regulated exchanges, miners, legitimate merchants), and **157,205 (77.2%)** remain **unlabeled**.

Crucially, Elliptic splits transactions chronologically into **49 discrete two-week snapshots**. Around **time step 43**, law enforcement abruptly shut down a major darknet marketplace! Immediately afterward, illicit actors altered their UTXO splitting habits—and **every static supervised model trained on steps 1–34 suffered a sudden F1 drop at step 43**. That famous real-world observation proved why blockchain AI detectors cannot simply be trained once and forgotten; they require continuous temporal retraining and drift monitoring.`,
    },
    takeaways: [
      'Analytical engines like BlockSci and curated benchmarks like XBlock-ETH bypass slow JSON-RPC extraction.',
      'Multi-input and shadow change heuristics cluster Bitcoin addresses, though CoinJoin must be filtered out carefully.',
      'Combining local features with 1-hop aggregated neighbor stats boosts detection accuracy dramatically.',
      'Feature standardization prevents huge raw numbers from overpowering subtle ratios.',
    ],
    reviewQuestions: [
      {
        number: 1,
        question: 'Why must forensic pipelines filter out CoinJoin transactions before applying the Multi-Input Co-Spending Heuristic?',
        answer: 'Because CoinJoin intentionally combines inputs from dozens of unrelated privacy-seeking users inside one shared transaction; applying multi-input clustering blindly would falsely merge innocent strangers into the same entity.',
      },
      {
        number: 2,
        question: 'What is the difference between a Homogeneous transaction graph and a Heterogeneous Ethereum graph?',
        answer: 'A Homogeneous graph treats every node as one uniform type (e.g., all wallets), whereas a Heterogeneous graph explicitly distinguishes EOAs, Smart Contracts, and Token Contracts alongside distinct edge types.',
      },
      {
        number: 3,
        question: 'Why did the Elliptic dataset include 72 aggregated 1-hop neighbor features alongside 94 local features?',
        answer: 'So tabular algorithms like Random Forest and XGBoost can inspect whether a transaction’s immediate upstream senders or downstream receivers exhibit suspicious fees, volumes, or fan-out shapes.',
      },
      {
        number: 4,
        question: 'If feature x_i = 500 has dataset mean μ = 200 and standard deviation σ = 150, what is its standardized Z-score?',
        answer: 'x\'_i = (500 - 200) / 150 = 300 / 150 = +2.0.',
      },
    ],
    references: [
      'Elmquist, D., et al. (2023). Elliptic++: Extending Bitcoin AML detection to multi-relational actor-transaction graphs. IEEE BigData.',
      'Kalodner, H., et al. (2020). BlockSci: Design and applications of a blockchain analysis platform. USENIX Security 2020.',
      'Meiklejohn, S., et al. (2013). A fistful of Bitcoins. ACM IMC 2013.',
      'Shamsi, K., et al. (2022). Chartalist: Labeled graph datasets for blockchains. NeurIPS 2022.',
      'Weber, M., et al. (2019). Anti-money laundering in Bitcoin: Experimenting with GCNs. KDD ’19 Workshop.',
      'Zheng, Z., et al. (2020). XBlock-ETH: Extracting and exploring blockchain data from Ethereum. IEEE OJCS.',
    ],
  },
];
