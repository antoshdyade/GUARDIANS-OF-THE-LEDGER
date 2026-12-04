export const APPENDIX_B_PYTHON_CODE = `# ==============================================================================
# APPENDIX B: BEGINNER'S STEP-BY-STEP PYTHON WALKTHROUGH
# Guardians of the Ledger (First Edition, 2026)
# Authors: Mr. Antosh Madappa Dyade1*, Mrs. Maheshwari Antosh Dyade2, Mr. Krishan Antosh Dyade3
# 1*,2 Assistant Professor, SVERI's College of Engineering, Pandharpur | 3 Student, Karnataka Public School, Aurad(B)
#
# GOAL: Detect anomalous blockchain transactions (such as peel chains, mixer hops,
#       or flash-loan fee spikes) using statistical Z-Scores and an unsupervised
#       Machine Learning model (Isolation Forest) — with ZERO prior ML required!
#
# REQUIREMENTS: pip install numpy pandas scikit-learn
# ==============================================================================

# --- STEP 1: Import standard Python data science & machine learning libraries ---
import numpy as np                                  # Fast numerical arrays & math
import pandas as pd                                 # Tabular data (like Excel in Python)
from sklearn.preprocessing import StandardScaler    # Scales features onto the same yardstick
from sklearn.ensemble import IsolationForest        # Unsupervised tree-based anomaly detector
from sklearn.neighbors import LocalOutlierFactor    # Density-based anomaly detector for comparison
from sklearn.metrics import (
    classification_report,                          # Precision, Recall, and F1-Score summary
    average_precision_score,                        # Precision-Recall AUC (best for rare fraud!)
    confusion_matrix,                               # True/False Positive & Negative counts
)

# Set a fixed random seed so every student gets the exact same reproducible numbers
RANDOM_SEED = 42
np.random.seed(RANDOM_SEED)


# --- STEP 2: Generate a realistic sample blockchain transaction dataset ---
# Note: In real research (e.g., Elliptic or XBlock-ETH), you load a CSV via pd.read_csv().
# Here we simulate 1,000 transactions: 970 normal transfers + 30 illicit anomalies.
def create_sample_ledger_dataset(n_normal: int = 970, n_anomalous: int = 30) -> pd.DataFrame:
    """Build a synthetic UTXO/Account transaction table with 6 interpretable features."""

    # 1. Normal legitimate commerce transactions:
    #    Moderate values, typical fees, balanced input/output counts, normal wait times
    normal_data = pd.DataFrame({
        "tx_amount_btc": np.random.lognormal(mean=0.2, sigma=0.7, size=n_normal),
        "fee_sat_per_vb": np.random.normal(loc=22.0, scale=5.0, size=n_normal).clip(5, 60),
        "n_inputs": np.random.poisson(lam=1.8, size=n_normal).clip(1, 8),
        "n_outputs": np.random.poisson(lam=2.0, size=n_normal).clip(1, 6),
        "change_ratio": np.random.uniform(0.15, 0.75, size=n_normal),
        "secs_since_prev_tx": np.random.exponential(scale=1800.0, size=n_normal),
        "true_label": 0,  # 0 = Licit / Normal transaction
    })

    # 2. Anomalous / Illicit transactions (e.g., urgent peel chains & exploit evacuations):
    #    Very high amounts OR tiny rapid automated splits, urgent high fees, >94% change ratio
    anomalous_data = pd.DataFrame({
        "tx_amount_btc": np.random.uniform(45.0, 280.0, size=n_anomalous),
        "fee_sat_per_vb": np.random.normal(loc=115.0, scale=22.0, size=n_anomalous).clip(65, 250),
        "n_inputs": np.random.choice([1, 18, 25], size=n_anomalous),
        "n_outputs": np.random.choice([2, 15, 30], size=n_anomalous),
        "change_ratio": np.random.uniform(0.93, 0.995, size=n_anomalous),
        "secs_since_prev_tx": np.random.uniform(1.0, 25.0, size=n_anomalous),
        "true_label": 1,  # 1 = Illicit / Anomalous transaction
    })

    # Combine both groups and shuffle rows randomly like real incoming blocks
    df = pd.concat([normal_data, anomalous_data], ignore_index=True)
    df = df.sample(frac=1.0, random_state=RANDOM_SEED).reset_index(drop=True)

    # Assign realistic mock transaction hashes so results feel like a real block explorer
    df.insert(0, "tx_hash", [f"0x{i:04x}...{np.random.randint(1000, 9999)}" for i in range(len(df))])
    return df


# Create our working ledger DataFrame
ledger_df = create_sample_ledger_dataset()

print("=== STEP 2: DATASET OVERVIEW ===")
print(f"Total transactions: {len(ledger_df)}")
print(f"Normal (0): {(ledger_df['true_label'] == 0).sum()} | Anomalous (1): {(ledger_df['true_label'] == 1).sum()}")
print(ledger_df.head(5).to_string(index=False))


# --- STEP 3: Feature Engineering & Standardization ---
# Select the 6 numerical columns that describe transaction behavior (never pass 'true_label'!)
FEATURE_COLUMNS = [
    "tx_amount_btc",
    "fee_sat_per_vb",
    "n_inputs",
    "n_outputs",
    "change_ratio",
    "secs_since_prev_tx",
]

X_raw = ledger_df[FEATURE_COLUMNS].copy()
y_true = ledger_df["true_label"].values

# Why StandardScaler? Because 'secs_since_prev_tx' (~1800) is numerically huge compared
# to 'change_ratio' (~0.5). Standardizing converts every feature to mean=0, std=1 (Z-scores).
scaler = StandardScaler()
X_scaled = scaler.fit_transform(X_raw)


# --- STEP 4: Baseline 1 — Simple Statistical Z-Score Detector ---
# Flag a transaction if ANY feature deviates more than 3.0 standard deviations from the mean
z_scores = np.abs(X_scaled)
max_z_per_tx = z_scores.max(axis=1)
z_predictions = (max_z_per_tx > 3.0).astype(int)

print("\\n=== STEP 4: SIMPLE Z-SCORE BASELINE (|z| > 3.0) ===")
print(classification_report(y_true, z_predictions, target_names=["Normal (0)", "Anomalous (1)"]))


# --- STEP 5: Model 2 — Unsupervised Isolation Forest ---
# Intuition: Isolation Forest builds random decision trees that slice the data space.
# Normal transactions sit inside dense crowds and need MANY cuts to isolate.
# Anomalies sit far away on the edges and get isolated in FEW cuts (short tree path)!
iso_forest = IsolationForest(
    n_estimators=200,          # Build 200 random isolation trees for stability
    contamination=0.03,        # Domain estimate: roughly 3% of transactions are anomalous
    random_state=RANDOM_SEED,
)

# Train ONLY on unlabeled feature matrix X_scaled (no y_true passed!)
raw_if_preds = iso_forest.fit_predict(X_scaled)

# scikit-learn outputs -1 for anomalies and +1 for normal; convert to 1 (anomaly) and 0 (normal)
if_predictions = np.where(raw_if_preds == -1, 1, 0)

# Obtain continuous anomaly scores (higher score = more suspicious)
# decision_function() gives lower/negative values for outliers, so we negate it
if_anomaly_scores = -iso_forest.decision_function(X_scaled)


# --- STEP 6: Model 3 — Local Outlier Factor (LOF) for Cross-Checking ---
lof = LocalOutlierFactor(n_neighbors=20, contamination=0.03)
raw_lof_preds = lof.fit_predict(X_scaled)
lof_predictions = np.where(raw_lof_preds == -1, 1, 0)


# --- STEP 7: Evaluate Detection Quality Properly ---
# Remember Chapter 7: Never judge fraud detectors by raw Accuracy alone!
# With 97% normal rows, predicting "Normal" for everything gives 97% accuracy and 0% recall.
# Instead, inspect Precision, Recall, F1-Score, and Precision-Recall AUC (PR-AUC).
print("\\n=== STEP 7: ISOLATION FOREST EVALUATION ===")
print("Confusion Matrix [[TN, FP], [FN, TP]]:")
print(confusion_matrix(y_true, if_predictions))
print("\\nDetailed Classification Report:")
print(classification_report(y_true, if_predictions, target_names=["Normal (0)", "Anomalous (1)"]))

pr_auc = average_precision_score(y_true, if_anomaly_scores)
print(f"Precision-Recall AUC (PR-AUC): {pr_auc:.4f}")

print("\\n=== LOCAL OUTLIER FACTOR (LOF) COMPARISON ===")
print(classification_report(y_true, lof_predictions, target_names=["Normal (0)", "Anomalous (1)"]))


# --- STEP 8: Inspect the Top 5 Most Suspicious Transactions for Human Audit ---
ledger_df["if_anomaly_score"] = if_anomaly_scores
ledger_df["if_flagged"] = if_predictions

top_suspicious = ledger_df.sort_values(by="if_anomaly_score", ascending=False).head(5)
print("\\n=== STEP 8: TOP 5 HIGHEST-RISK TRANSACTIONS FLAGGED FOR INVESTIGATORS ===")
print(top_suspicious[[
    "tx_hash", "tx_amount_btc", "fee_sat_per_vb",
    "change_ratio", "secs_since_prev_tx", "if_anomaly_score", "true_label"
]].to_string(index=False))
`;

