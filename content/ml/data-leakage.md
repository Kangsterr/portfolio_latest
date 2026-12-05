---
title: Data leakage
group: Practice
order: 2
summary: Where test information sneaks into training, and the split-first rule.
---

**Always split the data into train and test first, then do feature engineering,** so no information from the test set reaches training.

Common sources of leakage:

1. **Missing value imputation** computed on the full dataset.
2. **Scaling:** normalizing or standardizing before the split shares test information with training. It can give great accuracy in development and fail in production.
3. **Time series:**
   - lag features that peek into the future
   - splitting train and test randomly instead of chronologically

See also [Feature engineering](/notes/ml/feature-engineering) for why the scaler is fit on training data only.
