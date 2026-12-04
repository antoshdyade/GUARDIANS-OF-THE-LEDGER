import type { BookSection } from './bookTypes';

export const EXTENDED_GUIDES_PART_1: Record<number, BookSection[]> = {
  2: [
    {
      id: 'ch2-s11',
      heading: '2.11 Applied Tutorial: Auditing Consensus Health & Staking Slashing Events Step by Step',
      subsections: [
        {
          heading: 'Understanding Ethereum’s Epoch, Slot & Finality Clock Without Jargon',
          body: [
            'Beginners switching from Bitcoin to Ethereum often feel lost when papers mention **Slots**, **Epochs**, **Attestations**, and **Gasper Finality**. Think of Ethereum’s modern Proof-of-Stake calendar like an ordinary school bell schedule:',
            '* **One Slot = 12 Seconds (One Class Bell):** Every 12 seconds on the dot, the protocol picks one single lucky validator out of nearly one million staked participants to propose the next block, while a committee of hundreds of peer validators votes (*"attestations"*) that the block looks valid.',
            '* **One Epoch = 32 Slots = 6.4 Minutes (One Period):** Thirty-two 12-second slots group cleanly into one Epoch. At the boundary of every Epoch, validators sign global **checkpoint votes** locking history permanently.',
            '* **Two Epochs = ~12.8 Minutes (Economic Finality):** Once two consecutive Epochs collect **>= 66.7% (2/3)** supermajority validator votes, reversing even a single transaction inside those blocks becomes mathematically impossible unless dishonest validators sacrifice **at least 1/3 of all staked ETH (~$20+ Billion)** via automated **Slashing**!',
            'Why do blockchain anomaly monitors track **Missed Slots** and **Attestation Participation Rates**? In normal healthy operations, participation sits steadily around **99%**. If participation suddenly plunges below **67%**, either a giant cloud hosting provider crashed (network partition) or a coordinated consensus client bug halted finality—signaling exchanges to temporarily pause instant deposits until validators heal!'
          ].join('\n\n'),
        },
        {
          heading: 'Worked Forensic Case: Detecting a Selfish-Mining Pool From Timestamp Gaps',
          body: [
            'Suppose **Pool Alpha** secretly controls 30% of a Proof-of-Work coin’s mining rigs. Instead of publishing Block #101 the moment Pool Alpha finds it, Pool Alpha keeps Block #101 **hidden privately** in its warehouse and silently starts mining Block #102 on top of its private branch! Meanwhile, honest miners waste electricity mining on old Block #100. The instant an honest miner finally solves Block #101, Pool Alpha suddenly broadcasts *both* its pre-mined #101 and #102—wiping out the honest miner’s reward and capturing unfair block income!',
            'How does an AI network telemetry detector catch Pool Alpha red-handed without peeking inside Pool Alpha’s private servers? By measuring **Three Public Ledger Signatures**:',
            '1. **Orphan Rate Explosion:** When selfish miners release pre-mined hidden branches, honest blocks get orphaned at 3× to 8× the historical baseline rate.',
            '2. **Back-to-Back 2-Block Timestamps:** Honest Poisson block arrivals rarely land two valid blocks mined by the *exact same coinbase payout address* within 3 seconds of each other over and over again—yet a selfish miner dumping a private buffer produces unnatural bursts of consecutive same-pool blocks!',
            '3. **Zero-Confirm Reorg Distance:** Measuring how many competing chain tips exist simultaneously across geographically separated probe nodes in New York, Frankfurt, and Tokyo immediately quantifies selfish withholding behavior.'
          ].join('\n\n'),
        },
      ],
    },
  ],
  3: [
    {
      id: 'ch3-s11',
      heading: '3.11 Applied Tutorial: Reading Real DeFi Event Logs, Gas Profiling & Proxy Traps',
      subsections: [
        {
          heading: 'Why EVM Event Logs (Transfer, Swap, Approval) Are a Goldmine for Beginners',
          body: [
            'Imagine visiting an airport baggage hall: you do not need to dismantle the giant conveyor engine to see which suitcase arrived on Flight 204—you simply read the bright digital **Event Receipts** printed on the screen! Inside Ethereum and all EVM chains (Polygon, Arbitrum, Optimism, Base, BNB Chain), smart contracts emit structured **`Event Logs`** whenever meaningful actions happen.',
            'Three event logs uncover almost 80% of all DeFi anomalies:',
            '* **`Transfer(address from, address to, uint256 value)`:** Emitted on every ERC-20 token transfer. Checking `from = 0x0000...0000` reveals brand-new token minting (**hidden infinite mint rug pulls**!), while `to = 0x0000...0000` reveals token burning.',
            '* **`Approval(address owner, address spender, uint256 value)`:** Emitted whenever a user authorizes a router or malicious phishing contract to spend tokens later. Security dashboards scan mempools continuously for naive victims issuing `Approval(victim, unfamiliar_unverified_contract, MAX_UINT256)` so rescue bots can warn users immediately!',
            '* **`Swap(sender, amount0In, amount1In, amount0Out, amount1Out, to)`:** Emitted by Uniswap-style pools on every trade. Tracking sudden single-transaction swaps exceeding **25% of total pool reserve** flags price oracle distortions and sandwich attacks inside the exact same block!'
          ].join('\n\n'),
        },
        {
          heading: 'The Upgradable Proxy Trap & Rug-Pull Red Flags Every Beginner Should Verify',
          body: [
            'Newcomers frequently hear *"Smart contracts are immutable—nobody can change the code after launch!"* While strictly true for basic standalone contracts, many modern projects deploy an **Upgradable Proxy Pattern**: Contract A holds all users’ money and forwards calls to Logic Contract B whose address sits inside a mutable storage slot owned by a single Admin key!',
            'If a scam team launches an honest-looking audited Logic Contract B on Monday—attracts $15 Million of user deposits by Friday—and silently calls `upgradeTo(EvilDrainContractC)` on Saturday morning, all user deposits evaporate in one transaction! Always inspect **two safeguards** before trusting any proxy-backed DeFi vault:',
            '1. **Multi-Signature Ownership (e.g., 4-of-7 Safe):** Require multiple independent geographically separated signers rather than one anonymous founder key.',
            '2. **Public Timelock Delay (24–72 Hours):** Ensure code upgrades must sit publicly queued in a smart-contract waiting room for at least 48 hours, giving anomaly monitors and everyday depositors time to inspect the new logic and withdraw safely before changes take effect.'
          ].join('\n\n'),
        },
      ],
    },
  ],
  4: [
    {
      id: 'ch4-s10',
      heading: '4.10 Applied Casebook: Ransomware Negotiation Trails, Sanctions Screening & Wash-Trading Proofs',
      subsections: [
        {
          heading: 'How Analysts Reconstruct Entire Ransomware Syndicates From One Victim Payment',
          body: [
            'Suppose a mid-sized hospital’s computers lock up overnight with a ransom demand demanding **4.5 BTC** sent to a fresh one-time Bitcoin address `bc1q_ransom_victim_1`. At first glance, that address has zero prior transactions—how can FBI forensic specialists or academic researchers trace the wider criminal gang (**Akcora et al., 2020; Paquet-Clouston et al., 2019**)?',
            'Watch the **Three-Step Forensic Expansion**:',
            '1. **Wait for Consolidation (Multi-Input Trap):** Criminals rarely cash out dozens of small hospital ransoms separately. Within 48 hours, their automated treasury script sweeps `bc1q_ransom_victim_1` *together with 19 other victim addresses* as Inputs into one consolidation transaction! Instantly, the **Multi-Input Co-Spending Heuristic** unmasks 20 previously unknown ransomware payments belonging to the exact same syndicate!',
            '2. **Separate Affiliate vs. Core Developer Splits:** Ransomware-as-a-Service (RaaS) gangs split every ransom automatically (typically **80% to the hacker affiliate, 20% to the malware developer**). On the graph, consistent **80/20 output splits** link dozens of distinct extortion campaigns straight back to one central developer treasury!',
            '3. **Follow Cash-Out Choke Points:** Eventually, affiliate wallets send funds through darknet swaps or peer-to-peer brokers touching a regulated **KYC/AML Exchange**—allowing investigators to correlate off-chain identity records legally.'
          ].join('\n\n'),
        },
        {
          heading: 'Proving Fake NFT & DEX Wash Trading Using Simple Graph Cycle Counts',
          body: [
            'During the 2021–2022 NFT boom, scam marketplaces awarded bonus reward tokens strictly proportional to daily dollar trading volume. Opportunistic bots immediately exploited this by spinning up **Wallet A** and **Wallet B** and selling the exact same digital artwork back and forth 400 times in 48 hours for $100,000 each trade—farming millions in reward tokens while tricking newcomers into thinking the collection held genuine organic demand!',
            'Using graph analytics from Chapter 4 & 5, detecting wash trading requires **zero guessing**:',
            '* **Zero Net Position Change:** Both Wallet A and Wallet B start and finish the week holding the exact same NFT and virtually identical ETH balances (minus minor gas costs).',
            '* **Reciprocal Self-Cycles ($A \\leftrightarrow B$ and $A \\to B \\to C \\to A$):** Counting closed **Strongly Connected Components (SCCs)** of size 2–5 where identical Token IDs circulate repeatedly flags >95% of synthetic wash trades cleanly—distinguishing true open-market collectors (long acyclic ownership paths) from mercenary volume farmers.'
          ].join('\n\n'),
        },
      ],
    },
  ],
  5: [
    {
      id: 'ch5-s10',
      heading: '5.10 Applied Lab: Designing Clean Train/Validation/Test Graph Pipelines Without Bugs',
      subsections: [
        {
          heading: 'Step-by-Step Blueprint: Turning Raw Explorer CSVs Into Machine-Learning Matrices',
          body: [
            'Imagine you downloaded 100,000 raw Ethereum transactions from Etherscan or XBlock-ETH and want to build your own anomaly classifier from scratch. Follow this clean **5-Stage Data Pipeline** so your code never crashes or leaks future labels:',
            '1. **Stage 1 — Schema Normalization & Deduplication:** Standardize all addresses to lowercase (`addr.lower()`), convert Wei values cleanly by dividing by `10^18` (**never using 32-bit floats before dividing**, because 18 decimal digits lose precision!), and drop failed/reverted transactions (`isError == 1`) into a separate *failure-burst* count column rather than mixing failed transfers with settled monetary volume.',
            '2. **Stage 2 — Chronological Sorting & Cutoff Locking:** Sort every row strictly ascending by `(block_number, transaction_index)`. Choose your exact Split Boundaries first (e.g., Months 1–4 = Train, Month 5 = Validation, Month 6 = Test).',
            '3. **Stage 3 — Graph & Feature Extraction Per Cutoff Window:** Build the directed weighted graph strictly from edges occurring *before or inside* the target window. Compute node degrees, log-volumes, reciprocity, holding-time medians, and 1-hop neighbor aggregates.',
            '4. **Stage 4 — Fit Preprocessors Strictly on Train:** Fit `StandardScaler` (or log-quantiles) exclusively on Training nodes (`scaler.fit_transform(X_train)`), then apply `scaler.transform(X_val)` and `scaler.transform(X_test)` without ever refitting on test statistics!',
            '5. **Stage 5 — Audit Class Balance & Sanity Checks:** Print missing-value counts (`NaN`), confirm zero intersection between Train transaction hashes and Test hashes, and inspect the exact illicit ratio (`~1%–3%`) before launching any Chapter 6–9 model.'
          ].join('\n\n'),
        },
        {
          heading: 'Why 1-Hop Aggregated Neighborhood Features Often Beat Complex Deep Models on Tabular Splits',
          body: [
            'A surprising practical lesson from **Weber et al. (2019)** and **Alarab et al. (2020b)** is how strongly **Aggregated 1-Hop Features** supercharge simple tabular models like Random Forest and XGBoost! Think about why: when you enrich Transaction X’s own row with the **minimum, maximum, mean, and standard deviation** of the fees, volumes, and input counts of the transactions feeding *into* X and flowing *out* of X, you essentially perform **one manual round of GNN message passing** right inside a static CSV table!',
            'Whenever a student team lacks GPU hardware for massive PyTorch Geometric runs, engineering 1-hop and 2-hop SQL/Pandas neighborhood aggregations lets lightweight CPU tree ensembles rival deep graph networks effortlessly!'
          ].join('\n\n'),
        },
      ],
    },
  ],
};
