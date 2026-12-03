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
    'Antosh Madappa Dyade',
    'Maheshwari Antosh Dyade',
    'Dr. Sai Prasad Potharaju',
  ],
  edition: 'First Edition, 2026',
  isbn: '978-1-962026-01-4 (Print Edition) · 978-1-962026-02-1 (Digital Academic Edition)',
  publisher: 'Dyade & Potharaju Academic Press',
  targetAudience:
    'Undergraduate students, educators, cybersecurity newcomers, and interdisciplinary learners with zero prior background in blockchain or machine learning.',
};

export const TABLE_OF_CONTENTS: TocEntry[] = [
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
    title: 'Appendices, Glossary, and Master Bibliography',
    sections: [
      'Appendix A: Master Compendium of 54 Seminal Research Papers on Blockchain Anomaly Detection',
      'Appendix B: Beginner’s Step-by-Step Python Code Walkthrough for Detecting Anomalous Transactions',
      'Comprehensive Glossary of Terms (A to Z)',
      'Master Bibliography',
    ],
  },
];

export const FRONT_MATTER_MARKDOWN = `# Guardians of the Ledger

## A Beginner’s Guide to Anomalous Transaction Detection in Blockchain Systems

**Authors:** Antosh Madappa Dyade, Maheshwari Antosh Dyade, Dr. Sai Prasad Potharaju  
**Edition:** First Edition, 2026  
**Target Audience:** Beginners, Undergraduate Students, and Newcomers to Blockchain & Machine Learning  
**Publisher:** Dyade & Potharaju Academic Press  

---

### Copyright & Publisher Disclaimer Page

Copyright © 2026 by Antosh Madappa Dyade, Maheshwari Antosh Dyade, and Dr. Sai Prasad Potharaju.

All rights reserved. No part of this publication may be reproduced, distributed, or transmitted in any form or by any means, including photocopying, recording, or other electronic or mechanical methods, without the prior written permission of the authors and publisher, except in the case of brief quotations embodied in critical reviews, classroom instruction, and certain other noncommercial uses permitted by copyright law.

**First Edition: 2026**  
**ISBN-13 (Print Edition):** 978-1-962026-01-4  
**ISBN-13 (Digital Academic Edition):** 978-1-962026-02-1  

**Academic & Educational Disclaimer:**  
This textbook is written strictly for educational, academic research, and defensive cybersecurity purposes. All real-world cryptocurrency incidents, smart contract exploits, wallet addresses, and blockchain forensic case studies discussed in this volume are derived from publicly available ledger records and peer-reviewed academic literature. The code examples in Appendix B and throughout the chapters are intended for defensive anomaly detection, financial forensics education, and research reproducibility. Neither the authors nor the publisher assume responsibility for financial, legal, or operational decisions made using the methodologies described herein, nor do they endorse any specific cryptocurrency asset, trading platform, or commercial forensic vendor.

Printed and typeset in clean archival Markdown for print-ready academic distribution.

---

### Dedication Page

*To curious beginners everywhere who dare to ask how trust works without a middleman—and how mathematics and machine intelligence can keep open digital communities safe.*

*To our families, students, and research mentors whose patience, late-night questions, and unwavering encouragement turned complex whitepapers into clear, teachable stories.*

---

### About the Authors

#### Antosh Madappa Dyade
Antosh Madappa Dyade is a technology researcher, educator, and systems architect specializing in distributed ledger infrastructure, financial data forensics, and applied artificial intelligence. With extensive experience bridging foundational computer science principles and practical engineering workflows, his work focuses on demystifying cryptographic protocols and machine learning pipelines for undergraduate learners and industry newcomers. He has led curriculum initiatives in secure decentralized systems and reproducible data science.

#### Maheshwari Antosh Dyade
Maheshwari Antosh Dyade is a researcher and technical educator specializing in data analytics, algorithmic anomaly detection, and educational pedagogy for emerging technologies. Her research examines how visual analogies, structured graph representations, and interpretable machine learning models empower non-specialists to understand financial security and cyber-threat intelligence. She is deeply committed to accessible STEM writing that eliminates unnecessary jargon while preserving rigorous technical accuracy.

#### Dr. Sai Prasad Potharaju
Dr. Sai Prasad Potharaju is a distinguished academician, researcher, and mentor in computer science, machine learning, and cybersecurity analytics. Having authored and reviewed numerous peer-reviewed publications across IEEE, ACM, and Springer venues, his research spans graph representation learning, network intrusion detection, ensemble classification under extreme class imbalance, and blockchain security forensics. He advises undergraduate and doctoral scholars on building resilient, transparent, and mathematically grounded AI defense systems.

---

### Preface

#### Why This Book Was Written

Imagine walking into a bustling public square where millions of people trade digital coins every minute—and every single receipt is written onto a giant glass wall that anyone in the world can inspect, yet nobody's real legal name appears on the receipts. That giant glass wall is a **blockchain**. When Satoshi Nakamoto introduced Bitcoin in 2008 and Vitalik Buterin introduced Ethereum in 2013–2014, they solved a decades-old computer science riddle: how strangers across the globe can agree on who owns what without trusting a central bank or clearinghouse.

Yet transparency without oversight created an unexpected paradox. Because public blockchains allow anyone to create millions of pseudonymous addresses in seconds without showing a passport, cybercriminals quickly began exploiting these open networks for phishing scams, ransomware extortion, smart contract Ponzi schemes, flash loan market manipulation, and cross-chain money laundering. At the same time, those very same public ledgers give defenders an unprecedented superpower: every single stolen coin leaves a permanent, mathematically verifiable footprint on the chain.

Over the past decade, hundreds of brilliant researchers in IEEE, ACM, and Springer journals have built AI systems—ranging from **Isolation Forests** and **Autoencoders** to **Graph Neural Networks (GNNs)** and **Topological Data Analysis**—to automatically spot suspicious transactions hidden among billions of ordinary transfers. Unfortunately, almost all of that knowledge remains locked inside dense academic papers filled with intimidating notation like $A \\in \\mathbb{R}^{N \\times N}$, Bellman-Ford graph embeddings, and cryptographic proofs.

*Guardians of the Ledger* was written to tear down that barrier. Whether you are a first-year undergraduate student, a software developer curious about Web3 security, a compliance analyst, or a self-taught learner who has never trained a machine learning model before, this book walks beside you from day one.

#### How Beginners Should Read This Book

Every chapter in this textbook follows a predictable, beginner-first learning architecture designed so you never feel lost:

1. **Start with the Everyday Analogy:** Before introducing a single technical term or formula, we ground every topic in a physical story—like a village glass notebook, tamper-evident wax seals, or spotting a pickpocket in a crowded train station.
2. **Walk Through the Visual Diagrams:** Never skip the figures. Every major mechanism includes a step-by-step diagram and a plain-English walkthrough showing exactly how data moves from left to right.
3. **Trace the Small-Number Math:** Instead of throwing abstract calculus at you, we work out every algorithm—from cryptographic hashing to anomaly scoring—using tiny, hand-calculable numbers (like $3$, $7$, and $19$) that you can verify with a pocket calculator.
4. **Connect Concepts to Real Peer-Reviewed Research:** Each chapter translates landmark IEEE, ACM, and Springer papers into plain language (*What problem did they face? What clever method did they build? What did they discover?*).
5. **Practice with Real Case Studies and Code:** Work through the review questions at the end of each chapter, and when you are ready to run real anomaly detection on your own laptop, turn to **Appendix B** for a line-by-line Python laboratory.

You do not need to memorize formulas to become a Guardian of the Ledger. You need curiosity, patience, and a willingness to follow the trail one block at a time.

---

### Detailed Table of Contents

#### Front Matter
* Title Page
* Copyright & Publisher Disclaimer Page
* Dedication Page
* About the Authors
* Preface
* Detailed Table of Contents

#### Part I: The Architecture of Trustless Ledgers
* **Chapter 1: Foundations of Blockchain and Digital Ledgers**
  * 1.1 From Centralized Ledgers to Distributed Consensus
  * 1.2 Anatomy of a Block and Cryptographic Linking
  * 1.3 Cryptographic Hash Functions and the Avalanche Effect
  * 1.4 Merkle Trees: Verifying Thousands of Transactions in Seconds
  * 1.5 Public-Key Cryptography and Digital Signatures
  * 1.6 Transaction Models: Bitcoin UTXO vs. Ethereum Account/Balance Model
  * 1.7 Why Transparency Creates a New Battlefield: Blockchain Anomaly Detection
  * Mathematical & Algorithmic Intuition · Key Research Papers · Case Study · Review Questions & Answers · References
* **Chapter 2: Consensus Protocols, Mining, and Network Telemetry**
  * 2.1 The Byzantine Generals Problem in Everyday Terms
  * 2.2 Proof of Work (PoW): Computational Puzzles and Energy Economics
  * 2.3 Proof of Stake (PoS): Validators, Slashing, and Ethereum’s Merge
  * 2.4 Mempools, Block Propagation, and Network-Layer Anomalies
  * 2.5 Sybil Attacks, Eclipse Attacks, and 51% Majority Risks
* **Chapter 3: Smart Contracts, Tokens, and Decentralized Finance (DeFi)**
  * 3.1 Vending Machines Made of Code: How Smart Contracts Work
  * 3.2 Inside the Ethereum Virtual Machine (EVM) and Gas Mechanics
  * 3.3 ERC-20 Fungible Tokens, Stablecoins, and Automated Market Makers
  * 3.4 Flash Loans: Borrowing Millions Without Collateral in One Transaction
  * 3.5 Smart Contract Vulnerabilities: Reentrancy, Integer Overflow, and Oracle Drift

#### Part II: The Anatomy of Blockchain Crime & Anomalies
* **Chapter 4: Taxonomy of Anomalous and Illicit Blockchain Transactions**
  * 4.1 Defining “Anomalous” vs. “Illicit” in Pseudonymous Ledgers
  * 4.2 Phishing Scams, Rug Pulls, and Smart Ponzi Schemes
  * 4.3 Ransomware Payments, Darknet Markets, and Extortion Flows
  * 4.4 Money Laundering Mechanics: Peel Chains, Mixers, and CoinJoin
  * 4.5 DeFi Exploits, Bridge Hacks, and Cross-Chain Laundering
* **Chapter 5: Blockchain Data Engineering and Transaction Graph Construction**
  * 5.1 Extracting Raw Blocks via RPC Nodes, BlockSci, and XBlock
  * 5.2 Address Clustering Heuristics: Multi-Input and Change-Address Rules
  * 5.3 Modeling Ledgers as Graphs: Homogeneous, Heterogeneous, and Temporal Graphs
  * 5.4 Feature Engineering: Local Transaction Features vs. Aggregated Neighborhood Features
  * 5.5 Benchmark Datasets: Elliptic, BitcoinHeist, XBlock-ETH, and Chartalist

#### Part III: Machine Learning & AI Guardians
* **Chapter 6: Statistical Baselines and Classical Unsupervised Anomaly Detection**
  * 6.1 Why Labels Are Scarce: The Positive-Unlabeled (PU) Challenge
  * 6.2 Z-Score, Interquartile Range, and Benford’s Law on Transaction Volumes
  * 6.3 Distance and Density Methods: k-Means, Trimmed k-Means, and Local Outlier Factor
  * 6.4 Isolation Forest: Why Anomalies Are Easier to Isolate Than Normal Flows
  * 6.5 One-Class Support Vector Machines (OC-SVM) for Behavioral Boundaries
* **Chapter 7: Supervised Learning and Ensemble Guardians**
  * 7.1 Logistic Regression and Decision Trees for Interpretable Forensics
  * 7.2 Random Forests and XGBoost on the Elliptic Bitcoin Dataset
  * 7.3 Handling Extreme Class Imbalance: SMOTE, Focal Loss, and Cost-Sensitive Learning
  * 7.4 Evaluation Metrics That Actually Matter: Why Accuracy Lies and PR-AUC Rules
  * 7.5 Explainable AI (SHAP and LIME) for Regulatory and Legal Compliance
* **Chapter 8: Deep Learning and Reconstruction-Based Anomaly Detection**
  * 8.1 Neural Networks from Scratch: Perceptrons, Gradients, and Embeddings
  * 8.2 Autoencoders (AE) and Variational Autoencoders (VAE) for Reconstruction Error
  * 8.3 Sequence Modeling with LSTMs and Transformers for Account Timelines
  * 8.4 Network Embedding Algorithms: DeepWalk, Node2Vec, and trans2vec
  * 8.5 Detecting Smart Ponzi Contracts from EVM Opcodes Using Deep Learning
* **Chapter 9: Graph Neural Networks (GNNs) and Topological Data Analysis**
  * 9.1 Message Passing Intuition: Learning From Your Financial Neighbors
  * 9.2 Graph Convolutional Networks (GCN) and Graph Attention Networks (GAT)
  * 9.3 Dynamic and Temporal GNNs: EvolveGCN, Skip-GCN, and T-EDGE
  * 9.4 Topological Data Analysis (TDA) and Chainlets for Ransomware Detection
  * 9.5 Self-Supervised and Subgraph Sampling Frameworks (PDGNN and SIEGE)

#### Part IV: Real-World Operations, Case Studies, and Frontiers
* **Chapter 10: Real-World Forensic Case Studies, Real-Time Defense, and Future Trends**
  * 10.1 Case Study I: Tracing the 2016 Bitfinex Hack and Multi-Year Peel Chains
  * 10.2 Case Study II: The Ronin Bridge ($625M) and Euler Finance Flash Loan Exploit
  * 10.3 Real-Time Mempool Defense: Front-Running Mitigations (FlashGuard & FrontDef)
  * 10.4 Privacy Coins, Zero-Knowledge Proofs, and Federated Anomaly Detection
  * 10.5 Large Language Models (LLMs) and Autonomous Auditing Agents (2025–2030)

#### Back Matter
* **Appendix A:** Master Compendium of 54 Seminal Research Papers on Blockchain Anomaly Detection
* **Appendix B:** Beginner’s Step-by-Step Python Code Walkthrough for Detecting Anomalous Transactions on a Sample Blockchain Dataset
* **Comprehensive Glossary of Terms (A to Z)**
* **Master Bibliography**
`;
