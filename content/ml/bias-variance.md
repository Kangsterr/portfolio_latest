---
title: Bias-variance tradeoff
group: Foundations
order: 1
summary: What bias and variance are, how to fix each, and ways to reduce overfitting.
---

**Bias** is error from overly simple assumptions. High bias means the model **underfits**: it can't capture the true relationship, so it makes systematic errors on both training and test sets.

**How to fix it:**

- Increase model complexity (more features, deeper tree, more parameters)
- Reduce regularization strength
- Train longer, until convergence
- Better feature engineering (interactions, polynomial terms, domain features)
- Try a more expressive model class

**Variance** is error from being too sensitive to fluctuations in the training data. High variance means **overfitting**: the model learns noise as if it were signal, so it does well on training data and poorly on unseen data.

**How to fix it:**

- More training data
- Regularization (L1/L2, dropout, weight decay)
- Simplify the model (fewer features, shallower tree, fewer parameters)
- Early stopping
- Cross-validation to tune complexity
- Ensembling (bagging, e.g. random forests) to average out variance

Bias², variance and total error are all components of expected test error:

![Bias, variance and total error vs model complexity](/images/notes/bv-1.webp)

A good model balances bias and variance to minimize total error, without overfitting or underfitting.

## How do you reduce overfitting?

- **Regularization:** L1 (Lasso) or L2 (Ridge) penalizes complexity.
- **Reduce model complexity:** fewer features, shallower trees, fewer parameters.
- **Early stopping:** stop when validation performance stops improving. Common with XGBoost and neural networks.
- **More training data.**
- **Feature selection:** remove noisy or irrelevant features.
- **Cross-validation:** choose hyperparameters that generalize, not ones that fit one split.
- **Dropout:** in neural networks, randomly deactivate neurons during training.
- **Data augmentation:** for images and text, create variations of training examples.
- **Tree-specific controls:** limit `max_depth`, raise `min_samples_leaf` / `min_child_weight`, use subsampling.
