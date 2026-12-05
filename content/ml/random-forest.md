---
title: Random forest
group: Trees and ensembles
order: 2
summary: Bagging, random feature subsampling, out-of-bag error and the key hyperparameters.
---

> A random forest is an ensemble that builds many decision trees and combines their outputs to improve performance and reduce overfitting. For classification it uses majority voting; for regression it averages. Each tree is trained on a different random sample of the data and considers a random subset of features at every split, which adds diversity and makes the model more robust than a single tree.

Random forest is a **bagging** technique for classification and regression.

**Bootstrapping** creates many datasets by sampling with replacement from the original data. **Sampling with replacement** means each selected item is put back before the next draw, so any item can appear more than once.

Bootstrapping the data and aggregating the results to make a decision is called **bagging**.

## How it works

1. For each tree, draw n random records and m random features from the dataset.
2. Build a decision tree on each sample.
3. Each tree produces an output.
4. The final output is the **majority vote** (classification) or the **average** (regression).

- **Parallelization:** trees are independent, so they can be built in parallel across CPU cores.
- **Built-in validation:** each tree never sees roughly a third of the data.
- **Stability:** voting / averaging makes results stable.

## Evaluation: out-of-bag error

Bootstrapping leaves some data points out of each tree's training set. These **out-of-bag (OOB) samples** are used to validate the model. The share of OOB samples that are misclassified is the OOB error.

## The two sources of randomness

1. **Bagging:** each tree trains on a bootstrap sample. Some rows repeat and some are left out; the left-out rows are the OOB sample.
2. **Random feature subsampling:** at each split, only a random subset of features is considered (typically √p for classification, p/3 for regression). This decorrelates the trees. Without it, one strong feature would dominate every tree's first split and the trees would be highly correlated, which defeats averaging.

## Key hyperparameters

- `n_estimators`: number of trees. More reduces variance, with diminishing returns and more compute.
- `max_depth` / `min_samples_leaf`: how deep and complex each tree can grow.
- `max_features`: features considered at each split (the randomness knob).

```py
param_grid = {
    "n_estimators": [100, 200, 300],
    "max_depth": [None, 5, 10, 20],
    "min_samples_split": [2, 5, 10],
    "min_samples_leaf": [1, 2, 4],
    "max_features": ["sqrt", "log2"],
    "criterion": ["gini", "entropy"],
    "bootstrap": [True],
}
```

## Short summary

- `n_estimators` → how many trees
- `max_depth` → how deep each tree can grow
- `min_samples_split` → minimum samples to split a node
- `min_samples_leaf` → minimum samples in a leaf
- `max_features` → features considered at each split
- `bootstrap` → whether to sample with replacement
- `criterion` → split quality metric
- `random_state` → reproducibility

## Bagging vs boosting

- **Bagging:** many base learners are trained **independently** on bootstrap samples. Predictions are combined by averaging (regression) or voting (classification).
- **Boosting:** base learners are trained **sequentially**. Each new learner focuses on the examples the previous ones got wrong, and predictions are combined by weighted voting.
