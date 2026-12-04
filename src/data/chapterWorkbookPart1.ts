import type { BookSection } from './bookTypes';

export const WORKBOOK_PART_1: Record<number, BookSection[]> = {
  1: [
    {
      id: 'ch1-s11',
      heading: '1.11 Classroom Dialogue & Beginner Verification Workbook',
      subsections: [
        {
          heading: 'Fresher Q&A Dialogue: Clearing Up Confusion Between Hashing, Encryption & Signing',
          body: `In almost every introductory university lecture, three beginners raise their hands with the exact same worry: *"Teacher, aren’t hashing, encryption, and digital signatures all basically the same secret lock?"* Let us clear that confusion permanently with an everyday analogy:

* **Student A asks: "If SHA-256 scrambles my message, can the right person unscramble it back like a secret zip file?"**
  * **Answer:** **No!** That is the #1 difference between **Encryption** and **Hashing**. Encryption is a **reversible locked suitcase**—anyone holding the right key opens the suitcase and pulls the original document back out. **Hashing** is a **kitchen blender making fruit smoothie**: drop an apple, banana, and two strawberries in, press blend, and you get a unique purple drink. Nobody on Earth can un-blend that smoothie back into a whole apple! We use hashes on blockchains strictly to verify *fingerprint integrity*, never to hide secrets!
* **Student B asks: "Wait—if hashes never hide secrets and every transaction is public on Bitcoin, why do we need Private Keys at all?"**
  * **Answer:** Your Private Key does **not** hide your balance; it signs an **authorizing permission slip (ECDSA Digital Signature)**! Imagine signing a paper bank check inside a glass lobby: everyone watching through the glass can see your check is worth $50 and carries your unique handwritten signature, yet nobody can copy your signature onto a *new* $5,000 check unless they steal your hand!
* **Student C asks: "Suppose two strangers hash two completely different files—could they accidentally get the exact same 64-character SHA-256 fingerprint?"**
  * **Answer:** Theoretically, yes—because infinite inputs map into $2^{256}$ finite outputs (the **Pigeonhole Principle**). Practically, $2^{256} \\approx 1.15 \\times 10^{77}$ is roughly equal to **all atoms in the observable universe**! Even if every computer on Earth hashed trillions of files every second for a billion years, finding an accidental SHA-256 collision remains physically impossible.`,
        },
        {
          heading: 'Hands-On Workbook Exercise: Calculating a 4-Transaction Merkle Root by Hand',
          body: `Let us compute a real miniature Merkle Root step by step using simple readable hashes so you master Section 1.4 without guessing:

Suppose Block #900 contains **4 transactions**: \`TX_A, TX_B, TX_C, TX_D\`.
1. **Leaf Hashes (Bottom Floor):**
   * \`H_A = Hash(TX_A) = "1104"\`
   * \`H_B = Hash(TX_B) = "4821"\`
   * \`H_C = Hash(TX_C) = "7390"\`
   * \`H_D = Hash(TX_D) = "2055"\`
2. **Branch Level (Glue Pairs Together):**
   * Left Parent: \`H_AB = Hash("1104" + "4821") = "9128"\`
   * Right Parent: \`H_CD = Hash("7390" + "2055") = "6403"\`
3. **Merkle Root (Written Permanently Inside Block #900’s Header):**
   * \`Merkle_Root = Hash("9128" + "6403") = "5519"\`

Now test **SPV Mobile Verification**! Suppose your phone only downloads the tiny 80-byte Block Header showing \`Merkle_Root = "5519"\`—not the giant 2 MB block! Your friend claims \`TX_B\` (\`"4821"\`) paid you inside Block #900. How many extra hashes must your friend send your phone to prove \`TX_B\` is genuine?
* Your phone only needs **2 partner hashes** (\`H_A = "1104"\` and \`H_CD = "6403"\`)!
* Phone checks \`Hash("1104" + "4821") → "9128"\`, then checks \`Hash("9128" + "6403") → "5519"\`! Because \`"5519"\` matches the trusted Block Header exactly, your phone gains mathematical certainty without downloading \`TX_C\` or \`TX_D\`! Even inside a block holding **4,096 transactions**, SPV verification takes just **$\\log_2(4096) = 12$ sibling hashes**!`,
        },
      ],
    },
  ],
  2: [
    {
      id: 'ch2-s10',
      heading: '2.10 Deep-Dive Workbook: Consensus Attacks, Latency & Fee Market Mechanics',
      subsections: [
        {
          heading: 'Why Ethereum Switched to EIP-1559 Base Fee + Priority Tip Economics',
          body: `Before August 2021, sending an Ethereum transaction felt like guessing blindfolded at a chaotic silent auction: if you guessed too low, your transfer froze for hours; if you guessed too high, you accidentally paid $150 for a $20 transfer!

Ethereum solved this with **EIP-1559**, splitting every transaction fee into two transparent parts that beginners see every day on Etherscan:
1. **Base Fee (Protocol-Driven Minimum):** Set automatically by the network based on how full the *previous* block was (Target = 15M Gas, Max = 30M Gas). If the last block exceeded 50% capacity, Base Fee steps up up to **+12.5%**; if half-empty, it steps down up to **-12.5%**. Importantly, the Base Fee is **burned (destroyed)** forever—so validators never gain any incentive to stuff fake spam transactions just to keep prices artificially high!
2. **Priority Fee / Tip (Urgency Bribe to Validator):** Any extra Gwei you pay *above* the Base Fee goes straight into the block proposer’s pocket!

**Why Anomaly Detectors Love EIP-1559 Priority Tips:** Because the Base Fee measures legitimate background traffic cleanly across the whole block, examining **\`Priority_Tip / Base_Fee\`** cleanly separates ordinary rush-hour users from desperate exploiters, MEV sandwich bots, and panicked scam evacuations!`,
        },
        {
          heading: 'Worked Numerical Check: Evaluating Nakamoto Catch-Up Risk Across Confirmations',
          body: `Let us compute exact numbers from Equation 2.1 ($P(z) \\approx (q / (1 - q))^z$) so any beginner can advise an exchange or merchant on how many block confirmations to demand:

Suppose an attacker controls **$q = 15\\%$** of global hashpower (meaning honest miners hold **$p = 85\\%$**, so attacker ratio $q / p = 0.15 / 0.85 = 0.1765$):
* At **$z = 1$ confirmation:** Attacker chance $\\approx 0.1765^1 = \\mathbf{17.65\\%}$ (Nearly 1-in-5! Way too risky for high-value settlements!).
* At **$z = 2$ confirmations:** $0.1765^2 = \\mathbf{3.11\\%}$.
* At **$z = 4$ confirmations:** $0.1765^4 = \\mathbf{0.097\\%}$ (Less than 1 in 1,000!).
* At **$z = 6$ confirmations:** $0.1765^6 = \\mathbf{0.003\\%}$ (Just 3 in 100,000!).

Now test what happens on a small altcoin if a well-funded attacker rents **$q = 40\\%$** hashpower ($q / p = 0.40 / 0.60 = 0.667$):
* At **$z = 6$ confirmations:** $0.667^6 = \\mathbf{8.78\\%}$! Nearly a 9% risk even after 6 blocks! That exact simple calculation explains why major exchanges require **100+ confirmations** on tiny Proof-of-Work chains while accepting Bitcoin confidently at **3 to 6 confirmations**!`,
        },
      ],
    },
  ],
  3: [
    {
      id: 'ch3-s10',
      heading: '3.10 Deep-Dive Workbook: Tracing DeFi Composable "Money Legos" & Exploit Autopsies',
      subsections: [
        {
          heading: 'Why DeFi Bugs Cascade Like Dominoes Across Multiple Protocols',
          body: `In traditional banking, Bank A’s software cannot directly reach inside Bank B’s vault and borrow stock while triggering a settlement at Bank C within the same second. In Decentralized Finance, however, **smart contracts call other smart contracts freely inside a single atomic transaction**—an architecture affectionately called **"Money Legos."**

Follow how one 12-second **Flash Loan + Oracle + Reentrancy** composite attack chains four separate Money Legos together:
* **Lego 1 (Flash Lender — Aave/dYdX):** Supplies $50M temporary liquidity at transaction start.
* **Lego 2 (Spot DEX — Uniswap/Curve):** Receives distorted massive trade pushing Token X’s reported spot price temporarily 5× above true value.
* **Lego 3 (Victim Lending Vault):** Reads Lego 2’s poisoned spot price, accepts tiny Token X deposits as giant collateral, and issues real stablecoin loans.
* **Lego 4 (DEX Reverse Trade + Repayment):** Restores Lego 2’s pool, returns $50M + tiny fee to Lego 1, and exits with stolen profit!

**Key Forensic Clues Inside the Execution Trace:** Even though an outsider watching a simple wallet balance explorer only sees *"1 incoming transaction"*, inspecting the **EVM Internal Call Trace** reveals a towering tree of **40 to 120 nested internal calls**, high gas usage (\`> 1,500,000 Gas\`), and abnormal **Single-Block Profit Extraction**—allowing automated runtime monitors (**DeFort**, Xie et al., 2023) to sound alarms immediately!`,
        },
        {
          heading: 'Understanding Integer Overflow/Underflow With a Car Odometer Analogy',
          body: `Before Solidity version \`0.8.0\`, dozens of smart contracts lost millions to **Integer Overflow and Underflow** bugs. Think of a 5-digit mechanical car odometer reading \`99,999\` miles: drive 1 more mile and it wraps cleanly back around to \`00,000\`! Conversely, rewind \`00,000\` backward by 1 mile and it flips violently to \`99,999\`!

In 8-bit unsigned computer math (\`uint8\`, range \`0\` to \`255\`):
* **Overflow:** \`255 + 1\` wraps around to \`0\`!
* **Underflow:** If an attacker holding \`0\` tokens triggers \`balance = 0 - 1\`, their account suddenly wraps upward to **\`255\`** (or in 256-bit EVM math, **\`2^256 - 1\`**—more tokens than atoms in the Earth!)!
Modern Solidity \`>= 0.8.0\` adds automatic checked-arithmetic guardrails that crash safely on overflow, yet legacy un-upgraded DeFi contracts and custom \`unchecked { ... }\` gas-saving blocks remain prime targets for bytecode vulnerability scanners.`,
        },
      ],
    },
  ],
  4: [
    {
      id: 'ch4-s9',
      heading: '4.9 Deep-Dive Forensic Lab: Peel Chains, Tornado Cash Anonymity Sets & Off-Ramp Choke Points',
      subsections: [
        {
          heading: 'Numerical Simulation of a 5-Hop Peel Chain Laundering Tree',
          body: `Beginners often hear researchers mention **Peel Chains** (Chapter 4.4) without seeing exact dollar flows. Let us trace a thief who steals **100.00 BTC** into \`Address_0\` and wants to cash out quietly at 5 small unverified brokers without setting off a $4M single-deposit alarm:

* **Hop 1 (\`Address_0\` → \`Broker_A\` + \`Address_1\`):** Sends **\`2.00 BTC\`** to \`Broker_A\`, peels **\`97.99 BTC\`** change to brand-new \`Address_1\` (paying \`0.01 BTC\` fee). Notice Change Ratio = \`97.99 / 100.00 = 98.0%\`!
* **Hop 2 (\`Address_1\` → \`Broker_B\` + \`Address_2\`):** Within 40 seconds, sends **\`2.10 BTC\`** to \`Broker_B\`, peels **\`95.88 BTC\`** to \`Address_2\` (Change Ratio = \`97.8%\`!).
* **Hop 3–5:** Repeats every 30–90 seconds!

Why does this pattern scream **"Automated Laundering"** to any Graph Neural Network or Isolation Forest?
1. **High Persistent Change Ratios (\`> 94%\`):** Ordinary shoppers almost never spend 2% of a giant bill and forward 98% endlessly across 20 hops in one afternoon!
2. **One-Time Burner Change Addresses:** \`Address_1, Address_2, Address_3...\` receive money exactly once and empty 100% of their balance shortly thereafter (**Lifespan < 15 minutes**).
3. **Rapid Temporal Spacing:** Human shoppers wait days between purchases; automated peel scripts chain hops block-by-block!`,
        },
        {
          heading: 'Why Mixers Cannot Guarantee Invisibility When Users Make Operational Mistakes',
          body: `Smart-contract mixers like Tornado Cash lock fixed denominations (**0.1, 1, 10, or 100 ETH**) inside one shared pool so an outsider cannot tell *which* depositor owns *which* withdrawal. Yet empirical security research reveals four classic **Side-Channel Leaks** that break mixer anonymity in practice:
1. **Time Correlation:** Depositing **100 ETH** at \`04:12 UTC\` and withdrawing **100 ETH** six minutes later at \`04:18 UTC\` shrinks the effective crowd from 50,000 lifetime users down to just 2 or 3 active wallets!
2. **Unique Multi-Denomination Fingerprints:** If a hacker steals **37.4 ETH** and deposits **three 10-ETH notes + seven 1-ETH notes** in rapid succession, then withdraws that exact odd combo into one fresh address three hours later, combinatorial matching links both ends cleanly!
3. **Gas-Fee & Wallet-Balance Leakage:** Paying withdrawal gas from the thief’s original tainted wallet—or merging mixed clean notes immediately with unmixed leftover dust—re-links the entire cluster instantly!`,
        },
      ],
    },
  ],
  5: [
    {
      id: 'ch5-s9',
      heading: '5.9 Deep-Dive Data Engineering: Sampling, Graph Storage & Class-Weighted Splits',
      subsections: [
        {
          heading: 'Why Raw Blockchain Tables Explode Laptop RAM (And How Engineers Tame Scale)',
          body: `Bitcoin already stores well over **1 Billion historical transactions**, and Ethereum surpasses **2.4 Billion transactions** plus billions of internal smart-contract traces and ERC-20 transfer events! If a newcomer tries loading 2 billion rows straight into a standard Python \`pandas\` CSV on an 8 GB student laptop, the machine crashes instantly with an \`OutOfMemoryError\`!

Researchers use four clean scaling tricks taught across **BlockSci (Kalodner et al., 2020)** and modern **Chartalist** pipelines:
1. **Temporal Window Slicing:** Instead of loading 15 years at once, study targeted **14-day to 90-day sliding windows** (matching **Elliptic’s 49 two-week snapshots**)—cutting memory usage by **>98%** while capturing evolving scam waves!
2. **Integer ID Mapping (CSR Sparse Graphs):** Never store 42-character strings like \`"0x742d35Cc..."\` repeatedly across 50 million edges! Map every unique address once into compact 32-bit integers (\`0, 1, 2, ...\`), then store edges inside Compressed Sparse Row (**CSR**) NumPy/PyTorch Geometric tensors—shrinking 40 GB JSON dumps down below **800 MB**!
3. **Ego-Network & Neighborhood Sampling:** Rather than feeding an entire 10M-node graph into GPU memory at once, sample each suspicious target wallet’s **2-hop neighborhood** (e.g., 15 neighbors at Hop 1 × 10 neighbors at Hop 2 = 150 local nodes), allowing real-time GNN scoring on modest student GPUs!`,
        },
        {
          heading: 'Hands-On Feature Checklist: 12 High-Impact Columns Ready for Tabular & GNN Models',
          body: `When preparing your own dataset for Chapters 6–9, organize features cleanly across three intuitive levels:
* **Transaction-Level Features (4):** Amount (log-scaled USD/coin), Gas/Fee Rate vs. Block Median, Number of Inputs, Number of Outputs.
* **Account Temporal Features (4):** Account Age (hours), Inter-Transaction Gap Std-Dev, Ratio of Incoming-to-Outgoing Volume, Rapid Forward Ratio (\`outflow within 5 mins / inflow\`).
* **1-Hop Graph Neighborhood Features (4):** Unique Counterparty Degree, Reciprocity Ratio (fraction of counterparties who also pay you back—high in wash trading!), Known-Sanctioned Neighbor Flag, Local Clustering Coefficient (triangle density).`,
        },
      ],
    },
  ],
};
