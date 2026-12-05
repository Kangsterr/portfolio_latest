---
title: Loss functions
group: Neural network basics
order: 7
summary: MSE, MAE and Huber for regression; binary, categorical and sparse categorical cross-entropy for classification.
---

## Regression

### 1. Mean squared error (MSE)

**Pros**

- It's quadratic, so the loss is a parabola with one global minimum, which works well with gradient descent.
- No local minima.
- The squared term penalizes large errors.

**Cons**

- Not robust to outliers.

### 2. Mean absolute error (MAE)

Loss = |ŷ − y|

**Pros**

- Robust to outliers, since it doesn't square (and so doesn't blow up) large errors the way MSE does.

**Cons**

- Takes longer to converge.
- It may have local minima.

### 3. Huber loss

Huber combines MSE and MAE: it uses MSE for small errors and MAE for outliers. Errors larger than a threshold δ (usually the outliers) are treated with the absolute loss.

![Huber loss](/images/notes/dl/lf-1.webp)

## Classification

### 4. Binary cross-entropy

Used for binary classification, the same loss as logistic regression. ŷ is computed with a sigmoid and y is the actual value (1 or 0).

![Binary cross-entropy](/images/notes/dl/lf-2.webp)

### 5. Categorical (multi-class) cross-entropy

![Multi-class cross-entropy](/images/notes/dl/lf-3.webp)

![Softmax with cross-entropy](/images/notes/dl/lf-4.webp)

### 6. Sparse categorical cross-entropy

**What "sparse" means.** It's not a different loss mathematically. It's the same categorical cross-entropy, but it expects the true label as a **plain integer** (the class index) instead of a **one-hot vector**. "Sparse" is about label format, not matrix sparsity.

Same example both ways: 3 classes, true class = 1, model outputs `[0.1, 0.7, 0.2]`.

|  | Categorical cross-entropy | Sparse categorical cross-entropy |
| --- | --- | --- |
| Label format | `y = [0, 1, 0]` (one-hot) | `y = 1` (integer) |
| Internally | `L = -Σ y_c log(p_c)`, zeros cancel all but index 1 | `L = -log(p[1])`, indexes straight into the true class |
| Result | `-log(0.7) ≈ 0.357` | `-log(0.7) ≈ 0.357` |
