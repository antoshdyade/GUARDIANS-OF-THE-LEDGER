export interface TocEntry {
  number: string;
  title: string;
  part?: string;
  sections: string[];
}

export const BOOK_META = {
  title: 'Guardians of the Ledger',
  subtitle: 'A Beginner’s Guide to Anomalous Transaction Detection in Blockchain Systems',
  authors: [
    'Antosh Madappa Dyade¹*',
    'Maheshwari Antosh Dyade²',
    'Mr. Krishan Antosh Dyade³',
  ],
  authorAffiliations: [
    {
      marker: '1*',
      name: 'Antosh Madappa Dyade',
      role: 'Assistant Professor (Corresponding Author)',
      affiliation: 'Shri Vithal Education & Research Institute, College of Engineering, Pandharpur, Maharashtra, India',
      email: 'amd@dyade.in',
    },
    {
      marker: '2',
      name: 'Maheshwari Antosh Dyade',
      role: 'Assistant Professor',
      affiliation: 'Shri Vithal Education & Research Institute, College of Engineering, Pandharpur, Maharashtra, India',
    },
    {
      marker: '3',
      name: 'Mr. Krishan Antosh Dyade',
      role: 'Student',
      affiliation: 'Karnataka Public School, Aurad(B), Karnataka, India',
    },
  ],
  edition: 'First Edition, 2026',
  isbn: 'Assigned via Amazon KDP / Print & Kindle Digital Edition Record (2026)',
  publisher: 'Dyade Academic Press',
  trimSize: '6" × 9" Standard Amazon KDP Paperback & Textbook Format',
  targetAudience:
    'Absolute beginners, undergraduate students, educators, cybersecurity newcomers, and interdisciplinary learners with zero prior background in blockchain or machine learning.',
};

