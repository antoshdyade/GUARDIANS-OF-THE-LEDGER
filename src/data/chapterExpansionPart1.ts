import type { BookSection } from './bookTypes';

export const EXPANSION_PART_1: Record<number, BookSection[]> = {
  1: [
    {
      id: 'ch1-s10',
      heading: '1.10 Deep-Dive Tutorial: Hexadecimal Numbers, Keys & Seed Phrases Explained From Scratch',
      subsections: [
        {
          heading: 'Why Blockchain Addresses Look Like Weird Codes (And How Hex Works)',
          body: `When a fresher opens a cryptocurrency wallet for the first time and sees an Ethereum address like \`0x742d35Cc6634C0532925a3b844Bc454e4438f44e\`, their first reaction is almost always: *"Do I have to memorize algebra to understand what that means?"* Not at all!

Think of counting systems like different ways of packaging eggs:
* **Decimal (Base-10):** Humans have 10 fingers, so we count \`0, 1, 2, 3, 4, 5, 6, 7, 8, 9\` before carrying over to \`10\`.
* **Binary (Base-2):** Computers run on tiny electrical switches that only know **OFF (\`0\`)** and **ON (\`1\`)**. Storing a 256-bit cryptographic fingerprint in binary requires printing **256 zeroes and ones in a row**—exhausting for human eyes!
* **Hexadecimal (Base-16):** Engineers pack every **4 binary switches** into a single compact symbol using \`0–9\` for values zero through nine, plus letters \`a, b, c, d, e, f\` for values ten through fifteen!
  * \`0000\` in binary = \`0\` in hex
  * \`1010\` in binary = \`10\` in decimal = \`a\` in hex
  * \`1111\` in binary = \`15\` in decimal = \`f\` in hex

Because \`256 / 4 = 64\`, any giant 256-bit SHA-256 hash prints cleanly as just **64 hexadecimal characters**! And whenever you see the prefix \`0x\` in front of an Ethereum string, \`0x\` simply whispers to programmers: *"Warning! Read the characters after me in Base-16 Hexadecimal, not ordinary Base-10!"*`,
        },
        {
          heading: 'From 12 Magic Words to Millions of Wallet Addresses (BIP-39 Explained Simply)',
          body: `If private keys are random 256-bit numbers like \`9f86d081884c7d65...\`, imagine trying to write that 64-character string onto paper during setup—one wrong letter loses your savings forever! In 2013, Bitcoin engineers invented the **BIP-39 Mnemonic Seed Phrase** standard so everyday humans could back up cryptographic keys safely:

1. **Step 1 (Random Coin Tosses):** Your phone generates **128 bits** of pure randomness (imagine flipping an unbiased coin 128 times).
2. **Step 2 (4-Bit Typo Checksum):** Your wallet hashes those 128 bits with SHA-256 and tacks 4 extra error-checking bits onto the end, making **132 bits**.
3. **Step 3 (Dictionary Lookup):** Dividing 132 bits into chunks of **11 bits each** yields exactly **12 chunks**. Each 11-bit number falls between \`0\` and \`2,047\`, matching one word in an official 2,048-word English dictionary (avoiding confusing lookalikes!).
4. **Step 4 (Master Key Tree — BIP-32/44):** Your wallet feeds those 12 everyday English words (e.g., *witch collapse practice feed shame open despair creek road again ice least*) through a stretching hash function (PBKDF2) to generate one **Master Seed**, from which it deterministically derives thousands of Bitcoin, Ethereum, and Litecoin child addresses!

**Security Lesson for Freshers:** Anyone who reads your 12 or 24 words can regenerate *every* wallet inside your tree from anywhere on Earth—which is why legitimate support staff, exchange agents, and airdrop websites **never** ask for your seed phrase!`,
        },
        {
          heading: 'Worked Walkthrough: Comparing UTXO Change vs. Ethereum Nonce Replay Protection',
          body: `Let us solidify Section 1.6 with a side-by-side concrete example so you never confuse Bitcoin and Ethereum transactions when studying anomaly papers:

**Scenario:** Alice holds **$100** in digital coins and wants to send Bob **$35** for tutoring.

* **Inside Bitcoin (UTXO Model):**
  * Suppose Alice’s wallet previously received one **$80 UTXO** (Coin Bill #1) and one **$20 UTXO** (Coin Bill #2).
  * To pay Bob **$35**, Alice hands Coin Bill #1 (**$80**) into the transaction as Input.
  * The transaction permanently shreds that $80 UTXO and mints two brand-new UTXOs: **$35** locked to Bob’s address, **$44** returned to Alice’s **fresh Change Address**, and **$1** left unallocated for the miner! Notice Alice’s $20 UTXO stays untouched.
  * Notice why criminals make **peel chains** here: if a hacker steals one giant **$10,000,000 UTXO**, every small $50,000 cash-out peels off $50k while pushing $9.95M into a fresh change address—creating a striking long zig-zag spine across the UTXO graph!

* **Inside Ethereum (Account Model):**
  * Alice simply has one persistent checking account row in the global EVM table: \`Balance = $100, Nonce = 7\`.
  * Alice signs one transaction saying: \`{ From: Alice, To: Bob, Value: $35, Nonce: 7, GasFee: $1 }\`.
  * Why include \`Nonce: 7\`? Imagine if Bob took Alice’s signed digital check and submitted the exact same signature to Ethereum nodes 50 times in a row! Because Ethereum increments Alice’s account counter from \`7\` to \`8\` immediately after the first check clears, copies 2 through 50 are instantly rejected because their \`Nonce = 7\` no longer matches Alice’s current \`Nonce = 8\`!`,
        },
      ],
    },
  ],
  2: [
    {
      id: 'ch2-s9',
      heading: '2.9 Deep-Dive Guide: Fork Resolution, Longest Chain Rule & Real 51% Attacks',
      subsections: [
        {
          heading: 'Why Two Honest Miners Sometimes Mine Valid Blocks at the Exact Same Time',
          body: `Remember that blockchains operate across the public internet—not inside one tiny room! Suppose **Miner Clara** in Tokyo solves Block \`#500,000\` at \`12:00:01.100 UTC\`, while **Miner David** in Berlin independently solves a completely valid rival Block \`#500,000\` just half a second later at \`12:00:01.600 UTC\`.

Who cheated? **Neither!** Because speed-of-light fiber packets take ~300–800 milliseconds to bounce across oceans, half the world hears Clara’s version first while Europe hears David’s version first. Temporarily, the blockchain splits into a harmless **1-block fork (Fork A vs. Fork B)**.

How does the network heal automatically within minutes? Through **Nakamoto Consensus (Heaviest / Longest Chain Rule)**:
* Every node keeps building on whichever tip arrived first.
* Ten minutes later, **Miner Elena** in Toronto—who happened to be extending Clara’s Branch A—solves Block \`#500,001-A\`.
* Suddenly Branch A has **total accumulated Proof-of-Work height = 500,001**, beating Branch B’s height \`500,000\`.
* Instantly, Berlin nodes obey the protocol: they discard David’s orphan block \`#500,000-B\`, move any unconfirmed transactions from David’s block safely back into the mempool, and synchronize cleanly onto Branch A!

**Why Beginners Wait for Confirmations:** If a coffee shop hands out espresso at *0 confirmations* (mempool only), or an exchange accepts crypto deposits after *1 confirmation*, an attacker on a weaker fork can rewrite the last 1–2 blocks. Waiting **6 confirmations on Bitcoin** reduces the probability of a successful historical rewrite by an attacker with 10% hashpower to less than **0.02%**!`,
        },
        {
          heading: 'Anatomy of Real-World 51% Double-Spend Heists (Ethereum Classic & Bitcoin Gold)',
          body: `Beginners sometimes ask: *"Is a 51% attack only science fiction, or has it actually happened?"* While Bitcoin and modern Proof-of-Stake Ethereum possess massive economic security budgets exceeding tens of billions of dollars, **smaller minority chains** sharing common mining algorithms suffered repeated 51% attacks between 2018 and 2020:

1. **The Secret Setup:** On **Ethereum Classic (ETC)** in August 2020, attackers did not even buy factories of GPUs—they temporarily **rented huge cloud hashing capacity** from hashpower marketplaces!
2. **Step 1 (Public Deposit):** The attacker sent **$5.6 Million in ETC** publicly to an exchange and traded it immediately into Bitcoin or Tether, withdrawing the funds off the exchange.
3. **Step 2 (Private Shadow Mining):** Simultaneously in secret, the attacker’s rented majority hashpower mined an offline alternate branch starting just *before* their deposit—rewriting those blocks so the $5.6M went back into the attacker’s own wallet instead!
4. **Step 3 (Chain Reorganization):** After withdrawing their exchanged coins safely, the attacker broadcast their **longer private chain** (reorganizing over **3,600+ blocks**!). Honest nodes automatically adopted the longer chain, erasing the exchange’s original ETC deposit!

**Defense Lesson:** Following these real-world attacks, exchanges increased confirmation windows dramatically on low-hashrate chains and deployed **MESS (Modified Exponential Subjective Scoring)** plus real-time **deep-reorg anomaly alerts** flagging sudden multi-block chain reorganizations!`,
        },
        {
          heading: 'Common Consensus & Mining Misconceptions (Debunked for Freshers)',
          body: `1. **Myth: "A 51% attacker can steal anyone’s coins or print infinite Bitcoin."** False! Even with 99% mining power, miners *cannot* forge your ECDSA digital signature to move someone else’s coins, and honest full nodes instantly reject any block minting illegal block rewards! A 51% attacker can only censor new transactions or **double-spend their own recent transfers**.
2. **Myth: "Proof of Stake lets rich people rewrite history anytime."** False! Unlike physical electricity, Proof of Stake enforces **cryptographic slashing**: double-signing conflicting checkpoints destroys the validator’s locked stake permanently on-chain, and **social/weak-subjectivity finality** locks older history beyond modification after ~12.8 minutes (**2 epochs / 64 slots**).
3. **Myth: "The mempool is one shared server hosted by Bitcoin.org."** False! Every full node keeps its own local RAM waiting room (**mempool**), meaning one node in Singapore may hold slightly different zero-fee transactions than a node in New York.`,
        },
      ],
    },
  ],
  3: [
    {
      id: 'ch3-s9',
      heading: '3.9 Deep-Dive Tutorial: Automated Market Makers (AMM), Slippage & Sandwich MEV',
      subsections: [
        {
          heading: 'Understanding Uniswap’s x · y = k Formula With a Fruit Stand Analogy',
          body: `On a traditional stock exchange (like NASDAQ or Binance), a central **Order Book** matches buyers who shout *"I’ll buy at $99"* with sellers who shout *"I’ll sell at $101"*. Yet storing and updating millions of cancel/limit orders directly on Ethereum would cost prohibitive Gas fees!

Instead, Uniswap invented an elegant **Automated Market Maker (AMM)** governed by one two-letter multiplication rule: **$x \\times y = k$**.

Imagine a fruit-stand robot holding two baskets:
* Basket $x$: **100 Apples**
* Basket $y$: **100 Bananas**
* Constant Product Rule: $100 \\times 100 = 10,000$ ($k = 10,000$ must stay unchanged during trades!).
* **Initial Fair Price:** \`100 Bananas / 100 Apples = 1.00 Banana per Apple\`.

Now watch what happens when Alice walks up wanting to buy **20 Apples** by dropping Bananas into Basket $y$:
* After Alice removes 20 Apples, Basket $x$ drops to **$80 Apples**.
* To keep $x \\times y = 10,000$, Basket $y$ must grow to $10,000 / 80 = \\mathbf{125\\text{ Bananas}}$!
* Since Basket $y$ started with 100 Bananas, Alice must pay **$25 Bananas** for 20 Apples (**$1.25 Bananas per Apple**—notice price automatically climbed because Apples became scarcer!).

What if Bob tries to buy **90 Apples** (draining Basket $x$ down to just **10 Apples**)?
* Basket $y$ must jump to $10,000 / 10 = \\mathbf{1,000\\text{ Bananas}}$! Bob pays **$900 Bananas** (**$10 per Apple**—extreme **Price Slippage**!).

**Why Anomaly Detectors Care:** Every flash-loan oracle exploit in Chapter 3 abuses that exact hyperbolic curve $x \\cdot y = k$ inside shallow liquidity pools!`,
        },
        {
          heading: 'Mempool Predators: Front-Running & Sandwich Attacks Explained Step by Step',
          body: `Because unconfirmed DeFi swap transactions sit transparently inside the public mempool before entering a block, predatory **MEV (Maximal Extractable Value)** bots watch incoming trades like hawks:

1. **Victim Broadcasts:** Ordinary user Mia submits a swap to buy **$50,000 of Token M** with generous **10% slippage tolerance** (\`Gas Tip = 20 Gwei\`).
2. **Front-Run (Slice 1 of the Sandwich):** Bot spots Mia’s unconfirmed order in the mempool and submits its own buy order with **\`Gas Tip = 55 Gwei\`**—paying miners/validators to place the bot *immediately ahead* of Mia inside the block! This pushes Token M’s price up by 8%!
3. **Victim Executes:** Mia’s swap executes second at the artificially inflated **+8% worse price**!
4. **Back-Run (Slice 2 of the Sandwich):** Bot immediately sells those exact tokens back inside the *very next transaction* of the same block (\`Gas Tip = 19 Gwei\`), locking in risk-free arbitrage profit stolen straight from Mia’s slippage!

In transaction anomaly graphs, sandwich attacks leave an unmistakable **A → Victim → A** three-transaction bracket inside the exact same block index!`,
        },
        {
          heading: 'Beginner Safety Checklist Before Interacting With Any Smart Contract',
          body: `1. **Verify Verified Source Code:** On Etherscan/Blockscout, look for the green verified checkmark confirming human-readable Solidity matches deployed bytecode.
2. **Inspect Mint & Owner Privileges:** Avoid tokens where a single unverified owner wallet can call \`mint(unlimited)\`, \`pauseAllTransfers()\`, or \`setTax(99%)\` at will!
3. **Set Tight Slippage & Revoke Approvals:** Keep DEX slippage near \`0.5%–1%\` (never 20%) and periodically revoke stale unlimited ERC-20 token approvals using reputable revoke tools.
4. **Prefer Time-Tested Audits & Bug Bounties:** Never deposit major savings into un-audited 24-hour fork farms promising unrealistic **1,000% APY** returns!`,
        },
      ],
    },
  ],
  4: [
    {
      id: 'ch4-s8',
      heading: '4.8 Real-World Threat Casebook: Smart Ponzis, Pig Butchering & NFT Rug Pulls',
      subsections: [
        {
          heading: 'Inside the Lifecycle of a Modern "Pig Butchering" & Fake Mining DApp Scam',
          body: `Historically, crypto scams looked crude—broken English emails claiming a prince wanted to split $10M. Today, global syndicates run billion-dollar **Approval Phishing ("Sha Zhu Pan" / Liquidity Mining Scams)**:
* **Stage 1 (Trust Building):** Scammers contact victims politely via social apps or fake job recruiters over weeks, eventually inviting them to earn *"safe 1.5% daily yield"* inside a sleek mobile wallet browser.
* **Stage 2 (Tiny Real Payouts):** To hook confidence, the victim deposits **$200 USDT**—and the scam site genuinely lets them withdraw **$215**!
* **Stage 3 (The Trap Approval):** Encouraged, the victim moves **$25,000 savings** into their own personal self-custody wallet and clicks *"Join Mining Node"* on the DApp. Behind the glossy UI, the smart contract calls **\`USDT.approve(ScammerVault, UNLIMITED)\`**!
* **Stage 4 (Instant Sweep):** Within minutes, the scammer’s automated bot calls \`transferFrom()\`, draining all **$25,000** into a laundering peel tree connected to OTC cash-out brokers!

**Why AI Graph Detectors Catch These Early:** Even when scammers spin up fresh victim-facing URLs every Tuesday, all victim \`approve()\` drain transactions funnel inward toward recurring **collector hub smart contracts** flagged cleanly by XGBoost and **TTAGN / trans2vec** graph detectors!`,
        },
        {
          heading: 'Dissecting How Smart Ponzi Contracts Hide Inside Innocent-Looking Code',
          body: `Bartoletti et al. (2020) and Chen et al. (2018) categorized four classic **Smart Ponzi** architectural fingerprints on Ethereum:
1. **Array / Queue Scheme:** Maintains an explicit list \`investors[]\`; every new deposit pays 120% to the top of the queue until deposits stall and the final 90% of participants lose everything!
2. **Tree / Pyramid Referral Scheme:** Forces every joiner to attach a \`referrer\` address, bubbling commission percentages up 3–5 hierarchical tiers.
3. **Waterfall Scheme:** Pays earliest whales in fixed priority tiers before crumbs ever reach late entrants.
4. **Handover ("Hot Potato") Scheme:** Only the *newest* single buyer owns the digital throne—until the next buyer overpays by 1.25× to steal it!

Notice a startling discovery from **Fan et al. (2021)** and **Chen et al. (2018)**: **you do not even need to wait for victims to complain!** By counting suspicious EVM bytecode loops and storage array patterns (*array append + immediate internal ETH transfer*) at **contract creation Block #0**, AI detectors flag >85% of smart Ponzi contracts *before the first victim ever sends a dime!*`,
        },
      ],
    },
  ],
  5: [
    {
      id: 'ch5-s8',
      heading: '5.8 Step-by-Step Guide to Public Blockchain Anomaly Datasets for Student Research',
      subsections: [
        {
          heading: 'Choosing the Right Dataset for Your Skill Level and Research Goal',
          body: `One of the first obstacles beginners face when starting a university thesis or data science portfolio project is figuring out *which* dataset to download. Here is a plain-English field guide comparing the four gold-standard open benchmarks used throughout this textbook:

1. **Elliptic & Elliptic++ (Bitcoin AML — Best Overall Starter Benchmark):**
   * **Size:** 203,769 transaction nodes and 234,355 directed payment edges across 49 consecutive two-week snapshots (**Elliptic++** adds 822,942 wallet-actor nodes!).
   * **Features:** **94 Local Features** (inputs, outputs, fee, BTC volume, standard deviations) + **72 Aggregated 1-Hop Neighborhood Features** = **166 total columns** cleanly formatted in CSV!
   * **Labels:** ~2% Illicit (4,545 ransomware, darknet, scam transactions), ~21% Licit (42,019 verified exchanges/miners), and ~77% Unknown (**Positive-Unlabeled setting**!).
2. **BitcoinHeist (Akcora et al., IJCAI 2020 — Best for Unsupervised & TDA Research):**
   * **Size:** Over 2.9 million daily address records covering **24 real ransomware families** (CryptoLocker, WannaCry, Locky, Cerber, PadCrypt).
   * **Features:** Pure topological & graph-structural features (**length, weight, count, looped, neighbors, income**)—requiring zero private identity data!
3. **XBlock-ETH / Ethereum Phishing Scams (Zheng et al., 2020 — Best for Graph Embeddings & GNNs):**
   * **Size:** Millions of Ethereum external and internal ETH/ERC-20 transfers centered around 1,165+ verified phishing accounts vs. normal accounts.
   * **Format:** Direct \`(From, To, Amount, Timestamp)\` edge lists ideal for building temporal multidigraphs in \`NetworkX\` and \`PyTorch Geometric\`.
4. **Chartalist (Shamsi et al., NeurIPS 2022 — Best Multi-Chain Unified Suite):**
   * Standardizes Bitcoin, Ethereum, and Altcoin labeled fraud/scam datasets under clean, reproducible academic loading scripts so students avoid messy raw-RPC parsing bugs!`,
        },
        {
          heading: 'Hands-On Feature Recipe: Computing 6 High-Signal Wallet Features in Pandas',
          body: `Suppose you download a simple Ethereum CSV with four columns: \`[from_addr, to_addr, value_eth, timestamp]\`. Before calling any neural network, five lines of feature engineering convert that raw transfer list into high-signal behavioral fingerprints:
1. **\`in_out_ratio = total_in_degree / (total_out_degree + 1)\`:** Phishing collectors exhibit massive \`in_degree\` (hundreds of victims paying in) and tiny \`out_degree\` (1–2 laundering exit hops!).
2. **\`lifespan_hours = (last_tx_time - first_tx_time) / 3600\`:** Flash exploiters and burner mule wallets operate violently for **10 minutes to 3 hours**, then go permanently silent; legitimate users stay active across months!
3. **\`avg_holding_time_sec\`:** Measures how fast incoming coins leave! Legitimate users hold deposits for days; automated sweepers forward **98% within 15–90 seconds**.
4. **\`zero_value_tx_ratio\`:** High shares of 0-ETH transactions pinpoint smart contract spam, phishing dusting, or automated \`approve()\` triggers!
5. **\`max_fee_vs_median\`:** Captures urgent gas bidding during hack evacuations or sandwich attacks!`,
        },
      ],
    },
  ],
};
