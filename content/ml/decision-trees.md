---
title: Decision trees
group: Trees and ensembles
order: 1
summary: Splitting criteria (entropy, Gini, information gain), prediction, and pruning hyperparameters.
---

A **decision tree** is a supervised learning algorithm for both **classification and regression**. It mimics human decision-making by splitting data into subsets based on feature values, forming a tree.

At each node it picks the feature that best separates the data, using Gini impurity or information gain for classification and variance reduction for regression. It keeps splitting recursively until it hits a stopping condition, like max depth or a minimum number of samples per leaf. That node becomes a leaf and holds the final prediction.

**Why it's useful:** it's non-parametric, so it doesn't assume any functional form and captures non-linear relationships naturally. It's also highly interpretable: you can trace the path from root to leaf and explain a prediction.

**The tradeoff:** a single tree is greedy. It makes the locally best split without looking ahead, and if unconstrained it grows until every leaf is a single training point. That's low bias, high variance, and it's exactly the motivation for random forests and gradient boosting.

**Leaf nodes:** nodes where no further splitting happens. They hold the final classification or value.

**Prediction:** a new point is routed down the tree by its feature values until it reaches a leaf. Classification returns the majority class in that leaf; regression returns the mean target in that leaf.

## Entropy and Gini

**Entropy** measures disorder or impurity in a node. For a binary problem it ranges from 0 to 1. A pure node (all one class) has entropy 0; a perfect 50/50 split has entropy 1.

For example, a leaf holding `[Apple, Apple, Apple, Apple, Apple]` has zero oranges, so it's **pure**.

**Gini index** also measures impurity. A pure node has Gini 0; maximum impurity for a binary split is 0.5.

- Video on Gini and impurity: [youtube.com/watch?v=_L39rN6gz7Y](https://www.youtube.com/watch?v=_L39rN6gz7Y)
- Video on entropy: [youtube.com/watch?v=YtebGVx-Fxw](https://www.youtube.com/watch?v=YtebGVx-Fxw)

![Entropy and Gini formulas](/images/notes/dt-1.webp)

The difference is mostly speed: entropy uses a log, so it's slower on large datasets.

## Information gain

Information gain measures how much information a split on a feature gives. The tree computes IG for every candidate feature and splits on the one with the highest IG.

![Information gain](/images/notes/dt-2.webp)

IG is built directly from entropy:

```txt
IG = H(parent) − Σ ( (n_child / n_parent) · H(child) )
```

- **H(parent):** entropy of the node before the split.
- **H(child):** entropy of each child after the split.
- **n_child / n_parent:** the share of samples in that child, so bigger children count more.
- The sum runs over all children (usually 2).

**"Parent" just means the node right before this split.** The formula is applied fresh at every split in the tree, not only at the root, using whatever data sits in that node.

```txt
                [Root: 10 samples, 5 Apple / 5 Orange]
                         |
              split on "color"
                /                    \
     [Node A: 6 samples]      [Node B: 4 samples]
      5 Apple, 1 Orange         0 Apple, 4 Orange (pure)
```

At the first split, the parent is the root (5/5) and the children are A and B: `IG = 1.0 − 0.39 = 0.61`.

![Worked information gain example](/images/notes/dt-3.webp)

## Pruning

Trees overfit easily because they keep splitting until nodes are pure (low bias, high variance). Two ways to prune:

1. **Pre-pruning:** constrain the tree before training with hyperparameters like `max_depth`, `max_features`, `max_leaf_nodes`.
2. **Post-pruning:** grow the tree, then remove parts that don't add predictive power.

| Hyperparameter | Purpose | Typical impact |
| --- | --- | --- |
| `max_depth` | Maximum depth of the tree | Prevents the tree from growing too deep |
| `min_samples_split` | Minimum samples to split an internal node | Higher value reduces overfitting |
| `min_samples_leaf` | Minimum samples at a leaf | Smoother predictions |
| `max_features` | Max features considered per split | Lower complexity |
| `max_leaf_nodes` | Limit on total leaves | Simpler tree |
| `min_weight_fraction_leaf` | Minimum weighted fraction of samples at a leaf | Helps the minority class in imbalanced data |
| `ccp_alpha` | Cost-complexity post-pruning | Larger values prune more |