export const FRONT_MATTER_EXTENDED = {
  copyright: `Copyright © 2026 by Antosh Madappa Dyade¹*, Maheshwari Antosh Dyade², and Mr. Krishan Antosh Dyade³.

All rights reserved. No part of this publication may be reproduced, distributed, or transmitted in any form or by any means, including photocopying, recording, or other electronic or mechanical methods, without the prior written permission of the authors and publisher, except in the case of brief quotations embodied in critical reviews, classroom instruction, and certain other noncommercial uses permitted by copyright law.

**Authors & Affiliations:**
- **Antosh Madappa Dyade¹*** — Assistant Professor, Shri Vithal Education & Research Institute, College of Engineering, Pandharpur (Corresponding Author: amd@dyade.in)
- **Maheshwari Antosh Dyade²** — Assistant Professor, Shri Vithal Education & Research Institute, College of Engineering, Pandharpur
- **Mr. Krishan Antosh Dyade³** — Student, Karnataka Public School, Aurad(B)

**First Edition: 2026**
**Paperback Trim Format:** 6" × 9" (15.24 cm × 22.86 cm) Standard Textbook Layout
**Edition Record:** Print-on-Demand Paperback & Kindle Digital Academic Edition

**Academic & Educational Disclaimer:** This textbook is written strictly for educational, academic research, and defensive cybersecurity purposes. All real-world cryptocurrency incidents, smart contract exploits, wallet addresses, and blockchain forensic case studies discussed in this volume are derived from publicly available ledger records and peer-reviewed academic literature. The Python laboratories and machine learning architectures in this textbook are intended solely for defensive anomaly detection, financial forensics education, and reproducible academic study. Neither the authors nor the publisher assume responsibility for financial, legal, or operational decisions made using the methodologies described herein.`,
  declaration: `We, the undersigned authors—**Antosh Madappa Dyade¹*** (Corresponding Author; Assistant Professor, Shri Vithal Education & Research Institute, College of Engineering, Pandharpur), **Maheshwari Antosh Dyade²** (Assistant Professor, Shri Vithal Education & Research Institute, College of Engineering, Pandharpur), and **Mr. Krishan Antosh Dyade³** (Student, Karnataka Public School, Aurad(B))—hereby formally declare the following regarding this textbook manuscript titled *Guardians of the Ledger: A Beginner’s Guide to Anomalous Transaction Detection in Blockchain Systems* (First Edition, 2026):

1. **Authorship & Institutional Attribution:** Every chapter, pedagogical analogy, mathematical walkthrough, Python laboratory, and analytical synthesis in this volume is the original collaborative work of the three named authors listed above. Antosh Madappa Dyade serves as the first and corresponding author responsible for editorial integrity, technical review, and publication correspondence.
2. **Originality & Academic Citation Integrity:** This manuscript has not been previously published in whole or submitted elsewhere under conflicting copyright terms. All foundational concepts, datasets, metrics, and findings from peer-reviewed IEEE, ACM, Springer, USENIX, and NeurIPS literature are faithfully summarized in beginner-accessible language and transparently cited in both chapter references and the Master Bibliography.
3. **Ethical Research & Defensive Cybersecurity Scope:** All transaction tracing examples, smart contract vulnerability analyses, and machine learning anomaly detection scripts are created exclusively for educational instruction, academic scholarship, and lawful defensive cybersecurity applications. No private wallet keys, confidential personal data, or offensive exploitation tools are included.
4. **Approval & Conflict-of-Interest Disclosure:** All listed authors have reviewed and approved the final submission-ready manuscript, affirm full accountability for its academic accuracy, and declare zero undisclosed financial or institutional conflicts of interest.
5. **Memorial Tribute Affirmation:** This First Edition is respectfully dedicated in loving memory of Late Shri **Mahadevppa Kallappa Dyade**, father of the corresponding author, whose enduring values of humility, discipline, and dedication to learning inspired the completion of this book.`,
  dedication: `In Loving Memory of My Beloved Father,
**Late Shri Mahadevppa Kallappa Dyade**
*(Forever Remembered, Forever Guided by Your Light)*

Though he is no longer with us in person, his wisdom, integrity, quiet strength, sacrifices, and unwavering belief in the transformative power of education live on in every page of this book.

We also dedicate this work to curious beginners, school and university students, and lifelong learners everywhere who dare to ask how mathematical truth and artificial intelligence can keep open digital communities safe.`,
  acknowledgments: `Writing a 300+ page beginner-to-advanced textbook that bridges distributed ledger engineering, graph theory, and statistical machine learning requires both academic rigor and steady encouragement from our home institutions and families.

We express our sincere gratitude to the leadership, faculty colleagues, and students of **Shri Vithal Education & Research Institute, College of Engineering, Pandharpur** for fostering a vibrant research and teaching environment where complex engineering ideas can be refined into clear classroom lessons. We likewise extend warm appreciation to **Karnataka Public School, Aurad(B)** for encouraging young student curiosity in foundational computing, algorithmic thinking, and disciplined STEM study.

Finally, we thank the global open-source and academic research communities behind Bitcoin, Ethereum, scikit-learn, PyTorch Geometric, Elliptic, and XBlock for making public datasets and reproducible tools freely accessible to learners around the world.`,
  authors: [
    {
      name: 'Antosh Madappa Dyade¹* (Corresponding Author)',
      affiliation: 'Assistant Professor, Shri Vithal Education & Research Institute, College of Engineering, Pandharpur',
      bio: `Antosh Madappa Dyade serves as Assistant Professor at Shri Vithal Education & Research Institute, College of Engineering, Pandharpur. As a technology researcher, educator, and systems architect specializing in distributed ledger infrastructure, financial data forensics, and applied artificial intelligence, his work focuses on demystifying cryptographic protocols and machine learning pipelines for undergraduate learners and industry newcomers. He leads curriculum and research initiatives in secure decentralized systems, transaction graph analysis, and reproducible data science (Correspondence: amd@dyade.in).`,
    },
    {
      name: 'Maheshwari Antosh Dyade²',
      affiliation: 'Assistant Professor, Shri Vithal Education & Research Institute, College of Engineering, Pandharpur',
      bio: `Maheshwari Antosh Dyade serves as Assistant Professor at Shri Vithal Education & Research Institute, College of Engineering, Pandharpur. She is a researcher and technical educator specializing in data analytics, algorithmic anomaly detection, and educational pedagogy for emerging technologies. Her research examines how everyday visual analogies, structured graph representations, and interpretable machine learning models empower non-specialists to understand financial security and cyber-threat intelligence while preserving rigorous technical accuracy.`,
    },
    {
      name: 'Mr. Krishan Antosh Dyade³',
      affiliation: 'Student, Karnataka Public School, Aurad(B)',
      bio: `Mr. Krishan Antosh Dyade is a young student researcher at Karnataka Public School, Aurad(B), whose fresh beginner perspective, curiosity in mathematics and Python programming, and meticulous testing of everyday analogies helped ensure that every single chapter of this book remains genuinely understandable to first-time learners with zero prior background in blockchain or artificial intelligence.`,
    },
  ],
  preface: `Imagine walking into a bustling public square where millions of people trade digital coins every minute—and every single receipt is written onto a giant glass wall that anyone in the world can inspect, yet nobody’s real legal name appears on the receipts. That giant glass wall is a **blockchain**. When Satoshi Nakamoto introduced Bitcoin in 2008 and Vitalik Buterin introduced Ethereum in 2013–2014, they solved a decades-old computer science riddle: how strangers across the globe can agree on who owns what without trusting a central bank or clearinghouse.

Yet transparency without oversight created an unexpected paradox. Because public blockchains allow anyone to create millions of pseudonymous addresses in seconds without showing a passport, cybercriminals quickly began exploiting these open networks for phishing scams, ransomware extortion, smart contract Ponzi schemes, flash loan market manipulation, and cross-chain money laundering. At the same time, those very same public ledgers give defenders an unprecedented superpower: every single stolen coin leaves a permanent, mathematically verifiable footprint on the chain.

Over the past decade, hundreds of researchers in IEEE, ACM, and Springer journals built AI systems—ranging from **Isolation Forests** and **Autoencoders** to **Graph Neural Networks (GNNs)** and **Topological Data Analysis**—to spot suspicious transactions hidden among billions of ordinary transfers. Unfortunately, most of that knowledge remains locked inside dense papers filled with intimidating notation.

*Guardians of the Ledger* was written in **simple, easy English** specifically to tear down that barrier. Whether you are a complete fresher who does not know what a hash function or a neural network is, a university student preparing a final-year capstone project, or an engineer entering Web3 security, this 300+ page comprehensive edition starts from zero and guides you step by step all the way to cutting-edge Graph Neural Networks and real-time mempool defense.

#### How Beginners Should Read This Book (The 5-Step Method)
1. **Begin With the Everyday Story:** Every chapter opens with a plain physical analogy (village notebooks, glass mailboxes, vending machines, airport security) before introducing technical terms.
2. **Trace the Diagrams & Figures Slowly:** Each diagram includes a numbered step-by-step walkthrough showing exactly how values move across the network.
3. **Verify the Small-Number Math Yourself:** Rather than skipping equations, grab a phone calculator and follow our tiny 2-digit numerical examples.
4. **Learn From Peer-Reviewed Studies:** Each chapter translates major IEEE, ACM, and Springer papers into simple takeaways (*Problem → Method → Results*).
5. **Run the Python Lab & Review Questions:** Practice with the self-study questions at the end of every chapter and execute the hands-on code in Appendix B.`,
  primerTitle: 'Zero-Prerequisite Primer: Numbers, Bits, Python & Basic Math You Need (And Nothing More!)',
  primerBody: `If you opened this textbook feeling nervous because you have never studied cryptography, linear algebra, or Python programming before, pause and take a deep breath. You only need four everyday building blocks to understand every single page of this book:

1. **Bits, Bytes, and Hexadecimal Labels:** Computers store everything as 0s and 1s (**bits**). Because writing 256 zeros and ones is hard for humans to read, blockchain explorers group every 4 bits into one **hexadecimal** character (` + '`0–9` and `a–f`' + `). That is why a 256-bit Bitcoin or Ethereum fingerprint appears as a 64-character string like \`0000a9f2c3...\`.
2. **Percentages, Averages, and Standard Deviation:** An **average (mean, $\\mu$)** adds values together and divides by how many there are. **Standard deviation ($\\sigma$)** simply asks: *"On a normal day, how much do numbers wobble around that average?"* If normal lunch costs $10 ± $2, a $200 lunch wobbles 95 standard deviations away—an obvious anomaly!
3. **Graphs as Corkboards With Pins and Yarn:** Whenever you hear the scary academic phrase *"Directed Temporal Heterogeneous Graph,"* picture a wooden corkboard. Wallet addresses are **pushpins (nodes)**, payments are **arrows of yarn (edges)** connecting sender to receiver, and little sticky notes record the **timestamp and dollar amount**.
4. **Functions as Input-Output Recipes:** When we write $f(x) = 2x + 1$, imagine a kitchen blender: drop a number $x$ in the top, follow the recipe, and one number comes out the bottom. Every machine learning model in Part III—from Logistic Regression to Graph Neural Networks—is simply a recipe whose adjustable knobs (**weights**) get tuned automatically from data!`,
};

