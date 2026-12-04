import type { BookSection } from './bookTypes';

export const DEEP_DIVES_PART_1: Record<number, BookSection[]> = {
  1: [
    {
      id: 'ch1-s8',
      heading: '1.8 Beginner Laboratory: Tracing a Bitcoin Transaction Byte by Byte',
      subsections: [
        {
          heading: 'Reading Real Block Explorer Fields Without Fear',
          body: `If you open a free public block explorer such as \`mempool.space\` or \`blockchain.com\` for the first time, the screen displays intimidating strings of letters and numbers. Let us translate every single field you see on a real transaction page into plain everyday English using an ordinary grocery receipt analogy:

* **Transaction Hash (TXID):** Think of this as the unique receipt serial number printed at the bottom of your supermarket bill (e.g., \`f4184fc596403b9d...\`). It is computed by running SHA-256 twice over the raw transaction bytes.
* **Block Height & Confirmations:** If a transaction appears inside Block \`#840,000\` and the newest block on the network today is \`#840,005\`, your transaction enjoys **6 confirmations** (Block 840,000 itself plus 5 newer blocks welded on top). Exchanges usually wait 3 to 6 confirmations before crediting deposits.
* **Inputs (Left Side of the Receipt):** Shows the exact previous UTXO bills being destroyed to fund this transfer, together with the sender’s digital **ScriptSig / Witness signature** proving ownership.
* **Outputs (Right Side of the Receipt):** Shows where the coins went—typically one payment output to the recipient and one leftover change output looping back to the sender’s fresh change address.
* **Virtual Size (vBytes) & Fee Rate (sat/vB):** Just as postal carriers charge more for heavier parcels, Bitcoin nodes measure transaction byte weight. Multiplying \`size_vbytes × fee_rate\` gives the exact miner fee in **Satoshis** (1 Bitcoin = \`100,000,000 Satoshis\`).`,
        },
        {
          heading: 'Worked Exercise: Auditing a Suspect Multi-Input Consolidation',
          body: `Suppose you are acting as a junior security analyst auditing Transaction \`TX_772\`:
* **Inputs:** 14 tiny UTXOs from 14 different addresses (\`0.02 BTC\` each = \`0.28 BTC\` total).
* **Outputs:** 1 single output of \`0.278 BTC\` going to one brand-new address, leaving \`0.002 BTC\` (\`200,000 Satoshis\`) as the miner fee.
* **Step 1 — Ownership Deduction:** Because all 14 inputs were spent simultaneously inside \`TX_772\`, the **Multi-Input Co-Spending Heuristic** immediately tells us all 14 addresses likely share one owner (or one coordinated bot).
* **Step 2 — Urgency Check:** Suppose normal transactions that hour pay \`15 sat/vB\`, whereas \`TX_772\` (size \`2,100 vBytes\`) paid \`200,000 / 2,100 = 95.2 sat/vB\`—over **6× normal priority**!
* **Step 3 — Pattern Classification:** Many small scattered inflows sweeping rapidly at high fee urgency into one clean collector matches either an exchange deposit consolidation *or* a phishing/ransomware sweep—prompting our AI guardian to check 1-hop upstream labels immediately!`,
        },
      ],
    },
    {
      id: 'ch1-s9',
      heading: '1.9 Common Beginner Misconceptions About Blockchains (Debunked)',
      subsections: [
        {
          heading: 'Five Myths Every Newcomer Should Unlearn Today',
          body: `1. **Myth 1: "Bitcoins are digital files stored inside my phone wallet."** False! Your phone never stores coins inside an app folder. All coins live exclusively as unspent entries inside the global public ledger replicated across thousands of nodes. Your wallet stores only your **secret Private Key** allowing you to sign transfers moving those ledger entries!
2. **Myth 2: "If someone steals my seed phrase, customer support can reverse the theft."** False! Public blockchains have no customer service desk, no password reset email, and no bank manager. Once a valid ECDSA signature moves your coins and settles into a confirmed block, it is mathematically final.
3. **Myth 3: "Blockchain makes bad data impossible."** False! Cryptographic linking guarantees **immutability** (*nobody altered the entry after writing*), NOT **truthfulness** (*garbage-in, garbage-out* still applies if someone writes false off-chain sensor data or deploys a scam token!).
4. **Myth 4: "Public blockchains are completely untraceable."** False! Pseudonymity means addresses lack passport names—yet every historical hop stays open for AI graph clustering forever.
5. **Myth 5: "All blockchains work identically to Bitcoin."** False! Bitcoin uses UTXO cash bills and SHA-256 Proof of Work; Ethereum uses stateful checking accounts, EVM smart contracts, Keccak-256, and Proof of Stake.`,
        },
      ],
    },
  ],
  2: [
    {
      id: 'ch2-s6',
      heading: '2.6 Step-by-Step Mining, Difficulty Adjustment, and Orphan Blocks',
      subsections: [
        {
          heading: 'Walking Through Bitcoin’s Difficulty Recalibration With Simple Numbers',
          body: `Beginners often wonder: *"If thousands of faster new mining computers plug into Bitcoin next month, won’t blocks suddenly pop out every 10 seconds instead of every 10 minutes?"*

Bitcoin’s protocol prevents runaway block speed automatically every **2,016 blocks**:
* **Target Time for 2,016 Blocks:** Since 1 block should take 10 minutes, 2,016 blocks should take $2,016 \\times 10\\text{ minutes} = 20,160\\text{ minutes} = 14\\text{ exact days}$.
* **Suppose Miners Upgraded Hardware:** Imagine new ASIC chips mined all 2,016 blocks in just **7 days** (twice as fast as planned!).
* **Automatic Adjustment:** At block #2,016, every honest node independently divides \`Actual Time / Expected Time = 7 / 14 = 0.50\` and automatically shrinks the Target threshold $T$ in half—making the puzzle **2× harder** so the next two weeks return neatly to 10 minutes per block!

Why do anomaly detectors watch **stale / orphan blocks** (blocks mined validly at the exact same second as a rival miner, which lose the fork race)? Because sudden bursts of orphan blocks often signal either **network Eclipse partitioning** or a **Selfish Mining** attack where a sneaky mining pool hides newly mined blocks privately to steal unfair rewards!`,
        },
        {
          heading: 'Hands-On Toy Proof-of-Work Nonce Walkthrough',
          body: `Let us simulate how a Bitcoin miner searches for a winning block nonce using our Chapter 1 toy hash $H_{\\text{toy}}(s) = (\\sum \\text{ASCII}(c_i)\\cdot 7^i) \\bmod 997$:
* **Rule (Difficulty Target):** The network demands \`H_toy(Header) < 100\` (roughly a 1-in-10 puzzle!).
* **Candidate Header Base:** \`"Blk5|Prev698|TxAlice2Bob|Nonce="\`.
* Miner tries \`Nonce = 0\` → Hash computes to \`642\` (Fail! \`642 ≥ 100\`).
* Miner tries \`Nonce = 1\` → Hash computes to \`319\` (Fail! \`319 ≥ 100\`).
* Miner tries \`Nonce = 2\` → Hash computes to \`804\` (Fail!).
* ...keeps incrementing Nonce blindly...
* Miner hits \`Nonce = 9\` → Hash computes to \`047\` (**Success! \`47 < 100\`!**).
Notice the fundamental magic: guessing took 10 attempts, yet verifying \`Nonce = 9\` takes any smartphone **1 single calculation**!`,
        },
      ],
    },
    {
      id: 'ch2-s7',
      heading: '2.7 Network-Layer Forensics: Reading Mempool Congestion & Fee Spikes',
      subsections: [
        {
          heading: 'Distinguishing Normal NFT Mint Congestion From Urgent Hack Escapes',
          body: `When millions of users rush to claim a popular concert ticket or NFT drop, **everybody** pays high gas simultaneously—so the *entire block average fee* rises smoothly across thousands of unrelated addresses.

By contrast, when a DeFi hacker drains $20M or tries to out-bid rescue whitehat bots in the mempool, **only one or two specific transactions** suddenly bid \`500 Gwei\` priority tip while surrounding normal transactions sit peacefully at \`18 Gwei\`. Comparing an individual transaction’s priority tip against the rolling **local block median fee** (using IQR or Z-score) immediately isolates surgical panic urgency without triggering false alerts during ordinary network traffic spikes!`,
        },
      ],
    },
    {
      id: 'ch2-s8',
      heading: '2.8 Beginner Lab: Detecting Eclipse Attacks & Stale-Block Storms',
      subsections: [
        {
          heading: 'Why Isolated Nodes Become Blind Victims',
          body: `Imagine a small shopkeeper inside a busy town whose phone lines are secretly cut and rerouted by a gang of actors pretending to be all his neighbors. Even if the real town clock strikes noon, the actors tell the shopkeeper *"Wait, it is still 11:00 AM!"* In blockchain networks, that attack is called an **Eclipse Attack**.

Because every full node discovers peers over TCP/IP gossip connections (for example, 8 outbound peers on Bitcoin), an attacker who floods your node’s routing table with thousands of Sybil IP addresses forces you to accept blocks *only* from attacker-controlled nodes. Once isolated, an attacker can feed you a fake private fork containing a **double-spend deposit**—letting them walk out of a car dealership or merchant shop with physical goods before your node reconnects to the real global chain!

**Three Telemetry Signals Anomaly Monitors Watch:**
1. **Peer IP Subnet Diversity:** Honest nodes connect to peers scattered across diverse Autonomous System Numbers (ASNs) and countries. If 7 out of 8 outbound peers suddenly sit inside the exact same cloud subnet (\`45.77.x.x\`), raise an Eclipse warning!
2. **Block Arrival Timestamp Drift:** If your node receives new blocks noticeably later than reference beacon nodes (\`> 18 seconds\` lag across 5 consecutive blocks), someone may be filtering your gossip stream.
3. **Orphan / Reorganization Spike:** If 2+ competing blocks appear at the same block height within one hour, automated exchange deposit desks freeze instant withdrawals until chain convergence stabilizes.`,
        },
        {
          heading: 'Simple Arithmetic Proof: Comparing PoW vs. PoS Finality Budgets',
          body: `Beginners often ask why Proof of Stake (PoS) replaced Proof of Work (PoW) on Ethereum in September 2022 (*The Merge*). Let us compare the attacker cost in clean everyday numbers:
* **Under Proof of Work:** If an attacker builds a 51% mining farm costing **$10 Billion**, even if they attack Bitcoin twice, they *still own the hardware afterward* unless someone physically unplugs their power grid.
* **Under Proof of Stake (Casper FFG):** To control 51% of Ethereum validation, an attacker must lock roughly **$50+ Billion in ETH collateral**. The instant the protocol mathematically catches two conflicting signed votes (**equivocation**), Ethereum’s smart rules **burn (slash) the attacker’s staked ETH directly on-chain**—destroying billions of dollars of attacker capital permanently with near-zero electricity!`,
        },
      ],
    },
  ],
  3: [
    {
      id: 'ch3-s6',
      heading: '3.6 Reading Your Very First Smart Contract (Solidity Walkthrough for Zero-Coders)',
      subsections: [
        {
          heading: 'Spotting a Reentrancy Bug in 10 Lines of Plain English',
          body: `You do **not** need to be a software engineer to understand why smart contract bugs happen! Read these two side-by-side miniature bank vaults written in plain pseudo-Solidity:

**VULNERABLE VAULT (The 2016 DAO Mistake):**
1. \`check: verify userBalance[Alice] >= 10 ETH\`
2. \`interact: send 10 ETH externally to Alice’s contract address\`  ← **DANGER! Gives control to Alice!**
3. \`effect: set userBalance[Alice] = userBalance[Alice] - 10 ETH\`

Watch what happens if Alice is a malicious smart contract: at Line 2, receiving ETH wakes up Alice’s code automatically *before* Line 3 runs! Alice’s contract immediately shouts *"Run withdraw() again!"*. Line 1 checks \`userBalance[Alice]\`—and because Line 3 has not run yet, her balance **still says 10 ETH**! Line 2 pays her another 10 ETH, repeating until the bank hits zero!

**SAFE VAULT (Checks-Effects-Interactions Pattern):**
1. \`check: verify userBalance[Alice] >= 10 ETH\`
2. \`effect: set userBalance[Alice] = userBalance[Alice] - 10 ETH\`  ← **Updates memory FIRST!**
3. \`interact: send 10 ETH externally to Alice’s address\`

If Alice calls \`withdraw()\` again during Line 3, Line 1 checks \`userBalance[Alice]\`, sees \`0 ETH\`, and reverts the attack cleanly!`,
        },
        {
          heading: 'How DeFi Call-Graph Anomaly Detectors Spot Exploits Automatically',
          body: `Even when scammers hide Solidity source code and publish only raw hexadecimal bytecode, security researchers run **symbolic execution** (Luu et al., 2016) and **Control-Flow Graph Neural Networks** (Zhuang et al., 2020; Liu et al., 2021) directly over the EVM bytecode instructions—flagging anytime an external \`CALL\` opcode executes *before* a state-modifying \`SSTORE\` opcode!`,
        },
      ],
    },
    {
      id: 'ch3-s7',
      heading: '3.7 Worked Numerical Walkthrough: Tracing an Oracle Manipulation Profit Attack',
      subsections: [
        {
          heading: 'How $10M of Flash Capital Turns a Thin Pool Into an ATM',
          body: `Let us trace exact numbers showing how thin-pool oracle manipulation works in practice:
1. **Setup:** A small lending app accepts \`TokenZ\` as collateral and naively prices \`TokenZ\` by dividing \`USDC_Reserve / TokenZ_Reserve\` inside a tiny Uniswap pool holding **100,000 USDC** and **100,000 TokenZ** (fair price = \`$1.00 / TokenZ\`).
2. **Step 1 (Borrow Flash Loan):** Attacker borrows **900,000 USDC** with zero collateral for 1 transaction.
3. **Step 2 (Buy & Distort Pool):** Attacker dumps **900,000 USDC** into that tiny Uniswap pool ($k = 100,000 \\times 100,000 = 10^{10}$). Now pool holds **1,000,000 USDC** and only **10,000 TokenZ**! Suddenly the naive spot oracle reads \`1,000,000 / 10,000 = $100.00 per TokenZ\`—a **100× fake inflation**!
4. **Step 3 (Over-Borrow):** Attacker deposits **5,000 TokenZ** (truly worth just $5,000!) into the victim lending app. Thinking it is worth \`$500,000\`, the lending app lends out **$400,000 of real ETH/stablecoins**!
5. **Step 4 (Swap Back & Repay):** Attacker swaps back to restore the pool, repays the **900,000 USDC** flash loan + $810 fee, and walks away with **$390,000+ net profit** inside 12 seconds!
Understanding this exact 4-step math empowers you to recognize why **Uniswap TWAP (Time-Weighted Average Price)** and **Chainlink decentralized oracles** are mandatory safeguards.`,
        },
      ],
    },
    {
      id: 'ch3-s8',
      heading: '3.8 Beginner Laboratory: Spotting ERC-20 Honey Pots & Unlimited Approvals',
      subsections: [
        {
          heading: 'How Phishing Links Drain Wallets Without Ever Stealing a Seed Phrase',
          body: `Many newcomers believe *"As long as nobody knows my 12-word seed phrase, my tokens are 100% safe."* Sadly, modern DeFi attackers bypass seed phrases completely using malicious **\`approve()\`** signatures!

When you trade on a legitimate Decentralized Exchange like Uniswap, the smart contract cannot touch your USDC unless you first call \`USDC.approve(RouterAddress, amount)\`. Phishing websites imitate popular airdrop pages and trick newcomers into clicking **"Claim Free Bonus"**—when the wallet popup actually asks you to sign \`approve(ScammerAddress, INFINITE_MAX_UINT256)\`!

**Two Classic Token-Layer Traps Beginners Should Know:**
1. **Unlimited Approval Drainers:** The instant you sign \`approve(Scammer, 2^256 - 1)\`, the scammer’s bot monitors mempool events and calls \`transferFrom(YourWallet, Scammer, YourEntireBalance)\` two seconds later!
2. **Honey-Pot Scam Tokens:** A token contract deliberately lets buyers call \`buy()\` smoothly—so the price chart shoots straight up 500% on block explorers—while hiding a secret \`if (sender != owner) revert();\` line inside \`transfer()\` so nobody except the creator can ever sell! Automated honey-pot detectors simulate a **buy + instant sell** inside a local sandbox EVM fork before recommending any token.`,
        },
      ],
    },
  ],
  4: [
    {
      id: 'ch4-s6',
      heading: '4.6 Forensic Walkthrough: Tracing a Laundering Trail Step by Step',
      subsections: [
        {
          heading: 'Follow the Taint: FIFO vs. Poison vs. Haircut Attribution Models',
          body: `Suppose an investigator flags **Wallet H** after a $1,000,000 phishing heist, and Wallet H sends \`$200,000\` into an exchange hot wallet already holding \`$800,000\` of honest customer deposits. Later, Bob withdraws \`$100,000\` from that same exchange. **How much of Bob’s money is "tainted" stolen funds?** Forensic tools apply three standard accounting rules:
1. **Poison (Any-Touch) Rule:** Strictest view—if *any* dirty coin enters a wallet, 100% of every future output becomes tainted. Useful for early graph reachability, yet risks over-flagging massive exchanges.
2. **Haircut (Proportional) Rule:** Since \`$200k / $1,000k = 20%\` of the pool was dirty, exactly **20% (\`$20,000\`) of Bob’s withdrawal** carries a fractional taint score of \`0.20\`!
3. **FIFO (First-In, First-Out) Queue:** Treats incoming coins like marbles rolling through a pipe—earliest deposits leave first.

Modern Graph Neural Networks avoid brittle manual taint thresholds altogether by passing continuous edge-weighted risk signals smoothly across hops!`,
        },
        {
          heading: 'Spotting Wash Trading & Pump-and-Dump Schemes',
          body: `Not all blockchain crime steals private keys. **Wash Trading** occurs when one trader creates Wallets A, B, and C and buys/sells the same NFT or token back and forth rapidly—creating fake $10M daily trading volume to lure innocent retail buyers! On the transaction graph, wash trading forms **tight strongly connected triangles and 2-cycles** ($A \\to B \\to C \\to A$) easily exposed by cycle detectors and Topological Data Analysis (Chapter 9). Similarly, **Pump-and-Dump groups** coordinate on Telegram to spike thin altcoin prices for 4 minutes before dumping onto retail FOMO buyers (Xu & Livshits, 2019).`,
        },
      ],
    },
    {
      id: 'ch4-s7',
      heading: '4.7 Cross-Chain Bridge Laundering & Address Poisoning Red Flags',
      subsections: [
        {
          heading: 'How Criminals Hop Chains—And Why They Still Leave Clues',
          body: `When Ethereum compliance filters freeze USDT on one network, modern launderers run **Chain-Hopping**: they swap stolen ETH into wrapped BTC, lock assets inside a cross-chain bridge (jumping from Ethereum to Arbitrum, Solana, or BNB Chain), and exit elsewhere. Yet bridges create **exact amount-and-time correlations**: if \`49.82 ETH\` enters a bridge contract on Ethereum at \`14:03:11 UTC\` and \`49.79 ETH-equivalent\` exits on BNB Chain at \`14:03:49 UTC\`, temporal correlation ML models re-link both sides!

Meanwhile, **Address Poisoning (Zero-Value Dusting)** exploits human copy-paste laziness: scammers watch who you regularly send funds to (say \`0xA19F...88C2\`) and instantly broadcast a zero-dollar spoof transfer from a vanity address \`0xA19F...78C2\` matching your friend’s first 4 and last 4 characters—hoping you mistakenly copy their address from your recent wallet history!`,
        },
      ],
    },
  ],
  5: [
    {
      id: 'ch5-s6',
      heading: '5.6 Hands-On Lab: Building an Adjacency Matrix & Feature Table by Hand',
      subsections: [
        {
          heading: 'Zero-to-Hero Graph Construction on 4 Tiny Wallets',
          body: `Beginners often freeze when academic papers write *"Let $A \\in \\mathbb{R}^{N \\times N}$ be the adjacency matrix and $X \\in \\mathbb{R}^{N \\times d}$ the node feature matrix."* Let us build both matrices cleanly on **4 toy wallets (\`W1, W2, W3, W4\`)**!

Suppose we observe 4 transfers:
* \`W1 → W2\` ($500), \`W1 → W3\` ($500), \`W2 → W4\` ($490), \`W3 → W4\` ($480).

**1. Binary Directed Adjacency Matrix $A$ (Row = Sender, Column = Receiver):**
* Row W1: \`[0, 1, 1, 0]\` (W1 sends to W2 and W3)
* Row W2: \`[0, 0, 0, 1]\` (W2 sends to W4)
* Row W3: \`[0, 0, 0, 1]\` (W3 sends to W4)
* Row W4: \`[0, 0, 0, 0]\` (W4 has sent nothing yet)

**2. Local Feature Table $X$ (Columns: \`[Out_Degree, In_Degree, Total_Sent, Total_Received]\`):**
* \`W1\`: \`[2, 0, $1000, $0]\` (Pure Distributor!)
* \`W2\`: \`[1, 1, $490, $500]\` (Pass-Through Mule!)
* \`W3\`: \`[1, 1, $480, $500]\` (Pass-Through Mule!)
* \`W4\`: \`[0, 2, $0, $970]\` (Consolidation Collector!)

Look how effortlessly those four rows reveal roles! Without knowing any names, any ML model reading \`X\` and \`A\` immediately recognizes \`W1\` as a splitter, \`W2/W3\` as mule intermediaries retaining tiny ~$10–20 cuts, and \`W4\` as the final collector vault!`,
        },
      ],
    },
    {
      id: 'ch5-s7',
      heading: '5.7 Avoiding Future-Data Leakage When Engineering Blockchain Features',
      subsections: [
        {
          heading: 'Why Beginners Accidentally Achieve Fake 99% Scores (And How to Prevent It)',
          body: `One of the biggest traps documented by Fan et al. (2021) in smart Ponzi detection and time-series AML is **Data Leakage**. Imagine you are building a real-time detector meant to catch phishing wallets *on their first 5 transactions today*, yet your Python script calculates \`total_lifetime_transactions\` using ledger data from **six months in the future**!

In production, you obviously cannot read tomorrow’s blocks! Follow three strict data-engineering rules:
1. **Window-Bounded Features:** Compute every node feature strictly up to timestamp $t$ (using only past blocks $\\le t$).
2. **Zero Label-Derived Inputs:** Never feed features created after an account was blacklisted (such as \`days_until_exchange_freeze\`) into model training.
3. **Strict Temporal Train/Test Split:** On **Elliptic** (Weber et al., 2019), researchers train exclusively on time steps **1–34** and test strictly on future time steps **35–49**—guaranteeing realistic generalization against tomorrow’s evolving criminals.`,
        },
      ],
    },
  ],
};
