import type { BookSection } from './bookTypes';

export const WORKBOOK_PART_2: Record<number, BookSection[]> = {
  6: [
    {
      id: 'ch6-s9',
      heading: '6.9 Deep-Dive Workbook: Scaling, Skewed Distributions & Ensemble Anomaly Consensus',
      subsections: [
        {
          heading: 'Why Log Transformation Unlocks Hidden Patterns in Crypto Transaction Values',
          body: `Imagine plotting 1,000 normal Bitcoin payments on one horizontal ruler from **$1 to $10,000,000**:
* 990 everyday payments ($10, $45, $300, $1,200) cram helplessly onto the tiny first **0.01%** millimeter on the far left edge!
* A handful of institutional exchange settlements sit miles away on the right!

When beginners pass raw dollar values straight into k-Means or One-Class SVM, Euclidean distances obsess solely over billionaire whales while treating $10 and $1,000 phishing steals as practically identical (\`0.0001\` apart)!

**The Simple Solution: \`log(1 + Amount)\`!**
* \`$10\` → $\\ln(11) \\approx \\mathbf{2.40}$
* \`$1,000\` → $\\ln(1001) \\approx \\mathbf{6.91}$
* \`$10,000,000\` → $\\ln(10000001) \\approx \\mathbf{16.12}$
Look at that magic transformation: taking natural logs stretches everyday retail commerce smoothly across units \`2\` to \`7\` while compressing giant whales gracefully—giving Z-Score, LOF, Isolation Forest, and Autoencoders clean, readable geometry!`,
        },
        {
          heading: 'Building a 3-Detector Consensus Rule for Zero-Label Production Days',
          body: `When launching defenses on a brand-new Layer-2 blockchain before any fraud dataset exists, never trust a single unsupervised score blindly! Instead, combine three mathematically diverse Chapter 6 detectors via **Rank Averaging**:
1. **Robust IQR Statistical Filter:** Catches blatant single-column spikes (e.g., 50× urgent gas bids or dust floods).
2. **Isolation Forest (Tree Partitioning):** Isolates sparse weird *combinations* across 10+ scaled features cleanly.
3. **Local Outlier Factor (Density Ratio):** Catches subtle wallets behaving strangely relative to their immediate local peer cluster.
Ranking every transaction from \`0.00\` to \`1.00\` per detector and averaging the three percentile ranks slashes false positives dramatically while keeping high sensitivity to novel zero-day exploits!`,
        },
      ],
    },
  ],
  7: [
    {
      id: 'ch7-s9',
      heading: '7.9 Deep-Dive Workbook: Hyperparameter Tuning & Concept Drift Monitoring',
      subsections: [
        {
          heading: 'Why a Model Trained in January Quietly Decays by October (Concept Drift)',
          body: `Even if your XGBoost model achieves an impressive **0.82 F1-Score** in January, leaving it untouched for nine months invites silent failure—a real-world phenomenon documented clearly in the **Elliptic** benchmark after Bitcoin’s 2017–2018 shutdown of major darknet markets!

**Concept Drift** occurs for two reasons in adversarial finance:
1. **Sudden Market Shifts:** When bull markets boom or network transaction fees jump 10× during an airdrop craze, your old static threshold (\`fee > $25 = urgent evasion\`) suddenly misflags half of Ethereum!
2. **Adversarial Evasion:** Once criminals notice exchanges blocking 1-hop mixer withdrawals, they deliberately add 3 extra decoy wallet hops and wait 48 hours before cashing out!

**How Professional Teams Fight Drift:**
* Normalize monetary features relative to the **rolling 7-day block median** rather than raw frozen USD cutoffs.
* Monitor **Feature Population Stability Index (PSI)** weekly to spot distribution shifts *before* fraud slips past.
* Retrain supervised ensembles monthly on rolling recent chronological windows combined with human analyst feedback loops.`,
        },
        {
          heading: 'Beginner Hyperparameter Cheat-Sheet for Random Forest & XGBoost on Fraud Data',
          body: `Instead of tuning 30 cryptic knobs randomly, focus strictly on these four high-impact parameters:
1. **\`n_estimators = 300–500\`:** More trees stabilize probability rankings nicely without hurting generalization (use Early Stopping inside XGBoost!).
2. **\`max_depth = 4–6\` (XGBoost) or \`8–14\` (Random Forest):** Shallow trees prevent memorizing quirky single historical thief IDs (**overfitting**).
3. **\`scale_pos_weight = (N_normal / N_illicit)\`:** Crucial inside XGBoost when fraud represents under 5% of training examples!
4. **\`learning_rate = 0.03–0.05\`:** Small steady boosting steps yield smoother, better-calibrated fraud risk probabilities than aggressive \`0.3\` leaps.`,
        },
      ],
    },
  ],
  8: [
    {
      id: 'ch8-s9',
      heading: '8.9 Deep-Dive Workbook: Designing & Debugging Deep Autoencoders Without Tears',
      subsections: [
        {
          heading: 'The "Hourglass" Architecture Walkthrough (16 → 8 → 4 → 8 → 16)',
          body: `Suppose your blockchain table has **16 standardized behavioral features** per wallet. Let us walk layer by layer through a clean beginner **Autoencoder**:
* **Input Layer (\`16\` neurons):** Receives standardized wallet stats (\`Z-scores\` of amount, fee, lifespan, degree, change ratio, etc.).
* **Encoder Hidden Layer (\`8\` neurons, ReLU):** Learns 8 compact summary patterns (for example: *"Routine Retail Saver Profile"* vs. *"High-Frequency Arbitrage Bot"*).
* **Latent Bottleneck Layer (\`4\` neurons):** Forces the network to summarize an entire wallet’s habits using *just 4 compressed numbers*! Because capacity is tight, the network cannot memorize messy one-off fraud exceptions—it learns only the healthy mainstream "grammar" of normal commerce!
* **Decoder Mirror (\`8\` → \`16\` neurons, Linear Output):** Reconstructs all 16 original standardized features strictly from those 4 compressed bottleneck numbers!
* **Scoring Rule:** Measure Mean Squared Error across the 16 outputs. Compute the **98th percentile MSE** on clean validation wallets (say, $\\tau = 0.42$). In production, any transaction scoring **MSE $> 0.42$** triggers inspection!`,
        },
        {
          heading: 'Three Common Beginner Mistakes When Training Neural Anomaly Detectors',
          body: `1. **Forgetting Feature Standardization:** Feeding unscaled features (\`gas_used = 210,000\` alongside \`change_ratio = 0.5\`) makes Mean Squared Error obsess 99.99% over \`gas_used\` while completely ignoring \`change_ratio\`! Always apply \`StandardScaler\` or \`MinMaxScaler\` **fit strictly on training data**.
2. **Using ReLU on the Final Autoencoder Output Layer:** Remember Z-scores span both *negative* (\`-2.1\`) and *positive* (\`+2.4\`) numbers! Because ReLU clamps all negative outputs to \`0.0\`, putting ReLU on the very last decoder layer makes it mathematically impossible to reconstruct below-average features—use **Linear** output activation instead!
3. **Training on Uncleaned Dirty Data With Huge Bottlenecks:** If your Autoencoder bottleneck has \`32\` neurons for \`16\` inputs, it learns the trivial identity copy function (\`output = input\`) with zero error even on hacks! Always squeeze the bottleneck well below input dimension (**≤ 25–35% of input width**).`,
        },
      ],
    },
  ],
  9: [
    {
      id: 'ch9-s9',
      heading: '9.9 Deep-Dive Workbook: Mapping Real Blockchain Forensics Into PyTorch Geometric',
      subsections: [
        {
          heading: 'Translating Paper Equations Into Clear Mental Steps for PyTorch Geometric',
          body: `When undergraduates move from reading Chapter 9’s papers (Weber et al., 2019; Alarab et al., 2020; Li et al., 2022) to running code in **PyTorch Geometric (PyG)** or **DGL**, one clean mental map bridges every library term directly to our book’s concepts:

* **\`data.x\` (Shape \`[Num_Nodes, Num_Features]\`):** Simply our Chapter 5 **Node Feature Matrix $X$** (for Elliptic: \`[203769, 166]\` floating-point matrix).
* **\`data.edge_index\` (Shape \`[2, Num_Edges]\`):** Two integer rows listing every payment link cleanly: Row 0 holds all **Sender Node IDs**, Row 1 holds all **Receiver Node IDs**!
* **\`data.edge_attr\` (Optional Edge Matrix):** Stores timestamp, ETH/BTC amount, and fee per transfer so **GAT / TTAGN / T-EDGE** models know *how big* and *when* each transfer occurred!
* **\`GCNConv(166, 128)\` + \`ReLU\` + \`Dropout(0.3)\` + \`GCNConv(128, 2)\`:** Literally executes **Equation 9.1** across every node and edge in parallel on GPU—aggregating 1-hop neighbors in Layer 1 and 2-hop neighborhoods in Layer 2!

Notice how **Skip-GCN** simply concatenates the node’s raw untouched \`data.x\` vector alongside the final GNN output before the linear classifier—solving over-smoothing and heterophily dilution in just two lines of code!`,
        },
        {
          heading: 'Why Combining GNN Embeddings + XGBoost Often Wins Real Benchmarks',
          body: `In competitive financial forensics benchmarks, pure end-to-end GNNs occasionally lag behind Gradient-Boosted Decision Trees on sharp threshold rules (*"If \`fee > 95 sat/vB\` AND \`lifespan < 120s\` → high risk"*). By extracting learned **64-dimensional GNN neighborhood embeddings**, appending them onto the wallet’s **raw tabular features**, and feeding both into **XGBoost + TreeSHAP**, engineers capture **both** smooth multi-hop topology *and* razor-sharp non-linear tree splits!`,
        },
      ],
    },
  ],
  10: [
    {
      id: 'ch10-s9',
      heading: '10.9 Deep-Dive Workbook: Auditing Prompts, Federated Privacy & Future Career Pathways',
      subsections: [
        {
          heading: 'How Federated Learning Enables Global Banks & Exchanges to Share Threat Intelligence Privately',
          body: `Think of an everyday dilemma facing ten competing crypto exchanges (**Exchange A through Exchange J**):
* Phishing gangs hit Exchange A on Monday, learn from mistakes, and attack Exchange B on Wednesday.
* Exchange A wants to warn everyone, yet privacy laws (GDPR) and commercial secrecy forbid uploading raw customer transaction tables onto one central server!

**Federated Anomaly Detection** resolves that paradox brilliantly:
1. A central coordinator broadcasts a shared starter **GNN/Autoencoder model** to all ten exchanges.
2. Each exchange trains the model **locally behind its own firewall** on its own private fraud alerts—raw user data **never leaves the building**!
3. Exchanges upload **only mathematical weight updates (encrypted gradients)** back to the coordinator, which averages them via **FedAvg** into a stronger global AI guardian distributed back to all members!`,
        },
        {
          heading: 'Frequently Asked Questions From Students Starting a Career in Blockchain Security',
          body: `1. **Do I need a PhD or expensive GPUs to start researching blockchain anomaly detection?** No! Dozens of top-cited IEEE and ACM papers used free Google Colab notebooks, \`scikit-learn\`, \`XGBoost\`, and public \`Elliptic\` / \`BitcoinHeist\` CSV files!
2. **Which programming skills matter most on Day 1?** Clean Python (\`pandas\`, \`numpy\`, \`scikit-learn\`), basic SQL/graph thinking (\`NetworkX\` / \`PyTorch Geometric\`), and strong discipline against **temporal leakage** and misleading accuracy metrics!
3. **How do I practice ethically and legally?** Analyze exclusively **public blockchain data** and open benchmark datasets for defensive monitoring and research. Never test exploit payloads against live mainnet smart contracts; use local forked sandboxes (**Hardhat / Foundry**) or authorized bug-bounty programs (**Immunefi**).`,
        },
      ],
    },
  ],
};
