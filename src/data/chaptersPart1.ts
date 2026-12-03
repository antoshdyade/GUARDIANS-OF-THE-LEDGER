import { BOOK_IMAGES, type BookChapter } from './bookTypes';

export const CHAPTERS_PART_1: BookChapter[] = [
  {
    chapterNumber: 1,
    partLabel: 'Part I · The Architecture of Trustless Ledgers',
    title: 'Chapter 1: Foundations of Blockchain and Digital Ledgers',
    subtitle: 'From everyday village notebooks to cryptographic hashes, Merkle trees, and why open ledgers create a battlefield for AI anomaly detection.',
    learningObjectives: [
      'Contrast centralized accounting databases with decentralized, append-only distributed ledgers in plain English.',
      'Identify every field inside a blockchain block header (Version, Previous Block Hash, Merkle Root, Timestamp, Nonce).',
      'Explain how cryptographic hash functions (SHA-256 and Keccak-256) create the avalanche effect to detect tampering immediately.',
      'Trace how binary Merkle trees verify one transaction among thousands in logarithmic time.',
      'Compare Bitcoin’s Unspent Transaction Output (UTXO) cash-bill model with Ethereum’s Account/Balance checking-account model.',
      'Understand why public blockchain transparency enables both financial cybercrime and AI-driven anomaly detection.',
    ],
    analogyIntro: `Imagine a mountain village of three hundred families. For decades, everyone trusted **Mr. Kapoor, the town banker**, to keep track of who owned how many silver coins. Whenever Maya paid Ravi 20 coins for firewood, both walked to Mr. Kapoor’s office and watched him write a line inside his heavy leather ledger: *"Maya (-20) → Ravi (+20)."* Everyone trusted him because the book sat inside a locked steel safe.

One winter morning, rumors spread through the market: two pages in Mr. Kapoor’s ledger had been torn out, and his cousin’s balance mysteriously grew overnight. Worse, when a storm flooded the basement, half the ink washed away. The villagers learned the fatal flaw of a **centralized ledger**: when one person holds the single master book, the entire community suffers if that keeper makes a mistake, loses the book, or cheats.

So the villagers invented **the Village Glass Notebook**. Every household received an identical blank notebook made of tamper-proof glass sheets. Whenever Maya paid Ravi 20 coins, she announced the payment in the town square and signed a slip with her unique wax seal. Every family checked their own notebook to confirm Maya actually had 20 coins. Every ten minutes, the town sealed the latest fifty slips onto a new glass page, stamped a mathematical fingerprint (a **hash**) summarizing both the new page and the fingerprint of the previous page, and locked it in permanently.

If anyone sneaked into one house at midnight and altered Page 4, two things happened instantly: Page 4’s mathematical fingerprint broke every link on Pages 5, 6, and 7, and the other 299 households held untouched glass notebooks proving Page 4 was fake.

That Village Glass Notebook is a **blockchain**. Notice the hidden twist that drives this entire book: anyone can read every payment on the glass pages—*except* real names are replaced by anonymous locker IDs like \`1A1zP1eP...\` or \`0x742d35...\`. When a thief steals coins and splits them across forty lockers at 3:00 AM, the glass pages record every hop forever. Our mission as **Guardians of the Ledger** is to use statistics and AI to spot the thief’s footprints.`,
    sections: [
      {
        id: 'ch1-s1',
        heading: '1.1 From Centralized Ledgers to Distributed Consensus',
        subsections: [
          {
            heading: 'What Is a Ledger and Why Decentralize It?',
            body: `A **ledger** is simply an organized record of ownership and value transfers—like a bank statement or classroom attendance sheet. In a **centralized ledger**, one institution owns the server, controls who reads or writes, and settles disputes. While fast, this creates a **single point of failure**: hackers, corrupt insiders, or server outages can halt or falsify records.

A **blockchain** solves a far harder puzzle first cracked by Satoshi Nakamoto (2008): how can thousands of independent computers (**nodes**) run by strangers across the globe share one identical, trustworthy ledger without a boss? It combines three ideas: (1) **Replication** across every node, (2) **Append-Only Hash Linking** so past pages cannot be silently edited, and (3) **Distributed Consensus** rules so honest nodes agree on the exact order of new transactions (Narayanan et al., 2016; Zheng et al., 2018).`,
          },
        ],
      },
      {
        id: 'ch1-s2',
        heading: '1.2 Anatomy of a Block and Cryptographic Linking',
        subsections: [
          {
            heading: 'Header Metadata and the Genesis Block',
            body: `Think of a block as a sealed shipping container with a label (**Block Header**) on the outside and a cargo manifest of transactions (**Block Body**) inside. Every foundational block header stores five key fields:
* **Protocol Version:** Tells nodes which software rules validate the block.
* **Previous Block Hash (Parent Hash):** A 256-bit cryptographic fingerprint of the preceding block’s header—this is the literal "chain" in *blockchain*.
* **Merkle Root:** A single 256-bit summary fingerprint of every transaction inside the block body.
* **Timestamp:** Unix epoch time when the block was assembled.
* **Nonce:** A counter incremented by miners until the header hash meets the network’s difficulty rule (while Ethereum Proof-of-Stake blocks also carry \`stateRoot\` and \`receiptsRoot\`; Wood, 2014).

Every chain begins at **Block 0 (the Genesis Block)** whose Parent Hash is all zeros. If an attacker changes even one cent in Block 100, Block 100’s Merkle Root changes, scrambling Block 100’s hash and instantly breaking the Parent Hash link stored inside Block 101.`,
          },
        ],
      },
      {
        id: 'ch1-s3',
        heading: '1.3 Cryptographic Hash Functions and the Avalanche Effect',
        subsections: [
          {
            heading: 'The Digital Blender Analogy & Five Properties',
            body: `If you blend strawberries and bananas into a smoothie, you cannot reverse the blender to recover intact fruit. Bitcoin’s **SHA-256** and Ethereum’s **Keccak-256** work like mathematical blenders, turning any input into a fixed 256-bit fingerprint. A secure hash function $H(x)$ must be:
1. **Deterministic:** Same input always gives the exact same output.
2. **Fixed Length:** Empty text or a 10 GB movie both output exactly 256 bits (64 hex characters).
3. **One-Way (Pre-image Resistant):** Impossible to reverse from output back to input.
4. **Collision Resistant:** Practically impossible to find two different inputs yielding the same hash.
5. **Avalanche Effect:** Flipping one letter—say, \`"Pay 20"\` to \`"Pay 21"\`—scrambles roughly 50% of all output bits unpredictably.`,
          },
        ],
      },
      {
        id: 'ch1-s4',
        heading: '1.4 Merkle Trees: Verifying Thousands of Transactions in Seconds',
        subsections: [
          {
            heading: 'Tournament Brackets & Simplified Payment Verification (SPV)',
            body: `Suppose a supermarket prints 4,096 receipts and needs to prove Receipt #500 came from today without handing over all 4,096 slips. Pairing receipts into summary hashes upward like a sports tournament bracket yields one single **Merkle Root** at the top (Merkle, 1987). A smartphone wallet only needs $\\log_2(4096) = 12$ sibling hashes (a **Merkle Proof**) to mathematically confirm inclusion in microseconds (Nakamoto, 2008).`,
          },
        ],
      },
      {
        id: 'ch1-s5',
        heading: '1.5 Public-Key Cryptography and Digital Signatures',
        subsections: [
          {
            heading: 'The Glass Mailbox, ECDSA, and Pseudonymity',
            body: `Anyone can drop coins into your mailbox slot (**Public Address**), yet only your pocket brass key (**Private Key**) unlocks it. Using **ECDSA** over the \`secp256k1\` curve, your wallet signs a transaction mathematically without revealing your secret key. Because anyone can generate addresses without showing a passport, blockchains are **pseudonymous**—not truly **anonymous**. Every move linked to an address stays visible forever (Reid & Harrigan, 2013; Meiklejohn et al., 2013).`,
          },
        ],
      },
      {
        id: 'ch1-s6',
        heading: '1.6 Transaction Models: Bitcoin UTXO vs. Ethereum Account/Balance Model',
        subsections: [
          {
            heading: 'Digital Cash Bills vs. Checking Accounts',
            body: `Bitcoin does **not** store account balances. It uses **Unspent Transaction Outputs (UTXOs)**—like physical bills. To pay \`1.2 BTC\` using a \`5.0 BTC\` bill, you destroy the whole \`5.0 BTC\` input and mint two new outputs: \`1.2 BTC\` to the merchant and \`3.799 BTC\` back to your own **change address**, leaving \`0.001 BTC\` as a miner fee.

Ethereum uses an **Account/Balance Model** like a checking account: each address tracks a persistent ETH balance, an anti-replay **nonce**, and optional smart contract bytecode. Consequently, Bitcoin builds **transaction-to-transaction UTXO graphs**, while Ethereum builds **account-to-account interaction graphs** (Hassan et al., 2022/2024).`,
          },
        ],
      },
      {
        id: 'ch1-s7',
        heading: '1.7 Why Transparency Creates a New Battlefield: Blockchain Anomaly Detection',
        subsections: [
          {
            heading: 'The Open-Glass Paradox',
            body: `Traditional banks hide fraud logs inside private vaults, whereas public blockchains publish every global payment on open glass pages. Because millions of daily transfers hide phishing scams, Ponzi contracts, ransomware peel chains, and flash loan exploits, computer scientists built AI models—from Z-Scores and Isolation Forests to Autoencoders and Graph Neural Networks—to serve as **Guardians of the Ledger**.`,
          },
        ],
      },
    ],
    graphics: [
      {
        id: 'fig-1-1-img',
        imagePath: BOOK_IMAGES.blockchainBlocks,
        caption: 'Figure 1.1: Cryptographic Block Linking and Decentralized Peer-to-Peer Mesh Network',
        walkthrough: [
          'On the left, Blocks N, N+1, and N+2 lock together chronologically because each block stores the cryptographic hash of the previous block inside its header.',
          'On the right, independent computers form a decentralized peer-to-peer mesh where every node holds a synchronized copy of the ledger.',
          'If a rogue node alters a transaction in Block N, its hash changes immediately, breaking Block N+1 and getting rejected by the honest mesh.',
        ],
      },
      {
        id: 'fig-1-2-img',
        imagePath: BOOK_IMAGES.merkleUtxo,
        caption: 'Figure 1.2: Binary Merkle Tree Verification (Left) and Bitcoin UTXO Coin-Splitting Flow (Right)',
        walkthrough: [
          'The left panel shows transactions T1 through T4 hashed upward pairwise until a single Merkle Root sits in the block header.',
          'The right panel illustrates a 10.0 BTC UTXO being completely consumed and split into three distinct new outputs (4.5 BTC, 3.2 BTC, and 2.3 BTC).',
        ],
      },
    ],
    diagrams: [
      {
        id: 'diag-1-1',
        caption: 'Figure 1.3: How Tampering Breaks a Hash Chain (Block 0 → Block 1 → Block 2)',
        ascii: `+------------------------+      +------------------------+      +------------------------+
|   BLOCK 0 (GENESIS)    |      |        BLOCK 1         |      |        BLOCK 2         |
+------------------------+      +------------------------+      +------------------------+
| PrevHash: 00000000...  |  ┌──>| PrevHash: 0000a9f2...  |  ┌──>| PrevHash: 0000c31b...  |
| MerkleRoot: 7a1c9b...  |  │   | MerkleRoot: 4d9e01...  |  │   | MerkleRoot: 9f0244...  |
| BlockHash: 0000a9f2... |--┘   | BlockHash: 0000c31b... |--┘   | BlockHash: 0000e77a... |
+------------------------+      +------------------------+      +------------------------+`,
        mermaid: `flowchart LR
  B0["Block 0: Hash 0000a9f2"] --> B1["Block 1: PrevHash 0000a9f2 -> Hash 0000c31b"]
  B1 --> B2["Block 2: PrevHash 0000c31b -> Hash 0000e77a"]`,
        walkthrough: [
          'Block 0 starts with PrevHash = 00000000 and hashes to 0000a9f2.',
          'Block 1 embeds 0000a9f2 in its header; changing any transaction in Block 1 scrambles its Merkle Root and breaks Block 2’s PrevHash pointer.',
        ],
      },
    ],
    equations: [
      {
        id: 'eq-1-1',
        label: 'Equation 1.1: Toy Cryptographic Hash Function (Avalanche Intuition)',
        latex: 'H_{\\text{toy}}(s) = \\left( \\sum_{i=1}^{n} \\text{ASCII}(c_i) \\cdot 7^i \\right) \\bmod 997',
        plainEnglish:
          'Convert each character c_i at position i to its ASCII number, multiply by 7^i, add them up, and take the remainder modulo prime 997.',
        numericalExample: [
          'For "AB": ASCII(A)=65, ASCII(B)=66. Weighted sum = 65×7 + 66×49 = 455 + 3234 = 3689.',
          'Divide by 997: 3689 = 3×997 + 698 → H_toy("AB") = 698.',
          'Change one letter to "AC": 65×7 + 67×49 = 3738 → 3738 mod 997 = 747 (completely shifted!).',
        ],
        omml: [
          { type: 'sub', base: [{ type: 'run', text: 'H' }], sub: [{ type: 'run', text: 'toy' }] },
          { type: 'parens', inner: [{ type: 'run', text: 's' }] },
          { type: 'run', text: ' = ' },
          {
            type: 'parens',
            inner: [
              {
                type: 'sum',
                sub: [{ type: 'run', text: 'i=1' }],
                sup: [{ type: 'run', text: 'n' }],
                body: [
                  { type: 'run', text: 'ASCII' },
                  { type: 'parens', inner: [{ type: 'sub', base: [{ type: 'run', text: 'c' }], sub: [{ type: 'run', text: 'i' }] }] },
                  { type: 'run', text: ' · ' },
                  { type: 'sup', base: [{ type: 'run', text: '7' }], sup: [{ type: 'run', text: 'i' }] },
                ],
              },
            ],
          },
          { type: 'run', text: ' mod 997' },
        ],
      },
      {
        id: 'eq-1-2',
        label: 'Equation 1.2: Statistical Z-Score for Transaction Fee Anomaly',
        latex: 'z = \\frac{x - \\mu}{\\sigma}',
        plainEnglish:
          'Measures how many standard deviations (σ) a transaction fee (x) lies above or below normal historical average (μ). Values with |z| > 3 indicate outliers.',
        numericalExample: [
          'Normal fees = [18, 20, 22, 19, 21] sat/vB → μ = 20.0, σ = 1.58.',
          'Urgent laundering fee x = 85 sat/vB → z = (85 - 20.0) / 1.58 = +41.14 (extreme outlier!).',
        ],
        omml: [
          { type: 'run', text: 'z = ' },
          {
            type: 'frac',
            num: [{ type: 'run', text: 'x − μ' }],
            den: [{ type: 'run', text: 'σ' }],
          },
        ],
      },
    ],
    paperSummaries: [
      {
        citation: 'Nakamoto, S. (2008)',
        title: 'Bitcoin: A Peer-to-Peer Electronic Cash System',
        venue: 'Foundational Whitepaper',
        problem: 'Preventing double-spending of digital cash without banks or clearinghouses.',
        method: 'Combined hash chains, Merkle trees, ECDSA signatures, UTXOs, and Proof-of-Work.',
        results: 'Launched the first decentralized public ledger in January 2009.',
      },
      {
        citation: 'Meiklejohn, S., et al. (2013)',
        title: 'A Fistful of Bitcoins: Characterizing Payments Among Men with No Names',
        venue: 'ACM IMC 2013',
        problem: 'Determining whether pseudonymous Bitcoin addresses can be linked to real entities.',
        method: 'Applied multi-input co-spending and shadow change-address clustering heuristics.',
        results: 'Clustered millions of addresses and proved thefts struggle to cash out without touching exchanges.',
      },
      {
        citation: 'Hassan, M. U., Rehmani, M. H., & Chen, J. (2022/2024)',
        title: 'Anomaly Detection in Blockchain Networks: A Comprehensive Survey',
        venue: 'IEEE Communications Surveys & Tutorials',
        problem: 'Unifying fragmented anomaly detection methods across blockchain layers.',
        method: 'Categorized statistical, ML, and GNN detectors across data, network, consensus, and app layers.',
        results: 'Created the reference blueprint guiding modern blockchain security systems.',
      },
    ],
    caseStudy: {
      title: 'Case Study: Exposing the 2016 Bitfinex Hack Peel Chain',
      narrative: `In August 2016, hackers drained **119,756 BTC** from Bitfinex across 2,000 automated transactions. Although the thieves used fresh pseudonymous addresses, every block’s timestamp and hash link preserved the exact moment of theft. Years later, automated scripts moved the funds using **peel chains**—repeatedly splitting a giant UTXO to peel off tiny amounts (like \`0.45 BTC\`) while forwarding $>95\%$ to a fresh change address. That rigid linear graph trail allowed forensic teams and law enforcement to seize over **94,000 BTC** in 2022.`,
    },
    takeaways: [
      'Blockchains replace a central database with replicated, hash-linked blocks agreed upon via distributed consensus.',
      'SHA-256’s avalanche effect ensures altering a single bit scrambles the block hash and breaks every following block.',
      'Merkle trees let lightweight wallets verify transaction inclusion in O(log₂ N) hashes.',
      'Bitcoin’s UTXO model forms transaction-to-transaction graphs; Ethereum’s Account model forms address-to-address graphs.',
    ],
    reviewQuestions: [
      {
        number: 1,
        question: 'Why does changing one character in Block 1 automatically invalidate Block 2?',
        answer: 'Changing Block 1 alters its Merkle Root and therefore scrambles Block 1’s header hash, which no longer matches the Previous Block Hash stored inside Block 2.',
      },
      {
        number: 2,
        question: 'A block holds 1,024 transactions. How many sibling hashes does a Merkle Proof need?',
        answer: 'log₂(1024) = 10 sibling hashes.',
      },
      {
        number: 3,
        question: 'Maya spends a 3.5 BTC UTXO to send 0.8 BTC to Ravi with a 0.002 BTC fee. What is her change output?',
        answer: '3.5 - 0.8 - 0.002 = 2.698 BTC sent to Maya’s new change address.',
      },
    ],
    references: [
      'Haber, S., & Stornetta, W. S. (1991). How to time-stamp a digital document. Journal of Cryptology, 3(2), 99–111.',
      'Hassan, M. U., Rehmani, M. H., & Chen, J. (2022/2024). Anomaly detection in blockchain networks: A comprehensive survey. IEEE Communications Surveys & Tutorials.',
      'Meiklejohn, S., et al. (2013). A fistful of Bitcoins: Characterizing payments among men with no names. ACM IMC 2013.',
      'Merkle, R. C. (1987). A digital signature based on a conventional encryption function. CRYPTO ’87, Springer.',
      'Nakamoto, S. (2008). Bitcoin: A peer-to-peer electronic cash system.',
      'Reid, F., & Harrigan, M. (2013). An analysis of anonymity in the Bitcoin system. Springer.',
      'Wood, G. (2014). Ethereum: A secure decentralised generalised transaction ledger.',
    ],
  },
  {
    chapterNumber: 2,
    partLabel: 'Part I · The Architecture of Trustless Ledgers',
    title: 'Chapter 2: Consensus Protocols, Mining, and Network Telemetry',
    subtitle: 'How strangers agree on truth without a referee, Proof of Work vs. Proof of Stake, and network-layer attacks.',
    learningObjectives: [
      'Understand the Byzantine Generals Problem using a simple everyday story.',
      'Compare Proof of Work (PoW) mining puzzles with Proof of Stake (PoS) economic collateral and slashing.',
      'Explain what the mempool is and why suspicious transactions often show abnormal signals before block confirmation.',
      'Identify network-level and consensus-level threats: Sybil attacks, Eclipse attacks, and 51% chain reorganizations.',
    ],
    analogyIntro: `Imagine four army generals camped on four hilltops surrounding a fortified valley. To win, all loyal generals must attack at dawn together—if only half attack, they lose. The catch? They can only communicate via horseback messengers, and **one general is a traitor** sending fake messages telling General A to attack and General B to retreat!

How do the honest generals reach unanimous agreement when traitors might lie? That riddle—formalized by Lamport, Shostak, and Pease (1982)—is the **Byzantine Generals Problem**. On a public blockchain, anyone on the internet can spin up fake computers (traitors). Consensus protocols are the mathematical voting and cost rules that force even untrusted strangers to agree on **one official history**.`,
    sections: [
      {
        id: 'ch2-s1',
        heading: '2.1 The Byzantine Generals Problem and Fault Tolerance',
        subsections: [
          {
            heading: 'Classical BFT vs. Nakamoto Consensus',
            body: `In classical **Byzantine Fault Tolerant (BFT)** protocols such as PBFT (Castro & Liskov, 1999), nodes exchange multiple rounds of signed votes. Mathematicians proved that if $f$ traitors exist, you need at least $N \\ge 3f + 1$ total participants to guarantee safe consensus. Classical BFT works cleanly in small consortiums of 20 known banks, yet breaks down when 100,000 anonymous computers join and leave freely.

Satoshi Nakamoto solved open membership by replacing identity-based voting with **resource-backed lottery selection**: you cannot fake 1,000 votes if every vote costs real electricity (**Proof of Work**) or locked financial collateral (**Proof of Stake**).`,
          },
        ],
      },
      {
        id: 'ch2-s2',
        heading: '2.2 Proof of Work (PoW): Computational Puzzles and Energy Economics',
        subsections: [
          {
            heading: 'The Digital Scratch-Card Lottery',
            body: `Think of Proof of Work as buying scratch-off lottery tickets where only tickets starting with 19 leading zeros win. Miners pack pending transactions into a candidate block, guess a **nonce**, compute ` + '`SHA-256(SHA-256(Header))`' + `, and check whether the resulting 256-bit number sits below the network’s **Target** $T$. Because SHA-256 is completely unpredictable, the only strategy is brute-force guessing trillions of times per second. Every 2,016 blocks (~2 weeks), Bitcoin adjusts difficulty so average block discovery stays near 10 minutes.`,
          },
        ],
      },
      {
        id: 'ch2-s3',
        heading: '2.3 Proof of Stake (PoS): Validators, Slashing, and Ethereum’s Merge',
        subsections: [
          {
            heading: 'Security Deposits Instead of Electricity',
            body: `In September 2022 ("The Merge"), Ethereum retired Proof of Work and cut energy usage by over 99.9% by adopting **Proof of Stake (PoS)**. Instead of burning electricity, **validators** lock up ` + '`32 ETH`' + ` as a security deposit ("stake"). A pseudo-random protocol picks one validator every 12 seconds to propose the next block while a committee attests its validity. If a validator cheats—for example, signing two conflicting blocks at the same slot—the protocol **slashes (destroys)** part of their locked ETH automatically.`,
          },
        ],
      },
      {
        id: 'ch2-s4',
        heading: '2.4 Mempools, Block Propagation, and Network-Layer Anomalies',
        subsections: [
          {
            heading: 'Inside the Transaction Waiting Room',
            body: `Before a transaction enters a confirmed block, it waits inside each node’s **Mempool (Memory Pool)**. Think of the mempool as an airport departure lounge: passengers paying higher ticket fees (gas or sat/vB) board the next plane first. Attackers frequently reveal themselves *inside the mempool* before confirmation—for instance, broadcasting abnormally high priority gas fees to front-run a victim or trigger a flash loan exploit within milliseconds.`,
          },
        ],
      },
      {
        id: 'ch2-s5',
        heading: '2.5 Sybil Attacks, Eclipse Attacks, and 51% Majority Risks',
        subsections: [
          {
            heading: 'Consensus and Routing Threat Vectors',
            body: `* **Sybil Attack:** Creating thousands of fake node identities to flood voting or peer discovery.
* **Eclipse Attack:** Surrounding one victim node exclusively with attacker-controlled peers so the victim sees a fake version of the blockchain.
* **51% Attack:** Renting or owning over half of network hashpower (PoW) or stake (PoS) to secretly mine a longer fork and reverse recent payments (**double-spending**).`,
          },
        ],
      },
    ],
    graphics: [],
    diagrams: [
      {
        id: 'diag-2-1',
        caption: 'Figure 2.1: Transaction Lifecycle from Wallet Signing through the Mempool to Finalized Block',
        ascii: `[ User Wallet ] ──(Sign TX)──► [ P2P Mempool Waiting Room ] ──(Miner/Validator Picks High-Fee TX)──► [ Block N Confirmed ]
                                         │
                        (Real-Time AI Monitors Inspect Mempool Here!)`,
        mermaid: `flowchart LR
  W[Signed Transaction] --> M[Node Mempool Queue]
  M --> AI[Real-Time Mempool Anomaly Monitor]
  M --> P[Block Proposer / Miner]
  P --> B[Confirmed Block Added to Chain]`,
        walkthrough: [
          'A user signs a transaction locally and broadcasts it to peer nodes.',
          'Valid unconfirmed transactions wait in the Mempool, ordered roughly by fee rate.',
          'Real-time defense tools (like FlashGuard) inspect the mempool *before* block inclusion to catch exploits early.',
        ],
      },
    ],
    equations: [
      {
        id: 'eq-2-1',
        label: 'Equation 2.1: Classical Byzantine Fault Tolerance Threshold',
        latex: 'N \\ge 3f + 1',
        plainEnglish: 'To tolerate f lying/faulty nodes safely in classical BFT consensus, the network needs at least 3f + 1 total nodes.',
        numericalExample: [
          'Suppose f = 2 generals are traitors. Minimum honest+traitor nodes needed = 3(2) + 1 = 7 generals.',
          'With 7 total (5 honest, 2 traitors), honest quorum of 5 guarantees two overlapping quorums always share at least one honest witness.',
        ],
        omml: [
          { type: 'run', text: 'N ≥ 3f + 1' },
        ],
      },
      {
        id: 'eq-2-2',
        label: 'Equation 2.2: Proof-of-Work Single-Hash Success Probability',
        latex: 'P(\\text{valid}) = \\frac{T}{2^{256}}',
        plainEnglish: 'The chance one nonce guess produces a valid block hash equals the network Target T divided by 2^256 total possible hashes.',
        numericalExample: [
          'If T = 2^200, then P(valid) = 2^200 / 2^256 = 2^(-56) ≈ 1 in 72 quadrillion guesses.',
        ],
        omml: [
          { type: 'run', text: 'P' },
          { type: 'parens', inner: [{ type: 'run', text: 'valid' }] },
          { type: 'run', text: ' = ' },
          {
            type: 'frac',
            num: [{ type: 'run', text: 'T' }],
            den: [{ type: 'sup', base: [{ type: 'run', text: '2' }], sup: [{ type: 'run', text: '256' }] }],
          },
        ],
      },
      {
        id: 'eq-2-3',
        label: 'Equation 2.3: Nakamoto Attacker Double-Spend Catch-Up Probability',
        latex: 'P_{\\text{catch}}(z) = \\left( \\frac{q}{p} \\right)^{z}',
        plainEnglish: 'If an attacker controls hashpower fraction q and honest miners control p = 1 - q, the chance of catching up from z blocks behind drops exponentially.',
        numericalExample: [
          'Suppose attacker has q = 0.10 (10%), honest network has p = 0.90, and merchant waits z = 6 confirmations.',
          'P_catch(6) = (0.10 / 0.90)^6 = (1/9)^6 ≈ 0.00000188 (less than 2 in a million!).',
        ],
        omml: [
          { type: 'sub', base: [{ type: 'run', text: 'P' }], sub: [{ type: 'run', text: 'catch' }] },
          { type: 'parens', inner: [{ type: 'run', text: 'z' }] },
          { type: 'run', text: ' = ' },
          {
            type: 'sup',
            base: [
              {
                type: 'parens',
                inner: [{ type: 'frac', num: [{ type: 'run', text: 'q' }], den: [{ type: 'run', text: 'p' }] }],
              },
            ],
            sup: [{ type: 'run', text: 'z' }],
          },
        ],
      },
    ],
    paperSummaries: [
      {
        citation: 'Lamport, L., Shostak, R., & Pease, M. (1982)',
        title: 'The Byzantine Generals Problem',
        venue: 'ACM TOPLAS',
        problem: 'How distributed computers agree reliably despite arbitrary lying participants.',
        method: 'Formally proved the 3f + 1 bound for oral messages.',
        results: 'Laid the theoretical bedrock for every modern consensus algorithm.',
      },
      {
        citation: 'Li, X., et al. (2020)',
        title: 'A Survey on the Security of Blockchain Systems',
        venue: 'Future Generation Computer Systems (Elsevier)',
        problem: 'Cataloging consensus, network, and application vulnerabilities across major blockchains.',
        method: 'Analyzed real 51%, selfish mining, Eclipse, and contract attacks.',
        results: 'Demonstrated why network-layer telemetry must complement on-chain graph forensics.',
      },
    ],
    caseStudy: {
      title: 'Case Study: Ethereum Classic 51% Reorganization Attacks (2019–2020)',
      narrative: `Smaller Proof-of-Work chains face a critical vulnerability when attackers rent massive hashpower on open marketplaces. In January 2019 and August 2020, attackers temporarily rented $>51\%$ of Ethereum Classic’s hashpower, secretly mined an alternative chain spanning over **3,600–4,000 blocks**, deposited funds onto exchanges, cashed out, and then broadcast their longer chain to erase the original deposits (**double-spending** millions of dollars). Anomaly detectors monitor sudden **block reorganization depths**, orphan block spikes, and anomalous exchange deposit confirmations to halt automated withdrawals during active 51% attacks.`,
    },
    takeaways: [
      'Classical BFT consensus requires N ≥ 3f + 1 known participants; open blockchains substitute electricity (PoW) or stake (PoS) to deter Sybil fake identities.',
      'Waiting for 6 confirmations on Bitcoin reduces a 10% attacker’s double-spend probability below 0.0002%.',
      'Mempool telemetry exposes urgency anomalies (such as abnormal gas bids) before transactions settle permanently on-chain.',
    ],
    reviewQuestions: [
      {
        number: 1,
        question: 'In a classical BFT system with f = 4 faulty nodes, what is the minimum total number of nodes required?',
        answer: 'N ≥ 3(4) + 1 = 13 nodes.',
      },
      {
        number: 2,
        question: 'Why does Proof of Stake replace miners with validators and slashing?',
        answer: 'Instead of expending electricity to guess nonces, validators lock up financial collateral (32 ETH on Ethereum) that is automatically destroyed ("slashed") if they sign conflicting blocks.',
      },
    ],
    references: [
      'Castro, M., & Liskov, B. (1999). Practical Byzantine fault tolerance. OSDI ’99.',
      'Lamport, L., Shostak, R., & Pease, M. (1982). The Byzantine generals problem. ACM TOPLAS.',
      'Li, X., et al. (2020). A survey on the security of blockchain systems. Future Generation Computer Systems.',
    ],
  },
  {
    chapterNumber: 3,
    partLabel: 'Part I · The Architecture of Trustless Ledgers',
    title: 'Chapter 3: Smart Contracts, Tokens, and Decentralized Finance (DeFi)',
    subtitle: 'Programmable vending machines on the Ethereum Virtual Machine, AMM liquidity math, flash loans, and code vulnerabilities.',
    learningObjectives: [
      'Understand smart contracts as deterministic, immutable vending machines living on-chain.',
      'Calculate Ethereum transaction fees using Gas Used, Base Fee, and Priority Fee.',
      'Explain how Automated Market Makers (AMMs) price tokens using the Constant-Product formula x · y = k.',
      'Describe how uncollateralized Flash Loans work inside one atomic transaction and why hackers abuse them.',
      'Recognize classic smart contract bugs including Reentrancy, Integer Overflow, and Price Oracle Drift.',
    ],
    analogyIntro: `Think of a **traditional paper contract** like renting an apartment: you sign a lease, and if the landlord refuses to return your deposit, you hire a lawyer and go to court months later. Now think of a **smart contract** (Szabo, 1997; Buterin, 2014) like a **glass vending machine**. You put two dollars in, press \`B4\`, and the metal spiral *must* drop the snack—no manager, no lawyer, and no human discretion can stop it once paid.

Because smart contracts hold real money automatically, **DeFi (Decentralized Finance)** built entire banks, stock exchanges, and lending pools purely out of open-source code. Yet imagine a vending machine with a subtle wiring bug: if you press \`B4\` and quickly yank the coin return lever before the machine finishes updating its coin counter, it keeps dropping snacks for free! That exact bug—called **Reentrancy**—is how early blockchain hacks stole tens of millions of dollars.`,
    sections: [
      {
        id: 'ch3-s1',
        heading: '3.1 Vending Machines Made of Code: How Smart Contracts Work',
        subsections: [
          {
            heading: 'Immutable On-Chain Programs',
            body: `Developers write smart contracts in human-readable languages like **Solidity**, compile them into compact **EVM Bytecode**, and deploy them to a permanent Ethereum address. Unlike normal web apps where companies update servers silently, deployed smart contract code is immutable—meaning both users and attackers can read its exact bytecode logic forever.`,
          },
        ],
      },
      {
        id: 'ch3-s2',
        heading: '3.2 Inside the Ethereum Virtual Machine (EVM) and Gas Mechanics',
        subsections: [
          {
            heading: 'Why Every Computational Step Costs Gas',
            body: `If anyone could run an infinite loop (\`while(true){}\`) on Ethereum, the global network would freeze. Ethereum prevents spam by metering every low-level opcode (` + '`ADD`, `SLOAD`, `SSTORE`, `CALL`' + `) in units of **Gas**. Under EIP-1559, users pay a dynamic **Base Fee** (burned by the protocol) plus an optional **Priority Fee (Tip)** to incentivize validators.`,
          },
        ],
      },
      {
        id: 'ch3-s3',
        heading: '3.3 ERC-20 Tokens, Stablecoins, and Automated Market Makers (AMMs)',
        subsections: [
          {
            heading: 'Constant-Product Liquidity Pools',
            body: `Instead of matching buyers and sellers on a Wall Street order book, decentralized exchanges like **Uniswap** use **Liquidity Pools** holding reserves of two tokens (say, ` + '`x` ETH and `y` USDC' + `) governed by one elegant equation: $x \\cdot y = k$. Whenever a trader buys ETH out of the pool, ETH becomes scarcer and its price automatically rises along the curve.`,
          },
        ],
      },
      {
        id: 'ch3-s4',
        heading: '3.4 Flash Loans: Borrowing Millions Without Collateral in One Transaction',
        subsections: [
          {
            heading: 'Atomic Borrowing in 12 Seconds',
            body: `In traditional banking, borrowing $50 million requires credit checks and real estate collateral. On Ethereum, a transaction is **atomic**: either *every* step inside the transaction succeeds, or the entire transaction rewinds as if it never happened! A **Flash Loan** lets a borrower take $50 million from a lending pool, trade or arbitrage across protocols, and repay the $50 million + fee *all inside the same single transaction*. If the borrower fails to repay at the end of the function, the blockchain automatically cancels the loan! Attackers exploit flash loans to temporarily gain whale-sized capital and distort poorly protected price oracles (Qin et al., 2021).`,
          },
        ],
      },
      {
        id: 'ch3-s5',
        heading: '3.5 Smart Contract Vulnerabilities: Reentrancy, Overflows, and Oracle Drift',
        subsections: [
          {
            heading: 'Why Static Audits Alone Are Not Enough',
            body: `* **Reentrancy:** Sending ETH to an external contract *before* subtracting the sender’s internal balance allows the recipient’s fallback function to call \`withdraw()\` recursively until the vault empties.
* **Integer Overflow:** Older Solidity versions wrapped numbers past maximum limits (e.g., \`255 + 1 = 0\`).
* **Oracle Manipulation:** Reading asset prices from a single thin AMM spot pool lets flash-loan attackers skew prices temporarily and borrow excessive funds.`,
          },
        ],
      },
    ],
    graphics: [],
    diagrams: [
      {
        id: 'diag-3-1',
        caption: 'Figure 3.1: Anatomy of an Atomic Flash Loan Exploit vs. Reentrancy Loop',
        ascii: `ATOMIC FLASH LOAN EXPLOIT (All inside 1 single block transaction):
[1. Borrow $30M Zero Collateral] ─► [2. Skew Thin AMM Price] ─► [3. Drain Lending Pool] ─► [4. Repay $30M + Keep Profit]
                                                                                                   (If Step 4 fails, ALL reverts!)`,
        mermaid: `flowchart LR
  S1["1. Borrow $30M Flash Loan"] --> S2["2. Manipulate Spot Oracle Price"]
  S2 --> S3["3. Over-Borrow from Victim Pool"]
  S3 --> S4["4. Repay Loan + Extract Profit"]`,
        walkthrough: [
          'The attacker borrows $30M with zero collateral at the start of the transaction.',
          'They dump capital into a thin AMM pool to temporarily distort its spot price.',
          'A victim lending protocol reads the distorted price and lends out far more assets than deserved.',
          'The attacker repays the $30M flash loan in the final line and walks away with millions in profit.',
        ],
      },
    ],
    equations: [
      {
        id: 'eq-3-1',
        label: 'Equation 3.1: EIP-1559 Ethereum Transaction Fee Formula',
        latex: '\\text{Total Fee} = G_{\\text{used}} \\times (F_{\\text{base}} + F_{\\text{priority}})',
        plainEnglish: 'Total Ether fee equals total computational gas consumed multiplied by the sum of Base Fee and Priority Tip.',
        numericalExample: [
          'Simple ETH transfer uses G_used = 21,000 gas. Suppose Base Fee = 25 Gwei and Priority Tip = 2 Gwei.',
          'Total Fee = 21,000 × (25 + 2) = 567,000 Gwei = 0.000567 ETH.',
        ],
        omml: [
          { type: 'run', text: 'TotalFee = ' },
          { type: 'sub', base: [{ type: 'run', text: 'G' }], sub: [{ type: 'run', text: 'used' }] },
          { type: 'run', text: ' × ' },
          {
            type: 'parens',
            inner: [
              { type: 'sub', base: [{ type: 'run', text: 'F' }], sub: [{ type: 'run', text: 'base' }] },
              { type: 'run', text: ' + ' },
              { type: 'sub', base: [{ type: 'run', text: 'F' }], sub: [{ type: 'run', text: 'priority' }] },
            ],
          },
        ],
      },
      {
        id: 'eq-3-2',
        label: 'Equation 3.2: Constant-Product AMM Swap Output Formula',
        latex: '\\Delta y = \\frac{y \\cdot \\Delta x}{x + \\Delta x}',
        plainEnglish: 'When a trader deposits Δx of Token X into a pool holding reserves (x, y), the pool outputs Δy of Token Y while preserving x·y = k.',
        numericalExample: [
          'Pool holds x = 100 ETH and y = 200,000 USDC (k = 20,000,000). Trader deposits Δx = 25 ETH.',
          'Δy = (200,000 × 25) / (100 + 25) = 5,000,000 / 125 = 40,000 USDC.',
        ],
        omml: [
          { type: 'run', text: 'Δy = ' },
          {
            type: 'frac',
            num: [{ type: 'run', text: 'y · Δx' }],
            den: [{ type: 'run', text: 'x + Δx' }],
          },
        ],
      },
    ],
    paperSummaries: [
      {
        citation: 'Luu, L., et al. (2016)',
        title: 'Oyente: Making Smart Contracts Smarter',
        venue: 'ACM CCS 2016',
        problem: 'Detecting hidden security bugs in compiled Ethereum smart contracts automatically.',
        method: 'Built a symbolic execution engine checking EVM bytecode execution paths.',
        results: 'Flagged 8,833 out of 19,366 live Ethereum contracts as vulnerable to bugs including reentrancy.',
      },
      {
        citation: 'Qin, K., Zhou, L., Livshits, B., & Gervais, A. (2021)',
        title: 'Attacking the DeFi Ecosystem with Flash Loans for Fun and Profit',
        venue: 'Financial Cryptography (FC 2021)',
        problem: 'Quantifying how uncollateralized flash loans enable catastrophic single-block DeFi exploits.',
        method: 'Modeled execution trace optimization across bZx and Harvest Finance attacks.',
        results: 'Demonstrated how atomicity lets small attackers temporarily wield $100M+ in market manipulation power.',
      },
    ],
    caseStudy: {
      title: 'Case Study: The 2016 DAO Reentrancy Exploit ($60 Million)',
      narrative: `In June 2016, "The DAO"—a decentralized venture capital smart contract holding roughly 15% of all circulating Ether—was drained of **3.6 million ETH** because its withdrawal function sent Ether *before* setting the user’s balance to zero. An attacker deployed a malicious contract whose fallback function repeatedly called \`splitDAO()\` dozens of times inside a single transaction, draining the vault recursively before the outer balance check ever ran. Automated call-graph anomaly detectors today flag abnormal **recursive self-call depth** and unexpected internal Ether drain loops immediately.`,
    },
    takeaways: [
      'Smart contracts run deterministically on the EVM, metered in Gas to prevent infinite computation loops.',
      'AMMs price tokens via x·y = k, making thin pools vulnerable to temporary price distortion.',
      'Flash loans allow risk-free atomic borrowing inside 1 block, creating distinct multi-pool call-graph anomalies.',
    ],
    reviewQuestions: [
      {
        number: 1,
        question: 'If an AMM pool holds x = 50 ETH and y = 100,000 USDC and someone deposits Δx = 50 ETH (ignoring fees), how much USDC Δy do they receive?',
        answer: 'Δy = (100,000 × 50) / (50 + 50) = 5,000,000 / 100 = 50,000 USDC.',
      },
      {
        number: 2,
        question: 'Why does the "Checks-Effects-Interactions" coding pattern prevent Reentrancy attacks?',
        answer: 'Because updating the user’s balance ("Effects") *before* sending external funds ("Interactions") ensures any recursive callback sees a zero balance and fails.',
      },
    ],
    references: [
      'Buterin, V. (2014). A next-generation smart contract and decentralized application platform. Ethereum Whitepaper.',
      'Luu, L., et al. (2016). Making smart contracts smarter. ACM CCS 2016.',
      'Qin, K., et al. (2021). Attacking the DeFi ecosystem with flash loans for fun and profit. Springer FC 2021.',
    ],
  },
];