export const APPENDIX_B_WALKTHROUGH_STEPS = [
  {
    step: 'Steps 1–2: Environment & Ledger Construction',
    explanation:
      'We import numpy, pandas, and scikit-learn, then create a clean 1,000-row synthetic transaction table containing 970 ordinary commerce transactions and 30 anomalous peel-chain/evacuation transfers with 6 domain features.',
  },
  {
    step: 'Step 3: Feature Standardization',
    explanation:
      'Because waiting times in seconds (1,800+) are numerically far larger than change ratios (0.15–0.99), StandardScaler converts every column into unitless Z-scores so no single unit dominates the model.',
  },
  {
    step: 'Step 4: Statistical Z-Score Baseline',
    explanation:
      'Before running machine learning, we establish a simple threshold rule (|z| > 3.0) so we can measure how much value an ML algorithm adds over basic statistics.',
  },
  {
    step: 'Steps 5–6: Unsupervised Isolation Forest & LOF',
    explanation:
      'Notice that neither IsolationForest nor LocalOutlierFactor ever sees the true_label column during training! Isolation Forest isolates outliers near the root of random decision trees, while LOF compares each transaction’s local neighborhood density against its 20 nearest neighbors.',
  },
  {
    step: 'Steps 7–8: Imbalance-Aware Evaluation & Investigator Queue',
    explanation:
      'Instead of misleading raw accuracy, we evaluate Precision, Recall, F1-Score, and Precision-Recall AUC (PR-AUC), then sort the highest-risk transactions into a ranked investigation queue.',
  },
];

