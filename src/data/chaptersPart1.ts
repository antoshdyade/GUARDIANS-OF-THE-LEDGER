import { BOOK_IMAGES, type BookChapter } from './bookTypes';

export const CHAPTERS_PART_1: BookChapter[] = [
  {
    chapterNumber: 1,
    partLabel: 'Part I · The Architecture of Trustless Ledgers',
    title: 'Chapter 1: Foundations of Blockchain and Digital Ledgers',
    subtitle: 'From everyday village notebooks and physical cash bills to cryptographic hashes, Merkle trees, digital signatures, and why open ledgers create a battlefield for AI anomaly detection.',
    learningObjectives: [
      'Contrast centralized accounting databases with decentralized, append-only distributed ledgers in plain English.',
      'Explain why physical cash prevents accidental double-spending and why digital files need a public ledger to solve the double-spend problem.',
      'Identify every field inside a blockchain block header (Version, Previous Block Hash, Merkle Root, Timestamp, Difficulty Target, and Nonce).',
      'Explain how cryptographic hash functions (SHA-256 and Keccak-256) create the avalanche effect to expose single-character tampering immediately.',
      'Trace how binary Merkle trees verify one transaction among thousands using logarithmic Merkle proofs.',
      'Compare Bitcoin’s Unspent Transaction Output (UTXO) cash-bill model with Ethereum’s Account/Balance checking-account model using hand-calculated examples.',
      'Understand why public blockchain pseudonymity enables both cybercrime and AI-driven anomaly detection.',
    ],
    analogyIntro: `Imagine a mountain village of three hundred families nestled high in the hills. For decades, everyone trusted **Mr. Kapoor, the town banker**, to keep track of who owned how many silver coins. Whenever Maya bought firewood from Ravi for 20 coins, Maya and Ravi walked to Mr. Kapoor’s wooden desk and watched him dip his pen into black ink and write a line inside his heavy leather account book: *"Monday, 9:15 AM — Subtract 20 coins from Maya; add 20 coins to Ravi."* Everyone trusted those numbers because Mr. Kapoor kept his leather book locked inside a heavy iron safe, and nobody else had the key.

One winter morning, trouble struck the village. Rumors spread through the vegetable market that two pages near the middle of Mr. Kapoor’s ledger had been quietly torn out, and Mr. Kapoor’s own cousin suddenly had 5,000 extra coins nobody remembered him earning. Worse yet, when a severe monsoon storm flooded the bank basement two weeks later, rainwater smudged half the ink entries beyond recognition. Over night, nobody in the village could prove whether Maya owned 80 coins or 800.

The villagers learned the fatal flaw of a **centralized ledger**: whenever one single person or one single company server holds the master record book, the entire community is vulnerable to three risks—human dishonesty, accidental technical failure, and single-point corruption.

Determined never to lose their life savings again, the villagers invented **the Village Glass Notebook**. Instead of storing one paper book in one basement, every single household received an identical blank notebook made of crystal-clear, tamper-proof glass sheets. Whenever Maya wanted to pay Ravi 20 coins, she stood in the town square and shouted clearly so everyone could hear: *"I, Maya, transfer 20 coins to Ravi!"* and stamped her slip with a unique wax seal only she could create. Every household checked their own glass notebook to verify Maya genuinely owned at least 20 coins before nodding yes.

Every ten minutes, the villagers gathered the latest fifty verified payment slips, engraved them onto a fresh glass page, and pressed a special mathematical fingerprint (called a **hash**) at the bottom of the page. Crucially, that mathematical fingerprint combined *two* ingredients: all fifty payments on the new page **plus** the fingerprint from the previous glass page. Then everyone locked that page permanently into their glass ring-binder.

Why was the Village Glass Notebook unstoppable? Suppose a thief sneaked into one sleepy cottage at midnight, pried open Page 4, and changed Maya’s \`20\` into \`200\`. Instantly, two alarms sounded automatically:
1. Page 4’s mathematical fingerprint changed completely, which broke the stored link printed at the top of Pages 5, 6, 7, and every page afterward.
2. The other 299 cottages still held untouched glass notebooks showing the original authentic fingerprint for Page 4, immediately rejecting the forged copy.

That Village Glass Notebook is a **blockchain**. Notice, however, the hidden twist that motivates this entire 300-page textbook: anyone in the world can read every payment printed on those glass pages—*except* real human names like "Maya" and "Ravi" are replaced by long random locker IDs such as \`1A1zP1eP5QGefi2DMPTfTL5SLmv7DivfNa\` or \`0x742d35Cc6634C0532925a3b844Bc454e4438f44e\`. When a hacker steals $50 million at 3:00 AM and splits it across forty anonymous lockers in ten seconds, the glass pages record every transfer permanently. Our mission as **Guardians of the Ledger** is to combine blockchain literacy, statistics, and machine learning to recognize criminal footprints hidden in plain sight.`,
    sections: [
      {
        id: 'ch1-s1',
        heading: '1.1 From Centralized Ledgers to Distributed Consensus',
        subsections: [
          {
            heading: 'What Is a Ledger, and Why Can’t We Copy Digital Coins Like MP3 Files?',
            body: `If you have ever written down how much money you lent a friend in a phone note, or checked your monthly bank statement, you have already used a **ledger**. A ledger is simply a chronological table tracking ownership (*"Alice owns $120"*) and transfers (*"Alice paid Bob $25"*).

For centuries, ledgers were **centralized**. When you swipe a debit card at a grocery store, your bank checks its private Oracle or SQL database in a secure data center, subtracts $15 from your row, and adds $15 to the store’s row. Centralized databases are remarkably fast—Visa processes thousands of swipes per second—but they require absolute blind trust in a middleman. If the bank freezes accounts unfairly, loses backups, or charges steep cross-border wire fees, customers have little recourse.

Early computer scientists in the 1980s and 1990s asked: *Can we invent digital cash that works directly peer-to-peer without a bank?* Immediately they ran into the **Double-Spending Problem**. Think about sending a photograph (\`vacation.jpg\`) to your friend via email. When you send a digital photo, you do **not** lose the photo on your laptop—you actually send a *copy*. For photos, copying is wonderful. For money, copying is fatal! If you could copy a \`$50\` digital coin file and email the exact same file simultaneously to a coffee shop and a bookstore, money would become worthless overnight.

With physical paper cash, physics prevents double-spending: once you hand a $20 bill to the cashier, it is physically gone from your wallet. In digital networks, Satoshi Nakamoto (2008) solved double-spending without a central bank by introducing a **shared, public, append-only distributed ledger**: thousands of independent computers (**nodes**) across the world each store an identical copy of history, check every incoming payment against past history, and reject any attempt to spend the same coin twice (Narayanan et al., 2016; Zheng et al., 2018).`,
          },
          {
            heading: 'Step-by-Step Comparison: Centralized Database vs. Public Blockchain',
            body: `To make the contrast crystal clear for absolute beginners, examine four practical differences between your local bank’s database and a public blockchain such as Bitcoin or Ethereum:
* **Who controls writes?** In a centralized bank, only authorized bank servers can insert, edit, or delete rows (` + '`UPDATE accounts SET balance = ...`' + `). On a public blockchain, anyone can propose a signed transaction, and thousands of independent nodes must verify it before it enters an append-only block.
* **Can past records be erased?** In a private SQL database, an administrator with root access can quietly alter last year’s entry unless external audits catch them. On a blockchain, past blocks are cryptographically sealed together so modifying last year’s entry requires recomputing immense mathematical work across the entire global network.
* **Who can read the records?** Bank databases are strictly private; only regulators or insiders see all transactions. Public blockchains publish every single transfer openly on the internet—creating both unprecedented auditability and unprecedented exposure to automated fraud analysis.
* **How do anomalies hide?** Inside a bank, criminals try to bypass private KYC ("Know Your Customer") forms using stolen IDs. On a blockchain, anyone can generate 1,000 fresh wallet strings offline in one second with zero ID card—so criminals hide behind massive transaction speed, smart contract complexity, and maze-like multi-hop money trails.`,
          },
        ],
      },
      {
        id: 'ch1-s2',
        heading: '1.2 Anatomy of a Block and Cryptographic Linking',
        subsections: [
          {
            heading: 'Inside the Shipping Container: Block Header vs. Block Body',
            body: `Imagine a cargo ship carrying thousands of identical metal shipping containers. On the outside steel door of each container is a compact printed shipping label summarizing what is inside and which container came right before it. Inside the container are hundreds of individual boxes of merchandise.

A blockchain **block** works identically:
1. **The Block Body (Cargo):** A plain ordered list of verified transactions—for instance, *"Wallet A sends 0.5 BTC to Wallet B"*, *"Wallet C deploys a Uniswap swap"*, and the miner’s reward transaction (**coinbase transaction**) creating brand-new coins. A typical Bitcoin block packs roughly **2,000 to 3,500 transactions** into ~1.5 megabytes of data.
2. **The Block Header (Shipping Label):** A tiny 80-byte summary envelope sitting on top of the block containing six vital fields:
   * **Protocol Version (4 bytes):** Tells validating software which consensus rules apply to this block.
   * **Previous Block Hash / Parent Hash (32 bytes = 256 bits):** The unique SHA-256 fingerprint of the block immediately before this one. This single pointer is what literally welds blocks into a chronological **chain**.
   * **Merkle Root (32 bytes = 256 bits):** One master cryptographic fingerprint summarizing all 3,000 transactions packed inside the Block Body. Change one penny in transaction #2,418, and the Merkle Root flips completely.
   * **Timestamp (4 bytes):** Unix epoch seconds recording roughly when the block proposer assembled the container (e.g., \`1700000000\`).
   * **Difficulty Target / Bits (4 bytes):** A compact numeric ceiling specifying how hard the Proof-of-Work puzzle was when this block was mined.
   * **Nonce (4 bytes):** A "number used once"—a counter miners spin through billions of guesses until the entire 80-byte header hashes below the Difficulty Target. (In modern Ethereum Proof-of-Stake blocks, headers also store \`stateRoot\` and \`receiptsRoot\` tracking all smart contract balances and execution logs; Wood, 2014).`,
          },
          {
            heading: 'Worked Example: How Altering Block 100 Shatters Blocks 101, 102, and 103',
            body: `Let us trace a concrete beginner example using simplified 4-digit hashes so you can see tamper-evidence with your own eyes:
* **Block 100:** PrevHash = \`4190\`, Body = *"Alice pays Bob $50"*, computed Hash = \`7821\`.
* **Block 101:** PrevHash = \`7821\` (pointing back to Block 100!), Body = *"Bob pays Carol $20"*, computed Hash = \`3304\`.
* **Block 102:** PrevHash = \`3304\` (pointing back to Block 101!), Body = *"Carol pays Dave $10"*, computed Hash = \`9912\`.

Now suppose a dishonest attacker breaks into their local computer and edits Block 100 from *"Alice pays Bob $50"* to *"Alice pays Attacker $50"*. Because Block 100’s data changed, its hash immediately scrambles from \`7821\` to \`1509\`. Next morning, every honest node in the network checks Block 101’s header: Block 101 still says \`PrevHash: 7821\`, which **no longer matches** Block 100’s new hash \`1509\`! Even if the attacker also recomputes Block 101’s hash, that breaks Block 102’s \`PrevHash\`, which breaks Block 103, and so on all the way to the tip of the chain. Modifying old history forces an attacker to out-race the entire planet’s combined computing power—making confirmed history practically **immutable** (Haber & Stornetta, 1991).`,
          },
        ],
      },
      {
        id: 'ch1-s3',
        heading: '1.3 Cryptographic Hash Functions and the Avalanche Effect',
        subsections: [
          {
            heading: 'The Digital Blender Analogy & Five Mandatory Mathematical Laws',
            body: `Suppose you toss three strawberries, one banana, and a cup of milk into a high-speed kitchen blender and press *Purée* for 30 seconds. Out pours a pink smoothie. Notice two profound facts:
1. If you use the exact same ingredients tomorrow for 30 seconds, you get the **exact same smoothie** (**Deterministic**).
2. No matter how rich or clever a scientist you hire, nobody can pour that pink smoothie back into the blender in reverse to recover whole strawberries and an unpeeled banana (**One-Way**).

A **cryptographic hash function**—such as Bitcoin’s **SHA-256** (Secure Hash Algorithm 256-bit) or Ethereum’s **Keccak-256**—is a mathematical blender for digital data. Every genuine cryptographic hash obeys five ironclad properties:
1. **Deterministic Output:** Hashing the word \`"Ledger"\` today or 100 years from now always produces the exact same 64 hexadecimal characters.
2. **Fixed Output Size:** Whether you feed SHA-256 a single letter \`"a"\` (1 byte) or the entire 500-page text of *War and Peace* (3 megabytes), the output is *always* exactly **256 bits** (represented visually as **64 hexadecimal characters** ` + '`0–9, a–f`' + `).
3. **Pre-Image Resistance (One-Wayness):** Given only the output hash \`e3b0c44298fc...\`, there is no algebraic formula to work backward and guess the secret input. You can only guess inputs forward and compare.
4. **Collision Resistance:** Because $2^{256}$ is roughly equal to $1.15 \\times 10^{77}$ (almost as many atoms as exist in the observable universe!), no supercomputer on Earth can deliberately engineer two distinct documents that yield the same SHA-256 fingerprint.
5. **The Avalanche Effect:** Changing even **one single bit**—like switching lowercase \`"pay 20"\` to \`"pay 21"\` or adding one trailing space—scrambles roughly **50% of all 256 output bits** completely randomly. You cannot tell two inputs were "almost identical" by glancing at their hashes!`,
          },
          {
            heading: 'Beginner Trap: Hashing Is NOT Encryption!',
            body: `One of the top mistakes freshers make in job interviews and exams is confusing **hashing** with **encryption**. Let us separate them permanently:
* **Encryption** (like HTTPS or WhatsApp locks) is **two-way**: you lock a secret message with a key so your friend can *unlock and read* the original message back.
* **Hashing** is **strictly one-way**: nobody ever "decrypts" a SHA-256 hash back into the original block! We hash data purely to create a compact, unforgeable **fingerprint** proving data has not changed by a single character.`,
          },
        ],
      },
      {
        id: 'ch1-s4',
        heading: '1.4 Merkle Trees: Verifying Thousands of Transactions in Seconds',
        subsections: [
          {
            heading: 'The Sports Tournament Bracket Analogy & Logarithmic Proof Savings',
            body: `Imagine a busy supermarket prints **4,096 paper receipts** in a single afternoon. Later that evening, a customer holds up **Receipt #517** and asks: *"Can you prove Receipt #517 was really printed inside today’s official stack without dumping all 4,096 receipts onto my kitchen table?"*

In 1979/1987, computer scientist Ralph Merkle invented an ingenious tree structure that solves this exact puzzle. Think of a knockout sports tournament bracket:
* **Round 1 (Leaf Level):** Compute the SHA-256 hash of every individual transaction: $H_1, H_2, H_3, H_4, \\dots, H_{4096}$.
* **Round 2 (Pairwise Combine):** Glue adjacent hashes together in pairs and hash each pair upward: $H_{12} = \\text{SHA256}(H_1 \\parallel H_2)$, $H_{34} = \\text{SHA256}(H_3 \\parallel H_4)$, cutting the count in half from 4,096 to 2,048.
* **Keep Pairing Upward:** 2,048 → 1,024 → 512 → 256 → 128 → 64 → 32 → 16 → 8 → 4 → 2 → **1 single top hash**, called the **Merkle Root**, which sits inside the 80-byte Block Header!

Now see the magic of **Simplified Payment Verification (SPV)** for mobile phone wallets (Nakamoto, 2008): to mathematically prove Receipt #517 exists inside that 4,096-transaction block, your phone does **not** need all 4,096 transactions! It only asks a full node for the **12 sibling hashes** along the single climbing path from Receipt #517 up to the Merkle Root ($\\log_2(4096) = 12$). Your phone hashes 12 pairs in less than 0.001 seconds, checks if the final answer matches the trusted Merkle Root inside the 80-byte block header, and gets 100% mathematical certainty—saving 99.7% of network bandwidth!`,
          },
        ],
      },
      {
        id: 'ch1-s5',
        heading: '1.5 Public-Key Cryptography and Digital Signatures',
        subsections: [
          {
            heading: 'The Glass Mailbox Analogy: Private Keys, Public Keys, and Addresses',
            body: `How do you prove to 50,000 strangers on the internet that *you*—and not an impersonator—authorized sending 2 Bitcoins from your wallet, without ever revealing your secret password?

Welcome to **Asymmetric (Public-Key) Cryptography**. Picture a transparent glass mailbox bolted outside an apartment building:
* **Your Public Address** (derived from your **Public Key**) is the **mail slot number** printed on the outside door. Anyone in the world can know your address and drop coins inside—sharing your public address is completely safe!
* **Your Private Key** is a giant secret 256-bit random number (often backed up as a 12-word or 24-word human-friendly **seed phrase** like *"maple river clock..."*). It acts like the **sole physical brass key** unlocking that glass mailbox. Whoever holds your 24 words owns 100% of the coins inside—and if you lose those words, no customer support hotline can ever reset your password!

Using the **Elliptic Curve Digital Signature Algorithm (ECDSA)** over the \`secp256k1\` mathematical curve, your wallet mathematically mixes your secret **Private Key** with the exact transaction details (*"Send 2 BTC to Ravi"*) to stamp a unique **Digital Signature**. Every node on Earth checks that signature against your **Public Key** in microseconds:
1. Only the true Private Key holder could have stamped that signature.
2. If a hacker intercepts the message mid-flight and changes *"2 BTC"* into *"20 BTC"* or swaps Ravi’s address for their own, the signature fails validation instantly!`,
          },
          {
            heading: 'Pseudonymity vs. True Anonymity: Why Criminals Leave Permanent Footprints',
            body: `Many beginners think Bitcoin and Ethereum are completely invisible, untraceable "dark web money." In truth, public blockchains are **pseudonymous**—meaning you wear a permanent numeric **pen name** (your wallet address), like an author publishing under a pseudonym while every single book they write stays on a public shelf forever.

Consider what happens the moment a ransomware gang or phishing scammer receives stolen money at \`0xBadWallet\`:
* Even if they never typed their legal name on Ethereum, every time \`0xBadWallet\` splits coins, buys an NFT, pays gas, or sends 0.5 ETH to a regulated exchange (Coinbase, Binance, Kraken) to cash out into Dollars or Rupees, those links stay glued to \`0xBadWallet\` for eternity.
* Pioneering researchers Reid & Harrigan (2013) and Meiklejohn et al. (2013) proved that simple graph clustering connects millions of anonymous-looking wallets back to real-world entities—launching the field of **blockchain forensics**.`,
          },
        ],
      },
      {
        id: 'ch1-s6',
        heading: '1.6 Transaction Models: Bitcoin UTXO vs. Ethereum Account/Balance Model',
        subsections: [
          {
            heading: 'Physical Cash Bills (Bitcoin UTXO) Worked Step by Step',
            body: `Ask ten beginners how Bitcoin stores balances and nine will guess *"there is a spreadsheet row saying Alice = 3.5 BTC."* Surprisingly, **Bitcoin has no account balance column at all!**

Instead, Bitcoin uses the **UTXO (Unspent Transaction Output)** model—which works identically to **physical paper cash bills** inside a leather wallet:
* Suppose your physical wallet holds one \`$50\` bill and one \`$10\` bill (so your spendable total is \`$60\`), and you walk into a bakery to buy a \`$12\` cake. Can you take scissors and cut a tiny corner off your \`$50\` bill worth \`$12\`? **No!** You hand over the entire \`$50\` bill as an **input**, and the cashier hands you back the \`$12\` cake plus a fresh \`$38\` **change** output!

Bitcoin works strictly by that rule. Suppose you control one UTXO worth **5.000 BTC** and want to pay a merchant **1.200 BTC** while paying miners a **0.001 BTC** priority fee:
* **Input Consumed (Destroyed Forever):** Your single ` + '`5.000 BTC`' + ` UTXO.
* **Output #1 (Payment):** ` + '`1.200 BTC`' + ` locked to the merchant’s public address (becomes a brand-new unspent UTXO for the merchant!).
* **Output #2 (Change):** ` + '`3.799 BTC`' + ` (` + '`5.000 - 1.200 - 0.001`' + `) sent back to a fresh **Change Address** controlled by your own wallet!
* **Implicit Miner Fee:** ` + '`0.001 BTC`' + ` (every penny of input minus total outputs goes automatically to the miner who seals the block).

Notice why UTXOs are crucial for AI anomaly detectors: every Bitcoin transaction creates links from **past transaction outputs → current transaction inputs**, forming a **directed transaction-to-transaction UTXO DAG (Directed Acyclic Graph)**. Money launderers routinely abuse UTXO change outputs to construct long **peel chains**!`,
          },
          {
            heading: 'Digital Checking Accounts (Ethereum Account/Balance Model)',
            body: `When Vitalik Buterin designed **Ethereum** (2014) to run programmable smart contracts, tracking thousands of tiny paper bills inside stateful programs became awkward. Therefore, Ethereum adopted the intuitive **Account/Balance Model**—just like a regular bank checking account:
* Each Ethereum address (` + '`0x...`' + `) stores a persistent state object containing: (1) \`balance\` (e.g., \`4.52 ETH\`), (2) \`nonce\` (strictly incrementing counter ` + '`0, 1, 2, 3...`' + ` stopping replay attacks), and (3) optional \`codeHash\` and \`storageRoot\` if the address holds a smart contract.
* If Alice has ` + '`5.0 ETH`' + ` and sends ` + '`1.2 ETH`' + ` to Bob (plus ` + '`0.0005 ETH`' + ` gas), Ethereum simply subtracts ` + '`1.2005`' + ` from Alice’s account and adds ` + '`1.2`' + ` to Bob’s account—**zero change address needed!**
* Because balances sit in persistent named accounts, Ethereum builds a **wallet-to-wallet interaction multigraph** where AI detectors examine account ages, token approvals, smart contract call frequencies, and timestamp bursts (Hassan et al., 2022/2024).`,
          },
        ],
      },
      {
        id: 'ch1-s7',
        heading: '1.7 Why Transparency Creates a New Battlefield: Blockchain Anomaly Detection',
        subsections: [
          {
            heading: 'The Open-Glass Paradox & Your Journey Ahead',
            body: `Traditional banking security operates behind locked vault doors: only Visa or JPMorgan sees raw credit-card logs, so university students rarely get to study live financial crime datasets. Public blockchains flip that model inside out. Every day, Bitcoin, Ethereum, Solana, and Layer-2 networks settle tens of millions of public transfers—and hidden inside those transfers are phishing hubs draining retail wallets, smart Ponzi contracts, ransomware payments, rug pulls, and flash loan attacks.

Yet because every byte of that global financial graph sits openly in plain sight, **machine learning and graph AI can monitor the entire ledger continuously**. Over the remaining nine chapters of this book, you will progress seamlessly from basic ledger mechanics (Part I), through threat patterns and graph construction (Part II), into statistical Isolation Forests, XGBoost ensembles, Autoencoders, and Graph Neural Networks (Part III), culminating in real-time mempool defense and real forensic case studies (Part IV).`,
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
          'If a rogue node alters a single transaction inside Block N, its Merkle Root and Block Hash scramble immediately, breaking Block N+1 and getting rejected by the honest mesh.',
        ],
      },
      {
        id: 'fig-1-2-img',
        imagePath: BOOK_IMAGES.merkleUtxo,
        caption: 'Figure 1.2: Binary Merkle Tree Verification (Left) and Bitcoin UTXO Coin-Splitting Flow (Right)',
        walkthrough: [
          'The left panel shows transactions T1 through T4 hashed upward pairwise until a single Merkle Root sits inside the 80-byte block header.',
          'To prove T3 is inside the block, a smartphone wallet needs only sibling H4 and branch H12—never downloading T1, T2, or T4.',
          'The right panel illustrates a 10.0 BTC UTXO being completely consumed and split into three distinct new outputs (4.5 BTC, 3.2 BTC, and 2.3 BTC change).',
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
          'Block 0 (Genesis) starts with PrevHash = 00000000 and hashes to 0000a9f2.',
          'Block 1 embeds 0000a9f2 in its header; changing any transaction in Block 1 scrambles its Merkle Root and breaks Block 2’s PrevHash pointer.',
          'Honest nodes across the network detect the mismatch instantly and reject the altered chain.',
        ],
      },
    ],
    equations: [
      {
        id: 'eq-1-1',
        label: 'Equation 1.1: Toy Cryptographic Hash Function (Avalanche Intuition)',
        latex: 'H_{\\text{toy}}(s) = \\left( \\sum_{i=1}^{n} \\text{ASCII}(c_i) \\cdot 7^i \\right) \\bmod 997',
        plainEnglish:
          'Convert each character c_i at position i to its ASCII number, multiply by 7^i, add them up, and take the remainder modulo prime 997. Real SHA-256 performs 64 rounds of bitwise mixing over 256 bits.',
        numericalExample: [
          'Take string "AB": ASCII(A) = 65, ASCII(B) = 66.',
          'Weighted sum = (65 × 7¹) + (66 × 7²) = (65 × 7) + (66 × 49) = 455 + 3234 = 3689.',
          'Remainder modulo 997: 3689 = 3 × 997 + 698 → H_toy("AB") = 698.',
          'Now flip just ONE letter to "AC" (ASCII(C)=67): (65 × 7) + (67 × 49) = 455 + 3283 = 3738 → 3738 mod 997 = 747 (completely shifted!).',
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
          'Measures how many standard deviations (σ) a transaction fee or amount (x) sits above or below the historical average (μ). Values with |z| > 3 flag strong outliers.',
        numericalExample: [
          'Suppose normal Bitcoin fees across 5 transfers are [18, 20, 22, 19, 21] sat/vB.',
          'Average μ = (18 + 20 + 22 + 19 + 21) / 5 = 20.0 sat/vB; sample standard deviation σ = 1.58 sat/vB.',
          'A panicked thief broadcasts a rapid laundering sweep paying x = 85 sat/vB.',
          'z = (85 - 20.0) / 1.58 = 65 / 1.58 = +41.14 standard deviations above normal → instant high-confidence alert!',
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
        problem: 'Preventing double-spending of digital cash on an open network without central banks or trusted clearinghouses.',
        method: 'Combined cryptographic hash chains, binary Merkle trees, ECDSA signatures, UTXOs, and Proof-of-Work consensus.',
        results: 'Launched the first decentralized public ledger in January 2009 and created the foundational architecture of Web3.',
      },
      {
        citation: 'Meiklejohn, S., et al. (2013)',
        title: 'A Fistful of Bitcoins: Characterizing Payments Among Men with No Names',
        venue: 'ACM IMC 2013',
        problem: 'Determining whether pseudonymous Bitcoin addresses can still be clustered and traced to real-world institutions or criminals.',
        method: 'Applied multi-input co-spending and shadow change-address clustering heuristics across early Bitcoin blocks.',
        results: 'Grouped millions of anonymous addresses into named clusters and proved thieves struggle to cash out without touching regulated exchanges.',
      },
      {
        citation: 'Hassan, M. U., Rehmani, M. H., & Chen, J. (2022/2024)',
        title: 'Anomaly Detection in Blockchain Networks: A Comprehensive Survey',
        venue: 'IEEE Communications Surveys & Tutorials',
        problem: 'Unifying fragmented academic anomaly detection methods scattered across Bitcoin, Ethereum, and smart contracts.',
        method: 'Categorized statistical, supervised, deep learning, and graph neural detectors across data, network, consensus, and application layers.',
        results: 'Created the standard taxonomy and research blueprint guiding modern blockchain security systems.',
      },
    ],
    caseStudy: {
      title: 'Case Study: Exposing the 2016 Bitfinex Hack Peel Chain',
      narrative: `In August 2016, hackers compromised multi-signature security at the Bitfinex exchange and drained **119,756 BTC** across roughly 2,000 automated transactions. At the time, those stolen coins moved purely between brand-new, pseudonymous Bitcoin strings containing zero real names. For nearly five years, most of the stolen funds sat quietly dormant inside obscure wallets.

Yet every single block’s timestamp, UTXO parent link, and Merkle root remained permanently etched onto the public Bitcoin ledger. When the perpetrators finally began cashing out small chunks between 2017 and 2021, automated forensic algorithms recognized a classic **peel chain** signature: taking a massive stolen UTXO, peeling off tiny fractions (` + '`0.45 BTC`' + ` or ` + '`1.10 BTC`' + `) to purchase gift cards or darknet services, and forwarding $>95\%$ of the remaining balance to a brand-new change address hop after hop. Combining those unbroken UTXO links with exchange KYC logs and seized cloud encryption keys, federal investigators recovered over **94,000 BTC** (worth ~$3.6 billion at seizure) in February 2022—the largest financial seizure in history.`,
    },
    takeaways: [
      'Blockchains replace one vulnerable central server with replicated, hash-linked blocks maintained by independent nodes.',
      'Hashing is one-way (fingerprinting), whereas encryption is two-way (locking/unlocking); SHA-256 exhibits a dramatic avalanche effect.',
      'Merkle trees reduce inclusion proof size from O(N) transactions down to O(log₂ N) sibling hashes.',
      'Bitcoin’s UTXO model behaves like physical cash bills producing change outputs; Ethereum’s Account model behaves like persistent checking accounts.',
      'Public pseudonymity means criminals leave permanent graph trails that statistics and AI can uncover years later.',
    ],
    reviewQuestions: [
      {
        number: 1,
        question: 'In your own words, why can’t you send a digital coin like an email photo without a ledger?',
        answer: 'Sending a digital file normally transmits a copy while keeping the original—meaning a dishonest user could spend the exact same digital coin twice (the Double-Spending Problem). A shared public ledger tracks ownership so any second spend is rejected.',
      },
      {
        number: 2,
        question: 'Why does changing one digit inside Block 1 automatically invalidate Block 2, Block 3, and every later block?',
        answer: 'Editing Block 1 alters its Merkle Root and therefore scrambles Block 1’s header hash via the avalanche effect. That scrambled hash no longer matches the Previous Block Hash stored inside Block 2’s header, breaking the entire downstream chain.',
      },
      {
        number: 3,
        question: 'A block holds 4,096 transactions. How many sibling hashes does a smartphone SPV wallet need to verify one transaction?',
        answer: 'log₂(4096) = 12 sibling hashes—instead of downloading all 4,096 transactions.',
      },
      {
        number: 4,
        question: 'Maya holds a 3.5 BTC UTXO and sends 0.8 BTC to Ravi with a 0.002 BTC miner fee. Explain every output created.',
        answer: 'The entire 3.5 BTC UTXO is consumed as input, producing Output #1 = 0.800 BTC to Ravi, Output #2 = 2.698 BTC back to Maya’s change address (3.5 - 0.8 - 0.002), and leaving 0.002 BTC implicitly for the miner.',
      },
      {
        number: 5,
        question: 'Suppose normal transaction amounts average μ = $100 with σ = $25. Compute the Z-score of a $350 transfer.',
        answer: 'z = (350 - 100) / 25 = 250 / 25 = +10.0 standard deviations above normal (extreme outlier!).',
      },
    ],
    references: [
      'Haber, S., & Stornetta, W. S. (1991). How to time-stamp a digital document. Journal of Cryptology, 3(2), 99–111.',
      'Hassan, M. U., Rehmani, M. H., & Chen, J. (2022/2024). Anomaly detection in blockchain networks: A comprehensive survey. IEEE Communications Surveys & Tutorials, 25(1), 289–318.',
      'Meiklejohn, S., et al. (2013). A fistful of Bitcoins: Characterizing payments among men with no names. ACM IMC 2013, 127–140.',
      'Merkle, R. C. (1987). A digital signature based on a conventional encryption function. CRYPTO ’87, Springer LNCS 293.',
      'Nakamoto, S. (2008). Bitcoin: A peer-to-peer electronic cash system.',
      'Narayanan, A., Bonneau, J., Felten, E., Miller, A., & Goldfeder, S. (2016). Bitcoin and Cryptocurrency Technologies. Princeton University Press.',
      'Reid, F., & Harrigan, M. (2013). An analysis of anonymity in the Bitcoin system. Security and Privacy in Social Networks, Springer.',
      'Wood, G. (2014). Ethereum: A secure decentralised generalised transaction ledger.',
      'Zheng, Z., Xie, S., Dai, H., Chen, X., & Wang, H. (2018). Blockchain challenges and opportunities: A survey. IJWGS.',
    ],
  },
  {
    chapterNumber: 2,
    partLabel: 'Part I · The Architecture of Trustless Ledgers',
    title: 'Chapter 2: Consensus Protocols, Mining, and Network Telemetry',
    subtitle: 'How strangers agree on one shared history without a boss, Proof of Work vs. Proof of Stake, mempool waiting rooms, and network-layer anomalies.',
    learningObjectives: [
      'Explain the Byzantine Generals Problem and the 3f + 1 bound using simple hilltop storytelling and arithmetic.',
      'Trace how Proof of Work (PoW) turns electricity into unforgeable lottery tickets via target thresholds and difficulty adjustment.',
      'Compare Proof of Stake (PoS) validator collateral and slashing with PoW mining after Ethereum’s 2022 Merge.',
      'Understand the Mempool (Memory Pool) as a transaction waiting room where urgency anomalies appear prior to block confirmation.',
      'Distinguish Sybil attacks, Eclipse attacks, Selfish Mining, and 51% chain reorganizations.',
    ],
    analogyIntro: `Imagine four army generals camped separately on four steep mountain hilltops surrounding an enemy fortress in the valley below. Tomorrow morning at dawn, all loyal generals must charge together at the exact same minute—if only half attack, their forces will be crushed.

The catch? Thick fog hides the other hilltops, so the generals can only coordinate using horseback messengers riding between camps. Worse still, rumor has it **one of the four generals is a secret traitor**! What can a traitor do? The traitor might whisper *"Attack at dawn!"* to General A, while whispering *"Retreat at dawn!"* to General B, or even intercept and alter messages passing through their valley trail.

How can the three honest generals reach **100% unanimous agreement** when traitors might actively send conflicting lies? That celebrated puzzle—formally defined by Leslie Lamport, Robert Shostak, and Marshall Pease in 1982—is the **Byzantine Generals Problem**.

In traditional companies, consensus is easy: the CEO issues one memo and everyone obeys. On an open public blockchain like Bitcoin or Ethereum, there is **no CEO**, anyone on the planet can spin up 500 computers from a dorm room, and some participants will actively cheat to steal money. **Consensus protocols** are the clever economic and mathematical voting rules that force untrusted strangers across continents to agree reliably on **one single canonical ledger**.`,
    sections: [
      {
        id: 'ch2-s1',
        heading: '2.1 The Byzantine Generals Problem and Fault Tolerance',
        subsections: [
          {
            heading: 'Why Voting by IP Address Fails: Classical BFT vs. Nakamoto Consensus',
            body: `In the 1990s, distributed systems pioneers solved the Byzantine Generals Problem for closed groups using **Practical Byzantine Fault Tolerance (PBFT)** (Castro & Liskov, 1999). In PBFT, every computer knows the exact identity of every other computer in the committee (say, 10 consortium banks). Whenever a new block is proposed, banks exchange signed *Pre-Prepare*, *Prepare*, and *Commit* messages across multiple rounds. Mathematicians proved a famous rule: to survive up to $f$ lying traitors safely, you need at least $N \\ge 3f + 1$ total participants.

Why couldn’t Satoshi Nakamoto simply use PBFT for public Bitcoin? Because on the open internet, if *"1 computer IP address = 1 vote,"* a hacker can rent 10,000 cheap cloud servers in five minutes and overwhelm honest voters—a **Sybil Attack**! Satoshi’s breakthrough replaced identity voting (*"one IP, one vote"*) with **costly resource lotteries**: nobody can forge 10,000 votes if every single lottery guess costs real-world electricity (**Proof of Work**) or locked financial stake (**Proof of Stake**).`,
          },
          {
            heading: 'Worked Numerical Check: Why 3 Generals Cannot Survive 1 Traitor',
            body: `Beginners often ask: *"Why $3f + 1$? Why isn’t $2f + 1$ enough (like 2 honest + 1 traitor = 3)?"* Let us test $N = 3$ with $f = 1$ traitor right now:
* Suppose Commander General sends *"Attack"* to Lieutenant 1 and *"Retreat"* to Lieutenant 2 (because Commander is the traitor!).
* Lieutenant 1 asks Lieutenant 2 what they heard, and Lieutenant 2 replies *"Retreat!"* Lieutenant 1 now holds one *"Attack"* and one *"Retreat"*—a deadlocked tie! Even worse, if Lieutenant 2 were the traitor lying about what Commander said, Lieutenant 1 still sees one *"Attack"* and one *"Retreat"* and **cannot tell whether Commander or Lieutenant 2 lied!**
* With $N = 3(1) + 1 = 4$ participants, even if 1 lies, the honest supermajority of 3 breaks every ambiguity cleanly!`,
          },
        ],
      },
      {
        id: 'ch2-s2',
        heading: '2.2 Proof of Work (PoW): Computational Puzzles and Energy Economics',
        subsections: [
          {
            heading: 'The Digital Scratch-Off Lottery Explained Simply',
            body: `Think of **Proof of Work** like a global scratch-off lottery where a prize ticket is valid *only* if its 256-bit serial hash begins with a long string of leading zeros—for example, ` + '`00000000000000000004a9f2...`' + `.

Inside a mining warehouse, specialized ASIC machines assemble an 80-byte candidate Block Header (containing pending transactions’ Merkle Root and the Previous Block Hash) and plug in ` + '`Nonce = 0`' + `. They run ` + '`SHA-256(SHA-256(Header))`' + `:
* ` + '`Nonce = 0`' + ` → ` + '`8f31c9...`' + ` (Too large! Try again.)
* ` + '`Nonce = 1`' + ` → ` + '`c019b4...`' + ` (Too large! Try again.)
* ...trillions of guesses per second...
* ` + '`Nonce = 2,849,103,441`' + ` → ` + '`00000000000000000002e1...`' + ` **BINGO! Below Target $T$!**

Finding that golden nonce takes immense electricity and parallel hardware, yet once the lucky miner broadcasts their winning block, every smartphone or laptop on Earth runs **one single SHA-256 calculation** in a microsecond to verify the block is 100% genuine! Because mining speed fluctuates as miners join or unplug, Bitcoin automatically recalibrates the Difficulty Target $T$ every **2,016 blocks (~14 days)** so average block arrival stays steady near 10 minutes. If two honest miners find valid blocks at the exact same second (a temporary **fork**), the network always adopts whichever branch accumulates the **most cumulative Proof-of-Work** (usually called the *longest valid chain*).`,
          },
        ],
      },
      {
        id: 'ch2-s3',
        heading: '2.3 Proof of Stake (PoS): Validators, Slashing, and Ethereum’s Merge',
        subsections: [
          {
            heading: 'Replacing Electricity With Economic Security Deposits',
            body: `While Proof of Work secured Bitcoin reliably, critics worried about its global electricity consumption. In **September 2022 ("The Merge")**, Ethereum switched seamlessly from Proof of Work to **Proof of Stake (PoS)**, slicing its energy demand by **>99.95%** overnight!

Instead of buying warehouse racks of mining chips, an Ethereum **validator** locks up **32 ETH** inside a special staking smart contract as a good-behavior security deposit. Every **12-second slot**, the protocol pseudo-randomly selects one validator to propose the next block, while a randomly sampled committee of peer validators attests (votes) that every transaction inside is valid.
* **Honest Rewards:** Proposing and attesting faithfully earns steady staking yield (~3–5% annually).
* **Slashing Penalties:** If a malicious validator tries to cheat—such as signing two conflicting blocks at the exact same slot height to pull off a double-spend—watchtower nodes submit cryptographic proof on-chain, and the protocol **burns (slashes)** a huge chunk of the cheater’s locked 32 ETH and ejects them from the validator set!`,
          },
        ],
      },
      {
        id: 'ch2-s4',
        heading: '2.4 Mempools, Block Propagation, and Network-Layer Anomalies',
        subsections: [
          {
            heading: 'Inside the Airport Waiting Lounge (Mempool Telemetry)',
            body: `A rookie mistake is thinking transactions jump straight from your phone onto confirmed blockchain blocks. In reality, every valid transaction first enters each node’s **Mempool (Memory Pool)**—a temporary RAM waiting room holding unconfirmed transactions before a miner or validator includes them in a block.

Picture an airport boarding gate during holiday travel:
* Passengers holding **first-class priority tickets** (high transaction fees in \`sat/vB\` on Bitcoin or high \`MaxPriorityFee\` in Gwei on Ethereum) board the very next flight (block).
* Passengers paying bargain economy fees wait patiently in the lounge during traffic spikes, or get dropped if the lounge fills up.

Why do AI security engineers obsess over **mempool telemetry**? Because cybercriminals betray their urgency *before* confirmation! For example:
1. **MEV & Front-Running Bots:** When a victim broadcasts a large Uniswap trade into the mempool, automated predatory bots spot it within milliseconds and broadcast a competing transaction with an abnormally high priority gas fee to jump ahead in line (**sandwich attacks**).
2. **Panicked Cash-Outs & Zero-Day Flash Loans:** Attackers rushing to drain a buggy DeFi vault often bid ` + '`10x–50x`' + ` normal priority fees to guarantee atomic inclusion before defenders pause the contract—creating glaring statistical Z-score spikes visible inside the mempool seconds before theft settles!`,
          },
        ],
      },
      {
        id: 'ch2-s5',
        heading: '2.5 Sybil Attacks, Eclipse Attacks, and 51% Majority Risks',
        subsections: [
          {
            heading: 'Attacking the Plumbing Beneath Transactions',
            body: `Anomaly detection does not stop at analyzing wallet amounts—defenders must also monitor **consensus and peer-to-peer routing health** (Li et al., 2020):
* **Sybil Attack:** Spinning up thousands of fake peer identities to manipulate peer discovery, flood mempools with zero-fee dust spam, or skew off-chain governance votes.
* **Eclipse Attack:** Surrounding one single target node (such as an exchange deposit server) with 100% attacker-controlled network peers so the victim is cut off from the honest network and fed a private fake fork.
* **51% Majority Attack (Chain Reorganization):** If an attacker rents or accumulates $>50\\%$ of network hashpower (PoW) or stake (PoS), they cannot steal coins straight out of other people’s wallets (they still lack ECDSA private keys!), *but* they can secretly mine a faster private fork, deposit their own coins onto an exchange, cash out into USD, and then publish their longer secret chain to **erase their original deposit transaction** (double-spending!).`,
          },
        ],
      },
    ],
    graphics: [],
    diagrams: [
      {
        id: 'diag-2-1',
        caption: 'Figure 2.1: Transaction Lifecycle from Wallet Signing Through the Mempool to Finalized Block',
        ascii: `[ User Wallet ] ──(Sign TX)──► [ P2P Mempool Waiting Room ] ──(Proposer Picks High-Fee TX)──► [ Block N Confirmed ]
                                         │
                        (Real-Time AI Monitors Inspect Mempool Here!)`,
        mermaid: `flowchart LR
  W[Signed Transaction] --> M[Node Mempool Queue]
  M --> AI[Real-Time Mempool Anomaly Monitor]
  M --> P[Block Proposer / Miner]
  P --> B[Confirmed Block Added to Chain]`,
        walkthrough: [
          'A user signs a transaction locally with their ECDSA private key and broadcasts it to nearby network peers.',
          'Peers validate syntax and signatures, then place the unconfirmed transaction inside their RAM Mempool.',
          'Real-time security systems (such as FlashGuard and FrontDef) scan mempool transactions immediately for exploit signatures before block confirmation.',
          'Block proposers select highest-fee transactions from the mempool and seal them permanently into Block N.',
        ],
      },
    ],
    equations: [
      {
        id: 'eq-2-1',
        label: 'Equation 2.1: Classical Byzantine Fault Tolerance Threshold',
        latex: 'N \\ge 3f + 1',
        plainEnglish: 'To guarantee honest consensus despite up to f lying/faulty nodes in classical BFT voting, the network requires at least 3f + 1 total participants.',
        numericalExample: [
          'Suppose a consortium bank network wants to survive up to f = 4 hacked or lying servers.',
          'Minimum required servers N ≥ 3(4) + 1 = 13 total validators.',
          'If only 12 servers exist, 4 traitors could tie two groups of 4 honest servers into disagreement.',
        ],
        omml: [
          { type: 'run', text: 'N ≥ 3f + 1' },
        ],
      },
      {
        id: 'eq-2-2',
        label: 'Equation 2.2: Proof-of-Work Single-Hash Success Probability',
        latex: 'P(\\text{valid}) = \\frac{T}{2^{256}}',
        plainEnglish: 'The chance that one nonce attempt creates a winning block hash equals the network Target ceiling T divided by 2^256 total possible outputs.',
        numericalExample: [
          'Suppose a simplified difficulty Target is T = 2^200 out of 2^256 total numbers.',
          'Success probability per hash = 2^200 / 2^256 = 2^(-56) ≈ 1.38 × 10^(-17) (about 1 winning block per 72 quadrillion guesses!).',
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
        plainEnglish: 'When a dishonest miner controls hashpower fraction q (< 0.5) and honest miners control p = 1 - q, the probability of secretly overtaking a z-block lead drops exponentially.',
        numericalExample: [
          'Suppose attacker controls q = 0.10 (10% of global mining) and honest network holds p = 0.90 (90%).',
          'Ratio q/p = 0.10 / 0.90 = 1/9 ≈ 0.1111.',
          'At z = 1 confirmation: P_catch(1) = 11.11% (risky for big sales!).',
          'At z = 6 confirmations (Bitcoin standard): P_catch(6) = (1/9)^6 = 1 / 531,441 ≈ 0.000188% (virtually impossible!).',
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
        problem: 'Formalizing how distributed computers reach unanimous truth despite malicious insiders sending conflicting messages.',
        method: 'Proved the 3f + 1 impossibility threshold for unauthenticated oral communication.',
        results: 'Established the mathematical bedrock underpinning every blockchain consensus protocol.',
      },
      {
        citation: 'Li, X., et al. (2020)',
        title: 'A Survey on the Security of Blockchain Systems',
        venue: 'Future Generation Computer Systems (Elsevier)',
        problem: 'Classifying real-world exploits spanning consensus, peer-to-peer networking, and smart contract layers.',
        method: 'Analyzed historical 51% reorgs, selfish mining, Eclipse routing attacks, and contract bugs.',
        results: 'Proved robust anomaly detection must track mempool and block-orphan telemetry alongside transaction graphs.',
      },
    ],
    caseStudy: {
      title: 'Case Study: Ethereum Classic 51% Reorganization Attacks (2019 & 2020)',
      narrative: `Small Proof-of-Work blockchains face a dangerous real-world hazard: **hashpower rental**. Unlike Bitcoin—whose mining network consumes the power of a mid-sized nation, making 51% attacks astronomically expensive—smaller PoW coins like Ethereum Classic (ETC) can be temporarily outgunned by renting GPU rigs on public cloud hashpower marketplaces for just a few hours.

In January 2019 and again in August 2020, attackers rented $>51\\%$ of ETC’s hashpower, sent huge ETC deposits to cryptocurrency exchanges, converted them into Bitcoin or cash, and simultaneously mined a private alternative chain spanning **3,693 to 4,200+ blocks** offline. When they released their longer secret chain, the public ledger erased their original deposits—causing over **$5.6 million** in double-spend losses! Today, exchange risk engines monitor **chain reorganization depth**, **orphan-block burst rates**, and **miner hashpower concentration** dynamically—automatically increasing required confirmations from 15 blocks to 500+ blocks whenever consensus anomalies appear.`,
    },
    takeaways: [
      'Classical BFT needs N ≥ 3f + 1 known members; open blockchains deter fake Sybil identities using energy (PoW) or locked money (PoS).',
      'Proof of Work is asymmetric: finding a valid nonce below Target T takes trillions of hashes, while verifying it takes one hash.',
      'Waiting for 6 confirmations drops a 10% attacker’s double-spend probability below 0.0002%.',
      'Mempool telemetry reveals anomalous gas priority spikes and MEV front-running before block confirmation.',
    ],
    reviewQuestions: [
      {
        number: 1,
        question: 'In a consortium blockchain with f = 5 potentially faulty nodes, what is the minimum number of nodes N needed for BFT safety?',
        answer: 'N ≥ 3(5) + 1 = 16 total nodes.',
      },
      {
        number: 2,
        question: 'If a 51% attacker controls majority hashpower on Bitcoin, can they forge a signature to steal coins straight from your hardware wallet?',
        answer: 'No! Without your ECDSA private key, a 51% miner still cannot sign valid transactions spending your UTXOs; honest nodes would reject invalid signatures. They can only censor new transactions or double-spend their *own* recently sent coins.',
      },
      {
        number: 3,
        question: 'Compute an attacker’s catch-up probability after z = 3 confirmations if they control q = 20% of hashpower (p = 80%).',
        answer: 'P_catch(3) = (0.20 / 0.80)^3 = (1/4)^3 = 1/64 ≈ 0.0156 (1.56% chance).',
      },
      {
        number: 4,
        question: 'Why does Ethereum Proof of Stake slash validators instead of relying only on electricity costs?',
        answer: 'Slashing directly destroys a portion of the validator’s locked 32 ETH collateral whenever cryptographic evidence proves they signed conflicting blocks—deterring equivocation with severe financial loss at <0.1% of PoW energy usage.',
      },
    ],
    references: [
      'Castro, M., & Liskov, B. (1999). Practical Byzantine fault tolerance. OSDI ’99, USENIX.',
      'Lamport, L., Shostak, R., & Pease, M. (1982). The Byzantine generals problem. ACM TOPLAS, 4(3), 382–401.',
      'Li, X., Jiang, P., Chen, T., Luo, X., & Wen, Q. (2020). A survey on the security of blockchain systems. Future Generation Computer Systems, 107, 841–853.',
      'Nakamoto, S. (2008). Bitcoin: A peer-to-peer electronic cash system.',
    ],
  },
  {
    chapterNumber: 3,
    partLabel: 'Part I · The Architecture of Trustless Ledgers',
    title: 'Chapter 3: Smart Contracts, Tokens, and Decentralized Finance (DeFi)',
    subtitle: 'Programmable vending machines on the Ethereum Virtual Machine, Gas fees, Automated Market Makers (AMMs), flash loans, and code exploits.',
    learningObjectives: [
      'Explain smart contracts as deterministic, immutable "vending machines made of code" running on the EVM.',
      'Calculate real Ethereum EIP-1559 transaction fees using Gas Used, Base Fee, and Priority Tip.',
      'Understand ERC-20 tokens, stablecoins, and how Automated Market Makers (Uniswap) compute swap prices via x · y = k.',
      'Trace how uncollateralized Flash Loans work inside a single atomic block and why attackers weaponize them.',
      'Identify the top three smart contract vulnerability patterns: Reentrancy, Integer Overflow, and Thin-Pool Oracle Manipulation.',
    ],
    analogyIntro: `Think of a **traditional paper apartment lease**: you sign a printed agreement promising to pay rent on the first of every month, and the landlord promises to return your security deposit when you move out. If the landlord breaks that promise and pockets your deposit, the paper contract does *not* force money out of their wallet automatically—you must hire a lawyer, wait months for court dates, and convince a human judge to enforce the rules.

Now walk over to a **glass vending machine** in a college hallway. Inside, you clearly see snacks tagged \`$2.00\` at slot \`B4\`. When you feed in two dollar bills and press \`B4\`, a metal spiral turns automatically and drops your snack. There is no store manager to bribe, no lawyer to hire, and no human discretion—the mechanical wiring executes the rule strictly and predictably every single time.

A **smart contract**—a phrase coined by computer scientist Nick Szabo (1997) and realized globally by Vitalik Buterin on Ethereum (2014)—is literally a **glass vending machine made of computer code** stored permanently on a blockchain. Because anyone can inspect the vending machine’s code and verify it holds real digital money automatically, **Decentralized Finance (DeFi)** built entire global banks, lending pools, and currency exchanges out of interacting smart contracts.

Yet imagine discovering a subtle wiring flaw inside a vending machine: if you insert $2, press \`B4\`, and quickly tug the coin-return lever a half-second *before* the machine finishes subtracting your $2 credit, the spiral keeps spinning and dumping free snacks until the shelf empties! That exact race-condition bug—known as **Reentrancy**—cost the Ethereum ecosystem tens of millions of dollars in its very first year.`,
    sections: [
      {
        id: 'ch3-s1',
        heading: '3.1 Vending Machines Made of Code: How Smart Contracts Work',
        subsections: [
          {
            heading: 'From Solidity Source Code to Immutable Bytecode',
            body: `Beginners often imagine smart contracts as intelligent AI lawyers reading English PDFs. In reality, smart contracts are ordinary computer programs—typically written in **Solidity** (which looks similar to JavaScript or Java)—and compiled into compact hexadecimal machine instructions (**EVM Bytecode**).

Once deployed onto a blockchain, a smart contract receives its own permanent ` + '`0x...`' + ` address and obeys three defining laws:
1. **Deterministic Execution:** Every node in Tokyo, Mumbai, London, and New York executes the exact same bytecode instruction by instruction and arrives at the exact same ending balance. (Smart contracts cannot call random weather websites directly—that requires trusted **Oracles** like Chainlink.)
2. **Public Transparency:** Even if the original author deletes their GitHub page, the compiled bytecode sits publicly on-chain forever. Both defenders and hackers can disassemble it!
3. **Immutability:** Unlike an iPhone app where developers push silent bug fixes overnight, classic smart contracts cannot be patched easily once deployed—meaning one missed \`require()\` check can expose $100 million permanently.`,
          },
        ],
      },
      {
        id: 'ch3-s2',
        heading: '3.2 Inside the Ethereum Virtual Machine (EVM) and Gas Mechanics',
        subsections: [
          {
            heading: 'Why Every Single Instruction Must Cost Gas',
            body: `Because every full node worldwide must re-run every smart contract call to verify block validity, Ethereum faces an obvious danger: what stops a prankster from deploying a contract with \`while(true) { x = x + 1; }\` and freezing 10,000 global computers forever?

Ethereum solves this **Halting Problem** using **Gas**. Every low-level EVM instruction (**opcode**) carries an explicit computational price tag:
* Adding two integers (\`ADD\`) costs **3 gas**.
* Reading a saved variable from permanent storage (\`SLOAD\`) costs **2,100 gas** (cold read).
* Writing a new value permanently onto disk storage (\`SSTORE\`) costs **20,000 gas**!

Every transaction specifies a **Gas Limit** (maximum fuel budget) and pays a per-gas price measured in **Gwei** ($1\\text{ ETH} = 10^9\\text{ Gwei}$). Under **EIP-1559**, your gas price equals a protocol-determined **Base Fee** (which gets permanently burned/destroyed!) plus your optional **Priority Fee (Tip)** paid directly to the validator. If your contract runs out of fuel mid-execution (\`Out of Gas\`), all balance changes revert cleanly while the consumed gas fee stays spent—preventing infinite-loop denial-of-service attacks!`,
          },
        ],
      },
      {
        id: 'ch3-s3',
        heading: '3.3 ERC-20 Tokens, Stablecoins, and Automated Market Makers (AMMs)',
        subsections: [
          {
            heading: 'How Tokens Work Inside Contracts & How Uniswap Prices Without Order Books',
            body: `A frequent fresher confusion: *"Does USDC or Shiba Inu run on its own separate blockchain?"* Usually **no**! An **ERC-20 token** is simply a shared Excel-like ledger (\`mapping(address => uint256) balances\`) stored *inside* a single Ethereum smart contract following standard function names (` + '`transfer()`, `approve()`, `transferFrom()`' + `).

How do users trade ERC-20 tokens decentralized without a Wall Street order book? **Automated Market Makers (AMMs)** such as **Uniswap** replace buyers and sellers matching bids with a giant shared liquidity tub holding two tokens: say, ` + '`x` units of ETH' + ` and ` + '`y` units of USDC' + `. Whenever anyone trades, the contract enforces one beautifully simple rule called the **Constant-Product Invariant**:
$$x \\cdot y = k$$
Notice the built-in supply-and-demand physics: if a pool holds **100 ETH** and **200,000 USDC** ($k = 20,000,000$, spot price = $2,000/ETH) and a whale buys **50 ETH** out of the pool, only **50 ETH** remain! To keep $50 \\cdot y = 20,000,000$, the pool demands $y = 400,000\\text{ USDC}$, meaning the whale had to deposit **$200,000 USDC** ($4,000 per ETH average!). Thin pools with small reserves $x, y$ move dramatically on large trades—a property hackers abuse heavily with Flash Loans.`,
          },
        ],
      },
      {
        id: 'ch3-s4',
        heading: '3.4 Flash Loans: Borrowing Millions Without Collateral in One Transaction',
        subsections: [
          {
            heading: 'Atomic All-or-Nothing Execution Turned Into a Hacker Superpower',
            body: `Suppose you walk into a traditional bank with $50 in your pocket and ask to borrow **$30 million** for 10 seconds with zero house or stock collateral. The banker would laugh you out the door.

Yet on Ethereum, **Flash Loans** (pioneered by Aave and dYdX) allow anyone—even an anonymous wallet holding just $100 for gas—to borrow **$30 million+ instantaneously with zero collateral**! How is that safe for the lender? Because blockchain transactions are strictly **atomic** (*all-or-nothing*). Think of a smart contract running inside a time-bubble lasting one transaction:
1. Line 1: Borrow \`$30,000,000\` from the liquidity vault.
2. Lines 2–10: Trade, arbitrate, or swap across five other DeFi apps.
3. Final Line: Return \`$30,000,000\` plus a tiny 0.09% fee back into the vault.

If the borrower fails to repay every penny on the Final Line, the EVM hits an automatic \`revert\`—**rewinding time** across lines 1 through 10 as if the loan was never issued! While legitimate arbitrage traders use flash loans to balance prices across exchanges, Qin et al. (2021) demonstrated how attackers borrow massive flash loans for free temporary "whale power" to distort thin AMM pools and drain victim lending protocols in 12 seconds flat.`,
          },
        ],
      },
      {
        id: 'ch3-s5',
        heading: '3.5 Smart Contract Vulnerabilities: Reentrancy, Overflows, and Oracle Drift',
        subsections: [
          {
            heading: 'Three Classic Code Bugs & Why Bytecode AI Auditors Matter',
            body: `Examine the three classic vulnerability families every DeFi anomaly detector watches for:
1. **Reentrancy (Call-Loop Drain):** A vault contract sends ETH to a caller *before* updating \`balances[msg.sender] = 0\`. Because sending ETH triggers the recipient contract’s fallback function automatically, an attacker’s fallback re-calls \`withdraw()\` recursively 20 times inside one transaction before the balance ever updates!
2. **Integer Overflow / Underflow:** Before Solidity 0.8 added automatic arithmetic checks, an 8-bit unsigned integer holding ` + '`255`' + ` wrapped around to ` + '`0`' + ` upon adding ` + '`1`' + `, or ` + '`0 - 1`' + ` wrapped around to ` + '`255`' + ` (or $2^{256}-1$!), minting quintillions of counterfeit tokens out of thin air.
3. **Price Oracle Manipulation:** A lending app naively reads token price directly from \`pool.getReserves()\` on a thin Uniswap spot pair instead of a time-weighted average (**TWAP**) or decentralized Chainlink oracle. A flash loan briefly warps the spot ratio by 500%, tricks the lender into issuing huge under-collateralized loans, and profits millions cleanly in one block.`,
          },
        ],
      },
    ],
    graphics: [],
    diagrams: [
      {
        id: 'diag-3-1',
        caption: 'Figure 3.1: Anatomy of an Atomic Flash Loan Oracle Manipulation Exploit',
        ascii: `ATOMIC FLASH LOAN EXPLOIT (All inside 1 single block transaction):
[1. Borrow $30M Zero Collateral] ─► [2. Skew Thin AMM Price] ─► [3. Drain Lending Pool] ─► [4. Repay $30M + Keep Profit]
                                                                                                   (If Step 4 fails, ALL reverts!)`,
        mermaid: `flowchart LR
  S1["1. Borrow $30M Flash Loan"] --> S2["2. Manipulate Spot Oracle Price"]
  S2 --> S3["3. Over-Borrow from Victim Pool"]
  S3 --> S4["4. Repay Loan + Extract Profit"]`,
        walkthrough: [
          'At step 1, an attacker borrows $30M with zero collateral inside the start of a single transaction.',
          'At step 2, they dump capital into a thin AMM pool to artificially spike or crash its reported spot token ratio.',
          'At step 3, a vulnerable lending protocol trusts that distorted spot price and lends out $5M+ of healthy assets.',
          'At step 4, the attacker repays the $30M flash loan at the end of the function and keeps the stolen profit.',
        ],
      },
    ],
    equations: [
      {
        id: 'eq-3-1',
        label: 'Equation 3.1: EIP-1559 Ethereum Transaction Fee Formula',
        latex: '\\text{Total Fee} = G_{\\text{used}} \\times (F_{\\text{base}} + F_{\\text{priority}})',
        plainEnglish: 'Total Ether paid for a transaction equals exact Gas Units consumed multiplied by the sum of the protocol Base Fee and user Priority Tip.',
        numericalExample: [
          'A plain ETH transfer consumes G_used = 21,000 gas.',
          'Suppose Base Fee F_base = 25 Gwei and Priority Tip F_priority = 2 Gwei (total 27 Gwei per gas).',
          'Total Fee = 21,000 × 27 = 567,000 Gwei = 0.000567 ETH.',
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
        plainEnglish: 'When a trader deposits Δx units of Token X into a liquidity pool holding reserves (x, y), the smart contract outputs Δy units of Token Y so x·y remains constant.',
        numericalExample: [
          'Suppose a Uniswap pool holds x = 100 ETH and y = 200,000 USDC (k = 20,000,000).',
          'A trader deposits Δx = 25 ETH into the pool (ignoring 0.3% fee for simplicity).',
          'Δy = (200,000 × 25) / (100 + 25) = 5,000,000 / 125 = 40,000 USDC received ($1,600 average per ETH due to slippage!).',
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
        problem: 'Automated detection of security bugs inside compiled Ethereum smart contracts prior to catastrophic theft.',
        method: 'Built a symbolic execution engine traversing EVM bytecode control-flow graphs.',
        results: 'Flagged 8,833 out of 19,366 live Ethereum contracts as vulnerable to bugs including reentrancy and timestamp dependence.',
      },
      {
        citation: 'Qin, K., Zhou, L., Livshits, B., & Gervais, A. (2021)',
        title: 'Attacking the DeFi Ecosystem with Flash Loans for Fun and Profit',
        venue: 'Springer Financial Cryptography (FC 2021)',
        problem: 'Analyzing how uncollateralized flash loans unlock single-transaction multi-million-dollar DeFi exploits.',
        method: 'Formulated profit-maximization optimization across real bZx and Harvest Finance execution traces.',
        results: 'Demonstrated how atomicity lets small attackers temporarily command >$100M in market manipulation capital.',
      },
    ],
    caseStudy: {
      title: 'Case Study: The 2016 DAO Reentrancy Exploit ($60 Million)',
      narrative: `In June 2016, "The DAO"—an experimental decentralized venture capital smart contract holding roughly 15% of all circulating Ether in existence—suffered the most famous smart contract hack in history. Inside its withdrawal routine (\`splitDAO()\`), developers wrote code that transferred Ether **first** and updated the user’s internal balance ledger **afterward**.

An attacker wrote a tiny malicious receiver contract containing a fallback function: whenever ETH landed inside the attacker’s contract, that fallback function immediately shouted *"Withdraw again!"* back into The DAO before the original call finished subtracting the attacker’s balance. Repeating that recursive loop dozens of times inside single transactions drained **3.6 million ETH (~$60M at 2016 prices)**. Automated call-graph anomaly detectors today flag unexpected **recursive call-depth spikes** and high internal ETH transfer loops within milliseconds.`,
    },
    takeaways: [
      'Smart contracts are deterministic bytecode programs executing on the EVM, metered in Gas to prevent infinite-loop spam.',
      'ERC-20 tokens track ownership inside a contract mapping rather than on separate blockchains.',
      'AMMs price tokens automatically via x·y = k, causing large trades against thin pools to warp prices violently.',
      'Flash loans allow risk-free single-transaction borrowing, powering both arbitrage and call-graph DeFi exploits.',
    ],
    reviewQuestions: [
      {
        number: 1,
        question: 'If a complex Uniswap swap consumes 140,000 gas when Base Fee = 30 Gwei and Priority Tip = 3 Gwei, compute the ETH fee.',
        answer: '140,000 × (30 + 3) = 4,620,000 Gwei = 0.00462 ETH.',
      },
      {
        number: 2,
        question: 'A pool holds x = 50 ETH and y = 100,000 USDC. If someone deposits Δx = 50 ETH (ignoring fees), how much USDC Δy comes out?',
        answer: 'Δy = (100,000 × 50) / (50 + 50) = 5,000,000 / 100 = 50,000 USDC.',
      },
      {
        number: 3,
        question: 'Explain why the "Checks-Effects-Interactions" coding rule stops Reentrancy completely.',
        answer: 'By updating internal user balances ("Effects") *before* sending external ETH ("Interactions"), any recursive callback sees a zero balance and is rejected immediately.',
      },
      {
        number: 4,
        question: 'Why does a Flash Loan lender never worry about a borrower running away without repaying?',
        answer: 'Because Ethereum transactions are atomic: if the final repayment line fails at the end of the function, the EVM rewinds the entire transaction as if the loan was never disbursed.',
      },
    ],
    references: [
      'Buterin, V. (2014). A next-generation smart contract and decentralized application platform. Ethereum Whitepaper.',
      'Luu, L., et al. (2016). Making smart contracts smarter. ACM CCS 2016, 254–269.',
      'Qin, K., Zhou, L., Livshits, B., & Gervais, A. (2021). Attacking the DeFi ecosystem with flash loans for fun and profit. FC 2021.',
      'Wood, G. (2014). Ethereum: A secure decentralised generalised transaction ledger. Ethereum Yellow Paper.',
    ],
  },
];
