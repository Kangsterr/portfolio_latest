---
title: Isolation forest
group: Unsupervised
order: 3
summary: Anomaly detection by isolating points: path length, anomaly score and key parameters.
---

Isolation forest is an unsupervised algorithm for **anomaly detection**. Instead of profiling normal points, it isolates anomalies directly.

## Key idea: anomalies are easier to isolate

Anomalies are **few and different** from the rest, so recursive partitioning isolates them **quickly**.

## Step by step

**1. Build isolation trees (iTrees)**

- Pick a random feature.
- Pick a random split point between its min and max.
- Split recursively until every point is isolated or a stopping rule is met.

**2. Measure isolation depth**

- The number of splits needed to isolate a point is its **path length**.
- Anomalies have **shorter path lengths** because they're easier to separate.

**3. Compute the anomaly score**

- The score comes from the average path length across many trees.
- **Short average path → more anomalous.**
- **Long average path → normal.**

## Key parameters

**`contamination`**

- The expected share of anomalies in the data; it sets the decision threshold.
- Default: `"auto"` in recent scikit-learn.
- If you expect 5% anomalies, set `contamination=0.05`.

**`n_estimators`**

- Number of trees. More trees give more stable results but take longer.
- Default: 100.

**`max_samples`**

- Number (int) or fraction (float 0–1) of samples drawn for each tree.
- Default: `"auto"`, which is min(256, n_samples).
- Smaller values make shallower, faster trees but can miss structure.
