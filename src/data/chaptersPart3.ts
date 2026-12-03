import { BOOK_IMAGES, type BookChapter } from './bookTypes';

export const CHAPTERS_PART_3: BookChapter[] = [
  {
    chapterNumber: 6,
    partLabel: 'Part III · Machine Learning & AI Guardians',
    title: 'Chapter 6: Statistical Baselines and Classical Unsupervised Anomaly Detection',
    subtitle: 'Catching brand-new fraud without training labels using Benford’s Law, Local Outlier Factor, Isolation Forests, and One-Class SVMs.',
    learningObjectives: [
      'Understand Positive-Unlabeled (PU) label scarcity and why unsupervised AI is essential for zero-day blockchain attacks.',
      'Apply Benford’s First-Digit Law and Interquartile Range (IQR) to spot unnatural financial distributions.',
      'Contrast global centroid clustering (k-Means / Trimmed k-Means) with local density scoring (LOF).',
      'Explain Isolation Forest’s core insight—anomalies are few and different, so random trees isolate them in very few cuts.',
    ],
    analogyIntro: `Imagine you are hired as a security guard at an international airport—on your very first day, nobody gives you a photo album of "bad guys." You have **zero labeled criminal examples**. Yet within an hour, you easily spot someone who looks out of place: everyone else walks calmly with one rolling suitcase toward Gate 4, while one person sprints sideways carrying six mismatched cardboard boxes at 2:00 AM!

That is **Unsupervised Anomaly Detection**. You do not need to know *what* a new hack looks like in advance. You simply learn what normal traffic looks like and flag anything that stands conspicuously alone. In blockchain forensics, criminals invent fresh scams every week—making unsupervised guardians our vital first line of defense (Cholevas et al., 2024).`,
    sections: [
      {
        id: 'ch6-s1',
        heading: '6.1 Why Labels Are Scarce: The Positive-Unlabeled (PU) Challenge',
        subsections: [
          {
            heading: 'Unconfirmed Fraud in the Wild',
            body: `In real blockchains like Elliptic or Ethereum, fewer than 1% of addresses carry verified "scam" or "illicit" labels, while >90% are **unlabeled**—meaning they contain mostly normal users mixed with undiscovered criminals! Unsupervised detectors train purely on raw behavioral features without needing ` + '`y_true`' + ` labels.`,
          },
        ],
      },
      {
        id: 'ch6-s2',
        heading: '6.2 Z-Score, Interquartile Range (IQR), and Benford’s Law',
        subsections: [
          {
            heading: 'Simple Mathematical Guardrails',
            body: `* **IQR Rule:** Flag values outside $[Q_1 - 1.5 \\cdot \\text{IQR},\\; Q_3 + 1.5 \\cdot \\text{IQR}]$, which resists distortion from extreme whale outliers far better than mean/std Z-scores.
* **Benford’s Law:** In genuine organic economies, roughly **30.1%** of transaction amounts start with leading digit \`1\`, **17.6%** start with \`2\`, down to **4.6%** starting with \`9\`. Bots executing repetitive fixed-amount wash trading violate Benford’s curve immediately!`,
          },
        ],
      },
      {
        id: 'ch6-s3',
        heading: '6.3 Distance & Density: k-Means, Trimmed k-Means, and Local Outlier Factor',
        subsections: [
          {
            heading: 'From Global Crowds to Local Neighborhoods',
            body: `* **Trimmed k-Means:** Standard k-Means centroids get pulled toward giant whale transactions; Monamo et al. (2016) trimmed the most distant α% points so centroids stay centered on genuine normal traffic.
* **Local Outlier Factor (LOF):** Instead of measuring distance from the global center, LOF compares how crowded a point’s 20 nearest neighbors are against its own local density—catching subtle anomalies hiding near legitimate clusters (Pham & Lee, 2016b).`,
          },
        ],
      },
      {
        id: 'ch6-s4',
        heading: '6.4 Isolation Forest: Why Anomalies Are Easier to Isolate',
        subsections: [
          {
            heading: 'Random Slicing Intuition',
            body: `Introduced by Liu, Ting, and Zhou (2008), **Isolation Forest** builds hundreds of random decision trees by picking a random feature and a random split threshold. A normal transaction sitting inside a dense crowd takes **many cuts** (deep tree path $h(x)$) to isolate alone in a leaf. An anomalous transaction sitting far away on the edge gets isolated in **just 1 or 2 cuts** (short path $h(x)$)!`,
          },
        ],
      },
      {
        id: 'ch6-s5',
        heading: '6.5 One-Class Support Vector Machines (OC-SVM)',
        subsections: [
          {
            heading: 'Drawing a Tight Fence Around Normalcy',
            body: `**One-Class SVM** maps normal transactions into a high-dimensional space and draws the tightest boundary separating normal clusters from the origin. Any future transaction landing outside that fence triggers an anomaly alert (Sayadi et al., 2019).`,
          },
        ],
      },
    ],
    graphics: [
      {
        id: 'fig-6-1-img',
        imagePath: BOOK_IMAGES.isolationForest,
        caption: 'Figure 6.1: Isolation Forest Random Grid Partitioning (Left) and Autoencoder Neural Bottleneck (Right)',
        walkthrough: [
          'On the left, dense normal grey transactions require many vertical and horizontal cuts before being isolated individually.',
          'The lone terracotta anomaly in the upper right is separated cleanly after just 2 cuts—yielding a short path length and high anomaly score.',
          'On the right, an Autoencoder compresses inputs through a narrow latent space; normal points reconstruct accurately while anomalies produce high error.',
        ],
      },
    ],
    diagrams: [],
    equations: [
      {
        id: 'eq-6-1',
        label: 'Equation 6.1: Benford’s First-Digit Probability Law',
        latex: 'P(d) = \\log_{10}\\left(1 + \\frac{1}{d}\\right), \\quad d \\in \\{1, 2, \\dots, 9\\}',
        plainEnglish: 'Predicts the natural frequency of leading digit d in honest financial ledgers.',
        numericalExample: [
          'For d = 1: P(1) = log₁₀(1 + 1/1) = log₁₀(2) ≈ 0.301 (30.1%).',
          'For d = 9: P(9) = log₁₀(1 + 1/9) = log₁₀(1.111) ≈ 0.046 (4.6%).',
        ],
        omml: [
          { type: 'run', text: 'P' },
          { type: 'parens', inner: [{ type: 'run', text: 'd' }] },
          { type: 'run', text: ' = log₁₀' },
          {
            type: 'parens',
            inner: [
              { type: 'run', text: '1 + ' },
              { type: 'frac', num: [{ type: 'run', text: '1' }], den: [{ type: 'run', text: 'd' }] },
            ],
          },
        ],
      },
      {
        id: 'eq-6-2',
        label: 'Equation 6.2: Isolation Forest Anomaly Score',
        latex: 's(x, n) = 2^{-\\frac{E(h(x))}{c(n)}}',
        plainEnglish: 'Converts average tree path length E(h(x)) into an anomaly score between 0 and 1. As E(h(x)) approaches 0 (very few cuts!), s approaches 1.0 (definite anomaly).',
        numericalExample: [
          'Suppose average expected normal path length c(n) = 10.0.',
          'Normal transaction needs E(h(x)) = 10.0 cuts → s = 2^(-10/10) = 2^(-1) = 0.50 (normal).',
          'Outlier needs only E(h(x)) = 2.0 cuts → s = 2^(-2/10) = 2^(-0.2) ≈ 0.87 (strong anomaly!).',
        ],
        omml: [
          { type: 'run', text: 's' },
          { type: 'parens', inner: [{ type: 'run', text: 'x, n' }] },
          { type: 'run', text: ' = ' },
          {
            type: 'sup',
            base: [{ type: 'run', text: '2' }],
            sup: [
              { type: 'run', text: '−' },
              {
                type: 'frac',
                num: [{ type: 'run', text: 'E' }, { type: 'parens', inner: [{ type: 'run', text: 'h(x)' }] }],
                den: [{ type: 'run', text: 'c(n)' }],
              },
            ],
          },
        ],
      },
    ],
    paperSummaries: [
      {
        citation: 'Pham, T., & Lee, S. (2016b)',
        title: 'Anomaly Detection in Bitcoin Network Using Unsupervised Learning',
        venue: 'arXiv Preprint',
        problem: 'Detecting Bitcoin theft accounts when labeled criminal datasets did not yet exist.',
        method: 'Compared k-Means, Local Outlier Factor (LOF), and Unsupervised SVM on graph features.',
        results: 'Proved LOF’s local density scoring catches thefts invisible to global average metrics.',
      },
      {
        citation: 'Monamo, P., Marivate, V., & Twala, B. (2016)',
        title: 'Unsupervised Learning for Robust Bitcoin Fraud Detection',
        venue: 'IEEE ISSA 2016',
        problem: 'Extreme Bitcoin whale transactions distort classical k-Means clusters.',
        method: 'Applied Trimmed k-Means to isolate extreme points prior to centroid updates.',
        results: 'Successfully flagged 5+ real historical Bitcoin heist addresses with zero training labels.',
      },
    ],
    caseStudy: {
      title: 'Case Study: Catching Early Bitcoin Heists Without Any Labels',
      narrative: `In 2016, before the Elliptic dataset existed, Pham & Lee and Monamo et al. extracted simple node statistics (in-degree, out-degree, average transfer amount, active lifespan) across millions of Bitcoin addresses and ran **Trimmed k-Means** and **Local Outlier Factor**. Even with zero historical labels, addresses linked to the Mt. Gox and Linode thefts popped straight into the top 1% outlier tail due to abnormal burst degree and rapid balance sweeps.`,
    },
    takeaways: [
      'Unsupervised models thrive under Positive-Unlabeled (PU) label scarcity and zero-day hacks.',
      'Isolation Forest assigns high scores (near 1.0) to points isolated near tree roots in very few random cuts.',
      'Benford’s Law and IQR provide fast, interpretable statistical sanity checks before deploying deep models.',
    ],
    reviewQuestions: [
      {
        number: 1,
        question: 'In Isolation Forest, if a transaction has expected path length E(h(x)) = 1.0 while c(n) = 12.0, is it likely normal or anomalous?',
        answer: 'Anomalous! s(x, n) = 2^(-1/12) ≈ 0.944, which is very close to 1.0 because it took almost no splits to isolate.',
      },
      {
        number: 2,
        question: 'Why does Trimmed k-Means outperform standard k-Means on cryptocurrency balances?',
        answer: 'Cryptocurrency wealth follows a heavy-tailed power law where giant exchange cold wallets skew standard k-Means centroids; trimming extreme points preserves clean normal clusters.',
      },
    ],
    references: [
      'Cholevas, C., et al. (2024). Anomaly detection in blockchain networks using unsupervised learning: A survey. Algorithms.',
      'Liu, F. T., Ting, K. M., & Zhou, Z. H. (2008). Isolation forest. IEEE ICDM 2008.',
      'Monamo, P., Marivate, V., & Twala, B. (2016). Unsupervised learning for robust Bitcoin fraud detection. IEEE ISSA.',
      'Pham, T., & Lee, S. (2016b). Anomaly detection in Bitcoin network using unsupervised learning methods.',
    ],
  },
  {
    chapterNumber: 7,
    partLabel: 'Part III · Machine Learning & AI Guardians',
    title: 'Chapter 7: Supervised Learning and Ensemble Guardians',
    subtitle: 'Training Logistic Regression, Random Forests, and XGBoost on labeled ledgers, conquering 98:2 class imbalance, and explaining AI alerts.',
    learningObjectives: [
      'Contrast unsupervised anomaly detection with supervised binary classification when historical labels are available.',
      'Explain why Random Forests and XGBoost achieve top-tier performance on tabular datasets like Elliptic.',
      'Master imbalance remedies (SMOTE, Class Weighting, Focal Loss) and learn why raw Accuracy is a dangerous trap.',
      'Interpret Precision, Recall, F1-Score, PR-AUC, and Explainable AI (SHAP) attributions.',
    ],
    analogyIntro: `Suppose one rookie detective tries to judge whether a bank check is forged by checking a single rule: *"Is it over $10,000?"* They will make lots of mistakes. Now suppose you assemble a **jury of 200 independent detectives** (**a Random Forest**), where each detective inspects a slightly different subset of clues (fee rate, time of day, neighbor links, input count) and votes *Licit* or *Illicit*. Even better, imagine a relay team (**XGBoost**) where Detective #2 specifically studies every mistake Detective #1 made!

Once labeled datasets like **Elliptic** arrived, supervised ensemble trees became one of the strongest weapons in financial forensics—often matching or beating far heavier neural networks on structured ledger tables (Weber et al., 2019; Farrugia et al., 2020).`,
    sections: [
      {
        id: 'ch7-s1',
        heading: '7.1 Logistic Regression and Decision Trees for Interpretable Forensics',
        subsections: [
          {
            heading: 'Linear Weights vs. Rule Flowcharts',
            body: `**Logistic Regression** multiplies each transaction feature by a learned weight and passes the sum through the **Sigmoid function** $\\sigma(z)$ to output a clean probability between ` + '`0%`' + ` and ` + '`100%`' + `. **Decision Trees** instead ask sequential yes/no threshold questions (like *"Is change_ratio > 0.92?"*) chosen to minimize **Gini Impurity**.`,
          },
        ],
      },
      {
        id: 'ch7-s2',
        heading: '7.2 Random Forests and XGBoost on the Elliptic Bitcoin Dataset',
        subsections: [
          {
            heading: 'Bagging vs. Gradient Boosting',
            body: `* **Random Forest (Bagging):** Trains hundreds of diverse trees in parallel on random subsets of rows and features and averages their votes—cutting overfitting dramatically.
* **XGBoost / LightGBM (Gradient Boosting):** Trains trees sequentially so each new tree corrects the residual prediction errors of all earlier trees—winning benchmarks on Ethereum illicit account detection (Farrugia et al., 2020) and Elliptic AML (Vassallo et al., 2021).`,
          },
        ],
      },
      {
        id: 'ch7-s3',
        heading: '7.3 Handling Extreme Class Imbalance: SMOTE, Focal Loss, and Cost Weighting',
        subsections: [
          {
            heading: 'Don’t Let the 98% Majority Silence the 2% Fraud',
            body: `If 98% of transactions are normal and 2% are illicit, a lazy model that predicts *"Normal"* every single time scores **98% accuracy** while catching **0% of criminals**! Researchers fight imbalance using **Cost-Sensitive Weighting** (penalizing missed fraud 50x heavier), **SMOTE** (interpolating synthetic minority samples), and **Focal Loss** (down-weighting easy normal examples so training focuses on hard borderline cases; Lorenz et al., 2021).`,
          },
        ],
      },
      {
        id: 'ch7-s4',
        heading: '7.4 Evaluation Metrics That Actually Matter: Why Accuracy Lies',
        subsections: [
          {
            heading: 'Precision, Recall, F1, and PR-AUC',
            body: `* **Precision:** Out of all alerts flagged by our AI, what fraction were *actually* criminal? (High precision stops investigators drowning in false alarms.)
* **Recall (Detection Rate):** Out of all real crimes on the chain, what fraction did our AI catch?
* **F1-Score & PR-AUC:** The harmonic balance between Precision and Recall—the gold standard on imbalanced blockchains.`,
          },
        ],
      },
      {
        id: 'ch7-s5',
        heading: '7.5 Explainable AI (SHAP and LIME) for Regulatory Compliance',
        subsections: [
          {
            heading: 'Why Judges and Compliance Officers Demand Reasons',
            body: `An exchange cannot freeze a customer’s $2M account simply because *"a black-box model output 0.91."* Tools like **SHAP (SHapley Additive exPlanations)** allocate exact credit to every feature—producing an auditable explanation: *"+0.42 risk from 1-hop tainted neighbor, +0.31 risk from 98% peel-chain ratio."*`,
          },
        ],
      },
    ],
    graphics: [],
    diagrams: [],
    equations: [
      {
        id: 'eq-7-1',
        label: 'Equation 7.1: Logistic Regression Sigmoid Probability',
        latex: '\\sigma(z) = \\frac{1}{1 + e^{-z}}, \\quad z = \\mathbf{w}^\\top \\mathbf{x} + b',
        plainEnglish: 'Squashes any real-valued weighted feature score z smoothly into an illicit probability between 0 and 1.',
        numericalExample: [
          'If z = 0 → σ(0) = 1 / (1 + 1) = 0.50 (50% uncertain).',
          'If z = +3 → σ(3) = 1 / (1 + e^(-3)) ≈ 1 / 1.0498 ≈ 0.953 (95.3% likely illicit).',
        ],
        omml: [
          { type: 'run', text: 'σ' },
          { type: 'parens', inner: [{ type: 'run', text: 'z' }] },
          { type: 'run', text: ' = ' },
          {
            type: 'frac',
            num: [{ type: 'run', text: '1' }],
            den: [
              { type: 'run', text: '1 + ' },
              { type: 'sup', base: [{ type: 'run', text: 'e' }], sup: [{ type: 'run', text: '−z' }] },
            ],
          },
        ],
      },
      {
        id: 'eq-7-2',
        label: 'Equation 7.2: Precision, Recall, and F1-Score',
        latex: 'F_1 = \\frac{2 \\cdot \\text{Precision} \\cdot \\text{Recall}}{\\text{Precision} + \\text{Recall}}',
        plainEnglish: 'The harmonic mean of Precision and Recall. If either Precision or Recall collapses to 0, F1 drops to 0 immediately.',
        numericalExample: [
          'Suppose model flags 25 alerts: 20 are truly illicit (TP=20, FP=5) and misses 5 real crimes (FN=5).',
          'Precision = 20 / (20 + 5) = 0.80. Recall = 20 / (20 + 5) = 0.80. F1 = (2 × 0.80 × 0.80) / (0.80 + 0.80) = 0.80.',
        ],
        omml: [
          { type: 'sub', base: [{ type: 'run', text: 'F' }], sub: [{ type: 'run', text: '1' }] },
          { type: 'run', text: ' = ' },
          {
            type: 'frac',
            num: [{ type: 'run', text: '2 · Precision · Recall' }],
            den: [{ type: 'run', text: 'Precision + Recall' }],
          },
        ],
      },
    ],
    paperSummaries: [
      {
        citation: 'Farrugia, S., Ellul, J., & Azzopardi, G. (2020)',
        title: 'Detection of Illicit Accounts over the Ethereum Blockchain',
        venue: 'Expert Systems with Applications (Elsevier)',
        problem: 'Identifying scam/illicit Ethereum EOAs quickly using account history.',
        method: 'Engineered 42 account-level timing, balance, and ERC-20 features fed into XGBoost.',
        results: 'Achieved 96.3% accuracy and 0.99 AUC across 4,681 labeled Ethereum accounts.',
      },
      {
        citation: 'Alarab, I., Prakoonwit, S., & Nacer, M. I. (2020b)',
        title: 'Comparative Analysis Using Supervised Learning Methods for AML in Bitcoin',
        venue: 'ACM ICMLT 2020',
        problem: 'Benchmarking tree ensembles against deep models under Elliptic’s 2% illicit class ratio.',
        method: 'Evaluated Random Forest, ExtraTrees, AdaBoost, and voting ensembles.',
        results: 'Confirmed ensemble trees with neighbor features achieve top F1 without heavy GPU cost.',
      },
    ],
    caseStudy: {
      title: 'Case Study: Temporal Drift on Elliptic (Why Random Forest Beats Static Splits)',
      narrative: `In Weber et al. (2019), researchers split the Elliptic Bitcoin dataset chronologically: time steps 1–34 for training and time steps 35–49 for testing. While **Random Forest** achieved ~0.79 illicit F1 across the full test span, **every model dropped sharply at step 43** when a real darknet market shut down and launderers suddenly changed their UTXO splitting habits! That landmark finding taught the research community that models must be retrained continuously or adapted temporally.`,
    },
    takeaways: [
      'Never rely on raw Accuracy when fraud represents <5% of transactions; evaluate with Precision, Recall, F1, and PR-AUC.',
      'Random Forests and XGBoost excel on engineered tabular blockchain features.',
      'SHAP turns black-box predictions into court-ready, auditable risk explanations.',
    ],
    reviewQuestions: [
      {
        number: 1,
        question: 'A model predicts "Normal" for all 1,000 transactions when 20 are actually fraud. Compute its Accuracy and its Recall.',
        answer: 'Accuracy = 980 / 1000 = 98.0%, yet Recall = 0 / 20 = 0.0% — proving why raw Accuracy lies on imbalanced fraud data!',
      },
      {
        number: 2,
        question: 'Compute F1-Score if Precision = 0.90 and Recall = 0.60.',
        answer: 'F1 = (2 × 0.90 × 0.60) / (0.90 + 0.60) = 1.08 / 1.50 = 0.72.',
      },
    ],
    references: [
      'Alarab, I., et al. (2020b). Comparative analysis using supervised learning methods for AML in Bitcoin. ACM ICMLT.',
      'Farrugia, S., Ellul, J., & Azzopardi, G. (2020). Detection of illicit accounts over the Ethereum blockchain. ESWA.',
      'Lorenz, J., et al. (2021). Machine learning methods under label scarcity. ACM ICAIF.',
      'Vassallo, D., et al. (2021). Gradient boosting algorithms for AML in cryptocurrencies. SN Computer Science.',
    ],
  },
  {
    chapterNumber: 8,
    partLabel: 'Part III · Machine Learning & AI Guardians',
    title: 'Chapter 8: Deep Learning and Reconstruction-Based Anomaly Detection',
    subtitle: 'Teaching neural sketch artists (Autoencoders), sequence models (LSTMs), and trans2vec network embeddings to spot hidden scams.',
    learningObjectives: [
      'Understand artificial neurons, layers, and gradient learning from scratch without advanced calculus.',
      'Explain how Autoencoders and Variational Autoencoders (VAEs) detect anomalies via reconstruction error.',
      'Trace how LSTMs model time-ordered account histories and EVM opcode sequences.',
      'Explain how network embeddings (DeepWalk, Node2Vec, trans2vec) turn wallet graphs into numeric vectors.',
    ],
    analogyIntro: `Imagine training a portrait artist exclusively by showing them 10,000 photos of honest everyday commuters—never once showing them a disguised bank robber wearing a ski mask. If you force that artist to memorize commuters using only 3 tiny sticky notes (**a Bottleneck**), they become brilliant at sketching normal faces from memory. Now hand them a photo of the masked robber: because they never learned ski masks, their reconstructed sketch comes out blurry and distorted! Measuring how badly the sketch failed (**Reconstruction Error**) immediately catches the anomaly.

That clever sketch artist is an **Autoencoder**—one of the cornerstone deep learning tools for label-free blockchain security (Sayadi et al., 2019; Scicchitano et al., 2020; Mounnan et al., 2024).`,
    sections: [
      {
        id: 'ch8-s1',
        heading: '8.1 Neural Networks from Scratch: Perceptrons, Gradients, and Embeddings',
        subsections: [
          {
            heading: 'Stacking Simple Weighted Decisions',
            body: `An artificial neuron takes input numbers $\\mathbf{x}$, multiplies them by weights $\\mathbf{w}$, adds a bias $b$, and applies a nonlinear activation $\\phi$ (such as ReLU: $\\max(0, z)$). Stacking multiple layers lets neural networks learn curved, multi-step patterns automatically without humans hand-writing every rule.`,
          },
        ],
      },
      {
        id: 'ch8-s2',
        heading: '8.2 Autoencoders (AE) and Variational Autoencoders (VAE) for Reconstruction Error',
        subsections: [
          {
            heading: 'Compression + Reconstruction = Anomaly Detector',
            body: `An **Autoencoder** has two halves: an **Encoder** squeezing 50 transaction features down into 4 latent numbers, and a **Decoder** trying to rebuild the original 50 numbers. Trained only on normal blocks, normal transactions reconstruct with tiny Mean Squared Error (MSE), while anomalous flash-loan or mixer patterns explode with high MSE.`,
          },
        ],
      },
      {
        id: 'ch8-s3',
        heading: '8.3 Sequence Modeling with LSTMs and Transformers for Account Timelines',
        subsections: [
          {
            heading: 'Reading Transaction Histories Like Sentences',
            body: `Accounts tell stories over time: a dormant wallet sleeping for 2 years before suddenly firing 40 rapid transfers at midnight is suspicious! **LSTMs (Long Short-Term Memory)** and **Transformers** read an account’s chronological sequence of transfers—or a smart contract’s sequence of EVM opcodes—to spot malicious behavioral shifts (Qian et al., 2020).`,
          },
        ],
      },
      {
        id: 'ch8-s4',
        heading: '8.4 Network Embedding Algorithms: DeepWalk, Node2Vec, and trans2vec',
        subsections: [
          {
            heading: 'Turning Graph Walkers into Vector Maps',
            body: `How do you feed a giant graph of 3 million wallets into an SVM or classifier? You send virtual hikers (**random walks**) wandering from wallet to wallet across transaction edges! **DeepWalk** and **Node2Vec** treat wallet paths like sentences to learn numeric vectors. Wu et al. (2020) invented **trans2vec** specifically for Ethereum: their hikers prefer walking along edges carrying **larger ETH amounts** and **closer timestamps**, dramatically improving phishing scam detection.`,
          },
        ],
      },
      {
        id: 'ch8-s5',
        heading: '8.5 Detecting Smart Ponzi Contracts from EVM Opcodes',
        subsections: [
          {
            heading: 'Catching Scams Before a Single Victim Loses Money',
            body: `Even if a scammer hides their Solidity source code, their compiled **EVM opcodes** (` + '`CALLER`, `CALLVALUE`, `SSTORE`, `CALL`' + `) are always public on Ethereum! Chen et al. (2018) and Fan et al. (2021) fed opcode frequencies and ordered sequences into XGBoost and Bi-LSTM attention models, catching smart Ponzis on the very day they deployed.`,
          },
        ],
      },
    ],
    graphics: [],
    diagrams: [],
    equations: [
      {
        id: 'eq-8-1',
        label: 'Equation 8.1: Autoencoder Mean Squared Reconstruction Error',
        latex: '\\mathcal{L}_{\\text{AE}}(\\mathbf{x}, \\hat{\\mathbf{x}}) = \\frac{1}{m} \\sum_{i=1}^{m} (x_i - \\hat{x}_i)^2',
        plainEnglish: 'Measures the average squared mismatch between original input features x_i and decoder reconstruction x̂_i. High loss signals an anomaly.',
        numericalExample: [
          'Input x = [1.0, 2.0, 0.5]. Normal reconstruction x̂ = [1.05, 1.95, 0.52] → MSE = (0.0025 + 0.0025 + 0.0004)/3 = 0.0018 (Normal).',
          'Anomaly reconstruction x̂ = [0.1, 0.4, 2.5] → MSE = (0.81 + 2.56 + 4.00)/3 = 2.457 (1,365× higher error -> Flagged!).',
        ],
        omml: [
          { type: 'sub', base: [{ type: 'run', text: 'L' }], sub: [{ type: 'run', text: 'AE' }] },
          { type: 'parens', inner: [{ type: 'run', text: 'x, x̂' }] },
          { type: 'run', text: ' = ' },
          { type: 'frac', num: [{ type: 'run', text: '1' }], den: [{ type: 'run', text: 'm' }] },
          {
            type: 'sum',
            sub: [{ type: 'run', text: 'i=1' }],
            sup: [{ type: 'run', text: 'm' }],
            body: [
              {
                type: 'sup',
                base: [
                  {
                    type: 'parens',
                    inner: [
                      { type: 'sub', base: [{ type: 'run', text: 'x' }], sub: [{ type: 'run', text: 'i' }] },
                      { type: 'run', text: ' − ' },
                      { type: 'sub', base: [{ type: 'run', text: 'x̂' }], sub: [{ type: 'run', text: 'i' }] },
                    ],
                  },
                ],
                sup: [{ type: 'run', text: '2' }],
              },
            ],
          },
        ],
      },
    ],
    paperSummaries: [
      {
        citation: 'Wu, J., et al. (2020)',
        title: 'Who Are the Phishers? Phishing Scam Detection on Ethereum via Network Embedding',
        venue: 'IEEE TSMC',
        problem: 'Standard DeepWalk ignores Ether amounts and transaction timestamps.',
        method: 'Proposed trans2vec—amount-weighted and time-biased random walks feeding an SVM.',
        results: 'Outperformed unweighted graph embeddings across 2.97M Ethereum nodes.',
      },
      {
        citation: 'Chen, W., et al. (2018)',
        title: 'Detecting Ponzi Schemes on Ethereum',
        venue: 'ACM WWW 2018',
        problem: 'Spotting smart Ponzi contracts even when developers conceal Solidity source code.',
        method: 'Extracted EVM bytecode opcode frequencies + transaction features for XGBoost.',
        results: 'Achieved >0.94 precision detecting hidden smart Ponzi schemes.',
      },
    ],
    caseStudy: {
      title: 'Case Study: Catching Ethereum Phishing Scams Using trans2vec',
      narrative: `In **XBlock-ETH**, Wu et al. (2020) analyzed **2.97 million Ethereum addresses** containing **1,259 verified phishing accounts**. Because scammers often split stolen Ether rapidly within minutes, unweighted graph walkers treated a $1 test transfer from 2017 the same as a $500,000 theft hop 10 seconds ago. By weighting random walk probabilities by **transfer amount** and **recency**, ` + '`trans2vec`' + ` placed phishing accounts into tightly separable regions of vector space.`,
    },
    takeaways: [
      'Autoencoders detect anomalies without labels by measuring reconstruction error across a compressed bottleneck.',
      'LSTMs and opcode sequence models read smart contracts and wallet timelines sequentially.',
      'trans2vec improves graph embeddings by biasing walks toward high-value, temporally close transfers.',
    ],
    reviewQuestions: [
      {
        number: 1,
        question: 'Why must an Autoencoder have a smaller bottleneck layer in the middle than its input layer?',
        answer: 'If the middle layer were as wide as the input, the network could simply copy every input identically (including anomalies!) without learning the underlying structure of normal behavior.',
      },
    ],
    references: [
      'Chen, W., et al. (2018). Detecting Ponzi schemes on Ethereum. ACM WWW 2018.',
      'Mounnan, O., et al. (2024). A review on deep anomaly detection in blockchain. Elsevier.',
      'Sayadi, S., et al. (2019). Anomaly detection model over blockchain electronic transactions. IEEE IWCMC.',
      'Wu, J., et al. (2020). Who are the phishers? Phishing scam detection on Ethereum. IEEE TSMC.',
    ],
  },
  {
    chapterNumber: 9,
    partLabel: 'Part III · Machine Learning & AI Guardians',
    title: 'Chapter 9: Graph Neural Networks (GNNs) and Topological Data Analysis',
    subtitle: 'Message passing across financial neighborhoods, GCN, GAT, EvolveGCN, T-EDGE, and persistent homology chainlets.',
    learningObjectives: [
      'Understand Graph Neural Network "message passing" as learning from your financial neighbors.',
      'Compare Graph Convolutional Networks (GCN) with Graph Attention Networks (GAT) and dynamic EvolveGCN.',
      'Explain how Topological Data Analysis (TDA) and 24-hour UTXO chainlets catch ransomware families.',
      'Describe self-supervised subgraph frameworks (PDGNN, SIEGE, TTAGN) that handle label scarcity.',
    ],
    analogyIntro: `Suppose you are investigating whether a quiet corner bakery is actually laundering money. Looking only at the bakery’s own cash register might look completely ordinary. Yet if you step back and ask the bakery’s five biggest suppliers and buyers (**its 1-hop neighbors**) who *they* trade with—and discover three of them are known cartel fronts—suddenly the bakery’s true role snaps into focus!

**Graph Neural Networks (GNNs)** formalize that exact wisdom: every wallet or transaction continuously collects summary "messages" from its neighbors, blends them with its own features, and updates its understanding over 2 or 3 rounds (**hops**). Meanwhile, **Topological Data Analysis (TDA)** steps back even further to inspect the overarching geometric *shape* and loops of the transaction network!`,
    sections: [
      {
        id: 'ch9-s1',
        heading: '9.1 Message Passing Intuition: Learning From Your Financial Neighbors',
        subsections: [
          {
            heading: 'Aggregate + Update Across K Hops',
            body: `A 1-layer GNN lets every node see its immediate 1-hop neighbors. Stacking a 2nd layer lets messages travel 2 hops away—capturing multi-step laundering chains automatically without manually hand-crafting 72 summary columns.`,
          },
        ],
      },
      {
        id: 'ch9-s2',
        heading: '9.2 Graph Convolutional Networks (GCN) and Graph Attention Networks (GAT)',
        subsections: [
          {
            heading: 'Equal Averaging vs. Learned Attention Weights',
            body: `* **GCN (Kipf & Welling; Weber et al., 2019):** Averages neighbor features normalized by node degree ($\\tilde{D}^{-1/2}\\tilde{A}\\tilde{D}^{-1/2}$). Adding **skip connections** (Skip-GCN; Alarab et al., 2020) keeps a node’s own raw features sharp so neighborhood averaging never dilutes individual fraud clues.
* **GAT (Graph Attention Network):** Instead of treating all neighbors equally, GAT learns attention weights $\\alpha_{ij}$—paying high attention to suspicious high-value edges while ignoring noisy spam links.`,
          },
        ],
      },
      {
        id: 'ch9-s3',
        heading: '9.3 Dynamic and Temporal GNNs: EvolveGCN, Skip-GCN, and T-EDGE',
        subsections: [
          {
            heading: 'Adapting to Evolving Crime Over Time',
            body: `Blockchains grow every few seconds, and attackers constantly invent new laundering routes. **EvolveGCN** (Pareja et al., 2020) feeds GCN weight matrices through a Recurrent Neural Network (GRU/LSTM) across time steps so the detector evolves alongside the ledger. Similarly, **T-EDGE** (Lin et al., 2020) and **TTAGN** (Li et al., 2022) embed temporal multi-edge ordering directly into phishing classifiers.`,
          },
        ],
      },
      {
        id: 'ch9-s4',
        heading: '9.4 Topological Data Analysis (TDA) and Chainlets for Ransomware Detection',
        subsections: [
          {
            heading: 'Studying the Shape of Money Flows',
            body: `In **BitcoinHeist** (Akcora et al., 2020), researchers modeled each 24-hour slice of Bitcoin using **chainlets**—small structural motifs defined by $i$ inputs and $j$ outputs—paired with **Persistent Homology (Betti numbers $\\beta_0, \\beta_1$)** tracking connected components and multi-hop cycles. TDA captured hidden geometric signatures across 29 ransomware families that standard tabular features missed completely.`,
          },
        ],
      },
      {
        id: 'ch9-s5',
        heading: '9.5 Self-Supervised & Subgraph Frameworks (PDGNN, SIEGE, Inspection-L)',
        subsections: [
          {
            heading: 'Learning Without Labels via Pretext Tasks',
            body: `Recent state-of-the-art frameworks like **Inspection-L** (Lo et al., 2023), **PDGNN** (Chen et al., 2023), and **SIEGE** (Li et al., 2022) use **self-supervised contrastive learning** on unlabeled ego-subgraphs first—achieving high recall even when labeled phishing nodes are scarce.`,
          },
        ],
      },
    ],
    graphics: [
      {
        id: 'fig-9-1-img',
        imagePath: BOOK_IMAGES.gnnMessagePassing,
        caption: 'Figure 9.1: Graph Neural Network Message Passing Aggregating Neighbor Signals Into Target Wallet W_target',
        walkthrough: [
          'Neighbor wallets N1 through N6 each carry multi-dimensional feature bars (balance, fee rate, active hours, token diversity).',
          'During message passing, directional arrows carry neighbor feature vectors inward into the central target wallet W_target.',
          'The GNN aggregation layer blends neighbor context with W_target’s own features to output a high-precision risk classification.',
        ],
      },
    ],
    diagrams: [],
    equations: [
      {
        id: 'eq-9-1',
        label: 'Equation 9.1: Graph Convolutional Network (GCN) Layer Propagation Rule',
        latex: 'H^{(l+1)} = \\sigma\\left( \\tilde{D}^{-\\frac{1}{2}} \\tilde{A} \\tilde{D}^{-\\frac{1}{2}} H^{(l)} W^{(l)} \\right)',
        plainEnglish: 'Multiplies normalized neighbor adjacency matrix (with self-loops Ã = A + I) by current node embeddings H^(l) and learnable weights W^(l), followed by activation σ.',
        numericalExample: [
          'If Node A (feature=1.0) connects only to Node B (feature=3.0) with self-loops, degree d̃_A = d̃_B = 2.',
          'Symmetric normalization weights each neighbor at 1 / √(2×2) = 0.50 → blended message = 0.5(1.0) + 0.5(3.0) = 2.0 before multiplying by W!',
        ],
        omml: [
          { type: 'sup', base: [{ type: 'run', text: 'H' }], sup: [{ type: 'run', text: '(l+1)' }] },
          { type: 'run', text: ' = σ' },
          {
            type: 'parens',
            inner: [
              { type: 'subsup', base: [{ type: 'run', text: 'D̃' }], sub: [], sup: [{ type: 'run', text: '−1/2' }] },
              { type: 'run', text: ' Ã ' },
              { type: 'subsup', base: [{ type: 'run', text: 'D̃' }], sub: [], sup: [{ type: 'run', text: '−1/2' }] },
              { type: 'run', text: ' ' },
              { type: 'sup', base: [{ type: 'run', text: 'H' }], sup: [{ type: 'run', text: '(l)' }] },
              { type: 'run', text: ' ' },
              { type: 'sup', base: [{ type: 'run', text: 'W' }], sup: [{ type: 'run', text: '(l)' }] },
            ],
          },
        ],
      },
    ],
    paperSummaries: [
      {
        citation: 'Pareja, A., et al. (2020)',
        title: 'EvolveGCN: Evolving Graph Convolutional Networks for Dynamic Graphs',
        venue: 'AAAI 2020',
        problem: 'Static GCN weights degrade as transaction graphs evolve across time.',
        method: 'Used an RNN to dynamically evolve GCN parameters across the 49 Elliptic time steps.',
        results: 'Improved temporal stability on evolving Bitcoin money-laundering streams.',
      },
      {
        citation: 'Akcora, C. G., et al. (2020)',
        title: 'BitcoinHeist: Topological Data Analysis for Ransomware Detection',
        venue: 'IJCAI 2020',
        problem: 'Detecting brand-new ransomware families on Bitcoin without prior family labels.',
        method: 'Extracted 24-hour UTXO chainlets and persistent homology features.',
        results: 'Set the gold-standard benchmark for ransomware family discovery.',
      },
    ],
    caseStudy: {
      title: 'Case Study: Why Skip-GCN & TTAGN Outperform Classical Static Graphs',
      narrative: `In vanilla GCNs, averaging neighbors repeatedly across 3+ layers causes **over-smoothing**—everyone’s features blur together like mixing paint! Alarab et al. (2020) solved this on Elliptic by concatenating raw transaction features directly onto GNN embeddings (**Skip-GCN**), while Li et al. (2022) introduced **TTAGN** on Ethereum to aggregate exact edge timestamps via LSTM attention before passing messages—pushing phishing detection F1 above 92%.`,
    },
    takeaways: [
      'GNNs automate neighborhood feature engineering via multi-hop message passing.',
      'Skip connections prevent over-smoothing; GAT weights important edges via learned attention.',
      'TDA chainlets and dynamic temporal GNNs adapt cleanly to shifting ransomware and phishing tactics.',
    ],
    reviewQuestions: [
      {
        number: 1,
        question: 'What is "over-smoothing" in a deep Graph Neural Network, and how does Skip-GCN fix it?',
        answer: 'Over-smoothing happens when stacking many GNN layers averages every node with distant neighbors until all nodes look similar. Skip-GCN preserves the node’s original local features via skip concatenation.',
      },
    ],
    references: [
      'Akcora, C. G., et al. (2020). BitcoinHeist: Topological data analysis for ransomware detection. IJCAI 2020.',
      'Alarab, I., et al. (2020). Competence of graph convolutional networks for AML in Bitcoin. ACM ICMLT.',
      'Li, S., et al. (2022). TTAGN: Temporal transaction aggregation graph network. ACM WWW 2022.',
      'Pareja, A., et al. (2020). EvolveGCN: Evolving graph convolutional networks. AAAI 2020.',
    ],
  },
];
