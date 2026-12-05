---
title: K-nearest neighbors
group: Classification
order: 3
summary: Lazy learning, choosing K, and Euclidean vs Manhattan distance.
---

KNN is used for classification and regression. It relies on the idea that similar points tend to have similar labels or values.

## Lazy learning, the defining trait

```txt
KNN has no real "training" phase. It just stores the training data in
memory. All the computation happens at prediction time.

Contrast with gradient boosting or logistic regression:
  - Those do the heavy work once, during training, and produce a compact
    set of learned parameters (tree splits or coefficients).
  - KNN defers everything to prediction time. Every prediction scans
    (some or all of) the training set again.

Hyperparameter tuning (choosing K) still happens before deployment,
using a validation process.
```

**Classification:** compute the distance from the new point to every training point (Euclidean or Manhattan), take the K nearest, and predict the most common class among them.

**Regression:** predict the average (or weighted average) of the K neighbors' targets.

## How to choose K

Loop over K from 1 to 40 and compute the error rate for each. After a point the error stops dropping much; pick K where it flattens.

| Step | Why |
| --- | --- |
| Use cross-validation | Best way to pick K |
| Avoid very low K | Overfits; sensitive to noise |
| Avoid very high K | Underfits; too smooth |
| Try K = √N | Good starting point |

**Limitations:** KNN performs poorly with outliers and imbalanced data, so fix both during feature engineering.

## Distance metrics

![Euclidean vs Manhattan distance](/images/notes/knn-1.webp)

### Euclidean distance (L2)

The straight-line distance between two points:

`d(p, q) = √((p₁ − q₁)² + (p₂ − q₂)² + … + (pₙ − qₙ)²)`

- **Pros:** intuitive (shortest path); treats all directions equally.
- **Cons:** squaring exaggerates large differences, so it's sensitive to outliers and noise.

### Manhattan distance (L1)

Sums the absolute differences along each dimension, like walking a city grid:

`d(p, q) = |p₁ − q₁| + |p₂ − q₂| + … + |pₙ − qₙ|`

- **Pros:** reflects real travel distance on grids; less sensitive to a large difference in one dimension.
- **Cons:** doesn't give the direct distance unless points align on an axis; biased against diagonal directions.

Both are used in clustering (k-means, hierarchical) and classification (KNN). The right choice depends on the problem and the shape of the space.