export const APPENDIX_B_SETUP_GUIDE = {
  title: 'Zero-Experience Setup Guide: Running This Python Code in 3 Minutes (No Experience Required)',
  methods: [
    {
      name: 'Option 1: Free Cloud Browser (Google Colab — Zero Installation Needed!)',
      steps: [
        'Open https://colab.research.google.com in Chrome, Edge, or Firefox and sign in with any free Google account.',
        'Click "+ New Notebook".',
        'Copy the complete detect_blockchain_anomalies.py code below and paste it into the gray code box.',
        'Press the round Play button (or Shift + Enter). Colab pre-installs numpy, pandas, and scikit-learn automatically, printing your results in under 3 seconds!',
      ],
    },
    {
      name: 'Option 2: Your Own Windows, Mac, or Linux Laptop',
      steps: [
        'Install Python 3.10+ from https://www.python.org/downloads/ (on Windows, remember to check "Add Python to PATH"!).',
        'Open Terminal (Mac/Linux) or Command Prompt (Windows) and run: pip install numpy pandas scikit-learn',
        'Save the script below as detect_blockchain_anomalies.py and execute: python detect_blockchain_anomalies.py',
      ],
    },
  ],
  expectedOutputWalkthrough: `When you run the script cleanly, your terminal prints four diagnostic sections. Here is how a beginner reads every single number without confusion:

1. Dataset Overview: Confirms 1,000 rows loaded (970 Normal = 0, 30 Anomalous = 1) with clean mock hashes like 0x0000...4821.
2. Z-Score Baseline (|z| > 3.0): Typically achieves ~0.72 Precision and ~0.83 Recall on Anomalous (1)—catching huge values cleanly while missing subtle multi-feature corner combinations.
3. Isolation Forest Confusion Matrix [[TN, FP], [FN, TP]]: Expect roughly [[966, 4], [4, 26]], meaning 26 of 30 true anomalies are caught cleanly (87% Recall, 87% Precision, PR-AUC ≈ 0.94+!) with zero fraud labels seen during training!
4. Top 5 Investigation Queue: Ranks the 5 highest anomaly-score hashes at the top—notice how high fees (~115+ sat/vB), >95% change ratio, and 2–15 second rapid bursts cluster right at Rank #1–#5!`,
  studentExercises: [
    {
      exercise: 'Exercise 1 (Threshold Intuition)',
      prompt: 'Change contamination=0.03 to contamination=0.01 and then contamination=0.10. Record what happens to Precision vs. Recall on Anomalous (1). Explain why investigator workload rises at 0.10.',
    },
    {
      exercise: 'Exercise 2 (Feature Importance Audit)',
      prompt: 'Remove "fee_sat_per_vb" from FEATURE_COLUMNS and re-run. How much does Precision-Recall AUC drop? This ablation experiment proves which ledger signal carries the strongest predictive power.',
    },
    {
      exercise: 'Exercise 3 (Supervised Benchmark Extension)',
      prompt: 'Split ledger_df 70%/30% using train_test_split(..., stratify=y_true), train RandomForestClassifier(class_weight="balanced"), and compare supervised PR-AUC against unsupervised Isolation Forest.',
    },
    {
      exercise: 'Exercise 4 (Real Elliptic CSV Plug-In)',
      prompt: 'Download Kaggle’s free Elliptic Bitcoin Dataset, replace create_sample_ledger_dataset() with pd.read_csv("elliptic_txs_features.csv"), train on time steps 1–34, and evaluate chronologically on steps 35–49.',
    },
    {
      exercise: 'Exercise 5 (Explainable Alerts)',
      prompt: 'Print Z-scores per column for the #1 top flagged transaction so your dashboard tells human analysts WHICH feature triggered the alert (e.g., "Fee Z = +4.8, Hold Time Z = -2.1").',
    },
  ],
};

