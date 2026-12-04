import type { BookSection } from './bookTypes';

export const EXTENDED_CASES_PART: Record<number, BookSection[]> = {
  2: [
    {
      id: 'ch2-s13',
      heading: '2.13 Beginner Step-by-Step Lab: Reading Network Gossip Latency & Stale-Rate Alerts',
      subsections: [
        {
          heading: 'Tracing One Real-Time Mempool Front-Run Race Second by Second',
          body: [
            'To connect consensus mechanics directly to anomaly detection, walk through a 12-second Ethereum slot clock at `14:22:00 UTC`:',
            '* **`00.0s` — Opportunity Appears:** A large arbitrage swap executes on a major pool, creating a momentary $45,000 price spread.',
            '* **`00.4s` — Whitehat / Arbitrage Race Begins:** Three competing automated bots detect the opportunity simultaneously and submit transactions bidding `Priority_Tip = 18 Gwei`, `42 Gwei`, and `95 Gwei`.',
            '* **`01.2s` — Flash-Loan Exploiter Joins:** A malicious bot spots an unpatched lending contract and bids **`Priority_Tip = 650 Gwei`** (`~30×` above block baseline `22 Gwei`) to seize transaction index #0 at the very top of the block!',
            '* **`04.5s` — Defensive Sentinel Fires:** Real-time mempool monitors compare `650 Gwei` against the trailing 10-block rolling median (`22 Gwei`) alongside a simulated large balance drain—triggering a pause transaction at **`750 Gwei`** before the block closes at `12.0s`!'
          ].join('\n\n'),
        },
      ],
    },
  ],
  3: [
    {
      id: 'ch3-s14',
      heading: '3.14 Beginner Step-by-Step Lab: Auditing ERC-20 Token Contracts & Stablecoin Depegs',
      subsections: [
        {
          heading: 'Understanding Algorithmic vs. Collateralized Stablecoins & Depeg Anomalies',
          body: [
            'Everyday users assume `$1.00 USDC` or `$1.00 USDT` behaves identically to physical dollar bills inside a bank vault. Yet smart-contract stablecoins rely on completely different backing architectures—and when a stablecoin breaks below `$0.95` (**depeg event**), entire DeFi lending pools suffer cascading bad debt!',
            '1. **Fiat-Backed Custodial Stablecoins (USDC / USDT):** Audited dollars sit in regulated bank accounts and Treasury bills; anomaly detectors monitor centralized treasury `Mint()` and `BlacklistFreeze()` logs.',
            '2. **Over-Collateralized Crypto Vaults (DAI / LUSD):** Users lock **$150 of ETH** to mint **$100 of DAI**. If ETH drops abruptly by 30%, liquidation bots rush into the mempool to auction collateral safely.',
            '3. **Under-Collateralized Algorithmic Schemes (Historical Terra/UST Collapse):** Backed primarily by volatile sister governance tokens—if confidence cracks, hyper-inflationary mint spirals trigger runaway transaction storms detectable via abrupt velocity and pool-imbalance alerts.'
          ].join('\n\n'),
        },
      ],
    },
  ],
  4: [
    {
      id: 'ch4-s13',
      heading: '4.13 Beginner Step-by-Step Lab: Tracking Drainer-as-a-Service (DaaS) Infrastructure',
      subsections: [
        {
          heading: 'How Forensic Graph Tools Unmask Shared Scam Kits Across Thousands of Fake Websites',
          body: [
            'Modern phishing rings rarely write smart contracts individually. Instead, criminal groups rent turnkey **Drainer-as-a-Service (DaaS)** kits charging a **20% affiliate cut** directly inside the smart contract code!',
            'Watch how that commercial 80/20 split immediately betrays thousands of seemingly unrelated fake airdrop domains on the public blockchain:',
            '* Every time Victim #1 clicks a fake NFT mint site and signs a drainer contract, **80%** of stolen ETH routes automatically to Affiliate Wallet X while **20%** routes synchronously to a recurring **Core Developer Fee Address `0xDaaS_Fee`**!',
            '* Tomorrow, Victim #500 falls for a totally different fake token airdrop hosted by Affiliate Wallet Y—yet once again **20% routes directly to the exact same `0xDaaS_Fee` collector!**',
            '* By building a bipartite graph linking every destination sharing `0xDaaS_Fee` transfers within 1 block, security researchers map entire global phishing franchises automatically!'
          ].join('\n\n'),
        },
      ],
    },
  ],
  5: [
    {
      id: 'ch5-s13',
      heading: '5.13 Beginner Step-by-Step Lab: Preventing Timestamp Drift & Address Formatting Pitfalls',
      subsections: [
        {
          heading: 'Five Subtle Engineering Bugs That Ruin Student Blockchain ML Projects',
          body: [
            'When undergraduates load raw Ethereum or Bitcoin exports for the first time, five silent data-cleaning bugs frequently ruin downstream models:',
            '1. **Case-Sensitivity Mismatch (EIP-55 Checksums):** Ethereum addresses mix uppercase/lowercase checksums (`0xAbC...` vs. `0xabc...`). Never treat them as different nodes—always normalize `.str.lower()` before merging CSV tables!',
            '2. **Wei vs. ETH Floating-Point Overflow:** Converting `1000000000000000000 Wei` (`1 ETH`) inside 32-bit floats truncates trailing digits; store raw amounts in Python arbitrary-precision integers or `float64` *after* dividing by `10^18`.',
            '3. **Zero-Degree Disconnected Wallets:** Filtering out failed transactions carelessly can leave label rows pointing to missing Graph IDs—always align Node ID dictionaries across *both* feature CSVs and edge CSVs cleanly.',
            '4. **Ignoring Internal Contract Traces:** External transactions often show `value = 0 ETH` even when smart contracts quietly moved **$5,000,000 internally**! Always include `Internal Transactions` and `ERC-20 Transfer Events` on Ethereum datasets.',
            '5. **Random Shuffle Leakage:** Never run `train_test_split(..., shuffle=True)` on time-ordered blockchain transactions!'
          ].join('\n\n'),
        },
      ],
    },
  ],
  6: [
    {
      id: 'ch6-s13',
      heading: '6.13 Beginner Step-by-Step Lab: Stress-Testing Statistical Rules Against Whale Noise',
      subsections: [
        {
          heading: 'Numerical Walkthrough: Why Mean ± 3σ Fails While Median ± 3×MAD Thrives',
          body: [
            'Take 9 honest student wallet balances (`$10, $15, $20, $22, $25, $28, $30, $35, $40`) plus **one institutional exchange cold wallet (`$1,000,000`)** sitting in the same snapshot:',
            '* **Naive Mean & Standard Deviation:** Mean jumps wildly to **`$100,022`**, and Standard Deviation explodes to **`$316,220`**! Suddenly a hacker stealing **`$50,000`** yields $z = (50000 - 100022) / 316220 = -0.15$—completely invisible to a `|z| > 3` alarm!',
            '* **Robust Median & MAD (Median Absolute Deviation):** Sorted middle value (Median) stays rock-steady at **`$26.50`**, and MAD stays tightly anchored near **`$9.00`**! Now that `$50,000` anomalous transfer scores a **Robust Modified Z-Score > 3,700**—catching the fraud instantly without blinking at the single billionaire whale!'
          ].join('\n\n'),
        },
      ],
    },
  ],
  7: [
    {
      id: 'ch7-s13',
      heading: '7.13 Beginner Step-by-Step Lab: Interpreting Feature Importance & Avoiding Over-Engineering',
      subsections: [
        {
          heading: 'Permutation Importance vs. Split-Count Importance in Tree Ensembles',
          body: [
            'Newcomers building Random Forest or XGBoost models often print `model.feature_importances_` and blindly trust its bar chart. Watch out for one famous trap: **default impurity/split-count importance exaggerates noisy high-cardinality numerical columns** (like raw timestamps or random IDs) simply because trees find many arbitrary split points there!',
            'Instead, rely on **Permutation Importance on the Held-Out Validation Set**:',
            '1. Record your clean validation **PR-AUC** (say, `0.86`).',
            '2. Randomly shuffle *just one column* (for example, `1hop_max_fee`) across validation rows—breaking its real connection while keeping other columns intact—and re-score PR-AUC.',
            '3. If shuffling `1hop_max_fee` causes PR-AUC to crash from `0.86` down to `0.61` (`drop = 0.25`), that feature is genuinely critical! If shuffling `tx_nonce` leaves PR-AUC untouched at `0.86`, drop it cleanly to simplify your pipeline and reduce overfitting!'
          ].join('\n\n'),
        },
      ],
    },
  ],
  8: [
    {
      id: 'ch8-s13',
      heading: '8.13 Beginner Step-by-Step Lab: Comparing Autoencoders, LSTMs & Transformers on One Account',
      subsections: [
        {
          heading: 'Why Multi-Modal Ensembles Beat Single Deep Architectures',
          body: [
            'Suppose we audit **Account `0x771`** across six months of Ethereum activity using three Chapter 8 deep detectors side by side:',
            '* **Tabular Autoencoder:** Sees normal lifetime totals (`40 txs, avg $150`) and scores low error (`MSE = 0.08`)—because summary totals look calm!',
            '* **Sequence LSTM / Transformer:** Inspects the exact chronological jump on Day 180—38 normal coffee/swap transactions followed abruptly at 02:11 AM by an unverified `setApprovalForAll` call and 100% ETH sweep in 8 seconds—sounding a **96% temporal anomaly alarm!**',
            '* **Bytecode Opcode Scanner:** Confirms the contract invoked at 02:11 AM shares 92% opcode structure with known **Drainer-as-a-Service** templates!',
            'Combining summary statistics, temporal order, and smart-contract code produces defense far stronger than any single viewpoint.'
          ].join('\n\n'),
        },
      ],
    },
  ],
  9: [
    {
      id: 'ch9-s13',
      heading: '9.13 Beginner Step-by-Step Lab: Evaluating Scalability & Mini-Batch Graph Training',
      subsections: [
        {
          heading: 'NeighborLoader & Subgraph Sampling for Modest Student Hardware',
          body: [
            'A common student myth claims: *"To train a Graph Neural Network on Ethereum’s 100-million-node graph, you need a $50,000 server!"* Not true! Modern libraries (**PyTorch Geometric `NeighborLoader`** and **GraphSAGE**) solve scale effortlessly using **Mini-Batch Ego-Subgraphs**:',
            '1. Instead of loading all 100 million nodes into VRAM simultaneously, sample a batch of **512 target wallets**.',
            '2. For each target wallet, randomly sample **15 direct 1-hop counterparties** (`512 × 15`) and **10 2-hop counterparties** (`512 × 15 × 10 ≈ 76,800 nodes total`).',
            '3. Compute two clean rounds of message passing on that crisp miniature neighborhood right inside a **free 15 GB Google Colab T4 GPU**, updating weights in milliseconds per batch!'
          ].join('\n\n'),
        },
      ],
    },
  ],
  10: [
    {
      id: 'ch10-s13',
      heading: '10.13 Beginner Step-by-Step Lab: Writing Reproducible Benchmark Reports & Open-Source Releases',
      subsections: [
        {
          heading: 'Publication Checklist for Academic Theses, Conference Submissions & Job Portfolios',
          body: [
            'Before submitting your capstone thesis or publishing your open-source GitHub detector repository, verify all six gold-standard engineering habits taught across Chapters 1–10:',
            '1. **Fix Random Seeds (`RANDOM_SEED = 42`):** Guarantee exact reproducibility across NumPy, scikit-learn, and PyTorch runs.',
            '2. **Share Preprocessing & Split Scripts Openly:** State exact chronological cutoffs (`Steps 1–34` Train vs. `35–49` Test) so reviewers verify zero temporal leakage.',
            '3. **Compare Against Strong Tabular & Unsupervised Baselines:** Never brag about a deep GNN without benchmarking clean **Z-Score, Isolation Forest, Random Forest, and XGBoost** baselines on identical splits!',
            '4. **Include PR-AUC, Illicit F1, & Latency Benchmarks:** Report false-positive workload alongside detection sensitivity and runtime per 1,000 transactions.',
            '5. **Publish Clear Plain-English SHAP / GNNExplainer Visuals:** Help non-technical regulators and readers understand *why* your AI guardian trusted or flagged transactions.',
            '6. **Document Failure Cases & Ethics Frankly:** Highlight where CoinJoin privacy pools, concept drift, or false merges could challenge your detector and outline human-in-the-loop safeguards.'
          ].join('\n\n'),
        },
      ],
    },
  ],
};
