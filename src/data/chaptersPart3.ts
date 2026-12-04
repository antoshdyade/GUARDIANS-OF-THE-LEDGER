import { BOOK_IMAGES, type BookChapter } from './bookTypes';

export const CHAPTERS_PART_3: BookChapter[] = [
  {
    chapterNumber: 6,
    partLabel: 'Part III · Machine Learning & AI Guardians',
    title: 'Chapter 6: Statistical Baselines and Classical Unsupervised Anomaly Detection',
    subtitle: 'Catching brand-new fraud with zero training labels using Positive-Unlabeled reasoning, IQR, Benford’s Law, LOF, Isolation Forests, and One-Class SVMs.',
    learningObjectives: [
      'Explain Positive-Unlabeled (PU) label scarcity and why unsupervised AI is indispensable for zero-day blockchain attacks.',
      'Calculate Z-Score, Interquartile Range (IQR) fences, and Benford’s First-Digit probabilities using simple arithmetic.',
      'Contrast global distance clustering (k-Means & Trimmed k-Means) with local neighborhood density scoring (Local Outlier Factor).',
      'Trace how Isolation Forest builds random cut trees so anomalies separate near the root in far fewer splits.',
      'Understand One-Class Support Vector Machines (OC-SVM) as a tight perimeter fence wrapped around normal commerce.',
    ],
    analogyIntro: `Imagine starting your very first shift as a security officer at a busy international airport terminal. Nobody hands you a binder full of "Wanted Criminal Photos"—you have **zero labeled examples** of bad actors. Even worse, hackers invent brand-new disguises every single week!

Yet within twenty minutes standing by the terminal gate, your eyes immediately spot someone suspicious without needing any mugshot album. Why? Because 99.8% of passengers roll one carry-on suitcase calmly toward Security Lane B, while one passenger at 2:15 AM sprints sideways wearing snow boots in August and juggling six dripping burlap sacks!

That superpower is **Unsupervised Anomaly Detection**: instead of memorizing yesterday’s criminal labels, the AI studies what *normal everyday traffic* looks like and raises a yellow flag whenever any transaction behaves dramatically differently. In blockchain forensics—where >90% of wallets carry no verified ground-truth label and zero-day DeFi exploits strike without warning—unsupervised models act as our indispensable early-warning radar (Cholevas et al., 2024).`,
    sections: [
      {
        id: 'ch6-s1',
        heading: '6.1 Why Labels Are Scarce: The Positive-Unlabeled (PU) Challenge',
        subsections: [
          {
            heading: 'What Unlabeled Really Means on a Public Blockchain',
            body: `Beginners often ask: *"If blockchains are public, why don’t we just download a giant dataset marked 100% Honest vs. 100% Criminal?"*

In reality, confirming a wallet is criminal requires victim police reports, blockchain explorer tags (like Etherscan Phish/Hack labels), or court seizures—which lag weeks behind thefts and miss unreported scams! Consequently, real datasets like **Elliptic** or **XBlock-ETH** suffer from **Positive-Unlabeled (PU) Scarcity**:
* **Positive (Known Illicit, ~1–2%):** Verified scams, hacks, and ransomware wallets.
* **Unlabeled (~77–98%):** A giant mystery soup containing mostly ordinary innocent users mixed together with undiscovered thieves who haven’t been caught yet!

If you naively train a supervised model assuming every unlabeled wallet is "100% honest," the model gets confused by hidden thieves sitting inside the "honest" pile. **Unsupervised anomaly detectors** sidestep label noise completely by ignoring ` + '`y_true`' + ` labels during training and scoring geometric deviation directly!`,
          },
        ],
      },
      {
        id: 'ch6-s2',
        heading: '6.2 Z-Score, Interquartile Range (IQR), and Benford’s Law',
        subsections: [
          {
            heading: 'Why Median & IQR Beat Mean & Standard Deviation on Whale Ledgers',
            body: `Before jumping to neural networks, smart guardians start with three fast, crystal-clear statistical guardrails:
1. **Z-Score ($z = (x - \\mu)/\\sigma$):** Easy and fast when data follows a bell curve, *yet* vulnerable to whale distortion: if 99 students earn $20 and Elon Musk walks into the room with $200 billion, the average $\\mu$ jumps to $2 billion—making every normal student look strange!
2. **Interquartile Range (IQR) Fences (Outlier-Proof):** Sort values from smallest to largest. Find the 25th percentile ($Q_1$) and 75th percentile ($Q_3$), then compute $\\text{IQR} = Q_3 - Q_1$. Flag any point outside $[Q_1 - 1.5 \\cdot \\text{IQR},\\; Q_3 + 1.5 \\cdot \\text{IQR}]$. Because one billionaire barely budges $Q_1$ or $Q_3$, IQR stays rock-solid on heavy-tailed crypto wealth!
3. **Benford’s First-Digit Law:** Surprisingly, in genuine human economies (city populations, electric bills, real Bitcoin transfers), leading digit ` + '`1`' + ` appears **30.1%** of the time, ` + '`2`' + ` appears **17.6%**, all the way down to ` + '`9`' + ` at just **4.6%**! When fake wash-trading bots fire 5,000 identical ` + '`0.50 ETH`' + ` transfers (` + '`5`' + ` everywhere!), Benford’s curve screams *"artificial bot!"* immediately.`,
          },
        ],
      },
      {
        id: 'ch6-s3',
        heading: '6.3 Distance & Density: k-Means, Trimmed k-Means, and Local Outlier Factor',
        subsections: [
          {
            heading: 'Global Centroids vs. Local Neighborhood Crowding',
            body: `* **Standard k-Means & Trimmed k-Means:** Standard k-Means drops $k$ cluster center pins onto the corkboard and assigns each transaction to its nearest pin; anything far from every pin looks anomalous. However, giant exchange cold wallets pull pins off-center! Monamo et al. (2016) applied **Trimmed k-Means**, temporarily setting aside the farthest $\\alpha\\%$ points while positioning cluster pins so genuine commerce hubs stay tightly centered.
* **Local Outlier Factor (LOF):** Imagine two neighborhoods: crowded Downtown (50 cafes per block) vs. a quiet Country Farm (1 barn per square mile). Someone standing 300 feet from a barn is completely normal in the countryside—yet someone standing 300 feet alone in an empty cordon in Downtown is super suspicious! **LOF** compares a transaction’s local crowding against its 20 nearest neighbors (Pham & Lee, 2016b), catching subtle anomalies hiding near dense exchange clusters.`,
          },
        ],
      },
      {
        id: 'ch6-s4',
        heading: '6.4 Isolation Forest: Why Anomalies Are Easier to Isolate',
        subsections: [
          {
            heading: 'The Random Paper-Slicing Game Explained From Zero',
            body: `Introduced by Liu, Ting, and Zhou (2008), **Isolation Forest** rests on one brilliant, beginner-friendly insight: **anomalies are "few and different," so random knife cuts isolate them almost immediately!**

Imagine tossing 100 raisins onto a cutting board: 99 raisins sit tightly clumped together in the center, while 1 lone raisin sits far off in the top-right corner. Now close your eyes and slice the board randomly with vertical and horizontal knife cuts:
* To isolate *one individual raisin* inside the crowded center clump away from its 98 neighbors, you must make **10, 12, or 15 careful cuts** (a **deep path length** $h(x)$ inside the decision tree!).
* To isolate the lone top-right corner raisin all by itself, **just 1 or 2 lucky random cuts** put it alone inside its own box (**short path length** $h(x)$)!

Isolation Forest builds an ensemble of **100+ random trees** (` + '`iTrees`' + `), averages each transaction’s cut depth $E(h(x))$, and converts short paths into high anomaly scores near ` + '`1.0`' + `—running fast enough in Python (` + '`scikit-learn`' + `) to scan hundreds of thousands of blockchain transactions in seconds!`,
          },
        ],
      },
      {
        id: 'ch6-s5',
        heading: '6.5 One-Class Support Vector Machines (OC-SVM)',
        subsections: [
          {
            heading: 'Stretching an Elastic Fence Tightly Around Honest Activity',
            body: `Whereas Isolation Forest slices space with axis-aligned grid cuts, **One-Class SVM (OC-SVM)** projects normal transactions into a curved mathematical space (via an RBF kernel) and wraps the **tightest possible boundary fence** enclosing 99% of normal observations. Any future transaction landing outside that fence receives a negative signed distance and triggers an anomaly alert (Sayadi et al., 2019)—making OC-SVM especially effective on compact smart-contract telemetry.`,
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
          'On the left, dense normal grey transactions require many vertical and horizontal cuts before being isolated alone inside a leaf.',
          'The lone terracotta anomaly in the upper right is separated cleanly after just 2 cuts—producing a tiny path length and high anomaly score.',
          'On the right, an Autoencoder compresses normal inputs through a narrow bottleneck; unfamiliar anomalies reconstruct poorly with large error.',
        ],
      },
    ],
    diagrams: [],
    equations: [
      {
        id: 'eq-6-1',
        label: 'Equation 6.1: Benford’s First-Digit Probability Law',
        latex: 'P(d) = \\log_{10}\\left(1 + \\frac{1}{d}\\right), \\quad d \\in \\{1, 2, \\dots, 9\\}',
        plainEnglish: 'Predicts the natural frequency of leading non-zero digit d in organic financial transaction amounts.',
        numericalExample: [
          'For leading digit d = 1: P(1) = log₁₀(1 + 1/1) = log₁₀(2) ≈ 0.301 (30.1% of honest transfers start with digit 1!).',
          'For leading digit d = 5: P(5) = log₁₀(1 + 1/5) = log₁₀(1.2) ≈ 0.079 (7.9%).',
          'For leading digit d = 9: P(9) = log₁₀(1 + 1/9) = log₁₀(1.111) ≈ 0.046 (4.6%).',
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
        plainEnglish: 'Maps average tree split depth E(h(x)) (relative to normal average c(n)) onto a [0, 1] anomaly scale. Near 1.0 = definite anomaly; near 0.5 = completely normal.',
        numericalExample: [
          'Suppose normal average path length across sample size n is c(n) = 10.0.',
          'Normal point takes E(h(x)) = 10.0 cuts → s = 2^(-10/10) = 2^(-1) = 0.50 (normal).',
          'Outlier point isolates in just E(h(x)) = 2.0 cuts → s = 2^(-2/10) = 2^(-0.2) ≈ 0.87 (strong anomaly alert!).',
          'Ultra-dense inner core point takes 20.0 cuts → s = 2^(-20/10) = 2^(-2) = 0.25 (deeply normal).',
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
        problem: 'Detecting Bitcoin theft wallets back when zero labeled public datasets existed.',
        method: 'Evaluated k-Means, Local Outlier Factor (LOF), and Unsupervised SVM on wallet degree and balance features.',
        results: 'Proved local density scoring (LOF) reveals thefts missed by global averages.',
      },
      {
        citation: 'Monamo, P., Marivate, V., & Twala, B. (2016)',
        title: 'Unsupervised Learning for Robust Bitcoin Fraud Detection',
        venue: 'IEEE ISSA 2016',
        problem: 'Extreme whale wallets heavily distorted classic k-Means centroids.',
        method: 'Introduced Trimmed k-Means, discarding extreme tail distances during cluster centroid fitting.',
        results: 'Independently rediscovered 5+ real historical Bitcoin heist addresses with zero training labels.',
      },
    ],
    caseStudy: {
      title: 'Case Study: Discovering Mt. Gox & Linode Theft Wallets Without a Single Label',
      narrative: `In 2016—three full years before the labeled Elliptic benchmark appeared—researchers Pham & Lee and Monamo et al. downloaded raw Bitcoin blocks, computed simple wallet statistics (in-degree, out-degree, lifetime active hours, maximum single balance), and fed them into **Trimmed k-Means** and **Local Outlier Factor (LOF)** with **zero criminal labels**.

When they inspected the top 1% highest outlier scores, several notorious historical theft wallets—including addresses connected to the **Mt. Gox** and **Linode** Bitcoin heists—surfaced near the very top! Why? Because automated theft sweeps created extreme burst degree and near-zero balance retention times utterly unlike ordinary retail users.`,
    },
    takeaways: [
      'Positive-Unlabeled (PU) scarcity means >90% of real blockchain addresses lack verified labels, making unsupervised models vital.',
      'IQR and Benford’s Law catch extreme outliers and artificial wash-trading bots without breaking under whale skew.',
      'LOF scores local crowding relative to neighbors; Isolation Forest isolates outliers near tree roots in just 1–3 splits.',
    ],
    reviewQuestions: [
      {
        number: 1,
        question: 'In Isolation Forest, if point A takes E(h(A)) = 1.5 cuts and normal average is c(n) = 12.0, compute s(A, n) and classify it.',
        answer: 's(A, n) = 2^(-1.5 / 12.0) = 2^(-0.125) ≈ 0.917 — very close to 1.0, so point A is a strong anomaly!',
      },
      {
        number: 2,
        question: 'Why does IQR outperform standard Z-score on raw Bitcoin transaction dollar amounts?',
        answer: 'A single $500M exchange cold-wallet transfer inflates sample mean μ and standard deviation σ massively, masking $50,000 thefts under Z-score. Quartiles Q1 and Q3 depend on rank positions and stay unaffected by giant whales.',
      },
      {
        number: 3,
        question: 'A bot sends 1,000 wash trades all formatted as 5.00 ETH, 5.10 ETH, or 5.20 ETH. Which simple statistical law flags it instantly?',
        answer: 'Benford’s First-Digit Law! Natural economies see leading digit 5 only ~7.9% of the time (and digit 1 ~30.1%), so 100% leading-digit-5 transactions scream artificial bot automation.',
      },
    ],
    references: [
      'Cholevas, C., et al. (2024). Anomaly detection in blockchain networks using unsupervised learning: A survey. Algorithms, 17(5), 201.',
      'Liu, F. T., Ting, K. M., & Zhou, Z. H. (2008). Isolation forest. IEEE ICDM 2008, 413–422.',
      'Monamo, P., Marivate, V., & Twala, B. (2016). Unsupervised learning for robust Bitcoin fraud detection. IEEE ISSA.',
      'Pham, T., & Lee, S. (2016b). Anomaly detection in Bitcoin network using unsupervised learning methods.',
      'Sayadi, S., Rejeb, S. B., & Choukair, Z. (2019). Anomaly detection model over blockchain electronic transactions. IEEE IWCMC.',
    ],
  },
  {
    chapterNumber: 7,
    partLabel: 'Part III · Machine Learning & AI Guardians',
    title: 'Chapter 7: Supervised Learning and Ensemble Guardians',
    subtitle: 'Training Logistic Regression, Random Forests, and XGBoost on labeled ledgers; conquering 98:2 class imbalance; and explaining AI alerts with SHAP.',
    learningObjectives: [
      'Contrast unsupervised anomaly detection with supervised binary classification when verified historical labels exist.',
      'Trace how Logistic Regression computes Sigmoid probabilities and how Decision Trees choose Gini-optimal splits.',
      'Understand why bagging (Random Forests) and sequential gradient boosting (XGBoost) dominate tabular benchmarks like Elliptic.',
      'Apply SMOTE, Class Weighting, and Focal Loss to rescue rare 2% fraud classes—and understand why Accuracy is a dangerous trap.',
      'Interpret Precision, Recall, F1-Score, PR-AUC, and court-ready SHAP feature explanations.',
    ],
    analogyIntro: `Imagine trying to detect forged checks at a bank counter using just **one rookie inspector** following a single rule: *"Flag any check over $5,000."* That single rule catches sloppy crooks, misses clever $4,900 checks, and embarrasses innocent business owners.

Now replace that lone rookie with a **jury of 200 experienced detectives** (**a Random Forest**): each detective inspects a slightly different combination of clues (ink pressure, signature slant, time of deposit, sender history) and casts an independent vote *Licit* or *Illicit*. Because individual quirks cancel out across 200 detectives, the jury’s majority vote is dramatically sharper!

Even better, imagine a **relay team of detectives** (**XGBoost / Gradient Boosting**): Detective #1 tries their best on the stack of checks; Detective #2 specifically studies *only the mistakes* Detective #1 got wrong; Detective #3 studies the remaining mistakes of #1 and #2 combined! When labeled datasets like **Elliptic** (46,564 labeled transactions) arrived, supervised tree ensembles rapidly became the gold standard for structured tabular blockchain forensics (Weber et al., 2019; Farrugia et al., 2020).`,
    sections: [
      {
        id: 'ch7-s1',
        heading: '7.1 Logistic Regression and Decision Trees for Interpretable Forensics',
        subsections: [
          {
            heading: 'Linear Weighted Clues vs. Yes/No Flowchart Rules',
            body: `Before building 500-tree ensembles, beginners should master two fundamental building blocks:
* **Logistic Regression:** Multiplies each transaction feature $x_j$ by a learned importance weight $w_j$, adds a bias $b$, and passes the total score $z$ through the smooth **Sigmoid curve** $\\sigma(z) = 1 / (1 + e^{-z})$ to output a clean probability between \`0%\` and \`100%\`! Fast and transparent, yet struggles when fraud obeys non-linear rules (e.g., high fee *only* suspicious when wallet age < 1 day).
* **Decision Trees:** Work like an automated doctor’s diagnosis flowchart (*"Is change_ratio > 0.92? Yes → Is tx_count_1h > 10? Yes → Illicit!"*). Each split threshold is picked automatically to maximize class purity (**Gini Impurity reduction**). Single trees are super easy to visualize, though prone to memorizing noise (**overfitting**) unless combined into forests.`,
          },
        ],
      },
      {
        id: 'ch7-s2',
        heading: '7.2 Random Forests and XGBoost on the Elliptic Bitcoin Dataset',
        subsections: [
          {
            heading: 'Parallel Bagging vs. Sequential Error-Correcting Boosting',
            body: `* **Random Forest (Bagging):** Trains 100–300 independent Decision Trees in parallel, giving each tree a random bootstrap sample of rows and random subset of features, then averages their votes. Because errors cancel out, Random Forest jumped straight to **~0.79 illicit F1** on Elliptic (Weber et al., 2019)!
* **XGBoost / LightGBM (Gradient Boosting):** Builds shallow trees sequentially where every new tree predicts the **residual error** left over by prior trees, using L1/L2 regularization to stay disciplined. Farrugia et al. (2020) achieved **96.3% accuracy and 0.99 AUC** using XGBoost across 4,681 labeled Ethereum accounts, and Vassallo et al. (2021) proved adaptive gradient boosting handles evolving crypto laundering streams remarkably well.`,
          },
        ],
      },
      {
        id: 'ch7-s3',
        heading: '7.3 Handling Extreme Class Imbalance: SMOTE, Focal Loss, and Cost Weighting',
        subsections: [
          {
            heading: 'Three Proven Remedies When 98% of Data Is Normal',
            body: `Suppose 980 transactions are normal and only 20 are ransomware payments. Left untouched, most classifiers take the lazy shortcut of favoring the huge normal crowd! Forensic engineers prevent minority erasure with three techniques:
1. **Class Weighting (Cost-Sensitive Loss):** Tell XGBoost or scikit-learn (\`class_weight='balanced'\` or \`scale_pos_weight=49\`) that missing 1 criminal counts as a **49× heavier penalty** than mislabeling 1 normal user!
2. **SMOTE (Synthetic Minority Over-sampling Technique):** Creates realistic new synthetic illicit training rows by picking two nearby criminal transactions in feature space and placing new points along the line connecting them—giving classifiers richer decision boundaries (Alarab et al., 2020b).
3. **Focal Loss:** Down-weights obvious normal examples during neural/boosting training so gradient updates focus energy strictly on hard, borderline fraudulent cases (Lorenz et al., 2021).`,
          },
        ],
      },
      {
        id: 'ch7-s4',
        heading: '7.4 Evaluation Metrics That Actually Matter: Why Accuracy Lies',
        subsections: [
          {
            heading: 'Precision, Recall, F1, and PR-AUC Explained With Candy Jar Math',
            body: `Never—ever—brag about **"99% Accuracy"** in fraud detection! Suppose out of 1,000 blockchain transfers, 990 are honest and 10 are thefts. A broken model that literally deletes all AI logic and always outputs \`"Honest"\` scores **990 / 1,000 = 99.0% Accuracy** while catching **ZERO criminals!**

Instead, always inspect the Confusion Matrix metrics for the **Illicit Class**:
* **Precision (Alert Quality):** $\\frac{TP}{TP + FP}$. Out of every 100 alerts sent to human investigators, how many were truly criminal? High precision stops analysts from drowning in false alarms.
* **Recall / Detection Rate (Catch Rate):** $\\frac{TP}{TP + FN}$. Out of 100 real crimes occurring on the chain, how many did our detector catch?
* **F1-Score & PR-AUC:** The harmonic balance between Precision and Recall—always emphasizing the rare illicit class rather than easy normal True Negatives!`,
          },
        ],
      },
      {
        id: 'ch7-s5',
        heading: '7.5 Explainable AI (SHAP and LIME) for Regulatory Compliance',
        subsections: [
          {
            heading: 'Turning Black-Box Risk Scores Into Courtroom-Ready Evidence',
            body: `Suppose a compliance officer at an exchange sees *"Risk Score = 0.93 — Freeze $400,000 Account."* If the customer asks *"Why?!"*, an answer like *"The neural network weights said so"* fails legal compliance!

**SHAP (SHapley Additive exPlanations)** borrows Nobel-Prize cooperative game theory to divide credit fairly across every input feature:
* Base population risk = ` + '`0.05`' + `
* ` + '`+0.41`' + ` because 1-hop predecessor wallet is tagged darknet market
* ` + '`+0.29`' + ` because Peel-Chain Change Ratio = ` + '`0.985`' + ` across 6 hops
* ` + '`+0.18`' + ` because gas tip exceeds block median by ` + '`14x`' + `
* Total Score = **` + '`0.93`' + `**! Every single dollar freeze now carries an auditable, human-readable trail.`,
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
        plainEnglish: 'Converts any unbounded linear score z (-infinity to +infinity) smoothly into an illicit probability strictly between 0 and 1.',
        numericalExample: [
          'If z = 0 (neutral clues): σ(0) = 1 / (1 + e^0) = 1 / 2 = 0.50 (50% uncertain).',
          'If strong criminal clues produce z = +3: σ(3) = 1 / (1 + 0.0498) ≈ 0.953 (95.3% probable fraud!).',
          'If safe clues produce z = -3: σ(-3) = 1 / (1 + 20.085) ≈ 0.047 (4.7% — likely honest).',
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
        label: 'Equation 7.2: Precision, Recall, and Harmonic F1-Score',
        latex: 'F_1 = \\frac{2 \\cdot \\text{Precision} \\cdot \\text{Recall}}{\\text{Precision} + \\text{Recall}}',
        plainEnglish: 'Computes the harmonic mean of Precision and Recall. Unlike an ordinary average, if either Precision or Recall collapses near zero, F1 immediately collapses near zero too.',
        numericalExample: [
          'Suppose detector flags 25 alerts: 20 are real thefts (TP = 20), 5 are false alarms (FP = 5), and 5 real thefts slipped past (FN = 5).',
          'Precision = 20 / (20 + 5) = 0.80 (80%). Recall = 20 / (20 + 5) = 0.80 (80%).',
          'F1 = (2 × 0.80 × 0.80) / (0.80 + 0.80) = 1.28 / 1.60 = 0.80.',
          'Compare broken "all-normal" detector: Precision undefined/0, Recall = 0 → F1 = 0.00 (exposed instantly!).',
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
        problem: 'Detecting phishing and fraudulent Ethereum EOAs rapidly from account history.',
        method: 'Extracted 42 account-level timing, balance, and ERC-20 transaction statistics fed into XGBoost.',
        results: 'Achieved 96.3% accuracy and 0.99 ROC-AUC across 4,681 labeled Ethereum accounts.',
      },
      {
        citation: 'Alarab, I., Prakoonwit, S., & Nacer, M. I. (2020b)',
        title: 'Comparative Analysis Using Supervised Learning Methods for AML in Bitcoin',
        venue: 'ACM ICMLT 2020',
        problem: 'Evaluating tree ensembles vs. deep classifiers under Elliptic’s severe 98:2 class imbalance.',
        method: 'Benchmarked Random Forest, ExtraTrees, AdaBoost, and weighted voting ensembles.',
        results: 'Confirmed ensemble trees trained on local + 1-hop aggregated features outperform vanilla neural baselines at tiny compute cost.',
      },
    ],
    caseStudy: {
      title: 'Case Study: Why Temporal Concept Drift Shook Every Classifier at Elliptic Step 43',
      narrative: `In Weber et al. (2019), researchers avoided an unfair random train/test shuffle (which leaks future criminal habits backward in time!) and split Elliptic **chronologically**: steps 1–34 for training, and future steps 35–49 for testing.

Across steps 35–42, **Random Forest** achieved roughly **0.80 illicit F1**. Then suddenly at **time step 43**, a major darknet market shut down abruptly—forcing illicit actors to invent unfamiliar mixing and UTXO splitting schedules overnight! Immediately, every static classifier’s illicit F1 plunged sharply below **0.25** from step 43 onward. That sobering experiment taught the entire security industry two lessons: (1) always test chronologically rather than randomly shuffling timestamps, and (2) continuously monitor live F1 and retrain models as adversaries adapt.`,
    },
    takeaways: [
      'Never evaluate imbalanced fraud detectors with raw Accuracy; use Precision, Recall, F1, and PR-AUC.',
      'Random Forests (bagging) and XGBoost (boosting) excel on tabular blockchain features with 1-hop context.',
      'Class weighting, SMOTE, and Focal Loss stop rare 2% fraud examples from being ignored during training.',
      'SHAP values turn opaque model outputs into clear, auditable compliance reasons.',
    ],
    reviewQuestions: [
      {
        number: 1,
        question: 'A blockchain dataset has 980 honest transfers and 20 scams. A naive model predicts "Honest" every single time. Compute its Accuracy, Recall, and F1.',
        answer: 'Accuracy = 980 / 1000 = 98.0%! Yet TP = 0, so Recall = 0 / 20 = 0.0% and F1 = 0.00—proving raw Accuracy hides total failure.',
      },
      {
        number: 2,
        question: 'Compute F1-Score when Precision = 0.90 and Recall = 0.60.',
        answer: 'F1 = (2 × 0.90 × 0.60) / (0.90 + 0.60) = 1.08 / 1.50 = 0.72.',
      },
      {
        number: 3,
        question: 'Why must blockchain ML practitioners split datasets chronologically by timestamp instead of using a random 80/20 split?',
        answer: 'Random splits leak future crime patterns and multi-hop neighbors from the same heist into training, creating unrealistically high scores that collapse in production when unseen concept drift occurs.',
      },
    ],
    references: [
      'Alarab, I., Prakoonwit, S., & Nacer, M. I. (2020b). Comparative analysis using supervised learning methods for AML in Bitcoin. ACM ICMLT.',
      'Farrugia, S., Ellul, J., & Azzopardi, G. (2020). Detection of illicit accounts over the Ethereum blockchain. ESWA, 150.',
      'Lorenz, J., et al. (2021). Machine learning methods under label scarcity. ACM ICAIF.',
      'Vassallo, D., Vella, V., & Ellul, J. (2021). Application of gradient boosting algorithms for AML in cryptocurrencies. SN Computer Science.',
      'Weber, M., et al. (2019). Anti-money laundering in Bitcoin: Experimenting with GCNs. KDD ’19 Workshop.',
    ],
  },
  {
    chapterNumber: 8,
    partLabel: 'Part III · Machine Learning & AI Guardians',
    title: 'Chapter 8: Deep Learning and Reconstruction-Based Anomaly Detection',
    subtitle: 'Artificial neurons from scratch, Autoencoder sketch artists, LSTM account timelines, trans2vec network embeddings, and catching Smart Ponzis via EVM opcodes.',
    learningObjectives: [
      'Understand an artificial neuron (weights, bias, ReLU activation) and backpropagation without needing college calculus.',
      'Explain how Autoencoders and Variational Autoencoders detect unseen fraud via compressed bottleneck reconstruction error.',
      'Trace how LSTMs and Transformers read time-ordered account actions like words in a sentence.',
      'Explain how graph random-walk embeddings (DeepWalk, Node2Vec, and Ethereum-specific trans2vec) convert huge wallet graphs into dense numeric vectors.',
      'Detect hidden Smart Ponzi contracts straight from compiled EVM bytecode opcodes.',
    ],
    analogyIntro: `Imagine hiring a talented portrait sketch artist and training them using a very strict rule: for six solid months, you show the artist **10,000 photographs of ordinary, everyday commuters**—never once showing them a disguised bank robber wearing a ski mask and night-vision goggles!

To make things even harder, you force the artist to memorize every face using only **three tiny sticky notes** (**the Bottleneck**), then redraw the full portrait from those three notes on a fresh canvas. Over months, the artist becomes brilliant at sketching normal eyes, noses, and smiles cleanly from three numbers.

Now hand that artist one photo of a masked robber. Because the artist’s three sticky notes only know how to encode normal faces, their reconstructed drawing comes out smeared, blurry, and crooked! By measuring the mathematical difference between the original photo and the sloppy reconstruction (**Reconstruction Error**), your alarm sounds immediately—even though the artist had **never seen a robber before**!

That clever sketch artist is an **Autoencoder**, one of the sharpest deep-learning guardians in label-scarce blockchain security (Sayadi et al., 2019; Scicchitano et al., 2020; Mounnan et al., 2024).`,
    sections: [
      {
        id: 'ch8-s1',
        heading: '8.1 Neural Networks from Scratch: Perceptrons, Gradients, and Embeddings',
        subsections: [
          {
            heading: 'Inside One Artificial Neuron Using Kitchen Knobs',
            body: `An artificial neuron (**Perceptron**) is nothing mysterious—it is just a weighted calculator with adjustable knobs:
1. Receive numeric transaction inputs $x_1, x_2, x_3$ (e.g., fee rate, out-degree, idle time).
2. Multiply each input by its learned knob weight $w_1, w_2, w_3$, add an offset bias $b$: $z = w_1 x_1 + w_2 x_2 + w_3 x_3 + b$.
3. Pass $z$ through a simple non-linear switch (**ReLU**: \`max(0, z)\`—if negative, output 0; if positive, pass $z$ straight through!).

Stacking dozens of neurons into **Hidden Layers** allows a **Multi-Layer Perceptron (MLP)** to bend and fold decision boundaries around intricate shapes. How does it learn? During training, whenever predictions err, **Gradient Descent (Backpropagation)** slightly nudges every weight knob down the error hill—just like tuning shower temperature left or right until water hits warm perfection!`,
          },
        ],
      },
      {
        id: 'ch8-s2',
        heading: '8.2 Autoencoders (AE) and Variational Autoencoders (VAE) for Reconstruction Error',
        subsections: [
          {
            heading: 'Why the Narrow Middle Bottleneck Is Essential',
            body: `An **Autoencoder** chains two mirror-image neural halves together:
* **The Encoder:** Squeezes 50 input transaction columns down through narrower layers (` + '`50 → 20 → 4`' + `) into a tiny 4-number latent summary.
* **The Decoder:** Expands those 4 numbers back out (` + '`4 → 20 → 50`' + `) trying to reproduce the original 50 numbers faithfully!

**Why must the middle bottleneck be tiny (\`4\` instead of \`50\`)?** Because if the middle layer had 50 neurons, the network would cheat by copying every input identically straight across (*identity function*)—reconstructing both normal transactions AND hacks with zero error! Squeezing through 4 numbers forces the network to learn the *shared grammar* of honest blockchain activity—so unfamiliar anomalies fail reconstruction cleanly (**Equation 8.1**). **Variational Autoencoders (VAEs)** improve stability further by modeling that bottleneck as smooth probability distributions rather than rigid points.`,
          },
        ],
      },
      {
        id: 'ch8-s3',
        heading: '8.3 Sequence Modeling with LSTMs and Transformers for Account Timelines',
        subsections: [
          {
            heading: 'Reading Wallet History Like a Story Over Time',
            body: `A wallet’s *total* transfer count misses timing patterns! Compare two wallets that both sent 20 transactions:
* Wallet A sent ~1 transfer every week cleanly for five months (normal savings habit).
* Wallet B slept silently for 700 days and suddenly dumped 20 automated transfers in 90 seconds at 3:00 AM!

**Long Short-Term Memory (LSTM)** networks and **Transformers** process chronological sequences step by step, carrying a running "memory summary" forward so sudden rhythmic bursts, reentrancy opcode loops (Qian et al., 2020), or pump-and-dump trading waves trigger instant sequence anomalies.`,
          },
        ],
      },
      {
        id: 'ch8-s4',
        heading: '8.4 Network Embedding Algorithms: DeepWalk, Node2Vec, and trans2vec',
        subsections: [
          {
            heading: 'Sending Virtual Hikers Across Wallets to Draw Numeric Maps',
            body: `How do we summarize a massive 3-million-wallet graph so classical classifiers can read each wallet’s neighborhood? We launch virtual hikers (**random walks**)!
* **DeepWalk & Node2Vec:** Drop a hiker on Wallet A, let them step randomly onto connected neighbors (` + '`A → C → F → B`' + `), and repeat millions of times. Treating walked paths like sentences in Word2Vec places neighboring wallets close together in vector space!
* **trans2vec (Wu et al., 2020):** Standard DeepWalk treats a $1 spam dust link identically to a $400,000 heist hop from 10 seconds ago! Wu et al. designed **biased random walks** specifically for Ethereum: their virtual hikers probabilistically prefer walking along edges carrying **larger ETH amounts** and **closer timestamps**—dramatically separating phishing hubs across 2.97M XBlock-ETH wallets!`,
          },
        ],
      },
      {
        id: 'ch8-s5',
        heading: '8.5 Detecting Smart Ponzi Contracts from EVM Opcodes',
        subsections: [
          {
            heading: 'Spotting Fraudulent Code Before a Single Victim Deposits Money',
            body: `Scammers creating Smart Ponzi schemes rarely publish clean Solidity source code on Etherscan. Yet every deployed contract exposes its compiled **EVM Opcodes** (` + '`CALLER`, `CALLVALUE`, `SSTORE`, `SLOAD`, `LT`, `CALL`' + `)! Chen et al. (2018) combined opcode frequencies with account features to catch hidden Ponzis with >0.94 precision, while Fan et al. (2021) fed ordered opcode sequences into deep attention models to warn users on deployment day.`,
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
        plainEnglish: 'Computes the average squared error across all m features between original input x_i and decoder sketch x̂_i. Transactions exceeding threshold τ get flagged.',
        numericalExample: [
          'Suppose a transaction has m = 3 standardized features x = [1.0, 2.0, 0.5].',
          'Normal transfer reconstructs closely as x̂ = [1.05, 1.95, 0.52]. Errors = [-0.05, +0.05, -0.02].',
          'L_AE = (0.0025 + 0.0025 + 0.0004) / 3 = 0.0054 / 3 = 0.0018 (tiny error -> Normal!).',
          'Flash-loan outlier reconstructs poorly as x̂ = [0.10, 0.40, 2.50]. Errors = [+0.90, +1.60, -2.00].',
          'L_AE = (0.81 + 2.56 + 4.00) / 3 = 7.37 / 3 = 2.457 (1,365× higher error -> Immediate Anomaly!).',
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
        problem: 'Unweighted random walks ignore transaction amounts and temporal bursts critical to financial fraud.',
        method: 'Proposed trans2vec—amount-weighted and time-biased random walks feeding a classifier.',
        results: 'Substantially beat DeepWalk and Node2Vec across 2.97M Ethereum wallets.',
      },
      {
        citation: 'Chen, W., et al. (2018)',
        title: 'Detecting Ponzi Schemes on Ethereum',
        venue: 'ACM WWW 2018',
        problem: 'Identifying smart contract Ponzi traps even when Solidity source code is hidden.',
        method: 'Extracted EVM bytecode opcode frequencies paired with transaction statistics into tree/deep learners.',
        results: 'Achieved >0.94 precision catching undisclosed Ponzi schemes early.',
      },
    ],
    caseStudy: {
      title: 'Case Study: Why trans2vec Beat Generic Network Embeddings on XBlock-ETH',
      narrative: `In **XBlock-ETH**, Wu et al. (2020) studied **2.97 million Ethereum nodes** containing **1,259 confirmed phishing wallets**. Scammers rarely wait patiently between hops—often receiving 50 small Ether deposits from victims and sweeping $400,000 outbound within 90 seconds.

Generic unweighted **DeepWalk** gave equal transition odds to an ancient $0.50 airdrop from 2017 and a massive $200,000 theft hop occurring 30 seconds ago! By biasing virtual hikers toward **high-value** and **temporally close** transactions, ` + '`trans2vec`' + ` distilled clean structural signatures that separated phishing syndicates cleanly from normal exchanges.`,
    },
    takeaways: [
      'Autoencoders detect zero-day anomalies without labels using reconstruction error through a compressed bottleneck.',
      'LSTMs and Transformers read wallet lifetimes and EVM opcodes sequentially rather than as static aggregates.',
      'trans2vec adapts random-walk embeddings to money graphs by weighting edge amounts and timestamps.',
    ],
    reviewQuestions: [
      {
        number: 1,
        question: 'Why must an Autoencoder’s central bottleneck layer have significantly fewer neurons than its input layer?',
        answer: 'Without a narrow bottleneck, the network could memorize and pass every input unchanged straight through to the output—giving zero reconstruction error on anomalies and defeating detection.',
      },
      {
        number: 2,
        question: 'Suppose input x = [2.0, 1.0] reconstructs as x̂ = [2.2, 0.4]. Compute the Mean Squared Reconstruction Error L_AE.',
        answer: 'Errors = [2.0-2.2, 1.0-0.4] = [-0.2, +0.6]. Squared = [0.04, 0.36]. L_AE = (0.04 + 0.36) / 2 = 0.20.',
      },
      {
        number: 3,
        question: 'What two domain signals does trans2vec add to classic DeepWalk random walks on Ethereum?',
        answer: 'Transaction Ether value (amount weight) and temporal recency/timestamp proximity between consecutive edges.',
      },
    ],
    references: [
      'Chen, W., et al. (2018). Detecting Ponzi schemes on Ethereum. ACM WWW 2018, 1409–1418.',
      'Fan, S., et al. (2021). Al-SPSD: Anti-leakage smart Ponzi schemes detection. Information Processing & Management, 58(4).',
      'Mounnan, O., et al. (2024). A review on deep anomaly detection in blockchain. Blockchain: Research and Applications, Elsevier.',
      'Qian, P., et al. (2020). Towards automated reentrancy detection based on sequential models. IEEE Access, 8.',
      'Sayadi, S., et al. (2019). Anomaly detection model over blockchain electronic transactions. IEEE IWCMC.',
      'Scicchitano, F., et al. (2020). A deep learning approach for detecting security attacks on blockchain. ITASEC.',
      'Wu, J., et al. (2020). Who are the phishers? Phishing scam detection on Ethereum. IEEE TSMC.',
    ],
  },
  {
    chapterNumber: 9,
    partLabel: 'Part III · Machine Learning & AI Guardians',
    title: 'Chapter 9: Graph Neural Networks (GNNs) and Topological Data Analysis',
    subtitle: 'Message passing across financial neighborhoods, GCN vs. GAT vs. Skip-GCN, dynamic EvolveGCN, persistent homology chainlets, and self-supervised subgraphs.',
    learningObjectives: [
      'Explain Graph Neural Network "message passing" intuitively without getting lost in matrix notation.',
      'Compare Graph Convolutional Networks (GCN), Skip-GCN (solving over-smoothing), and Graph Attention Networks (GAT).',
      'Understand why Dynamic Temporal GNNs (EvolveGCN, T-EDGE, TTAGN) adapt better to shifting fraud patterns over time.',
      'Describe how Topological Data Analysis (TDA) and 24-hour UTXO chainlets uncover brand-new ransomware families.',
      'Appreciate modern self-supervised subgraph learning (Inspection-L, PDGNN, SIEGE) under severe label scarcity.',
    ],
    analogyIntro: `Suppose you are auditing whether a quiet neighborhood bakery is actually a front for international money laundering. If you inspect *only* the bakery’s own cash register receipts, every entry looks harmless—flour, sugar, butter, bread sales.

Now step back and use **neighborhood wisdom**: ask each of the bakery’s five suppliers and five biggest buyers (*its 1-hop neighbors*) where *their* money comes from! Suddenly you discover four of those five suppliers are sanctioned shell companies sending identical midnight wire transfers! You did not need to crack the bakery’s secret safe—the **company it keeps** revealed the entire conspiracy immediately.

**Graph Neural Networks (GNNs)** turn that exact investigative instinct into mathematics! Every node on the blockchain collects summary "messages" from all connected financial neighbors, blends them with its own identity, and repeats over 2 or 3 rounds (**hops**). Meanwhile, **Topological Data Analysis (TDA)** zooms out to inspect the higher-dimensional *geometric shape and loops* formed across thousands of daily UTXO transfers!`,
    sections: [
      {
        id: 'ch9-s1',
        heading: '9.1 Message Passing Intuition: Learning From Your Financial Neighbors',
        subsections: [
          {
            heading: 'Two Simple Steps: Aggregate Neighbors + Update Yourself',
            body: `Think of a GNN running two simple steps like classroom group study:
1. **Aggregate (Collect Messages):** Every wallet asks every wallet directly linked to it: *"Send me your current summary vector!"* A 1-layer GNN sees 1-hop neighbors; stacking a **2nd GNN layer** allows messages from 2-hop neighbors ("friends of friends") to arrive automatically—capturing multi-hop peel chains without manually coding 72 handcrafted neighbor averages!
2. **Update (Blend + Transform):** Each wallet combines the incoming neighborhood summary with its own features using a small neural weight matrix $W^{(l)}$ and ReLU activation.`,
          },
        ],
      },
      {
        id: 'ch9-s2',
        heading: '9.2 Graph Convolutional Networks (GCN) and Graph Attention Networks (GAT)',
        subsections: [
          {
            heading: 'Equal Averaging vs. Smart Attention Weights & Fixing Over-Smoothing',
            body: `* **Graph Convolutional Network (GCN):** Averages neighbor vectors equally after normalizing by node degree ($\\tilde{D}^{-1/2}\\tilde{A}\\tilde{D}^{-1/2}$), so ultra-connected exchange hubs don’t overwhelm tiny wallets.
* **The Over-Smoothing Danger & Skip-GCN:** Stack 4 or 5 vanilla GCN layers and everyone’s vectors blur together into mush—like mixing red, blue, and green paint until every wallet looks dull grey! Alarab et al. (2020) solved this on Elliptic with **Skip-GCN**, wiring a direct highway carrying each node’s sharp raw local features straight into the final classifier alongside the blurred graph embedding!
* **Graph Attention Network (GAT):** Suppose Wallet X received 99 tiny normal $1 tips and **1 huge $200,000 tainted transfer** from a mixer. Vanilla GCN averages all 100 neighbors almost equally, diluting the danger signal! **GAT** learns attention weights $\\alpha_{ij}$ telling the AI *which* neighbor edges deserve spotlight focus!`,
          },
        ],
      },
      {
        id: 'ch9-s3',
        heading: '9.3 Dynamic and Temporal GNNs: EvolveGCN, Skip-GCN, and T-EDGE',
        subsections: [
          {
            heading: 'Updating the Detector as Criminals Evolve Week by Week',
            body: `Static GNNs assume tomorrow’s fraud looks like last month’s fraud. Yet Chapter 5’s Elliptic case study proved criminals pivot overnight! **EvolveGCN** (Pareja et al., 2020) solves temporal drift by threading GCN weight matrices $W_t$ through an **RNN (GRU/LSTM)** across all 49 time slices—letting the model’s weights evolve smoothly across time. On Ethereum, **T-EDGE** (Lin et al., 2020) and **TTAGN** (Li et al., 2022) embed chronological transaction time gaps via temporal attention so rapid bursts stand out immediately.`,
          },
        ],
      },
      {
        id: 'ch9-s4',
        heading: '9.4 Topological Data Analysis (TDA) and Chainlets for Ransomware Detection',
        subsections: [
          {
            heading: 'Studying Loops, Connected Islands, and 24-Hour UTXO Shapes',
            body: `In **BitcoinHeist** (Akcora et al., 2020), researchers analyzed 2.9M Bitcoin address days using two geometric tools:
1. **Chainlets:** Every UTXO transaction forms an $i$-to-$j$ motif ($i$ inputs merging into $j$ outputs). Counting how often each wallet participates in ` + '`1-to-2`' + ` splits vs. ` + '`20-to-1`' + ` ransomware consolidations builds rich geometric signatures.
2. **Persistent Homology (Betti Numbers $\\beta_0, \\beta_1$):** Imagine slowly raising a similarity slider across a point cloud and counting how many separate connected islands ($\\beta_0$) merge and how many circular loops/cycles ($\\beta_1$) appear and persist! Cycles often expose circular wash-trading or round-trip laundering across 29 ransomware families even without prior labels.`,
          },
        ],
      },
      {
        id: 'ch9-s5',
        heading: '9.5 Self-Supervised & Subgraph Frameworks (PDGNN, SIEGE, Inspection-L)',
        subsections: [
          {
            heading: 'Contrastive Learning Without Labels',
            body: `Because verified scam labels stay scarce, modern leaders like **Inspection-L** (Lo et al., 2023), **PDGNN** (Chen et al., 2023), and **SIEGE** (Li et al., 2022) first pre-train GNN encoders using **self-supervised contrastive learning** on unlabeled ego-subgraphs (asking *"Are these two slightly perturbed snapshots from the same wallet’s local sub-network?"*)—achieving strong recall even with a handful of labeled fraud examples.`,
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
          'The GNN aggregation layer blends neighbor context with W_target’s own features (preserving sharp local clues via skip connections) to output a high-precision risk score.',
        ],
      },
    ],
    diagrams: [],
    equations: [
      {
        id: 'eq-9-1',
        label: 'Equation 9.1: Graph Convolutional Network (GCN) Layer Propagation Rule',
        latex: 'H^{(l+1)} = \\sigma\\left( \\tilde{D}^{-\\frac{1}{2}} \\tilde{A} \\tilde{D}^{-\\frac{1}{2}} H^{(l)} W^{(l)} \\right)',
        plainEnglish: 'Takes current node embeddings H^(l), blends each node with itself and its neighbors using degree-normalized adjacency matrix (with self-loops Ã = A + I), multiplies by learnable weights W^(l), and applies activation σ.',
        numericalExample: [
          'Take a tiny 2-node chain where Wallet A (feature = 1.0) pays Wallet B (feature = 3.0).',
          'Add self-loops (Ã = A + I) so every node also hears itself: total normalized degree d̃_A = d̃_B = 2.',
          'Normalized link weight = 1 / √(2 × 2) = 1 / 2 = 0.50.',
          'Blended message arriving at Wallet A = 0.50(1.0) + 0.50(3.0) = 0.50 + 1.50 = 2.00 before multiplying by weight W!',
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
        problem: 'Static GCN weights decay rapidly as blockchain money-laundering topology shifts over time.',
        method: 'Evolved GCN parameter weights dynamically across time steps using a Recurrent Neural Network.',
        results: 'Improved temporal resilience across evolving Elliptic Bitcoin transactions.',
      },
      {
        citation: 'Akcora, C. G., et al. (2020)',
        title: 'BitcoinHeist: Topological Data Analysis for Ransomware Detection',
        venue: 'IJCAI 2020',
        problem: 'Spotting novel ransomware families on Bitcoin before labeled examples are collected.',
        method: 'Combined 24-hour UTXO chainlets with Persistent Homology topological summaries.',
        results: 'Discovered distinct geometric signatures across 29 ransomware families and established the BitcoinHeist benchmark.',
      },
    ],
    caseStudy: {
      title: 'Case Study: Overcoming GNN Over-Smoothing with Skip-GCN and Temporal Attention',
      narrative: `When researchers first ran standard 2-layer GCNs on Elliptic (Weber et al., 2019), GCN trailed Random Forest (~0.63 vs. ~0.79 illicit F1)! Beginners were shocked: *how could a fancy Graph Neural Network lose to Decision Trees?!*

Two architectural insights solved the mystery:
1. **Skip-GCN (Alarab et al., 2020):** Because 98% of transactions are licit, averaging neighbors inside vanilla GCN diluted crisp local fraud signals! Adding skip connections concatenated each transaction’s own local features straight onto its GNN representation, pushing performance sharply upward.
2. **TTAGN (Li et al., 2022):** Treating all neighbors equally blinded GNNs to burst timing. Adding LSTM temporal attention onto edge timestamps pushed Ethereum phishing detection F1 above 92%.`,
    },
    takeaways: [
      'GNNs automate multi-hop neighborhood feature aggregation through iterative message passing.',
      'Skip connections prevent over-smoothing; GAT focuses attention onto high-risk edges; EvolveGCN handles temporal drift.',
      'Topological Data Analysis (TDA) and chainlets uncover geometric ransomware structures without family labels.',
    ],
    reviewQuestions: [
      {
        number: 1,
        question: 'What is "over-smoothing" in a deep GNN, and how does Skip-GCN cure it?',
        answer: 'Over-smoothing occurs when repeated neighborhood averaging blurs every node’s vector toward an indistinguishable average across the graph. Skip-GCN preserves sharp local identity via direct skip concatenation.',
      },
      {
        number: 2,
        question: 'Why does a Graph Attention Network (GAT) beat vanilla GCN when a normal wallet receives 50 harmless transfers and 1 stolen mixer transfer?',
        answer: 'Vanilla GCN averages all 51 neighbors similarly, diluting the 1 stolen transfer, whereas GAT learns edge attention weights α_ij to spotlight the suspicious transfer.',
      },
      {
        number: 3,
        question: 'How does Topological Data Analysis (TDA) use Betti number β₁ to spot wash trading?',
        answer: 'Betti number β₁ counts persistent circular loops/cycles in transaction graphs—exposing circular A→B→C→A wash-trading and round-trip laundering loops.',
      },
    ],
    references: [
      'Akcora, C. G., et al. (2020). BitcoinHeist: Topological data analysis for ransomware detection. IJCAI 2020, 4439–4445.',
      'Alarab, I., Prakoonwit, S., & Nacer, M. I. (2020). Competence of graph convolutional networks for AML in Bitcoin. ACM ICMLT.',
      'Li, S., et al. (2022). TTAGN: Temporal transaction aggregation graph network for Ethereum phishing scams detection. ACM WWW 2022.',
      'Li, S., et al. (2022b). SIEGE: Self-supervised incremental deep graph learning. ACM MM 2022.',
      'Lin, D., et al. (2020). T-EDGE: Temporal weighted multidigraph embedding. Frontiers in Physics.',
      'Lo, W. W., et al. (2023). Inspection-L: Self-supervised GNN embeddings for money laundering. Applied Intelligence.',
      'Pareja, A., et al. (2020). EvolveGCN: Evolving graph convolutional networks. AAAI 2020.',
    ],
  },
];
