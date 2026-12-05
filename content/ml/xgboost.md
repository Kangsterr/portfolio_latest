---
title: XGBoost
group: Trees and ensembles
order: 4
summary: Boosting on residuals, final predictions, regularization and sparse-data handling.
---

**Boosting** combines many weak learners into one strong learner, with each one trained to correct the errors of the previous ones.

XGBoost is an **ensemble** algorithm that uses decision trees as base learners and adds regularization for better generalization. It's known for speed, feature importance and handling missing values, and is widely used for regression, classification and ranking.

## How it learns from residuals

1. **Initial prediction:** a simple start, like the target mean for regression or the log-odds for binary classification.
2. **Gradient calculation:** compute the gradient of the loss with respect to each prediction. It gives the direction and size of each sample's error.
3. **Fit a tree to the residuals:** instead of the original target, the tree is fit to the residuals (actual minus current prediction), so it learns to correct the previous errors.
4. **Update predictions:** add the new tree's predictions to the current ones.
5. **Repeat** for a set number of rounds or until a stopping rule triggers.

Each round focuses on the remaining errors, which lets XGBoost learn complex patterns.

| Task | Final prediction |
| --- | --- |
| **Regression** | Sum of all trees' outputs |
| **Binary classification** | Sigmoid of the sum of all trees' outputs (log-odds to probability) |

## What makes it stand out

- **Regularization:** L1 and L2 penalties on complex models help prevent overfitting.
- **Sparse data:** missing values and one-hot encoding make data sparse. XGBoost's sparsity-aware split finding handles these patterns.

![XGBoost](/images/notes/xgb-1.webp)

See also [Gradient boosting for regression](/notes/ml/gradient-boosting-regression) and [for classification](/notes/ml/gradient-boosting-classification).