export const TABLE_OF_CONTENTS: TocEntry[] = [
  {
    number: 'Front Matter',
    title: 'Preliminaries & Zero-Prerequisite Primer',
    sections: [
      'Title Page & Copyright Disclaimer',
      'Authors’ Declaration Statement',
      'Dedication (In Loving Memory of Late Mahadevppa Kallappa Dyade)',
      'Acknowledgments & About the Authors',
      'Preface: How Beginners Should Read This Book',
      'Zero-Prerequisite Primer: Bits, Averages, Corkboard Graphs & Functions',
    ],
  },
  {
    number: 'Part I',
    title: 'The Architecture of Trustless Ledgers',
    part: 'Foundations of Distributed Systems & Cryptography',
    sections: [],
  },
  {
    number: 'Chapter 1',
    title: 'Foundations of Blockchain and Digital Ledgers',
    sections: [
      '1.1 From Centralized Ledgers to Distributed Consensus',
      '1.2 Anatomy of a Block and Cryptographic Linking',
      '1.3 Cryptographic Hash Functions and the Avalanche Effect',
      '1.4 Merkle Trees: Verifying Thousands of Transactions in Seconds',
      '1.5 Public-Key Cryptography and Digital Signatures',
      '1.6 Transaction Models: Bitcoin UTXO vs. Ethereum Account Model',
      '1.7 Why Transparency Creates a New Battlefield: Blockchain Anomaly Detection',
    ],
  },
  {
    number: 'Chapter 2',
    title: 'Consensus Protocols, Mining, and Network Telemetry',
    sections: [
      '2.1 The Byzantine Generals Problem in Everyday Terms',
      '2.2 Proof of Work (PoW): Computational Puzzles and Energy Economics',
      '2.3 Proof of Stake (PoS): Validators, Slashing, and Ethereum’s Merge',
      '2.4 Mempools, Block Propagation, and Network-Layer Anomalies',
      '2.5 Sybil Attacks, Eclipse Attacks, and 51% Majority Risks',
    ],
  },
  {
    number: 'Chapter 3',
    title: 'Smart Contracts, Tokens, and Decentralized Finance (DeFi)',
    sections: [
      '3.1 Vending Machines Made of Code: How Smart Contracts Work',
      '3.2 Inside the Ethereum Virtual Machine (EVM) and Gas Mechanics',
      '3.3 ERC-20 Fungible Tokens, Stablecoins, and Automated Market Makers',
      '3.4 Flash Loans: Borrowing Millions Without Collateral in One Transaction',
      '3.5 Smart Contract Vulnerabilities: Reentrancy, Integer Overflow, and Oracle Drift',
    ],
  },
  {
    number: 'Part II',
    title: 'The Anatomy of Blockchain Crime & Anomalies',
    part: 'Threat Taxonomies & On-Chain Forensics',
    sections: [],
  },
  {
    number: 'Chapter 4',
    title: 'Taxonomy of Anomalous and Illicit Blockchain Transactions',
    sections: [
      '4.1 Defining “Anomalous” vs. “Illicit” in Pseudonymous Ledgers',
      '4.2 Phishing Scams, Rug Pulls, and Smart Ponzi Schemes',
      '4.3 Ransomware Payments, Darknet Markets, and Extortion Flows',
      '4.4 Money Laundering Mechanics: Peel Chains, Mixers, and CoinJoin',
      '4.5 DeFi Exploits, Bridge Hacks, and Cross-Chain Laundering',
    ],
  },
  {
    number: 'Chapter 5',
    title: 'Blockchain Data Engineering and Transaction Graph Construction',
    sections: [
      '5.1 Extracting Raw Blocks via RPC Nodes, BlockSci, and XBlock',
      '5.2 Address Clustering Heuristics: Multi-Input and Change-Address Rules',
      '5.3 Modeling Ledgers as Graphs: Homogeneous, Heterogeneous, and Temporal Graphs',
      '5.4 Feature Engineering: Local Transaction Features vs. Aggregated Neighborhood Features',
      '5.5 Benchmark Datasets: Elliptic, BitcoinHeist, XBlock-ETH, and Chartalist',
    ],
  },
  {
    number: 'Part III',
    title: 'Machine Learning & AI Guardians',
    part: 'Statistical, Unsupervised, Deep, and Graph-Based Detection',
    sections: [],
  },
  {
    number: 'Chapter 6',
    title: 'Statistical Baselines and Classical Unsupervised Anomaly Detection',
    sections: [
      '6.1 Why Labels Are Scarce: The Positive-Unlabeled (PU) Challenge',
      '6.2 Z-Score, Interquartile Range, and Benford’s Law on Transaction Volumes',
      '6.3 Distance and Density Methods: k-Means, Trimmed k-Means, and Local Outlier Factor',
      '6.4 Isolation Forest: Why Anomalies Are Easier to Isolate Than Normal Flows',
      '6.5 One-Class Support Vector Machines (OC-SVM) for Behavioral Boundaries',
    ],
  },
  {
    number: 'Chapter 7',
    title: 'Supervised Learning and Ensemble Guardians',
    sections: [
      '7.1 Logistic Regression and Decision Trees for Interpretable Forensics',
      '7.2 Random Forests and XGBoost on the Elliptic Bitcoin Dataset',
      '7.3 Handling Extreme Class Imbalance: SMOTE, Focal Loss, and Cost-Sensitive Learning',
      '7.4 Evaluation Metrics That Actually Matter: Why Accuracy Lies and PR-AUC Rules',
      '7.5 Explainable AI (SHAP and LIME) for Regulatory and Legal Compliance',
    ],
  },
  {
    number: 'Chapter 8',
    title: 'Deep Learning and Reconstruction-Based Anomaly Detection',
    sections: [
      '8.1 Neural Networks from Scratch: Perceptrons, Gradients, and Embeddings',
      '8.2 Autoencoders (AE) and Variational Autoencoders (VAE) for Reconstruction Error',
      '8.3 Sequence Modeling with LSTMs and Transformers for Account Timelines',
      '8.4 Network Embedding Algorithms: DeepWalk, Node2Vec, and trans2vec',
      '8.5 Detecting Smart Ponzi Contracts from EVM Opcodes Using Deep Learning',
    ],
  },
  {
    number: 'Chapter 9',
    title: 'Graph Neural Networks (GNNs) and Topological Data Analysis',
    sections: [
      '9.1 Message Passing Intuition: Learning From Your Financial Neighbors',
      '9.2 Graph Convolutional Networks (GCN) and Graph Attention Networks (GAT)',
      '9.3 Dynamic and Temporal GNNs: EvolveGCN, Skip-GCN, and T-EDGE',
      '9.4 Topological Data Analysis (TDA) and Chainlets for Ransomware Detection',
      '9.5 Self-Supervised and Subgraph Sampling Frameworks (PDGNN and SIEGE)',
    ],
  },
  {
    number: 'Part IV',
    title: 'Real-World Operations, Case Studies, and Frontiers',
    part: 'Applied Forensics & Future Horizons',
    sections: [],
  },
  {
    number: 'Chapter 10',
    title: 'Real-World Forensic Case Studies, Real-Time Defense, and Future Trends',
    sections: [
      '10.1 Case Study I: Tracing the 2016 Bitfinex Hack and Multi-Year Peel Chains',
      '10.2 Case Study II: The Ronin Bridge ($625M) and Euler Finance Flash Loan Exploit',
      '10.3 Real-Time Mempool Defense: Front-Running Mitigations (FlashGuard & FrontDef)',
      '10.4 Privacy Coins, Zero-Knowledge Proofs, and Federated Anomaly Detection',
      '10.5 Large Language Models (LLMs) and Autonomous Auditing Agents (2025–2030)',
    ],
  },
  {
    number: 'Back Matter',
    title: 'Appendices, Publishing Guide, Glossary & Bibliography',
    sections: [
      'Appendix A: Master Compendium of 54 Seminal Research Papers on Blockchain Anomaly Detection',
      'Appendix B: Beginner’s Step-by-Step Python Code Walkthrough for Detecting Anomalous Transactions',
      'Appendix C: Zero-Cost Amazon KDP Publishing & Formatting Guide (Make Available Globally for Free)',
      'Comprehensive Glossary of Terms (A to Z)',
      'Master Bibliography',
    ],
  },
];

