import type { BookReviewQA } from './bookTypes';

export const EXTRA_REVIEW_QUESTIONS: Record<number, BookReviewQA[]> = {
  1: [
    {
      number: 6,
      question:
        'Why do Ethereum addresses start with "0x" and use characters 0–9 alongside letters a–f instead of ordinary decimal numbers?',
      answer:
        'The "0x" prefix signals Hexadecimal (Base-16) notation, which packs 4 binary bits into every single character (0–9 and a–f). This shrinks long 256-bit cryptographic fingerprints into compact, readable 64-character strings.',
    },
    {
      number: 7,
      question:
        'If Alice owns one single $100 UTXO bill and sends Bob $25 (with a $1 miner fee), how many outputs does her Bitcoin transaction typically create and why?',
      answer:
        'It typically creates two outputs: $25 locked to Bob’s address and $74 returned to Alice’s fresh Change Address (with $1 remaining implicitly as the miner fee). Because UTXOs must be spent whole like paper bills, the leftover balance cannot stay sitting inside the destroyed $100 bill.',
    },
    {
      number: 8,
      question:
        'What prevents a dishonest recipient on Ethereum from copying Alice’s valid signed payment check and broadcasting it 10 times to steal 10× the money?',
      answer:
        'Every Ethereum account stores a strictly incrementing Nonce counter. Because Alice’s signed transaction commits to a specific nonce (say, Nonce = 7), Ethereum updates her stored nonce to 8 after the first execution and automatically rejects all duplicate replays carrying Nonce = 7.',
    },
  ],
  2: [
    {
      number: 5,
      question:
        'How does Bitcoin ensure average block production stays close to 10 minutes even when global mining hardware gets twice as fast?',
      answer:
        'Every 2,016 blocks (nominally 14 days), every honest node independently compares actual elapsed time against the 20,160-minute target and adjusts the Proof-of-Work hash difficulty target proportionally—making the puzzle harder when blocks arrived too fast.',
    },
    {
      number: 6,
      question:
        'Why does Ethereum’s Proof of Stake (PoS) penalize cheating validators far more severely than Proof of Work hardware attacks?',
      answer:
        'Under PoS, signing two conflicting blocks at the same slot triggers cryptographic Slashing, permanently burning a massive fraction of the attacker’s staked ETH collateral directly on-chain, whereas PoW miners retain their physical ASIC hardware after an attack.',
    },
    {
      number: 7,
      question:
        'During an Eclipse Attack, how does an attacker deceive a victim full node without controlling 51% of global mining power?',
      answer:
        'The attacker floods the victim node’s peer-discovery table with Sybil IP addresses so every outbound connection links exclusively to attacker-controlled peers, isolating the victim from the true canonical chain and feeding them a fake private fork.',
    },
    {
      number: 8,
      question:
        'How can an anomaly monitor tell the difference between healthy public NFT mint congestion and an urgent hack evacuation in the mempool?',
      answer:
        'Public congestion lifts priority fees across thousands of unrelated users uniformly (shifting the block median up smoothly), whereas a surgical exploit or front-run bids an extreme local outlier tip (e.g., 10×–25× above the immediate surrounding block median).',
    },
  ],
  3: [
    {
      number: 5,
      question:
        'In an Automated Market Maker using x · y = k (initially 100 Apples × 100 Bananas = 10,000), why does buying 80 Apples cost dramatically more per Apple than buying just 5 Apples?',
      answer:
        'Because removing 80 Apples shrinks supply x from 100 to 20, forcing reserve y to jump to 10,000 / 20 = 500 Bananas—requiring 400 Bananas for 80 Apples ($5/Apple vs. ~$1/Apple). This non-linear hyperbolic slippage curve is what flash-loan oracle attacks exploit.',
    },
    {
      number: 6,
      question:
        'Explain in one simple example how an attacker executes a "Sandwich Attack" against a normal DEX trader.',
      answer:
        'The bot detects a victim’s unconfirmed large swap with loose slippage in the public mempool, pays higher gas to buy the asset immediately before the victim (driving the price up), lets the victim buy at the inflated price, and immediately sells back right after to pocket the spread.',
    },
    {
      number: 7,
      question:
        'Why do phishing sites ask victims to sign an unlimited ERC-20 approve() transaction instead of asking directly for their ETH?',
      answer:
        'Once a user signs approve(ScammerAddress, MAX_UINT256), the scammer’s smart contract gains permanent permission to invoke transferFrom() at any future moment and drain the user’s entire token balance automatically without needing another signature.',
    },
    {
      number: 8,
      question:
        'Why is relying on a single Uniswap V2 pool’s instantaneous spot reserve ratio dangerous for DeFi lending protocols?',
      answer:
        'Because an attacker can temporarily distort that single pool’s ratio inside one atomic transaction using a zero-collateral Flash Loan, borrow inflated collateral loans at fake prices, and restore the pool before the block ends. Robust protocols use Time-Weighted Average Prices (TWAP) or decentralized Chainlink median oracles.',
    },
  ],
  4: [
    {
      number: 5,
      question:
        'Compare the Poison, Haircut, and FIFO taint attribution rules when $200k of stolen crypto mixes with $800k of clean exchange funds.',
      answer:
        'Poison treats 100% of every future output from the mixed wallet as dirty; Haircut assigns proportional 20% ($200k / $1M) taint to every withdrawal; FIFO traces coins in strict arrival order like marbles rolling sequentially through a pipe.',
    },
    {
      number: 6,
      question:
        'How does a Smart Ponzi scheme differ from a genuine DeFi liquidity yield protocol on the transaction graph?',
      answer:
        'A genuine protocol generates external revenue from trading fees or borrower interest, whereas a Smart Ponzi generates zero outside value and funds early withdrawals solely from newer victim deposits—forming distinctive fan-in/fan-out pyramid structures detectable even from EVM bytecode at creation.',
    },
    {
      number: 7,
      question:
        'What is "Address Poisoning," and how do zero-value transfers enable it?',
      answer:
        'Scammers watch a user’s recent transactions and rapidly send a $0 spoof transaction from a lookalike vanity address matching the first and last 4 characters of a trusted friend, hoping the victim mistakenly copies the scammer’s address from recent history.',
    },
    {
      number: 8,
      question:
        'If a money launderer bridges stolen tokens from Ethereum to another blockchain, what forensic clue still exposes the link?',
      answer:
        'Cross-chain bridges emit deterministic lock/burn timestamps and exact token amounts minus tiny bridge fees; matching tightly correlated amount-and-time windows across both public ledgers re-links source and destination clusters.',
    },
  ],
  5: [
    {
      number: 5,
      question:
        'Explain the difference between a Homogeneous transaction graph and a Heterogeneous blockchain graph.',
      answer:
        'A Homogeneous graph contains only one node type (e.g., Wallets) and one edge type (Payments), whereas a Heterogeneous graph models multiple node types (EOAs, Smart Contracts, Token Contracts) and distinct interaction edges (ETH transfers, ERC-20 transfers, Contract Calls).',
    },
    {
      number: 6,
      question:
        'Why does the Multi-Input Co-Spending Heuristic sometimes fail (produce a false merge) on modern Bitcoin transactions?',
      answer:
        'In privacy-enhancing CoinJoin transactions, dozens of completely unrelated strangers intentionally pool their inputs together inside one collaborative transaction—meaning shared inputs no longer belong to a single owner.',
    },
    {
      number: 7,
      question:
        'What is Temporal Feature Leakage in blockchain ML projects, and how do researchers prevent it?',
      answer:
        'Feature leakage happens when models accidentally include post-event or future-timestamp statistics (or train/test splits randomly shuffle connected transactions from the same hour). Researchers prevent it by computing features strictly up to timestamp t and enforcing chronological Train/Test time splits.',
    },
    {
      number: 8,
      question:
        'Why did Weber et al. (2019) add 72 Aggregated 1-Hop Neighborhood Features to the 94 Local Transaction Features in the Elliptic dataset?',
      answer:
        'Because suspicious behavior rarely lives in isolation: summarizing neighbor statistics (min, max, mean, and std of incoming and outgoing neighbors’ fees and amounts) captures peel-chain laundering patterns invisible inside a single isolated row.',
    },
  ],
  6: [
    {
      number: 4,
      question:
        'Why can a 2D anomaly escape a standard 1D Z-Score threshold test yet get caught immediately by Isolation Forest or LOF?',
      answer:
        'A transaction can look slightly above average on each individual feature separately (staying under |z| < 3) while representing an impossible or extreme combination in joint 2D/multi-dimensional space—where Isolation Forest cuts empty corners cleanly in very few splits.',
    },
    {
      number: 5,
      question:
        'How does Trimmed k-Means (Monamo et al., 2016) improve upon classic k-Means for Bitcoin fraud detection?',
      answer:
        'Classic k-Means lets extreme whale transactions drag cluster centers away from normal users, hiding smaller frauds; Trimmed k-Means temporarily excludes the most extreme α% points while fitting centroids, keeping clean clusters intact so anomalies stand out.',
    },
    {
      number: 6,
      question:
        'What does Benford’s Law check, and why do bot-generated wash trades often violate it?',
      answer:
        'Benford’s Law states that naturally occurring financial figures start with digit "1" roughly 30.1% of the time and "9" only 4.6% of the time. Human or bot-invented fake trading amounts tend to favor round numbers or uniform digits, creating a statistically significant Chi-Square deviation.',
    },
    {
      number: 7,
      question:
        'In Positive-Unlabeled (PU) learning, why is treating every unlabeled wallet as "100% Honest" harmful during model training?',
      answer:
        'Because unlabeled sets silently contain undiscovered scammers and unflagged phishing hubs; forcing a classifier to treat hidden thieves as honest blurs boundaries and hurts recall on real fraud.',
    },
    {
      number: 8,
      question:
        'How should a bank or exchange analyst choose the "contamination" rate parameter for Isolation Forest in daily operations?',
      answer:
        'Anchor it to investigator review capacity alongside historical audit rates—for example, selecting the top 0.5% to 2% highest anomaly scores that security analysts can thoroughly audit each day without alert fatigue.',
    },
  ],
  7: [
    {
      number: 4,
      question:
        'Why does a Decision Tree measure Gini Impurity (or Entropy) when choosing between two candidate split rules?',
      answer:
        'Gini Impurity quantifies how mixed fraud and normal rows are inside a group (0.00 = pure, 0.50 = 50/50 chaos). The tree picks the split rule giving the largest purity improvement across its child branches.',
    },
    {
      number: 5,
      question:
        'Why must SMOTE synthetic oversampling NEVER be run before splitting data into Training and Test sets?',
      answer:
        'Running SMOTE on the full dataset creates synthetic fraud clones derived from future test points and places them inside training—causing data leakage and unrealistically inflated test F1 scores.',
    },
    {
      number: 6,
      question:
        'In a test set with 990 honest wallets and 10 real scammers, a model flags 20 wallets total: 8 are real scammers and 12 are innocent users. Compute Precision, Recall, and Accuracy—and explain why Accuracy is misleading.',
      answer:
        'TP = 8, FP = 12, FN = 2, TN = 978. Precision = 8 / 20 = 40.0%, Recall = 8 / 10 = 80.0%, Accuracy = 986 / 1000 = 98.6%. Notice predicting "All Honest" would also score 99.0% Accuracy while catching zero scammers, proving Accuracy lies under heavy class imbalance.',
    },
    {
      number: 7,
      question:
        'How does XGBoost differ conceptually from Random Forest?',
      answer:
        'Random Forest trains hundreds of independent Decision Trees in parallel and takes a majority vote (bagging) to cut variance, whereas XGBoost builds trees sequentially one by one so each new tree specifically corrects residual mistakes left by previous trees (gradient boosting).',
    },
    {
      number: 8,
      question:
        'Why do legal compliance teams prefer models paired with TreeSHAP explanations over raw unexplainable scores?',
      answer:
        'TreeSHAP breaks each individual wallet’s predicted fraud probability into exact additive feature contributions (e.g., "+42% from 1-hop darknet inflow"), giving compliance officers auditable justification for regulatory reports.',
    },
  ],
  8: [
    {
      number: 4,
      question:
        'Using ReLU(z) = max(0, z), what is the exact output of a neuron with weights w = [0.5, -1.0], bias b = 0.2, and inputs x = [2.0, 1.5]?',
      answer:
        'Weighted sum z = (0.5 × 2.0) + (-1.0 × 1.5) + 0.2 = 1.0 - 1.5 + 0.2 = -0.3. Applying ReLU outputs max(0, -0.3) = 0.0.',
    },
    {
      number: 5,
      question:
        'How does a Variational Autoencoder (VAE) differ from a standard Autoencoder when modeling normal transaction behavior?',
      answer:
        'Instead of compressing inputs into single fixed bottleneck coordinates, a VAE maps inputs onto smooth probability distributions (means and variances), enforcing regular latent geometry that reduces overfitting on noisy ledger records.',
    },
    {
      number: 6,
      question:
        'Why does Wu et al.’s (2020) trans2vec bias its random walks using transaction dollar values and timestamps rather than uniform random jumps?',
      answer:
        'Uniform DeepWalk treats a $0.01 spam airdrop identically to a $500,000 theft hop and mixes transactions years apart; biasing walks toward recent high-value transfers ensures embeddings capture authentic financial laundering flows.',
    },
    {
      number: 7,
      question:
        'Why can a Transformer Self-Attention model detect "sleeper wallets" better than a shallow sliding window?',
      answer:
        'Self-Attention directly scores pairwise relevance across every historical transaction in a wallet timeline at once, linking an initial stolen deposit at step #2 with a delayed cash-out at step #105 without memory fade.',
    },
    {
      number: 8,
      question:
        'How can deep learning models identify dangerous smart contracts even when the deployer hides the Solidity source code?',
      answer:
        'Nodes must still store executable EVM opcode bytes on-chain; sequence models (like Bi-LSTMs) and Control-Flow GNNs inspect opcode orderings and call-before-write patterns directly from disassembled bytecode.',
    },
  ],
  9: [
    {
      number: 4,
      question:
        'What is the "Over-Smoothing" trap in Graph Neural Networks, and why do financial anomaly GNNs typically stay 2 to 4 layers deep?',
      answer:
        'Stacking too many message-passing layers repeatedly averages distant neighbors together until distinct thieves and honest coffee-shop users collapse into identical blurry embeddings. Keeping 2–4 layers with residual Skip connections preserves sharp local differences.',
    },
    {
      number: 5,
      question:
        'Explain "Heterophily" in blockchain phishing graphs using a concrete real-world example.',
      answer:
        'In friendship graphs, neighbors usually share the same type (Homophily). In phishing graphs, a scammer’s 1-hop neighbors are overwhelmingly innocent victims rather than fellow scammers (Heterophily)—meaning naive neighbor averaging dilutes risk unless attention or skip weights separate roles.',
    },
    {
      number: 6,
      question:
        'How does Graph Attention Network (GAT) stop a high-degree exchange hub from blinding a fraud detector?',
      answer:
        'GAT learns edge-specific attention weights α_ij that dynamically down-weight thousands of low-signal routine customer edges while amplifying subtle suspicious timing or amount patterns.',
    },
    {
      number: 7,
      question:
        'In Topological Data Analysis (TDA), what do Betti numbers β₀ and β₁ measure intuitively on a wallet graph?',
      answer:
        'β₀ counts the number of disconnected wallet clusters/components, while β₁ counts closed circular loops (cycles)—which pinpoint circular wash-trading rings and structured laundering cycles.',
    },
    {
      number: 8,
      question:
        'How does Inspection-L (Lo et al., 2023) improve detection when most blockchain transactions lack verified labels?',
      answer:
        'It pre-trains a GNN via self-supervised Deep Graph Infomax (distinguishing real subgraphs from corrupted ones without labels) and feeds the resulting topological embeddings into downstream classifiers.',
    },
  ],
  10: [
    {
      number: 5,
      question:
        'Why did investigators eventually seize billions from the 2016 Bitfinex hack despite six years of complex peel chains and mixers?',
      answer:
        'Every UTXO hop stayed permanently immutable on Bitcoin’s ledger, allowing multi-year clustering, coinjoin-timing correlation, and off-chain exchange/gift-card know-your-customer records to converge onto the laundering accounts.',
    },
    {
      number: 6,
      question:
        'What golden mathematical invariant is violated in cross-chain bridge mint exploits such as Wormhole?',
      answer:
        'The Cross-Chain Conservation Invariant requires wrapped tokens minted on Destination Chain B never to exceed real locked reserves verified on Source Chain A.',
    },
    {
      number: 7,
      question:
        'Why do real-world defense architectures stack fast statistical rules in milliseconds ahead of heavy GNNs?',
      answer:
        'Ethereum blocks finalize every 12 seconds and exploiters drain pools within one block; lightweight sub-millisecond invariant checks and fast tree classifiers trigger circuit breakers immediately while deep GNNs run near-real-time multi-hop forensics.',
    },
    {
      number: 8,
      question:
        'Why should automated AI anomaly detectors serve as tiered investigative triage rather than automatic permanent asset confiscation?',
      answer:
        'Statistical and ML models always have non-zero false-positive rates; pairing soft risk tiers, human compliance review via SHAP, and clear appeal paths prevents wrongly harming innocent everyday users.',
    },
  ],
};
