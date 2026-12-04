export interface GlossaryTerm {
  term: string;
  letter: string;
  definition: string;
}

export const GLOSSARY_TERMS: GlossaryTerm[] = [
  {
    letter: 'A',
    term: 'Account/Balance Model',
    definition:
      'The state-tracking architecture used by Ethereum in which every address stores a persistent numeric balance, a transaction nonce, and optional smart contract code—functioning like a digital checking account.',
  },
  {
    letter: 'A',
    term: 'Address Clustering',
    definition:
      'Forensic heuristics (such as multi-input co-spending and shadow change detection) used to group multiple pseudonymous blockchain addresses under a single likely owner or entity.',
  },
  {
    letter: 'A',
    term: 'Anomaly Detection',
    definition:
      'The statistical and machine learning task of identifying rare observations, patterns, or graph structures that deviate sharply from normal baseline behavior.',
  },
  {
    letter: 'A',
    term: 'Autoencoder (AE)',
    definition:
      'An unsupervised neural network trained to compress normal data into a compact bottleneck and reconstruct it; anomalous transactions produce high reconstruction error because the network never learned their pattern.',
  },
  {
    letter: 'A',
    term: 'Avalanche Effect',
    definition:
      'A mandatory property of cryptographic hash functions where changing a single bit of input completely scrambles roughly 50% of the output bits unpredictably.',
  },
  {
    letter: 'B',
    term: 'Benford’s Law',
    definition:
      'An empirical mathematical law stating that in naturally occurring financial datasets, the leading digit "1" appears about 30.1% of the time; artificial wash-trading or fabricated ledgers often violate this distribution.',
  },
  {
    letter: 'B',
    term: 'Block',
    definition:
      'A time-ordered data container on a blockchain consisting of a compact Block Header (metadata and hash links) and a Block Body (individual verified transactions).',
  },
  {
    letter: 'B',
    term: 'Blockchain',
    definition:
      'A decentralized, append-only digital ledger replicated across independent network nodes where each block embeds the cryptographic hash of the block immediately preceding it.',
  },
  {
    letter: 'B',
    term: 'Byzantine Generals Problem',
    definition:
      'A classic distributed computing riddle asking how independent actors communicating over unreliable channels can reach unanimous agreement even when some participants lie or fail.',
  },
  {
    letter: 'C',
    term: 'Chainlet',
    definition:
      'A small, local sub-graph motif introduced in BitcoinHeist (Akcora et al., 2020) representing transactions with specific input and output counts within a fixed 24-hour window.',
  },
  {
    letter: 'C',
    term: 'Change Address',
    definition:
      'In Bitcoin’s UTXO model, a newly generated address belonging to the sender that receives leftover coins after paying a recipient and a miner fee.',
  },
  {
    letter: 'C',
    term: 'Class Imbalance',
    definition:
      'A data challenge in fraud detection where legitimate transactions vastly outnumber illicit ones (often 98:2 or 99.9:0.1), making naive accuracy metrics misleading.',
  },
  {
    letter: 'C',
    term: 'CoinJoin',
    definition:
      'A privacy-enhancing Bitcoin transaction structure where multiple users jointly combine their inputs and outputs inside one large transaction to obscure who paid whom.',
  },
  {
    letter: 'C',
    term: 'Collision Resistance',
    definition:
      'A cryptographic property ensuring it is computationally infeasible to find two distinct inputs that generate the exact same hash output.',
  },
  {
    letter: 'C',
    term: 'Consensus Protocol',
    definition:
      'The formal set of network rules (such as Proof of Work or Proof of Stake) enabling independent nodes to agree on one canonical order of blocks.',
  },
  {
    letter: 'D',
    term: 'DeFi (Decentralized Finance)',
    definition:
      'Financial applications—such as decentralized exchanges, lending pools, and stablecoins—built using autonomous smart contracts rather than banks or brokers.',
  },
  {
    letter: 'D',
    term: 'Digital Signature (ECDSA)',
    definition:
      'A mathematical proof generated using a user’s secret private key that authorizes a specific transaction without revealing the private key to the network.',
  },
  {
    letter: 'D',
    term: 'Double-Spending',
    definition:
      'An attack where a malicious user attempts to spend the exact same digital coin twice across two conflicting transactions.',
  },
  {
    letter: 'E',
    term: 'Eclipse Attack',
    definition:
      'A network-layer attack where an adversary floods a victim full node’s peer list with attacker-controlled IP addresses, blinding the node from the real canonical blockchain.',
  },
  {
    letter: 'E',
    term: 'Elliptic Dataset',
    definition:
      'A landmark benchmark dataset of 203,769 Bitcoin transactions and 234,355 directed payment edges released by Weber et al. (2019) for anti-money laundering research.',
  },
  {
    letter: 'E',
    term: 'EVM (Ethereum Virtual Machine)',
    definition:
      'The deterministic global runtime environment that executes smart contract bytecode identically on every full Ethereum node.',
  },
  {
    letter: 'E',
    term: 'EvolveGCN',
    definition:
      'A temporal Graph Neural Network introduced by Pareja et al. (2020) that uses a Recurrent Neural Network to update graph convolution weights continuously as transaction graphs evolve across time.',
  },
  {
    letter: 'F',
    term: 'F1-Score',
    definition:
      'The harmonic mean of Precision and Recall, widely used in anomaly detection because it balances catching real fraud against avoiding false alarms.',
  },
  {
    letter: 'F',
    term: 'False Positive (FP)',
    definition:
      'A false alarm where an anomaly detector mistakenly flags a legitimate, innocent user transaction as suspicious.',
  },
  {
    letter: 'F',
    term: 'Flash Loan',
    definition:
      'An uncollateralized DeFi loan that borrows millions of dollars and repays the entire sum within a single atomic blockchain transaction—frequently abused in oracle manipulation exploits.',
  },
  {
    letter: 'F',
    term: 'Focal Loss',
    definition:
      'A modified training loss function that shrinks updates on easy majority-class examples and concentrates neural gradient learning onto hard, rare minority anomalies.',
  },
  {
    letter: 'G',
    term: 'Gas & Gwei',
    definition:
      'The unit measuring computational effort required to execute transactions or smart contracts on Ethereum; priced in Gwei (one billionth of an ETH) to prioritize block inclusion and prevent infinite-loop spam.',
  },
  {
    letter: 'G',
    term: 'Genesis Block',
    definition:
      'Block 0, the foundational first block of any blockchain, whose Previous Block Hash pointer is initialized to zeros.',
  },
  {
    letter: 'G',
    term: 'Gini Impurity',
    definition:
      'A purity score used by Decision Trees and Random Forests to decide which feature split best separates illicit transactions from legitimate ones ($0.0 = \\text{completely pure}$, $0.5 = 50/50$ mix).',
  },
  {
    letter: 'G',
    term: 'Graph Attention Network (GAT)',
    definition:
      'A GNN architecture that learns custom edge attention weights $\\alpha_{ij}$ so suspicious high-signal neighbor edges receive far more weight than noisy routine traffic.',
  },
  {
    letter: 'G',
    term: 'Graph Convolutional Network (GCN)',
    definition:
      'A neural network architecture that learns node representations by iteratively aggregating feature vectors from each node’s financial neighbors.',
  },
  {
    letter: 'G',
    term: 'Graph Neural Network (GNN)',
    definition:
      'A broad family of deep learning models engineered to operate directly on graph-structured data such as blockchain account or UTXO networks.',
  },
  {
    letter: 'H',
    term: 'Haircut Taint Model',
    definition:
      'A forensic attribution rule allocating suspicious taint proportionally by balance share—for instance, if 20% of a wallet’s inflow was stolen, every subsequent withdrawal carries a 0.20 taint score.',
  },
  {
    letter: 'H',
    term: 'Hash Function (SHA-256 / Keccak-256)',
    definition:
      'A deterministic one-way mathematical algorithm that maps arbitrary-length digital input into a fixed-length 256-bit fingerprint.',
  },
  {
    letter: 'H',
    term: 'Heterophily',
    definition:
      'A graph property where connected nodes frequently belong to different classes—such as phishing scammers transacting predominantly with innocent victims rather than fellow scammers.',
  },
  {
    letter: 'H',
    term: 'Hexadecimal (Base-16)',
    definition:
      'A compact number representation using digits 0–9 and letters a–f where each character encodes 4 binary bits, allowing 256-bit hashes to display in 64 characters (often prefixed with 0x).',
  },
  {
    letter: 'H',
    term: 'Honey-Pot Token',
    definition:
      'A deceptive smart contract token that allows everyday retail buyers to purchase smoothly while secretly blocking sell/transfer calls for everyone except the scam creator.',
  },
  {
    letter: 'I',
    term: 'Immutability',
    definition:
      'The property of a confirmed blockchain ledger making historical records practically impossible to alter retroactively without breaking cryptographic hash links.',
  },
  {
    letter: 'I',
    term: 'Interquartile Range (IQR)',
    definition:
      'A robust statistical spread measure subtracting the 25th percentile ($Q_1$) from the 75th percentile ($Q_3$), unaffected by extreme billionaire whale transactions.',
  },
  {
    letter: 'I',
    term: 'Isolation Forest',
    definition:
      'An unsupervised ensemble algorithm that isolates anomalies by building random partition trees; outliers sit closer to the root and require fewer splits.',
  },
  {
    letter: 'K',
    term: 'k-Means Clustering',
    definition:
      'An unsupervised algorithm grouping transactions into $k$ dense clusters around average centroids; points lying unusually far from every centroid are scored as global outliers.',
  },
  {
    letter: 'K',
    term: 'Keccak-256',
    definition:
      'The cryptographic hash function used across Ethereum to compute wallet addresses, transaction IDs, and state proofs.',
  },
  {
    letter: 'L',
    term: 'Ledger',
    definition:
      'An authoritative, chronological record of financial balances and asset transfers.',
  },
  {
    letter: 'L',
    term: 'Local Outlier Factor (LOF)',
    definition:
      'An unsupervised density-based anomaly score comparing the local crowding around a data point to the crowding around its nearest neighbors.',
  },
  {
    letter: 'L',
    term: 'LSTM (Long Short-Term Memory)',
    definition:
      'A recurrent neural network architecture with gating mechanisms capable of remembering critical earlier account behaviors across long multi-month transaction timelines.',
  },
  {
    letter: 'M',
    term: 'Mempool (Memory Pool)',
    definition:
      'The temporary waiting room maintained by blockchain nodes holding valid, unconfirmed transactions prior to block inclusion.',
  },
  {
    letter: 'M',
    term: 'Merkle Root',
    definition:
      'The single top-level cryptographic hash inside a block header summarizing all transactions stored in that block’s Merkle tree.',
  },
  {
    letter: 'M',
    term: 'Merkle Tree',
    definition:
      'A binary tree of cryptographic hashes enabling compact $O(\\log_2 N)$ proof of whether a specific transaction exists inside a block.',
  },
  {
    letter: 'M',
    term: 'MEV (Maximal Extractable Value)',
    definition:
      'Profit captured by miners, validators, or bots by strategically reordering, inserting, or censoring unconfirmed transactions inside a block—most notoriously via DEX sandwich attacks.',
  },
  {
    letter: 'M',
    term: 'Mixer / Tumbler',
    definition:
      'A service or smart contract (such as Tornado Cash) that pools deposits from many users and releases withdrawals to fresh addresses to break forensic tracking.',
  },
  {
    letter: 'N',
    term: 'Node',
    definition:
      'An independent computer running blockchain client software that validates blocks, relays transactions, and stores a copy of the ledger.',
  },
  {
    letter: 'N',
    term: 'Node2Vec',
    definition:
      'A scalable graph embedding algorithm using biased random walks balancing breadth-first local neighborhoods and depth-first structural roles to convert wallets into dense vectors.',
  },
  {
    letter: 'N',
    term: 'Nonce',
    definition:
      'Either a random-search counter incremented by Proof-of-Work miners until a valid block hash is found, or an anti-replay transaction counter in Ethereum accounts.',
  },
  {
    letter: 'O',
    term: 'One-Class SVM (OC-SVM)',
    definition:
      'An unsupervised Support Vector Machine variant that learns a tight boundary around normal observations and flags points falling outside that boundary.',
  },
  {
    letter: 'O',
    term: 'Oracle Manipulation',
    definition:
      'An exploit where an attacker temporarily distorts an on-chain price feed (often via a flash loan in a thin liquidity pool) to borrow excessive funds from a lending protocol.',
  },
  {
    letter: 'O',
    term: 'Over-Smoothing',
    definition:
      'A GNN failure mode caused by stacking too many message-passing layers until every wallet’s embedding averages out toward identical indistinguishable values.',
  },
  {
    letter: 'P',
    term: 'Peel Chain',
    definition:
      'A classic cryptocurrency laundering pattern where a large stolen UTXO repeatedly peels off small payments while forwarding most of the balance to fresh change addresses.',
  },
  {
    letter: 'P',
    term: 'Phishing Scam',
    definition:
      'A social-engineering attack tricking cryptocurrency users into revealing seed phrases, signing malicious approvals, or sending funds to fraudulent lookalike addresses.',
  },
  {
    letter: 'P',
    term: 'Ponzi Scheme (Smart Ponzi)',
    definition:
      'A fraudulent investment smart contract that pays returns to earlier participants solely using deposits from newer victims until deposits dry up.',
  },
  {
    letter: 'P',
    term: 'Positive-Unlabeled (PU) Learning',
    definition:
      'A machine learning setting common in blockchain security where analysts know a small verified set of criminal addresses ("Positive") while the vast majority of remaining addresses are unverified ("Unlabeled").',
  },
  {
    letter: 'P',
    term: 'Precision vs. Recall',
    definition:
      'Precision asks "Of every alert raised, what share was genuinely fraud?" Recall asks "Of all real thieves on the chain, what share did our detector successfully catch?"',
  },
  {
    letter: 'P',
    term: 'Precision-Recall AUC (PR-AUC)',
    definition:
      'The area under the Precision-Recall curve—the gold-standard evaluation metric for imbalanced anomaly detection because it ignores true-negative inflation.',
  },
  {
    letter: 'P',
    term: 'Private Key',
    definition:
      'A secret 256-bit number held by a wallet owner that authorizes spending funds via digital signatures; whoever controls the private key controls the coins.',
  },
  {
    letter: 'P',
    term: 'Proof of Stake (PoS)',
    definition:
      'A consensus mechanism where validators lock cryptocurrency collateral ("stake") to propose and attest blocks, facing financial slashing penalties for cheating.',
  },
  {
    letter: 'P',
    term: 'Proof of Work (PoW)',
    definition:
      'A consensus mechanism where miners expend computational energy searching for a block nonce whose SHA-256 hash falls below a network difficulty target.',
  },
  {
    letter: 'P',
    term: 'Pseudonymity',
    definition:
      'A privacy model where users transact behind public cryptographic strings rather than real legal names, while all transaction links remain permanently public.',
  },
  {
    letter: 'R',
    term: 'Random Forest',
    definition:
      'A supervised ensemble model combining hundreds of independent Decision Trees trained on random feature/row subsets via majority voting.',
  },
  {
    letter: 'R',
    term: 'Ransomware',
    definition:
      'Malicious software that encrypts a victim’s files and demands cryptocurrency ransom payments to release the decryption key.',
  },
  {
    letter: 'R',
    term: 'Reconstruction Error (MSE)',
    definition:
      'The squared difference between an Autoencoder’s original input transaction vector and its reconstructed output—high values indicate unfamiliar anomalous behavior.',
  },
  {
    letter: 'R',
    term: 'Reentrancy',
    definition:
      'A critical smart contract vulnerability where an external malicious contract repeatedly calls back into a victim contract’s withdrawal function before its balance updates.',
  },
  {
    letter: 'R',
    term: 'Rug Pull',
    definition:
      'A DeFi scam where token creators attract investor liquidity into a pool and abruptly drain the reserves or dump hidden tokens.',
  },
  {
    letter: 'S',
    term: 'Sandwich Attack',
    definition:
      'An MEV mempool attack placing one buy transaction immediately ahead of a victim’s trade and one sell immediately behind it inside the same block to profit from forced slippage.',
  },
  {
    letter: 'S',
    term: 'Seed Phrase (BIP-39)',
    definition:
      'A human-readable 12- or 24-word English backup phrase encoding 128–256 bits of cryptographic entropy from which a wallet deterministically derives all addresses.',
  },
  {
    letter: 'S',
    term: 'SHAP (SHapley Additive exPlanations)',
    definition:
      'A game-theoretic explainability framework assigning each individual feature its exact positive or negative contribution toward a flagged anomaly score.',
  },
  {
    letter: 'S',
    term: 'Slashing',
    definition:
      'A Proof-of-Stake protocol penalty that permanently destroys a cheating validator’s locked stake if they sign conflicting blocks or equivocate.',
  },
  {
    letter: 'S',
    term: 'Smart Contract',
    definition:
      'Self-executing program code stored directly on a blockchain that automatically enforces agreement rules when triggered by transactions.',
  },
  {
    letter: 'S',
    term: 'SMOTE',
    definition:
      'Synthetic Minority Over-sampling Technique; generates synthetic minority-class training points along line segments connecting neighboring illicit examples—must only run inside training folds.',
  },
  {
    letter: 'S',
    term: 'Simplified Payment Verification (SPV)',
    definition:
      'A lightweight verification technique using block headers and Merkle proofs so mobile wallets can confirm transactions without storing the full blockchain.',
  },
  {
    letter: 'S',
    term: 'Sybil Attack',
    definition:
      'An attack where one adversary spins up thousands of fake identities or network peers at near-zero cost to outvote honest nodes or isolate targets.',
  },
  {
    letter: 'T',
    term: 'Temporal Data Leakage',
    definition:
      'An evaluation error caused by using future-timestamp statistics or random cross-validation across time-ordered blockchain steps, creating unrealistically inflated scores.',
  },
  {
    letter: 'T',
    term: 'Token Approval Drainer',
    definition:
      'A phishing attack tricking users into signing an unlimited ERC-20 approve() allowance so a malicious contract can later drain their wallet via transferFrom().',
  },
  {
    letter: 'T',
    term: 'Topological Data Analysis (TDA)',
    definition:
      'A branch of mathematics studying the shape, loops, and persistent homology of high-dimensional data clouds and complex transaction graphs.',
  },
  {
    letter: 'T',
    term: 'trans2vec',
    definition:
      'A specialized network embedding algorithm by Wu et al. (2020) that biases random walks using transaction amounts and timestamps to detect Ethereum phishers.',
  },
  {
    letter: 'U',
    term: 'UTXO (Unspent Transaction Output)',
    definition:
      'Bitcoin’s discrete digital cash model where transactions consume entire existing unspent outputs as inputs and mint fresh outputs for recipients and change.',
  },
  {
    letter: 'V',
    term: 'Variational Autoencoder (VAE)',
    definition:
      'A generative probabilistic Autoencoder mapping input features onto smooth latent distributions rather than single fixed points.',
  },
  {
    letter: 'W',
    term: 'Wash Trading',
    definition:
      'Market manipulation where one coordinated actor repeatedly buys and sells an asset among their own wallets to fabricate artificial volume and trap retail buyers.',
  },
  {
    letter: 'X',
    term: 'XGBoost',
    definition:
      'Extreme Gradient Boosting; a fast, regularized sequential ensemble of Decision Trees widely recognized as a top-performing tabular baseline for blockchain fraud detection.',
  },
  {
    letter: 'Z',
    term: 'Zero-Knowledge Proof (ZKP)',
    definition:
      'A cryptographic proof allowing one party to mathematically prove a statement is valid (e.g., owning unspent balance or compliance eligibility) without revealing private inputs.',
  },
  {
    letter: 'Z',
    term: 'Z-Score',
    definition:
      'A statistical measure counting how many standard deviations a data value lies above or below the sample mean: $z = (x - \\mu) / \\sigma$.',
  },
];