export const FRONT_MATTER_MARKDOWN = `# Guardians of the Ledger

## A Beginner’s Guide to Anomalous Transaction Detection in Blockchain Systems

**Authors:**  
1. **Antosh Madappa Dyade¹\*** — *Assistant Professor, Shri Vithal Education & Research Institute, College of Engineering, Pandharpur* (Corresponding Author: amd@dyade.in)  
2. **Maheshwari Antosh Dyade²** — *Assistant Professor, Shri Vithal Education & Research Institute, College of Engineering, Pandharpur*  
3. **Mr. Krishan Antosh Dyade³** — *Student, Karnataka Public School, Aurad(B)*  

**Edition:** First Edition, 2026  
**Format:** ${BOOK_META.trimSize}  
**Target Audience:** ${BOOK_META.targetAudience}  
**Publisher:** ${BOOK_META.publisher}  

---

### Copyright & Publisher Disclaimer Page

${FRONT_MATTER_EXTENDED.copyright}

---

### Authors’ Declaration Statement

${FRONT_MATTER_EXTENDED.declaration}

---

### Dedication Page

${FRONT_MATTER_EXTENDED.dedication}

---

### Acknowledgments

${FRONT_MATTER_EXTENDED.acknowledgments}

---

### About the Authors

${FRONT_MATTER_EXTENDED.authors.map((a) => `#### ${a.name}\n*${a.affiliation}*\n\n${a.bio}`).join('\n\n')}

---

### Preface

#### Why This Book Was Written

${FRONT_MATTER_EXTENDED.preface}

---

### ${FRONT_MATTER_EXTENDED.primerTitle}

${FRONT_MATTER_EXTENDED.primerBody}

---

### Detailed Table of Contents

${TABLE_OF_CONTENTS.map((entry) => {
  const head = entry.part
    ? `#### ${entry.number}: ${entry.title} (*${entry.part}*)`
    : `* **${entry.number}: ${entry.title}**`;
  const subs = entry.sections.map((s) => `  * ${s}`).join('\n');
  return subs ? `${head}\n${subs}` : head;
}).join('\n')}
`;
