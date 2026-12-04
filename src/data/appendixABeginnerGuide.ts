export const APPENDIX_A_BEGINNER_GUIDE = {
  title: 'Beginner’s Field Guide: How to Read the 54 Academic Research Papers Without Feeling Overwhelmed',
  intro: `Scanning a table of 54 peer-reviewed IEEE, ACM, Springer, USENIX, and NeurIPS papers can look intimidating if you have never read an academic paper before. Every research paper in Appendix A follows a predictable 4-part story: **(1) What threat or flaw existed on-chain? (2) How did they convert raw ledger data into features or graphs? (3) Which AI model did they test? (4) How did they measure success honestly without accuracy traps?**`,
  readingMethod: [
    'Read Title + Abstract + Conclusion FIRST (10 minutes) to confirm the exact fraud problem (e.g., Ransomware vs. Phishing vs. Smart Ponzi) and blockchain platform (Bitcoin vs. Ethereum vs. DeFi).',
    'Inspect the System Architecture Diagram & Feature Table next—identify whether the authors used raw transaction tabular features, 1-hop neighborhood stats, opcode sequences, or full temporal graphs.',
    'Check the Train/Test Split & Imbalance Metric carefully! Ask yourself: "Did they use chronological splits? Did they report Illicit F1-Score or PR-AUC rather than misleading Accuracy?"',
    'Group papers along the 5 chronological waves summarized below so you immediately understand how the field evolved from 2013 graph heuristics to 2024–2026 temporal self-supervised GNNs and LLM auditors.',
  ],
  researchWaves: [
    {
      wave: 'Wave 1 (2013–2016): Heuristic Graph Tracing & Early Unsupervised Clustering (Papers #1–#9)',
      summary:
        'Pioneers such as Reid & Harrigan (2013), Meiklejohn et al. (2013), Ron & Shamir (2013), Pham & Lee (2016), and Monamo et al. (2016) proved that pseudonymous Bitcoin ledgers leak entity clusters and peel-chain motifs measurable via LOF, Trimmed k-Means, and OC-SVM.',
    },
    {
      wave: 'Wave 2 (2018–2020): Open Benchmarks, Smart Ponzi Opcode Scanners & Tabular Ensembles (Papers #10–#24)',
      summary:
        'Weber et al. (2019) released the landmark 203k-node Elliptic dataset; Chen et al. (2018) and Bartoletti et al. (2020) pioneered Smart Ponzi opcode detection; Wu et al. (2020) invented trans2vec biased walks for Ethereum phishers; Akcora et al. (2020) merged Topological Data Analysis (TDA) with Chainlets in BitcoinHeist.',
    },
    {
      wave: 'Wave 3 (2020–2022): Graph Neural Networks, Temporal Attention & DeFi Flash-Loan Forensics (Papers #25–#40)',
      summary:
        'Alarab et al. (2020), Zhuang et al. (2020), Fan et al. (2021), Qin et al. (2021), Li et al. (2022 TTAGN/SIEGE), and Shamsi et al. (2022 Chartalist) shifted the state of the art to Skip-GCN, Graph Attention, Anti-Leakage Ponzi modeling, Flash-Loan attack taxonomies, and self-supervised temporal graph embeddings.',
    },
    {
      wave: 'Wave 4 (2023–2026): Self-Supervised Contrastive GNNs, Real-Time Defense & Unified Surveys (Papers #41–#54)',
      summary:
        'Lo et al. (2023 Inspection-L), Elmquist et al. (2023 Elliptic++), Xie et al. (2023 DeFort), Hassan et al. (2024), Cholevas et al. (2024), and Mounnan et al. (2024) unified actor-transaction multi-relational graphs, real-time mempool price-manipulation defense, and LLM/federated security horizons.',
    },
  ],
};