export const MASTER_BIBLIOGRAPHY: string[] = [
  'Akcora, C. G., Li, Y., Gel, Y. R., & Kantarcioglu, M. (2020). BitcoinHeist: Topological data analysis for ransomware detection on the Bitcoin blockchain. *Proceedings of the 29th International Joint Conference on Artificial Intelligence (IJCAI 2020)*, 4439–4445.',
  'Alarab, I., Prakoonwit, S., & Nacer, M. I. (2020). Competence of graph convolutional networks for anti-money laundering in Bitcoin blockchain. *Proceedings of the 2020 5th International Conference on Machine Learning Technologies (ICMLT)*, 23–27. ACM.',
  'Alarab, I., Prakoonwit, S., & Nacer, M. I. (2020b). Comparative analysis using supervised learning methods for anti-money laundering in Bitcoin. *Proceedings of the 2020 5th International Conference on Machine Learning Technologies (ICMLT)*, 11–17. ACM.',
  'Bartoletti, M., Carta, S., Cimoli, T., & Saia, R. (2020). Dissecting Ponzi schemes on Ethereum: Identification, analysis, and impact. *Future Generation Computer Systems*, 102, 259–277. Elsevier.',
  'Bartoletti, M., Pes, B., & Serusi, S. (2018). Data mining for detecting Bitcoin Ponzi schemes. *2018 Crypto Valley Conference on Blockchain Technology (CVCBT)*, 75–84. IEEE.',
  'Buterin, V. (2014). *A next-generation smart contract and decentralized application platform*. Ethereum Whitepaper.',
  'Castro, M., & Liskov, B. (1999). Practical Byzantine fault tolerance. *Proceedings of the 3rd Symposium on Operating Systems Design and Implementation (OSDI ’99)*, 173–186. USENIX.',
  'Chen, W., Guo, X., Chen, Z., Zheng, Z., & Lu, Y. (2020). Phishing scam detection on Ethereum: Towards financial security for blockchain ecosystem. *Proceedings of the 29th International Joint Conference on Artificial Intelligence (IJCAI 2020)*, 4506–4512.',
  'Chen, W., Zheng, Z., Cui, J., Ngai, E., Zheng, P., & Zhou, Y. (2018). Detecting Ponzi schemes on Ethereum: Towards healthier blockchain technology. *Proceedings of the 2018 World Wide Web Conference (WWW 2018)*, 1409–1418. ACM.',
  'Chithanuru, V., & Ramaiah, M. (2023). An anomaly detection on blockchain infrastructure using artificial intelligence techniques: Challenges and future directions — A review. *Concurrency and Computation: Practice and Experience*, 35(21), e7764.',
  'Cholevas, C., Angeli, E., Sereti, Z., Mavrikos, E., & Tsekouras, G. E. (2024). Anomaly detection in blockchain networks using unsupervised learning: A survey. *Algorithms*, 17(5), 201.',
  'Di Battista, G., Di Donato, V., Patrignani, M., Pizzonia, M., Roselli, V., & Tamassia, R. (2015). BitConeView: Visualization of flows in the Bitcoin transaction graph. *2015 IEEE Symposium on Visualization for Cyber Security (VizSec)*, 1–8. IEEE.',
  'Elmquist, D., Bellei, C., et al. (2023). Elliptic++: Extending Bitcoin anti-money laundering detection to multi-relational actor-transaction graphs. *IEEE International Conference on Big Data (BigData)*, IEEE.',
  'Fan, S., Fu, S., Xu, H., & Cheng, X. (2021). Al-SPSD: Anti-leakage smart Ponzi schemes detection in blockchain. *Information Processing & Management*, 58(4), 102587. Elsevier.',
  'Farrugia, S., Ellul, J., & Azzopardi, G. (2020). Detection of illicit accounts over the Ethereum blockchain. *Expert Systems with Applications*, 150, 113318. Elsevier.',
  'Haber, S., & Stornetta, W. S. (1991). How to time-stamp a digital document. *Journal of Cryptology*, 3(2), 99–111. Springer.',
  'Hassan, M. U., Rehmani, M. H., & Chen, J. (2022/2024). Anomaly detection in blockchain networks: A comprehensive survey. *IEEE Communications Surveys & Tutorials*, 25(1), 289–318. IEEE.',
  'Kalodner, H., Möser, M., Lee, K., Goldfeder, S., Plattner, M., Chator, A., & Narayanan, A. (2020). BlockSci: Design and applications of a blockchain analysis platform. *29th USENIX Security Symposium (USENIX Security 20)*, 2721–2738.',
  'Lamport, L., Shostak, R., & Pease, M. (1982). The Byzantine generals problem. *ACM Transactions on Programming Languages and Systems (TOPLAS)*, 4(3), 382–401. ACM.',
  'Li, S., Gou, G., Liu, C., et al. (2022). SIEGE: Self-supervised incremental deep graph learning for Ethereum phishing scam detection. *Proceedings of the 30th ACM International Conference on Multimedia (MM ’22)*, 1872–1880. ACM.',
  'Li, S., Liu, C., Yang, C., et al. (2022). TTAGN: Temporal transaction aggregation graph network for Ethereum phishing scams detection. *Proceedings of the ACM Web Conference 2022 (WWW ’22)*, 661–669. ACM.',
  'Li, X., Jiang, P., Chen, T., Luo, X., & Wen, Q. (2020). A survey on the security of blockchain systems. *Future Generation Computer Systems*, 107, 841–853. Elsevier.',
  'Lin, D., Wu, J., Yuan, Q., & Zheng, Z. (2020). T-EDGE: Temporal weighted multidigraph embedding for Ethereum transaction network analysis. *Frontiers in Physics*, 8, 204.',
  'Liu, F. T., Ting, K. M., & Zhou, Z. H. (2008). Isolation forest. *2008 Eighth IEEE International Conference on Data Mining (ICDM)*, 413–422. IEEE.',
  'Liu, Z., Gao, H., Lei, H., et al. (2023). Blockchain anomaly transaction detection: An overview, challenges, and open issues. *International Conference on Information Science, Communication and Computing (ICISCC)*, Springer.',
  'Liu, Z., Qian, P., Wang, X., Zhuang, Y., Qiu, L., & Wang, X. (2021). Combining graph neural networks with expert knowledge for smart contract vulnerability detection. *IEEE Transactions on Knowledge and Data Engineering (TKDE)* & *IJCAI 2021*.',
  'Lo, W. W., Kulatilleke, G. K., Sarhan, M., Layeghy, S., & Portmann, M. (2023). Inspection-L: Self-supervised GNN node embeddings for money laundering detection in Bitcoin. *Applied Intelligence*, 53, 19406–19417. Springer.',
  'Lorenz, J., Silva, M. I., Aparicio, D., Ascensão, J. T., & Bizarro, P. (2021). Machine learning methods to detect money laundering in the Bitcoin blockchain in the presence of label scarcity. *Proceedings of the First ACM International Conference on AI in Finance (ICAIF ’20)*, 1–8. ACM.',
  'Luu, L., Chu, D. H., Olickel, H., Saxena, P., & Hobor, A. (2016). Making smart contracts smarter. *Proceedings of the 2016 ACM SIGSAC Conference on Computer and Communications Security (CCS ’16)*, 254–269. ACM.',
  'Mazorra, B., Adan, V., & Daza, V. (2022). Do not rug on me: Zero-dimensional topological and machine learning detection of Uniswap V2 rug pulls. *Mathematics*, 10(6), 949.',
  'Meiklejohn, S., Pomarole, M., Jordan, G., Levchenko, K., McCoy, D., Voelker, G. M., & Savage, S. (2013). A fistful of Bitcoins: Characterizing payments among men with no names. *Proceedings of the 2013 ACM Internet Measurement Conference (IMC ’13)*, 127–140. ACM.',
  'Merkle, R. C. (1987). A digital signature based on a conventional encryption function. *Advances in Cryptology — CRYPTO ’87*, LNCS 293, 369–378. Springer.',
  'Monamo, P., Marivate, V., & Twala, B. (2016). Unsupervised learning for robust Bitcoin fraud detection. *2016 Information Security for South Africa (ISSA)*, 129–134. IEEE.',
  'Monamo, P., Marivate, V., & Twala, B. (2016b). A multifaceted approach to Bitcoin fraud detection: Global and local outliers. *2016 15th IEEE International Conference on Machine Learning and Applications (ICMLA)*, 188–194. IEEE.',
  'Mounnan, O., Manad, O., Boubchir, L., et al. (2024). A review on deep anomaly detection in blockchain. *Blockchain: Research and Applications*, Elsevier.',
  'Nakamoto, S. (2008). *Bitcoin: A peer-to-peer electronic cash system*. Whitepaper.',
  'Narayanan, A., Bonneau, J., Felten, E., Miller, A., & Goldfeder, S. (2016). *Bitcoin and Cryptocurrency Technologies: A Comprehensive Introduction*. Princeton University Press.',
  'Pareja, A., Domeniconi, G., Chen, J., Ma, T., Suzumura, T., Kanezashi, H., Kaler, T., Schardl, T., & Leiserson, C. (2020). EvolveGCN: Evolving graph convolutional networks for dynamic graphs. *Proceedings of the AAAI Conference on Artificial Intelligence*, 34(4), 5363–5370.',
  'Pham, T., & Lee, S. (2016). Anomaly detection in the Bitcoin system: A network perspective. *arXiv preprint arXiv:1611.03942*.',
  'Pham, T., & Lee, S. (2016b). Anomaly detection in Bitcoin network using unsupervised learning methods. *arXiv preprint arXiv:1611.03941*.',
  'Qian, P., Liu, Z., He, Q., Zimmermann, R., & Wang, X. (2020). Towards automated reentrancy detection for smart contracts based on sequential models. *IEEE Access*, 8, 19685–19695. IEEE.',
  'Qin, K., Zhou, L., Livshits, B., & Gervais, A. (2021). Attacking the DeFi ecosystem with flash loans for fun and profit. *Financial Cryptography and Data Security (FC 2021)*, LNCS 12674, 3–32. Springer.',
  'Reid, F., & Harrigan, M. (2013). An analysis of anonymity in the Bitcoin system. In *Security and Privacy in Social Networks* (pp. 197–223). Springer.',
  'Ron, D., & Shamir, A. (2013). Quantitative analysis of the full Bitcoin transaction graph. *Financial Cryptography and Data Security (FC 2013)*, LNCS 7859, 6–24. Springer.',
  'Sayadi, S., Rejeb, S. B., & Choukair, Z. (2019). Anomaly detection model over blockchain electronic transactions. *2019 15th International Wireless Communications & Mobile Computing Conference (IWCMC)*, 895–900. IEEE.',
  'Scicchitano, F., Liguori, A., Guarascio, M., Ritacco, E., & Manco, G. (2020). A deep learning approach for detecting security attacks on blockchain. *ITASEC 2020 / CEUR Workshop Proceedings*.',
  'Shamsi, K., Victor, F., Kantarcioglu, M., Gel, Y. R., & Akcora, C. G. (2022). Chartalist: Labeled graph datasets for UTXO and account-based blockchains. *Advances in Neural Information Processing Systems (NeurIPS 2022)*, 35, 34926–34939.',
  'Vassallo, D., Vella, V., & Ellul, J. (2021). Application of gradient boosting algorithms for anti-money laundering in cryptocurrencies. *SN Computer Science*, 2(3), 143. Springer.',
  'Weber, M., Domeniconi, G., Chen, J., Weidele, D. K. I., Bellei, C., Robinson, T., & Leiserson, C. E. (2019). Anti-money laundering in Bitcoin: Experimenting with graph convolutional networks for financial forensics. *KDD ’19 Workshop on Anomaly Detection in Finance*.',
  'Wood, G. (2014). Ethereum: A secure decentralised generalised transaction ledger. *Ethereum Project Yellow Paper*, 151, 1–32.',
  'Wu, J., Yuan, Q., Lin, D., You, W., Chen, W., Chen, C., & Zheng, Z. (2020). Who are the phishers? Phishing scam detection on Ethereum via network embedding. *IEEE Transactions on Systems, Man, and Cybernetics: Systems*, 52(2), 1156–1166. IEEE.',
  'Xie, M., Chen, W., Luo, X., et al. (2023). DeFort: Automated detection of price manipulation attacks in decentralized finance. *Proceedings of ACM ISSTA / IEEE TSE*.',
  'Xu, J., & Livshits, B. (2019). The anatomy of a cryptocurrency pump-and-dump scheme. *28th USENIX Security Symposium (USENIX Security 19)*, 1609–1625.',
  'Yin, H. H. S., Langenheldt, K., Harlev, M., Mukkamala, R. R., & Vatrapu, R. (2019). Regulating cryptocurrencies: A supervised machine learning approach to de-anonymizing the Bitcoin blockchain. *Journal of Management Information Systems*, 36(1), 37–73.',
  'Yu, T., Wu, J., & Zheng, Z. (2022). Heterogeneous graph transformer for Ethereum fraud detection. *IEEE Transactions on Information Forensics and Security (TIFS)*, IEEE.',
  'Yuan, Q., Huang, B., Zhang, J., Wu, J., Zhang, H., & Zhang, X. (2020). Detecting phishing scams on Ethereum based on transaction records. *2020 IEEE International Symposium on Circuits and Systems (ISCAS)*, 1–5. IEEE.',
  'Zheng, Z., Xie, S., Dai, H. N., Chen, W., Chen, X., Weng, J., & Imran, M. (2020). An overview on smart contracts: Challenges, advances and platforms / XBlock-ETH. *IEEE Open Journal of the Computer Society*, IEEE.',
  'Zheng, Z., Xie, S., Dai, H. N., Chen, X., & Wang, H. (2018). Blockchain challenges and opportunities: A survey. *International Journal of Web and Grid Services*, 14(4), 352–375.',
  'Zhuang, Y., Liu, Z., Qian, P., Liu, Q., Wang, X., & He, Q. (2020). Smart contract vulnerability detection using graph neural networks. *Proceedings of the 29th International Joint Conference on Artificial Intelligence (IJCAI 2020)*, 3283–3290.',
];
