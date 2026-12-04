import type { BookSection } from './bookTypes';

export const DEEP_LABS_PART_1: Record<number, BookSection[]> = {
  3: [
    {
      id: 'ch3-s12',
      heading: '3.12 Synthesis Lab: Tracing Full EVM Execution Cost, Bytecode Safety & DeFi Defense',
      subsections: [
        {
          heading: 'Step-by-Step Gas Receipt Breakdown for Everyday Beginners',
          body: [
            'Whenever a student tests Ethereum for the first time, the biggest surprise is paying $2 or $15 in Gas just to swap tokens—while wondering where that exact fee number came from. Think of EVM Gas exactly like hiring a certified electrician to rewire your kitchen:',
            '* **Base Dispatch Cost (`21,000 Gas`):** Just starting a simple ETH transfer between two personal wallets consumes 21,000 units of computational fuel automatically.',
            '* **Storage Writes (`SSTORE = 20,000 Gas` per fresh 32-byte slot):** Writing a permanent number onto the global Ethereum hard drive replicated across 10,000+ nodes is the most expensive operation—costing nearly 7,000× more than multiplying two numbers (`MUL = 5 Gas`)!',
            '* **Why Complex Hacks Burn Millions of Gas:** A multi-protocol flash loan executing 80 internal calls, updating 30 liquidity reserves, and emitting 25 event logs easily burns **800,000 to 2,500,000 Gas** inside a single transaction!',
            'Let us do the quick phone-calculator math: if `Base_Fee = 25 Gwei`, `Priority_Tip = 5 Gwei` (`Total = 30 Gwei`), and an exploit burns `1,500,000 Gas`, total ETH burned equals `1,500,000 × 30 × 10^-9 = 0.045 ETH` (roughly **$135**)—pocket change when stealing $12 Million, yet a glaring bright statistical beacon inside any Gas-vs-Value anomaly monitor!'
          ].join('\n\n'),
        },
        {
          heading: 'Beginner Checklist: How Auditing Firms & AI Bots Screen New Contracts on Day 0',
          body: [
            'Whenever a brand-new smart contract hits Ethereum Block #N, automated security scanners run a 4-stage inspection pipeline within seconds:',
            '1. **Bytecode Similarity Hashing:** Compares the contract’s compiled EVM opcodes against libraries of thousands of known safe templates (OpenZeppelin ERC-20, Uniswap V2 Router) versus blacklisted scam honey pots and Smart Ponzis.',
            '2. **Control-Flow Graph (CFG) Hazard Scan:** Checks whether any external value-sending `CALL` instruction can execute ahead of state accounting (`SSTORE`), catching hidden reentrancy traps (**Luu et al., 2016; Zhuang et al., 2020**).',
            '3. **Privilege & Mint Audit:** Verifies whether an unrenounced single EOA owner can freeze customer transfers (`blacklist`), raise swap tax to 99%, or mint unlimited shadow supply.',
            '4. **Simulated Honeypot Buy-and-Sell Test:** Forks the latest Ethereum block in memory, simulates a mock $100 buy followed instantly by a full sell, and rejects any token whose simulated sell reverts!'
          ].join('\n\n'),
        },
      ],
    },
  ],
  4: [
    {
      id: 'ch4-s11',
      heading: '4.11 Synthesis Lab: Mapping Multi-Stage Laundering Flows Across Real Threat Archetypes',
      subsections: [
        {
          heading: 'Side-by-Side Anatomy of Four Major Crime Signatures on the Graph',
          body: [
            'Before writing a single line of machine learning code in Part III, an expert blockchain detective learns to recognize four classic threat silhouettes immediately with the naked eye:',
            '* **Silhouette 1 — Phishing Collector ("Star-Hub Fan-In"):** Fifty to five hundred unrelated retail victim wallets send sudden full-balance transfers inward into one newly created hub address within 48 hours, followed by 1–3 bulk consolidations toward a mixer or high-risk broker. Look for huge `In_Degree` paired with tiny `Out_Degree` and short wallet age.',
            '* **Silhouette 2 — Peel Chain ("Long Diagonal Staircase"):** One giant stolen UTXO splits repeatedly across 15 to 200 sequential blocks, peeling off 2%–5% cash-out bites into side wallets while forwarding 95%–98% down a fresh change spine (**Ron & Shamir, 2013**). Look for `Change_Ratio > 0.94` and rapid block-after-block hopping.',
            '* **Silhouette 3 — Smart Ponzi ("Asymmetric Time Pyramid"):** Early participant addresses interact heavily near Day 1–3, showing steady incoming payouts funded purely by exploding numbers of small latecomer deposits around Day 10–20—culminating in an abrupt 100% cliff drop when new deposits stall (**Bartoletti et al., 2020**).',
            '* **Silhouette 4 — Wash Trading ("Tight Closed Rings"):** Two to six coordinated addresses trade fixed round-trip amounts endlessly around closed loops ($A \\to B \\to C \\to A$) exhibiting ~100% reciprocity and zero net economic wealth transfer.'
          ].join('\n\n'),
        },
        {
          heading: 'Why Innocent Entities Occasionally Mimic Criminal Motifs (False Positive Prevention)',
          body: [
            'True mastery in anomaly detection lies in knowing how **honest services can accidentally look criminal**! Consider three classic lookalikes:',
            '1. **Centralized Exchange Sweeps:** When 1,000 honest customers deposit Bitcoin to Kraken or Coinbase, Coinbase’s hot wallet sweeps all 1,000 tiny deposits into one giant multi-input consolidation transaction—resembling a hacker sweep! *How detectors tell them apart:* Exchange hubs operate continuously for **years** with steady predictable batch intervals and verified known hot-wallet tags, whereas thief sweeps burst suddenly from newly compromised endpoints.',
            '2. **Crypto Payroll & Airdrop Distributors:** A legitimate Web3 company paying 400 employees on the 1st of every month creates a giant 1-to-400 fan-out tree resembling ransomware affiliate payouts—yet follows strict monthly calendar periodicity and clean KYC-funded origins.',
            '3. **Privacy-Conscious CoinJoin Users:** Honest privacy advocates joining Wasabi or Samourai CoinJoin rounds deliberately produce equal-denomination multi-input/multi-output pools. Responsible investigators avoid equating privacy tool usage automatically with theft unless linked to verified exploit origins.'
          ].join('\n\n'),
        },
      ],
    },
  ],
  5: [
    {
      id: 'ch5-s11',
      heading: '5.11 Synthesis Lab: Auditing Graph Integrity, Entity Resolution Errors & Feature Scaling',
      subsections: [
        {
          heading: 'Understanding Clustering Errors: False Merges vs. Missed Merges',
          body: [
            'In Chapter 5.2 we learned how forensic scientists group multiple Bitcoin addresses into unified **Wallet Clusters** using the Multi-Input Co-Spending Heuristic and Shadow Change Heuristic. Yet every heuristic carries risk of error:',
            '* **Missed Merge (Under-Clustering):** Suppose Thief Alice holds two stolen UTXOs (`U1` and `U2`) on two separate addresses and carefully spends them inside *different* isolated transactions without ever combining them as shared inputs. Because no co-spending edge links them, heuristic clustering leaves them as two separate strangers—underestimating Alice’s true wealth!',
            '* **False Merge / Cluster Collapse (Over-Clustering):** Far more dangerous! Suppose Alice joins just *one* collaborative CoinJoin pool alongside 49 innocent strangers (or a careless exchange batch combines Alice’s refund with corporate keys). If an analyst blindly merges all co-inputs forever, **hundreds of thousands of unrelated citizens collapse overnight into one giant fake criminal mega-cluster!**',
            '**Best Engineering Practice:** Never run naive unconditional multi-input clustering blindly across CoinJoin or flagged exchange transactions! Filter out high-fan-in/high-fan-out equal-output CoinJoin templates first (**Kalodner et al., 2020**), and store raw transaction-level confidence weights alongside entity clusters.'
          ].join('\n\n'),
        },
        {
          heading: 'Worked Comparison: Building Static Snapshots vs. Continuous-Time Edge Streams',
          body: [
            'Suppose you observe three transfers involving Wallet W: `10:00 AM (+$500)`, `10:02 AM (-$495)`, and `18:00 PM (+$20)`.',
            'If you collapse the entire day into a **Static Daily Snapshot Graph**, those three events merge into one flat summary losing sequence order! An observer sees only `+520 in, -495 out`—missing the blazing 120-second pass-through speed!',
            'Conversely, modeling a **Temporal Multidigraph (T-EDGE / TTAGN)** retains every edge’s exact ordered `(timestamp, amount)` tuple, computing crisp dynamic signals such as **Min_Forward_Latency = 120 seconds** and **Burst_Amount_Ratio = 495 / 500 = 99.0%**—preserving the decisive forensic fingerprint for Part III models!'
          ].join('\n\n'),
        },
      ],
    },
  ],
  6: [
    {
      id: 'ch6-s11',
      heading: '6.11 Synthesis Lab: Step-by-Step Distance Calculations & OC-SVM Boundary Tuning',
      subsections: [
        {
          heading: 'Walking Through Euclidean Distance & Why Unscaled Features Break k-Means',
          body: [
            'Suppose two Bitcoin transactions are described by just two columns: `[Amount_USD, Tx_Fee_USD]`.',
            '* Transaction A (Normal): `[$100, $2]`',
            '* Transaction B (Normal Batch): `[$10,100, $2]`',
            '* Transaction C (Suspicious Urgent Micro-Spam): `[$100, $252]`',
            'Compute raw straight-line **Euclidean Distance** from Normal Transaction A without standardization:',
            '* Distance(A, B) = $\\sqrt{(10100 - 100)^2 + (2 - 2)^2} = \\mathbf{10,000.0}$',
            '* Distance(A, C) = $\\sqrt{(100 - 100)^2 + (252 - 2)^2} = \\mathbf{250.0}$',
            'Look at that disaster: because raw USD dollar amounts vary in thousands while fees vary in dollars, raw Euclidean distance screams that ordinary Batch B is **40× farther away** than outrageous $252-fee spam Transaction C!',
            'Now apply **Z-Score Standardization** (suppose `std(Amount) = $5,000`, `std(Fee) = $5`):',
            '* Scaled Difference(A, B) = `(10000 / 5000, 0) = (2.0, 0)` → Distance = **2.0 units** (completely ordinary!).',
            '* Scaled Difference(A, C) = `(0, 250 / 5) = (0, 50.0)` → Distance = **50.0 units** (**25× more extreme anomaly!**).',
            'Never skip scaling before running k-Means, LOF, One-Class SVM, or Autoencoders!'
          ].join('\n\n'),
        },
        {
          heading: 'Understanding One-Class SVM’s nu (ν) and RBF Kernel γ Knobs Simply',
          body: [
            'Think of **One-Class SVM (OC-SVM)** with an RBF (Gaussian) kernel as stretching an elastic rubber balloon tightly around crowded normal data points in multi-dimensional space:',
            '* **Parameter `nu (ν)` (e.g., `0.02`):** Tells the balloon roughly what upper fraction of training points may poke outside as outliers (`2%`) and acts like `contamination` in Isolation Forest.',
            '* **Parameter `gamma (γ)` (Curvature Tightness):** Low `gamma` draws one broad, gentle smooth fence around the city; very high `gamma` shrink-wraps every single honest street corner too tightly—causing false alarms whenever a legitimate shopper visits a slightly new neighborhood! Start with `gamma="scale"` and validate carefully on held-out clean transactions.'
          ].join('\n\n'),
        },
      ],
    },
  ],
};
